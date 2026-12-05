import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, rmdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [directory, action] = process.argv.slice(2);
if (!directory || action !== '--push') {
  throw new Error('Usage: node scripts/publish-image-snapshots.mjs <data-repository> --push');
}

const cwd = resolve(directory);
const archiveBudget = 45_000_000;
const preMigrationCommit = '620d61b15463d932eaeee4da573206825d97160f';

function git(args, options) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', ...options });
}

const remote = git(['remote', 'get-url', 'origin']).trim();
if (!/^(https:\/\/github\.com\/|git@github\.com:)onetag-it\/liftonWebsite_data(?:\.git)?$/i.test(remote)) {
  throw new Error('Expected onetag-it/liftonWebsite_data as the data remote.');
}

const main = git(['rev-parse', '--verify', 'refs/heads/main']).trim();
const remoteMain = git(['ls-remote', '--exit-code', 'origin', 'refs/heads/main']).split(/\s+/)[0];
if (main !== remoteMain) throw new Error('The local data main must match the published main branch.');

const entries = git(['ls-tree', '-r', '-l', '-z', main]).split('\0').filter(Boolean).map((record) => {
  const separator = record.indexOf('\t');
  const [mode, type, hash, size] = record.slice(0, separator).split(/\s+/);
  return { mode, type, hash, size: Number(size), path: record.slice(separator + 1) };
});
const baseEntries = entries.filter((entry) => !entry.path.startsWith('images/'));
const images = entries.filter((entry) => entry.path.startsWith('images/'));
if (!images.length || images.some(({ mode, type, path }) =>
  mode !== '100644' || type !== 'blob' || !/\.(avif|gif|ico|jpe?g|png|svg|webp)$/i.test(path))) {
  throw new Error('Expected only regular image files under images/.');
}

const baseSize = baseEntries.reduce((sum, entry) => sum + entry.size, 0);
const groups = [];
for (const image of images.toSorted((a, b) => b.size - a.size || a.path.localeCompare(b.path, 'en'))) {
  if (image.size >= 20_000_000 || baseSize + image.size > archiveBudget) {
    throw new Error('Image exceeds the CDN snapshot budget: ' + image.path);
  }

  let group = groups.find((candidate) => candidate.size + image.size <= archiveBudget);
  if (!group) {
    group = { images: [], size: baseSize };
    groups.push(group);
  }
  group.images.push(image);
  group.size += image.size;
}

const temporary = mkdtempSync(join(tmpdir(), 'lifton-image-index-'));
const index = join(temporary, 'index');
const indexOptions = { env: { ...process.env, GIT_INDEX_FILE: index } };
try {
  const snapshots = groups.map((group, position) => {
    const tag = 'images-' + main.slice(0, 12) + '-' + (position + 1);
    git(['read-tree', '--empty'], indexOptions);

    const input = [...baseEntries, ...group.images]
      .map((entry) => entry.mode + ' ' + entry.type + ' ' + entry.hash + '\t' + entry.path + '\0')
      .join('');
    git(['update-index', '-z', '--index-info'], { ...indexOptions, input });
    const tree = git(['write-tree'], indexOptions).trim();
    const tagRef = 'refs/tags/' + tag;
    let existing = git(['tag', '--list', tag]).trim();
    if (!existing && git(['ls-remote', '--refs', 'origin', tagRef]).trim()) {
      git(['fetch', 'origin', tagRef + ':' + tagRef], { stdio: 'inherit' });
      existing = tag;
    }
    let revision;
    if (existing) {
      revision = git(['rev-parse', tagRef + '^{commit}']).trim();
      if (git(['rev-parse', revision + '^{tree}']).trim() !== tree) {
        throw new Error('Existing image snapshot has different contents: ' + tag);
      }
    } else {
      revision = git(['commit-tree', tree, '-p', preMigrationCommit, '-m', 'Publish Lifton website image snapshot ' + tag]).trim();
      git(['tag', tag, revision]);
    }
    console.log(tag + ' ' + revision + ' ' + group.images.length + ' images, ' + group.size + ' bytes with brochure');
    return { tag, revision, paths: group.images.map(({ path }) => path.slice('images/'.length)).sort() };
  });

  git(['push', '--atomic', 'origin', ...snapshots.map(({ tag }) => 'refs/tags/' + tag)], { stdio: 'inherit' });
  const manifest = new URL('../frontend/src/config/imagePaths.json', import.meta.url);
  writeFileSync(manifest, JSON.stringify({ sourceRevision: main, snapshots }, null, 2) + '\n');
} finally {
  rmSync(index, { force: true });
  rmdirSync(temporary);
}

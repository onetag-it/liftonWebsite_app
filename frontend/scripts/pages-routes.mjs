import { copyFile, mkdir } from 'node:fs/promises';
import { pagePaths } from '../src/routes.js';

const dist = new URL('../dist/', import.meta.url);
const index = new URL('index.html', dist);

// Pages serves directory indexes on direct visits and refreshes.
for (const path of Object.values(pagePaths)) {
  if (path === '/') continue;
  const directory = new URL('.' + path + '/', dist);
  await mkdir(directory, { recursive: true });
  await copyFile(index, new URL('index.html', directory));
}

// Let React Router render its existing fallback for unknown URLs.
await copyFile(index, new URL('404.html', dist));

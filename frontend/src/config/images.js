import brandFallback from '../assets/logos/Logo.svg';
import imageManifest from './imagePaths.json';

const cdnRepository = 'https://cdn.jsdelivr.net/gh/onetag-it/liftonWebsite_data';
const imageRevisions = new Map(imageManifest.snapshots.flatMap(({ revision, paths }) =>
  paths.map((path) => [path, revision])));
const imagePaths = [...imageRevisions.keys()].sort();

const encodeSegment = (segment) => encodeURIComponent(segment).replace(/[!'()*]/g,
  (character) => '%' + character.charCodeAt(0).toString(16).toUpperCase());

const imagePlaceholder = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#eef2f6"/></svg>',
);

export { brandFallback };

export function imageUrl(path) {
  const revision = imageRevisions.get(path);
  if (!revision) throw new Error(`Image path is missing from the published manifest: ${path}`);
  const encodedPath = path.split('/').map(encodeSegment).join('/');
  return `${cdnRepository}@${revision}/images/${encodedPath}`;
}

export function imagesIn(directory) {
  const prefix = directory + '/';
  return imagePaths.filter((path) => path.startsWith(prefix) && !path.slice(prefix.length).includes('/'));
}

export function handleImageError(event) {
  const image = event.currentTarget;
  const fallback = image.dataset.imageFallback || imagePlaceholder;
  if (image.getAttribute('src') === fallback) return;
  image.removeAttribute('srcset');
  image.src = fallback;
}

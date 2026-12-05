# Website image storage

Lifton?s Vite frontend loads its images over HTTPS from `onetag-it/liftonWebsite_data`. The data repository?s `main` branch contains the complete image library and the existing brochure. The frontend uses four smaller Git snapshots from the same repository to stay within jsDelivr?s package size limit.

## Add or replace an image

1. On `main` in `liftonWebsite_data`, place a publicly intended image under `images/`. Use the current folder structure, such as `images/Product/` for product images or `images/images/Doors/` for door images. Retain the exact filename and casing when replacing an image.
2. Commit and push the image changes to the data repository. Keep the brochure and other root files as they are.
3. From the website repository, publish the versioned snapshots and regenerate the website manifest. Set the path to the existing data clone if it is stored elsewhere.

   ```sh
   node scripts/publish-image-snapshots.mjs ../liftonWebsite_data --push
   ```

4. Verify the new image URLs and run `pnpm build` from `frontend/` before committing the generated `frontend/src/config/imagePaths.json` to the website repository.

The script reads published `main`. It creates image-only partitions alongside the existing root files in Git snapshots, pushes their version tags, and records the snapshot commit and relative paths in the manifest. The tags leave `main` as the canonical image library.

## Use an image in a component

Pass a path relative to the data repository?s `images/` folder. Use the original filename without URL encoding. The helper selects the snapshot that contains the file and encodes each path segment separately.

```jsx
import { handleImageError, imageUrl } from '../config/images';

<img
  src={imageUrl('Product/Car Lift 2.png')}
  alt="Lifton car lift"
  loading="lazy"
  onError={handleImageError}
/>
```

Use eager loading for important banners and above-the-fold images. Keep the existing dimensions, aspect ratio, and `object-fit` styles. For a CSS background, use `imageUrl()` with `url()` and provide a background color that keeps overlaid text legible during a load failure.

## CDN URLs and caching

The URL pattern is `https://cdn.jsdelivr.net/gh/onetag-it/liftonWebsite_data@<snapshot-commit>/images/<encoded-path>`. Find the snapshot for a file in `frontend/src/config/imagePaths.json` or let `imageUrl()` resolve it. For example, the path `Product/Car Lift 2.png` becomes `images/Product/Car%20Lift%202.png` after the repository and commit.

When a file changes, publish snapshots from the updated `main` commit and redeploy with the new manifest. A new snapshot commit gives the updated bytes a fresh URL. Earlier deployments can keep using their original snapshots. Keep published tags in the data repository while deployments reference them.

Use a snapshot commit URL for production. Requests to `@main` can hit jsDelivr?s package size limit. If you also maintain mutable branch or tag URLs, jsDelivr provides a purge tool for those URLs. [jsDelivr purge tool](https://www.jsdelivr.com/tools/purge)

## Hosting and local assets

The image URLs use absolute HTTPS URLs. For hosts with a `Content-Security-Policy` header, permit `https://cdn.jsdelivr.net` and `data:` in `img-src` for CDN images and inline fallbacks. Keep the existing SPA rewrite to `index.html` for client-side routes.

The favicon, SVG symbol sheet, and branded logo fallback are served with the website. The brochure keeps its pinned GitHub URL. Existing third-party stock images and avatars keep their original providers.

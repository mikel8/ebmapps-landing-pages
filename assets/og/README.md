# EBM Apps social-sharing images

The PNGs in this directory are the production Open Graph images. Each image is
1200×630 pixels and uses the same dark EBM Apps composition with a product
accent, authentic repository icon, and an authentic product screenshot where
one is available. `contact-sheet.png` is a reduced-size review sheet, not a
page metadata asset.

## Generate or update images

The reusable template is `scripts/generate-og.swift`. It runs on macOS using
AppKit and keeps the product-specific values in the `cards` array: slug, name,
headline, accent color, icon path, and optional screenshot path.

From the repository root:

```sh
mkdir -p scripts/build
swiftc scripts/generate-og.swift -o scripts/build/generate-og
scripts/build/generate-og
for f in assets/og/*.png; do
  case "$f" in *contact-sheet.png) ;; *) sips -z 630 1200 "$f" >/dev/null ;; esac
done
```

The resize step normalizes AppKit's Retina output to the required 1200×630
social-preview dimensions. Review `assets/og/contact-sheet.png` before
committing. Add a new card only when the product icon and any screenshot are
authentic repository assets; do not invent interface imagery or claims.

## Apply page metadata

`scripts/update-og-metadata.js` is the companion metadata updater. Add the
new landing page to its `pages` array, then run:

```sh
node scripts/update-og-metadata.js
```

It writes absolute HTTPS `og:*` and `twitter:*` tags, including the image
dimensions, alt text, canonical URL, site name, and `summary_large_image` card
type. New landing pages should inherit this standard before they are
published. Verify the server-delivered HTML and the production image URL
before sharing the page.

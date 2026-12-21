# ETH Connect minimalist redesign

Responsive React + Vite concept with a typography-led layout, warm off-white background, graphite text, original ETH Connect logo, and restrained copper accents. Preview routes: `/`, `/about-us/`, `/projects/`. The supplied source, content migration script, brand assets, and Netlify routing are retained. Empty impact counters have been omitted from the preview until verified values are available.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL Vite prints. `npm run build` creates a production bundle; `npm run preview` previews it. Configure the static host to rewrite unknown paths to `index.html`.

## Original content migration (required before launch)

Indexed Home, Projects and About Us pages were available, but direct access to raw HTML was blocked. **Initial preview uses summaries and available section labels, not verbatim source content.** Photos, history, project links, videos, counters and all original text are not fully recovered. No missing counters or photographs were invented. All visible brand copy uses ETH Connect. Existing website and mail links still use the original addresses until updated contact details are supplied. With permission to reuse original content, run the included importer while the original site is accessible:

```sh
python3 -m pip install -r requirements.txt
npm run import:content
npm run dev
```

Or save full rendered HTML into a folder (`index.html`, `about-us.html`, `projects.html` and additional URL slugs), then run `python3 scripts/import_content.py --local ./source-pages`.

The importer crawls navigation and page links (up to 40 pages), extracts original content sections, strips old styling and scripts, resolves media and links, and writes `src/imported-content.js`. Imported pages use the original section/column structure styled with the new theme rather than the custom preview composition. Automated extraction is not a certified full migration: compare to the WordPress export, review `migration-report.json`, verify links, counters, videos, form functionality, and copy authorized media locally before switching domains. Forms link to the original site since no new backend was specified. To restore preview mode, reset `src/imported-content.js` to its three empty exports.

## Team portraits

Team entries in `src/content.js` use `[name, role, optionalPhotoPath]`. Place approved portraits in `public/assets/team/` and add the path as the optional third value, e.g. `/assets/team/luca-ferrari.jpg`. The circle uses a cropped portrait (object-fit: cover) when available and initials when no image is supplied or the image cannot load. The open position uses a plus sign.

## Structure

- `src/app.js`: React pages and reusable components
- `src/content.js`: editable preview text
- `src/imported-content.js`: original page migration data (initially empty)
- `src/styles.css`: theme tokens and responsive styles
- `public/assets/`: six SVG logos; wordmarks tightly cropped via viewBox
- `scripts/import_content.py`: migration utility

Palette: Graphite #2B2D31, Soft Charcoal #44474D, Copper #B07A55, Muted Steel Blue #6B8599, Ice Blue / Mist #DCE6EF, Warm Off-White #F7F5F2. Darker copper text used for contrast.

The included `dist/` directory is a production build. For future edits, run `npm ci && npm run build` again. Deploy the build using the included Netlify configuration, which provides the SPA path fallback. This revision has not been deployed.

The project built successfully using Vite. DOM-based smoke tests passed for Home, Projects, About Us, the 404 page, mobile menu state, project anchors, team and alumni entries, visible branding, and optional portrait and failed-image initials fallbacks. A visual browser check could not be completed in the available environment; review desktop and mobile layouts in your own browser before publishing.

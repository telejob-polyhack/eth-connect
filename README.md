# ETH Connect / Telejob redesign

Responsive React + Vite concept using the supplied six colors and SVG logo variants. Preview routes: `/`, `/about-us/`, `/projects/`.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL Vite prints. `npm run build` creates a production bundle; `npm run preview` previews it. Configure the static host to rewrite unknown paths to `index.html`.

## Original content migration (required before launch)

Indexed Home, Projects and About Us pages were available, but direct access to raw HTML was blocked. **Initial preview uses summaries and available section labels, not verbatim source content.** Photos, history, project links, videos, counters and all original text are not fully recovered. No missing counters or photographs were invented. Body references to Telejob are retained while the visual identity uses ETH Connect. With permission to reuse original content, run the included importer while the original site is accessible:

```sh
python3 -m pip install -r requirements.txt
npm run import:content
npm run dev
```

Or save full rendered HTML into a folder (`index.html`, `about-us.html`, `projects.html` and additional URL slugs), then run `python3 scripts/import_content.py --local ./source-pages`.

The importer crawls navigation and page links (up to 40 pages), extracts original content sections, strips old styling and scripts, resolves media and links, and writes `src/imported-content.js`. Imported pages use the original section/column structure styled with the new theme rather than the custom preview composition. Automated extraction is not a certified full migration: compare to the WordPress export, review `migration-report.json`, verify links, counters, videos, form functionality, and copy authorized media locally before switching domains. Forms link to the original site since no new backend was specified. To restore preview mode, reset `src/imported-content.js` to its three empty exports.

## Structure

- `src/app.js`: React pages and reusable components
- `src/content.js`: editable preview text
- `src/imported-content.js`: original page migration data (initially empty)
- `src/styles.css`: theme tokens and responsive styles
- `public/assets/`: six SVG logos; wordmarks tightly cropped via viewBox
- `scripts/import_content.py`: migration utility

Palette: Graphite #2B2D31, Soft Charcoal #44474D, Copper #B07A55, Muted Steel Blue #6B8599, Ice Blue / Mist #DCE6EF, Warm Off-White #F7F5F2. Darker copper text used for contrast.

The project has not been deployed. Network installation of Vite was not available here; run `npm install && npm run build` before deployment.

Offline browser check: homepage, projects and about pages rendered using a locally available React runtime; mobile navigation and horizontal overflow were checked. The standalone HTML preview uses hash routing for convenience; the Vite project uses normal paths.

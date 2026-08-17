# AGENTS.md

## Cursor Cloud specific instructions

This repo is a **static frontend handoff** for the "Viet Nguyen Branding" design system and the
"Định hướng hình ảnh thương hiệu" sales page. There is **no package manager, no build step, no
backend, no database, and no tests**. All source lives under `exports/sales-page-full/`.

### Running (dev)
- Serve the site with any static HTTP server from `exports/sales-page-full/`, e.g.
  `python3 -m http.server 8000` (Python 3 is preinstalled). Then open
  `http://localhost:8000/ui_kits/sales-page/index.html`.
- Serving over HTTP (not `file://`) is what enables the JSX dev entry `variant-c.html`,
  `fetch()` in `image-slot.js`, and the `scraps/mobile-check.html` iframe. The bundled
  `index.html` / `variant-a.html` / `variant-b.html` also open directly via `file://`.
- `variant-c.html` additionally loads React + Babel from `unpkg.com` at runtime, so it needs
  outbound network access; the bundled pages inline everything and work offline.

### Non-obvious gotchas
- The **"Phiên bản test"** A/B control panel in `index.html` is `hidden` by default. Reveal it by
  appending `?test` to the URL (any query string containing `test` works), e.g.
  `http://localhost:8000/ui_kits/sales-page/index.html?test`, then click the panel header to
  expand it. A/B selections persist to `localStorage`.
- There is **nothing to install** and **no lint/test/build commands**. Editing a source file
  (`content.js`, `cases.js`, `tokens/*.css`, `*.jsx`) then refreshing the browser is the full
  dev loop. Note the bundled `index.html` embeds compiled/inlined copies of the source; the raw
  `.jsx`/`.js` files are consumed live only by `variant-c.html`.

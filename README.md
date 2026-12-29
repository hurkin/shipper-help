# shipper-help

Help site built with [Docsify](https://docsify.js.org/). Everything in `docs/`
is served as-is: no build step, no Node dependencies.

Site: https://support.shipperxl.com/

## Editing

- `docs/instructions/`: guides. Add a page, then list it in `docs/instructions/_sidebar.md`.
- `docs/release-notes/`: one file per release, in two sections: `## ShipperXL` (shipper-ui, shipper-svc,
  shipper-api, shipper-windows, shipper-reports and so on), then `## Hurkin Console` (haal-ui, haal-api).
  List it in `docs/release-notes/_sidebar.md` and in the tables in `docs/release-notes/README.md`, which has one
  for each section, linked with `?id=shipperxl` and `?id=hurkin-console`. A release without Console changes needs
  no sections, and is only in the first table.
- `docs/context/`: context-sensitive help, one file per SHP feature mnemonic (the
  screen's help button passes it). Its sidebar and overview page are generated, grouped
  into Screens, Mobile and Reports. `docs/context/A004.md` opens at
  `https://support.shipperxl.com/#/context/A004`. The mnemonic appears only
  in the file name and URL, never in the page text.
  A screen with no feature has a page named in shipper-ui's nav config instead:
  Admin > Settings opens `docs/context/settings.md`.
- `docs/assets/`: shared images. Embed one with Obsidian's `![[mobile-menu.png]]`
  (optionally `![[mobile-menu.png|alt text]]` or `![[mobile-menu.png|400]]` for width);
  a plugin in `docs/index.html` turns it into an image from `docs/assets/`.
- Pictures of the web app (`web-*`, `booking-*`, `awo-*` and others) are taken by a script
  with made-up data. Rerun it when a screen changes: see `scripts/screenshots/README.md`.
- Screenshots still to be captured are marked `Screenshot placeholder` with the
  file name to save them as (`grep -rn "Screenshot placeholder" docs`).

After adding, removing, retitling or editing any page, run `python scripts/build-index.py`.
It rebuilds `docs/context/_sidebar.md`, `docs/context/README.md`, `docs/search-index.json`
and `docs/search-meta.js` (the prebuilt search index and its cache-busting version). Pages
in the other sections are searchable once they are in their `_sidebar.md`.

The sidebar is hidden when the site is framed (shipper-ui's help panel) or opened with
`?sidebar=0`, e.g. `#/context/A004?sidebar=0`. The home page's web app banner is shown
only in ShipperXL Desktop (WebView2), or when previewed with `?desktop=1`.

Use relative links and image paths only (e.g. `images/foo.png`, `../`), never paths starting with `/`.
Each section's `_sidebar.md` links are relative to that section's folder.

## Local preview

```sh
python -m http.server 3000 --directory docs
```

Then open http://localhost:3000.

## Publishing (one-time setup)

1. Repo Settings > Pages > Source: "Deploy from a branch"
2. Branch: `main`, Folder: `/docs`
3. Custom domain (`docs/CNAME`): `support.shipperxl.com` (`https://support.shipperxl.com/`)

After that, every push to `main` updates the site.

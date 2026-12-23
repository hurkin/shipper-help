# Screenshots

Takes the help site's pictures of the web app: the real app from `../shipper-ui`,
filled with made-up data. Nothing signs in or reaches an API or a database. The
data is in `data.mjs`, and this repo is public, so never put real records in it.

Retake them after a screen changes:

```sh
cd scripts/screenshots
npm install            # first time
npm run shots          # every picture, into docs/assets
npm run shots -- queue # only those with "queue" in the name
npm run signin         # signing in and the Hurkin Console
```

- `shots.mjs` lists each picture: its file name, the page it opens, and what to
  do and crop.
- `mock.mjs` answers the app's requests from `data.mjs`. Requests it has no data for
  are listed at the end of a run and show as empty.
- `signin.mjs` takes the `signin-*`, `console-*` and `web-manage-users` pictures, from
  `../shipper-ui`, `../haal-ui` and haal-api's approval page, with its data in the script.
  The approval email's and page's words are copied from haal-api: update them if they change.
- `SHIPPER_UI=` another copy of shipper-ui. `OUT=` another folder for the pictures.
  `CHROME=` the browser to use. `DEBUG=` a folder for a picture of each failure.

Look at the pictures before committing them.

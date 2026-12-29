# AGENTS.md

The ShipperXL help site, built with Docsify. Editing, the search index, local preview and publishing are in `README.md`.

## Local preview
- Always serve the preview to the LAN, not only to this computer: `python3 -m http.server 3000 --bind 0.0.0.0 --directory docs`. Never bind it to `127.0.0.1` or `localhost`.
- Give the user the LAN link, `http://<LAN address>:3000/` (`hostname -I` lists the addresses), not only the localhost one, and check that it answers on that address first.

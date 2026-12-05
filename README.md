# PDF Vault

Offline PDF library with vault folders, highlights, comments, bookmarks, search, outline and thumbnails.

Runs as a **desktop app** (Tauri) or an **installable web app** (PWA). pdf.js is bundled, so it works fully offline.

## Features (today)

- Vault folders (pick a folder of PDFs)
- Library: favourites, tags, status, sorting, rename, delete, duplicates, reading stats
- Reader: text selection, highlights, comments, bookmarks, find-in-document, outline, thumbnails
- Themes: light / sepia / dark
- Data stored in `.pdfvault.json` at the root of your vault (localStorage as backup)
- Sync the vault folder with Syncthing / Dropbox / etc. to move between devices

## Not built yet

- Table-of-contents editor
- Region copy as image
- OCR

## Run as web app / PWA

```bash
npm install
npm run serve
```

Open the printed `http://localhost:3000` URL in Chrome or Edge. Use “Install” in the address bar to add it as an app. Opening a vault folder with write access needs Chrome or Edge (File System Access API).

## Build the desktop app

**Requirements:** Node 18+, recent Rust (rustup), and [Tauri platform prerequisites](https://tauri.app/start/prerequisites/).

```bash
npm install
npm run icons          # once – generates src-tauri/icons from app-icon.png
npm run dev            # desktop window with live reload
npm run build          # installers under src-tauri/target/release/bundle/
```

## Project layout

```
src/                   # frontend (HTML/CSS/JS + pdf.js)
  index.html
  vendor/pdf.min.js
  vendor/pdf.worker.min.js
  ...
src-tauri/             # Rust / Tauri shell
  src/main.rs
  capabilities/default.json
  tauri.conf.json
```

## Missing large assets on first clone

- `src/vendor/pdf.worker.min.js` (~1 MB) – download from Mozilla pdf.js releases or copy from a full checkout.
- Icons under `src-tauri/icons/` – run `npm run icons` after placing `app-icon.png`.

## License

Private / unlicensed for now.

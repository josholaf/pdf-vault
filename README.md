# PDF Vault

Offline PDF library: vault folders, highlights, comments, bookmarks, search, outline and thumbnails.

Runs as a **desktop app** (Tauri) or an **installable web app** (PWA). pdf.js is bundled, so it works offline.

## Status — v0.1.0 draft

**Web / PWA builds and runs.**  
Desktop (Tauri) structure is ready; compile needs a machine with recent Rust (≥1.80).

### Features in this draft
- Open a vault folder (or drop / add individual PDFs)
- Library grid + list, search, folder tree
- Reader with text selection → highlight (4 colours) + notes
- Bookmarks, find-in-book, outline, page thumbnails
- Light / system dark theme
- Progress bar per book, localStorage persistence
- PWA installable + service worker cache

### Not yet
- Tags / favourites / reading status filters
- Stats / duplicate finder
- Reader sepia/dark page modes
- TOC editor, OCR, region-as-image

## Run (web)

```bash
# from project root
python3 -m http.server 3000 --directory src
# or: npx serve src
```

Open http://localhost:3000 in Chrome or Edge.  
Use “Install” in the address bar for the PWA.  
Folder access (write) requires Chrome / Edge.

## Desktop (Tauri)

```bash
npm install
npm run icons    # once
npm run dev      # live window
npm run build    # installers in src-tauri/target/release/bundle/
```

Requires Node 18+, Rust (rustup, recent stable), and [Tauri prerequisites](https://tauri.app/start/prerequisites/).

## Layout

```
src/                 frontend (single HTML + local pdf.js)
  index.html
  vendor/pdf.min.js
  vendor/pdf.worker.min.js
  …
src-tauri/           Rust shell
```

## License

Private for now.

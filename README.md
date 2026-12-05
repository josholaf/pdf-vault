# PDF Vault

Offline PDF library: vault folders, highlights, comments, bookmarks, search, outline and thumbnails.

Runs as a **desktop app** (Tauri) or an **installable web app** (PWA). pdf.js loads from CDN on first run and is then cached by the service worker, so it works offline after the first visit.

## Features
- Open a vault folder; the folder is remembered across restarts (browser and desktop)
- Folder tree (expand/collapse, create subfolders), library grid + list, search
- Reader: page navigation, page input, keyboard arrows
- Text selection -> highlight (4 colours), per-page notes
- Bookmarks, document outline, page thumbnails
- Light / dark theme, progress bar per book, localStorage persistence
- PWA installable + service worker cache

### Not yet
- Tags / favourites / reading status filters
- Stats / duplicate finder
- Reader sepia/dark page modes
- TOC editor, OCR, region-as-image
- Drag-and-drop into folders (use your file manager for moves)

## Run (web)

```bash
# from project root
python3 -m http.server 3000 --directory src
# or: npx serve src
```

Open http://localhost:3000 in Chrome or Edge.
Use "Install" in the address bar for the PWA.
Folder access (read/write) requires Chrome / Edge.

## Desktop (Tauri) - build the installer

```bash
npm install
npm run icons   # writes src-tauri/icons/ (no deps, no source image needed)
npm run dev     # live window for testing
npm run build   # installers in src-tauri/target/release/bundle/
```

The Windows installer lands in src-tauri/target/release/bundle/nsis/ (and msi/).
Requires Node 18+, Rust (rustup, recent stable), and [Tauri prerequisites](https://tauri.app/start/prerequisites/).

## Layout

```
src/                   frontend (single HTML, pdf.js from CDN + SW cache)
  index.html
scripts/gen-icons.mjs  icon generator (pure Node, writes every format)
src-tauri/             Rust shell
```

## License

Private for now.

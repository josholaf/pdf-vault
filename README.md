# PDF Vault

Offline PDF library: vault folders, highlights, comments, bookmarks, search, outline and thumbnails.

Runs as a **desktop app** (Tauri) or an **installable web app** (PWA).

## Status — v0.1.0

**Web / PWA ready.**  
Desktop builds run on GitHub Actions (Windows runner).

### Features
- Open a vault folder (or drop / add individual PDFs)
- Library grid + list, search, folder tree
- Reader: text selection → highlight (4 colours) + notes
- Bookmarks, find-in-book, outline, page thumbnails
- Light / system dark theme
- Progress per book (localStorage)
- PWA installable + service worker

### Not yet
- Tags / favourites / reading status
- Stats / duplicates
- Reader sepia / dark page modes
- TOC editor, OCR

## Use the release (no local build needed)

1. Go to **[Releases](https://github.com/josholaf/pdf-vault/releases)**
2. Download `pdf-vault-web.zip`
3. Unzip and open `index.html` in **Chrome or Edge** (or serve the folder)

To create / refresh a release:  
**Actions → Release → Run workflow** → enter `v0.1.0` (or any `v*`).

## Desktop (Windows)

The **Desktop build (Windows)** workflow produces `.exe` / `.msi` installers as artifacts.  
Trigger it from the Actions tab (or it runs on every push to `main`).

## Develop locally

```bash
# Web only
python3 -m http.server 3000 --directory src

# Full Tauri (needs Node 18+, Rust via rustup)
npm install
npm run icons
npm run dev
npm run build
```

## Layout

```
src/                 frontend + local pdf.js
src-tauri/           Tauri / Rust shell
.github/workflows/   CI: Windows desktop + Release
```

## License

Private for now.

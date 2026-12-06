# PDF Vault

A local-first PDF library for organising documents into folders and reading them with bookmarks, notes and highlights.

PDF Vault is available as a Windows desktop application (Tauri) and as an installable web app (PWA). Your PDF files stay in the vault folder you choose; reading annotations and progress are stored locally on the device.

## Features

- **Local PDF library** — open an existing folder and browse PDFs in a folder tree
- **Grid and list views** — search your library and switch between layouts
- **PDF reader** — page navigation, document outline and page thumbnails
- **Reading tools** — text highlights in four colours, per-page notes and bookmarks
- **Reading progress** — remembers the last page and progress for each document
- **Light and dark themes**
- **Offline-ready PWA** — the app shell and PDF.js are cached after the first successful load

## Test build

The first test release is distributed as Windows installers:

- `.exe` — NSIS installer
- `.msi` — Windows Installer package

Download the installers from the **Assets** section of a [GitHub Release](https://github.com/josholaf/pdf-vault/releases). These are early test builds; back up important PDFs and do not rely on this version as the only copy of annotations or reading records.

## Run as a web app

Use a current version of Chrome or Edge. Folder access uses the File System Access API and requires a secure context (localhost or HTTPS).

```bash
python3 -m http.server 3000 --directory src
```

Open http://localhost:3000 and choose **Open vault**.

## Build the Windows desktop app

Requirements: Node.js 20, Rust stable, and the [Tauri Windows prerequisites](https://tauri.app/start/prerequisites/).

```bash
npm install
npm run icons
npm run dev
```

To build installers:

```bash
npm run build
```

Installers are written to `src-tauri/target/release/bundle/nsis/` and `src-tauri/target/release/bundle/msi/`.

## Release process

Push a version tag to build and publish a prerelease automatically:

```bash
git tag v0.1.0-test
git push origin v0.1.0-test
```

GitHub Actions builds both Windows installer formats and attaches them to the prerelease.

## Current limitations

- PDF.js is loaded from a CDN on first use; offline reading requires that it has been cached successfully.
- Folder access in the browser is currently supported in Chromium-based browsers.
- OCR, tags, duplicate detection, advanced reading modes and drag-and-drop organisation are not included yet.

## License

Private for now.

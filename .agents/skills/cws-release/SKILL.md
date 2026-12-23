---
name: cws-release
description: >-
  Runbook for preparing and packaging a Chrome Web Store release of Dart - Command Palette
  (version bumps, icon/screenshot regeneration via studio.html, gh-pages privacy updates,
  and clean ZIP packaging). Use when releasing a new version or updating store assets.
---

# Chrome Web Store Release Runbook (Dart - Command Palette)

Follow this procedure whenever bumping versions, refreshing screenshots/promo tiles, or updating public store pages.

## 1. Bump Version & Sync Metadata
1. Update `"version"` in `manifest.json` (semver; must be strictly greater than the published version).
2. Keep `"name": "Dart - Command Palette"` (plain hyphen `-`, no em dash `—`) and `"description"` <= 132 chars with no third-party trademarks (no `"Raycast"`).
3. Update `CHROMEWEBSTORE.md` (Last Updated date, Detailed Description if user-facing features changed, Permissions Justification if manifest changed, and Version History table).

## 2. Regenerate Icons (Only If Mascot SVG Changed)
- Master SVGs live in `store-assets/dart-icon.svg` (128/48px, 96×96 art + 16px transparent margin) and `store-assets/dart-icon-16.svg` (tight 16px framing).
- Render via inline `data:image/svg+xml` onto `<canvas>` in Chrome (avoids `file://` canvas tainting) to export exact RGBA PNGs to `icons/icon-128.png`, `icons/icon-48.png`, and `icons/icon-16.png`.

## 3. Regenerate Screenshots & Promo Tiles (Only If UI Changed)
1. Open `file:///home/juan/dev/projects/command-palette-chrome-extension/store-assets/studio.html` via `chrome-devtools-mcp` (`new_page`) and resize to `1500×900`.
   - `studio.html` mounts the real `CommandPaletteUI` with `createMockTransport` and `.cp-window-static` so the dialog stays visible.
2. Call `take_snapshot` to get the `uid` for each `scene-*` region (`scene-01`..`scene-05`, `scene-small-promo`, `scene-marquee-promo`).
3. Call `take_screenshot` by `uid` saving to `/tmp/cws-*.png` (MCP restricts writes outside `/tmp/`), then move into `store-assets/screenshots/` and `store-assets/promo/`.
4. Verify with `file store-assets/screenshots/*.png store-assets/promo/*.png`: all must be exact dimensions (`1280×800`, `440×280`, `1400×560`) and `8-bit/color RGB` (no alpha).

## 4. Update Public Site (`gh-pages` Only)
- Never put public landing/privacy pages in `docs/`.
- If `privacy.html` or the public landing page needs edits, update them on the orphan `gh-pages` branch (`.nojekyll`, `dart-icon.svg`, `index.html`, `privacy.html`) and push `origin gh-pages`.

## 5. Build, Verify & Publish Release
1. Run `./scripts/package-extension.sh` — validates MV3, char limits, trademark checks, and PNG dimensions, then writes `dist/dart-command-palette-v<version>.zip` (runtime files only).
2. Commit the release changes on `main`, create an annotated tag matching `manifest.json`, and push both:
   ```bash
   git tag -a "v<version>" -m "Release v<version>"
   git push origin main --follow-tags
   ```
   Pushing a `v*` tag automatically runs `.github/workflows/release.yml`, which re-validates `manifest.json`, builds the runtime ZIP + `SHA256SUMS.txt`, extracts highlights from `CHROMEWEBSTORE.md`, and publishes the GitHub Release.
3. Provide the Windows WSL path for uploading in the Chrome Web Store Developer Dashboard:
   `\\wsl.localhost\Ubuntu\home\juan\dev\projects\command-palette-chrome-extension\dist\dart-command-palette-v<version>.zip`
4. Note: Chrome Web Store only accepts a YouTube URL for promo videos (not direct `.mp4` uploads).

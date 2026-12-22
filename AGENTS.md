# AGENTS.md — Command Palette Chrome Extension

Auto-loaded project context and active invariants. Keep this file concise (< 100 lines); deep rationale lives in `docs/decisions.md` and visual flows live in `docs/architecture.md`.

## Project Overview

Raycast-inspired Command Palette for Google Chrome built on **Manifest V3** using **pure Vanilla JS + CSS** (zero build step, zero runtime dependencies; folder loads directly via `chrome://extensions` → *Load unpacked*).

## Codebase Map

- `manifest.json` — MV3 manifest, `_execute_action` shortcut (`Ctrl+Shift+K` / `Cmd+Shift+K`), minimal permissions.
- `background/service-worker.js` — Action trigger listener, on-demand script injection, restricted-URL popup fallback, and `chrome.tabs` / `chrome.windows` action handlers.
- `content/overlay.js` — On-demand Shadow DOM host (`#command-palette-ext-host`), stylesheet loader, open/close transitions, and page focus restoration.
- `DESIGN.md` — Strict Stitch/`@google/design.md` visual specification (YAML tokens + 8 canonical sections) for the "Raycast Glass" design system.
- `shared/palette-core.js` — Single `CommandPaletteUI` class, `CommandPaletteUI.primitives` DOM helpers, and `createMockTransport` shared by overlay, popup, and showcase.
- `shared/palette.css` — Single layered design-system stylesheet (`--cp-*` tokens, auto OS + `[data-theme]` Dark/Light themes, accessibility fallbacks, atomic & composite UI).
- `popup/popup.html` & `popup/popup.js` — Fallback UI shell for restricted pages (`chrome://`, Web Store, New Tab) and standalone popup window fallback.
- `docs/` — Internal-only developer documentation: architecture guide (`docs/architecture.md`), indexed decision log (`docs/decisions.md`), animated SVGs (`docs/assets/`), architecture playground (`docs/index.html`), and design system showcase (`docs/design-system.html`).
- `CHROMEWEBSTORE.md` — Single source of truth for Chrome Web Store listing copy, permission justifications, privacy disclosures, and release history.
- `scripts/package-extension.sh` — Pre-flight validator and zero-build runtime ZIP packager (`dist/dart-command-palette-v<version>.zip`).
- `store-assets/` — Master Hummingbird SVGs (`dart-icon*.svg`), deterministic `studio.html`, and captured CWS screenshots/promo tiles (excluded from release ZIP).

## Active Architectural Invariants

1. **Zero Build Step (`DEC-001`)**: Plain ES2022+ JavaScript and CSS only. Do not introduce bundlers, TypeScript compilation, or npm runtime packages unless an explicit new decision supersedes `DEC-001`.
2. **On-Demand Injection & Minimal Permissions (`DEC-002`)**: Do **not** add static `content_scripts` or `<all_urls>` host permissions. Keep permissions minimal (`tabs`, `activeTab`, `scripting`) and inject `shared/palette-core.js` + `content/overlay.js` via `chrome.scripting.executeScript` only when triggered.
3. **Hybrid Restricted-Page Fallback (`DEC-003`)**: Non-injectable URLs (`chrome://`, `chrome-extension://`, `edge://`, `about:`, `view-source:`, `devtools://`, Chrome Web Store) must gracefully fall back to `chrome.action.openPopup` (with temporary per-tab popup reset) or a centered `chrome.windows.create` popup window.
4. **Shadow DOM Isolation & Max Stacking (`DEC-004`)**: The in-page overlay must mount inside `#command-palette-ext-host` with `all: initial`, `z-index: 2147483647` ($2^{31}-1$), and an isolated Shadow DOM loading `shared/palette.css` so host and palette styles never collide. Also stop `keydown` propagation inside the palette so host shortcuts do not hijack input.
5. **Single Shared UI Core (`DEC-005`)**: All search, rendering, shortcut, and Action Panel features belong in `shared/palette-core.js` (`CommandPaletteUI`) so overlay mode and popup mode stay 100% feature-identical.
6. **Safe Tab Sleeping (`DEC-006`)**: Use native `chrome.tabs.discard`. Never discard the active tab; bulk sleep (`SLEEP_OTHER_TABS`) must skip active, pinned, audible, and already-discarded tabs.
7. **Design System Source of Truth (`DEC-008`)**: Follow `DESIGN.md` and use `--cp-*` CSS custom properties in `shared/palette.css` + `CommandPaletteUI.primitives` in `shared/palette-core.js` for all UI additions. Keep all styles in single-file `shared/palette.css` (no `@import`) and support both Dark/Light themes, `:focus-visible`, `prefers-reduced-motion`, and `prefers-reduced-transparency`.
8. **Internal Docs vs. Public `gh-pages` & CWS Brand (`DEC-009`)**: Keep `docs/` strictly for internal developer documentation — never point GitHub Pages at `main /docs` or add public store pages to `docs/`. Host public-facing pages (`index.html`, `privacy.html`, `dart-icon.svg`) exclusively on the orphan `gh-pages` branch. Keep store copy trademark-safe (no `"Raycast"` mentions) and use the hyphenated brand name `Dart - Command Palette`.

## Shared Memory & Decision Workflow

- **Before changing architecture or permissions:** Read lines `1–50` (the **Decision Index**) of `docs/decisions.md` to check active decisions without loading the entire file.
- **When a decision is made or revised:** Activate the `record-decision` skill (`.agents/skills/record-decision/SKILL.md`) in the same task to log `DEC-XXX` in `docs/decisions.md` and sync affected invariants here.

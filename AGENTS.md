# AGENTS.md — Command Palette Chrome Extension

Auto-loaded project context and active invariants. Keep this file concise (< 100 lines); deep rationale lives in `docs/decisions.md` and visual flows live in `docs/architecture.md`.

## Project Overview

Raycast-inspired Command Palette for Google Chrome built on **Manifest V3** using **pure Vanilla JS + CSS** (zero build step, zero runtime dependencies; folder loads directly via `chrome://extensions` → *Load unpacked*).

## Codebase Map

- `manifest.json` — MV3 manifest, `_execute_action` shortcut (`Ctrl+Shift+K` / `Cmd+Shift+K`), minimal permissions.
- `background/service-worker.js` — Action trigger listener, on-demand script injection, restricted-URL popup fallback, and `chrome.tabs` / `chrome.windows` action handlers.
- `content/overlay.js` — On-demand Shadow DOM host (`#command-palette-ext-host`), stylesheet loader, open/close transitions, and page focus restoration.
- `shared/palette-core.js` — Single `CommandPaletteUI` class shared by both overlay and popup (fuzzy search, ranking, keyboard navigation, Raycast-style Action Panel, toasts).
- `shared/palette.css` — Auto dark/light glassmorphic tokens (`prefers-color-scheme`) and `prefers-reduced-motion` support.
- `popup/popup.html` & `popup/popup.js` — Fallback UI shell for restricted pages (`chrome://`, Web Store, New Tab) and standalone popup window fallback.
- `docs/` — Architecture guide (`docs/architecture.md`), indexed decision log (`docs/decisions.md`), animated SVGs (`docs/assets/`), and interactive HTML playground (`docs/index.html`).

## Active Architectural Invariants

1. **Zero Build Step (`DEC-001`)**: Plain ES2022+ JavaScript and CSS only. Do not introduce bundlers, TypeScript compilation, or npm runtime packages unless an explicit new decision supersedes `DEC-001`.
2. **On-Demand Injection & Minimal Permissions (`DEC-002`)**: Do **not** add static `content_scripts` or `<all_urls>` host permissions. Keep permissions minimal (`tabs`, `activeTab`, `scripting`) and inject `shared/palette-core.js` + `content/overlay.js` via `chrome.scripting.executeScript` only when triggered.
3. **Hybrid Restricted-Page Fallback (`DEC-003`)**: Non-injectable URLs (`chrome://`, `chrome-extension://`, `edge://`, `about:`, `view-source:`, `devtools://`, Chrome Web Store) must gracefully fall back to `chrome.action.openPopup` (with temporary per-tab popup reset) or a centered `chrome.windows.create` popup window.
4. **Shadow DOM Isolation & Max Stacking (`DEC-004`)**: The in-page overlay must mount inside `#command-palette-ext-host` with `all: initial`, `z-index: 2147483647` ($2^{31}-1$), and an isolated Shadow DOM loading `shared/palette.css` so host and palette styles never collide. Also stop `keydown` propagation inside the palette so host shortcuts do not hijack input.
5. **Single Shared UI Core (`DEC-005`)**: All search, rendering, shortcut, and Action Panel features belong in `shared/palette-core.js` (`CommandPaletteUI`) so overlay mode and popup mode stay 100% feature-identical.
6. **Safe Tab Sleeping (`DEC-006`)**: Use native `chrome.tabs.discard`. Never discard the active tab; bulk sleep (`SLEEP_OTHER_TABS`) must skip active, pinned, audible, and already-discarded tabs.

## Shared Memory & Decision Workflow

- **Before changing architecture or permissions:** Read lines `1–50` (the **Decision Index**) of `docs/decisions.md` to check active decisions without loading the entire file.
- **When a decision is made or revised:** Activate the `record-decision` skill (`.agents/skills/record-decision/SKILL.md`) in the same task to log `DEC-XXX` in `docs/decisions.md` and sync affected invariants here.

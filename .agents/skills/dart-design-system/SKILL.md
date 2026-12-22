---
name: dart-design-system
description: >-
  Enforces the Dart Glass design system (DESIGN.md, --cp-* CSS tokens,
  CommandPaletteUI.primitives, Shadow DOM isolation, Dark/Light & accessibility
  fallbacks, and docs/design-system.html parity) when adding, modifying, or
  reviewing any UI, CSS, icons, motion, or views in Dart - Command Palette.
  Also bridges Emil Kowalski's UI/motion craft skills to Dart's zero-build
  Vanilla JS + CSS architecture.
---

# Dart Glass Design System Skill

Use this skill whenever designing, implementing, or reviewing any UI surface, CSS rule, icon, animation, or new view (e.g., sub-views, Preferences, Action Panel additions) in **Dart - Command Palette**.

## 1. Read the Source of Truth First

Before editing CSS or DOM code:
1. Read `DESIGN.md` at the repo root (tokens, typography, layout, elevation, motion, brand/iconography, primitives, and Do's/Don'ts).
2. Check existing `--cp-*` custom properties in `shared/palette.css` and DOM factory helpers in `shared/palette-core.js` (`CommandPaletteUI.primitives`) before introducing any new class or token.

## 2. Non-Negotiable Dart UI Invariants

- **Zero-Build Vanilla JS + CSS (`DEC-001`):** No React, Tailwind, Framer Motion, CSS preprocessors, bundlers, or npm runtime dependencies. Express all UI via `CommandPaletteUI.primitives` / `document.createElement` and plain CSS.
- **Single-File Shadow DOM Stylesheet (`DEC-004`, `DEC-008`):** Put all styles in `shared/palette.css` under its existing layered sections. Never add `@import` rules or external web fonts (causes FOUC / CSP issues inside `#command-palette-ext-host` Shadow DOM).
- **Dual-Mode Parity (`DEC-005`):** Implement every UI feature inside `shared/palette-core.js` (`CommandPaletteUI`) so in-page Shadow DOM overlay (`mode: 'overlay'`) and restricted-page popup (`mode: 'popup'`) stay 100% identical.
- **Tokens Only:** Use `--cp-*` CSS custom properties exclusively for colors, typography, radii, spacing, shadows, and motion. Never hardcode hex or raw `rgba()` literals inside component rules.
- **Brand & Iconography (`DEC-009`):** Always use **Dart - Command Palette** (or **Dart** in compact chrome) — never third-party launcher trademarks. Keep in-palette SVGs `15×15px`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"` inside `24×24px` `.cp-item-icon` boxes.
- **Accent Restraint:** Reserve `--cp-accent` (Coral/Rose) for the search caret, fuzzy match underline, brand dot, primary CTAs, active toggles, and command icons — never for large passive backgrounds.
- **Keyboard & Focus Discipline:** Keep `.cp-input` borderless with virtual list selection (`.cp-selected`), apply `:focus-visible` (`--cp-focus-ring`) to all `Tab`-focusable controls, and keep `keydown` `stopPropagation()` intact so host pages never hijack shortcuts.
- **Themes & Accessibility Fallbacks:** Every new surface/control must work cleanly in:
  - Dark mode (default) and Light mode (`prefers-color-scheme: light` & `[data-theme="light"]`)
  - `@media (prefers-reduced-motion: reduce)` (disable transitions/animations)
  - `@media (prefers-reduced-transparency: reduce)` (swap to solid surface tokens, `backdrop-filter: none`)

## 3. Companion Craft Skills (Vanilla JS/CSS Bridge)

This repo includes curated UI/motion craft skills in `.agents/skills/`. Pair them with this skill as follows — **always translating any React/Framer Motion examples into pure CSS transitions/keyframes + Vanilla JS**:

- **`emil-design-eng`** — Component polish, subtle borders/shadows, hover/press states, popover origins, and visual hierarchy.
- **`animate`** — Designing new transitions (curves, durations, exit speed, whether to animate at all). Prefer Dart's existing `--cp-ease-spring`, `--cp-ease-in`, and `--cp-duration-*` tokens.
- **`review-animations`** — Auditing motion changes before finalizing a PR/diff.
- **`animation-performance`** — Ensuring composite-only properties (`opacity`, `transform`, `background-color`); never animate layout properties (`width`, `height`, `top`, `left`).
- **`interrupt-ui`** — Verifying rapid keyboard/open/close/Action Panel transitions stay interruptible without jumps or locked input.
- **`break-ui`** — Stress-testing rows, subtitles, pills, and empty states against worst-case tab titles, long URLs, emojis, non-Latin text, and zero/huge counts.

## 4. Sync & Validation Checklist

Whenever you add or modify design tokens, components, or primitives:
1. **Update `shared/palette.css` & `shared/palette-core.js`** using existing layering and `CommandPaletteUI.primitives`.
2. **Update `docs/design-system.html`** so the live interactive showcase stays in sync with every token and primitive (Dark + Light previews).
3. **Update `DESIGN.md`** if any token value, component spec, or guideline changed.
4. **Lint `DESIGN.md` on-demand** (zero repo dependencies added):
   ```bash
   pnpm dlx @google/design.md lint DESIGN.md
   ```
   Confirm **0 errors**, **0 `broken-ref`**, **0 `missing-primary`**, and **0 `contrast-ratio`** warnings (note: `orphaned-tokens` warnings for alternate light/semantic tokens are expected in a dual-theme palette).

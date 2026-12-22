---
version: "1.1.0"
name: "Dart Glass — Dart Command Palette Design System"
description: "Tactile, keyboard-first glassmorphic design system for Dart - Command Palette, supporting automatic OS Dark/Light sync and isolated Shadow DOM rendering."
colors:
  primary: "#FF6363"
  dark:
    backdrop: "rgba(8, 10, 14, 0.46)"
    surface: "rgba(24, 25, 30, 0.88)"
    surface-elevated: "rgba(34, 36, 44, 0.96)"
    surface-footer: "rgba(18, 19, 24, 0.72)"
    surface-solid: "#18191E"
    border: "rgba(255, 255, 255, 0.11)"
    border-subtle: "rgba(255, 255, 255, 0.065)"
    text: "#F4F5F7"
    text-secondary: "rgba(244, 245, 247, 0.56)"
    text-muted: "rgba(244, 245, 247, 0.36)"
    accent: "#FF6363"
    accent-text: "#FF8585"
    accent-soft: "rgba(255, 99, 99, 0.16)"
    blue: "#60A5FA"
    purple: "#C084FC"
    green: "#4ADE80"
    amber: "#FBBF24"
    danger: "#F87171"
  light:
    backdrop: "rgba(15, 23, 42, 0.26)"
    surface: "rgba(250, 250, 252, 0.88)"
    surface-elevated: "rgba(255, 255, 255, 0.96)"
    surface-footer: "rgba(242, 243, 247, 0.78)"
    surface-solid: "#FAFAFC"
    border: "rgba(15, 23, 42, 0.11)"
    border-subtle: "rgba(15, 23, 42, 0.07)"
    text: "#111827"
    text-secondary: "rgba(17, 24, 39, 0.58)"
    text-muted: "rgba(17, 24, 39, 0.38)"
    accent: "#E11D48"
    accent-text: "#BE123C"
    accent-soft: "rgba(225, 29, 72, 0.11)"
    blue: "#2563EB"
    purple: "#7C3AED"
    green: "#16A34A"
    amber: "#D97706"
    danger: "#DC2626"
typography:
  search-input:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 450
    lineHeight: "22px"
  row-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: "1.25"
  row-subtitle:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 450
    lineHeight: "1.4"
  section-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.04em"
  status-pill:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "10.5px"
    fontWeight: 600
    lineHeight: "14px"
  code:
    fontFamily: "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.3"
rounded:
  2xs: "3px"
  xs: "5px"
  sm: "6px"
  md: "9px"
  lg: "11px"
  xl: "14px"
  full: "9999px"
spacing:
  0-5: "2px"
  1: "4px"
  1-5: "6px"
  2: "8px"
  2-5: "10px"
  3: "12px"
  3-5: "14px"
  4: "16px"
  5: "20px"
  6: "24px"
  10: "40px"
components:
  window:
    width: "660px"
    height: "500px"
    rounded: "{rounded.xl}"
    backgroundColor: "{colors.dark.surface-solid}"
    textColor: "{colors.dark.text}"
    typography: "{typography.search-input}"
  row:
    padding: "{spacing.2}"
    rounded: "{rounded.md}"
    backgroundColor: "{colors.dark.surface-solid}"
    textColor: "{colors.dark.text}"
    typography: "{typography.row-title}"
  pill:
    padding: "{spacing.0-5}"
    rounded: "{rounded.xs}"
    backgroundColor: "{colors.dark.surface-solid}"
    textColor: "{colors.dark.accent-text}"
    typography: "{typography.status-pill}"
  kbd:
    width: "20px"
    height: "20px"
    rounded: "{rounded.xs}"
    backgroundColor: "{colors.dark.surface-elevated}"
    textColor: "{colors.dark.text-secondary}"
    typography: "{typography.code}"
  action-panel:
    width: "272px"
    padding: "{spacing.1-5}"
    rounded: "{rounded.lg}"
    backgroundColor: "{colors.dark.surface-elevated}"
    textColor: "{colors.dark.text}"
    typography: "{typography.row-title}"
  button:
    height: "28px"
    padding: "{spacing.2-5}"
    rounded: "{rounded.sm}"
    backgroundColor: "{colors.dark.surface-elevated}"
    textColor: "{colors.dark.text}"
    typography: "{typography.row-subtitle}"
  toggle:
    width: "34px"
    height: "20px"
    rounded: "{rounded.full}"
    backgroundColor: "{colors.primary}"
---

# Dart Glass — Command Palette Design System

> **Source of Truth:** Implemented in `shared/palette.css` (tokens & components) and `shared/palette-core.js` (`CommandPaletteUI.primitives`). Preview every token and component live in `docs/design-system.html`.

## Overview

**Dart Glass** is a calm, high-speed, native-feeling Chrome launcher interface for **Dart - Command Palette**. It prioritizes keyboard velocity, effortless legibility over arbitrary third-party websites, and tactile translucency without visual clutter.

- **Aesthetic Direction:** Precision Charcoal Glass (dark default) and Frosted Alabaster Glass (light mode), anchored by a single expressive **Coral / Rose** accent for the input caret, fuzzy match underline, brand dot, and primary actions.
- **Zero-Build Native Craft (`DEC-001`):** Pure CSS Custom Properties (`--cp-*`) and Vanilla JS DOM primitives with zero runtime dependencies and zero stylesheet `@import` waterfalls inside the Shadow DOM (`DEC-004`).
- **Dual-Mode Parity (`DEC-005`):** Every token and component renders identically in both the in-page Shadow DOM overlay (`content/overlay.js`) and the restricted-page popup (`popup/popup.html`).

## Brand & Iconography

- **Brand Identity (`DEC-009`):** Always refer to the extension as **Dart - Command Palette** (or **Dart** in compact UI chrome). Never reference third-party launcher trademarks in UI copy or store surfaces.
- **Hummingbird Mascot:** Geometric hummingbird darting up-right inside an obsidian squircle (`#252833` → `#14161D` with subtle white top-rim stroke), coral-rose swept wings (`#FF8566` → `#FF4757` primary, `#E63E4D` → `#B8293D` secondary), and a silver-white body (`#FFFFFF` → `#D8E1EC`).
  - Master vectors live in `store-assets/dart-icon.svg` (full-detail `128×128` with `16px` safe margin) and `store-assets/dart-icon-16.svg` (optically simplified `16×16` toolbar mark); runtime PNGs live in `icons/`.
- **In-Palette UI Icons:** Render inside `24×24px` `.cp-item-icon` boxes (`--cp-radius-sm`):
  - **Tab Favicons:** `16×16px` crisp bitmap with `3px` (`--cp-radius-2xs`) corner clip.
  - **Command & Action SVGs:** `15×15px` inline `<svg>`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`. Use `.cp-icon-command` (Coral soft) for commands and `.cp-icon-nav` (Blue soft) for navigation items.

## Colors

Themes sync automatically with the OS via `@media (prefers-color-scheme: light)` and can be overridden explicitly on any host, root, or preview container via `data-theme="dark"` or `data-theme="light"`.

### Surface & Foreground Token Mapping

| Semantic Role | CSS Custom Property | Dark (Default) | Light (`prefers-color-scheme` / `data-theme="light"`) |
| :--- | :--- | :--- | :--- |
| Overlay Backdrop | `--cp-backdrop` | `rgba(8, 10, 14, 0.46)` | `rgba(15, 23, 42, 0.26)` |
| Primary Glass Surface | `--cp-surface` | `rgba(24, 25, 30, 0.88)` | `rgba(250, 250, 252, 0.88)` |
| Elevated Popover Glass | `--cp-surface-elevated` | `rgba(34, 36, 44, 0.96)` | `rgba(255, 255, 255, 0.96)` |
| Footer Bar Surface | `--cp-surface-footer` | `rgba(18, 19, 24, 0.72)` | `rgba(242, 243, 247, 0.78)` |
| Solid Fallback Surface | `--cp-surface-solid` | `#18191e` | `#fafafc` |
| Primary Border | `--cp-border` | `rgba(255, 255, 255, 0.11)` | `rgba(15, 23, 42, 0.11)` |
| Subtle Hairline Divider | `--cp-border-subtle` | `rgba(255, 255, 255, 0.065)` | `rgba(15, 23, 42, 0.07)` |
| Primary Text | `--cp-text` | `#f4f5f7` | `#111827` |
| Secondary Text | `--cp-text-secondary` | `rgba(244, 245, 247, 0.56)` | `rgba(17, 24, 39, 0.58)` |
| Muted / Placeholder Text | `--cp-text-muted` | `rgba(244, 245, 247, 0.36)` | `rgba(17, 24, 39, 0.38)` |
| Row Hover Fill | `--cp-row-hover` | `rgba(255, 255, 255, 0.055)` | `rgba(15, 23, 42, 0.045)` |
| Row Selected Fill | `--cp-row-selected` | `rgba(255, 255, 255, 0.105)` | `rgba(15, 23, 42, 0.085)` |
| Focus Ring | `--cp-focus-ring` | `0 0 0 2px rgba(255, 99, 99, 0.55)` | `0 0 0 2px rgba(225, 29, 72, 0.45)` |

### Brand Accent & Semantic Status Colors

| Role | CSS Token | Soft Tint Token | Dark Value | Light Value | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Brand Accent | `--cp-accent` | `--cp-accent-soft` | `#ff6363` | `#e11d48` | Caret, fuzzy match underline, brand dot, command icons, primary button, active toggle |
| Active / Success | `--cp-green` | `--cp-green-soft` | `#4ade80` | `#16a34a` | `Active` tab pill, positive feedback toasts |
| Sleeping Tab | `--cp-purple` | `--cp-purple-soft` | `#c084fc` | `#7c3aed` | `Sleeping` (`discarded`) tab pill |
| Pinned Tab | `--cp-amber` | `--cp-amber-soft` | `#fbbf24` | `#d97706` | `Pinned` tab pill |
| Audio / Navigation | `--cp-blue` | `--cp-blue-soft` | `#60a5fa` | `#2563eb` | `Playing` audio pill, Quick Navigate icons |
| Muted / Destructive | `--cp-danger` | `--cp-danger-soft` | `#f87171` | `#dc2626` | `Muted` pill, close/delete actions, error toasts |

## Typography

The system relies exclusively on native OS UI fonts (`--cp-font`) for zero web-font download latency and crisp subpixel rendering across macOS, Linux, and Windows, paired with `--cp-mono` for technical references.

| Token | Value | Weight Token | Role |
| :--- | :--- | :--- | :--- |
| `--cp-text-lg` | `16px` | `--cp-weight-regular` (`450`) | Primary search input (`.cp-input`) |
| `--cp-text-md` | `13.5px` | `--cp-weight-medium` (`500`) | Result row titles, action panel rows, setting labels, empty state title |
| `--cp-text-sm` | `12px` | `--cp-weight-regular` / `500` | Domain subtitles, footer bar, chips, buttons, selects, empty hint |
| `--cp-text-xs` | `11px` | `--cp-weight-semibold` (`600`) | Uppercase section headers (`letter-spacing: 0.04em`), keycaps, toasts, action panel header |
| `--cp-text-2xs` | `10.5px` | `--cp-weight-semibold` (`600`) | Compact semantic status pills (`.cp-pill`) |

- Fuzzy search matches (`mark.cp-match`) keep the foreground text crisp (`--cp-text`, `--cp-weight-bold: 700`) and underline matched characters with `--cp-accent` (`1.5px` thickness, `2px` offset) instead of heavy background highlight blocks.

## Layout

The palette uses a tight, high-density spatial rhythm built on a `2px` / `4px` micro-grid so 7–9 tabs remain immediately scannable without scrolling.

- **Overlay Placement:** Centered horizontally inside `.cp-backdrop`, offset from the top by `min(14vh, 128px)` with `16px` (`--cp-space-4`) horizontal viewport breathing room.
- **Window Dimensions:** `max-width: 660px` (`--cp-window-max-w`), `max-height: min(500px, 72vh)` (`--cp-window-max-h`). Popup mode fills `640×480px` (`--cp-popup-w` × `--cp-popup-h`) edge-to-edge without outer border radius or drop shadow.
- **Vertical Anatomy (Flex Column):**
  1. **Search Header (`.cp-header`):** Fixed height, `13px 16px` padding, `10px` gap, hairline bottom divider.
  2. **Scrollable List (`.cp-list`):** `flex: 1`, `6px 8px 8px` padding, `6px` custom pill scrollbar.
  3. **Footer Bar (`.cp-footer`):** Fixed height, `8px 14px` padding, left status/toast slot + right primary/actions shortcut controls.
- **Row Layout (`.cp-item`):** Single-line horizontal flex row (`padding: 8px 10px`, `gap: 10px`) — `24px` icon box → flexible `title` (max 72%, ellipsis) + `subtitle` (domain/description, ellipsis) → right-aligned status pills & hover quick actions.

## Elevation & Depth

Depth is communicated through **layered translucency, specular top rim lighting, and multi-stop ambient shadows** rather than heavy opaque borders.

- **Layer 0 — Backdrop (`.cp-backdrop`):** `z-index: 2147483647` (`--cp-z-overlay`, $2^{31}-1$ per `DEC-004`), `backdrop-filter: blur(8px)`.
- **Layer 1 — Primary Window (`.cp-window`):** `backdrop-filter: blur(28px) saturate(165%)`, `1px solid var(--cp-border)`, inner top specular highlight (`--cp-inner-glow`), and three-layer ambient shadow (`--cp-shadow`).
- **Layer 2 — Action Panel Popover (`.cp-action-panel`):** Anchored bottom-right (`right: 12px; bottom: 44px; z-index: 20`), higher opacity (`0.96`), stronger rim shadow (`--cp-popover-shadow`).
- **Motion System:**
  - **Spring Enter (`--cp-ease-spring`):** `cubic-bezier(0.16, 1, 0.3, 1)` — Window (`220ms`, `translateY(-10px) scale(0.975)` → identity), Action Panel (`170ms`, `bottom right` origin), Toast (`180ms`), Toggle thumb (`160ms`).
  - **Fast Exit (`--cp-ease-in`):** `cubic-bezier(0.4, 0, 1, 1)` — `120ms` crisp dismissal so the palette never feels sluggish.
  - **Micro-hover (`--cp-duration-instant`):** `90ms ease` for row selection, chips, buttons, and quick actions.
- **Accessibility Fallbacks:**
  - `@media (prefers-reduced-motion: reduce)` disables all transitions/animations and sets `scroll-behavior: auto`.
  - `@media (prefers-reduced-transparency: reduce)` swaps translucent surfaces to solid tokens (`--cp-surface-solid`, `--cp-surface-elevated-solid`, `--cp-surface-footer-solid`) and zeros blur radii.

## Shapes

Nested containers step down cleanly in corner radius to maintain optical concentricity:

| Token | Value | Components |
| :--- | :--- | :--- |
| `--cp-radius-xl` | `14px` | Main Palette Window (`.cp-window`) |
| `--cp-radius-lg` | `11px` | Action Panel Popover (`.cp-action-panel`) |
| `--cp-radius-md` | `9px` | List Result Rows (`.cp-item`), Setting Rows (`.cp-setting-row`) |
| `--cp-radius-sm` | `6px` | Icon Boxes (`.cp-item-icon`), Quick/Clear/Footer/Back Buttons, Chips, Compact Buttons, Selects, Toasts, Action Rows |
| `--cp-radius-xs` | `5px` | Status Pills (`.cp-pill`), Keycap Badges (`.cp-kbd`) |
| `--cp-radius-2xs` | `3px` | Inner Favicon Image Clip |
| `--cp-radius-full` | `9999px` | Brand Dot, Toggle Switch Track & Thumb, Scrollbar Thumb |

## Components

All primitives are available as CSS classes in `shared/palette.css` and DOM factory helpers on `CommandPaletteUI.primitives` in `shared/palette-core.js`.

### Core Palette Components
- **Palette Window (`.cp-window`) & Backdrop (`.cp-backdrop`):** Glassmorphic modal shell (`role="dialog"`, `aria-modal="true"`). Use `.cp-window-static` when embedding inside documentation or previews without backdrop transitions.
- **Search Header (`.cp-header`, `.cp-input`, `.cp-clear-btn`):** Borderless `16px` input with Coral caret and conditional clear button (`.cp-visible`).
- **Result Row (`.cp-item`):** Supports `.cp-selected` (virtual keyboard focus), `.cp-sleeping` (`opacity: 0.62` on icon/title), and `.cp-removing` (slide-out exit). Reveals `.cp-quick-actions` on hover or selection.
- **Icon Container (`.cp-item-icon`):** `24×24px` container (`16×16px` favicon or `15×15px` `2px`-stroke SVG). Variants: default neutral, `.cp-icon-command` (Coral soft), `.cp-icon-nav` (Blue soft).
- **Status Pill (`.cp-pill`):** Compact semantic tag — `.cp-pill-active`, `.cp-pill-sleep`, `.cp-pill-pin`, `.cp-pill-muted`, `.cp-pill-audio`.
- **Keycap Badge (`.cp-kbd`, `.cp-kbd-group`):** `20px` min-square keycap with subtle top-lit border; auto-adapts modifier glyphs (`⌘`/`⌥` on macOS, `Ctrl`/`Alt` elsewhere).
- **Action Panel (`.cp-action-panel`, `.cp-action-row`):** Floating command menu (`Cmd/Ctrl+K`) with `.cp-action-selected`, `.cp-action-danger`, and `.cp-action-disabled` states.
- **Footer Bar & Toast (`.cp-footer`, `.cp-toast`, `.cp-toast-error`):** Displays live tab counts + brand dot on the left (temporarily swapped for a `2.2s` spring-in toast on feedback) and primary/actions triggers on the right.

### Near-Term View Primitives (Sub-views & Preferences)
- **Scope / Filter Chip (`.cp-chip`, `.cp-chip-active`):** `24px`-tall interactive filter tag for scoping search results (e.g., `Tabs`, `Sleeping`, `Audio`, `Commands`).
- **Sub-view Navigation (`.cp-back-btn`, `.cp-breadcrumb`):** `24×24px` back icon button + breadcrumb label for entering sub-views inside the header.
- **Dividers (`.cp-divider`, `.cp-footer-divider`):** `1px` horizontal section separator and `14px` vertical footer separator.
- **Compact Button (`.cp-btn`):** `28px` height (`24px` with `.cp-btn-sm`). Variants: default secondary, `.cp-btn-primary` (Coral), `.cp-btn-ghost`, `.cp-btn-danger`.
- **Toggle Switch (`.cp-toggle`):** `34×20px` `role="switch"` pill with spring-animated thumb (`aria-checked="true"` fills with `--cp-accent`).
- **Compact Select (`.cp-select`) & Setting Row (`.cp-setting-row`):** Native `<select>` styled with glass control tokens, paired with label/description rows for future Preferences views.

## Do's and Don'ts

- **Do** use `--cp-*` tokens exclusively for all colors, radii, spacing, typography, shadows, and motion — never hardcode hex colors or raw `rgba()` values inside new component rules.
- **Do** isolate all in-page UI inside `#command-palette-ext-host` Shadow DOM (`all: initial`, `z-index: 2147483647`) and call `e.stopPropagation()` on `keydown` inside the palette so host pages cannot steal styles or keystrokes.
- **Do** keep the main search input (`.cp-input`) borderless with virtual list selection (`.cp-selected`), while applying `:focus-visible` (`--cp-focus-ring`) to all `Tab`-focusable buttons, chips, toggles, and selects.
- **Do** preserve both Dark and Light theme legibility (test components over dark, light, and high-contrast colorful backgrounds in `docs/design-system.html`).
- **Don't** introduce external CSS frameworks, web fonts, build bundlers, or nested `@import` stylesheets into `shared/palette.css` (`DEC-001`, `DEC-004`).
- **Don't** overuse the Coral accent (`--cp-accent`) for passive containers or large backgrounds — reserve it for active focus, fuzzy match underlines, primary CTAs, and command identity so the glass remains calm and scannable.
- **Don't** animate layout properties (`width`, `height`, `top`, `left`); animate only `opacity`, `transform`, and `background-color`, and respect `prefers-reduced-motion: reduce`.

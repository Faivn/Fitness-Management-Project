# Foundry Design Tokens

> **Status: approved 1 Dec 2026.** These are the token values for Direction B, "Iris Forge", from [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) (decisions P1–P12 in §13). Anything tied to an open decision (O1–O8) is marked where it appears. If a value changes, update both files together.

**Naming.** Pencil variable names match the CSS custom properties without the `--` prefix. For example, `surface-base` in Pencil is `--surface-base` in CSS.

**Themes.** Colour tokens have one value per theme, on Pencil's `mode` axis (`light` and `dark`). Every other token has a single value.

**Usage.** Components use semantic tokens (§2 onwards). Primitives (§1) are used only to define the semantic tokens.

---

## 1. Colour primitives

All values are hex, generated in OKLCH.

| Token | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `neutral-*` | `#fcfbf8` | `#f6f4f1` | `#eae7e3` | `#dcd9d4` | `#a8a49f` | `#6f6f76` | `#54545c` | `#3f3f47` | `#25252e` | `#16161e` | `#0d0e14` |
| `iris-*` | `#f9f9ff` | `#f0f0ff` | `#e2e0ff` | `#ccc7ff` | `#aca1ff` | `#8873f7` | `#6d4edf` | `#5739ba` | `#422991` | `#2b1a62` | `#1a0f41` |
| `ember-*` | `#fff5f1` | `#ffe9df` | `#ffd2bf` | `#ffb597` | `#ff9067` | `#f46c38` | `#df500c` | `#b83c00` | `#8e2d00` | `#671f00` | `#451402` |
| `success-*` | `#f6fcf7` | `#e7f7ec` | `#cfefd8` | `#aae0bc` | `#73c692` | `#2ca564` | `#008843` | `#006e31` | `#005423` | `#003715` | `#00230b` |
| `warning-*` | `#fff9ec` | `#ffefcf` | `#ffe0a4` | `#ffcb6f` | `#fcb442` | `#e89d00` | `#bd7d00` | `#976200` | `#754b00` | `#553600` | `#3a2400` |
| `critical-*` | `#fff7f6` | `#ffebe8` | `#ffd7d1` | `#ffb8b0` | `#ff8880` | `#e9504d` | `#cd1526` | `#a90017` | `#83000d` | `#590007` | `#3a0003` |
| `info-*` | `#f5fbff` | `#e6f5ff` | `#cbeafe` | `#a4d9f9` | `#69bcea` | `#0f97d1` | `#0079b7` | `#006097` | `#004974` | `#00304e` | `#001e33` |

`white` = `#ffffff`.

Additional dark-theme values (not on a ramp):

| Token | Value |
| --- | --- |
| `ink-surface-1` | `#121219` |
| `ink-surface-2` | `#1d1d26` |
| `ink-surface-3` | `#23232d` |
| `ink-border` | `#2d2d36` |
| `ink-border-strong` | `#686871` |
| `paper-border-strong` | `#95928d` |

---

## 2. Semantic colour tokens

### 2.1 Surfaces

| Token | Light | Dark |
| --- | --- | --- |
| `surface-canvas` | `#f6f4f1` | `#0d0e14` |
| `surface-base` | `#fcfbf8` | `#121219` |
| `surface-panel` | `#ffffff` | `#16161e` |
| `surface-raised` | `#ffffff` | `#1d1d26` |
| `surface-sunken` | `#f6f4f1` | `#0d0e14` |
| `surface-overlay` | `#ffffff` | `#23232d` |
| `surface-inverse` | `#0d0e14` | `#fcfbf8` |
| `scrim` | `rgba(13,14,20,0.32)` | `rgba(0,0,0,0.60)` |

### 2.2 Text

| Token | Light | Dark | Contrast on `surface-base` |
| --- | --- | --- | --- |
| `text-primary` | `#0d0e14` | `#fcfbf8` | 18.6 / 18.6 |
| `text-secondary` | `#3f3f47` | `#dcd9d4` | — |
| `text-muted` | `#6f6f76` | `#a8a49f` | 4.8 / 7.8 |
| `text-disabled` | `#a8a49f` | `#54545c` | (not required) |
| `text-inverse` | `#fcfbf8` | `#0d0e14` | — |
| `text-link` | `#5739ba` | `#ccc7ff` | — |

### 2.3 Borders

| Token | Light | Dark | Note |
| --- | --- | --- | --- |
| `border-subtle` | `#eae7e3` | `#23232d` | Decorative dividers only |
| `border-default` | `#dcd9d4` | `#2d2d36` | Cards, rows, menus |
| `border-strong` | `#95928d` | `#686871` | Input edges. 3.0:1 (light) and 3.3:1 (dark). |
| `border-focus` | `#8873f7` | `#aca1ff` | Focus ring |

### 2.4 Action (decisions: iris)

| Token | Light | Dark |
| --- | --- | --- |
| `action-primary-bg` | `#6d4edf` | `#aca1ff` |
| `action-primary-hover` | `#5739ba` | `#ccc7ff` |
| `action-primary-pressed` | `#422991` | `#8873f7` |
| `action-primary-fg` | `#ffffff` | `#0d0e14` |
| `action-subtle-bg` | `#f0f0ff` | `#252046` |
| `action-subtle-fg` | `#5739ba` | `#ccc7ff` |
| `action-secondary-bg` | `#ffffff` | `#1d1d26` |
| `action-secondary-border` | `#dcd9d4` | `#2d2d36` |
| `action-secondary-fg` | `#0d0e14` | `#fcfbf8` |
| `action-danger-bg` | `#cd1526` | `#cd1526` |
| `action-danger-hover` | `#a90017` | `#e9504d` |
| `action-danger-fg` | `#ffffff` | `#ffffff` |

### 2.5 Draft layer

| Token | Light | Dark |
| --- | --- | --- |
| `draft-surface` | `#f9f9ff` | `#1d1b30` |
| `draft-border` | `#8873f7` | `#7669cd` |
| `draft-fg` | `#5739ba` | `#ccc7ff` |

### 2.6 Agent (ember)

| Token | Light | Dark |
| --- | --- | --- |
| `agent-fg` | `#b83c00` | `#ffb597` |
| `agent-subtle` | `#fff5f1` | `#3e1b0e` |
| `agent-solid` | `#f46c38` | `#ff9067` |
| `agent-gradient-from` | `#6d4edf` | `#aca1ff` |
| `agent-gradient-to` | `#f46c38` | `#ff9067` |
| `agent-gradient-angle` | `135` | `135` |

### 2.7 Status

| Token | Light | Dark |
| --- | --- | --- |
| `success-fg` | `#006e31` | `#aae0bc` |
| `success-bg` | `#f6fcf7` | `#0d2818` |
| `success-border` | `#cfefd8` | `#005423` |
| `success-solid` | `#008843` | `#2ca564` |
| `warning-fg` | `#754b00` | `#ffcb6f` |
| `warning-bg` | `#fff9ec` | `#352206` |
| `warning-border` | `#ffe0a4` | `#754b00` |
| `warning-solid` | `#e89d00` | `#fcb442` |
| `critical-fg` | `#a90017` | `#ffb8b0` |
| `critical-bg` | `#fff7f6` | `#3c1715` |
| `critical-border` | `#ffd7d1` | `#83000d` |
| `critical-solid` | `#cd1526` | `#e9504d` |
| `info-fg` | `#006097` | `#a4d9f9` |
| `info-bg` | `#f5fbff` | `#0e2735` |
| `info-border` | `#cbeafe` | `#004974` |
| `info-solid` | `#0079b7` | `#0f97d1` |

On `*-solid` fills, text is white, except `warning-solid`, which takes `#0d0e14`.

### 2.8 Interaction states (overlays)

| Token | Light | Dark |
| --- | --- | --- |
| `state-hover` | `rgba(13,14,20,0.04)` | `rgba(252,251,248,0.05)` |
| `state-pressed` | `rgba(13,14,20,0.08)` | `rgba(252,251,248,0.09)` |
| `state-selected` | `rgba(109,78,223,0.08)` | `rgba(172,161,255,0.12)` |

### 2.9 Charts

| Token | Light | Dark |
| --- | --- | --- |
| `chart-1` | `#8873f7` | `#aca1ff` |
| `chart-2` | `#f46c38` | `#ff9067` |
| `chart-3` | `#0f97d1` | `#69bcea` |
| `chart-4` | `#2ca564` | `#73c692` |
| `chart-5` | `#e89d00` | `#fcb442` |

---

## 3. Typography

### 3.1 Families and weights

| Token | Value |
| --- | --- |
| `font-heading` | `"Instrument Sans", "Geist", system-ui, sans-serif` |
| `font-sans` | `"Geist", system-ui, -apple-system, "Segoe UI", sans-serif` |
| `font-mono` | `"Geist Mono", ui-monospace, "SF Mono", monospace` |
| `font-weight-regular` | `400` |
| `font-weight-medium` | `500` |
| `font-weight-semibold` | `600` |
| `font-weight-bold` | `700` (Instrument Sans only) |

### 3.2 Scale

Values are size / line height in px, with letter spacing in em.

| Token | Family | Size | Line height | Weight | Tracking |
| --- | --- | --- | --- | --- | --- |
| `type-display` | heading | 36 | 40 | 600 | -0.02 |
| `type-metric-xl` | heading, tabular | 40 | 44 | 600 | -0.02 |
| `type-heading-1` | heading | 28 | 34 | 600 | -0.015 |
| `type-heading-2` | heading | 22 | 28 | 600 | -0.01 |
| `type-heading-3` | heading | 18 | 24 | 600 | -0.005 |
| `type-title` | sans | 15 | 22 | 600 | 0 |
| `type-body-lg` | sans | 15 | 24 | 400 | 0 |
| `type-body` | sans | 14 | 20 | 400 | 0 |
| `type-body-strong` | sans | 14 | 20 | 500 | 0 |
| `type-body-sm` | sans | 13 | 18 | 400 | 0 |
| `type-caption` | sans | 12 | 16 | 400 | 0.005 |
| `type-label-xs` | sans | 11 | 14 | 500 | 0.04 |
| `type-mono-sm` | mono | 12 | 16 | 400 | 0 |

**In Pencil**, split each type token into number and string variables. For example, `type-body` becomes:
- `type-body-size` = 14
- `type-body-line` = 20
- `type-body-weight` = "400"
- `type-body-tracking` = 0

**In CSS**, use the same four custom properties per style, or a utility class per style.

---

## 4. Spacing

| Token | px |
| --- | --- |
| `space-0` | 0 |
| `space-0-5` | 2 |
| `space-1` | 4 |
| `space-1-5` | 6 |
| `space-2` | 8 |
| `space-3` | 12 |
| `space-4` | 16 |
| `space-5` | 20 |
| `space-6` | 24 |
| `space-8` | 32 |
| `space-10` | 40 |
| `space-12` | 48 |
| `space-16` | 64 |
| `space-20` | 80 |

---

## 5. Radii, borders and sizes

| Token | Value |
| --- | --- |
| `radius-xs` | 4 |
| `radius-sm` | 6 |
| `radius-md` | 8 |
| `radius-lg` | 12 |
| `radius-xl` | 16 |
| `radius-full` | 9999 |
| `border-width` | 1 |
| `border-width-draft` | 1.5 |
| `border-dash-draft` | `4 3` (dash, gap) |
| `focus-ring-width` | 2 |
| `focus-ring-offset` | 2 |
| `control-height-sm` | 28 |
| `control-height-md` | 32 |
| `control-height-lg` | 40 |
| `row-height-dense` | 36 (default not yet chosen: DESIGN_SYSTEM O4) |
| `row-height-comfortable` | 44 |
| `icon-sm` | 14 |
| `icon-md` | 16 |
| `icon-lg` | 20 |
| `icon-stroke` | 1.5 |

---

## 6. Elevation

| Token | Light | Dark |
| --- | --- | --- |
| `shadow-sm` | `0 1px 2px rgba(13,14,20,0.06)` | `0 1px 2px rgba(0,0,0,0.40)` |
| `shadow-md` | `0 4px 12px rgba(13,14,20,0.08), 0 1px 2px rgba(13,14,20,0.04)` | `0 4px 12px rgba(0,0,0,0.50), 0 0 0 1px rgba(252,251,248,0.04)` |
| `shadow-lg` | `0 12px 32px rgba(13,14,20,0.12), 0 2px 6px rgba(13,14,20,0.05)` | `0 12px 32px rgba(0,0,0,0.60), 0 0 0 1px rgba(252,251,248,0.05)` |
| `shadow-xl` | `0 24px 64px rgba(13,14,20,0.18)` | `0 24px 64px rgba(0,0,0,0.70)` |

---

## 7. Motion

| Token | Value |
| --- | --- |
| `duration-instant` | 80ms |
| `duration-fast` | 140ms |
| `duration-base` | 200ms |
| `duration-slow` | 280ms |
| `duration-deliberate` | 400ms |
| `stagger-approve` | 20ms (total capped at 400ms) |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| `ease-enter` | `cubic-bezier(0, 0, 0, 1)` |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` |

Under `prefers-reduced-motion: reduce`, every duration is 0ms.

---

## 8. Layout

| Token | Value |
| --- | --- |
| `bp-md` | 768 |
| `bp-lg` | 1200 |
| `bp-xl` | 1440 |
| `nav-width` | 240 |
| `nav-width-min` | 200 |
| `nav-width-max` | 280 |
| `nav-rail-width` | 56 |
| `conversation-min` | 420 |
| `conversation-review` | 380 |
| `conversation-floor` | 340 |
| `conversation-content-max` | 720 |
| `context-width` | 400 |
| `context-width-min` | 340 |
| `context-width-max` | 560 |
| `panel-header-height` | 52 |
| `panel-padding` | 16 |
| `conversation-padding` | 24 |
| `resize-handle-width` | 8 |

---

## 9. shadcn alias mapping

Foundry.pen already has these 24 shadcn slot names. Point each one at the Foundry token below so shadcn/ui components work unchanged. The light and dark values come from §2.

| shadcn slot | Foundry token |
| --- | --- |
| `background` | `surface-base` |
| `foreground` | `text-primary` |
| `card` | `surface-raised` |
| `card-foreground` | `text-primary` |
| `popover` | `surface-overlay` |
| `popover-foreground` | `text-primary` |
| `primary` | `action-primary-bg` |
| `primary-foreground` | `action-primary-fg` |
| `secondary` | `surface-sunken` |
| `secondary-foreground` | `text-primary` |
| `muted` | `surface-sunken` |
| `muted-foreground` | `text-muted` |
| `accent` | `#f6f4f1` light / `#23232d` dark (solid hover fill) |
| `accent-foreground` | `text-primary` |
| `destructive` | `action-danger-bg` |
| `destructive-foreground` | `action-danger-fg` |
| `border` | `border-default` |
| `input` | `border-strong` |
| `ring` | `border-focus` |
| `chart-1` … `chart-5` | `chart-1` … `chart-5` |

Non-colour variables already in Foundry.pen:

| Existing variable | Change to |
| --- | --- |
| `font-sans` | Geist |
| `font-heading` | Instrument Sans |
| `font-mono` | Geist Mono |
| `radius` | 8 (`radius-md`) |
| `text-xs` … `text-4xl` | Keep for Tailwind compatibility. Foundry components use the `type-*` tokens. |

These mappings were applied to Foundry.pen on 1 Dec 2026.

## 9a. Foundry.pen legacy `f-*` variables

Foundry.pen's Design System page was first built with its own `f-*` variables (copper accent, Inter Tight / Inter). They are kept so existing components keep working, but now hold Iris Forge values (themed on `mode`):

| `f-*` variable | Now equals |
| --- | --- |
| `f-ink`, `f-text` | `text-primary` |
| `f-bg` | `surface-panel` |
| `f-bg-secondary` | `surface-base` |
| `f-surface` | `#f6f4f1` light / `#1d1d26` dark |
| `f-text-secondary`, `f-text-tertiary` | `text-muted` (the old tertiary level failed contrast) |
| `f-border` | `border-subtle` |
| `f-border-strong` | `border-default` |
| `f-accent` | `action-primary-bg` (iris; was copper `#9E4E29`) |
| `f-accent-soft` | `action-subtle-bg` |
| `f-success` / `f-warning` / `f-critical` / `f-info` | `*-solid` |
| `f-success-text` / `f-warning-text` / `f-critical-text` | `*-fg` |
| `f-font-display` / `f-font-ui` / `f-font-mono` | Instrument Sans / Geist / Geist Mono |
| `f-radius-md` / `f-radius-lg` | 8 / 12 |
| `f-text-display` / `f-text-metric` / `f-text-h1` / `f-text-h2` | 36 / 40 / 22 (`heading-2`) / 15 (`title`) |

New work should use the Iris Forge names, not `f-*`. The imported Lunaris kit's `g:` variables are locked; Foundry values reach Lunaris components through instance overrides.

---

## 10. CSS example

```css
:root {
  --surface-base: #fcfbf8;
  --text-primary: #0d0e14;
  --action-primary-bg: #6d4edf;
  --action-primary-fg: #ffffff;
  --draft-surface: #f9f9ff;
  --draft-border: #8873f7;
  --radius-md: 8px;
  --space-4: 16px;
  --font-sans: "Geist", system-ui, sans-serif;
  /* … all tokens above … */

  /* shadcn aliases */
  --background: var(--surface-base);
  --primary: var(--action-primary-bg);
  --primary-foreground: var(--action-primary-fg);
}

[data-theme="dark"] {
  --surface-base: #121219;
  --text-primary: #fcfbf8;
  --action-primary-bg: #aca1ff;
  --action-primary-fg: #0d0e14;
  --draft-surface: #1d1b30;
  --draft-border: #7669cd;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-instant: 0ms;
    --duration-fast: 0ms;
    --duration-base: 0ms;
    --duration-slow: 0ms;
    --duration-deliberate: 0ms;
  }
}
```

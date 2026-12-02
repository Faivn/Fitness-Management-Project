# Foundry Design Tokens

> **Status: approved 1 Dec 2026; revision 2 (same day) applies the personalised ClickUp palette, "Violet & Bloom", and the pill/16 px corner rule.** These are the token values for Direction B, "Violet & Bloom", from [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) (decisions P1–P12 in §13). Anything tied to an open decision (O1–O8) is marked where it appears. If a value changes, update both files together.

**Naming.** Pencil variable names match the CSS custom properties without the `--` prefix. For example, `surface-base` in Pencil is `--surface-base` in CSS.

**Themes.** Colour tokens have one value per theme, on Pencil's `mode` axis (`light` and `dark`). Every other token has a single value.

**Usage.** Components use semantic tokens (§2 onwards). Primitives (§1) are used only to define the semantic tokens.

---

## 1. Colour primitives

All values are hex, generated in OKLCH.

| Token | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `neutral-*` | `#fafbfd` | `#f3f4f7` | `#e6e8ec` | `#d6d9de` | `#a1a5ab` | `#6c7077` | `#51555d` | `#3b4048` | `#22272f` | `#13171f` | `#0b0e14` |
| `violet-*` | `#f7f7ff` | `#eeedff` | `#dddbff` | `#c8c3ff` | `#ab9fff` | `#8e77ff` | `#7353e9` | `#5c40c0` | `#473097` | `#2d1d65` | `#1a0f41` |
| `bloom-*` | `#fff5f9` | `#ffe7f3` | `#ffcfe6` | `#ffb3d9` | `#ff90c5` | `#f66eb0` | `#d64992` | `#b03576` | `#88285a` | `#621b40` | `#42122a` |
| `success-*` | `#f6fcf7` | `#e7f7ec` | `#cfefd8` | `#aae0bc` | `#73c692` | `#2ca564` | `#008843` | `#006e31` | `#005423` | `#003715` | `#00230b` |
| `warning-*` | `#fff9eb` | `#fff2ce` | `#ffe399` | `#ffd363` | `#fbc024` | `#ecb000` | `#be8c00` | `#946d00` | `#715200` | `#533b00` | `#392800` |
| `critical-*` | `#fff7f6` | `#ffebe7` | `#ffd7cf` | `#ffb8ac` | `#ff887a` | `#e95145` | `#cd1819` | `#a90007` | `#830001` | `#590002` | `#3a0001` |
| `info-*` | `#f1faff` | `#def6ff` | `#bcedff` | `#93e0ff` | `#59c9f7` | `#11a7d7` | `#0084b3` | `#00688e` | `#00506d` | `#003449` | `#001f2d` |

`white` = `#ffffff`.

Additional dark-theme values (not on a ramp):

| Token | Value |
| --- | --- |
| `ink-surface-1` | `#0f1319` |
| `ink-surface-2` | `#1a1e26` |
| `ink-surface-3` | `#20242c` |
| `ink-border` | `#292e36` |
| `ink-border-strong` | `#656971` |
| `neutral-border-strong` | `#8f9298` |

---

## 2. Semantic colour tokens

### 2.1 Surfaces

| Token | Light | Dark |
| --- | --- | --- |
| `surface-canvas` | `#f3f4f7` | `#0b0e14` |
| `surface-base` | `#fafbfd` | `#0f1319` |
| `surface-panel` | `#ffffff` | `#13171f` |
| `surface-raised` | `#ffffff` | `#1a1e26` |
| `surface-sunken` | `#f3f4f7` | `#0b0e14` |
| `surface-overlay` | `#ffffff` | `#20242c` |
| `surface-inverse` | `#0b0e14` | `#fafbfd` |
| `scrim` | `rgba(11,14,20,0.32)` | `rgba(0,0,0,0.60)` |

### 2.2 Text

| Token | Light | Dark | Contrast on `surface-base` |
| --- | --- | --- | --- |
| `text-primary` | `#0b0e14` | `#fafbfd` | 18.6 / 18.6 |
| `text-secondary` | `#3b4048` | `#d6d9de` | — |
| `text-muted` | `#6c7077` | `#a1a5ab` | 4.8 / 7.8 |
| `text-disabled` | `#a1a5ab` | `#51555d` | (not required) |
| `text-inverse` | `#fafbfd` | `#0b0e14` | — |
| `text-link` | `#5c40c0` | `#c8c3ff` | — |

### 2.3 Borders

| Token | Light | Dark | Note |
| --- | --- | --- | --- |
| `border-subtle` | `#e6e8ec` | `#20242c` | Decorative dividers only |
| `border-default` | `#d6d9de` | `#292e36` | Cards, rows, menus |
| `border-strong` | `#8f9298` | `#656971` | Input edges. 3.1:1 (light) and 3.3:1 (dark). |
| `border-focus` | `#8e77ff` | `#ab9fff` | Focus ring |

### 2.4 Action (decisions: violet)

| Token | Light | Dark |
| --- | --- | --- |
| `action-primary-bg` | `#7353e9` | `#ab9fff` |
| `action-primary-hover` | `#5c40c0` | `#c8c3ff` |
| `action-primary-pressed` | `#473097` | `#8e77ff` |
| `action-primary-fg` | `#ffffff` | `#0b0e14` |
| `action-subtle-bg` | `#eeedff` | `#251f49` |
| `action-subtle-fg` | `#5c40c0` | `#c8c3ff` |
| `action-secondary-bg` | `#ffffff` | `#1a1e26` |
| `action-secondary-border` | `#d6d9de` | `#292e36` |
| `action-secondary-fg` | `#0b0e14` | `#fafbfd` |
| `action-danger-bg` | `#cd1819` | `#cd1819` |
| `action-danger-hover` | `#a90007` | `#e95145` |
| `action-danger-fg` | `#ffffff` | `#ffffff` |

### 2.5 Draft layer

| Token | Light | Dark |
| --- | --- | --- |
| `draft-surface` | `#f7f7ff` | `#1d1a32` |
| `draft-border` | `#8e77ff` | `#7c6dd9` |
| `draft-fg` | `#5c40c0` | `#c8c3ff` |

### 2.6 Agent (bloom)

| Token | Light | Dark |
| --- | --- | --- |
| `agent-fg` | `#b03576` | `#ffb3d9` |
| `agent-subtle` | `#fff5f9` | `#3c1929` |
| `agent-solid` | `#f66eb0` | `#ff90c5` |
| `agent-gradient-from` | `#7353e9` | `#ab9fff` |
| `agent-gradient-to` | `#f66eb0` | `#ff90c5` |
| `agent-gradient-angle` | `135` | `135` |

### 2.7 Status

| Token | Light | Dark |
| --- | --- | --- |
| `success-fg` | `#006e31` | `#aae0bc` |
| `success-bg` | `#f6fcf7` | `#0d2818` |
| `success-border` | `#cfefd8` | `#005423` |
| `success-solid` | `#008843` | `#2ca564` |
| `warning-fg` | `#715200` | `#ffd363` |
| `warning-bg` | `#fff9eb` | `#322405` |
| `warning-border` | `#ffe399` | `#715200` |
| `warning-solid` | `#ecb000` | `#fbc024` |
| `critical-fg` | `#d1242f` | `#ff6b61` |
| `critical-bg` | `#fff7f6` | `#3c1713` |
| `critical-border` | `#ffd7cf` | `#830001` |
| `critical-solid` | `#cd1819` | `#f85149` |
| `info-fg` | `#00688e` | `#93e0ff` |
| `info-bg` | `#f1faff` | `#0b2833` |
| `info-border` | `#bcedff` | `#00506d` |
| `info-solid` | `#00688e` | `#11a7d7` |

On `*-solid` fills, text is white, except `warning-solid`, which takes `#0b0e14`.

### 2.8 Interaction states (overlays)

| Token | Light | Dark |
| --- | --- | --- |
| `state-hover` | `rgba(11,14,20,0.04)` | `rgba(250,251,253,0.05)` |
| `state-pressed` | `rgba(11,14,20,0.08)` | `rgba(250,251,253,0.09)` |
| `state-selected` | `rgba(115,83,233,0.08)` | `rgba(171,159,255,0.12)` |

### 2.9 Charts

| Token | Light | Dark |
| --- | --- | --- |
| `chart-1` | `#8e77ff` | `#ab9fff` |
| `chart-2` | `#f66eb0` | `#ff90c5` |
| `chart-3` | `#11a7d7` | `#59c9f7` |
| `chart-4` | `#2ca564` | `#73c692` |
| `chart-5` | `#ecb000` | `#fbc024` |

---

## 2.10 Generative avatar palette

Avatars are mesh gradients drawn from `chart-1`…`chart-5`, `action-subtle-bg` and `agent-subtle`, seeded randomly per person per session (see DESIGN_SYSTEM.md §10.2). Library seeds: `a`…`f`.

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
| `radius-xs` | 4 (checkboxes only) |
| `radius-sm` | 6 (retired from new components) |
| `radius-md` | 8 (small tiles, tooltips) |
| `radius-lg` | 12 (options, menu items) |
| `radius-xl` | 16 (every container) |
| `radius-full` | 9999 (every control, avatars) |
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
| `shadow-sm` | `0 1px 2px rgba(11,14,20,0.06)` | `0 1px 2px rgba(0,0,0,0.40)` |
| `shadow-md` | `0 4px 12px rgba(11,14,20,0.08), 0 1px 2px rgba(11,14,20,0.04)` | `0 4px 12px rgba(0,0,0,0.50), 0 0 0 1px rgba(250,251,253,0.04)` |
| `shadow-lg` | `0 12px 32px rgba(11,14,20,0.12), 0 2px 6px rgba(11,14,20,0.05)` | `0 12px 32px rgba(0,0,0,0.60), 0 0 0 1px rgba(250,251,253,0.05)` |
| `shadow-xl` | `0 24px 64px rgba(11,14,20,0.18)` | `0 24px 64px rgba(0,0,0,0.70)` |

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
| `accent` | `#f3f4f7` light / `#20242c` dark (solid hover fill) |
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

Foundry.pen's Design System page was first built with its own `f-*` variables (copper accent, Inter Tight / Inter). They are kept so existing components keep working, but now hold Violet & Bloom values (themed on `mode`):

| `f-*` variable | Now equals |
| --- | --- |
| `f-ink`, `f-text` | `text-primary` |
| `f-bg` | `surface-panel` |
| `f-bg-secondary` | `surface-base` |
| `f-surface` | `#f3f4f7` light / `#1a1e26` dark |
| `f-text-secondary`, `f-text-tertiary` | `text-muted` (the old tertiary level failed contrast) |
| `f-border` | `border-subtle` |
| `f-border-strong` | `border-default` |
| `f-accent` | `action-primary-bg` (violet; was copper `#9E4E29`) |
| `f-accent-soft` | `action-subtle-bg` |
| `f-success` / `f-warning` / `f-critical` / `f-info` | `*-solid` |
| `f-success-text` / `f-warning-text` / `f-critical-text` | `*-fg` |
| `f-font-display` / `f-font-ui` / `f-font-mono` | Instrument Sans / Geist / Geist Mono |
| `f-radius-md` / `f-radius-lg` | 8 / 12 |
| `f-text-display` / `f-text-metric` / `f-text-h1` / `f-text-h2` | 36 / 40 / 22 (`heading-2`) / 15 (`title`) |

New work should use the Violet & Bloom names, not `f-*`. The imported Lunaris kit's `g:` variables are locked; Foundry values reach Lunaris components through instance overrides.

---

## 10. CSS example

```css
:root {
  --surface-base: #fafbfd;
  --text-primary: #0b0e14;
  --action-primary-bg: #7353e9;
  --action-primary-fg: #ffffff;
  --draft-surface: #f7f7ff;
  --draft-border: #8e77ff;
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
  --surface-base: #0f1319;
  --text-primary: #fafbfd;
  --action-primary-bg: #ab9fff;
  --action-primary-fg: #0b0e14;
  --draft-surface: #1d1a32;
  --draft-border: #7c6dd9;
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

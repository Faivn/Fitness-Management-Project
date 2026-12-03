# Foundry Design System

> **Status: approved 1 Dec 2026** (decisions P1–P12). **Revision 2, 1 Dec 2026:** the palette was replaced by a personalised ClickUp-based palette, "Violet & Bloom" (§2.4); colour jobs, tokens and contrast rules are unchanged. Corners and avatars were also revised (§6.4, §10.2). Items tagged **[Open]** still need decisions; see §13. This specification turns the product documents into a visual identity and design system. It builds on [PRD.md](../docs/PRD.md), [DESIGN_RESEARCH.md](../docs/DESIGN_RESEARCH.md) and [CORE_USER_FLOW.md](../docs/CORE_USER_FLOW.md). Token names and values live in [DESIGN_TOKENS.md](DESIGN_TOKENS.md), and the two files must stay in step.

## How to read this document

Every decision carries one of three tags:

| Tag | Meaning |
| --- | --- |
| **[Agreed]** | Already settled in the PRD or in the accepted decisions of CORE_USER_FLOW.md §11. |
| **[Approved]** | Proposed in this document and approved by the founder on 1 Dec 2026 (§13, P1–P12). |
| **[Open]** | Needs your input before it can be specified. No value has been chosen. |

All visual decisions (colour, type, spacing, shell sizes, motion) are **[Approved]**. §13 lists them, plus the questions that are still open.

---

## Contents

1. [Visual research principles](#1-visual-research-principles)
2. [Three colour directions](#2-three-colour-directions)
3. [Approved identity: Violet & Bloom](#3-approved-identity-violet--bloom-revision-2)
4. [Colour system](#4-colour-system)
5. [Typography](#5-typography)
6. [Foundations: spacing, layout, borders, radii, elevation, icons](#6-foundations)
7. [Motion and interaction principles](#7-motion-and-interaction-principles)
8. [Product design principles](#8-product-design-principles)
9. [Application shell](#9-application-shell)
10. [Component inventory and specifications](#10-component-inventory-and-specifications)
11. [Light and dark themes](#11-light-and-dark-themes)
12. [Pencil.dev implementation guide](#12-pencildev-implementation-guide)
13. [Decisions: approved and open](#13-decisions-approved-and-open)

---

## 1. Visual research principles

**Observed** (general patterns in the reference products; no new screen captures were gathered for this document):

| Reference | Observed pattern |
| --- | --- |
| ClickUp | A strong brand colour with a wider set of accent colours for spaces, tags and statuses. Brand personality shows in illustrations and onboarding more than in dense views. |
| Vercel | Near-monochrome surfaces, high contrast, a tight type system, and colour kept almost entirely for status. Precision comes from alignment and consistent borders, not decoration. |
| Linear | Dense lists with small, carefully weighted type. Very consistent row heights and hover states. Colour appears in small status icons rather than large fills. |
| Modern AI products | A distinct visual cue for AI activity (gradients, shimmer, a spark mark). Conversation surfaces are quiet, so content stands out. Thinking states show progress rather than a plain spinner. |

**Principles taken from them** (my interpretation):

1. **Colour carries meaning, not decoration.** One hue for decisions, one for the agent, and semantic colours for status. Everything else is neutral (from Vercel and Linear).
2. **Personality belongs in a few places.** Brand moments include the mark, empty states, the agent's activity and the goal headline. Dense views stay calm (from ClickUp).
3. **The agent needs its own visual signature.** It must be distinct from the founder's own content and from approved records (from AI products).
4. **Density comes from rhythm.** That means consistent row heights, a strict spacing scale and tabular numbers (from Linear).

**What Foundry must avoid:**
- The generic chatbot look: a centred bubble chat with a purple gradient everywhere.
- The generic project-management template: every status in a different saturated colour.

---

## 2. Three colour directions

Direction B is **[Approved]**. A and C are kept for the record and were not chosen. Each meets WCAG AA for text in both themes with the values given. Contrast was checked with the WCAG formula; ratios are noted where they matter. Green is used only as the semantic success colour, never as the brand.

### Direction A: Ink & Ember

**Rationale.** It takes the name literally: a foundry is dark metal and molten heat. Deep ink and warm paper neutrals, with one ember-orange accent. It's warm, crafted and very distinctive.

| Role | Light | Dark |
| --- | --- | --- |
| Primary (action) | Ember 700 `#b83c00` (white text 5.7:1) | Ember 400 `#ff9067` (ink text) |
| Secondary | Ink 950 `#0d0e14` | Paper 50 `#fcfbf8` |
| Accent | Ember 500 `#f46c38` (marks, highlights only) | Ember 400 |
| Neutrals | Warm paper `#fcfbf8` → ink `#0d0e14` | Same ramp, inverted |
| Semantic | Success green, warning must move to yellow (~hue 90), critical to crimson, info blue | Same, lighter steps |

**Example in the interface:** Approve buttons and the Needs you strip are ember. Drafts have an ember dashed edge. The conversation is warm paper on ink.

**Risk:** Orange as the action colour sits very close to warning and critical. An approve button that looks like an alert works against trust, so semantic colours have to be pushed apart, which weakens them.

### Direction B: Iris Forge (approved, then re-coloured as Violet & Bloom in §2.4)

**Rationale.** Warm ink neutrals keep the crafted quality of A. Iris, a blue-violet, becomes the colour of decisions: approve, focus, drafts awaiting approval and Needs you. Ember survives as the agent's signature, used in small amounts. Each colour has exactly one job.

| Role | Light | Dark |
| --- | --- | --- |
| Primary (decisions) | Iris 600 `#6d4edf` (white text 5.5:1) | Iris 400 `#aca1ff` (ink text 8.5:1) |
| Secondary | Ink 950 `#0d0e14` | Paper 50 `#fcfbf8` |
| Accent (agent) | Ember 500 `#f46c38` | Ember 400 `#ff9067` |
| Neutrals | Warm paper `#fcfbf8` → ink `#0d0e14` | Same ramp, inverted |
| Semantic | Success `#008843`, warning `#e89d00`, critical `#cd1526`, info `#0079b7` | Lighter steps on tinted dark fills |

**Example in the interface:**
- An approved task row is plain ink on white, with a neutral border.
- A draft task row has a faint iris wash and a dashed iris edge.
- A "Suggested" field label has a small ember spark.
- The Approve plan button is solid iris.
- The agent's thinking indicator is a slow iris-to-ember gradient.

### Direction C: Cobalt Signal

**Rationale.** Precise and technical. Cool grey neutrals with an electric cobalt action colour and a saffron accent. Very legible and confident.

| Role | Light | Dark |
| --- | --- | --- |
| Primary (action) | Cobalt 600 `#205bf7` (white text 5.4:1) | Cobalt 400 `#79adff` (ink text 8.5:1) |
| Secondary | Grey 950 `#0a0e12` | Grey 50 `#fbfcfd` |
| Accent | Saffron 500 `#f1ac00` (ink text 9.8:1) | Saffron 400 `#ffbd34` |
| Neutrals | Cool grey `#fbfcfd` → `#0a0e12` | Same ramp, inverted |
| Semantic | Success green, warning amber (close to saffron), critical red; info must move to cyan to stay apart from cobalt | Same, lighter steps |

**Example in the interface:** Cobalt approve buttons and focus rings, saffron for Needs you and agent marks, cool grey everywhere else.

**Risk:** Blue is the default colour of SaaS and project tools. Saffron also collides with warning amber.

### 2.4 Revision 2: Violet & Bloom (current)

At the founder's request, the approved structure from Direction B is kept, but the colours now come from ClickUp's brand palette, personalised:

| Role | ClickUp source | Foundry value (light / dark) | Change made |
| --- | --- | --- | --- |
| Decisions (was iris) | Violet `#7B68EE` | Violet 600 `#7353e9` / 400 `#ab9fff` | Hue nudged warmer; darkened for 5.1:1 white text |
| Agent (was ember) | Pink `#FD71AF` | Bloom 700 text `#b03576`, 500 marks `#f66eb0` / 300 `#ffb3d9`, 400 `#ff90c5` | Used only for the agent and its gradient |
| Info | Sky `#49CCF9` | Info 700 `#00688e` / 300 `#93e0ff` | Darkened for text contrast |
| Warning | Yellow `#FFC800` | Warning 500 `#ecb000`, 800 text `#715200` | Ink text on solid fills |
| Neutrals | Ink `#292D34` | Cool grey ramp, `#fafbfd` → `#0b0e14` | Replaces the warm paper ramp |

The violet-to-bloom gradient (ClickUp's signature) is kept to the agent only. The five chart colours double as the generative avatar palette (§10.2).

### Why B was chosen (original approval)

| Criterion | A · Ink & Ember | **B · Iris Forge** | C · Cobalt Signal |
| --- | --- | --- | --- |
| Distinctive | High | High | Low (generic blue) |
| Colour meanings stay separate | Weak (ember vs warning and critical) | **Strong (iris, ember, semantic are far apart in hue)** | Medium (cobalt vs info, saffron vs warning) |
| Draft vs approved contrast | Good | **Good** | Good |
| Agent has its own signature | No spare hue | **Ember** | Saffron (collides) |
| Fits "intelligent, trustworthy, expressive" | Expressive, less calm | **Balanced** | Trustworthy, less expressive |
| Risk of reading as a generic AI product | Low | Medium: violet is common in AI. Kept in check because iris is never used for gradients on content or large backgrounds. | Low |

---

## 3. Approved identity: Violet & Bloom (revision 2)

**[Approved]**

**Idea.** A personalised take on ClickUp's palette: vivid but disciplined. The interface is mostly cool neutrals. Colour appears where something waits for a decision (violet) or where the agent is at work (bloom).

**Colour jobs** (the most important rule in this system):

| Colour | Its only job | Never used for |
| --- | --- | --- |
| **Violet** | Decisions: primary buttons, approve, focus rings, selected states, the draft layer, Needs you | Decoration, status, large backgrounds |
| **Bloom** | The agent: its spark mark, thinking indicator, "Suggested" provenance, the agent gradient | Buttons, errors, warnings, body text |
| **Neutrals** | Everything else: text, surfaces, borders, approved records | — |
| **Semantic** | Status only: success, warning, critical, info | Brand moments |

**Agent gradient.** Violet to bloom, at 135° (ClickUp's signature move, kept to two colours). Only used for:
- the thinking or working indicator
- the composer's edge while the agent is responding

It never fills content areas or buttons.

**New chat background.** A restrained pixel texture (`foundry/app/public/brand/pixel-ombre.png`, 8 px cells) in violet, lavender and blue rises from the bottom edge and dissolves upwards, over a faint lavender wash. No large gradient blobs.

**Logo.** **[Approved]** Supplied by the founder on 1 Dec 2026: a rounded, folded "F" mark and a geometric "Foundry" wordmark. In the product both are shown **plain black (light theme) or white (dark theme)**, never in colour, so the brand stays quiet and violet keeps its job as the decision colour. The original gradient artwork is kept as a source file only.

| Asset | File | Use |
| --- | --- | --- |
| Mark (mask) | `foundry/app/public/brand/foundry-mark-mask.png` | Solid F with the thin fold arc, per the founder's black and white references. App header, agent mark, favicon. Painted with `text-primary`. |
| Wordmark (mask) | `foundry/app/public/brand/foundry-wordmark.png` | Beside the mark in headers. Painted with `text-primary`. |
| Mark (gradient source) | `foundry/app/public/brand/foundry-mark.png` | Not used in the interface. |
| Favicon / touch icon | `favicon-64.png`, `apple-touch-icon.png` | Black mark on a white rounded tile. |

Sizing: mark 24 px high in headers with an 8 px gap to a 16 px-high wordmark; mark alone at 20 px for the agent. Keep clear space of at least half the mark's height around the logo.

---

## 4. Colour system

All values are **[Approved]** (Direction B). Full ramps and per-theme semantic values are in DESIGN_TOKENS.md.

### 4.1 Base ramps

Generated in OKLCH so steps are perceptually even, then converted to hex.

| Step | Neutral (cool grey → ink) | Violet | Bloom | Success | Warning | Critical | Info |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 50 | `#fafbfd` | `#f7f7ff` | `#fff5f9` | `#f6fcf7` | `#fff9eb` | `#fff7f6` | `#f1faff` |
| 100 | `#f3f4f7` | `#eeedff` | `#ffe7f3` | `#e7f7ec` | `#fff2ce` | `#ffebe7` | `#def6ff` |
| 200 | `#e6e8ec` | `#dddbff` | `#ffcfe6` | `#cfefd8` | `#ffe399` | `#ffd7cf` | `#bcedff` |
| 300 | `#d6d9de` | `#c8c3ff` | `#ffb3d9` | `#aae0bc` | `#ffd363` | `#ffb8ac` | `#93e0ff` |
| 400 | `#a1a5ab` | `#ab9fff` | `#ff90c5` | `#73c692` | `#fbc024` | `#ff887a` | `#59c9f7` |
| 500 | `#6c7077` | `#8e77ff` | `#f66eb0` | `#2ca564` | `#ecb000` | `#e95145` | `#11a7d7` |
| 600 | `#51555d` | `#7353e9` | `#d64992` | `#008843` | `#be8c00` | `#cd1819` | `#0084b3` |
| 700 | `#3b4048` | `#5c40c0` | `#b03576` | `#006e31` | `#946d00` | `#a90007` | `#00688e` |
| 800 | `#22272f` | `#473097` | `#88285a` | `#005423` | `#715200` | `#830001` | `#00506d` |
| 900 | `#13171f` | `#2d1d65` | `#621b40` | `#003715` | `#533b00` | `#590002` | `#003449` |
| 950 | `#0b0e14` | `#1a0f41` | `#42122a` | `#00230b` | `#392800` | `#3a0001` | `#001f2d` |

The neutral ramp is a cool grey with a slight blue-ink cast (hue 262, close to ClickUp's ink `#292D34`), so violet and bloom read cleanly against it.

### 4.2 Semantic roles

Components use these names, never the ramp steps directly.

| Group | Tokens |
| --- | --- |
| Surfaces | `surface-canvas` · `surface-base` · `surface-panel` · `surface-raised` · `surface-sunken` · `surface-overlay` |
| Text | `text-primary` · `text-secondary` · `text-muted` · `text-disabled` · `text-inverse` · `text-link` |
| Borders | `border-subtle` · `border-default` · `border-strong` · `border-focus` |
| Action | `action-primary-bg` / `-hover` / `-pressed` / `-fg` · `action-subtle-bg` / `-fg` · `action-danger-bg` / `-fg` |
| Draft layer | `draft-surface` · `draft-border` · `draft-fg` |
| Agent | `agent-fg` · `agent-subtle` · `agent-solid` · `agent-gradient-from` / `-to` |
| Status | `success-*`, `warning-*`, `critical-*`, `info-*`, each with `-fg` · `-bg` · `-border` · `-solid` |
| States | `state-hover` · `state-pressed` · `state-selected` (translucent overlays, so they work on any surface) |

### 4.3 Contrast checks (WCAG 2.x)

| Pair | Light | Dark |
| --- | --- | --- |
| `text-primary` on `surface-base` | 18.6:1 | 18.6:1 |
| `text-muted` on `surface-base` | 4.8:1 | 7.8:1 |
| `action-primary-fg` on `action-primary-bg` | 5.1:1 | 8.4:1 |
| `border-strong` (input edges) on surface | 3.1:1 | 3.3:1 |
| `draft-border` on its surface | 3.2:1 | 4.1:1 |
| `border-focus` on surface | 3.3:1 | 8.4:1 |
| Status `-fg` on status `-bg` | 4.9–7.4:1 | ≥9:1 |

`border-subtle` and `border-default` are for decorative dividers. They're intentionally below 3:1, so they must not be the only cue for a control's boundary.

### 4.4 Usage rules

1. A screen should be at least 90% neutral. If violet shows up in more than a few places outside the draft layer, something is wrong.
2. Only one solid violet button per view: the main decision.
3. Status is never shown by colour alone. Always pair it with an icon or text ("2 overdue").
4. Bloom never appears on a control the founder clicks, except the agent's own "Stop" in the composer.
5. Charts use `chart-1`…`chart-5` (see tokens), not status colours, unless the chart shows status.

---

## 5. Typography

### 5.1 Typeface evaluation

Availability and licences were checked on 1 Dec 2026 (sources at the end of this section).

| Typeface | Licence and availability | Personality | Small sizes | Dense UI | Headings | Numbers | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Geist** | SIL OFL 1.1. Google Fonts and the npm `geist` package. 9 weights. The Google Fonts build lacks the full glyph set and feature settings, so use the npm or GitHub files for production. Geist Mono companion. | Precise, neutral, technical | Excellent | Excellent | Plain | Good, tabular figures | **Interface face** |
| Satoshi | Fontshare (ITF Free Font License). Free for commercial use, but sources disagree on self-hosting and redistribution. I couldn't read the licence text online. Not on Google Fonts. | Geometric, fashionable | Good | Good | Strong | Good | Not recommended: licence unclear and availability in Pencil unconfirmed |
| Plus Jakarta Sans | SIL OFL 1.1. Google Fonts, variable 200–800. Tabular figures. | Friendly, rounded | Good | Good, a little wide | Pleasant | Good | A safe alternative |
| Manrope | SIL OFL 1.1. Google Fonts, variable 200–800. Tabular figures. | Geometric, soft | Fair (wide, open) | Fair: wide letters cost space | Good | Distinctive | Better for marketing than dense UI |
| **Instrument Sans** | SIL OFL 1.1. Google Fonts, variable weight 400–700 and width 75–100. | Precise with a touch of playfulness | Good | Good | **Distinctive, with character** | Good | **Heading face** |
| Inter (alternative) | SIL OFL 1.1. Google Fonts. | Neutral | Excellent | Excellent | Generic | Excellent | Fallback only, too common to carry identity |

### 5.2 Approved system

**[Approved]**

| Role | Family | Weights | Why |
| --- | --- | --- | --- |
| Headings, goal metrics, brand moments | **Instrument Sans** | 500, 600, 700 | Gives Foundry a recognisable voice in the few places personality belongs, without hurting dense views. |
| Interface and conversation | **Geist** | 400, 500, 600 | Very readable at 12–14 px, good tabular figures, built for interfaces. |
| IDs, versions, numbers in tables | **Geist Mono** | 400, 500 | Same family as Geist. Version labels ("v3") and IDs line up. |

**Risk to note:** Geist is closely tied to Vercel's own identity. Instrument Sans in headings and the Violet & Bloom colours are what keep Foundry from reading as Vercel. If you'd rather avoid Geist, Plus Jakarta Sans is the drop-in alternative for the interface. **[Open]**

**Instrument Sans width axis:** use the default width (100). Pencil support for the width axis is unconfirmed, so condensed widths are not part of this system.

### 5.3 Type scale

**[Approved]** Base interface size is 14 px. The conversation reads at 15 px.

| Token | Family | Size / line height | Weight | Letter spacing | Use |
| --- | --- | --- | --- | --- | --- |
| `display` | Instrument Sans | 36 / 40 | 600 | -0.02em | Welcome headline, empty states |
| `metric-xl` | Instrument Sans (tabular) | 40 / 44 | 600 | -0.02em | Goal success metric headline |
| `heading-1` | Instrument Sans | 28 / 34 | 600 | -0.015em | Page titles (goal, project) |
| `heading-2` | Instrument Sans | 22 / 28 | 600 | -0.01em | Section titles, dialog titles |
| `heading-3` | Instrument Sans | 18 / 24 | 600 | -0.005em | Card titles in the context panel |
| `title` | Geist | 15 / 22 | 600 | 0 | Row titles, item titles in drawers |
| `body-lg` | Geist | 15 / 24 | 400 | 0 | Conversation messages |
| `body` | Geist | 14 / 20 | 400 | 0 | Default interface text |
| `body-strong` | Geist | 14 / 20 | 500 | 0 | Emphasis, labels in forms |
| `body-sm` | Geist | 13 / 18 | 400 | 0 | Secondary text, metadata |
| `caption` | Geist | 12 / 16 | 400 | 0.005em | Provenance labels, timestamps, counts |
| `label-xs` | Geist | 11 / 14 | 500 | 0.04em | Badges, keyboard hints. Sentence case, not uppercase. |
| `mono-sm` | Geist Mono | 12 / 16 | 400 | 0 | Versions, IDs |

### 5.4 Usage rules

1. Use only Instrument Sans for heading tokens. Never use it below 18 px except in `metric-xl` numbers.
2. All numbers in tables, counts, dates and metrics use tabular figures (`font-variant-numeric: tabular-nums`).
3. Use sentence case everywhere. No all-caps labels.
4. There are at most three type sizes in one card.
5. Weight builds hierarchy before colour does: try 500 or 600 before reaching for `text-primary` vs `text-muted`.

**Sources checked:**
- Geist: [vercel/geist-font](https://github.com/vercel/geist-font), [vercel.com/font](https://vercel.com/font?type=sans), [npm geist](https://npmjs.org/package/geist)
- Instrument Sans: [Instrument/instrument-sans](https://github.com/Instrument/instrument-sans), [Google Fonts](https://fonts.google.com/specimen/Instrument%2BSans/about), [Fontsource](https://fontsource.org/fonts/instrument-sans/about)
- Plus Jakarta Sans: [tokotype/PlusJakartaSans](https://www.github.com/tokotype/PlusJakartaSans), [Fontsource](https://fontsource.org/fonts/plus-jakarta-sans/about)
- Manrope: [Fontsource](https://fontsource.org/fonts/manrope/about), [Fontsource README](https://unpkg.com/@fontsource/manrope@5.3.0/README.md)
- Satoshi: [fontalternatives.com](https://fontalternatives.com/alternatives/satoshi/), [madegooddesigns.com](https://madegooddesigns.com/fontshare/). The fontshare.com licence page returned no readable text.

---

## 6. Foundations

All **[Approved]**. Values are in DESIGN_TOKENS.md.

### 6.1 Spacing

A 4 px base: `0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80`.

| Context | Spacing |
| --- | --- |
| Inside controls (icon to label) | 6–8 |
| Inside cards and rows | 12–16 |
| Between related items | 8 |
| Between groups | 24 |
| Panel padding | 16 (dense) or 24 (conversation) |

### 6.2 Layout grid

- **Within panels:** a 4 px baseline with no column grid. Panels are too narrow for columns, so alignment comes from consistent padding.
- **Detail pages** in the context panel (goal, project) use a two-column property layout (label 120 px, value fills) above 480 px wide, and stack below that.
- **Conversation:** content width capped at 720 px and centred in the centre panel.

### 6.3 Borders

| Use | Rule |
| --- | --- |
| Panel separators, dividers | 1 px `border-subtle` |
| Cards, rows, menus | 1 px `border-default` |
| Inputs | 1 px `border-strong` (meets 3:1) |
| Focus | 2 px `border-focus` with a 2 px offset |
| **Draft items** | 1.5 px **dashed** `draft-border` (dash 4, gap 3). This is the main draft signal and is never used for anything else. |
| Kept-as-draft items | Same dashed edge at 50% opacity, plus the "Kept as draft" label |

### 6.4 Corner radii

**Rule (revision 2): one rounded language.** Everything a person clicks is a pill; everything that holds content has the same soft 16 px corner. Nothing in the product is square-cornered.

| Token | Value | Use |
| --- | --- | --- |
| `radius-full` | 9999 | **All controls:** buttons, inputs, context chips, badges, nav items, toggles, progress tracks, avatars, the agent mark |
| `radius-xl` | 16 | **All containers:** cards, the composer, chat bubbles, draft areas, question cards, alerts, dialogs, the approval summary, drawers |
| `radius-lg` | 12 | Selectable rows inside a container: answer options, menu items |
| `radius-md` | 8 | Small tiles: project icon tiles, tooltips |
| `radius-xs` | 4 | Checkboxes only |

`radius-sm` (6) is retired from new components.

### 6.5 Elevation and shadows

The three panels sit on one plane, so there are no shadows between them. Shadows only lift things above that plane.

| Level | Use | Light | Dark |
| --- | --- | --- | --- |
| 0 | Panels, rows | None | None |
| 1 | Cards that can be dragged, composer | `shadow-sm` | Border plus a slightly lighter surface |
| 2 | Menus, popovers, tooltips | `shadow-md` | `shadow-md` (stronger) plus `surface-overlay` |
| 3 | Drawers, approval summary | `shadow-lg` | `shadow-lg` |
| 4 | Dialogs | `shadow-xl` plus scrim | `shadow-xl` plus scrim |

### 6.6 Iconography

**[Approved]** **Lucide** (ISC licence). It's the icon set shadcn/ui uses by default, which fits the agreed plan to build on shadcn.

| Rule | Value |
| --- | --- |
| Sizes | 16 px in rows and buttons, 20 px in navigation, 14 px inside chips and badges |
| Stroke | 1.5 px at every size |
| Colour | Inherits from the text colour |

Foundry-specific glyphs to draw (Lucide has none of these):

| Glyph | Meaning |
| --- | --- |
| Agent spark | Bloom, used for the agent and the "Suggested" provenance |
| Draft | A dashed square |
| Lineage | Goal ← project ← task |
| Receipt | Saved to the workspace |

**[Open]** Whether to commission these glyphs or draw them in Pencil.

### 6.7 Breakpoints

| Token | Min width | Shell behaviour |
| --- | --- | --- |
| `bp-sm` | 0 | One panel at a time (Chat · Plan toggle), navigation in a drawer (CORE_USER_FLOW AP-14) |
| `bp-md` | 768 | Conversation plus a context panel that overlays from the right. Navigation in a drawer. |
| `bp-lg` | 1200 | Three panels, navigation as a rail by default |
| `bp-xl` | 1440 | Three panels, navigation expanded by default |

---

## 7. Motion and interaction principles

**[Approved]**

**Principles**
1. **Motion explains state, not style.** Animate only when something changes state: draft to approved, arriving content, a panel opening.
2. **The agent moves, records don't.** Animation that suggests life (shimmer, gradient drift) belongs only to the agent. Approved records appear and change without flourish.
3. **Approval is the one ceremonial moment.** When a plan is saved, draft items turn solid: the dashed edge closes and the violet wash fades over 280 ms, staggered 20 ms per item, capped at 400 ms in total.
4. **Never block the conversation.** No animation delays the composer.
5. **Reduced motion means instant.** All transitions become 0 ms. The thinking indicator becomes a static label ("Working…").

**Timing tokens**

| Token | Value | Use |
| --- | --- | --- |
| `duration-instant` | 80 ms | Hover, press |
| `duration-fast` | 140 ms | Tooltips, menus, chip removal |
| `duration-base` | 200 ms | Panels collapsing and expanding, drawers |
| `duration-slow` | 280 ms | Draft to approved, review mode |
| `duration-deliberate` | 400 ms | Upper limit, never exceeded |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Most transitions |
| `ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Content arriving |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Content leaving |

**Interaction patterns** (behaviour is **[Agreed]** in CORE_USER_FLOW; timing is **[Approved]**):

| Pattern | Behaviour |
| --- | --- |
| Streaming | Text appears as it arrives. Screen readers hear a polite announcement at start and end only. |
| Thinking | A step label ("Reading your request…") with the agent-gradient indicator. Stop is always visible. |
| Inline edit | Click or Enter to edit, Esc to cancel, Enter or blur to keep. "Kept in draft" appears for 1.5 s. |
| Change set apply | Changed items flash `action-subtle-bg` for 600 ms, then settle. |
| Hover | `state-hover` overlay, 80 ms. |
| Focus | Always visible on keyboard focus, never removed. |

---

## 8. Product design principles

**[Agreed]**: from the PRD and CORE_USER_FLOW. Here is how each one shows up visually **[Approved]**:

| Principle | Visual rule |
| --- | --- |
| Drafts look different from approved records | Drafts have a dashed `draft-border` edge, a `draft-surface` wash and a "Draft" label. Approved records have a solid `border-default` and a neutral surface. Colour is never the only cue: the dashed edge and the label always appear too. |
| Every generated field has provenance | A `caption`-size label after each field: You said · Workspace · Derived · Suggested (with the bloom spark) · Unresolved. |
| No fabricated business facts | Unresolved fields show a muted empty value ("No date", "Unassigned", "target needed") in `text-muted` with a dotted underline. They're never blank, and never placeholder text that looks like data. |
| AI changes need review and approval | Change sets use + / ~ / − markers with `success` / `info` / `critical` foreground colours, plus text. Approval is the single solid violet button. |
| Goals lead with outcomes | The goal headline uses `metric-xl`. Completion percentage is secondary, at `body-sm`. |
| Tasks keep their lineage | A lineage indicator on every task and project, in draft and approved states. |
| The conversation is always reachable | Shell rules in §9. The centre panel is never hidden or covered on desktop. |

---

## 9. Application shell

Behaviour is **[Agreed]** (CORE_USER_FLOW conventions and accepted decision 10). Sizes are **[Approved]**.

### 9.1 Panels

| Panel | Default | Min | Max | Surface (light / dark) |
| --- | --- | --- | --- | --- |
| **L** navigation, expanded | 240 | 200 | 280 | `surface-canvas` |
| **L** navigation, rail | 56 | — | — | `surface-canvas` |
| **C** conversation | Fills the rest | 420 | — | `surface-base` |
| **R** context panel | 400 | 340 | 560 | `surface-panel` |
| **R** in review mode | Fills the rest | — | — | `surface-panel` |
| **C** in review mode | 380 (fixed) | 340 | — | `surface-base` |

### 9.2 Behaviour

- **Resizing.** Drag handles sit on the C/R border, and on the L/C border when L is expanded. The handle is 8 px wide and visible on hover. Double-click resets the panel to its default width. Widths are remembered per user.
- **Collapsed navigation.** A 56 px rail with icons and tooltips. Counts show as dots. The Needs you count stays on Home. Toggle with ⌘\\ / Ctrl+\\ **[Open: shortcut]**.
- **Review mode.** L collapses to the rail, C narrows to 380 and R takes the rest. All panels animate together over 200 ms. Esc or "Exit review" restores the previous widths.
- **Priority when space runs out:** R shrinks to its minimum first, then L collapses to the rail, then R becomes an overlay. C is never pushed below 340.
- **Responsive:** see the breakpoints in §6.7.

### 9.3 Spacing and alignment

| Element | Rule |
| --- | --- |
| Panel headers | 52 px high, sharing one baseline across all three panels |
| Header padding | 16 px horizontal |
| Conversation | 24 px horizontal padding. Messages are left-aligned in one column; no chat bubbles for the agent. |
| Composer | Pinned to the bottom of C, 16 px from the panel edges |
| Context panel | 16 px padding. Needs you strip pinned below the header. |

### 9.4 Separation between panels

- Panels are separated by tone and a 1 px `border-subtle` line, not by shadows or gaps.
- Light theme: the canvas is the darkest grey, the conversation is near-white and the context panel is white.
- Dark theme: L is darkest and R is the lightest.

---

### 9.5 Navigation and layout revision (1 Dec 2026)

**[Approved]** by the founder's refinement brief.

- **Sidebar order:** New chat (primary), Pinned (hidden when empty), Workspace (Goals, Projects indented once, Tasks indented twice, joined by a thin elbow guide), Recent, then Team and Settings, then the account owner.
- **Pinning:** from a Recent conversation's three-dot menu (Pin to sidebar · Rename · Delete). A pinned conversation leaves Recent; Unpin returns it with its history. No pin-management page.
- **Two layouts:**
  - *Conversation views* (New chat, any pinned or recent chat): conversation in the centre, context panel on the right.
  - *Workspace views* (Goals, Projects, Tasks and their detail pages): a structured view in the main area, the conversation docked on the right at 400 px.
- **Rail:** 64 px, icons only, with New chat, Pinned, Goals, Projects, Tasks, Recent, Team, Settings and the owner's avatar.
- **Mobile:** the full sidebar opens as a 300 px drawer over a scrim.
- **Ownership:** the account owner keeps their profile avatar, in the account area only. Owners and assignees on projects and tasks use the `Assignee` chip: a plain person icon and a name, "You" for the owner, and a dashed "Unassigned" when nobody has it. There are no avatars in task lists.
- **Goals board (Kanban):** Goals open as a board by default, with a Board / List switch. Columns follow goal health (Draft, On track, At risk, Behind, Achieved), each with a coloured status pill, a count and a faint tinted column. Empty columns collapse into one slim "hidden columns" strip, which expands when clicked. Cards lead with the target, then progress, deadline, project count and owner. Draft cards are dashed and link back to the conversation that drafted them. Each column ends with "+ Describe a goal", which opens a new chat. References: ClickUp, Linear, Notion, Asana and Jira board views on Mobbin.
- **First run:** a first-time founder lands on a full-width New chat screen with no navigation, showing only the logo. The pixel ombré animates in as the page loads: cells fade and rise from the bottom edge over about 1.7 seconds, then a few keep a slow shimmer. With reduced motion, the field appears already settled. The navigation stays hidden while the first plan is drafted, and appears once the first goal is approved. After that, New chat is plain, with the sidebar and no pixels. Settings has a "Replay" control for the first run (prototype only).
- **Voice input:** the composer has a mic button next to Attach. While recording, it shows a red live dot, the word "Listening", a timer, a waveform driven by the microphone level, and the live transcript where the browser supports speech recognition. Cancel discards the recording. Done puts the text in the composer, and nothing is sent until the founder presses Send. Pencil: `Message Composer / Recording`.
- **Pencil components:** `Sidebar`, `Sidebar Rail`, `Nav/Item`, `Nav/New Chat`, `Nav/Conversation`, `Nav/Conversation Menu`, `Nav/Rail Item` and `Assignee`.

---

## 10. Component inventory and specifications

Behaviour is **[Agreed]** where it comes from CORE_USER_FLOW. Structure, variants and tokens are **[Approved]**. Sizes are in px.

### 10.1 Foundations

#### Button
- **Purpose:** trigger an action.
- **Structure:** optional leading icon · label · optional trailing icon or keyboard hint.
- **Variants:** `primary` (violet, one per view) · `secondary` (neutral, bordered) · `ghost` · `danger` · `agent` (bloom text, used only for Stop).
- **Sizes:** sm 28 · md 32 · lg 40 (approval only).
- **States:** default · hover · pressed · focus · disabled · loading (spinner replaces the leading icon; width stays fixed).
- **Behaviour:** a loading button can't be pressed twice (CORE_USER_FLOW EC-25).
- **Tokens:** `action-*`, `radius-full`, `body-strong`, `duration-instant`.

#### Input
- **Purpose:** single-line text entry.
- **Structure:** label · field (optional icon / suffix) · helper or error.
- **Variants:** default · inline (borderless until hover, used for inline edits in drafts).
- **Sizes:** sm 28 · md 32.
- **States:** default · hover · focus · filled · disabled · read-only · error.
- **Behaviour:** inline variant: Enter keeps, Esc cancels.
- **Tokens:** `surface-raised`, `border-strong`, `border-focus`, `critical-fg`, `radius-full` (text areas use `radius-xl`).

#### Text area
- **Purpose:** multi-line entry (descriptions).
- **Structure, states and tokens:** same as Input.
- **Behaviour:** auto-grows to 8 lines, then scrolls.

#### Dropdown (select and menu)
- **Purpose:** choose one or more values, or run a command.
- **Structure:** trigger · overlay list (optional search, grouped items, check marks).
- **Variants:** select · multi-select · command menu.
- **States:** closed · open · item hover / focus / selected / disabled.
- **Behaviour:** fully keyboard operable, with type-ahead.
- **Tokens:** `surface-overlay`, `shadow-md`, `radius-md`, `state-*`.

#### Tooltip
- **Purpose:** name an icon-only control or explain a provenance label.
- **Structure:** text, with an optional keyboard hint.
- **Variants:** default · rich (two lines, for provenance: "Derived: 1 Dec 2026 + 90 days").
- **Behaviour:** 400 ms delay on hover, immediate on focus. Never holds essential information.
- **Tokens:** inverse surface (ink in light, near-white in dark), `caption`, `radius-md`.

#### Dialog
- **Purpose:** a blocking decision.
- **Structure:** title · body · footer actions (primary on the right).
- **Variants:** confirm · destructive confirm (lists what will be deleted, e.g. Undo save).
- **Behaviour:** focus is trapped and returns to the trigger when closed. Esc cancels.
- **Tokens:** `surface-overlay`, `shadow-xl`, `radius-xl`, scrim.

#### Badge
- **Purpose:** short status or count.
- **Variants:** neutral · draft · success · warning · critical · info · count.
- **Structure:** optional icon · text. Status badges always include text.
- **Tokens:** `*-bg`, `*-fg`, `label-xs`, `radius-full`.

#### Tabs
- **Purpose:** switch views within a panel.
- **Variants:** underline (in panels) · segmented (Chat · Plan on mobile).
- **States:** default · hover · selected · focus · disabled.
- **Tokens:** `border-default`, `action-primary-bg` for the selected underline, `body-strong`.

#### Navigation item
- **Purpose:** move between sections in L.
- **Structure:** icon · label · count (only once records exist) · optional Needs you count (Home).
- **Variants:** expanded · rail (icon only, with a tooltip).
- **States:** default · hover · selected (`state-selected` with `text-primary`) · focus.
- **Tokens:** `radius-full`, `body`, `state-*`.

### 10.2 AI components

#### Conversation message
- **Purpose:** one turn in the conversation.
- **Structure:**
  - Founder: a violet bubble (`action-primary-bg`, white text, 5.1:1), right-aligned up to 80% width, with corners 18/18/6/18. No avatar.
  - Agent: plain editorial text at 15 px with 1.65 line height. No avatar, mark, name or timestamp. Longer replies use headings, lists and emphasis, and a subtle surface only for structured blocks.
  - Agent: left-aligned at full width, no bubble, with the agent spark in the gutter.
- **Variants:** founder · agent · system note (e.g. "Draft kept").
- **States:** sending · sent · failed (retry) · streaming · stopped ("Stopped" label) · error.
- **Tokens:** `body-lg`, `agent-gradient-*` (mark), `radius-xl`.

#### Generative avatar
- **Purpose:** give every person who talks to the agent a recognisable, non-photographic identity without asking for a photo.
- **Structure:** a 24–28 px circle (`radius-full`) filled with a 3×3 mesh gradient plus one soft blurred orb, drawn only from `chart-1`…`chart-5`, `action-subtle-bg` and `agent-subtle`.
- **Variants:** seeds `a`…`f` in the library; in the product the pattern is generated from a random seed.
- **Behaviour:** a new random seed is drawn for each person per session, so the avatar changes between sessions but stays the same within one conversation. A person can re-roll it from their profile, or pin one they like. Uploaded photos, when supported, replace it.
- **Accessibility:** decorative; the person's name is the accessible label.
- **Tokens:** `chart-1`…`chart-5`, `action-subtle-bg`, `agent-subtle`, `radius-full`.

#### AI response block
- **Purpose:** structured content inside an agent message: lists, tables, summaries ("What I assumed / What's open / Biggest risk").
- **Structure:** optional heading · body.
- **Variants:** summary · risk (warning-tinted edge) · realism note (with choices, CORE_USER_FLOW Stage 3).
- **Tokens:** `surface-sunken`, `radius-xl`, `title`, `body`.

#### Composer
- **Purpose:** the founder's input, always present.
- **Structure:** context chip row · auto-growing text field (up to 10 lines) · footer (attach **[Open: in scope?]**, send / stop).
- **States:**
  - idle
  - focused
  - typing
  - agent working: gradient edge, Stop replaces Send
  - disabled offline: message kept
- **Tokens:** `surface-raised`, `radius-xl`, `shadow-sm`, `agent-gradient-*`. Send and attach buttons are pills.

#### Context chip
- **Purpose:** show what the agent can see, and let the founder remove it.
- **Structure:** icon · label ("Goal · Paying customers by 1 Mar") · remove ×.
- **Variants:** workspace · record · message · empty ("Workspace · empty").
- **States:** default · hover · focus · removing.
- **Behaviour:** removing a chip changes the agent's context, and the agent says so (AC-G10).
- **Tokens:** `radius-full`, `caption`, `border-default`.

#### Understanding card
- **Purpose:** show what the agent understood before it plans (Stage 2).
- **Structure:** heading "Here's what I understood" · fact rows (fact · value · provenance) · "Still open" group · next-step line.
- **States:** streaming · complete · a fact being edited · fact corrected.
- **Tokens:** `surface-raised`, `radius-xl`, `body`, `caption`. Each fact row has a 16 px leading icon (flag, schedule, group…).

#### Clarification question card
- **Purpose:** ask up to 4 questions in a round (Stage 3).
- **Structure:** question · reason line · option chips · "Other" field · "Skip · leave open" · round indicator ("Round 1 of 2").
- **States per question:** open · answered · skipped.
- **Card states:** unanswered · partly answered · submitted.
- **Behaviour:** options never suggest numbers (AC-3.3). The target field starts empty.
- **Tokens:** `surface-raised`, `action-subtle-*` for selected options, `radius-xl` for the card, `radius-lg` for options.

#### Change set preview
- **Purpose:** show a proposed change before it applies (Stage 7, S-18).
- **Structure:** summary line · groups by project · rows with + / ~ / − markers · "Skipped N items you edited" with an include option · Apply / Discard.
- **States:** preview · applying · applied (new version label) · discarded.
- **Tokens:** `success-fg`, `info-fg`, `critical-fg`, `mono-sm` for the version, `radius-xl`.

#### AI recommendation card
- **Purpose:** Next up (Stage 10).
- **Structure:** up to 3 items. Each has: what · why (with source link) · actions (Open, Do it with me, Not now).
- **States per item:** shown · acted on · dismissed · snoozed.
- **Tokens:** `surface-raised`, `agent-fg` spark on the card heading, `title`, `body-sm`.

#### Receipt
- **Purpose:** state what was actually saved (Stage 9).
- **Structure:** "Saved to your workspace" (linked items and counts) · "Not saved" · "Still open" · version line · Undo save (while available).
- **Variants:** plan saved · change applied · undo completed.
- **Tokens:** `success-fg` icon, `surface-raised`, `radius-xl`, `mono-sm`.

### 10.3 Workspace components

Every workspace component has a **draft** and an **approved** variant.

#### Goal card
- **Purpose:** an outcome-first summary of a goal.
- **Structure:** metric headline (`metric-xl`, e.g. "200 paying customers") · title · target date and days left · progress (secondary) · project count · provenance labels (draft only).
- **Variants:** draft · draft needs info · approved · compact (list).
- **States:** default · hover · selected · editing a field.
- **Tokens:** `metric-xl`, `heading-3`, `draft-*`, `radius-xl`. Property rows have leading icons (flag, person, list).

#### Project card
- **Purpose:** a project inside a goal.
- **Structure:** name · outcome ("Done when…") · lead (role or person) · suggested window or dates · priority · task count · lineage indicator.
- **Variants:** draft · approved · removed (struck through, with Restore) · kept as draft.
- **States:** collapsed · expanded · regenerating · failed (Retry).
- **Tokens:** `title`, `body-sm`, `draft-*`. A 24 px icon tile (`radius-md`, `surface-sunken`) holds a folder glyph in the project's chart colour (`chart-1`…`chart-5`), ClickUp-style.

#### Task row
- **Purpose:** one task in a list (dense).
- **Structure:** checkbox/status · title · lineage (on hover, or always in My Tasks) · assignee · due date · priority · provenance (draft).
- **Height:** 36 px (dense) or 44 px (comfortable). **[Open: which is the default]**
- **Variants:** draft · approved · removed · edited by you (lock icon).
- **States:** default · hover · selected · focus · dragging · completed.
- **Tokens:** `body`, `caption`, `state-*`, `draft-*`.

#### Checklist
- **Purpose:** steps inside a task.
- **Structure:** progress count ("2 of 5") · items (checkbox · text · optional owner) · add item.
- **States per item:** open · done · editing · draft.
- **Tokens:** `body`, `radius-xs`, `success-solid` for checked boxes.

#### Progress indicator
- **Purpose:** show progress, always secondary to the outcome.
- **Variants:** bar (goal, project) · ring (compact) · fraction text ("12 / 34").
- **Behaviour:** always paired with text. No progress is shown on draft goals (CORE_USER_FLOW Stage 4).
- **Tokens:** `radius-full`, `action-primary-bg` fill, `surface-sunken` track.

#### Lineage indicator
- **Purpose:** show the goal a task or project serves (principle 2).
- **Structure:** lineage glyph · "Project ›" · "Goal" (each linked). Truncates from the middle.
- **Variants:** inline (rows) · breadcrumb (detail headers).
- **Tokens:** `caption`, `text-muted`, `text-link` on hover.

#### Needs you strip
- **Purpose:** the one place for everything waiting on the founder.
- **Structure:** count · up to 3 items inline · "See all".
- **Item types:** questions · plan ready · change set · kept drafts · unresolved owners.
- **States:** hidden when empty · collapsed · expanded.
- **Behaviour:** pinned under the R header (accepted decision 9). The count mirrors on Home in L.
- **Tokens:** `action-subtle-bg`, `action-subtle-fg`, `body-sm`.

#### Approval summary
- **Purpose:** the explicit approval moment (Stage 8).
- **Structure:**
  - title "Approve Plan v3"
  - Will be created
  - Kept as draft
  - Assignments
  - Still unresolved
  - Warnings with acknowledgement checkboxes
  - footer: Back to review · **Approve and save** (lg, primary)
- **States:**
  - open
  - acknowledgements pending (Approve disabled)
  - ready
  - saving
  - failed ("Nothing was saved")
  - success (closes)
- **Tokens:** `surface-overlay`, `shadow-lg`, `radius-xl`, `heading-2`.

#### Version history
- **Purpose:** list plan versions, compare and restore (FR-08).
- **Structure:** list of versions (label `mono-sm` "v3" · cause · who · when) · Compare · Restore. The compare view uses the same + / ~ / − rows as the change set.
- **Variants:** menu (in the plan header) · full view (S-09).
- **States:** default · selected (two selected for compare) · approved version (badge "Approved").
- **Tokens:** `mono-sm`, `body-sm`, `radius-md`.

#### Review issue indicator
- **Purpose:** pre-flight issues before approval.
- **Structure:** badge with count in the plan header · list with blocking items first, then warnings, each linking to the item.
- **Variants:** blocking (critical) · warning · none (hidden).
- **Tokens:** `critical-*`, `warning-*`, `label-xs`.

### 10.4 Shared: provenance label

Used by every generated field.

| Variant | Treatment |
| --- | --- |
| You said · Workspace | `text-muted` |
| Derived | `text-muted`, with a tooltip showing the calculation |
| Suggested | Bloom spark plus `agent-fg` |
| Unresolved | `text-muted`, dotted underline |

**Tokens:** `caption`.

---

## 11. Light and dark themes

**[Approved]** Both themes are first-class. Values are in DESIGN_TOKENS.md.

| Element | Light | Dark |
| --- | --- | --- |
| Canvas (L) | Neutral 100 `#f3f4f7` | Ink `#0b0e14` |
| Conversation (C) | Neutral 50 `#fafbfd` | `#0f1319` |
| Context panel (R) | White `#ffffff` | `#13171f` |
| Cards | White, bordered | `#1a1e26`, bordered |
| Overlays | White, shadow | `#20242c`, shadow |
| Primary action | Violet 600, white text | Violet 400, ink text |
| Draft surface / edge | Violet 50 / Violet 500 dashed | `#1d1a32` / `#7c6dd9` dashed |
| Agent | Bloom 700 text, Bloom 500 marks | Bloom 300 text, Bloom 400 marks |

**Rules**
- **Dark mode is not inverted light mode.** Elevated surfaces get lighter, not darker.
- **Shadows are subtler in dark mode.** Raised surfaces rely on borders and tone.
- **Status colours swap.** In dark mode, status uses lighter foregrounds (300) on deep tinted backgrounds.
- **Theme choice:** follows the system setting, with a manual override in Settings. **[Open: default when no system preference]**

---

## 12. Pencil.dev implementation guide

### 12.1 Files

| File | Purpose |
| --- | --- |
| `foundry/design/foundry-design-system.pen` | **Reserved** for the reusable library: variables, foundations and components. It hasn't been created yet: create it from pen.dev (File › New, then save to this path). The pencil tools can't create a file at a chosen path. |
| `foundry.pen` | Your application design file, at `~/Documents/Foundry.pen` (see §13). Its Design System page was connected to Violet & Bloom on 1 Dec 2026: all tokens added, its `f-*` variables remapped (DESIGN_TOKENS.md §9a), and components built on the Lunaris kit restyled through instance overrides. Preview dark mode with both theme axes set: `mode: dark` and `g:Mode: Dark`. |

### 12.2 Variables

- One theme axis, `mode`, with values `light` and `dark`. This is the axis Foundry.pen already uses.
- Variable names match the CSS custom properties without the `--` prefix. For example, `surface-base` in Pencil is `--surface-base` in CSS.
- Colour tokens are themed (one value per mode). Spacing, radius, font size and duration tokens are plain numbers. Font families and weights are strings.
- **shadcn aliases:** keep the 24 shadcn slot names already in Foundry.pen (`background`, `primary`, `border`, …). Point each at a Foundry semantic value (mapping in DESIGN_TOKENS.md §9), so shadcn/ui components work unchanged.

### 12.3 Build order in the library file

1. **Variables:** primitives first (ramps), then semantic tokens, then shadcn aliases.
2. **A foundations page:** colour swatches, type specimens, spacing, radii, elevation and icons.
3. **Foundation components** (§10.1), each built with all its states.
4. **The provenance label and lineage indicator**, which are used inside almost everything else.
5. **Workspace components** (§10.3), draft and approved variants side by side.
6. **AI components** (§10.2).
7. **An application shell frame** with the three panels, rail and review mode, using components only (no real screens).

### 12.4 Naming

- **Components:** `Category/Component/Variant`, e.g. `Workspace/Task row/Draft`, `AI/Composer/Agent working`.
- **States** go in variants or properties, not separate components, wherever Pencil allows it.
- **Fills, strokes and text styles** must use variables. No hard-coded hex values in components.

### 12.5 Things to confirm in Pencil before building

- Whether dashed strokes (with dash and gap values) are supported for the draft edge. If not, the fallback is a dotted stroke.
- Whether Geist and Instrument Sans are available in Pencil's font list, or need installing locally.
- How Pencil represents shadows and gradients as variables, if at all.

---

## 13. Decisions: approved and open

### Approved on 1 Dec 2026

| # | Decision | Proposal | Section |
| --- | --- | --- | --- |
| P1 | Colour direction | **B · Violet & Bloom** (over A · Ink & Bloom and C · Cobalt Signal) | §2–3 |
| P2 | Colour jobs | Violet = decisions, Bloom = agent, neutrals for everything else | §3 |
| P3 | Full colour values | Ramps and semantic tokens as listed | §4, tokens |
| P4 | Typefaces | Instrument Sans (headings) + Geist (interface) + Geist Mono | §5 |
| P5 | Type scale | 14 px interface base, 15 px conversation | §5.3 |
| P6 | Spacing, radii, borders, elevation | As listed | §6 |
| P7 | Draft treatment | Dashed 1.5 px violet edge plus wash plus "Draft" label | §6.3, §8 |
| P8 | Icon set | Lucide | §6.6 |
| P9 | Breakpoints | 768 / 1200 / 1440 | §6.7 |
| P10 | Shell sizes | L 240 / 56 rail, R 400 (340–560), C min 420, review C 380 | §9 |
| P11 | Motion | Durations, easing, the approval transition | §7 |
| P12 | Agent message style | No bubble for the agent, a block for the founder | §10.2 |

### Still open (no value chosen)

| # | Question | Section |
| --- | --- | --- |
| ~~O1~~ | ~~Logo and brand mark~~ — resolved 1 Dec 2026: founder's logo, shown plain black/white (§3) | §3 |
| O2 | Keep Geist, or use Plus Jakarta Sans for the interface to avoid the Vercel association? | §5.2 |
| O3 | Commission custom glyphs (agent spark, draft, lineage, receipt), or draw them in Pencil? | §6.6 |
| O4 | Default task row density: 36 px or 44 px | §10.3 |
| O5 | Keyboard shortcut to collapse navigation | §9.2 |
| O6 | Default theme when the system has no preference | §11 |
| O7 | Whether the composer has attachments in the first prototype (the PRD doesn't mention them) | §10.2 |
| O8 | Where `foundry.pen` should live: move it into `foundry/design/`, or keep it in `~/Documents/` | §12.1 |

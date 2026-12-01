# Foundry Design System

> **Status: approved 1 Dec 2026** (decisions P1–P12). Items tagged **[Open]** still need decisions; see §13. This specification turns the product documents into a visual identity and design system. It builds on [PRD.md](../docs/PRD.md), [DESIGN_RESEARCH.md](../docs/DESIGN_RESEARCH.md) and [CORE_USER_FLOW.md](../docs/CORE_USER_FLOW.md). Token names and values live in [DESIGN_TOKENS.md](DESIGN_TOKENS.md), and the two files must stay in step.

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
3. [Approved identity: Iris Forge](#3-approved-identity-iris-forge)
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

### Direction B: Iris Forge (approved)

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

### Why B was chosen

| Criterion | A · Ink & Ember | **B · Iris Forge** | C · Cobalt Signal |
| --- | --- | --- | --- |
| Distinctive | High | High | Low (generic blue) |
| Colour meanings stay separate | Weak (ember vs warning and critical) | **Strong (iris, ember, semantic are far apart in hue)** | Medium (cobalt vs info, saffron vs warning) |
| Draft vs approved contrast | Good | **Good** | Good |
| Agent has its own signature | No spare hue | **Ember** | Saffron (collides) |
| Fits "intelligent, trustworthy, expressive" | Expressive, less calm | **Balanced** | Trustworthy, less expressive |
| Risk of reading as a generic AI product | Low | Medium: violet is common in AI. Kept in check because iris is never used for gradients on content or large backgrounds. | Low |

---

## 3. Approved identity: Iris Forge

**[Approved]**

**Idea.** A calm, warm workshop where the agent's work glows until you approve it. The interface is mostly ink on paper. Colour appears where something waits for a decision (iris) or where the agent is at work (ember).

**Colour jobs** (the most important rule in this system):

| Colour | Its only job | Never used for |
| --- | --- | --- |
| **Iris** | Decisions: primary buttons, approve, focus rings, selected states, the draft layer, Needs you | Decoration, status, large backgrounds |
| **Ember** | The agent: its spark mark, thinking indicator, "Suggested" provenance, the agent gradient | Buttons, errors, warnings, body text |
| **Ink and paper** | Everything else: text, surfaces, borders, approved records | — |
| **Semantic** | Status only: success, warning, critical, info | Brand moments |

**Agent gradient.** Iris to ember, at 135°. Only used for:
- the thinking or working indicator
- the composer's edge while the agent is responding
- the brand mark

It never fills content areas or buttons.

**Brand mark.** **[Open]** No logo has been discussed. The direction suggests a mark built from a simple geometric shape with the agent gradient, but it hasn't been designed.

---

## 4. Colour system

All values are **[Approved]** (Direction B). Full ramps and per-theme semantic values are in DESIGN_TOKENS.md.

### 4.1 Base ramps

Generated in OKLCH so steps are perceptually even, then converted to hex.

| Step | Neutral (paper → ink) | Iris | Ember | Success | Warning | Critical | Info |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 50 | `#fcfbf8` | `#f9f9ff` | `#fff5f1` | `#f6fcf7` | `#fff9ec` | `#fff7f6` | `#f5fbff` |
| 100 | `#f6f4f1` | `#f0f0ff` | `#ffe9df` | `#e7f7ec` | `#ffefcf` | `#ffebe8` | `#e6f5ff` |
| 200 | `#eae7e3` | `#e2e0ff` | `#ffd2bf` | `#cfefd8` | `#ffe0a4` | `#ffd7d1` | `#cbeafe` |
| 300 | `#dcd9d4` | `#ccc7ff` | `#ffb597` | `#aae0bc` | `#ffcb6f` | `#ffb8b0` | `#a4d9f9` |
| 400 | `#a8a49f` | `#aca1ff` | `#ff9067` | `#73c692` | `#fcb442` | `#ff8880` | `#69bcea` |
| 500 | `#6f6f76` | `#8873f7` | `#f46c38` | `#2ca564` | `#e89d00` | `#e9504d` | `#0f97d1` |
| 600 | `#54545c` | `#6d4edf` | `#df500c` | `#008843` | `#bd7d00` | `#cd1526` | `#0079b7` |
| 700 | `#3f3f47` | `#5739ba` | `#b83c00` | `#006e31` | `#976200` | `#a90017` | `#006097` |
| 800 | `#25252e` | `#422991` | `#8e2d00` | `#005423` | `#754b00` | `#83000d` | `#004974` |
| 900 | `#16161e` | `#2b1a62` | `#671f00` | `#003715` | `#553600` | `#590007` | `#00304e` |
| 950 | `#0d0e14` | `#1a0f41` | `#451402` | `#00230b` | `#3a2400` | `#3a0003` | `#001e33` |

The neutral ramp is warm (paper) in its light half and ink (slightly violet) in its dark half. Light surfaces feel like paper, and dark surfaces feel like ink rather than grey.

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
| `action-primary-fg` on `action-primary-bg` | 5.5:1 | 8.5:1 |
| `border-strong` (input edges) on surface | 3.0:1 | 3.3:1 |
| `draft-border` on its surface | 3.6:1 | 3.7:1 |
| `border-focus` on surface | 3.5:1 | 8.5:1 |
| Status `-fg` on status `-bg` | 4.9–7.4:1 | ≥9:1 |

`border-subtle` and `border-default` are for decorative dividers. They're intentionally below 3:1, so they must not be the only cue for a control's boundary.

### 4.4 Usage rules

1. A screen should be at least 90% neutral. If iris shows up in more than a few places outside the draft layer, something is wrong.
2. Only one solid iris button per view: the main decision.
3. Status is never shown by colour alone. Always pair it with an icon or text ("2 overdue").
4. Ember never appears on a control the founder clicks, except the agent's own "Stop" in the composer.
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

**Risk to note:** Geist is closely tied to Vercel's own identity. Instrument Sans in headings and the Iris Forge colours are what keep Foundry from reading as Vercel. If you'd rather avoid Geist, Plus Jakarta Sans is the drop-in alternative for the interface. **[Open]**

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

| Token | Value | Use |
| --- | --- | --- |
| `radius-xs` | 4 | Badges, checkboxes, small chips |
| `radius-sm` | 6 | Buttons, inputs, menu items, nav items |
| `radius-md` | 8 | Cards, rows in grouped lists, tooltips |
| `radius-lg` | 12 | Dialogs, the approval summary, drawers, message blocks |
| `radius-xl` | 16 | Composer |
| `radius-full` | 9999 | Context chips, avatars, progress tracks |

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
| Agent spark | Ember, used for the agent and the "Suggested" provenance |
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
3. **Approval is the one ceremonial moment.** When a plan is saved, draft items turn solid: the dashed edge closes and the iris wash fades over 280 ms, staggered 20 ms per item, capped at 400 ms in total.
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
| Every generated field has provenance | A `caption`-size label after each field: You said · Workspace · Derived · Suggested (with the ember spark) · Unresolved. |
| No fabricated business facts | Unresolved fields show a muted empty value ("No date", "Unassigned", "target needed") in `text-muted` with a dotted underline. They're never blank, and never placeholder text that looks like data. |
| AI changes need review and approval | Change sets use + / ~ / − markers with `success` / `info` / `critical` foreground colours, plus text. Approval is the single solid iris button. |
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
- Light theme: the canvas is the warmest, the conversation is paper and the context panel is white.
- Dark theme: L is darkest and R is the lightest.

---

## 10. Component inventory and specifications

Behaviour is **[Agreed]** where it comes from CORE_USER_FLOW. Structure, variants and tokens are **[Approved]**. Sizes are in px.

### 10.1 Foundations

#### Button
- **Purpose:** trigger an action.
- **Structure:** optional leading icon · label · optional trailing icon or keyboard hint.
- **Variants:** `primary` (iris, one per view) · `secondary` (neutral, bordered) · `ghost` · `danger` · `agent` (ember text, used only for Stop).
- **Sizes:** sm 28 · md 32 · lg 40 (approval only).
- **States:** default · hover · pressed · focus · disabled · loading (spinner replaces the leading icon; width stays fixed).
- **Behaviour:** a loading button can't be pressed twice (CORE_USER_FLOW EC-25).
- **Tokens:** `action-*`, `radius-sm`, `body-strong`, `duration-instant`.

#### Input
- **Purpose:** single-line text entry.
- **Structure:** label · field (optional icon / suffix) · helper or error.
- **Variants:** default · inline (borderless until hover, used for inline edits in drafts).
- **Sizes:** sm 28 · md 32.
- **States:** default · hover · focus · filled · disabled · read-only · error.
- **Behaviour:** inline variant: Enter keeps, Esc cancels.
- **Tokens:** `surface-raised`, `border-strong`, `border-focus`, `critical-fg`, `radius-sm`.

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
- **Tokens:** inverse surface (ink in light, paper in dark), `caption`, `radius-md`.

#### Dialog
- **Purpose:** a blocking decision.
- **Structure:** title · body · footer actions (primary on the right).
- **Variants:** confirm · destructive confirm (lists what will be deleted, e.g. Undo save).
- **Behaviour:** focus is trapped and returns to the trigger when closed. Esc cancels.
- **Tokens:** `surface-overlay`, `shadow-xl`, `radius-lg`, scrim.

#### Badge
- **Purpose:** short status or count.
- **Variants:** neutral · draft · success · warning · critical · info · count.
- **Structure:** optional icon · text. Status badges always include text.
- **Tokens:** `*-bg`, `*-fg`, `label-xs`, `radius-xs`.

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
- **Tokens:** `radius-sm`, `body`, `state-*`.

### 10.2 AI components

#### Conversation message
- **Purpose:** one turn in the conversation.
- **Structure:**
  - Founder: their text in a `surface-raised` block, right-aligned up to 80% width.
  - Agent: left-aligned at full width, no bubble, with the agent spark in the gutter.
- **Variants:** founder · agent · system note (e.g. "Draft kept").
- **States:** sending · sent · failed (retry) · streaming · stopped ("Stopped" label) · error.
- **Tokens:** `body-lg`, `agent-fg` (spark), `text-muted` (timestamps).

#### AI response block
- **Purpose:** structured content inside an agent message: lists, tables, summaries ("What I assumed / What's open / Biggest risk").
- **Structure:** optional heading · body.
- **Variants:** summary · risk (warning-tinted edge) · realism note (with choices, CORE_USER_FLOW Stage 3).
- **Tokens:** `surface-sunken`, `radius-lg`, `title`, `body`.

#### Composer
- **Purpose:** the founder's input, always present.
- **Structure:** context chip row · auto-growing text field (up to 10 lines) · footer (attach **[Open: in scope?]**, send / stop).
- **States:**
  - idle
  - focused
  - typing
  - agent working: gradient edge, Stop replaces Send
  - disabled offline: message kept
- **Tokens:** `surface-raised`, `radius-xl`, `shadow-sm`, `agent-gradient-*`.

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
- **Tokens:** `surface-raised`, `radius-lg`, `body`, `caption`.

#### Clarification question card
- **Purpose:** ask up to 4 questions in a round (Stage 3).
- **Structure:** question · reason line · option chips · "Other" field · "Skip · leave open" · round indicator ("Round 1 of 2").
- **States per question:** open · answered · skipped.
- **Card states:** unanswered · partly answered · submitted.
- **Behaviour:** options never suggest numbers (AC-3.3). The target field starts empty.
- **Tokens:** `surface-raised`, `action-subtle-*` for selected options, `radius-lg`.

#### Change set preview
- **Purpose:** show a proposed change before it applies (Stage 7, S-18).
- **Structure:** summary line · groups by project · rows with + / ~ / − markers · "Skipped N items you edited" with an include option · Apply / Discard.
- **States:** preview · applying · applied (new version label) · discarded.
- **Tokens:** `success-fg`, `info-fg`, `critical-fg`, `mono-sm` for the version, `radius-lg`.

#### AI recommendation card
- **Purpose:** Next up (Stage 10).
- **Structure:** up to 3 items. Each has: what · why (with source link) · actions (Open, Do it with me, Not now).
- **States per item:** shown · acted on · dismissed · snoozed.
- **Tokens:** `surface-raised`, `agent-fg` spark on the card heading, `title`, `body-sm`.

#### Receipt
- **Purpose:** state what was actually saved (Stage 9).
- **Structure:** "Saved to your workspace" (linked items and counts) · "Not saved" · "Still open" · version line · Undo save (while available).
- **Variants:** plan saved · change applied · undo completed.
- **Tokens:** `success-fg` icon, `surface-raised`, `radius-lg`, `mono-sm`.

### 10.3 Workspace components

Every workspace component has a **draft** and an **approved** variant.

#### Goal card
- **Purpose:** an outcome-first summary of a goal.
- **Structure:** metric headline (`metric-xl`, e.g. "200 paying customers") · title · target date and days left · progress (secondary) · project count · provenance labels (draft only).
- **Variants:** draft · draft needs info · approved · compact (list).
- **States:** default · hover · selected · editing a field.
- **Tokens:** `metric-xl`, `heading-3`, `draft-*`, `radius-md`.

#### Project card
- **Purpose:** a project inside a goal.
- **Structure:** name · outcome ("Done when…") · lead (role or person) · suggested window or dates · priority · task count · lineage indicator.
- **Variants:** draft · approved · removed (struck through, with Restore) · kept as draft.
- **States:** collapsed · expanded · regenerating · failed (Retry).
- **Tokens:** `title`, `body-sm`, `draft-*`, `radius-md`.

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
- **Tokens:** `surface-overlay`, `shadow-lg`, `radius-lg`, `heading-2`.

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
| Suggested | Ember spark plus `agent-fg` |
| Unresolved | `text-muted`, dotted underline |

**Tokens:** `caption`.

---

## 11. Light and dark themes

**[Approved]** Both themes are first-class. Values are in DESIGN_TOKENS.md.

| Element | Light | Dark |
| --- | --- | --- |
| Canvas (L) | Paper 100 `#f6f4f1` | Ink `#0d0e14` |
| Conversation (C) | Paper 50 `#fcfbf8` | `#121219` |
| Context panel (R) | White `#ffffff` | `#16161e` |
| Cards | White, bordered | `#1d1d26`, bordered |
| Overlays | White, shadow | `#23232d`, shadow |
| Primary action | Iris 600, white text | Iris 400, ink text |
| Draft surface / edge | Iris 50 / Iris 500 dashed | `#1d1b30` / `#7669cd` dashed |
| Agent | Ember 700 text, Ember 500 marks | Ember 300 text, Ember 400 marks |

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
| `foundry.pen` | Your application design file, at `~/Documents/Foundry.pen` (see §13). Its Design System page was connected to Iris Forge on 1 Dec 2026: all tokens added, its `f-*` variables remapped (DESIGN_TOKENS.md §9a), and components built on the Lunaris kit restyled through instance overrides. Preview dark mode with both theme axes set: `mode: dark` and `g:Mode: Dark`. |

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
| P1 | Colour direction | **B · Iris Forge** (over A · Ink & Ember and C · Cobalt Signal) | §2–3 |
| P2 | Colour jobs | Iris = decisions, Ember = agent, neutrals for everything else | §3 |
| P3 | Full colour values | Ramps and semantic tokens as listed | §4, tokens |
| P4 | Typefaces | Instrument Sans (headings) + Geist (interface) + Geist Mono | §5 |
| P5 | Type scale | 14 px interface base, 15 px conversation | §5.3 |
| P6 | Spacing, radii, borders, elevation | As listed | §6 |
| P7 | Draft treatment | Dashed 1.5 px iris edge plus wash plus "Draft" label | §6.3, §8 |
| P8 | Icon set | Lucide | §6.6 |
| P9 | Breakpoints | 768 / 1200 / 1440 | §6.7 |
| P10 | Shell sizes | L 240 / 56 rail, R 400 (340–560), C min 420, review C 380 | §9 |
| P11 | Motion | Durations, easing, the approval transition | §7 |
| P12 | Agent message style | No bubble for the agent, a block for the founder | §10.2 |

### Still open (no value chosen)

| # | Question | Section |
| --- | --- | --- |
| O1 | Logo and brand mark | §3 |
| O2 | Keep Geist, or use Plus Jakarta Sans for the interface to avoid the Vercel association? | §5.2 |
| O3 | Commission custom glyphs (agent spark, draft, lineage, receipt), or draw them in Pencil? | §6.6 |
| O4 | Default task row density: 36 px or 44 px | §10.3 |
| O5 | Keyboard shortcut to collapse navigation | §9.2 |
| O6 | Default theme when the system has no preference | §11 |
| O7 | Whether the composer has attachments in the first prototype (the PRD doesn't mention them) | §10.2 |
| O8 | Where `foundry.pen` should live: move it into `foundry/design/`, or keep it in `~/Documents/` | §12.1 |

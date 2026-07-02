# Faro — Design System

> **“Editorial Coffee.”** Faro (Spanish for *lighthouse*) is a point-of-sale, inventory and financial-insight app for small retail businesses — cafés, panaderías, abarrotes. The brand metaphor is light: the **Cognac** primary is *the faro*, the beam that guides the shopkeeper through the day. The aesthetic is a premium editorial ledger — warm coffee tones, an authoritative slab serif, clean tabular data — that stays legible from a sunlit storefront counter to a dim back-of-house warehouse.

This project is the machine-readable design system: tokens, fonts, reusable React components, foundation specimen cards, and a full app UI kit. A compiler bundles the components into `_ds_bundle.js` and indexes the tokens automatically.

**Language:** product copy is **Spanish (es-MX)**. **Modes:** Light = *Day Shift / Storefront*, Dark = *Night Shift / Warehouse*.

## Sources
This system was authored from a written **“Editorial Coffee”** brand brief for Faro (color system, mode definitions, and the Inter + Aleo type pairing). **No codebase or Figma file was provided** — product surfaces (dashboard, Cobrar/POS, inventory) are designed to the brief's intent, not lifted from existing source. If a Figma library or repo exists, attach it and these will be reconciled against it.

---

## CONTENT FUNDAMENTALS

**Language & voice.** Spanish (Mexican). Warm, calm, and competent — a trusted shopkeeper's tool, never hypey. Faro speaks plainly and gets out of the way.

- **Person:** address the user with informal **tú** ("te quedan ~3 días", "considera reforzar barra"). Faro refers to itself in third person as **"Faro"** or **"Faro IA"**, never "yo".
- **Casing:** **sentence case** everywhere — buttons, titles, table headers (e.g. *Ventas de hoy*, *Cobrar $240.00*). Reserve ALL-CAPS strictly for small eyebrow/overline labels with wide tracking (e.g. `VENTAS DE HOY`). No Title Case.
- **Numbers & money:** always tabular figures. Currency as `$8,420.00` (MXN), thousands separators, two decimals on money. Deltas read `▲ +12.4%` / `▼ −3.1%`.
- **Tone of AI:** insights are observational and actionable, phrased as suggestions, not commands — *"Sugiero pedir el martes…"*, *"Considera 1 persona extra en barra."* Always pine-accented and labelled **Faro IA** so the machine voice is visually distinct from operational UI.
- **Microcopy length:** terse. Buttons are verb-first (*Cobrar*, *Reordenar 12 kg*, *Generar pedido sugerido*). Empty states are one short sentence.
- **Emoji:** none. **Icons** carry meaning instead (Lucide, see below). No exclamation-point spam; at most one per message.

Example strings: `Cobrar $240.00` · `Ver insight` · `Stock bajo` · `Se agota el café en grano` · `2 productos bajo el mínimo, 1 agotado` · `Buenos días, Marisol`.

---

## VISUAL FOUNDATIONS

**Colors.** Two brand constants across modes: **Cognac `#C87433`** (the Faro — primary buttons, the *Cobrar* CTA, the microphone, active/primary states) and **Muted Pine `#4A5D52`** (secondary buttons, *all AI output*, positive financial metrics). Everything else is a coffee-toned neutral that flips by mode:
- *Light (Day Shift):* bg Alabaster Cream `#F7F5F0`, surface Warm Parchment `#EFECE5`, text Dark Roast `#2B2624` / Macchiato `#6B635E`, border Latte Froth `#DED9CF`.
- *Dark (Night Shift):* bg Deep Espresso `#1A1817`, surface Roasted Bean `#262321`, text Warm Parchment `#EFECE5` / Warm Ash `#9E968F`, border Dark Cocoa `#3D3835`.
- Semantics never go neon: positive = Pine, negative = muted terracotta `#B4493A`, warning = Cognac. Each has a soft fill (`--positive-wash` / `--negative-wash` / `--warning-wash`) for badge & alert backgrounds. Dark mode keeps the *warmth* — no cold blue-greys.
- **Text has four tiers** in each mode: `--text-primary` (numbers/headers), `--text-secondary` (labels/dates), `--text-tertiary` (captions/faint meta), `--text-disabled` (placeholders). **Interaction layer:** `--cognac-wash`/`--pine-wash` (hover/active tints), `--cognac-soft`/`--pine-soft`, `--ring` (3px cognac focus), `--overlay` (dialog scrim). All flip per mode. The Design System tab documents every one of these as a swatch.

**Type.** **Aleo** (slab serif) for all headers, the wordmark, and big authoritative numbers — bold/extrabold, tight tracking (`-0.02em`). **Inter** for UI labels, body, and data tables, with **tabular numbers** on in any financial column. Eyebrows are Inter 600, uppercase, `0.12em` tracking. 9-step scale (12 → 60px); slide/print floor respected (UI body never below 14px).

**Spacing & layout.** 4px base grid (`--space-1…20`). Generous, editorial whitespace; content max-width ~1200px; fixed 248px sidebar. Grids/flex with `gap` — never inline-flow spacing.

**Corner radii.** Moderate and tactile — a ledger card, not a chat bubble: cards `14px` (lg), buttons/inputs `10px` (md), badges `6px`, pills fully round. Nothing sharp-square, nothing balloon-round.

**Cards.** Warm-parchment surface, `1px` Latte/Cocoa border, soft small shadow. A `raised` variant swaps to white (light) / lifted bean (dark) with a medium shadow. Optional serif title row with a right-aligned action slot. `interactive` cards lift `-1px` on hover.

**Shadows.** Soft and **warm espresso-tinted, never pure black** — `rgba(43,38,36,…)` in light, deepened to near-black in dark. Four steps sm→xl. Used sparingly for genuine elevation (raised cards, dialogs, dropdowns), not decoration.

**Borders & dividers.** Hairline `1px` in the mode's border token. Tables divide rows with top-borders only; no heavy rules or zebra striping.

**Backgrounds.** Flat warm solids — **no gradients, no photographic hero washes, no patterns/textures**. Imagery, when present, is warm-toned product/storefront photography; this system ships none and uses real photos when provided. Avoid AI-slop gradient meshes entirely.

**Motion.** Quick and editorial: `120–320ms`, custom ease-out `cubic-bezier(0.22,1,0.36,1)`. **No bounce, no spring overshoot.** Transitions are opacity/background/transform crossfades and short slides. Entrance animations must degrade to the visible end-state for print/PDF/reduced-motion.

**Hover / press states.** Hover = a step *darker* on filled brand controls (cognac→`--cognac-deep`, pine→`--pine-deep`) or a faint surface wash on ghost/outline. Press = subtle shrink (`scale(0.99)` buttons, `0.94` icon buttons) with a 0.5px nudge — tactile, like pressing a key on a register. Focus = 3px soft cognac ring (`--ring`).

**Transparency & blur.** Used only for overlays/scrims (`--overlay`, ~42–55% espresso) behind dialogs. No glassmorphism, no blurred translucent panels in the main UI.

**Iconography accent.** The cognac microphone and the pine AI mark are the two signature glyphs; keep them in their brand colors.

---

## ICONOGRAPHY

- **Library:** [**Lucide**](https://lucide.dev) (outline, ~2px stroke, rounded caps) — it matches Faro's clean, unfussy editorial line. No proprietary icon font was provided, so Lucide is the substitution; swap in a house set later if one exists. Loaded from CDN: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`, then `lucide.createIcons()`.
- **Usage:** `<i data-lucide="credit-card"></i>`. Size 18px in buttons/nav, 16px inline, 28px for empty states. Stroke inherits `currentColor`.
- **Signature glyphs:** `mic` (cognac, voice orders), `sparkles` (pine, Faro IA), `credit-card` (Cobrar), `package` (inventory), `layout-dashboard`, `bell`, `search`.
- **Brand mark:** `assets/faro-mark.svg` (rounded dark-roast tile + cognac lamp + cream center) and `assets/faro-mark-bare.svg` (lamp only, for dark surfaces). The wordmark is **Aleo ExtraBold "Faro"** with a **cognac period** — *Faro.* — the dot being "the light." *Note: the mark is an original interpretation of the brief's "dot in the Faro logo"; replace with the official logo when available.*
- **Emoji:** never. **Unicode** is used only for financial delta arrows `▲ ▼` and the qty `−`.

---

## INDEX

**Root**
- `styles.css` — the one file consumers link; `@import`s everything below.
- `tokens/` — `fonts.css` (Aleo + Inter via Google Fonts), `colors.css`, `typography.css`, `spacing.css` (radii/shadow/motion), `base.css` (element resets).
- `assets/` — `faro-mark.svg`, `faro-mark-bare.svg`.
- `SKILL.md` — Agent-Skills entry point.

**Components** (`window.FaroDesignSystem_<hash>` after the bundle loads) — see each `*.prompt.md`:
- `components/core/` — **Button**, **IconButton**, **Badge**, **Avatar**, **Switch**, **Card**
- `components/forms/` — **Input**, **Select**
- `components/data/` — **Metric**, **AIInsight**

**Foundation cards** (`guidelines/`) — Colors (brand, light, dark, semantic), Type (display, body, scale, numerals), Spacing (scale, radii, shadows), Brand (logo). These populate the Design System tab.

**UI kit** (`ui_kits/faro-app/`) — interactive POS / dashboard / inventory app; see its `README.md`.

---

### Caveats / open questions
- **Fonts** load from the Google Fonts CDN (both are genuine families). Drop self-hosted woff2 into `assets/fonts` and swap the `@import` in `tokens/fonts.css` for offline/perf.
- **Logo** is an interpretation of the brief, not an official asset.
- **Icons** are Lucide as the closest match to the brand's line; replace if a house set exists.
- No source codebase/Figma was provided — product layouts express the brief's intent.

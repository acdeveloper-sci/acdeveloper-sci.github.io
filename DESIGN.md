# AC Developer — Personal & Professional Brand Design System
**acscicomp.com · Adolph C. · Scientific Computing & AI**

This design system covers the personal and professional brand identity for
Adolph J. Cardozo S. (Adolph C.), freelance scientific computing engineer.
It applies to: acscicomp.com (main site), academic.acscicomp.com, and any
personal subdomain under acscicomp.com.

---

## Brand identity

**Tagline:** Engineering solutions for complex physical systems.
**Voice:** Technical, direct, no-nonsense. Senior engineer who has seen it all.
**Audience:** International clients on Fiverr, scientific/engineering teams,
academic peers.
**Feel:** Dark, dense, rigorous — like a well-designed scientific tool, not a
startup landing page.

---

## Color palette

### Dark mode (default)

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0f1117` | Page background |
| `--surface` | `#1a1f2e` | Cards, panels |
| `--surface2` | `#222840` | Nested surfaces, tech tags |
| `--accent` | `#4f9cf9` | Primary accent — links, CTAs, active states |
| `--accent2` | `#7ee8a2` | Secondary accent — data, success, stack dots |
| `--btn-bg` | `#1f58e0` | Background of filled buttons with white text (white on it 5.9:1; 3.1:1 against `--bg`) |
| `--text` | `#e2e8f0` | Primary text |
| `--muted` | `#8892a4` | Secondary text, captions, placeholders |
| `--tag-muted` | `#98a1b3` | Text of small neutral tags (11–12px) — 4.5:1+ on their backgrounds |
| `--border` | `rgba(255,255,255,0.08)` | Dividers, card borders |
| `--tag-bg` | `rgba(79,156,249,0.12)` | Primary tag background |
| `--tag-c` | `#4f9cf9` | Primary tag text |
| `--tag2-bg` | `rgba(126,232,162,0.12)` | Secondary tag background |
| `--tag2-c` | `#7ee8a2` | Secondary tag text |
| `--nav-bg` | `rgba(15,17,23,0.85)` | Navbar (blur backdrop) |

### Light mode

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#f8f9fc` | Page background |
| `--surface` | `#ffffff` | Cards, panels |
| `--surface2` | `#f0f4ff` | Nested surfaces |
| `--accent` | `#2563eb` | Primary accent |
| `--accent2` | `#0e7490` | Secondary accent (was `#0891b2`, 3.7:1 on white; now 5.4:1) |
| `--btn-bg` | `#2563eb` | Background of filled buttons with white text (5.2:1) |
| `--text` | `#1e3a5f` | Primary text |
| `--muted` | `#64748b` | Secondary text |
| `--tag-muted` | `#475569` | Text of small neutral tags (6:1+) |
| `--border` | `rgba(0,0,0,0.08)` | Dividers, card borders |
| `--nav-bg` | `rgba(248,249,252,0.90)` | Navbar (blur backdrop) |

### Theme switching
- Default: follows OS `prefers-color-scheme`, resolved in `theme-init.js` before first paint (no dark-to-light flash)
- Rule: any text on `--accent` backgrounds must use `--btn-bg` instead (contrast). Links inside running text are underlined.
- Override: manual toggle button in navbar, persisted in `localStorage`
- Toggle icons: 🌙 (switch to light) / ☀️ (switch to dark)

---

## Typography

**Single family:** Space Grotesk, self-hosted (SIL OFL 1.1) — `assets/fonts/*.woff2`, latin subset, weights 400/500/700.
Declared with `@font-face` + `font-display: swap` in `main.css`, with a metric-adjusted fallback
(`Space Grotesk Fallback`, Arial with `size-adjust`) so the swap does not shift the layout.

| Weight | Usage |
|---|---|
| 400 | Body text, descriptions, captions |
| 500 | Nav links, labels, eyebrows, secondary UI |
| 700 | Headings (h1–h3), CTAs, logo |

**Scale:**
- h1: `clamp(2rem, 5vw, 3.2rem)` · weight 700 · tracking `-0.03em`
- h2: `clamp(1.5rem, 3vw, 2rem)` · weight 700 · tracking `-0.02em`
- h3: `1.05rem` · weight 700
- Body: `16px` · weight 400 · line-height `1.7`
- Small/captions: `12–14px` · weight 500
- Eyebrows: `12px` · weight 600 · uppercase · tracking `0.1em` · color `--accent`
- Code/typewriter: Space Grotesk monospace fallback

---

## Spacing & layout

- Max content width: `1000px` centered
- Section padding: `96px 2rem` (desktop) · `72px 1.25rem` (mobile)
- Hero padding-top: `160px` (desktop) · `120px` (mobile)
- Card gap: `16px`
- Card padding: `28px`
- Nav height: `56px`

---

## Border radius

| Element | Value |
|---|---|
| Cards (service, project, contact) | `14px` |
| Buttons (primary, ghost) | `10px` |
| Nav CTA button | `8px` |
| Theme toggle button | `8px` |
| Tech tags / eyebrow pills | `20px` |
| Stack tags (small) | `5px` |

---

## Components

### Navbar
- Fixed, top-0, full-width
- Backdrop blur: `12px`
- Background: `--nav-bg` (semi-transparent)
- Border-bottom: `1px solid --border`
- Height: `56px`
- Content: logo left · nav links center · [theme toggle + CTA] right
- Mobile (<700px): nav links hidden, hamburger shown
- Logo: `ac.scicomp` — "." in `--accent` color

### Buttons
**Primary:** background `--btn-bg` · color white · padding `13px 28px` ·
radius `10px` · hover: opacity 0.88 + translateY(-1px)

**Ghost:** background transparent · border `1px solid --border` · color `--muted` ·
padding `13px 28px` · radius `10px` · hover: border `--accent` + color `--accent`

**Nav CTA:** background `--btn-bg` · color white · padding `7px 16px` · radius `8px`
· font-size `13px` · font-weight `600`

### Tags (hero / skill labels)
- Primary: bg `--tag-bg` · color `--tag-c` · padding `4px 12px` · radius `20px`
- Secondary: bg `--tag2-bg` · color `--tag2-c`
- Neutral: bg `--border` · color `--tag-muted`
- Font: `12px` · weight `600` · letter-spacing `0.04em`

### Service card
- Background: `--surface`
- Border: `1px solid --border`
- Border-radius: `14px`
- Padding: `28px`
- Hover: border-color `--accent` + translateY(-2px)
- Structure: icon (26px) → h3 → description → tech tags row

### Project card
- Same base as service card
- Hover: border-color `--accent2`
- Structure: meta label (eyebrow style) → h3 → description → link arrow

### Tech stack tags (inside cards)
- Background: `--surface2`
- Color: `--muted`
- Font: `11px` · weight `600`
- Padding: `3px 9px`
- Radius: `5px`

### Contact card
- Background: `--surface`
- Border: `1px solid --border`
- Border-radius: `12px`
- Padding: `18px 28px`
- Hover: border-color `--accent` + translateY(-2px)
- Structure: icon (22px) + text block (title + subtitle)

### Typewriter / signature line
- Positioned below hero CTAs
- Format: `$ [code snippet]|`
- Prompt symbol (`$`) in `--accent2`
- Text in `--text`
- Cursor: 2px wide · bg `--accent` · blink animation

---

## Sections & page structure

```
[Navbar — fixed]
Hero
  ├── Tag pills (skills)
  ├── H1 headline
  ├── Sub paragraph
  ├── CTA buttons (primary + ghost)
  └── Typewriter signature
──────────────────
Services (6 cards, auto-fit grid)
──────────────────
Projects (3 cards, auto-fit grid)
──────────────────
About
  ├── Bio text (left column)
  ├── Stats row: 30+ yrs / EN·ES / 1–3 projects
  └── Stack list (right column)
──────────────────
Contact (centered, 3 cards)
──────────────────
Footer
```

---

## Motion & interaction

- Scroll reveal: cards fade up (`opacity 0→1` + `translateY 20px→0`) on intersection
- Transition default: `0.2s ease`
- Card hover lift: `translateY(-2px)`
- Button hover lift: `translateY(-1px)`
- Typewriter: type forward at ~42ms/char · pause 2200ms · delete at ~18ms/char
- `prefers-reduced-motion`: all animations disabled

---

## Responsive breakpoints

| Breakpoint | Behavior |
|---|---|
| `>700px` | Full navbar, 2–3 col grids, 2-col about |
| `≤700px` | Hamburger nav, 1-col grids, 1-col about |
| Fluid | `clamp()` on headings, `auto-fit` on grids |

---

## Brand assets & links

- Live site: https://acscicomp.com
- GitHub (freelancer): https://github.com/acdeveloper-sci
- Fiverr: https://www.fiverr.com/acardozos
- Contact email: adolphc@acscicomp.com
- Subdomain example: https://snake-game.acscicomp.com

---

## Brand symbol — Logo philosophy

### Origin
The logo was conceived by Adolph J. Cardozo S. and drawn by hand in Paint,
then refined iteratively with generative AI tools based on a detailed brief.
The concept and visual DNA are entirely original. The final vector was produced
by converting the AI-refined raster output to SVG via design tools, then
cleaning and optimizing the file.

The symbol predates the current website — it was tattooed on the author's arm
before generative AI tools existed, which establishes its origin as a personal
mark, not a generated asset.

### Symbolism

**Pisces / Duality**
Two dynamic currents that meet and flow in a closed cycle, forming a circular
Ouroboros of water. Reflects the Pisces sign (two fish swimming in opposite
directions but connected) and the author's professional duality: the exact
rigor of engineering and the conceptual fluidity of scientific computing and
data science.

**Fluid Dynamics**
The design represents water in motion — splashes, breaking waves, and vortices.
Directly connected to the author's trajectory in hydraulic engineering,
numerical modeling, and earth sciences computing.

**Ordered Chaos**
Organic forms imitating the natural behavior of a fluid, contained within a
perfect circular geometry. A metaphor for the author's core work: taking the
complexity or "chaos" of nature and structuring it through clean code.

### Visual DNA

- **Base geometry:** Perfect implicit circle — balance, stability, ideal for
  avatars, favicons, and web logos. Empty interior space arranged as an ellipse.
- **Stroke style:** Minimalist, continuous line art with smooth curves, styled
  nodes (tribal / Japanese Enso calligraphy influence), no right angles.
  Organic, dynamic, clean.
- **Color:** Solid classic blue — associated with engineering, water, and
  reliable technology.

### Files

| File | Usage |
|---|---|
| `logo-acscicomp.svg` | Primary — filled version, navbar and favicon |
| `logo-acscicomp.png` | Fallback raster for contexts that don't support SVG |
| *(pending)* `logo-acscicomp-outline.svg` | Outline/stroke-only variant for light backgrounds |

### Color behavior

The logo uses a fixed blue palette (~`#1E4DA1` family) that works on both
dark and light backgrounds without CSS modifications. It does NOT use
`currentColor` due to the multi-path raster-to-vector conversion structure.
If color adaptation is needed per theme, apply CSS `filter: brightness()`
or `filter: invert()` selectively.

### Notes for future redesign

The current SVG is a raster-to-vector conversion (327 paths). A future clean
redraw in Inkscape or Illustrator from the hand sketch should produce a
simplified version (~5–10 paths) that:
- Supports `currentColor` for full CSS theme control
- Is suitable for inline SVG in HTML (< 5KB)
- Can be registered as a trademark if needed for ACAI Engineering IA

---

## What this system does NOT cover

- ACAI Engineering IA brand (future — separate design system)
- academic.acscicomp.com (inherits base tokens, adds academic components:
  publication cards, BibTeX list, CV section — to be defined)
- Personal subdomain (TBD)

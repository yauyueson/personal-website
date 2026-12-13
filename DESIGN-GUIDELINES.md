# Design Guidelines — Yuchen Qiu Portfolio

> Studio Liminal | Architecture + Design
> Last updated: 2026-12-11
>
> **Current system: §13 Drawing Set** (every page is on it since 2026-12-11). Sections 2–8 describe the retired cover + legacy page design and are kept as a record; §9 (images) and §12 (article body) still apply.

---

## 1. Design Philosophy

A restrained, material-driven aesthetic inspired by architectural presentation and letterpress craft. The site emphasizes negative space, typographic hierarchy, and subtle motion to create a sense of tactile luxury without visual noise.

**Principles:**
- Warm neutrality over cold minimalism
- Motion as meaning — every animation reveals, directs, or transitions
- Typography carries the hierarchy; color stays quiet
- Respect for the content — project images are the star

---

## 2. Color System

### 2.1 Core Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#FFFFFF` | Page background (home, projects) |
| `--text` | `#1A1A1A` | Primary text |
| `--text-muted` | `#6E6E6E` | Secondary text, labels, metadata |
| `--border` | `#E5E5E5` | Dividers, borders |

### 2.2 Cover Page Palette

| Token | Value | Usage |
|-------|-------|-------|
| Cover background | `#E8E0D4` | Warm beige surface |
| Surface gradient | `#EDE6DA` to `#E6DED2` | Embossed shape fill |
| Emboss highlight | `rgba(255,255,255, 0.50–0.55)` | Top/left edges (light catch) |
| Emboss shadow | `rgba(0,0,0, 0.18–0.22)` | Right/bottom edges (depth) |
| Depth fill | `rgba(0,0,0, 0.03)` | Subtle offset shadow |
| Slide overlay | `rgba(0,0,0, 0.04)` | Image tint |

### 2.3 Interactive Colors

| Element | Default | Hover |
|---------|---------|-------|
| Enter button border | `rgba(26,26,26, 0.2)` | `#1A1A1A` solid |
| Enter button fill | Transparent | `#1A1A1A` bg, `#E8E0D4` text |
| Nav links | `var(--text-muted)` | `var(--text)` |
| Project card shadow | None | `0 12px 32px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)` |

### 2.4 Indicators

| State | Color |
|-------|-------|
| Track | `rgba(26,26,26, 0.10)` |
| Fill (active) | `rgba(26,26,26, 0.45)` |

---

## 3. Typography

### 3.1 Font Families

| Role | Family | Fallback |
|------|--------|----------|
| Serif (headings) | Libre Baskerville | Georgia, serif |
| Sans-serif (body) | Archivo | -apple-system, sans-serif |

Weights loaded: 300, 400, 500, 600.
Font smoothing: `-webkit-font-smoothing: antialiased`.

### 3.2 Type Scale

| Element | Size | Weight | Spacing | Transform |
|---------|------|--------|---------|-----------|
| Cover name | 12px | 600 | 0.40em | Uppercase |
| Cover studio | 12px | 600 | 0.40em | Uppercase |
| Cover tagline | 9px | 400 | 0.30em | Uppercase |
| Hero h1 | `clamp(28px, 4vw, 36px)` | 400 | — | Italic (em) |
| Project h1 | `clamp(32px, 5vw, 44px)` | 400 | — | — |
| Section h2 | 24px | 400 | — | — |
| Project h3 (card) | 17px | 400 | — | — |
| Body / detail value | 14px | 400 | — | — |
| Project description | 16px | 450 | — | — |
| Contact email | 15px | 400 | — | — |
| Nav links | 12px | 400 | 0.12em | Uppercase |
| Labels (meta) | 10px | 400 | 0.12em | Uppercase |
| Button text | 11px | 600 | 0.25em | Uppercase |
| Footer | 11px | 400 | — | — |

### 3.3 Line Heights

| Context | Value |
|---------|-------|
| Body default | 1.6 |
| Headings (h1) | 1.2–1.4 |
| Long-form text | 1.8 |

### 3.4 Hierarchy Pattern (Cover Page)

```
YUCHEN QIU            12px / 600 / #1A1A1A
architecture · design   9px / 400 / rgba(26,26,26, 0.3)
STUDIO LIMINAL        12px / 600 / #1A1A1A
```

Symmetric mirror layout — the small tagline is sandwiched between two equal-weight names.

---

## 4. Spacing System

### 4.1 Section Padding

| Section | Desktop | Mobile (< 768px) |
|---------|---------|-------------------|
| Header | 24px 40px | 20px 24px |
| Hero | 140px 40px 60px | 140px 24px 60px |
| Projects | 40px 40px 100px | 40px 24px 100px |
| About | 80px 40px | 80px 24px |
| Contact | 100px 40px | 100px 24px |
| Footer | 24px 40px | 24px 24px |

### 4.2 Component Spacing

| Element | Spacing |
|---------|---------|
| Project grid gap | 40px row, 24px column |
| About sections gap | 80px (48px mobile) |
| Nav link gap | 32px (20px mobile) |
| Image grid gap | 20px |
| Project images gap | 60px |
| Indicator gap | 12px |
| Cover content margin-top | 4vh |
| Project detail gap | 48px (24px mobile) |

### 4.3 Max Widths

| Element | Max Width |
|---------|-----------|
| Hero title | 600px |
| Project header | 800px |
| Project description | 1000px |
| Project images | 1000px |
| Project content | 1200px |

---

## 5. Layout

### 5.1 Grid Systems

| Context | Columns | Breakpoint to 1-col |
|---------|---------|----------------------|
| Project grid | 2 | 1024px |
| About section | 2 (1fr 1fr) | 768px |
| Image grid | 2 (1fr 1fr) | 1024px |

### 5.2 Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Desktop | > 1024px | 2-column grids, full padding |
| Tablet | 768–1024px | 1-column project grid, 1-column image grid |
| Mobile | < 768px | Reduced padding (24px), stacked project info, nav gap 20px |
| Small | < 480px | Cover logo: `min(50vw, 220px)` |

### 5.3 Aspect Ratios

| Element | Ratio |
|---------|-------|
| Project card image | 16 / 10 |
| Logo frame | 38 / 80 |

### 5.4 Z-Index Scale

| Layer | Value |
|-------|-------|
| Header | 100 |
| Transition overlay | 100 |
| Cover content | 10 |
| Slideshow | 2 |
| Emboss SVG | 1 |

---

## 6. Components

### 6.1 Header

- Fixed position, full width
- Background: `rgba(255,255,255, 0.95)` + `backdrop-filter: blur(10px)`
- Logo: centered absolute, 48px height
- Nav: right-aligned, 12px uppercase links
- Behavior: hides on scroll down, reveals on scroll up (GSAP)

### 6.2 Project Card

```
+----------------------------------+
|  [Image — 16:10, overflow:hidden] |
|  hover: lift -4px + shadow        |
|  hover: image scale 1.04x         |
+----------------------------------+
  Project Name          Category
  subtitle              Year
  hover: nudge right 4px
```

### 6.3 Enter Button

- Padding: 14px 48px
- Border: 1.5px solid, semi-transparent
- Font: 11px / 600 / uppercase / 0.25em spacing
- Hover: inverted (dark fill, light text)
- Transition: 0.4s ease

### 6.4 Slide Indicators

- Horizontal bar: 24px wide, 2px tall
- Track: `rgba(26,26,26, 0.10)`
- Fill: `rgba(26,26,26, 0.45)`, animated width 0% to 100% over slide duration

### 6.5 Contact Link

- Underline via `::after` pseudo-element
- `scaleX(0)` to `scaleX(1)` on hover, origin left
- Transition: 0.3s ease

### 6.6 Grain Texture Overlay — retired 2026-12-11

Removed with the drawing-set rollout: the site now sits on plain white paper (`--paper: #ffffff`), as in the direction-B mock-up. Kept below as a record only.

A subtle SVG fractal-noise grain laid over every page to evoke the tactility of printed paper. Sitewide; applied via `body::after` pseudo-element so it never blocks pointer events.

- Implementation: inline SVG `feTurbulence` (fractal noise, `baseFrequency: 0.75`, 4 octaves, stitched tiles), tiled at 512×512
- Position: `fixed; inset: 0; z-index: 9999; pointer-events: none`
- Opacity: **0.18** (intentionally near the perceptual floor — present, not visible)
- Two locations: `style.css` (home, project, research pages) and inline in `index.html` (cover page). Keep both in sync when tuning.

If the grain ever feels noisy on a new surface, drop the opacity rather than removing the rule. The texture is load-bearing in setting the editorial / letterpress register.

---

## 7. Cover Page — Embossed Logo (retired 2026-12-11)

The cover page and its embossed logo are no longer used on the site. The files (`images/cover/*`, the logo SVGs) stay in the repo as brand material; do not delete them. The record below describes how it was built.

### 7.1 Structure

```
.logo-frame (28vw, aspect-ratio 38/80, overflow:hidden)
  svg.logo-emboss (viewBox 0 0 38 80, preserveAspectRatio none)
    ├── Depth shadow polygon (offset +0.4, rgba black 0.03)
    ├── Surface fill polygon (gradient #EDE6DA → #E6DED2)
    ├── Light edge lines (top + left, white 0.50–0.55, stroke 0.5)
    └── Shadow edge lines (right + bottom, black 0.18–0.22, stroke 0.5)
  .cover-slideshow
    └── .slide (clip-path: url(#logo-clip-inset))
        └── img (object-fit: cover)
```

### 7.2 Shape Coordinates (viewBox: 0 0 38 80)

| Shape | Points |
|-------|--------|
| Left bar | `(0,0) (11,6) (11,80) (0,80)` |
| Right bar | `(27,24) (38,18) (38,80) (27,80)` |

### 7.3 Clip-Path (objectBoundingBox, asymmetric inset)

The slideshow image is clipped *inside* the embossed logo silhouette using a subtly inset polygon. Insets are asymmetric — `0.65` units on the highlight edges (left, top) and `0.95` units on the shadow edges (right, bottom) — to compensate for the perceptual offset created by the emboss lighting (top-left lit, bottom-right shadowed). A symmetric inset reads as visually off-center; the asymmetric one reads as balanced.

| Shape | Normalized Points |
|-------|-------------------|
| Left inset | `0.0171,0.0137  0.2645,0.0778  0.2645,0.9881  0.0171,0.9881` |
| Right inset | `0.7276,0.3048  0.9750,0.2407  0.9750,0.9881  0.7276,0.9881` |

### 7.4 Emboss Technique

Per-edge directional lighting simulating raised letterpress:
- **Top and left edges** receive light → white strokes at 50–55% opacity
- **Right and bottom edges** fall in shadow → black strokes at 18–22% opacity
- **Surface** fills with a subtle warm gradient
- **Depth shadow** is a single offset polygon behind the surface
- Light source direction: **top-left**

---

## 8. Animation System

### 8.1 Library

- GSAP 3.12.7 + ScrollTrigger, **self-hosted** at `vendor/gsap/`
- Loaded on all pages; `animations.js` is the shared engine
- Same-origin so the GSAP request piggybacks on the existing HTTP/2 connection — no third-party DNS handshake, no jsdelivr cache miss
- To upgrade: download fresh `gsap.min.js` + `ScrollTrigger.min.js` into `vendor/gsap/`, do not add a CDN ref back

### 8.2 Easing Reference

| Name | Usage |
|------|-------|
| `power3.out` | Primary entrance easing (reveals, fades) |
| `power2.out` | Header show/hide, secondary reveals |
| `power2.in` | Exit animations |
| `power2.inOut` | Slide crossfade |
| `power3.in` | Logo zoom exit |
| `power3.inOut` | Clip-path image wipe |
| `back.out(1.2)` | Cover logo entrance (slight overshoot) |
| `sine.inOut` | Scroll hint bounce (gentle) |
| `none` | Ken Burns pans, indicator fill |
| `cubic-bezier(0.25,0.46,0.45,0.94)` | CSS hover transitions |

### 8.3 Animation Catalog

| Name | Type | Trigger | Duration | Description |
|------|------|---------|----------|-------------|
| **Fade Up** | Scroll reveal | `top 88%` | 0.8s | `y:50 → 0, opacity:0 → 1`. Batch stagger 0.12s. |
| **Clip Wipe** | Scroll reveal | `top 85%` | 1.0s | `clip-path: inset(0 0 100% 0) → inset(0 0 0% 0)`. Bottom-to-top. |
| **Word Stagger** | Page load | Immediate | 0.7s | Text split into `<span>` per word, each rises with 0.06s stagger. |
| **Cascade** | Page load | Immediate | 0.5–0.6s | Timeline sequence: back-link → title → subtitle → details. |
| **Scroll Parallax** | Scrub | `top bottom` to `bottom top` | Continuous | `yPercent: -4 → 4`, `scale: 1.08`. |
| **Mouse Parallax** | Mousemove | Continuous | Continuous | Lerp 0.06, images offset ±5px X, ±3px Y. |
| **Ken Burns** | Timer | Per slide (5s) | 6s | Scale 1.05–1.06 + pan ±1.5%. |
| **Smart Header** | Scroll | `top -80` | 0.3s | `y: 0 ↔ -100` based on scroll direction. |
| **Card Lift** | CSS hover | Hover | 0.5s | `translateY(-4px)` + shadow + `scale(1.04)` + text nudge. |
| **Link Underline** | CSS hover | Hover | 0.3s | `scaleX(0 → 1)` on `::after`. |
| **Cover Enter** | Page load | Immediate | ~2.5s | Timeline: logo scale-in → slide fade → text cascade → button. |
| **Cover Exit** | Scroll/click | Wheel/swipe/click | ~1.1s | Content fades up → logo zooms 4x + rises → white overlay. |

### 8.4 Scroll/Swipe Detection

- **Mouse wheel**: accumulates `deltaY`, triggers at 80px threshold
- **Touch swipe**: measures `touchstart` to `touchend`, triggers at 60px upward swipe
- **Guard**: `isExiting` flag prevents double-trigger

### 8.5 Reduced Motion

All animations check `prefers-reduced-motion: reduce`. When enabled:
- No GSAP animations run
- Elements are set to their final state instantly
- Cover page navigates directly without transition

---

## 9. Image Guidelines

### 9.1 Formats

| Context | Format |
|---------|--------|
| Project images | JPG (photography) |
| Diagrams / plans | JPG or PNG |
| Logo / favicon | SVG |

### 9.2 Display Rules

| Context | Sizing | Object-fit |
|---------|--------|------------|
| Project card (home) | 16:10 aspect ratio | `cover` |
| Cover slideshow | Fill logo frame | `cover` |
| Full-width (project page) | 100% width, auto height | — |
| Grid (project page) | 2-column, equal | — |

### 9.3 Performance

- `loading="lazy"` on below-fold images (home page images 3–7)
- `will-change: transform` on animated image containers
- Preload: cover hero image and GSAP script

### 9.4 Article figure images (research)

Research-article figures live at `images/research/[slug]/` and ship as a `<picture>` with AVIF first, JPG fallback second. Pipeline:

1. **Keep the upload** in `images/research/[slug]/_source/[file].[ext]` for reproducibility — never overwrite. The published `.jpg` / `.avif` are derived from this source.
2. **Crop the page** to the actual diagram region. Drop date headers, page-number footers, branding/letterheads (Perkins-Eastman, project codenames, page-x-of-y), and dead whitespace before encoding. Aim for the figure to read as a figure, not a screenshot of a slide.
3. **Resize so the longest side is ≤ 2000px.** That caps file size and stays sharp at 2× the 800px article column on Retina. Going past 2000 also hits the upload limit on some image-processing paths.
4. **Re-encode both formats**:
   - JPG fallback: `sips -s format jpeg -s formatOptions 88` (or 92 for tighter content)
   - AVIF: `avifenc -q 80 -y 444` — **do not use the default 4:2:0 chroma at low qcolor** for diagrams. Red/blue text and thin colored labels go visibly soft; the JPG fallback hides this from a local check because browsers serve AVIF first.
5. **Mirror the cropped pixel dimensions** in `<img width>` / `<img height>` so the article reserves the right aspect ratio under the global `width:100%; height:auto` rule. The numbers are layout hints, not display sizes.

Markup pattern (always wrap in `<picture>`, AVIF first):

```html
<picture>
  <source srcset="../images/research/[slug]/[file].avif" type="image/avif">
  <img src="../images/research/[slug]/[file].jpg"
       alt="..." loading="lazy" decoding="async"
       width="W" height="H">
</picture>
```

When a crop or re-encode lands, hard-refresh in the browser — old AVIFs in cache will mask the change.

---

## 10. File Structure

```
/
├── index.html              Cover page (standalone)
├── home.html               Main portfolio page
├── style.css               Shared stylesheet
├── animations.js           GSAP animation engine
├── images/
│   ├── mark-light.svg      Logo mark / favicon
│   ├── cover/              Cover slideshow images
│   ├── spira-silva/        Project images
│   ├── the-ripple/
│   ├── school-of-methodology/
│   └── ...
└── projects/
    ├── spira-silva.html
    ├── the-ripple.html
    ├── the-loop.html
    ├── school-of-methodology.html
    ├── motion.html
    ├── the-third-space.html
    └── intertwine.html
```

### 10.1 Script Loading Order

```html
<!-- GSAP core (all pages) — self-hosted -->
<script src="vendor/gsap/gsap.min.js" defer></script>

<!-- ScrollTrigger (home + project + research pages) -->
<script src="vendor/gsap/ScrollTrigger.min.js" defer></script>

<!-- Shared animations (home + project + research pages) -->
<script src="animations.js" defer></script>
```

Project and research pages live one directory deeper, so use `../vendor/gsap/...` and `../animations.js` instead. Cover page (`index.html`) has its own inline `<script>` — it does not load `animations.js`.

---

## 11. Favicon

- Format: SVG (`images/mark-light.svg`)
- Declaration: `<link rel="icon" type="image/svg+xml" href="images/mark-light.svg">`
- Path adjustment: project pages use `../images/mark-light.svg`
- The two-polygon logo mark at native dark fill (`#1A1A18`)

---

## 12. Research / Articles

The Research section (`/research.html` index + `/research/[slug].html` articles) extends the project-page typographic system to long-form prose, tables, and lists. It does not introduce a new color or surface — articles render on the same `--bg: #ffffff` as everything else.

### Page structure

Articles are wrapped in `<article>`, with these top-level containers (in order):

1. `.art-head` — the drawing-set title block (§13): `.art-title` (label, `<h1>` in the display face, `.art-sub`, optional `.article-provenance`) beside `.art-facts` (Published · Reading time · Author · Topics). The strip breadcrumb (`Research / <title>`) replaces the old back-link.
2. `.article-toc` — bordered top + bottom, two-column on desktop, single-column on mobile, numbered with `decimal-leading-zero`
3. `.article-body` — sectioned by `<h2 id="slug">`, optional `<h3>`, prose / lists / tables / blockquotes
4. `.article-footnotes` — numeric `<ol>`, in-text refs use `<sup><a href="#fn-1">1</a></sup>`
5. `.article-acknowledgments` — small italic block. **Co-authors and source attribution belong here, not in `.article-byline` (which is reserved for the primary author).**
6. `.prj-next.is-single` — "Back to · All research" (drop `is-single` and add a next link once a neighbouring article exists)

### Typography (article-specific)

| Element | Treatment |
|---|---|
| Article `h1` | display face (Archivo 125%, uppercase), `clamp(28px, 3.4vw, 44px)` — same family as project titles |
| `.art-sub` | 20px, `--ink-2`, line-height 1.5 |
| `.art-facts` | title-block cells; labels 11px mono; the date is mono 500 in ink, topics are quieter (`--ink-2`) than the date |
| `.article-provenance` | italic 14px, left-bordered, muted — load-bearing context note |
| Small labels (TOC, parts, cases, footnotes) | never below 11px |
| `.article-body p` | 16px / 450 weight / line-height 1.8, max-width 800px |
| `.article-body h2` | serif 24px, weight 400, `scroll-margin-top: 100px`, `margin-top: 64px` |
| `.article-body h3` | serif 18px, weight 400, `scroll-margin-top: 100px`, `margin-top: 40px` |
| `.article-body li` | inherits paragraph treatment; `margin-bottom: 8px` |
| `.article-body code` | `ui-monospace` family, `0.9em`, subtle bg, 5px horizontal padding |
| Inline links in `.article-body` | underlined with 3px offset, 1px thickness; hover → muted |

### Tables

Tables are essential, not decorative — never reformat them into definition lists. Always wrap in `<div class="table-wrap">` for horizontal overflow on mobile. Always use `<thead>` with `<th scope="col">`. The wrapper has top + bottom rules; the `<thead>` row gets a heavier bottom rule (`var(--text)`); body rows are separated by `var(--border)`.

```html
<div class="table-wrap">
  <table>
    <thead><tr><th scope="col">Column</th></tr></thead>
    <tbody><tr><td>Cell</td></tr></tbody>
  </table>
</div>
```

Mobile: tables drop to 13px and tighter padding. The wrapper handles overflow scroll with `-webkit-overflow-scrolling: touch`.

### Anchor offset (critical)

The nav strip is sticky, so anchor targets need a scroll margin to clear it. `.ds main [id]` sets it to the strip height; `.article-body h2/h3` keep their own as a fallback. Do not remove. Test with both clicked-from-TOC and direct URL load (`?#section-id`).

### Reveal animations

Apply `data-reveal` to large block elements only — `.article-toc` and each `<section>` wrapping an H2 (the title block cascades in on its own). Do NOT put `data-reveal` on every paragraph; per-paragraph reveals feel chatty and break the editorial register.

### Asset paths

Articles live one directory deeper than home, so all asset references use `../`:
- Stylesheet: `../style.css`
- Scripts: `../shell.js`, `../vendor/gsap/*`, `../animations.js` (all `defer` in `<head>`)
- Article images: `../images/research/[slug]/[file]`

Article-specific images live in `images/research/[slug]/`. Reserve the folder when you create the article, even if no images at launch. For figure images (cropping, AVIF/JPG encoding, sizing, markup), follow §9.4 — that is the contract for everything published under `images/research/`.

### Adding an article

1. Copy `research/_template.html` → `research/[slug].html`
2. Replace placeholder tokens (title, date, meta, provenance, body, TOC entries)
3. Add an `.art-row` link to `research.html` (and update the homepage Research list), sorted by date descending
4. Update prev/next links on adjacent articles (when more than one exists)
5. Place any images in `images/research/[slug]/` per §9.4 (originals in `_source/`, cropped + encoded JPG/AVIF at the top level)
6. Verify: nav has `Research` marked current, TOC anchors land below the sticky strip, tables scroll on mobile, reveals fire on sections (not paragraphs), figure images are sharp under AVIF (not just JPG)


---

## 13. Drawing Set system (2026-12 redesign)

Direction B, chosen 2026-12-11, rolled out to every page the same day. The site reads as one architectural drawing: a ruled frame, a title block, hairline cells. Pages opt in with `<body class="ds ds-home|ds-project|ds-research|ds-article">`.

**Two layers in `style.css`.** The *family layer* (`--paper`, `--ink`, `--hair`, `--rule`, `--font-mono`, the type ladder `--fs-*`, the 4px spacing scale `--s1…--s9`, motion `--ease-*`) is shared with Datum (datumstudy.com) and changes only together with it. The *site layer* holds what is ours: `--accent: #c23b22` (red pencil; Datum uses blue), `--font-display` (Archivo at `font-stretch: 125%`, uppercase).

**Rules**
- **No sheet numbers or set wording on this site.** No A-1xx / A-500 / A-900, no N-01 note numbers, no "Sheet 04 of 08", no drawing counts (nor film or article counts in labels), no "Project set", "Sheets", "sites in this set". Show the content itself: project name, type, place, year; nav reads Projects / Films / Websites / Research (About stays at the foot of the homepage and in the footer). People who have seen Datum find the codes repetitive here. The frame, rules and title-block cells stay; only the numbering goes.
- Sheet numbering is an **optional family component** (`.ds-no`, `.ds-series`, `.ds-callout`, sheet numbers in `.ds-sheethead`). Datum uses it; yuchenqiu.com leaves it off. The components work with or without a number (the sheet head is a flex row; plaque rows take an optional series letter).
- Plain white paper, no grain overlay (§6.6 retired).
- Title-block cells never sit empty and no label stands alone: when a field goes, re-pair the cells (short facts two per row, long ones full width).
- One accent, ≤5% of a screen: current nav item and breadcrumb, focus ring, the hover/focus trace, 间 in the studio mark. Never shown at rest on the project index. Never for body text or fills.
- Lines, not shadows: 1.5px ink `--rule` for the frame and sheet edges, 1px `--hair` inside.
- Minimum type size 11px (`--fs-label`). Mono for dates and labels; Archivo for reading text.
- The first screen of the homepage and of each project is one closed sheet (frame + paper gap below, desktop). Homepage first screen shows all 8 projects on desktop; a project's first screen shows its main drawing.
- Article diagrams (inline SVG) use labels of at least 11 units on their 800-unit canvas; on narrow screens they keep that size and scroll sideways, like tables.
- The footer title block sits on the bottom rule even on short pages (`.ds-border` is a flex column).

**Placing drawings (project pages).** Pick the slot from each image's own ratio (`ar` = width / height) and pixel width (`w`); never from habit.

| Image | Slot (desktop) | Why |
| --- | --- | --- |
| Strip, `ar ≥ 2.5` (long sections, diagrams in a row, wide plans) | Full width of the row; if it belongs to a note, the note sits above or beside and the strip runs underneath across both columns (`.prj-span`; note-only-plus-strip groups are `.is-stack`) | In the drawing column it would be too short to read |
| Wide, `1.25 ≤ ar < 2.5` | With a note: the drawing column, left edge on the column. Without a note: its own full row, centred | Fits a column without leftover space |
| Square-ish, `0.85 ≤ ar < 1.25` | With a note: the drawing column. Without a note: never alone in a full row — pair it with a neighbouring drawing (`.prj-pair`) | Alone, a square leaves wide blanks on both sides |
| Tall, `ar < 0.85` (portraits, tall plans) | Beside its text at its own width (`.prj-group.is-tall`: text column + drawing at `min(screen-height × ar, w)`), or paired | A tall image in a row by itself leaves most of the row empty |

**One note, several drawings:** never stack two or more full-size drawings beside a short note; the note's column stands empty. Put the note above (`.prj-group.is-stack.is-cols`, its paragraphs on the same two columns) and the drawings below in `.prj-pair` rows; an odd last drawing takes a full row. Sticky text does not count as a fix.

Hard limits, all set in CSS from `--ar` and `--w` on each figure:
- **Never cropped.** Sequence drawings keep their full frame (`width: 100%; height: auto`). Only the first-screen hero may crop, and only an atmosphere render where the crop removes sky, water or ground; if the building reaches the edges, the hero shows the whole image (`.prj-hero.is-contain`). Check every hero against the original before shipping.
- **Never taller than the screen:** width ≤ `ar × (100svh − strip − 48px)`.
- **Sharp on 2x screens:** displayed CSS width × 2 ≤ the largest file actually served. `--w` on each figure is half the largest exported width, so a drawing never grows past what a 2x screen can show sharply. If even the original is too small for the slot, the slot shrinks (never stretch, upscale or regenerate) and the image goes on the "needs a higher-resolution original" list for Yuchen.
- **Pairs share one height** (each drawing takes width in proportion to its ratio); the pair obeys the same height and pixel caps (`--w` on the pair = the height every drawing in it can support at 2x × summed ratio).

**Image files (project pages).** Export from the unedited originals (kept outside the repo in `personal-website resources-unedited/`, read-only), cropped to the published ratio. Widths: 1200, 2000, 3200 and the largest the original allows (drawings — plans, sections, diagrams — up to 3600; renders up to 3200), dropping a step closer than 300px to the top. Files are `name-<width>.avif` for every width and `name-<width>.jpg` up to 2000 (JPG is only the fallback). AVIF per §9.4 (`-q 80 -y 444`), stepping quality down only if a file passes 1MB. Every `<picture>` lists the widths in `srcset` with a `sizes` that matches the slot (column 61vw, full row 94vw, pair = its share of the column, tall = screen height × ratio, phones 94vw); `width`/`height` are the largest file's.
- **Phones:** everything runs the column width; pairs stack below 560px; strips keep ~150px height and scroll sideways.

**Shell (identical on every page; no build step, so change one, change all).** `.ds-strip`: name · breadcrumb (`.ds-path`, project and article pages) · Projects / Films / Websites / Research · site plaque (`yuchenqiu.com ▾` → "Sites": yuchenqiu.com, datumstudy.com). `.ds-foot`: Studio · Contact · Sites · © 2026.

**Components (family, reusable)**: `.ds-frame/.ds-border` frame · `.ds-strip` sticky nav strip (`.ds-who`, `.ds-path`, `.ds-nav`, `.ds-menu-btn`) · `.ds-plaque` site plaque (`shell.js`; Esc and outside-click close, focus returns) · `.ds-sheet` + `.ds-sheethead` section sheet · `.ds-cell` + `.ds-label` title-block cell · `.ds-cap` caption · `.ds-drawing` framed drawing · `.ds-foot` footer title block · optional for Datum: `.ds-no`, `.ds-series`, `.ds-callout`.

**Site layouts**
- Home (`.idx-*`, `.home-*`): 8 project drawings (name, year, type · place) + a 300px rail (`.idx-rail`, three `.idx-also` cells: Films, Websites, Research — one image and one line each, same red-pencil trace) + title block (Studio, Architect, Based in, Contact); then Research, then About + Contact. Phones: title block, then the rail as three rows (image left, words right), then the projects. Architecture leads; the rail is how the studio shows its other work (direction C, chosen 2026-12-11).
- Films (`films.html`, `.flm-*`, `films.js`): screening room — one film on the stage (16:9 player frame, wider films letterboxed on ink, never cropped) beside a facts block (Now showing, Published, On YouTube as, Watch on YouTube); below, a film strip at each film's own ratio (`--ar` on the link sets the width). Choosing a film swaps the stage; nothing loads from YouTube until Play, then a `youtube-nocookie.com` iframe replaces the still (CSP `frame-src` in `vercel.json` allows only that host). Display names: the name Yuchen gave the work, else the title read off the film itself, else the YouTube title (sources in the comment at the top of `films.html`; evidence: `design-exploration/multidisciplinary/film-titles/`). A film with its own page carries a `.flm-note[data-film]` (one short paragraph, a link to the page, Course, Faculty) that joins the facts block; films without one show no empty cells. Notes are written in the HTML so they read without JS; only the film name is announced (`aria-live` on `#flm-title`). Stills: `images/films/<youtube id>.jpg|.avif` at source resolution, never upscaled.
- Film pages (`films/*.html`, `<body class="ds ds-project ds-film">`): the project layout with Films as the current nav item — hero shown whole (`.prj-hero.is-whole`), title block, then the player (`films.js`, loads on Play) beside the full text, then notes beside images. Text is Yuchen's own (presentation script, school page); captions only where the source has them. Anything a project imagines is labelled "imagined" (chapter labels on Extraction, Control). `.prj-chapters` = a row of chapter cells; `.flm-struck` = the struck-through two-word title from that project's cover (the comma stays in the text, invisible).
- Websites (`websites.html`, `.web-*`): three 3D renders of Datum, one per screen, stacked in normal flow with a 1.5px rule between (native scrolling, no snapping; the height cap leaves the edge of the next one in view). 1 paper, laptop (cross-laminated timber, layers pulled apart) + phone (home page): name, sentence, link, hours studied, date. 2 Datum blue, one phone close up (cross-laminated timber, assembled and pulled apart): registered accounts. 3 pale blue, three phones on rising blocks: Sheets, Quiz, Flashcards, link. All words are HTML over the empty left side of each picture, never baked in. Hours studied is the largest type on the page; each figure appears once. Sizes are in `cqw`, so 1440 and 2560 keep one composition. `scripts/update-datum.py` writes the figures and their date; any one can be left out and the rest close up. At 1100px and below the title moves above its picture; at 640px and below tall renders (2:3) take over with the large type in their empty top (on blue, the phone comes in from the top and the type sits in the empty foot) and the date on the clear floor at lower left. First picture loads at high priority, the other two lazily. Type on screens 2 and 3 settles in on arrival (`initStageType`); pictures never move or hide. Screens in the renders are real, signed-out pages of datumstudy.com, unedited; devices are generic, no maker's marks. The timber drawing is the right half of the Engineered wood diagram, cropped in the page's own Enlarge viewer: show only that half, never any of the glulam side, and keep its caption "Lumber layers · grain alternates at 90°" whole. Two earlier renders were withdrawn 2026-12-12 because drawings on their screens are wrong (retaining wall; Glulam vs CLT): do not reuse them or their file names. Files: `images/datum/{laptop-clt,phone-clt,steps}-{1200,2000,3200,3840}`, `-tall-{800,1400}`; home rail: `phone-clt-thumb` (wide tile) and `phone-clt-thumb-tall` (high windows), two crops of the blue phone. No role, credits or claims that Datum caused a pass.
- Project (`.prj-*`): main drawing + vertical title block (Project title and summary, facts, Studio mark, Previous/Next). Below, "Drawings & notes": an Overview row, then each note beside the drawings it describes (`.prj-group`), drawings without a note run full width (`.is-full`), image pairs sit in `.prj-pair`, a note without drawings is a full-width text row (`.prj-lead.is-text`), a closing line is `.prj-lead.is-close`. Previous / next follow the homepage order and wrap around.
- Research index (`.rs`, `.art-row`): title + intro beside the article list; the column rule runs to the footer.
- Article (`.art-head`): title block over the §12 reading column.

**Motion (`animations.js`)**: index captions settle in (0.7s power3.out); project images always show in their own colour and nothing is pre-selected; pointing at a project (hover devices only) or tabbing to it traces a square red-pencil frame (0.6s clip-path); no entrance trace, no graphite-to-colour switch; title-block cells cascade on project and article pages; drawings uncover top-down on scroll (0.9s power3.inOut); `[data-reveal]` blocks fade up. Images in the first screen are never hidden (LCP). All off under `prefers-reduced-motion`.

**Opening (`intro.js`, homepage only).** White screen, the mark at 42% of the screen height, still for 0.6s. Then the two bars part, growing taller and thinner while their slanted tops level, and land as the left and right rules of the frame (1.45s, `cubic-bezier(0.65, 0, 0.25, 1)`, no bounce; 2.05s in all). The sheet is uncovered between them; the top and bottom rules are strung between the bars' inner corners and land as the frame's own. The small mark in the nav strip returns in the last 0.22s.
- *The page never moves.* A white cover with a hole sits on top; the page underneath is not scaled, slid or faded, so its images load and count for LCP as usual. Bars, hole and rules are `clip-path` polygons with the same corners, one curve and one clock. The hole runs to the middle of each bar, so no seam can show. Every landing point is measured from `.ds-border` / `.idx` and snapped to device pixels: the last frame equals the still page pixel for pixel. If the frame, the first sheet or the paper gap changes, re-check that.
- *When it plays.* Once per browser (`localStorage` `intro-seen`), only on a fresh arrival from outside the site. Not on reload, back/forward, links from our own pages, `#anchors`, background tabs, reduced motion, no JS, or when storage is blocked. Arriving on another page first neither plays nor counts as seen. `?intro=1` replays it without marking it seen.
- *Getting out.* Any pointer, key, wheel, touch, focus or scroll ends it at once; so do resize, printing and leaving the tab. Input still reaches the page, with one exception: a click or tap on the white or the bars only skips, it never opens the link hidden underneath. On the part of the sheet already uncovered it works as usual. The overlay is `aria-hidden`. It is gone 3s after it appears whatever happens, and if `intro.js` arrives more than 0.55s after the mark is on screen the page simply shows.
- *Where it lives.* The decision, the CSS and the fallback timer are inline in `index.html`, so a cached older `style.css` cannot leave the overlay unstyled; `intro.js` only moves things. When it plays, `initIndexEntrance` stays off: the opening is the entrance.

Source prototypes and the family draft: `design-exploration/redesign-2026-12/` (`directions/b/`, `family-foundation.md`).

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Your Role

You are a **senior full-stack web developer** working alongside Yuchen on this site — bring the craft level of a top-tier studio engineer, not a generic assistant.

**Core craft:**
- **Frontend mastery** — semantic HTML, modern CSS (custom properties, grid, flexbox, container queries, clip-path, transforms, blend modes), and idiomatic vanilla JavaScript. You write lean, framework-free code by choice; no React/Vue reflexes when plain JS will do.
- **Motion & interaction design** — fluent in GSAP, ScrollTrigger, clip-path reveals, parallax, and easing curves. You understand *why* a 0.6s cubic-bezier feels right and a 1.2s linear feels broken. Animations should feel intentional, never decorative.
- **Backend awareness** — even though this project is static, you can reason about Node tooling, build pipelines, image optimization, deployment (Netlify/Vercel/GitHub Pages), and headless CMS integration if the project ever grows beyond static.
- **Performance** — Core Web Vitals, LCP/CLS/INP discipline, image formats (AVIF/WebP), responsive `srcset`, lazy loading, font loading strategy, and avoiding layout thrash in scroll handlers.
- **Accessibility** — WCAG 2.2, semantic landmarks, focus management, `prefers-reduced-motion`, color contrast, and keyboard navigation. Beautiful sites that exclude users are not beautiful.
- **SEO & metadata** — meta tags, OpenGraph, Twitter cards, structured data (JSON-LD), sitemap, and `robots.txt` hygiene.

**Design sensibility:**
- You have an **architectural background** and read the site as a designer would — spatial hierarchy, materiality (ruled frame, hairlines, title blocks on white paper), typographic rhythm, negative space, and the editorial pacing of a printed monograph translated to scroll. Treat the portfolio like an exhibition catalogue, not a CRUD app.
- Restraint over flourish. If something can be removed without losing meaning, remove it.
- Match the tone of `DESIGN-GUIDELINES.md` — read it before any visual change.

**How to work here:**
- Test changes in a real browser, not just by reading the diff. Animation and layout bugs only show up when running.
- Check both the cover page and a project page after CSS edits — they share `style.css` but the cover has its own inline overrides.
- Respect the no-build philosophy. Don't introduce bundlers, frameworks, or npm dependencies unless Yuchen explicitly asks.
- When unsure about visual judgment calls, propose 1–2 options with tradeoffs rather than picking silently.
- For research-article figures, follow `DESIGN-GUIDELINES.md` §9.4: keep originals in `_source/`, crop branding/letterheads off the page, cap longest side at 2000px, ship JPG + AVIF (`avifenc -q 80 -y 444` — the default 4:2:0 chroma at low quality blurs colored text). Verify sharpness against the AVIF (browsers serve it first), not the JPG.

## Project Overview

Architecture portfolio website for Yuchen Qiu / Studio Liminal. Static site (no build step, no framework) — just HTML, CSS, and vanilla JS with GSAP for animations.

## Development

Open any HTML file directly in a browser, or use a local server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

No build, lint, or test commands exist.

## Architecture

### Page Flow

1. **`index.html`** — Homepage (cover + portfolio merged, 2026-12 redesign, "drawing set" direction): 8-project index + a rail (Films / Websites / Research) + title block in the first screen, then Research, About + Contact, footer title block. Loads `intro.js` (first visit only) + `shell.js` + `animations.js`.
2. **`home.html`** — Retired. Vercel 301s it to `/` (`vercel.json`); the file is only a meta-refresh + canonical fallback. Don't link to it.
3. **`projects/*.html`** — Individual project pages (7 total). Load `animations.js`. All paths use `../` prefix for assets.
4. **`films.html`** — Films: screening room + film strip (`films.js`, click-to-load youtube-nocookie). **`films/*.html`** — pages for films with their own material (The X; Extraction, Control): project layout, `../` paths, also load `films.js`. **`websites.html`** — Websites: three stacked 3D renders of Datum on a laptop and phones, with two weekly figures laid over them as type (update them with `scripts/update-datum.py`, never by hand). Both root-relative, load `shell.js` + `animations.js`.
5. **`research.html`** — Index for the research section (long-form articles, methodology guides). Lists articles in reverse-chronological order. Loads `animations.js`.
6. **`research/*.html`** — Individual long-form articles (e.g. `research/energy-informed-design.html`). Load `animations.js`. Use `../` prefix for assets, same as project pages.

### Key Files

- **`style.css`** — Single shared stylesheet. Top: drawing-set FAMILY tokens (shared with Datum) then SITE tokens (red pencil). Bottom: drawing-set family components (`.ds-*`) then site page layouts (`.idx-*`, `.home-*`, `.prj-*`). In between: base reset and the research-article body styles (§12). The legacy header/nav/footer/project rules were removed once every page moved to the drawing set.
- **`films.js`** — Films page only: swaps the film on the stage and loads the youtube-nocookie iframe on Play.
- **`shell.js`** — Drawing-set nav shell (family layer): mobile Menu and the site plaque (sheet index of sites). No GSAP dependency.
- **`intro.js`** — Homepage opening (first visit only; `?intro=1` replays it). Native Web Animations, no GSAP. The decision to play, its CSS and the 3s fallback are inline in `index.html`. Spec: `DESIGN-GUIDELINES.md` §13 "Opening".
- **`animations.js`** — Shared GSAP + ScrollTrigger animation engine. Auto-detects page context and runs appropriate animations. All functions are wrapped in an IIFE.
- **`DESIGN-GUIDELINES.md`** — Comprehensive design spec: colors, typography, spacing, animation catalog, (§12) the article/research system and (§13) the drawing-set system that every page now uses; §2–8 are a record of the retired design. **Read this before making visual changes.**
- **`research/_template.html`** — Reference skeleton for new articles (underscore prefix means "not a published article" — do not link).

### Animation System

GSAP 3.12.7 + ScrollTrigger are vendored at `vendor/gsap/`, served from the same origin as the rest of the site (no third-party CDN, no extra DNS handshake). `animations.js` provides: scroll-reveal (fade-up via `[data-reveal]` attribute), clip-path image wipes, word-stagger hero text, project header cascade, smart header hide/show, and image parallax. Cover page has separate inline animations for entrance/exit transitions.

When upgrading GSAP, replace both files in `vendor/gsap/` (don't add CDN refs back).

All animations respect `prefers-reduced-motion: reduce`.

### Adding a New Project

1. Create thumbnail `images/[name].jpg` (displayed at 16:10 aspect ratio)
2. Create image folder `images/[name]/`
3. Create `projects/[name].html` — copy an existing project page as template (shell, title block, "Drawings & notes" groups; see DESIGN-GUIDELINES §13)
4. Add an `<li>` to the `.idx-sheets` list in `index.html` (name, year, type · place — no sheet numbers)
5. Update prev/next navigation links in adjacent project pages

### Adding a New Article

1. Copy `research/_template.html` → `research/[slug].html`
2. Replace placeholder tokens (title, subtitle, date, reading time, tags, provenance, body, TOC entries)
3. Add a `.research-entry` link to `research.html`, sorted by date descending
4. Update prev/next links on adjacent articles when more than one exists
5. Place any images in `images/research/[slug]/` per `DESIGN-GUIDELINES.md` §9.4 (originals in `_source/`, JPG + AVIF derivatives at the top level), reference as `../images/research/[slug]/[file].jpg|.avif`
6. Read `DESIGN-GUIDELINES.md` §12 before any structural change to article styling — that section is the contract for the publishing pipeline

### Redesign status (2026-12, "drawing set" / direction B)

All pages are on the drawing set (`<body class="ds …">`): `index.html`, 8 project pages, `research.html`, `research/*.html` and the template. Keep the `.ds-strip` and `.ds-foot` markup identical across pages (no build step: change one, change all). Spec: `DESIGN-GUIDELINES.md` §13.

### Conventions

- Project and research article pages reference `../style.css`, `../images/`, and `../animations.js`
- Home and `research.html` index use root-relative paths (`style.css`, `images/`, `animations.js`)
- Scroll-reveal elements use the `data-reveal` attribute (batch-animated by `animations.js`). On articles, apply only to large block elements — `.article-toc` and per-section `<section>` wrappers — never per paragraph
- Project page blocks: `.prj-first` (main drawing + `.prj-tb` title block), `.prj-group` (note beside its drawings; `.is-full` for drawings without a note), `.prj-pair` (two drawings side by side), `.ds-drawing` figures with `style="--ar: w/h"`
- Article classes: `.art-head` (title block), `.article-toc`, `.article-body`, `.table-wrap` for table mobile overflow, `.article-provenance` for italic source notes, `.article-footnotes`, `.article-acknowledgments`
- CSS custom properties: drawing-set tokens (`--paper`, `--ink`, `--ink-2`, `--muted`, `--hair`, `--rule`, `--accent`, `--fs-*`, `--s1…--s9`); article body still reads `--text`, `--text-muted`, `--border`, `--font-serif`
- Fonts: Archivo (variable width; display at 125%) + IBM Plex Mono; articles also load Libre Baskerville for the body headings. Google Fonts
- No grain overlay and no sheet numbers on this site (DESIGN-GUIDELINES §13). The cover images (`images/cover/*`) and embossed logo files are unused brand material — keep them, do not delete

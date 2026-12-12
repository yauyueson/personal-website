# Yuchen Qiu — Architecture Portfolio Website

## Overview

A minimal, white-themed portfolio website showcasing architectural projects. Built with static HTML/CSS, ready for deployment on Vercel, Netlify, or any static hosting.

## Live Site

Deploy to Vercel and access via `[your-project-name].vercel.app`

---

## Structure

```
portfolio-site/
├── index.html              # Homepage — drawing-set project index, research, about, contact
├── home.html               # Retired — 301 to / (meta-refresh fallback)
├── shell.js                # Drawing-set nav shell: mobile Menu + site plaque
├── films.html              # Films — screening room + film strip (films.js)
├── films/                  # A page each for The X and Extraction, Control
├── websites.html           # Websites — Datum (three 3D renders + weekly figures)
├── films.js                # Films page: swap film, click-to-load youtube-nocookie
├── research.html           # Research index — long-form articles (reverse-chrono)
├── scripts/update-datum.py # Weekly figures on websites.html (not deployed)
├── style.css               # Shared stylesheet (drawing-set family + site layers)
├── intro.js                # Homepage opening: the mark's bars uncover the sheet (first visit only)
├── animations.js           # GSAP + ScrollTrigger engine (all pages)
├── vendor/gsap/            # Self-hosted GSAP 3.12.7 + ScrollTrigger
├── images/
│   ├── [project].jpg       # Project thumbnails (16:10)
│   ├── cover/              # Old cover slideshow images — unused, kept as brand material
│   ├── [project-name]/     # One folder per project
│   └── research/[slug]/    # Article figures — AVIF + JPG, originals in _source/
├── projects/
│   ├── spira-silva.html
│   ├── the-ripple.html
│   ├── the-carbon-island.html
│   ├── the-loop.html
│   ├── motion.html
│   ├── the-third-space.html
│   ├── intertwine.html
│   └── school-of-methodology.html
└── research/
    ├── _template.html              # Article skeleton (do not link)
    └── performance-informed-design.html
```

Every page loads `shell.js` and `animations.js` and shares the same nav strip and footer title block (copy them verbatim). Detailed conventions live in `DESIGN-GUIDELINES.md` (and §12 specifically covers the research / article system).

---

## Projects

| Project | Type | Location | Year | Team | Awards |
|---------|------|----------|------|------|--------|
| **Spira Silva** | Mixed-Use High-rise | Williamsburg, Brooklyn | 2023 | Hao Zhong | MUSE Platinum, A' Design Gold, SKYHIVE Finalist |
| **The Ripple** | Hospice | NYC Chinatown | 2025 | Hao Zhong, Minghan Lin | A' Design Silver, DNA Paris Winner, LOOP Citation Winner, Hospice 5th Edition Shortlist |
| **The Loop** | Housing | Melrose, Bronx | 2020 | Hao Zhong | Creative Mood Expo, #3 Top 5 Axonometric |
| **Motion** | Cultural Complex | New Jersey | 2020 | Hao Zhong, Peicong Zhang | Uni 'Liberty Today' Winner |
| **The Third Space** | Cultural Center | Bronx, NY | 2020 | Minghan Lin, Qing Hou, Claire Chen | — |
| **Intertwine** | Visitor Center | Craco, Italy | 2019 | Hao Zhong, Peicong Zhang, Muyu Wu | Young Architects Finalist |
| **School of Methodology** | School | Adaptive Reuse | 2020 | — | — |

---

## Design

- **Fonts:** Libre Baskerville (headings) + Archivo (body)
- **Colors:** White background, dark text (#1a1a1a), muted gray (#888)
- **Layout:** 2-column project grid on homepage, single-column project pages
- **Images:** Max-width 1000px, centered with side margins
- **Text:** Inline descriptions between images, full-width alignment

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub repository
2. Connect repo to Vercel
3. Deploy automatically

### Manual

1. Upload all files to any static hosting
2. No build step required

---

## Customization

### Add a New Project

1. Create thumbnail → `images/[project-name].jpg` (displayed at 16:10)
2. Create image folder → `images/[project-name]/`
3. Create HTML page → `projects/[project-name].html` (copy an existing page as template)
4. Add an entry to the `.idx-sheets` list in `index.html` (name, year, type · place)
5. Update prev/next nav links on adjacent project pages

### Add a New Research Article

1. Copy `research/_template.html` → `research/[slug].html`, replace tokens (title, date, meta, body, TOC)
2. Add an `.art-row` link to `research.html` (and the homepage Research list), sorted by date descending
3. Place article images in `images/research/[slug]/` per `DESIGN-GUIDELINES.md` §9.4 — keep originals in `_source/`, ship JPG + AVIF, cap longest side at 2000px
4. Update prev/next links on adjacent articles when more than one exists

### Update Datum's figures (weekly)

`python3 scripts/update-datum.py --readers 80 --hours 275 --date 2026-12-19` (add `--passed N` to show exam divisions passed; without it that figure is not shown)

### Update Styles

All styles in `style.css` — see `DESIGN-GUIDELINES.md` §13:
- `.ds-*` — drawing-set family components (frame, nav strip, plaque, cells, captions, footer)
- `.idx-*`, `.home-*` — homepage; `.prj-*` — project pages; `.rs`, `.art-row`, `.art-head` — research index and articles
- `.article-toc`, `.article-body`, `.article-figure`, `.table-wrap` — research article body (§12)

---

## Contact

**Yuchen Qiu**  
Email: yauyueson@outlook.com

---

© 2024 Yuchen Qiu

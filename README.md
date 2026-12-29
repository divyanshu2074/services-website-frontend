# MONOLITH® — Cinematic Tech Services Website Template

A reusable, flagship **technology consulting & digital engineering services website template** engineered for maximum animation, smooth scroll choreography, and a **Hollywood blockbuster opening sequence** aesthetic.

Built with **Vite + React 19 + TypeScript + Vanilla CSS**, **GSAP 3.15** (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `Flip`, `ScrambleTextPlugin`, `CustomEase`), **Lenis** smooth scroll, **Three.js** custom GLSL volumetric shaders, and a procedural **Web Audio API** soundscape (muted by default).

## Architecture & Content (10-Act Storyboard)

| Reel | Act | Focus |
| :--- | :--- | :--- |
| `00` | Cold Open | 2.39:1 letterbox shutter preloader, frame counter, lens flare sweep, `Skip Intro` |
| `01` | Overture | Three.js GLSL obsidian monolith + volumetric light beams + kinetic `SplitText` |
| `02` | Prologue | Pinned word-by-word scrubbed executive thesis reveal |
| `03` | Capabilities | Pinned horizontal film-strip track (6 core service practices + live canvas visual) |
| `04` | The Engine | Proprietary accelerators (`Forge/Core™`, `Sentinel/AI™`, `Orbit/Mesh™`) with `DrawSVG` schematics |
| `05` | The Method | Four-phase delivery arc with scroll-scrubbed tungsten spine |
| `06` | Features | Widescreen case study plates + Screening Room drawer |
| `07` | Impact | Rolling odometer KPIs + editable recognition slots |
| `08` | Tech Radar | GSAP `Flip` industry switcher + interactive concentric SVG Technology Radar |
| `09` | Dispatches | Velocity-reactive marquee + editorial research dispatches |
| `10` | Credits | Hollywood billing-block end credits, global hubs, and Project Brief CTA |

## Quick Rebranding

Edit the typed configuration files under `src/data/` to rebrand every title, service, case study, metric, radar blip, hub, and leadership credit:

- `src/data/siteConfig.ts` — Brand, hero copy, method, KPIs, hubs, billing credits
- `src/data/services.ts` — Six service capability pillars & dossiers
- `src/data/platforms.ts` — Proprietary accelerators & SVG node graphs
- `src/data/cases.ts` — Flagship case studies & Screening Room metrics
- `src/data/industries.ts` — Regulated industry verticals
- `src/data/radar.ts` — Interactive Technology Radar blips
- `src/data/insights.ts` — Research dispatches

Replace color grades or fonts inside `src/styles/tokens.css`.

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run build
npm run lint
npm run preview
```

## GitHub Pages Deployment

Pushes to `main` automatically build `dist/` and publish to GitHub Pages via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

Live URL (once enabled on GitHub Pages): `https://divyanshu2074.github.io/services-website-frontend/`

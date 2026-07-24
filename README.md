# Xai — Intelligence Workspace

A high-fidelity, single-page interactive product experience that visually explains how
**Xai** turns raw data into structured intelligence, actionable insight, and AI automations.

> From raw data → structured intelligence → actionable insight → AI automations.

This is not a landing page — it is a product-quality interactive UI built around one idea:
**you can literally watch data reorganize itself into intelligence as you scroll.**

## ✨ Highlights

- **Signature interaction** — an 800-particle Three.js data cluster that morphs from a
  scattered "raw data" cloud into a structured lattice, driven by scroll and cursor.
  Connective edges tangle in the raw state and snap clean once structured.
- **Scroll-choreographed Insight Flow** — GSAP + ScrollTrigger draws a connector line,
  reveals each stage with a clip-path mask, and lights up stages as they reach centre.
- **Working dashboard** — a real mock product UI with sidebar navigation where switching
  tabs transitions the entire content set (metrics, chart, briefing, table).
- **Motion discipline** — one shared easing language, code-split 3D, and full
  `prefers-reduced-motion` support.

## 🧱 Tech Stack

This is a **frontend-only** project — no backend, no API, no server. All data shown
(dashboard metrics, table rows, automation trace) is static mock data in
`client/components/site/data.ts`. Only the stacks called for in the brief are used:

| Concern | Choice |
| --- | --- |
| Framework | React 18 + Vite (SPA) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 (custom dark/lime design tokens) |
| UI choreography | **Framer Motion** (required) |
| Scroll timelines | **GSAP + ScrollTrigger** |
| 3D / particles | **Three.js** via **@react-three/fiber** |
| Icons | lucide-react |

> The challenge notes Next.js App Router is *preferred but not required*. This uses a
> plain Vite SPA instead; the architecture (feature-composed sections, shared motion
> module, lazy-loaded 3D) ports to the App Router directly if needed.

## 🚀 Run locally

```bash
# install
npm install

# start the dev server → http://localhost:8080
npm run dev

# production build + local preview of the built static site
npm run build
npm run preview

# type-check
npm run typecheck
```

## 🗂️ Project structure

```
client/
├── pages/
│   └── Index.tsx              # composes the single-page experience
├── components/site/           # feature sections (one concern each)
│   ├── Hero.tsx               # headline + scroll → 3D progress wiring
│   ├── DataMorph.tsx          # Three.js particle morph (signature moment)
│   ├── InsightFlow.tsx        # GSAP ScrollTrigger 3-stage narrative
│   ├── DashboardPreview.tsx   # tabbed mock product UI
│   ├── Automations.tsx        # agent activity trace
│   ├── Navbar.tsx / Footer.tsx
│   └── data.ts                # mock data + per-tab content
├── lib/
│   └── motion.ts              # shared easing, variants, reduced-motion helper
└── global.css                 # design tokens + section-specific CSS states
```

## 🎬 Key animation & interaction decisions

- **One scroll value, one source of truth.** The hero reads a single
  `scrollYProgress` and writes it into a plain ref that the Three.js frame loop
  consumes — no per-frame React re-renders, no allocation in the render loop.
- **Math you can see.** Each particle stores two targets (a spherical shell and a grid
  node). A smoothstep-eased progress lerps between them, so the morph accelerates
  through the middle and settles cleanly — the "understands motion + math" moment.
- **Right tool per job.** Framer Motion handles UI choreography and layout/tab
  transitions; GSAP ScrollTrigger handles the scrubbed, pinned-feel scroll timeline
  where it is strongest; Three.js owns the imperative 3D loop.
- **Performance.** The 3D scene is `React.lazy` code-split into its own chunk so it
  never blocks first paint. Buffers are mutated in place; DPR is capped at 2.
- **Accessibility.** `prefers-reduced-motion` short-circuits the morph to a static
  structured grid and disables scroll scrubbing and ambient motion.

## 🎥 Walkthrough video

https://www.loom.com/share/0fff687dfc2a41ecbd9409914eb0a96b

## 📐 Design

https://www.figma.com/design/GuwS4ixKCmu4Non9D1xMHi/Xai-Intelligence-Workspace?node-id=1003-271&t=ckfXvP7AzYMjFvlZ-1

## ☁️ Deployment

Deployed to **Netlify** as a static site. `netlify.toml` sets the build command
(`npm run build`), publishes the `dist/` output, and adds a single-page redirect so
direct navigation resolves to `index.html`. No environment variables, serverless
functions, or server runtime are required.

https://xai-intelligence-work.netlify.app/
# Xai — Intelligence Workspace

A frontend-only, single-page React SPA. There is no backend, no API routes, and no
server — all data is static mock data. Do not reintroduce a server, API layer, or
database; the product brief explicitly calls for mock data only.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS 3
- **Motion**: Framer Motion (UI choreography) + GSAP/ScrollTrigger (scroll timelines)
- **3D**: Three.js via @react-three/fiber
- **Icons**: lucide-react

Only these stacks are used, matching what the challenge brief calls for. Don't add
UI kits, state/data-fetching libraries, or a router unless the brief changes — this is
intentionally a single page.

## Project Structure

```
client/
├── App.tsx                    # Entry point: mounts <Index /> inside MotionConfig
├── pages/
│   └── Index.tsx               # Composes the single-page experience
├── components/site/            # Feature sections (one concern each)
│   ├── Hero.tsx                 # Headline + scroll → 3D progress wiring
│   ├── DataMorph.tsx            # Three.js particle morph (signature moment)
│   ├── InsightFlow.tsx          # GSAP ScrollTrigger 3-stage narrative
│   ├── DashboardPreview.tsx     # Tabbed mock product UI
│   ├── Automations.tsx          # Agent activity trace
│   ├── Navbar.tsx / Footer.tsx
│   └── data.ts                  # Mock data + per-tab content
├── lib/
│   └── motion.ts                # Shared easing, variants, reduced-motion helper
└── global.css                   # Design tokens + section-specific CSS states
```

## Styling System

- **Primary**: Tailwind CSS utility classes
- **Theme and design tokens**: `client/global.css`
- **Motion tokens**: `client/lib/motion.ts` (easing curve, `riseIn`/`fadeIn`/`stagger` variants)

## Development Commands

```bash
npm run dev         # Start dev server
npm run build        # Production build (static, dist/)
npm run preview      # Preview the production build locally
npm run typecheck    # TypeScript validation
```

## Adding Features

New sections go in `client/components/site/` as a self-contained component and are
composed into `client/pages/Index.tsx`. Keep animation logic colocated with the
component it drives, and reuse the shared easing/variants from `client/lib/motion.ts`
rather than inventing new timing per section.

## Deployment

Static build only, deployed to **Netlify** (`netlify.toml`): build command
`npm run build`, publish directory `dist/`, with a single-page redirect to
`index.html`. No env vars or serverless functions are required — do not add any.

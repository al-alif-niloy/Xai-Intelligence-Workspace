# Xai — Intelligence Workspace · Product Documentation

_Frontend Challenge: X-AI Product Experience Prototype_

> This document articulates the product idea and page structure, and shows how the
> high-level concept was translated into a concrete interface. Export to PDF for
> submission if a PDF/DOCX is required.

---

## 1. Product idea

**Xai — Intelligence Workspace** is an AI product that turns fragmented business data
into a shared intelligence layer, so every decision is grounded in what is true _now_.

**Core narrative (the spine of the whole page):**

```
raw data  →  structured intelligence  →  actionable insight  →  AI automations
```

The interface doesn't _describe_ this transformation — it **performs** it. The user
literally watches raw data reorganize into structure, then follows that structure through
analysis, into a working dashboard, and finally into autonomous action.

### Audience & tone

Built for **decision-makers**. The experience is deliberately **calm but powerful**:
restrained typography, a single confident accent (lime on near-black), generous spacing,
and motion that always _means_ something. No marketing fluff — it reads as an AI product.

---

## 2. Design system

| Token | Value | Use |
| --- | --- | --- |
| Background | `#07100e` (near-black green) | Canvas |
| Surface | `#0b1712` / `white 2.5%` | Cards, panels |
| Accent | `#b6f54d` (lime) | Intelligence, focus, active state |
| Text | `#f1f4ef` / muted greens | Hierarchy |
| Type | Manrope (UI) + DM Mono (eyebrows) | Calm, technical |
| Radius | 12–16px | Soft, product-grade |
| Spacing | 4px base scale | Consistent rhythm |

Motion language is centralized: one easing curve (`cubic-bezier(0.16, 1, 0.3, 1)`) and a
small set of reusable variants (`riseIn`, `fadeIn`, `stagger`) so every section shares a
consistent sense of timing and weight.

---

## 3. Page structure

A single scrolling page with five composed sections, each a self-contained component.

### 3.1 Hero — _Data → Intelligence_
- Minimal headline + subtext.
- **Centerpiece:** a Three.js particle cluster (raw data) that **morphs into a structured
  grid** (intelligence) as you scroll, with connective edges resolving from tangled to
  clean. Responds to both **scroll** (morph) and **cursor** (parallax rotation).
- A crossfading caption labels the transformation: _Raw data → Structured intelligence_.

### 3.2 Interactive Insight Flow — _3 stages_
1. **Ingest data** — every signal into one governed layer.
2. **Analyze with AI** — reason over the full context graph.
3. **Generate insight** — turn intelligence into a decision (or automation).

A vertical connector line **draws down as you scroll** (GSAP ScrollTrigger). Each stage is
revealed with a clip-path mask and **activates** (node + card light up) as it reaches the
viewport centre. Cards have hover micro-interactions.

### 3.3 Intelligence Dashboard Preview — _mock product UI_
- **Sidebar navigation** with a sliding active indicator.
- **Main panel:** breadcrumb, title, KPI metrics, a trend chart, an AI briefing card, and
  a data table.
- **Real state transitions:** switching tabs (Overview / Intelligence / Data sources /
  Automations) transitions the entire content set, and the chart line re-draws.

### 3.4 Automations — _insight → action_
- An always-on agent activity trace: detect → act → complete, revealed as you scroll.

### 3.5 Footer
- Brand close-out.

---

## 4. Signature interaction (the WOW moment)

**A data cluster that reorganizes itself.** In the hero, 800 particles each carry two
target positions — a scattered spherical shell ("raw data") and a structured grid node
("intelligence"). A single scroll-driven, smoothstep-eased progress value interpolates
between them every frame. Colour shifts from muted teal to lime, and connective edges fade
from tangled noise into a clean lattice.

It is designed to read as: _"this person understands motion, math, and intent."_

---

## 5. From concept to interface — decisions

| High-level goal | Interface decision |
| --- | --- |
| Explain a transformation | Make the hero literally perform raw → structured |
| Feel technically confident | One accent, mono eyebrows, math-driven motion |
| Designed for decision-makers | Dashboard with real KPIs, briefings, and tab state |
| Clearly an AI product | Agent traces, confidence scores, "briefing" language |
| Purposeful, not shallow motion | Every animation maps to the narrative beat it sits in |
| Engineering discipline | Section components, shared motion module, reduced-motion |

---

## 6. Deliverables checklist

- [x] Hero with scroll/cursor-driven data → intelligence transformation (Three.js)
- [x] Interactive Insight Flow with geometry animation (GSAP ScrollTrigger)
- [x] Intelligence Dashboard with sidebar, panel, charts, tables, tab state transitions
- [x] Signature interaction (self-reorganizing data cluster)
- [x] Framer Motion (required) + GSAP + Three.js
- [x] Clean component structure & reusable motion architecture
- [x] `prefers-reduced-motion` support
- [ ] Figma file link — _add before submitting_
- [ ] Live deployment URL — _add before submitting_
- [ ] Walkthrough video link — _add before submitting_

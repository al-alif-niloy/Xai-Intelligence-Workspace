import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { inView, riseIn, useReducedMotion } from "@/lib/motion";
import { flowSteps } from "./data";

gsap.registerPlugin(ScrollTrigger);

/**
 * Insight Flow — the Ingest → Analyze → Generate narrative.
 *
 * GSAP ScrollTrigger owns the scroll choreography: a vertical connector line
 * draws down as you scroll (geometry), each card is revealed with a clip-path
 * mask (mask + transform), and each stage lights up as it reaches centre.
 */
export default function InsightFlow() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const stages = gsap.utils.toArray<HTMLElement>(".flow-stage");
      const cards = stages.map((s) => s.querySelector<HTMLElement>(".flow-card"));
      const progressLine = root.current?.querySelector<HTMLElement>(".flow-progress");

      if (reduced) {
        gsap.set(cards, { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" });
        if (progressLine) gsap.set(progressLine, { scaleY: 1 });
        stages.forEach((s) => s.classList.add("is-active"));
        return;
      }

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".flow-track",
              start: "top center",
              end: "bottom center",
              scrub: 0.6,
            },
          },
        );
      }

      stages.forEach((stage) => {
        const card = stage.querySelector(".flow-card");
        gsap.fromTo(
          card,
          { opacity: 0, y: 44, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: stage, start: "top 80%" },
          },
        );

        ScrollTrigger.create({
          trigger: stage,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => stage.classList.toggle("is-active", self.isActive),
        });
      });

      // Web fonts load async (CSS @import) and reflow the layout after the
      // triggers are measured — recompute positions once they're ready.
      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="flow"
      ref={root}
      className="mx-auto max-w-[1240px] px-6 py-28 lg:px-12 lg:py-36"
    >
      <motion.div
        {...inView}
        variants={riseIn}
        className="mb-16 flex flex-col justify-between gap-5 md:flex-row md:items-end"
      >
        <div>
          <p className="eyebrow">The intelligence loop</p>
          <h2 className="mt-4 max-w-xl text-4xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-5xl">
            Data in. Clarity out.{" "}
            <span className="text-[#829187]">Always in motion.</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-[#96a299]">
          A single operating layer for the context, reasoning, and decisions your
          team needs.
        </p>
      </motion.div>

      <div className="flow-track relative mx-auto max-w-3xl">
        {/* Connector geometry: faint track + scroll-drawn progress line. */}
        <span className="pointer-events-none absolute inset-y-7 left-[27px] w-px bg-white/10" />
        <span className="flow-progress pointer-events-none absolute inset-y-7 left-[27px] w-px origin-top bg-[#b6f54d] shadow-[0_0_12px_rgba(182,245,77,0.5)]" />

        <div className="space-y-5">
          {flowSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flow-stage relative flex items-stretch gap-6">
                <div className="flow-node relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/12 bg-[#0b1712] text-sm font-medium text-[#8e9b92]">
                  {step.number}
                </div>
                <article className="flow-card group flex-1 rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.045] sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition duration-300 group-hover:border-[#b6f54d]/50 group-hover:bg-[#b6f54d]/10">
                        <Icon size={19} className="text-[#b6f54d]" />
                      </div>
                      <h3 className="mt-5 text-xl font-medium tracking-[-0.04em]">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-[#91a096]">
                        {step.copy}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs text-[#bfc8c1]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#b6f54d]" />
                    {step.detail}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

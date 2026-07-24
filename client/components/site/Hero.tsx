import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Database } from "lucide-react";
import { lazy, Suspense, useRef } from "react";
import { EASE } from "@/lib/motion";
import Navbar from "./Navbar";

// Three.js is heavy; split it into its own chunk so it never blocks first paint.
const DataMorph = lazy(() => import("./DataMorph"));

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });

  // Shared, allocation-free channel from scroll → the Three.js frame loop.
  const progress = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  const orbY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  // Caption crossfade tracks the raw → structured transformation.
  const rawOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const structuredOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0, 1]);

  return (
    <section
      ref={hero}
      className="hero-grid relative min-h-[870px] overflow-hidden border-b border-white/10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(105,155,68,0.18),transparent_31%),linear-gradient(180deg,rgba(7,16,14,0),#07100e_92%)]" />
      <Navbar />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pt-20 text-center lg:px-12 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#bfc8c1]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#b6f54d] shadow-[0_0_12px_3px_rgba(182,245,77,0.45)]" />
          Intelligence Workspace · Now available
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: EASE }}
          className="max-w-4xl text-balance text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[96px]"
        >
          Make every decision <span className="text-[#b6f54d]">intelligent.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
          className="mt-7 max-w-xl text-pretty text-base leading-7 text-[#aeb9af] sm:text-lg"
        >
          Xai turns fragmented business data into a shared intelligence layer — so
          your next move is always grounded in what is true now.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.26, ease: EASE }}
          className="mt-9 flex flex-wrap justify-center gap-3"
        >
          <button className="group flex items-center gap-2 rounded-full bg-[#b6f54d] px-5 py-3 text-sm font-semibold text-[#08100d] transition hover:bg-[#d0ff81]">
            Explore Xai
            <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
          </button>
          <button className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
            View workspace
          </button>
        </motion.div>
      </div>

      <motion.div
        style={{ y: orbY, scale: orbScale }}
        className="absolute left-1/2 top-[480px] h-[490px] w-[min(92vw,880px)] -translate-x-1/2 sm:top-[430px]"
      >
        <div className="absolute inset-x-[12%] top-[19%] h-[60%] rounded-full bg-[#b6f54d]/20 blur-[100px]" />
        <Suspense fallback={<div className="h-full w-full" />}>
          <DataMorph progress={progress} />
        </Suspense>

        {/* Transformation caption — labels what the geometry is doing. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-1 grid place-items-center text-[10px] font-medium uppercase tracking-[0.28em] text-[#9fb0a2]">
          <motion.span style={{ opacity: rawOpacity }} className="col-start-1 row-start-1">
            Raw&nbsp;data
          </motion.span>
          <motion.span
            style={{ opacity: structuredOpacity }}
            className="col-start-1 row-start-1 text-[#b6f54d]"
          >
            Structured&nbsp;intelligence
          </motion.span>
        </div>

        <div className="pointer-events-none absolute left-[12%] top-[39%] h-20 w-20 rounded-2xl border border-[#b6f54d]/40 bg-[#142019]/70 p-3 backdrop-blur-md float-slow">
          <Database size={18} className="text-[#b6f54d]" />
          <div className="mt-3 h-1.5 w-12 rounded-full bg-white/25" />
          <div className="mt-2 h-1.5 w-8 rounded-full bg-white/10" />
        </div>
        <div className="pointer-events-none absolute right-[13%] top-[22%] rounded-xl border border-white/15 bg-[#0e1914]/80 px-3 py-2 text-left text-[11px] text-[#c9d1ca] backdrop-blur-md float-delayed">
          <span className="mr-2 text-[#b6f54d]">✦</span> 98.4% confidence
        </div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#829187] sm:flex">
        <span className="h-px w-8 bg-[#829187]" /> Scroll to structure the data
        <span className="h-px w-8 bg-[#829187]" />
      </div>
    </section>
  );
}

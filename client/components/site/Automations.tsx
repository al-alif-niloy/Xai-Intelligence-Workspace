import { motion } from "framer-motion";
import { ArrowRight, WandSparkles } from "lucide-react";
import { EASE } from "@/lib/motion";

const trace = [
  { indent: "ml-0", tone: "muted", body: <>Detected product usage increase in <strong>Orbia Systems</strong>.</> },
  { indent: "ml-8", tone: "accent", body: <>Created expansion brief and prepared a note for the account owner.</> },
];

export default function Automations() {
  return (
    <section
      id="automate"
      className="mx-auto grid max-w-[1240px] gap-14 px-6 py-28 lg:grid-cols-[0.85fr_1.15fr] lg:px-12 lg:py-36"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <p className="eyebrow">Turn insight into action</p>
        <h2 className="mt-4 text-4xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-5xl">
          Your most useful colleague never sleeps.
        </h2>
        <p className="mt-6 max-w-sm text-sm leading-7 text-[#96a299]">
          Xai agents continuously watch the signals that shape your business, then
          bring the right action to the right team.
        </p>
        <button className="mt-8 flex items-center gap-2 text-sm font-medium text-[#b6f54d]">
          Meet the agents <ArrowRight size={15} />
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative rounded-2xl border border-white/10 bg-[#0c1713] p-5 sm:p-7"
      >
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b6f54d]/10 blur-[80px]" />
        <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#b6f54d] text-[#07100e]">
              <WandSparkles size={16} />
            </span>
            <div>
              <p className="text-xs font-medium">Expansion signal agent</p>
              <p className="text-[10px] text-[#849188]">Running continuously</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-[#b6f54d]/10 px-2 py-1 text-[10px] text-[#b6f54d]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#b6f54d]" /> Active
          </span>
        </div>
        <div className="relative mt-6 space-y-3">
          {trace.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.15, ease: EASE }}
              className={`${t.indent} rounded-xl border p-3 text-xs ${
                t.tone === "accent"
                  ? "border-[#b6f54d]/25 bg-[#b6f54d]/10 text-[#d7e5d0]"
                  : "border-white/10 bg-white/[0.03] text-[#c7d0c8]"
              }`}
            >
              {t.body}
            </motion.div>
          ))}
          <div className="ml-3 flex items-center gap-2 p-2 text-[11px] text-[#829187]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b6f54d]" /> 2 actions completed
          </div>
        </div>
      </motion.div>
    </section>
  );
}

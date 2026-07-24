import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bell, Box, ChevronDown, MoreHorizontal, Plus, Settings, Sparkles } from "lucide-react";
import { useState } from "react";
import { EASE, inView, riseIn } from "@/lib/motion";
import { nav, tabViews, type NavLabel } from "./data";

const CHART_W = 460;
const CHART_H = 150;

/** Smooth cubic area/line path from normalized (0..1) series values. */
function buildPaths(series: number[]) {
  const n = series.length;
  const step = CHART_W / (n - 1);
  const y = (v: number) => CHART_H - v * (CHART_H - 20) - 10;
  let line = `M0 ${y(series[0]).toFixed(1)}`;
  for (let i = 1; i < n; i++) {
    const x = i * step;
    const px = (i - 1) * step;
    const cx = (px + x) / 2;
    line += ` C ${cx.toFixed(1)} ${y(series[i - 1]).toFixed(1)}, ${cx.toFixed(1)} ${y(series[i]).toFixed(1)}, ${x.toFixed(1)} ${y(series[i]).toFixed(1)}`;
  }
  const area = `${line} L ${CHART_W} ${CHART_H} L 0 ${CHART_H} Z`;
  return { line, area };
}

export default function DashboardPreview() {
  const [active, setActive] = useState<NavLabel>("Overview");
  const view = tabViews[active];
  const { line, area } = buildPaths(view.series);

  return (
    <section
      id="workspace"
      className="relative border-y border-white/10 bg-[#0a1511] px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(126,180,69,0.1),transparent_36%)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <motion.div {...inView} variants={riseIn} className="mb-14 text-center">
          <p className="eyebrow justify-center">Intelligence workspace</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-5xl">
            See the business beneath the business.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 38 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1712] shadow-[0_32px_90px_rgba(0,0,0,0.34)]"
        >
          <div className="flex min-h-[560px]">
            {/* Sidebar */}
            <aside className="hidden w-52 shrink-0 border-r border-white/10 bg-[#08110d] p-4 sm:block">
              <div className="mb-9 flex items-center gap-2.5 px-2 text-sm font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-[#b6f54d] text-[#07100e]">
                  <Box size={14} />
                </span>
                Xai
              </div>
              <button className="mb-5 flex w-full items-center gap-2 rounded-lg bg-[#b6f54d] px-3 py-2 text-xs font-semibold text-[#07100e] transition hover:bg-[#d0ff81]">
                <Plus size={14} /> New analysis
              </button>
              <div className="space-y-1">
                {nav.map(({ icon: Icon, label }) => {
                  const isActive = active === label;
                  return (
                    <button
                      key={label}
                      onClick={() => setActive(label)}
                      className={`relative flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition ${
                        isActive ? "text-white" : "text-[#8e9b92] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-lg bg-white/10"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <Icon size={15} className="relative z-10" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-8 border-t border-white/10 pt-4">
                <button className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-[#8e9b92] transition hover:text-white">
                  <Settings size={15} /> Settings
                </button>
              </div>
            </aside>

            {/* Main panel */}
            <div className="min-w-0 flex-1 p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <p className="text-xs text-[#8e9b92]">{view.breadcrumb}</p>
                    <h3 className="mt-2 text-xl font-medium tracking-[-0.04em]">{view.title}</h3>
                  </motion.div>
                </AnimatePresence>
                <div className="flex items-center gap-2">
                  <button className="rounded-lg border border-white/10 p-2 text-[#aab5ad] transition hover:border-white/25">
                    <Bell size={15} />
                  </button>
                  <button className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#d3dbd4] transition hover:border-white/25 sm:flex">
                    Last 30 days <ChevronDown size={14} />
                  </button>
                </div>
              </div>

              {/* Mobile tab control — the sidebar is hidden below `sm`, so the
                  tab-switch interaction needs its own affordance here. */}
              <div className="mt-5 flex gap-1.5 overflow-x-auto sm:hidden">
                {nav.map(({ icon: Icon, label }) => {
                  const isActive = active === label;
                  return (
                    <button
                      key={label}
                      onClick={() => setActive(label)}
                      className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition ${
                        isActive
                          ? "border-[#b6f54d]/40 bg-[#b6f54d]/10 text-[#b6f54d]"
                          : "border-white/10 text-[#8e9b92]"
                      }`}
                    >
                      <Icon size={13} /> {label}
                    </button>
                  );
                })}
              </div>

              {/* Content transitions per active tab */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <div className="mt-7 grid gap-3 sm:grid-cols-3">
                    {view.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-white/20 hover:bg-white/[0.045]"
                      >
                        <p className="text-[11px] text-[#91a096]">{m.label}</p>
                        <div className="mt-3 flex items-end justify-between">
                          <strong className="text-xl font-medium tracking-[-0.04em]">{m.value}</strong>
                          <span className={`text-[10px] ${m.positive === false ? "text-[#f4a24d]" : "text-[#b6f54d]"}`}>
                            {m.delta}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 grid gap-3 lg:grid-cols-[1.55fr_0.85fr]">
                    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Signal trend</p>
                          <p className="mt-1 text-[11px] text-[#829187]">Actual vs. projected</p>
                        </div>
                        <MoreHorizontal size={17} className="text-[#829187]" />
                      </div>
                      <div className="relative mt-7 h-44 overflow-hidden">
                        <div className="absolute inset-0 flex flex-col justify-between">
                          {[0, 1, 2, 3].map((i) => (
                            <i key={i} className="border-t border-dashed border-white/10" />
                          ))}
                        </div>
                        <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
                          <defs>
                            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                              <stop offset="0%" stopColor="#b6f54d" stopOpacity=".25" />
                              <stop offset="100%" stopColor="#b6f54d" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <motion.path key={`a-${active}`} d={area} fill="url(#area)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} />
                          <motion.path
                            key={`l-${active}`}
                            d={line}
                            fill="none"
                            stroke="#b6f54d"
                            strokeWidth="2"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.9, ease: EASE }}
                          />
                        </svg>
                      </div>
                      <div className="mt-3 flex justify-between text-[10px] text-[#718076]">
                        <span>May 01</span><span>May 08</span><span>May 15</span><span>May 22</span><span>May 30</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span className="grid h-6 w-6 place-items-center rounded-md bg-[#b6f54d]/15 text-[#b6f54d]">
                          <Sparkles size={13} />
                        </span>
                        Xai briefing
                      </div>
                      <p className="mt-5 text-sm leading-6 text-[#c5cec6]">{view.briefing}</p>
                      <button className="mt-6 flex items-center gap-1.5 text-xs font-medium text-[#b6f54d]">
                        Explore insight <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-medium">{view.rowsHeading}</p>
                      <button className="text-[11px] text-[#b6f54d]">View all</button>
                    </div>
                    {view.rows.map((row) => (
                      <div key={row.name} className="grid grid-cols-[1fr_auto_auto] items-center border-t border-white/5 py-2.5 text-xs">
                        <span className="text-[#c5cec6]">{row.name}</span>
                        <span className="mr-7 text-[#829187]">{row.amount}</span>
                        <span className="rounded bg-[#b6f54d]/10 px-1.5 py-0.5 text-[10px] text-[#b6f54d]">{row.score}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { MODULES } from "../content";
import Reveal from "./Reveal";
import { ArrowRight, Boxes, GraduationCap } from "lucide-react";

export default function Hero({ completed, onNavigate }) {
  const doneCount = MODULES.filter((m) => completed[m.id]).length;
  const pct = Math.round((doneCount / MODULES.length) * 100);
  const started = doneCount > 0;
  const nextIndex = Math.max(
    0,
    MODULES.findIndex((m) => !completed[m.id])
  );

  return (
    <div className="mx-auto max-w-3xl px-2 py-10 text-center sm:py-16">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-xs font-medium text-accent">
        <GraduationCap className="h-4 w-4" aria-hidden="true" />
        Application Support &amp; Continuous Improvement Coordinator
      </span>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-fg sm:text-5xl">
        The Logistics IT Support Playbook
      </h1>

      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
        Everything you need to break into supply-chain IT support — in one
        place, so you don&apos;t have to stitch it together from a dozen tabs.
      </p>

      {/* Overall progress */}
      <div className="mx-auto mt-8 max-w-md">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>{started ? "Your progress" : "9 modules · start to finish"}</span>
          <span className="font-semibold text-accent">{pct}%</span>
        </div>
        <div
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-elevated"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall course completion"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-strong to-cyan-400 transition-[width] duration-700 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate({ type: "module", moduleIndex: started ? nextIndex : 0 })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-accent-strong px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-accent-strong/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-strong/30 hover:brightness-105"
        >
          {started ? "Continue learning" : "Start learning"}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate({ type: "roadmap" })}
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong px-6 py-3 font-semibold text-fg transition-all hover:-translate-y-0.5 hover:border-accent/50"
        >
          See the 4-month roadmap
        </button>
      </div>

      {/* Module grid preview */}
      <div className="mt-14 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m, i) => (
          <Reveal key={m.id} delay={i * 55}>
            <button
              type="button"
              onClick={() => onNavigate({ type: "module", moduleIndex: i })}
              className="group h-full w-full rounded-2xl border border-line bg-surface/60 p-4 text-left transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-black/5"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-faint">
                <Boxes className="h-4 w-4 text-accent/80" aria-hidden="true" />
                Module {m.num}
                {completed[m.id] && (
                  <span className="ml-auto rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-semibold text-success">
                    Done
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-semibold text-fg">{m.title}</h3>
              <p className="mt-1 text-xs text-faint">{m.subtitle}</p>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

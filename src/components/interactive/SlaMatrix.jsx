import { useState } from "react";
import { SLA_MATRIX } from "../../content";
import { Clock, Timer, Gauge } from "lucide-react";

// Fixed severity hues that read in both themes (label text gets a dark: shade).
const ACCENT = {
  P1: "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-200 data-[active=true]:ring-rose-500",
  P2: "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-200 data-[active=true]:ring-amber-500",
  P3: "border-sky-500/50 bg-sky-500/10 text-sky-700 dark:text-sky-200 data-[active=true]:ring-sky-500",
  P4: "border-slate-400/50 bg-slate-400/10 text-slate-600 dark:text-slate-300 data-[active=true]:ring-slate-400",
};

// Module 4: clickable P1–P4 grid; selecting a cell reveals its impact/urgency
// definition, response/resolution targets, and the logistics scenario.
export default function SlaMatrix() {
  const [active, setActive] = useState("P1");
  const cell = SLA_MATRIX.find((c) => c.id === active);

  return (
    <section
      aria-label="Interactive SLA priority matrix"
      className="mt-8 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
    >
      <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
        <Gauge className="h-5 w-5 text-accent" aria-hidden="true" />
        SLA Priority Matrix
      </h3>
      <p className="mt-1 text-sm text-faint">
        Tap a priority to see its targets and a real logistics scenario.
      </p>

      {/* Priority buttons */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist">
        {SLA_MATRIX.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={active === c.id}
            data-active={active === c.id}
            onClick={() => setActive(c.id)}
            className={`rounded-xl border px-3 py-4 text-center transition-all data-[active=true]:ring-2 data-[active=true]:ring-inset ${ACCENT[c.id]} ${
              active === c.id ? "" : "opacity-70 hover:opacity-100"
            }`}
          >
            <div className="text-base font-bold">{c.id}</div>
            <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wide">
              {c.level.split("—")[1]}
            </div>
          </button>
        ))}
      </div>

      {/* Detail */}
      <div className="mt-5 rounded-xl border border-line-strong bg-elevated/40 p-5">
        <div className="text-sm font-semibold text-fg">{cell.level}</div>
        <p className="mt-1 text-sm text-muted">{cell.impactUrgency}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface/50 p-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-faint">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Response target
            </div>
            <div className="mt-1 text-lg font-semibold text-accent">
              {cell.response}
            </div>
          </div>
          <div className="rounded-lg border border-line bg-surface/50 p-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-faint">
              <Timer className="h-4 w-4" aria-hidden="true" />
              Resolution target
            </div>
            <div className="mt-1 text-lg font-semibold text-accent">
              {cell.resolution}
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-line pt-3">
          <div className="text-xs font-medium uppercase tracking-wide text-faint">
            Logistics scenario
          </div>
          <p className="mt-1 text-sm text-fg/90">{cell.scenario}</p>
        </div>
      </div>
    </section>
  );
}

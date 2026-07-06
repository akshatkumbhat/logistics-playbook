import { MODULES, ROADMAP } from "../content";
import Reveal from "./Reveal";
import {
  Trophy,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Map as MapIcon,
  ClipboardCheck,
} from "lucide-react";

// Readiness statements — one per module, phrased as demonstrable competencies.
const READINESS = [
  "Explain what the coordinator role really is and the L1/L2/L3 support tiers",
  "Apply ITIL 4 — the SVS, four dimensions, and seven guiding principles — to logistics",
  "Distinguish Incident, Problem, Change, and Service Request with confidence",
  "Read an SLA priority matrix and reason about MTTR, MTTA, FCR, and the CMDB",
  "Navigate ServiceNow and run the PDI incident lifecycle end-to-end",
  "Trace the ERP → WMS → TMS/YMS flow and the EDI 850 → 214 lifecycle",
  "Drive continuous improvement with Lean/Kaizen, Pareto, and Shift-Left",
  "Troubleshoot with the CompTIA 6-step method and Kepner-Tregoe IS/IS-NOT",
  "Structure strong, operations-first answers to the core interview questions",
];

export default function Complete({ completed, quizScores, onNavigate, onReset }) {
  const doneCount = MODULES.filter((m) => completed[m.id]).length;

  const entries = Object.values(quizScores);
  const totalScore = entries.reduce((n, e) => n + e.score, 0);
  const totalPossible = entries.reduce((n, e) => n + e.total, 0);
  const pctScore = totalPossible
    ? Math.round((totalScore / totalPossible) * 100)
    : null;

  return (
    <div className="mx-auto max-w-3xl px-2 pb-24 pt-10">
      {/* Hero */}
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent animate-pop">
          <Trophy className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Playbook Complete
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          You&apos;ve worked through all {MODULES.length} modules — from what the
          job really is to a structured interview game plan. Here&apos;s what you
          covered.
        </p>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface/60 p-5 text-center">
          <div className="text-3xl font-bold text-accent">
            {doneCount}/{MODULES.length}
          </div>
          <div className="mt-1 text-xs uppercase tracking-wide text-faint">
            Modules complete
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-surface/60 p-5 text-center">
          <div className="text-3xl font-bold text-accent">
            {pctScore === null ? "—" : `${pctScore}%`}
          </div>
          <div className="mt-1 text-xs uppercase tracking-wide text-faint">
            Overall quiz score
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-surface/60 p-5 text-center">
          <div className="text-3xl font-bold text-accent">
            {totalPossible ? `${totalScore}/${totalPossible}` : "—"}
          </div>
          <div className="mt-1 text-xs uppercase tracking-wide text-faint">
            Questions correct
          </div>
        </div>
      </div>

      {/* Readiness checklist (screenshot-able) */}
      <Reveal>
        <section className="mt-8 rounded-2xl border border-accent/30 bg-surface/60 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-fg">
              Interview Readiness Checklist
            </h2>
          </div>
          <p className="mt-1 text-sm text-muted">
            Screenshot this — it&apos;s a snapshot of what you can now speak to.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {READINESS.map((r, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-fg/90">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 text-center text-xs text-faint">
            The Logistics IT Support Playbook · a free study aid built from public
            resources
          </p>
        </section>
      </Reveal>

      {/* Roadmap recap */}
      <Reveal>
        <section className="mt-8">
          <div className="flex items-center gap-2">
            <MapIcon className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-fg">Your next 3–4 months</h2>
          </div>
          <div className="mt-4 space-y-3">
            {ROADMAP.map((phase) => (
              <div
                key={phase.month}
                className="rounded-2xl border border-line bg-surface/60 p-5"
              >
                <div className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {phase.month}
                </div>
                <h3 className="mt-1 font-semibold text-fg">{phase.title}</h3>
                {phase.links.length > 0 && (
                  <div className="mt-3 flex flex-col gap-2">
                    {phase.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                      >
                        <ExternalLink
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ type: "roadmap" })}
          className="inline-flex items-center gap-2 rounded-xl bg-accent-strong px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-accent-strong/25 transition-all hover:-translate-y-0.5 hover:brightness-105"
        >
          Open the full roadmap
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold text-muted transition-colors hover:border-accent/50 hover:text-fg"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Restart the playbook
        </button>
      </div>
    </div>
  );
}

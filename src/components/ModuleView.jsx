import { MODULES } from "../content";
import Quiz from "./Quiz";
import Reveal from "./Reveal";
import InteractivePlaceholder from "./InteractivePlaceholder";
import Sorter from "./interactive/Sorter";
import SlaMatrix from "./interactive/SlaMatrix";
import FlowDiagram from "./interactive/FlowDiagram";
import ServiceNowChecklist from "./interactive/ServiceNowChecklist";
import InterviewBank from "./interactive/InterviewBank";
import {
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
  Tag,
} from "lucide-react";

const INTERACTIVE = {
  sorter: Sorter,
  sla: SlaMatrix,
  flow: FlowDiagram,
  checklist: ServiceNowChecklist,
  interview: InterviewBank,
};

export default function ModuleView({
  moduleIndex,
  completed,
  onComplete,
  onQuizComplete,
  onNavigate,
}) {
  const m = MODULES[moduleIndex];
  const isDone = !!completed[m.id];
  const isLast = moduleIndex === MODULES.length - 1;
  const isFirst = moduleIndex === 0;
  const Interactive = m.interactive ? INTERACTIVE[m.interactive] : null;

  function markCompleteAndContinue() {
    onComplete(m.id);
    if (isLast) {
      onNavigate({ type: "complete" });
    } else {
      onNavigate({ type: "module", moduleIndex: moduleIndex + 1 });
    }
  }

  return (
    <article className="mx-auto max-w-3xl px-2 pb-24 pt-8">
      {/* Header */}
      <div className="flex items-center gap-2 text-sm font-medium text-accent">
        <span>
          Module {m.num} of {MODULES.length}
        </span>
        {isDone && (
          <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Complete
          </span>
        )}
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        {m.title}
      </h1>
      <p className="mt-2 text-lg text-muted">{m.subtitle}</p>

      {/* Why it matters */}
      <div className="mt-6 flex gap-3 rounded-2xl border border-accent/25 bg-accent/[0.06] p-5">
        <Lightbulb className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-fg/90">
          <span className="font-semibold text-accent">
            Why it matters on the job:{" "}
          </span>
          {m.why}
        </p>
      </div>

      {/* Content cards */}
      <div className="mt-8 space-y-4">
        {m.cards.map((c, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="rounded-2xl border border-line bg-surface/60 p-5 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lg hover:shadow-black/5">
              <h2 className="font-semibold text-fg">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Interactive feature (or placeholder while building) */}
      {m.interactive &&
        (Interactive ? (
          <Interactive />
        ) : (
          <InteractivePlaceholder kind={m.interactive} />
        ))}

      {/* Key terms */}
      {m.terms?.length > 0 && (
        <div className="mt-8">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-faint">
            <Tag className="h-4 w-4" aria-hidden="true" />
            Key terms
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {m.terms.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onNavigate({ type: "glossary", query: t })}
                className="rounded-full border border-line-strong bg-elevated/50 px-3 py-1 text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
                title="Open in glossary"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Resource links */}
      {m.resources?.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-faint">
            Free resources
          </h3>
          <ul className="mt-3 space-y-2">
            {m.resources.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Quiz */}
      <Quiz
        moduleId={m.id}
        questions={m.quiz}
        onComplete={(score, total) => onQuizComplete(m.id, score, total)}
      />

      {/* Primary CTA */}
      <div className="mt-10">
        <button
          type="button"
          onClick={markCompleteAndContinue}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-strong px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-accent-strong/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:brightness-105 sm:w-auto"
        >
          {isLast
            ? "Mark complete & finish"
            : isDone
              ? "Continue to next module"
              : "Mark complete & continue"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Prev / next module controls */}
      <nav
        className="mt-6 flex items-center justify-between gap-3 border-t border-line/60 pt-6"
        aria-label="Module navigation"
      >
        <button
          type="button"
          disabled={isFirst}
          onClick={() =>
            onNavigate({ type: "module", moduleIndex: moduleIndex - 1 })
          }
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">
            {isFirst ? "Previous" : MODULES[moduleIndex - 1].title}
          </span>
          <span className="sm:hidden">Prev</span>
        </button>

        <button
          type="button"
          disabled={isLast}
          onClick={() =>
            onNavigate({ type: "module", moduleIndex: moduleIndex + 1 })
          }
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">
            {isLast ? "Next" : MODULES[moduleIndex + 1].title}
          </span>
          <span className="sm:hidden">Next</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    </article>
  );
}

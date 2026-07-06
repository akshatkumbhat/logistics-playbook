import { useState } from "react";
import { ITIL_PRACTICES, SORTER_SCENARIOS } from "../../content";
import { Check, X, ArrowRight, RotateCcw, Shuffle } from "lucide-react";

// Module 3: classify each real scenario into one of the four ITIL practices.
// Instant right/wrong feedback with the reasoning; tracks a running score.
export default function Sorter() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null); // practice id
  const [score, setScore] = useState(0);
  const [seen, setSeen] = useState(0);

  const scenario = SORTER_SCENARIOS[index];
  const answered = picked !== null;
  const correct = answered && picked === scenario.answer;
  const finished = seen === SORTER_SCENARIOS.length && answered;

  function choose(id) {
    if (answered) return;
    setPicked(id);
    setSeen((s) => s + 1);
    if (id === scenario.answer) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    setIndex((i) => (i + 1) % SORTER_SCENARIOS.length);
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setSeen(0);
  }

  return (
    <section
      aria-label="Incident vs Problem vs Change vs Request sorter"
      className="mt-8 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
          <Shuffle className="h-5 w-5 text-accent" aria-hidden="true" />
          Which practice is it?
        </h3>
        <span className="rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted">
          Score {score} / {seen}
        </span>
      </div>

      <p className="mt-2 text-sm text-faint">
        Scenario {index + 1} of {SORTER_SCENARIOS.length}
      </p>

      {/* Scenario */}
      <div className="mt-4 rounded-xl border border-line-strong bg-elevated/40 p-5 text-fg">
        {scenario.text}
      </div>

      {/* Choices */}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {ITIL_PRACTICES.map((p) => {
          const isAnswer = p.id === scenario.answer;
          const isPicked = p.id === picked;
          let cls =
            "border-line-strong bg-elevated/40 hover:border-accent/60 hover:bg-elevated";
          let icon = null;
          if (answered) {
            if (isAnswer) {
              cls = "border-success/60 bg-success/10 text-fg";
              icon = <Check className="h-4 w-4 shrink-0 text-success animate-pop" aria-hidden="true" />;
            } else if (isPicked) {
              cls = "border-danger/60 bg-danger/10 text-fg";
              icon = <X className="h-4 w-4 shrink-0 text-danger animate-pop" aria-hidden="true" />;
            } else {
              cls = "border-line bg-surface/40 text-faint";
            }
          }
          return (
            <button
              key={p.id}
              type="button"
              disabled={answered}
              onClick={() => choose(p.id)}
              className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-300 disabled:cursor-default ${cls}`}
            >
              <span>{p.name}</span>
              {icon}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {answered && (
        <div
          className={`mt-4 rounded-xl border p-4 text-sm ${
            correct
              ? "border-success/40 bg-success/[0.08] text-fg"
              : "border-line-strong bg-elevated/40 text-fg"
          }`}
          aria-live="polite"
        >
          <p className="font-semibold">
            {correct
              ? "Correct."
              : `Not quite — it's ${ITIL_PRACTICES.find((p) => p.id === scenario.answer).name}.`}
          </p>
          <p className="mt-1 text-muted">{scenario.reason}</p>
        </div>
      )}

      {/* Controls */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {answered && !finished && (
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 rounded-lg bg-accent-strong px-4 py-2 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:brightness-105"
          >
            Next scenario
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        {finished && (
          <>
            <span className="text-sm font-medium text-success">
              You worked through all {SORTER_SCENARIOS.length} — final score {score} / {SORTER_SCENARIOS.length}.
            </span>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start over
            </button>
          </>
        )}
      </div>
    </section>
  );
}

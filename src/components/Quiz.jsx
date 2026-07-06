import { useState } from "react";
import { Check, X, RotateCcw, HelpCircle, PartyPopper } from "lucide-react";

// End-of-module quiz. All state in memory. Fires onComplete(score, total) the
// first time every question is answered; a passing score (>=65%, matching the
// ITIL Foundation bar) shows a brief success moment.
export default function Quiz({ moduleId, questions, onComplete }) {
  const [selected, setSelected] = useState({}); // qIndex -> optionIndex
  const answeredCount = Object.keys(selected).length;
  const allAnswered = answeredCount === questions.length;
  const score = questions.reduce(
    (n, q, i) => (selected[i] === q.answer ? n + 1 : n),
    0
  );
  const passMark = Math.ceil(questions.length * 0.65);
  const passed = allAnswered && score >= passMark;

  function choose(qi, oi) {
    if (selected[qi] !== undefined) return; // lock a question once answered
    const next = { ...selected, [qi]: oi };
    setSelected(next);
    if (Object.keys(next).length === questions.length) {
      const finalScore = questions.reduce(
        (n, q, i) => (next[i] === q.answer ? n + 1 : n),
        0
      );
      onComplete?.(finalScore, questions.length);
    }
  }

  function reset() {
    setSelected({});
  }

  return (
    <section
      aria-labelledby={`quiz-${moduleId}`}
      className="mt-10 rounded-2xl border border-line bg-surface/50 p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h3
          id={`quiz-${moduleId}`}
          className="flex items-center gap-2 text-lg font-semibold text-fg"
        >
          <HelpCircle className="h-5 w-5 text-accent" aria-hidden="true" />
          Check yourself
        </h3>
        {allAnswered && (
          <span
            className="rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent"
            aria-live="polite"
          >
            Score: {score} / {questions.length}
          </span>
        )}
      </div>

      <ol className="mt-6 space-y-8">
        {questions.map((q, qi) => {
          const picked = selected[qi];
          const answered = picked !== undefined;
          return (
            <li key={qi}>
              <p className="font-medium text-fg">
                <span className="text-faint">{qi + 1}. </span>
                {q.q}
              </p>
              <div className="mt-3 grid gap-2">
                {q.options.map((opt, oi) => {
                  const isCorrect = oi === q.answer;
                  const isPicked = picked === oi;
                  let cls =
                    "border-line bg-elevated/40 hover:border-line-strong hover:bg-elevated";
                  let icon = null;
                  if (answered) {
                    if (isCorrect) {
                      cls = "border-success/60 bg-success/10 text-fg";
                      icon = (
                        <Check
                          className="h-4 w-4 shrink-0 text-success animate-pop"
                          aria-hidden="true"
                        />
                      );
                    } else if (isPicked) {
                      cls = "border-danger/60 bg-danger/10 text-fg";
                      icon = (
                        <X
                          className="h-4 w-4 shrink-0 text-danger animate-pop"
                          aria-hidden="true"
                        />
                      );
                    } else {
                      cls = "border-line bg-surface/40 text-faint";
                    }
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(qi, oi)}
                      aria-pressed={isPicked}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-300 disabled:cursor-default ${cls}`}
                    >
                      <span>{opt}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <p
                  className={`mt-2 text-sm ${picked === q.answer ? "text-success" : "text-muted"}`}
                >
                  <span className="font-semibold">
                    {picked === q.answer ? "Correct. " : "Not quite. "}
                  </span>
                  {q.explain}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {/* Success moment */}
      {passed && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-success/40 bg-success/10 p-4 animate-pop">
          <PartyPopper className="h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          <p className="text-sm text-fg">
            <span className="font-semibold text-success">Module passed — nice work. </span>
            You scored {score}/{questions.length}. This module is marked complete.
          </p>
        </div>
      )}

      {allAnswered && (
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Retry quiz
        </button>
      )}
    </section>
  );
}

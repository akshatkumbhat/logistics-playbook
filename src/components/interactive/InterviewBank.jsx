import { useState, useMemo } from "react";
import { INTERVIEW_BANK } from "../../content";
import {
  ChevronDown,
  MessagesSquare,
  ThumbsDown,
  ThumbsUp,
  Search,
  X,
} from "lucide-react";

// Module 9: searchable question bank; each expands to reveal the weak-answer
// trap and the strong-answer structure from the report's model answers.
export default function InterviewBank() {
  const [open, setOpen] = useState(() => ({ 0: true }));
  const [query, setQuery] = useState("");
  const toggle = (i) => setOpen((p) => ({ ...p, [i]: !p[i] }));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    // keep original indices so open-state + default stay stable
    return INTERVIEW_BANK.map((item, i) => ({ item, i })).filter(({ item }) => {
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.weak.toLowerCase().includes(q) ||
        item.strong.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <section
      aria-label="Interview question bank"
      className="mt-8 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
    >
      <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
        <MessagesSquare className="h-5 w-5 text-accent" aria-hidden="true" />
        Interview question bank
      </h3>
      <p className="mt-1 text-sm text-faint">
        Search or expand each question to compare a weak answer with a strong
        one.
      </p>

      {/* Search */}
      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g. P1, EDI 856, lockout)…"
          aria-label="Search interview questions"
          className="w-full rounded-xl border border-line-strong bg-surface/60 py-2.5 pl-12 pr-10 text-fg placeholder:text-faint focus:border-accent focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-faint hover:bg-elevated hover:text-fg"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-line-strong p-8 text-center text-sm text-faint">
            No questions match &ldquo;{query}&rdquo;.
          </div>
        )}
        {filtered.map(({ item, i }) => {
          const isOpen = !!open[i];
          return (
            <div key={i} className="rounded-xl border border-line-strong bg-elevated/40">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-3 p-4 text-left"
              >
                <span>
                  <span className="block text-xs font-medium uppercase tracking-wide text-accent">
                    {item.category}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-fg">
                    {item.q}
                  </span>
                </span>
                <ChevronDown
                  className={`mt-0.5 h-5 w-5 shrink-0 text-faint transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="space-y-3 border-t border-line/60 p-4">
                  <div className="flex gap-2 rounded-lg border border-danger/30 bg-danger/[0.06] p-3">
                    <ThumbsDown className="h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                    <p className="text-sm text-fg/90">
                      <span className="font-semibold text-danger">Weak answer: </span>
                      {item.weak}
                    </p>
                  </div>
                  <div className="flex gap-2 rounded-lg border border-success/30 bg-success/[0.08] p-3">
                    <ThumbsUp className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-fg/90">
                      <span className="font-semibold text-success">Strong answer: </span>
                      {item.strong}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

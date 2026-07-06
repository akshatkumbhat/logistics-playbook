import { useState, useMemo } from "react";
import { GLOSSARY } from "../content";
import { Search, BookOpen, X } from "lucide-react";

export default function Glossary({ initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-3xl px-2 pb-24 pt-8">
      <div className="flex items-center gap-2 text-sm font-medium text-accent">
        <BookOpen className="h-4 w-4" aria-hidden="true" />
        Reference
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        Glossary
      </h1>
      <p className="mt-2 text-lg text-muted">
        Every key term from the playbook, in plain language. Search to filter
        live.
      </p>

      {/* Search */}
      <div className="relative mt-6">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms (e.g. IDoc, MTTR, cartonization)…"
          aria-label="Search glossary"
          className="w-full rounded-xl border border-line-strong bg-surface/60 py-3 pl-12 pr-10 text-fg placeholder:text-faint focus:border-accent focus:outline-none"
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

      <p className="mt-3 text-xs text-faint" aria-live="polite">
        {filtered.length} of {GLOSSARY.length} terms
      </p>

      {/* Terms */}
      {filtered.length > 0 ? (
        <dl className="mt-4 space-y-3">
          {filtered.map((g) => (
            <div
              key={g.term}
              className="rounded-2xl border border-line bg-surface/60 p-5"
            >
              <dt className="font-semibold text-fg">{g.term}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                {g.def}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-line-strong p-10 text-center text-faint">
          No terms match &ldquo;{query}&rdquo;.
        </div>
      )}
    </div>
  );
}

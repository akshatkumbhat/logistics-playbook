import { ROADMAP } from "../content";
import Reveal from "./Reveal";
import { Map, ExternalLink, CircleDot } from "lucide-react";

export default function Roadmap() {
  return (
    <div className="mx-auto max-w-3xl px-2 pb-24 pt-8">
      <div className="flex items-center gap-2 text-sm font-medium text-accent">
        <Map className="h-4 w-4" aria-hidden="true" />
        Your Roadmap
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        The 3–4 Month Learning Path
      </h1>
      <p className="mt-2 text-lg text-muted">
        A realistic, applied timeline from complete beginner to interview-ready —
        built entirely on free resources.
      </p>

      <ol className="mt-10 space-y-6 border-l border-line pl-6">
        {ROADMAP.map((phase, i) => (
          <li key={phase.month} className="relative">
            <span
              className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-canvas text-accent"
              aria-hidden="true"
            >
              <CircleDot className="h-4 w-4" />
            </span>
            <Reveal delay={i * 80}>
              <div className="rounded-2xl border border-line bg-surface/60 p-5">
                <div className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {phase.month}
                </div>
                <h2 className="mt-1 text-lg font-semibold text-fg">
                  {phase.title}
                </h2>
                <p className="mt-1 text-sm italic text-muted">{phase.focus}</p>

                <ul className="mt-4 space-y-2">
                  {phase.steps.map((s, j) => (
                    <li key={j} className="flex gap-2 text-sm text-muted">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                        aria-hidden="true"
                      />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>

                {phase.links.length > 0 && (
                  <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
                    {phase.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                      >
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

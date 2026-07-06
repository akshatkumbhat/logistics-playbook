import { MODULES } from "../content";
import ThemeToggle from "./ThemeToggle";
import {
  CheckCircle2,
  Circle,
  BookOpen,
  Map,
  Boxes,
  X,
  RotateCcw,
} from "lucide-react";

// Persistent left sidebar (desktop) / slide-over (mobile). Lists the 9 modules
// with a completion indicator and a global progress bar.
export default function Sidebar({
  view,
  completed,
  onNavigate,
  onReset,
  theme,
  onToggleTheme,
  mobileOpen,
  onCloseMobile,
}) {
  const doneCount = MODULES.filter((m) => completed[m.id]).length;
  const pct = Math.round((doneCount / MODULES.length) * 100);

  const isActive = (type, id) =>
    view.type === type &&
    (type !== "module" || MODULES[view.moduleIndex]?.id === id);

  const navItem = (content, active, onClick, key) => (
    <button
      key={key}
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
        active
          ? "bg-accent/15 text-fg ring-1 ring-inset ring-accent/40"
          : "text-muted hover:bg-elevated/70 hover:text-fg"
      }`}
    >
      {content}
    </button>
  );

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-line bg-surface/95 backdrop-blur transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Course navigation"
      >
        <div className="flex items-center justify-between gap-2 px-5 py-5">
          <button
            type="button"
            onClick={() => onNavigate({ type: "home" })}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
              <Boxes className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold leading-tight text-fg">
              The Logistics IT
              <br />
              Support Playbook
            </span>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-muted hover:bg-elevated hover:text-fg lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Global progress */}
        <div className="px-5 pb-4">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Overall progress</span>
            <span className="font-semibold text-accent">{pct}%</span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-elevated"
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
          <p className="mt-1.5 text-xs text-faint">
            {doneCount} of {MODULES.length} modules complete
          </p>
        </div>

        {/* Module list */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {MODULES.map((m, i) =>
            navItem(
              <>
                {completed[m.id] ? (
                  <CheckCircle2
                    key="done"
                    className="h-5 w-5 shrink-0 text-success animate-pop"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="h-5 w-5 shrink-0 text-faint/60"
                    aria-hidden="true"
                  />
                )}
                <span className="min-w-0">
                  <span className="block text-xs text-faint">Module {m.num}</span>
                  <span className="block truncate">{m.title}</span>
                </span>
              </>,
              isActive("module", m.id),
              () => onNavigate({ type: "module", moduleIndex: i }),
              m.id
            )
          )}
        </nav>

        {/* Global tools */}
        <div className="space-y-1 border-t border-line px-3 py-3">
          {navItem(
            <>
              <BookOpen className="h-5 w-5 shrink-0 text-faint" aria-hidden="true" />
              <span>Glossary</span>
            </>,
            isActive("glossary"),
            () => onNavigate({ type: "glossary" }),
            "glossary"
          )}
          {navItem(
            <>
              <Map className="h-5 w-5 shrink-0 text-faint" aria-hidden="true" />
              <span>Your Roadmap</span>
            </>,
            isActive("roadmap"),
            () => onNavigate({ type: "roadmap" }),
            "roadmap"
          )}

          <div className="flex items-center gap-2 px-1 pt-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} className="flex-1 justify-center" />
            <button
              type="button"
              onClick={onReset}
              disabled={doneCount === 0}
              title="Reset progress"
              aria-label="Reset progress"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-danger/50 hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

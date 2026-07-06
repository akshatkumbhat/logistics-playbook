import { useState, useEffect, useCallback } from "react";
import { Menu, Boxes } from "lucide-react";
import { MODULES } from "./content";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import ModuleView from "./components/ModuleView";
import Glossary from "./components/Glossary";
import Roadmap from "./components/Roadmap";
import Complete from "./components/Complete";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  // All learner state is in memory for the session (no browser storage).
  const [view, setView] = useState({ type: "home" });
  const [completed, setCompleted] = useState({}); // { [moduleId]: true }
  const [quizScores, setQuizScores] = useState({}); // { [moduleId]: { score, total } }
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  // Reflect theme on <html> so the CSS token layer flips everything at once.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Scroll to top whenever the view changes (module change, etc.).
  useEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [view]);

  const navigate = useCallback((next) => {
    setView(next);
    setMobileOpen(false);
  }, []);

  const markComplete = useCallback((moduleId) => {
    setCompleted((prev) =>
      prev[moduleId] ? prev : { ...prev, [moduleId]: true }
    );
  }, []);

  const recordQuiz = useCallback((moduleId, score, total) => {
    setQuizScores((prev) => ({ ...prev, [moduleId]: { score, total } }));
    markComplete(moduleId);
  }, [markComplete]);

  const resetProgress = useCallback(() => {
    setCompleted({});
    setQuizScores({});
    setView({ type: "home" });
    setMobileOpen(false);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  const doneCount = MODULES.filter((m) => completed[m.id]).length;
  const pct = Math.round((doneCount / MODULES.length) * 100);
  const viewKey =
    view.type + (view.type === "module" ? `-${view.moduleIndex}` : "");

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <Sidebar
        view={view}
        completed={completed}
        onNavigate={navigate}
        onReset={resetProgress}
        theme={theme}
        onToggleTheme={toggleTheme}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Mobile top bar — progress stays visible */}
      <header className="sticky top-0 z-20 border-b border-line bg-canvas/90 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-elevated hover:text-fg"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => navigate({ type: "home" })}
            className="flex min-w-0 items-center gap-2"
          >
            <Boxes className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <span className="truncate text-sm font-semibold text-fg">
              The Logistics IT Support Playbook
            </span>
          </button>
          <ThemeToggle theme={theme} onToggle={toggleTheme} className="ml-auto shrink-0" />
        </div>
        <div
          className="h-1 w-full bg-elevated"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall course completion"
        >
          <div
            className="h-full bg-gradient-to-r from-accent-strong to-cyan-400 transition-[width] duration-700 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      <main className="lg:pl-72">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div key={viewKey} className="view-enter">
            {view.type === "home" && (
              <Hero completed={completed} onNavigate={navigate} />
            )}
            {view.type === "module" && (
              <ModuleView
                key={view.moduleIndex}
                moduleIndex={view.moduleIndex}
                completed={completed}
                onComplete={markComplete}
                onQuizComplete={recordQuiz}
                onNavigate={navigate}
              />
            )}
            {view.type === "glossary" && (
              <Glossary initialQuery={view.query || ""} />
            )}
            {view.type === "roadmap" && <Roadmap />}
            {view.type === "complete" && (
              <Complete
                completed={completed}
                quizScores={quizScores}
                onNavigate={navigate}
                onReset={resetProgress}
              />
            )}
          </div>

          <footer className="border-t border-line/60 py-8 text-center text-xs text-faint">
            A free study aid built from public resources. Not affiliated with or
            a substitute for official ITIL/ServiceNow certification.
          </footer>
        </div>
      </main>
    </div>
  );
}

import { Sun, Moon } from "lucide-react";

// Controlled toggle. Theme is owned by App (the single source of truth) and
// reflected on <html class="dark">; this just flips it.
export default function ThemeToggle({ theme, onToggle, className = "" }) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`inline-flex items-center gap-2 rounded-lg border border-line-strong bg-elevated/60 px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-warn" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
      )}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}

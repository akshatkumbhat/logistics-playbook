import { useState } from "react";
import { SERVICENOW_CHECKLIST } from "../../content";
import { Square, CheckSquare, ChevronDown, ListChecks } from "lucide-react";

// Module 5: checkable PDI practice list with expandable step detail.
export default function ServiceNowChecklist() {
  const [checked, setChecked] = useState({});
  const [open, setOpen] = useState(() => ({ [SERVICENOW_CHECKLIST[0].id]: true }));

  const doneCount = SERVICENOW_CHECKLIST.filter((i) => checked[i.id]).length;

  const toggleCheck = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }));
  const toggleOpen = (id) => setOpen((p) => ({ ...p, [id]: !p[id] }));

  return (
    <section
      aria-label="ServiceNow PDI practice checklist"
      className="mt-8 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
          <ListChecks className="h-5 w-5 text-accent" aria-hidden="true" />
          PDI practice checklist
        </h3>
        <span className="rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted">
          {doneCount} / {SERVICENOW_CHECKLIST.length} done
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {SERVICENOW_CHECKLIST.map((item) => {
          const isChecked = !!checked[item.id];
          const isOpen = !!open[item.id];
          return (
            <li
              key={item.id}
              className={`rounded-xl border transition-colors ${
                isChecked
                  ? "border-success/40 bg-success/[0.07]"
                  : "border-line-strong bg-elevated/40"
              }`}
            >
              <div className="flex items-start gap-3 p-4">
                <button
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  aria-pressed={isChecked}
                  aria-label={
                    isChecked ? "Mark step incomplete" : "Mark step complete"
                  }
                  className="mt-0.5 shrink-0"
                >
                  {isChecked ? (
                    <CheckSquare
                      className="h-5 w-5 text-success animate-pop"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square className="h-5 w-5 text-faint" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => toggleOpen(item.id)}
                  aria-expanded={isOpen}
                  className="flex flex-1 items-center justify-between gap-2 text-left"
                >
                  <span
                    className={`text-sm font-medium ${isChecked ? "text-fg" : "text-fg"}`}
                  >
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-faint transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {isOpen && (
                <p className="border-t border-line/60 px-4 py-3 pl-12 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

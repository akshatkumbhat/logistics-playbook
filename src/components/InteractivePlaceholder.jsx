import { Wrench } from "lucide-react";

const LABELS = {
  sorter: "Incident vs Problem vs Change vs Request sorter",
  sla: "Interactive SLA Priority Matrix (P1–P4)",
  flow: "Interactive supply-chain flow diagram",
  checklist: "ServiceNow PDI practice checklist",
  interview: "Interview question bank",
};

// Fallback stand-in if an interactive widget isn't wired for a module.
export default function InteractivePlaceholder({ kind }) {
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-line-strong bg-surface/30 p-6 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-elevated text-accent">
        <Wrench className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-3 text-sm font-medium text-muted">
        {LABELS[kind] ?? "Interactive feature"}
      </p>
    </div>
  );
}

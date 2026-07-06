import { useState } from "react";
import { SUPPLY_CHAIN_NODES, EDI_TRANSACTIONS } from "../../content";
import { Network, ChevronRight, Truck, AlertTriangle, Building2 } from "lucide-react";

// Module 6: ERP → WMS → TMS/YMS → carrier flow. System nodes and EDI
// transactions are both clickable and share one detail panel below.
export default function FlowDiagram() {
  const [sel, setSel] = useState({ kind: "node", id: "erp" });

  const node =
    sel.kind === "node"
      ? SUPPLY_CHAIN_NODES.find((n) => n.id === sel.id)
      : null;
  const edi =
    sel.kind === "edi" ? EDI_TRANSACTIONS.find((e) => e.code === sel.id) : null;

  const isSel = (kind, id) => sel.kind === kind && sel.id === id;

  return (
    <section
      aria-label="Interactive supply-chain flow diagram"
      className="mt-8 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
    >
      <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
        <Network className="h-5 w-5 text-accent" aria-hidden="true" />
        The supply-chain software flow
      </h3>
      <p className="mt-1 text-sm text-faint">
        Tap a system to see what it does and what breaks — or tap an EDI
        transaction to see what it carries.
      </p>

      {/* System node flow */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {SUPPLY_CHAIN_NODES.map((n, i) => (
          <div key={n.id} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSel({ kind: "node", id: n.id })}
              aria-pressed={isSel("node", n.id)}
              className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                isSel("node", n.id)
                  ? "border-accent bg-accent/15 text-fg ring-2 ring-inset ring-accent/40"
                  : "border-line-strong bg-elevated/40 text-fg hover:-translate-y-0.5 hover:border-accent/50 hover:bg-elevated"
              }`}
            >
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                {n.id === "fleet" ? (
                  <Truck className="h-4 w-4 text-accent" aria-hidden="true" />
                ) : (
                  <Building2 className="h-4 w-4 text-accent" aria-hidden="true" />
                )}
                {n.name}
              </span>
            </button>
            {i < SUPPLY_CHAIN_NODES.length - 1 && (
              <ChevronRight
                className="h-5 w-5 shrink-0 text-faint/70"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      {/* EDI lifecycle strip */}
      <div className="mt-5">
        <div className="text-xs font-medium uppercase tracking-wide text-faint">
          EDI lifecycle (tap a transaction)
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {EDI_TRANSACTIONS.map((e, i) => (
            <div key={e.code} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSel({ kind: "edi", id: e.code })}
                aria-pressed={isSel("edi", e.code)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                  isSel("edi", e.code)
                    ? "border-cyan-500 bg-cyan-500/15 text-cyan-700 ring-2 ring-inset ring-cyan-500/40 dark:text-cyan-100"
                    : "border-line-strong bg-elevated/40 text-cyan-700 hover:border-cyan-500/50 hover:bg-elevated dark:text-cyan-300"
                }`}
              >
                {e.code.replace("EDI ", "")}
              </button>
              {i < EDI_TRANSACTIONS.length - 1 && (
                <span className="text-faint/70" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Shared detail panel */}
      <div className="mt-6 rounded-xl border border-line-strong bg-elevated/40 p-5">
        {node && (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base font-semibold text-fg">
                {node.name} <span className="text-muted">— {node.full}</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {node.vendors.map((v) => (
                  <span
                    key={v}
                    className="rounded-full border border-line-strong bg-surface/60 px-2.5 py-0.5 text-xs text-muted"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-fg/90">{node.does}</p>
            <div className="mt-4 flex gap-2 rounded-lg border border-warn/30 bg-warn/[0.08] p-3">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-warn"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-fg/90">
                <span className="font-semibold text-warn">
                  What commonly breaks:{" "}
                </span>
                {node.breaks}
              </p>
            </div>
          </>
        )}
        {edi && (
          <>
            <h4 className="flex items-center gap-2 text-base font-semibold text-fg">
              <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-cyan-700 dark:text-cyan-200">
                {edi.code}
              </span>
              {edi.name}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-fg/90">{edi.desc}</p>
          </>
        )}
      </div>
    </section>
  );
}

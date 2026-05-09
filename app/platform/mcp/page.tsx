import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Agent Protocols (MCP)",
  description:
    "Rutter MCP connects your AI to accounting, ERP, banking, payments, and commerce with full read and write access.",
};

const COLUMNS = [
  {
    title: "Understand",
    sub: "What's happening?",
    accent: false,
    examples: [
      "What's my cash balance across all accounts?",
      "Which customers owe me money, and how overdue?",
      "What does my P&L look like this quarter?",
    ],
  },
  {
    title: "Predict",
    sub: "What will happen?",
    accent: false,
    examples: [
      "Forecast my cash position over 90 days.",
      "Which customers are likely to pay late?",
      "Simulate a 30-day payment delay from my top 3 customers.",
    ],
  },
  {
    title: "Act",
    sub: "Take action",
    accent: false,
    examples: [
      "Create an invoice from this receipt image.",
      "Log this expense from a receipt.",
      "Add a new vendor and create a PO.",
    ],
  },
  {
    title: "Orchestrate",
    sub: "Cross-system workflows",
    accent: true,
    examples: [
      "Reconcile Shopify orders against QuickBooks.",
      "Scan attached bill PDFs and create them in QuickBooks.",
      "Match bank transactions and auto-reconcile discrepancies.",
    ],
  },
];

export default function McpPage() {
  return (
    <>
      <PageHeader
        eyebrow="Agent Protocols"
        title="Enable AI to act on financial data."
        subtitle="Rutter MCP connects your AI to accounting, ERP, banking, payments, and commerce with full read and write access. MCP, ACP, UCP, and CLI are all native to the platform."
        tone="dark"
      />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-4">
            {COLUMNS.map((c) => (
              <div
                key={c.title}
                className={
                  c.accent
                    ? "rounded-2xl bg-gradient-to-br from-violet-700 to-violet-950 p-6 text-white"
                    : "rounded-2xl border border-ink/10 bg-white p-6"
                }
              >
                <div
                  className={`font-mono text-sm font-semibold uppercase tracking-[0.18em] ${
                    c.accent ? "text-violet-200" : "text-violet-700"
                  }`}
                >
                  {c.title}
                </div>
                <div
                  className={`mt-1 text-sm italic ${
                    c.accent ? "text-white/75" : "text-ink-muted"
                  }`}
                >
                  {c.sub}
                </div>
                <ul className="mt-5 space-y-3 text-sm">
                  {c.examples.map((e) => (
                    <li
                      key={e}
                      className={
                        c.accent
                          ? "rounded-lg bg-white/10 px-3 py-2.5 text-white"
                          : "rounded-lg bg-cream px-3 py-2.5 text-ink"
                      }
                    >
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-violet-100 px-6 py-4 text-center font-mono text-sm font-medium uppercase tracking-[0.18em] text-violet-800">
            Unified data and execution across every financial system
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Built for agents</span>
            <h2 className="h-section mt-5">
              Native protocols. Permissioned execution.
            </h2>
            <p className="mt-5 text-ink-muted">
              Rutter exposes every Unified API resource through MCP and the
              broader agent protocol stack, so an agent can pull a balance
              sheet, write a journal entry, or reconcile a bank transaction
              without bespoke tool wrappers. Every action is scoped to a
              connection and audit-logged.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {[
                "MCP, ACP, UCP, and CLI all first-class",
                "Per-connection permissions and approval gates",
                "Full audit log of every agent-initiated write",
                "Same governance model as your direct API users",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-violet-600 text-white">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-[#0e0826] p-1">
            <div className="flex items-center justify-between rounded-t-xl border-b border-white/10 px-4 py-2.5 font-mono text-xs text-white/55">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <span>rutter-mcp.json</span>
              <span className="text-violet-300">connected</span>
            </div>
            <pre className="overflow-x-auto rounded-b-xl px-5 py-5 font-mono text-[12.5px] leading-6 text-white/85">
{`{
  "name": "rutter",
  "tools": [
    "rutter.accounts.list",
    "rutter.bills.create",
    "rutter.invoices.list",
    "rutter.bank_feeds.transactions.list",
    "rutter.reports.balance_sheet"
  ],
  "scope": {
    "connection_id": "conn_3f2a…",
    "permissions":   ["read", "write"],
    "approval":      "human-in-the-loop"
  }
}`}
            </pre>
          </div>
        </div>
      </section>

      <CtaSection
        title="Give your AI execution rights, safely."
        subtitle="Talk to our team about deploying Rutter MCP across your product."
      />
    </>
  );
}

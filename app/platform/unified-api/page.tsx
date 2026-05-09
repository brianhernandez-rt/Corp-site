import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Unified API",
  description:
    "One schema across accounting, ERP, payments, commerce, and banking. Read, write, update, and delete across every provider.",
};

export default function UnifiedApiPage() {
  return (
    <>
      <PageHeader
        eyebrow="Unified API"
        title="One schema across every system of record."
        subtitle="Read, write, update, and delete across accounting, ERP, payments, commerce, and banking. The same call works for QuickBooks Online, NetSuite, Xero, Sage Intacct, and more."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="rounded-2xl border border-ink/10 bg-[#0e0826] p-1">
            <div className="flex items-center justify-between rounded-t-xl border-b border-white/10 px-4 py-2.5 font-mono text-xs text-white/55">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <span>POST /v1/bills</span>
              <span className="text-violet-300">200 OK</span>
            </div>
            <pre className="overflow-x-auto rounded-b-xl px-5 py-5 font-mono text-[12.5px] leading-6 text-white/85">
{`const bill = await rutter.bills.create({
  connection_id: "conn_3f2a…",
  vendor_id:     "vnd_acme…",
  due_date:      "2026-06-15",
  line_items: [
    { account_id: "acc_ops_4xx", amount: 124000, memo: "AWS May" }
  ]
});

bill.platform        // "netsuite" | "quickbooks_online" | …
bill.id              // unified ID
bill.platform_id     // native ID inside the customer's ERP

// Same response shape across every supported provider.`}
            </pre>
          </div>
          <div>
            <span className="eyebrow">Build once, get many</span>
            <h2 className="h-section mt-5">
              Stop writing one integration per ERP.
            </h2>
            <p className="mt-5 text-ink-muted">
              Every Rutter resource has a single, normalized schema. Same
              endpoints, same fields, same webhooks, regardless of whether the
              customer runs QuickBooks Online, NetSuite, Xero, Sage Intacct,
              Microsoft Dynamics, Workday, Acumatica, SAP, or one of the
              long-tail providers most teams stall on.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {[
                "Read/write parity across accounting, ERP, commerce, and payments",
                "Webhooks for every resource on every provider",
                "API passthrough when you need fields outside the unified schema",
                "Rutter Link for OAuth, credentials, and reconnection flows",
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
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Resource model</span>
            <h2 className="h-section mt-5">
              Every object a financial product needs.
            </h2>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((g) => (
              <div key={g.name} className="rounded-2xl border border-ink/10 bg-white p-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                  {g.name}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.endpoints.map((e) => (
                    <span
                      key={e}
                      className="rounded-md bg-cream px-2 py-1 font-mono text-[12px] text-ink"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/coverage" className="btn-secondary">
              See full coverage
            </Link>
          </div>
        </div>
      </section>

      <CtaSection
        title="Ship the integrations your customers expect."
        subtitle="Talk to our team about a unified API rollout for your product."
      />
    </>
  );
}

const RESOURCES = [
  { name: "Accounting / ERP", endpoints: ["/accounts", "/journal_entries", "/bills", "/bill_payments", "/invoices", "/invoice_payments", "/vendors", "/customers", "/items", "/reports"] },
  { name: "Bank feeds", endpoints: ["/bank_feeds/accounts", "/bank_feeds/transactions", "/bank_feeds/otp", "/connections"] },
  { name: "Payments", endpoints: ["/transactions", "/subscription", "/payouts"] },
  { name: "Commerce", endpoints: ["/orders", "/products", "/variants", "/customers", "/fulfillments"] },
  { name: "Reports & metrics", endpoints: ["/balance_sheets", "/income_statements", "/cash_flow_statements", "/metrics"] },
  { name: "Tax & expenses", endpoints: ["/tax_rates", "/expenses", "/expenses/attachments"] },
];

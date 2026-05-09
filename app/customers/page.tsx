import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";

export const metadata = {
  title: "Customers",
  description:
    "Rutter powers integrations of leading fintech products. 120+ fintechs and banks. 1M+ connected businesses.",
};

const CUSTOMERS = [
  "PayPal", "Mercury", "Capital One", "Parafin",
  "Payoneer", "Teya", "Bench", "Airwallex",
  "Nitra", "finally", "ba/ance", "ALAAN",
  "Aspire", "PEX", "Flex", "Highbeam",
  "Parker", "notch", "pluto", "doola",
];

const CASE_STUDIES = [
  {
    customer: "Erebor",
    headline: "4 ERPs in ~2.5 weeks",
    body: "Bank feeds across QuickBooks Online, NetSuite, Xero, and Sage. The ecosystem work, listings, partnerships, and FDX support, was already done.",
    href: "/solutions/bank-feeds",
  },
  {
    customer: "Mercury",
    headline: "Embedded reconciliation at scale",
    body: "A radically different banking experience for businesses, with accounting integrations and expense workflows that don't make customers leave the product.",
    href: "/contact",
  },
  {
    customer: "Capital One",
    headline: "Bank-grade ERP transaction sync",
    body: "Embedded reconciliation infrastructure delivered to commercial banking customers across the major ERP ecosystems.",
    href: "/contact",
  },
];

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Customers"
        title="Rutter powers integrations of leading fintech products."
        subtitle="120+ fintechs and banks. 1M+ connected businesses. From Mercury and Capital One to Airwallex, Parafin, and PayPal."
        tone="dark"
      />

      <section className="section">
        <div className="container-page">
          <div className="font-mono text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
            Trusted by
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-10 gap-y-6 text-center sm:grid-cols-4 lg:grid-cols-5">
            {CUSTOMERS.map((c) => (
              <div
                key={c}
                className="text-base font-semibold tracking-tight text-ink/55"
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-end">
            <div>
              <span className="eyebrow">Case studies</span>
              <h2 className="h-section mt-5">How teams ship faster on Rutter.</h2>
            </div>
            <p className="lede lg:max-w-xl lg:justify-self-end">
              The same platform powers banking, lending, and financial
              automation products at fintechs and banks moving from connected
              to integrated.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {CASE_STUDIES.map((c) => (
              <Link
                key={c.customer}
                href={c.href}
                className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-7 transition hover:border-violet-300 hover:shadow-card"
              >
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                  {c.customer}
                </div>
                <h3 className="mt-3 text-xl font-semibold">{c.headline}</h3>
                <p className="mt-3 flex-1 text-sm text-ink-muted">{c.body}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-violet-700 group-hover:gap-2 transition-all">
                  Read more <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="rounded-3xl border border-ink/10 bg-white p-10">
            <span className="eyebrow">Partners</span>
            <h2 className="h-section mt-5">Built with the ecosystem.</h2>
            <p className="mt-5 max-w-2xl text-ink-muted">
              Rutter integrates directly with the platforms and aggregators
              that power the financial ecosystem.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-x-10 gap-y-6 text-center sm:grid-cols-3 lg:grid-cols-6">
              {["Intuit", "Xero", "Sage", "Walmart", "Plaid", "Visa"].map((p) => (
                <div
                  key={p}
                  className="text-base font-semibold tracking-tight text-ink/55"
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

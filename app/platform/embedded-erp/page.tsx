import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Embedded ERP",
  description:
    "Run your product natively inside your customers' ERP. Rendered in NetSuite, Sage, Workday, and more. White-labeled.",
};

const PILLARS = [
  {
    eyebrow: "Where your users are",
    title: "Mid-market businesses live in their ERP",
    body: "If your product isn't there, you lose engagement. Embedded ERP places your product where finance teams already work.",
  },
  {
    eyebrow: "Native experience",
    title: "Rendered directly in the ERP's UI",
    body: "No iframes, no redirects, no context switching. Customers stay in NetSuite, Sage, or Workday for the full workflow.",
  },
  {
    eyebrow: "Your rails, your product",
    title: "You control payments, FX, and workflows",
    body: "Rutter handles the integrations, listings, and embedded application infrastructure. You keep the customer relationship and the brand.",
  },
  {
    eyebrow: "What this enables",
    title: "Operational embedding, not connectivity alone",
    body: "Initiate payments, reconcile transactions, run cross-border payments and FX, provision cards, and manage spend, all natively.",
  },
];

const SUPPORTED = [
  "Acumatica",
  "Exact",
  "Infor (MC / LN / FSM)",
  "Microsoft Business Central",
  "Microsoft Dynamics 365 F&O",
  "NetSuite (Oracle)",
  "Oracle E-Business Suite",
  "Oracle Fusion ERP Cloud",
  "Sage 200 (UK)",
  "Sage Intacct",
  "SAP S/4HANA",
  "Workday",
];

const TIMELINE = [
  { phase: "Onboarding & access", weeks: "Week 1", body: "Sandbox, API credentials, dedicated Slack channel, dashboard and monitoring." },
  { phase: "Design & UX workshops", weeks: "Weeks 1–2", body: "White-labeled UI and flows, edge cases, architecture and integration design review." },
  { phase: "Live API integration", weeks: "Week 2", body: "Wire your live execution endpoints, auth lifecycle, and error handling." },
  { phase: "ERP plugin build", weeks: "Weeks 3–4", body: "Resource modifications, production bundle with white-label, telemetry and observability." },
  { phase: "QA and UAT", weeks: "Weeks 5–6", body: "End-to-end testing across spot, forward, and scheduled flows. Settlement and GL writeback." },
  { phase: "Production deploy", weeks: "Week 7", body: "Bundle upload to production instances, support handoff, and go-live." },
];

export default function EmbeddedErpPage() {
  return (
    <>
      <PageHeader
        eyebrow="Embedded ERP"
        title="Your product, rendered natively inside your customers' ERP."
        subtitle="Rutter Embedded ERP brings your rails into NetSuite, Sage, Workday, Dynamics, Acumatica, and more. No iframes, no redirects, no context switching."
        tone="dark"
      />

      <section className="section">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className={
                i === 3
                  ? "rounded-2xl bg-gradient-to-br from-violet-700 to-violet-950 p-6 text-white"
                  : "rounded-2xl border border-ink/10 bg-white p-6"
              }
            >
              <div
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
                  i === 3 ? "text-violet-200" : "text-violet-700"
                }`}
              >
                {p.eyebrow}
              </div>
              <h3 className={`mt-3 text-lg font-semibold ${i === 3 ? "text-white" : "text-ink"}`}>
                {p.title}
              </h3>
              <p className={`mt-3 text-sm ${i === 3 ? "text-white/75" : "text-ink-muted"}`}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow">Supported ERPs</span>
            <h2 className="h-section mt-5">Embedded across every major ERP.</h2>
            <p className="mt-5 text-ink-muted">
              Rutter ships with the listings, partnerships, and certification
              work already in place, so your team builds against the API and
              inherits the coverage.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SUPPORTED.map((s) => (
              <div
                key={s}
                className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-violet-50 text-violet-700">
                  <Icon name="building" className="h-4 w-4" />
                </span>
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Implementation timeline</span>
            <h2 className="h-section mt-5">From kickoff to production in ~7 weeks.</h2>
            <p className="lede mt-5">
              Embedded ERP is a managed implementation. You get a dedicated
              consultant, a TAM, and a Slack channel into Rutter engineering.
            </p>
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                <tr>
                  <th className="p-4">Phase</th>
                  <th className="p-4">Timeline</th>
                  <th className="p-4">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10 bg-white text-ink">
                {TIMELINE.map((t) => (
                  <tr key={t.phase}>
                    <td className="p-4 font-semibold">{t.phase}</td>
                    <td className="p-4 font-mono text-violet-700">{t.weeks}</td>
                    <td className="p-4 text-ink-muted">{t.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaSection
        title="Embed your product where finance teams actually work."
        subtitle="Talk to our team about a white-labeled Embedded ERP rollout for your product."
      />
    </>
  );
}

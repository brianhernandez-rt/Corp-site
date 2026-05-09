import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Pricing",
  description:
    "Plans for fintechs and banks shipping integrated B2B financial products. Talk to our team for tailored pricing.",
};

const TIERS = [
  {
    name: "Starter",
    price: "Talk to sales",
    body: "For early-stage fintechs validating an integration roadmap.",
    features: [
      "Unified API access",
      "Sandbox + production environments",
      "Email support",
      "SOC 2 Type II",
    ],
    cta: "Talk to sales",
    accent: false,
  },
  {
    name: "Growth",
    price: "Talk to sales",
    body: "For scaling fintechs adding reconciliation, AP, AR, or lending.",
    features: [
      "Everything in Starter",
      "Higher volume tiers and rate limits",
      "MCP and Agent Protocols",
      "Slack-channel support · 4-hour SLA",
      "Quarterly architecture reviews",
    ],
    cta: "Talk to sales",
    accent: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    body: "For banks and platforms shipping Embedded ERP at scale.",
    features: [
      "Everything in Growth",
      "Embedded ERP white-label rollout",
      "Dedicated implementation consultant + TAM",
      "1h, 24/7/365 first response on Sev-0",
      "Custom data residency and DPAs",
    ],
    cta: "Talk to sales",
    accent: false,
  },
];

const SLAS = [
  { sev: "Sev-0", priority: "Urgent", desc: "Critical incident with high business impact", first: "1h, 24/7/365" },
  { sev: "Sev-1", priority: "High", desc: "Major incident with significant business impact", first: "1 business hour" },
  { sev: "Sev-2", priority: "Normal", desc: "Minor incident with low business impact", first: "4 business hours" },
  { sev: "Sev-3", priority: "Low", desc: "Issue or question with limited business impact", first: "4 business hours" },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Plans built for the way fintechs and banks scale."
        subtitle="Pricing scales with your product, distribution, and embedded ERP footprint. Talk to our team for tailored numbers."
      />

      <section className="section">
        <div className="container-page grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={
                t.accent
                  ? "relative rounded-3xl border-2 border-violet-600 bg-white p-8 shadow-card"
                  : "rounded-3xl border border-ink/10 bg-white p-8"
              }
            >
              {t.accent ? (
                <span className="absolute -top-3 left-8 rounded-full bg-violet-600 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                  Most popular
                </span>
              ) : null}
              <h3 className="font-mono text-xl">{t.name}</h3>
              <p className="mt-2 text-sm text-ink-muted">{t.body}</p>
              <div className="mt-6 font-mono text-2xl text-ink">{t.price}</div>
              <ul className="mt-6 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-violet-100 text-violet-700">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={t.accent ? "btn-primary mt-8 w-full" : "btn-secondary mt-8 w-full"}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-end">
            <div>
              <span className="eyebrow">Enterprise support</span>
              <h2 className="h-section mt-5">SLAs your bank&rsquo;s ops team will recognize.</h2>
            </div>
            <p className="lede lg:max-w-xl lg:justify-self-end">
              Every Enterprise plan ships with a dedicated Slack channel into
              Rutter engineering and ticketing integrated for SLA management.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                <tr>
                  <th className="p-4">Severity</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">First response</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10 bg-white text-ink">
                {SLAS.map((s) => (
                  <tr key={s.sev}>
                    <td className="p-4 font-mono font-semibold">{s.sev}</td>
                    <td className="p-4">{s.priority}</td>
                    <td className="p-4 text-ink-muted">{s.desc}</td>
                    <td className="p-4 font-mono text-violet-700">{s.first}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaSection
        title="Tell us what you're building."
        subtitle="We'll come back with a tailored proposal across the unified API, MCP, and embedded ERP layer."
      />
    </>
  );
}

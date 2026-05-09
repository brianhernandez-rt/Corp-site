import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";

export const metadata = {
  title: "Company",
  description:
    "Rutter is infrastructure powering fintech products via API and embedded ERP experiences. Backed by a16z and Y Combinator.",
};

const TEAM = [
  { name: "Peter Zhou", role: "CEO & Founder", bio: "Yale, Meta" },
  { name: "Eric Yu", role: "CTO & Founder", bio: "Yale, Meta" },
  { name: "Bjorn Roche", role: "VP Engineering", bio: "Meta, GIPHY" },
  { name: "Brian Hernandez", role: "VP Revenue", bio: "Amplitude" },
];

const VALUES = [
  {
    title: "Build once, get many",
    body: "One platform across every system of record. Customers ship integrations in weeks, not years.",
  },
  {
    title: "Coverage is more than logos",
    body: "Direct, FDX, and aggregator paths. Listings, partnerships, and certification work, all done.",
  },
  {
    title: "APIs move data. Embedded workflows move operations.",
    body: "Connectivity isn't enough. Modern financial products live where finance teams already work.",
  },
  {
    title: "Operationally credible by default",
    body: "Bank-grade SLAs, dedicated engineering channels, and audit-ready governance.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="Infrastructure for the next generation of financial products."
        subtitle="Rutter is how fintechs and banks ship integrated B2B financial products. We're building the platform layer for the Financial OS."
        tone="dark"
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <span className="eyebrow">Our thesis</span>
            <h2 className="h-section mt-5">
              The Financial OS lives inside systems of record.
            </h2>
          </div>
          <div className="space-y-4 text-ink-muted lg:max-w-2xl">
            <p>
              The first generation of fintech digitized financial access.
              Modern fintech apps gave SMBs faster onboarding, embedded
              finance, and self-serve operations.
            </p>
            <p>
              The next generation is different. Mid-market and enterprise
              finance teams operate from ERP systems like NetSuite, Sage,
              Dynamics, Workday, SAP, and Acumatica. The ERP becomes the
              operational coordination layer for finance: payments, treasury,
              reconciliation, AP/AR, and reporting all flow through it.
            </p>
            <p>
              Rutter is the platform that lets fintechs and banks meet
              customers there. One unified API across every system of record,
              native ERP-embedded experiences, and agent-native execution
              rights. Build once, deploy across every ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "120+", label: "Fintechs and banks" },
              { value: "1M+", label: "Connected businesses" },
              { value: "50+", label: "Supported platforms" },
              { value: "a16z + YC", label: "Backed by" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-ink/10 bg-white p-6">
                <div className="font-mono text-3xl text-ink">{s.value}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-ink-muted">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2 className="h-section mt-5">
                Built by operators who&rsquo;ve shipped at scale.
              </h2>
              <p className="mt-5 text-ink-muted">
                Founded at Yale, with engineering and revenue leadership from
                Meta, GIPHY, and Amplitude.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {TEAM.map((m) => (
                <div key={m.name} className="rounded-2xl border border-ink/10 bg-white p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-violet-800 font-mono text-sm font-semibold text-white">
                    {m.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{m.name}</h3>
                  <div className="text-sm text-violet-700">{m.role}</div>
                  <div className="mt-1 text-sm text-ink-muted">{m.bio}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <div>
              <span className="eyebrow">How we operate</span>
              <h2 className="h-section mt-5">Operationally grounded. Infrastructure-aware.</h2>
            </div>
            <p className="lede lg:max-w-xl lg:justify-self-end">
              The way we build the product is the way we work with customers.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-ink/10 bg-white p-6">
                <h3 className="text-base font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Build the next generation of financial products with us."
        subtitle="Talk to our team about a partnership across the platform."
      />
    </>
  );
}

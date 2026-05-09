import Link from "next/link";
import { LogoCloud } from "@/components/LogoCloud";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <FinancialOS />
      <PlatformStack />
      <Pillars />
      <Coverage />
      <Proof />
      <CtaSection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-rutter-hero text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-page relative grid gap-16 py-24 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <span className="eyebrow-dark">Build the Financial OS</span>
          <h1 className="h-display mt-6 max-w-2xl text-white">
            The Unified API for integrated B2B financial products.
          </h1>
          <p className="lede mt-6 max-w-xl text-white/75">
            Rutter is how fintechs and banks ship integrated financial products.
            One platform for unified API, MCP, and embedded application layer,
            across every system of record.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-light">Talk to sales</Link>
            <Link
              href="https://docs.rutter.example.com"
              className="btn-outline-light"
            >
              Read the docs
            </Link>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 text-white/80">
            <Stat value="120+" label="fintechs and banks" />
            <Stat value="1M+" label="connected businesses" />
            <Stat value="2.5 wks" label="avg. embedded ERP go-live" />
          </dl>
        </div>
        <div className="relative">
          <div className="absolute inset-0 -z-0 rounded-3xl bg-white/5" />
          <CodePanel />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-mono text-2xl font-medium text-white sm:text-3xl">
        {value}
      </dt>
      <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-white/60">
        {label}
      </dd>
    </div>
  );
}

function CodePanel() {
  return (
    <div className="relative rounded-2xl border border-white/15 bg-[#150a3a]/80 p-1 shadow-ring backdrop-blur">
      <div className="flex items-center justify-between rounded-t-xl border-b border-white/10 px-4 py-2.5 text-xs text-white/55">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <span className="font-mono">POST /v1/invoices</span>
        <span className="font-mono text-violet-300">200 OK</span>
      </div>
      <pre className="overflow-x-auto rounded-b-xl px-5 py-5 font-mono text-[12.5px] leading-6 text-white/85">
{`// Same call. NetSuite, QuickBooks, Xero, Sage Intacct.
const invoice = await rutter.invoices.create({
  connection_id: "conn_3f2a…",
  customer_id:   "cus_91b7…",
  due_date:      "2026-06-01",
  line_items: [
    { item_id: "itm_widget_v1", quantity: 12, unit_amount: 4900 }
  ],
  memo: "May services"
});

invoice.status        // "open"
invoice.platform      // "quickbooks_online"
invoice.url           // direct deep link into the customer's ERP`}
      </pre>
    </div>
  );
}

function FinancialOS() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">The Financial OS</span>
          <h2 className="h-section mt-5">
            The best digital banking products aren&apos;t standalone apps.
            They&apos;re integrated financial platforms.
          </h2>
          <p className="lede mt-5">
            Rutter unifies data and execution across every system of record a
            business runs on, so you can build banking, lending, and financial
            automation products that live where finance teams actually work.
          </p>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <ProductGroup
            title="Data-powered products"
            subtitle="Powered by reading across systems"
            items={[
              "Banking", "Instant Payouts", "Lending",
              "Forecasting & Analytics", "Supplier Enablement", "Tax calculations",
            ]}
          />
          <ProductGroup
            title="Execution-powered products"
            subtitle="Powered by reading and writing across systems"
            items={[
              "Expense Management", "Payroll", "Bill Pay",
              "Bank Feeds / Reconciliation", "Invoicing", "Cross-border payments & FX",
            ]}
          />
        </div>
        <div className="mt-4 rounded-2xl bg-violet-600 px-6 py-5 text-center font-mono text-sm font-medium uppercase tracking-[0.18em] text-white">
          Built on the systems of record businesses already use
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { name: "Accounting", icon: "data" },
            { name: "ERP", icon: "building" },
            { name: "Payments", icon: "card" },
            { name: "Commerce", icon: "cart" },
            { name: "Banking", icon: "scale" },
            { name: "HRIS", icon: "people" },
          ].map((s) => (
            <div
              key={s.name}
              className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-100 text-violet-700">
                <Icon name={s.icon as never} className="h-4 w-4" />
              </span>
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGroup({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-6">
      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
        {title}
      </div>
      <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {items.map((it) => (
          <div
            key={it}
            className="rounded-lg border border-violet-200/70 bg-white px-3 py-2.5 text-sm font-medium text-ink"
          >
            {it}
          </div>
        ))}
      </div>
    </div>
  );
}

function PlatformStack() {
  return (
    <section className="section bg-cream">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-end">
          <div>
            <span className="eyebrow">Platform</span>
            <h2 className="h-section mt-5">
              Rutter is how you build the Financial OS.
            </h2>
            <p className="lede mt-5">
              One platform across every system of record. Unified API, MCP, and
              embedded application layer, on infrastructure built for scale.
            </p>
          </div>
          <div className="text-sm text-ink-muted lg:max-w-md lg:justify-self-end">
            Four layers, one platform: where your product lives, how apps and
            agents connect, what makes it reliable, and the systems of record
            underneath.
          </div>
        </div>

        <div className="mt-12 space-y-3">
          <Layer
            label="Product layer"
            sublabel="Where your product lives"
            cells={[
              {
                tag: "Inside systems of record",
                title: "Embedded ERP",
                desc: "Native experiences inside NetSuite, Sage, Workday, and more.",
              },
              {
                tag: "Outside systems of record",
                title: "Embedded Digital",
                desc: "Standalone UI you control and brand, powered by Rutter.",
              },
            ]}
          />
          <Layer
            label="Data & execution layer"
            sublabel="How apps and agents connect"
            cells={[
              {
                tag: "For applications",
                title: "Unified API",
                desc: "One schema across every system of record.",
                accent: true,
              },
              {
                tag: "For AI & automation",
                title: "Agent Protocols",
                desc: "MCP · ACP · UCP · CLI. Native access for agents and workflows.",
                accent: true,
              },
            ]}
          />
          <InfrastructureLayer />
          <SystemsOfRecord />
        </div>
      </div>
    </section>
  );
}

function Layer({
  label,
  sublabel,
  cells,
}: {
  label: string;
  sublabel: string;
  cells: { tag: string; title: string; desc: string; accent?: boolean }[];
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-ink/10 bg-white p-5 lg:grid-cols-[1fr_3fr]">
      <div className="flex flex-col justify-center">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          {label}
        </div>
        <div className="mt-1 text-sm text-ink-muted">{sublabel}</div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {cells.map((c) => (
          <div
            key={c.title}
            className={
              c.accent
                ? "rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 p-5 text-white"
                : "rounded-xl border border-violet-200 bg-violet-50/60 p-5"
            }
          >
            <div
              className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                c.accent ? "text-violet-200" : "text-violet-700"
              }`}
            >
              {c.tag}
            </div>
            <div className={`mt-1 font-mono text-lg ${c.accent ? "text-white" : "text-ink"}`}>
              {c.title}
            </div>
            <p
              className={`mt-1 text-sm ${
                c.accent ? "text-white/75" : "text-ink-muted"
              }`}
            >
              {c.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfrastructureLayer() {
  const items = [
    { name: "Authentication", icon: "lock" },
    { name: "Data Normalization", icon: "data" },
    { name: "Reliability", icon: "refresh" },
    { name: "Security", icon: "shield" },
    { name: "Governance", icon: "people" },
  ];
  return (
    <div className="grid gap-3 rounded-2xl border border-ink/10 bg-white p-5 lg:grid-cols-[1fr_3fr]">
      <div className="flex flex-col justify-center">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          Infrastructure layer
        </div>
        <div className="mt-1 text-sm text-ink-muted">What makes it work at scale</div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((i) => (
          <div
            key={i.name}
            className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream px-3 py-3 text-sm font-medium text-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-violet-700">
              <Icon name={i.icon as never} className="h-4 w-4" />
            </span>
            {i.name}
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemsOfRecord() {
  const items = [
    { name: "Accounting", icon: "data" },
    { name: "ERP", icon: "building" },
    { name: "Payments", icon: "card" },
    { name: "Commerce", icon: "cart" },
    { name: "Banking", icon: "scale" },
    { name: "HRIS", icon: "people" },
  ];
  return (
    <div className="grid gap-3 rounded-2xl border border-ink/10 bg-white p-5 lg:grid-cols-[1fr_3fr]">
      <div className="flex flex-col justify-center">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          Systems of record
        </div>
        <div className="mt-1 text-sm text-ink-muted">
          Across every system your customers use
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((i) => (
          <div
            key={i.name}
            className="flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 py-3 text-sm font-semibold text-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-violet-700">
              <Icon name={i.icon as never} className="h-4 w-4" />
            </span>
            {i.name}
          </div>
        ))}
      </div>
    </div>
  );
}

function Pillars() {
  const pillars = [
    {
      icon: "code",
      eyebrow: "For applications",
      title: "Unified API",
      body: "One schema across NetSuite, QuickBooks, Xero, Sage Intacct, Microsoft Dynamics, Workday, Acumatica, SAP, and more. Read, write, update, and delete across accounting, ERP, payments, commerce, and banking.",
      href: "/platform/unified-api",
    },
    {
      icon: "spark",
      eyebrow: "For AI & automation",
      title: "Agent Protocols (MCP)",
      body: "Native access for agents and workflows over MCP, ACP, UCP, and CLI. Let your AI understand cash positions, predict pay-late risk, log expenses, and reconcile across systems.",
      href: "/platform/mcp",
    },
    {
      icon: "building",
      eyebrow: "Inside systems of record",
      title: "Embedded ERP",
      body: "Run your product natively inside your customers' ERP workflows. No iframes, no redirects. White-labeled deployment frameworks across every major ERP ecosystem.",
      href: "/platform/embedded-erp",
    },
    {
      icon: "panel",
      eyebrow: "Outside systems of record",
      title: "Embedded Digital",
      body: "Ship a standalone UI you control and brand. Rutter Link handles authentication, data governance, and observability across every connected system.",
      href: "/platform",
    },
  ];
  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-end">
          <div>
            <span className="eyebrow">Four pillars, one platform</span>
            <h2 className="h-section mt-5">
              Build once. Deploy across every system of record.
            </h2>
          </div>
          <p className="lede lg:max-w-xl lg:justify-self-end">
            The same platform powers banking, lending, and financial automation
            products at fintechs and banks moving from connected to integrated.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pillars.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group rounded-2xl border border-ink/10 bg-white p-7 transition hover:border-violet-300 hover:shadow-card"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-700">
                <Icon name={p.icon as never} className="h-5 w-5" />
              </span>
              <div className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                {p.eyebrow}
              </div>
              <h3 className="h-card mt-1 text-xl">{p.title}</h3>
              <p className="mt-3 text-ink-muted">{p.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet-700 group-hover:gap-2 transition-all">
                Learn more <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coverage() {
  const groups = [
    {
      title: "Accounting & ERP",
      items: [
        "NetSuite", "QuickBooks Online", "QuickBooks Desktop",
        "Xero", "Sage Intacct", "Sage Business Cloud",
        "Microsoft Dynamics 365 BC", "Microsoft Dynamics 365 F&O",
        "Workday", "Acumatica", "SAP S/4HANA", "Zoho Books",
      ],
    },
    {
      title: "Commerce & marketplaces",
      items: [
        "Shopify", "WooCommerce", "BigCommerce", "Squarespace",
        "Magento", "Wix", "Amazon", "eBay", "Etsy", "Walmart",
      ],
    },
    {
      title: "Payments",
      items: ["Stripe", "Square", "PayPal"],
    },
  ];
  return (
    <section className="section bg-cream">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <span className="eyebrow">Extensive coverage</span>
            <h2 className="h-section mt-5">
              Market-leading read/write coverage.
            </h2>
            <p className="lede mt-5">
              Coverage is more than supported logos. Rutter delivers data and
              execution through direct integrations, partnerships, and
              aggregator-supported connectivity, so your customers reach their
              ERPs regardless of which path they rely on.
            </p>
            <Link
              href="/coverage"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-violet-700"
            >
              Browse the full coverage list <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="grid gap-4">
            {groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-ink/10 bg-white p-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                  {g.title}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-full border border-ink/10 bg-cream px-3 py-1 text-xs font-medium text-ink"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
          <div className="rounded-3xl bg-rutter-hero p-10 text-white">
            <span className="eyebrow-dark">Proof point</span>
            <p className="mt-6 font-mono text-3xl leading-tight sm:text-4xl">
              Rutter helped Erebor deploy bank feeds across QuickBooks Online,
              NetSuite, Xero, and Sage in approximately
              <span className="text-gradient"> 2.5 weeks.</span>
            </p>
            <p className="mt-6 max-w-md text-white/70">
              Weeks, not years. The ecosystem work, listings, partnerships, and
              FDX support were already done. Erebor built against Rutter and
              inherited the coverage.
            </p>
            <Link
              href="/solutions/bank-feeds"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-violet-200"
            >
              Read about Rutter Bank Feeds <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="grid gap-5">
            <Quote
              body="APIs move data. ERP-native workflows move operations. Rutter is the only platform that does both."
              attribution="Head of Embedded Finance"
              org="Top 10 commercial bank"
            />
            <div className="rounded-3xl border border-ink/10 bg-cream p-8">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                Why teams move to Rutter
              </div>
              <ul className="mt-5 space-y-3 text-sm text-ink">
                {[
                  "Build once, get many across the major ERPs",
                  "Coverage including direct, FDX, and aggregator paths",
                  "Read/write parity across accounting, ERP, commerce, payments",
                  "Embedded ERP rendered natively in the customer's UI",
                  "Enterprise SLAs with 1h, 24/7/365 first response on Sev-0",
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
        </div>
      </div>
    </section>
  );
}

function Quote({
  body,
  attribution,
  org,
}: {
  body: string;
  attribution: string;
  org: string;
}) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-8">
      <p className="font-mono text-xl leading-snug text-ink">&ldquo;{body}&rdquo;</p>
      <div className="mt-5 text-sm text-ink-muted">
        <span className="font-medium text-ink">{attribution}</span> · {org}
      </div>
    </div>
  );
}

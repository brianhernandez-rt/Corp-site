import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";

export const metadata = {
  title: "Coverage",
  description:
    "Market-leading read/write coverage across accounting, ERP, commerce, marketplaces, and payments.",
};

const GROUPS: { title: string; subtitle?: string; items: string[] }[] = [
  {
    title: "Accounting & ERP — Read/Write",
    subtitle: "Unified API",
    items: [
      "Acumatica",
      "Exact",
      "FreeAgent",
      "FreshBooks",
      "KashFlow",
      "Microsoft Dynamics 365 BC",
      "Microsoft Dynamics 365 F&O",
      "Money Bird",
      "NetSuite",
      "QuickBooks Desktop",
      "QuickBooks Online",
      "Sage 50",
      "Sage 100",
      "Sage 200 (UK)",
      "Sage 300",
      "Sage Business Cloud",
      "Sage Intacct",
      "SAP S/4HANA",
      "Workday",
      "Xero",
      "Zoho Books",
    ],
  },
  {
    title: "Embedded ERP",
    subtitle: "Native white-labeled experiences",
    items: [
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
    ],
  },
  {
    title: "Commerce platforms",
    items: [
      "Shopify",
      "WooCommerce",
      "BigCommerce",
      "Squarespace",
      "Magento",
      "Wix",
      "PrestaShop",
      "Shoper",
      "Shopee",
      "Shoplazza",
      "Alibaba",
      "Clover",
      "Gumroad",
    ],
  },
  {
    title: "Marketplaces",
    items: ["eBay", "Etsy", "Amazon", "Lazada", "Mercado Libre", "Walmart"],
  },
  {
    title: "Payment processors",
    items: ["Stripe", "Square", "PayPal"],
  },
  {
    title: "Supplier enablement — Enterprise",
    items: [
      "SAP S/4HANA",
      "Oracle E-Business Suite (EBS)",
      "Oracle Fusion",
      "Microsoft Dynamics 365 F&O",
      "JD Edwards EnterpriseOne",
      "Workday",
      "Infor Financials & Supply Management",
    ],
  },
  {
    title: "Supplier enablement — Midmarket",
    items: [
      "NetSuite",
      "Sage Intacct",
      "Microsoft Dynamics 365 BC",
      "Acumatica",
      "Infor M3",
      "Epicor (Eclipse, P21)",
    ],
  },
];

export default function CoveragePage() {
  return (
    <>
      <PageHeader
        eyebrow="Coverage"
        title="Market-leading read/write coverage."
        subtitle="Coverage is more than supported logos. Rutter delivers data and execution through direct integrations, partnerships, and aggregator-supported connectivity."
      />
      <section className="section">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {GROUPS.map((g) => (
            <div key={g.title} className="rounded-2xl border border-ink/10 bg-white p-7">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
                {g.title}
              </div>
              {g.subtitle ? (
                <div className="mt-1 text-xs text-ink-muted">{g.subtitle}</div>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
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
      </section>
      <CtaSection
        title="Need a provider that isn't on the list?"
        subtitle="Talk to our team. Our coverage roadmap is driven by customer commitments."
      />
    </>
  );
}

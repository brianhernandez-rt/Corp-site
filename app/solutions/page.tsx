import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Solutions",
  description:
    "Banking, lending, AP, AR, bank feeds, FX, payroll, expense, tax. Every workflow Rutter powers.",
};

const SOLUTIONS = [
  {
    id: "bank-feeds",
    icon: "data",
    title: "Bank Feeds",
    body: "Bank-transactions-to-ERP with the listings and partnerships needed to deliver embedded reconciliation. Direct, FDX, and Plaid/Yodlee paths covered.",
    href: "/solutions/bank-feeds",
    featured: true,
  },
  {
    id: "bill-pay",
    icon: "doc",
    title: "Bill Pay (AP)",
    body: "ERP-native payables automation. Create or link AP accounts, vendors, expense accounts, and bills. Full bill payment and credit memo lifecycle.",
  },
  {
    id: "invoicing",
    icon: "doc",
    title: "Invoicing (AR)",
    body: "Receivables sync across accounting systems. Create or link customers, items, invoices, payments, and credit memos.",
  },
  {
    id: "expense",
    icon: "card",
    title: "Expense Management",
    body: "Prepaid and credit card transaction logging. Vendor and expense account linking, attachments, and bank feed sync.",
  },
  {
    id: "lending",
    icon: "scale",
    title: "Lending",
    body: "Underwrite on real-time financials. Read income statements, balance sheets, cash flow, AR aging, and customer base. Write the journal entries when you fund.",
  },
  {
    id: "fx",
    icon: "globe",
    title: "Cross-border & FX",
    body: "Embedded payments and FX inside the customer's ERP. Live rate engines, trade execution, settlement instructions, and GL writeback.",
  },
  {
    id: "payroll",
    icon: "people",
    title: "Payroll",
    body: "FTE and contractor flows. Wage expense and liability accounts, journal entries, and bills. Departments and classes for cost coding.",
  },
  {
    id: "tax",
    icon: "doc",
    title: "Sales Tax Automation",
    body: "Determine sales location and tax position from accounting and commerce data. Customers, revenues, expenses, and tax rates.",
  },
  {
    id: "fpa",
    icon: "chart",
    title: "FP&A, Treasury & Reconciliation",
    body: "Aggregate financial metrics across accounting, payments, and commerce. Cash flow, P&L, payouts, subscriptions, and order data.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Every workflow modern financial products run on."
        subtitle="Banking, lending, AP, AR, bank feeds, FX, payroll, expense, tax. One platform across every system of record."
      />

      <section className="section">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className={
                s.featured
                  ? "rounded-2xl border border-violet-300 bg-violet-50 p-7 md:col-span-2"
                  : "rounded-2xl border border-ink/10 bg-white p-7"
              }
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-600 text-white">
                <Icon name={s.icon as never} className="h-5 w-5" />
              </span>
              <h3 className="h-card mt-5 text-xl">{s.title}</h3>
              <p className="mt-3 text-ink-muted">{s.body}</p>
              {s.href ? (
                <Link
                  href={s.href}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-violet-700"
                >
                  Read deep dive <span aria-hidden>→</span>
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}

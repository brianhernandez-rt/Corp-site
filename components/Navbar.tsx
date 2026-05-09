import Link from "next/link";
import { Logo } from "./Logo";

const platform = [
  { href: "/platform/unified-api", label: "Unified API", desc: "One schema across every system of record" },
  { href: "/platform/mcp", label: "Agent Protocols (MCP)", desc: "Native access for AI and automation" },
  { href: "/platform/embedded-erp", label: "Embedded ERP", desc: "Native experiences inside NetSuite, Sage, Workday" },
  { href: "/platform", label: "Platform overview", desc: "How the layers fit together" },
];

const solutions = [
  { href: "/solutions/bank-feeds", label: "Bank Feeds", desc: "Embedded reconciliation across the major ERPs" },
  { href: "/solutions#bill-pay", label: "Bill Pay (AP)", desc: "ERP-native payables automation" },
  { href: "/solutions#invoicing", label: "Invoicing (AR)", desc: "Receivables sync across accounting systems" },
  { href: "/solutions#lending", label: "Lending", desc: "Underwriting on real-time financial data" },
  { href: "/solutions#fx", label: "Cross-border & FX", desc: "Embedded payments and FX inside the ERP" },
  { href: "/solutions", label: "All solutions", desc: "Every workflow Rutter powers" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-white/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-ink/80 lg:flex">
            <NavMenu label="Platform" items={platform} />
            <NavMenu label="Solutions" items={solutions} wide />
            <Link href="/coverage" className="hover:text-ink">Coverage</Link>
            <Link href="/customers" className="hover:text-ink">Customers</Link>
            <Link href="/pricing" className="hover:text-ink">Pricing</Link>
            <Link href="/about" className="hover:text-ink">Company</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Link href="https://docs.rutter.example.com" className="btn-ghost hidden text-sm sm:inline-flex">
            Docs
          </Link>
          <Link href="/contact" className="btn-primary">
            Talk to sales
          </Link>
        </div>
      </div>
    </header>
  );
}

function NavMenu({
  label,
  items,
  wide = false,
}: {
  label: string;
  items: { href: string; label: string; desc: string }[];
  wide?: boolean;
}) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 hover:text-ink">
        {label}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
        <div
          className={`rounded-2xl border border-ink/10 bg-white p-2 shadow-card ${wide ? "w-[520px] grid grid-cols-2 gap-1" : "w-80"}`}
        >
          {items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="block rounded-xl p-3 hover:bg-violet-50"
            >
              <div className="text-sm font-medium text-ink">{item.label}</div>
              <div className="text-xs text-ink-muted">{item.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

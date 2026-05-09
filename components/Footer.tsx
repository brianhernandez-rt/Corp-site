import Link from "next/link";
import { Logo } from "./Logo";

const sections = [
  {
    title: "Platform",
    links: [
      { href: "/platform", label: "Overview" },
      { href: "/platform/unified-api", label: "Unified API" },
      { href: "/platform/mcp", label: "Agent Protocols (MCP)" },
      { href: "/platform/embedded-erp", label: "Embedded ERP" },
      { href: "/coverage", label: "Coverage" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions/bank-feeds", label: "Bank Feeds" },
      { href: "/solutions#bill-pay", label: "Bill Pay (AP)" },
      { href: "/solutions#invoicing", label: "Invoicing (AR)" },
      { href: "/solutions#lending", label: "Lending" },
      { href: "/solutions#fx", label: "Cross-border & FX" },
      { href: "/solutions", label: "All solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/customers", label: "Customers" },
      { href: "/pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
      { href: "#", label: "Careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "https://docs.rutter.example.com", label: "Documentation" },
      { href: "#", label: "Changelog" },
      { href: "#", label: "Status" },
      { href: "#", label: "Security & Trust" },
      { href: "#", label: "Blog" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-cream">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-ink-muted">
              The Unified API for integrated B2B financial products. Build the
              Financial OS for modern businesses, across every system of record.
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs text-ink-muted">
              <span className="font-mono uppercase tracking-[0.18em]">Backed by</span>
              <span className="font-medium text-ink">a16z</span>
              <span className="opacity-30">·</span>
              <span className="font-medium text-ink">Y Combinator</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {sections.map((s) => (
              <div key={s.title}>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                  {s.title}
                </div>
                <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                  {s.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-8 text-sm text-ink-muted sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Rutter, Inc. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-ink">Privacy</Link>
            <Link href="#" className="hover:text-ink">Terms</Link>
            <Link href="#" className="hover:text-ink">Trust</Link>
            <Link href="#" className="hover:text-ink">SOC 2</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

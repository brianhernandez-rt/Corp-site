import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Platform",
  description:
    "One platform for unified API, MCP, and embedded application layer. Across every system of record.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        eyebrow="Platform"
        title="Rutter is how you build the Financial OS."
        subtitle="Unified API, MCP, and embedded application layer. One platform across every system of record."
        tone="dark"
      />

      <section className="section">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "code", title: "Unified API", body: "Read/write across accounting, ERP, payments, commerce, and banking. One schema, every provider.", href: "/platform/unified-api" },
            { icon: "spark", title: "Agent Protocols", body: "MCP, ACP, UCP, and CLI access. Native execution rights for AI and automation.", href: "/platform/mcp" },
            { icon: "building", title: "Embedded ERP", body: "Native UI inside NetSuite, Sage, Workday, Dynamics, and more. White-labeled.", href: "/platform/embedded-erp" },
            { icon: "panel", title: "Embedded Digital", body: "Standalone UI you control and brand. Rutter Link handles auth and governance.", href: "/platform" },
          ].map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-violet-300 hover:shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700">
                <Icon name={p.icon as never} className="h-5 w-5" />
              </span>
              <h3 className="h-card mt-5 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{p.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet-700 group-hover:gap-2 transition-all">
                Learn more <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Infrastructure layer</span>
            <h2 className="h-section mt-5">What makes it work at scale.</h2>
            <p className="lede mt-5">
              The unification layer normalizes every provider into a single
              interface. Underneath, the infrastructure is built for the
              reliability and governance that financial institutions require.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "lock", title: "Authentication", body: "Rutter Link handles secure connection auth and credential lifecycle across every provider." },
              { icon: "data", title: "Data normalization", body: "One canonical schema across heterogeneous systems. Build once, render anywhere." },
              { icon: "refresh", title: "Reliability", body: "Resilient sync, retry, and rate-limit orchestration with full observability." },
              { icon: "shield", title: "Security", body: "SOC 2, granular RBAC, and customer-controlled data residency on enterprise plans." },
              { icon: "people", title: "Governance", body: "Per-connection scoping, audit logs, and approval workflows for regulated deployments." },
              { icon: "link", title: "API passthrough", body: "Drop into the underlying provider when you need fields outside the unified schema." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-ink/10 bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700">
                  <Icon name={c.icon as never} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="One platform. Every system of record."
        subtitle="Talk to our team about how the layers fit together for your product."
      />
    </>
  );
}

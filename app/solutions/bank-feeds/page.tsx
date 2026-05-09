import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Bank Feeds",
  description:
    "Bank-transactions-to-ERP with the ecosystem listings and partnerships needed to deliver embedded reconciliation. Direct, FDX, and aggregator paths covered.",
};

export default function BankFeedsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bank Feeds"
        title="Embedded reconciliation across the major ERPs."
        subtitle="Rutter Bank Feeds is the buy-side answer for banks and fintechs delivering embedded reconciliation. Bank-transactions-to-ERP, with the ecosystem work already done."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <span className="eyebrow">Why this matters</span>
            <h2 className="h-section mt-5">
              Bank feeds became baseline infrastructure faster than most teams expected.
            </h2>
            <div className="prose mt-5 max-w-none text-ink-muted">
              <p>
                Every bank and fintech eventually arrives at the same
                requirement. Their customers&rsquo; bank transactions need to
                land inside the ERP and accounting systems where finance teams
                already work, so those teams can reconcile their books without
                leaving the bank or fintech&rsquo;s product. That experience is
                what the industry now calls <strong>embedded reconciliation</strong>,
                and it depends on bank feeds infrastructure underneath.
              </p>
              <p>
                Banks and fintechs that can&rsquo;t deliver it lose deals to
                competitors who can.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-violet-200 bg-violet-50 p-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-700">
              The terminology
            </div>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-ink">Bank feeds</dt>
                <dd className="mt-1 text-ink-muted">
                  Source-side framing. Bank transactions flowing into the
                  accounting system.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">ERP transaction sync</dt>
                <dd className="mt-1 text-ink-muted">
                  Destination-side framing. Data landing inside the ERP.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Embedded reconciliation</dt>
                <dd className="mt-1 text-ink-muted">
                  The use case. A finance team reconciling inside the bank or
                  fintech&rsquo;s product, without leaving the workflow.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Two paths to the ERP</span>
            <h2 className="h-section mt-5">
              Bank feeds is an ecosystem problem, not an API problem.
            </h2>
            <p className="lede mt-5">
              Delivering bank feeds at scale means delivering data to the ERP
              through two different paths. Both require their own approvals,
              technical work, and ongoing maintenance.
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Path
              tag="Path 1"
              title="Direct integration with the ERP"
              body="Rutter pushes data to the ERP, or the ERP pulls from Rutter via FDX. Used by NetSuite, Xero, and Sage."
              targets={["NetSuite", "Xero", "Sage"]}
            />
            <Path
              tag="Path 2"
              title="Integration via Plaid or Yodlee"
              body="Rutter delivers to Plaid or Yodlee, and the ERP's bank feed module ingests from there. Used by QuickBooks Online and most long-tail ERPs."
              targets={["QuickBooks Online", "Long-tail ERPs"]}
              accent
            />
          </div>
          <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 text-sm text-ink-muted">
            <strong className="text-ink">Why the two-path model matters.</strong>{" "}
            Direct integrations require getting listed and approved as a data
            source by each ERP. Plaid and Yodlee paths require being a
            recognized data source inside those networks. Neither is a one-time
            API project. Both are multi-year ecosystem efforts that compound
            across direct integrations, aggregator partnerships, and ongoing
            certification work as each ERP updates its requirements. Rutter
            Bank Feeds ships with that coverage already in place.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="rounded-3xl bg-rutter-hero p-10 text-white sm:p-14">
            <span className="eyebrow-dark">Proof point</span>
            <p className="mt-6 font-mono text-3xl leading-tight sm:text-5xl">
              Rutter helped Erebor deploy bank feeds across QuickBooks Online,
              NetSuite, Xero, and Sage in
              <span className="text-gradient"> ~2.5 weeks.</span>
            </p>
            <p className="mt-6 max-w-2xl text-white/75">
              That speed reflects the fact that the ecosystem work, listings,
              partnerships, and FDX support, was already done. Erebor built
              against Rutter&rsquo;s bank feed API and inherited the coverage.
              Weeks, not years.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: "ERPs covered", value: "4" },
                { label: "Time to production", value: "~2.5 wks" },
                { label: "Engineering FTEs on Erebor side", value: "Lean team" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/15 bg-white/5 p-5"
                >
                  <div className="font-mono text-2xl text-white">{s.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">Buy versus build</span>
              <h2 className="h-section mt-5">
                Bank feeds infrastructure is a buy decision now.
              </h2>
              <p className="mt-5 text-ink-muted">
                Five years ago, building bank feeds in-house was a defensible
                choice. Today the calculus has changed. Embedded reconciliation
                is an expected feature, not a differentiator, which means the
                goal of bank feeds infrastructure is parity, not advantage.
              </p>
              <p className="mt-3 text-ink-muted">
                The banks and fintechs winning embedded reconciliation deals
                are the ones who treated bank feeds as buy-versus-build and
                chose buy, redirecting their engineering capacity toward the
                parts of their product that actually differentiate them.
              </p>
            </div>
            <ul className="grid gap-3">
              {[
                "Listings across NetSuite, Xero, and Sage",
                "FDX support with ongoing certification",
                "Integrated with Plaid and Yodlee as a data source",
                "QuickBooks Online and long-tail ERP coverage",
                "Connection lifecycle, monitoring, and reconnection flows",
              ].map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 rounded-xl border border-ink/10 bg-white p-4 text-sm"
                >
                  <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-violet-600 text-white">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection
        title="Ship embedded reconciliation in weeks."
        subtitle="Talk to our team about a Rutter Bank Feeds rollout for your product."
      />
    </>
  );
}

function Path({
  tag,
  title,
  body,
  targets,
  accent = false,
}: {
  tag: string;
  title: string;
  body: string;
  targets: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "rounded-2xl bg-gradient-to-br from-violet-700 to-violet-950 p-7 text-white"
          : "rounded-2xl border border-ink/10 bg-white p-7"
      }
    >
      <div
        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
          accent ? "text-violet-200" : "text-violet-700"
        }`}
      >
        {tag}
      </div>
      <h3 className={`mt-2 text-xl font-semibold ${accent ? "text-white" : "text-ink"}`}>
        {title}
      </h3>
      <p className={`mt-3 ${accent ? "text-white/75" : "text-ink-muted"}`}>{body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {targets.map((t) => (
          <span
            key={t}
            className={
              accent
                ? "rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium"
                : "rounded-full border border-ink/10 bg-cream px-3 py-1 text-xs font-medium text-ink"
            }
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

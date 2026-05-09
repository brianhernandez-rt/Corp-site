import Link from "next/link";

type Props = {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaSection({
  title = "Ship integrated financial products in weeks, not years.",
  subtitle = "Talk to our team for a tailored walkthrough across the unified API, MCP, and embedded ERP layer.",
  primaryLabel = "Talk to sales",
  primaryHref = "/contact",
  secondaryLabel = "Read the docs",
  secondaryHref = "https://docs.rutter.example.com",
}: Props) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-rutter-hero px-8 py-16 text-white sm:px-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-center">
            <div>
              <span className="eyebrow-dark">Build the Financial OS</span>
              <h2 className="h-section mt-4 text-white">{title}</h2>
              <p className="mt-4 max-w-2xl text-white/75">{subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href={primaryHref} className="btn-light">{primaryLabel}</Link>
              <Link href={secondaryHref} className="btn-outline-light">{secondaryLabel}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

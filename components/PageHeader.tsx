type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
};

export function PageHeader({ eyebrow, title, subtitle, tone = "light" }: Props) {
  if (tone === "dark") {
    return (
      <section className="relative overflow-hidden bg-rutter-hero py-24 text-white sm:py-28">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-page relative">
          {eyebrow ? <span className="eyebrow-dark">{eyebrow}</span> : null}
          <h1 className="h-display mt-6 max-w-4xl text-white">{title}</h1>
          {subtitle ? (
            <p className="mt-6 max-w-2xl text-lg text-white/75">{subtitle}</p>
          ) : null}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden bg-rutter-soft py-20 sm:py-24">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page relative">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1 className="h-display mt-6 max-w-4xl">{title}</h1>
        {subtitle ? (
          <p className="mt-6 max-w-2xl lede">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}

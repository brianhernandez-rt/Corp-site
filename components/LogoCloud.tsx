type Props = {
  heading?: string;
  tone?: "light" | "dark";
  logos?: string[];
};

const defaultLogos = [
  "Mercury",
  "Capital One",
  "Airwallex",
  "Payoneer",
  "PayPal",
  "Parafin",
  "Bench",
  "Aspire",
];

export function LogoCloud({
  heading = "Trusted by leading fintechs and banks",
  tone = "light",
  logos = defaultLogos,
}: Props) {
  const wrapper =
    tone === "dark"
      ? "border-y border-white/10 bg-ink py-14"
      : "border-y border-ink/5 bg-cream py-14";
  const headingClass =
    tone === "dark" ? "text-violet-200" : "text-violet-700";
  const logoClass =
    tone === "dark"
      ? "text-white/55"
      : "text-ink/55";
  return (
    <section className={wrapper}>
      <div className="container-page">
        <div className={`text-center font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${headingClass}`}>
          {heading}
        </div>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-10 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
          {logos.map((name) => (
            <div
              key={name}
              className={`text-center text-base font-semibold tracking-tight ${logoClass}`}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

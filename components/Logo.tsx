import Link from "next/link";

type Props = { className?: string; tone?: "dark" | "light" };

export function Logo({ className = "", tone = "dark" }: Props) {
  const text = tone === "light" ? "text-white" : "text-ink";
  const mark = tone === "light" ? "text-white" : "text-ink";
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="Rutter home">
      <span aria-hidden="true" className={`grid h-7 w-7 place-items-center ${mark}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 7a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-1.5" />
          <path d="M15 17a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3h1.5" />
        </svg>
      </span>
      <span className={`font-mono text-[15px] font-semibold uppercase tracking-[0.22em] ${text}`}>
        Rutter
      </span>
    </Link>
  );
}

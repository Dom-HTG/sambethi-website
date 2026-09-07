/**
 * Sambethi logo system.
 *
 * The mark is "the room laid for the occasion": a hairline arch (the room,
 * or the pavilion raised for a celebration) over a laid table, with the
 * bronze dot of the wordmark standing as the centerpiece. One idea, three
 * strokes — it reads at 16px and at 200px.
 */
export function LogoMark({ className = "", mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className={className}>
      <path d="M10 30V16a14 14 0 0 1 28 0v14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M5 38.5h38" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="34.3" r="3.2" fill={mono ? "currentColor" : "var(--color-bronze)"} />
    </svg>
  );
}

export function Wordmark({
  onDark = false,
  size = "md",
  className = "",
}: {
  onDark?: boolean;
  size?: "md" | "lg";
  className?: string;
}) {
  const sizes = { md: "text-[2rem] md:text-[3.1rem]", lg: "text-[1.9rem]" }[size];
  return (
    <span
      className={`serif font-normal tracking-[-0.01em] ${onDark ? "text-bone" : "text-ink"} ${sizes} ${className}`}
    >
      Sambethi<span className="text-clay">.</span>
    </span>
  );
}
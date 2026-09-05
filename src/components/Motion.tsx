import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/** Fades content up once as it enters the viewport. Respects reduced motion. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/** Endless word band. Two identical copies animate -50% for a seamless loop. */
export function Marquee({
  items,
  className = "",
  itemClassName = "",
  onDark = false,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  onDark?: boolean;
}) {
  const text = onDark ? "text-bone/60" : "text-ink/45";
  const copy = (
    <div className="flex items-center">
      {items.map((item, i) => (
        <span key={item} className={`flex shrink-0 items-center ${itemClassName || ""}`}>
          <span className={`px-7 text-[11px] font-medium uppercase tracking-[0.28em] md:px-10 ${text}`}>{item}</span>
          <span aria-hidden className={i % 2 ? "text-clay/70" : "text-bronze/70"}>
            ·
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track">
        {copy}
        <div aria-hidden className="flex">
          {copy}
        </div>
      </div>
    </div>
  );
}

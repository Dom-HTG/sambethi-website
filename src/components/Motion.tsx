import { useCallback, useEffect, useRef } from "react";
import type { ReactNode } from "react";

export type RevealVariant = "up" | "scale" | "blur" | "mask";

/** Fades content up once as it enters the viewport. Respects reduced motion. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const attach = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);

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

  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;

  if (variant === "mask") {
    return (
      <span ref={attach} className={`reveal-mask ${className}`}>
        <span className="reveal-mask-inner" style={style}>
          {children}
        </span>
      </span>
    );
  }

  return (
    <div ref={attach} data-reveal={variant} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

/** Endless word band. Two identical copies animate -50% for a seamless loop.
 *  Pauses on hover; edges are masked to fade. */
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
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track">
        {copy}
        <div aria-hidden className="flex">
          {copy}
        </div>
      </div>
    </div>
  );
}

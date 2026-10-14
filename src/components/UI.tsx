import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { site } from "../content/site";
import { LogoMark } from "./Logo";
import { Reveal } from "./Motion";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "", tone = "warm" }: { children: ReactNode; className?: string; tone?: "warm" | "light" }) {
  const label = tone === "light" ? "text-bone/85" : "text-clay";
  const rule = tone === "light" ? "bg-bone/40" : "bg-clay/60";
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] ${label} ${className}`}>
      <span aria-hidden className={`h-px w-8 ${rule}`} />
      {children}
    </p>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden
      className={className}
    >
      <path d="M3 13 13 3M13 6.5V3H9.5" />
    </svg>
  );
}

type PillProps = {
  to: string;
  children: ReactNode;
  variant?: "dark" | "paper" | "outline";
  size?: "md" | "sm";
  className?: string;
};

/** Rounded pill link — the site's primary button language. */
export function Pill({ to, children, variant = "dark", size = "md", className = "" }: PillProps) {
  const variants = {
    dark: "bg-ink text-paper hover:bg-clay",
    paper: "bg-paper text-ink hover:bg-clay hover:text-paper",
    outline: "border border-ink/25 text-ink hover:bg-ink hover:text-paper hover:border-ink",
  }[variant];
  const sizes = {
    md: "px-7 py-4 text-[12px] gap-3",
    sm: "px-5 py-2.5 text-[11px] gap-2",
  }[size];
  return (
    <Link
      to={to}
      className={`group inline-flex items-center rounded-full font-medium uppercase tracking-[0.2em] transition-[transform,background-color,color,border-color] duration-200 ease-out active:scale-[0.97] ${variants} ${sizes} ${className}`}
    >
      <span>{children}</span>
      <Arrow className="w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/** Small uppercase text link with a hairline underline that draws in on hover. */
export function TextLink({
  to,
  children,
  className = "",
  light = false,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-200 ease-out ${
        light ? "text-bone-muted hover:text-bone" : "text-muted hover:text-ink"
      } ${className}`}
    >
      <span className="link-draw">{children}</span>
      <Arrow className="w-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function PageHead({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pb-14 pt-32 md:pb-20 md:pt-44">
      <Container>
        <Reveal variant="mask">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal variant="mask" delay={90} className="mt-7">
          <h1 className="serif max-w-[16ch] text-[clamp(2.7rem,6vw,5rem)] font-light leading-[1.06] tracking-[-0.015em]">
            {title}
          </h1>
        </Reveal>
        {lead ? (
          <Reveal variant="blur" delay={200} className="mt-8">
            <p className="max-w-xl text-lg leading-relaxed text-muted">{lead}</p>
          </Reveal>
        ) : null}
        {children}
      </Container>
    </header>
  );
}

/** Dark closing band used before the footer on most pages. */
export function CtaBanner({
  title = (
    <>
      Have an occasion <em className="italic">in mind?</em>
    </>
  ),
  sub = "Tell us where you are with it — an idea, a date, or a half-formed plan. We will take it from there.",
}: {
  title?: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-t border-clay/50 bg-espresso text-bone">
      <LogoMark
        mono
        className="pointer-events-none absolute -bottom-12 -right-12 hidden h-80 w-80 opacity-[0.06] lg:block"
      />
      <Container className="relative grid gap-14 py-24 md:grid-cols-12 md:items-end md:py-36">
        <div className="md:col-span-7">
          <Reveal variant="mask">
            <Eyebrow tone="light">Next step</Eyebrow>
          </Reveal>
          <Reveal variant="mask" delay={90} className="mt-7">
            <h2 className="serif text-[clamp(2.4rem,5.5vw,4.6rem)] font-light leading-[1.08] tracking-[-0.015em]">
              {title}
            </h2>
          </Reveal>
          <Reveal variant="blur" delay={200} className="mt-7">
            <p className="max-w-md leading-relaxed text-bone-muted">{sub}</p>
          </Reveal>
        </div>
        <Reveal delay={260} className="md:col-span-4 md:col-start-9">
          <div className="flex flex-col items-start gap-8 md:items-end">
            <Pill to="/contact" variant="paper">
              Start a project
            </Pill>
            <TextLink to={`mailto:${site.email}`} light>
              {site.email}
            </TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

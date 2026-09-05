import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Link } from "react-router-dom";
import { Arrow, Container, CtaBanner, Eyebrow, Pill, TextLink } from "../components/UI";
import { Marquee, Reveal } from "../components/Motion";
import { Frame } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { pic } from "../content/images";
import { projects } from "../content/projects";
import type { Project } from "../content/projects";
import { services } from "../content/services";
import { testimonials } from "../content/testimonials";

const stats = [
  { value: "11", label: "Years of practice" },
  { value: "200+", label: "Occasions composed" },
  { value: "60+", label: "Homes & rooms finished" },
  { value: "14", label: "People in the studio" },
];

const marqueeItems = [
  "Weddings",
  "Gallery dinners",
  "Interiors",
  "Launches",
  "Anniversaries",
  "Retreats",
  "Table styling",
  "Private homes",
];

function Feature({ p, flip = false }: { p: Project; flip?: boolean }) {
  return (
    <article className="grid items-end gap-6 md:grid-cols-12 md:gap-8">
      <Reveal className={flip ? "md:order-2 md:col-span-7 md:col-start-6" : "md:col-span-7"}>
        <Link to={`/work/${p.slug}`} className="group block" tabIndex={-1} aria-hidden>
          <Frame src={p.cover.src} alt={`${p.title} — ${p.cover.caption}`} caption={p.cover.caption} ratio="aspect-[4/3]" zoom />
        </Link>
      </Reveal>
      <div
        className={
          flip
            ? "md:order-1 md:col-span-4 md:col-start-2 md:row-start-1"
            : "md:col-span-4 md:col-start-9"
        }
      >
        <Reveal delay={flip ? 0 : 120}>
          <p className="serif text-6xl font-light text-sand" aria-hidden>
            {p.no}
          </p>
          <h3 className="serif mt-1 text-3xl font-light leading-tight tracking-[-0.01em] md:text-[2.4rem]">
            <Link to={`/work/${p.slug}`} className="transition-colors duration-300 hover:text-bronze-deep">
              {p.title}
            </Link>
          </h3>
          <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-muted">
            {p.subtitle} — {p.year}
          </p>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">{p.blurb}</p>
          <div className="mt-7">
            <TextLink to={`/work/${p.slug}`}>View project</TextLink>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function Home() {
  usePageMeta(
    pageTitle("Event Planning, Styling & Interiors"),
    "Sambethi is a Lagos studio for event planning, event styling, event production and interior decoration."
  );

  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const [lead, ...rest] = testimonials;

  // Hover-peek: a small photo of the discipline follows the cursor over the service list.
  const PEEK_W = 240;
  const PEEK_H = 300;
  const listRef = useRef<HTMLDivElement>(null);
  const [peek, setPeek] = useState({ x: 0, y: 0, i: 0, on: false });
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  function handlePeekMove(e: ReactMouseEvent) {
    const el = listRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left + 28, 0), rect.width - PEEK_W);
    const y = Math.min(Math.max(e.clientY - rect.top - PEEK_H / 2, 0), rect.height - PEEK_H);
    setPeek((p) => ({ ...p, x, y, on: true }));
  }

  return (
    <>
      {/* ————— Hero ————— */}
      <section className="pt-32 md:pt-40">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Event planning · Event styling · Interior decoration — Lagos</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="serif mt-8 text-[clamp(2.9rem,7vw,5.9rem)] font-light leading-[1.04] tracking-[-0.015em]">
                  Occasions composed, rooms that <em className="italic">linger</em>
                  <span className="text-clay">.</span>
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                  Sambethi plans weddings, launches and salons, styles their every detail, and
                  decorates the homes and spaces around them — with calm hands and a clear eye.
                </p>
              </Reveal>
              <Reveal delay={260}>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <Pill to="/contact">Start a project</Pill>
                  <TextLink to="/work">See the work</TextLink>
                </div>
              </Reveal>
              <Reveal delay={340}>
                <dl className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6 text-[10px] uppercase tracking-[0.22em] text-muted">
                  <div className="flex items-baseline gap-2">
                    <dt>Est.</dt>
                    <dd className="serif text-sm normal-case tracking-normal text-ink">2015</dd>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <dt>Studio</dt>
                    <dd className="serif text-sm normal-case tracking-normal text-ink">Lekki, Lagos</dd>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <dt>Also working</dt>
                    <dd className="serif text-sm normal-case tracking-normal text-ink">Accra · London · New York</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
              <div className="relative lg:mb-10">
                <Frame
                  src={pic("sambethi-hero", 1400, 1750)}
                  alt="Reception tablescape styled by Sambethi"
                  caption="A Sambethi tablescape — detail, 2025"
                  ratio="aspect-[3/4]"
                  eager
                />
                <Frame
                  src={pic("sambethi-detail", 1000, 1000)}
                  alt="Close detail of a Sambethi table setting"
                  ratio="aspect-square"
                  className="absolute -top-10 right-0 hidden w-[58%] lg:block"
                />
                <div className="mt-12 hidden items-center gap-4 lg:flex">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-muted">Scroll</span>
                  <span aria-hidden className="scroll-line" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ————— Marquee band ————— */}
      <Marquee items={marqueeItems} className="border-y border-clay/25 bg-clay/[0.07] py-6 md:py-7" />

      {/* ————— Manifesto ————— */}
      <section className="py-24 md:py-36">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <Reveal>
                <Eyebrow>The studio</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <p className="serif mt-8 text-[clamp(1.9rem,3.8vw,3.4rem)] font-light leading-[1.16] tracking-[-0.01em]">
                  A good occasion and a good room ask the same question — how do we want people to{" "}
                  <em className="italic">feel</em>? We answer it in fabric, light, food, sound and
                  silence, until the room speaks for itself.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <p className="serif mt-9 text-base italic text-bronze-deep">
                  Ngozi Sambethi — founder & creative director
                </p>
              </Reveal>
            </div>
            <div className="flex items-end md:col-span-3 md:col-start-10">
              <Reveal delay={140}>
                <p className="leading-relaxed text-muted">
                  Since 2015 we have held weddings and wakes, launches and quiet dinners across
                  Lagos and beyond — and decorated the homes our clients live in between.
                </p>
                <div className="mt-7">
                  <TextLink to="/about">Our story</TextLink>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-28 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="border-t border-clay/30 pt-6">
                  <p className="serif text-5xl font-light tracking-[-0.02em] text-clay md:text-6xl">{s.value}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Services preview ————— */}
      <section className="py-24 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="serif mt-7 max-w-[18ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
                Four disciplines, one <em className="italic">standard of care.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <TextLink to="/services" className="mb-3">
                All services
              </TextLink>
            </Reveal>
          </div>

          <div
            ref={listRef}
            onMouseMove={reduced ? undefined : handlePeekMove}
            onMouseLeave={reduced ? undefined : () => setPeek((p) => ({ ...p, on: false }))}
            className="relative mt-16 border-b border-line md:mt-20"
          >
            <ul>
              {services.map((s, i) => (
                <li key={s.id}>
                  <Reveal delay={(i % 2) * 60}>
                    <Link
                      to={`/services#${s.id}`}
                      onMouseEnter={() => setPeek((p) => ({ ...p, i }))}
                      className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-t border-line py-9 md:py-12"
                    >
                      <span className="col-span-2 text-[11px] tracking-[0.2em] text-clay md:col-span-1">
                        {s.no}
                      </span>
                      <span className="serif col-span-10 text-[clamp(2rem,4vw,3.2rem)] font-light leading-tight tracking-[-0.01em] transition-colors duration-500 group-hover:text-clay md:col-span-5">
                        {s.title}
                      </span>
                      <span className="col-span-12 leading-relaxed text-muted md:col-span-4 md:col-start-8">
                        {s.short}
                      </span>
                      <span className="col-span-12 flex justify-end md:col-span-1 md:col-start-12">
                        <Arrow className="w-4 translate-x-0 text-clay opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:opacity-100" />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>

            {/* Floating hover preview — desktop only, skipped under reduced motion */}
            {!reduced ? (
              <div
                aria-hidden
                className={`pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/5] w-[240px] transition-[transform,opacity] duration-300 ease-out lg:block ${
                  peek.on ? "opacity-100" : "opacity-0"
                }`}
                style={{ transform: `translate(${peek.x}px, ${peek.y}px)` }}
              >
                {services.map((s, i) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                      peek.i === i ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* ————— Selected work ————— */}
      <section className="py-24 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="serif mt-7 text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
                Recent occasions & rooms.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <TextLink to="/work" className="mb-3">
                All projects
              </TextLink>
            </Reveal>
          </div>

          <div className="mt-20 space-y-28 md:mt-28 md:space-y-36">
            {featured.map((p, i) => (
              <Feature key={p.slug} p={p} flip={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Testimonials ————— */}
      <section className="bg-tint py-24 md:py-36">
        <Container>
          <Reveal>
            <Eyebrow>In their words</Eyebrow>
          </Reveal>

          <figure className="mt-12 md:mt-16">
            <Reveal delay={80}>
              <blockquote className="serif max-w-4xl text-[clamp(1.7rem,3.4vw,3rem)] font-light leading-[1.22] tracking-[-0.01em]">
                “{lead.quote}”
              </blockquote>
              <figcaption className="mt-8 text-[11px] uppercase tracking-[0.22em] text-muted">
                {lead.name} — <span className="text-bronze">{lead.role}</span>
              </figcaption>
            </Reveal>
          </figure>

          <div className="mt-16 grid gap-10 border-t border-ink/10 pt-14 md:grid-cols-2 md:gap-16 md:pt-16">
            {rest.map((t, i) => (
              <figure key={t.name} className={i === 1 ? "md:mt-16" : ""}>
                <Reveal delay={i * 100}>
                  <blockquote className="text-lg leading-relaxed text-ink/85">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted">
                    {t.name} — <span className="text-bronze">{t.role}</span>
                  </figcaption>
                </Reveal>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}

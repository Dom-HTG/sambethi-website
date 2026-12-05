import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Link } from "react-router-dom";
import { Arrow, Container, CtaBanner, Eyebrow, Pill, TextLink } from "../components/UI";
import { Marquee, Reveal } from "../components/Motion";
import { Frame, VideoStage, VideoTile } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { gallery } from "../content/gallery";
import { projects } from "../content/projects";
import type { Project } from "../content/projects";
import { services } from "../content/services";
import { testimonials } from "../content/testimonials";
import { videos } from "../content/videos";

const stats = [
  { value: "'98", label: "Trading since" },
  { value: "15+", label: "Years decorating events" },
  { value: "20", label: "Services on offer" },
  { value: "6+", label: "Years rated on Jiji.ng" },
];

const marqueeItems = [
  "Weddings",
  "Traditional engagements",
  "Birthdays",
  "Baby showers",
  "Bridal showers",
  "Corporate events",
  "Conferences",
  "Anniversaries",
  "Balloon décor",
  "Floral styling",
  "Stage backdrops",
  "Corporate printing",
];

function Feature({ p, flip = false }: { p: Project; flip?: boolean }) {
  const hasCover = Boolean(p.cover);
  return (
    <article className="grid items-end gap-6 md:grid-cols-12 md:gap-8">
      {p.cover ? (
        <Reveal variant="scale" className={flip ? "md:order-2 md:col-span-7 md:col-start-6" : "md:col-span-7"}>
          <Link to={`/work/${p.slug}`} className="group block" tabIndex={-1} aria-hidden>
            <Frame src={p.cover.src} alt={`${p.title} — ${p.cover.caption}`} caption={p.cover.caption} ratio="aspect-[4/3]" zoom />
          </Link>
        </Reveal>
      ) : null}
      <div
        className={
          !hasCover
            ? "md:col-span-8"
            : flip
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
    pageTitle("Event Planning & Decoration, Lagos"),
    "Sambeth and Sons Limited — Sambethi — plans, decorates and coordinates weddings, birthdays, corporate events and celebrations across Lagos, since 1998."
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
      <section className="pb-16 pt-28 md:pb-24 md:pt-32">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal variant="mask">
                <Eyebrow>Event planning · Event decoration · Corporate printing — Lagos</Eyebrow>
              </Reveal>
              <Reveal variant="mask" delay={90} className="mt-8">
                <h1 className="serif text-[clamp(2.9rem,7vw,5.9rem)] font-light leading-[1.04] tracking-[-0.015em]">
                  Occasions decorated, memories that <em className="italic">linger</em>
                  <span className="text-clay">.</span>
                </h1>
              </Reveal>
              <Reveal variant="blur" delay={220} className="mt-8">
                <p className="max-w-md text-lg leading-relaxed text-muted">
                  Sambeth and Sons plans, decorates and coordinates weddings, birthdays, corporate
                  events and every celebration in between — with print, rentals and styling all
                  under one roof.
                </p>
              </Reveal>
              <Reveal delay={320} className="mt-10">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
                  <Pill to="/contact">Start a project</Pill>
                  <TextLink to="/work">See the work</TextLink>
                </div>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
              <div>
                <Frame
                  src="/media/table-plum.jpg"
                  alt="Plum and white floral tablescape decorated by Sambethi"
                  caption="Plum, ivory & gold — a Sambethi tablescape"
                  ratio="aspect-[3/4]"
                  eager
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
              <Reveal variant="mask">
                <Eyebrow>The house</Eyebrow>
              </Reveal>
              <Reveal variant="blur" delay={120} className="mt-8">
                <p className="serif text-[clamp(1.9rem,3.8vw,3.4rem)] font-light leading-[1.16] tracking-[-0.01em]">
                  A good occasion asks one question — how do we want people to{" "}
                  <em className="italic">feel</em>? We answer it in flowers, light, fabric and
                  timing, until the room speaks for itself. And we never stop at good enough:{" "}
                  <em className="italic">the extra mile</em> is the standard.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <p className="serif mt-9 text-base italic text-bronze-deep">
                  The Sambethi promise — going the extra mile since 1998
                </p>
              </Reveal>
            </div>
            <div className="flex items-end md:col-span-3 md:col-start-10">
              <Reveal delay={140}>
                <p className="leading-relaxed text-muted">
                  Established in 1998 as a merchant and corporate printer, Sambeth and Sons grew
                  into a full event planning and decoration house — still family-run, still
                  printing, now decorating occasions across Lagos and beyond.
                </p>
                <div className="mt-7">
                  <TextLink to="/about">Our story</TextLink>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-28 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="pt-6">
                  <span aria-hidden className="stat-rule mb-6 block h-px w-full bg-clay/40" />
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
            <Reveal variant="mask">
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
                  <Reveal delay={i * 70}>
                    <Link
                      to={`/services#${s.id}`}
                      onMouseEnter={() => setPeek((p) => ({ ...p, i }))}
                      className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-t border-line py-9 md:py-12"
                    >
                      <span className="col-span-2 text-[11px] tracking-[0.2em] text-clay md:col-span-1">
                        {s.no}
                      </span>
                      <span className="serif col-span-10 text-[clamp(2rem,4vw,3.2rem)] font-light leading-tight tracking-[-0.01em] transition-colors duration-300 ease-out group-hover:text-clay md:col-span-5">
                        {s.title}
                      </span>
                      <span className="col-span-12 leading-relaxed text-muted md:col-span-4 md:col-start-8">
                        {s.short}
                      </span>
                      <span className="col-span-12 flex justify-end md:col-span-1 md:col-start-12">
                        <Arrow className="w-4 translate-x-0 text-clay opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100" />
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
                  peek.on && services[peek.i]?.image ? "opacity-100" : "opacity-0"
                }`}
                style={{ transform: `translate(${peek.x}px, ${peek.y}px)` }}
              >
                {services.map((s, i) =>
                  s.image ? (
                    <img
                      key={s.id}
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        peek.i === i ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ) : null,
                )}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* ————— Selected work ————— */}
      <section className="py-24 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal variant="mask">
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="serif mt-7 text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
                Recent occasions & celebrations.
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

      {/* ————— In motion ————— */}
      <section className="relative bg-espresso text-bone">
        <Container className="pt-24 md:pt-32">
          <Reveal variant="mask">
            <Eyebrow tone="light">In motion</Eyebrow>
          </Reveal>
          <Reveal variant="mask" delay={90} className="mt-7">
            <h2 className="serif max-w-[20ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
              The extra mile, <em className="italic">in motion.</em>
            </h2>
          </Reveal>
          <Reveal variant="blur" delay={180} className="mt-6">
            <p className="max-w-md leading-relaxed text-bone-muted">
              Not stills — a look behind the build: the set-ups, the light, and the moment the
              room is finally ready.
            </p>
          </Reveal>
        </Container>

        <Reveal variant="scale" className="mt-12 md:mt-16">
          <VideoStage
            src={videos.feature.src}
            caption={videos.feature.caption}
            ariaLabel="Featured video of a recent Sambethi build"
          />
        </Reveal>

        <Container className="py-14 md:py-20">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
            {videos.clips.map((clip, i) => (
              <Reveal
                key={clip.src}
                variant="scale"
                delay={i * 90}
                className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <VideoTile
                  src={clip.src}
                  no={clip.no}
                  caption={clip.caption}
                  ariaLabel={`Video ${clip.no} — ${clip.caption}`}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Recent frames ————— */}
      <section className="py-24 md:py-36">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal variant="mask">
              <Eyebrow>Recent frames</Eyebrow>
              <h2 className="serif mt-7 max-w-[18ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
                A closer look at <em className="italic">the work.</em>
              </h2>
            </Reveal>
            <Reveal variant="blur" delay={140} className="max-w-xs">
              <p className="mb-1 leading-relaxed text-muted">
                Set-ups, tablescapes, print and crew — photographed on real occasions across Lagos.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-6">
            {gallery.map((shot, i) => (
              <Reveal key={shot.src} variant="scale" delay={(i % 3) * 80} className={shot.span}>
                <Frame
                  src={shot.src}
                  alt={shot.alt}
                  caption={shot.caption}
                  ratio={shot.ratio}
                  fit={shot.fit}
                  zoom
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ————— Testimonials ————— */}
      <section className="bg-tint py-24 md:py-36">
        <Container>
          <Reveal variant="mask">
            <Eyebrow>In their words</Eyebrow>
          </Reveal>

          <figure className="mt-12 md:mt-16">
            <Reveal variant="blur" delay={120}>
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

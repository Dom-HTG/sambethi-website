import { Container, CtaBanner, PageHead, TextLink } from "../components/UI";
import { Reveal } from "../components/Motion";
import { Frame } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { services } from "../content/services";

export default function Services() {
  usePageMeta(
    pageTitle("Services"),
    "Event planning, event decoration, corporate and conference events, and corporate printing by Sambethi — Sambeth and Sons Limited, Lagos."
  );

  return (
    <>
      <PageHead
        eyebrow="Services"
        title={
          <>
            What we can take <em className="italic">off your hands.</em>
          </>
        }
        lead="Four disciplines, usually combined. Most clients arrive with an event and a date — and leave with a plan, a quotation and a room that is fully dressed."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            const hasImage = Boolean(s.image);
            return (
              <section
                key={s.id}
                id={s.id}
                className="grid scroll-mt-28 items-center gap-10 border-t border-line py-16 md:grid-cols-12 md:gap-8 md:py-24"
              >
                {s.image ? (
                  <Reveal
                    variant="scale"
                    className={
                      flip ? "md:order-2 md:col-span-5 md:col-start-8" : "md:col-span-5"
                    }
                  >
                    <Frame
                      src={s.image}
                      alt={`${s.title} — Sambethi, Lagos`}
                      caption={`${s.no} — ${s.title}`}
                      ratio="aspect-[3/4]"
                      zoom
                    />
                  </Reveal>
                ) : null}

                <div
                  className={
                    !hasImage
                      ? "md:col-span-8 md:col-start-3"
                      : flip
                        ? "md:order-1 md:col-span-6 md:col-start-1 md:row-start-1"
                        : "md:col-span-6 md:col-start-7"
                  }
                >
                  <Reveal delay={flip ? 0 : 100}>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-clay">{s.no} — Discipline</p>
                    <h2 className="serif mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
                      {s.title}
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-muted">{s.short}</p>
                  </Reveal>

                  {s.body.map((para, j) => (
                    <Reveal key={j} delay={140 + j * 60}>
                      <p className="mt-5 max-w-md leading-[1.8] text-ink/80">{para}</p>
                    </Reveal>
                  ))}

                  <Reveal delay={200}>
                    <p className="mt-10 text-[10px] uppercase tracking-[0.26em] text-muted">
                      Typically includes
                    </p>
                    <ul className="mt-4 max-w-md">
                      {s.scope.map((item) => (
                        <li
                          key={item}
                          className="flex gap-4 border-t border-line py-3 text-[15px] leading-snug text-ink/85"
                        >
                          <span aria-hidden className="text-bronze">
                            —
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-9">
                      <TextLink to="/contact">Discuss {s.title.toLowerCase()}</TextLink>
                    </div>
                  </Reveal>
                </div>
              </section>
            );
          })}
          <div aria-hidden className="border-t border-line" />
        </Container>
      </section>

      <CtaBanner
        title={
          <>
            Not sure which one <em className="italic">you need?</em>
          </>
        }
        sub="Most events begin as one service and quietly become three. Tell us what you are planning and we will show you what it takes."
      />
    </>
  );
}

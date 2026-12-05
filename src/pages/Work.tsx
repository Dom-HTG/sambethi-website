import { Link } from "react-router-dom";
import { Container, CtaBanner, PageHead, TextLink } from "../components/UI";
import { Reveal } from "../components/Motion";
import { Frame } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { projects } from "../content/projects";

export default function Work() {
  usePageMeta(
    pageTitle("Portfolio"),
    "Portfolio of weddings, birthdays, corporate events and celebrations decorated by Sambethi, Lagos."
  );

  return (
    <>
      <PageHead
        eyebrow="Portfolio"
        title={
          <>
            Occasions, <em className="italic">in full.</em>
          </>
        }
        lead={`${projects.length} projects — weddings, traditional engagements, birthdays, corporate events and celebrations, decorated across Lagos since 1998.`}
      />

      <section className="pb-24 md:pb-32">
        <Container>
          <ul className="border-t border-line">
            {projects.map((p, i) => {
              const flip = i % 2 === 1;
              const hasCover = Boolean(p.cover);
              return (
                <li key={p.slug} className="border-b border-line">
                  <Reveal variant="scale">
                    <Link
                      to={`/work/${p.slug}`}
                      className="group grid items-center gap-6 py-12 md:grid-cols-12 md:gap-8 md:py-16"
                    >
                      {p.cover ? (
                        <div className={flip ? "md:order-2 md:col-span-6 md:col-start-7" : "md:col-span-6"}>
                          <Frame
                            src={p.cover.src}
                            alt={`${p.title} — ${p.cover.caption}`}
                            caption={p.cover.caption}
                            ratio="aspect-[4/3]"
                            zoom
                          />
                        </div>
                      ) : null}
                      <div
                        className={
                          !hasCover
                            ? "md:col-span-10"
                            : flip
                              ? "md:order-1 md:col-span-4 md:col-start-2"
                              : "md:col-span-4 md:col-start-8"
                        }
                      >
                        <p className="serif text-6xl font-light leading-none text-sand" aria-hidden>
                          {p.no}
                        </p>
                        <h2 className="serif mt-3 text-3xl font-light leading-tight tracking-[-0.01em] transition-colors duration-300 ease-out group-hover:text-bronze-deep md:text-[2.6rem]">
                          {p.title}
                        </h2>
                        <p className="mt-3 leading-relaxed text-muted">{p.blurb}</p>
                        <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-muted">
                          <span className="text-ink/70">{p.occasion}</span>
                          <span aria-hidden>·</span>
                          <span>{p.location}, {p.year}</span>
                        </p>
                        <div className="mt-7">
                          <TextLink to={`/work/${p.slug}`}>Open project</TextLink>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaBanner
        title={
          <>
            Yours could be <em className="italic">next.</em>
          </>
        }
      />
    </>
  );
}

import { Link, Navigate, useParams } from "react-router-dom";
import { Container, CtaBanner, Eyebrow, TextLink } from "../components/UI";
import { Reveal } from "../components/Motion";
import { Frame } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { projects } from "../content/projects";

const galleryLayouts: Record<number, { ratio: string; cls: string }[]> = {
  2: [
    { ratio: "aspect-[4/3]", cls: "md:col-span-8" },
    { ratio: "aspect-[3/4]", cls: "md:col-span-4 md:mt-28" },
  ],
  3: [
    { ratio: "aspect-[4/3]", cls: "md:col-span-7" },
    { ratio: "aspect-[3/4]", cls: "md:col-span-5 md:mt-28" },
    { ratio: "aspect-[16/10]", cls: "md:col-span-10 md:col-start-2" },
  ],
};

export default function Project() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  usePageMeta(
    project ? pageTitle(project.title) : pageTitle("Project"),
    project?.blurb
  );
  if (!project) return <Navigate to="/work" replace />;

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const layout = galleryLayouts[project.gallery.length] ?? galleryLayouts[3];
  const layoutFor = (i: number) => layout[Math.min(i, layout.length - 1)];

  return (
    <>
      <article>
        <header className="pt-32 md:pt-44">
          <Container>
            <Reveal>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-ink"
              >
                <span aria-hidden className="inline-block transition-transform duration-300 group-hover:-translate-x-0.5">
                  ←
                </span>
                All work
              </Link>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-8">
                <Reveal variant="mask" delay={60}>
                  <Eyebrow>{project.occasion}</Eyebrow>
                </Reveal>
                <Reveal variant="mask" delay={150} className="mt-6">
                  <h1 className="serif text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[1.05] tracking-[-0.015em]">
                    {project.title}
                    <span className="text-clay">.</span>
                  </h1>
                  <p className="mt-4 text-sm uppercase tracking-[0.2em] text-muted">{project.subtitle}</p>
                </Reveal>
              </div>
              <div className="self-end md:col-span-3 md:col-start-10">
                <Reveal delay={220}>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-7 border-t border-line pt-7 text-[10px] uppercase tracking-[0.18em] text-muted md:grid-cols-1 md:gap-y-5">
                    <div>
                      <dt className="mb-1.5">Client</dt>
                      <dd className="serif text-base normal-case tracking-normal text-ink">{project.client}</dd>
                    </div>
                    <div>
                      <dt className="mb-1.5">Location</dt>
                      <dd className="serif text-base normal-case tracking-normal text-ink">{project.location}</dd>
                    </div>
                    <div>
                      <dt className="mb-1.5">Year</dt>
                      <dd className="serif text-base normal-case tracking-normal text-ink">{project.year}</dd>
                    </div>
                    <div>
                      <dt className="mb-1.5">Scope</dt>
                      <dd className="flex flex-wrap gap-1.5 pt-1">
                        {project.services.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-clay/40 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-ink/70"
                          >
                            {s}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </Reveal>
              </div>
            </div>
          </Container>
        </header>

        {project.cover ? (
          <Container className="mt-12 md:mt-16">
            <Reveal variant="scale">
              <Frame
                src={project.cover.src}
                alt={`${project.title} — ${project.cover.caption}`}
                caption={project.cover.caption}
                ratio="aspect-[16/10]"
                eager
              />
            </Reveal>
          </Container>
        ) : null}

        {/* Story */}
        <section className="py-20 md:py-28">
          <Container>
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <Reveal>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-clay">The project</p>
                </Reveal>
              </div>
              <div className="md:col-span-8 md:col-start-5">
                {project.story.map((para, i) => (
                  <Reveal key={i} delay={i * 60}>
                    <p className="mt-0 text-[17px] leading-[1.85] text-ink/85 [&:not(:first-child)]:mt-7">
                      {para}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Pull quote */}
        {project.quote ? (
          <section className="py-8 md:py-12">
            <Container>
              <Reveal>
                <figure className="mx-auto max-w-3xl border-t border-line pt-12 text-center">
                  <blockquote className="serif text-[clamp(1.5rem,2.8vw,2.3rem)] font-light italic leading-[1.3]">
                    “{project.quote.text}”
                  </blockquote>
                  <figcaption className="mt-6 text-[10px] uppercase tracking-[0.22em] text-muted">
                    {project.quote.who}
                  </figcaption>
                </figure>
              </Reveal>
            </Container>
          </section>
        ) : null}

        {/* Gallery */}
        {project.gallery.length > 0 ? (
          <section className="py-16 md:py-24">
            <Container>
              <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                {project.gallery.map((shot, i) => {
                  const slot = layoutFor(i);
                  return (
                    <Reveal key={i} className={slot.cls} variant="scale" delay={i * 90}>
                      <Frame
                        src={shot.src}
                        alt={shot.caption}
                        caption={shot.caption}
                        ratio={slot.ratio}
                        zoom
                        className="h-full"
                      />
                    </Reveal>
                  );
                })}
              </div>
            </Container>
          </section>
        ) : null}

        {/* Next project */}
        <section className="border-t border-line">
          <Container className="py-16 md:py-24">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-clay">Next project</p>
                  <p className="serif mt-4 text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-tight tracking-[-0.01em]">
                    <Link to={`/work/${next.slug}`} className="transition-colors duration-300 hover:text-bronze-deep">
                      {next.title}
                    </Link>
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-muted">
                    {next.subtitle} — {next.year}
                  </p>
                </div>
                <TextLink to={`/work/${next.slug}`}>View next project</TextLink>
              </div>
            </Reveal>
          </Container>
        </section>
      </article>

      <CtaBanner
        title={
          <>
            Something like this <em className="italic">in mind?</em>
          </>
        }
      />
    </>
  );
}

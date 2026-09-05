import { Container, CtaBanner, Eyebrow, PageHead } from "../components/UI";
import { Reveal } from "../components/Motion";
import { Frame } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { pic } from "../content/images";

const principles = [
  {
    no: "01",
    title: "Hospitality before spectacle",
    text: "The room serves the guest, not the camera. We design for the person who is tired, or shy, or quietly overwhelmed — and the celebration takes care of itself.",
  },
  {
    no: "02",
    title: "Rooms keep their own rhythm",
    text: "A space should move like good conversation: places to gather, places to rest, and nothing competing for attention all at once.",
  },
  {
    no: "03",
    title: "Detail is a discipline",
    text: "Napkin folds and junction boxes are the same job. Nothing is too small to plan, because guests feel everything they cannot name.",
  },
  {
    no: "04",
    title: "Local hands, global standards",
    text: "Our makers are in Lagos — weavers, ceramicists, carpenters, caterers. Our standards travel: a Sambethi room could sit in Lekki, Accra or Mayfair and still feel at home.",
  },
];

const process = [
  {
    no: "01",
    title: "Listen",
    text: "We begin with questions, not moodboards: who is coming, what should they remember, and what should they be able to forget.",
  },
  {
    no: "02",
    title: "Imagine",
    text: "One shared image of the feeling you want — then the concept, the palette and the plan that will make it real.",
  },
  {
    no: "03",
    title: "Craft",
    text: "Budget, vendors, fabrics, logistics. The quiet months of making everything inevitable, so the day itself holds no surprises.",
  },
  {
    no: "04",
    title: "Hold the day",
    text: "We are present so you can be — running the occasion, or finishing the last room, until it feels entirely like yours.",
  },
];

export default function About() {
  usePageMeta(
    pageTitle("About"),
    "The story, philosophy and process behind Sambethi — a Lagos studio for events, styling and interiors."
  );

  return (
    <>
      <PageHead
        eyebrow="About Sambethi"
        title={
          <>
            Calm hands. Clear eyes. <em className="italic">Careful rooms.</em>
          </>
        }
        lead="Sambethi is a Lagos studio of planners, stylists, decorators and producers. This is who we are, what we believe, and how we work."
      />

      {/* ————— Story ————— */}
      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <Frame
                  src={pic("sambethi-founder", 1400, 1750)}
                  alt="Ngozi Sambethi, founder"
                  caption="Ngozi Sambethi, founder & creative director"
                  ratio="aspect-[4/5]"
                />
              </Reveal>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Reveal>
                <Eyebrow>The story</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <div className="mt-8 space-y-6 text-[17px] leading-[1.85] text-ink/85">
                  <p>
                    Sambethi began in 2015 with one wedding in a family compound in Ibadan, planned
                    between shifts at an architecture practice. The bride was the founder&apos;s
                    sister, the budget was small, and the standard was not.
                  </p>
                  <p>
                    Word travelled the way word travels in Lagos — through aunties first, then
                    through clients. Within two years Ngozi Sambethi had left the practice, taken on
                    a planner, a stylist and a seamstress who would not stop calling, and moved the
                    studio into the Lekki rooms we still work from.
                  </p>
                  <p>
                    Today the studio is fourteen people who move between two kinds of rooms:
                    occasions in full flow, and homes mid-transformation. The through-line is the
                    same — atmosphere can be designed, and people feel the difference even when they
                    cannot describe it.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <p className="serif mt-10 text-xl italic text-bronze-deep">
                  Ngozi Sambethi <span className="serif not-italic text-sm text-muted">— founder & creative director</span>
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ————— Philosophy ————— */}
      <section className="bg-tint py-24 md:py-36">
        <Container>
          <Reveal>
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="serif mt-7 max-w-[18ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
              Four beliefs the studio is built on.
            </h2>
          </Reveal>

          <div className="mt-16">
            {principles.map((p, i) => (
              <Reveal key={p.no} delay={(i % 2) * 60}>
                <div className="grid gap-4 border-t border-ink/10 py-9 md:grid-cols-12 md:gap-6 md:py-12">
                  <p className="serif text-lg text-bronze md:col-span-1">{p.no}</p>
                  <h3 className="serif col-span-10 text-[clamp(1.6rem,3vw,2.5rem)] font-light leading-tight tracking-[-0.01em] md:col-span-4">
                    {p.title}
                  </h3>
                  <p className="col-span-10 max-w-md leading-relaxed text-muted md:col-span-5 md:col-start-7">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
            <div aria-hidden className="border-t border-ink/10" />
          </div>
        </Container>
      </section>

      {/* ————— Process ————— */}
      <section className="py-24 md:py-36">
        <Container>
          <Reveal>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="serif mt-7 max-w-[18ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
              Four movements, from first call to last guest.
            </h2>
          </Reveal>

          <ol className="mt-16 md:mt-20">
            {process.map((step, i) => (
              <li key={step.no}>
                <Reveal delay={(i % 2) * 60}>
                  <div className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:py-16">
                    <div className="md:col-span-2">
                      <p className="serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-none text-sand" aria-hidden>
                        {step.no}
                      </p>
                    </div>
                    <div className="md:col-span-3">
                      <h3 className="serif text-3xl font-light tracking-[-0.01em] md:text-[2.1rem]">
                        {step.title}
                      </h3>
                    </div>
                    <div className="md:col-span-5 md:col-start-7">
                      <p className="max-w-md leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
            <li aria-hidden className="border-t border-line" />
          </ol>
        </Container>
      </section>

      <CtaBanner
        title={
          <>
            Come and see <em className="italic">the studio.</em>
          </>
        }
        sub="We take coffee seriously and inquiries kindly. Book a visit to the Lekki studio, or start with a call."
      />
    </>
  );
}

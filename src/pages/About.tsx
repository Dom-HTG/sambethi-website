import { Container, CtaBanner, Eyebrow, PageHead } from "../components/UI";
import { Reveal } from "../components/Motion";
import { Frame } from "../components/Media";
import { pageTitle, usePageMeta } from "../lib/meta";
import { pic } from "../content/images";

const principles = [
  {
    no: "01",
    title: "Our word is our bond",
    text: "What we promise on paper, we deliver in person. The quotation is the plan, the plan is the promise, and the day is judged against both.",
  },
  {
    no: "02",
    title: "The extra mile, always",
    text: "Our slogan is a working instruction. We arrive early, we stay late, and we fix the thing nobody asked us to fix — because that is the difference clients remember.",
  },
  {
    no: "03",
    title: "One roof, two crafts",
    text: "We print and we decorate. Invitations, souvenirs and programmes are made by the same house that dresses the room, so everything an event touches feels of a piece.",
  },
  {
    no: "04",
    title: "Service that listens",
    text: "We ask first and recommend second. From your first enquiry to the final setup we communicate clearly, respond promptly and stay honest about what we can deliver.",
  },
];

const process = [
  {
    no: "01",
    title: "Get in touch",
    text: "Call or WhatsApp us on 0802 329 1756. We listen carefully, understand your event, and talk through the decoration and coordination options open to you.",
  },
  {
    no: "02",
    title: "Discuss & quote",
    text: "We agree the scope and send a clear quotation — covering availability, pricing, delivery and installation, with no surprises added later.",
  },
  {
    no: "03",
    title: "Design & set up",
    text: "Once the booking is confirmed we design and plan in detail, then build on site — florals, balloons, backdrops, lighting, tables and print, all in place ahead of time.",
  },
  {
    no: "04",
    title: "Celebrate",
    text: "We stay present so you can enjoy the event. Neat, high-quality results delivered on time — and a team on hand until the last guest is home.",
  },
];

export default function About() {
  usePageMeta(
    pageTitle("About"),
    "The story, values and booking process behind Sambethi — Sambeth and Sons Limited, a family event decoration and printing house in Lagos since 1998."
  );

  return (
    <>
      <PageHead
        eyebrow="About Sambethi"
        title={
          <>
            Family-run. <em className="italic">The extra mile.</em>
          </>
        }
        lead="Sambethi is the trading name of Sambeth and Sons Limited — a Lagos event planning, decoration and corporate printing house, family-run since 1998. This is who we are and how we work."
      />

      {/* ————— Story ————— */}
      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal variant="scale">
                <Frame
                  src={pic("sambethi-workshop", 1400, 1750)}
                  alt="The Sambethi team on site"
                  caption="Our crew, on site — Ikate, Surulere"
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
                    Sambeth and Sons Limited began in 1998 as a general merchant and a corporate
                    printing company. For years we made unique souvenirs, brochures, invitation
                    cards and promotional items — and the more events we printed for, the closer we
                    came to the ones we wanted to decorate.
                  </p>
                  <p>
                    That pull became the business you see today. We trained — deliberately, and to a
                    high standard — until the same family that had run a print shop could also plan,
                    coordinate and decorate a wedding end to end. The printing never left; it became
                    one half of what we do.
                  </p>
                  <p>
                    More than fifteen years on, we are still a family outfit in Ikate, Surulere,
                    still going the extra mile for corporate clients, couples and families across
                    Lagos.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <p className="serif mt-10 text-xl italic text-bronze-deep">
                  Sambeth and Sons{" "}
                  <span className="serif not-italic text-sm text-muted">— family-run since 1998</span>
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ————— Philosophy ————— */}
      <section className="bg-tint py-24 md:py-36">
        <Container>
          <Reveal variant="mask">
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="serif mt-7 max-w-[18ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
              Four beliefs the house is built on.
            </h2>
          </Reveal>

          <div className="mt-16">
            {principles.map((p, i) => (
              <Reveal key={p.no} delay={i * 80}>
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
          <Reveal variant="mask">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="serif mt-7 max-w-[18ch] text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.015em]">
              Four movements, from first call to last guest.
            </h2>
          </Reveal>

          <ol className="mt-16 md:mt-20">
            {process.map((step, i) => (
              <li key={step.no}>
                <Reveal delay={i * 80}>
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
            Come and see <em className="italic">the showroom.</em>
          </>
        }
        sub="We take enquiries kindly and coffee seriously. Visit us in Surulere, or start with a call or WhatsApp."
      />
    </>
  );
}

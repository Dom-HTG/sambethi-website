import { Container, Eyebrow, PageHead } from "../components/UI";
import { Marquee, Reveal } from "../components/Motion";
import { BookingForm } from "../components/BookingForm";
import { pageTitle, usePageMeta } from "../lib/meta";

export default function Contact() {
  usePageMeta(
    pageTitle("Contact"),
    "Start a project with Sambethi — event planning, styling, interior decoration and production in Lagos."
  );

  return (
    <>
      <PageHead
        eyebrow="Contact"
        title={
          <>
            Start a <em className="italic">project.</em>
          </>
        }
        lead="Tell us about the occasion or the room you have in mind. The more specific, the better — dates, guest counts and half-formed ideas are all welcome."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          <Reveal delay={100}>
            <div className="mx-auto max-w-2xl">
              <BookingForm />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ————— Marquee of what we do ————— */}
      <div className="border-y border-clay/25 bg-clay/[0.07]">
        <Eyebrow className="sr-only">Disciplines</Eyebrow>
        <Marquee
          items={["Event planning", "Event styling", "Interior decoration", "Event production"]}
          className="py-7"
        />
      </div>
    </>
  );
}
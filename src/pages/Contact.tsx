import { Container, Eyebrow, PageHead } from "../components/UI";
import { Marquee, Reveal } from "../components/Motion";
import { BookingForm } from "../components/BookingForm";
import { pageTitle, usePageMeta } from "../lib/meta";
import { site } from "../content/site";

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
          <div className="grid gap-16 md:grid-cols-12">
            {/* ————— Studio details ————— */}
            <div className="md:col-span-4">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.26em] text-clay">The studio</p>
                <ul className="mt-8 space-y-8">
                  <li>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="serif mt-2 inline-block text-2xl font-light tracking-[-0.01em] text-ink transition-colors duration-300 hover:text-bronze-deep"
                    >
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Website</p>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-lg text-ink transition-colors duration-300 hover:text-bronze-deep"
                    >
                      {site.url.replace(/^https?:\/\//, "")}
                    </a>
                  </li>
                  <li>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Telephone</p>
                    <a
                      href={`tel:${site.phone.replace(/\s/g, "")}`}
                      className="mt-2 inline-block text-lg text-ink transition-colors duration-300 hover:text-bronze-deep"
                    >
                      {site.phone}
                    </a>
                  </li>
                  <li>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Studio</p>
                    <p className="mt-2 leading-relaxed text-ink">{site.address}</p>
                    <p className="mt-1 text-muted">{site.hours}</p>
                  </li>
                </ul>
                <p className="mt-10 border-t border-line pt-6 text-sm italic leading-relaxed text-muted">
                  {site.note} For weddings, we are usually booked three to six months ahead.
                </p>
              </Reveal>
            </div>

            {/* ————— Booking flow ————— */}
            <div className="md:col-span-7 md:col-start-6">
              <Reveal delay={100}>
                <BookingForm />
              </Reveal>
            </div>
          </div>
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
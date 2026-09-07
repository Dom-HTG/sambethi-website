import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { nav, site } from "../content/site";
import { services } from "../content/services";
import { LogoMark, Wordmark } from "./Logo";
import { Container, Pill } from "./UI";

/* ————— Scroll management: top of page on navigation, anchored when a hash is present ————— */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/* ————— Navigation ————— */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on navigation and on Escape; lock page scroll while open.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `text-[12px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
      isActive ? "text-ink" : "text-muted hover:text-ink"
    }`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled ? "border-b border-line/80 bg-paper/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
          }`}
        >
          <Container className="flex h-20 items-center justify-between md:h-[88px]">
            <Link to="/" aria-label="Sambethi — home" className="group flex items-center gap-3 transition-opacity duration-300 hover:opacity-70">
              <LogoMark className="h-12 w-12 shrink-0 md:h-[72px] md:w-[72px]" />
              <Wordmark />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
              {nav.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkCls}>
                  {({ isActive }) => (
                    <span className={`link-draw pb-0.5 ${isActive ? "text-ink" : ""}`}>{item.label}</span>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Pill to="/contact" size="sm">
                Start a project
              </Pill>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span
                className={`absolute h-px w-6 bg-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "rotate-45" : "-translate-y-[3.5px]"
                }`}
              />
              <span
                className={`absolute h-px w-6 bg-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "-rotate-45" : "translate-y-[3.5px]"
                }`}
              />
            </button>
          </Container>
        </div>
      </header>

      {/* ————— Mobile overlay menu ————— */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-espresso text-bone transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Container className="flex h-20 items-center justify-between md:h-[88px]">
          <span className="flex items-center gap-3">
            <LogoMark className="h-12 w-12 shrink-0 md:h-[72px] md:w-[72px]" />
            <Wordmark onDark />
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5" aria-hidden>
              <path d="M2 2l12 12M14 2 2 14" />
            </svg>
          </button>
        </Container>

        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5 md:px-10">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li
                key={item.to}
                className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
              >
                <Link to={item.to} className="group flex items-baseline gap-5 py-1.5">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-bone-muted">0{i + 1}</span>
                  <span className="serif text-[clamp(2.4rem,9vw,4rem)] font-light leading-tight tracking-[-0.01em] text-bone transition-colors duration-300 group-hover:text-clay">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Container
          className={`flex items-center justify-between gap-6 pb-10 transition-all delay-500 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <a href={`mailto:${site.email}`} className="text-sm text-bone-muted transition-colors hover:text-bone">
            {site.email}
          </a>
          <span className="hidden text-right text-[10px] uppercase tracking-[0.2em] text-bone-muted sm:block">
            {site.address}
          </span>
        </Container>
      </div>
    </>
  );
}

/* ————— Footer ————— */
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-espresso text-bone">
      <Container className="pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="flex items-center gap-4">
              <LogoMark className="h-11 w-11 shrink-0" />
              <Wordmark onDark size="lg" />
            </span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone-muted">
              A Lagos studio composing occasions, styling celebrations and finishing homes — since 2015.
            </p>
            <ul className="mt-8 flex items-center gap-5">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="inline-flex items-center justify-center text-bone-muted transition-colors duration-300 hover:text-clay"
                  >
                    {s.label === "Facebook" ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[19px] w-[19px]" aria-hidden>
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[19px] w-[19px]" aria-hidden>
                        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                        <circle cx="12" cy="12" r="4.2" />
                        <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-bone-muted">Explore</p>
            <ul className="mt-5 space-y-3">
              {[{ label: "Home", to: "/" }, ...nav].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm transition-colors duration-300 hover:text-clay">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-bone-muted">Services</p>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="text-sm transition-colors duration-300 hover:text-bronze">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-bone-muted">Studio</p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors duration-300 hover:text-clay">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors duration-300 hover:text-clay">
                  {site.phone}
                </a>
              </li>
              <li className="text-bone-muted">{site.address}</li>
              <li className="text-bone-muted">{site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-bone/10 py-7 text-[11px] uppercase tracking-[0.18em] text-bone-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sambethi Studio · Lagos, Nigeria</p>
          <a href={site.url} className="transition-colors duration-300 hover:text-bone">
            {site.url.replace(/^https?:\/\//, "")}
          </a>
          <p className="serif normal-case tracking-normal text-bone/60">Made with patience, in Lagos</p>
        </div>
      </Container>
    </footer>
  );
}

/* ————— Layout shell ————— */
export default function Chrome({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-paper focus:px-5 focus:py-3 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Nav />
      <main id="main" className="flex-1">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <div aria-hidden className="grain" />
    </div>
  );
}

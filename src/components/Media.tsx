import { useCallback, useEffect, useRef, useState } from "react";
import { fallbackMark } from "../content/images";
import { Container } from "./UI";

export function Frame({
  src,
  alt,
  caption,
  ratio = "aspect-[4/3]",
  eager = false,
  zoom = false,
  fit = "cover",
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  eager?: boolean;
  zoom?: boolean;
  fit?: "cover" | "contain";
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-sand shadow-[0_28px_70px_-38px_rgba(38,33,25,0.45)] ring-1 ring-ink/[0.05] ${ratio}`}>
        <img
          src={failed ? fallbackMark() : src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          fetchPriority={eager ? "high" : undefined}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${zoom ? "frame-media" : ""}`}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 flex items-baseline gap-3 text-[10px] uppercase tracking-[0.2em] text-muted">
          <span aria-hidden className="h-px w-5 shrink-0 translate-y-[-2px] bg-muted/40" />
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ————— Video —————
   Muted, looped video that only plays while it is on screen, and never
   auto-plays under reduced motion (a play button is left in its place). */

function useInViewVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            v.play()
              .then(() => setPlaying(true))
              .catch(() => setPlaying(false));
          } else {
            v.pause();
            setPlaying(false);
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  return { ref, playing, toggle };
}

const PlayGlyph = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
    <path d="M3.4 2.3a.9.9 0 0 1 1.37-.77l8.1 5.7a.9.9 0 0 1 0 1.54l-8.1 5.7A.9.9 0 0 1 3.4 13.7z" />
  </svg>
);

const PauseGlyph = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
    <rect x="3.2" y="2.4" width="3.2" height="11.2" rx="0.6" />
    <rect x="9.6" y="2.4" width="3.2" height="11.2" rx="0.6" />
  </svg>
);

export function PlayButton({
  playing,
  onToggle,
  className = "",
  compact = false,
}: {
  playing: boolean;
  onToggle: () => void;
  className?: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause" : "Play"}
      className={`inline-flex items-center justify-center rounded-full border border-bone/30 bg-espresso/40 text-bone backdrop-blur-sm transition-[transform,background-color,color,border-color] duration-200 ease-out hover:bg-bone hover:text-ink active:scale-[0.97] ${
        compact ? "h-10 w-10" : "gap-3 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em]"
      } ${className}`}
    >
      <span className="flex items-center justify-center">{playing ? <PauseGlyph /> : <PlayGlyph />}</span>
      {compact ? null : playing ? "Pause" : "Play"}
    </button>
  );
}

/** Full-bleed featured video with an overlay caption and control. */
export function VideoStage({
  src,
  caption,
  ariaLabel,
}: {
  src: string;
  caption?: string;
  ariaLabel: string;
}) {
  const { ref, playing, toggle } = useInViewVideo();
  return (
    <div className="relative h-[56vh] min-h-[380px] max-h-[760px] w-full overflow-hidden bg-espresso">
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={ariaLabel}
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-espresso/40" />
      <Container className="relative flex h-full flex-col justify-end pb-10 md:pb-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-[11px] uppercase tracking-[0.22em] text-bone-muted">{caption}</p>
          <PlayButton playing={playing} onToggle={toggle} />
        </div>
      </Container>
    </div>
  );
}

/** Portrait clip tile with a numbered caption and control; plays in view. */
export function VideoTile({
  src,
  no,
  caption,
  ariaLabel,
}: {
  src: string;
  no: string;
  caption: string;
  ariaLabel: string;
}) {
  const { ref, playing, toggle } = useInViewVideo();
  return (
    <figure className="group relative aspect-[9/16] w-full overflow-hidden bg-espresso ring-1 ring-bone/10">
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={ariaLabel}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/5 to-espresso/25" />
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[10px] tracking-[0.24em] text-bone-muted">{no}</p>
        <p className="serif mt-1 text-lg font-light text-bone">{caption}</p>
      </figcaption>
      <PlayButton
        playing={playing}
        onToggle={toggle}
        compact
        className="absolute right-4 top-4"
      />
    </figure>
  );
}

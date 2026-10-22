import { useCallback, useEffect, useRef, useState } from "react";

const SRC = "/media/sambethi-ambience.mp3";

const SpeakerIcon = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4">
    <path d="M3 7.5h3l4-3v11l-4-3H3z" />
    {on ? (
      <>
        <path d="M13.2 7.2a4 4 0 0 1 0 5.6" />
        <path d="M15.6 4.8a7.3 7.3 0 0 1 0 10.4" />
      </>
    ) : (
      <path d="M13 8l4 4M17 8l-4 4" />
    )}
  </svg>
);

/**
 * An original ambient loop, synthesised for Sambethi — no third-party samples.
 * Browsers block audio until a gesture, so it starts only when the visitor
 * chooses "Sound on"; the preference then follows them across the site.
 */
export default function Soundtrack() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<number | null>(null);
  const [on, setOn] = useState(false);

  const fadeTo = useCallback((target: number, duration: number, done?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    if (fadeRef.current !== null) cancelAnimationFrame(fadeRef.current);
    const start = a.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      a.volume = start + (target - start) * p;
      if (p < 1) {
        fadeRef.current = requestAnimationFrame(step);
      } else {
        fadeRef.current = null;
        done?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (on) {
      setOn(false);
      fadeTo(0, 450, () => a.pause());
      return;
    }
    a.volume = 0;
    a.play()
      .then(() => {
        setOn(true);
        fadeTo(0.5, 1200);
      })
      .catch(() => setOn(false));
  }, [on, fadeTo]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onVisibility = () => {
      if (document.hidden) a.pause();
      else if (on) a.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [on]);

  useEffect(
    () => () => {
      if (fadeRef.current !== null) cancelAnimationFrame(fadeRef.current);
    },
    []
  );

  return (
    <>
      <audio ref={audioRef} src={SRC} loop preload="none" className="hidden" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "Turn the Sambethi soundtrack off" : "Play the Sambethi soundtrack"}
        title={on ? "Soundtrack on" : "Play the Sambethi soundtrack"}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper/90 px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ink shadow-[0_10px_30px_-15px_rgba(38,33,25,0.5)] backdrop-blur-md transition-[transform,background-color,color,border-color] duration-200 ease-out hover:border-ink/30 hover:bg-paper active:scale-[0.97] md:bottom-7 md:right-7"
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          <SpeakerIcon on={on} />
        </span>
        <span className="hidden sm:inline">{on ? "Sound on" : "Sound off"}</span>
        <span aria-hidden className="flex h-3.5 items-end gap-[2px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-[2px] bg-clay ${on ? "eq-bar" : "h-[3px] opacity-50"}`}
              style={on ? { animationDelay: `${i * 180}ms` } : undefined}
            />
          ))}
        </span>
      </button>
    </>
  );
}

import { useState } from "react";
import { fallbackMark } from "../content/images";

export function Frame({
  src,
  alt,
  caption,
  ratio = "aspect-[4/3]",
  eager = false,
  zoom = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  eager?: boolean;
  zoom?: boolean;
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
          className={`absolute inset-0 h-full w-full object-cover ${
            zoom ? "transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]" : ""
          }`}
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

import React from "react";
import { FINISH_D, LOGO_COLORS, LOGO_TAGLINE, TRACK_RING_D, type LogoTone } from "./logo/geometry";

export type { LogoTone };

export interface LibreCorsaLogoProps {
  /**
   * - "full": emblem + OUTLAP wordmark + tagline
   * - "compact": emblem + wordmark (headers, the HUD)
   * - "mark": the emblem alone (favicon, wheel badge)
   */
  variant?: "full" | "compact" | "mark";
  size?: "sm" | "md" | "lg";
  className?: string;
  subtitle?: string;
  tone?: LogoTone;
}

export interface LibreCorsaMarkProps {
  className?: string;
  title?: string;
  tone?: LogoTone;
  detail?: "auto" | "full" | "small";
}

const SIZES = {
  sm: { mark: "h-8 w-8", word: "text-lg", gap: "gap-2.5" },
  md: { mark: "h-11 w-11", word: "text-2xl", gap: "gap-3" },
  lg: {
    mark: "h-[clamp(2.75rem,min(13vw,12vh),4rem)] w-[clamp(2.75rem,min(13vw,12vh),4rem)]",
    word: "text-[clamp(1.5rem,min(8.4vw,7vh),2.6rem)]",
    gap: "gap-[clamp(0.75rem,3.5vw,1rem)]",
  },
} as const;

const TONES: Record<LogoTone, { word: string; accent: string; tagline: string; badge: string; ring: string; finish: string; edge: string }> = {
  "on-dark": {
    word: "text-lc-chalk",
    accent: "text-[#E8A317]",
    tagline: "text-lc-slate",
    badge: LOGO_COLORS.ink,
    ring: LOGO_COLORS.amber,
    finish: LOGO_COLORS.cream,
    edge: LOGO_COLORS.inkEdge,
  },
  "on-light": {
    word: "text-lc-void",
    accent: "text-[#C46B2D]",
    tagline: "text-lc-slate",
    badge: LOGO_COLORS.cream,
    ring: LOGO_COLORS.copper,
    finish: LOGO_COLORS.ink,
    edge: "#C9C1B4",
  },
  mono: {
    word: "text-current",
    accent: "text-current",
    tagline: "text-current",
    badge: "currentColor",
    ring: "none",
    finish: "none",
    edge: "none",
  },
};

function OutlapEmblem({
  tone,
  className,
  a11y,
  small,
}: {
  tone: LogoTone;
  className: string;
  a11y?: React.SVGAttributes<SVGSVGElement>;
  small?: boolean;
}) {
  const t = TONES[tone];
  const stroke = small ? 5 : 3.5;
  if (tone === "mono") {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...(a11y ?? { "aria-hidden": true })}>
        <rect x="8" y="8" width="112" height="112" rx="30" fill="currentColor" />
        <path d={TRACK_RING_D} fill="black" fillRule="evenodd" />
        <path d={FINISH_D} stroke="black" strokeWidth={stroke} strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...(a11y ?? { "aria-hidden": true })}>
      <rect x="8" y="8" width="112" height="112" rx="30" fill={t.badge} stroke={t.edge} strokeWidth="3" />
      <path d={TRACK_RING_D} fill={t.ring} fillRule="evenodd" />
      <path d={FINISH_D} stroke={t.finish} strokeWidth={stroke} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Outlap emblem: a rounded badge with a circuit ring and a start/finish tick.
 * Independent of the upstream LibreCorsa LC monogram.
 */
export const LibreCorsaMark: React.FC<LibreCorsaMarkProps> = ({
  className = "h-10 w-10",
  title = "Outlap",
  tone = "on-dark",
  detail = "auto",
}) => {
  const a11y = title ? ({ role: "img", "aria-label": title } as const) : ({ "aria-hidden": true } as const);
  const small = detail === "small";
  if (detail !== "auto") return <OutlapEmblem small={small} tone={tone} className={className} a11y={a11y} />;
  return (
    <span className={`@container inline-block aspect-square ${className}`} {...a11y}>
      <OutlapEmblem tone={tone} className="block size-full @max-[32px]:hidden" />
      <OutlapEmblem small tone={tone} className="hidden size-full @max-[32px]:block" />
    </span>
  );
};

const Wordmark = ({ tone }: { tone: LogoTone }) => {
  const t = TONES[tone];
  return (
    <span className={`block font-lc-display text-[1em] font-bold italic leading-none tracking-[0.08em] ${t.word}`} aria-label="Outlap">
      OUT<span className={t.accent}>LAP</span>
    </span>
  );
};

export const LibreCorsaLogo: React.FC<LibreCorsaLogoProps> = ({
  variant = "full",
  size,
  className = "",
  subtitle = LOGO_TAGLINE,
  tone = "on-dark",
}) => {
  if (variant === "mark") return <LibreCorsaMark className={className || "h-10 w-10"} tone={tone} />;
  const s = SIZES[size ?? (variant === "compact" ? "sm" : "md")];
  const t = TONES[tone];

  return (
    <div translate="no" dir="ltr" data-toast-avoid="" className={`inline-flex max-w-full items-center select-none ${s.gap} ${className}`}>
      <LibreCorsaMark className={`${s.mark} shrink-0`} title="" tone={tone} />
      <div className="flex min-w-0 flex-col justify-center">
        <div className={s.word}>
          <Wordmark tone={tone} />
        </div>
        {variant === "full" ? (
          <div className="mt-2 flex items-center gap-2">
            <span className={`font-lc-mono text-[11px] font-bold tracking-[0.18em] text-balance uppercase ${t.tagline}`}>
              {subtitle}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** Preferred name for new call sites; the historical export remains for existing imports. */
export const OutlapLogo = LibreCorsaLogo;
export const OutlapMark = LibreCorsaMark;

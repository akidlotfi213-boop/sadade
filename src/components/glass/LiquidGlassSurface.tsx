import type { HTMLAttributes } from "react";

type LiquidGlassSurfaceProps = HTMLAttributes<HTMLDivElement> & {
  radius?: number | string;
  blur?: number;
  tint?: string;
  refractionStrength?: number;
  chromaticAberration?: number;
  interactive?: boolean;
};

export default function LiquidGlassSurface({
  radius = 24,
  blur = 18,
  tint = "rgba(255, 255, 255, 0.62)",
  refractionStrength = 0.12,
  chromaticAberration = 0,
  interactive = false,
  className = "",
  style,
  ...props
}: LiquidGlassSurfaceProps) {
  const interactiveClassName = interactive
    ? "hover:border-white/50 motion-safe:transition motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:-translate-y-0.5"
    : "";

  return (
    <div
      {...props}
      data-refraction-strength={refractionStrength}
      data-chromatic-aberration={chromaticAberration}
      className={`relative isolate overflow-hidden border border-white/30 bg-clip-padding shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_16px_40px_rgba(15,23,42,0.12)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-t-white/50 before:border-l-white/30 before:border-r-white/15 before:border-b-white/10 before:bg-gradient-to-br before:from-white/10 before:via-transparent before:to-transparent before:content-[''] ${interactiveClassName} ${className}`}
      style={{
        backgroundColor: tint,
        backdropFilter: `blur(${blur}px) saturate(140%)`,
        WebkitBackdropFilter: `blur(${blur}px) saturate(140%)`,
        borderRadius: typeof radius === "number" ? `${radius}px` : radius,
        ...style,
      }}
    />
  );
}

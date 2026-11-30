interface GlowBackdropProps {
  /** Vertical position of the glow's centre, e.g. "0%" or "30%". */
  at?: string;
  /** Glow strength in percent of the accent colour. */
  strength?: number;
  /** Where the fade into the page background starts. */
  fadeFrom?: string;
}

/**
 * Two decorative layers behind a hero: an accent glow from the top and a
 * fade into the page background at the bottom.
 */
export function GlowBackdrop({
  at = "0%",
  strength = 8,
  fadeFrom = "50%",
}: GlowBackdropProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `radial-gradient(ellipse at 50% ${at}, color-mix(in srgb, var(--color-accent) ${strength}%, transparent) 0%, transparent 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `linear-gradient(to bottom, transparent ${fadeFrom}, var(--color-background) 100%)`,
        }}
      />
    </>
  );
}

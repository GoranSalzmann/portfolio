import type { CSSProperties } from "react";

/**
 * Marks the document as able to run scroll reveals. Runs inline in <head>
 * so hidden-until-revealed elements never flash; without JS the flag is
 * missing and everything stays visible.
 */
export const MOTION_SCRIPT = `document.documentElement.setAttribute("data-motion","");`;

export type RevealVariant =
  "up" | "fade" | "left" | "right" | "pop" | "bar" | "line";

/**
 * Props for an element that should animate in when it scrolls into view.
 * `index` staggers siblings by `step` ms each.
 */
export function reveal(
  variant: RevealVariant = "up",
  index = 0,
  step = 80,
): { "data-reveal": RevealVariant; style?: CSSProperties } {
  const delay = index * step;
  return {
    "data-reveal": variant,
    ...(delay > 0 && {
      style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
    }),
  };
}

/** Inline style for a CSS-only entrance delay (hero classes use `--delay`). */
export const delay = (ms: number) =>
  ({ "--delay": `${ms}ms` }) as CSSProperties;

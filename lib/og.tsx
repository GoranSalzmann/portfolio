import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared building blocks for the generated Open Graph images
 * (app/opengraph-image.tsx and the per-entry ones).
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Dark theme palette from app/globals.css. */
export const ogColors = {
  background: "#0f0e0c",
  surface: "#1a1917",
  border: "#2a2926",
  foreground: "#e8e6e3",
  muted: "#8a8680",
  accent: "#e86101",
  /** --color-accent-10 / -20 composited on the background. */
  accent10: "rgba(232, 97, 1, 0.1)",
  accent20: "rgba(232, 97, 1, 0.2)",
};

export const ogFonts = {
  display: "Space Grotesk",
  mono: "IBM Plex Mono",
};

// Paths stay literal so the build only traces these files, not the whole project.
async function loadFonts() {
  const [display500, display700, mono500] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/space-grotesk-latin-500-normal.woff")),
    readFile(join(process.cwd(), "assets/fonts/space-grotesk-latin-700-normal.woff")),
    readFile(join(process.cwd(), "assets/fonts/ibm-plex-mono-latin-500-normal.woff")),
  ]);
  return [
    { name: ogFonts.display, data: display500, weight: 500 as const, style: "normal" as const },
    { name: ogFonts.display, data: display700, weight: 700 as const, style: "normal" as const },
    { name: ogFonts.mono, data: mono500, weight: 500 as const, style: "normal" as const },
  ];
}

const svgDataUri = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** Render an OG image with the site's fonts at the standard size. */
export async function renderOgImage(element: React.ReactElement) {
  return new ImageResponse(element, { ...ogSize, fonts: await loadFonts() });
}

/** The MK favicon (app/icon.svg) as an image source, so the mark has one source. */
export async function mkLogoSrc() {
  return svgDataUri(await readFile(join(process.cwd(), "app/icon.svg"), "utf8"));
}

interface DotGridOptions {
  /** Ellipse kept calm behind the text (centre and radii in px). */
  clear: { cx: number; cy: number; rx: number; ry: number };
  /** Where the accent glow sits, in percent of width / height. */
  glow: { cx: string; cy: string };
}

/**
 * Background of the hero's ParticleGrid at rest: accent dots on a slight
 * wave, a glow, dimmed behind the text and fading out towards the bottom.
 * Drawn as an SVG because ImageResponse ignores repeating CSS gradients.
 */
export function DotGrid({ clear, glow }: DotGridOptions) {
  const { width: w, height: h } = ogSize;
  const spacing = 20;
  const dots: string[] = [];
  for (let x = 0; x <= w + spacing; x += spacing) {
    for (let y = 0; y <= h + spacing; y += spacing) {
      const px = x + Math.sin(y * 0.008) * 8;
      const py = y + Math.cos(x * 0.008) * 6;
      // 0 at the centre of the calm area, 1 at its edge.
      const d = Math.hypot((px - clear.cx) / clear.rx, (py - clear.cy) / clear.ry);
      const behindText = Math.min(1, Math.max(0.15, (d - 0.6) / 0.6));
      const bottomFade = 1 - Math.max(0, (py - h * 0.55) / (h * 0.45)) * 0.7;
      const alpha = 0.42 * behindText * bottomFade;
      const r = 2.2 + ((x * 7 + y * 13) % 10) / 10;
      dots.push(
        `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(2)}" fill-opacity="${alpha.toFixed(3)}"/>`,
      );
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <radialGradient id="glow" cx="${glow.cx}" cy="${glow.cy}" r="75%">
        <stop offset="0%" stop-color="${ogColors.accent}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${ogColors.accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="${ogColors.background}"/>
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <g fill="${ogColors.accent}">${dots.join("")}</g>
  </svg>`;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse
    <img
      src={svgDataUri(svg)}
      width={w}
      height={h}
      alt=""
      style={{ position: "absolute", top: 0, left: 0 }}
    />
  );
}

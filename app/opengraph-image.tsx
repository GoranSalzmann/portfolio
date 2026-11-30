import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} — Softwareengineer aus ${site.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dark theme palette from app/globals.css.
const colors = {
  background: "#0f0e0c",
  foreground: "#e8e6e3",
  muted: "#8a8680",
  accent: "#e86101",
};
/**
 * Dot grid drawn like the hero's ParticleGrid at rest (same gentle wave
 * offset), dimmed behind the text and faded out towards the bottom.
 */
function dotGridSvg() {
  const { width: w, height: h } = size;
  const spacing = 20;
  const dots: string[] = [];
  for (let x = 0; x <= w + spacing; x += spacing) {
    for (let y = 0; y <= h + spacing; y += spacing) {
      const px = x + Math.sin(y * 0.008) * 8;
      const py = y + Math.cos(x * 0.008) * 6;
      // Elliptical distance from the centre: 0 in the middle, 1 at the text's edge.
      const d = Math.hypot((px - w / 2) / 420, (py - h / 2) / 260);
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
      <radialGradient id="glow" cx="50%" cy="0%" r="75%">
        <stop offset="0%" stop-color="${colors.accent}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${colors.accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="${colors.background}"/>
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <g fill="${colors.accent}">${dots.join("")}</g>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const fontDir = join(process.cwd(), "assets/fonts");
const [spaceGrotesk, plexMono] = await Promise.all([
  readFile(join(fontDir, "space-grotesk-latin-700-normal.woff")),
  readFile(join(fontDir, "ibm-plex-mono-latin-500-normal.woff")),
]);

/** Static take on the hero: dot grid, glow, name and location. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.background,
        }}
      >
        <img
          src={dotGridSvg()}
          width={size.width}
          height={size.height}
          alt=""
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        <div
          style={{
            display: "flex",
            fontFamily: "IBM Plex Mono",
            fontSize: 26,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: colors.accent,
            marginBottom: 28,
          }}
        >
          Softwareengineer
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: "Space Grotesk",
            fontSize: 168,
            lineHeight: 0.9,
            letterSpacing: "-0.025em",
            color: colors.foreground,
          }}
        >
          {site.name
            .toUpperCase()
            .split(" ")
            .map((part) => (
              <span key={part}>{part}</span>
            ))}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginTop: 36,
          }}
        >
          <div style={{ width: 72, height: 2, backgroundColor: colors.accent }} />
          <span
            style={{
              fontFamily: "IBM Plex Mono",
              fontSize: 24,
              letterSpacing: "0.05em",
              color: colors.muted,
            }}
          >
            {site.location}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: spaceGrotesk, weight: 700, style: "normal" },
        { name: "IBM Plex Mono", data: plexMono, weight: 500, style: "normal" },
      ],
    },
  );
}

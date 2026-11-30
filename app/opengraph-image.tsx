import { DotGrid, ogColors, ogContentType, ogFonts, ogSize, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Softwareengineer aus ${site.location}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Static take on the home hero: dot grid, glow, name and location. */
export default function OpengraphImage() {
  return renderOgImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: ogColors.background,
      }}
    >
      <DotGrid
        clear={{ cx: ogSize.width / 2, cy: ogSize.height / 2, rx: 420, ry: 260 }}
        glow={{ cx: "50%", cy: "0%" }}
      />
      <div
        style={{
          display: "flex",
          fontFamily: ogFonts.mono,
          fontSize: 26,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: ogColors.accent,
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
          fontFamily: ogFonts.display,
          fontWeight: 700,
          fontSize: 168,
          lineHeight: 0.9,
          letterSpacing: "-0.025em",
          color: ogColors.foreground,
        }}
      >
        {site.name
          .toUpperCase()
          .split(" ")
          .map((part) => (
            <span key={part}>{part}</span>
          ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 36 }}>
        <div style={{ width: 72, height: 2, backgroundColor: ogColors.accent }} />
        <span
          style={{
            fontFamily: ogFonts.mono,
            fontSize: 24,
            letterSpacing: "0.05em",
            color: ogColors.muted,
          }}
        >
          {site.location}
        </span>
      </div>
    </div>,
  );
}

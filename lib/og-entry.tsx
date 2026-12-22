import type { Entry } from "@/lib/entry";
import { DotGrid, mkLogoSrc, ogColors, ogFonts, ogSize, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

/** Alt text for an entry's OG image. */
export const entryOgAlt = (entry: Entry) =>
  `${entry.title}: ${entry.subtitle} — ${site.name}`;

/**
 * OG image for a detail page, laid out like the EntryHero: kicker, title,
 * subtitle and tags on the dot grid, with the MK mark and name as sender.
 */
export async function entryOgImage(entry: Entry) {
  const logo = await mkLogoSrc();
  const padding = 80;

  return renderOgImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding,
        backgroundColor: ogColors.background,
      }}
    >
      <DotGrid
        clear={{ cx: 380, cy: 320, rx: 640, ry: 300 }}
        glow={{ cx: "100%", cy: "0%" }}
      />

      {/* Sender: MK mark and name */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* Framed like an app icon so the mark doesn't melt into the background. */}
        <div
          style={{
            display: "flex",
            padding: 1,
            borderRadius: 12,
            border: `2px solid ${ogColors.accent20}`,
            boxShadow: `0 0 24px ${ogColors.accent10}`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse */}
          <img src={logo} width={56} height={56} alt="" />
        </div>
        <span
          style={{
            fontFamily: ogFonts.mono,
            fontSize: 22,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: ogColors.muted,
          }}
        >
          {site.name}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: ogFonts.mono,
            fontSize: 24,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: ogColors.accent,
            marginBottom: 20,
          }}
        >
          {entry.label}
        </span>
        <span
          style={{
            fontFamily: ogFonts.display,
            fontWeight: 700,
            // Long titles wrap onto two lines, which needs a smaller size to fit.
            fontSize: entry.title.length > 14 ? 108 : 132,
            lineHeight: 0.9,
            letterSpacing: "-0.025em",
            color: ogColors.foreground,
          }}
        >
          {entry.title}
        </span>
        <span
          style={{
            fontFamily: ogFonts.display,
            fontWeight: 500,
            fontSize: 38,
            lineHeight: 1.2,
            color: ogColors.accent,
            marginTop: 24,
            maxWidth: 900,
          }}
        >
          {entry.subtitle}
        </span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, maxWidth: ogSize.width - 2 * padding }}>
        {entry.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: ogFonts.mono,
              fontSize: 20,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: ogColors.accent,
              backgroundColor: ogColors.accent10,
              border: `1px solid ${ogColors.accent20}`,
              padding: "6px 16px",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>,
  );
}

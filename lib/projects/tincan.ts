import type { Entry, Photo } from "@/lib/entry";

export const TINCAN_REPO = "https://github.com/GoranSalzmann/TinCan";
export const TINCAN_IMG = "/projects/tincan";

const voiceCall: Photo = {
  src: `${TINCAN_IMG}/voice-call.webp`,
  alt: "Tin Can im Browser: Voice-Channel Lounge mit vier Personen, Ende-zu-Ende-verschlüsselt, eine Person teilt ihren Bildschirm mit Quellcode",
  width: 2400,
  height: 1440,
};

export const tincan = {
  kind: "project",
  slug: "tincan",
  label: "Case Study / Self-Hosting",
  title: "Tin Can",
  subtitle: "Selbst gehosteter Voice-, Video- und Text-Chat",
  summary:
    "Selbst gehosteter Voice-, Video- und Text-Chat für Freundeskreise – mit Ende-zu-Ende-verschlüsselten Anrufen, Bildschirmübertragung und eigener Release-Pipeline. Von den Design-Docs bis v2.1 in drei Wochen.",
  tags: ["TypeScript", "React", "Fastify", "LiveKit / WebRTC", "SQLite", "Docker"],
  facts: [
    { label: "Jahr", value: "2026" },
    { label: "Dauer", value: "3 Wochen bis v2.1" },
    { label: "Status", value: "v2.1 · im Einsatz" },
  ],
  links: [
    { label: "Quellcode auf GitHub", href: TINCAN_REPO },
    { label: "Changelog", href: `${TINCAN_REPO}/blob/main/CHANGELOG.md` },
  ],
  cover: voiceCall,
  showcase: voiceCall,
  seo: {
    description:
      "Selbst gehosteter Voice-, Video- und Text-Chat für Freundeskreise: TypeScript, React, Fastify, LiveKit und SQLite. Von den Design-Docs bis Version 2.1 in drei Wochen.",
    ogTitle: "Tin Can — selbst gehosteter Voice- & Text-Chat",
    ogDescription:
      "Case Study: Architektur, Tech Stack und Entwicklungsprozess von Tin Can.",
  },
} satisfies Entry & { showcase: Photo };

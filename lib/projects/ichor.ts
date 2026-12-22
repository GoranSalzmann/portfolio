import type { Entry, Photo } from "@/lib/entry";

const IMG = "/projects/ichor";
const shot = { width: 1800, height: 1080 };

export const ichorShowcase: Photo = {
  src: `${IMG}/showcase.webp`,
  alt: "Ichor One: schwarzer Schriftzug auf Rot, ein 3D-Ohrhörer mit Ferrofluid ersetzt das O",
  width: 2400,
  height: 1440,
};

export const ichorGallery: Photo[] = [
  {
    ...shot,
    src: `${IMG}/liquid.webp`,
    alt: "Nahaufnahme der Flüssigkeit mit Spitzen, daneben Erklärtext und Schalter für die Audiospuren",
    caption: "Die Flüssigkeit folgt der Demo-Musik",
  },
  {
    ...shot,
    src: `${IMG}/inside.webp`,
    alt: "Explosionsansicht des Ohrhörers mit sieben beschrifteten Bauteilen",
    caption: "Sieben Teile, eines davon nass",
  },
  {
    ...shot,
    src: `${IMG}/finish.webp`,
    alt: "Zwei Ohrhörer aus rohem Metall neben der Auswahl der drei Gehäusefarben",
    caption: "Gehäusefarbe wählen",
  },
];

export const ichor = {
  kind: "project",
  slug: "ichor",
  label: "Case Study / Fiktives Produkt",
  title: "Ichor One",
  subtitle: "Produktseite für erfundene Ohrhörer mit Ferrofluid",
  summary:
    "Werbeseite für eine fiktive Marke: ein 3D-Ohrhörer, dessen Flüssigkeit zur Musik Spitzen bildet. Form, Schriftzug und Musik entstehen im Code.",
  tags: ["JavaScript", "three.js", "GLSL", "Web Audio", "Canvas"],
  facts: [
    { label: "Jahr", value: "2026" },
    { label: "Art", value: "Promo-Seite · fiktiv" },
    { label: "Status", value: "Live im Browser" },
  ],
  links: [
    { label: "Live ansehen", href: "https://goransalzmann.github.io/ichor/" },
    {
      label: "Quellcode auf GitHub",
      href: "https://github.com/GoranSalzmann/ichor",
    },
  ],
  // The home-page card is 4:3, so it has its own shot.
  cover: { ...ichorShowcase, src: `${IMG}/card.webp`, width: 1800, height: 1350 },
  seo: {
    description:
      "Promo-Seite für fiktive Ohrhörer: ein prozeduraler 3D-Ohrhörer mit Ferrofluid, das auf eine im Browser synthetisierte Demo-Musik reagiert.",
    ogDescription: "Case Study: eine Flüssigkeit, die zur Musik tanzt.",
  },
} satisfies Entry;

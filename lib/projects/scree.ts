import type { Entry, Photo } from "@/lib/entry";

const IMG = "/projects/scree";
const shot = { width: 1800, height: 1080 };

export const screeShowcase: Photo = {
  src: `${IMG}/showcase.webp`,
  alt: "Scree: eine Voxel-Insel im Wasser, davor der Schriftzug SCREE aus Steinblöcken",
  width: 2400,
  height: 1440,
};

export const screeGallery: Photo[] = [
  {
    ...shot,
    src: `${IMG}/inspect.webp`,
    alt: "Trennlinie durch das Bild: links das fertige Rendering, rechts nur das indirekte Licht",
    caption: "Inspect: ein Render-Pass im Vergleich",
  },
  {
    ...shot,
    src: `${IMG}/pour.webp`,
    alt: "Lava läuft aus einer Rinne in einen Steinbruch und beleuchtet die Wände",
    caption: "Pour: Lava im Steinbruch",
  },
  {
    ...shot,
    src: `${IMG}/light.webp`,
    alt: "Die Voxel-Stadt am Abend mit leuchtenden Fenstern und Laternen",
    caption: "Light: Abend mit Laternen",
  },
];

export const scree = {
  kind: "project",
  slug: "scree",
  label: "Case Study / Fiktives Produkt",
  title: "Scree",
  subtitle: "Showcase-Seite für ein erfundenes Voxel-Toolkit",
  summary:
    "Das Produkt ist erfunden, die Demo nicht: Hinter dem Text läuft ein echter Voxel-Raytracer mit zerstörbarer Welt in WebGL2, ohne Bibliotheken.",
  tags: ["JavaScript", "WebGL2", "GLSL", "Raytracing", "Web Workers"],
  facts: [
    { label: "Jahr", value: "2026" },
    { label: "Art", value: "Showcase · fiktiv" },
    { label: "Status", value: "Live im Browser" },
  ],
  links: [
    { label: "Live ansehen", href: "https://goransalzmann.github.io/scree/" },
    {
      label: "Quellcode auf GitHub",
      href: "https://github.com/GoranSalzmann/scree",
    },
  ],
  // The home-page card is 4:3, so it has its own shot.
  cover: { ...screeShowcase, src: `${IMG}/card.webp`, width: 1800, height: 1350 },
  seo: {
    description:
      "Showcase-Seite für ein fiktives Voxel-Engine-Toolkit: ein live gerechneter Voxel-Raytracer mit zerstörbarer Welt in WebGL2 ohne Bibliotheken.",
    ogDescription: "Case Study: Jedes Pixel ist ein Strahl durch Blöcke.",
  },
} satisfies Entry;

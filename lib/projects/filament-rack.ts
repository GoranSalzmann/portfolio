import type { Entry, Photo } from "@/lib/entry";

const IMG = "/projects/filament-rack";
const shot = { width: 1800, height: 1080 };

export const filamentRackShowcase: Photo = {
  src: `${IMG}/showcase.webp`,
  alt: "Filament Rack mit Beispielregal: Suche, Farbfilter und Spulen in 3D auf den Fächern",
  width: 2400,
  height: 1440,
};

export const filamentRackGallery: Photo[] = [
  {
    ...shot,
    src: `${IMG}/spool.webp`,
    alt: "Aufgenommene grüne Spule: der Bildschirm ist in ihrer Farbe, daneben Restmenge 770 g, Verbrauchsfeld und Aktionen",
    caption: "Spule in der Hand: Restmenge, Verbrauch, Lagerort",
  },
  {
    ...shot,
    src: `${IMG}/search.webp`,
    alt: "Suche nach „petg“ blendet alle anderen Spulen aus",
    caption: "Suche in einfachen Worten",
  },
  {
    ...shot,
    src: `${IMG}/swatches.webp`,
    alt: "Farbmusterkarten nach Material gruppiert, helles Design",
    caption: "Swatches: die Filament-Bibliothek",
  },
];

export const filamentRack = {
  kind: "project",
  slug: "filament-rack",
  label: "Case Study / Web-App",
  title: "Filament Rack",
  subtitle: "Filament-Bestand für den 3D-Drucker, als Regal in 3D",
  summary:
    "Bibliothek und Lagerverwaltung für 3D-Druck-Filament, die aussieht und sich bedient wie ein echtes Spulenregal. Liest den Verbrauch auch direkt aus Slicer-Dateien.",
  tags: ["JavaScript", "three.js", "3D-Druck", "localStorage", "Web Audio"],
  facts: [
    { label: "Jahr", value: "2026" },
    { label: "Art", value: "Web-App" },
    { label: "Status", value: "Im Browser nutzbar" },
  ],
  links: [
    {
      label: "App öffnen",
      href: "https://goransalzmann.github.io/filament-rack/",
    },
    {
      label: "Quellcode auf GitHub",
      href: "https://github.com/GoranSalzmann/filament-rack",
    },
  ],
  // The home-page card is 4:3, so it has its own shot.
  cover: { ...filamentRackShowcase, src: `${IMG}/card.webp`, width: 1800, height: 1350 },
  seo: {
    description:
      "Filament-Verwaltung für den 3D-Druck als Spulenregal in 3D: Restmengen, Suche, Trocknung, Einkaufsliste und Verbrauch aus G-Code und 3MF.",
    ogDescription: "Case Study: ein Lagerregal im Browser.",
  },
} satisfies Entry;

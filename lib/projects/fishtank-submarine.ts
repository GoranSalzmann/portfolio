import type { Entry, Photo } from "@/lib/entry";

const IMG = "/projects/fishtank-submarine";
const shot = { width: 1800, height: 1080 };

export const fishtankShowcase: Photo = {
  src: `${IMG}/showcase.webp`,
  alt: "Fishtank Submarine: ein gelbes Spielzeug-U-Boot zwischen Doktorfischen, Steinbogen, Burg und Schatzkiste",
  width: 2400,
  height: 1440,
};

export const fishtankGallery: Photo[] = [
  {
    ...shot,
    src: `${IMG}/tank.webp`,
    alt: "Startbildschirm: das ganze Aquarium auf einem Holzbrett mit Tasse, Futterdose und Büchern",
    caption: "Das Becken im Zimmer",
  },
  {
    ...shot,
    src: `${IMG}/night.webp`,
    alt: "Nacht im Aquarium: die Burg leuchtet aus ihren Fenstern, Neonsalmler ziehen vorbei",
    caption: "Nacht mit Lampe",
  },
  {
    ...shot,
    src: `${IMG}/logbook.webp`,
    alt: "Logbuch mit dem Porträt eines Doktorfischs und acht noch offenen Arten",
    caption: "Das Sonar-Logbuch",
  },
];

export const fishtankSubmarine = {
  kind: "project",
  slug: "fishtank-submarine",
  label: "Case Study / Browserspiel",
  title: "Fishtank Submarine",
  subtitle: "Mit dem Spielzeug-U-Boot durchs Aquarium",
  summary:
    "3D-Browserspiel in einem Aquarium: zwölf Perlen finden und neun Tierarten per Sonar erfassen. Jedes Modell, jede Textur und jeder Ton entsteht im Code.",
  tags: ["JavaScript", "Three.js", "GLSL", "WebGL2", "Web Audio"],
  facts: [
    { label: "Jahr", value: "2026" },
    { label: "Art", value: "3D-Browserspiel" },
    { label: "Status", value: "Im Browser spielbar" },
  ],
  links: [
    {
      label: "Im Browser spielen",
      href: "https://goransalzmann.github.io/fishtank-submarine/",
    },
    {
      label: "Quellcode auf GitHub",
      href: "https://github.com/GoranSalzmann/fishtank-submarine",
    },
  ],
  // The home-page card is 4:3, so it has its own shot.
  cover: { ...fishtankShowcase, src: `${IMG}/card.webp`, width: 1800, height: 1350 },
  seo: {
    description:
      "3D-Browserspiel mit Three.js: ein Spielzeug-U-Boot im Aquarium. Modelle, Texturen und Sounds werden vollständig im Code erzeugt.",
    ogDescription: "Case Study: ein Aquarium ganz ohne Asset-Dateien.",
  },
} satisfies Entry;

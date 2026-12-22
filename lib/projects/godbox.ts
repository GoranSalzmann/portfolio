import type { Entry, Photo } from "@/lib/entry";

const IMG = "/projects/godbox";
const shot = { width: 1800, height: 1080 };

export const godboxShowcase: Photo = {
  src: `${IMG}/showcase.webp`,
  alt: "Godbox: eine Voxel-Welt mit Berg, Wasserfall, See und Dorf, darunter die Leiste mit Materialien und Kräften",
  width: 2400,
  height: 1440,
};

export const godboxGallery: Photo[] = [
  {
    ...shot,
    src: `${IMG}/volcano.webp`,
    alt: "Godbox, Vulkaninsel: Lava läuft den Berg hinab auf ein Dorf im flachen Wasser zu",
    caption: "Vulkaninsel",
  },
  {
    ...shot,
    src: `${IMG}/city.webp`,
    alt: "Godbox, Stadt: Hochhäuser, Straßen und Tanks als Voxel-Blöcke",
    caption: "Die dem Untergang geweihte Stadt",
  },
  {
    ...shot,
    src: `${IMG}/caverns.webp`,
    alt: "Godbox, Kristallhöhlen: leuchtende Pilze, Kristalle und ein Lavasee",
    caption: "Kristallhöhlen: Licht aus Lava und Leuchtmaterial",
  },
];

export const godbox = {
  kind: "project",
  slug: "godbox",
  label: "Case Study / Browserspiel",
  title: "Godbox",
  subtitle: "3D-Falling-Sand-Spiel, in dem man Gott spielt",
  summary:
    "Sand, Wasser, Lava und Säure in eine kleine Voxel-Welt kippen und dann einen Meteor darauf werfen. Simulation im Web Worker, Raymarching in reinem WebGL 2.",
  tags: ["JavaScript", "WebGL 2", "GLSL", "Web Workers", "Web Audio"],
  facts: [
    { label: "Jahr", value: "2026" },
    { label: "Art", value: "Sandbox-Spiel" },
    { label: "Status", value: "Im Browser spielbar" },
  ],
  links: [
    {
      label: "Im Browser spielen",
      href: "https://goransalzmann.github.io/godbox/",
    },
    {
      label: "Quellcode auf GitHub",
      href: "https://github.com/GoranSalzmann/godbox",
    },
  ],
  // The home-page card is 4:3, so it has its own shot.
  cover: { ...godboxShowcase, src: `${IMG}/card.webp`, width: 1800, height: 1350 },
  seo: {
    description:
      "3D-Falling-Sand-Spiel im Browser: 80 Materialien, 34 Kräfte und 8 Welten. Simulation im Web Worker, Raymarching in reinem WebGL 2.",
    ogDescription: "Case Study: Simulation und Rendering hinter Godbox.",
  },
} satisfies Entry;

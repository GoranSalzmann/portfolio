import type { Entry, Photo } from "@/lib/entry";

const DIR = "/hobbies/sachsenring-2026";

const event = "Liqui Moly Motorrad Grand Prix Deutschland 2026";

const photos: Photo[] = [
  {
    src: `${DIR}/ticket.webp`,
    alt: "Eintrittskarte zum Liqui Moly Motorrad Grand Prix Deutschland 2026 am Schlüsselring",
    caption: "Die Eintrittskarte für den Samstag.",
    width: 1320,
    height: 2000,
  },
  {
    src: `${DIR}/paddock.webp`,
    alt: "Blick über die Strecke auf das Fahrerlager mit den Trucks der Teams und Michelin-Banden",
    caption: "Fahrerlager hinter der Strecke: Team-Trucks, Hospitality, bestes Wetter.",
    width: 2000,
    focus: "center 85%",
    height: 1500,
  },
  {
    src: `${DIR}/zuschauerhang.webp`,
    alt: "Zuschauer mit Sonnenschirmen am Hang über der Geraden, Tribünen im Hintergrund",
    caption: "Am Hang über der Geraden: Sonnenschirm, Tribünen, Windräder am Horizont.",
    width: 2000,
    focus: "center bottom",
    height: 1500,
  },
  {
    src: `${DIR}/kurve.webp`,
    alt: "Mehrere MotoGP-Motorräder in T1 mit schwarz-rot-goldenen Curbs",
    caption: "Das Feld in T1 – aus der Nähe lauter, als man denkt.",
    width: 1500,
    height: 2000,
  },
  {
    src: `${DIR}/sprint-podium.webp`,
    alt: "Siegerehrung des Tissot Sprints mit drei Fahrern auf dem Podium, Zuschauer filmen mit Smartphones",
    caption: "Podium nach dem Tissot Sprint am Samstag.",
    width: 1125,
    focus: "center 80%",
    height: 2000,
  },
  {
    src: `${DIR}/rundgang.webp`,
    alt: "Fan im MotoGP-Kalender-Shirt mit Strohhut auf einem Schotterweg am Hang über der Strecke",
    caption: "Zwischen den Sessions: Rundgang am Hang über der Strecke.",
    width: 1500,
    height: 2000,
  },
];

const photo = (name: string) => {
  const found = photos.find((p) => p.src.endsWith(`/${name}.webp`));
  if (!found) throw new Error(`Missing Sachsenring photo: ${name}`);
  return found;
};

const cover: Photo = {
  src: `${DIR}/kurve.webp`,
  alt: "MotoGP-Feld in einer Linkskurve am Sachsenring, Zuschauer im Vordergrund",
  width: 1500,
  height: 2000,
};

export const sachsenring2026 = {
  kind: "hobby",
  slug: "sachsenring-2026",
  label: "Fotoalbum / Motorradfahren",
  title: "MotoGP am Sachsenring",
  subtitle: event,
  summary: `${event}: ein Samstag mit Qualifying und Tissot Sprint – von der Tribüne bis zum Podium.`,
  tags: ["MotoGP", "Tissot Sprint", "Sachsenring", "Fotoalbum"],
  facts: [
    { label: "Datum", value: "Samstag, 11. Juli 2026" },
    { label: "Ort", value: "Sachsenring, Hohenstein-Ernstthal" },
    { label: "Fotos", value: `${photos.length} Aufnahmen` },
  ],
  cover,
  hero: {
    src: `${DIR}/zuschauerhang.webp`,
    alt: "Blick vom Zuschauerhang auf die Gerade mit Motul-Banden, Tribünen und Windrädern am Horizont",
    width: 2000,
    height: 1500,
    focus: "center 75%",
  },
  photos,
  /** Collage on the home page: first one large, the next two stacked. */
  highlights: [cover, photo("paddock"), photo("sprint-podium")],
  seo: {
    title: "MotoGP Sachsenring 2026",
    description:
      "Fotos vom Liqui Moly Motorrad Grand Prix Deutschland 2026 am Sachsenring: Strecke, Fahrerlager und Sprint-Podium.",
    ogTitle: "MotoGP am Sachsenring 2026",
    ogDescription: "Ein Samstag Motorrad-WM in Sachsen – in Bildern.",
  },
} satisfies Entry & { photos: Photo[]; highlights: [Photo, Photo, Photo] };

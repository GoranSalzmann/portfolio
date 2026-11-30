export interface Photo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** object-position for the cropped gallery tile. */
  focus?: string;
}

const DIR = "/hobbies/sachsenring-2026";

export const sachsenring2026 = {
  href: "/hobby/sachsenring-2026",
  title: "MotoGP am Sachsenring",
  event: "Liqui Moly Motorrad Grand Prix Deutschland 2026",
  dates: "Samstag, 11. Juli 2026",
  location: "Sachsenring, Hohenstein-Ernstthal",
  cover: {
    src: `${DIR}/kurve.webp`,
    alt: "MotoGP-Feld in einer Linkskurve am Sachsenring, Zuschauer im Vordergrund",
    width: 1500,
    height: 2000,
  },
  hero: {
    src: `${DIR}/zuschauerhang.webp`,
    alt: "Blick vom Zuschauerhang auf die Gerade mit Motul-Banden, Tribünen und Windrädern am Horizont",
    width: 2000,
    height: 1500,
  },
  photos: [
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
      alt: "Mehrere MotoGP-Motorräder in einer Linkskurve mit schwarz-rot-goldenen Curbs",
      caption: "Das Feld im Linksbogen – aus der Nähe lauter, als man denkt.",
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
  ] satisfies Photo[],
};

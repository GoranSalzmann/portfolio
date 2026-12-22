import type { Metadata } from "next";
import { CompactCaseStudy } from "@/components/project/compact-case-study";
import { entryMetadata } from "@/lib/entry";
import { ichor, ichorShowcase, ichorGallery } from "@/lib/projects/ichor";

export const metadata: Metadata = entryMetadata(ichor);

export default function IchorPage() {
  return (
    <CompactCaseStudy
      entry={ichor}
      showcase={{
        photo: ichorShowcase,
        url: "goransalzmann.github.io/ichor",
        caption:
          "Der erste Bildschirm: Der Ohrhörer steht für das O. Marke, Preis und Daten sind erfunden.",
      }}
      intro={{
        paragraphs: [
          "Ichor One ist eine Werbeseite für kabellose Ohrhörer, die es nicht gibt. Ihr Merkmal: ein Becken aus schwarzem Ferrofluid hinter Glas.",
          "Die Seite erzählt das Produkt beim Scrollen. Ein einziger 3D-Ohrhörer wandert durch die Abschnitte, zerlegt sich in seine Teile, lässt im Kapitel über Ruhe seine Flüssigkeit glatt werden und steht am Ende als Paar zur Auswahl.",
          "Der Ton spielt erst auf Klick. Dann bewegt sich die Flüssigkeit zu vier Spuren, die einzeln stummgeschaltet werden können, und sammelt sich unter dem Mauszeiger.",
        ],
        facts: [
          { label: "Art", value: "Promo-Seite, fiktive Marke" },
          { label: "Plattform", value: "Browser mit WebGL" },
          { label: "Bedienung", value: "Scrollen, Zeiger, Touch" },
          { label: "Stand", value: "Dezember 2026" },
          { label: "Entstehung", value: "Mit KI-Unterstützung (Claude)" },
          { label: "Lizenz", value: "MIT" },
        ],
      }}
      features={[
        {
          title: "Scroll-Inszenierung",
          description:
            "Position, Größe, Drehung und Zustand des Ohrhörers folgen dem Scrollstand, mit eigener Choreografie für schmale Bildschirme.",
        },
        {
          title: "Musik aus vier Spuren",
          description:
            "Drums, Bass, Synth und Hats. Kick und Bass heben die Mitte der Flüssigkeit, Synth und Becken den Rand.",
        },
        {
          title: "Zeiger als Magnet",
          description:
            "Unter dem Zeiger wachsen die Spitzen und neigen sich zu ihm, die übrigen werden flacher.",
        },
        {
          title: "Explosionsansicht",
          description:
            "Vom Silikonaufsatz bis zur Glaskuppel: sieben Teile mit Beschriftungen, die an den 3D-Teilen hängen.",
        },
        {
          title: "Lebendiger Schriftzug",
          description:
            "Auch die großen Buchstaben bekommen Spitzen – am Zeiger und im Takt.",
        },
        {
          title: "Attrappe eines Shops",
          description:
            "Drei Gehäusefarben und ein Warenkorb, der offen sagt, dass es keine Kasse gibt.",
        },
      ]}
      stats={[
        { label: "Spitzen", value: "19" },
        { label: "Audiospuren", value: "4" },
        { label: "Bauteile", value: "7" },
        { label: "Modell- und Audiodateien", value: "0" },
      ]}
      gallery={{
        title: "Flüssigkeit, Innenleben, Auswahl",
        intro: "Drei Stationen beim Scrollen durch die Seite.",
        photos: ichorGallery,
      }}
      inside={{
        title: "Ein Produkt, das nur aus Code besteht",
        intro:
          "Für ein erfundenes Gerät gibt es keine Fotos. Gehäuse, Flüssigkeit, Beschriftung, Schriftzug und Musik werden im Browser erzeugt.",
        steps: [
          {
            title: "Gehäuse aus einem Distanzfeld",
            description:
              "Die Form ist als Signed Distance Function beschrieben und wird mit einem selbst geschriebenen Surface-Nets-Verfahren zu einem Mesh.",
            tags: ["SDF", "Surface Nets"],
          },
          {
            title: "Ferrofluid im Vertex-Shader",
            description:
              "Eine Scheibe wird von 19 Kegeln auf einem Sechseckraster verformt. Jede Höhe ist eine gedämpfte Feder, die von der Lautstärke ihrer Spur angetrieben wird.",
            tags: ["three.js", "GLSL"],
          },
          {
            title: "Synthesizer statt Audiodatei",
            description:
              "Ein Loop aus acht Takten mit 122 BPM wird je Spur vorab gerendert. So lässt sich der Pegel jeder Spur einzeln messen.",
            tags: ["Web Audio"],
          },
          {
            title: "Studiolicht im Code",
            description:
              "Die Reflexionen stammen aus einer gebauten Lichtszene, deren Raumfarbe zwischen Rot und Neutral überblendet.",
            tags: ["Environment Map"],
          },
          {
            title: "Schriftzug aus SVG-Pfaden",
            description:
              "Die Buchstabenumrisse werden abgetastet, entlang der Normalen nach außen geschoben und als gefüllte Fläche auf ein Canvas gezeichnet.",
            tags: ["SVG", "Canvas"],
          },
        ],
      }}
      limits={{
        intro:
          "Eine Gestaltungs- und Technikstudie, keine Produktankündigung.",
        items: [
          "Marke, Produkt, Preis und technische Daten sind erfunden",
          "Geräuschunterdrückung, App und Codecs aus dem Text existieren nicht",
          "Die Flüssigkeit ist stilisiert, keine Strömungs- oder Magnetsimulation",
          "three.js und die Schrift kommen aus dem Netz",
        ],
      }}
      stack={{
        intro: "Eine statische Seite mit vier Skripten, ohne Build-Schritt.",
        groups: [
          {
            title: "3D",
            items: [
              {
                name: "three.js 0.159",
                note: "Physikalische Materialien, für die Flüssigkeit um eigenes GLSL erweitert.",
              },
              {
                name: "Canvas-Texturen",
                note: "Lochgitter und gebogene Beschriftung werden gezeichnet.",
              },
            ],
          },
          {
            title: "Ton & Grafik",
            items: [
              {
                name: "Web Audio",
                note: "Synthese, Filter, Kompressor und Pegelmessung.",
              },
              {
                name: "Canvas 2D & SVG",
                note: "Der Schriftzug mit Spitzen.",
              },
            ],
          },
          {
            title: "Seite",
            items: [
              {
                name: "HTML, CSS, JavaScript",
                note: "Natives Dialogfenster für den Warenkorb, Rücksicht auf reduzierte Bewegung.",
              },
              {
                name: "GitHub Pages",
                note: "Statisch gehostet.",
              },
            ],
          },
        ],
      }}
    />
  );
}

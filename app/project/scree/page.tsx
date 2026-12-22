import type { Metadata } from "next";
import { CompactCaseStudy } from "@/components/project/compact-case-study";
import { entryMetadata } from "@/lib/entry";
import { scree, screeShowcase, screeGallery } from "@/lib/projects/scree";

export const metadata: Metadata = entryMetadata(scree);

export default function ScreePage() {
  return (
    <CompactCaseStudy
      entry={scree}
      showcase={{
        photo: screeShowcase,
        url: "goransalzmann.github.io/scree",
        caption:
          "Der Einstieg der Seite. Die Statusleiste unten zeigt Werte vom Rechner der Aufnahme.",
      }}
      intro={{
        paragraphs: [
          "Scree ist eine Produktseite für ein Voxel-Engine-Toolkit, das es nicht gibt. Statt eines Videos zeigt die Seite die Engine selbst.",
          "Der Hintergrund ist eine laufende Welt, durch die man beim Scrollen von morgens bis zum nächsten Morgen fährt. Man kann den Schriftzug sprengen, einzelne Render-Pässe aufdecken, die Insel neu wachsen lassen, Lava eingießen, die Sonne ziehen und frei herumfliegen.",
          "Die Landschaft besteht nicht aus Dreiecken. Jedes Bild entsteht aus Strahlen, die durch ein Raster aus 320 × 112 × 320 Blöcken laufen.",
        ],
        facts: [
          { label: "Art", value: "Showcase für ein fiktives Produkt" },
          { label: "Plattform", value: "Desktop-Browser mit WebGL2" },
          { label: "Abhängigkeiten", value: "Keine Bibliotheken" },
          { label: "Stand", value: "Dezember 2026" },
          { label: "Entstehung", value: "Mit KI-Unterstützung (Claude)" },
          { label: "Lizenz", value: "MIT" },
        ],
      }}
      features={[
        {
          title: "Sprengen",
          description:
            "Im Einstieg, im Kapitel Break und im Flug reißt ein Klick ein Loch. Teile ohne Halt stürzen herab, sofern kein Bodenmaterial an ihnen hängt.",
        },
        {
          title: "Hineinsehen",
          description:
            "Ein Schieberegler vergleicht das fertige Bild mit indirektem Licht, Normalen, Verdeckung, Material oder Strahlschritten.",
        },
        {
          title: "Neu erzeugen",
          description:
            "Seed, Relief, Terrassen und Wald bauen die Insel neu auf, Schicht für Schicht. Vier Biome wechseln die Farbwelt.",
        },
        {
          title: "Eingießen",
          description:
            "Sand türmt sich, Wasser verteilt sich, Lava kriecht und leuchtet. Treffen Lava und Wasser, entsteht schwarzes Glas.",
        },
        {
          title: "Beleuchten",
          description:
            "Tageszeit per Regler; Sonne, indirektes Licht, Laternen und Dunst einzeln abschaltbar.",
        },
        {
          title: "Messen",
          description:
            "Frame-Zeit und, wo der Browser es erlaubt, GPU-Zeit je Render-Pass – gemessen auf dem Gerät der Besucher.",
        },
      ]}
      stats={[
        { label: "Voxel-Raster", value: "11,5 Mio." },
        { label: "Materialien", value: "36" },
        { label: "Bibliotheken", value: "0" },
        { label: "Zeilen JavaScript", value: "~1,3k" },
      ]}
      gallery={{
        title: "Drei Kapitel der Seite",
        intro:
          "Jeder Abschnitt hat eine eigene Kameraposition und ein eigenes Werkzeug.",
        photos: screeGallery,
      }}
      inside={{
        title: "Wie ein Bild entsteht",
        intro:
          "Lichtraster, Dunst, Strahlen, Trümmer, zeitliche Glättung und Linse: Jeder Frame durchläuft eine feste Folge von Durchgängen.",
        steps: [
          {
            title: "Leeren Raum überspringen",
            description:
              "Die Welt ist in Bricks zu je 4³ Voxeln geteilt. Jeder kennt für acht Richtungen, wie weit ein Strahl gefahrlos springen kann – auch während die Welt verändert wird.",
            tags: ["Beschleunigungsstruktur"],
          },
          {
            title: "Indirektes Licht im Raster",
            description:
              "Ein Raster mit halber Auflösung sammelt abprallendes Licht und Sonnensichtbarkeit und mittelt über die Zeit. Ändert sich nichts, wird nur noch ein kleiner Teil erneuert.",
            tags: ["Global Illumination"],
          },
          {
            title: "Glätten und hochskalieren",
            description:
              "Jeder Frame wird mit früheren verrechnet. Das beruhigt Kanten und Rauschen und erlaubt, intern mit weniger Pixeln zu rechnen.",
            tags: ["Temporal Resolve"],
          },
          {
            title: "Qualität in sechs Stufen",
            description:
              "Werden Frames lang, sinken Auflösung, Unschärfe und Spiegelungen. Ist wieder Luft, steigen sie zurück.",
            tags: ["Adaptive Qualität"],
          },
          {
            title: "Generator im Worker",
            description:
              "Die Funktion, die die Welt erzeugt, ist in sich geschlossen. Ihr Quelltext wird zusätzlich an einen Web Worker übergeben, damit ein neuer Seed die Seite nicht anhält.",
            tags: ["Web Worker"],
          },
        ],
      }}
      limits={{
        intro:
          "Die fünf Werkzeuge des Toolkits und der Beispielcode sind erfunden. Echt ist, was man anfassen kann.",
        items: [
          "Kein Produkt: Toolkit, Paketname und Quickstart sind Seitentext",
          "Abgetrennte Teile mit Gestein, Erde oder Gras daran bleiben in der Luft – auch manche Bauwerke und Bäume",
          "Fallende Teile kippen nicht, sie sinken senkrecht",
          "Braucht WebGL2 mit Float-Render-Targets; sonst bleibt nur der Text",
          "Änderungen an der Welt werden nicht gespeichert",
        ],
      }}
      stack={{
        intro: "Fünf Skripte, die ohne Build-Schritt direkt im Browser laufen.",
        groups: [
          {
            title: "Rendering",
            items: [
              {
                name: "WebGL2, GLSL ES 3.00",
                note: "3D-Texturen für Voxel und Licht, eigene Shader für jeden Durchgang.",
              },
              {
                name: "GPU-Timer",
                note: "Messen die Zeit je Pass, wenn die Erweiterung verfügbar ist.",
              },
            ],
          },
          {
            title: "Welt",
            items: [
              {
                name: "JavaScript",
                note: "Generator, Zerstörung und die Simulation von Sand, Wasser und Lava.",
              },
              {
                name: "Web Worker",
                note: "Erzeugt Gelände und berechnet Sprungtabellen neu.",
              },
            ],
          },
          {
            title: "Seite",
            items: [
              {
                name: "HTML & CSS",
                note: "Text bleibt lesbar, auch wenn die Engine nicht starten kann.",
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

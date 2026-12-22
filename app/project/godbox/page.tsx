import type { Metadata } from "next";
import { CompactCaseStudy } from "@/components/project/compact-case-study";
import { entryMetadata } from "@/lib/entry";
import { godbox, godboxShowcase, godboxGallery } from "@/lib/projects/godbox";

export const metadata: Metadata = entryMetadata(godbox);

export default function GodboxPage() {
  return (
    <CompactCaseStudy
      entry={godbox}
      showcase={{
        photo: godboxShowcase,
        url: "goransalzmann.github.io/godbox",
        caption: "Eden, die erste von acht Welten.",
      }}
      intro={{
        paragraphs: [
          "Godbox ist ein Falling-Sand-Spiel in drei Dimensionen. Man gießt Materialien in eine Welt aus 160 × 96 × 160 Zellen und sieht zu, wie sie fließen, brennen, gefrieren und miteinander reagieren – oder greift mit Blitz, Tornado oder Schwarzem Loch selbst ein.",
          "Die Welt ist bewohnt. Dorfbewohner bauen, beten und fürchten oder lieben den Spieler, je nachdem, was er tut. Erhörte Gebete bringen Ansehen, ignorierte kosten es.",
          "Alles läuft als statische Seite in reinem JavaScript: keine Pakete, keine 3D-Bibliothek, kein Build-Schritt. Auch Klänge und Musik entstehen erst im Browser.",
        ],
        facts: [
          { label: "Art", value: "Sandbox- und God-Game" },
          { label: "Plattform", value: "Browser mit WebGL 2" },
          { label: "Steuerung", value: "Maus, Tastatur und Touch" },
          { label: "Stand", value: "Dezember 2026" },
          { label: "Entstehung", value: "Mit KI-Unterstützung (Claude)" },
          { label: "Lizenz", value: "MIT" },
        ],
      }}
      features={[
        {
          title: "80 Materialien",
          description:
            "Acht Kategorien von Erde und Wasser bis Chemie und Göttliches, darunter Thermit, Uran, Weihwasser, Klonblöcke und Teslaspulen. Pinsel als Kugel, Würfel oder Scheibe.",
        },
        {
          title: "34 Kräfte",
          description:
            "Blitz, Meteor, Atombombe, Schwarzes Loch, Tornado, Tsunami, Meer teilen und mehr. Die Hand Gottes hebt ganze Brocken samt Bewohnern an und wirft sie.",
        },
        {
          title: "Lebewesen",
          description:
            "Dorfbewohner, Schafe, Wölfe, Vögel, Fische, Dämonen und Golems. Die Dorfbewohner fliehen, ernten, bauen Hütten Block für Block und schicken Gebete.",
        },
        {
          title: "8 Welten",
          description:
            "Von Eden über Vulkaninsel und Wüste bis zu Alchemielabor und Leere, jede aus einem Seed erzeugt.",
        },
        {
          title: "Zeitkontrolle",
          description:
            "Pausieren, in Einzelschritten weiterlaufen lassen, das Tempo wählen, die Schwerkraft umdrehen und zwischen Tag und Nacht wechseln.",
        },
        {
          title: "Klang aus dem Code",
          description:
            "Effekte und generative Musik kommen aus der Web Audio API. Die Akkorde folgen Liebe, Furcht und Tageszeit.",
        },
      ]}
      stats={[
        { label: "Materialien", value: "80" },
        { label: "Kräfte", value: "34" },
        { label: "Welten", value: "8" },
        { label: "Zeilen JavaScript", value: "~5k" },
      ]}
      gallery={{
        title: "Drei der acht Welten",
        intro:
          "Dieselbe Engine und dasselbe Raster, aber andere Generatoren, Materialien und Lichtquellen.",
        photos: godboxGallery,
      }}
      inside={{
        title: "2,5 Millionen Zellen in Bewegung halten",
        intro:
          "Die Simulation läuft in einem Web Worker, Rendering, Audio und Oberfläche auf dem Hauptthread. Jede Zelle hat je ein Byte für Material, Temperatur und Zustand.",
        steps: [
          {
            title: "Schlafende Chunks",
            description:
              "Das Raster ist in 600 Chunks zu je 16³ Zellen geteilt. Ruhige Chunks schlafen. Langsame Vorgänge wie Gras oder Rost übernimmt ein Durchlauf, der pro Tick nur ein Dreißigstel der Welt abdeckt.",
            tags: ["Typed Arrays"],
          },
          {
            title: "Zeitlupe statt Ruckeln",
            description:
              "Wird die Welt zu voll, rechnet die Simulation Chunks nur noch jeden zweiten, dritten oder vierten Tick und erholt sich von selbst wieder.",
            tags: ["Lastbegrenzung"],
          },
          {
            title: "Nur Änderungen übertragen",
            description:
              "Der Worker schickt nur veränderte Chunks als übertragbare Puffer und wartet auf eine Bestätigung, bevor die nächsten folgen.",
            tags: ["Web Worker", "Backpressure"],
          },
          {
            title: "Raymarching statt Meshes",
            description:
              "Ein Fragment-Shader läuft durch eine 3D-Textur der Welt und überspringt leeren Raum in zwei Stufen. Eigene Strahlen liefern Schatten und Spiegelungen.",
            tags: ["WebGL 2", "GLSL"],
          },
          {
            title: "Licht, das sich ausbreitet",
            description:
              "Lava, Feuer und Lampen leuchten in ein gröberes Volumen, in dem sich das Licht über mehrere Iterationen auf der GPU verteilt. Danach folgen Bloom, Tonemapping und Kantenglättung.",
            tags: ["GPU", "Post-Processing"],
          },
          {
            title: "Module mit festem Vertrag",
            description:
              "Eine Datei im Repo legt Schnittstellen, Nachrichtenformat und Zuständigkeit je Modul fest. Eine Materialtabelle speist Simulation, Darstellung, Oberfläche und Audio.",
            tags: ["CONTRACT.md"],
          },
        ],
      }}
      limits={{
        intro: "Godbox ist eine Sandbox ohne Spielstände.",
        items: [
          "Braucht WebGL 2",
          "Welten werden nicht gespeichert – nur Einstellungen überleben das Neuladen",
          "Feste Weltgröße und feste Obergrenzen für Lebewesen, Trümmer und Partikel",
          "Bei viel Chaos läuft die Simulation langsamer und die Auflösung kann sinken",
        ],
      }}
      stack={{
        intro:
          "Bewusst ohne Abhängigkeiten im Code. Von außen kommen nur zwei Schriften.",
        groups: [
          {
            title: "Simulation",
            items: [
              {
                name: "JavaScript ES-Module",
                note: "Welt, Lebewesen, Kräfte und Weltgenerator laufen im Worker.",
              },
              {
                name: "Typed Arrays",
                note: "Vier Zellen lassen sich mit einem 32-Bit-Vergleich überspringen.",
              },
            ],
          },
          {
            title: "Darstellung & Ton",
            items: [
              {
                name: "WebGL 2",
                note: "Eigener Renderer mit 3D-Texturen, Instancing und Float-Render-Targets.",
              },
              {
                name: "Web Audio",
                note: "Rauschen, Hall, Filter und Stimmen, alles synthetisiert.",
              },
            ],
          },
          {
            title: "Auslieferung & Tests",
            items: [
              {
                name: "GitHub Pages",
                note: "Statische Dateien, kein Build-Schritt.",
              },
              {
                name: "Node-Testskripte",
                note: "Die Simulationsmodule lassen sich ohne Browser prüfen.",
              },
            ],
          },
        ],
      }}
    />
  );
}

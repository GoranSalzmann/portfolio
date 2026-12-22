import type { Metadata } from "next";
import { CompactCaseStudy } from "@/components/project/compact-case-study";
import { entryMetadata } from "@/lib/entry";
import {
  fishtankShowcase,
  fishtankGallery,
  fishtankSubmarine,
} from "@/lib/projects/fishtank-submarine";

export const metadata: Metadata = entryMetadata(fishtankSubmarine);

export default function FishtankSubmarinePage() {
  return (
    <CompactCaseStudy
      entry={fishtankSubmarine}
      showcase={{
        photo: fishtankShowcase,
        url: "goransalzmann.github.io/fishtank-submarine",
        caption: "Die Verfolgerkamera kurz nach dem Abtauchen.",
      }}
      intro={{
        paragraphs: [
          "Man steuert ein kleines Blech-U-Boot durch ein Glasaquarium, das auf einem Holzbrett im Zimmer steht. In Muscheln liegen zwölf Perlen, neun Tierarten wollen per Sonar ins Logbuch, und wer alle Perlen hat, öffnet die Schatzkiste.",
          "Die Tiere reagieren: Fische weichen dem Boot aus, Kugelfische pumpen sich auf, Futter lockt an. Es gibt Tag und Nacht, eine Bootslampe und drei Kameras – Verfolger, Bullauge und das ganze Becken im Raum.",
          "Im Repo liegt keine einzige Modell-, Textur- oder Audiodatei für das Spiel. Alles wird beim Laden im Code erzeugt.",
        ],
        facts: [
          { label: "Art", value: "Entspanntes Sammelspiel" },
          { label: "Plattform", value: "Browser mit WebGL2" },
          { label: "Steuerung", value: "Tastatur, Maus und Touch" },
          { label: "Stand", value: "Dezember 2026" },
          { label: "Entstehung", value: "Mit KI-Unterstützung (Claude)" },
          { label: "Lizenz", value: "MIT" },
        ],
      }}
      features={[
        {
          title: "Perlen suchen",
          description:
            "Muscheln öffnen sich, wenn das Boot nah ist oder das Sonar sie trifft. Die Karte verrät sie nicht von selbst.",
        },
        {
          title: "Sonar-Logbuch",
          description:
            "Vom Clownfisch bis zur Meeresschildkröte: Jede erfasste Art bekommt ein Porträt aus dem Spielmodell und eine kurze Info.",
        },
        {
          title: "Belebtes Becken",
          description:
            "92 Tiere, darunter ein Schwarm von 44 Neonsalmlern, Quallen, Krabben und eine einzelne Schildkröte.",
        },
        {
          title: "Drei Blickwinkel",
          description:
            "Die Verfolgerkamera weicht Hindernissen aus, Pflanzen zwischen Kamera und Boot werden ausgedünnt.",
        },
        {
          title: "Tag und Nacht",
          description:
            "Eine Dämmerung führt in die Nacht, die Lampe wirft einen Lichtkegel – bei höherer Qualität schneiden Objekte Schatten hinein.",
        },
        {
          title: "Spielstand bleibt",
          description:
            "Fortschritt und Einstellungen werden lokal im Browser gespeichert. Auf Touchgeräten erscheinen Stick und Tasten.",
        },
      ]}
      stats={[
        { label: "Tierarten", value: "9" },
        { label: "Tiere", value: "92" },
        { label: "Perlen", value: "12" },
        { label: "Zeilen JavaScript", value: "~6,3k" },
      ]}
      gallery={{
        title: "Zimmer, Nacht und Logbuch",
        intro: "Drei Ansichten aus dem laufenden Spiel.",
        photos: fishtankGallery,
      }}
      inside={{
        title: "Ein Aquarium ohne Asset-Dateien",
        intro:
          "Three.js liefert die Grundlage, die Effekte sind eigene GLSL-Shader, die in die Standardmaterialien eingehängt oder als eigene Durchläufe gerechnet werden.",
        steps: [
          {
            title: "Texturen auf der Grafikkarte backen",
            description:
              "Oberflächen wie altes Holz, Rost, Koralle oder Schuppen sind als GLSL beschrieben und werden beim Laden in Farb-, Normalen- und Rauheitskarten gezeichnet.",
            tags: ["GLSL", "PBR"],
          },
          {
            title: "Wasser, das sich wie Wasser verhält",
            description:
              "Die Farbe schwindet je nach Strecke durchs Becken, die Oberfläche kennt von unten Totalreflexion, auf höchster Stufe mit echtem Spiegelbild, und 24 sich nahtlos wiederholende Wellen erzeugen die Lichtmuster.",
            tags: ["Kaustiken", "Absorption"],
          },
          {
            title: "Deko aus Algorithmen",
            description:
              "Der Steinbogen entsteht aus einem impliziten Feld, die Fächerkoralle aus einer Delaunay-Triangulierung, die Hirnkoralle aus einem wachsenden Muster. Burg und Wrack sind Stein für Stein und Brett für Brett gebaut.",
            tags: ["Prozedurale Geometrie"],
          },
          {
            title: "Eigene HDR-Pipeline",
            description:
              "Sonnenstrahlen, Bloom, Tonemapping und Kantenglättung laufen je nach Qualitätsstufe als eigene Durchgänge. Schlägt der HDR-Pfad fehl, rendert das Spiel direkt.",
            tags: ["Post-Processing"],
          },
          {
            title: "Qualität regelt sich selbst",
            description:
              "Läuft es zu langsam, nimmt das Spiel schrittweise Bildschärfe und Effekte zurück. Das Ergebnis merkt sich der Browser für drei Tage.",
            tags: ["Adaptive Qualität"],
          },
        ],
      }}
      limits={{
        intro:
          "Die README sagt es selbst: getestet in Desktop-Chromium auf einer schnellen Grafikkarte.",
        items: [
          "Noch nicht auf echten Smartphones oder integrierter Grafik getestet",
          "Laut README kann das Laden etwa zehn Sekunden dauern, weil alles erst erzeugt wird",
          "Three.js und die Schriften kommen aus dem Netz",
          "Kollisionen mit der Deko sind vereinfacht (stehende Zylinder)",
        ],
      }}
      stack={{
        intro: "Kein Framework, kein Bundler: 17 eigene Skripte, die nacheinander laden.",
        groups: [
          {
            title: "Darstellung",
            items: [
              {
                name: "Three.js r160",
                note: "Szene, Materialien und Instancing für wiederholte Tiere, Pflanzen und Steine.",
              },
              {
                name: "GLSL",
                note: "Schwimmbewegung, Pflanzenschwingen, Wasser und Licht.",
              },
            ],
          },
          {
            title: "Spiel",
            items: [
              {
                name: "JavaScript",
                note: "Steuerung, Tierverhalten, Kameras, Logbuch und Speichern.",
              },
              {
                name: "Web Audio",
                note: "Wasserrauschen, Motor und Effekte ohne Audiodateien.",
              },
            ],
          },
          {
            title: "Auslieferung",
            items: [
              {
                name: "GitHub Pages",
                note: "Statisch gehostet, lokal reicht ein einfacher Webserver.",
              },
              {
                name: "lab.html",
                note: "Testseite, um einzelne Modelle isoliert zu betrachten.",
              },
            ],
          },
        ],
      }}
    />
  );
}

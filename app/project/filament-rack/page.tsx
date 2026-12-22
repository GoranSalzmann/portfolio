import type { Metadata } from "next";
import { CompactCaseStudy } from "@/components/project/compact-case-study";
import { entryMetadata } from "@/lib/entry";
import {
  filamentRack,
  filamentRackShowcase,
  filamentRackGallery,
} from "@/lib/projects/filament-rack";

export const metadata: Metadata = entryMetadata(filamentRack);

export default function FilamentRackPage() {
  return (
    <CompactCaseStudy
      entry={filamentRack}
      showcase={{
        photo: filamentRackShowcase,
        url: "goransalzmann.github.io/filament-rack",
        caption: "Das mitgelieferte Beispielregal mit Demo-Daten.",
      }}
      intro={{
        paragraphs: [
          "Wer mit dem 3D-Drucker arbeitet, sammelt Spulen: angebrochene, versiegelte, Nachfüllrollen, in Trockenboxen und im Drucker. Filament Rack führt darüber Buch – mit Marke, Material, Farbe, Lagerort und Restgewicht. Jede Spule bekommt eine Nummer, die man auf die echte schreibt.",
          "Statt einer Tabelle zeigt die App ein Regal. Spulen stehen in 3D in ihren Fächern, die Wicklung wird mit dem Verbrauch dünner, und wer eine in die Hand nimmt, füllt den Bildschirm mit ihrer Farbe.",
          "Die App braucht kein Konto und keinen eigenen Server. Die Daten bleiben im Browser und lassen sich als JSON sichern oder als CSV exportieren.",
        ],
        facts: [
          { label: "Art", value: "Bestandsverwaltung für 3D-Druck" },
          { label: "Plattform", value: "Browser" },
          { label: "Daten", value: "Lokal im Browser (localStorage)" },
          { label: "Stand", value: "Dezember 2026" },
          { label: "Entstehung", value: "Mit KI-Unterstützung (Claude)" },
          { label: "Lizenz", value: "MIT" },
        ],
      }}
      features={[
        {
          title: "Regal nach Wunsch",
          description:
            "Nach Fach, Farbe, Material oder Restmenge sortieren. Spulen lassen sich zwischen Regal, Trockenbox und Drucker ziehen.",
        },
        {
          title: "Suche in Worten",
          description:
            "„petg blue 200g“, „nearly empty“ oder „to dry“. Mit einer Mengenangabe schlägt die App die passende Spule vor.",
        },
        {
          title: "Verbrauch erfassen",
          description:
            "Am Filamentende ziehen und die Gramm hochzählen lassen, die Zahl eintippen oder das Gewicht von der Waage eintragen.",
        },
        {
          title: "Reicht die Spule?",
          description:
            "Eine .gcode- oder .3mf-Datei hineinziehen: Die App liest Gramm, Material und Farbe und nennt eine Spule, die reicht.",
        },
        {
          title: "Trocknen & Einkaufen",
          description:
            "Erinnert ans Nachtrocknen je nach Material, zählt leere Mehrwegspulen und führt eine Einkaufsliste für knappe Filamente.",
        },
        {
          title: "Sicher aufgehoben",
          description:
            "Rückgängig, Sicherung und Wiederherstellung als JSON, Export als CSV – inklusive Schutz vor Formel-Injection.",
        },
      ]}
      stats={[
        { label: "Materialprofile", value: "11" },
        { label: "Finishes", value: "9" },
        { label: "3D-Modelldateien", value: "0" },
        { label: "Zeilen Code", value: "~1k" },
      ]}
      gallery={{
        title: "Aufnehmen, suchen, vergleichen",
        intro:
          "Alle Aufnahmen zeigen das Beispielregal, das getrennt vom eigenen Bestand liegt und nicht gespeichert wird.",
        photos: filamentRackGallery,
      }}
      inside={{
        title: "3D, das sich an HTML hält",
        intro:
          "Die Seite bleibt eine normale Webseite mit Buttons, Dialogen und Tastaturbedienung. Die 3D-Szene liegt dahinter und richtet sich nach ihr.",
        steps: [
          {
            title: "Das DOM ist die Layout-Engine",
            description:
              "HTML und CSS legen das Raster fest. Der WebGL-Code liest die Position jedes Elements und stellt dort die Spule auf, wobei eine Szeneneinheit einem CSS-Pixel entspricht.",
            tags: ["three.js"],
          },
          {
            title: "Spulen ohne Modelldateien",
            description:
              "Flansche, Kerne und Wicklungen entstehen als Geometrie im Code. Der Außenradius folgt der Fläche, damit die sichtbare Menge zum Restgewicht passt.",
            tags: ["Prozedurale Geometrie"],
          },
          {
            title: "Gerendert wird nur bei Bewegung",
            description:
              "Eigene Federanimationen fordern Frames nur an, solange sich etwas bewegt. Bleiben Frames zu langsam, sinken Pixeldichte und Schattenauflösung.",
            tags: ["Springs", "Performance"],
          },
          {
            title: "Eigener ZIP-Leser für 3MF",
            description:
              "Eine 3MF-Datei ist ein ZIP-Archiv. Die App liest dessen Verzeichnis selbst und entpackt den gesuchten Eintrag mit dem DecompressionStream des Browsers.",
            tags: ["3MF", "G-Code"],
          },
          {
            title: "Eine Schnittstelle, zwei Speicher",
            description:
              "Dieselben Aufrufe arbeiten mit localStorage im Browser und mit der Datenbank, wenn die App als Claude-Artifact läuft. Ein Eintrag je Dokument, damit sich zwei Tabs nicht den ganzen Bestand überschreiben.",
            tags: ["Persistenz"],
          },
        ],
      }}
      limits={{
        intro:
          "Die Daten gehören zu einem Browser auf einem Gerät. Das steht auch so in der Anleitung.",
        items: [
          "Keine Synchronisation zwischen Browsern oder Geräten – Umzug per Sicherungsdatei",
          "Löscht man die Websitedaten, ist das Regal weg",
          "three.js und die Schriften kommen aus dem Netz, offline läuft die App nicht",
          "Drucktemperaturen und Trockenzeiten sind typische Werte und gehören mit dem Etikett abgeglichen",
          "Das Auslesen von Slicer-Dateien hängt davon ab, was der Slicer hineinschreibt",
        ],
      }}
      stack={{
        intro: "Statische Dateien ohne Framework und ohne Build-Schritt.",
        groups: [
          {
            title: "Oberfläche",
            items: [
              {
                name: "HTML, CSS, JavaScript",
                note: "Native Dialoge und Popover, Hell- und Dunkeldesign nach Systemeinstellung.",
              },
              {
                name: "Variable Fonts",
                note: "Je voller die Spule, desto breiter und fetter die Zahl.",
              },
            ],
          },
          {
            title: "3D & Ton",
            items: [
              {
                name: "three.js 0.160",
                note: "Physikalische Materialien für Seide, Transparenz, Glitzer und mehr.",
              },
              {
                name: "Web Audio",
                note: "Klicken und Aufsetzen werden synthetisiert, abschaltbar.",
              },
            ],
          },
          {
            title: "Daten",
            items: [
              {
                name: "localStorage",
                note: "Funktioniert ohne Backend; ohne WebGL zeigt die App flache Zeichnungen.",
              },
              {
                name: "DecompressionStream",
                note: "Entpacken ohne ZIP-Bibliothek.",
              },
            ],
          },
        ],
      }}
    />
  );
}

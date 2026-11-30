import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { sectionLabel } from "@/lib/site";

const timelineItems: TimelineEntry[] = [
  {
    year: "2027",
    title: "Softwareentwickler @ MEGATECH communication",
    description:
      "Softwareentwicklung mit modernem .NET und C# sowie DevOps-Aufgaben – von der Umsetzung über automatisierte Builds und Deployments bis zum Betrieb.",
    tags: [".NET", "C#", "DevOps"],
    side: "left",
  },
  {
    year: "2024-2026",
    title: "Anwendungsentwickler @ Brummer Logistik",
    description:
      "Ausbildungsbetrieb und nach dem Abschluss übernommen. Aufgrund der Leistungen in der Ausbildung mit der Entwicklung einer neuen Lager-Begleitapp betraut – eines der zentralen Systeme eines Speditions- und Logistikbetriebs; Softwarearchitektur von Tag 1 an.",
    tags: ["Software Engineering", "System Architecture", "Logistik"],
    side: "right",
  },
  {
    year: "2024-2026",
    title: "Ausbildung FI Anwendungsentwicklung",
    description:
      "Fachinformatiker für Anwendungsentwicklung an der Karl-Peter-Obermeier-Schule Passau. Bestanden in zwei Jahren mit Ø 1,0, IHK-Punkte Ø 90 und Auszeichnung.",
    tags: ["Ausbildung", "Anwendungsentwicklung"],
    side: "left",
  },
  {
    year: "2021-2024",
    title: "Informatikstudium",
    description:
      "Studium an der Universität Passau. Abgebrochen im 6. Semester mit damaligem Ø 2,7.",
    tags: ["Informatik", "Universität"],
    side: "right",
  },
  {
    year: "2020-2021",
    title: "Informatikstudium",
    description:
      "Studium an der TH Deggendorf. Abgebrochen im 2. Semester.",
    tags: ["Angewandte Informatik", "Hochschule"],
    side: "left",
  },
  {
    year: "2020",
    title: "Abitur",
    description: "Gymnasium Zwiesel. Bestanden mit Ø 2,7.",
    tags: ["Abitur"],
    side: "right",
  },
];

export function TimelineSection() {
  return (
    <Section id="timeline" variant="surface">
      <Container>
        <SectionHeader
          label={sectionLabel("timeline", "Werdegang")}
          subtitle="Vom Studium über die Ausbildung in die Softwareentwicklung."
          className="mb-16"
        />
        <Timeline items={timelineItems} />
      </Container>
    </Section>
  );
}

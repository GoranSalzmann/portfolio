import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionLabel } from "@/lib/site";
import { reveal } from "@/lib/motion";

export function AboutSection() {
  return (
    <Section id="about">
      <Container>
        <div className="space-y-8 xl:grid xl:grid-cols-[1fr_2fr] xl:gap-12 xl:space-y-0">
          <SectionHeader label={sectionLabel("about")} />
          <div className="max-w-3xl space-y-6 leading-relaxed text-muted xl:text-lg">
            <p {...reveal("up", 0)}>
              Ich bin Softwareengineer und entwickle saubere, skalierbare
              Lösungen – mit modernen Ansätzen, die helfen, Skills stetig zu
              erweitern. Meine Stärke
              ist das private Interesse am Entwickeln und Betreiben von
              IT-Systemen und ein breit gefächertes Fachwissen, von
              Rechnerarchitektur bis zu Programmier-Patterns.
            </p>
            <p {...reveal("up", 1)}>
              Durch Erfahrung in verschiedenen Bereichen bin ich auch für
              Integration, Administration und DevOps-Aufgaben gewappnet. Ich
              arbeite gerne dort, wo Architekturentscheidungen Wirkung zeigen –
              von der Systemebene bis zur Anwendung.
            </p>
            <p {...reveal("up", 2)}>
              Neben der Arbeit fahre ich Motorrad, fotografiere den Nachthimmel
              und drucke 3D-Modelle.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

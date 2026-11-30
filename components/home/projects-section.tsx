import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

export function ProjectsSection() {
  return (
    <Section id="projects" variant="surface">
      <Container>
        <SectionHeader
          label="02 / Ausgewählte Projekte"
          subtitle="Case Studies mit Architektur, Tech Stack und Entstehungsgeschichte."
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ProjectCard
            title="Tin Can"
            description="Selbst gehosteter Voice-, Video- und Text-Chat für Freundeskreise – mit Ende-zu-Ende-verschlüsselten Anrufen, Bildschirmübertragung und eigener Release-Pipeline. Von den Design-Docs bis v2.1 in drei Wochen."
            image="/projects/tincan/voice-call.webp"
            tags={["TypeScript", "React", "LiveKit", "Self-Hosting"]}
            href="/project/tincan"
          />
          <div className="flex flex-col items-center justify-center border border-dashed border-border bg-background px-8 py-16 text-center">
            <p className="font-mono text-sm uppercase tracking-[0.1em] text-accent">
              Coming Soon
            </p>
            <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-foreground">
              Weitere Projekte in Vorbereitung
            </h3>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Weitere Case Studies erscheinen hier, sobald sie bereit sind.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

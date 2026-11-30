import { ProjectCard } from "@/components/entry/project-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/lib/projects";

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
          {projects.map((project) => (
            <ProjectCard key={project.slug} entry={project} />
          ))}
          {projects.length % 2 === 1 && (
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
          )}
        </div>
      </Container>
    </Section>
  );
}

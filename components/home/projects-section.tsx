import { ProjectCard } from "@/components/entry/project-card";
import { ComingSoon } from "@/components/ui/coming-soon";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/lib/projects";
import { sectionLabel } from "@/lib/site";

export function ProjectsSection() {
  return (
    <Section id="projects" variant="surface">
      <Container>
        <SectionHeader
          label={sectionLabel("projects", "Ausgewählte Projekte")}
          subtitle="Case Studies mit Architektur, Tech Stack und Entstehungsgeschichte."
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} entry={project} />
          ))}
          {projects.length % 2 === 1 && (
            <ComingSoon title="Weitere Projekte in Vorbereitung">
              Weitere Case Studies erscheinen hier, sobald sie bereit sind.
            </ComingSoon>
          )}
        </div>
      </Container>
    </Section>
  );
}

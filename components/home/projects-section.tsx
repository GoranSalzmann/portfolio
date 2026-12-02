import { ProjectCard } from "@/components/entry/project-card";
import { ComingSoon } from "@/components/ui/coming-soon";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/lib/projects";
import { sectionLabel } from "@/lib/site";
import { reveal } from "@/lib/motion";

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
          {projects.map((project, i) => (
            <div key={project.slug} {...reveal("up", i, 120)}>
              <ProjectCard entry={project} className="h-full" />
            </div>
          ))}
          {projects.length % 2 === 1 && (
            <div {...reveal("up", projects.length, 120)}>
              <ComingSoon
                title="Weitere Projekte in Vorbereitung"
                className="h-full"
              >
                Weitere Case Studies erscheinen hier, sobald sie bereit sind.
              </ComingSoon>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}

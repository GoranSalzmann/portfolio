import { ProjectCard } from "@/components/entry/project-card";
import { ComingSoon } from "@/components/ui/coming-soon";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";
import { projects } from "@/lib/projects";
import { sectionLabel } from "@/lib/site";
import { reveal } from "@/lib/motion";

export function ProjectsSection() {
  return (
    <Section id="projects" variant="surface">
      <Container>
        <SectionHeader
          label={sectionLabel("projects", "Ausgewählte Projekte")}
          subtitle="Case Studies zu Technik, Architektur und Tech Stack."
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <div key={project.slug} {...reveal("up", i, 120)}>
              <ProjectCard entry={project} className="h-full" />
            </div>
          ))}
          {/* Fills the last row, for whichever column count leaves a gap. */}
          {(projects.length % 2 !== 0 || projects.length % 3 !== 0) && (
            <div
              className={cn(
                projects.length % 2 === 0 && "hidden",
                projects.length % 3 === 0 ? "xl:hidden" : "xl:block",
                projects.length % 3 === 1 && "xl:col-span-2"
              )}
              {...reveal("up", projects.length, 120)}
            >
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

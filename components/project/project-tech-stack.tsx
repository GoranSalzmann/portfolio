import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

interface StackItem {
  name: string;
  note: string;
}

export interface StackGroup {
  title: string;
  items: StackItem[];
}

interface ProjectTechStackProps {
  label?: string;
  title?: string;
  intro?: string;
  groups: StackGroup[];
}

/** Tech stack grouped by layer, each entry with a one-line reason. */
export function ProjectTechStack({
  label,
  title = "Tech Stack",
  intro,
  groups,
}: ProjectTechStackProps) {
  return (
    <Section variant="surface">
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />

        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title} className="space-y-5 bg-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
                {group.title}
              </h3>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-display font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

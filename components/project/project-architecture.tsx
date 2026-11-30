import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

interface Hop {
  name: string;
  detail?: string;
}

export interface Plane {
  name: string;
  carries: string;
  path: Hop[];
  failure: string;
}

interface ProjectArchitectureProps {
  label?: string;
  title?: string;
  intro?: string;
  planes: Plane[];
  note?: string;
}

/**
 * Architecture as independent "planes": what each carries, the path it takes
 * through the system and what happens when it fails.
 */
export function ProjectArchitecture({
  label,
  title = "Architektur",
  intro,
  planes,
  note,
}: ProjectArchitectureProps) {
  return (
    <Section>
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />

        <div className="border border-border">
          {planes.map((plane, index) => (
            <div
              key={plane.name}
              className="grid grid-cols-1 gap-6 border-border p-6 md:p-8 lg:grid-cols-[13rem_1fr_15rem] lg:items-center [&:not(:first-child)]:border-t"
            >
              <div className="space-y-1">
                <p className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {plane.name}
                </h3>
                <p className="text-sm text-muted">{plane.carries}</p>
              </div>

              <ol className="flex flex-wrap items-center gap-2">
                {plane.path.map((hop, hopIndex) => (
                  <Fragment key={hop.name}>
                    {hopIndex > 0 && (
                      <ArrowRight
                        size={14}
                        className="shrink-0 text-accent"
                        aria-hidden="true"
                      />
                    )}
                    <li className="border border-border bg-surface px-3 py-2">
                      <p className="font-display text-sm font-medium text-foreground">
                        {hop.name}
                      </p>
                      {hop.detail && (
                        <p className="font-mono text-[0.7rem] text-muted">
                          {hop.detail}
                        </p>
                      )}
                    </li>
                  </Fragment>
                ))}
              </ol>

              <div className="border-l-2 border-accent-30 pl-4">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                  Fällt aus
                </p>
                <p className="mt-1 text-sm text-foreground">{plane.failure}</p>
              </div>
            </div>
          ))}
        </div>

        {note && <p className="max-w-3xl leading-relaxed text-muted">{note}</p>}
      </Container>
    </Section>
  );
}

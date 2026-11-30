import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

interface Fact {
  label: string;
  value: string;
}

interface ProjectOverviewProps {
  title?: string;
  paragraphs: string[];
  facts: Fact[];
  factsTitle?: string;
}

/** Intro text with a fact sheet sidebar (role, period, licence, …). */
export function ProjectOverview({
  title = "Das Projekt",
  paragraphs,
  facts,
  factsTitle = "Steckbrief",
}: ProjectOverviewProps) {
  return (
    <Section>
      <Container>
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {title}
            </h2>
            <div className="space-y-6 leading-relaxed text-muted">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="border border-border">
            <p className="border-b border-border px-6 py-4 section-label">
              {factsTitle}
            </p>
            <dl className="divide-y divide-border">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 px-6 py-3.5"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </Section>
  );
}

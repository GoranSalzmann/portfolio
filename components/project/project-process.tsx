import { ChipList } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { QuoteBlock } from "@/components/ui/quote-block";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

export interface ProcessStep {
  title: string;
  description: string;
  tags?: string[];
}

interface ProjectProcessProps {
  label?: string;
  title?: string;
  intro?: string;
  steps: ProcessStep[];
  quote?: { text: string; author?: string };
}

/** Numbered steps describing how the project was built. */
export function ProjectProcess({
  label,
  title = "Entwicklungsprozess",
  intro,
  steps,
  quote,
}: ProjectProcessProps) {
  return (
    <Section variant="surface">
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />

        <ol className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4">
              <span className="font-display text-3xl font-bold leading-none text-accent/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="space-y-3">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
                {step.tags && <ChipList items={step.tags} />}
              </div>
            </li>
          ))}
        </ol>

        {quote && (
          <QuoteBlock
            quote={quote.text}
            author={quote.author}
            className="max-w-3xl"
          />
        )}
      </Container>
    </Section>
  );
}

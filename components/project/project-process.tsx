import { ChipList } from "@/components/ui/chip";
import { ContentSection } from "@/components/ui/content-section";
import { QuoteBlock } from "@/components/ui/quote-block";
import { pad2 } from "@/lib/format";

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
    <ContentSection variant="surface" label={label} title={title} intro={intro}>
      <ol className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4">
            <span className="font-display text-3xl font-bold leading-none text-accent/40">
              {pad2(index + 1)}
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
    </ContentSection>
  );
}

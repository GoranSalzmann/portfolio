import { Check, X } from "lucide-react";
import {
  ComparisonBar,
  type ComparisonValue,
} from "@/components/ui/comparison-bar";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";

interface DecisionOption {
  name: string;
  chosen?: boolean;
}

interface DecisionMetric {
  label: string;
  better?: "higher" | "lower";
  values: ComparisonValue[];
}

export interface Decision {
  id: string;
  question: string;
  options: DecisionOption[];
  findings: string[];
  metrics?: DecisionMetric[];
  outcome: string;
}

interface ProjectDecisionsProps {
  label?: string;
  title?: string;
  intro?: string;
  decisions: Decision[];
}

/**
 * Architecture decision records as cards: the question, the candidates,
 * what was measured and what was decided.
 */
export function ProjectDecisions({
  label,
  title = "Entscheidungen",
  intro,
  decisions,
}: ProjectDecisionsProps) {
  return (
    <Section>
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {decisions.map((decision) => (
            <article
              key={decision.id}
              className="flex flex-col border border-border"
            >
              <header className="space-y-4 border-b border-border p-6">
                <p className="font-mono text-xs text-muted">{decision.id}</p>
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                  {decision.question}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {decision.options.map((option) => (
                    <li
                      key={option.name}
                      className={cn(
                        "inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs",
                        option.chosen
                          ? "border-accent-30 bg-accent-10 text-accent"
                          : "border-border text-muted line-through decoration-muted/60"
                      )}
                    >
                      {option.chosen ? (
                        <Check size={12} aria-hidden="true" />
                      ) : (
                        <X size={12} aria-hidden="true" />
                      )}
                      {option.name}
                      <span className="sr-only">
                        {option.chosen ? "(gewählt)" : "(verworfen)"}
                      </span>
                    </li>
                  ))}
                </ul>
              </header>

              <div className="flex-1 space-y-6 p-6">
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {decision.findings.map((finding) => (
                    <li key={finding} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-accent"
                      />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>

                {decision.metrics?.map((metric) => (
                  <ComparisonBar
                    key={metric.label}
                    label={metric.label}
                    better={metric.better}
                    values={metric.values}
                  />
                ))}
              </div>

              <footer className="border-t border-border bg-surface px-6 py-4">
                <p className="text-sm text-foreground">
                  <span className="mr-2 font-mono text-xs uppercase tracking-wider text-accent">
                    Ergebnis
                  </span>
                  {decision.outcome}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

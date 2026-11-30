import { Check, X } from "lucide-react";
import {
  ComparisonBar,
  type ComparisonValue,
} from "@/components/ui/comparison-bar";
import { BulletList } from "@/components/ui/bullet-list";
import { Badge } from "@/components/ui/chip";
import { ContentSection } from "@/components/ui/content-section";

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
    <ContentSection label={label} title={title} intro={intro}>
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
                  <li key={option.name}>
                    <Badge
                      size="sm"
                      tone={option.chosen ? "accent" : "muted"}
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
                    </Badge>
                  </li>
                ))}
              </ul>
            </header>

            <div className="flex-1 space-y-6 p-6">
              <BulletList items={decision.findings} />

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
    </ContentSection>
  );
}

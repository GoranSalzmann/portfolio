import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";

export type HistoryKind = "plan" | "build" | "release" | "incident";

export interface HistoryEntry {
  date: string;
  title: string;
  description: string;
  versions?: string[];
  kind: HistoryKind;
}

interface ProjectHistoryProps {
  label?: string;
  title?: string;
  intro?: string;
  entries: HistoryEntry[];
}

const kindLabel: Record<HistoryKind, string> = {
  plan: "Planung",
  build: "Milestone",
  release: "Release",
  incident: "Vorfall",
};

/**
 * Dated project log: one row per day or phase, with a kind marker and the
 * versions that were tagged.
 */
export function ProjectHistory({
  label,
  title = "Historie",
  intro,
  entries,
}: ProjectHistoryProps) {
  return (
    <Section>
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />

        <ol className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-border md:left-[9.5rem]"
          />
          {entries.map((entry) => (
            <li
              key={`${entry.date}-${entry.title}`}
              className="relative grid grid-cols-1 gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-[8.5rem_1fr] md:gap-10 md:pl-0"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-1.5 h-[11px] w-[11px] border-2 border-background md:left-[calc(9.5rem-5px)]",
                  entry.kind === "incident"
                    ? "bg-foreground"
                    : entry.kind === "release"
                      ? "bg-accent"
                      : "bg-muted"
                )}
              />
              <div className="font-mono text-sm md:text-right">
                <p className="text-foreground">{entry.date}</p>
                <p className="text-xs uppercase tracking-wider text-muted">
                  {kindLabel[entry.kind]}
                </p>
              </div>
              <div className="space-y-2 md:pl-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {entry.title}
                  </h3>
                  {entry.versions?.map((version) => (
                    <span
                      key={version}
                      className="border border-accent-30 bg-accent-10 px-1.5 py-0.5 font-mono text-[0.7rem] text-accent"
                    >
                      {version}
                    </span>
                  ))}
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-muted">
                  {entry.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

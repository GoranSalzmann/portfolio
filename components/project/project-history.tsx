import { Badge } from "@/components/ui/chip";
import { ContentSection } from "@/components/ui/content-section";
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
    <ContentSection label={label} title={title} intro={intro}>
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
              <p className="meta-label">
                {kindLabel[entry.kind]}
              </p>
            </div>
            <div className="space-y-2 md:pl-2 xl:grid xl:grid-cols-[20rem_minmax(0,1fr)] xl:items-start xl:gap-10 xl:space-y-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {entry.title}
                </h3>
                {entry.versions?.map((version) => (
                  <Badge key={version}>{version}</Badge>
                ))}
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted">
                {entry.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </ContentSection>
  );
}

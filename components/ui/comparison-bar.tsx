import { cn } from "@/lib/cn";

export interface ComparisonValue {
  name: string;
  value: number;
  /** Display string, e.g. "16.1k req/s". Defaults to the raw value. */
  display?: string;
  highlight?: boolean;
}

interface ComparisonBarProps {
  label: string;
  values: ComparisonValue[];
  /** Whether a larger number is the better result (drives the hint text). */
  better?: "higher" | "lower";
  className?: string;
}

/**
 * Horizontal bars comparing a measured value across options, scaled to the
 * largest value. The highlighted option is drawn in the accent colour.
 */
export function ComparisonBar({
  label,
  values,
  better = "higher",
  className,
}: ComparisonBarProps) {
  const max = Math.max(...values.map((v) => v.value));

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="meta-label">
          {label}
        </p>
        <p className="font-mono text-[0.7rem] text-muted">
          {better === "higher" ? "höher ist besser" : "niedriger ist besser"}
        </p>
      </div>
      <dl className="space-y-2">
        {values.map((v, i) => (
          <div
            key={v.name}
            className="grid grid-cols-[5.5rem_1fr] items-center gap-3"
          >
            <dt
              className={cn(
                "truncate font-mono text-xs",
                v.highlight ? "text-foreground" : "text-muted"
              )}
            >
              {v.name}
            </dt>
            <dd className="grid grid-cols-[1fr_auto] items-center gap-3">
              <span className="block h-2 bg-accent-10" aria-hidden="true">
                <span
                  className={cn(
                    "block h-full",
                    v.highlight ? "bg-accent" : "bg-muted/50"
                  )}
                  data-reveal="bar"
                  style={{
                    width: `${Math.max((v.value / max) * 100, 2)}%`,
                    ["--reveal-delay" as string]: `${i * 120}ms`,
                  }}
                />
              </span>
              <span
                className={cn(
                  "shrink-0 font-mono text-xs",
                  v.highlight ? "text-accent" : "text-muted"
                )}
              >
                {v.display ?? v.value}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

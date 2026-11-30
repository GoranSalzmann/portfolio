import { cn } from "@/lib/cn";

interface ChipProps {
  children: React.ReactNode;
  className?: string;
}

export function Chip({ children, className }: ChipProps) {
  return <span className={cn("chip", className)}>{children}</span>;
}

interface ChipListProps {
  items: string[];
  className?: string;
}

export function ChipList({ items, className }: ChipListProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </div>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  /** "accent" highlights (chosen option, version), "muted" is struck out. */
  tone?: "accent" | "muted";
  size?: "xs" | "sm";
  className?: string;
}

/** Compact mono tag, smaller and lowercase compared with Chip. */
export function Badge({
  children,
  tone = "accent",
  size = "xs",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border font-mono",
        size === "xs" && "px-1.5 py-0.5 text-[0.7rem]",
        size === "sm" && "px-2.5 py-1 text-xs",
        tone === "accent" && "border-accent-30 bg-accent-10 text-accent",
        tone === "muted" &&
          "border-border text-muted line-through decoration-muted/60",
        className
      )}
    >
      {children}
    </span>
  );
}

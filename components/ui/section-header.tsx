import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";

interface SectionHeaderProps {
  label?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {label && (
        <h2 className="section-label" {...reveal("left")}>
          {label}
        </h2>
      )}
      {title && (
        <h2
          className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          {...reveal("up", 1)}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="max-w-xl text-muted" {...reveal("up", 2)}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

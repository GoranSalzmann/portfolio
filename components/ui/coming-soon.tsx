import { AccentDivider } from "@/components/ui/accent-divider";
import { cn } from "@/lib/cn";

interface ComingSoonProps {
  /** "card" fills a grid cell, "strip" is a one-line notice. */
  variant?: "card" | "strip";
  /** Card heading. */
  title?: string;
  children: React.ReactNode;
  className?: string;
}

/** Placeholder for content that is announced but not there yet. */
export function ComingSoon({
  variant = "card",
  title,
  children,
  className,
}: ComingSoonProps) {
  if (variant === "strip") {
    return (
      <AccentDivider
        both
        length={40}
        className={cn("border border-dashed border-border px-6 py-4", className)}
      >
        <p className="meta-label">{children}</p>
      </AccentDivider>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-border bg-background px-8 py-16 text-center",
        className
      )}
    >
      <p className="font-mono text-sm uppercase tracking-[0.1em] text-accent">
        Coming Soon
      </p>
      {title && (
        <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-foreground">
          {title}
        </h3>
      )}
      <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-muted">
        {children}
      </p>
    </div>
  );
}

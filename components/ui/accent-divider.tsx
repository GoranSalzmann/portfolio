import { cn } from "@/lib/cn";

interface AccentDividerProps {
  children: React.ReactNode;
  /** Draw the accent line on both sides instead of only before the text. */
  both?: boolean;
  /** Line length in px. */
  length?: number;
  className?: string;
  /** Extra classes/style for the line(s), e.g. an entrance animation. */
  lineClassName?: string;
  lineStyle?: React.CSSProperties;
}

/** Short accent line(s) framing a small caption: "—— text ——". */
export function AccentDivider({
  children,
  both = false,
  length = 60,
  className,
  lineClassName,
  lineStyle,
}: AccentDividerProps) {
  // Lines grow from the side facing the text.
  const line = (origin: "origin-right" | "origin-left") => (
    <div
      className={cn("h-px shrink-0 bg-accent", origin, lineClassName)}
      style={{ width: length, ...lineStyle }}
    />
  );
  return (
    <div className={cn("flex items-center justify-center gap-4", className)}>
      {line("origin-right")}
      {children}
      {both && line("origin-left")}
    </div>
  );
}

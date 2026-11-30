import { cn } from "@/lib/cn";

interface AccentDividerProps {
  children: React.ReactNode;
  /** Draw the accent line on both sides instead of only before the text. */
  both?: boolean;
  /** Line length in px. */
  length?: number;
  className?: string;
}

/** Short accent line(s) framing a small caption: "—— text ——". */
export function AccentDivider({
  children,
  both = false,
  length = 60,
  className,
}: AccentDividerProps) {
  const line = (
    <div className="h-px shrink-0 bg-accent" style={{ width: length }} />
  );
  return (
    <div className={cn("flex items-center justify-center gap-4", className)}>
      {line}
      {children}
      {both && line}
    </div>
  );
}

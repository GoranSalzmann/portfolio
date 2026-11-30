import { cn } from "@/lib/cn";

interface BulletListProps {
  items: React.ReactNode[];
  className?: string;
}

/** List with small square accent bullets. */
export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cn("space-y-2 text-sm leading-relaxed text-muted", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

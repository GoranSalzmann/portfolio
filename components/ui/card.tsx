import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover }: CardProps) {
  return (
    <div
      className={cn(
        "space-y-4 border border-border p-6",
        hover &&
          "transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_40px_-28px_rgb(0_0_0/0.45)] motion-reduce:hover:translate-y-0",
        className
      )}
    >
      {children}
    </div>
  );
}

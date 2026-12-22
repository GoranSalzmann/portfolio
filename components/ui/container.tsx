import { cn } from "@/lib/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}

export function Container({ children, className, wide }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        wide ? "max-w-[96rem]" : "max-w-[90rem]",
        className
      )}
    >
      {children}
    </div>
  );
}

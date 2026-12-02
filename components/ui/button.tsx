import { SmartLink } from "@/components/ui/smart-link";
import { cn } from "@/lib/cn";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  size?: "md" | "sm";
  className?: string;
  type?: "button" | "submit";
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center gap-2 font-display font-medium transition-[color,background-color,border-color,scale] duration-200 active:scale-[0.97] motion-reduce:active:scale-100",
    size === "md" && "px-6 py-3",
    size === "sm" && "px-4 py-2 text-sm",
    variant === "primary" &&
      "bg-accent text-on-accent hover:bg-accent-hover",
    variant === "outline" &&
      "border border-border text-foreground hover:border-accent hover:text-accent",
    className
  );

  if (href) {
    return (
      <SmartLink href={href} className={styles}>
        {children}
      </SmartLink>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
}

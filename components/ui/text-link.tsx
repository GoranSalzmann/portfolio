import { SmartLink } from "@/components/ui/smart-link";
import { cn } from "@/lib/cn";

interface TextLinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
}

export function TextLink({ children, href, className }: TextLinkProps) {
  return (
    <SmartLink href={href} className={cn("text-link", className)}>
      {children}
    </SmartLink>
  );
}

import { Mail } from "lucide-react";
import { SmartLink } from "@/components/ui/smart-link";
import { GithubIcon, LinkedInIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { socialLinks } from "@/lib/site";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
};

interface SocialLinksProps {
  iconSize?: number;
  /** Remove the links from the tab order, e.g. while a panel is closed. */
  hidden?: boolean;
  className?: string;
}

/** GitHub, LinkedIn and mail as icon links. */
export function SocialLinks({
  iconSize = 18,
  hidden = false,
  className,
}: SocialLinksProps) {
  return (
    <div className={cn("flex items-center", className)}>
      {socialLinks.map((link) => {
        const Icon = iconMap[link.icon];
        return (
          <SmartLink
            key={link.label}
            href={link.href}
            aria-label={link.label}
            tabIndex={hidden ? -1 : undefined}
            className="text-muted transition-colors hover:text-accent"
          >
            <Icon size={iconSize} />
          </SmartLink>
        );
      })}
    </div>
  );
}

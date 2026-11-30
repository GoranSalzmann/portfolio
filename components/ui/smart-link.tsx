import Link from "next/link";
import { isExternalHref, opensNewTab } from "@/lib/links";

type SmartLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  href: string;
};

/**
 * One place that decides how a link behaves: internal routes use next/link,
 * mailto stays in the tab, web links open in a new tab.
 */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  if (!isExternalHref(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  const newTab = opensNewTab(href);
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

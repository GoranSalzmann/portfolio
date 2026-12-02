import { ViewTransition } from "react";

export type MorphKind = "image" | "title";

/** Shared view-transition name for one part of an entry. */
export const morphName = (slug: string, kind: MorphKind) =>
  `entry-${kind}-${slug}`;

/**
 * Marks its child as the same object on two pages, so navigating between
 * them morphs it from one position and size to the other. The child must
 * render a single DOM element, and each name may appear once per page.
 */
export function Morph({
  slug,
  kind,
  children,
}: {
  slug: string;
  kind: MorphKind;
  children: React.ReactNode;
}) {
  return (
    <ViewTransition
      name={morphName(slug, kind)}
      share={kind === "image" ? "morph" : "morph-text"}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

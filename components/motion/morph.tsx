import { Fragment, ViewTransition } from "react";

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

/**
 * An entry title that morphs word by word. A title often wraps differently
 * on the card and on the detail page; morphing each word separately lets
 * words reflow between lines, and keeps both snapshots of a word the same
 * shape so the crossfade does not ghost.
 */
export function MorphTitle({ slug, title }: { slug: string; title: string }) {
  return title.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <ViewTransition
        name={`${morphName(slug, "title")}-${i}`}
        share="morph-text"
        default="none"
      >
        <span className="inline-block">{word}</span>
      </ViewTransition>
    </Fragment>
  ));
}

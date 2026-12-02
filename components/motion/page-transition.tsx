import { ViewTransition } from "react";

/** Soft crossfade when navigating between pages. Wrap each page's content. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}

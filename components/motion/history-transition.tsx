"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface NavigateEventLike extends Event {
  navigationType: string;
  destination: { url: string };
}

interface NavigationLike extends EventTarget {
  currentEntry: { url: string | null } | null;
}

/**
 * Lets browser back/forward play the same view transitions (page crossfade,
 * card morphs) as in-app links.
 *
 * React commits updates made during a popstate event synchronously so the
 * browser can restore scroll, and synchronous commits skip view
 * transitions. This listener runs before Next's own popstate handler, stops
 * it, and replays the navigation a tick later, outside the event, as a
 * normal transition to the URL the browser already moved to. The browser
 * has already restored the scroll position by then, so `scroll: false`
 * keeps it.
 *
 * The Navigation API's `navigate` event (fired just before popstate) tells
 * whether the traversal changes the page; hash-only jumps, non-app-router
 * history entries, browsers without view transitions or the Navigation
 * API, and reduced motion all fall through to Next's default handling.
 */
export function HistoryTransition() {
  const router = useRouter();

  useEffect(() => {
    const navigation = (window as { navigation?: NavigationLike }).navigation;
    if (!navigation || !("startViewTransition" in document)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pageChanging = false;

    // Only traversals decide this: Next may fire a same-URL replace between
    // the traversal and its popstate, which must not reset the flag.
    const onNavigate = (event: Event) => {
      const { navigationType, destination } = event as NavigateEventLike;
      if (navigationType !== "traverse") return;
      const from = navigation.currentEntry?.url;
      pageChanging =
        !!from && new URL(from).pathname !== new URL(destination.url).pathname;
    };

    const onPopState = (event: PopStateEvent) => {
      const animate = pageChanging && !!event.state?.__NA && !reducedMotion.matches;
      pageChanging = false;
      if (!animate) return;

      event.stopImmediatePropagation();
      const { pathname, search, hash } = window.location;
      setTimeout(() =>
        router.replace(pathname + search + hash, { scroll: false })
      );
    };

    navigation.addEventListener("navigate", onNavigate);
    window.addEventListener("popstate", onPopState, { capture: true });
    return () => {
      navigation.removeEventListener("navigate", onNavigate);
      window.removeEventListener("popstate", onPopState, { capture: true });
    };
  }, [router]);

  return null;
}

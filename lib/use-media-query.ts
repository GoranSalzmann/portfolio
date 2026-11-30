"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Live result of a CSS media query. `serverValue` is used during SSR and
 * hydration, so pick the value that is safe before the browser is known.
 */
export function useMediaQuery(query: string, serverValue = false) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

/** Reduced motion; assumed on the server so nothing animates before hydration. */
export const useReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)", true);

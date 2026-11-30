"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * False during SSR/prerender and hydration, true afterwards. Use it to show
 * browser-only values (like the requested URL on a prerendered 404 page)
 * without a hydration mismatch.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}

"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "[data-reveal]:not([data-revealed])";

/**
 * Watches every [data-reveal] element on the page and marks it revealed the
 * first time it scrolls into view. Elements already scrolled past, e.g.
 * after a deep link, are shown at once instead of animating.
 *
 * Client navigations often reuse DOM nodes from the previous page, so the
 * observer also reacts to data-reveal being added to an existing node, and
 * re-arms reused nodes below the fold when the route changes.
 */
export function RevealObserver() {
  const pathname = usePathname();
  const ioRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const show = (el: Element, mode: "animate" | "instant") =>
      el.setAttribute("data-revealed", mode);

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach((el) => show(el, "instant"));
      const mo = new MutationObserver(() =>
        document.querySelectorAll(SELECTOR).forEach((el) => show(el, "instant"))
      );
      mo.observe(document.body, {
        childList: true,
        subtree: true,
        attributeFilter: ["data-reveal"],
      });
      return () => mo.disconnect();
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target, "animate");
          } else if (entry.boundingClientRect.bottom <= 0) {
            show(entry.target, "instant");
          } else {
            continue;
          }
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    ioRef.current = io;

    const observeAll = (root: ParentNode) => {
      if (root instanceof Element && root.matches(SELECTOR)) io.observe(root);
      root.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    };

    observeAll(document);

    const mo = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes") {
          observeAll(mutation.target as Element);
          continue;
        }
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) observeAll(node);
        });
      }
    });
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ["data-reveal"],
    });

    return () => {
      ioRef.current = null;
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // After a route change, nodes reused from the previous page may still be
  // marked revealed. Re-arm the ones not yet on screen so they animate too.
  useEffect(() => {
    const io = ioRef.current;
    if (!io) return;
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll("[data-revealed]").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.removeAttribute("data-revealed");
          io.observe(el);
        }
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

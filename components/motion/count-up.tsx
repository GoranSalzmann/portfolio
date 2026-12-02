"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-media-query";

const NUMBER = /^(\D*?)(\d+(?:[.,]\d+)?)([^]*)$/;

/**
 * Renders `value` and, when it scrolls into view, counts its leading number
 * up from zero. Non-numeric values and reduced motion render as-is, and the
 * server always renders the final text.
 */
export function CountUp({
  value,
  duration = 1400,
}: {
  value: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(NUMBER);
    const el = ref.current;
    if (reducedMotion || !match || !el) return;

    const [, prefix, numText, suffix] = match;
    const separator = numText.includes(",") ? "," : ".";
    const decimals = numText.split(/[.,]/)[1]?.length ?? 0;
    const target = parseFloat(numText.replace(",", "."));
    const format = (n: number) =>
      prefix + n.toFixed(decimals).replace(".", separator) + suffix;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(t < 1 ? format(target * eased) : value);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setDisplay(format(0));
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration, reducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

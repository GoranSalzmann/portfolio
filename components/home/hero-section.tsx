"use client";

import { useEffect, useState } from "react";
import { GlowBackdrop } from "@/components/effects/glow-backdrop";
import { ParticleGrid } from "@/components/effects/particle-grid";
import { AccentDivider } from "@/components/ui/accent-divider";
import { delay } from "@/lib/motion";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-media-query";

const subtitles = [
  "Softwareengineer",
  "Anwendungsentwickler",
  "Integration",
  "DevOps",
];

function SubtitleFlipper() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % subtitles.length);
        setAnimating(false);
      }, 500);
    }, 2500);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  if (reducedMotion) {
    return <span>{subtitles[0]}</span>;
  }

  return (
    <div className="relative grid h-[1.5em] place-items-center overflow-hidden">
      <span
        key={current}
        className={animating ? "subtitle-flip-exit" : "subtitle-flip-enter"}
      >
        {subtitles[current]}
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <ParticleGrid />
      </div>

      <GlowBackdrop />

      <div className="relative z-10 px-6 text-center">
        <div
          className="hero-fade mb-6 overflow-hidden font-mono text-sm uppercase tracking-[0.1em] text-accent md:text-base"
          style={delay(700)}
        >
          <SubtitleFlipper />
        </div>
        <h1
          className="font-display font-bold leading-[0.9] tracking-tight text-foreground"
          style={{ fontSize: "clamp(4rem, 12vw, 10rem)" }}
        >
          {site.name
            .toUpperCase()
            .split(" ")
            .map((part, i) => (
              <span key={part} className="block overflow-hidden pb-[0.04em]">
                <span className="hero-rise block" style={delay(150 + i * 120)}>
                  {part}
                </span>
              </span>
            ))}
        </h1>
        <AccentDivider
          className="mt-6"
          lineClassName="hero-line"
          lineStyle={delay(650)}
        >
          <p
            className="hero-fade font-mono text-xs tracking-wider text-muted md:text-sm"
            style={delay(900)}
          >
            {site.location}
          </p>
        </AccentDivider>
      </div>

      <a
        href="#about"
        aria-label="Weiter nach unten"
        className="hero-fade absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-accent"
        style={delay(1400)}
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <span className="scroll-cue-track h-10 w-px bg-border" />
      </a>
    </section>
  );
}

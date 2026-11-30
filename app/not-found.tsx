"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Home } from "lucide-react";
import { GlowBackdrop } from "@/components/effects/glow-backdrop";
import { AccentDivider } from "@/components/ui/accent-divider";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Container } from "@/components/ui/container";
import { navLinks } from "@/lib/site";
import { useHydrated } from "@/lib/use-hydrated";

export default function NotFound() {
  const pathname = usePathname();
  // The 404 page is prerendered once, so the requested path is only known
  // in the browser.
  const hydrated = useHydrated();

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-background">
      <GlowBackdrop at="30%" strength={6} fadeFrom="60%" />

      <section className="relative z-10 w-full px-[5vw] pb-24 pt-32">
        <Container className="max-w-[640px] space-y-8 text-center">
          <p className="section-label">404 — Seite nicht gefunden</p>

          <h1
            className="font-display font-bold leading-[0.85] tracking-tight text-foreground"
            style={{ fontSize: "clamp(5rem, 18vw, 9rem)" }}
          >
            404
          </h1>

          <AccentDivider both>
            <p className="meta-label md:text-sm">Not Found</p>
          </AccentDivider>

          <p className="text-lg leading-relaxed text-muted">
            Die angeforderte Route existiert nicht oder wurde verschoben.
          </p>

          <CodeBlock>
            <p className="mb-3 text-muted">
              $ navigate{" "}
              <span className="text-foreground">{hydrated ? pathname : ""}</span>
            </p>
            <p>
              <span className="keyword">Error</span>
              {": "}
              <span className="type">ENOENT</span>
              <span className="text-muted"> — </span>
              <span className="string">route not found</span>
            </p>
          </CodeBlock>

          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
            <Button href="/">
              <Home size={18} />
              Zur Startseite
            </Button>
          </div>

          <div className="space-y-4 pt-4">
            <p className="meta-label">
              Oder schau dich um:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                >
                  <span className="text-link">{link.label}</span>
                  <ArrowRight
                    size={14}
                    className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

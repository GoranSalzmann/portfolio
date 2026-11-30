import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ChipList } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { entryKinds, type Entry, type Fact } from "@/lib/entry";

interface EntryHeroProps {
  entry: Entry;
}

/** Hero for project and hobby detail pages, built from the entry data. */
export function EntryHero({ entry }: EntryHeroProps) {
  const kind = entryKinds[entry.kind];
  const { hero, links } = entry;

  return (
    <Section variant="surface" padding="hero">
      <Container className="space-y-12">
        <div className="space-y-8">
          <Link
            href={kind.indexHref}
            className="inline-flex items-center gap-2 text-link text-accent transition-opacity hover:opacity-80"
          >
            <ArrowLeft size={16} />
            <span>{kind.backLabel}</span>
          </Link>

          <div className="space-y-4">
            <p className="section-label">{entry.label}</p>
            <h1
              className="font-display font-bold leading-[0.9] tracking-tight text-foreground"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
            >
              {entry.title}
            </h1>
            <p className="max-w-3xl font-display text-xl font-medium text-accent md:text-2xl">
              {entry.subtitle}
            </p>
          </div>

          <ChipList items={entry.tags} />

          {links && links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-4 py-2 font-display text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </div>

        {hero ? (
          <figure className="relative overflow-hidden border border-border">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              preload
              sizes="(max-width: 1200px) 90vw, 1200px"
              style={{ objectPosition: hero.focus ?? "center" }}
              className="aspect-[4/3] h-auto w-full object-cover md:aspect-[21/9]"
            />
            <FactStrip facts={entry.facts} className="border-t" />
          </figure>
        ) : (
          <FactStrip facts={entry.facts} className="border" />
        )}
      </Container>
    </Section>
  );
}

function FactStrip({ facts, className }: { facts: Fact[]; className?: string }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-px border-border bg-border sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]",
        className
      )}
    >
      {facts.map((fact) => (
        <div key={fact.label} className="space-y-1 bg-surface px-5 py-4">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">
            {fact.label}
          </dt>
          <dd className="font-display text-sm font-medium text-foreground">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

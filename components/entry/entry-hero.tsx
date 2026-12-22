import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChipList } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { entryKinds, type Entry, type Fact } from "@/lib/entry";
import { reveal } from "@/lib/motion";
import { Morph, MorphTitle } from "@/components/motion/morph";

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
            className="group inline-flex items-center gap-2 text-link text-accent transition-opacity hover:opacity-80"
            {...reveal("left")}
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>{kind.backLabel}</span>
          </Link>

          <div className="space-y-8 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:items-end xl:gap-16 xl:space-y-0">
            <div className="space-y-4">
              <p className="section-label" {...reveal("up", 1)}>
                {entry.label}
              </p>
              <h1
                className="font-display font-bold leading-[0.9] tracking-tight text-foreground"
                style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
              >
                <MorphTitle slug={entry.slug} title={entry.title} />
              </h1>
              <p
                className="max-w-3xl font-display text-xl font-medium text-accent md:text-2xl"
                {...reveal("up", 3)}
              >
                {entry.subtitle}
              </p>
            </div>

            <div className="space-y-8 xl:space-y-6">
              <ChipList items={entry.tags} />

              {links && links.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {links.map((link) => (
                    <Button
                      key={link.href}
                      href={link.href}
                      variant="outline"
                      size="sm"
                    >
                      {link.label}
                      <ArrowUpRight size={14} />
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {hero ? (
          <figure className="relative overflow-hidden border border-border">
            <Morph slug={entry.slug} kind="image">
              <Image
                src={hero.src}
                alt={hero.alt}
                width={hero.width}
                height={hero.height}
                preload
                sizes="(max-width: 1600px) 90vw, 1440px"
                style={{ objectPosition: hero.focus ?? "center" }}
                className="aspect-[4/3] h-auto w-full object-cover md:aspect-[21/9]"
              />
            </Morph>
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
          <dt className="meta-label">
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

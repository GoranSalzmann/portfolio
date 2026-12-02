import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ChipList } from "@/components/ui/chip";
import { cn } from "@/lib/cn";
import { entryHref, type Entry } from "@/lib/entry";
import { Morph } from "@/components/motion/morph";

interface ProjectCardProps {
  entry: Entry;
  caseStudyLabel?: string;
  /** How many of the entry's tags fit on the card. */
  maxTags?: number;
  className?: string;
}

/** Home-page card for a project: cover on top, hover overlay. */
export function ProjectCard({
  entry,
  caseStudyLabel = "Case Study",
  maxTags = 4,
  className,
}: ProjectCardProps) {
  return (
    <Link
      href={entryHref(entry)}
      className={cn(
        "group block overflow-hidden border border-border bg-background transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_48px_-30px_rgb(0_0_0/0.5)] motion-reduce:hover:translate-y-0",
        className
      )}
    >
      <Morph slug={entry.slug} kind="image">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={entry.cover.src}
            alt={entry.cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 flex translate-y-full items-center justify-center bg-background/60 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:translate-y-0">
            <span className="inline-flex translate-y-3 items-center gap-2 text-accent transition-transform delay-100 duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:translate-y-0">
              {caseStudyLabel}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </Morph>
      <div className="space-y-4 p-6">
        <ChipList items={entry.tags.slice(0, maxTags)} />
        <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
          <Morph slug={entry.slug} kind="title">
            <span className="inline-block">{entry.title}</span>
          </Morph>
        </h3>
        <p className="text-sm leading-relaxed text-muted">
          {entry.summary}
        </p>
      </div>
    </Link>
  );
}

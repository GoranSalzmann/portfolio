import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { entryHref, type Entry, type Photo } from "@/lib/entry";
import { Morph } from "@/components/motion/morph";

interface AlbumCardProps {
  entry: Entry;
  /** First image is shown large, the next two stacked beside it. */
  images: [Photo, Photo, Photo];
  cta?: string;
}

/** Home-page feature card for a photo album: text left, collage right. */
export function AlbumCard({ entry, images, cta = "Fotos ansehen" }: AlbumCardProps) {
  const [main, ...side] = images;

  return (
    <Link
      href={entryHref(entry)}
      className="group grid grid-cols-1 border border-border transition-colors hover:border-accent/40 lg:grid-cols-[2fr_3fr]"
    >
      <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
            {entry.label}
          </p>
          <h3 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            <Morph slug={entry.slug} kind="title">
              <span className="inline-block">{entry.title}</span>
            </Morph>
          </h3>
          <p className="leading-relaxed text-muted">{entry.summary}</p>
        </div>
        <div className="space-y-4">
          <p className="meta-label">
            {entry.facts.map((fact) => fact.value).join(" · ")}
          </p>
          <span className="inline-flex items-center gap-2 font-display font-medium text-accent">
            {cta}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>

      <div className="grid h-80 grid-cols-[3fr_2fr] gap-px border-t border-border bg-border sm:h-96 lg:h-auto lg:min-h-[26rem] lg:border-t-0 lg:border-l">
        <Morph slug={entry.slug} kind="image">
          <div className="relative overflow-hidden">
            <Image
              src={main.src}
              alt={main.alt}
              fill
              sizes="(max-width: 1024px) 60vw, 450px"
              className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
            />
          </div>
        </Morph>
        <div className="grid grid-rows-2 gap-px">
          {side.map((image) => (
            <div key={image.src} className="relative overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 40vw, 300px"
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

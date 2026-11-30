"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  /** CSS object-position for the cropped grid tile, e.g. "center 70%". */
  focus?: string;
}

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  className?: string;
}

const COLUMNS = 3;

/** Splits photos in order into columns of near-equal count. */
function splitColumns(photos: GalleryPhoto[]) {
  const size = Math.ceil(photos.length / COLUMNS);
  return Array.from({ length: COLUMNS }, (_, c) =>
    photos.slice(c * size, (c + 1) * size)
  ).filter((column) => column.length > 0);
}

/** Natural column height in units of column width. */
const columnHeight = (column: GalleryPhoto[]) =>
  column.reduce((sum, photo) => sum + photo.height / photo.width, 0);

/**
 * Balanced masonry for mixed phone shots. From `md` up, photos are split in
 * order into three columns; each column keeps the masonry stagger but is
 * stretched or shrunk to the same height, and every photo absorbs its share
 * by cropping (object-cover, optional `focus`). Top and bottom edges stay
 * flush. Below `md` it falls back to a plain uncropped CSS-columns masonry.
 * Clicking a photo opens the uncropped image in a native <dialog> lightbox
 * (←/→/Esc, swipe).
 */
export function PhotoGallery({ photos, className }: PhotoGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const step = useCallback(
    (delta: number) =>
      setIndex((current) =>
        current === null
          ? current
          : (current + delta + photos.length) % photos.length
      ),
    [photos.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const active = index === null ? null : photos[index];
  const columns = splitColumns(photos);
  const targetHeight =
    columns.reduce((sum, column) => sum + columnHeight(column), 0) /
    columns.length;

  return (
    <>
      <div
        className={cn(
          "columns-1 gap-6 sm:columns-2 md:grid md:grid-cols-3 md:items-start",
          className
        )}
      >
        {columns.map((column) => (
          <div
            key={column[0].src}
            className="contents md:flex md:aspect-(--column-ratio) md:flex-col md:gap-6"
            style={
              {
                "--column-ratio": `1 / ${targetHeight}`,
              } as React.CSSProperties
            }
          >
            {column.map((photo) => {
              const i = photos.indexOf(photo);
              return (
                <figure
                  key={photo.src}
                  className="mb-6 flex break-inside-avoid flex-col gap-3 md:mb-0 md:min-h-0 md:[flex:var(--share)_1_0%]"
                  style={
                    {
                      "--share": photo.height / photo.width,
                      "--photo-ratio": `${photo.width} / ${photo.height}`,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    onClick={() => open(i)}
                    className="group relative block aspect-(--photo-ratio) w-full cursor-zoom-in overflow-hidden border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:aspect-auto md:min-h-0 md:flex-1"
                    aria-label={`Foto vergrößern: ${photo.alt}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 400px"
                      style={{ objectPosition: photo.focus ?? "center" }}
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand size={14} />
                    </span>
                  </button>
                  {photo.caption && (
                    <figcaption className="font-mono text-xs leading-relaxed text-muted md:line-clamp-2 md:min-h-[3.25em]">
                      <span className="text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>{" "}
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchStartX.current = null;
        }}
        aria-label="Fotoansicht"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-deep-space/95 p-0 text-bone backdrop:bg-deep-space/80"
      >
        {active && index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 font-mono text-xs uppercase tracking-wider text-stone md:px-6">
              <span>
                <span className="text-amber">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                / {String(photos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center border border-warm-grey text-bone transition-colors hover:border-amber hover:text-amber"
                aria-label="Schließen"
                autoFocus
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="100vw"
                className="h-auto max-h-full w-auto max-w-full object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute left-2 hidden h-12 w-12 items-center justify-center border border-warm-grey bg-deep-space/60 text-bone transition-colors hover:border-amber hover:text-amber md:left-4 md:flex"
                    aria-label="Vorheriges Foto"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute right-2 hidden h-12 w-12 items-center justify-center border border-warm-grey bg-deep-space/60 text-bone transition-colors hover:border-amber hover:text-amber md:right-4 md:flex"
                    aria-label="Nächstes Foto"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6">
              <button
                type="button"
                onClick={() => step(-1)}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-warm-grey text-bone md:hidden"
                aria-label="Vorheriges Foto"
              >
                <ChevronLeft size={18} />
              </button>
              <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-bone/80">
                {active.caption ?? active.alt}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-warm-grey text-bone md:hidden"
                aria-label="Nächstes Foto"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

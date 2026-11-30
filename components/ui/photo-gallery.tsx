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

/**
 * Even photo grid for mixed phone shots: portrait photos are cropped to 3:4,
 * landscape photos span two columns and fill the row height. On a 4-column
 * grid, rows come out flush when each row holds two portraits and one
 * landscape, so order the photos accordingly. Clicking a photo opens the
 * uncropped image in a native <dialog> lightbox (←/→/Esc, swipe).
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

  return (
    <>
      <div
        className={cn(
          "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
          className
        )}
      >
        {photos.map((photo, i) => {
          const landscape = photo.width > photo.height;
          return (
            <figure
              key={photo.src}
              className={cn(
                "flex flex-col gap-3",
                landscape && "sm:col-span-2"
              )}
            >
              <button
                type="button"
                onClick={() => open(i)}
                className={cn(
                  "group relative block w-full cursor-zoom-in overflow-hidden border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  landscape
                    ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:flex-1"
                    : "aspect-[3/4]"
                )}
                aria-label={`Foto vergrößern: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    landscape
                      ? "(max-width: 640px) 100vw, 600px"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  }
                  style={{ objectPosition: photo.focus ?? "center" }}
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={14} />
                </span>
              </button>
              {photo.caption && (
                <figcaption className="line-clamp-2 min-h-[3.25em] font-mono text-xs leading-relaxed text-muted">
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

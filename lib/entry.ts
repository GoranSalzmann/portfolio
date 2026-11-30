import type { Metadata } from "next";

/** An image with known dimensions; used for covers, heroes and galleries. */
export interface Photo {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  /** CSS object-position for cropped tiles, e.g. "center 70%". */
  focus?: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export type EntryKind = "project" | "hobby";

/**
 * Shared shape of everything that gets a detail page: projects (case
 * studies) and hobby entries (photo albums). The page body stays free; hero,
 * home-page card, metadata and navigation are all derived from this.
 */
export interface Entry {
  kind: EntryKind;
  slug: string;
  /** Small kicker above the title, e.g. "Fotoalbum / Motorradfahren". */
  label: string;
  title: string;
  subtitle: string;
  /** One or two sentences for the card on the home page. */
  summary: string;
  tags: string[];
  /** Key facts shown in the hero and on the card. */
  facts: Fact[];
  links?: ExternalLink[];
  /** Image for the home-page card. */
  cover: Photo;
  /** Large image in the hero; falls back to no hero image. */
  hero?: Photo;
  seo: {
    title?: string;
    description: string;
    ogTitle?: string;
    ogDescription?: string;
  };
}

export const entryKinds = {
  project: {
    basePath: "/project",
    indexHref: "/#projects",
    backLabel: "Zurück zu den Projekten",
    allLabel: "Alle Projekte",
    prevLabel: "Vorheriges Projekt",
    nextLabel: "Nächstes Projekt",
  },
  hobby: {
    basePath: "/hobby",
    indexHref: "/#hobbies",
    backLabel: "Zurück zu den Hobbies",
    allLabel: "Alle Hobbies",
    prevLabel: "Vorheriger Beitrag",
    nextLabel: "Nächster Beitrag",
  },
} satisfies Record<EntryKind, Record<string, string>>;

export const entryHref = (entry: Pick<Entry, "kind" | "slug">) =>
  `${entryKinds[entry.kind].basePath}/${entry.slug}`;

export function entryMetadata(entry: Entry): Metadata {
  const image = entry.hero ?? entry.cover;
  return {
    title: entry.seo.title ?? entry.title,
    description: entry.seo.description,
    openGraph: {
      title: entry.seo.ogTitle ?? entry.title,
      description: entry.seo.ogDescription ?? entry.seo.description,
      // Projects get a generated image from their route's opengraph-image.tsx
      // (see lib/og-entry.tsx); hobby albums use their photo.
      ...(entry.kind === "hobby" && {
        images: [{ url: image.src, width: image.width, height: image.height }],
      }),
    },
  };
}

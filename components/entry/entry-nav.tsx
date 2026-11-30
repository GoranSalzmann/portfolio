import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { adjacentEntries } from "@/lib/entries";
import { entryHref, entryKinds, type Entry } from "@/lib/entry";

interface EntryNavProps {
  entry: Pick<Entry, "kind" | "slug">;
}

const linkClass =
  "inline-flex items-center gap-3 border border-border px-6 py-3 text-foreground transition-colors hover:border-accent hover:text-accent";

/** Footer navigation: previous/next entry of the same kind, else back. */
export function EntryNav({ entry }: EntryNavProps) {
  const kind = entryKinds[entry.kind];
  const { prev, next } = adjacentEntries(entry);

  return (
    <Section variant="surface" className="py-20">
      <Container
        className={cn(
          "flex flex-col items-center gap-6 md:flex-row",
          prev || next ? "justify-between" : "justify-center"
        )}
      >
        {prev ? (
          <Link href={entryHref(prev)} className={linkClass}>
            <ArrowLeft size={16} />
            <div className="text-left">
              <p className="mb-0.5 text-xs text-muted">{kind.prevLabel}</p>
              <p className="font-display text-sm font-medium">{prev.title}</p>
            </div>
          </Link>
        ) : (
          <Link href={kind.indexHref} className={linkClass}>
            <ArrowLeft size={16} />
            <span className="font-display text-sm font-medium">
              {kind.allLabel}
            </span>
          </Link>
        )}

        {next && (
          <Link href={entryHref(next)} className={linkClass}>
            <div className="text-right">
              <p className="mb-0.5 text-xs text-muted">{kind.nextLabel}</p>
              <p className="font-display text-sm font-medium">{next.title}</p>
            </div>
            <ArrowRight size={16} />
          </Link>
        )}
      </Container>
    </Section>
  );
}

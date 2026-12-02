import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { adjacentEntries } from "@/lib/entries";
import { entryHref, entryKinds, type Entry } from "@/lib/entry";
import { reveal } from "@/lib/motion";

interface EntryNavProps {
  entry: Pick<Entry, "kind" | "slug">;
}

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
        {...reveal("up")}
      >
        {prev ? (
          <Button href={entryHref(prev)} variant="outline" className="gap-3">
            <ArrowLeft size={16} />
            <div className="text-left">
              <p className="mb-0.5 font-body text-xs font-normal text-muted">{kind.prevLabel}</p>
              <p className="text-sm">{prev.title}</p>
            </div>
          </Button>
        ) : (
          <Button href={kind.indexHref} variant="outline" className="gap-3">
            <ArrowLeft size={16} />
            <span className="text-sm">
              {kind.allLabel}
            </span>
          </Button>
        )}

        {next && (
          <Button href={entryHref(next)} variant="outline" className="gap-3">
            <div className="text-right">
              <p className="mb-0.5 font-body text-xs font-normal text-muted">{kind.nextLabel}</p>
              <p className="text-sm">{next.title}</p>
            </div>
            <ArrowRight size={16} />
          </Button>
        )}
      </Container>
    </Section>
  );
}

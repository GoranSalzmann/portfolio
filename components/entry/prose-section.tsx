import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Fact } from "@/lib/entry";

interface ProseSectionProps {
  label?: string;
  title?: string;
  paragraphs: string[];
  /** Optional sidebar, e.g. a <FactSheet>. */
  aside?: React.ReactNode;
}

/**
 * Introductory running text. Without an aside the header sits left of the
 * text; with one, header and text share the left column.
 */
export function ProseSection({
  label,
  title,
  paragraphs,
  aside,
}: ProseSectionProps) {
  const text = paragraphs.map((paragraph) => (
    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
  ));

  return (
    <Section>
      {aside ? (
        <Container className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-8">
            <SectionHeader label={label} title={title} />
            <div className="space-y-6 leading-relaxed text-muted">{text}</div>
          </div>
          {aside}
        </Container>
      ) : (
        <Container className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHeader label={label} title={title} />
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {text}
          </div>
        </Container>
      )}
    </Section>
  );
}

interface FactSheetProps {
  title?: string;
  facts: Fact[];
}

/** Bordered key/value list for a ProseSection sidebar. */
export function FactSheet({ title = "Steckbrief", facts }: FactSheetProps) {
  return (
    <aside className="border border-border">
      <p className="border-b border-border px-6 py-4 section-label">{title}</p>
      <dl className="divide-y divide-border">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="grid grid-cols-[7.5rem_1fr] gap-4 px-6 py-3.5"
          >
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">
              {fact.label}
            </dt>
            <dd className="text-sm text-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

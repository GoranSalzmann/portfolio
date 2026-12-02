import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";

interface ContentSectionProps {
  id?: string;
  label?: string;
  title?: string;
  intro?: string;
  variant?: "default" | "surface";
  /** Extra classes for the inner container, e.g. a narrower max width. */
  containerClassName?: string;
  children: React.ReactNode;
}

/** The common section frame: section, container, header, then content. */
export function ContentSection({
  id,
  label,
  title,
  intro,
  variant,
  containerClassName,
  children,
}: ContentSectionProps) {
  return (
    <Section id={id} variant={variant}>
      <Container className={cn("space-y-12", containerClassName)}>
        <SectionHeader label={label} title={title} subtitle={intro} />
        <div className="space-y-12" {...reveal("up", 2)}>
          {children}
        </div>
      </Container>
    </Section>
  );
}

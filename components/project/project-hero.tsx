import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ChipList } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

interface ProjectHeroProps {
  title: string;
  subtitle: string;
  tags: string[];
  year: string;
  duration: string;
  status: string;
  backHref?: string;
  /** Optional external links (repository, docs, demo) shown under the meta line. */
  links?: { label: string; href: string }[];
}

export function ProjectHero({
  title,
  subtitle,
  tags,
  year,
  duration,
  status,
  backHref = "/#projects",
  links,
}: ProjectHeroProps) {
  return (
    <Section variant="surface" padding="hero">
      <Container>
        <div className="space-y-8">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-link text-accent transition-opacity hover:opacity-80"
          >
            <ArrowLeft size={16} />
            <span>Zurück</span>
          </Link>

          <div className="space-y-4">
            <h1
              className="font-display font-bold leading-[0.9] tracking-tight text-foreground"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
            >
              {title}
            </h1>
            <p className="font-display text-xl font-medium text-accent md:text-2xl">
              {subtitle}
            </p>
          </div>

          <ChipList items={tags} />

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted">
            <span>Jahr: {year}</span>
            <span>|</span>
            <span>Dauer: {duration}</span>
            <span>|</span>
            <span>Status: {status}</span>
          </div>

          {links && links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-4 py-2 font-display text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}

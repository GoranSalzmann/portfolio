import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ChipList } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

interface HobbyHeroProps {
  label: string;
  title: string;
  subtitle: string;
  tags: string[];
  facts: { label: string; value: string }[];
  image: { src: string; alt: string; width: number; height: number };
  backHref?: string;
}

export function HobbyHero({
  label,
  title,
  subtitle,
  tags,
  facts,
  image,
  backHref = "/#hobbies",
}: HobbyHeroProps) {
  return (
    <Section variant="surface" padding="hero">
      <Container className="space-y-12">
        <div className="space-y-8">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-link text-accent transition-opacity hover:opacity-80"
          >
            <ArrowLeft size={16} />
            <span>Zurück zu den Hobbies</span>
          </Link>

          <div className="space-y-4">
            <p className="section-label">{label}</p>
            <h1
              className="font-display font-bold leading-[0.9] tracking-tight text-foreground"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
            >
              {title}
            </h1>
            <p className="max-w-3xl font-display text-xl font-medium text-accent md:text-2xl">
              {subtitle}
            </p>
          </div>

          <ChipList items={tags} />
        </div>

        <figure className="relative overflow-hidden border border-border">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            preload
            sizes="(max-width: 1200px) 90vw, 1200px"
            className="aspect-[4/3] h-auto w-full object-cover object-[center_75%] md:aspect-[21/9]"
          />
          <dl className="grid grid-cols-1 gap-px border-t border-border bg-border sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="space-y-1 bg-surface px-5 py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  {fact.label}
                </dt>
                <dd className="font-display text-sm font-medium text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </figure>
      </Container>
    </Section>
  );
}

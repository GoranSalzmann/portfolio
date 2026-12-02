import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AlbumCard } from "@/components/entry/album-card";
import { Card } from "@/components/ui/card";
import { ComingSoon } from "@/components/ui/coming-soon";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { entryHref } from "@/lib/entry";
import { featuredHobbyEntry as featured, hobbies } from "@/lib/hobbies";
import { sectionLabel } from "@/lib/site";
import { reveal } from "@/lib/motion";

export function HobbiesSection() {
  return (
    <Section id="hobbies">
      <Container>
        <SectionHeader
          label={sectionLabel("hobbies")}
          subtitle="Was ich außerhalb des Terminals mache."
          className="mb-8"
        />
        <div {...reveal("up")}>
          <AlbumCard entry={featured} images={featured.highlights} />
        </div>
        <div {...reveal("fade")}>
          <ComingSoon variant="strip" className="my-8">
            Bilder zu Astrofotografie &amp; 3D-Printing folgen
          </ComingSoon>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((hobby, i) => (
            <div key={hobby.title} {...reveal("up", i, 100)}>
              <Card hover className="group h-full space-y-6 p-8">
                <div className="flex h-10 w-10 items-center justify-center border border-border transition-colors duration-300 group-hover:border-accent/40">
                  <hobby.icon size={20} className="text-accent" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  {hobby.title}
                </h3>
                <p className="leading-relaxed text-muted">
                  {hobby.shortDescription}
                </p>
                <div className="space-y-4 text-sm leading-relaxed text-muted">
                  {hobby.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
                {hobby.entries?.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={entryHref(entry)}
                    className="inline-flex items-center gap-2 text-sm text-link"
                  >
                    {entry.title}
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

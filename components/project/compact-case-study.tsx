import { EntryHero } from "@/components/entry/entry-hero";
import { EntryNav } from "@/components/entry/entry-nav";
import { GallerySection } from "@/components/entry/gallery-section";
import { FactSheet, ProseSection } from "@/components/entry/prose-section";
import { PageTransition } from "@/components/motion/page-transition";
import { ProjectFeatures } from "@/components/project/project-features";
import {
  ProjectProcess,
  type ProcessStep,
} from "@/components/project/project-process";
import { ProjectShowcase } from "@/components/project/project-showcase";
import {
  ProjectTechStack,
  type StackGroup,
} from "@/components/project/project-tech-stack";
import { BulletList } from "@/components/ui/bullet-list";
import { ContentSection } from "@/components/ui/content-section";
import type { Entry, Fact, Photo } from "@/lib/entry";

interface CompactCaseStudyProps {
  entry: Entry;
  showcase: { photo: Photo; url: string; caption: string };
  intro: { paragraphs: string[]; facts: Fact[] };
  features: { title: string; description: string }[];
  stats: Fact[];
  gallery: { title: string; intro: string; photos: Photo[] };
  inside: { title: string; intro: string; steps: ProcessStep[] };
  limits: { intro: string; items: string[] };
  stack: { intro: string; groups: StackGroup[] };
}

/**
 * Body of a case study for a small, self-contained project: what it is, what
 * it does, screenshots, how it works, where it stops and what it is built
 * with. Larger projects compose their page from the blocks directly.
 */
export function CompactCaseStudy({
  entry,
  showcase,
  intro,
  features,
  stats,
  gallery,
  inside,
  limits,
  stack,
}: CompactCaseStudyProps) {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <EntryHero entry={entry} />

        <ProjectShowcase
          {...showcase.photo}
          morphSlug={entry.slug}
          url={showcase.url}
          caption={showcase.caption}
        />

        <ProseSection
          title="Das Projekt"
          paragraphs={intro.paragraphs}
          aside={<FactSheet facts={intro.facts} />}
        />

        <ProjectFeatures title="Was es kann" features={features} stats={stats} />

        <GallerySection
          label="01 / Einblicke"
          title={gallery.title}
          intro={gallery.intro}
          layout="grid"
          aspect="screen"
          photos={gallery.photos}
        />

        <ProjectProcess
          label="02 / Technik"
          title={inside.title}
          intro={inside.intro}
          steps={inside.steps}
        />

        <ContentSection
          label="03 / Grenzen"
          title="Was es nicht ist"
          intro={limits.intro}
        >
          <BulletList
            className="max-w-3xl space-y-3 xl:grid xl:max-w-none xl:grid-cols-2 xl:gap-x-16 xl:gap-y-3 xl:space-y-0"
            items={limits.items}
          />
        </ContentSection>

        <ProjectTechStack
          label="04 / Tech Stack"
          title="Womit es gebaut ist"
          intro={stack.intro}
          groups={stack.groups}
        />

        <EntryNav entry={entry} />
      </main>
    </PageTransition>
  );
}

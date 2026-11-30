import Link from "next/link";
import { ArrowRight, Bike, Box, Camera } from "lucide-react";
import { HobbyFeature } from "@/components/hobby/hobby-feature";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { sachsenring2026 } from "@/lib/hobbies/sachsenring-2026";

const photo = (name: string) => {
  const found = sachsenring2026.photos.find((p) => p.src.endsWith(`/${name}.webp`));
  if (!found) throw new Error(`Missing Sachsenring photo: ${name}`);
  return found;
};
const paddock = photo("paddock");
const podium = photo("sprint-podium");

const hobbies: {
  icon: typeof Bike;
  title: string;
  shortDescription: string;
  paragraphs: string[];
  link?: { label: string; href: string };
}[] = [
  {
    icon: Bike,
    title: "Motorradfahren",
    shortDescription: "Kopf frei bekommen.",
    paragraphs: [
      "Wenn der Schreibtisch zu viel wird, eine Runde auf dem Bike.",
      "Und einmal im Jahr: MotoGP live an der Strecke.",
    ],
    link: { label: "Sachsenring 2026", href: sachsenring2026.href },
  },
  {
    icon: Camera,
    title: "Astrofotografie",
    shortDescription: "Nachthimmel fotografieren.",
    paragraphs: [
      "Lange Belichtungen, Tracking, Nachbearbeitung.",
    ],
  },
  {
    icon: Box,
    title: "3D-Printing",
    shortDescription: "Ideen in Kunststoff bringen.",
    paragraphs: [
      "CAD, Slicing, Drucken – vom Modell bis zum fertigen Teil.",
    ],
  },
];

export function HobbiesSection() {
  return (
    <Section id="hobbies">
      <Container>
        <SectionHeader
          label="03 / Hobbies"
          subtitle="Was ich außerhalb des Terminals mache."
          className="mb-8"
        />
        <HobbyFeature
          href={sachsenring2026.href}
          kicker="Fotoalbum / Motorradfahren"
          title={sachsenring2026.title}
          description={`${sachsenring2026.event}: ein Samstag mit Qualifying und Tissot Sprint – von der Tribüne bis zum Podium.`}
          meta={`${sachsenring2026.dates} · ${sachsenring2026.photos.length} Fotos`}
          images={[sachsenring2026.cover, paddock, podium]}
        />
        <div className="mt-8 mb-8 flex items-center justify-center gap-4 border border-border px-6 py-4">
          <div className="h-px w-[40px] bg-accent" />
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Bilder zu Astrofotografie &amp; 3D-Printing folgen
          </p>
          <div className="h-px w-[40px] bg-accent" />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((hobby) => (
            <Card key={hobby.title} hover className="space-y-6 p-8">
              <div className="flex h-10 w-10 items-center justify-center border border-border">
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
              {hobby.link && (
                <Link
                  href={hobby.link.href}
                  className="inline-flex items-center gap-2 text-sm text-link"
                >
                  {hobby.link.label}
                  <ArrowRight size={14} />
                </Link>
              )}
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

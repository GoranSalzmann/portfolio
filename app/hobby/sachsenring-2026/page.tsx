import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HobbyHero } from "@/components/hobby/hobby-hero";
import { Container } from "@/components/ui/container";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { sachsenring2026 as trip } from "@/lib/hobbies/sachsenring-2026";

export const metadata: Metadata = {
  title: "MotoGP Sachsenring 2026 — Mike Karl",
  description:
    "Fotos vom Liqui Moly Motorrad Grand Prix Deutschland 2026 am Sachsenring: Strecke, Fahrerlager, Sprint-Podium und Campingplätze.",
  openGraph: {
    title: "MotoGP am Sachsenring 2026",
    description: "Ein Wochenende Motorrad-WM in Sachsen – in Bildern.",
    images: [
      {
        url: trip.hero.src,
        width: trip.hero.width,
        height: trip.hero.height,
      },
    ],
  },
};

export default function Sachsenring2026Page() {
  return (
    <main className="min-h-screen bg-background">
      <HobbyHero
        label="Hobby / Motorradfahren"
        title={trip.title}
        subtitle={trip.event}
        tags={["MotoGP", "Tissot Sprint", "Sachsenring", "Fotoalbum"]}
        facts={[
          { label: "Datum", value: trip.dates },
          { label: "Ort", value: trip.location },
          { label: "Fotos", value: `${trip.photos.length} Aufnahmen` },
        ]}
        image={trip.hero}
      />

      <Section>
        <Container className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_2fr]">
          <SectionHeader label="Das Wochenende" />
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              Wer selbst Motorrad fährt, muss die MotoGP einmal live gesehen
              haben. Im Fernsehen wirkt alles glatt und kontrolliert – an der
              Strecke hört und spürt man erst, wie brutal schnell die Bikes
              wirklich sind.
            </p>
            <p>
              Der Sachsenring ist dafür ideal: eng, kurvig, mit Naturtribünen
              direkt an der Strecke. Drei Tage Training, Qualifying, Tissot
              Sprint und Rennen, dazu Sonne, Sonnenbrand und Campingplätze bis
              zum Horizont.
            </p>
          </div>
        </Container>
      </Section>

      <Section variant="surface">
        <Container className="space-y-12">
          <SectionHeader
            label="Galerie"
            title="In Bildern"
            subtitle="Zum Vergrößern ein Foto anklicken – mit den Pfeiltasten oder per Wischen geht es weiter."
          />
          <PhotoGallery photos={trip.photos} />
        </Container>
      </Section>

      <Section className="py-20">
        <Container className="flex justify-center">
          <Link
            href="/#hobbies"
            className="inline-flex items-center gap-3 border border-border px-6 py-3 text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft size={18} />
            <span className="font-display font-medium">Zurück zu den Hobbies</span>
          </Link>
        </Container>
      </Section>
    </main>
  );
}

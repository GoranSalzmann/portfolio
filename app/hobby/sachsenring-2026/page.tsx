import type { Metadata } from "next";
import { EntryHero } from "@/components/entry/entry-hero";
import { EntryNav } from "@/components/entry/entry-nav";
import { GallerySection } from "@/components/entry/gallery-section";
import { ProseSection } from "@/components/entry/prose-section";
import { entryMetadata } from "@/lib/entry";
import { sachsenring2026 as trip } from "@/lib/hobbies/sachsenring-2026";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = entryMetadata(trip);

export default function Sachsenring2026Page() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <EntryHero entry={trip} />

        <ProseSection
          label="Der Samstag"
          paragraphs={[
            "Wer selbst Motorrad fährt, muss die MotoGP einmal live gesehen haben. Im Fernsehen wirkt alles glatt und kontrolliert – an der Strecke hört und spürt man erst, wie brutal schnell die Bikes wirklich sind.",
            "Der Sachsenring ist dafür ideal: eng, kurvig, die Zuschauer sitzen nah an der Strecke. Unser Tag war der Samstag mit Qualifying und Tissot Sprint – dazu Sonne und Sonnenbrand.",
          ]}
        />

        <GallerySection
          variant="surface"
          label="Galerie"
          title="In Bildern"
          intro="Zum Vergrößern ein Foto anklicken – mit den Pfeiltasten oder per Wischen geht es weiter."
          photos={trip.photos}
        />

        <EntryNav entry={trip} />
      </main>
    </PageTransition>
  );
}

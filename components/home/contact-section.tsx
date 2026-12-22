import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { SectionHeader } from "@/components/ui/section-header";
import { sectionLabel, site } from "@/lib/site";
import { reveal } from "@/lib/motion";

export function ContactSection() {
  return (
    <Section id="contact">
      <Container>
        <div className="max-w-2xl space-y-8 xl:grid xl:max-w-none xl:grid-cols-[1fr_2fr] xl:gap-12 xl:space-y-0">
          <SectionHeader label={sectionLabel("contact")} />
          <div className="max-w-2xl space-y-8">
            <p
              className="text-lg leading-relaxed text-muted"
              {...reveal("up", 1)}
            >
              Fragen zu meinen Projekten, Austausch über Technik oder einfach
              Hallo sagen? Schreiben Sie mir gerne.
            </p>
            <div
              className="flex flex-col items-start gap-6 sm:flex-row sm:items-center"
              {...reveal("up", 2)}
            >
              <Button href={`mailto:${site.email}`}>
                <Mail size={18} />
                Kontakt aufnehmen
              </Button>
              <TextLink
                href={`mailto:${site.email}`}
                className="font-mono text-sm"
              >
                {site.email}
              </TextLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

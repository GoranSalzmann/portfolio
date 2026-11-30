import { BrowserFrame } from "@/components/ui/browser-frame";
import { Container } from "@/components/ui/container";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

interface ProjectScreensProps {
  label?: string;
  title?: string;
  intro?: string;
  desktop: Shot & { url?: string };
  mobile: Shot;
}

/** Desktop screenshot next to the same view on a phone. */
export function ProjectScreens({
  label,
  title,
  intro,
  desktop,
  mobile,
}: ProjectScreensProps) {
  return (
    <Section>
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_280px]">
          <div className="space-y-3">
            <BrowserFrame
              src={desktop.src}
              alt={desktop.alt}
              width={desktop.width}
              height={desktop.height}
              url={desktop.url}
              sizes="(max-width: 1024px) 100vw, 880px"
            />
            {desktop.caption && (
              <p className="font-mono text-xs text-muted">{desktop.caption}</p>
            )}
          </div>
          <div className="space-y-3">
            <PhoneFrame
              src={mobile.src}
              alt={mobile.alt}
              width={mobile.width}
              height={mobile.height}
            />
            {mobile.caption && (
              <p className="text-center font-mono text-xs text-muted">
                {mobile.caption}
              </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

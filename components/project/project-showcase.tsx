import { BrowserFrame } from "@/components/ui/browser-frame";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Morph } from "@/components/motion/morph";

interface ProjectShowcaseProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  url?: string;
  caption?: string;
  /** Entry slug; the screenshot morphs from that entry's card image. */
  morphSlug?: string;
}

/** Large lead screenshot directly under the hero, pulled up into it. */
export function ProjectShowcase({
  src,
  alt,
  width,
  height,
  url,
  caption,
  morphSlug,
}: ProjectShowcaseProps) {
  const frame = (
    <BrowserFrame
      src={src}
      alt={alt}
      width={width}
      height={height}
      url={url}
      eager
      sizes="(max-width: 1400px) 100vw, 1400px"
    />
  );

  return (
    <Section padding="none" className="relative pb-20 md:pb-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/3 bg-surface"
      />
      <Container wide className="relative">
        {morphSlug ? (
          <Morph slug={morphSlug} kind="image">
            {frame}
          </Morph>
        ) : (
          frame
        )}
        {caption && (
          <p className="mt-4 font-mono text-xs text-muted">{caption}</p>
        )}
      </Container>
    </Section>
  );
}

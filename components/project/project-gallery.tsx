import { Container } from "@/components/ui/container";
import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ProjectGalleryProps {
  title?: string;
  label?: string;
  intro?: string;
  images: GalleryImage[];
  /** "video" crops to 4:3, "screen" keeps 5:3 desktop screenshots intact. */
  aspect?: "video" | "screen";
  variant?: "default" | "surface";
}

export function ProjectGallery({
  title = "Galerie",
  label,
  intro,
  images,
  aspect = "video",
  variant = "default",
}: ProjectGalleryProps) {
  return (
    <Section variant={variant}>
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />
        <div
          className={cn(
            "grid grid-cols-1 gap-6",
            aspect === "screen"
              ? "sm:grid-cols-2 lg:grid-cols-3"
              : "md:grid-cols-3"
          )}
        >
          {images.map((image) => (
            <figure key={image.src} className="space-y-3">
              <ImageFrame
                src={image.src}
                alt={image.alt}
                hover
                aspect={aspect}
                fill
              />
              {image.caption && (
                <figcaption className="font-mono text-xs text-muted">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}

import { Container } from "@/components/ui/container";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Photo } from "@/lib/entry";

interface GallerySectionProps {
  label?: string;
  title?: string;
  intro?: string;
  photos: Photo[];
  layout?: "masonry" | "grid";
  aspect?: "photo" | "screen";
  variant?: "default" | "surface";
}

/** Section with header and a PhotoGallery (lightbox included). */
export function GallerySection({
  label,
  title = "Galerie",
  intro,
  photos,
  layout,
  aspect,
  variant = "default",
}: GallerySectionProps) {
  return (
    <Section variant={variant}>
      <Container className="space-y-12">
        <SectionHeader label={label} title={title} subtitle={intro} />
        <PhotoGallery photos={photos} layout={layout} aspect={aspect} />
      </Container>
    </Section>
  );
}

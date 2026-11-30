import { ContentSection } from "@/components/ui/content-section";
import { PhotoGallery } from "@/components/ui/photo-gallery";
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
    <ContentSection variant={variant} label={label} title={title} intro={intro}>
      <PhotoGallery photos={photos} layout={layout} aspect={aspect} />
    </ContentSection>
  );
}

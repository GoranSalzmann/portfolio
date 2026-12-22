import { entryOgAlt, entryOgImage } from "@/lib/og-entry";
import { ogContentType, ogSize } from "@/lib/og";
import { scree } from "@/lib/projects/scree";

export const alt = entryOgAlt(scree);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return entryOgImage(scree);
}

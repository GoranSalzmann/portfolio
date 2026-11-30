import { entryOgAlt, entryOgImage } from "@/lib/og-entry";
import { ogContentType, ogSize } from "@/lib/og";
import { tincan } from "@/lib/projects/tincan";

export const alt = entryOgAlt(tincan);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return entryOgImage(tincan);
}

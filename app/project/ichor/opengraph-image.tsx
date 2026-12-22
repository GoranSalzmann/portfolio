import { entryOgAlt, entryOgImage } from "@/lib/og-entry";
import { ogContentType, ogSize } from "@/lib/og";
import { ichor } from "@/lib/projects/ichor";

export const alt = entryOgAlt(ichor);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return entryOgImage(ichor);
}

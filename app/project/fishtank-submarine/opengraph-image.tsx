import { entryOgAlt, entryOgImage } from "@/lib/og-entry";
import { ogContentType, ogSize } from "@/lib/og";
import { fishtankSubmarine } from "@/lib/projects/fishtank-submarine";

export const alt = entryOgAlt(fishtankSubmarine);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return entryOgImage(fishtankSubmarine);
}

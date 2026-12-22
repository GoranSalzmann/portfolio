import { entryOgAlt, entryOgImage } from "@/lib/og-entry";
import { ogContentType, ogSize } from "@/lib/og";
import { filamentRack } from "@/lib/projects/filament-rack";

export const alt = entryOgAlt(filamentRack);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return entryOgImage(filamentRack);
}

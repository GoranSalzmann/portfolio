import { entryOgAlt, entryOgImage } from "@/lib/og-entry";
import { ogContentType, ogSize } from "@/lib/og";
import { godbox } from "@/lib/projects/godbox";

export const alt = entryOgAlt(godbox);
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return entryOgImage(godbox);
}

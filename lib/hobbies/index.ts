import { Bike, Box, Camera, type LucideIcon } from "lucide-react";
import type { Entry } from "@/lib/entry";
import { sachsenring2026 } from "@/lib/hobbies/sachsenring-2026";

/** Hobby detail pages (photo albums), in display order. */
export const hobbyEntries = [sachsenring2026];

/** The featured album on the home page. */
export const featuredHobbyEntry = sachsenring2026;

export interface Hobby {
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  paragraphs: string[];
  /** Detail pages belonging to this hobby. */
  entries?: Entry[];
}

export const hobbies: Hobby[] = [
  {
    icon: Bike,
    title: "Motorradfahren",
    shortDescription: "Kopf frei bekommen.",
    paragraphs: [
      "Wenn der Schreibtisch zu viel wird, eine Runde auf dem Bike.",
      "Und einmal im Jahr: MotoGP live an der Strecke.",
    ],
    entries: [sachsenring2026],
  },
  {
    icon: Camera,
    title: "Astrofotografie",
    shortDescription: "Nachthimmel fotografieren.",
    paragraphs: ["Lange Belichtungen, Tracking, Nachbearbeitung."],
  },
  {
    icon: Box,
    title: "3D-Printing",
    shortDescription: "Ideen in Kunststoff bringen.",
    paragraphs: ["CAD, Slicing, Drucken – vom Modell bis zum fertigen Teil."],
  },
];

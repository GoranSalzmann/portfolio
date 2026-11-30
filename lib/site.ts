import { pad2 } from "@/lib/format";

export const site = {
  name: "Mike Karl",
  location: "Grafenau, Germany",
  email: "karl.mike2002@gmail.com",
  github: "https://github.com/GoranSalzmann",
  linkedin: "https://www.linkedin.com/in/mike-karl-a58925381/",
};

/** Home-page sections in page order; drives the nav and section numbers. */
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projekte", href: "/#projects" },
  { label: "Hobbies", href: "/#hobbies" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Kontakt", href: "/#contact" },
];

/**
 * Numbered section label, e.g. "02 / Ausgewählte Projekte". The number comes
 * from the section's position in `navLinks`, so menu and page always agree.
 */
export function sectionLabel(id: string, title?: string) {
  const index = navLinks.findIndex((link) => link.href === `/#${id}`);
  if (index === -1) throw new Error(`Unknown home section: ${id}`);
  return `${pad2(index + 1)} / ${title ?? navLinks[index].label}`;
}

export const socialLinks = [
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
] as const;

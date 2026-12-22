# Mike Karl — Portfolio

Source code for my personal portfolio. This repo is a showcase of how I structure and write frontend code — not a template to self-host.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4

---

## Architecture

Single-scroll landing page with anchor navigation, plus detail pages for project case studies and hobby photo albums. All routes are static; there is no CMS and no dynamic `[slug]` route, because every detail page composes its own body.

| Route | Description |
|-------|-------------|
| `/` | Landing — About, Projects, Hobbies, Timeline, Contact |
| `/project/tincan` | Case study: Tin Can (self-hosted voice & text chat) |
| `/project/filament-rack` | Case study: Filament Rack (3D printing filament inventory) |
| `/project/godbox` | Case study: Godbox (3D falling sand god game) |
| `/project/fishtank-submarine` | Case study: Fishtank Submarine (3D browser game) |
| `/project/scree` | Case study: Scree (voxel showcase page, fictional product) |
| `/project/ichor` | Case study: Ichor One (promo page, fictional product) |
| `/hobby/sachsenring-2026` | Photo album: MotoGP at the Sachsenring |

### Entries: projects and hobbies

Projects and hobby albums share one data model, `Entry` in [`lib/entry.ts`](lib/entry.ts): title, subtitle, label, summary, tags, facts, links, cover and hero image, SEO fields. Each entry has its own data file; registries list them in display order:

```
lib/projects/<slug>.ts            → lib/projects/index.ts  (projects)
lib/hobbies/sachsenring-2026.ts   → lib/hobbies/index.ts   (hobbyEntries, hobby cards)
```

Everything around the page body is derived from that data:

- **Hero** — `EntryHero`
- **Home-page cards** — `ProjectCard`, `AlbumCard`
- **Metadata** — `entryMetadata()` (title, description, Open Graph image)
- **Footer navigation** — `EntryNav` with `adjacentEntries()` from [`lib/entries.ts`](lib/entries.ts)

The body in between stays free: Tin Can composes the case-study blocks itself, the smaller projects share `CompactCaseStudy`, and the Sachsenring page uses a prose section and a photo gallery.

### Adding an entry

1. Create a data file in `lib/projects/` or `lib/hobbies/` that `satisfies Entry`.
2. Add it to the registry in the matching `index.ts`.
3. Create `app/project/<slug>/page.tsx` or `app/hobby/<slug>/page.tsx` with `export const metadata = entryMetadata(entry)`, then `<EntryHero>`, your content and `<EntryNav>`.

Global config (name, nav, social links) lives in [`lib/site.ts`](lib/site.ts). The home-page section numbers ("02 / …") are derived from the order of `navLinks` via `sectionLabel()`.

---

## Project structure

```
app/
├── layout.tsx              # Root layout, fonts, metadata + title template
├── page.tsx                # Home — composes all sections
├── not-found.tsx           # Styled 404 page
├── project/<slug>/         # One folder per case study
└── hobby/sachsenring-2026/ # Sachsenring photo album

components/
├── ui/                     # Primitives (Section, ContentSection, Button, Chip, …)
├── entry/                  # Shared blocks for projects and hobbies
├── project/                # Case-study blocks
├── home/                   # Landing page sections
├── layout/                 # Header, Footer, SocialLinks
├── theme/                  # Theme provider, toggle, no-flash script
└── effects/                # Particle grid, glow backdrop

lib/
├── entry.ts                # Entry/Photo types, kinds, entryMetadata()
├── entries.ts              # adjacentEntries()
├── projects/, hobbies/     # Entry data and registries
├── site.ts                 # Global site config, sectionLabel()
├── theme.ts                # Theme preference storage
├── use-media-query.ts      # useMediaQuery(), useReducedMotion()
├── use-hydrated.ts         # useHydrated() for browser-only values
├── links.ts                # External-link rules
├── format.ts               # pad2()
└── cn.ts                   # Tailwind class merge helper
```

---

## Components

Small, composable building blocks. Repeated patterns live in one component each instead of being copied between pages.

**UI primitives** (`components/ui/`): `Container` · `Section` · `SectionHeader` · `ContentSection` · `Card` · `Chip` / `ChipList` / `Badge` · `Button` · `TextLink` · `SmartLink` · `BulletList` · `AccentDivider` · `ComingSoon` · `QuoteBlock` · `CodeBlock` · `StatGrid` · `FeatureGrid` · `ComparisonBar` · `Timeline` · `BrowserFrame` · `PhoneFrame` · `PhotoGallery`

- `SmartLink` decides link behaviour in one place: internal routes use `next/link`, `mailto:` stays in the tab, web links open in a new tab. `Button` and `TextLink` build on it.
- `ContentSection` is the standard section frame (section, container, header, content).
- `PhotoGallery` has a balanced masonry layout for photos and a fixed-ratio grid for screenshots; both open a lightbox.

**Entry blocks** (`components/entry/`):

| Component | Purpose |
|-----------|---------|
| `EntryHero` | Back link, label, title, tags, links, hero image and fact strip |
| `EntryNav` | Previous / next entry of the same kind, else back to the overview |
| `ProseSection` / `FactSheet` | Intro text, optionally with a fact sheet sidebar |
| `GallerySection` | Section with a `PhotoGallery` |
| `ProjectCard` | Home-page card for a project |
| `AlbumCard` | Home-page feature card for a photo album |

**Case-study blocks** (`components/project/`):

| Component | Purpose |
|-----------|---------|
| `CompactCaseStudy` | Whole page body for a small project: intro, features, gallery, technique, limits, stack |
| `ProjectShowcase` | Large lead screenshot in a browser frame |
| `ProjectFeatures` | Feature cards + stat grid |
| `ProjectArchitecture` | Architecture planes: path and failure impact |
| `ProjectTechStack` | Stack grouped by layer, with reasons |
| `ProjectDecisions` | ADR cards with measured comparisons |
| `ProjectProcess` | Numbered development steps + quote |
| `ProjectHistory` | Dated project log with versions |
| `ProjectScreens` | Desktop + phone screenshot |

---

## Design system

Light and dark theme with an amber accent. The toggle offers System, Light and Dark; an inline script applies the stored choice before first paint. Tokens are defined in [`app/globals.css`](app/globals.css). Components only use the semantic tokens, which switch with the theme:

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `background` | `#f4f1eb` | `#0f0e0c` | Page background |
| `surface` | `#ebe6dc` | `#1a1917` | Alternate sections, cards |
| `border` | `#d4cfc4` | `#2a2926` | Hairlines |
| `foreground` | `#0f0e0c` | `#e8e6e3` | Body text |
| `muted` | `#8a8680` | `#8a8680` | Secondary text |
| `accent` | `#e86101` | `#e86101` | Accent, CTAs, tags |

**Fonts:** Space Grotesk (display) · Inter (body) · IBM Plex Mono (labels, code)

**Shared styles:** `.chip` · `.section-label` · `meta-label` (utility) · `.text-link` · `.code-block` · `shadow-frame`

Motion respects `prefers-reduced-motion`: the particle grid and subtitle animation are replaced by static fallbacks.

---

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

---

## License

All rights reserved.

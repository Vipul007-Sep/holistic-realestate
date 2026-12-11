# Design system: Emerald Signature

Chosen direction: **Concept B**, from the design exploration. A live preview is at `/design-system`.

## Principles

- Built from the logo: arches, a gold ribbon (the bridge curve) and three pillars (the three towers).
- Generous whitespace. Large photography. Asymmetric layouts.
- Gold is a detail, not a decoration. No decorative gold borders, glass effects or heavy gradients.
- Motion only where it helps. Everything respects "reduce motion".
- The logo is **never** recoloured, stretched or redrawn. On dark green it sits on an ivory plate.

## Colour tokens (`src/app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| emerald | #063D32 | Hero and footer surfaces, primary buttons |
| emerald-deep | #04281F | Hover states, darkest panels |
| emerald-soft | #0E5543 | Image placeholders |
| gold | #C5A15B | Ribbon, accents, gold button. Not for small text on ivory |
| gold-ink | #7A5C1C | Gold-toned small text on ivory (readable) |
| ivory | #F5F0E6 | Page background |
| ivory-2 | #EAE2D0 | Alternate sections |
| paper | #FFFBF1 | Cards and forms |
| charcoal | #17231F | Body text |
| muted | #55645B | Secondary text |

The brief's four tokens are used as given. Extra shades were added only where text contrast or hover states needed them.

## Typography

- Headings: **Bodoni Moda** (variable). Italic is used for single emphasised words.
- Body and interface: **Manrope** (variable).
- Property figures use tabular numbers so columns line up.

## Components so far

`Container`, `Eyebrow`, `ButtonLink`, `Button` (primary, gold, outline, outlineLight), `ArchFrame` (arch, leaf-left, leaf-right, soft), `Arc` (ribbon), `Pillars`, `SiteNav`, `SiteFooter`.

## Accessibility rules

- Visible keyboard focus on every control.
- Text contrast of at least 4.5:1. Use `gold-ink` for gold-toned small text.
- Every image has meaningful `alt` text. Decorative shapes are hidden from screen readers.

## Photography rules

- Developer images are shown only with authorisation, and labelled "artist impression" where they are renders.
- Do not reuse one image for different projects.
- Keep the original files; the site serves resized WebP/AVIF versions.

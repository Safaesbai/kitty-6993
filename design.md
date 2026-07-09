# DSIN — Design System

Institutional redesign for the Direction des Systèmes d'Information du Numérique
(Ministère de l'Équipement et de l'Eau, Royaume du Maroc). Goal: formal, trustworthy,
modern government-tech look. Navy blue & gold, institutional.

## Typography
- Display/headings: "Playfair Display" (serif, formal, institutional weight) — falls back to a strong serif.
- Body/UI: "Poppins" — clean, readable, modern.
- Generous line-height (1.6–1.8) for body copy, tight for large headings.

## Color
- `--navy-950: #071B33` — darkest ink, footer/backgrounds
- `--navy-900: #0B2A4A` — primary brand
- `--navy-700: #123A63` — secondary surfaces
- `--navy-500: #1F5A96` — links / mid accents
- `--gold-500: #C6972B` — primary accent (institutional gold)
- `--gold-300: #E4C77A` — light gold, highlights on dark
- `--paper: #F7F5EF` — warm off-white page background (not stark white)
- `--surface: #FFFFFF` — card surfaces
- `--ink: #16233A` — body text
- `--ink-muted: #5B6B84` — secondary text
- `--line: rgba(11,42,74,0.12)` — hairline borders

No purple, no cookie-cutter rounded-card grids without hierarchy — use a strong navy band
for header/footer, a thin gold rule as a recurring institutional signature under section titles.

## Layout
- Fixed top bar: dual seals (ministry + kingdom emblem) left, title block right, thin gold
  underline. Sticky, subtle shadow on scroll.
- Hero: dark navy band with gold-rule accent, mission statement + objectives as a numbered
  list, not generic bullet cards.
- Sections alternate `--paper` and `--surface` backgrounds for rhythm, each headed by an
  eyebrow label + gold rule + serif heading.
- News: large featured carousel with dark gradient caption overlay, gold dot indicators.
- Projects/Agenda: two-column institutional dossier layout, numbered gold badges.
- Team: photo cards with gold-ring avatar, formal typographic hierarchy.
- Contact: split layout, dark navy info panel + light form panel.
- Footer: full navy band with seals, and gold hairline top border.

## Motion
- One staggered fade/slide-up on load per section (CSS/Framer via `motion` where used).
- Subtle hover lift on cards/buttons only — no scattered micro animations.

## Components
- Buttons: solid navy with gold text on hover invert, or solid gold on navy backgrounds.
- Badges/eyebrows: uppercase, letter-spaced, gold on navy / navy on paper.
- Dividers: 2px gold rule, 48–64px wide, under every section heading.

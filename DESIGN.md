# Design System

## Mode

Experience — o trabalho e a evolução profissional de Victor Pedro são o conteúdo principal; a interface deve apoiar a exploração e não competir com os projectos.

## Direction

Editorial Minimalista com detalhes técnicos contidos. A direcção e os wireframes em `docs/11-referencias-visuais.md` a `docs/18-especificacao-visual-final.md` são a autoridade visual deste projecto.

## Palette

### Light

- Page: `#F7F8F5`
- Surface: `#FFFFFF`
- Surface subtle: `#EEF1EC`
- Text: `#18201D`
- Muted text: `#5D6963`
- Accent: `#2F6B50`
- Accent hover: `#245641`
- Accent subtle: `#DCEADF`
- Border: `#D7DDD8`
- Focus: `#1769AA`

### Dark

Documented as a future option in `docs/13-sistema-de-design.md`; not part of this first implementation.

## Typography

- `DM Sans` for interface and body.
- `IBM Plex Mono` only for technical labels and metadata.
- Maximum two type families.

## Layout

- Content width: `1120px`.
- 12-column desktop, 8-column tablet, 4-column mobile.
- Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px`.
- Mobile side gutter: `20px`; tablet: `32px`; desktop: `48px`.
- Section spacing: `96px` desktop and `64px` mobile.

## Components

- Buttons: one primary and one outlined secondary style; minimum 48px height.
- Links: green accent, visible underline interaction, keyboard-visible focus.
- Project entries: editorial rows or asymmetric layouts; no repetitive decorative cards.
- Tags: subtle surface with technical monospace label.
- Navigation: compact desktop links; accessible expandable mobile menu.

## Motion

- CSS transitions for hover and focus only.
- No scroll reveal, parallax, looping animation, or motion needed to understand content.
- Honour `prefers-reduced-motion`.

## Content

Do not fabricate projects, images, milestones, technology proficiency, education, experience, or contact details. If the owner elects to show an empty section, state plainly that its content is pending confirmation.

# Design Brief

## Conceptual Direction
"Campus Command Center" — Professional, data-driven dashboard. Green represents institutional trust and academic growth; white provides clarity. Minimalist, information-first interface designed for productivity.

## Tone & Purpose
Refined minimalism for a college ERP portal. Productive, authoritative. No decoration; maximum information density with intentional visual hierarchy through typography, color, and spacing.

## Palette (OKLCH)

| Name            | L     | C     | H     | Usage                              |
| --------------- | ----- | ----- | ----- | ---------------------------------- |
| Primary Green   | 0.42  | 0.18  | 141   | Main CTAs, sidebar active, accents |
| Secondary Navy  | 0.28  | 0.08  | 260   | Sidebar background, depth          |
| Accent Emerald  | 0.55  | 0.25  | 150   | Success states, highlights, active |
| Background      | 0.98  | 0.01  | 0     | Page background, light mode        |
| Foreground      | 0.2   | 0.02  | 150   | Body text, dark text               |
| Muted           | 0.92  | 0.02  | 0     | Inactive states, subtle backgrounds|
| Destructive     | 0.55  | 0.22  | 25    | Errors, absent attendance, danger  |

## Typography

| Role    | Font         | Usage                          |
| ------- | ------------ | ------------------------------ |
| Display | Figtree      | Headings, page titles, labels  |
| Body    | DM Sans      | Body text, tables, descriptions|
| Mono    | GeistMono    | Code, attendance logs, details |

## Structural Zones

| Zone        | Treatment                                          |
| ----------- | -------------------------------------------------- |
| Sidebar     | Navy background with white text, green accents     |
| Header      | White with subtle border-bottom, logo & user menu |
| Content     | White background with striped tables, bordered cards |
| Card Group  | Separated by subtle dividers, consistent padding   |
| Footer      | Minimal, background blend with content             |

## Component Patterns
- **Tables:** Bordered frame, striped rows (light/medium), sortable headers with green underline
- **Status Badges:** Inline with icon + text; green/amber/red semantic colors
- **Form Fields:** White background with border, green focus ring
- **Modals:** Semi-opaque overlay, white card with shadow
- **Sidebar Items:** Icon + text, green underline on active, hover highlight

## Shape Language
- **Radius:** `0.5rem` base (md=6px, sm=4px, xs=2px)
- **Spacing:** 4px grid-based rhythm
- **Shadows:** Minimal, subtle elevation only on cards and popovers

## Differentiation
Striped data tables with explicit borders. Color-coded attendance percentages. Sidebar with clear section grouping. Status indicators communicate at a glance (green ✓, amber ⚠, red ✗). No decorative gradients or animations; pure functional clarity.

## Motion
Single, smooth transition across all interactive states: `0.3s cubic-bezier(0.4, 0, 0.2, 1)`. Button presses, menu toggles, focus states.

## Constraints
- No raw hex colors; all via OKLCH tokens
- No generic blue; green institution identity
- Tables always bordered and striped
- Status always color-coded (semantic)
- Mobile-first responsive (hamburger menu on sidebar)

## Signature Detail
Intersection of green primary color with data-first table design: status badges inline with content, clear attendance percentages with contextual colors, sidebar as institutional anchor.


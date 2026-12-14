---
name: PrakritiFold Compostables
description: Industrial cornstarch, unbleached kraft, and botanical moss packaging design system for Indian B2B compostable bag trade.
colors:
  botanical-moss: "#255238"
  botanical-moss-deep: "#1B3E2A"
  earth-clay: "#C25E32"
  earth-clay-ink: "#9E431B"
  cornstarch-film: "#F6F3EC"
  unbleached-kraft: "#EBE4D6"
  deep-soil: "#1B211A"
  husk-olive: "#5A6157"
  fiber-hairline: "#D6CEBE"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  spec-tabular:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
rounded:
  industrial: "4px"
  card: "6px"
  panel: "8px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.botanical-moss}"
    textColor: "{colors.cornstarch-film}"
    rounded: "{rounded.industrial}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.botanical-moss-deep}"
  button-secondary:
    backgroundColor: "{colors.unbleached-kraft}"
    textColor: "{colors.deep-soil}"
    rounded: "{rounded.industrial}"
    padding: "10px 16px"
  badge-quote-count:
    backgroundColor: "{colors.earth-clay-ink}"
    textColor: "{colors.cornstarch-film}"
    rounded: "{rounded.industrial}"
    padding: "2px 6px"
  surface-card:
    backgroundColor: "{colors.unbleached-kraft}"
    textColor: "{colors.deep-soil}"
    rounded: "{rounded.card}"
    padding: "24px"
  badge-compliance:
    backgroundColor: "{colors.unbleached-kraft}"
    textColor: "{colors.botanical-moss}"
    rounded: "{rounded.industrial}"
    padding: "4px 12px"
---

# Design System: PrakritiFold Compostables

## Overview

**Creative North Star: "The Industrial Sample Ledger"**

PrakritiFold Compostables treats digital wholesale packaging like an Indian manufacturer's physical sample ledger: matte cornstarch film sheets laid over unbleached kraft cartons, separated by crisp fiber rules, stamped with CPCB registration codes, and scannable in seconds by kirana, supermarket, and D2C buyers. Every surface prioritizes immediate specification clarity—bag inches, load capacity in kilograms, micron thickness, and minimum order quantity—over decorative storytelling.

The system rejects generic sustainability clichés and SaaS templates alike. It refuses dark-mode neon themes, frosted glass cards, bouncy 24px pills, single-word italic headline accents, tracked uppercase eyebrows, and monospace micro-label costumes. Authority comes from disciplined warm-paper materiality, flat tonal layering, tabular numerals in clean sans-serif type, and strictly zero-price RFQ calls to action.

**Key Characteristics:**
- Matte cornstarch film (`#F6F3EC`) and unbleached kraft (`#EBE4D6`) grounds paired with a static `0.03` SVG grain texture
- Deep charcoal-olive ink (`#1B211A`) for high-legibility trade scanning without pure `#000000` harshness
- Botanical Moss (`#255238`) as the sole primary action and CPCB compliance anchor, with Earth Clay (`#C25E32`) reserved for quote-cart counts and active highlights
- Two-font system pairing `Bricolage Grotesque` headlines with `Plus Jakarta Sans` UI copy and `tabular-nums` technical measurements
- Tight industrial radii (`4px` to `8px`) and crisp `1px` fiber borders (`#D6CEBE`) instead of ambient card shadows

## Colors

The palette reproduces physical bio-compostable PBAT/cornstarch film, kraft shipping cartons, and Indian topsoil under daylight.

### Primary
- **Botanical Moss** (`#255238`): Primary CTA buttons, active compliance indicators, text selection background, and focus outlines.

### Secondary
- **Earth Clay** (`#C25E32`) & **Earth Clay Ink** (`#9E431B`): `#C25E32` serves for decorative strokes and non-text highlights; `#9E431B` (`>=5.07:1` WCAG AA) carries Quote Cart count badges, active chip fills, required indicators, and inline validation errors.

### Neutral
- **Cornstarch Film** (`#F6F3EC`): Primary page background and text on dark moss or clay surfaces.
- **Unbleached Kraft** (`#EBE4D6`): Secondary surfaces, specification containers, compliance bars, and secondary button fills.
- **Deep Soil** (`#1B211A`): Primary headings, body copy, and high-contrast ink anchor.
- **Husk Olive** (`#5A6157`): Secondary captions, dimension labels, and muted metadata.
- **Fiber Hairline** (`#D6CEBE`): Structural `1px` dividers, table rules, and container borders.

### Named Rules
**The Two-Job Accent Rule.** Botanical Moss (`#255238`) owns every primary commitment action; Earth Clay (`#C25E32`) never competes as a primary button fill and appears only on cart count badges and high-intent active highlights.

## Typography

**Display & Body/Spec Fonts:** `Bricolage Grotesque` (weights 500, 600, 700) for headings, paired with `Plus Jakarta Sans` (weights 400, 500, 600) using `font-variant-numeric: tabular-nums` across body text, UI controls, dimensions, microns, load capacities, and CPCB/ISO identifiers.

### Hierarchy
- **Display** (600 weight, 3rem / 48px desktop, 1.08 line-height, -0.025em tracking): Hero statements limited to 4–8 direct words with balanced wrapping.
- **Headline** (600 weight, 1.5rem / 24px, 1.2 line-height, -0.025em tracking): Section headers and container titles.
- **Body** (400–500 weight, 1rem / 16px, 1.6 line-height): Concise 1–2 sentence trade explanations capped at comfortable reading measure.
- **Spec Tabular** (500 weight, 0.75rem–0.875rem, `tabular-nums`): Bag dimensions (`16" × 20"`), gauge (`50 micron`), load (`5 kg`), MOQ (`25 kg`), and CPCB/ISO codes aligned cleanly in lists and tables.

## Layout

Content sits inside a centered single-column ledger (`max-w-6xl`, `1152px` cap) with responsive horizontal padding (`20px` mobile, `32px` desktop) and asymmetric splits where 3D product visuals accompany concise specs. Hairline `1px` borders divide header metadata, spec rows, and page bands cleanly so mobile (`390px`) and desktop (`1440px`) maintain zero horizontal overflow.

## Elevation & Depth

Surface hierarchy relies on flat tonal stepping—Cornstarch Film (`#F6F3EC`) against Unbleached Kraft (`#EBE4D6`)—bounded by `1px` Fiber Hairline (`#D6CEBE`) borders. Interactive product cards and spec containers stay flat with zero ambient drop shadows; soft elevation shadows are reserved exclusively for floating overlays such as the slide-over Quote Cart drawer and Size Guide modal.

## Shapes

Every element follows industrial packaging precision: `4px` (`--radius-industrial`) for buttons, badges, inputs, and swatch frames; `6px` (`--radius-card`) for product and specification cards; and `8px` (`--radius-panel`) for modals and drawers. Borders remain crisp `1px solid #D6CEBE` across all surfaces.

## Components

- **Primary Action Button:** Solid Botanical Moss (`#255238`) with Cornstarch Film (`#F6F3EC`) label, `4px` radius, `10px 20px` padding, plain active verb text without arrow chrome, darkening to `#1B3E2A` on hover and ringed with `2px solid #255238` (`2px` offset) on `:focus-visible`.
- **Secondary Spec / Action Button:** Unbleached Kraft (`#EBE4D6`) fill with `1px solid #D6CEBE` border, Deep Soil (`#1B211A`) text, `4px` radius, `10px 16px` padding, stepping border contrast on hover.
- **Quote Count Badge:** Compact Earth Clay (`#C25E32`) square-rounded pill (`4px` radius, `2px 6px` padding) displaying tabular numerals in `#F6F3EC`.
- **Compliance Badge:** Inline sentence-case badge on Unbleached Kraft (`#EBE4D6`) with `1px` Fiber Hairline border and Botanical Moss (`#255238`) tabular text (`CPCB Certified, IS/ISO 17088, Made in India`).
- **Specification Card:** Flat Unbleached Kraft (`#EBE4D6`) container with `6px` radius, `1px solid #D6CEBE` border, `24px` padding, and internal `1px` fiber row dividers.

## Do's and Don'ts

### Do:
- **Do** use Botanical Moss (`#255238`) for primary CTAs and reserve Earth Clay (`#C25E32`) for quote count badges and active highlights.
- **Do** render all bag dimensions, micron gauges, load weights, and CPCB/ISO codes in `Plus Jakarta Sans` with `tabular-nums`.
- **Do** keep button labels plain and action-led (`Explore Bags`, `Add to Quote Cart`, `Request Bulk Quote`).
- **Do** maintain flat `1px` `#D6CEBE` hairline framing on cards and reserve soft shadows strictly for drawers and modals.
- **Do** enforce strictly zero prices or currency symbols across every UI token, card, and metadata block.

### Don't:
- **Don't** italicize or recolor a single word inside a heading for editorial emphasis.
- **Don't** place tracked-out ALL-CAPS eyebrows or middle-dot strings (`A · B · C`) above headings.
- **Don't** append arrow chrome (`->` or `→`) to buttons or links by default.
- **Don't** introduce monospace fonts for everyday specification labels.
- **Don't** use dark-mode neon palettes, glassmorphic blur cards, drop-shadowed SaaS cards, or `24px` bubbly pill radii.

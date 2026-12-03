---
name: Joanna Navarro / Bready Web Studios
description: A career site built like a candy-coloured subscription-box launch, with chunky type, round colour fields and objects that turn as you scroll.
colors:
  paper: "#ffffff"
  ink: "#1c1424"
  ink-2: "#4a3f56"
  cream: "#fff6d6"
  yellow: "#ffd24a"
  yellow-2: "#faed8f"
  pink: "#fd48f2"
  pink-2: "#ffdbfd"
  pink-ink: "#b0139f"
  aqua: "#1ce8ed"
  aqua-2: "#a6f6f8"
  aqua-ink: "#077a7e"
  lilac: "#9586b7"
  lilac-2: "#e6dff7"
  lilac-ink: "#5b4a8c"
  blob-pink: "#ff8af6"
  blob-pink-soft: "#ffc4fc"
  blob-aqua: "#c9fbfc"
  blob-lilac: "#d6cbf3"
  slab-lilac: "#7d6ca8"
  slab-aqua: "#12bcc1"
  slab-ink: "#3a2d47"
  slab-pink: "#c21fb6"
  mug-handle: "#e33bd8"
  toast-crust: "#c27a2c"
  toast-core: "#a8651f"
  toast-crumb: "#fbe6b4"
  toast-hole: "#e9c483"
typography:
  display:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(56px, 8.6vw, 132px)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  display-part:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(64px, 13vw, 200px)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(44px, 6.4vw, 96px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(36px, 4.4vw, 64px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1
  note:
    fontFamily: "Caveat, Segoe Print, Bradley Hand, cursive"
    fontSize: "clamp(22px, 2.2vw, 28px)"
    fontWeight: 600
    lineHeight: 1.05
  display-s:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(48px, 7.4vw, 112px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  section:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.6vw, 84px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  title-s:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(28px, 3vw, 44px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  price:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(60px, 6vw, 84px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  price-s:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(52px, 5vw, 68px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  sticker:
    fontFamily: "Gabarito, Figtree, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.6vw, 24px)"
    fontWeight: 800
    lineHeight: 1
  lead:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(18px, 1.6vw, 21px)"
    fontWeight: 400
    lineHeight: 1.55
  body-s:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  small:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.2
  note-l:
    fontFamily: "Caveat, Segoe Print, Bradley Hand, cursive"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 600
    lineHeight: 1.05
rounded:
  join: "10px"
  face: "8px"
  xl: "clamp(32px, 5vw, 64px)"
  lg: "32px"
  sticker: "28px"
  card: "26px"
  md: "20px"
  tile: "18px"
  pill: "999px"
spacing:
  gutter: "clamp(12px, 1.6vw, 20px)"
  wrap-inline: "clamp(20px, 4vw, 48px)"
  panel: "clamp(28px, 5vw, 72px)"
  section: "clamp(64px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-white:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  nav-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  nav-pill-hover:
    backgroundColor: "{colors.yellow-2}"
  nav-pill-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 7px"
  panel:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.panel}"
  card:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "14px 14px 20px"
    width: "250px"
  contact-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "18px 28px"
  contact-row-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    rounded: "{rounded.xl}"
---

# Design System: Joanna Navarro / Bready Web Studios

## Overview

**Creative North Star: "The Candy Subscription Box"**

The site opens like a candy-coloured subscription box: flat fields of sunflower yellow, hot pink, aqua and lilac sit on white paper, each with very round corners and a wavy blob one tint lighter inside. Everything on top of those fields is chunky and friendly. Headlines are heavy rounded grotesque set tight and huge, controls are fat pills, cards and stickers rest slightly tilted and straighten when touched, and a handwritten script adds the occasional aside. All type is a near-black aubergine ink, never grey on colour. The world follows aardvarkbookclub.com in spirit (pill nav, arrow-cap buttons, floating 3D objects that turn with scroll) and swaps in its own palette and free, self-hosted faces.

Density is low and the scale is loud. A section is usually one idea: one giant headline, one field of colour, one row of stickers or cards. Depth comes from real 3D CSS slabs in the hero, soft aubergine-tinted ambient shadows under lifted things, and the tilt itself, not from gradients or glass. Motion is scroll-scrubbed and smoothed, with words that rise once on load and a ticker tape that runs; with reduced motion everything rests in its final pose and nothing moves.

The world is light-only (`color-scheme: light`); the earlier dark mode was dropped on purpose. The same world carries into the printable A4 CV (yellow header field, pink pill section labels, lilac tag chips) and the CV drawer on the home page.

**Key Characteristics:**
- Flat candy fields on white, each with a same-hue lighter blob; no gradients.
- Ink-only type at 900 weight, tight leading (0.82 to 0.95) and negative tracking.
- Pills and circles for every control; 999px radius is the default shape of interaction.
- Tilted stickers and cards (between -3deg and 3deg) that straighten and lift on hover.
- CSS-built 3D slabs that turn with scroll, smoothed, with a slow idle bob.
- Caveat handwritten asides, rotated, in lilac-ink or ink.
- Light-only.

## Colors

Four candy hues, each in three strengths (field, soft field, readable ink), on white paper with one near-black aubergine ink.

### Primary
- **Sunflower Yellow** (yellow): the signature field. Home and projects hero panels, the CV drawer header, the first sticker and card in every colour cycle, pricing closing call to action, the CV sheet header. Also the type colour on the ink footer and on ink "all" cards.
- **Butter** (yellow-2): blob tint inside yellow panels, nav pill hover, the soft yellow package and term sticker on pricing.

### Secondary
- **Hot Pink** (pink): the action colour. Every primary pill button and arrow cap, the printer button, the ticker tape under "Professional", the toolkit panel, the highlighted pricing package, `::selection`, the CV tab glow, the pricing hero `mark`.
- **Pink Blush** (pink-2): soft field for the experience panel, bakery panel, cards and stickers in the cycle.
- **Magenta Ink** (pink-ink): the readable pink. Chart sell-out line, close-button hover. Use it whenever pink must carry meaning as a line or text on white.

### Tertiary
- **Aqua** (aqua): the hero chart slab face only; the full-strength aqua is too loud for fields.
- **Pool** (aqua-2): contact panel, pricing hero, cards, stickers, the contact-row tag chip.
- **Deep Teal** (aqua-ink): readable aqua for chart series on white.
- **Lilac** (lilac): browser-slab bar, inventory bars, the scrollbar thumb, the idle printer LED.
- **Lavender Mist** (lilac-2): Instagram panel, add-ons panel, cards, stickers, the printer body, disabled carousel arrows, CV tag chips.
- **Plum Ink** (lilac-ink): the default note colour on white, the logo's script "by Joanna Navarro", disabled arrow glyphs.

### Neutral
- **Paper** (paper): page background and the "white" inside colour: chips, logo tiles, contact rows, nav pills.
- **Aubergine Ink** (ink): all type, focus outlines, the footer field, the active nav pill, hover fill of every pill, carousel arrows, row rules.
- **Smoke Plum** (ink-2): secondary text (9:1 on white): card captions, legends, struck-out prices.
- **Cream** (cream): small text on the ink footer and ink cards, and the backdrop behind the CV sheet on screen.

### Named Rules
**The Same-Hue Blob Rule.** A panel's blob is the same hue one step lighter than its field (yellow under butter, pink under #ff8af6, pink-2 under #ffc4fc, aqua-2 under #c9fbfc, lilac-2 under #d6cbf3). Never a second hue, never a gradient.

**The Ink-On-Candy Rule.** Type on any candy field is ink. The only inversions are yellow or cream on an ink field and paper on an ink hover. Full-strength pink, aqua and lilac never carry text on white; the -ink variants do.

**The Colour Cycle Rule.** Repeated stickers and cards walk the palette in order yellow, pink-2, aqua-2, lilac-2 (cards), so no two neighbours share a field.

## Typography

**Display Font:** Gabarito, variable 400 to 900, self-hosted (with Figtree, system-ui)
**Body Font:** Figtree, variable 300 to 900, self-hosted (with system-ui, -apple-system, Segoe UI)
**Note Font:** Caveat 600, self-hosted (with Segoe Print, Bradley Hand, cursive)

**Character:** A heavy rounded grotesque shouting in candy-shop sizes, a friendly geometric sans that stays calm underneath, and a quick felt-tip hand for the margins. All three faces live in `assets/fonts` as latin and latin-ext woff2 subsets; Gabarito and Figtree are preloaded.

### Hierarchy
- **Display Part** (900, clamp(64px, 13vw, 200px), 0.82): the "Professional" and "Personal" part titles that sit above the ticker tapes.
- **Display** (900, clamp(56px, 8.6vw, 132px), 0.88): page hero headlines, three short lines, words rising in on load.
- **Headline** (900, clamp(44px, 6.4vw, 96px), 0.95): section heads; the toolkit's stacked words and the footer word run larger.
- **Title** (900, clamp(36px, 4.4vw, 64px)): panel and about headings, book cover titles (clamp(32px, 3.4vw, 48px)), employer names.
- **Body** (400, 18px, 1.55): running text, capped at 34ch for ledes and 48 to 60ch for paragraphs; ledes and section intros step up to 20 to 21px.
- **Label** (700 to 800, 13.5 to 16px, Figtree): pills, chips, buttons, tags, legends, receipts. Never uppercase, never tracked out.
- **Note** (Caveat 600, clamp(22px, 2.2vw, 28px), 1.05, rotated -4 to -5deg): handwritten asides.

### Named Rules
**The Heavy Only Rule.** Gabarito appears at 800 to 900 only, with negative tracking (-0.01em to -0.045em) and leading under 1. Lighter display weights do not exist in this world.

**The Tabular Money Rule.** Prices, facts and figures use tabular numerals.

## Layout

Content sits in a 1280px wrap with clamp(20px, 4vw, 48px) inline padding. Colour panels sit inside the page with a gutter of clamp(12px, 1.6vw, 20px) on every side, so the white paper always shows round their corners. The hero panel is "full": it runs under the sticky pill nav (pulled up 64px), loses its top corners, and keeps its bottom ones.

Sections breathe with clamp(64px, 9vw, 128px) above; part titles get even more (clamp(72px, 10vw, 140px)). Section heads are centred; panels and grids are left-aligned. The personal area is a 12-column grid of panels in 7/5 and 5/7 pairs. The ticker tapes bleed past the wrap edge and run at -2deg (pink) and 1.6deg (yellow).

Responsive steps: 1100px enlarges the hero slabs and moves side notes inline; 1000px stacks the hero, about, work and experience to one column; 860px releases the sticky nav and wraps the pills into a scrolling row (44px targets); 620px shrinks slabs and turns contact rows into 28px-radius blocks; 480px tightens nav pills.

## Elevation & Depth

Depth is a hybrid of real 3D, tilt and soft ambient shadow. The hero carries CSS-built slabs (front, back and four coloured edge faces in `preserve-3d` under a 1300px perspective) that turn with scroll. Everything else is flat at rest except things that are picked up: cards, books and nav pills cast a soft aubergine-tinted shadow that deepens on hover. There are no hard offset shadows and no glass.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 6px 18px rgba(28,20,36,.10)`): logo and nav pills hovering over the page.
- **Rest** (`box-shadow: 0 10px 24px rgba(28,20,36,.08)`): tilted cards at rest; books use `0 14px 30px rgba(28,20,36,.10)`.
- **Lifted** (`box-shadow: 0 26px 40px rgba(28,20,36,.16)`): cards and books on hover, together with rotate(0) and a 6 to 8px rise.
- **Tinted** (`box-shadow: 0 24px 44px rgba(176,19,159,.22)` pink; `0 18px 40px rgba(91,74,140,.14)` lilac): a lifted object takes its field's hue (featured package, receipt).
- **Glow** (`drop-shadow(0 0 8px rgba(253,72,242,.75)) drop-shadow(0 0 22px rgba(253,72,242,.5))`, pulsing): the CV tab only.

### Named Rules
**The Picked-Up Rule.** Shadows belong to objects that are tilted, floating or being touched. Panels and fields never cast shadows.

**The Real Slab Rule.** A 3D object is built with actual edge faces of a darker shade of its face colour, so its thickness shows as it turns. No faked perspective images.

## Shapes

Everything is round. Panels use clamp(32px, 5vw, 64px); the drawer and big cards 30 to 32px; stickers and facts 28px; cards 26px; logo tiles 18px; the chart well 20px. Every control (nav, buttons, chips, contact rows, tags, printer body) is a 999px pill, and every icon control (carousel arrows, close, step numbers) is a circle. The pill button is split: a left pill and a right arrow cap with 10px inner corners and a 3px gap, so the cap reads as a separate tab. Rules are 3px ink (experience) or dotted and dashed ink at low alpha (receipt, package footer). Wavy SVG blobs, stretched with `preserveAspectRatio="none"`, are the only organic silhouette.

## Components

### Buttons
Fat, candy, and split.
- **Shape:** left pill (999px 10px 10px 999px) plus arrow cap (10px 999px 999px 10px), 48px tall, 3px apart.
- **Primary:** pink field, ink label in Figtree 700 16px, 22px inline padding; cap is 48px wide with an 18px stroked arrow.
- **Hover / Focus:** both halves fill ink with paper text; the arrow nudges 3px right on the shared ease. Focus is a 3px ink outline, 4px offset, pill-shaped.
- **White:** same shape on paper, for use on pink or other loud fields.
- **Icon controls:** 52px ink circles with paper glyphs (carousel arrows), scale 1.06 on hover, lilac-2 with lilac-ink when disabled; 44px ink circle close.

### Chips
- **Style:** paper pill on a candy field, ink Figtree 700 at 13.5 to 14.5px (focus areas, tags, units, meta). On paper they invert to a lilac-2 or aqua-2 pill.
- **State:** static; chips are labels, not filters.

### Cards / Containers
- **Panel:** a candy field with the xl radius, clamp(28px, 5vw, 72px) padding (32px 22px on phones), optional blob, no shadow.
- **Client card:** 250px, 26px radius, tilted by the colour cycle (-3, 2, -1.5, 3deg), square paper logo tile inside, title in Gabarito 900 26px and caption in ink-2. The "all" card is ink with yellow type.
- **Book:** a 30px-radius cover tilted -2deg or 1.5deg carrying tags, a title, body and an illustrative chart in a paper well.
- **Stickers:** numbered method steps (pill, Gabarito 800, paper number disc), facts (28px radius, 44px figure), pricing terms. All tilt and lift.

### Navigation
- **Style:** sticky row 12px from the top, transparent between pieces: the paper logo pill on the left (Gabarito 900 with a Caveat "by Joanna Navarro" in plum ink, hidden under 860px), paper pills on the right, each with the Float shadow.
- **States:** hover fills butter and rises 2px; the current page is an ink pill with paper type.
- **Mobile:** under 860px the nav scrolls with the page and the pills become a horizontally scrolling row with 44px targets.

### Contact Rows
Big paper pills that read as one line of Gabarito 900 (clamp(22px, 3vw, 40px)) with a small aqua-2 tag chip at the end; the CV row is pink. Hover fills ink with yellow type and slides 6px right.

### Ticker Tape
A full-bleed tilted band of pink or yellow carrying a repeated Gabarito 800 sentence separated by ink dots, running 40s linear and pausing on hover. Screen readers get the sentence once; reduced motion shows it as static wrapped text.

### Hero Slabs
Five CSS-built slabs in a 1300px perspective stage: a lilac browser window, an ink code window, an aqua bar-chart card, a slice of toast and a pink coffee mug with steam (the coffee shows on its top edge when it tips). The CV lives only in the glowing edge tab, not in the hero. Each declares a resting rotation and a turn across its section's pass (`data-base`, `data-turn`, `data-y`, `data-bob`); `motion.js` eases toward the scroll target by 8.5% a frame and adds a 7px idle bob. Only sections on screen animate. Reduced motion renders the mid-scroll pose once.

### Toolkit Stack
On the hot pink panel, skill names stack centred as giant Gabarito 900 words that drift left or right (120 to 170px) as the panel scrolls past, grouped under Caveat labels.

### CV Tab and Printer Drawer
A paper page tab with a folded pink-2 corner, tilted -6deg, fixed to the right edge and pulsing with the pink Glow. It opens a right-side dialog (32px left corners, yellow head, ink close circle) holding a printer photo. Printing begins only when the visitor presses "Print my CV" or clicks the printer: the LED blinks pink, the CV preview feeds out of the slot in 16 steps over 2.4s, then the PDF downloads. Nothing prints on open.

### Footer
An ink panel with the xl radius and yellow type: a giant word (clamp(44px, 11vw, 168px), leading 0.85) over a cream row of small links. The stats link is the plain word "flour", undecorated until hover, with no label or title that reveals what it is.

### Handwritten Notes
Caveat 600 in plum ink on white or ink on colour, rotated -5deg from the left edge (-4deg when centred), max 18ch. Notes comment on the content beside them ("one runs as three live systems", "12 years, two companies"); on wide screens a section-head note floats off to the left of the centred heading.

### Imagery and Rasters
The world is drawn in CSS and inline SVG; rasters are few and each has a known source.
- `images/printer.webp`: printer photo supplied by the owner, multiplied onto the drawer's white.
- `images/clients/*`: client logos supplied by the owner, shown contained on paper tiles.
- `cv/cv-preview.webp`: rendered from `cv/index.html` with headless Chrome; re-render it whenever the CV page changes.

## Do's and Don'ts

### Do:
- **Do** put every new section on white paper or one candy field from the palette, with the xl radius and the page gutter round it.
- **Do** set all type in ink on candy fields, and use pink-ink, aqua-ink or lilac-ink when a hue must read on white.
- **Do** make every control a pill or a circle, at least 44px tall on touch and 48px for primary buttons.
- **Do** tilt stickers and cards between -3deg and 3deg and straighten them with a lift on hover, using cubic-bezier(.16,1,.3,1).
- **Do** give every moving piece a resting pose that reduced-motion visitors see, fully visible and still.
- **Do** keep the scrolling ticker tapes under the "Professional" and "Personal" part titles.
- **Do** keep the footer stats link disguised as the plain word "flour", with no aria-label or title revealing stats.
- **Do** start CV printing only when the visitor presses Print or clicks the printer.
- **Do** take every fact, figure and name from PRODUCT.md; label illustrative data as illustrative.
- **Do** self-host fonts from `assets/fonts` and record the source of every new raster.

### Don't:
- **Don't** add a dark mode; the world is light-only.
- **Don't** use gradients, glass, or blobs in a second hue.
- **Don't** use hard offset shadows or put shadows on panels.
- **Don't** set display type lighter than 800 or with open leading.
- **Don't** put grey or white text on a candy field.
- **Don't** use a Caveat note as a category label or kicker above a heading; notes are asides.
- **Don't** invent testimonials, client results, metrics, press or job dates.
- **Don't** auto-play the CV printer or trigger a download on drawer open.
- **Don't** put Pricing in the nav; it is reached only from the quiet footer link "Web design numbers" (class `subtle`, like "flour").

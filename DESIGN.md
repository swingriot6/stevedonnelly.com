---
name: Stephen Donnelly
description: "The work speaks first: a calm, white, classic PM portfolio where every case leads with a real outcome."
colors:
  paper: "#ffffff"
  band: "#f6f7f9"
  ink: "#0c0e13"
  ink-2: "#2a2f3a"
  muted: "#5a6170"
  line: "#e4e7ec"
  line-strong: "#cfd4dc"
  accent: "#2147d0"
  accent-ink: "#1a39a8"
  accent-soft: "#eef2fd"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.4vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-md: "40px"
  card: "24px"
  card-md: "28px"
  section: "64px"
  section-md: "96px"
  container: "1160px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  case-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.xl}"
    padding: "28px"
  feature-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
    padding: "40px"
  callout:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  contact-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
    padding: "64px 56px"
---

# Design System: Stephen Donnelly

## Overview

**Creative North Star: "The Work Speaks First"**

A calm, white, editorial-clean portfolio in the classic PM format. A hiring manager should be able to scan it in under a minute: headline, one paragraph, two actions, then case cards that each lead with a real outcome. The page stays quiet so the evidence (district counts, print counts, seconds saved) is the loudest thing on it.

Everything is set in one family, Geist, with Geist Mono reserved for small meta. Sections alternate between pure white and a cool off-white band, separated by hairlines. One cobalt accent marks what you can act on and what was achieved; nothing else is colored. The craft of the site is part of the argument: it was designed, written and built with Claude Code, and it should feel shipped, not templated.

This direction replaced an earlier chalkboard world at the owner's request ("I hate this design. Let's switch to the classic PM portfolio."). Rejected: gradient text, glassmorphism, eyebrow labels over headings, rows of big-number stat tiles, side-stripe accent borders, decorative illustration.

**Key Characteristics:**
- White page, cool band sections, near-black ink, hairline borders.
- One accent (cobalt) for links, actions and outcome figures.
- Geist for everything; Geist Mono only for tags, dates, stack and step numbers.
- Outcomes written as sentences with the figure in accent ink, never as stat tiles.
- Soft, consistent corners: 12px cards, 16px media and featured panels, pill buttons.
- Flat: no shadows anywhere.

## Colors

A near-monochrome palette of white, cool grey and near-black, with a single saturated cobalt that carries all meaning.

### Primary
- **Cobalt** (#2147d0): Text links, the "Read the details" toggles, outcome figures inside sentences, the primary button hover, the timeline dots, focus rings, and the headline word "Builder." Nothing decorative.
- **Deep Cobalt** (#1a39a8): Hover state for cobalt text links.
- **Cobalt Wash** (#eef2fd): Background of the single "The bet" / "The thesis" callout, text selection, and the hover of the white button on the contact panel.

### Neutral
- **Paper** (#ffffff): Page background, cards, buttons on bands.
- **Band** (#f6f7f9): Alternating sections (Things I've built, About), video and photo placeholders, table headers.
- **Ink** (#0c0e13): Headings, primary button fill, the contact panel.
- **Ink 2** (#2a2f3a): Default body text.
- **Muted** (#5a6170): Secondary copy, card summaries, nav links, meta labels, footer.
- **Line** (#e4e7ec): Hairline borders, card outlines, section dividers.
- **Line Strong** (#cfd4dc): Secondary button border, About strength rules, timeline spine, list markers.

### Named Rules
**The One Accent Rule.** Cobalt is the only hue on the page, and it marks only links, actions and outcome figures. The headline word "Builder." is the one deliberate exception. Audit: any cobalt that is not clickable, not a figure, and not "Builder." is a defect.

**The Figure In The Sentence Rule.** A metric is always part of a sentence ("Median order to print cut from **31 to 9 seconds**."), with only the figure in semibold cobalt. Never a big number alone on a tile.

### Contrast (checked against Paper, Band and Cobalt Wash)
All text pairs pass WCAG AA. Muted is 6.22:1 on Paper, 5.80:1 on Band, 5.55:1 on Cobalt Wash. Cobalt is 7.30:1 on Paper, 6.81:1 on Band. Ink 2 is 13.4:1 on Paper. On the Ink contact panel, white at 75% is 10.9:1 and white at 70% is 9.6:1. No text failures. Non-text only: Line Strong as the secondary button border is 1.49:1 on Paper, and white at 30% as the contact panel's outline button border is 2.63:1 on Ink; both buttons are identified by their text labels, so this is noted, not a failure.

## Typography

**Sans Font:** Geist (via `next/font`, `--font-geist`), falling back to ui-sans-serif and system-ui. Neutral, precise, slightly technical; it reads as a product person who also ships.
**Mono Font:** Geist Mono (`--font-geist-mono`), used only through the `meta` utility for small labels.

### Hierarchy
- **Display** (600, clamp(2.75rem, 6.4vw, 5.25rem), 1.02, -0.035em): The homepage headline "Product manager. Builder. Former teacher.", one line per phrase. Case study and How I built this titles use the same weight and tracking at clamp(2.75rem, 7vw, 5rem) and clamp(2.5rem, 6vw, 4.5rem). The contact heading uses clamp(2.25rem, 5vw, 4rem).
- **Headline** (600, clamp(2rem, 4vw, 3rem), 1.05, -0.03em): Main section headings (Product work, Things I've built, Through the lens), left column of a 5/7 split with the intro to the right.
- **Title** (600, clamp(1.75rem, 3vw, 2.4rem), leading-tight, -0.02em): Sticky left-column headings (video, About) and the Instant Photo Share feature title. Case study part headings run slightly smaller at clamp(1.5rem, 2.4vw, 1.9rem).
- **Card title** (600, 1.3rem, snug, -0.01em): Case card and secondary build card headings. Small subheads ("How I work", "What I bring") are 1.25rem semibold.
- **Lede** (400, 1.125rem rising to 1.25rem, relaxed): Hero subhead and page intros, capped at the `measure` (66ch).
- **Body** (400, 1.0625rem, 1.65): Everything else, in Ink 2 or Muted.
- **Label** (Geist Mono 400, 0.75rem, 1.4, 0.02em, Muted): The `meta` utility. Card tags, dates, stack, step and decision numbers, table column labels.

### Named Rules
**The Mono Is Meta Rule.** Geist Mono appears only at label size for facts about a thing (tag, date, stack, number), never for headings or sentences.

**The Measure Rule.** Running prose never exceeds 66ch (`measure`).

## Layout

A single centered container (`wrap`: max 1160px, 20px side padding, 40px from 768px up). Sections use a 12-column grid at md and above, most often a 5/7 split (heading left, intro right) or a 4/8 split with a sticky left heading at `top-24`. Sections are 64px tall padding on mobile, 96px from md; they are separated either by a hairline top border on white or by switching to the Band background. Card grids use a 20px gap: case cards go 1, 2, then 3 columns (md, lg); build cards go 2. The sticky nav is 64px; anchor scroll padding is 5rem. Breakpoints are Tailwind defaults (sm 640px, md 768px, lg 1024px). The first viewport on desktop shows the headline, subhead, both actions and the headshot, with the top of "Product work" peeking above the fold.

## Elevation & Depth

Flat. There are no shadows in the system. Depth comes only from tonal layering (white cards on the Band, a Band-tinted side panel inside the feature card, the Ink contact panel) and hairline borders. The sticky nav is solid white; there is no translucency anywhere.

**The Hairline Rule.** Separation is a 1px Line border or a background change, never a shadow.

## Shapes

Soft, consistent corners. Small inline surfaces (callout, photos, placeholders) take 8px; cards and the How I work strip take 12px; media frames, the headshot, the feature card and the contact panel take 16px; buttons, chips and the play glyph are full pills or circles. The headshot is a 4:5 rounded rectangle; video frames are 16:9. Borders are always 1px; dashed borders are reserved for "coming soon" placeholders.

## Components

### Buttons
Quiet, pill-shaped, 44px minimum height, 20px horizontal padding, 0.95rem medium.
- **Primary:** Ink fill, white text, turns Cobalt on hover. Used for the one main action in a group (Email me, Read the case study).
- **Secondary:** White fill, Line Strong 1px border, Ink text; border darkens to Ink on hover.
- **Pending:** Dashed Line Strong border, Muted text, no fill. Stands in for assets not yet supplied (demo video, resume).
- **On Ink:** On the contact panel, primary is white fill with Ink text (hover Cobalt Wash) and outlines use white at 30% (hover solid white).
- Focus everywhere is a 2px Cobalt outline offset 3px with a 4px radius.

### Navigation
Sticky, 64px, solid white with a bottom hairline. Name left in semibold Ink; Muted links (hover Ink) and an Ink pill "Contact" on the right. Below md it collapses to a two-bar toggle (44px target) that opens a full-width list with hairline rows.

### Case card (signature)
The unit of the classic PM format. White, 1px Line border, 12px radius, 24px padding (28px from md). Anatomy, top to bottom: mono tag, card title, Muted one-line summary, an outcome sentence above a hairline (1.05rem medium Ink with figures in semibold Cobalt), and a native `details` toggle in Cobalt ("Read the details" / "Hide the details") revealing The problem, What I did, and Result as a definition list.

### Feature card
The Instant Photo Share panel. 16px radius, Line border, split 7/5: left holds title, tagline, problem, a Cobalt Wash callout ("The bet:") and two buttons; right is a Band-tinted panel with a hairline-divided list of outcome sentences and stack chips.

### Chips
Stack items. White pill, Line border, 4px by 12px padding, 0.875rem Ink 2.

### Callout
One per context for the central bet or thesis. Cobalt Wash background, 8px radius, Ink text with a semibold lead-in. No border.

### Contact panel
Ink panel, 16px radius, large white heading, white at 75% body, the email address as a large underlined link, then the button row.

### Media frame
16:9, 16px radius. When the video is missing it shows a Band placeholder with a Line border, a 56px Ink circle with a white play triangle, and a Muted note.

### Footer
Top hairline, Muted small text, links hover to Ink, including "Built with Claude Code" pointing to the How I built this page.

## Do's and Don'ts

### Do:
- **Do** lead every case card with a tag, a title, a one-line summary and an outcome sentence.
- **Do** put figures inside sentences, in semibold Cobalt (#2147d0), and only real, cleared figures.
- **Do** keep Cobalt for links, actions and outcome figures, with "Builder." in the headline as the one exception.
- **Do** say "Claude Code", not "AI", when describing how this site and Instant Photo Share were built.
- **Do** write in plain first person, with commas, colons, or periods where an em dash might go.
- **Do** separate with 1px Line (#e4e7ec) hairlines or a Band (#f6f7f9) background, and keep text at 66ch.
- **Do** use Geist Mono only through the `meta` utility for tags, dates, stack and numbers.
- **Do** keep 44px targets, the 2px Cobalt focus outline, and the reduced-motion override.

### Don't:
- **Don't** use em dashes anywhere in copy.
- **Don't** add eyebrow labels (small caps or mono kickers) over section headings.
- **Don't** use side-stripe borders (a thick colored left or right border on cards, callouts or quotes).
- **Don't** build rows of big-number stat tiles; a figure always lives in a sentence.
- **Don't** introduce a second accent color, gradient text, or glassmorphism panels.
- **Don't** add shadows; the system is flat.
- **Don't** set headings or body copy in Geist Mono.

---
name: Stephen Donnelly
description: "Show your work: a product manager's portfolio drawn on a classroom slate."
colors:
  slate: "#1d2824"
  slate-2: "#24312c"
  slate-3: "#2d3c36"
  chalk: "#ecebe2"
  chalk-dim: "#b9beb5"
  chalk-faint: "#88948d"
  answer: "#f3d66b"
  correct: "#f4a9a0"
  wood: "#6f4527"
  wood-light: "#93603a"
  wood-dark: "#4a2d18"
  screen: "#f1efe8"
  screen-ink: "#1d2824"
  photo-paper: "#f4f1e8"
typography:
  display:
    fontFamily: "Shantell Sans, Comic Neue, ui-rounded, sans-serif"
    fontSize: "clamp(3rem, 6.2vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "\"INFM\" 40, \"BNCE\" 10"
  headline:
    fontFamily: "Shantell Sans, Comic Neue, ui-rounded, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1
    fontVariation: "\"INFM\" 40, \"BNCE\" 10"
  title:
    fontFamily: "Shantell Sans, Comic Neue, ui-rounded, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    fontVariation: "\"INFM\" 40, \"BNCE\" 10"
  answer:
    fontFamily: "Shantell Sans, Comic Neue, ui-rounded, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Shantell Sans, Comic Neue, ui-rounded, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
rounded:
  none: "0px"
  sm: "4px"
spacing:
  u: "12px"
  frame: "10px"
  gutter: "24px"
  gutter-md: "48px"
  rule: "48px"
  board-max: "1176px"
components:
  button-primary:
    backgroundColor: "{colors.answer}"
    textColor: "{colors.slate}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.slate}"
  button-outline:
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "rgb(236 235 226 / 0.1)"
    textColor: "{colors.chalk}"
  nav-rail:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.chalk}"
    height: "64px"
  nav-contact:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.slate}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  nav-contact-hover:
    backgroundColor: "{colors.answer}"
  taped-photo:
    backgroundColor: "{colors.photo-paper}"
    textColor: "{colors.slate}"
    padding: "10px 10px 40px"
  projector-screen:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.screen-ink}"
    padding: "20px 20px 48px"
---

# Design System: Stephen Donnelly

## Overview

**Creative North Star: "Show Your Work"**

The whole site is one classroom slate. Every piece of product work is written up as a worked problem: the Given, the Work, and the Answer circled in chalk. A former K-5 teacher's career is not described in a cream-serif editorial portfolio or a white case-study-card grid; it is chalked onto a drenched green-black board inside a wooden frame, with a pull-down projector screen for video, masking-taped photographs, and a chalk tray for the footer.

Proof is shown, never claimed. Numbers arrive as before-and-after corrections (the old value struck through in rose, an arrow, the new value circled in yellow), and earlier drafts stay on the board half-erased so the visitor can see what changed. The board is ruled like a handwriting board (a faint line every 48px) and the layout snaps to 12px units, so even the loose chalk hand sits on a strict grid.

The world rejects the editorial cream-and-serif portfolio, the white card grid, and any decoration that is not a classroom object. Chalk marks are drawn once, as the block they annotate enters view, and stay still afterward.

**Key Characteristics:**
- Drenched slate ground with smudges, chalk-dust grain and ruled guide lines; never a light page.
- Two inks with fixed meanings: yellow for answers and calls to action, rose for corrections.
- A chalk-print hand for everything written on the board; a hyperlegible sans for everything read.
- Hand-drawn SVG marks (circle, underline, strike, arrow, tick, box) in place of icons and borders.
- Physical classroom objects (wooden frame and rail, tape, projector screen, chalk tray) carry the chrome.

## Colors

A dark, low-chroma slate drenched edge to edge, chalk off-whites for text, and two saturated chalk inks that each mean one thing.

### Primary
- **Answer Yellow** (#f3d66b): the circled answer. Circles around results, the "Answer" label, the second headline line ("Builder."), primary buttons, the email link, list numerals, focus rings and text selection. 10.6:1 on slate.

### Secondary
- **Correction Rose** (#f4a9a0): the teacher's red pen. Strike-throughs on "before" values, the inserted "Former" with its caret, and the "I erased the kiosk" note. Never used for actions.

### Neutral
- **Slate** (#1d2824): the board itself, and the ink on yellow and paper surfaces. Also the browser theme colour.
- **Slate 2** (#24312c): the open mobile menu sheet.
- **Slate 3** (#2d3c36): scrollbar thumb only.
- **Chalk** (#ecebe2): primary text and headings, outline button frames, the Contact nav block. 12.7:1 on slate.
- **Chalk Dim** (#b9beb5): secondary reading text, summaries, definitions, the "before" value. 8.0:1 on slate.
- **Chalk Faint** (#88948d): placeholder tile labels and quiet notes (4.8:1 on slate, passes AA).
- **Wood** (#6f4527), **Wood Light** (#93603a), **Wood Dark** (#4a2d18): the frame. Wood is the side frame and top nav rail, Wood Light the chalk tray and frame highlights, Wood Dark the page backdrop and footer band.
- **Screen** (#f1efe8) with **Screen Ink** (#1d2824): the projector screen surface and its text.
- **Photo Paper** (#f4f1e8): the white border of taped photographs (a literal in components, not an `@theme` token).

### Named Rules
**The Two Inks Rule.** Yellow means "this is the answer or the thing to do"; rose means "this was corrected". Never swap them and never introduce a third ink.

**The Drenched Board Rule.** The ground is always slate with its smudge, rule and grain layers. Light surfaces exist only as objects placed on the board (paper photos, the projector screen, a yellow button), never as page sections.

## Typography

**Display Font:** Shantell Sans (variable, axes INFM 40 and BNCE 10), with Comic Neue and ui-rounded fallback. A legible chalk-print hand; under the `chalk` utility it is roughened by the `#chalk` SVG filter so it reads as chalk on slate.
**Body Font:** Atkinson Hyperlegible Next, with ui-sans-serif and system-ui fallback. Chosen for legibility first, matching the site's visible WCAG commitment.

### Hierarchy
- **Display** (600, clamp(3rem, 6.2vw, 5rem), line-height 1.02, tracking -0.02em): the three-line hero headline only. Contact and the case study title run larger (clamp(3rem, 9vw, 6rem), line-height 1).
- **Headline** (600, clamp(2.5rem, 6vw, 4.5rem), line-height 1): section titles on the left five columns. Sentence-style headings (About, Video) use clamp(2.25rem, 4.2vw, 3.25rem) at line-height 1.08 with balanced wrapping.
- **Title** (600, clamp(1.75rem, 3vw, 2.5rem), line-height 1.1): worked-problem titles, prefixed with a yellow numeral.
- **Answer** (600, 1.6rem to 3rem in the hand): before-and-after values and big figures ("358 of 358").
- **Label** (hand, 600, 1.125rem): Given, Work, Answer, button text, table headers, small board notes.
- **Body** (400, 1.125rem, line-height 1.6, max 66ch): all reading copy. Leads step up to 1.25rem to 1.35rem.

### Named Rules
**The Written vs Read Rule.** Anything the teacher would write on the board (headings, labels, answers, numerals, notes) uses the hand; anything a visitor reads as a paragraph uses Atkinson. A paragraph is never set in the hand.

**The Measure Rule.** Reading text never runs wider than 66ch (the `measure` utility).

## Layout

- **Board container:** `board` utility, max width 1176px, centred, side padding 24px, 48px from 768px up.
- **Grid:** 12 columns from 768px. Section intros put the heading in 5 columns and the intro in 7; worked problems do the same (title and summary 5, Given/Work/Answer 7). Hero headline spans 9 columns, taped headshot and worked proof take 3. Case study parts use 4 and 8 with the title sticky at top 112px.
- **Rhythm:** spacing snaps to the 12px unit (`--spacing-u`); section padding 64px, 96px from 768px; problem rows 48px, 64px from 768px. The body background rules a faint line every 48px (four units).
- **Separators:** dashed chalk rules (`border-dashed`, chalk at 25% opacity) between worked problems and case study parts; a solid 2px chalk rule at 40% boxes the featured Instant Photo Share problem.
- **Breakpoints:** Tailwind defaults in use: 640px (sm), 768px (md, main layout switch and nav collapse), 1024px (lg, erased drafts and the How I Work arrows appear).
- **Frame:** a fixed 10px wood border runs down both sides of the viewport above content; anchor scroll offset is 84px to clear the sticky 64px nav rail.

## Elevation & Depth

The board is flat; depth belongs only to physical objects placed on it or fixed around it. Chalk marks and text sit on the surface with no shadow.

**Shadow Vocabulary:**
- **Object drop** (`0 18px 30px -12px rgb(0 0 0 / 0.7)`): the taped headshot. Photo tiles use `0 14px 24px -12px rgb(0 0 0 / 0.7)`.
- **Projector drop** (`0 24px 40px -18px rgb(0 0 0 / 0.75)`): the pull-down screen; its roller uses `0 6px 10px -4px rgb(0 0 0 / 0.6)`.
- **Rail** (`inset 0 -1px 0 #93603a, 0 6px 14px -6px rgb(0 0 0 / 0.6)`): the sticky nav rail over the board.
- **Tape** (`0 1px 2px rgb(0 0 0 / 0.35)`): masking tape strips.
- **Frame bevel** (inset 1px wood-light highlights plus `inset ±6px 0 12px -6px rgb(0 0 0 / 0.55)`): the side frame.

**The Objects Cast Shadows Rule.** Only real classroom objects (photo, screen, tape, wood, chalk sticks) get a shadow. Text, chalk marks, buttons and content blocks never do.

## Shapes

Square corners throughout; the world's irregularity comes from hand-drawn paths, slight rotations and clip-paths, not radii.

- **Chalk boxes:** outline buttons are framed by a drawn SVG rectangle (`ChalkFrame`) with wobbling sides, not a CSS border.
- **Torn chalk block:** the primary button is clipped to a slightly skewed quadrilateral (`polygon(0.6% 4%, 99% 0, 100% 92%, 1% 100%)`).
- **Taped tilt:** photos rotate between -1.5deg and 2.5deg; tape strips are clipped to a ragged five-point polygon and rotated.
- **Radii in use:** none on buttons and surfaces; 4px on nav link hover areas; 2px on the focus outline; full rounding only on the projector roller, pull ring and timeline dots.

## Components

### Buttons
A chalk box for secondary actions, a solid block of yellow chalk for the one primary action.
- **Primary** (`ChalkButton variant="primary"`): Answer Yellow fill, slate hand lettering at 1.125rem 600, 48px min height, 12px 24px padding, skewed clip-path. Hover fills with chalk; active nudges down 1px; transition 300ms ease-out on background, colour and transform.
- **Outline** (default): chalk text inside a drawn `ChalkFrame`; hover lays a 10% chalk dust fill. Same size and motion as primary.
- **Focus:** global 2px dashed yellow outline, 4px offset.

### Navigation
The top rail of the board's wooden frame: sticky, 64px, wood with a fine grain gradient and the rail shadow. Name in the hand at 1.25rem; links in Atkinson at 0.95rem chalk/90, turning yellow and underlined (6px offset) on hover; a Contact block in solid chalk with slate hand lettering that turns yellow on hover. Below 768px a two-bar toggle (44px target) opens a slate-2 sheet of hand-set links at 1.5rem with chalk/15 dividers.

### Worked Problem (signature)
A numbered problem row: yellow numeral and hand title with a dim summary on the left; a definition list on the right with hand labels **Given**, **Work** and a yellow **Answer**, whose value is a before-and-after (`Struck` before, yellow `Arrow`, `Circled` after) or a sentence with one phrase circled.

### Chalk Marks
`Circled`, `Underlined`, `Struck`, `Arrow`, `Tick`, `ChalkFrame`: absolutely positioned SVG paths in chalk, answer or correct ink, roughened by the `#chalk-stroke` filter, `aria-hidden`. They draw in once (stroke-dashoffset, 900ms `cubic-bezier(0.16, 1, 0.3, 1)`, staggered by `--delay`) when `DrawObserver` sees them enter view; marks already in the first viewport draw on load. `Struck` adds a screen-reader "from".

### Erased Draft
An earlier lesson or flow left on the board in the hand at 16% opacity, blurred 1.4px and masked by a diagonal gradient, `aria-hidden` and unselectable. Used for the "Today's lesson" ghost in the hero and the old kiosk flow beside its replacement.

### Taped Photo
Photo Paper frame (10px, 40px bottom margin holding a hand caption in slate), two `Tape` strips, slight rotation, object drop shadow. Placeholders are dashed chalk/30 tiles with tape at 70% and a faint hand label.

### Projector Screen
A grey gradient roller (20px, overhanging 12px each side) above a Screen surface padded 12px to 20px with a deep bottom margin, a grey bottom bar, pull cord and ring. Holds the video or a placeholder on #e7e4da with Screen Ink text.

### Chalk Tray (footer)
A 24px Wood Light ledge holding a chalk stick, a yellow stick and an eraser, then a Wood Dark band with name, a "built with Claude Code" credit linking to /how-i-built-this, and underlined Email and LinkedIn links that turn yellow on hover.

## Do's and Don'ts

### Do:
- **Do** write every proof as a worked problem: Given, Work, and an Answer circled in Answer Yellow (#f3d66b).
- **Do** show change as before and after: `Struck` in Correction Rose (#f4a9a0), an arrow, then the `Circled` new value.
- **Do** leave a half-erased earlier draft beside a pivot when the story is "what changed".
- **Do** keep reading copy in Atkinson Hyperlegible Next at 1.125rem / 1.6 within 66ch, in Chalk (#ecebe2) or Chalk Dim (#b9beb5).
- **Do** snap spacing to the 12px unit and keep the board inside its 1176px container and wood frame.
- **Do** make every chalk mark `aria-hidden`, draw it once, and render it fully drawn under `prefers-reduced-motion`.
- **Do** keep copy first person, plain and specific with no em dashes; when describing how this site or Instant Photo Share was built, say "Claude Code", not "AI".

### Don't:
- **Don't** introduce light page sections, cream backgrounds, serif display type or white card grids; light surfaces are objects on the board only.
- **Don't** use yellow for anything that is not an answer or an action, or rose for anything that is not a correction.
- **Don't** set paragraphs in Shantell Sans or apply the `#chalk` filter to body text.
- **Don't** put shadows on text, buttons, chalk marks or content blocks; only physical objects cast them.
- **Don't** use icon fonts or glyph icons; draw the mark as a chalk path instead.
- **Don't** add eyebrow labels above headings; the heading itself is chalked straight onto the board.
- **Don't** use Chalk Faint (#88948d) for long reading text; keep body copy in Chalk or Chalk Dim.
- **Don't** animate chalk marks in loops or on hover; they draw once and stay.

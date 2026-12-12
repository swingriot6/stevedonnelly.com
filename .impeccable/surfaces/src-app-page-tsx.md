---
version: 2
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/work/instant-photo-share/page.tsx"]
---

# Surface: homepage (and site-wide world)

Scope: / plus shared chrome; case study /work/instant-photo-share and /how-i-built-this extend this world.
Mode: persuade. Audience: PM hiring managers and recruiters, one to two minutes, laptop or phone from LinkedIn.
Job: believe Stephen ships real software grounded in real users; then email him or open LinkedIn.
Proof: TCM figures (≈100 districts at 75% utilization, weeks to one day, 67 cases/quarter); IPS field record (358/358 prints, 31s to 9s, 5 live events, 123 commits).
Constraints: PRODUCT.md brand rules; placeholders for video, demo, resume, photos, YouTube link.

## Direction contract

Version 2 (Dec 12, 2026). Owner override: Stephen rejected the chalkboard world ("I hate this design") and chose the Classic PM portfolio option. The owner's choice outranks the roll; the chalkboard build is kept in git history (commit 94e645d).

THESIS: The work speaks first. A calm, white, editorial-clean portfolio in the classic PM format, where every case study card leads with a real outcome so a hiring manager can scan it in under a minute.

OWN-WORLD: White page with a cool off-white band for alternating sections; near-black ink, one cobalt accent for links, actions and outcome figures; Geist Sans for everything, Geist Mono only for small meta (tags, dates, stack); hairline borders and 12px radii; case study cards with a tag, a title, a one-line summary and an outcome line; a rounded headshot; a 16:9 video frame.

STORY: Visitor reads the headline and one-paragraph intro, sees the headshot and two actions, scans the featured Instant Photo Share card and six TCM case cards, skims About and How I work, then emails or opens LinkedIn.

FIRST VIEWPORT: Headline left at display size, subhead, Email me (solid) and Watch my story (outline) above the fold; headshot right; on desktop the top of the "Selected work" section peeks above the fold.

FORM: Classic PM portfolio. seed: none (pinned). Owner's words: "I hate this design. Let's switch to the classic PM portfolio." Guard rails so it stays crafted, not generic: no gradient text, no glassmorphism, no eyebrow labels over every heading, no row of big-number stat tiles; outcomes live inside the cards as sentences with the figure in accent ink; one accent only, with the headline word "Builder." as the single deliberate exception.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

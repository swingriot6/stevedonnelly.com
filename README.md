# stevedonnelly.com

Personal portfolio site for Stephen Donnelly. Built with Claude Code, Next.js 16 and Tailwind CSS v4, hosted on Vercel.

## Editing content

All copy lives in `src/content/`:

- `site.ts`: homepage copy, links, and placeholders (intro video, resume PDF, YouTube link, photos)
- `ips.ts`: the Instant Photo Share case study

Placeholders are `null` or empty arrays and render "coming soon" states until filled in.

- Intro video: put files in `public/video/` and set `site.introVideo`
- Resume: put the PDF in `public/` and set `site.resumePdf`
- Photos: put images in `public/photos/` and add them to `photography.photos`

## Develop

```bash
npm install
npm run dev
```

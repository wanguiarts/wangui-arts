# Wangui Arts

Portfolio website for Mary Wangui Mayne, fine artist and artivist. Built with Next.js 15 (App Router) and TypeScript. No database, no CMS: all content lives in two files.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages are static)
npm start
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage: hero, one-paragraph bio, the six methods, exhibitions, more work, contact |
| `/about` | Full biography and disciplines (the "Read more" target) |
| `/work/[method]` | Full gallery for each method with a click-to-enlarge lightbox. `/work/installations` also has the Mau Mau statement and video |

## Editing content

- **Text, methods, exhibitions, contact details:** `src/data/site.ts`
- **Artworks:** put the image in `public/works/` and add a line to `src/data/works.ts` (src, alt text, width, height). Which pieces appear on the homepage is set by `featured` in each method in `site.ts` (positions in that method's list, starting at 0).
- **Colours and patterns:** CSS variables and `.p-*` pattern classes at the top of `src/app/globals.css`. Pattern tiles are in `public/patterns/`.
- **Fonts:** self-hosted through `@fontsource` (Alfa Slab One for headings, Karla for body). To use a sans-serif heading instead, install a font such as `@fontsource/archivo-black`, import it in `src/app/layout.tsx` and change `--font-head` in `globals.css`.

## Still to fill in

Search for `[` in `src/data/site.ts`: current and upcoming exhibitions, and the years of earlier shows.

## Deploy

Push to GitHub and import the repo on Vercel (zero config), or run `npm run build && npm start` on any Node 18.18+ host.

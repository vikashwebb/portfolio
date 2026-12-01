# Vikash Kumar — Portfolio v2

Modern portfolio built with React + Vite, optimized for design impact and **Google SEO** (ranking for "Vikash Kumar").

## Quick start

```bash
cd vikash-portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Before you deploy — required updates

1. **`src/data/site.js`** — Add your real email, GitHub, LinkedIn, Twitter, location, and projects.
2. **`index.html`** — Update `sameAs` URLs in the JSON-LD block with your real social profiles.
3. **Stats in About** — Adjust years/projects numbers to match your experience.
4. **Projects** — Replace placeholders with real titles, descriptions, live URLs, and screenshots (optional).

## Deploy to Netlify (vikashk.netlify.app)

1. Push this folder to GitHub.
2. In [Netlify](https://app.netlify.com): **Add new site** → Import from Git.
3. Build command: `npm run build` | Publish directory: `dist`
4. Your custom domain `vikashk.netlify.app` should already be linked to the site.

## Google ranking checklist (do all of these)

Ranking for your name is not automatic — follow these steps:

| Step | Action |
|------|--------|
| 1 | [Google Search Console](https://search.google.com/search-console) — Add property `https://vikashk.netlify.app`, verify ownership, submit `sitemap.xml` |
| 2 | Update **LinkedIn**, **GitHub**, **Twitter/X** bios with link to `https://vikashk.netlify.app` |
| 3 | Set GitHub profile README and website field to your portfolio URL |
| 4 | Use **"Vikash Kumar"** consistently everywhere (not just "Vikashk") |
| 5 | Add a professional **og-image.png** (1200×630) to `/public` for social previews |
| 6 | Get 2–3 backlinks: Dev.to article, Hashnode, resume PDF with URL, job applications |
| 7 | Wait 2–8 weeks — new sites take time to index |

### Why "Vikash Kumar" is competitive

Many developers share this name. Your edge:

- Exact-match domain path: `vikashk.netlify.app`
- Structured data (`Person` + `WebSite` schema)
- Unique projects with detailed descriptions
- Active GitHub + LinkedIn pointing to the same URL

## Netlify contact form

The contact form uses [Netlify Forms](https://docs.netlify.com/forms/setup/). Submissions appear in your Netlify dashboard under **Forms**.

## Tech stack

- React 19 + Vite 6
- Framer Motion (animations)
- Lucide icons
- No CSS framework — custom design system

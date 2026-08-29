# AIHack.in

India-focused, practical AI tools publication. Astro (static) + Decap CMS
(git-backed, form-based writing UI). No backend, no vendor lock-in — content
lives as Markdown in this repo.

## Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:4321`. Editing pages/components hot-reloads.

To preview the client-side search (Pagefind only builds at build time, not in dev):

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  content/
    posts/     — Guides (Markdown, one file per guide)
    tools/     — Tool Directory entries (Markdown, one file per tool)
    config.ts  — schema/validation for both collections
  components/  — ToolFinder, WhatsNewStrip, PriceTag (signature stamp), GuideCard, etc.
  layouts/     — BaseLayout (site chrome + SEO/meta), ArticleLayout (NewsArticle JSON-LD)
  pages/       — routes: /, /guides, /guides/[slug], /tools, /about, /contact,
                 /editorial-policy, /search, /rss.xml, /news-sitemap.xml
public/
  admin/       — Decap CMS (config.yml + index.html)
  images/uploads/ — where CMS-uploaded images land
```

## Editing content without touching code

Go to `/admin` on the deployed site to open the CMS. It edits the same
Markdown files in `src/content/`, committing straight to the repo.

- **Guides** collection → posts in `src/content/posts/`. The `spotlight`
  field on each post controls the homepage "What's New" strip — set it to
  `Trending`, `Today`, `New in India`, or `Best value` and the homepage
  automatically pulls the newest post tagged with each value. Only one
  live post per slot shows at a time.
- **Tool Directory** collection → entries in `src/content/tools/`. Every
  image field has a matching required alt-text field — don't skip it.

## Wiring up the CMS backend

`public/admin/config.yml` defaults to Decap's `git-gateway` backend, which
works out of the box on **Netlify**: enable Identity + Git Gateway in the
Netlify dashboard, then invite your editors as Identity users.

Deploying to **Cloudflare Pages** instead? Git Gateway isn't available
there — swap the `backend:` block in `config.yml` for the `github` backend
with your own OAuth app. See https://decapcms.org/docs/backends-overview/.

## Deploying

Either host auto-deploys on every push to `main`:

- **Netlify**: connect the repo, build command `npm run build`, publish
  directory `dist`.
- **Cloudflare Pages**: same build command and output directory.

Before going live, update `site` in `astro.config.mjs` from the placeholder
`https://aihack.in` if you're using a different domain — it feeds the
sitemap, RSS feed, canonical URLs, and Open Graph tags.

## SEO/trust checklist already wired up

- `NewsArticle` JSON-LD on every guide (author, datePublished, dateModified)
- `About`, `Contact`, `Editorial & Corrections Policy` pages
- XML sitemap (`@astrojs/sitemap`, auto-generated) + a separate
  `/news-sitemap.xml` for posts published in the last 48h
- `/rss.xml` feed
- Category taxonomy via each post's `category` field + a related-guides
  module on every article
- Pagefind client-side search at `/search` (post-build step)
- Images render through `astro:assets`-equivalent responsive `<img>` tags
  with lazy loading; every image field requires alt text in the CMS
- `ads.txt` placeholder in `public/`

## Design tokens

Colors, type, and the signature "price-tag" stamp component all live in
`src/styles/global.css`, driven by CSS custom properties swapped via
`[data-theme="dark"]`. The toggle in the header persists the choice to
`localStorage` and otherwise follows `prefers-color-scheme` on first visit.

## Known gaps / next steps

- Real tool logos/screenshots aren't included — the sample entries have no
  `thumbnail` set. Add real images through the CMS.
- The About/Contact/Editorial pages are static Astro pages, not
  CMS-managed — wire them into Decap's `files` collection type if you want
  editors to update them without a code change.
- Run a Lighthouse pass after adding real images/content to confirm Core
  Web Vitals hold up at production scale.

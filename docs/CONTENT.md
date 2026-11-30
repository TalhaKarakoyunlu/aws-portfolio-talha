# Updating content

All content lives in `src/data/`. Pages read from it, so adding an entry is enough:
counts, ordering, the sitemap and prerendered pages update on the next build.

| What | File | Notes |
| --- | --- | --- |
| Projects | `projects.en.ts` + `projects.tr.ts` | Same `slug`, `category`, `year`, `featured`, gallery `src` and link `href` in both files. |
| Experience | `experience.ts` | One entry per role, both languages inline. `kind: 'internship'` counts toward the home page metric. |
| Education | `education.ts` | |
| Skills | `profile.ts` | Grouped; group order is page order. |
| UI text | `src/locales/en.ts` + `tr.ts` | Labels and page copy only, not content. |

## Adding a project

1. Pick a `slug` (kebab-case, permanent: it is the URL).
2. Choose a `category`: `web` (full-stack and web), `mobile`, `ai`, `research`.
3. Add the entry to the top of both project files. Fields: `title`, `summary`
   (1–3 sentences, also used as the page's meta description), `role`, `timeline`, `year`,
   `stack`, 3–4 `highlights`, `problem`, `approach`, `outcome`, `challenges`,
   `gallery`, `links`.
4. Images go in `public/` as `.webp`, named `<slug>-<what>.webp`, around 1200px wide.
5. `pnpm build`. The build fails if the two languages disagree or an image is missing.

Voice: first person, plain and specific. Say what was hard and what was traded off;
avoid superlatives.

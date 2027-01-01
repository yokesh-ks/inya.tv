# Rendering the stories

This repo holds the content. The `ingeniousclan.com` site renders it: its
`scripts/sync-inyatv.mjs` copies `stories/`, `components/scenes/` and `og/` from this repo's `main`
at build time. It has its own `Stage`, `ShareBar`, `ComparisonTable` and styles, so a new component
has to be added there too.

The full list, for any renderer:

## What to read

| Path | What it is |
|---|---|
| `stories/*.mdx` | One story per reel. The file name is the page slug. |
| `schema.ts` | The front matter. Use it as the content collection's schema. |
| `components/` | `Stage`, `ShareBar`, `ComparisonTable`, `ScrollScene` and the cartoons in `scenes/`. |
| `lib/utils.ts` | `cn()`, used by the table. |
| `styles/stories.css` | Tailwind theme colours and the `.article` text styles. |
| `og/` | 1200x630 link preview pictures, served at `/og/`. |
| `../brand/` | Logo, favicon and icon. |

## Setup

- Alias `@/` to this folder (`assets/stories`). The stories and components import `@/components/...`
  and `@/lib/utils`.
- Packages: `astro` 7, `@astrojs/mdx`, `@astrojs/react`, `react`, `react-dom`, `tailwindcss` 4,
  `@tailwindcss/vite`, `clsx`, `tailwind-merge`, `@fontsource/poppins`.
- `stories/` and this folder have no `node_modules` of their own. If they sit outside the site's
  root, check that the build can resolve those packages from them.

## What the page did

- Loaded the collection with `glob({ base: "<path to>/stories", pattern: "**/*.{md,mdx}" })`.
- Showed a story only when it was not a `draft` and its `pubDate` had passed at build time, newest
  first. The site is static, so it has to be rebuilt after each `pubDate`.
- Showed `title`, `answer`, the body in an `.article` element, then "How we checked this" with
  `factsChecked` and `sources`.
- Put `<ScrollScene name={scene} />` beside the body. Each `<Stage part={n} />` reveals part `n`.
- Linked to `reelUrl`, or to https://www.instagram.com/inya.tv/ until it is set.
- Opened external links through its own `a` component, passed as `<Content components={{ a: Link }} />`.

The old Astro site is in this repo's history, under `apps/web`.

---
name: web-article
description: Use when a build-up-shorts video is finished and its article for the inya.tv website is needed, or when the user asks to write, redo, re-date or approve a website article, its cartoon, or its link preview (OG) image from a folder in productions/.
---

# Web article

Turns one finished production into a draft article on the inya.tv site (`apps/web`): the text, its
cartoon, its link preview picture and its publish date. Run every command from the repo root.

**The article stays a draft until the user approves it.** `draft: true` keeps the page out of every
build. This skill never commits or pushes: pushing to `main` publishes the site, and that is the
user's call.

## What you need

`productions/<date>-<slug>/` with the narration (the story) and `facts.md` (the claims and sources).
The narration is in `narration.md`, or in the file it links to, often `work/voice/paragraphs.txt`.
If the narration's words or `facts.md` are missing, stop and say which. If `apps/web/node_modules` is
missing, run `npm --prefix apps/web ci`. Then list `apps/web/src/content/articles/`: if one already
covers this video, revise that file and keep its `pubDate`, `reelUrl` and file name.

Read two existing articles and their cartoons before writing. They are the standard for length, tone
and shape.

## Steps

### 1. Write the article

`apps/web/src/content/articles/<article-slug>.mdx`. The slug is the question people search for, in
kebab case (`why-do-data-centers-use-so-much-water`), not the production's folder name.

```yaml
---
title: The question, as a person would ask it
seoTitle: "The search phrase version | inya.tv"   # 60 characters at most
description: What the page answers, for Google.     # 160 at most
answer: The short answer in two or three sentences. It must stand on its own.
hook: The narration's own first line, then "But…"  # 90 at most
pubDate: <printed by next-date.mjs, step 2>
factsChecked: <the "Checked" date in facts.md>
scene: <cartoon name, step 3>
ogImage: /og/<article-slug>.png
draft: true
sources:
  - title: Page title
    publisher: Who published it
    url: https://...
---
```

Leave `reelUrl` out. It is added once the reel is posted.

The body, in order:
- Opens with the reel's naive setup under a plain heading, then follows the reel's chain: problem,
  why, fix, next problem. Rewrite for reading; it is not the narration pasted in.
- Adds one thing the reel had no room for and a reader can use: a comparison table, a share bar, or
  wording to copy. Components: `ComparisonTable`, `ShareBar`, `Stage`; copy the imports from an
  existing article.
- Has `<Stage part={n} />` on its own line where part `n` of the cartoon should appear, counting up
  from 1, and ends on the reel's last idea.

The page itself adds the source list, the checked date and the Instagram buttons.

### 2. Use only checked facts, and set the date

- Every number, name and claim in the article, including `title`, `answer` and table cells, traces
  to a line in `facts.md`. Where `facts.md` corrects the narration, `facts.md` wins. A claim marked
  cut or unverified is left out.
- Keep each hedge and its scope: "an IEA estimate", "in the US", "reportedly", "about". If the
  narration drops one that `facts.md` has, the article puts it back.
- A sum worked out only from figures in `facts.md` is fine. Say so in the report.
- `sources` holds only links from `facts.md` that support something the article says. Where `facts.md`
  gives no page title, use the title on the page itself.
- A useful point with no line in `facts.md` goes in your report as a suggestion, not in the article.

```bash
node .agents/skills/web-article/scripts/next-date.mjs
```

prints the `pubDate`: 8 AM India time on the day after the latest article, drafts and upcoming ones
included, or the next 8 AM still to come if that has passed.

### 3. Draw the cartoon

A new `apps/web/src/components/scenes/<Name>.astro`, then add its name to `names.ts` and `index.ts`.
Copy the structure of `StopCondition.astro`:
- `SceneFrame` with a `label` that describes the finished picture for people who can't see it.
- The default view, `10 34 620 496`; the ground from existing scenes, its top edge at `y=410`.
- What is there from the start has no `data-part`. Each later piece is a `<g data-part="n">`, one for
  every `<Stage part={n} />` in the article, four at most.
- One idea, readable at the width of a phone: about three objects, one with a face, and at most three
  labels of one to four words at `font-size` 26 or more. Use the colours in the existing scenes, and
  `Robot.astro` for the AI character.

Follow the `frontend-design` skill (`.agents/skills/frontend-design/SKILL.md`) for layout and type choices. The site's existing colours and the
cartoon rules above win.

### 4. Take the pictures and look at them

```bash
node .agents/skills/web-article/scripts/shots.mjs <article-slug> productions/<date>-<slug>/article
```

writes `apps/web/public/og/<article-slug>.png` (1200x630), and `wide.png` and `phone.png` of the
article into the production folder. Open all three. Fix and retake until:
- no label spills out of its box, touches another object or is cut off at the picture's edge
- the drawing reads as its subject without the text beside it
- the title is whole, and tables fit on the phone

To scroll or click through the page in `npm run dev`, use the `agent-browser` skill
(`.agents/skills/agent-browser/SKILL.md`).

### 5. Check the site

```bash
npm --prefix apps/web run check
npm --prefix apps/web run build
```

Both must pass. The build leaves the draft out, which is right.

### 6. Report

Give the article's title and file, its publish date in words ("Sunday 27 December, 8 AM India time"),
the link preview picture, what the check and build printed, any narration claim you left out or
softened and why, and how to read it: `npm --prefix apps/web run dev`, then `/articles/<slug>/`.
End by asking the user to approve it or say what to change.

## When the user approves

1. If `pubDate` has passed while it waited, set the one from `next-date.mjs --skip <article-slug>`.
2. Delete the `draft: true` line and run step 5 again.
3. Ask before committing and pushing. The site is static, so it also needs a build after `pubDate`
   for the article to appear.

When the user sends the posted reel's link, add it as `reelUrl`.

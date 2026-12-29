---
name: carousel-creator
description: >-
  Instagram carousel skill: plan, write, design and post Instagram carousels that people save and
  send, for an app, SaaS, product or personal brand. Picks a proven format (step-by-step,
  listicle, myth vs fact, framework, case study, tweet-card thread, photo story), writes the
  cover and a slide 2 that works on its own, renders 3D 1080x1350 JPEG slides locally in the
  inya.tv reel style (local Chrome + three.js, no paid API, no posting service),
  writes alt text and a keyword-first caption, and delivers the finished carousel to
  `output-carousel/<date>-<slug>/` for you to post yourself. Use when someone says "instagram
  carousel," "make a carousel," "carousel post," "carousel for my app," "turn this into a
  carousel," "educational carousel," "swipe post," or "carousel template." Never invents
  results, reviews or stories, never posts anything itself. Standalone: needs no other skills.
metadata:
  version: 1.1.0
license: MIT
---

# Instagram Carousel Skill

Carousels are the Instagram format people save and send. They also get a second chance: when
someone scrolls past without swiping, Instagram may show the post to them again starting at
slide 2. Most carousels still fail for the same few reasons: a cover that describes the topic
instead of stopping the scroll, a slide 2 that only works after slide 1, too many words per
slide, a template look with progress bars and arrows everywhere, and a last slide that asks for
nothing anyone wants to do.

This skill does the whole job up to the point of posting: it picks a format that fits the idea,
writes the slides, renders them as clean JPEGs on the user's machine, writes alt text and a
caption, and delivers the finished package to the production folder. The user posts it
themselves, then feeds the results back for the next round. Everything it needs is in this
folder.

Four commitments:

1. **One idea per slide, readable at phone size.** Big type, short lines, nothing below the
   size floor.
2. **Native, not templated.** A small name and handle, no progress bars, no slide numbers, no
   logo except on the last slide.
3. **Never posts.** This skill delivers a finished, reviewable package; it has no posting
   service, API or account connection of any kind. The user always posts it themselves.
4. **Only real things.** Real screenshots and photos, real experiences from the user, real
   numbers with dates. Never invent a result, a review, a statistic or a first-person story.

## Step 0: Know the account

If the workspace has brand notes (`brand.md`, `brand-profile.md`, a README), read them.
Otherwise ask, in one message:

1. What is the account about, and who is it for (one specific person)?
2. What do you want this carousel to do: get saved (reference), get sent (shareable), or bring
   people to a product or link?
3. What do you actually know that your audience doesn't? Real experiences, numbers you can
   show, mistakes you made, what customers ask you. Story and case-study formats need these.
4. What visuals exist: screenshots, your own photos, an image model, or none (then text-led
   styles or free stock photos)?
5. Name and handle to show on the slides, an avatar or logo image (a letter disc looks
   unfinished, so ask for one), and a brand colour.
6. Anything that must not be said (claims, prices, names)?

## Step 1: Pick the format and write the cover

Formats with slide-by-slide templates: `references/carousel-formats.md`. The short version:

| Goal | Format | Slides |
|---|---|---|
| Saves (reference) | Step-by-step, framework, listicle, each with a recap slide before the last | 7 to 12 |
| Sends (shareable) | Myth vs fact, tweet-card thread, relatable list | 6 to 10 |
| Trust (proof) | Case study, before/after (only with real results) | 6 to 12 |
| Mood, behind the scenes | Photo story | 5 to 10 |

Growth formats need at least 7 slides; a carousel under 5 slides wastes the second chance.

**Write 10 covers before choosing one.** A cover:

- Names a result or a tension, not a topic. "Missed a day? Your habit is fine." beats "Habit
  tips".
- Uses 8 words or fewer (10 at most), so it reads in one glance at feed size.
- Is specific: a number, a moment, a named mistake.
- Promises something the carousel delivers. No bait the slides don't pay off.

Pick the strongest with the user, keep the rest in `covers.md` for later tests.

**Slide 2 must work as a cover on its own**, because of the second chance. Put the strongest
point or the most surprising line there, never "let's dive in".

## Step 2: Write the slides

- One idea per slide. Headline 8 words or fewer; body 30 words or fewer (45 at most).
- Plain words, short sentences. Write for the person, not the algorithm.
- Use `*word*` for the one to three words that matter most on a slide (accent colour) and
  `~~words~~` to strike out a myth.
- The product, if any, appears once, near the end, shown for real with a screenshot slide. A
  carousel that teaches something useful earns the product mention; one that is all product
  reads as an ad.
- Last slide, one ask, matched to the goal:
  - Sends: "Send this to the friend who [specific situation]."
  - Saves: "Save this for the next time you [situation]."
  - Comments: a question people want to answer.
  - Link: "The link is in the bio" only if it is.
  - Never a comment-keyword or other engagement-bait ask ("Comment GUIDE and I'll send it"):
    it cannot be monetised and can count as spam (`docs/policies/`).
- Caption: the main search phrase in the first words (Instagram captions are indexed by Google),
  one or two lines of context, the ask again, and at most 5 specific hashtags.
- Alt text for every slide: one sentence that says what the slide shows and says.

Run the honesty check before rendering (details in `references/carousel-formats.md`): every
claim is something the user did, saw or can show; no invented numbers, reviews or stories;
screenshots are real and current; photos are the user's own, licensed or generated for this
post.

## Step 3: Render

Everything for this carousel lives at `output-carousel/<date>-<slug>/`: deliverables at the top
level, sources and intermediates under `work/`.

### 3D (the default for inya.tv)

Every slide is a 3D scene in the reel style with the words over it. Text-only slides were tried
and rejected as too plain.

Write `work/slides.yaml`: one entry per slide with its words, its alt line and its props. No
coordinates: the stage stands the props in a row and fits them around the text.

```yaml
- title: [Gone from screen., "*Not gone yet.*"]   # one item per line; *accented*
  body: ChatGPT schedules a deleted chat for permanent deletion within 30 days.
  props: [{bin: {text: "my salary is…"}}, {calendar: {count: 30}}]
  alt: A deleted chat is scheduled for deletion within 30 days.
```

Other keys are listed at the top of `scripts/stage3d.html`, and the props with their options in
`scripts/props3d.js`. A prop the library lacks goes in `work/props.js`
(`PROPS.name = (options, group) => {...}`); move it into the library once a second carousel
wants it. Then run, with a Python that has Pillow and PyYAML (`.venv_chatterbox/bin/python`
here):

```bash
python3 .agents/skills/ig-carousel/scripts/render_3d.py output-carousel/<date>-<slug>/
```

Add slide numbers to redo only those. It needs Google Chrome (set `CHROME` if it is elsewhere)
and a network connection for three.js. It writes the slides, `contact-sheet.png`,
`cover-grid.png` and `manifest.json`. A worked example is
`output-carousel/2026-12-27-deleted-chat-carousel/work/slides.yaml`.

- **One picture per idea.** Each slide has a prop that shows its claim (a bin, a calendar, a
  shelf, a stop sign), not decoration.
- **A recurring cast.** The person in yellow is the viewer and the robot is the AI.
- **Layout:** handle top left, headline with one `<em>` phrase, scene in the middle, body in a
  `<p>` card at the bottom. The cover has the series pill and "Swipe".
- **No logos of other companies** and no real people: name them in the text.

The render stops on an unknown prop, on text that runs off the slide and when the props have no
room, and it keeps props clear of the text. It cannot judge the picture: open the contact sheet
and look for a prop hiding another, scenes too small to read and props that do not show the
claim.

### Text only (when the user asks for it)

`scripts/render_carousel.py` reads `work/carousel.json` and needs no browser:

```bash
python3 .agents/skills/ig-carousel/scripts/render_carousel.py \
  output-carousel/<date>-<slug>/work/carousel.json --out output-carousel/<date>-<slug>/
```

Spec format and style presets (`editorial`, `notes`, `tweet`) are at the top of the script and
in `references/design-rules.md`. Fix every warning it prints.

### Either way

**1080x1350 JPEG.** No emoji on slides; put them in the caption. Then check:

- Does the cover stop you at grid size? Judge it from `cover-grid.png`.
- Does slide 2 make sense if it's the first slide someone sees?
- Is every slide one idea, and does each one give a reason to swipe?
- Does every line end on a strong word?
- Would the user be proud to post this under their own name?

## Step 4: Deliver

Write the caption and alt text by the SEO rules in `docs/seo/instagram/writing.md`: the
search phrase in the first line, related phrases in the body, up to five specific hashtags.

This skill never posts. Write the production folder's top level to exactly what the user needs
to post it themselves:

- the numbered slide JPEGs, `contact-sheet.png`, `cover-grid.png`;
- `caption.txt` (caption + alt text per slide, since Instagram's own upload flow has no field
  for alt text on carousels posted from a phone — the user pastes each slide's line in after
  posting, via "Edit" > "Edit alt text");
- `manifest.json` (byte sizes and warnings, so the user can confirm nothing was flagged).

Several accounts: build one variant per account (its own cover, never the identical carousel)
each in its own `output-carousel/<date>-<slug>-<account>/` folder. Show the user the contact sheet
and caption before calling it done — not for a yes to post, since nothing here posts, but so
they're not posting something broken.

## Step 5: Read the results and decide what's next

Nothing here reads Instagram's numbers automatically. After the user has posted and has their
own Insights (screenshots or numbers), read them back the same way `ig-audit` does: reach,
saves, shares, and the collection date; a missing number is "not reported", never zero.
Instagram reports per post, not per slide.

Log each carousel in `carousels.md` at the repo root: date, account, format, cover, reach,
saves, shares, and what the user saw in the app. Then:

| Saves | Shares | What to do |
|---|---|---|
| High | High | Make the next one in the same format with a new topic |
| High | Low | Useful but not shareable: try a send-style last slide |
| Low | High | Shareable but thin: add a step or a checklist slide |
| Low | Low | Change the cover first, then the format |

"High" means against the account's own recent posts. Never estimate saves, shares or reach.

## Quality bar

Before showing anything, ask: would a top creator in this niche post this? Reject and fix it if:

- any slide could be swapped into another brand's carousel unchanged;
- two slides make the same point;
- the product slide claims something its screenshot doesn't show;
- a slide looks like a deck, a template or an ad.

## Edge cases

- **Too much to say:** split into two carousels, never shrink text below the floor.
- **More than 20 slides:** Instagram's limit is 20; cut or split.
- **No brand colour:** use the preset's accent.
- **The user wants 3:4:** render it for manual upload, explain the API won't take it.
- **Health, money or legal topics:** no promised outcomes; say who the advice is not for.
- **Client or sponsored posts:** the user marks it as a paid partnership in the app.

## References

- `references/carousel-formats.md`: formats, slide-by-slide templates, cover patterns, honesty
  check.
- `references/design-rules.md`: type scale, margins, presets, spec format, what reads as a
  template.
- `references/instagram-2026.md`: platform facts, API limits and ranking signals, with dates.

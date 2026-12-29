---
name: inya-cycle
description: >-
  InyaTv's weekly cross-platform content cycle: decide what to make next for YouTube
  (@inya-tv) and Instagram (@inya.tv) together, route each piece to the skill that makes it,
  and fold back last week's results so the next cycle is evidence, not a guess. Use when the
  user says "plan this week for InyaTv", "what should we make next", "run the content cycle",
  or wants the YouTube and Instagram sides of InyaTv planned as one thing instead of two
  separate asks. Does not research, write, render or post anything itself — it only decides
  what gets made and in what order, then calls the skill that does it.
---

# InyaTv content cycle

Everything else in this repo makes one piece of content, for one platform, well. Nothing
decides what InyaTv should make *this week*, across *both* platforms, informed by what *last*
week actually did. That's this skill's one job: decide and route. It never researches,
writes, renders, or posts — every one of those steps belongs to another skill.

## State

`state/social/week.md` — this cycle's plan (what, which platform, which format, in what order).
`state/social/results.md` — last cycle's numbers, as the user reported them, and what they
mean for this cycle. Both are plain markdown, committed like any other source file; neither
holds anything generated or recomputed automatically — every number in `results.md` came from
the user pasting it in.

`ig-plan`, `ig-audit` and `ig-viral` keep their own Instagram-specific state at
`state/instagram/` (`voice.md`, `swipe.md`, `log.md`, `plan.md`). This skill reads that, it
doesn't duplicate it.

For each video in `results.md`, record the columns of its table: retention and hold at 3 s as the user reports them, and the second or line where viewers drop. The next plan names one change that answers the biggest drop. Nothing is fetched automatically.

## Step 1: Gather evidence

Before deciding anything, know what's actually working right now:

1. If the user has reels to share, run `ig-viral` to turn them into `state/instagram/swipe.md`
   — outlier reels in the niche, ranked by multiple over their own account's median, with the
   hook formula named.
2. If InyaTv posted since the last cycle, ask for the numbers from both platforms (Instagram
   Insights; YouTube Studio Analytics — views, CTR, average view duration) and run `ig-audit`'s
   method on the Instagram side. There's no YouTube-specific audit skill vendored, so do the
   same thing by hand for YouTube: outlier multiple against InyaTv's own median, and judge the
   hook by average view duration the way `ig-audit` judges it by hold-at-3s. Write the combined
   verdict — what worked, what didn't, why — to `state/social/results.md`.
3. If the topic itself needs research (a new niche, a claim to check, "what's trending in
   pet care this month"), run `last30days`.

Skip whichever of these the user has nothing for; don't block the cycle on evidence that
doesn't exist yet. A first cycle with no history runs on `last30days` and the user's own sense
of the channel alone, and says so.

**Scope research to one domain, one topic at a time.** Planning and research happen inside a
single chosen domain, never spanning several at once (see
`docs/brand/domains.md` for the software-industry domain list). Run `last30days` for one topic,
review what came back, then decide whether to
move to the next topic — never fire it across several topics or domains in the same pass.

## Step 2: Decide the week

Run `ig-plan`'s own decision logic for the Instagram side (it already reads
`state/instagram/swipe.md` and `log.md`). For YouTube, apply the same reasoning by hand: pick
1 piece a week by default (build-up-shorts videos are long to make well; don't overcommit),
more only if `results.md` says the channel can sustain it.

Then decide, across both platforms together, in this order:

1. **Does a YouTube video exist or is one due?** A `build-up-shorts` video is the bigger asset;
   decide its topic first, since the Instagram side of the week can repurpose it (the caption,
   a beat as a carousel) instead of starting cold.
2. **What fills the rest of the Instagram week** per `ig-plan`'s mix (Reels for reach,
   carousels for saves, at least 3 Reels a week) — `build-up-shorts` videos themselves are
   InyaTv's Reels, so count the week's video toward that mix instead of planning a separate Reel.
3. **Order:** research/fact-sensitive pieces first (so a cut beat doesn't waste a render),
   the YouTube video next (longest lead time), carousels last (fastest to turn around, so they
   can react to whatever the video and the week's evidence turned up).

Write the plan to `state/social/week.md`: each piece, its platform, its format, why (one line
back to the evidence in step 1), and which skill makes it. Show it to the user before routing
anything — this is the one decision in the cycle that's worth a pause. If the user doubts the plan
or asks to be grilled on it, use the `grilling` skill before routing.

## Step 3: Route

For each piece in the approved plan, call the skill that makes it. Don't re-implement any of
this here:

| Piece | Skill | Lands at |
|---|---|---|
| YouTube video (the 3D explainer) | `build-up-shorts` | `productions/<date>-<slug>/` |
| That video's YouTube package (title/description/chapters/tags/thumbnails) | `youtube-skill` | same production folder |
| Instagram carousel | `ig-carousel` | `productions/<date>-<slug>/` |
| Any caption, on either platform | `ig-caption` | inside that piece's production folder |

Every draft of visible text — a caption, a pinned comment, a video's on-screen title line —
gets a pass through `humanizer` before the user sees it as final. Nothing in this repo posts
anything; every skill above ends at a finished local package. The user posts it, then the
next cycle starts at Step 1 with their results.

## What this skill is not

- Not a scheduler. It doesn't run itself, remember to run weekly, or touch a calendar. The
  user (or a cron-style trigger they set up themselves) starts a cycle by invoking it.
- Not a second opinion on any one piece's craft. `build-up-shorts`' own review checklist,
  `ig-carousel`'s quality bar and `ig-audit`'s numbers are the craft checks; this skill only
  sequences them.
- Not a publisher, analytics source, or account connection of any kind.

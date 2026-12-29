---
name: first-comment
description: Use when a reel or Short needs its first or pinned comment (comment.txt), when build-up-shorts delivers a video, or when the user asks to write, rewrite, shorten or check a pinned comment or to get more replies.
---

# first-comment

Writes `productions/<date>-<slug>/comment.txt`: the one comment the user posts and pins on
Instagram and YouTube. It never posts anything. The evidence behind these rules, and how thin
some of it is, is in `references/research.md`.

## Shape

One paragraph on one line, in this order:

1. **Our answer** to the question, so nobody has to go first. An opinion, a few words.
2. **The question:** the `Ending prompt:` line of `narration.md`, word for word. Two real
   choices joined by "or". Older videos with no such line get one written here.
3. **A resource**, preferably not in the video: a checklist, a source by name, a command, or
   a bonus tip.

```
Only with a step limit and a test it can't edit. Leave an agent looping overnight: yes or no? Source: OpenAI reported in March 2025 that models in training rewrote checks so they always passed. Before bed: cap the tries and the spend, and lock the tests.
```

## Length

| Part | Characters |
|---|---|
| Answer and question together | 125 at most, so both show before "more" |
| Whole comment | aim for 300, never over 500 |

Cut the resource first when it runs long. Cut the answer to a few words before touching the
question.

## Rules

- Every fact and number comes from the production's `facts.md`, with its hedges. A general
  technical tip that is not there must be one you have checked; say so to the user.
- Never invent something that happened to us ("mine did this", "I switched it off") for the
  user to post as their own.
- No links (not clickable), hashtags, @mentions, "link in bio", "comment below", "follow",
  "like if", a promised next video, or anything given in return for engagement.

## Steps

1. Read `narration.md` and `facts.md`.
2. Draft `comment.txt`.
3. Run `/humanizer` on it (without the Skill tool, read `.agents/skills/humanizer/SKILL.md`
   and apply it). Keep the question, numbers and hedges unchanged.
4. Check, from the repo root, and fix every FAIL:

```bash
python3 .agents/skills/first-comment/scripts/check.py productions/<date>-<slug>/comment.txt
```

5. Show the user the comment and tell them:
   - Post it as soon as the video is up, then pin it.
   - Reply to early comments, with a follow-up question where it fits.
   - If a viewer writes something better, pin theirs instead.

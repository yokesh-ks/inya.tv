# social/

Posts that promote inya.tv on other platforms: LinkedIn, X and Threads.
Reels themselves live in `productions/`; this folder is everything said *about* them.

## Layout

```
social/<date>-<slug>/
  brief.md                 what the post is about, status, how the images were made
  linkedin/  post.md  poster.png  poster.py
  x/         post.md  image.png   image.py
  threads/   post.md  (or "same as x")
  raw/       source files an image was built from (screenshots etc.)
```

Every `.py` next to an image is the script that draws it (Pillow, Inter font from
`assets/fonts/`, icon from `apps/web/public/`). Its arguments are listed in the post's `brief.md`.

## Tracker

| Post | LinkedIn | X | Threads | Posted |
|---|---|---|---|---|
| [How I built inya.tv](2026-12-26-how-i-built-inyatv/) | ✓ | 5-post thread | same as X | |
| [Tech breakdown](2026-12-27-tech-breakdown/) | ✓ | 2 posts | same as X | |
| [Three weeks scheduled](2026-12-27-three-weeks-scheduled/) | ✓ | 1 post | same as X | |

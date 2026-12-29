# YouTube: what to write

For Shorts use the `yt-shorts-description` skill; for long videos, `youtube-skill` (more detail in its [youtube-seo.md](../../../.agents/skills/youtube-skill/references/youtube-seo.md)).

## Fields

| Field | Limit | Do |
|---|---|---|
| Title | 100 characters | The words someone would type, first. Under 70 (our rule). Accurate; little ALL CAPS or emoji |
| Description | 5,000 characters | First lines show before "Show more". Use 1-2 main words from the title; unique per video |
| Hashtags | Over 60 and all are ignored | Three, `#Shorts` last (our rule; YouTube does not require it) |
| Tags | 500 characters | "Minimal role", mainly for misspellings |
| Thumbnail | | Shorts: a clear frame showing the subject |
| Captions | | Check the automatic ones or upload our own. YouTube does not say they affect ranking |

Sources: [descriptions](https://support.google.com/youtube/answer/12948449), [titles and thumbnails](https://support.google.com/youtube/answer/12340300), [tags](https://support.google.com/youtube/answer/146402), [hashtags](https://support.google.com/youtube/answer/6390658), [captions](https://support.google.com/youtube/answer/6373554).

Up to three hashtags show above the title. Do not put tag lists in the description: it breaks the spam policy.

Custom thumbnails for Shorts: versions of the help page disagree on whether you can upload one. Check in Studio.

## Channel (once)

Our suggestion: name the topics in the channel description, and group Shorts into topic playlists (AI agents, security, databases, cloud).

## Before each upload

1. Title matches a real search phrase and what the video delivers.
2. `check.py` passes on `youtube.txt`.
3. Full render, no Instagram watermark.
4. Made-for-kids answered; AI use set.
5. Upload private, wait for the copyright check, then schedule.

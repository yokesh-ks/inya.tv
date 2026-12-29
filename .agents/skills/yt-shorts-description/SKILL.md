---
name: yt-shorts-description
description: Use when a build-up-shorts video is delivered, or when the user asks for a YouTube Shorts title, description or hashtags for a production.
---

# yt-shorts-description

Writes `productions/<date>-<slug>/youtube.txt`: the title and description the user pastes
into YouTube Studio. It never uploads anything. For long videos, thumbnails or chapters use
`youtube-skill` instead.

## Sources

Read the production's `narration.md` (or `work/voice/paragraphs.txt` if the narration points
there) and `facts.md` if present. Every claim comes from these, with their hedges kept.
Don't paste the Instagram `caption.txt`; a Short is found by search, so write for that.

## File shape

```
TITLE
Never Give Your AI Agent Full Access on Day One

DESCRIPTION
You give a new AI agent full access on day one. It reads your files, writes code and can spend your money. Here's how to cut that access down, one permission at a time.

#AIAgents #CyberSecurity #Shorts
```

- **Title:** the words someone would type into search, 100 characters at most (aim under 70
  so it isn't cut off on phones). The video's own title is fine when it already reads that way.
- **Description:** two or three plain sentences: the situation, then what the viewer learns.
  Put the main search phrase in the first sentence. Don't give away the ending.
- **Hashtags:** exactly three on the last line, `#Shorts` last.
- No links (not clickable in Shorts), no `<` or `>` (YouTube rejects them), no asking for
  likes, comments or follows (`docs/policies/content-rules.md`).

## Check

```bash
python3 .agents/skills/yt-shorts-description/scripts/check.py productions/<date>-<slug>/youtube.txt
```

Fix every FAIL, then show the user the title and description.

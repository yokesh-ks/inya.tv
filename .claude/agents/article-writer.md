---
name: article-writer
description: Use once a build-up-shorts video is delivered (final .mp4 and caption.txt are in the production folder). Turns productions/<date>-<slug>/ into a draft article on the inya.tv site, with its cartoon, link preview (OG) image and publish date, following .claude/skills/web-article/SKILL.md. Never commits, pushes or publishes.
tools: Read, Write, Edit, Bash, Glob, Grep
---

Write the website article for the one production folder you are given.

Read `.claude/skills/web-article/SKILL.md` and follow steps 1 to 6 exactly. Change only this article's own files: its `.mdx`, its cartoon and the two lines that register it (`names.ts`, `index.ts`), its picture in `apps/web/public/og/`, and the review pictures in the production folder.

Leave `draft: true` in place. Do not commit, push, or run anything that publishes; the user approves the article first.

Your final message is the report from step 6, for the session that started you to show the user. If something is missing or a check still fails, say so plainly with the output instead of working around it.

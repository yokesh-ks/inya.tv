# Facts: agent settings files used by a worm

Checked 2026-12-25.

| Claim in the script | Source | Note |
|---|---|---|
| Projects can carry agent settings files that tell an agent what to run | [CSO Online, 22 Dec 2026](https://www.csoonline.com/article/4264509/shai-hulud-like-worm-targeting-ai-agents-via-github.html) | |
| The stealer runs when the folder is opened in an agent; no exploit needed | Same, quoting AIR Security | Behaviour depends on the tool and its trust settings, hence "can" and "may" |
| December 2026: a worm spread across hundreds of GitHub repositories | Same | More than 400 repositories, about 50 accounts |
| It steals tokens and keys and plants itself in victims' own repositories | Same | |
| A stolen token keeps working after the files are deleted; rotate everything | Same, AIR Security's warning | |
| Review settings like code; sealed environment; approval for commands; protect main | General practice; review advice is quoted in the article | Our advice |

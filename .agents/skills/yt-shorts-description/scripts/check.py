#!/usr/bin/env python3
"""Check a youtube.txt against YouTube Shorts limits. Usage: check.py <youtube.txt>"""
import re
import sys

text = open(sys.argv[1], encoding="utf-8").read()
match = re.fullmatch(r"TITLE\n(.+)\n\nDESCRIPTION\n(.+?)\n*", text, re.S)
if not match:
    sys.exit("FAIL shape: expected TITLE, one line, blank line, DESCRIPTION, text")

title, description = match.group(1), match.group(2)
lines = description.splitlines()
tags = re.findall(r"#\w+", description)
checks = {
    "title is one line of 100 characters at most": "\n" not in title and len(title) <= 100,
    "description is 5000 characters at most": len(description) <= 5000,
    "no < or >": not re.search(r"[<>]", text),
    "no links": not re.search(r"https?://|www\.", text),
    "exactly three hashtags, on the last line": len(tags) == 3 and lines[-1].split() == tags,
    "#Shorts is the last hashtag": bool(tags) and tags[-1] == "#Shorts",
}
failed = [name for name, ok in checks.items() if not ok]
for name in failed:
    print("FAIL", name)
print("OK" if not failed else f"{len(failed)} failed", f"(title {len(title)} characters)")
sys.exit(1 if failed else 0)

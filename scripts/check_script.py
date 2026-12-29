#!/usr/bin/env python3
"""Check a narration before voicing it: estimated length, and the first 3 seconds.

usage: python3 scripts/check_script.py productions/<date>-<slug>/narration.md
Exits 1 if the estimate is 80 s or more.
"""
import re
import sys

WPM, LIMIT = 200, 80


def narration_text(path):
    """The text under '## Narration' (or the whole file), without headings, notes or markup."""
    text = open(path, encoding="utf-8").read()
    section = re.search(r"^##\s+Narration[^\n]*\n(.*?)(?=^##\s|\Z)", text, re.M | re.S)
    text = section.group(1) if section else text
    lines = [l for l in text.splitlines() if not re.match(r"\s*(#|>|Ending prompt:|\[|---)", l)]
    return re.sub(r"[*_`]", "", " ".join(lines))


if __name__ == "__main__":
    words = narration_text(sys.argv[1]).split()
    seconds = len(words) / WPM * 60
    print(f"{len(words)} words, about {seconds:.0f} s at {WPM} wpm (limit: under {LIMIT} s)")
    print(f"first 3 seconds: {' '.join(words[:round(WPM / 20)])!r}")
    print("Check the opening: does it name the subject and raise a question? What is on screen while it plays?")
    if seconds >= LIMIT:
        sys.exit(f"FAIL: cut about {len(words) - int(LIMIT * WPM / 60) + 1} words")

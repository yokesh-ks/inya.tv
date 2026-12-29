#!/usr/bin/env python3
"""Check comment.txt files. Usage: check.py <comment.txt> [more ...]"""
import re
import sys
from pathlib import Path

LEAD_MAX, AIM, MAX = 125, 300, 500
BAIT = r"comment below|\bfollow\b|like if|link in bio|\bnext (reel|video|short)\b|\btag (a|your)\b"


def check(path):
    text = path.read_text(encoding="utf-8").strip()
    question = re.search(r"(?:^|(?<=[.!?] ))[^.!?]*(?:\.(?! )[^.!?]*)*\?", text)
    lead = text[: question.end()] if question else ""
    checks = {
        "one comment on one line": "\n" not in text,
        f"whole comment is {MAX} characters at most (is {len(text)})": len(text) <= MAX,
        "has a question with two choices joined by 'or'":
            bool(question) and bool(re.search(r"\bor\b", question.group())),
        "an answer comes before the question": bool(question) and question.start() > 0,
        f"answer and question are {LEAD_MAX} characters at most (are {len(lead)})":
            len(lead) <= LEAD_MAX,
        "a resource comes after the question": bool(question) and question.end() < len(text),
        "no links, hashtags or mentions": not re.search(r"https?://|www\.|(?<!\w)[#@]\w", text),
        "no engagement bait or promises": not re.search(BAIT, text, re.I),
    }
    narration = path.parent / "narration.md"
    if narration.exists():
        prompt = re.search(r"^Ending prompt:\s*(.+?)\s*$", narration.read_text(encoding="utf-8"), re.M)
        if prompt:
            checks["question matches the ending prompt word for word"] = prompt.group(1) in text
    return [name for name, ok in checks.items() if not ok], len(text)


if __name__ == "__main__":
    if not sys.argv[1:]:
        sys.exit(__doc__)
    bad = long = 0
    for arg in sys.argv[1:]:
        failed, length = check(Path(arg))
        for name in failed:
            print("FAIL", arg, "-", name)
        bad += bool(failed)
        long += length > AIM
    print(f"{len(sys.argv) - 1} checked, {bad} failed, {long} over the {AIM}-character aim")
    sys.exit(1 if bad else 0)

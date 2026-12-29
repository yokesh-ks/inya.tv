#!/usr/bin/env python3
"""Flag lines of a voiceover to listen to or regenerate, by comparing the transcript with the script.

usage: python3 scripts/check_voice.py narration.md transcript.json
A word the transcriber heard differently is a likely mispronunciation (or a transcriber slip).
"""
import difflib
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_script import narration_text  # noqa: E402

MAX_PAUSE = .6


def norm(word):
    return re.sub(r"[^a-z0-9]", "", word.lower())


def main(narration, transcript):
    script = [w for w in narration_text(narration).split() if norm(w)]
    data = json.load(open(transcript, encoding="utf-8"))
    heard = [w for w in (data["words"] if isinstance(data, dict) else data) if norm(w["text"])]
    matcher = difflib.SequenceMatcher(a=[norm(w) for w in script], b=[norm(w["text"]) for w in heard], autojunk=False)

    print("Listen to these:")
    flagged = 0
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            continue
        at = float(heard[min(j1, len(heard) - 1)]["start"])
        print(f"  {at:6.1f}s  script: {' '.join(script[i1:i2])!r}  heard: {' '.join(w['text'] for w in heard[j1:j2])!r}")
        flagged += 1
    print(f"  {flagged} differences" if flagged else "  nothing")

    pauses = [(float(a["end"]), float(b["start"]) - float(a["end"])) for a, b in zip(heard, heard[1:])]
    for at, gap in pauses:
        if gap > MAX_PAUSE:
            print(f"long pause: {gap:.1f}s at {at:.1f}s (tighten with scripts/cut_gaps.py)")
    spoken = float(heard[-1]["end"]) - float(heard[0]["start"])
    print(f"pace: {len(heard) / spoken * 60:.0f} wpm (target about 200)")


if __name__ == "__main__":
    main(*sys.argv[1:3])

#!/usr/bin/env python3
"""Find the phrases people actually type into YouTube search for a topic.

    python3 scripts/suggest.py "saturn rings" --out pack/
    python3 scripts/suggest.py "saturn rings" --deep --out pack/     # also "saturn rings a..z"
    python3 scripts/suggest.py "bakfiets" --lang nl --country nl     # another language and country

YouTube's search suggestions for the topic, question forms (how, why, what, is...) and, with
--deep, the topic followed by every letter. A suggestion means people search it; the order is
YouTube's, not a volume. No key, no account, no paid or rate-limited API of any kind — what
ranks for the phrase right now is for the agent to research the normal way (a web search, or
`last30days`) rather than a dedicated API call.

The suggestions come from YouTube's public autocomplete, which has no official API: it can
change without notice. The script makes a handful of polite requests (about 30 with --deep);
never loop it over hundreds of topics.

Writes suggestions.md and suggestions.json. Standard library only.
"""
import argparse, json, os, shutil, ssl, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timezone

UA = {"User-Agent": "Mozilla/5.0 (youtube-skill; +https://github.com/social-media-skills/youtube-skill)"}
QUESTIONS = ["how to", "how does", "why", "what is", "is", "best", "vs"]


def fetch(url, timeout):
    """urllib first; if Python has no certificate store (common with python.org builds on a
    Mac), the same request through curl, which every current Mac, Windows and Linux has."""
    try:
        ctx = None
        try:
            import certifi
            ctx = ssl.create_default_context(cafile=certifi.where())
        except ImportError:
            pass
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as r:
            return r.read()
    except urllib.error.HTTPError:
        raise
    except Exception as e:
        if "CERTIFICATE" not in str(e).upper() or not shutil.which("curl"):
            raise
        out = subprocess.run(["curl", "-sS", "-m", str(timeout), "-A", UA["User-Agent"], url],
                             capture_output=True)
        if out.returncode:
            raise RuntimeError(out.stderr.decode(errors="replace").strip())
        return out.stdout


def get_json(url, timeout=10):
    raw = fetch(url, timeout)
    for enc in ("utf-8", "latin-1"):
        try:
            return json.loads(raw.decode(enc))
        except (UnicodeDecodeError, ValueError):
            continue
    return None


def complete(q, lang, country):
    url = ("https://suggestqueries.google.com/complete/search?client=firefox&ds=yt"
           f"&hl={lang}&gl={country}&q={urllib.parse.quote(q)}")
    try:
        data = get_json(url)
        return [s for s in (data[1] if data and len(data) > 1 else []) if isinstance(s, str)]
    except Exception as e:
        print(f"  (no suggestions for '{q}': {e})", file=sys.stderr)
        return []


def main():
    ap = argparse.ArgumentParser(description="YouTube search suggestions for a topic.")
    ap.add_argument("topic")
    ap.add_argument("--deep", action="store_true", help="also try the topic followed by a..z")
    ap.add_argument("--lang", default="en")
    ap.add_argument("--country", default="us")
    ap.add_argument("--out", default="pack")
    a = ap.parse_args()
    topic = a.topic.strip().lower()
    os.makedirs(a.out, exist_ok=True)
    groups = {"topic": complete(topic, a.lang, a.country)}
    is_question = topic.split()[0] in {"how", "why", "what", "when", "where", "who", "which", "is",
                                       "are", "can", "does", "do", "should", "will"}
    for w in ([] if is_question else QUESTIONS):
        groups[w] = complete(f"{w} {topic}" if w != "vs" else f"{topic} vs", a.lang, a.country)
        time.sleep(0.25)
    if a.deep:
        for ch in "abcdefghijklmnopqrstuvwxyz":
            groups[f"{topic} {ch}"] = complete(f"{topic} {ch}", a.lang, a.country)
            time.sleep(0.25)
    seen, ranked = set(), []
    for g, items in groups.items():
        for pos, s in enumerate(items):
            if s not in seen:
                seen.add(s)
                ranked.append({"phrase": s, "from": g, "position": pos + 1})
    with open(os.path.join(a.out, "suggestions.json"), "w", encoding="utf-8") as fh:
        json.dump({"topic": topic, "suggestions": ranked}, fh, indent=2, ensure_ascii=False)
    L = [f"# YouTube search suggestions: {topic}", "",
         f"{len(ranked)} phrases people type, in YouTube's order per prompt (position 1 is most likely). "
         "Not search volumes.", ""]
    for g, items in groups.items():
        if items:
            L += [f"**{g}:** " + "; ".join(items), ""]
    with open(os.path.join(a.out, "suggestions.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(L))
    print(f"{len(ranked)} suggestions -> {a.out}/suggestions.md")
    if not ranked:
        print("No suggestions came back (offline, blocked, or a very niche topic). Use the user's own words "
              "and the transcript's key phrase instead.")


if __name__ == "__main__":
    main()

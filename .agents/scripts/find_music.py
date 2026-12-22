#!/usr/bin/env python3
"""Search and download background music from Arnav12S/music-files
(657 tracks, ~45 hours, CC0 1.0 / Public Domain / US Government work only).

No clone needed: the catalog and the audio come from raw GitHub.

  find_music.py search piano calm           # best matches, numbered
  find_music.py search --folder "Solo Piano" --max 180  # one style, <= 3 min
  find_music.py get 1 3 --out ./music       # download results 1 and 3 of the last search
  find_music.py folders                     # list the 5 style folders with counts
"""
import argparse
import csv
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

REPO = "Arnav12S/music-files"
BRANCH = "main"
RAW = f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/"
CACHE = os.path.join(os.path.expanduser("~"), ".cache", "free-music")
LAST = os.path.join(CACHE, "last-search.json")
MAX_AGE = 7 * 24 * 3600


def catalog_path():
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, "tracks.csv")
    if not os.path.isfile(path) or time.time() - os.path.getmtime(path) > MAX_AGE:
        print("Downloading the catalog...", file=sys.stderr)
        urllib.request.urlretrieve(RAW + "catalog/tracks.csv", path + ".part")
        os.replace(path + ".part", path)
    return path


def load():
    with open(catalog_path(), newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def to_seconds(mmss):
    try:
        m, s = mmss.split(":")
        return int(m) * 60 + int(s)
    except (ValueError, AttributeError):
        return 0


def words(text):
    return [w for w in re.split(r"[^a-z0-9]+", text.lower()) if w]


def score(row, terms):
    title_w = set(words(row["Title"]))
    artist_w = set(words(row["Artist"]))
    folder_w = set(words(row["Folder"]))
    total = 0
    for t in terms:
        if t in title_w:
            total += 3
        elif t in artist_w:
            total += 2
        elif t in folder_w:
            total += 1
        else:
            return 0  # every term must match somewhere
    return total


def fmt(row):
    return f"{row['Duration']:>6}  {row['Folder'][:24]:<24}  {row['Artist']} - {row['Title']}"


def cmd_search(a):
    terms = [t for q in a.query for t in words(q)]
    rows = load()
    hits = []
    for r in rows:
        d = to_seconds(r["Duration"])
        if a.max is not None and d > a.max:
            continue
        if a.min is not None and d < a.min:
            continue
        if a.folder and a.folder.lower() not in r["Folder"].lower():
            continue
        s = score(r, terms) if terms else 1
        if s:
            hits.append((s, r))
    hits.sort(key=lambda h: h[0], reverse=True)
    top = [h[1] for h in hits[: a.n]]
    os.makedirs(CACHE, exist_ok=True)
    with open(LAST, "w") as f:
        json.dump([{"Folder": r["Folder"], "File": r["File"]} for r in top], f)
    print(f"{len(hits)} matches for '{' '.join(terms)}', showing {len(top)}:")
    for i, r in enumerate(top, 1):
        print(f"{i:3}. {fmt(r)}  [{r['License']}]")
    if top:
        print("Download with: find_music.py get <numbers> --out <folder>")


def cmd_get(a):
    last = json.load(open(LAST)) if os.path.isfile(LAST) else []
    items = []
    for item in a.items:
        if item.isdigit():
            i = int(item)
            if not 1 <= i <= len(last):
                sys.exit(f"No result {i} in the last search ({len(last)} results).")
            items.append(last[i - 1])
        else:
            sys.exit(f"'{item}' is not a result number from the last search.")
    os.makedirs(a.out, exist_ok=True)
    for r in items:
        path = r["Folder"] + "/" + r["File"]
        url = RAW + urllib.parse.quote(path)
        dest = os.path.join(a.out, r["File"])
        urllib.request.urlretrieve(url, dest)
        print(dest)


def cmd_folders(a):
    counts = {}
    for r in load():
        counts[r["Folder"]] = counts.get(r["Folder"], 0) + 1
    for k, v in sorted(counts.items()):
        print(f"{v:4}  {k}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search", help="find tracks by words")
    s.add_argument("query", nargs="*")
    s.add_argument("-n", type=int, default=10, help="results to show (default 10)")
    s.add_argument("--max", type=float, help="longest duration in seconds")
    s.add_argument("--min", type=float, help="shortest duration in seconds")
    s.add_argument("--folder", help="only this style folder, e.g. 'Solo Piano'")
    s.set_defaults(fn=cmd_search)
    g = sub.add_parser("get", help="download tracks by result number")
    g.add_argument("items", nargs="+")
    g.add_argument("--out", default="music", help="folder to save into (default ./music)")
    g.set_defaults(fn=cmd_get)
    f = sub.add_parser("folders", help="list style folders with counts")
    f.set_defaults(fn=cmd_folders)
    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()

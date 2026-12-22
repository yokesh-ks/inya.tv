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
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from src.common.text import words  # noqa: E402
from src.music import catalog  # noqa: E402


def cmd_search(a):
    terms = [t for q in a.query for t in words(q)]
    rows = catalog.load()
    top, total = catalog.search(rows, terms, n=a.n, max_duration=a.max, min_duration=a.min, folder=a.folder)
    catalog.save_last_search(top)
    print(f"{total} matches for '{' '.join(terms)}', showing {len(top)}:")
    for i, r in enumerate(top, 1):
        print(f"{i:3}. {catalog.fmt(r)}  [{r['License']}]")
    if top:
        print("Download with: find_music.py get <numbers> --out <folder>")


def cmd_get(a):
    last = catalog.load_last_search()
    try:
        items = catalog.resolve_items(a.items, last)
    except ValueError as e:
        sys.exit(str(e))
    for d in catalog.download(items, a.out):
        print(d)


def cmd_folders(a):
    rows = catalog.load()
    counts = catalog.folder_counts(rows)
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

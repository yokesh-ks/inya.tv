#!/usr/bin/env python3
"""Search and download sounds from the Free SFX Library (7,863 CC0 / public domain files).

Works with no clone of the repo: the catalog and the audio come from raw GitHub.
Inside a clone, it reads the local CATALOG.csv and copies the local files.

  find_sound.py search whoosh fast            # best matches, numbered
  find_sound.py search impact --max 1.5 -n 5  # only sounds up to 1.5 s
  find_sound.py get 1 3 --out ./sfx           # download results 1 and 3 of the last search
  find_sound.py get sounds/sfx-kit/whooshes/whoosh-fast-hard.wav --out ./sfx
  find_sound.py categories [word]             # list categories with counts
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from src.common.text import words  # noqa: E402
from src.sound import catalog  # noqa: E402


def cmd_search(a):
    terms = [t for q in a.query for t in words(q)]
    rows = catalog.load(HERE)
    top, total = catalog.search(rows, terms, n=a.n, max_duration=a.max, min_duration=a.min, source=a.source)
    catalog.save_last_search([r["path"] for r in top])
    print(f"{total} matches for '{' '.join(terms)}', showing {len(top)}:")
    for i, r in enumerate(top, 1):
        print(f"{i:3}. {catalog.fmt(r)}")
    if top:
        print("Download with: find_sound.py get <numbers> --out <folder>")


def cmd_get(a):
    last = catalog.load_last_search()
    try:
        paths = catalog.resolve_items(a.items, last)
    except ValueError as e:
        sys.exit(str(e))
    for d in catalog.download(paths, a.out, HERE):
        print(d)


def cmd_categories(a):
    rows = catalog.load(HERE)
    counts = catalog.category_counts(rows)
    word = (a.word or "").lower()
    for k, v in sorted(counts.items()):
        if word in k.lower():
            print(f"{v:5}  {k}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search", help="find sounds by words")
    s.add_argument("query", nargs="*")
    s.add_argument("-n", type=int, default=10, help="results to show (default 10)")
    s.add_argument("--max", type=float, help="longest duration in seconds")
    s.add_argument("--min", type=float, help="shortest duration in seconds")
    s.add_argument("--source", help="only this source folder, e.g. sfx-kit")
    s.set_defaults(fn=cmd_search)
    g = sub.add_parser("get", help="download sounds by result number or path")
    g.add_argument("items", nargs="+")
    g.add_argument("--out", default="sfx", help="folder to save into (default ./sfx)")
    g.set_defaults(fn=cmd_get)
    c = sub.add_parser("categories", help="list categories with counts")
    c.add_argument("word", nargs="?")
    c.set_defaults(fn=cmd_categories)
    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()

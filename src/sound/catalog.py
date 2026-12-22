"""Search and download logic for the free SFX Library (Robj1925/free-sfx-library,
7,863 CC0 / public domain files). Works with no clone: the catalog and audio come from
raw GitHub. Inside a clone, it reads the local CATALOG.csv and copies the local files.
"""
import csv
import json
import os
import shutil
import urllib.parse
import urllib.request

from src.common.http_cache import cached_path
from src.common.text import words

REPO = "Robj1925/free-sfx-library"
BRANCH = "main"
RAW = f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/"
CACHE = os.path.join(os.path.expanduser("~"), ".cache", "free-sfx")
LAST = os.path.join(CACHE, "last-search.json")


def local_root(script_dir):
    """The repo root when running inside a clone of free-sfx-library, else None."""
    env = os.environ.get("FREE_SFX_LIBRARY")
    for root in filter(None, [env, os.path.join(script_dir, "..", "..")]):
        if os.path.isfile(os.path.join(root, "CATALOG.csv")) and os.path.isdir(os.path.join(root, "sounds")):
            return os.path.abspath(root)
    return None


def catalog_path(script_dir):
    root = local_root(script_dir)
    if root:
        return os.path.join(root, "CATALOG.csv")
    return cached_path(CACHE, "CATALOG.csv", RAW + "CATALOG.csv", label="the catalog (1.4 MB)")


def load(script_dir):
    with open(catalog_path(script_dir), newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def score(row, terms):
    name = os.path.splitext(os.path.basename(row["path"]))[0]
    name_w = set(words(name))
    cat_w = set(words(row["category"]))
    path_w = set(words(row["path"]))
    total = 0
    for t in terms:
        if t in name_w:
            total += 3
        elif t in cat_w:
            total += 2
        elif t in path_w:
            total += 1
        elif any(t in w for w in path_w):
            total += 0.5
        else:
            return 0  # every term must match somewhere
    return total


def fmt(row):
    return f"{float(row['duration_s'] or 0):6.2f}s  {row['category'][:28]:<28}  {row['path']}"


def search(rows, terms, n=10, max_duration=None, min_duration=None, source=None):
    """Pure search over already-loaded rows; returns (top-n hits, total match count)."""
    hits = []
    for r in rows:
        d = float(r["duration_s"] or 0)
        if max_duration is not None and d > max_duration:
            continue
        if min_duration is not None and d < min_duration:
            continue
        if source and r["source"] != source:
            continue
        s = score(r, terms) if terms else 1
        if s:
            hits.append((s, -abs(d - 1.0), r))
    hits.sort(key=lambda h: (h[0], h[1]), reverse=True)
    return [h[2] for h in hits[:n]], len(hits)


def save_last_search(paths):
    os.makedirs(CACHE, exist_ok=True)
    with open(LAST, "w") as f:
        json.dump(paths, f)


def load_last_search():
    return json.load(open(LAST)) if os.path.isfile(LAST) else []


def resolve_items(items, last):
    paths = []
    for item in items:
        if item.isdigit():
            i = int(item)
            if not 1 <= i <= len(last):
                raise ValueError(f"No result {i} in the last search ({len(last)} results).")
            paths.append(last[i - 1])
        else:
            paths.append(item if item.startswith("sounds/") else "sounds/" + item)
    return paths


def download(paths, out_dir, script_dir):
    os.makedirs(out_dir, exist_ok=True)
    root = local_root(script_dir)
    dests = []
    for p in paths:
        dest = os.path.join(out_dir, os.path.basename(p))
        if root and os.path.isfile(os.path.join(root, p)):
            shutil.copyfile(os.path.join(root, p), dest)
        else:
            url = RAW + urllib.parse.quote(p)
            urllib.request.urlretrieve(url, dest)
        dests.append(dest)
    return dests


def category_counts(rows):
    counts = {}
    for r in rows:
        key = f"{r['source']}/{r['category']}"
        counts[key] = counts.get(key, 0) + 1
    return counts

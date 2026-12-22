"""Search and download logic for the free CC0 music catalog (Arnav12S/music-files,
657 tracks, ~45 hours). No clone needed: the catalog and the audio come from raw GitHub.
"""
import csv
import json
import os
import urllib.parse
import urllib.request

from src.common.http_cache import cached_path
from src.common.text import words

REPO = "Arnav12S/music-files"
BRANCH = "main"
RAW = f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/"
CACHE = os.path.join(os.path.expanduser("~"), ".cache", "free-music")
LAST = os.path.join(CACHE, "last-search.json")


def catalog_path():
    return cached_path(CACHE, "tracks.csv", RAW + "catalog/tracks.csv", label="the catalog")


def load():
    with open(catalog_path(), newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def to_seconds(mmss):
    try:
        m, s = mmss.split(":")
        return int(m) * 60 + int(s)
    except (ValueError, AttributeError):
        return 0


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


def search(rows, terms, n=10, max_duration=None, min_duration=None, folder=None):
    """Pure search over already-loaded rows; returns (top-n hits, total match count)."""
    hits = []
    for r in rows:
        d = to_seconds(r["Duration"])
        if max_duration is not None and d > max_duration:
            continue
        if min_duration is not None and d < min_duration:
            continue
        if folder and folder.lower() not in r["Folder"].lower():
            continue
        s = score(r, terms) if terms else 1
        if s:
            hits.append((s, r))
    hits.sort(key=lambda h: h[0], reverse=True)
    return [h[1] for h in hits[:n]], len(hits)


def save_last_search(rows):
    os.makedirs(CACHE, exist_ok=True)
    with open(LAST, "w") as f:
        json.dump([{"Folder": r["Folder"], "File": r["File"]} for r in rows], f)


def load_last_search():
    return json.load(open(LAST)) if os.path.isfile(LAST) else []


def resolve_items(items, last):
    """Map 1-based result numbers from the last search to catalog rows."""
    resolved = []
    for item in items:
        if item.isdigit():
            i = int(item)
            if not 1 <= i <= len(last):
                raise ValueError(f"No result {i} in the last search ({len(last)} results).")
            resolved.append(last[i - 1])
        else:
            raise ValueError(f"'{item}' is not a result number from the last search.")
    return resolved


def download(items, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    dests = []
    for r in items:
        path = r["Folder"] + "/" + r["File"]
        url = RAW + urllib.parse.quote(path)
        dest = os.path.join(out_dir, r["File"])
        urllib.request.urlretrieve(url, dest)
        dests.append(dest)
    return dests


def folder_counts(rows):
    counts = {}
    for r in rows:
        counts[r["Folder"]] = counts.get(r["Folder"], 0) + 1
    return counts

"""Shared cache-and-download helper for CSV catalogs served from raw GitHub,
used by the music and sound catalog services.
"""
import os
import sys
import time
import urllib.request

MAX_AGE = 7 * 24 * 3600


def cached_path(cache_dir, filename, url, max_age=MAX_AGE, label=None):
    """Return a local path to filename, downloading it from url first if missing or stale."""
    os.makedirs(cache_dir, exist_ok=True)
    path = os.path.join(cache_dir, filename)
    if not os.path.isfile(path) or time.time() - os.path.getmtime(path) > max_age:
        print(f"Downloading {label or filename}...", file=sys.stderr)
        urllib.request.urlretrieve(url, path + ".part")
        os.replace(path + ".part", path)
    return path

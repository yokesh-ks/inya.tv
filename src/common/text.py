"""Shared text-matching helpers for the music and sound catalog services."""
import re


def words(text):
    return [w for w in re.split(r"[^a-z0-9]+", text.lower()) if w]

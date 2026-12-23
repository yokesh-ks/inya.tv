#!/usr/bin/env python3
"""Mechanical box-overlap check over a `hyperframes snapshot --elements elements.json`
dump: flags label/caption boxes that overlap a face-region marker, and arm-region
markers that overlap the subject-region box, so the slower visual review doesn't
have to catch these by eye.

Faces/arms/the subject live inside the WebGL canvas, not as separate DOM nodes, so
they aren't visible to --elements on their own. The scene must additionally render
small overlay markers at those screen positions (via the existing O()/A() overlay
kit in scene_template.html) labelled with the sentinel prefixes below, e.g.:
    O(`<span class="hfregion">${REGION_FACE}bird</span>`, t0, t1, A(() => birdHead))
Markers need real pixels (non-zero opacity, non-zero size) to be detected at all —
opacity: 0 overlays are invisible to --elements and will not show up in the dump.

usage: python check_overlaps.py elements.json [--face-prefix TXT] [--arm-prefix TXT]
                                                [--subject-prefix TXT]
"""
import argparse
import json
import sys

REGION_FACE = "\u2693face:"
REGION_ARM = "\u2693arm:"
REGION_SUBJECT = "\u2693subject:"


def box_overlap(a, b):
    ax1, ay1, ax2, ay2 = a
    bx1, by1, bx2, by2 = b
    ix1, iy1 = max(ax1, bx1), max(ay1, by1)
    ix2, iy2 = min(ax2, bx2), min(ay2, by2)
    if ix2 <= ix1 or iy2 <= iy1:
        return 0.0
    inter = (ix2 - ix1) * (iy2 - iy1)
    a_area = max(ax2 - ax1, 1e-9) * max(ay2 - ay1, 1e-9)
    return inter / a_area


def is_region(label, prefix):
    return isinstance(label, str) and label.startswith(prefix)


def is_plain_label(label, prefixes):
    if not isinstance(label, str) or not label.strip():
        return False
    return not any(label.startswith(p) for p in prefixes)


def check_frame(frame, face_prefix, arm_prefix, subject_prefix):
    elements = frame.get("elements", [])
    faces = [e for e in elements if is_region(e.get("label"), face_prefix)]
    arms = [e for e in elements if is_region(e.get("label"), arm_prefix)]
    subjects = [e for e in elements if is_region(e.get("label"), subject_prefix)]
    labels = [
        e
        for e in elements
        if is_plain_label(e.get("label"), (face_prefix, arm_prefix, subject_prefix))
    ]

    findings = []
    for label in labels:
        for face in faces:
            if box_overlap(label["box"], face["box"]) > 0.1:
                findings.append(
                    f"label {label['label']!r} overlaps face marker {face['label']!r}"
                )
    for arm in arms:
        for subject in subjects:
            if box_overlap(arm["box"], subject["box"]) > 0.15:
                findings.append(
                    f"arm marker {arm['label']!r} overlaps subject marker {subject['label']!r}"
                )
    return findings


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("elements_json")
    ap.add_argument("--face-prefix", default=REGION_FACE)
    ap.add_argument("--arm-prefix", default=REGION_ARM)
    ap.add_argument("--subject-prefix", default=REGION_SUBJECT)
    args = ap.parse_args()

    with open(args.elements_json, encoding="utf-8") as f:
        data = json.load(f)

    any_findings = False
    for frame in data.get("frames", []):
        findings = check_frame(frame, args.face_prefix, args.arm_prefix, args.subject_prefix)
        if findings:
            any_findings = True
            when = frame.get("time", "?")
            print(f"t={when}s ({frame.get('path', '')}):")
            for finding in findings:
                print(f"  - {finding}")

    if not any_findings:
        print("no label/face or arm/subject overlaps found")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(main())

#!/bin/sh
# make.sh <production dir> <snapshot keys>: voice, check, build and snapshot round 1.
D="$1/work"
sh _kit/voice.sh "$D" > "$D/voice.log" 2>&1 || { tail -5 "$D/voice.log"; exit 1; }
python3 _kit/verify.py "$D"
python3 _kit/build.py "$D" && python3 _kit/snap.py "$D" 1 "$2" 2>&1 | tail -1

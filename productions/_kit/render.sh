#!/bin/sh
# render.sh <production dir> "<Title>": build, render, mix the voice, make a phone copy.
set -e
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
PROD=$(cd "$1" && pwd)
TITLE=$2
cd "$PROD/work"
python3 "$ROOT/productions/_kit/build.py" . 810 1440
npx hyperframes render video --fps 30 --workers 2 -o raw.mp4
python3 "$ROOT/scripts/voice_boost.py" raw.mp4 video/assets/voiceover.wav "$PROD/$TITLE.mp4" --gain 1.75
ffmpeg -y -loglevel error -i "$PROD/$TITLE.mp4" -c:v libx264 -b:v 2600k -c:a aac -b:a 160k -movflags +faststart "$PROD/$TITLE (phone).mp4"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$PROD/$TITLE.mp4"
echo RENDER DONE

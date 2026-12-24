#!/bin/sh
# Build, render, mix the voice over the top, and make a phone-sized copy.
set -e
ROOT=/Users/ksyokesh/Downloads/stackup-shorts
PROD=$ROOT/productions/2026-12-24-nvidia-gpu-price
TITLE="Why Does an Nvidia GPU Cost So Much"
cd "$PROD/work"
sed -i '' 's/LOW = FX(540, 1390)/LOW = FX(540, 1305)/' scene_body.js
python3 build.py 810 1440
npx hyperframes render video --fps 30 --workers 2 -o raw.mp4
python3 "$ROOT/scripts/voice_boost.py" raw.mp4 video/assets/voiceover.wav "$PROD/$TITLE.mp4" --gain 1.75
ffmpeg -y -loglevel error -i "$PROD/$TITLE.mp4" -c:v libx264 -b:v 2600k -c:a aac -b:a 160k -movflags +faststart "$PROD/$TITLE (phone).mp4"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$PROD/$TITLE.mp4"
ffmpeg -hide_banner -i "$PROD/$TITLE.mp4" -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume"
echo RENDER DONE

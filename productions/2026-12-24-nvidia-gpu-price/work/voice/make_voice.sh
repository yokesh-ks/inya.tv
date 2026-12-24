#!/bin/sh
# Generate, join, tighten and transcribe the narration.
set -e
ROOT=/Users/ksyokesh/Downloads/stackup-shorts
WORK=$ROOT/productions/2026-12-24-nvidia-gpu-price/work
PY=$ROOT/.venv_chatterbox/bin/python
cd "$WORK/voice"
mkdir -p "$WORK/video/assets"
"$PY" redo.py "$WORK/voice" 0 8
ffmpeg -y -loglevel error -f concat -safe 0 -i parts.txt -c:a pcm_s16le voice_raw.wav
"$PY" "$ROOT/scripts/cut_gaps.py" voice_raw.wav ../video/assets/voiceover.wav --speed 1.0 --keep 0.18
cd "$WORK/video"
npx hyperframes transcribe assets/voiceover.wav
echo VOICE DONE

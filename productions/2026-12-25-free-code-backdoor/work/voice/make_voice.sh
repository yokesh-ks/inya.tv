#!/bin/sh
# Generate, join, tighten and transcribe the narration.
set -e
ROOT=/Users/ksyokesh/Downloads/stackup-shorts
WORK=$ROOT/productions/2026-12-25-free-code-backdoor/work
PY=$ROOT/.venv_chatterbox/bin/python
mkdir -p "$WORK/video/assets"
cd "$WORK/voice"
"$PY" "$ROOT/productions/2026-12-24-nvidia-gpu-price/work/voice/gen_voice.py" "$WORK/voice"
ffmpeg -y -loglevel error -f concat -safe 0 -i parts.txt -c:a pcm_s16le voice_raw.wav
"$PY" "$ROOT/scripts/cut_gaps.py" voice_raw.wav ../video/assets/voiceover.wav --speed 1.0 --keep 0.18
cp "$ROOT/assets/engine/hyperframes.json" "$ROOT/assets/engine/package.json" "$WORK/video/"
cd "$WORK/video"
ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voiceover.wav
npx hyperframes transcribe assets/voiceover.wav
echo VOICE DONE

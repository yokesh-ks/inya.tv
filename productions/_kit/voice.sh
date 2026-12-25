#!/bin/sh
# voice.sh <work dir>: generate, join, tighten and transcribe the narration.
set -e
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
WORK=$(cd "$1" && pwd)
PY=$ROOT/.venv_chatterbox/bin/python
mkdir -p "$WORK/video/assets"
cp "$ROOT/assets/engine/hyperframes.json" "$ROOT/assets/engine/package.json" "$WORK/video/"
cd "$WORK/voice"
"$PY" "$ROOT/productions/2026-12-24-nvidia-gpu-price/work/voice/gen_voice.py" "$WORK/voice"
ffmpeg -y -loglevel error -f concat -safe 0 -i parts.txt -c:a pcm_s16le voice_raw.wav
"$PY" "$ROOT/scripts/cut_gaps.py" voice_raw.wav ../video/assets/voiceover.wav --speed "${SPEED:-1.0}" --keep 0.18
cd "$WORK/video"
npx hyperframes transcribe assets/voiceover.wav --model medium.en
ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voiceover.wav
echo VOICE DONE

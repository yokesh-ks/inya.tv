#!/bin/sh
# rejoin.sh <work dir> <line index> [...]: regenerate those paragraphs, rejoin, retranscribe.
set -e
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
WORK=$(cd "$1" && pwd); shift
"$ROOT/.venv_chatterbox/bin/python" "$ROOT/productions/_kit/revoice.py" "$WORK/voice" "$@"
cd "$WORK/voice"
ffmpeg -y -loglevel error -f concat -safe 0 -i parts.txt -c:a pcm_s16le voice_raw.wav
"$ROOT/.venv_chatterbox/bin/python" "$ROOT/scripts/cut_gaps.py" voice_raw.wav ../video/assets/voiceover.wav --speed "${SPEED:-1.0}" --keep 0.18
cd "$WORK/video"
npx hyperframes transcribe assets/voiceover.wav --model medium.en
python3 "$ROOT/productions/_kit/verify.py" "$WORK"

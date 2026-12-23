#!/usr/bin/env bash
# Verify the Chatterbox voiceover path actually produces audio (see scripts/setup_chatterbox.sh,
# .claude/skills/build-up-shorts/references/voice.md Option A). Generates a short line and checks the output is a real, non-silent WAV.
# usage: bash scripts/test_chatterbox.sh
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

VENV=.venv_chatterbox
OUT=/tmp/chatterbox_test.wav

if [ ! -d "$VENV" ]; then
  echo "FAIL: $VENV not found — run scripts/setup_chatterbox.sh first." >&2
  exit 1
fi

source "$VENV/bin/activate"

python - "$OUT" <<'PY'
import sys
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

out_path = sys.argv[1]

model = ChatterboxTTS.from_pretrained(device="cpu")
wav = model.generate("Testing one two three, this is Chatterbox.")
ta.save(out_path, wav, model.sr)

if wav.numel() == 0:
    print("FAIL: generated tensor is empty", file=sys.stderr)
    sys.exit(1)

duration_s = wav.shape[-1] / model.sr
peak = wav.abs().max().item()

print(f"samples={wav.shape[-1]} sample_rate={model.sr} duration={duration_s:.2f}s peak_amplitude={peak:.4f}")

if duration_s < 0.5:
    print(f"FAIL: duration {duration_s:.2f}s is too short to be real speech", file=sys.stderr)
    sys.exit(1)
if peak < 0.01:
    print(f"FAIL: peak amplitude {peak:.4f} looks like silence", file=sys.stderr)
    sys.exit(1)
PY

if [ ! -s "$OUT" ]; then
  echo "FAIL: $OUT was not written or is empty." >&2
  exit 1
fi

echo "PASS: $OUT ($(du -h "$OUT" | cut -f1))"

#!/usr/bin/env bash
# One-time setup for the Chatterbox TTS voiceover path (see .claude/skills/build-up-shorts/references/voice.md, Option A).
# Creates an isolated venv so chatterbox-tts's heavy deps (torch, transformers, ...) stay off system Python,
# then downloads the model weights with a quick smoke test.
# usage: bash scripts/setup_chatterbox.sh
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

VENV=.venv_chatterbox

# Prefer python3.11 explicitly: `python3` may be aliased to it in interactive shells, but a
# non-interactive script doesn't inherit shell aliases and would silently fall back to the
# system /usr/bin/python3 (3.9 on macOS), which is untested with chatterbox-tts's pinned deps.
PYTHON=python3.11
command -v "$PYTHON" >/dev/null 2>&1 || PYTHON=python3

if [ -d "$VENV" ]; then
  echo "Found existing $VENV — reusing it. Delete it first for a clean reinstall."
else
  echo "Creating venv at $VENV with $($PYTHON --version) ..."
  "$PYTHON" -m venv "$VENV"
fi

source "$VENV/bin/activate"

# setuptools pin is required, not optional: chatterbox-tts's resemble-perth watermarking
# dependency imports pkg_resources, which setuptools>=81 dropped. With a newer setuptools the
# import fails silently inside a try/except ImportError, and the real symptom only shows up
# later as `TypeError: 'NoneType' object is not callable` from ChatterboxTTS.from_pretrained().
pip install --upgrade pip
pip install "setuptools==70.3.0"
# numpy must land before chatterbox-tts: its pkuseg dependency builds from a legacy setup.py
# that imports numpy at build time without declaring it as a build requirement, so pip's build
# isolation otherwise fails with "ModuleNotFoundError: No module named 'numpy'".
pip install numpy
pip install chatterbox-tts

echo "Downloading model weights (first run only, a few GB) and running a smoke test..."
python - <<'PY'
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

model = ChatterboxTTS.from_pretrained(device="cpu")
wav = model.generate("Chatterbox setup check.")
ta.save("/tmp/chatterbox_setup_check.wav", wav, model.sr)
print("OK: generated /tmp/chatterbox_setup_check.wav")
PY

echo "Chatterbox is ready. Activate with: source $VENV/bin/activate"

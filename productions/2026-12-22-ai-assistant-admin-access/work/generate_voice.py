#!/usr/bin/env python3
"""Generate the narration voiceover for this production with Chatterbox,
paragraph by paragraph, then join into voice_raw.wav.

Run inside the repo's .venv_chatterbox:
    source ../../../.venv_chatterbox/bin/activate
    python generate_voice.py
"""
import re
import subprocess
import sys
from pathlib import Path

import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

HERE = Path(__file__).resolve().parent
NARRATION_MD = HERE.parent / "narration.md"
VOICE_DIR = HERE / "voice"


def load_paragraphs() -> list[str]:
    text = NARRATION_MD.read_text()
    match = re.search(
        r"## Narration \(paste exactly; plain text, no tags\)\n\n(.*?)\n\n## ",
        text,
        re.DOTALL,
    )
    if not match:
        raise RuntimeError("Could not find the Narration section in narration.md")
    body = match.group(1).strip()
    paragraphs = [p.strip() for p in body.split("\n\n") if p.strip()]
    return paragraphs


def main() -> None:
    paragraphs = load_paragraphs()
    print(f"Loaded {len(paragraphs)} paragraphs")

    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    model = ChatterboxTTS.from_pretrained(device="cpu")

    part_paths = []
    for i, paragraph in enumerate(paragraphs, start=1):
        out_path = VOICE_DIR / f"part_{i:02d}.wav"
        print(f"[{i}/{len(paragraphs)}] generating {out_path.name} ({len(paragraph)} chars)")
        wav = model.generate(paragraph)
        if wav.numel() == 0:
            print(f"FAIL: part {i} produced empty audio", file=sys.stderr)
            sys.exit(1)
        peak = wav.abs().max().item()
        if peak < 0.01:
            print(f"FAIL: part {i} looks silent (peak={peak:.4f})", file=sys.stderr)
            sys.exit(1)
        ta.save(str(out_path), wav, model.sr)
        part_paths.append(out_path)

    parts_txt = VOICE_DIR / "parts.txt"
    with parts_txt.open("w") as f:
        for p in part_paths:
            f.write(f"file '{p.name}'\n")

    voice_raw = VOICE_DIR / "voice_raw.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "concat", "-safe", "0",
            "-i", str(parts_txt), "-ar", "48000", "-ac", "1",
            str(voice_raw),
        ],
        check=True,
        cwd=VOICE_DIR,
    )
    print(f"Wrote {voice_raw}")


if __name__ == "__main__":
    main()

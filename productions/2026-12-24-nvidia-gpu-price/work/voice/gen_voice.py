import sys
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

here = sys.argv[1]  # work/voice dir
with open(f"{here}/paragraphs.txt") as f:
    paragraphs = [l.strip() for l in f if l.strip()]

model = ChatterboxTTS.from_pretrained(device="cpu")

with open(f"{here}/parts.txt", "w") as parts:
    for i, text in enumerate(paragraphs):
        wav = model.generate(text)
        ta.save(f"{here}/part_{i:02d}.wav", wav, model.sr)
        parts.write(f"file 'part_{i:02d}.wav'\n")
        print(f"saved part_{i:02d} {wav.shape[-1] / model.sr:.1f}s ({len(text)} chars)", flush=True)

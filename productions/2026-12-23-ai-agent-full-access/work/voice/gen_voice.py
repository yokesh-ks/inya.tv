import sys
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

here = sys.argv[1]  # work/voice dir
with open(f"{here}/paragraphs.txt") as f:
    paragraphs = [l.strip() for l in f if l.strip()]

model = ChatterboxTTS.from_pretrained(device="cpu")

for i, text in enumerate(paragraphs):
    wav = model.generate(text)
    out = f"{here}/part_{i:02d}.wav"
    ta.save(out, wav, model.sr)
    print(f"saved {out} ({len(text)} chars)")

import sys
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

here = sys.argv[1]
indices = [int(x) for x in sys.argv[2:]]
with open(f"{here}/paragraphs.txt") as f:
    paragraphs = [l.strip() for l in f if l.strip()]

model = ChatterboxTTS.from_pretrained(device="cpu")

for i in indices:
    text = paragraphs[i]
    wav = model.generate(text)
    out = f"{here}/part_{i:02d}.wav"
    ta.save(out, wav, model.sr)
    print(f"regenerated {out}: {text}")

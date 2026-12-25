"""<venv python> _kit/revoice.py <work/voice dir> <line index> [...]: regenerate single paragraphs."""
import sys
import torchaudio as ta
from chatterbox.tts import ChatterboxTTS

here = sys.argv[1]
lines = [l.strip() for l in open(f"{here}/paragraphs.txt") if l.strip()]
model = ChatterboxTTS.from_pretrained(device="cpu")
for i in map(int, sys.argv[2:]):
    wav = model.generate(lines[i])
    ta.save(f"{here}/part_{i:02d}.wav", wav, model.sr)
    print(f"redone part_{i:02d} {wav.shape[-1] / model.sr:.1f}s", flush=True)

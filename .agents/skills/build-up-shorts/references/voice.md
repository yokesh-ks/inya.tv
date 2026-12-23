# Voice: Chatterbox (default) → ElevenLabs connector → Google AI Studio (manual)

## Option A: Chatterbox (default, local, open-source, free)
[Chatterbox](https://github.com/resemble-ai/chatterbox) (Resemble AI, MIT licence) runs locally and needs no connector or account. Use it unless the ElevenLabs connector is connected.

1. Install once, in an isolated venv (keeps its heavy deps — torch, transformers, etc. — off system Python):
   ```
   bash scripts/setup_chatterbox.sh
   ```
   This creates `.venv_chatterbox`, pins `setuptools==70.3.0` (**required**, not optional: `chatterbox-tts`'s `resemble-perth` watermarking dependency imports `pkg_resources`, which `setuptools>=81` dropped — with a newer `setuptools` the import fails silently inside a `try/except ImportError`, and the real symptom only shows up later as `TypeError: 'NoneType' object is not callable` when `ChatterboxTTS.from_pretrained()` tries to build the watermarker), installs `chatterbox-tts`, and runs a smoke-test generation to download the model weights from Hugging Face (a few GB, cached after that; no GPU required — CPU works, just slower, ~10s per short sentence observed). Re-run it any time; it reuses an existing venv.

   To check the install actually produces real, non-silent audio (not just imports cleanly), run:
   ```
   bash scripts/test_chatterbox.sh
   ```
   It generates a short line, writes `/tmp/chatterbox_test.wav`, and fails if the output is empty, too short, or near-silent (peak amplitude < 0.01) — the failure mode that otherwise only surfaces later during a real production run.
2. Pick or clone a voice: Chatterbox supports zero-shot voice cloning from a short reference clip, or its built-in default voice. For a calm, friendly, matter-of-fact storyteller, use the default voice unless the user supplies a reference clip.
3. Generate the narration **paragraph by paragraph** (one call per paragraph keeps pacing even and lets you redo one line) via the Chatterbox Python API, with the venv activated, saving each as `productions/<slug>/voice/part_XX.wav`:
   ```python
   import torchaudio as ta
   from chatterbox.tts import ChatterboxTTS

   model = ChatterboxTTS.from_pretrained(device="cpu")  # or "cuda" if available
   wav = model.generate("<paragraph text>")
   ta.save("productions/<slug>/voice/part_XX.wav", wav, model.sr)
   ```
4. Join them with ffmpeg into `voice_raw.wav`:
   `ffmpeg -f concat -safe 0 -i parts.txt -ar 48000 -ac 1 voice_raw.wav`
5. Continue with the normal pipeline: `cut_gaps.py` → transcribe → build.

Note the voice/reference clip used in `narration.md`, so the next episode can match it.

## Option B: ElevenLabs connector (if connected, higher quality / paid)
If the **ElevenLabs connector** is connected in Claude (tools named like `creative_generate_speech`, `creative_list_voices`, `creative_design_voice`), Claude can use that instead of Chatterbox.

1. Check the connector: search the tools for "elevenlabs" / "generate_speech". If they exist, this path is available.
2. Pick a voice: list voices and choose a calm, friendly, matter-of-fact storyteller (warm male or female, American English unless asked). If nothing fits, design one ("friendly documentary narrator, warm, clear, brisk pace").
3. Generate the narration **paragraph by paragraph**, or in one call if the text is short. Plain text only: no stage directions or tags in the text.
4. Save the files to `productions/<slug>/voice/part_XX.mp3`, then join them with ffmpeg into `voice_raw.wav`:
   `ffmpeg -f concat -safe 0 -i parts.txt -ar 48000 -ac 1 voice_raw.wav`
5. Continue with the normal pipeline: `cut_gaps.py` → transcribe → build.

Tell the user which voice you used, so the next episodes sound the same. Note the voice id in `narration.md`.

## Option C: Google AI Studio (when neither Chatterbox nor a voice connector is available)
Give the user the narration as plain text (**no bracket tags**: AI Studio sometimes reads tags aloud, even `[whispering]`) plus a style prompt:
> Calm, friendly, matter-of-fact storyteller. Brisk, even pace with no dramatic pauses. Slight deadpan on short lines like "Big mistake." Warm and soft on the last line.

The user pastes it, generates the WAV and gives you the file.

## After either option
- `python scripts/cut_gaps.py voice_raw.wav video/assets/voiceover.wav --speed 1.2 --keep 0.18`
  - `--speed 1.0` if the user asks to keep the original speed.
- Scan the transcript for spoken tags or slips, and fix the anchor words (ASR mistakes) in `build.py` (`FIX = {...}`).

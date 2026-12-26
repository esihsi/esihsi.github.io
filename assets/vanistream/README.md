# VaniStream Portfolio Audio Clips

Drop exported `.wav` or `.mp3` clips from your local `vanistream/outputs/` folder into this directory and add them to `manifest.json` — `vanistream.html` will automatically render `<audio controls>` players with zero HTML edits.

## Suggested clips to copy (from your MacBook Pro)

```bash
mkdir -p ~/code/esihsi.github.io/assets/vanistream
cp ~/code/vanistream/outputs/nobroker_conv/20261226_074125/audio/aparna_hi_customer/full_conversation.wav \
   ~/code/esihsi.github.io/assets/vanistream/nobroker_4mood_call.wav
```

*(Optional: convert `.wav` → `.mp3` with `ffmpeg` or keep clips under ~1 MB so GitHub Pages loads fast.)*

## Example `manifest.json`

```json
{
  "clips": [
    {
      "title": "NoBroker 4-Mood Hybrid Call",
      "description": "Calm (fast TTS) -> happy -> whisper -> angry (expressive TTS), 0 gender slips.",
      "file": "nobroker_4mood_call.wav",
      "meta": "run=20261226_074125 · aparna_hi_customer"
    }
  ]
}
```

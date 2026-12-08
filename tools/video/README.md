# Course videos

The Apollo opening video (`courses/apollo/videos/opening.script.md`) is drawn in code: `opening.js` renders every frame as a pure
function of time, in the storyboard's 1280x720 design space, with the campus tokens and fonts. Nothing here calls a video model.

## Re-render the opening video

Work folder (not committed): one narration take per scene, `S1.mp3` .. `S5.mp3`, and its word timestamps from speech-to-text,
`S1.json` .. `S5.json` (`{"words": [{"text", "start", "end"}, ...]}`, as ElevenLabs Scribe returns them).

```
python3 tools/video/build_timeline.py <work>      # checks every word against the script, writes courses/apollo/videos/opening/timeline.json and <work>/narration.wav
node tools/video/render_video.js <work> 1.5 4      # 1.5 = 1920x1080, 4 parallel pages; writes <work>/opening.mp4 and <work>/poster.jpg (about 4 minutes)
cp <work>/opening.mp4 courses/apollo/videos/ && cp <work>/poster.jpg courses/apollo/videos/opening-poster.jpg && python3 tools/build.py
```

- `build_timeline.py` refuses a take whose transcript differs from the script, so a mispronounced or skipped word is caught before rendering.
- Preview single frames while editing: `node tools/video/snap.js /tmp/frames 12.5 40 96` (PNG stills at those seconds).
- `opening.html` loads the renderer and the campus fonts; open it with a timeline to scrub by hand (`OPENING.init(tl, 1)`, `OPENING.draw(t)`).
- Needs Node with Playwright and Chromium, ffmpeg, Python 3 with Pillow (only for contact sheets: `sheet.py`).

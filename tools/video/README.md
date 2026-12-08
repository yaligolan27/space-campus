# Course videos

The Apollo opening video (`courses/apollo/videos/opening.script.md`) is drawn in code: `opening.js` renders every frame as a pure
function of time, in the storyboard's 1280x720 design space, with the campus tokens and fonts. Nothing here calls a video model.
It exists in two versions, English (narration in English, Hebrew captions) and Hebrew (narration and captions in Hebrew).
The timeline's `lang` picks every word on screen; captions are always Hebrew.

## Files

- `opening_script.py`: the narration rows in both languages (the Hebrew line is also the caption), the cue words, and which rows each recorded take holds (`TAKES`). Change a line here first.
- `build_timeline.py`: measures the takes of one language and writes `courses/apollo/videos/opening/timeline.<lang>.json` and the narration track.
- `opening.js` + `opening.html`: the renderer. In Hebrew, layouts that follow reading order are mirrored with `X()`; diagrams and graphs are not. All on-screen English strings have their Hebrew in `DICT`.
- `render_video.js`, `snap.js`, `poster.js`, `sheet.py`: rendering, stills for checking, the poster, contact sheets.

## Re-render the opening video

Work folder (not committed): `<takes>/<lang>/<TAKE>.mp3` for every take in `TAKES[lang]`, and its word timing from speech-to-text,
`<TAKE>.json` (`{"words": [{"text", "start", "end"}, ...]}`, as ElevenLabs Scribe returns it).

```
python3 tools/video/build_timeline.py en <takes>              # checks every word against the script; writes timeline.en.json and <takes>/en/narration.wav
node tools/video/render_video.js en <takes>/en 1.5 4          # 1920x1080, 4 parallel pages; writes opening-en.mp4 and opening-en-poster.jpg (about 5 minutes)
cp <takes>/en/opening-en.mp4 <takes>/en/opening-en-poster.jpg courses/apollo/videos/ && python3 tools/build.py
```

Same for `he`. The course page reads both versions from `video.versions` in `courses/apollo/course.json`.

- Check every take with real speech-to-text before using it (ElevenLabs Scribe on the audio file itself). The word list that comes back with a generated take is the alignment of the input text, so it always "matches" and proves nothing.
- `build_timeline.py` refuses a take whose transcript differs from the script, so a mispronounced or skipped word is caught before rendering. When the voice says a different but correct word, change the caption to what is said (the `he` field) and keep the text sent to the voice in `say`.
- `--estimate` builds a timeline from word counts, to draw before any narration exists.
- Preview single frames while editing: `node tools/video/snap.js he /tmp/frames 12.5 @m3 @f8:0.9` (seconds, or a row: `@id` is 70% into the row, `@id:0.2` is 20% into it).
- `opening.html` loads the renderer and the campus fonts; open it with a timeline to scrub by hand (`OPENING.init(tl, 1)`, `OPENING.draw(t)`).
- Small numbers on screen use `F.SN` (Noto Sans): the campus number font's dotted zero reads as an 8 at small sizes.
- The public repository and site must not carry unit numbers, branch or base names.
- Needs Node with Playwright and Chromium, ffmpeg, Python 3 with Pillow (only for contact sheets).

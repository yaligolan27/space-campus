# Course videos

The Apollo course videos are drawn in code: every frame is a pure function of time, in a 1280x720 design space, with the
campus tokens and fonts. Nothing here calls a video model. Each video exists in two versions, English (narration in English,
Hebrew captions) and Hebrew (narration and captions in Hebrew). The timeline's `lang` picks every word on screen; captions are
always Hebrew.

| video (`--video`) | script document | script rows | scenes |
|---|---|---|---|
| `opening` (default) | `courses/apollo/videos/opening.script.md` | `opening_script.py` | `opening.js` + `opening.html` (self-contained) |
| `ch01_opening` | `courses/apollo/chapters/01-orbital-mechanics/videos/opening.script.md` | `ch01_opening_script.py` | `ch01_opening.js` + `ch01_opening.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t1` | `courses/apollo/chapters/01-orbital-mechanics/videos/t1.script.md` | `ch01_t1_script.py` | `ch01_t1.js` + `ch01_t1.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t2` | `courses/apollo/chapters/01-orbital-mechanics/videos/t2.script.md` | `ch01_t2_script.py` | `ch01_t2.js` + `ch01_t2.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t3` | `courses/apollo/chapters/01-orbital-mechanics/videos/t3.script.md` | `ch01_t3_script.py` | `ch01_t3.js` + `ch01_t3.html`, on `core.js` + `ch01_kit.js` |
| `ch01_t4` | `courses/apollo/chapters/01-orbital-mechanics/videos/t4.script.md` | `ch01_t4_script.py` | `ch01_t4.js` + `ch01_t4.html`, on `core.js` + `ch01_kit.js` |
| `ch01_summary` | `courses/apollo/chapters/01-orbital-mechanics/videos/summary.script.md` | `ch01_summary_script.py` | `ch01_summary.js` + `ch01_summary.html`, on `core.js` + `ch01_kit.js` |

## Files

- `videos.json`: one entry per video: its page, where its timelines go, the output name and the poster frame. Every tool takes `--video <name>` (default `opening`).
- `<name>_script.py`: the narration rows in both languages (the Hebrew line is also the caption), the cue words, which rows each recorded take holds (`TAKES`), and `STT_SAME`, the few words the speech-to-text check writes differently (numbers in digits, a spelling variant). Change a line here first.
- `build_timeline.py`: measures the takes of one language and writes `timeline.<lang>.json` (in the video's `timeline` folder) and the narration track.
- `core.js`: the shared renderer core for new videos (tokens, fonts, Hebrew strings `DICT` and `T()`, mirroring `X()`, timing `S()`/`cue()`, drawing primitives, backdrop, scale tags, captions, `makeVideo`). A video file adds its scenes and its own `DICT` entries and sets `window.VIDEO`. In Hebrew, layouts that follow reading order are mirrored with `X()`; diagrams and graphs are not.
- `ch01_kit.js`: what the chapter 1 videos share, loaded after `core.js`: the Earth, the station, the course constants, props (key, stone, apple, plane, car, cannon, astronaut), arrows, angle arcs, readouts and chips, a small formula renderer (`formula`, `formulaCard`: fractions, roots, sub- and superscripts, Latin letters in italic) and the cards of the topic summaries (`topicTitle`, `takeaways`, `nextUp`).
- `video_cfg.js`: reads `videos.json` and opens a video page in Chromium (used by the three tools below).
- `render_video.js`, `snap.js`, `poster.js`, `sheet.py`: rendering, stills for checking, the poster, contact sheets.

## Make or re-render a video

Work folder (not committed): `<takes>/<lang>/<TAKE>.mp3` for every take in `TAKES[lang]`, and its word timing from speech-to-text,
`<TAKE>.json` (`{"words": [{"text", "start", "end"}, ...]}`, as ElevenLabs Scribe returns it).

```
python3 tools/video/build_timeline.py en <takes> --video ch01_opening        # checks every word against the script; writes timeline.en.json and <takes>/en/narration.wav
node tools/video/render_video.js en <takes>/en 1.5 4 --video ch01_opening    # 1920x1080, 4 parallel pages; writes opening-en.mp4 and opening-en-poster.jpg
cp <takes>/en/opening-en.mp4 <takes>/en/opening-en-poster.jpg courses/apollo/chapters/01-orbital-mechanics/videos/ && python3 tools/build.py
```

Same for `he`. The build copies the videos into `site/`; those copies are not committed (`.gitignore`), since both deploys run the build. The course page reads its versions from `video.versions` in `courses/apollo/course.json`; a chapter page reads them
from `videos.<id>.versions` in the chapter's `data/00-meta.json`. Both show a language switch and share the learner's choice
(`campus:course:<course>:videoLang`).

- Record one take per group of rows (`generations_count` 1) and check every take with real speech-to-text before using it (ElevenLabs Scribe on the audio file itself). The word list that comes back with a generated take is the alignment of the input text, so it always "matches" and proves nothing.
- `build_timeline.py` refuses a take whose transcript differs from the script, so a mispronounced or skipped word is caught before rendering. When the voice says a different but correct word, change the caption to what is said (the `he` field) and keep the text sent to the voice in `say`. When only the transcript's spelling differs (it writes "300" for "three hundred"), add the pair to `STT_SAME`; every use is printed.
- Speech-to-text cannot hear a Hebrew homograph: both readings are spelled the same, so the check passes. Before recording, look for words with a common second reading and send them with niqqud in `say` (the bare הקפה was read "ha-kafe", the coffee; `הַקָּפָה` is read right). The transcript check and the cue words ignore niqqud. To confirm a vowel, compare the formants of the word's last vowel with words of the same take that end in /a/ and in /e/.
- `--estimate` builds a timeline from word counts, to draw before any narration exists.
- Preview single frames while editing: `node tools/video/snap.js he /tmp/frames 12.5 @m3 @f8:0.9 --video <name>` (seconds, or a row: `@id` is 70% into the row, `@id:0.2` is 20% into it).
- `<name>.html` loads the renderer and the campus fonts; open it with a timeline to scrub by hand (`VIDEO.init(tl, 1)`, `VIDEO.draw(t)`; the course opening uses `OPENING`).
- Small numbers on screen use `F.SN` (Noto Sans): the campus number font's dotted zero reads as an 8 at small sizes.
- The public repository and site must not carry unit numbers, branch or base names.
- Needs Node with Playwright and Chromium, ffmpeg, Python 3 with Pillow (only for contact sheets).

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
| `ch02_opening` | `courses/apollo/chapters/02-orbital-elements/videos/opening.script.md` | `ch02_opening_script.py` | `ch02_opening.js` + `ch02_opening.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t1` | `courses/apollo/chapters/02-orbital-elements/videos/t1.script.md` | `ch02_t1_script.py` | `ch02_t1.js` + `ch02_t1.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t2` | `courses/apollo/chapters/02-orbital-elements/videos/t2.script.md` | `ch02_t2_script.py` | `ch02_t2.js` + `ch02_t2.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t3` | `courses/apollo/chapters/02-orbital-elements/videos/t3.script.md` | `ch02_t3_script.py` | `ch02_t3.js` + `ch02_t3.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t4` | `courses/apollo/chapters/02-orbital-elements/videos/t4.script.md` | `ch02_t4_script.py` | `ch02_t4.js` + `ch02_t4.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_t5` | `courses/apollo/chapters/02-orbital-elements/videos/t5.script.md` | `ch02_t5_script.py` | `ch02_t5.js` + `ch02_t5.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch02_summary` | `courses/apollo/chapters/02-orbital-elements/videos/summary.script.md` | `ch02_summary_script.py` | `ch02_summary.js` + `ch02_summary.html`, on `core.js` + `ch01_kit.js` + `ch02_kit.js` |
| `ch03_opening` | `courses/apollo/chapters/03-ground-track-and-passes/videos/opening.script.md` | `ch03_opening_script.py` | `ch03_opening.js` + `ch03_opening.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t1` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t1.script.md` | `ch03_t1_script.py` | `ch03_t1.js` + `ch03_t1.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t2` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t2.script.md` | `ch03_t2_script.py` | `ch03_t2.js` + `ch03_t2.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t3` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t3.script.md` | `ch03_t3_script.py` | `ch03_t3.js` + `ch03_t3.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t4` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t4.script.md` | `ch03_t4_script.py` | `ch03_t4.js` + `ch03_t4.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_t5` | `courses/apollo/chapters/03-ground-track-and-passes/videos/t5.script.md` | `ch03_t5_script.py` | `ch03_t5.js` + `ch03_t5.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch03_summary` | `courses/apollo/chapters/03-ground-track-and-passes/videos/summary.script.md` | `ch03_summary_script.py` | `ch03_summary.js` + `ch03_summary.html`, on `core.js` + `ch01_kit.js` + `ch03_kit.js` |
| `ch04_opening` | `courses/apollo/chapters/04-orbit-types/videos/opening.script.md` | `ch04_opening_script.py` | `ch04_opening.js` + `ch04_opening.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t1` | `courses/apollo/chapters/04-orbit-types/videos/t1.script.md` | `ch04_t1_script.py` | `ch04_t1.js` + `ch04_t1.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t2` | `courses/apollo/chapters/04-orbit-types/videos/t2.script.md` | `ch04_t2_script.py` | `ch04_t2.js` + `ch04_t2.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t3` | `courses/apollo/chapters/04-orbit-types/videos/t3.script.md` | `ch04_t3_script.py` | `ch04_t3.js` + `ch04_t3.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t4` | `courses/apollo/chapters/04-orbit-types/videos/t4.script.md` | `ch04_t4_script.py` | `ch04_t4.js` + `ch04_t4.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t5` | `courses/apollo/chapters/04-orbit-types/videos/t5.script.md` | `ch04_t5_script.py` | `ch04_t5.js` + `ch04_t5.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_t6` | `courses/apollo/chapters/04-orbit-types/videos/t6.script.md` | `ch04_t6_script.py` | `ch04_t6.js` + `ch04_t6.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch04_summary` | `courses/apollo/chapters/04-orbit-types/videos/summary.script.md` | `ch04_summary_script.py` | `ch04_summary.js` + `ch04_summary.html`, on `core.js` + `ch01_kit.js` + `ch04_kit.js` |
| `ch05_opening` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/opening.script.md` | `ch05_opening_script.py` | `ch05_opening.js` + `ch05_opening.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t1` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t1.script.md` | `ch05_t1_script.py` | `ch05_t1.js` + `ch05_t1.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t2` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t2.script.md` | `ch05_t2_script.py` | `ch05_t2.js` + `ch05_t2.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t3` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t3.script.md` | `ch05_t3_script.py` | `ch05_t3.js` + `ch05_t3.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t4` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t4.script.md` | `ch05_t4_script.py` | `ch05_t4.js` + `ch05_t4.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t5` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t5.script.md` | `ch05_t5_script.py` | `ch05_t5.js` + `ch05_t5.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_t6` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/t6.script.md` | `ch05_t6_script.py` | `ch05_t6.js` + `ch05_t6.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `ch05_summary` | `courses/apollo/chapters/05-perturbations-and-maneuvers/videos/summary.script.md` | `ch05_summary_script.py` | `ch05_summary.js` + `ch05_summary.html`, on `core.js` + `ch01_kit.js` + `ch05_kit.js` |
| `hn02_opening` | `courses/spaceeng/chapters/02-propulsion/videos/opening.script.md` (course הנדסת חלל, Hebrew only) | `hn02_opening_script.py` | `hn02_opening.js` + `hn02_opening.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t1` | `courses/spaceeng/chapters/02-propulsion/videos/t1.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t1_script.py` | `hn02_t1.js` + `hn02_t1.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t2` | `courses/spaceeng/chapters/02-propulsion/videos/t2.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t2_script.py` | `hn02_t2.js` + `hn02_t2.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t3` | `courses/spaceeng/chapters/02-propulsion/videos/t3.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t3_script.py` | `hn02_t3.js` + `hn02_t3.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t4` | `courses/spaceeng/chapters/02-propulsion/videos/t4.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t4_script.py` | `hn02_t4.js` + `hn02_t4.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t5` | `courses/spaceeng/chapters/02-propulsion/videos/t5.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t5_script.py` | `hn02_t5.js` + `hn02_t5.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `hn02_t6` | `courses/spaceeng/chapters/02-propulsion/videos/t6.script.md` (course הנדסת חלל, Hebrew only) | `hn02_t6_script.py` | `hn02_t6.js` + `hn02_t6.html`, on `core.js` + `ch01_kit.js` + `hn02_kit.js` |
| `streak_why` | `tools/video/streak_why/script.md` (Hebrew only, campus-wide: the first visit of the daily practice) | `streak_why_script.py` | `streak_why.js` + `streak_why.html`, on `core.js` |

Chapters 2 to 5 (2026-12-09): the English version is recorded first, with a free Microsoft neural voice; the Hebrew
narration will be recorded later (its `say` text, with niqqud on the words in `MARKED`, is ready). Each chapter has a
storyboard, `courses/apollo/chapters/<chapter>/videos/plan.md`, and a drawing kit, `chNN_kit.js`. Every scene draws in both
languages: English strings in the code go through `T()`, their Hebrew sits in a `DICT` block of the same file.

## Files

- `videos.json`: one entry per video: its page, where its timelines go, the output name and the poster frame. Every tool takes `--video <name>` (default `opening`).
- `<name>_script.py`: the narration rows in both languages (the Hebrew line is also the caption), the cue words, which rows each recorded take holds (`TAKES`), and `STT_SAME`, the few words the speech-to-text check writes differently (numbers in digits, a spelling variant). Change a line here first.
- `build_timeline.py`: measures the takes of one language and writes `timeline.<lang>.json` (in the video's `timeline` folder) and the narration track.
- `core.js`: the shared renderer core for new videos (tokens, fonts, Hebrew strings `DICT` and `T()`, mirroring `X()`, timing `S()`/`cue()`, drawing primitives, backdrop, scale tags, captions, `makeVideo`). A video file adds its scenes and its own `DICT` entries and sets `window.VIDEO`. In Hebrew, layouts that follow reading order are mirrored with `X()`; diagrams and graphs are not.
- `ch01_kit.js`: what the chapter 1 videos share, loaded after `core.js`: the Earth, the station, the course constants, props (key, stone, apple, plane, car, cannon, astronaut), arrows, angle arcs, readouts and chips, a small formula renderer (`formula`, `formulaCard`: fractions, roots, sub- and superscripts, Latin letters in italic) and the cards of the topic summaries (`topicTitle`, `takeaways`, `nextUp`).
- `record_edge.py`: records a video's takes with a Microsoft neural voice (`en-US-AndrewNeural` by default) through the
  free Edge read-aloud service, with the voice's own word timing (`<TAKE>.words.json`; copy it to `<TAKE>.json` for
  `build_timeline.py`). The service drops some requests: the tool retries and keeps takes already recorded.
- `stt_check.py`: transcribes recorded English takes on this machine (faster-whisper, free) and prints where the transcript
  differs from the script.
- `make_doc.py`: writes a video's script document from its script module, its timelines and `docs/<name>.py`.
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

# Drawing a video in the look of chapter 6 and on

One video = `<name>.html` + `<name>.js` on top of `core.js`, `ch01_kit.js`, `hq.js`, `space3d.js` and the chapter's kit. The words, the
row ids and the cue words are final in `<name>_script.py`; what each row should show is in the chapter's `videos/plan.md`. The plan was
written for the older, flatter look: keep its idea and its numbers, and redraw the picture in this look. `ch06_opening.js` is the model.

## Order of work
1. Read the script, the plan section, the facts in `docs/<name>.py`, then `hq.js`, `space3d.js` (header) and the chapter kit.
2. Record first (`record_edge.py`), build the timeline, then draw to the real cue times: `S('row')` is a row's start, `cue('row', i)` a cue word.
3. Write one function per scene for the picture and one for its words (`pic`, `top`), and list them in `VIDEO.scenes` with `scene()`.
4. Stills in English for every scene at about 30% and 90% of its time, plus the middle of each change of picture. Fix. Then the same in Hebrew.
5. Only then render, watch a contact sheet of the finished file (one frame every 2 seconds) and check that sound and cues match.

## Rules
- A picture fills the frame, words sit on it. One idea on screen at a time; what moves is the thing the narration is explaining.
- Words 26 px or larger; the number of the scene 64 px or larger; captions own y > 612, so keep words and key drawing above 600.
- At most about 8 words of text on screen besides the caption. No full sentences: the voice says them.
- Something changes on screen at every cue, 0.1 to 0.3 s before the word. No still picture longer than about 6 seconds.
- Words of one scene leave before the next ones arrive (`scene()` does it). Nothing may sit on top of a word: move the model, not the word.
- Real numbers only, from the script and its docs. A drawing that is not to scale carries 'not to scale' / 'לא בקנה מידה' (26 px, by the picture).
- Colours by meaning: gold `C.star` the thing to look at now and results, blue `C.a` the Earth and Z, orange `C.b` X and the orbit, green `C.c` Y and
  the right answer, pink `C.d` errors and misses, violet `C.e` shadow and eclipse. Text `C.text`, small notes `C.ink2`.

## Hebrew
- Every word goes through `T()`, with its Hebrew in a `DICT` block of the same file. `X()`, `SX()`, `RX()`, `AL()` mirror what follows reading
  order (titles, cards, lists). Globes, maps, clocks, graphs and the satellite are never mirrored.
- Because texts change side and pictures do not, a layout that works in English can collide in Hebrew: check, and move the model with `SX()`.
- Long lines: `fitText(str, maxWidth, size)` and `fit()` for titles. Numbers with a minus or a unit flip inside Hebrew: write them in words, or `ltr()`. A formula in a caption (the `he` text) flips too: put `\u200e` before and after it, as in `ch05_t2_script.py`.
- No lone degree sign, "greater or equal" sign or arrow character in a Hebrew string: use the word, or draw the arrow.

## Traps
- Every frame is a pure function of `t`: no state between frames, no `Math.random`, no `Date`. Workers draw different parts of the video.
- `still()` and `globeStill()` draw a 3D picture once and reuse it: use them for small globes on cards and for backgrounds that do not turn.
- One `G3.earth` and one `G3.sat` per frame is the budget (about 150 ms each); more than that belongs in stills.
- Things behind the globe: check `P(v).hid` before drawing a dot or a label.
- The satellite body frame is +X forward, +Y right, +Z the camera (down). A tilt of the camera to the right (the command of chapter 6) is a NEGATIVE roll about X: `G3.att(-20, 0, 0)`. A positive roll lowers the right side and points the camera left.

# How a course video teaches (from 2026-12-23)

The user, on the videos of chapter 3 of הנדסת חלל: too fast, sometimes not deep enough, and "whoever watched only them would not
understand the topic". Measured: the voice filled 91% of the time, 171 words a minute, and the longest quiet was 1.1 seconds. Every
new course video follows this file. The first one made by it: `hn03_t1_script.py` + `hn03_t1.js`.

## The shape: a question, time to think, an answer, a rest
1. **Open with the problem** (up to 15 s), not with a table of contents.
2. **Three questions at most.** Each one: a concrete case with its numbers on screen; the question; `think(R, id, 7)`, seven quiet
   seconds with a ring that counts down (4 to 5 for a short one); then the answer and *why*, built step by step on that same case; then the rule in one
   sentence, left on screen for 2 seconds or more.
3. **One worked example per idea**, with small numbers a viewer can follow in the head.
4. **Close with recall, not with a summary**: two or three short questions "without looking back", 4 to 5 seconds each, and the answers.
   Do not give away a question of the page's own quiz.
5. **The last card**: the quiz for whoever found it easy, the text for whoever did not.

What does not fit is left to the text. A video that names ten things teaches none.

## The pace
- 5 minutes at most (user rule), usually 4 to 5.
- Voice at `rate="-12%"` (`finish()`), about 175 words a minute while it speaks; with the quiet, 110 to 125 over the whole video.
- Quiet is 30% of the time or more: 0.8 to 1.5 s after a sentence (`hold`), 2 s or more after a main idea, and the thinking time.
- Short sentences, one new thing in each. A new word comes after the thing it names.
- During `think()` nothing moves except the ring, and everything needed for the answer stays on screen.

## The language
- The viewers are Israelis. **Every word on screen is Hebrew** (`finish(R, screen="he")`), also while the voice is still English.
  English stays only where Hebrew speakers use it (LEO, RTG, MPPT). Captions are Hebrew, as always.
- The Hebrew narration (`say`, numbers in words) is written together with the script, so that the change of voice is: record,
  `build_timeline.py he`, render. Nothing is drawn again and no word on screen changes.

## Where it comes from
Questions between short parts raise later test results and keep attention; short parts with pauses help remembering, and a task in the
pause helps understanding; key words and highlights guide the eye; extra decoration costs learning.
Brame 2016, https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380 · pauses with a task: https://digitalcommons.memphis.edu/facpubs/19176

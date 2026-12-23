# Chapter 12 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/12-image-processing-and-compression` (עיבוד תמונה ודחיסה). Seven videos, each in two
versions on the same pictures: English narration (recorded first, Microsoft neural voice en-US-AndrewNeural) and Hebrew
narration (recorded later; the voice is not chosen yet). Captions are Hebrew in both versions; the words on screen
follow the version's language. Written 2026-12-22. Nothing is drawn or recorded yet.

The five topic videos follow the rule of 2026-12-21: each sits at the top of its topic page and sums up the whole
topic, so that a learner who already knows the material can watch it and go straight to the topic quiz. Each covers
every section (h2) of its topic in order, the key numbers, the formula with every symbol named, a worked example with
the chapter's numbers, the misconception the topic corrects, three takeaways and one line that bridges to the next
topic, in under 5:00 in either language.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch12_opening` | `tools/video/ch12_opening_script.py` | `tools/video/docs/ch12_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch12_t1` | `tools/video/ch12_t1_script.py` | `tools/video/docs/ch12_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch12_t2` | `tools/video/ch12_t2_script.py` | `tools/video/docs/ch12_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch12_t3` | `tools/video/ch12_t3_script.py` | `tools/video/docs/ch12_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch12_t4` | `tools/video/ch12_t4_script.py` | `tools/video/docs/ch12_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch12_t5` | `tools/video/ch12_t5_script.py` | `tools/video/docs/ch12_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch12_summary` | `tools/video/ch12_summary_script.py` | `tools/video/docs/ch12_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log (every number with its place in
the chapter or its computation) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still
points every chapter 12 poster at `s1`/0.9 and should be updated to the rows below when the videos are drawn. The
chapter's own fact log is `plan/01-sources.md`. The timelines in `videos/<id>/` are estimates (no audio yet).

## At a glance

| Video | Rows (narrated) | Hebrew `say` words | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|---|
| `ch12_opening` סרטון פתיחה: מה לוויין באמת שולח? | 24 (19) | 261 | 1,463 / 1,515 | 2:53 / 2:22 | A 38, B 62, C 70 | A 29, B 53, C 56 | `a2` at 0.9 |
| `ch12_t1` סיכום נושא 1: תמונה היא טבלה של מספרים | 37 (29) | 534 | 2,992 / 3,177 | 4:44 / 4:37 | A 52, B 63, C 46, D 53, E 65 | A 46, B 62, C 47, D 51, E 66 | `d4` at 0.9 |
| `ch12_t2` סיכום נושא 2: היסטוגרמה וניגודיות | 37 (29) | 534 | 3,053 / 3,221 | 4:46 / 4:36 | A 58, B 50, C 58, D 50, E 64 | A 52, B 42, C 63, D 49, E 66 | `c3` at 0.9 |
| `ch12_t3` סיכום נושא 3: רעש, סינון וחידוד | 33 (26) | 527 | 2,897 / 3,026 | 4:45 / 4:31 | A 54, B 59, C 56, D 46, E 65 | A 50, B 57, C 56, D 45, E 59 | `c2` at 0.9 |
| `ch12_t4` סיכום נושא 4: דחיסה משמרת | 31 (24) | 534 | 2,846 / 3,007 | 4:31 / 4:33 | A 55, B 53, C 56, D 43, E 60 | A 51, B 55, C 59, D 42, E 61 | `d3` at 0.9 |
| `ch12_t5` סיכום נושא 5: דחיסה מאבדת ועל הלוויין | 34 (26) | 539 | 2,979 / 3,190 | 4:38 / 4:37 | A 64, B 54, C 41, D 54, E 60 | A 66, B 52, C 42, D 58, E 55 | `d2` at 0.9 |
| `ch12_summary` סיכום הפרק: מהגלאי לקובץ | 29 (21) | 376 | 2,049 / 2,176 | 3:43 / 3:19 | A 62, B 72, C 84 | A 58, B 65, C 71 | `c4` at 0.9 |

The word targets of the brief are met: the five topic videos have 527 to 539 Hebrew words (target 420 to 540), the opening 261 (230 to 330) and the chapter summary 376 (330 to 450). The estimates are the ones `build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and silent beats): the topic videos run 4:31 to 4:37 in Hebrew and 4:31 to 4:46 in English, the opening 2:22 / 2:53 and the summary 3:19 / 3:43 (Hebrew / English). English is the longer language in six of the seven, so it is the one that sets the margin under 5:00 (14 to 29 s in the topic videos). The longest caption is 153 characters, so every caption fits two lines.

## The chapter's visual language

One idea carries the chapter: **the numbers against what the eye sees**. Every picture of an image comes with its
numbers (a table of values, a histogram, a row of pixels, a bit count), and every operation is shown as arithmetic on
those numbers: what it changes, what it keeps, what it loses. The pictures are pixel-exact: an image is drawn with
nearest-neighbour scaling at a whole multiple of its size (the chapter's landscape is 160 × 120 pixels; 4× gives
640 × 480), so that the squares the narration talks about are the squares on screen.

The landscape is the chapter's own synthetic image (`sims/00-shared.js`, `H.scene`: fields, a river, a road, a village,
four bands including near infrared). The first time it appears in each video it carries a small `C.muted` tag
'synthetic image' / 'תמונה סינתטית', as the chapter's summary page says of it. Every number the narration gives about it
(the hill near 74, the hazy range 106 to 165, 46 shades, the filter errors 43, 16, under 6, the 36 values of the
satellite row, the entropies 6.4 and 4.8, the JPEG figures) comes from the chapter's simulations; the kit must compute
the pictures with the same functions and the same seeds, so the numbers on screen match the narration.

Colours, by token name (core.js `C`), the same in all seven videos:

| Meaning | Token |
|---|---|
| The original numbers and the measurement: the raw values, the original image in a comparison, the file as measured, "before" | `C.a` (blue) |
| What is changed for the eye: the stretch line and its limits a and b, the cumulative curve, the sharpening difference added back | `C.b` (orange) |
| What is kept exactly: the median, an LZ77 match, "lossless", the block that returns exactly, a check mark | `C.c` (green) |
| What is lost or wrong: the mean pulled by noise, clipped pixels, an error chip, a halo past 255, quantization error, a struck-through claim of the course book, "lossy" | `C.d` (pink) |
| Noise (Gaussian jitter and salt-and-pepper dots) and the near-infrared band | `C.e` (violet) |
| The satellite's data stream: bits, the memory bucket, the downlink pipe, the data budget | `C.flare` |
| The thing to look at now: the window (kernel), the reading head of an encoder, the profile line, the current number, a result | `C.star` / `C.you` (gold) |
| Footnotes, sources, "synthetic image", the gloss that names the course book | `C.muted` |
| Panels, image frames, the empty part of a histogram | `C.panel` fill with a `C.line` edge |

The three lamps of a pixel (t1 C, t5 a3, summary a3) and true-color images are the one place where literal red, green
and blue are drawn; they are the pixel's own colors, not tokens.

Layout: the frame is 1280 × 720, captions in the bottom band (keep drawings above y = 600). The captions are Hebrew in
both versions. Two captions hold a formula in Latin letters (t3 d3: g = f + k (f − f̄); t5 a3: Y = 0.299R + 0.587G +
0.114B); the caption renderer must keep the formula as one left-to-right run inside the Hebrew line.

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js):
the scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as
`'English' / 'עברית'`: the first is the string drawn in the English version (and the `DICT` key), the second its Hebrew
value. Symbols, pixel values and formulas stay the same in both versions: 0, 255, 2ⁿ, L, n, S, a, b, v, f, f̄, k, g, Y,
R, G, B, 3 × 3, 8 × 8; so do the names RGB, RLE, LZ77, DEFLATE, ZIP, PNG, DCT, JPEG, CCSDS, Sentinel-2, Landsat and the
book's string A2B4C3D5E2. A number with a unit is written per language ('1.3 Gbit/s' / '1.3 גיגה-ביט בשנייה',
'36 MB' / '36 מגה-בייט'). No label puts a lone "°", "≥" or an arrow character next to Hebrew: arrows are drawn
(`arrowP`), "at least" and "up to" are words, and a range is written '106 to 165' / '106 עד 165'.

Mirroring. Not mirrored, in either version: the landscape and every image made from it (zoomed, quantized, false color,
noisy, filtered, sharpened, compressed); the histogram and every graph (values grow to the right and upward, 0 at the
left and 255 at the right in both versions); the stretch line and the cumulative curve; a matrix of numbers; the 3 × 3
window; a row of pixels and its runs and LZ77 pointers (a pixel row is stored left to right, so "back" points left in
both versions; only its label is translated); the 8 × 8 grid of DCT patterns (the flat pattern at the top-left, the
zigzag from there) and the quantization table; the three lamps of a pixel (red, green, blue in screen order); every
formula. Mirrored with `X()` in the Hebrew version: title cards, chips and readouts beside a picture, lists (the five
questions, the takeaways), text tables, panels side by side (noisy / mean / median, original / stretched), the
next-topic card, the eye and the calculator, and the five-station chain of the summary. "In reading order" in the notes
means from the side where a line starts (left in English, right in Hebrew); "the reading-order end" is the other side.

Numbers on screen are the chapter's exact ones even where the narration rounds ("about thirty percent red" is said
while 0.299 is shown; "about one point three billion bits" while '1.3 Gbit/s' is shown).

Recurring pictures, so that a viewer recognises them from video to video:

- the landscape and the zoom into squares with numbers (opening A, t1 A, summary a1);
- the histogram box, 0 to 255 along the bottom (t2 throughout, t4 d2 as values against differences, summary b1);
- the gold 3 × 3 window that slides over an image and writes into a second one (t3 B and C, summary b3);
- the profile: the values along one row, drawn as a line (t3 a4 and d5, summary b4);
- the pixel row strip with its values, runs and pointers (t4 B, C and D; summary c2);
- the memory bucket and the thin downlink pipe that flows only inside the contact arc (opening B, t1 e3 and e4,
  t4 a1, t5 D, summary c1 and c4);
- the two readers of one image, an eye and a calculator (t2 e1, t5 e1 and e2, summary d1 and d2);
- the 8 × 8 grid of patterns and the quantization table (t5 B and C, summary c3);
- the ratio ruler with the band '1.5 to 3' / '1.5 עד 3' under a noise cloud (t4 d5 and f3, t5 e3, summary c2);
- the chain of five stations, detector to file (t5 f4, the whole summary).

## The shared kit: `tools/video/ch12_kit.js`

Loaded after `core.js`, `ch01_kit.js`, `ch04_kit.js` and `ch05_kit.js` (the last two only for their glyphs and plot
helpers). The videos are pure functions of time, so the kit must carry its own image arithmetic: copy the pure
functions of the chapter's `sims/00-shared.js` (`window.CH12`) into the kit as `K12`, with the one helper they borrow
from the page kit (`K.clamp` of `window.ApolloKit`). Their drawing helpers (`H.drawGrey`, `H.drawRGB`) use an offscreen
canvas, which works the same in the video page. Keep `H.rng`'s seeds and the order of the calls, so that the images
and every number computed from them come out as on the chapter's pages.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `sat`, `saticon`, `card`, `kicker`,
  `checkMark`, `crossMark`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle(t, t0, t1, kick, title, sub)`, `takeaways(t, t0, t1, items, starts)`,
  `nextUp(t, t0, kick, title, y)`, `readout`, `numChip`, `formula` / `formulaCard` (with `mBox` / `mRow` for the
  fractions of t2 c2 and the brackets of t3 d3), `arrowP`, `fitLines`.
- `ch04_kit.js`: the glyphs `dishIcon`, `phoneIcon`, `cameraIcon`, `pixelGlyph`, `batteryIcon`, `clockChip`, `qMark`,
  and `countTo`, `lensInset`, `curveArrow` (the LZ77 pointer), `iconChip`, `runText`, `glide`.
- `ch05_kit.js`: `plotBox`, `bigFormula`, `term`, `strike` (a claim of the course book struck through), `bookIcon`,
  `budgetBar`, `questionList` (the five questions of the opening), `tagPad`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| image math `K12` | `scene`, `variant` (hazy, dark, bright, dark-with-village), `toByte`, `dn8`, `hist`, `distinct`, `rmse`, `entropy`, `addNoise`, `at`, `meanFilter`, `medianFilter`, `sharpen`, `soft`, `dct8`, `idct8`, `ZZ`, `QT`, `qtable`, `block`, `blockBits`, `rng`, `gauss`, `BANDS`, `CLS`, and the constants `W`, `H`, `S2_RAW`, `S2_COMP`, `S2_DOWN`, `S2_MEM`, `S2_IMG`, `S2_ORBIT` | `sims/00-shared.js`, `window.CH12` (`H.*`) |
| `imageView(x, y, scale, img, opts)` | an image, grey or from three bands, pixel-exact, framed, with the optional tag 'synthetic image' / 'תמונה סינתטית'; `opts.lit` lights the pixels of one class | `sims/00-shared.js`: `H.drawGrey`, `H.drawRGB`, `H.trueColor`, `H.fit`, `H.frameImg` |
| `zoomView(img, cx, cy, zoom, t)` | a continuous zoom into the landscape: past a threshold the soft image becomes squares, then grid lines, then each square's value | `sims/topic-01.js`, `Campus.sim('t1-zoom')`: `win()`, `draw()` |
| `numberGrid(x, y, vals, opts)` | a block of pixels as cells with their numbers, tags by class (water about 50, road about 100, roof above 230) | `sims/topic-01.js` (`t1-zoom`); `sims/topic-04.js`: `cellGrid()`, `cell()` |
| `levelView(img, n, t)` | the image and a 0 to 255 ramp quantized to n bits, with the level count; bands appearing in the fields | `sims/topic-01.js`, `Campus.sim('t1-bits')`: `qv()`, `qimg()`, `strips()` |
| `rgbLamps(x, y, r, g, b, opts)` | one pixel as three lamps with their numbers and the color they sum to; the paint-mixing chip beside it | `sims/topic-01.js`, `Campus.sim('t1-rgb')`: `rgbScene()`, `colourName()` |
| `bandStack(x, y, bands, map, t)` | the four bands as stacked slices (near infrared in `C.e`), and the three that go to the red, green and blue lamps; true and false color | `sims/topic-01.js`, `Campus.sim('t1-bands')`: `bands()`, `disp()`; `K12.BANDS` |
| `sizeCalc(x, y, terms)` | S = rows × columns × bands × bits, filled in term by term (the phone photo, the satellite) | new |
| `bitBucket(x, y, fill, t)` and `downlinkPipe(x0, x1, y, rate, open)` | the satellite's memory filling at 1.3 Gbit/s, the thin pipe that flows only inside the contact arc, the overflow and the erased images | new; `K12.S2_RAW`, `S2_DOWN`, `S2_MEM` |
| `histBox(x, y, w, h, hist, opts)` | the histogram: 256 bars, the 0 to 255 axis, a marked range, the bars of one class lit, a lone bar at 0 or 255, the count of distinct shades | `sims/topic-02.js`: `histPlot()`, `histOf()`, `histLayout()`, `drawMarked()`, `stats()` |
| `mapGraph(x, y, s, kind, opts)` | the mapping from old value to new value: the stretch line with a and b and the clipped ends, or the cumulative curve with a dot that slides along it | `sims/topic-02.js`, `Campus.sim('t2-stretch')`, `Campus.sim('t2-equalize')`: `stretched()`, `equalize()`, `twoPlots()` |
| `windowView(x, y, vals, opts)` | the 3 × 3 window: nine values, their sum and mean (a `C.d` line), the sorted row with the fifth lit (`C.c`) | `sims/topic-03.js`, `Campus.sim('t3-window')`: `win()`, `gridOf()` |
| `windowScan(src, dst, t)` | the gold window sliding over an image and writing into a second image beside it | `sims/topic-03.js` (`t3-window`); `K12.meanFilter`, `K12.medianFilter` |
| `profileBox(x, y, w, h, rows, opts)` | the values along one row as a line, several images overlaid: Gaussian trembling, salt-and-pepper spikes, a step blurred into a ramp, halos and the clip at 255 | `sims/topic-03.js`: `line()` (`t3-noise`), `sh()`, `edge()`, `blur()` (`t3-sharpen`) |
| `filterPanels(noise, size, t)` | three panels, noisy, mean, median, each with its error chip | `sims/topic-03.js`, `Campus.sim('t3-filters')`: `noisy()`, `filtered()`, `err()`; `K12.rmse` |
| `pixelRow(x, y, vals, opts)` | a row of pixels as cells with their values (the satellite row or the drawn-map row), brackets over runs, tinted LZ77 spans, the reading head | `sims/topic-04.js`: `rowOf()`, `keyRow()`, `span()`, `tint()` |
| `rleTokens(vals)` / `lz77Tokens(vals, win)` | the runs and the triples with their bit counts (96 to 70; 26 runs; 10 triples, 170 bits) | `sims/topic-04.js`: `rle()`, `lz77()`, `toks()` |
| `diffHists(img, noise)` | two histograms, values and differences, with entropy readouts and a noise slider | `sims/topic-04.js`, `Campus.sim('t4-predict')`: `imgN()`, `diffs()`, `ent()`; `K12.entropy` |
| `ratioRuler(x, y, w, marks)` | compression ratios from ×1 to ×20, the band 1.5 to 3 under a noise cloud, markers for Landsat, CCSDS 123, JPEG | new |
| `yccSplit(x, y, px)` and `chromaView(img, mode)` | a pixel split into Y and two color numbers with the three weights as bars; coarse color against coarse brightness in 4 × 4 squares | `sims/topic-05.js`, `Campus.sim('t5-eye')`: `YCC()`, `coarse()`, `toRGB()`, `eyeImg()` |
| `dctBasis(x, y, s, opts)` | the 64 patterns as an 8 × 8 grid, the zigzag order, a block rebuilt from its first k coefficients | `sims/topic-05.js`, `Campus.sim('t5-dct')`: `bigBlock()`, `coefs()`; `K12.dct8`, `K12.idct8`, `K12.ZZ` |
| `qTable(x, y, q, opts)` | the quantization table for a quality, divisors growing toward the bottom-right; one coefficient divided, rounded and multiplied back | `K12.QT`, `K12.qtable`; `sims/topic-05.js`: `jpeg()` |
| `jpegView(img, q)` | the image at quality q with the share of zero coefficients, the ratio, the error, the blocks | `sims/topic-05.js`, `Campus.sim('t5-jpeg')`: `jpeg()`; `K12.block`, `K12.blockBits` |
| `orbitBudget(x, y, w, opts)` | one orbit of 101 minutes: 17 minutes of imaging, the gigabits collected, the ratio, the downlink minutes against the contact; the ghost bar without compression | `sims/topic-05.js`, `Campus.sim('t5-budget')`: `gb()`, `axes()`; `K12.S2_*` |
| `readers(x, y, img, opts)` | one image and its two readers, an eye ('looks the same' / 'נראה אותו דבר') and a calculator ('error below the sensor noise' / 'שגיאה קטנה מרעש החיישן') | new |
| `chainStrip(stations, lit, t)` | five stations in reading order, detector, number, image, clean, file, joined by drawn arrows, each with a 'kept' / 'lost' tag | new (t5 f4, the summary) |
| `taskCard(blanks, t)` | the summary's plan card: four blanks and a 'sandbox' / 'ארגז חול' button; no answer is ever filled in | new; the numbers of `sims/topic-05.js`, `Campus.sim('t5-plan')` |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages).
«...» is the Hebrew caption (shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say`
text of the module. Rows `S0`, `T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch12_opening` · סרטון פתיחה: מה לוויין באמת שולח?

24 rows (19 narrated), 261 Hebrew words in `say` (1,463 characters without niqqud); about 2:53 in English and 2:22 in Hebrew. 11 vocalized words. Poster: row `a2` at 0.9 (the landscape zoomed in until it breaks into squares, a number in every square, with the tags "water, about 50", "road, about 100" and "roof, above 230", and a stream of zeros and ones leaving the grid).

Takes (the same in both languages): A: s1, a1, a2, a3; B: b1, b2, b3, b4, b5, b6; C: c1, c2, c3, c4, c5, c6, d1, d2, d3. Seconds, English / Hebrew: A 38 / 29, B 62 / 53, C 70 / 56.

Outline in `data/00-meta.json`: The video follows the outline: the zoom until the landscape breaks into squares with numbers, the satellite that makes more than it can send down, and the chapter's question with its five steps. One correction: the outline says the satellite makes "more than a billion numbers" a second; the chapter (opening.html line 5, topic-01.html line 50) gives about 1.3 billion bits a second, which is about 108 million twelve-bit values. The video says bits. Suggested outline: "מתקרבים לתמונת לוויין של כפר ושדות עד שהיא מתפרקת לריבועים, ובכל ריבוע מספר. לוויין אחד מייצר כ-1.3 מיליארד ביטים בשנייה, וערוץ ההורדה שלו מעביר פחות ממחציתם. מה עושים עם המספרים, ואיך מכניסים אותם לערוץ."


**S · Title**

- `S0` (silent, 1.2 s). topicTitle('Chapter 12 · Opening' / 'פרק 12 · פתיחה', 'What does a satellite really send?' / 'מה לוויין באמת שולח?') over the landscape seen from far above, slightly dimmed.

**A · The zoom: an image is numbers**

- `s1` (hold 0.3 s) «הנה נוף שצולם מלמעלה: שדות, נהר, כביש וכפר קטן. בואו נתקרב אליו.»
  - EN: "Here is a landscape seen from above: fields, a river, a road and a small village. Let's zoom in."
  - The title card slides off; the synthetic landscape (kit: `sceneImage('true')`, 640 × 480 px, centred) fills the frame: fields, the river, the road, the village. **@שדות / fields:** four small tags point at them one after the other: 'fields' / 'שדות', 'river' / 'נהר', 'road' / 'כביש', 'village' / 'כפר'. **@נתקרב / zoom:** the tags fade and a slow zoom (kit: `zoomView`) starts toward the village edge, where the river meets the road.
- `a1` «מקרוב הנוף מתפרק לריבועים, ובכל ריבוע גוון אחד. עוד קצת, ובכל ריבוע מופיע מספר.»
  - EN: "Up close it breaks into squares, each one a single shade. Closer still, and every square holds a number."
  - **@לריבועים / squares:** the zoom passes the point where pixels show: the soft image turns into a grid of flat squares (nearest-neighbor), a thin grid line appears. **@מספר / number:** closer still, each square gets its grey value written inside it (F.MONO, white on dark squares, dark on light ones); about 12 × 8 squares fill the frame.
- `a2` «המים כהים, סביב 50. הכביש בהיר יותר, סביב 100. וגג בטון בכפר כמעט לבן, מעל 230.»
  - EN: "The water is dark, around fifty. The road is brighter, around a hundred. A concrete roof in the village is almost white, above two hundred thirty."
  - **@המים / water:** the squares of the river get a blue outline (C.a) and the tag 'water, about 50' / 'מים, בערך 50'. **@הכביש / road:** the road squares: tag 'road, about 100' / 'כביש, בערך 100'. **@וגג / roof:** a roof square: tag 'roof, above 230' / 'גג, מעל 230' (C.star). Poster frame at 0.9 of the row: the grid with its three tags.
- `a3` (hold 0.6 s) «לתחנת הקרקע לא מגיעה תמונה. מגיע רצף ארוך של מספרים, כתובים באפסים ובאחדות.»
  - EN: "What reaches the ground station is not a picture. It's a long stream of numbers, written in zeros and ones."
  - The numbers stay; a ground-station dish (kit: `dishIcon`) appears at the reading-order end. **@תמונה / picture:** 'not a picture' / 'לא תמונה' over the grid, the grid's shading fades so only numbers remain. **@רצף / stream:** the numbers lift off in reading order and **@באפסים / zeros:** turn into a stream of 0 and 1 flowing to the dish.

**B · Too many numbers for the downlink**

- `T1` (silent, 0.6 s). Cross-fade to a dark sky: the Earth's limb at the bottom, a satellite (core `saticon`) crossing from left to right.
- `b1` «הלוויין Sentinel-2 מצלם רצועה ברוחב 290 קילומטר, ב-13 צבעים, וחלקם צבעים שהעין לא רואה.»
  - EN: "The Sentinel two satellite images a strip two hundred ninety kilometers wide, in thirteen colors, some of them colors the eye can't see."
  - **@רצועה / strip:** the label 'Sentinel-2' beside the satellite. **@בשלושה / thirteen:** a strip on the ground under it widens to a band with a dimension line '290 km' / '290 ק״מ'. **@שהעין / eye:** thirteen thin colored slices fan out from the camera (kit: `bandFan(13)`): the visible ones in their colors, the others in grey with the tag 'the eye can't see these' / 'את אלה העין לא רואה'.
- `b2` «בכל שנייה של צילום נולדים אצלו כ-1.3 מיליארד ביטים.»
  - EN: "Every second of imaging, about one point three billion bits are born on board."
  - **@שנייה / second:** a one-second clock chip (ch05 kit: `clockChip`) at the satellite. **@מיליארד / billion:** a counter runs up to '1.3 billion bits' / '1.3 מיליארד ביט' (C.flare) while a bucket under the satellite fills with bits.
- `b3` «אבל ערוץ הרדיו שמוריד אותם לקרקע מעביר פחות מחצי מזה, ורק בדקות שבהן יש ללוויין קשר עם הקרקע.»
  - EN: "But the radio link that brings them down carries less than half of that, and only in the minutes when the satellite is in contact with the ground."
  - **@ערוץ / link:** a downlink pipe from the satellite to a ground dish, drawn less than half as wide as the stream entering the bucket; tag '560 million a second' / '560 מיליון בשנייה'. **@מחצי / half:** the pipe's width is compared with the stream: 'less than half' / 'פחות ממחצית'. **@קשר / contact:** a contact arc lights over the dish; the pipe flows only while the satellite is inside the arc, then closes.
- `b4` (hold 0.5 s) «אילו הלוויין היה שולח את כל הביטים כמו שהם, רוב התמונות היו נשארות בזיכרון שלו ונמחקות.»
  - EN: "If it sent every bit as it is, most of the images would stay in its memory and be erased."
  - **@הביטים / every:** the bucket (memory) overflows: the earliest images at its bottom fade and **@בזיכרון / memory:** get the tag 'erased' / 'נמחקו' (C.d).
- `b5` «ובכל זאת, בכל יום יורדים לקרקע יותר מטרה-בייט וחצי של תמונות משני הלוויינים, וחקלאים וחוקרי אקלים מודדים מהן בלי לחשוב פעמיים.»
  - EN: "And yet every day more than one and a half terabytes of images come down from the two satellites, and farmers and climate researchers measure from them without a second thought."
  - Day counter. **@מטרה / terabytes:** a stack 'more than 1.5 TB a day' / 'יותר מ-1.5 טרה-בייט ביום' grows at the dish from two satellite icons. **@וחקלאים / farmers:** small cards beside it: a farmer's field map and a climate graph, each with a check mark.
- `b6` (hold 0.8 s) «המספרים שהם מקבלים אינם בדיוק המספרים שהחיישן מדד, אבל הם קרובים מספיק. מישהו החליט על מה מותר לוותר.»
  - EN: "The numbers they get aren't exactly the ones the sensor measured, but they're close enough. Someone decided what may be given up."
  - **@בדיוק / exactly:** one pixel of the field map enlarged: two bars, 'measured' / 'נמדד' and 'received' / 'התקבל', of almost the same height (no numbers on them). **@קרובים / close:** the chip 'close enough' / 'קרוב מספיק'. **@החליט / decided:** a hand-drawn question chip: 'who decided?' / 'מי החליט?'.

**C · The chapter's question, and its five steps**

- `T2` (silent, 0.6 s). Cross-fade to a dark card.
- `c1` (hold 0.4 s) «זו השאלה של הפרק: איך תמונה הופכת למספרים, ואיך מקטינים אותה בלי לאבד אותה?»
  - EN: "That's the chapter's question: how does an image become numbers, and how do you shrink it without losing it?"
  - **@למספרים / numbers:** the guiding question in F.DISP: 'How does an image become numbers,' / 'איך תמונה הופכת למספרים,' and on a second line **@מקטינים / shrink:** 'and how do you shrink it without losing it?' / 'ואיך מקטינים אותה בלי לאבד אותה?'.
- `c2` «נענה עליה בחמישה צעדים. הראשון: איך תמונה הופכת לטבלה של מספרים?»
  - EN: "We'll answer it in five steps. First: how does an image become a table of numbers?"
  - The question moves up and shrinks. Five cards appear in reading order (kit: `questionList`). **@בחמישה / five:** 'five steps' / 'חמישה שלבים'. **@הראשון / First:** card 1 lights: a tiny grid of numbers, 'An image as a table of numbers' / 'תמונה כטבלה של מספרים'.
- `c3` «השני: איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון?»
  - EN: "Second: how do you see detail in an image where every pixel is nearly the same shade?"
  - **@השני / Second:** card 2 lights: a narrow grey histogram, 'Seeing detail in a grey image' / 'לראות פרטים בתמונה אפורה'.
- `c4` «השלישי: איך מנקים תמונה מרעש בלי למחוק את הפרטים?»
  - EN: "Third: how do you clean noise out of an image without erasing its detail?"
  - **@השלישי / Third:** card 3 lights: a speckled square, 'Cleaning noise' / 'לנקות רעש'.
- `c5` «הרביעי: איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט?»
  - EN: "Fourth: how do you shrink a file and get it back exactly, bit for bit?"
  - **@הרביעי / Fourth:** card 4 lights: a file with two equal halves, 'Shrinking, bit for bit' / 'להקטין, ביט אחרי ביט'.
- `c6` (hold 0.6 s) «והחמישי: על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט?»
  - EN: "And fifth: what do you give up to shrink it tenfold, and who decides?"
  - **@והחמישי / fifth:** card 5 lights: an eye beside a file, 'What may be given up, and who decides' / 'על מה מוותרים, ומי מחליט'. **@מחליט / decides:** 'who decides' gets a gold underline.

**D · The way in: the satellite again, what you need, topic 1**

- `T3` (silent, 0.6 s). The five cards slide to the top edge, small.
- `d1` «בסוף נחזור ללוויין, ונחשב בעצמנו כמה הוא חייב לדחוס כדי להוריד את מה שצילם.»
  - EN: "At the end we'll come back to the satellite, and work out ourselves how much it must compress to bring down what it imaged."
  - **@ללוויין / satellite:** the satellite again, with a blank calculation card beside it (rows 'collected' / 'נאסף', 'compressed' / 'אחרי דחיסה', 'downloaded' / 'ירד לקרקע', all '?'). **@לדחוס / compress:** a pencil icon writes '× ?' / '× ?' in the compressed row.
- `d2` «צריך רק חשבון של בית ספר, ותזכורת מפרקים 8 ו-9: פיקסלים, ערוצים, ביטים ורעש.»
  - EN: "All it takes is school arithmetic, plus a reminder from chapters eight and nine: pixels, bands, bits and noise."
  - **@חשבון / arithmetic:** a small calculator icon: 'school arithmetic' / 'חשבון של בית ספר'. **@שמונה / eight:** two reminder chips: 'chapter 8: pixels, bands' / 'פרק 8: פיקסלים, ערוצים' and 'chapter 9: bits, noise' / 'פרק 9: ביטים, רעש'.
- `d3` (hold 1.6 s) «מתחילים מהשאלה הפשוטה ביותר: מה בעצם כתוב בתוך פיקסל אחד?»
  - EN: "We start with the simplest question: what is actually written inside one pixel?"
  - **@הפשוטה / simplest:** back to the zoomed grid; one square is lifted out and enlarged to the centre. **@פיקסל / pixel:** a gold question mark inside it. Holds 1.6 s, then fades out.
- `END` (silent, 0.8 s). Black.

### `ch12_t1` · סיכום נושא 1: תמונה היא טבלה של מספרים

37 rows (29 narrated), 534 Hebrew words in `say` (2,992 characters without niqqud); about 4:44 in English and 4:37 in Hebrew. 46 vocalized words. Poster: row `d4` at 0.9 (the four-band stack of the landscape beside two screens, true colour and false colour with the green fields turned bright red, and the three lamps R, G and B between them).

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4, b5, b6; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d4, d5, e1; E: e2, e3, e4, f1, f2, f3, f4. Seconds, English / Hebrew: A 52 / 46, B 63 / 62, C 46 / 47, D 53 / 51, E 65 / 66.

Outline in `data/00-meta.json`: The video follows the outline and adds the topic's last section, the size of an image (S = rows × columns × bands × bits, the phone photo and the satellite), which the outline leaves out. The outline's "פסים בשמיים" does not match the chapter: its image has no sky, and the bands appear in the fields, where the shade changes slowly (topic-01.html line 22). Suggested outline: "זכוכית מגדלת על פיקסלים, עומק סיביות ופסים שמופיעים בשדות, שלושה עמודים של אדום, ירוק וכחול שנותנים צהוב, ערימה של ערוצים שמתוכה המסך מציג שלושה, וחשבון הגודל של תמונה."


**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 12 · Topic 1 · Summary' / 'פרק 12 · נושא 1 · סיכום', 'An image is a table of numbers' / 'תמונה היא טבלה של מספרים', 'How does a picture become a table of numbers?' / 'איך תמונה הופכת לטבלה של מספרים?').
- `s1` (hold 0.4 s) «נושא 1: ייצוג תמונה במחשב. איך תמונה הופכת לטבלה של מספרים? הנה כל הנושא, בקיצור.»
  - EN: "Topic one: how does a picture become a table of numbers? Here's the whole topic, in short."
  - The title card holds; **@לטבלה / table:** the subtitle question glows; **@הנה / whole:** a small 'in short' / 'בקצרה' chip.

**A · The image as a matrix**

- `T1` (silent, 0.5 s). Cross-fade to the landscape (grey, `sceneImage('grey')`), 480 × 360 px at the reading-order start.
- `a1` «מגדילים תמונת לוויין, והנוף מתפרק לריבועים. כל ריבוע הוא פיקסל, רכיב תמונה, ובכל אחד גוון אחד.»
  - EN: "Zoom into a satellite image and it breaks into squares. Each square is a pixel, a picture element, with one shade."
  - **@לריבועים / squares:** a lens (ch05 kit: `lensInset`) over the river bank shows blocky squares. **@פיקסל / pixel:** one square is outlined in C.star with the tag 'pixel = picture element' / 'פיקסל = רכיב תמונה'.
- `a2` «ובתוך כל פיקסל יש מספר: 0 לשחור, 255 ללבן, וביניהם כל גווני האפור. המים סביב 50, הכביש סביב 100.»
  - EN: "And each pixel holds a number: zero for black, two fifty-five for white, greys between. Water is around fifty, the road around a hundred."
  - **@מספר / number:** numbers appear in the lens squares (kit: `numberGrid`). **@אפס / zero:** a ramp from 0 to 255 under the image with the end labels 'black' / 'שחור' and 'white' / 'לבן'. **@המים / Water:** two markers on the ramp: 'water, about 50' / 'מים, בערך 50' and 'road, about 100' / 'כביש, בערך 100'.
- `a3` «תמונה בגווני אפור היא מטריצה, טבלה של מספרים. בתמונה של הפרק 120 שורות ו-160 עמודות: 19,200 מספרים.»
  - EN: "A greyscale image is a matrix, a table of numbers. The chapter's image is a hundred twenty rows by a hundred sixty columns: nineteen thousand two hundred numbers."
  - **@מטריצה / matrix:** the image turns into a matrix (kit: `matrixView`, rows and columns as faint lines). **@שורות / rows:** dimension lines '120 rows' / '120 שורות' and '160 columns' / '160 עמודות'. **@תשעה / nineteen:** the count '19,200 numbers' / '19,200 מספרים' (ch05 kit: `countTo`).
- `a4` (hold 0.5 s) «למחשב אין נהר ואין כביש, רק מספרים. ולפי הספר, לעיבוד תמונה שלוש מטרות: לשפר, להסיק מסקנות ולדחוס.»
  - EN: "The computer has no river and no road, only numbers. And the book's three goals of image processing are to enhance, to draw conclusions and to compress."
  - **@נהר / river:** the river and road tags fade; only numbers remain. **@לשפר / enhance:** **@להסיק / conclusions:** **@ולדחוס / compress:** three chips in reading order: 'enhance' / 'לשפר', 'draw conclusions' / 'להסיק מסקנות', 'compress' / 'לדחוס', under the gloss 'the course book' / 'ספר הקורס' (C.muted).

**B · Bit depth**

- `T2` (silent, 0.5 s). Cross-fade: one pixel value with an 8-cell bit strip under it (kit: `bitStrip`).
- `b1` «למה דווקא 0 עד 255? כי כל מספר נשמר ב-8 ביטים. מספר הביטים לכל ערך נקרא עומק סיביות.»
  - EN: "Why zero to two fifty-five? Because each number is stored in eight bits. The number of bits per value is the bit depth."
  - **@בשמונה / eight:** the value 255 written as 11111111 in the strip, then 0 as 00000000. **@עומק / depth:** the term 'bit depth' / 'עומק סיביות'.
- `b2` «מספר הרמות, L, הוא 2 בחזקת n, ו-n הוא מספר הביטים. שמונה ביטים נותנים 256 רמות, וארבעה ביטים רק 16.»
  - EN: "The number of levels, L, is two to the power n, where n is the number of bits. Eight bits give two fifty-six levels; four bits, sixteen."
  - **@הרמות / levels:** the formula L = 2^n (ch05 kit: `bigFormula`) with labels 'L: levels' / 'L: רמות' and **@בחזקת / power:** 'n: bits' / 'n: ביטים'. **@שמונה / Eight:** a ladder 8 bits, 256 levels; **@וארבעה / four:** 4 bits, 16.
- `b3` «עם מעט רמות, איפה שהגוון משתנה לאט מופיעים פסים: גבולות חדים שאין בנוף. בביט אחד נשארים רק שחור ולבן.»
  - EN: "With few levels, bands appear where the shade changes slowly: sharp edges that aren't in the landscape. One bit leaves only black and white."
  - **@פסים / bands:** the 0 to 255 ramp and the fields at 4 bits: bands appear (kit: `quantize`, as sim t1-bits), tag 'banding' / 'פסים'. **@בביט / One:** 1 bit: black and white only.
- `b4` (hold 0.3 s) «אבל הכביש, הנהר והבתים נשארים באותו מקום ובאותו גודל. עומק הסיביות קובע כמה גוונים יש, לא כמה פרטים.»
  - EN: "But the road, the river and the houses keep their place and size. Bit depth sets how many shades there are, not how much detail."
  - **@הכביש / road:** the road, river and houses keep their outlines at every n (a dashed outline over them stays put). **@גוונים / shades:** 'bit depth' / 'עומק סיביות' = 'how many shades' / 'כמה גוונים'; **@פרטים / detail:** crossed-out 'how much detail' / 'כמה פרטים' (C.d strike).
- `b5` «לווייני תצפית שומרים יותר: Sentinel-2 ו-Landsat 8 ב-12 ביטים, 4,096 רמות, ו-Landsat 9 ב-14, יותר מ-16,000.»
  - EN: "Observation satellites keep more: Sentinel two and Landsat eight twelve bits, four thousand ninety-six levels; Landsat nine fourteen, over sixteen thousand."
  - **@סנטינל / Sentinel:** a ruler of levels: the screen's 256 as a small tick group, **@ארבעת / four:** '12 bits: 4,096' / '12 ביט: 4,096' (Sentinel-2, Landsat 8), **@בארבעה / fourteen:** '14 bits: 16,384' / '14 ביט: 16,384' (Landsat 9).
- `b6` (hold 0.4 s) «המסך מציג רק 256 רמות. הביטים הנוספים הם למדידה: מקום גם למים כהים מאוד וגם לעננים בהירים.»
  - EN: "A screen shows only two fifty-six levels. The extra bits are for measuring: room for very dark water and very bright clouds alike."
  - **@המסך / screen:** a screen icon with '256'. **@למדידה / measuring:** the long ruler again: very dark water near its bottom, **@למים / water:** very bright cloud near its top, **@לעננים / clouds:** both inside the 12-bit range, tag 'to measure' / 'כדי למדוד'.

**C · Colour: the RGB vector**

- `T3` (silent, 0.5 s). Cross-fade: one pixel enlarged into three columns R, G, B (kit: `rgbColumns`).
- `c1` «בצבע, כל פיקסל הוא וקטור RGB: שלושה מספרים, אדום, ירוק וכחול, כל אחד מ-0 עד 255.»
  - EN: "In color, a pixel is an RGB vector: three numbers, red, green and blue, each zero to two fifty-five."
  - **@אר / RGB:** the term 'RGB vector' / 'וקטור RGB'. **@אדום / red:** three numbers appear: R, **@ירוק / green:** G, **@וכחול / blue:** B, each with a 0 to 255 scale.
- `c2` «נחשו: מה נותנים אדום מלא, ירוק מלא, ובלי כחול בכלל? לא חום, כמו בצבעי גואש. צהוב.»
  - EN: "Guess: what do full red and full green, with no blue, make? Not brown, as with paints. Yellow."
  - **@נחשו / Guess:** a guess card 'R = 255, G = 255, B = 0 ?' . **@חום / brown:** a paint palette mixing to brown, struck through. **@צהוב / Yellow:** the answer swatch: yellow.
- `c3` «המסך לא מערבב צבעים, הוא מדליק אור: בכל פיקסל שלוש נורות זעירות, ואור אדום ועוד אור ירוק נקלטים בעין כצהוב.»
  - EN: "A screen doesn't mix paint, it adds light: three tiny lamps per pixel, and red light plus green light reach the eye as yellow."
  - **@אור / light:** a screen pixel as three tiny lamps (kit: `subpixels`). **@שלוש / three:** the red and green lamps light; **@כצהוב / yellow:** their light overlaps at an eye icon as yellow.
- `c4` «לכן אפס בשלושתם הוא שחור, כל הנורות כבויות, ו-255 בשלושתם לבן. בספר הקורס כתוב ההפך, אבל אפס אור הוא שחור.»
  - EN: "So zero in all three is black, every lamp off, and two fifty-five in all three is white. The course book has it reversed, but zero light is black."
  - **@שחור / black:** all lamps off: (0,0,0) 'black' / 'שחור'. **@לבן / white:** all on: (255,255,255) 'white' / 'לבן'. **@בספר / book:** a chip in C.muted 'the course book has it reversed' / 'בספר הקורס זה הפוך'.
- `c5` (hold 0.4 s) «שלושה ערכים שווים נותנים אפור. ובסך הכול, יותר מ-16 מיליון צבעים, ב-24 ביטים.»
  - EN: "Three equal values give grey. In all, over sixteen million colors, in twenty-four bits."
  - **@אפור / grey:** three equal values (128,128,128): grey. **@משישה / sixteen:** the count '16,777,216 colors' / '16,777,216 צבעים' and '24 bits' / '24 ביט'.

**D · The multispectral image**

- `T4` (silent, 0.5 s). Cross-fade to the landscape as a stack of four matrices seen in perspective (kit: `bandStack`).
- `d1` «לוויין תצפית מודד יותר משלושה צבעים. כל תחום אורך גל הוא ערוץ, וכל ערוץ הוא מטריצה משלו.»
  - EN: "A satellite measures more than three colors. Each wavelength range is a band, and each band is its own matrix."
  - **@ערוץ / band:** the slices separate: 'blue' / 'כחול', 'green' / 'ירוק', 'red' / 'אדום', 'near infrared' / 'אינפרה-אדום קרוב'. **@מטריצה / matrix:** each slice is a matrix with its own numbers.
- `d2` «ערימה של מטריצות כאלה היא תמונה רב-ספקטרלית. ב-Sentinel-2 יש 13 ערוצים; בנוף של הפרק ארבעה, כולל אינפרה-אדום קרוב.»
  - EN: "A stack of them is a multispectral image. Sentinel two has thirteen bands; the chapter's landscape four, including near infrared."
  - **@ערימה / stack:** the term 'multispectral image' / 'תמונה רב-ספקטרלית'. **@שלושה / thirteen:** a thin stack of 13 for Sentinel-2. **@ארבעה / four:** back to the landscape's 4, the near-infrared slice in C.e.
- `d3` «אבל המסך מדליק רק אדום, ירוק וכחול. לכן כל תצוגה היא בחירה: אילו שלושה ערוצים לשלוח לשלוש הנורות.»
  - EN: "But a screen lights only red, green and blue. So every display is a choice: which three bands go to the three lamps."
  - **@המסך / screen:** a screen with three lamps R, G, B. **@בחירה / choice:** three wires from three slices to the lamps: 'every display is a choice' / 'כל תצוגה היא בחירה'.
- `d4` «בצבע אמיתי האדום הולך לנורה האדומה. בצבע כוזב שולחים לשם את האינפרה-אדום, והשדות הירוקים נצבעים באדום בוהק.»
  - EN: "In true color, red goes to the red lamp. In false color the infrared goes there, and green fields turn bright red."
  - **@אמיתי / true:** true color: red slice to the red lamp; the screen shows the natural landscape. **@כוזב / false:** false color: the near infrared wire moves to the red lamp, **@באדום / red:** the fields turn bright red. Poster frame at 0.9 of the row.
- `d5` (hold 0.4 s) «צבע כוזב לא מזייף דבר: המספרים לא השתנו, רק השיוך שלהם לנורות.»
  - EN: "False color fakes nothing: the numbers are the same, only their lamps changed."
  - **@מזייף / nothing:** one pixel's four numbers shown under both screens, the same in both. **@המספרים / numbers:** the chip 'nothing faked' / 'שום דבר לא מזויף', only the wires differ.

**E · How much room an image takes**

- `T5` (silent, 0.5 s). Cross-fade to a formula card.
- `e1` «גודל התמונה בביטים, S, הוא מספר השורות, כפול מספר העמודות, כפול מספר הערוצים, כפול הביטים לכל ערך.»
  - EN: "An image's size in bits, S, is the rows, times the columns, times the bands, times the bits per value."
  - **@השורות / rows:** S = M × N × c × n: **@העמודות / columns:** 'rows' / 'שורות', **@הערוצים / bands:** 'columns' / 'עמודות', **@הביטים / bits:** 'bands' / 'ערוצים', then 'bits per value' / 'ביטים לערך'.
- `e2` «דוגמה: צילום טלפון של 12 מגה-פיקסל, 4,000 על 3,000, בשלושה צבעים של 8 ביטים: 288 מיליון ביטים, 36 מגה-בייט.»
  - EN: "A twelve-megapixel phone photo, four thousand by three thousand, three colors of eight bits: two hundred eighty-eight million bits, thirty-six megabytes."
  - **@טלפון / phone:** a phone icon, '12 megapixels' / '12 מגה-פיקסל'. **@ארבעת / four:** 4,000 × 3,000 × 3 × 8. **@מאתיים / two:** '288 million bits' / '288 מיליון ביט'. **@שלושים / thirty-six:** '36 MB' / '36 מגה-בייט'.
- `e3` «ולוויין? Sentinel-2 צופה ברצועה של 290 קילומטר, ב-13 ערוצים של 12 ביטים, ומייצר כ-1.3 מיליארד ביטים בשנייה.»
  - EN: "And a satellite? Sentinel two sees a strip two hundred ninety kilometers wide, in thirteen bands of twelve bits, and makes about one point three billion bits a second."
  - **@ברצועה / strip:** the satellite over its strip '290 km'. **@בשלושה / thirteen:** '13 bands × 12 bits' / '13 ערוצים × 12 ביט'. **@כאחת / billion:** the counter to '1.3 billion bits a second' / '1.3 מיליארד ביט בשנייה'.
- `e4` (hold 0.5 s) «וערוץ ההורדה מעביר רק 560 מיליון בשנייה, ורק בדקות של קשר.»
  - EN: "The downlink carries only five hundred sixty million a second, and only during contact."
  - **@ההורדה / downlink:** the downlink pipe, '560 million a second' / '560 מיליון בשנייה', clearly narrower than the stream. **@קשר / contact:** it opens only over a contact arc.

**F · Three things to take away; the next topic**

- `T6` (silent, 0.5 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: תמונה היא מטריצה של מספרים, וכל עיבוד הוא חשבון עליהם.»
  - EN: "Three things to take away. One: an image is a matrix of numbers, and processing is arithmetic on them."
  - takeaways(): **@אחד / One:** item 1 with a mini number grid.
- `f2` «שניים: n ביטים נותנים 2 בחזקת n רמות: עוד גוונים, לא עוד פרטים.»
  - EN: "Two: n bits give two to the n levels: more shades, not more detail."
  - **@שניים / Two:** item 2 with a mini 2^n ruler.
- `f3` (hold 0.5 s) «שלושה: פיקסל צבעוני הוא שלושה מספרים של אור, ולכן אפס הוא שחור. ותמונה רב-ספקטרלית היא ערימה, שהמסך מציג שלוש מתוכה.»
  - EN: "Three: a color pixel is three numbers of light, so zero is black; a multispectral image is a stack, and a screen shows three."
  - **@שלושה / Three:** item 3 with a mini RGB pixel beside a band stack and a screen with three wires.
- `f4` (hold 1.6 s) «בנושא הבא נספור את המספרים, ונגלה למה תמונה נראית אפורה ושטוחה, ואיך מחזירים לה ניגודיות.»
  - EN: "Next, we count the numbers: why does an image look grey and flat, and how do you bring its contrast back?"
  - nextUp('Next topic' / 'הנושא הבא', 'Histogram and contrast' / 'היסטוגרמה וניגודיות'). **@נספור / count:** a grey, flat version of the landscape (`variant('haze')`); **@אפורה / grey:** its numbers fall into a histogram's bars; **@ניגודיות / contrast:** a contrast icon (two arrows apart).
- `END` (silent, 0.8 s). Black.

### `ch12_t2` · סיכום נושא 2: היסטוגרמה וניגודיות

37 rows (29 narrated), 534 Hebrew words in `say` (3,053 characters without niqqud); about 4:46 in English and 4:36 in Hebrew. 39 vocalized words. Poster: row `c3` at 0.9 (the hazy image before and after the linear stretch, its narrow histogram hill from 106 to 165 pulled across the whole 0 to 255 axis, with the limits a and b marked).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5; E: e1, e2, e3, f1, f2, f3, f4. Seconds, English / Hebrew: A 58 / 52, B 50 / 42, C 58 / 63, D 50 / 49, E 64 / 66.

Outline in `data/00-meta.json`: The video follows the outline in its order: counting pixels by value, the haze recognised by a narrow hill, the stretch between two limits, equalization through the cumulative curve, and the reminder to enhance for the eye and measure on the original. The topic page and every other place in the chapter call the topic "היסטוגרמה ושיפור ניגודיות" (topic-02.html line 3, chapter.json line 570); the video title keeps the meta title, and row s1 says the page title.


**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 12 · Topic 2 · Summary' / 'פרק 12 · נושא 2 · סיכום', 'Histogram and contrast' / 'היסטוגרמה וניגודיות', 'How do you see detail in an image where every pixel is nearly the same shade?' / 'איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון?').
- `s1` (hold 0.4 s) «נושא 2: היסטוגרמה ושיפור ניגודיות. איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון?»
  - EN: "Topic two: the histogram and contrast enhancement. How do you see detail in an image where every pixel is nearly the same shade?"
  - **@היסטוגרמה / histogram:** the word 'histogram' glows; **@פרטים / detail:** 'detail' glows.

**A · The histogram**

- `T1` (silent, 0.5 s). Cross-fade: the grey landscape (360 × 270 px) above an empty histogram box, 0 to 255 from left to right (kit: `histBox`).
- `a1` «אי אפשר לקרוא 19,200 מספרים, אבל אפשר לספור אותם: היסטוגרמה סופרת כמה פיקסלים יש בכל ערך.»
  - EN: "You can't read nineteen thousand two hundred numbers, but you can count them: a histogram counts how many pixels have each value."
  - **@לספור / count:** a counter '19,200 numbers' / '19,200 מספרים' with a 'count' / 'לספור' chip. **@היסטוגרמה / histogram:** the pixels drop into 256 bins and grow into bars; the term 'histogram' / 'היסטוגרמה'.
- `a2` «על הציר האופקי הערכים מ-0 עד 255, וגובה כל עמודה הוא מספר הפיקסלים בערך הזה.»
  - EN: "Along the bottom, the values zero to two fifty-five; the height of each bar is how many pixels have that value."
  - **@הערכים / values:** the axis labels '0' and '255', 'value' / 'ערך'. **@וגובה / height:** the vertical axis 'how many pixels' / 'כמה פיקסלים'; one bar is measured.
- `a3` «בנוף שלנו, הגבעה הגבוהה והצרה סביב 74 היא השדות הירוקים. מימינה השדות היבשים והאדמה החרושה, ובקצה הגגות.»
  - EN: "In our landscape, the tall narrow hill near seventy-four is the green fields; to its right, dry fields and plowed soil, then roofs."
  - **@הגבעה / hill:** the tall narrow hill near 74 lit, tag 'green fields' / 'שדות ירוקים'. **@היבשים / dry:** to its right 'dry fields' / 'שדות יבשים' and 'ploughed soil' / 'אדמה חרושה'. **@הגגות / roofs:** the right end, 'roofs' / 'גגות'.
- `a4` «עכשיו נדליק את הפיקסלים שסביב 50: נדלקים הנהר והחורש. מים ועצים, בשני מקומות רחוקים, באותן עמודות.»
  - EN: "Now light up every pixel near fifty: the river and the woods. Water and trees, far apart, share the same bars."
  - **@חמישים / fifty:** a gold marker slides to 50 on the axis. **@הנהר / river:** the matching pixels light on the image: the river and the woods. **@באותן / same:** two arrows from the two places to the same bars.
- `a5` (hold 0.4 s) «ההיסטוגרמה אומרת כמה, לא איפה: ערבבו את הפיקסלים כמו קלפים, ויוצא רעש עם אותה היסטוגרמה בדיוק.»
  - EN: "The histogram says how many, not where: shuffle the pixels like cards and you get noise, with the same histogram."
  - **@כמה / many:** 'how many' / 'כמה' under the bars; **@איפה / where:** 'where' / 'איפה' struck through. **@ערבבו / shuffle:** the image's pixels shuffle like cards into noise; **@אותה / same:** the histogram does not move ('the same' / 'אותה').

**B · What the histogram reveals**

- `T2` (silent, 0.5 s). Cross-fade: the histogram alone, wide.
- `b1` «ניגודיות היא המרחק בין הגוונים הכהים לבהירים. בהיסטוגרמה רואים אותה ברוחב שהגבעות תופסות.»
  - EN: "Contrast is the distance between dark and bright shades. In the histogram, it's how wide the hills spread."
  - **@ניגודיות / Contrast:** a double arrow between the darkest and brightest hills: 'contrast' / 'ניגודיות'. **@ברוחב / wide:** the arrow widens and narrows with the spread.
- `b2` «בתמונה כהה הכול דחוק שמאלה. בתמונה בהירה, ימינה. ובתמונה אפורה נשארת גבעה צרה אחת באמצע.»
  - EN: "In a dark image everything is pushed left; in a bright one, right; and in a grey one, a single narrow hill is left in the middle."
  - Three small image-and-histogram panels in reading order (kit: `variant('dark' | 'bright' | 'haze')`): **@כהה / dark:** dark, bars piled left; **@בהירה / bright:** bright, piled right; **@אפורה / grey:** grey, one narrow hill.
- `b3` «בתמונת האובך של הפרק כל הפיקסלים בין 106 ל-165, ורק 46 גוונים שונים מתוך 256.»
  - EN: "In the chapter's hazy image every pixel lies between one hundred six and one sixty-five: just forty-six shades of two fifty-six."
  - **@האובך / hazy:** the hazy image large, its hill from 106 to 165 marked. **@ארבעים / forty-six:** the counter '46 of 256 shades' / '46 מתוך 256 גוונים'.
- `b4` «זה שכיח מהחלל: האטמוספרה מוסיפה לכל פיקסל בערך אותה כמות אור, והגבעות זזות ימינה ונדחסות.»
  - EN: "Haze is common from space: the atmosphere adds about the same light to every pixel, so the hills shift right and squeeze together."
  - **@האטמוספרה / atmosphere:** a veil of scattered light (C.muted haze) over a mini landscape, the same amount added to every bar. **@זזות / shift:** the hills slide right and squeeze together.
- `b5` (hold 0.4 s) «וסימן אזהרה: עמודה גבוהה בודדת ב-0 או ב-255. הפיקסלים שם הגיעו לקצה הסקאלה, והערך האמיתי שלהם אבד.»
  - EN: "A warning sign: a lone tall bar at zero or two fifty-five. Those pixels hit the end of the scale; their true values are lost."
  - **@גבוהה / tall:** a lone tall bar at 255 flashes C.d. **@לקצה / end:** the tag 'end of the scale: true value lost' / 'קצה הסקאלה: הערך האמיתי אבד'.

**C · The linear contrast stretch**

- `T3` (silent, 0.5 s). Cross-fade: the hazy image with its histogram, and a mapping graph beside it (input 0 to 255 across, output 0 to 255 up; kit: `mapGraph`).
- `c1` «התיקון הראשון, מתיחה ליניארית: גבול תחתון a הולך ל-0, גבול עליון b הולך ל-255, וכל מה שביניהם בקו ישר.»
  - EN: "The first fix, the linear stretch: send a lower limit a to zero, an upper limit b to two fifty-five, and everything between along a straight line."
  - **@מתיחה / stretch:** the term 'linear stretch' / 'מתיחה ליניארית'. **@תחתון / lower:** a handle a on the axis ('lower limit' / 'גבול תחתון') and a handle b ('upper limit' / 'גבול עליון'). **@בקו / straight:** a straight C.b line from (a, 0) to (b, 255).
- `c2` «הערך החדש: 255 כפול v פחות a, חלקי b פחות a, כאשר v הוא הערך הישן. מתחת ל-a יוצא 0, ומעל b יוצא 255.»
  - EN: "The new value: two fifty-five times v minus a, over b minus a, with v the old value. Below a, zero; above b, two fifty-five."
  - **@החדש / new:** the formula v_new = 255 (v − a) / (b − a), each symbol labelled ('v: old value' / 'v: ערך ישן'). **@מתחת / Below:** left of a the line is flat at 0; **@ומעל / above:** right of b, flat at 255.
- `c3` «עם גבולות בקצות הגבעה, 106 ו-165, כל הפרש גדל פי 4.3: הפרש של 10 רמות הופך ל-43.»
  - EN: "With limits at the hill's edges, one hundred six and one sixty-five, every difference grows four point three times: ten levels become forty-three."
  - **@בקצות / edges:** the handles snap to 106 and 165; the hill spreads over the whole axis and the image gains contrast. **@ארבע / four:** the chip '× 4.3'. **@עשר / ten:** two field pixels: '10 levels apart' / 'במרחק 10 רמות' becomes '43 apart' / 'במרחק 43'. Poster frame at 0.9.
- `c4` «גבולות צרים יותר, 110 ו-145, מוסיפים ניגודיות, אבל חותכים 3% מהפיקסלים לשחור או ללבן ומוחקים את ההבדלים ביניהם.»
  - EN: "Narrower limits, one ten and one forty-five, add contrast but clip three percent of the pixels to black or white, erasing their differences."
  - **@צרים / Narrower:** the handles move in to 110 and 145. **@שלושה / three:** '3 % clipped' / '3% נחתכו' as two tall bars at 0 and 255 (C.d). **@ומוחקים / erasing:** a small patch of pixels that were different turns to one white blob.
- `c5` «לכן חותכים בדרך כלל בערך 2% מכל קצה, וכך עושות תוכנות רבות כברירת מחדל.»
  - EN: "So the usual choice clips about two percent at each end. Many programs do this by default."
  - **@שני / two:** the handles move to the 2 % points; the chip 'clip 2 % at each end' / 'חיתוך 2% מכל קצה'. **@תוכנות / programs:** a small software-window icon with 'default' / 'ברירת מחדל'.
- `c6` (hold 0.4 s) «ונספור: 36 גוונים במקום 46. מתיחה מרחיקה גוונים זה מזה, אבל לא יוצרת גוון חדש.»
  - EN: "Then count: thirty-six shades, not forty-six. A stretch pulls shades apart, but never creates a new one."
  - **@ונספור / count:** a shade counter: '46' before. **@שלושים / thirty-six:** '36' after. **@יוצרת / never:** the chip 'a stretch never creates a shade' / 'מתיחה לא יוצרת גוון'.

**D · Histogram equalization**

- `T4` (silent, 0.5 s). Cross-fade: the dark image with a bright village (`variant('dark')`) and its histogram.
- `d1` «החולשה: המתיחה מותחת הכול באותה מידה. תמונה כהה עם כפר בהיר כבר פרושה מ-4 עד 244, ואין מה למתוח.»
  - EN: "Its weakness: it stretches everything equally. A dark image with a bright village already spans four to two forty-four; there's nothing to stretch."
  - **@החולשה / weakness:** the stretch handles at the ends of the range. **@כהה / dark:** 'range 4 to 244' / 'טווח 4 עד 244'. **@למתוח / nothing:** the handles cannot move: 'nothing to stretch' / 'אין מה למתוח'.
- `d2` «הספר מציע שוויון היסטוגרמה; השם המקובל הוא השוואת היסטוגרמה. המיפוי שלה הוא ההיסטוגרמה המצטברת.»
  - EN: "The course book's answer is histogram equalization, which maps every value through the cumulative histogram."
  - **@שוויון / equalization:** the term 'histogram equalization' / 'השוואת היסטוגרמה', with the gloss in C.muted (Hebrew only: 'בספר: שוויון היסטוגרמה'). **@המצטברת / cumulative:** the cumulative histogram rises from 0 to 100 % over the bars (C.b): 'cumulative histogram' / 'היסטוגרמה מצטברת'.
- `d3` «לכל ערך היא נותנת את חלק הפיקסלים שכהים ממנו או שווים לו. פיקסל שכהה מ-30% מהתמונה מקבל 30% מהדרך ל-255.»
  - EN: "For each value, it gives the share of pixels as dark or darker: a pixel darker than thirty percent of the image goes thirty percent of the way up."
  - **@חלק / share:** a reader line: for one value, up to the curve, 'share as dark or darker' / 'החלק שכהה ממנו או שווה לו'. **@משלושים / thirty:** '30 %' on the curve maps to '30 % of the way to 255' / '30% מהדרך ל-255'.
- `d4` «ערך 20 הופך ל-106, כי 42% מהפיקסלים כהים ממנו או שווים לו. איפה שהפיקסלים צפופים העקומה תלולה, והטווח נמתח.»
  - EN: "Value twenty becomes one hundred six, since forty-two percent of pixels are that dark or darker. Where pixels crowd, the curve is steep."
  - **@עשרים / twenty:** the reader line at 20. **@ארבעים / forty-two:** up to 42 % and across to 106. **@תלולה / steep:** the steep part of the curve glows: 'steep where pixels crowd' / 'תלולה איפה שהפיקסלים צפופים'.
- `d5` (hold 0.4 s) «התוצאה שטוחה בערך, הגוונים שוב יורדים, מ-124 ל-78, וגם הרעש נמתח: המים נראים מגורענים.»
  - EN: "The result is roughly flat, the shades drop again, from one twenty-four to seventy-eight, and the noise is stretched too: the water looks grainy."
  - **@שטוחה / flat:** the output histogram, roughly flat. **@לשבעים / seventy-eight:** the shade counter '124' → '78' (the arrow drawn). **@הרעש / noise:** a lens over the river: the water grainy, tag 'noise stretched too' / 'גם הרעש נמתח'.

**E · Display versus measurement**

- `T5` (silent, 0.5 s). Cross-fade: an eye icon and a ruler icon side by side.
- `e1` «כל מה שעשינו שינה מספרים כדי שהעין תראה טוב יותר. כשמסתכלים, זה רצוי. לפני שמודדים, זה אסור.»
  - EN: "All this changed numbers to help the eye. For looking, that's welcome. Before measuring, it's forbidden."
  - **@שהעין / eye:** the eye with an enhanced image; **@כשמסתכלים / looking:** a check mark 'to look: welcome' / 'כדי להסתכל: רצוי'. **@שמודדים / measuring:** the ruler with a cross 'to measure: forbidden' / 'כדי למדוד: אסור'.
- `e2` «המיפוי תלוי בתמונה: אותו שדה יכול לקבל 180, ושבוע אחר כך 104, רק בגלל יותר עננים.»
  - EN: "The mapping depends on the image: one field may get one hundred eighty, and a week later one hundred four, just from more clouds."
  - **@המיפוי / mapping:** two dates a week apart, the same field outlined in both. **@מאה / hundred:** after equalization: '180'. **@ושבוע / week:** '104'. **@עננים / clouds:** a cloud icon in the second image.
- `e3` (hold 0.5 s) «ומדד צמחייה, אדום מול אינפרה-אדום, מאבד משמעות אם כל ערוץ נמתח אחרת. לכן מותחים על המסך, ומודדים על המספרים המקוריים.»
  - EN: "And a vegetation index, red against infrared, means nothing if each band was stretched differently. So stretch on screen; measure on the original numbers."
  - **@ומדד / vegetation:** a card 'vegetation index' / 'מדד צמחייה' with red and infrared bars, struck through when the bars were stretched differently. **@המסך / screen:** a screen icon 'stretch on screen' / 'מותחים על המסך'. **@המקוריים / original:** a file icon 'measure on the originals' / 'מודדים על המקוריים'.

**F · Three things to take away; the next topic**

- `T6` (silent, 0.5 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: ההיסטוגרמה סופרת כמה פיקסלים יש בכל ערך. היא מראה בהירות וניגודיות, לא איפה.»
  - EN: "Three things to take away. One: a histogram counts the pixels at each value; it shows brightness and contrast, not where."
  - takeaways(): **@אחד / One:** item 1 with a mini histogram and a crossed-out map pin ('not where').
- `f2` «שניים: מתיחה פורשת את a עד b על כל הסקאלה וחותכת את השאר. השוואה מותחת הכי הרבה איפה שהפיקסלים צפופים, גם את הרעש.»
  - EN: "Two: a stretch spreads a to b over the whole scale and clips the rest; equalization stretches most where pixels crowd, noise included."
  - **@שניים / Two:** item 2 with a mini stretch line beside a mini cumulative curve.
- `f3` (hold 0.5 s) «שלושה: אף אחת מהן לא מוסיפה מידע. משפרים כדי להציג, ומודדים על המספרים המקוריים.»
  - EN: "Three: neither adds information. Enhance to display; measure on the original numbers."
  - **@שלושה / Three:** item 3 with the mini screen against the mini file.
- `f4` (hold 1.6 s) «המתיחה הרחיקה גם את הרעש. בנושא הבא: שני סוגי רעש, וניקוי כל פיקסל בעזרת השכנים שלו.»
  - EN: "The stretch pulled the noise apart too. Next: two kinds of noise, and cleaning each pixel with help from its neighbors."
  - nextUp('Next topic' / 'הנושא הבא', 'Noise, filtering and sharpening' / 'רעש, סינון וחידוד'). **@הרעש / noise:** the grainy water enlarged; **@שני / two:** two kinds of noise as two tiny tiles; **@השכנים / neighbors:** a 3 × 3 window around one pixel.
- `END` (silent, 0.8 s). Black.

### `ch12_t3` · סיכום נושא 3: רעש, סינון וחידוד

33 rows (26 narrated), 527 Hebrew words in `say` (2,897 characters without niqqud); about 4:45 in English and 4:31 in Hebrew. 37 vocalized words. Poster: row `c2` at 0.9 (the salt-and-pepper image beside its mean-filtered version (grey stains) and its median-filtered version (clean), with the error chips 43, 16 and under 6).

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4, b5, b6; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d5; E: d6, d7, f1, f2, f3, f4. Seconds, English / Hebrew: A 54 / 50, B 59 / 57, C 56 / 56, D 46 / 45, E 65 / 59.

Outline in `data/00-meta.json`: The video follows the outline: Gaussian against salt and pepper, the window that slides over the image, the mean that smears and the median that makes the dots vanish, and sharpening that strengthens edges and noise too. It adds the worked window (93, 85, 77 and a 0 of noise) and the misconception that sharpening adds detail.


**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 12 · Topic 3 · Summary' / 'פרק 12 · נושא 3 · סיכום', 'Noise, filtering and sharpening' / 'רעש, סינון וחידוד', 'How do you clean an image without erasing its details?' / 'איך מנקים תמונה בלי למחוק את הפרטים?').
- `s1` (hold 0.4 s) «נושא 3: רעש, סינון וחידוד. איך מנקים תמונה בלי למחוק את הפרטים?»
  - EN: "Topic three: noise, filtering and sharpening. How do you clean an image without erasing its details?"
  - **@רעש / noise:** 'noise' glows; **@מנקים / clean:** 'clean' glows.

**A · Noise in the image**

- `T1` (silent, 0.5 s). Cross-fade: the soft landscape (`soft()`, the chapter's clean base) at the reading-order start, a profile box under it (kit: `profileBox`, position across, value up).
- `a1` «כל פיקסל הוא מדידה עם טעות קטנה. פיקסל עם רעש הוא מספר שגוי, ואת הנכון אנחנו לא יודעים.»
  - EN: "Every pixel is a measurement with a small error. A noisy pixel is a wrong number, and we don't know the right one."
  - **@מדידה / measurement:** one pixel enlarged with its number and a small error bar around it: 'a measurement' / 'מדידה'. **@שגוי / wrong:** the number changes to a wrong one, tag 'wrong number, right one unknown' / 'מספר שגוי, הנכון לא ידוע'.
- `a2` «רעש גאוסי מזיז כל פיקסל קצת, למעלה או למטה, לפי עקומת פעמון: סטיות קטנות שכיחות, וגדולות נדירות. זה הרעש של האלקטרוניקה בחיישן, מפרק 9.»
  - EN: "Gaussian noise moves every pixel a little, up or down, on a bell curve: small steps common, big ones rare. It's the sensor's electronic noise, from chapter nine."
  - **@גאוסי / Gaussian:** Gaussian noise added (kit: `addNoise('gauss', 20)`), tag 'Gaussian noise' / 'רעש גאוסי'. **@פעמון / bell:** a bell curve beside it (C.e). **@האלקטרוניקה / electronic:** a sensor chip icon glowing, 'electronics, chapter 9' / 'אלקטרוניקה, פרק 9'.
- `a3` «רעש מלח ופלפל שולח פיקסלים אקראיים ל-0 או ל-255, והשאר מדויקים: גלאי פגום, או ביט גבוה שהתהפך בשידור, ששווה 128 רמות.»
  - EN: "Salt-and-pepper noise sends a few random pixels to zero or two fifty-five and leaves the rest exact: a dead detector, or a flipped high bit, worth one hundred twenty-eight levels."
  - **@מלח / Salt-and-pepper:** salt and pepper on a second copy (`addNoise('sp', 0.1)`), tag 'salt and pepper' / 'מלח ופלפל'. **@לאפס / zero:** white and black dots: '0' and '255'. **@גלאי / detector:** a dead-detector icon. **@ביט / bit:** a bit strip whose top bit flips: '± 128 levels' / '128 רמות'.
- `a4` (hold 0.4 s) «לאורך שורה אחת: בגאוסי הקו רועד לכל אורכו, ובמלח ופלפל הוא מדויק, עם כמה קוצים עד הרצפה או התקרה.»
  - EN: "Along one row: Gaussian noise makes the line tremble everywhere; salt and pepper leaves it exact, with a few spikes to the floor or the ceiling."
  - A gold profile line across one row of each image; the profile box shows both. **@רועד / tremble:** the Gaussian line trembles everywhere. **@קוצים / spikes:** the salt-and-pepper line is exact with a few spikes to 0 and 255.

**B · Neighbours and the window**

- `T2` (silent, 0.5 s). Cross-fade: a close-up of a field, about 9 × 6 pixels with their numbers.
- `b1` «הרעיון מאחורי כל המסננים: פיקסלים שכנים בדרך כלל דומים, והרעש אקראי, ובכל פיקסל הוא אחר.»
  - EN: "The idea behind every filter: neighboring pixels are usually alike, while noise is random, different in each one."
  - **@שכנים / neighboring:** neighboring numbers highlighted: close to each other. **@אקראי / random:** a few random noisy numbers flash C.e.
- `b2` «הכלי הוא חלון, או גרעין, בדרך כלל 3 על 3 סביב הפיקסל. מעבירים אותו על התמונה, ובכל מקום מחשבים מספר אחד לתמונה חדשה.»
  - EN: "The tool is a window, or kernel, usually three by three. It slides across the image, computing one number at each place into a new image."
  - **@חלון / window:** a gold 3 × 3 window, tag 'window = kernel' / 'חלון = גרעין'. **@שלוש / three:** '3 × 3'. **@מעבירים / slides:** the window slides over the image (kit: `windowScan`); **@חדשה / new:** each result is written into a second, new image beside it.
- `b3` «מסנן ממוצע לוקח את הממוצע של החלון. מסנן חציוני, בלשון הספר פילטר חציוני, מסדר את תשעת הערכים ולוקח את החמישי, האמצעי.»
  - EN: "A mean filter takes the average of the window. A median filter sorts the nine values and takes the middle one, the fifth."
  - **@ממוצע / mean:** the nine values; their average drawn as a pink line (C.d): 'mean filter' / 'מסנן ממוצע'. **@חציוני / median:** the values sort into a row from small to large: 'median filter' / 'מסנן חציוני'. **@החמישי / fifth:** the fifth value lights green (C.c).
- `b4` «דוגמה: שלוש פעמים 93, פעמיים 85, שלוש פעמים 77, ובמרכז 0 של רעש.»
  - EN: "An example: ninety-three three times, eighty-five twice, seventy-seven three times, and in the middle, a zero of noise."
  - **@תשעים / ninety-three:** the worked window: 93 93 93 / 85 0 85 / 77 77 77, the centre 0 in C.e. **@אפס / zero:** the 0 tagged 'noise' / 'רעש'.
- `b5` «הסכום 680, והממוצע 75.6. בסדר עולה, החמישי הוא 85: בדיוק הערך בלי רעש.»
  - EN: "The sum is six hundred eighty; the mean, seventy-five point six. Sorted, the fifth value is eighty-five, exactly the value without noise."
  - **@הסכום / sum:** 'sum 680' / 'סכום 680', 'mean 75.6' / 'ממוצע 75.6' (pink line). **@החמישי / fifth:** sorted 0, 77, 77, 77, 85, 85, 93, 93, 93; the fifth, 85, green. **@בדיוק / exactly:** the chip 'true value 85' / 'הערך האמיתי 85' with a check mark.
- `b6` (hold 0.4 s) «פיקסל רעש אחד משך את הממוצע כמעט עשר רמות למטה, ואת החציון לא הזיז בכלל: האפס נשאר בקצה הרשימה.»
  - EN: "One noisy pixel pulled the mean down almost ten levels, and didn't move the median at all: the zero stays at the end of the list."
  - **@הממוצע / mean:** the pink mean line drops almost 10 levels below 85. **@החציון / median:** the green median stays; the 0 sits at the end of the sorted row.

**C · Mean filter versus median filter**

- `T3` (silent, 0.5 s). Cross-fade: three panels in reading order: 'noisy' / 'רועש', 'mean' / 'ממוצע', 'median' / 'חציון'.
- `c1` (hold 0.8 s) «עכשיו נחשו: כש-10% מהפיקסלים הם מלח ופלפל, איזה מסנן של 3 על 3 ינקה טוב יותר, ממוצע או חציון?»
  - EN: "Now guess: with ten percent salt and pepper, which three-by-three filter cleans better, mean or median?"
  - **@נחשו / guess:** a guess card '10 % salt and pepper, 3 × 3: mean or median?' / '10% מלח ופלפל, 3 על 3: ממוצע או חציון?'. Holds 0.8 s.
- `c2` «הממוצע מורח כל נקודה לבנה לכתם אפור: השגיאה יורדת מ-43 רמות ל-16. החציון: לפחות מ-6. הנקודות פשוט נעלמות.»
  - EN: "The mean smears each white dot into a grey stain: error from forty-three levels to sixteen. The median: under six. The dots just vanish."
  - **@מורח / smears:** the mean panel fills: grey stains. **@עשרה / sixteen:** error chips '43' → '16' (the arrow drawn). **@החציון / median:** the median panel fills: clean, 'under 6' / 'פחות מ-6'. Poster frame at 0.9.
- `c3` «ברעש גאוסי זה מתהפך: הממוצע מוריד את השגיאה מ-20 לפחות מ-9, והחציון קצת פחות, כי טעויות קטנות לכל הכיוונים מתקזזות בממוצע.»
  - EN: "With Gaussian noise it flips: the mean takes the error from twenty to under nine, the median a bit less: small errors in all directions cancel in an average."
  - **@גאוסי / Gaussian:** the noisy panel switches to Gaussian. **@מעשרים / twenty:** error chips: mean '20' → 'under 9' (a drawn arrow), median a little higher. **@מתקזזות / cancel:** a small diagram of errors pointing in all directions cancelling to a dot.
- `c4` «והחציון שומר על קצוות: על גבול בין שדות הממוצע נותן ערך ביניים ומורח אותו, והחציון בוחר מהקבוצה הגדולה בחלון, והגבול נשאר חד.»
  - EN: "And the median keeps edges: at a border between fields, the mean smears an in-between value, while the median picks from the larger group, so the edge stays sharp."
  - **@גבול / border:** a border between a bright and a dark field, a window straddling it. **@ומורח / smears:** the mean gives an in-between grey, the border smears (C.d). **@חד / sharp:** the median picks from the larger group; the border stays sharp (C.c).
- `c5` (hold 0.4 s) «חלון גדול מנקה יותר רעש ומוחק יותר פרטים: ב-9 על 9 נעלמים גם הבתים. 3 על 3 נותן את התוצאה הטובה ביותר. בוחרים את החלון הקטן שמספיק.»
  - EN: "A bigger window removes more noise and more detail: at nine by nine the houses vanish too. Three by three does best; choose the smallest window that's enough."
  - **@גדול / bigger:** a window-size slider grows. **@בתשע / nine:** at 9 × 9 the houses vanish from the median panel. **@שלוש / Three:** back to 3 × 3, chip 'smallest window that's enough' / 'החלון הקטן שמספיק'.

**D · Sharpening**

- `T4` (silent, 0.5 s). Cross-fade: a sharp edge (step) and its blurred version, as profiles.
- `d1` «הבעיה ההפוכה היא טשטוש: כל אופטיקה מורחת את האור, והקצוות רכים מכפי שהם בנוף. חידוד מנסה להחזיר את החדות.»
  - EN: "The opposite problem is blur: optics smear light, so edges are softer than in the landscape. Sharpening tries to restore them."
  - **@טשטוש / blur:** an optics icon (a lens) smears the step into a ramp: 'blur' / 'טשטוש'. **@חידוד / Sharpening:** the term 'sharpening' / 'חידוד'.
- `d2` «השיטה הנפוצה היא מסכה לא חדה: מטשטשים את התמונה בכוונה, מחסרים את הגרסה המטושטשת מהמקורית, ונשארים רק הקצוות.»
  - EN: "The common method, unsharp masking: blur the image on purpose and subtract the blurred copy; only the edges are left."
  - **@מסכה / unsharp:** the term 'unsharp masking' / 'מסכה לא חדה'. **@מחסרים / subtract:** image minus blurred copy (profiles subtract). **@הקצוות / edges:** what's left: two small bumps at the edges.
- `d3` «ואת ההפרש מוסיפים בחזרה פי k: g שווה f ועוד k כפול f פחות f̄. כאן f̄ הגרסה המטושטשת, k עוצמת החידוד, ו-g התוצאה.»
  - EN: "Then add that difference back, k times: g equals f plus k times, f minus f bar, where f bar is the blurred copy, k the strength, and g the result."
  - **@בחזרה / back:** the bumps are added back, k times: g = f + k (f − f̄). **@שווה / equals:** each symbol labelled: 'f: the image' / 'f: התמונה', **@המטושטשת / blurred:** 'f̄: blurred' / 'f̄: מטושטשת', **@עוצמת / strength:** 'k: strength' / 'k: עוצמה', 'g: result' / 'g: תוצאה'.
- `d5` «אבל כאשר k שווה 1, הקו בגרף עולה מעל השדה ויורד מתחת למים: פס בהיר ופס כהה, הילה. כאשר k שווה 3, סביב הגגות, הוא עובר את 255 ונחתך.»
  - EN: "But at k equals one, the profile overshoots by the river bank: a bright band, a dark band, a halo. At k equals three, around the roofs, it passes two fifty-five and is clipped."
  - A gold profile line across the river bank (as sim t3-sharpen). **@עולה / overshoots:** at k = 1 the line overshoots above the field and below the water. **@הילה / halo:** 'halo' / 'הילה' marks the bright and dark bands. **@שלוש / three:** k = 3 around the roofs: **@ונחתך / clipped:** the line passes 255 and is cut flat (C.d).
- `d6` «והחידוד לא מבדיל בין קצה לרעש, שגם הוא משתנה מהר: בשדה הירוק הרעש כמעט מוכפל כבר כאשר k שווה 1.»
  - EN: "And sharpening can't tell edges from noise, which also changes fast: on the green field, noise nearly doubles at k equals one."
  - **@לרעש / noise:** a lens on the green field: noise present. **@מוכפל / doubles:** after sharpening at k = 1 it is almost twice as strong: '× 2' chip (C.d).
- `d7` (hold 0.5 s) «וחידוד לא מוסיף פרטים. לוחית הרישוי מהסרטים לא תופיע: מה שקטן מפיקסל, או שהטשטוש מחק, לא נמצא במספרים.»
  - EN: "Nor does it add detail. The movie license plate won't appear: what's smaller than a pixel, or erased by blur, isn't in the numbers."
  - **@פרטים / detail:** a blurred license plate (drawn, unreadable): 'sharpen' / 'לחדד' does not make it readable. **@לוחית / plate:** a struck-through movie clapper. **@במספרים / numbers:** the chip 'not in the numbers' / 'לא נמצא במספרים'.

**E · Three things to take away; the next topic**

- `T5` (silent, 0.5 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: רעש גאוסי מזיז כל פיקסל קצת. מלח ופלפל זורק פיקסלים בודדים ל-0 או ל-255.»
  - EN: "Three things to take away. One: Gaussian noise moves every pixel a little; salt and pepper throws a few to zero or two fifty-five."
  - takeaways(): **@אחד / One:** item 1 with a mini bell curve beside mini spikes.
- `f2` «שניים: מסנן מחשב כל פיקסל מהשכנים שלו. ממוצע לרעש גאוסי, חציון למלח ופלפל, והוא שומר על קצוות. והחלון: הקטן שמספיק.»
  - EN: "Two: a filter computes each pixel from its neighbors: mean for Gaussian noise, median for salt and pepper, which keeps edges, in the smallest window that's enough."
  - **@שניים / Two:** item 2 with a mini 3 × 3 window and its green median.
- `f3` (hold 0.5 s) «שלושה: חידוד מחדד קצוות, יוצר הילות ומגביר רעש, ולא מוסיף אף פרט שלא נקלט.»
  - EN: "Three: sharpening sharpens edges, creates halos and amplifies noise, and adds no detail that wasn't captured."
  - **@שלושה / Three:** item 3 with a mini halo profile.
- `f4` (hold 1.6 s) «התמונה נקייה, ועכשיו צריך לשלוח אותה. בנושא הבא: הסדר שבתמונה, ואיך כותבים אותה קצר יותר, ומקבלים בחזרה את אותם מספרים בדיוק.»
  - EN: "The image is clean; now it must be sent. Next: the order inside an image, and how to write it shorter yet get back the same numbers, bit for bit."
  - nextUp('Next topic' / 'הנושא הבא', 'Lossless compression' / 'דחיסה משמרת'). **@לשלוח / sent:** the clean image and a send arrow to a dish. **@הסדר / order:** a row of similar pixels highlighted: 'order' / 'סדר'. **@בדיוק / same:** two identical files: 'the same numbers' / 'אותם מספרים'.
- `END` (silent, 0.8 s). Black.

### `ch12_t4` · סיכום נושא 4: דחיסה משמרת

31 rows (24 narrated), 534 Hebrew words in `say` (2,846 characters without niqqud); about 4:31 in English and 4:33 in Hebrew. 49 vocalized words. Poster: row `d3` at 0.9 (two histograms one above the other: the pixel values spread from about 30 to 250, and their differences from the left neighbour in a narrow peak around 0, with the chips "6.4 bits" and "4.8 bits").

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d4; E: d5, f1, f2, f3, f4. Seconds, English / Hebrew: A 55 / 51, B 53 / 55, C 56 / 59, D 43 / 42, E 60 / 61.

Outline in `data/00-meta.json`: The video follows the outline: the book's A2B4C3D5E2, a pixel row in RLE and the noisy row that grows, the back-pointers of LZ77, the differences between neighbours, and why sensor noise stops lossless compression at about 1.5 to 3 times. It opens with the topic's first section (why compress, redundancy, the compression ratio, lossless against lossy, and why no method shrinks every file), which the outline leaves out.


**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 12 · Topic 4 · Summary' / 'פרק 12 · נושא 4 · סיכום', 'Lossless compression' / 'דחיסה משמרת', 'How do you shrink a file and get it back exactly, bit for bit?' / 'איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט?').
- `s1` (hold 0.4 s) «נושא 4: דחיסה משמרת. איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט?»
  - EN: "Topic four: lossless compression. How do you shrink a file and get it back exactly, bit for bit?"
  - **@משמרת / lossless:** 'lossless' glows; **@בדיוק / exactly:** 'exactly' glows.

**A · Why and how we compress**

- `T1` (silent, 0.5 s). Cross-fade: the satellite with its bit bucket and the thin downlink pipe (from the opening).
- `a1` «לוויין צילום מייצר יותר ביטים משהוא יכול לשדר. הפתרון הראשון: לכתוב את אותם מספרים בפחות ביטים.»
  - EN: "A satellite makes more bits than it can send down. The first answer: write the same numbers in fewer bits."
  - **@יותר / more:** the bucket overflowing: 'more bits than it can send' / 'יותר ביטים משאפשר לשדר'. **@בפחות / fewer:** the same numbers written in a shorter box: 'fewer bits' / 'פחות ביטים'.
- `a2` «זה אפשרי כי בנתונים יש יתירות, ובלשון הספר: סדר. שדה הוא מאות פיקסלים כמעט באותו ערך.»
  - EN: "That works because data has redundancy, or in the course book's words, order: a field is hundreds of nearly equal pixels."
  - **@יתירות / redundancy:** 'redundancy' / 'יתירות'. **@סדר / order:** the book's word 'order' / 'סדר' (C.muted gloss 'the course book' / 'ספר הקורס'). **@שדה / field:** a field of nearly equal numbers highlighted.
- `a3` «יחס הדחיסה הוא הגודל לפני חלקי הגודל אחרי: 8 ביט לפיקסל שנדחסו ל-4 הם פי 2.»
  - EN: "The compression ratio is the size before over the size after: eight bits per pixel squeezed to four is a ratio of two."
  - **@יחס / ratio:** 'compression ratio = size before / size after' / 'יחס דחיסה = גודל לפני / גודל אחרי'. **@שניים / two:** a bar of 8 bits per pixel shrinking to 4: '× 2'.
- `a4` «דחיסה משמרת מחזירה כל ביט. דחיסה מאבדת מקטינה יותר, אבל משהו אובד לתמיד. בנושא הזה הכול משמר.»
  - EN: "Lossless compression gives back every bit; lossy compression shrinks more, but loses something for good. This topic is all lossless."
  - **@משמרת / Lossless:** a compressed box with an arrow back to the identical original: 'lossless' / 'משמרת' (C.c). **@מאבדת / lossy:** a second box returning a blurred copy: 'lossy' / 'מאבדת' (C.d).
- `a5` (hold 0.4 s) «ואין שיטה משמרת שמקטינה כל קובץ: יש 1,024 קבצים של 10 ביטים, ורק 1,023 קבצים קצרים יותר.»
  - EN: "And no lossless method shrinks every file: there are one thousand twenty-four ten-bit files, but only one thousand twenty-three shorter ones."
  - **@וארבעה / twenty-four:** 1,024 small ten-bit files on one side. **@ושלושה / twenty-three:** 1,023 shorter boxes on the other (all lengths, the empty one included); one file left without a box, tag 'nowhere to go' / 'אין לאן'.

**B · Run-length encoding (RLE)**

- `T2` (silent, 0.5 s). Cross-fade: the book's string in large mono letters.
- `b1` «הדוגמה של הספר: אותיות שחוזרות ברצף נכתבות כאות ומספר: A2B4C3D5E2. זה קידוד אורך רצף, RLE.»
  - EN: "The book's example: letters that repeat in runs are written as a letter and a count, A two, B four, C three, D five, E two. That's run-length encoding, R-L-E."
  - **@ברצף / runs:** AABBBBCCCDDDDDEE with its runs bracketed. **@ומספר / count:** each run becomes letter and count. **@קידוד / run-length:** A2B4C3D5E2 and the term 'run-length encoding (RLE)' / 'קידוד אורך רצף (RLE)'.
- `b2` «גם המספרים תופסים ביטים: 7 לכל סמל במקום 6 לכל אות. ובכל זאת 96 ביט הופכים ל-70, פי 1.37.»
  - EN: "The counts cost bits too, seven per symbol instead of six per letter, yet ninety-six bits become seventy: one point three seven times smaller."
  - **@שבעה / seven:** bit chips '16 × 6 = 96' and '10 × 7 = 70' (counts now need 7 bits). **@תשעים / ninety-six:** '× 1.37'.
- `b3` «ועכשיו שורה מתמונת לוויין, עם ערך ומונה של 8 ביט. שכנים כמעט אף פעם לא שווים בדיוק, ולכן 36 ערכים יוצרים 26 רצפים, והקובץ גדל פי 1.44.»
  - EN: "Now a satellite row, with an eight-bit value and count. Neighbors are rarely exactly equal, so thirty-six values make twenty-six runs, and the file grows one point four four times."
  - A strip of 36 pixels from a satellite row with their values (kit: `pixelRow`, as sim t4-rle). **@לוויין / satellite:** tag 'satellite row' / 'שורה מתמונת לוויין', values 81, 83, 82, 84 ... **@עשרים / twenty-six:** runs bracketed: '26 runs' / '26 רצפים', '416 bits vs 288' / '416 ביט מול 288'. **@גדל / grows:** a red '× 1.44 larger' / 'גדול פי 1.44'.
- `b4` (hold 0.4 s) «במפה מצוירת של אותה שורה יש 6 רצפים: קטן פי 3. הכלל: RLE מרוויח רק אם הרצף הממוצע ארוך משניים, כמו במפות, במסכות עננים, ובהמשך ברצפי האפסים של JPEG.»
  - EN: "A drawn map of the same row has six runs: three times smaller. The rule: RLE wins only if the average run is longer than two, as in maps, cloud masks, and later, JPEG's runs of zeros."
  - **@במפה / map:** the same row on the drawn map: '6 runs, 96 bits' / '6 רצפים, 96 ביט', 'three times smaller' / 'קטן פי 3'. **@הכלל / rule:** the rule card 'average run > 2' written as words 'average run longer than 2' / 'רצף ממוצע ארוך משניים'. **@האפסים / zeros:** icons: a map, a cloud mask, a run of zeros.

**C · Dictionary coding: LZ77**

- `T3` (silent, 0.5 s). Cross-fade: a village row of the drawn map, roof, shadow, yard, roof.
- `c1` «בכפר חוזרת דוגמה שלמה: גג, צל, חצר, ושוב גג. LZ77, השיטה של למפל וזיו מ-1977, מצביעה אליה אחורה.»
  - EN: "In a village, a whole pattern repeats: roof, shadow, yard, and roof again. L-Z seventy-seven, Lempel and Ziv's method from nineteen seventy-seven, points back to it."
  - **@דוגמה / pattern:** the repeated pattern bracketed twice. **@זד / L-Z:** 'LZ77' with the gloss 'Lempel and Ziv, 1977' / 'למפל וזיו, 1977'. **@אחורה / back:** a curved pointer back from the second copy to the first (ch05 kit: `curveArrow`).
- `c2` «בתוך חלון של הערכים האחרונים, המקודד כותב שלישייה: כמה צעדים אחורה, כמה ערכים להעתיק, ואת הערך הבא.»
  - EN: "Inside a window of recent values, the encoder writes a triple: how many steps back, how many values to copy, and the next value."
  - **@חלון / window:** a green window behind the reading head. **@שלישייה / triple:** the triple box (back, length, next). **@להעתיק / copy:** the copied span tinted green.
- `c3` «במפה המצוירת: 14, 8, 173. חזור 14, העתק 8, הוסף 173. עשר שלישיות: 170 ביט במקום 288.»
  - EN: "On the drawn map: fourteen, eight, one seventy-three. Back fourteen, copy eight, add one seventy-three. Ten triples: one hundred seventy bits instead of two eighty-eight."
  - **@ארבע / fourteen:** the triple (14, 8, 173). **@חזור / Back:** 'back 14' / 'חזור 14', 'copy 8' / 'העתק 8', 'add 173' / 'הוסף 173' play out on the row. **@עשר / Ten:** '10 triples: 170 bits vs 288' / '10 שלישיות: 170 ביט מול 288'.
- `c4` «חלון של 4 כבר לא רואה את הבתים הקודמים: 17 שלישיות. ובתמונת הלוויין אין שני גגות זהים: 26 שלישיות, יותר מהמקור.»
  - EN: "A window of four misses the earlier houses: seventeen triples. And on the satellite image no two roofs match: twenty-six triples, bigger than the original."
  - **@ארבעה / four:** the window shrinks to 4: the earlier houses fall outside; '17 triples' / '17 שלישיות'. **@הלוויין / satellite:** the satellite row: no matches, '26 triples, bigger than the original' / '26 שלישיות, יותר מהמקור' (C.d).
- `c5` (hold 0.4 s) «LZ77 הוא הבסיס של DEFLATE, השיטה של ZIP ושל PNG. ו-ZIP על קובץ שכבר כווץ כמעט לא חוסך: את הסדר שלו כבר ניצלו.»
  - EN: "L-Z seventy-seven is the core of DEFLATE, the method of ZIP and PNG. And zipping a file that's already zipped saves almost nothing: its order is used up."
  - **@דיפלייט / DEFLATE:** 'LZ77 + short codes = DEFLATE' with icons ZIP and PNG. **@וזיפ / zipping:** a zip of a zip: the size bar barely moves, 'order used up' / 'הסדר כבר נוצל'.

**D · Prediction, differences and the limit of compression**

- `T4` (silent, 0.5 s). Cross-fade: a pixel row with arrows from each pixel to its left neighbor.
- `d1` «בתמונה שנמדדה שכנים קרובים אבל לא שווים. אז חוזים כל פיקסל מהשכן שמשמאל, וכותבים רק את ההפרש. המפענח מוסיף אותו בחזרה.»
  - EN: "In a measured image, neighbors are close but not equal. So predict each pixel from its left neighbor and write only the difference; the decoder adds it back."
  - **@חוזים / predict:** 'predict from the left neighbor' / 'חיזוי מהשכן שמשמאל'. **@ההפרש / difference:** only the difference is written, a small number. **@המפענח / decoder:** a decoder icon adds it back: the exact value.
- `d2` «הערכים פרושים מכמעט 30 עד כמעט 250, וההפרשים צפופים סביב 0: ב-81% מהם, עד 8 רמות.»
  - EN: "The values spread from about thirty to two fifty; the differences crowd around zero: eighty-one percent are within eight levels."
  - Two histograms one above the other (as sim t4-predict). **@הערכים / values:** 'values' / 'ערכים': spread from about 30 to 250. **@וההפרשים / differences:** 'differences' / 'הפרשים': a narrow peak at 0. **@בשמונים / eighty-one:** '81 % within 8 levels' / '81% עד 8 רמות'.
- `d3` «האנטרופיה, מספר הביטים הממוצע כשערך שכיח מקבל קוד קצר, יורדת מ-6.4 ל-4.8: פי 1.7.»
  - EN: "Entropy, the average bits per number when common values get short codes, drops from six point four to four point eight: one point seven times."
  - **@האנטרופיה / Entropy:** the term 'entropy' / 'אנטרופיה' with 'average bits per number' / 'ביטים בממוצע למספר'. **@משש / six:** '6.4 bits' / '6.4 ביט' on the values. **@אחת / one:** '4.8 bits' / '4.8 ביט' on the differences, '× 1.7'. Poster frame at 0.9.
- `d4` «עם רעש של 5 רמות נשאר רק פי 1.4, ועם 20 רמות פי 1.1. רעש הוא אקראי, ואין בו סדר לחזות.»
  - EN: "Add noise of five levels and only one point four is left; at twenty levels, one point one. Noise is random: there's no order to predict."
  - **@חמש / five:** a noise slider to 5 levels: the peak widens, '× 1.4'. **@עשרים / twenty:** 20 levels: '× 1.1'. **@אקראי / random:** the chip 'random: no order to predict' / 'אקראי: אין סדר לחזות'.
- `d5` (hold 0.5 s) «לכן רעש החיישן הוא הגבול: בתמונות אמיתיות, בערך פי 1.5 עד 3. לנדסט 8 ו-9 דוחסים על הלוויין בערך פי 1.5, ותקן CCSDS 123 הגיע לפי 2.7 בתמונות הבדיקה שלו.»
  - EN: "So sensor noise sets the limit: about one and a half to three times on real images. Landsat eight and nine get about one and a half on board; the C-C-S-D-S one twenty-three standard reached two point seven on its test images."
  - **@הגבול / limit:** a ratio ruler with a band '1.5 to 3' / '1.5 עד 3' under a noise cloud: 'the limit' / 'הגבול'. **@לנדסט / Landsat:** a marker 'Landsat 8, 9: × 1.5'. **@ותקן / standard:** a marker 'CCSDS 123: × 2.7 (test set)' / 'CCSDS 123: פי 2.7 (תמונות בדיקה)'.

**E · Three things to take away; the next topic**

- `T5` (silent, 0.5 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: דחיסה משמרת מחזירה כל ביט. היא רק כותבת את אותו סדר קצר יותר.»
  - EN: "Three things to take away. One: lossless compression returns every bit; it only writes the same order shorter."
  - takeaways(): **@אחד / One:** item 1 with the mini lossless arrow.
- `f2` «שניים: RLE כותב רצפים, ו-LZ77 מצביע אחורה לחזרות. שתיהן מצוינות לתמונות מצוירות, ומפסידות בתמונות שנמדדו.»
  - EN: "Two: RLE writes runs, L-Z seventy-seven points back to repeats. Both shine on drawn images and lose on measured ones."
  - **@שניים / Two:** item 2 with mini RLE runs and a mini LZ77 pointer.
- `f3` (hold 0.5 s) «שלושה: בתמונה שנמדדה חוזים וכותבים את ההפרש. הרעש לא ניתן לחיזוי, ולכן הוא הגבול: בערך פי 1.5 עד 3.»
  - EN: "Three: in a measured image, predict and write the difference. Noise can't be predicted, so it sets the limit: about one and a half to three times."
  - **@שלושה / Three:** item 3 with the mini difference peak and its noise cloud.
- `f4` (hold 1.6 s) «זה הרבה, אבל לעתים קרובות לא מספיק. בנושא הבא נוותר על מה שהעין לא רואה, ונראה איך JPEG מקטין פי 10.»
  - EN: "That's a lot, but often not enough. Next we give up what the eye doesn't see, and watch JPEG shrink an image ten times."
  - nextUp('Next topic' / 'הנושא הבא', 'Lossy compression, and on the satellite' / 'דחיסה מאבדת ועל הלוויין'). **@מספיק / enough:** the ruler again with '1.5 to 3' and a gap above it. **@שהעין / eye:** an eye icon. **@מקטין / JPEG:** 'JPEG × 10'.
- `END` (silent, 0.8 s). Black.

### `ch12_t5` · סיכום נושא 5: דחיסה מאבדת ועל הלוויין

34 rows (26 narrated), 539 Hebrew words in `say` (2,979 characters without niqqud); about 4:38 in English and 4:37 in Hebrew. 43 vocalized words. Poster: row `d2` at 0.9 (the orbit data budget: a tall bar of about 1,326 Gbit collected in 17 minutes of imaging, squeezed 2.9 times into a bar that fits 13.6 minutes of downlink, beside the almost 40 minutes it would need uncompressed).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, b1; B: b2, b3, b4, c1, c2; C: c3, c4, c5, d1; D: d2, d4, d5, e1, e2; E: e3, e4, f1, f2, f3, f4. Seconds, English / Hebrew: A 64 / 66, B 54 / 52, C 41 / 42, D 54 / 58, E 60 / 55.

Outline in `data/00-meta.json`: The video follows the outline: color stored coarser, the 64 DCT patterns, quantization that zeroes most coefficients, JPEG's blocks, and the satellite's budget. Two details differ from the outline: the outline's "צבע ברבע רזולוציה" is JPEG's usual 2 × 2; the video shows the chapter's simulation, 4 × 4 squares, because its numbers (38 % and 69 % of the data) are the ones the topic gives. And it adds the topic's last section, the criterion for measurement images (sensor noise, not the eye; near-lossless).


**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 12 · Topic 5 · Summary' / 'פרק 12 · נושא 5 · סיכום', 'Lossy compression, and on the satellite' / 'דחיסה מאבדת ועל הלוויין', 'What do you give up to shrink ten times, and who decides?' / 'על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט?').
- `s1` (hold 0.4 s) «נושא 5: דחיסה מאבדת ועל הלוויין. על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט?»
  - EN: "Topic five: lossy compression, and on the satellite. What do you give up to shrink ten times, and who decides?"
  - **@מאבדת / lossy:** 'lossy' glows; **@מחליט / decides:** 'who decides' glows.

**A · What the eye does not see**

- `T1` (silent, 0.5 s). Cross-fade: a phone icon and a file bar.
- `a1` «תמונת טלפון של 36 מגה-בייט נשמרת בכמה מגה-בייט בלבד: פי 10 פחות, ויותר. הסוד: לשמור רק את מה שהעין באמת רואה.»
  - EN: "A phone photo of thirty-six megabytes is saved as just a few: ten times smaller, or more. The secret: keep only what the eye really sees."
  - **@שלושים / thirty-six:** the file bar '36 MB' / '36 מגה-בייט'. **@בכמה / few:** it shrinks to 'a few MB' / 'כמה מגה-בייט', '× 10 and more' / 'פי 10 ויותר'. **@שהעין / eye:** an eye icon: 'keep what the eye sees' / 'לשמור את מה שהעין רואה'.
- `a2` «הספר מונה שתי תכונות של הראייה: העין פחות רגישה לפרטים עדינים, ויותר רגישה לבהירות מאשר לצבע.»
  - EN: "The course book names two traits of vision: the eye is less sensitive to fine detail, and far more sensitive to brightness than to color."
  - Two eye chips in reading order. **@לפרטים / detail:** 'fine detail: less sensitive' / 'פרטים עדינים: פחות רגישה'. **@לבהירות / brightness:** 'brightness over color' / 'בהירות יותר מצבע'.
- `a3` «לכן JPEG מפריד בהירות מצבע: Y = 0.299R + 0.587G + 0.114B היא הבהירות, ועוד שני מספרים שומרים את הצבע.»
  - EN: "So JPEG splits brightness from color. Brightness, Y, is about thirty percent red, fifty-nine green and eleven blue; two more numbers hold the color."
  - **@הבהירות / Brightness:** an RGB pixel split into Y and two color numbers; Y = 0.299R + 0.587G + 0.114B, 'brightness' / 'בהירות'. **@ירוק / green:** the three weights as bars, green tallest. **@הצבע / color:** the two color numbers 'color' / 'צבע'.
- `a4` (hold 0.4 s) «דגימת צבע מופחתת שומרת את הצבע גס יותר. בריבועים של 4 על 4, צבע גס שומר 38% מהנתונים ונראה כמעט כמו המקור, ובהירות גסה שומרת 69% ונראית מלאה ריבועים.»
  - EN: "Chroma subsampling stores the color coarser. With four-by-four squares, coarse color keeps thirty-eight percent of the data and looks almost original; coarse brightness keeps sixty-nine, and looks blocky."
  - A gold divider over the true-color landscape (as sim t5-eye). **@גס / coarser:** on one side the color is stored in 4 × 4 squares: 'coarse color: 38 % of the data' / 'צבע גס: 38% מהנתונים', looks almost the same. **@שלושים / thirty-eight:** the label '38 %' gets a check. **@שישים / sixty-nine:** on the other side coarse brightness: '69 %', blocky. The sides are named in words, not by left and right.

**B · DCT: the block as a sum of patterns**

- `T2` (silent, 0.5 s). Cross-fade: the grey image cut into an 8 × 8 grid of blocks.
- `b1` «לפרטים, JPEG מחלק את התמונה לבלוקים של 8 על 8, וכל בלוק הוא סכום של 64 דוגמאות קבועות: מאחידה ועד גלים מהירים.»
  - EN: "For detail, JPEG cuts the image into eight-by-eight blocks, each a sum of sixty-four fixed patterns, from flat to ever faster waves."
  - **@לבלוקים / blocks:** one block lifted and enlarged. **@שישים / sixty-four:** the 64 patterns as an 8 × 8 grid (kit: `dctBasis`), the flat one at the top-left. **@גלים / waves:** the patterns animate from flat to fast waves along the zigzag.
- `b2` «החשבון שמוצא כמה מכל דוגמה יש בבלוק הוא DCT, והוא נותן 64 מקדמים.»
  - EN: "The math that finds how much of each pattern is in a block is the D-C-T, and it gives sixty-four coefficients."
  - **@די / D-C-T:** 'DCT' with 'discrete cosine transform' in C.muted. **@מקדמים / coefficients:** the block's 64 coefficients as a grid of numbers, most near 0: 'coefficients' / 'מקדמים'.
- `b3` «בבלוק חלק של שדה, 6 מקדמים מחזירים אותו בשגיאה של כ-4 רמות. בבלוק של הכפר צריך יותר: הפרטים נמצאים במקדמים הגבוהים.»
  - EN: "In a smooth field block, six coefficients rebuild it within about four levels. A village block needs more: its details live in the high coefficients."
  - **@שישה / six:** a field block rebuilt from its first 6 coefficients (zigzag): close, 'error about 4 levels' / 'שגיאה של כ-4 רמות'. **@הכפר / village:** a village block with 6: blurred; its detail lights in the high coefficients.
- `b4` (hold 0.4 s) «לפי הספר, DCT היא שיטה מאבדת. זה לא מדויק: 64 מספרים נכנסים, 64 יוצאים, והבלוק חוזר בדיוק. האובדן קורה בשלב הבא.»
  - EN: "The course book calls the DCT lossy. Not quite: sixty-four numbers go in, sixty-four come out, and the block returns exactly. The loss comes next."
  - **@הספר / book:** a chip 'the book: DCT is lossy' / 'בספר: DCT מאבדת', struck through (C.d). **@שישים / sixty-four:** '64 in, 64 out' / '64 נכנסים, 64 יוצאים', the block back exactly. **@הבא / next:** an arrow to 'next step' / 'השלב הבא'.

**C · JPEG: quantizing the coefficients**

- `T3` (silent, 0.5 s). Cross-fade: the coefficient grid beside the quantization table (kit: `qTable(50)`).
- `c1` «JPEG מכמת: מחלק כל מקדם במספר מטבלה קבועה ומעגל לשלם, ולדוגמאות המהירות המחלק גדול.»
  - EN: "JPEG quantizes: it divides each coefficient by a number from a fixed table and rounds, with large divisors for the fast patterns."
  - **@מכמת / quantizes:** 'quantization: divide and round' / 'כימוי: לחלק ולעגל'; the table fills, small divisors at the top-left (slow patterns). **@המהירות / fast:** the large divisors at the bottom-right (fast patterns) light.
- `c2` «37 חלקי 16 הם 2.31: נשמר 2, וחוזר 32, שגיאה של 5. ו-5 חלקי 24: נשמר 0, והדוגמה נעלמת.»
  - EN: "Thirty-seven over a divisor of sixteen is two point three one: stored as two, back as thirty-two, an error of five. Five over twenty-four: stored as zero, the pattern gone."
  - **@שלושים / Thirty-seven:** 37 / 16 = 2.31: stored '2', back '2 × 16 = 32', 'error 5' / 'שגיאה 5'. **@עשרים / twenty-four:** 5 / 24 = 0.21: stored '0'. **@נעלמת / gone:** its pattern fades from the block.
- `c3` «כאן, ורק כאן, המידע הולך לאיבוד. האפסים יוצרים רצפים ארוכים, שנכתבים כמו RLE. זה JPEG, התקן מ-1992.»
  - EN: "Here, and only here, information is lost. The zeros form long runs, written much like RLE. That's JPEG, the standard from nineteen ninety-two."
  - **@ורק / only:** 'only here information is lost' / 'רק כאן המידע אובד'. **@האפסים / zeros:** the zeros line up along the zigzag into a long run (an RLE chip). **@התקן / standard:** 'JPEG, 1992' / 'JPEG, 1992'.
- `c4` «באיכות 50 מתאפסים 87% מהמקדמים: קטן פי 7.5, ושגיאה של 3.4 רמות. באיכות 10, פי 21, ורואים בלוקים.»
  - EN: "At quality fifty, eighty-seven percent of the coefficients are zero: seven and a half times smaller, with an error of three point four levels. At quality ten, twenty-one times, and blocks show."
  - **@חמישים / fifty:** a quality slider at 50: '87 % zeros' / '87% אפסים', '× 7.5', 'error 3.4' / 'שגיאה 3.4' (as sim t5-jpeg). **@שבעה / seven:** the size chip. **@עשר / ten:** quality 10: '× 21', the image turns into a mosaic of blocks.
- `c5` (hold 0.4 s) «ואיכות 50 היא לא חצי מכלום: היא רק מכוונת את הטבלה.»
  - EN: "And quality fifty isn't half of anything: it only tunes the table."
  - **@חצי / half:** a chip 'quality 50 is not half' / 'איכות 50 היא לא חצי'. **@מכוונת / tunes:** the slider drawn as a knob on the table, 'tunes the table' / 'מכוון את הטבלה'.

**D · Compression on the satellite**

- `T4` (silent, 0.5 s). Cross-fade: the Earth's limb, the satellite, the downlink pipe and a ground dish.
- `d1` «ועל הלוויין: Sentinel-2 מייצר כ-1.3 גיגה-ביט בשנייה, אבל ערוץ ההורדה בתחום X מעביר 560 מגה-ביט בשנייה, ורק בזמן קשר.»
  - EN: "On the satellite: Sentinel two makes about one point three billion bits a second, but its X-band downlink carries five hundred sixty million, only during contact."
  - **@סנטינל / Sentinel:** 'Sentinel-2'. **@חמש / five:** a counter '1.3 Gbit/s' into the bucket and the pipe '560 Mbit/s, X band'. **@קשר / contact:** the contact arc: the pipe flows only inside it.
- `d2` «ב-17 דקות צילום בכל הקפה נאספים כ-1,326 גיגה-ביט. דחיסה של פי 2.9 הופכת אותם ל-13.6 דקות הורדה. בלי דחיסה: כמעט 40.»
  - EN: "Seventeen minutes of imaging per orbit collect about one thousand three hundred twenty-six gigabits. Compressed about two point nine times, that's thirteen point six minutes of downlink; without compression, almost forty."
  - The orbit budget (kit: `budgetBars`, as sim t5-budget). **@עשרה / Seventeen:** '17 min of imaging' / '17 דקות צילום' out of a 101-minute orbit ring. **@שתיים / two:** a tall bar '1,326 Gbit' squeezed '× 2.9'. **@לשלוש / thirteen:** '13.6 min of downlink' / '13.6 דקות הורדה'. **@בלי / without:** a ghost bar 'almost 40 min without compression' / 'כמעט 40 דקות בלי דחיסה' (C.d). Poster frame at 0.9.
- `d4` «ב-Sentinel-2 הדחיסה היא התמרת גלים מאבדת, מהמשפחה של תקן CCSDS 122, ויחס הדחיסה מכוון לכל ערוץ.»
  - EN: "Sentinel two uses a lossy wavelet method from the C-C-S-D-S one twenty-two family, its ratio tuned for each band."
  - **@גלים / wavelet:** a wavelet icon: 'lossy, wavelets' / 'מאבדת, התמרת גלים', 'CCSDS 122 family' / 'המשפחה של CCSDS 122'. **@ערוץ / band:** 13 band slices, each with its own ratio dial.
- `d5` (hold 0.5 s) «הספר קורא ליתרונות הדחיסה חד משמעיים. על הלוויין יש לה מחיר: חישוב עם מעט חשמל, וביט שגוי אחד משבש את כל מה שאחריו.»
  - EN: "The book calls compression's advantages clear-cut. In orbit there's a price: computing with little power, and one wrong bit can spoil everything after it."
  - **@מחיר / price:** a chip 'the book: clear-cut' / 'בספר: חד משמעי' and two price tags: a small battery ('computing, little power' / 'חישוב, מעט חשמל'). **@וביט / bit:** one red bit in a compressed stream; everything after it turns to garbage.

**E · What to compress, and how**

- `T5` (silent, 0.5 s). Cross-fade: one image, an eye and a calculator in front of it.
- `e1` «תמונת לוויין היא מדידה, ולעתים קוראים אותה חישובים, שרואים גם מה שהעין מפספסת. לכן הקריטריון הוא רעש החיישן, לא העין.»
  - EN: "A satellite image is a measurement, often read by calculations that see what the eye misses. So the criterion is sensor noise, not the eye."
  - **@מדידה / measurement:** 'a measurement' / 'מדידה'; the calculator finds a faint detail the eye misses. **@הקריטריון / criterion:** the criterion card: 'sensor noise, not the eye' / 'רעש החיישן, לא העין'.
- `e2` «הספר כותב שתמונות נדחסות לרוב לפי העין. זה נכון לצפייה. למדידה: משמרת, כמעט משמרת, או מאבדת לפי רעש החיישן.»
  - EN: "The book says images are usually compressed for the eye. True for viewing. For measurement: lossless, near-lossless, or lossy tuned to sensor noise."
  - **@הספר / book:** a chip 'the book: compress for the eye' / 'בספר: לדחוס לפי העין'. **@לצפייה / viewing:** a phone photo with a check: 'for viewing' / 'לצפייה'. **@למדידה / measurement:** three options listed for measurement.
- `e3` «משמרת, כמו בלנדסט 8 ו-9, מגיעה לפי 1.5 עד 3. כמעט משמרת שומרת כל פיקסל בתוך כמות קבועה, קטנה מרעש החיישן, ומגיעה לפי 3 בערך.»
  - EN: "Lossless, as on Landsat eight and nine, reaches one and a half to three. Near-lossless keeps every pixel within a set amount, below the sensor noise, and reaches about three."
  - A ratio ruler with three markers. **@משמרת / Lossless:** 'lossless: Landsat 8, 9, × 1.5 to 3' / 'משמרת: Landsat 8, 9, פי 1.5 עד 3'. **@כמעט / Near-lossless:** 'near-lossless: every pixel within the noise' / 'כמעט משמרת: כל פיקסל בתוך הרעש', a band drawn around a value. **@בערך / about:** 'about × 3' / 'בערך פי 3', '2019, CCSDS 123' in C.muted.
- `e4` (hold 0.5 s) «החלטה על דחיסה היא תמיד החלטה על מטרה: מי ישתמש בתמונה, ומה הוא צריך לראות בה.»
  - EN: "A decision about compression is always a decision about purpose: who will use the image, and what they need to see in it."
  - **@מטרה / purpose:** the decision card 'purpose' / 'מטרה'. **@לראות / see:** 'who uses it, what they need to see' / 'מי משתמש, מה הוא צריך לראות'.

**F · Three things to take away; the chapter summary**

- `T6` (silent, 0.5 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: דחיסה מאבדת מוותרת על מה שהעין רואה פחות: צבע, ופרטים עדינים.»
  - EN: "Three things to take away. One: lossy compression gives up what the eye sees least: color, and fine detail."
  - takeaways(): **@אחד / One:** item 1 with a mini Y and color split.
- `f2` «שניים: ב-JPEG ה-DCT לא מאבדת דבר. האובדן קורה בכימוי, שבו רוב המקדמים מתעגלים לאפס.»
  - EN: "Two: in JPEG the DCT loses nothing; the loss is in quantization, where most coefficients round to zero."
  - **@שניים / Two:** item 2 with a mini 8 × 8 grid, most cells zero.
- `f3` (hold 0.5 s) «שלושה: על הלוויין הדחיסה היא חלק מתקציב הנתונים, ולתמונות מדידה הקריטריון הוא רעש החיישן.»
  - EN: "Three: on a satellite, compression is part of the data budget, and for measurement, the criterion is sensor noise."
  - **@שלושה / Three:** item 3 with a mini budget bar.
- `f4` (hold 1.6 s) «זו כל הדרך מהנוף אל הקובץ. בסיכום הפרק תתכננו בעצמכם את הדחיסה וההורדה של לוויין צילום.»
  - EN: "That's the whole road from landscape to file. In the chapter summary, you'll plan an imaging satellite's compression and downlink yourself."
  - **@הדרך / road:** the whole road from the landscape to a file icon as a thin strip of five stations. **@בסיכום / summary:** nextUp('Chapter summary' / 'סיכום הפרק', 'From detector to file' / 'מהגלאי לקובץ'). **@תתכננו / plan:** a pencil: 'plan it yourself' / 'תכננו בעצמכם'.
- `END` (silent, 0.8 s). Black.

### `ch12_summary` · סיכום הפרק: מהגלאי לקובץ

29 rows (21 narrated), 376 Hebrew words in `say` (2,049 characters without niqqud); about 3:43 in English and 3:19 in Hebrew. 27 vocalized words. Poster: row `c4` at 0.9 (the whole chain in one strip, from the detector to the file: measure, number, image for the eye, clean, compress, down the downlink pipe, each station with a small "kept / lost" tag).

Takes (the same in both languages): A: s1, a1, a2, a3, b1, b2; B: b3, b4, c1, c2, c3, c4; C: d1, d2, d3, d4, d5, e1, e2, f1, f2. Seconds, English / Hebrew: A 62 / 58, B 72 / 65, C 84 / 71.

Outline in `data/00-meta.json`: The video follows the outline: the chain from measurement to number, to an image the eye understands, to cleaning and enhancing, to compression that fits the downlink, and at each step what is kept and what is lost. It ends with the chapter's task (plan a Sentinel-2-like satellite's compression and downlink, try it in the sandbox) without giving its answer, and the bridge to chapter 13.


**S · Title and the guiding question**

- `S0` (silent, 1.0 s). topicTitle('Chapter 12 · Summary' / 'פרק 12 · סיכום', 'From detector to file' / 'מהגלאי לקובץ', 'How does an image become numbers, and how do you make it smaller?' / 'איך תמונה הופכת למספרים, ואיך מקטינים אותה?').
- `s1` (hold 0.5 s) «כל הפרק בסיפור אחד: איך תמונה הופכת למספרים, ואיך מקטינים אותה?»
  - EN: "The whole chapter in one story: how does an image become numbers, and how do you make it smaller?"
  - A strip of five stations in reading order (kit: `chainStrip`): detector, number, image, clean, file. **@למספרים / numbers:** 'numbers' lights the first half; **@מקטינים / smaller:** 'smaller' lights the file end.
- `a1` «התשובה לחצי הראשון: תמונה היא טבלה של מספרים, וכל מה שעשינו בפרק הוא חשבון על המספרים האלה.»
  - EN: "The answer to the first half: an image is a table of numbers, and everything we did in this chapter is arithmetic on them."
  - **@טבלה / table:** a table of numbers fills station 'number' / 'מספר'. **@חשבון / arithmetic:** the chip 'arithmetic on the numbers' / 'חשבון על המספרים'.

**A · From measurement to number**

- `T1` (silent, 0.6 s). The strip shrinks to the top; station 1 opens below.
- `a2` «כל פיקסל הוא מדידה של אור: 0 שחור, 255 לבן. n ביטים נותנים 2 בחזקת n רמות, ולווייני תצפית שומרים 12 עד 14 ביטים, כדי למדוד ולא כדי להראות.»
  - EN: "Each pixel measures light: zero is black, two fifty-five white. n bits give two to the n levels, and observation satellites keep twelve to fourteen bits, to measure, not to show."
  - **@אפס / zero:** a pixel with '0 black' / '0 שחור', '255 white' / '255 לבן'. **@ביטים / bits:** the 2^n ruler. **@שנים / twelve:** '12 to 14 bits: to measure' / '12 עד 14 ביט: כדי למדוד'.
- `a3` (hold 0.4 s) «פיקסל צבעוני הוא שלושה מספרים של אור, ולכן 0, 0, 0 הוא שחור. ולוויין מודד עוד ערוצים, גם כאלה שהעין לא רואה.»
  - EN: "A color pixel is three numbers of light, so zero, zero, zero is black. And a satellite measures more bands, even ones the eye can't see."
  - **@שלושה / three:** an RGB pixel as three lamps, (0,0,0) black. **@ערוצים / bands:** a band stack with the near-infrared slice in C.e.

**B · From numbers to an image the eye understands**

- `T2` (silent, 0.6 s). Station 2 ('image' / 'תמונה') opens.
- `b1` «ההיסטוגרמה סופרת את המספרים, ומראה למה תמונה נראית אפורה ושטוחה. מתיחה והשוואת היסטוגרמה מחזירות ניגודיות, אבל לא מוסיפות אף גוון.»
  - EN: "The histogram counts the numbers and shows why an image looks grey and flat. A stretch and equalization bring back contrast, but add no new shade."
  - **@ההיסטוגרמה / histogram:** a narrow histogram; **@מתיחה / stretch:** stretched and equalized; **@גוון / shade:** a shade counter that never rises: 'no new shade' / 'אין גוון חדש'.
- `b2` «ומה שנחתך אבד. לכן משפרים כדי להציג, ומודדים על המספרים המקוריים.»
  - EN: "What's clipped is lost. So enhance to display, and measure on the original numbers."
  - **@שנחתך / clipped:** a clipped bar: 'lost' / 'אבד'. **@ומודדים / measure:** the eye-against-ruler pair: 'display' / 'להציג', 'measure on the original' / 'למדוד על המקור'.
- `b3` «רעש מתקנים מהשכנים: ממוצע לרעש גאוסי, חציון למלח ופלפל, בחלון הקטן שמספיק.»
  - EN: "Noise is fixed from the neighbors: the mean for Gaussian noise, the median for salt and pepper, in the smallest window that's enough."
  - Station 'clean' / 'ניקוי'. **@מהשכנים / neighbors:** a 3 × 3 window over noisy neighbors. **@חציון / median:** 'mean: Gaussian' / 'ממוצע: גאוסי', 'median: salt and pepper' / 'חציון: מלח ופלפל'.
- `b4` (hold 0.4 s) «וחידוד מחדד קצוות, עם הילות ורעש, אבל לא מוסיף אף פרט שלא נקלט.»
  - EN: "And sharpening makes edges steeper, with halos and noise, but never adds a detail that wasn't captured."
  - **@וחידוד / sharpening:** a halo profile, 'sharpening' / 'חידוד'. **@פרט / detail:** a blurred plate that stays blurred: 'no new detail' / 'אין פרט חדש'.

**C · Making it smaller**

- `T3` (silent, 0.6 s). Station 'file' / 'קובץ' opens.
- `c1` «החצי השני של השאלה: איך מקטינים. גם תמונה נקייה גדולה מדי: לוויין אוסף יותר ממה שהוא יכול להוריד.»
  - EN: "The second half of the question: how to make it smaller. Even a clean image is too big: a satellite collects more than it can send down."
  - **@השני / second:** 'the second half' / 'החצי השני'. **@לוויין / satellite:** the satellite bucket too big for its pipe.
- `c2` «דחיסה משמרת כותבת את אותם מספרים בפחות ביטים: RLE ו-LZ77 מנצלים חזרות, וחיזוי מנצל שכנים דומים. אבל הרעש אקראי, ולכן היא נעצרת בערך בפי 1.5 עד 3.»
  - EN: "Lossless compression writes the same numbers in fewer bits: RLE and L-Z seventy-seven use repeats, prediction uses similar neighbors. But noise is random, so it stops at about one and a half to three times."
  - **@משמרת / Lossless:** lossless tokens: RLE runs, an LZ77 pointer. **@וחיזוי / prediction:** a difference peak. **@הרעש / noise:** the ratio ruler stops at '1.5 to 3' under a noise cloud.
- `c3` «דחיסה מאבדת מוותרת על צבע מפורט ועל המקדמים הגבוהים של כל בלוק. ה-DCT רק כתבה את הבלוק אחרת, והכימוי מחק. כך JPEG מגיע לפי 10 ויותר.»
  - EN: "Lossy compression gives up detailed color and the high coefficients of each block. The DCT only rewrote the block; quantization erased. That's how JPEG reaches ten times and more."
  - **@מאבדת / Lossy:** lossy: coarse color and an 8 × 8 grid with its high coefficients zeroed. **@והכימוי / quantization:** 'DCT rewrites, quantization erases' / 'DCT כותבת מחדש, הכימוי מוחק'. **@ג׳ייפג / JPEG:** 'JPEG × 10'.
- `c4` (hold 0.5 s) «ועל הלוויין הדחיסה היא לא קישוט אלא חלק מתקציב: Sentinel-2 מייצר 1.3 גיגה-ביט בשנייה, ובלי דחיסה הנתונים פשוט לא נכנסים לזמן הקשר.»
  - EN: "And on the satellite, compression isn't decoration but part of the budget: Sentinel two makes one point three billion bits a second, and without compression the data simply doesn't fit the contact time."
  - **@מתקציב / budget:** the downlink pipe as part of a budget card. **@סנטינל / Sentinel:** '1.3 Gbit/s' at the pipe's mouth. **@הקשר / contact:** without compression the bar overflows the contact arc. Poster frame at 0.9: the whole strip lit, each station with a 'kept / lost' tag.

**D · What may be lost; three things from the chapter**

- `T4` (silent, 0.6 s). Two readers appear in front of one image: an eye and a calculator.
- `d1` «אז מה מותר לאבד? זה תלוי במי שיקרא את התמונה. לעין מספיק שהתמונה תיראה אותו דבר.»
  - EN: "So what may be lost? It depends on who reads the image. For the eye, it's enough that it looks the same."
  - **@לאבד / lost:** 'what may be lost?' / 'מה מותר לאבד?'. **@לעין / eye:** the eye: 'looks the same' / 'נראה אותו דבר'.
- `d2` (hold 0.5 s) «למדידה צריך שהשגיאה תהיה קטנה מהרעש שהחיישן ממילא מוסיף.»
  - EN: "For measurement, the error must be smaller than the noise the sensor adds anyway."
  - **@למדידה / measurement:** the calculator: 'error below the sensor noise' / 'שגיאה קטנה מרעש החיישן'. **@מהרעש / noise:** a noise band drawn around a value, the error inside it.
- `d3` «שלושה דברים מכל הפרק. אחד: תמונה היא מספרים, וכל שלב הוא חשבון עליהם.»
  - EN: "Three things from the whole chapter. One: an image is numbers, and every step is arithmetic on them."
  - takeaways('Three things from the whole chapter' / 'שלושה דברים מכל הפרק'): **@אחד / One:** item 1 with a mini table of numbers.
- `d4` «שניים: שיפור וניקוי משנים את המספרים בשביל העין, ומודדים על המקוריים.»
  - EN: "Two: enhancing and cleaning change the numbers for the eye; you measure on the originals."
  - **@שניים / Two:** item 2 with the mini eye-against-ruler.
- `d5` (hold 0.5 s) «שלושה: דחיסה היא החלטה על מי שיקרא את התמונה, עין או חישוב.»
  - EN: "Three: compression is a decision about who reads the image, an eye or a calculation."
  - **@שלושה / Three:** item 3 with the two mini readers.

**E · Your turn**

- `T5` (silent, 0.6 s). Cross-fade to the task card.
- `e1` «ועכשיו תורכם. לוויין צילום אזרחי דמוי Sentinel-2, שהמשתמשים שלו מחשבים מדד צמחייה. תחנת קרקע אחת ליד הקוטב, כ-10 דקות קשר בהקפה, ותחנה שנייה שאפשר לשכור.»
  - EN: "Now it's your turn. A civilian imaging satellite like Sentinel two; its users compute a vegetation index; one ground station near the pole, about ten minutes of contact per orbit, and a second station you can rent."
  - **@תורכם / turn:** 'Your turn' / 'תורכם'. A civilian satellite like Sentinel-2. **@צמחייה / vegetation:** a vegetation-index icon for the users. **@עשר / ten:** one ground station near the pole with a '10 min' / '10 דקות' contact arc. **@שנייה / second:** a second station with a rent tag.
- `e2` (hold 0.5 s) «כתבו לו תוכנית: איזו דחיסה, באיזה יחס, כמה דקות קשר, ועל מה אתם מוותרים. ואז נסו אותה בארגז החול.»
  - EN: "Write it a plan: which compression, at what ratio, how many minutes of contact, and what you give up. Then try it in the sandbox."
  - **@תוכנית / plan:** a plan card with four blanks: 'compression' / 'דחיסה', 'ratio' / 'יחס', 'contact minutes' / 'דקות קשר', 'what you give up' / 'על מה מוותרים'. **@החול / sandbox:** a 'sandbox' / 'ארגז חול' button. No answer is shown.

**F · The next chapter**

- `T6` (silent, 0.6 s). Cross-fade: a request card on the ground, the satellite, and a screen.
- `f1` «ונשארה שאלה אחת: מי ביקש את התמונה הזאת מלכתחילה, ומה קורה בין הבקשה לצילום לבין התמונה על המסך?»
  - EN: "And one question is left: who asked for this picture in the first place, and what happens between the request and the image on the screen?"
  - **@ביקש / asked:** a request card travels up to the satellite. **@המסך / screen:** an image arrives on a screen; a question mark between them.
- `f2` (hold 1.6 s) «זה הפרק הבא: תחנת הקרקע ושרשרת המשימה.»
  - EN: "That's the next chapter: the ground station and the mission chain."
  - nextUp('Next chapter' / 'הפרק הבא', 'The ground station and the mission chain' / 'תחנת הקרקע ושרשרת המשימה'): **@תחנת / ground:** a ground dish and a chain of five links.
- `END` (silent, 0.8 s). Black.

## Pronunciation list for a test recording

The seven scripts send 252 words to the Hebrew voice with niqqud (in `say` only, never in the caption): 109
different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading.
Before the real takes, record the test text below once with the chosen voice and listen for every word of the table;
a word the voice still gets wrong needs a different spelling in `say` (the caption does not change). Forms that
chapters 1 to 5 already used (הַקָּפָה, אִם, אֶל, שְׁנֵי, גָּדֵל, מִסְפָּר and their relatives) have the same readings as there.

| Word in `say` | Intended reading | Why it is vocalized | Uses |
|---|---|---|---|
| אִי | i | the letter E, read as its English name | 1: t4.b1 |
| אִם | im | homograph: im (if) vs em (a mother) | 2: t2.e3, t4.b4 |
| אֵיי | ei | the letter a (or A), read as its English name | 5: t2.c1, t2.c2, t2.c2, t2.f2 ... |
| אֶל | el | homograph: el (to) vs al (do not) | 3: t1.b2, t4.c1, t4.c5 |
| אֶן | en | the letter n, read as its English name | 6: t1.b2, t1.f2, t1.f2, t4.c5 ... |
| אֶס | es | the letter S, read as its English name | 1: t1.e1 |
| אֶף | ef | the letter f, read as its English name | 2: t3.d3, t3.d3 |
| אֶף-בָּר | ef-bar | the symbol f-bar, read as English letter names | 2: t3.d3, t3.d3 |
| אֶקְס | ex | the letter X, read as its English name (X band) | 1: t5.d1 |
| אָבַד | avad | homograph: avad (was lost) vs oved (loses) | 2: t2.b5, summary.b2 |
| אוֹפְּטִיקָה | optika | loanword (optics) | 1: t3.d1 |
| בְּג׳ייפֶּג | be-jeipeg | acronym JPEG, read as one word | 1: t5.f2 |
| בְּלַנְדְסַט | be-landsat | proper name Landsat | 1: t5.e3 |
| בְּמִסְפָּר | be-mispar | homograph: mispar (a number) vs mesaper (tells) | 1: t5.c1 |
| בְּסֵפֶר | be-sefer | homograph: be-sefer (in the book) vs be-sapar | 1: t1.c4 |
| בְּסֶנְטִינֶל | be-sentinel | proper name Sentinel | 2: t1.d2, t5.d4 |
| בִּי | bi | the letter b (or B), read as its English name | 5: t2.c1, t2.c2, t2.c2, t2.f2 ... |
| בִּשְׁנֵי | bi-shnei | homograph: bi-shnei (in two of) vs be-sheni (on Monday) | 1: t2.a4 |
| בַּגָּאוּסִי | ba-ga'usi | loanword (Gaussian, after Gauss) | 1: t3.a4 |
| בַּהִיסְטוֹגְרַמָּה | ba-histogramma | loanword (histogram) | 1: t2.b1 |
| בַּכִּימּוּי | ba-kimui | technical term: kimui (quantization) | 1: t5.f2 |
| בַּמְּקַדְּמִים | ba-mekadmim | homograph: ba-mekadmim (in the coefficients) vs mukdamim (early) | 1: t5.b3 |
| בַּמִּסְפָּרִים | ba-misparim | homograph: ba-misparim (in the numbers) vs mesaprim (tell) | 1: t3.d7 |
| גִ׳י | ji | the letter g, read as its English name | 2: t3.d3, t4.c5 |
| גַּרְעִין | gar'in | technical term: gar'in (kernel) | 1: t3.b2 |
| גָּאוּסִי | ga'usi | technical loanword (Gaussian) | 5: t3.a2, t3.c3, t3.f1, t3.f2 ... |
| גָּדֵל | gadel | homograph: gadel (grows) vs gadal (grew) | 2: t2.c3, t4.b3 |
| ג׳ייפֶּג | jeipeg | acronym JPEG, read as one word | 7: t4.b4, t4.f4, t5.a3, t5.b1 ... |
| דִּי | di | the letter D, read as its English name | 1: t4.b1 |
| דִּיפְלֵייט | diflet | name of a method: DEFLATE | 1: t4.c5 |
| דּוּגְמָאוֹת | dugmaot | technical sense: dugmaot (patterns) | 1: t5.b1 |
| דּוּגְמָה | dugma | homograph: dugma (a pattern, an example) vs dagam (he sampled) | 3: t3.b4, t4.c1, t5.b2 |
| הִיסְטוֹגְרַמָּה | histograma | loanword (histogram) | 6: t2.s1, t2.a1, t2.a5, t2.d2 ... |
| הַדּוּגְמָה | ha-dugma | homograph: dugma (a pattern) vs dagam (he sampled) | 1: t4.b1 |
| הַהִיסְטוֹגְרַמָּה | ha-histograma | loanword (histogram) | 4: t2.a5, t2.d2, t2.f1, summary.b1 |
| הַחֶצְיוֹן | ha-chetsyon | technical term: chetsyon (median) | 2: t3.b6, t3.c2 |
| הַמְּפַעְנֵחַ | ha-mefa'ane'ach | technical term: ha-mefa'ane'ach (the decoder) | 1: t4.d1 |
| הַמְּקַדְּמִים | ha-mekadmim | homograph: ha-mekadmim (the coefficients) vs mukdamim (early) | 2: t5.f2, summary.c3 |
| הַמְּקוֹדֵד | ha-mekoded | homograph: ha-mekoded (the encoder) vs ha-mekudad (the encoded) | 1: t4.c2 |
| הַמִּסְפָּרִים | ha-misparim | homograph: ha-misparim (the numbers) vs ha-mesaprim (who tell) | 11: opening.b6, opening.b6, t1.d5, t1.f4 ... |
| הַמִּצְטַבֶּרֶת | ha-mitstaberet | technical term: mitstaberet (cumulative) | 1: t2.d2 |
| הַסִּיבִיּוֹת | ha-sibiyot | technical term: sibiyot (bits, in bit depth) | 1: t1.b4 |
| הַסֵּדֶר | ha-seder | homograph: ha-seder (the order) vs ha-sadar (the typesetter) | 2: t3.f4, t4.c5 |
| הַסֵּפֶר | ha-sefer | homograph: ha-sefer (the book) vs ha-sapar (the barber) | 9: t1.a4, t2.d2, t3.b3, t4.a2 ... |
| הַקְּרִיטֶרְיוֹן | ha-kriteryon | loanword (criterion) | 2: t5.e1, t5.f3 |
| הַקָּפָה | hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 2: t5.d2, summary.e1 |
| הַשְׁוָואַת | hashva'at | construct state: hashva'at (equalization of) | 1: t2.d2 |
| הַשְׁוָואָה | hashva'a | technical term: hashva'a (equalization); bare form also hashave | 1: t2.f2 |
| הַתְמָרַת | hatmarat | technical term: hatmarat (transform of) | 1: t5.d4 |
| הָאֶנְטְרוֹפְּיָה | ha-entropya | loanword (entropy) | 1: t4.d3 |
| הָאַטְמוֹסְפֵרָה | ha-atmosfera | loanword (atmosphere) | 1: t2.b4 |
| הָאוֹבֶךְ | ha-ovech | rare word: ovech (haze) | 1: t2.b3 |
| וְאֶל | ve-el | the letter L, read as its English name (in LZ77) | 2: t4.f2, summary.c2 |
| וְאֶן | ve-en | the letter n, read as its English name | 1: t1.b2 |
| וְגִ׳י | ve-ji | the letter g, read as its English name | 1: t3.d3 |
| וְהַדּוּגְמָה | ve-ha-dugma | homograph: dugma (a pattern) vs dagam (he sampled) | 1: t5.c2 |
| וְהַחֶצְיוֹן | ve-ha-chetsyon | technical term: chetsyon (median) | 3: t3.c3, t3.c4, t3.c4 |
| וְהַכִּימּוּי | ve-ha-kimui | technical term: kimui (quantization) | 1: summary.c3 |
| וְהַשְׁוָואַת | ve-hashva'at | construct state: hashva'at (equalization of) | 1: summary.b1 |
| וְזִיו | ve-ziv | proper name Ziv | 1: t4.c1 |
| וְזִיפּ | ve-zip | loanword (ZIP) | 1: t4.c5 |
| וְלַדּוּגְמָאוֹת | ve-la-dugmaot | technical sense: dugmaot (patterns) | 1: t5.c1 |
| וְלַנְדְסַט | ve-landsat | proper name Landsat | 2: t1.b5, t1.b5 |
| וִי | vi | the letter v, read as its English name | 2: t2.c2, t2.c2 |
| וֶקְטוֹר | vektor | loanword (vector) | 1: t1.c1 |
| וּמִסְפָּר | u-mispar | homograph: u-mispar (and a number) vs u-mesaper (and tells) | 1: t4.b1 |
| זִיפּ | zip | name of a file format: ZIP | 1: t4.c5 |
| זֶד | zed | the letter Z, read as zed (as in LZ77) | 4: t4.c1, t4.c5, t4.f2, summary.c2 |
| חֶצְיוֹן | chetsyon | technical term: chetsyon (median) | 3: t3.c1, t3.f2, summary.b3 |
| חֶצְיוֹנִי | chetsyoni | technical term: chetsyoni (median, adjective) | 2: t3.b3, t3.b3 |
| יְתִירוּת | yetirut | technical term: yetirut (redundancy) | 1: t4.a2 |
| כּוֹזֵב | kozev | rare word: kozev (false, in false color) | 2: t1.d4, t1.d5 |
| כּוּוַּץ | kuvats | homograph: kuvats (was compressed) vs kivets (compressed) | 1: t4.c5 |
| לְאֵיי | le-ei | the letter a, read as its English name | 1: t2.c2 |
| לְמִסְפָּרִים | le-misparim | homograph: le-misparim (into numbers) vs mesaprim (tell) | 2: opening.c1, summary.s1 |
| לְשָׁם | le-sham | homograph: le-sham (to there) vs le-shem (for the sake of) | 1: t1.d4 |
| לֶמְפֶּל | lempel | proper name Lempel | 1: t4.c1 |
| לַנְדְסַט | landsat | proper name Landsat | 1: t4.d5 |
| לַשָּׁלֵם | la-shalem | homograph: la-shalem (to a whole number) vs le-shalem (to pay) | 1: t5.c1 |
| מְאַבֶּדֶת | me'abedet | technical term: me'abedet (lossy, losing) | 8: t4.a4, t5.s1, t5.b4, t5.d4 ... |
| מְזַיֵּיף | mezayef | homograph: mezayef (fakes) vs mezuyaf (fake) | 1: t1.d5 |
| מְקַדְּמִים | mekadmim | homograph: mekadmim (coefficients) vs mukdamim (early) | 2: t5.b2, t5.b3 |
| מְקַדֵּם | mekadem | homograph: mekadem (a coefficient) vs mukdam (early) | 1: t5.c1 |
| מְשַׁמֵּר | meshamer | homograph: meshamer (preserving, lossless) vs meshumar (preserved, canned) | 1: t4.a4 |
| מְשַׁמֶּרֶת | meshameret | homograph: meshameret (lossless, preserving) vs mishmeret (a shift, a guard) | 9: t4.s1, t4.a4, t4.a5, t4.f1 ... |
| מִטֶּרָה | mi-tera | homograph: mi-tera (than a tera-, in terabyte) vs matara (a target) | 1: opening.b5 |
| מִסְפַּר | mispar | construct state: mispar (the number of) vs mesaper (tells) | 8: t1.b1, t1.b2, t1.b2, t1.e1 ... |
| מִסְפָּר | mispar | homograph: mispar (a number) vs mesaper (tells) | 5: opening.a1, t1.a2, t1.b1, t3.a1 ... |
| מִסְפָּרִים | misparim | homograph: misparim (numbers) vs mesaprim (tell) | 19: opening.a3, opening.c2, t1.s1, t1.a3 ... |
| מִשְּׁנֵי | mi-shnei | homograph: mi-shnei (from the two) vs mi-sheni (from the second) | 1: opening.b5 |
| מִשְׁתַּנֶּה | mishtane | gender homograph: mishtane (it changes, masculine) vs mishtana | 1: t3.d6 |
| מֵהַמְּקַדְּמִים | me-ha-mekadmim | homograph: ha-mekadmim (the coefficients) vs mukdamim (early) | 1: t5.c4 |
| מַטְרִיצָה | matritsa | loanword (matrix) | 3: t1.a3, t1.d1, t1.f1 |
| מַטְרִיצוֹת | matritsot | loanword (matrices) | 1: t1.d2 |
| מַסֵּכָה | masecha | homograph: masecha (a mask) vs maskha | 1: t3.d2 |
| סִי | si | the letter C, read as its English name | 1: t4.b1 |
| סִיבִיּוֹת | sibiyot | technical term: sibiyot (bits, in bit depth) | 1: t1.b1 |
| סֵדֶר | seder | homograph: seder (order) vs sider (he arranged) | 3: t4.a2, t4.d4, t4.f1 |
| סֵפֶר | sefer | homograph: sefer (a book) vs sapar (a barber) / safar (he counted) | 1: opening.d2 |
| סֶנְטִינֶל | sentinel | proper name Sentinel | 6: opening.b1, t1.b5, t1.e3, t5.d1 ... |
| עוֹמֶק | omek | homograph: omek (depth) vs amok (deep) | 2: t1.b1, t1.b4 |
| פִּי | pi | the letter P, read as its English name (in PNG) | 1: t4.c5 |
| קֵיי | kei | the letter k, read as its English name | 6: t3.d3, t3.d3, t3.d3, t3.d5 ... |
| קֶשֶׁר | kesher | homograph: kesher (contact, a link) vs kashar (he tied) | 2: opening.b3, t1.e4 |
| רַב-סְפֶּקְטְרָלִית | rav-spektralit | technical loanword (multispectral) | 2: t1.d2, t1.f3 |
| שְׁלֵמָה | shlema | homograph: shlema (whole, feminine) vs Shlomo (a name) | 1: t4.c1 |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 4: t2.c5, t2.f4, t4.c4, t5.a3 |
| שִׁוְויוֹן | shivyon | the course book's term: shivyon (equality, in histogram equality) | 1: t2.d2 |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | 1: t2.b5 |

### Test text (one paragraph, 371 words, about 2:54 at the narration's pace)

It holds every vocalized form of the table, each with the niqqud and in a context like the one in its script, and no
other pointed word. Send it to the voice exactly as written:

> איך תמונה הופכת לְמִסְפָּרִים? לפי הַסֵּפֶר, כמו בכל סֵפֶר לימוד, תמונה היא מַטְרִיצָה, וכל פיקסל בה הוא מִסְפָּר. תמונה רַב-סְפֶּקְטְרָלִית היא ערימה של מַטְרִיצוֹת, ופיקסל צבעוני הוא וֶקְטוֹר של שלושה מִסְפָּרִים. עוֹמֶק הַסִּיבִיּוֹת קובע את מִסְפַּר הרמות: עוד סִיבִיּוֹת, עוד גוונים, וְאֶן ביטים נותנים שתיים בחזקת אֶן רמות. גודל התמונה, אֶס, תלוי גם בהם. בצבע כּוֹזֵב שולחים לְשָׁם את האינפרה-אדום, וזה לא מְזַיֵּיף דבר: שָׁם רק השיוך מִשְׁתַּנֶּה. הַהִיסְטוֹגְרַמָּה סופרת את הַמִּסְפָּרִים. בתמונת הָאוֹבֶךְ הָאַטְמוֹסְפֵרָה דוחסת אותם לגבעה צרה בַּהִיסְטוֹגְרַמָּה, ומים ועצים, בִּשְׁנֵי מקומות רחוקים, נופלים באותן עמודות. בְּסֵפֶר הקורס קוראים לתיקון שִׁוְויוֹן הִיסְטוֹגְרַמָּה, והשם המקובל הוא הַשְׁוָואַת הִיסְטוֹגְרַמָּה, לפי הַהִיסְטוֹגְרַמָּה הַמִּצְטַבֶּרֶת. הַשְׁוָואָה מותחת גם את הרעש, וְהַשְׁוָואַת שני ערוצים שונים מקלקלת מדידה. כאשר וִי הוא הערך הישן, מה שמתחת לְאֵיי הופך לאפס, ומה שבין אֵיי לבין בִּי נמתח. רעש גָּאוּסִי מזיז כל פיקסל קצת: בַּגָּאוּסִי הקו רועד. הכלי הוא חלון, או גַּרְעִין, ומסנן חֶצְיוֹנִי מתאים למלח ופלפל. ממוצע או חֶצְיוֹן? הַחֶצְיוֹן שומר על קצוות, וְהַחֶצְיוֹן של תשעה ערכים הוא החמישי. כל אוֹפְּטִיקָה מטשטשת, ולכן מַסֵּכָה לא חדה מחסרת את אֶף-בָּר מהמקור: גִ׳י שווה אֶף ועוד קֵיי כפול אֶף פחות אֶף-בָּר, וְגִ׳י היא התוצאה. מה שהטשטוש מחק לא נמצא בַּמִּסְפָּרִים. הַדּוּגְמָה של הַסֵּפֶר: אֵיי שתיים, בִּי ארבע, סִי שלוש, דִּי חמש, אִי שתיים. כל אות נכתבת כאות וּמִסְפָּר, ולפעמים הקובץ גָּדֵל. דחיסה מְשַׁמֶּרֶת כותבת את הַסֵּדֶר קצר יותר: בנושא הזה הכול מְשַׁמֵּר, כי יש בנתונים יְתִירוּת, ובלשון הספר, סֵדֶר. בכפר חוזרת דּוּגְמָה שְׁלֵמָה. הַמְּקוֹדֵד כותב שלישייה, הַמְּפַעְנֵחַ מעתיק בחזרה, וכל מצביע פונה אֶל ערך קודם. אר אל אי וְאֶל זֶד שבעים ושבע, של לֶמְפֶּל וְזִיו, הם הבסיס של דִּיפְלֵייט, השיטה של זִיפּ ושל פִּי אֶן גִ׳י, וְזִיפּ על קובץ שכבר כּוּוַּץ כמעט לא חוסך. הָאֶנְטְרוֹפְּיָה של ההפרשים קטנה, אִם הרעש קטן. ג׳ייפֶּג מחלק כל מְקַדֵּם בְּמִסְפָּר מטבלה ומעגל לַשָּׁלֵם. כל בלוק הוא סכום של דּוּגְמָאוֹת קבועות, וְלַדּוּגְמָאוֹת המהירות המחלק גדול, וְהַדּוּגְמָה האחידה באה ראשונה. שישים וארבעה מְקַדְּמִים: הפרטים נמצאים בַּמְּקַדְּמִים הגבוהים, ורוב הַמְּקַדְּמִים מתאפסים. בְּג׳ייפֶּג המידע אָבַד בַּכִּימּוּי, וְהַכִּימּוּי מאפס רבים מֵהַמְּקַדְּמִים. דחיסה מְאַבֶּדֶת, כמו הַתְמָרַת גלים בְּסֶנְטִינֶל שתיים, נבחרת לפי המטרה. סֶנְטִינֶל שתיים משדר בתחום אֶקְס רק בזמן קֶשֶׁר, פעם בכל הַקָּפָה, ועוד שְׁנֵי מִסְפָּרִים שומרים את הצבע. מִשְּׁנֵי הלוויינים יורדים בכל יום יותר מִטֶּרָה בייט וחצי. לַנְדְסַט שמונה וְלַנְדְסַט תשע דוחסים בדחיסה מְשַׁמֶּרֶת, וכמו בְּלַנְדְסַט, הַקְּרִיטֶרְיוֹן הוא רעש החיישן.

### Words left without niqqud on purpose

- The plene spellings `לוותר`, `נוותר` and `מוותרים` (opening b6 and c6, t4 f4, t5 s1, summary e2): a pointed form would
  have to drop a vav of the caption, and the words have one common reading.
- The acronyms read as letter names: `אר אל אי` (RLE), `די סי טי` (DCT), `סי סי אס די אס` (CCSDS). In a run of letter
  names the voice has nothing to guess. The single letters that stand alone are pointed (`אֵיי`, `בִּי`, `סִי`, `דִּי`,
  `אִי` in the book's string, `אֶן`, `קֵיי`, `וִי`, `אֶף`), because alone each is also a Hebrew word (אי, בי, די, וי).
- `פי` as "times" (פי שלושה, פי עשרה): the common reading. Only the letter P of PNG is pointed (`פִּי`).
- `בסדר עולה` (t3 b5), `מטרה` as "purpose" (t5 e4), and the units `ביט`, `ביטים`, `בייט`, `מגה`, `גיגה`, `טרה` (only
  `מִטֶּרָה` of opening b5, "than a tera-", is pointed, against מַטָּרָה). Listen for them in the test recording.
- The number words, as in the scripts of chapters 1 to 5. Twelve bits is `שנים עשר ביטים` (masculine). The multiplier
  takes the masculine count for whole numbers and halves (`פי שלושה`, `פי אחד וחצי`) and the reading of a decimal
  number for decimals (`פי אחת נקודה שבע`, `פי שתיים נקודה תשע`), as people say them.

Words the narration avoids because no spelling makes them safe: `ספר` as a verb (the scripts say `סופרים` and `לספור`,
never the bare form), `מספר` as "tells", `ממוצע` as a verb, and `דגם` (the scripts say `דוגמה`, pointed). Symbols are
spoken as words in `say`: f̄ is `אֶף-בָּר`, 2ⁿ is `שתיים בחזקת אֶן`, LZ77 is `אֶל זֶד שבעים ושבע`, JPEG is `ג׳ייפֶּג`, the
X band is `בתחום אֶקְס`, Sentinel-2 is `סֶנְטִינֶל שתיים`.

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script, in both languages, until the takes exist. For Hebrew expect these, and add the
ones that appear:

- Acronyms and symbols said as letters: `אר אל אי` → RLE, `די סי טי` → DCT, `אל זד שבעים ושבע` → LZ77,
  `סי סי אס די אס` → CCSDS, `ג׳ייפג` → JPEG, `פי אן ג׳י` → PNG, `זיפ` → ZIP, `דיפלייט` → DEFLATE, `אף בר` → f̄,
  `קיי` → k, `אן` → n, `וי` → v, `אקס` → X, `סנטינל שתיים` → Sentinel-2, `לנדסט שמונה` → Landsat 8.
- Numbers said in words and written in digits (`מאתיים חמישים וחמש` → 255; `שבעים וחמש נקודה שש` → 75.6;
  `אלף תשע מאות תשעים ושתיים` → 1992; `תשעה עשר אלף ומאתיים` → 19,200); percentages (`שלושים אחוז` → 30%).
- Loanwords with more than one spelling: `היסטוגרמה`, `גאוסי` / `גאוסיאני`, `אנטרופיה`, `קריטריון`, `אטמוספרה` /
  `אטמוספירה`, `ליניארית` / `לינארית`, `רב-ספקטרלית` / `רב ספקטרלית`, `מגה-בייט` / `מגה בייט`, `טרה-בייט`.
- Several of these are cue words (`היסטוגרמה`, `ג׳ייפג`, `סנטינל`, `גאוסי`, `אנטרופיה`, the letters of the book's
  string), so add the pairs the check reports.

## Doubts and choices for the user

1. **Length.** Every script is inside its word target, and every estimate is under 5:00 in both languages; the English
   is the tighter one (the topic videos reach 4:31 to 4:46). If the recorded English comes out slower than the
   estimate, the rows to cut first are: t1 b5 (Landsat 9's fourteen bits), t2 a5 (the shuffled pixels), t3 d6 (noise
   doubled by sharpening), t4 a5 (no method shrinks every file) and t5 c5 (quality 50 is not half). Each is one idea of
   its topic, so cutting it moves that idea to the page alone.
2. **Takes.** Five takes per topic video and three for the opening and the summary, the same grouping in both
   languages, each a run of consecutive rows. Spread over about 4:35, five takes come to 41 to 66 s in Hebrew, under
   the brief's 60 to 90 s in places; four takes would give 65 to 75 s if a longer breath is better for the chosen voice.
   The opening's first take is short (29 s in Hebrew) because it ends on the cut to the satellite.
3. **The course book, corrected as the chapter does.** Seven rows say that the book says otherwise and give the
   chapter's version: t1 c4 (in the book 0 is white; zero light is black), t2 d2 (the book's "שוויון היסטוגרמה" beside
   the usual "השוואת היסטוגרמה"), t3 b3 (the book's "פילטר חציוני"), t4 a2 (the book's "סדר" for redundancy), t5 b4
   (the book calls the DCT lossy; the loss is in quantization), t5 d5 and e2 (the book's clear-cut advantages and
   "compress for the eye", which hold for viewing, not for measurement). On screen the book's words get the `C.muted`
   gloss 'the course book' / 'ספר הקורס'; a claim that is corrected is struck through (`strike`, `C.d`).
4. **The numbers come from the simulations.** The narration's figures about the landscape (74, 106 to 165, 46 and 36
   shades, 4.3 times, 43 to 16 and under 6, the 26 runs and 10 triples, 6.4 and 4.8 bits, 87 % zeros at quality 50)
   are the chapter's, computed by its simulations on its synthetic image. The kit must reproduce them exactly; if a
   port gives a different number, the picture must be fixed, not the narration.
5. **f̄ in a caption.** The caption of t3 d3 writes f̄ (f with a combining macron, U+0304). If the caption font does not
   place the macron over the f, write `f-bar` in the caption; the symbol on screen is drawn by the formula helper
   either way.
6. **Names.** The narration names only public civilian missions and standards (Sentinel-2, Landsat 8 and 9, CCSDS 122
   and 123, JPEG, ZIP, PNG, DEFLATE, Lempel and Ziv). The summary's task describes "a civilian imaging satellite like
   Sentinel-2" and its users, and never gives the answer, so the sandbox keeps its point.
7. **"ערוץ" means two things.** The chapter uses ערוץ for a spectral band and for the downlink. The narration keeps the
   chapter's words; the English says "band" and "downlink", and the on-screen labels follow the English, so the two
   meanings are never on screen together without a picture (a band slice, a pipe).

## English version

Both languages were written together, row by row: every narrated row has `en` next to `he`, and `cues.en` holds the
same number of cue words as `cues.he`, in the same order. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. The
English is recorded first (Microsoft neural voice en-US-AndrewNeural, through Edge read-aloud) over Hebrew captions,
and uses American spelling ("color", "neighbor", "license plate"), as the voice is American.

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | Hebrew words | English estimate | Hebrew estimate | Ratio (time) | Ratio (words) |
|---|---|---|---|---|---|---|
| `ch12_opening` | 373 | 261 | 2:53 | 2:22 | 1.22 | 1.43 |
| `ch12_t1` | 624 | 534 | 4:44 | 4:37 | 1.03 | 1.17 |
| `ch12_t2` | 629 | 534 | 4:46 | 4:36 | 1.03 | 1.18 |
| `ch12_t3` | 631 | 527 | 4:45 | 4:31 | 1.05 | 1.20 |
| `ch12_t4` | 602 | 534 | 4:31 | 4:33 | 0.99 | 1.13 |
| `ch12_t5` | 613 | 539 | 4:38 | 4:37 | 1.00 | 1.14 |
| `ch12_summary` | 487 | 376 | 3:43 | 3:19 | 1.13 | 1.30 |

The English runs 1.13 to 1.43 times the Hebrew in words and 0.99 to 1.22 times in estimated time
(the opening and the summary have the highest ratios: their Hebrew is short and plain). It was written tight
on purpose: contractions ("doesn't", "can't", "won't"), and the short spoken forms of three-digit values ("two
fifty-five", "one sixty-five", "one seventy-three", "two eighty-eight"), as engineers say pixel values. No row and no
fact of the Hebrew is missing from the English.

### Titles and fixed phrases

| Hebrew | English |
|---|---|
| סרטון פתיחה: מה לוויין באמת שולח? | Opening video: what does a satellite really send? |
| סיכום נושא 1: תמונה היא טבלה של מספרים | Topic 1 summary: an image is a table of numbers |
| סיכום נושא 2: היסטוגרמה וניגודיות | Topic 2 summary: the histogram and contrast |
| סיכום נושא 3: רעש, סינון וחידוד | Topic 3 summary: noise, filtering and sharpening |
| סיכום נושא 4: דחיסה משמרת | Topic 4 summary: lossless compression |
| סיכום נושא 5: דחיסה מאבדת ועל הלוויין | Topic 5 summary: lossy compression, and on the satellite |
| סיכום הפרק: מהגלאי לקובץ | Chapter summary: from detector to file |
| נושא 1: ... / נושא 2: ... | Topic one: ... / Topic two: ... |
| שלושה דברים לקחת מהנושא. אחד: ... שניים: ... שלושה: ... | Three things to take away. One: ... Two: ... Three: ... |
| בנושא הבא: ... | Next: ... |
| כל הפרק בסיפור אחד | The whole chapter in one story |
| שלושה דברים מכל הפרק | Three things from the whole chapter |
| משפרים כדי להציג, ומודדים על המספרים המקוריים. | Enhance to display, and measure on the original numbers. |
| ועכשיו תורכם. | Now it's your turn. |
| זה הפרק הבא: תחנת הקרקע ושרשרת המשימה. | That's the next chapter: the ground station and the mission chain. |

The five questions (opening c2 to c6; each is also the question of its topic video, row `s1`):

| # | Hebrew (opening) | English (opening) |
|---|---|---|
| 1 | נענה עליה בחמישה צעדים. הראשון: איך תמונה הופכת לטבלה של מספרים? | We'll answer it in five steps. First: how does an image become a table of numbers? |
| 2 | השני: איך רואים פרטים בתמונה שכל הפיקסלים בה כמעט באותו גוון? | Second: how do you see detail in an image where every pixel is nearly the same shade? |
| 3 | השלישי: איך מנקים תמונה מרעש בלי למחוק את הפרטים? | Third: how do you clean noise out of an image without erasing its detail? |
| 4 | הרביעי: איך מקטינים קובץ ומחזירים אותו בדיוק, ביט אחרי ביט? | Fourth: how do you shrink a file and get it back exactly, bit for bit? |
| 5 | והחמישי: על מה מוותרים כשרוצים להקטין פי עשרה, ומי מחליט? | And fifth: what do you give up to shrink it tenfold, and who decides? |

### Key terms, as the narration says them

On-screen English labels should use the same words.

| Hebrew | English in the narration | Note |
|---|---|---|
| פיקסל, רכיב תמונה | pixel, picture element | t1 a1 names both once |
| גוון, גווני אפור | shade; greyscale | "grey" in the narration, "greyscale" for the image |
| מטריצה, טבלה של מספרים | matrix, a table of numbers |  |
| עומק סיביות; רמות | bit depth; levels | L = 2ⁿ: "two to the power n" (t1 b2), "two to the n" in the takeaways |
| וקטור RGB; נורות | an RGB vector; lamps | the screen's three subpixels are "tiny lamps" |
| ערוץ (של תמונה); תמונה רב-ספקטרלית | band; multispectral image | see doubt 7 above |
| אינפרה-אדום קרוב | near infrared |  |
| צבע אמיתי, צבע כוזב | true color, false color |  |
| היסטוגרמה; ניגודיות; אובך | histogram; contrast; haze |  |
| מתיחה ליניארית; גבול תחתון a, גבול עליון b | linear stretch; lower limit a, upper limit b |  |
| חותכים | clip |  |
| השוואת היסטוגרמה (בספר: שוויון היסטוגרמה) | histogram equalization | English has one term, so t2 d2 says it once |
| ההיסטוגרמה המצטברת | the cumulative histogram |  |
| מדד צמחייה | vegetation index |  |
| רעש גאוסי; מלח ופלפל | Gaussian noise; salt and pepper | "salt-and-pepper noise" as a modifier (t3 a3) |
| חלון, גרעין | window, kernel |  |
| מסנן ממוצע; מסנן חציוני (בספר: פילטר חציוני) | mean filter; median filter |  |
| טשטוש; חידוד; מסכה לא חדה; הילה | blur; sharpening; unsharp masking; halo |  |
| דחיסה משמרת; דחיסה מאבדת; כמעט משמרת | lossless compression; lossy compression; near-lossless |  |
| יתירות (בספר: סדר) | redundancy ("order", in the course book's words) |  |
| יחס דחיסה | compression ratio |  |
| קידוד אורך רצף | run-length encoding, R-L-E | spelled with hyphens so the voice reads letters |
| שלישייה; המקודד; המפענח | triple; the encoder; the decoder |  |
| חיזוי; הפרש | predict, prediction; difference |  |
| אנטרופיה | entropy | "the average bits per number when common values get short codes" |
| דגימת צבע מופחתת | chroma subsampling |  |
| בהירות (Y) | brightness, Y |  |
| דוגמה, דוגמאות (של DCT); מקדם, מקדמים | pattern(s); coefficient(s) |  |
| כימוי, מכמת | quantization, quantizes |  |
| איכות | quality | "quality fifty" |
| התמרת גלים | a wavelet method |  |
| קריטריון | criterion |  |
| ערוץ ההורדה; ערוץ הרדיו; קשר | the downlink; the radio link; contact |  |
| הקפה | orbit | "per orbit" |
| ארגז החול | the sandbox |  |

### Rows where the English needed a different emphasis

- **t1 s1.** The Hebrew names the topic page ("ייצוג תמונה במחשב") before the question; the English goes straight to
  the question, which already says it.
- **t2 s1.** "The histogram and contrast enhancement" says the page title (היסטוגרמה ושיפור ניגודיות).
- **t2 d2 and t3 b3.** The Hebrew gives the course book's term beside the chapter's; English has one term for each
  ("histogram equalization", "median filter"), so it says it once.
- **t3 d3.** The formula is read out: "g equals f plus k times, f minus f bar"; the caption shows it.
- **t4 c1, c5; summary c2.** "L-Z seventy-seven", and the year "nineteen seventy-seven".
- **t5 a3.** The caption shows the exact weights (0.299, 0.587, 0.114); both narrations round them to thirty, fifty-nine
  and eleven percent.
- **Sentinel-2, Landsat 8.** Written "Sentinel two" and "Landsat eight" for the voice.
- **Takeaway rows** (f1 to f3 of every topic video, d3 to d5 of the summary): the cue is on "One", "Two", "Three", as the
  Hebrew cue is on אחד, שניים, שלושה.

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers in digits: 255, 19,200, 75.6, 4.3, 1.37, 1.44, 2.31, 1992, 1977, percentages; "two fifty-five" → 255,
  "one sixty-five" → 165, "two eighty-eight" → 288.
- Letters: "R-L-E" → RLE, "D-C-T" → DCT, "L-Z seventy-seven" → LZ77, "C-C-S-D-S" → CCSDS, "f bar" → f̄,
  "Sentinel two" → Sentinel-2, "Landsat eight" → Landsat 8, "X-band" / "X band".
- Hyphens: "salt-and-pepper", "near-lossless", "four-by-four", "eight-by-eight", "three-by-three" / "three by three",
  "run-length". Several of these are cue words, so add the pairs the check reports.

### Doubts for the English

1. **Short number forms** ("two fifty-five", "one seventy-three") are how people say pixel values; the screen shows the
   digits. If they sound too casual, the full forms add about 3 s per video.
2. **Spelled letters.** "R-L-E", "D-C-T", "L-Z" and "C-C-S-D-S" carry hyphens so that the voice reads letters; if the
   Microsoft voice reads the plain acronyms correctly, the hyphens can go (no change to the timing).
3. **Length.** t2 (4:46) and t3 (4:45) are the longest English estimates; they are the first to check against 5:00 once
   the English is recorded (doubt 1 above lists what to cut).

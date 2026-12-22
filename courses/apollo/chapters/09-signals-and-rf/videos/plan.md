# Chapter 9 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/09-signals-and-rf` (אותות ותקשורת RF). Eight videos, each in two versions on the same
pictures: English narration and Hebrew narration. Per the user's choice of 2026-12-22 the English version is to be
recorded first with the free voice used for the earlier chapters; the Hebrew narration follows later (voice not chosen).
Captions are Hebrew in both versions; the words on screen follow the version's language. Written 2026-12-22. Nothing is
drawn or recorded yet: topics 1 to 4 were scripted first, the opening, topics 5 and 6 and the summary on 2026-12-22.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch09_opening` | `tools/video/ch09_opening_script.py` | `tools/video/docs/ch09_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch09_t1` | `tools/video/ch09_t1_script.py` | `tools/video/docs/ch09_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch09_t2` | `tools/video/ch09_t2_script.py` | `tools/video/docs/ch09_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch09_t3` | `tools/video/ch09_t3_script.py` | `tools/video/docs/ch09_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch09_t4` | `tools/video/ch09_t4_script.py` | `tools/video/docs/ch09_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch09_t5` | `tools/video/ch09_t5_script.py` | `tools/video/docs/ch09_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch09_t6` | `tools/video/ch09_t6_script.py` | `tools/video/docs/ch09_t6.py` | `videos/t6/timeline.en.json`, `videos/t6/timeline.he.json` |
| `ch09_summary` | `tools/video/ch09_summary_script.py` | `tools/video/docs/ch09_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row and at each cue. The docs modules hold the fact log (every number
with its source or computation) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still
points every chapter 9 poster at `s1`/0.9 and should be updated from `POSTER_ROW` when the video is drawn. The chapter's
own fact log is `plan/01-sources.md` (ids f1 to f54); the docs modules cite it as "fact log f..". The pages
`tools/video/ch09_<id>.html` / `.js` and the kit `tools/video/ch09_kit.js` do not exist yet.

## At a glance

| Video | Rows (narrated) | Hebrew `say` words | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|---|
| `ch09_opening` סרטון פתיחה: איך תמונה מהחלל מגיעה למסך? | 23 (18) | 254 | 1,338 / 1,465 | 2:40 / 2:17 | A 45, B 51, C 46 | A 40, B 41, C 38 | `c1` at 0.9 |
| `ch09_t1` סיכום נושא 1: מטען, שדה, מתח וזרם | 35 (29) | 441 | 2,455 / 2,836 | 4:31 / 3:52 | A 47, B 51, C 48, D 67, E 33 | A 44, B 41, C 44, D 52, E 27 | `a5` at 0.95 |
| `ch09_t2` סיכום נושא 2: מאנלוגי לדיגיטלי | 33 (26) | 494 | 2,724 / 2,935 | 4:45 / 4:16 | A 76, B 62, C 41, D 41, E 40 | A 67, B 54, C 39, D 39, E 33 | `b4` at 0.95 |
| `ch09_t3` סיכום נושא 3: רעש, SNR ושגיאות ביטים | 32 (25) | 511 | 2,701 / 2,969 | 4:42 / 4:24 | A 46, B 43, C 41, D 58, E 70 | A 41, B 41, C 43, D 50, E 66 | `d4` at 0.95 |
| `ch09_t4` סיכום נושא 4: מרחב התדר ומסננים | 31 (25) | 497 | 2,622 / 3,018 | 4:44 / 4:16 | A 57, B 46, C 62, D 51, E 45 | A 47, B 44, C 61, D 41, E 41 | `b3` at 0.95 |
| `ch09_t5` סיכום נושא 5: קרוס-קורלציה | 38 (32) | 517 | 2,733 / 2,975 | 4:48 / 4:29 | A 55, B 56, C 53, D 59, E 39 | A 47, B 55, C 54, D 53, E 35 | `a6` at 0.9 |
| `ch09_t6` סיכום נושא 6: הגל האלקטרומגנטי ואפנון | 34 (27) | 530 | 2,823 / 3,251 | 4:47 / 4:34 | A 57, B 48, C 51, D 51, E 55 | A 45, B 51, C 51, D 54, E 49 | `c5` at 0.95 |
| `ch09_summary` סיכום הפרק: מהמדידה לגל ובחזרה | 25 (19) | 374 | 2,026 / 2,203 | 3:45 / 3:15 | A 58, B 60, C 43, D 44 | A 47, B 51, C 41, D 37 | `c1` at 0.9 |

Every video passes `build_timeline.py --estimate` in both languages under 5:00 (0.414 s a word in English, 0.47 s a
word in Hebrew, 0.55 s a row, plus holds and silent beats). The topic videos hold 441 to 530 Hebrew words (target 420 to
540), the opening 254 (target 230 to 330) and the summary 374 (target 330 to 450). Take lengths above are the word
estimate of the narration alone. The chapter 1 videos that were recorded came out about 9 % shorter than their estimate.

## The chapter's visual language

One idea carries the chapter: **a chain of conversions**, from a measurement to a radio wave and back. Wherever the
chain appears (opening, topic 6, summary) it runs from the source on the left to the receiver on the right in both
versions, and every link wears its topic number. Inside a topic, one picture repeats: **a signal against noise**.
The signal is a clean blue line; noise is a gray band or a gray jittering trace; what the receiver decides is green
when right and pink when wrong, as in the chapter's simulations (t3-ber, t5-slide, t6-mod).

Colours, by token name (core.js `C`), the same in all eight videos:

| Meaning | Token |
|---|---|
| The signal: a sine, a voltage trace, the tone line in a spectrum, the electric field E (blue, as on the pages), sent bits | `C.a` (blue) |
| Power and energy: watts, the magnetic field B (orange, as on the pages), heat in a resistor, the "+1" charge glow; the transmitter | `C.b` (orange) |
| Right: a correct decision, a +1 product, the passband, a rate that fits, a sample rate above Nyquist | `C.c` (green) |
| Wrong: a flipped bit, a −1 product, a false frequency, a lobe that spills out of its channel, a lost peak | `C.d` (pink) |
| Codes and templates: the 31-chip template, GPS codes, the shift register, the sync sequence | `C.e` (violet) |
| Noise: the gray band, the flat floor, the jittering trace, the bell | `C.muted` |
| A highlight that must be seen at once (the peak at 57, the threshold crossing, the error readouts) | `C.flare` |
| The learner's own receiver or ground station (the phone, the dish of the product) | `C.you` |
| Cards, tiles, chips and table cells | `C.panel` |

Labels are written below as `'English' / 'עברית'`, exactly as the dictionary should hold them. Symbols and units inside
a formula (F, k, q, r, E, B, V, I, R, P, T, f, λ, c, x, p, s, k, N, d, t, dB, Hz, MHz) and the names GPS, RF, SNR, BER,
AM, FM, PSK, BPSK, QPSK, 8PSK, VHF, UHF, ITU, L, S, C, X, Ku, Ka, FFT, CubeSat and Sentinel-2 stay in Latin letters in
both versions, as in the chapter; outside a formula a unit is a word in Hebrew ('MHz' / 'מגה-הרץ', 'dB' / 'דציבל').
A number with a unit is written per language through one helper. No lone degree sign, comparison sign or arrow
character is set next to Hebrew text: the word is written ("פחות מ-", "פי") or the arrow is drawn.

Mirroring: layouts that follow reading order are mirrored with `X()` in Hebrew (title cards, chips and readouts beside
a picture, tables, side-by-side panels, tile grids, lists of questions, takeaways, next-topic cards). Diagrams and
graphs are not mirrored: time, frequency, shift, distance, signal-to-noise ratio and sample rate grow to the right;
voltage, power, sums and error rate grow upward; waveforms run left to right; bit rows read left to right with the most
significant bit on the left; a template slides left to right; a signal path runs from the transmitter on the left to
the receiver on the right; circuits keep the source on the left as in the chapter's simulations.

Recurring pictures, drawn once in the kit and reused:

- the scope (a framed time graph with a trace): t1 D, t2 A and C, t3 A, t4 A and B, t6 A;
- the spectrum (frequency to the right, a flat gray floor, a blue line or lobe, a shaded window): t4 B and C, t6 D, opening tile 4, summary b4 and b6;
- the bit row (cells of 0 and 1, left to right): t2 B, t3 D, t6 C, opening b3, summary b2 and b3;
- the correlation lanes and plot (template, received row, products, sums): t5 A to C, opening tile 5, summary b5;
- the antenna with a wave leaving it: t1 b5, t6 A, opening tile 6, summary b6 and e4;
- the chain row of links with topic numbers: opening b3 and b4, t6 E, summary A;
- the error-rate curve (signal-to-noise ratio to the right, error rate down on a log scale): t3 D, t6 c5, summary b3.

## The shared kit: `tools/video/ch09_kit.js`

Loaded after `core.js` and `ch01_kit.js` (and `ch05_kit.js` for the few helpers named below). The videos are pure
functions of time, so the kit carries its own math: copy the pure functions of the chapter's `sims/00-shared.js`
(`window.CH09`, no DOM in them: `rng`, `gauss`, `noise`, `fft`, `spectrum`, `inverse`, `mseq`, `xcorr`, `erfc`, `Q`,
`db`, `undb`, `berBpsk`, `berFsk`, `berOok`, `fmt`, `sig`, `pow10`, `sci`, `hz`, `bps`, `len`) instead of loading the
page's simulations. Noise is always drawn from a seeded `rng`, so every frame of a row shows the same noise.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing (`cue`, `at`,
  `pop`, `fade`), and the primitives `dot`, `circle`, `line`, `partLine`, `arrow`, `text`, `chip`, `pad`, `dim`, `rrect`,
  `card`, `kicker`, `earth`, `sat`, `saticon`, `person`, `checkMark`, `crossMark`, the captions.
- `ch01_kit.js`: `topicTitle`, `takeaways`, `nextUp`, `readout`, `numChip`, `formula` / `formulaCard`, `fitLines`,
  `arrowP`, `rightAngle`, `checkLine`.
- `ch05_kit.js`: `ltr` (a Latin or number run inside Hebrew), `term` (a new term with its English name), `bigFormula`,
  `plotBox`, `countTo`, `iconChip`, `curveArrow`, `pow10`, `tagPad`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Used in | Port from (file, function) |
|---|---|---|---|
| `num(v, unit, lang)` | a number with its unit per language ('1,575.42 MHz' / '1,575.42 מגה-הרץ'), grouping commas, a minus as a word where Hebrew needs it | all | `sims/00-shared.js` `fmt`, `sig`, `hz`, `bps`, `len`, `sci` |
| `scope(x, y, w, h, fn, opts)` | a framed time graph with a faint grid and a trace drawn by a function of time; optional brackets (amplitude, period) | t1 D, t2 A and C, t3 A, t4 A and B, t6 A | `sims/topic-01.js` `t1-scope` (`view`, `peak1`); `00-shared.js` `axes`, `frame`, `ticks`, `curve` |
| `noiseTrace(seed, sigma, n)` | a seeded gray noise trace or band | t3, t4, t5, opening a2 | `00-shared.js` `rng`, `gauss`, `noise` |
| `charges(...)` / `fieldGrid(...)` | charged balls with plus and minus glyphs, force arrows, a grid of field arrows, sums tip to tail | t1 A and B, t6 a1 | `sims/topic-01.js` `coulomb`, `field`, `fieldScene`, `lineEnd` |
| `circuit(kind, ...)` | a closed loop with a battery on the left and a resistor or lamp; the RC low-pass; meters | t1 C, t4 D | `sims/topic-01.js` `loopPt`, `t1-ohm`; `sims/topic-04.js` `rcScene` |
| `bitRow(bits, x, y, cell, opts)` | a row of bit cells read left to right, with optional weights, flips and colours | t2 B, t3 D, t6 C, opening b3, summary | `sims/topic-02.js` `bin`, `ascii` |
| `sampler(fn, rate, levels)` | sample dots on a wave, the rebuilt curve, a false slow sine; level lines and a staircase with its error band | t2 C and D, summary b2 | `sims/topic-02.js` `sampleScene`, `alias`, `quant`, `quantScene` |
| `dbRuler(...)` | ratios above, decibels below, the zero-counting arrows | t3 C | `sims/topic-03.js` `dbRuler`, `ratioWords` |
| `berCurve(kinds, dots)` | the error rate against the signal-to-noise ratio on a log axis, one curve per method, dots with readouts | t3 D, t6 c4 and c5, summary b3 | `00-shared.js` `berBpsk`, `berFsk`, `berOok`, `Q` |
| `bell(sigma, threshold)` | a bell histogram with a shaded tail beyond a threshold | t3 a4 and d5 | `00-shared.js` `gauss`; `sims/topic-03.js` `sd`, `monte` |
| `relayChain(kind, hops)` | a chain of relays left to right, analog or digital, with the wave after each hop | t3 E | `sims/topic-03.js` `relayX`, `t3-relay` |
| `spectrum(x, y, w, h, opts)` | a spectrum with a flat floor, lines or lobes, a shaded passband or channel, a band window | t4 B and C, t6 D, opening tile 4, summary b4 and b6 | `sims/topic-04.js` `specData`, `floorDb`, `bandpass`, `ideal`, `edge`; `00-shared.js` `fft`, `spectrum` |
| `sinesBars(...)` | a sum trace on top and one bar per sine below, building a square wave | t4 A | `sims/topic-04.js` `sum`, `t4-sines` |
| `corrLanes(tpl, rx, shift)` | the template lane, the received lane, the products in green and pink, the running sum | t5 A, summary b5, opening tile 5 | `sims/topic-05.js` `lane`, `slide`, `place`, `copyHandle`; `00-shared.js` `mseq` |
| `corrPlot(values, band)` | a correlation against shift, in noise units, with the gray band where noise almost always lies | t5 B and C | `sims/topic-05.js` `band`, `steps`, `t5-buried`, `t5-codes`; `00-shared.js` `xcorr` |
| `shiftRegister(n)` | a row of memory cells with a feedback adder, bits stepping out | t5 c4 | `sims/topic-05.js` `lfsr` |
| `travelLine(periods)` | a satellite on the left, a receiver on the right, code periods stacked along the line, a time mark | t5 D | new (numbers from topic 5, "זמן הגעה") |
| `emWave(t, f, opts)` | E (blue) and B (orange) at right angles along the travel line, from a dipole on the left | t6 A and b1 | `sims/topic-06.js` `waveScene`, `wave`, `lambda` |
| `bandRuler(pins)` | the frequency ruler from 3 MHz to 100 GHz (log, low on the left) with band spans, letters and pins | t6 b3 to b5 | `sims/topic-06.js` `t6-bands` (`data`, `block`) |
| `modRows(bits, kinds, snr)` | eight bits and one row per method (AM, FM, PSK), the received wave with noise, the receiver sum per bit | t6 C, opening tile 6 | `sims/topic-06.js` `modRun`, `t6-mod` |
| `lobe(rate, kind, channel)` | a PSK spectrum (rectangular or shaped) around the carrier inside a shaded channel | t6 D, summary b6 | `sims/topic-06.js` `sinc2`, `rcos`, `Rs`, `rate`, `t6-bw` |
| `constellation(n)` | n phase points on a circle (2, 4, 8), crowded when n grows | t6 d3 and d4 | new |
| `chainRow(links, lit)` | the chain of links left to right, each with a glyph and its topic number, lighting in turn | opening b3 and b4, t6 E, summary A | new (the list in topic 6, "השרשרת המלאה") |
| `balance(left, right)` | a small balance scale with two labelled pans | t6 e3, summary c1 | new |
| `topicTile(n, glyph)` | a numbered topic tile with a glyph, lighting when named | opening C | new |

All new helpers take the language from `T` and set every label through `DICT`; graphs never call `X()`.

## The videos, row by row

Format: the scene heading with its rows; what is drawn and the labels on screen; then each narrated row with its hold
and, for every cue word (English / Hebrew, the same order as in the script), what changes at that word. Rows without
narration: `S0` is the title or opening frame, `T1`, `T2`, ... are the silent beats between scenes (the old picture
fades, the next scene's frame draws in), `END` holds the last frame.

### `ch09_opening` · סרטון פתיחה: איך תמונה מהחלל מגיעה למסך? (Opening: how does a picture from space reach the screen?)

23 rows (18 narrated); Hebrew `say` 254 words, English 343 words; estimated 2:40 in English
and 2:17 in Hebrew; 36 vocalized words (35 forms). Poster: `c1` at 0.9, the two stories side by side: a phone under a GPS satellite with its faint signal below a tall noise band, and an imaging satellite pouring a stream of bits down to a ground dish, under the question "How do you turn information into a radio wave, and back?".

Takes (both languages): A = s1 to b2; B = b3 to c5; C = d1 to d5.

#### Title and hook: a signal weaker than the noise (S0, s1, a1, a2, a3)

Drawn: A dark frame with the Earth's limb and the kicker; no title card. A GPS satellite high above a phone with a height bar (height upward); the signal line thinning on the way down (satellite left-up, phone right-down in both versions); at the phone a tall gray noise band over a faint blue signal line; a stopwatch and a time readout beside it (reading order).

Labels: 'Chapter 9 · Signals and RF communication' / 'פרק 9 · אותות ותקשורת RF'; 'about 20,000 km' / 'כ-20,000 ק״מ'; 'a tenth of a millionth of a billionth of a watt' / 'עשירית של מיליונית של מיליארדית וואט'; 'the receiver's own noise: it is warm' / 'הרעש של המקלט עצמו: הוא חם'; 'tens of times stronger' / 'חזק פי עשרות'; 'within seconds' / 'בתוך שניות'; 'a few tens of billionths of a second' / 'כמה עשרות מיליארדיות שנייה'.

- `s1` (hold 0.3) **twenty / כעשרים**: the satellite above the phone, the height bar reads about 20,000 km.
- `a1` **phone / לטלפון**: the signal line thins down to the phone; **tenth / עשירית**: readout "a tenth of a millionth of a billionth of a watt".
- `a2` **noise / שהרעש**: a tall noise band rises at the phone; **warm / חם**: tag "the receiver's own noise: it is warm"; **tens / עשרות**: bracket "tens of times stronger".
- `a3` (hold 0.5) **seconds / שניות**: a stopwatch "within seconds" and a lock mark; **arrival / ההגעה**: time readout "a few tens of billionths of a second".

#### A · The second story: an image comes down (T1, b1, b2, b3, b4)

Drawn: An imaging satellite crossing over a ground dish under a horizon arc; a thick stream of bits; one pixel zooms out and travels a chain of five chips left to right (light, voltage, number, bits, radio wave); at the station the chain replays right to left (not mirrored: the path keeps its direction).

Labels: 'Sentinel-2' / 'Sentinel-2'; 'ground station' / 'תחנת קרקע'; 'minutes above the horizon' / 'דקות מעל האופק'; 'hundreds of Mb/s' / 'מאות מגה-ביט בשנייה'; 'light' / 'אור'; 'voltage' / 'מתח'; 'number' / 'מספר'; 'bits' / 'ביטים'; 'radio wave' / 'גל רדיו'; 'and all the way back' / 'וכל הדרך בחזרה'.

- `b1` **Sentinel-2 / סנטינל**: an imaging satellite, tag Sentinel-2; **station / תחנת**: a ground dish below it.
- `b2` **horizon / האופק**: the horizon arc "minutes above the horizon"; **hundreds / מאות**: a thick stream "hundreds of Mb/s".
- `b3` **light / אור**: one pixel zooms out: chip "light"; **voltage / למתח**: chip "voltage"; **number / למספר**: chip "number"; **bits / ביטים**: chip "bits"; **radio / רדיו**: chip "radio wave".
- `b4` (hold 0.5) **back / בחזרה**: at the station the chain replays from the wave back to the pixel.

#### B · The question and the map of the six topics (T2, c1, c2, c3, c4, c5)

Drawn: The guiding question in large type over the chain; then six numbered topic tiles in reading order (a 3 × 2 grid, mirrored in Hebrew), each with a glyph, lighting as named.

Labels: 'How do you turn information into a radio wave, and back?' / 'איך הופכים מידע לגל רדיו, ובחזרה?'; '1 · Charge, field, voltage and current' / '1 · מטען, שדה, מתח וזרם'; '2 · Analog and digital' / '2 · אות אנלוגי ואות דיגיטלי'; '3 · Noise and bit errors' / '3 · רעש ושגיאות ביטים'; '4 · The frequency domain' / '4 · מרחב התדר'; '5 · Cross-correlation' / '5 · קרוס-קורלציה'; '6 · The wave and modulation' / '6 · הגל ואפנון'.

- `c1` (hold 0.5) **language / השפה**: tag "the language of that path" over the chain; **question / ושאלה**: the guiding question in large type.
- `c2` **Six / שישה**: six empty tiles; **cable / בכבל**: tile 1 lights: a cable with charges.
- `c3` **numbers / למספרים**: tile 2: a wave stepping into numbers; **noise / הרעש**: tile 3: a noisy trace.
- `c4` **frequencies / תדרים**: tile 4: a spectrum; **clean / לנקות**: a filter window cleans it.
- `c5` (hold 0.5) **weaker / שחלש**: tile 5: a single peak above the noise; **bits / ביטים**: tile 6: an antenna sending bits.

#### C · What we will be able to do, what it takes, where we start (T3, d1, d2, d3, d4, d5, END)

Drawn: The two story thumbnails with check marks; three chapter cards; skill chips; prerequisite tiles; a deep-dive box and a time bar (all reading order); last, a cable with a signal front and the first question.

Labels: 'Chapter 10 · Radar' / 'פרק 10 · מכ״ם'; 'Chapter 11 · Navigation' / 'פרק 11 · ניווט'; 'Chapter 13 · The ground station' / 'פרק 13 · תחנת הקרקע'; 'SNR in dB' / 'SNR בדציבלים'; 'reading a spectrum' / 'קריאת ספקטרום'; 'AM · FM · PSK' / 'AM · FM · PSK'; 'school math' / 'חשבון של בית ספר'; 'from chapter 8: wave, frequency, wavelength, speed of light' / 'מפרק 8: גל, תדירות, אורך גל, מהירות האור'; 'decibels = counting zeros' / 'דציבלים = ספירת אפסים'; 'deep dive: Fourier, correlation (optional)' / 'העמקה: פורייה, קורלציה (רשות)'; 'about 2 h + about 1 h of practice' / 'כשעתיים + כשעה תרגול'; 'What moves inside a cable?' / 'מה זז בתוך כבל?'.

- `d1` **both / שני**: the two story thumbnails get check marks; **radar / המכ״ם**: three chapter cards: radar, navigation, the ground station.
- `d2` **decibels / בדציבלים**: chip "SNR in dB"; **spectrum / ספקטרום**: chip "reading a spectrum"; **compare / ונשווה**: chip "AM · FM · PSK".
- `d3` **school / בית**: tile "school math"; **eight / שמונה**: tile "from chapter 8"; **zeros / באפסים**: tile "decibels = counting zeros".
- `d4` **Fourier / פורייה**: a deep-dive box: Fourier, correlation; **skip / לדלג**: tag "optional"; **two / כשעתיים**: the time bar.
- `d5` (hold 1.6) **moves / זז**: the first question; **cable / כבל**: a cable with a signal front running through it.

### `ch09_t1` · סיכום נושא 1: מטען, שדה, מתח וזרם (Topic 1 summary: charge, field, voltage and current)

35 rows (29 narrated); Hebrew `say` 441 words, English 593 words; estimated 4:31 in English
and 3:52 in Hebrew; 99 vocalized words (61 forms). Poster: `a5` at 0.95, the two charged balls on the ruler at 20 cm with their force arrows, and the force-distance curve with the dots at 10 cm (0.9 N) and 20 cm (0.22 N, "a quarter").

Takes (both languages): A = s1 to a6; B = b1 to b5; C = c1 to c6; D = d1 to d7; E = e1 to e4.

#### Title (S0, s1)

Drawn: Kicker, title and the guiding question over a faint cable with charges inside.

Labels: 'Chapter 9 · Topic 1 · Summary' / 'פרק 9 · נושא 1 · סיכום'; 'Charge, field, voltage and current' / 'מטען, שדה, מתח וזרם'; 'What moves inside a cable when a signal passes through it?' / 'מה זז בתוך כבל כשעובר בו אות?'.

- `s1` (hold 0.3) **cable / כבל**: the question card lands under the title.

#### A · Charge and Coulomb's law (a1, a2, a3, a4, a5, a6)

Drawn: A schematic atom; pairs of charges with force arrows; the formula card; two balls on a ruler (not mirrored, distance to the right) above a force-distance graph with dots at 10, 20 and 30 cm.

Labels: 'positive' / 'חיובי'; 'negative' / 'שלילי'; 'repel' / 'דוחים'; 'attract' / 'מושכים'; 'Coulomb's law' / 'חוק קולון'; 'a constant' / 'קבוע'; 'the charges' / 'המטענים'; 'distance squared' / 'המרחק בריבוע'; '0.9 N' / '0.9 ניוטון'; 'the weight of 92 g' / 'המשקל של 92 גרם'; 'a quarter' / 'רבע'; 'a ninth' / 'תשיעית'.

- `a1` **kinds / סוגים**: an atom: nucleus and electron cloud; **positive / חיובי**: protons light orange with a plus; **negative / ושלילי**: electrons light blue with a minus.
- `a2` **repel / דוחים**: two pluses push apart, arrows outward; **attract / מושכים**: a plus and a minus pull together.
- `a3` **Coulomb's / קולון**: formula card F = k·q₁·q₂/r²; **constant / קבוע**: k tagged "a constant"; **charges / המטענים**: q₁ and q₂ tagged "the charges"; **squared / ריבוע**: r² tagged "distance squared".
- `a4` **balls / כדורים**: two balls on the ruler, 1 µC tags; **ten / עשרה**: the gap reads 10 cm; **newtons / ניוטון**: force readout 0.9 N with arrows; first graph dot; **weight / המשקל**: a kitchen scale: the weight of 92 g.
- `a5` **twenty / לעשרים**: the balls slide to 20 cm, the dot follows the curve; **half / לחצי**: a dashed "half" mark is crossed out; **quarter / לרבע**: the dot settles at 0.22 N: "a quarter".
- `a6` (hold 0.5) **ninth / תשיעית**: a third dot at 30 cm: "a ninth"; **square / הריבוע**: r² in the card glows; **double / כפול**: chip "double the distance, a quarter of the force".

#### B · The electric field and superposition (T1, b1, b2, b3, b4, b5)

Drawn: Source charges and a test charge with arrows added tip to tail; a grid of field arrows around one charge; two side-by-side panels (reading order); an antenna with rings leaving it.

Labels: 'superposition' / 'סופרפוזיציה'; 'electric field' / 'שדה חשמלי'; 'F = q·E' / 'F = q·E'; 'strong' / 'חזק'; 'zero' / 'אפס'; 'antenna' / 'אנטנה'; 'speed of light' / 'מהירות האור'; 'radio wave' / 'גל רדיו'.

- `b1` **several / כמה**: two source charges and a test charge; **add / מתחברים**: one arrow from each source, then their sum tip to tail; **superposition / סופרפוזיציה**: the word "superposition".
- `b2` **space / למקום**: the test charge fades, empty space around one charge; **field / השדה**: the term "electric field"; **arrow / חץ**: a grid of arrows fills the space.
- `b3` **times / כפול**: card F = q·E; **away / החוצה**: arrows point out of a plus; **toward / ופנימה**: and into a minus.
- `b4` **same / לאותו**: left panel plus-minus: arrows aligned in the middle; **strong / חזק**: the middle arrows thicken: "strong"; **cancel / מבטלים**: right panel plus-plus: the middle arrows shrink to "zero".
- `b5` (hold 0.5) **moves / שזז**: a charge swings up and down; **antenna / באנטנה**: the rod is tagged "antenna"; **light / האור**: rings leave at "speed of light"; **radio / רדיו**: tag "radio wave".

#### C · Voltage, current and resistance: Ohm's law (T2, c1, c2, c3, c4, c5, c6)

Drawn: A wire with free electrons; a closed loop with the battery on the left (as in the simulation t1-ohm); a three-row table of quantities (reading order); the I-V line; heat over the resistor; the power card.

Labels: 'free electrons' / 'אלקטרונים חופשיים'; 'voltage · V · volt' / 'מתח · V · וולט'; 'current · I · ampere' / 'זרם · I · אמפר'; 'resistance · R · ohm' / 'התנגדות · R · אום'; 'V = I·R' / 'V = I·R'; '9 V' / '9 וולט'; '450 Ω' / '450 אום'; '20 mA' / '20 מיליאמפר'; 'heat' / 'חום'; 'P = V·I' / 'P = V·I'; '0.18 W' / '0.18 וואט'.

- `c1` **free / חופשיים**: a wire with free electrons (blue dots); **pushes / דוחף**: a field arrow pushes them; **circuit / במעגל**: the wire closes into a loop with a battery and a lamp; the dots flow.
- `c2` **Voltage / מתח**: row 1: voltage, V, volt; **Current / זרם**: row 2: current, I, ampere; **Resistance / והתנגדות**: row 3: resistance, R, ohm.
- `c3` (hold 0.3) **Ohm's / אום**: card V = I·R, the name Ohm's law; **voltage / המתח**: V glows; **current / לזרם**: I glows; **resistance / ההתנגדות**: R glows.
- `c4` **battery / סוללה**: the circuit: a 9 V battery; **resistor / ונגד**: a 450 Ω resistor; **over / חלקי**: the division 9 / 450 is written; **twenty / עשרים**: readout 20 mA; the dot on the I-V line.
- `c5` **use / צורך**: two meters before and after the resistor; **out / יוצא**: both read 20 mA: "what goes in comes out"; **energy / אנרגיה**: heat waves rise: "energy".
- `c6` (hold 0.5) **power / ההספק**: card P = V·I; **times / כפול**: V and I multiply; **Here / כאן**: readout 0.18 W.

#### D · A signal: a voltage that changes in time (T3, d1, d2, d3, d4, d5, d6, d7)

Drawn: A scope (time to the right): flat line, microphone trace, clean sine with amplitude, period and phase marked; two scopes side by side; a cable drawn as a tube of electrons beside a water pipe.

Labels: 'signal' / 'אות'; 'amplitude' / 'אמפליטודה'; 'frequency' / 'תדירות'; 'period T = 1/f' / 'זמן מחזור T = 1/f'; 'phase' / 'פאזה'; '440 Hz' / '440 הרץ'; '2.27 ms' / '2.27 אלפיות שנייה'; 'higher' / 'גבוה יותר'; 'louder' / 'חזק יותר'; '200,000 km/s' / '200,000 ק״מ בשנייה'; 'under 1 mm/s' / 'פחות ממילימטר בשנייה'.

- `d1` **constant / קבוע**: the scope shows a flat line; **microphone / במיקרופון**: a microphone; the trace moves with sound; **signal / אות**: tag "signal".
- `d2` **sine / סינוס**: a clean sine replaces the trace; **three / ושלושה**: three number chips appear; **Amplitude / אמפליטודה**: the amplitude bracket, in volts.
- `d3` **Frequency / תדירות**: cycles counted in one second: hertz; **period / זמן**: the period bracket, T = 1/f; **phase / ופאזה**: the start point shifts: phase, in degrees.
- `d4` **A / לה**: tag "the note A, 440 Hz"; **cycle / מחזור**: one cycle bracketed; **thousandths / אלפיות**: readout 2.27 ms.
- `d5` (hold 0.3) **frequency / תדירות**: left scope: double frequency, a higher-note icon; **amplitude / אמפליטודה**: right scope: double amplitude, a louder icon; **different / שונים**: chip "two different things".
- `d6` **signal / האות**: a cable: a bright front races along; **two / במאתיים**: readout 200,000 km/s; **electrons / והאלקטרונים**: electron dots creep: "under 1 mm/s".
- `d7` (hold 0.5) **pipe / צינור**: a full water pipe beside the cable; **change / השינוי**: a pressure front runs through both; **all / כולם**: all the dots nudge at once.

#### E · Three things to take away; the next topic (T4, e1, e2, e3, e4, END)

Drawn: The takeaways list (reading order) with a mini picture per item; then a sine beside a column of whole numbers and the next-topic card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהנושא'; 'Next topic: analog and digital signals' / 'בנושא הבא: אות אנלוגי ואות דיגיטלי'.

- `e1` **One / אחד**: takeaway 1 with mini charges; **square / ריבוע**: a mini 1/r² curve; **fields / ושדות**: mini field arrows adding.
- `e2` **Two / שניים**: takeaway 2 with a mini circuit; **resistance / ההתנגדות**: V = I·R; **power / וההספק**: P = V·I.
- `e3` (hold 0.5) **Three / שלושה**: takeaway 3; **sine / לסינוס**: a mini sine with its three numbers.
- `e4` (hold 1.6) **numbers / מספרים**: a column of whole numbers beside the sine; **Next / הבא**: the next-topic card; **bits / ביטים**: a bit row slides in under the card.

### `ch09_t2` · סיכום נושא 2: מאנלוגי לדיגיטלי (Topic 2 summary: from analog to digital)

33 rows (26 narrated); Hebrew `say` 494 words, English 630 words; estimated 4:45 in English
and 4:16 in Hebrew; 61 vocalized words (35 forms). Poster: `b4` at 0.95, the byte 01000001 as a row of eight bit cells with the three cards under it: the number 65, the letter A, a dark gray pixel, and the word "format".

Takes (both languages): A = s1 to b4; B = c1 to c6; C = d1 to d4; D = e1 to e4; E = f1 to f4.

#### Title (S0, s1)

Drawn: Kicker, title and question over a smooth trace turning into dots.

Labels: 'Chapter 9 · Topic 2 · Summary' / 'פרק 9 · נושא 2 · סיכום'; 'From analog to digital' / 'מאנלוגי לדיגיטלי'; 'How do you turn a measurement into numbers, and back?' / 'איך הופכים מדידה למספרים, ובחזרה?'.

- `s1` (hold 0.3) **numbers / למספרים**: the question card lands under the title.

#### A · Analog and digital (a1, a2, a3)

Drawn: Two panels in reading order: a mercury thermometer with a smooth trace, a digit thermometer with its list of readings; copies of a wave and of a number row.

Labels: 'analog' / 'אנלוגי'; 'digital' / 'דיגיטלי'; 'a list of numbers' / 'רשימה של מספרים'; 'copy' / 'העתק'; 'identical' / 'זהה'.

- `a1` **analog / אנלוגי**: left panel: a smooth trace, tag "analog"; **mercury / הכספית**: a mercury thermometer rises smoothly.
- `a2` **digits / ספרות**: right panel: a digit thermometer; **second / בשנייה**: the digits step once a second, the values listed; **digital / דיגיטלי**: tag "digital": the list.
- `a3` (hold 0.4) **numbers / מספרים**: a row of numbers; **copy / העתק**: copies: the waves grow rough, the number rows stay identical.

#### B · Bits, binary and format (T1, b1, b2, b3, b4)

Drawn: A row of eight bit cells (reads left to right, the most significant bit on the left); a tree of combinations; weights under the cells; three cards for one byte.

Labels: 'bit' / 'ביט'; '0 or 1' / '0 או 1'; '2ⁿ' / '2ⁿ'; 'byte = 8 bits' / 'בייט = 8 ביטים'; '256' / '256'; '41' / '41'; 'the number 65' / 'המספר 65'; 'the letter A' / 'האות A'; 'a dark gray pixel' / 'פיקסל אפור כהה'; 'format' / 'פורמט'.

- `b1` **bits / ביטים**: eight bit cells; **choice / בחירה**: one cell flips: a choice; **zero / אפס**: the two options 0 and 1.
- `b2` **doubles / מכפיל**: a tree doubles with each bit; **power / בחזקת**: the label 2ⁿ; **byte / בייט**: a byte, 8 bits: 256.
- `b3` **twice / שניים**: weights 32 16 8 4 2 1, each twice its right neighbor; **thirty-two / שלושים**: 101001 lit: 32 + 8 + 1; **forty-one / ארבעים**: the sum 41.
- `b4` (hold 0.5) **sixty-five / שישים**: 01000001 and the card "65"; **A / איי**: card "the letter A"; **pixel / פיקסל**: card "a dark gray pixel"; **format / הפורמט**: the word "format".

#### C · Sampling and the Nyquist criterion (T2, c1, c2, c3, c4, c5, c6)

Drawn: A 1,000 Hz tone (time to the right) with sample dots and the rebuilt curve; a filmed wheel; the Nyquist card and a rate ruler (rate to the right).

Labels: 'sampling' / 'דגימה'; 'samples per second' / 'דגימות בשנייה'; '1,000 Hz' / '1,000 הרץ'; '4,000 per second' / '4,000 בשנייה'; '2,200 per second' / '2,200 בשנייה'; '1,100 per second' / '1,100 בשנייה'; '100 Hz' / '100 הרץ'; 'a false frequency' / 'תדר מזויף'; 'aliasing' / 'קיפול'; 'Nyquist criterion' / 'תנאי נייקוויסט'; 'more than twice the highest frequency' / 'יותר מפעמיים התדר הגבוה'.

- `c1` **sampling / דגימה**: a 1,000 Hz tone; sample dots at fixed ticks; **moments / ברגעים**: only the dots remain; **rate / קצב**: a rate ruler "samples per second".
- `c2` **tone / צליל**: the tone alone; **four / בארבעת**: at 4,000 per second the rebuilt curve matches; **twenty-two / באלפיים**: at 2,200 per second it still matches.
- `c3` **eleven / באלף**: at 1,100 per second, the dots; **slow / איטי**: a slow 100 Hz sine runs through them, pink; **never / שלא**: tag "never in the signal".
- `c4` **blur / מטשטשת**: "not a blur"; **false / מזויף**: stamp "a false frequency"; **aliasing / קיפול**: the term "aliasing".
- `c5` **wheel / גלגל**: a spoked wheel; **twenty-five / עשרים**: 25 turns a second; **twenty-four / המצלמה**: a camera, 24 frames a second; **once / פעם**: the wheel seems to turn once a second.
- `c6` (hold 0.5) **Nyquist / נייקוויסט**: the Nyquist card; **twice / מפעמיים**: "more than twice the highest frequency"; **two / מאלפיים**: the ruler: border at 2,000; 4,000 and 2,200 green, 1,100 pink.

#### D · Quantization and its error (T3, d1, d2, d3, d4)

Drawn: Level lines over a smooth signal; coarse and fine staircases with an error band; two mini graphs side by side (reading order).

Labels: 'quantization' / 'כימוי'; '2 bits · 4 levels' / '2 ביטים · 4 רמות'; 'half a step' / 'חצי מדרגה'; '0.25 V' / '0.25 וולט'; '6 bits · 64 levels' / '6 ביטים · 64 רמות'; 'never zero' / 'אף פעם לא אפס'; 'sampling: time' / 'דגימה: הזמן'; 'quantization: value' / 'כימוי: הערך'.

- `d1` **quantization / כימוי**: level lines over the signal; **nearest / הקרובה**: a sample snaps to the nearest line.
- `d2` **four / ארבע**: 2 bits: four levels; **steps / למדרגות**: a coarse staircase; **half / חצי**: an error band of half a step: 0.25 V.
- `d3` **sixty-four / שישים**: 6 bits: 64 levels, a fine staircase; **halves / מחלק**: the error bar halves bit by bit; **never / לא**: tag "never zero".
- `d4` (hold 0.5) **separate / נפרדים**: two mini graphs side by side; **time / הזמן**: vertical lines: sampling cuts time; **value / הערך**: horizontal lines: quantization rounds the value; **decisions / החלטות**: two decision chips: "how often" and "how many bits".

#### E · The four stages, the data rate and reconstruction (T4, e1, e2, e3, e4)

Drawn: Four numbered stages over a speech-like trace with the bits of each sample below; the data-rate formula in words; a phone; a frequency ruler and a filter box before the sampler.

Labels: 'take the signal' / 'לוקחים את האות'; 'cut time' / 'חותכים את הזמן'; 'measure' / 'מודדים'; 'round' / 'מעגלים'; 'data rate = sample rate × bits' / 'קצב נתונים = קצב דגימה × ביטים'; '8,000 × 8 = 64,000 bits per second' / '8,000 × 8 = 64,000 ביטים בשנייה'; 'half the sample rate' / 'חצי מקצב הדגימה'; '3,400 Hz' / '3,400 הרץ'; 'filter' / 'מסנן'.

- `e1` **four / ארבעה**: four numbered stages; **slots / למקטעים**: time cut into equal slots; **measure / מודדים**: a value measured in each slot; **round / ומעגלים**: rounded, the bits below.
- `e2` **data / הנתונים**: the data-rate formula in words; **sample / הדגימה**: sample rate glows; **bits / הביטים**: bits glow.
- `e3` **phone / טלפון**: a phone; **eight / שמונת**: 8,000 × 8; **sixty-four / שישים**: = 64,000 bits per second.
- `e4` (hold 0.5) **back / חזרה**: the bits fold back into a smooth curve; **half / חצי**: the ruler: "half the sample rate", 4,000 Hz; **filtered / מסננים**: a filter box before the sampler; **phone / בטלפון**: the phone band ends at 3,400 Hz.

#### F · Three things to take away; the next topic (T5, f1, f2, f3, f4, END)

Drawn: The takeaways with mini pictures; then a square bit wave that noise creeps onto, and the next-topic card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהנושא'; 'Next topic: noise, SNR and bit errors' / 'בנושא הבא: רעש, SNR ושגיאות ביטים'.

- `f1` **One / אחד**: takeaway 1 with a mini bit row; **numbers / מספרים**: a number chip; **format / והפורמט**: the format cards.
- `f2` **Two / שניים**: takeaway 2 with the two mini graphs; **sampling / דגימה**: sampling; **twice / מפעמיים**: the Nyquist "× 2"; **false / מזויף**: a pink false frequency.
- `f3` (hold 0.5) **Three / שלושה**: takeaway 3; **times / כפול**: rate × bits; **filter / מסננים**: the filter-first chain.
- `f4` (hold 1.6) **bits / ביטים**: a square bit wave; **noise / רעש**: noise creeps onto it; **Next / הבא**: the next-topic card.

### `ch09_t3` · סיכום נושא 3: רעש, SNR ושגיאות ביטים (Topic 3 summary: noise, SNR and bit errors)

32 rows (25 narrated); Hebrew `say` 511 words, English 625 words; estimated 4:42 in English
and 4:24 in Hebrew; 70 vocalized words (46 forms). Poster: `d4` at 0.95, the bit row with its decision threshold and pink error dots, above the steep error-rate curve with the two dots: 7 dB, 1 in 1,300, and 10 dB, 1 in 260,000 ("× 200 fewer errors").

Takes (both languages): A = s1 to a4; B = b1 to b4; C = c1 to c4; D = d1 to d5; E = e1 to f4.

#### Title (S0, s1)

Drawn: Kicker, title and question over a bit row with noise on it.

Labels: 'Chapter 9 · Topic 3 · Summary' / 'פרק 9 · נושא 3 · סיכום'; 'Noise, SNR and bit errors' / 'רעש, SNR ושגיאות ביטים'; 'What does noise do to a signal, and when do the bits start to go wrong?' / 'מה הרעש עושה לאות, ומתי הביטים מתחילים לטעות?'.

- `s1` (hold 0.3) **noise / הרעש**: the question card lands under the title.

#### A · Noise (a1, a2, a3, a4)

Drawn: A transmit-receive chain (transmitter left, receiver right) where noise joins; a wire with jittering electrons; a thermometer and a band window on a frequency ruler; a noise trace with its bell histogram.

Labels: 'noise' / 'רעש'; 'thermal noise' / 'רעש תרמי'; 'resistor · cable · amplifier' / 'נגד · כבל · מגבר'; 'temperature' / 'טמפרטורה'; 'band' / 'פס'; '× 10 band, × 10 noise' / 'פס פי 10, רעש פי 10'; 'bell' / 'פעמון'; 'noise strength' / 'עוצמת הרעש'.

- `a1` **Noise / רעש**: a chain transmitter-receiver; noise joins on the way; **people / אנשים**: a background-chatter icon behind a speaking friend.
- `a2` **conductor / מוליך**: a wire: free electrons jitter; **thermal / תרמי**: tag "thermal noise"; **resistor / נגד**: icons: resistor, cable, amplifier.
- `a3` **temperature / הטמפרטורה**: a thermometer rises, the noise bar grows; **band / הפס**: a band window on the frequency ruler; **ten / עשרה**: the window widens × 10, the noise bar × 10.
- `a4` (hold 0.4) **random / אקראיים**: a random noise trace; **zero / לאפס**: most values near zero; **bell / פעמון**: a bell histogram grows beside it; **width / שהרוחב**: its width bracket: "noise strength".

#### B · Signal-to-noise ratio (T1, b1, b2, b3, b4)

Drawn: The same noise on a small and a tall sine; the SNR fraction; an amplifier box; four chips in reading order.

Labels: 'SNR = P signal / P noise' / 'SNR = P signal / P noise'; '1 V · 0.5 W' / '1 וולט · 0.5 וואט'; '0.3 V · 0.09 W' / '0.3 וולט · 0.09 וואט'; '5.6' / '5.6'; 'amplifier × 10' / 'מגבר פי 10'; 'stronger transmitter' / 'משדר חזק יותר'; 'bigger antenna' / 'אנטנה גדולה יותר'; 'colder receiver' / 'מקלט קר יותר'; 'narrower band' / 'פס צר יותר'.

- `b1` **signal / באות**: the same noise on a small and a tall sine; **ratio / היחס**: the SNR fraction; **divided / חלקי**: "divided by" glows.
- `b2` **sine / לסינוס**: a 1 V sine: 0.5 W; **Noise / לרעש**: noise 0.3 V: 0.09 W; **ratio / היחס**: the ratio 5.6.
- `b3` **amplify / להגביר**: an amplifier box; **together / יחד**: signal and noise both grow × 10; **improve / משתפר**: the ratio chip stays; **adds / מוסיף**: a little extra noise from the amplifier.
- `b4` (hold 0.5) **before / לפני**: a line "before the noise joins"; **transmitter / משדר**: chip "stronger transmitter"; **antenna / אנטנה**: chip "bigger antenna"; **receiver / מקלט**: chip "colder receiver"; **band / פס**: chip "narrower band".

#### C · Decibels (T2, c1, c2, c3, c4)

Drawn: A decibel ruler (ratios above, decibels below, growing to the right); a table of ratios; two arrows for × 2,000; GPS bars.

Labels: 'count the zeros, times ten' / 'סופרים אפסים, כפול עשר'; '× 10 = 10 dB' / 'פי 10 = 10 דציבל'; '× 100 = 20 dB' / 'פי 100 = 20 דציבל'; '× 1,000,000 = 60 dB' / 'פי מיליון = 60 דציבל'; '÷ 1,000 = −30 dB' / 'חלקי 1,000 = מינוס 30 דציבל'; '× 2 = 3 dB' / 'פי 2 = 3 דציבל'; '30 + 3 = 33 dB' / '30 + 3 = 33 דציבל'; 'GPS: −19 dB' / 'GPS: מינוס 19 דציבל'.

- `c1` **million / מיליון**: ratios from 1/100 to 1,000,000 on a ruler; **decibels / בדציבלים**: the decibel axis appears below; **zeros / אפסים**: "count the zeros, times ten".
- `c2` **ten / עשרה**: × 10 = 10 dB; **hundred / מאה**: × 100 = 20; **million / מיליון**: × 1,000,000 = 60; **minus / מינוס**: ÷ 1,000 = −30.
- `c3` **two / שניים**: × 2 = 3 dB; **adding / לחיבור**: two arrows: multiply becomes add; **thousand / אלפיים**: × 2,000 split as × 1,000 × 2; **Thirty-three / ושלושה**: = 33 dB.
- `c4` (hold 0.5) **GPS / ג׳י**: a GPS signal bar; **minus / מינוס**: readout −19 dB; **weaker / חלש**: far under the noise bar: "60 to 80 times weaker"; **five / חמש**: tag "topic 5".

#### D · Bit errors (T3, d1, d2, d3, d4, d5)

Drawn: A bit row (left to right) at +1 V and −1 V with mid-bit dots and a dashed threshold; the steep error-rate curve (SNR to the right, error rate down on a log axis); the bell tail.

Labels: '1 = +1 V' / '1 = פלוס 1 וולט'; '0 = −1 V' / '0 = מינוס 1 וולט'; 'decision threshold' / 'סף החלטה'; 'error' / 'שגיאה'; 'bit error rate (BER)' / 'קצב שגיאות ביטים (BER)'; '7 dB: 1 in 1,300' / '7 דציבל: 1 מ-1,300'; '10 dB: 1 in 260,000' / '10 דציבל: 1 מ-260,000'; '× 200 fewer errors' / 'פי 200 פחות שגיאות'; 'unusable' / 'לא שמיש'; 'almost perfect' / 'כמעט מושלם'.

- `d1` **flip / מתהפכים**: a bit row with errors still hidden; **one / שאחד**: 1 at +1 V; **zero / ואפס**: 0 at −1 V.
- `d2` **middle / באמצע**: a dot in the middle of each bit; **threshold / לסף**: the dashed threshold at zero; **above / מעל**: above: 1; **Below / מתחת**: below: 0.
- `d3` **error / שגיאה**: a pink error dot; **across / הלא**: noise pushes it across the threshold; **rate / קצב**: the term "bit error rate".
- `d4` **curve / והעקומה**: the steep curve; **seven / בשבעה**: dot at 7 dB: 1 in 1,300; **ten / בעשרה**: dot at 10 dB: 1 in 260,000; **fewer / פחות**: chip "× 200 fewer".
- `d5` (hold 0.5) **tail / בזנב**: the bell tail beyond the threshold, shaded; **fast / מהר**: the tail shrinks fast; **useless / שמיש**: region "unusable"; **perfect / מושלם**: region "almost perfect".

#### E · Why digital holds up better (T4, e1, e2, e3)

Drawn: Two relay chains (left to right), analog above and digital below; a counter after ten hops; a repetition code.

Labels: 'analog relay' / 'ממסר אנלוגי'; 'digital relay' / 'ממסר דיגיטלי'; 'after 10 hops' / 'אחרי 10 תחנות'; '1 in 7' / '1 מ-7'; '1 in 230' / '1 מ-230'; 'error-correcting code' / 'קוד לתיקון שגיאות'.

- `e1` **relays / ממסר**: analog relay chain; **analog / אנלוגי**: each relay amplifies everything; **piles / מצטבר**: the wave grows rougher hop after hop.
- `e2` **digital / דיגיטלי**: digital relay chain; **clean / ונקי**: clean bits after each station; **ten / עשרה**: counter: after 10 hops; **seven / שבעה**: analog: 1 in 7; **thirty / ושלושים**: digital: 1 in 230.
- `e3` (hold 0.5) **corrected / לתקן**: one flipped bit is repaired; **code / קוד**: 1 sent as 1 1 1; **repair / מתקן**: the majority reads 1.

#### F · Three things to take away; the next topic (T5, f1, f2, f3, f4, END)

Drawn: The takeaways with mini pictures; then a noisy trace that folds into a spectrum, and the next-topic card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהנושא'; 'Next topic: the frequency domain' / 'בנושא הבא: מרחב התדר'.

- `f1` **One / אחד**: takeaway 1 with a mini noise trace; **ratio / יחס**: the SNR fraction; **amplifier / ומגבר**: an amplifier crossed out.
- `f2` **Two / שניים**: takeaway 2 with a mini decibel ruler; **ten / עשרה**: × 10 = 10; **two / שניים**: × 2 = 3; **adding / לחיבור**: multiply becomes add.
- `f3` (hold 0.5) **Three / שלושה**: takeaway 3; **threshold / סף**: a mini threshold; **steeply / בתלילות**: the steep curve; **relay / ממסר**: a clean relay chain.
- `f4` (hold 1.6) **time / זמן**: a noisy trace in time; **frequencies / בתדרים**: it folds into a spectrum with one line; **Next / הבא**: the next-topic card.

### `ch09_t4` · סיכום נושא 4: מרחב התדר ומסננים (Topic 4 summary: the frequency domain and filters)

31 rows (25 narrated); Hebrew `say` 497 words, English 633 words; estimated 4:44 in English
and 4:16 in Hebrew; 101 vocalized words (60 forms). Poster: `b3` at 0.95, the noisy trace in time on top, and under it its spectrum with the tone standing as one line about 16 dB above the flat noise floor, the noise power sliced into thin slivers along the axis.

Takes (both languages): A = s1 to a5; B = b1 to b4; C = c1 to c6; D = d1 to d5; E = e1 to e4.

#### Title (S0, s1)

Drawn: Kicker, title and question over a trace and its spectrum.

Labels: 'Chapter 9 · Topic 4 · Summary' / 'פרק 9 · נושא 4 · סיכום'; 'The frequency domain and filters' / 'מרחב התדר ומסננים'; 'How do you separate a signal from noise when they are mixed together?' / 'איך מפרידים אות מרעש כשהם מעורבבים?'.

- `s1` (hold 0.3) **mixed / מעורבבים**: the question card lands under the title.

#### A · Every signal is a sum of sines (a1, a2, a3, a4, a5)

Drawn: Piano keys and a scope; the sum on top and a bar per sine below (frequency to the right); a square wave built bar by bar.

Labels: 'one key, one sine' / 'קליד אחד, סינוס אחד'; 'chord' / 'אקורד'; 'sum of sines' / 'סכום של סינוסים'; '200 Hz' / '200 הרץ'; '⅓ at 600 Hz' / 'שליש ב-600 הרץ'; '⅕ at 1,000 Hz' / 'חמישית ב-1,000 הרץ'; '⅐ at 1,400 Hz' / 'שביעית ב-1,400 הרץ'; 'odd multiples only' / 'רק כפולות אי-זוגיות'; 'harmonics' / 'הרמוניות'; 'Fourier transform' / 'התמרת פורייה'.

- `a1` **key / קליד**: a piano key: one sine on the scope; **chord / אקורד**: a chord of three keys; **added / שמתחברים**: three sines add point by point into the sum.
- `a2` **Fourier's / פורייה**: the name card "Fourier"; **sum / כסכום**: "sum of sines"; **frequency / בתדירות**: each sine gets frequency, amplitude and phase chips.
- `a3` **square / ריבועי**: a 200 Hz square wave; **two / מאתיים**: bar 1 at 200 Hz; **third / שליש**: bar ⅓ at 600; **fifth / חמישית**: bar ⅕ at 1,000; **seventh / שביעית**: bar ⅐ at 1,400.
- `a4` **sharpens / מחדד**: ten components: the corners sharpen; **corner / פינה**: a corner circled: "fast change"; **high / גבוהים**: the high bars glow.
- `a5` (hold 0.4) **harmonics / הרמוניות**: tags "harmonics" on the bars; **transform / התמרת**: an arrow "Fourier transform" from the trace to the bars.

#### B · The spectrum: the signal in the frequency domain (T1, b1, b2, b3, b4)

Drawn: Two graphs stacked: against time on top, against frequency below (both to the right); the tone line over the flat noise floor; a band window.

Labels: 'time' / 'זמן'; 'frequency' / 'תדר'; 'spectrum' / 'ספקטרום'; '0.2 V at 1,000 Hz' / '0.2 וולט ב-1,000 הרץ'; 'noise 0.5 V' / 'רעש 0.5 וולט'; 'about 16 dB' / 'כ-16 דציבל'; '512 frequencies' / '512 תדרים'; 'white noise' / 'רעש לבן'.

- `b1` **spectrum / ספקטרום**: the lower graph turns into a spectrum; **frequency / תדר**: axis "frequency, not time"; **line / קו**: a sine becomes one line.
- `b2` **tone / צליל**: a 0.2 V tone at 1,000 Hz; **noise / רעש**: buried in 0.5 V of noise; **find / למצוא**: "can't find it" in time.
- `b3` **line / קו**: in the spectrum: one line; **sixteen / כשישה**: about 16 dB above the floor; **one / אחד**: all its power at one frequency; **spread / מפוזר**: the noise power sliced over 512 frequencies.
- `b4` (hold 0.5) **flat / שטוח**: the flat floor alone; **white / לבן**: tag "white noise"; **Thermal / התרמי**: tag "thermal noise is white"; **bandwidth / הפס**: a band window widens, more noise power.

#### C · Filters (T2, c1, c2, c3, c4, c5, c6)

Drawn: Three filter masks in reading order; the recording spectrum with a colored passband; the phone band; a too-narrow band.

Labels: 'filter' / 'מסנן'; 'low-pass' / 'מעביר נמוכים'; 'high-pass' / 'מעביר גבוהים'; 'band-pass' / 'מעביר פס'; 'bandwidth' / 'רוחב סרט'; 'speech 400 to 3,000 Hz' / 'דיבור 400 עד 3,000 הרץ'; 'beep 6,000 Hz' / 'צפצוף 6,000 הרץ'; 'hum' / 'זמזום'; 'SNR −1.3 dB' / 'SNR מינוס 1.3 דציבל'; '300 to 3,400 Hz' / '300 עד 3,400 הרץ'; '11 dB · × 16' / '11 דציבל · פי 16'; 'under 1 dB' / 'פחות מדציבל אחד'; 'as wide as the signal' / 'ברוחב האות'.

- `c1` **filter / מסנן**: a filter mask; **low-pass / נמוכים**: low-pass; **high-pass / גבוהים**: high-pass; **band-pass / פס**: band-pass.
- `c2` **width / רוחב**: the width bracket; **bandwidth / הסרט**: tag "bandwidth".
- `c3` **speech / דיבור**: the recording spectrum: speech 400 to 3,000 Hz; **beep / צפצוף**: a beep at 6,000; **hum / זמזום**: a hum; **white / לבן**: a white floor; **minus / מינוס**: SNR −1.3 dB.
- `c4` **band / בפס**: the phone band 300 to 3,400 Hz; **eleven / לאחד**: SNR 11 dB; **sixteen / שישה**: "+12 dB = × 16"; **gone / נעלמו**: the beep and hum fade.
- `c5` **inside / שבתוך**: the noise inside the band highlighted; **can't / לא**: "the filter can't tell".
- `c6` (hold 0.5) **narrower / צר**: a narrow 1,000 to 2,000 Hz band; **cuts / חותך**: it cuts four speech tones; **drops / צונח**: SNR drops under 1 dB; **exactly / בדיוק**: rule "exactly as wide as the signal".

#### D · A filter in a circuit and a filter in a computer (T3, d1, d2, d3, d4, d5)

Drawn: The RC circuit with the source on the left (as in t4-rc), input and output waveforms, the response curve (frequency to the right); a coil joining; three boxes in reading order for the computer filter.

Labels: 'resistor R' / 'נגד R'; 'capacitor C' / 'קבל C'; 'low-pass' / 'מעביר נמוכים'; 'f = 1/(2π·R·C)' / 'f = 1/(2π·R·C)'; '1,000 Hz: 71%' / '1,000 הרץ: 71%'; 'half the power' / 'חצי מההספק'; '10,000 Hz: 10%' / '10,000 הרץ: 10%'; 'inductor L' / 'משרן L'; 'FFT' / 'FFT'; 'zero' / 'מאפסים'; 'back to time' / 'חזרה לזמן'.

- `d1` **resistor / נגד**: the RC circuit: resistor; **capacitor / וקבל**: and capacitor; **time / זמן**: a charging clock.
- `d2` **slow / איטי**: 100 Hz passes; **fast / מהיר**: 10,000 Hz flips too fast; **small / קטנה**: the output is small; **low-pass / נמוכים**: tag "low-pass".
- `d3` **cutoff / הקיטעון**: the cutoff formula; **thousand / אלף**: a dot at 1,000 Hz; **seventy-one / שבעים**: 71% of the amplitude; **half / חצי**: "half the power"; **ten / בעשרת**: at 10,000 Hz: 10%.
- `d4` **inductor / משרן**: a coil L joins; **narrow / צר**: a narrow peak slides; **radio / רדיו**: a radio dial.
- `d5` (hold 0.5) **computer / במחשב**: a computer box; **spectrum / לספקטרום**: FFT to the spectrum; **zero / מאפסים**: outside the band zeroed; **back / וחוזרים**: back to time.

#### E · Three things to take away; the next topic (T4, e1, e2, e3, e4, END)

Drawn: The takeaways with mini pictures; then a faint GPS hump under a flat floor, a filter that does not help, code chips, and the next-topic card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהנושא'; 'Next topic: cross-correlation' / 'בנושא הבא: קרוס-קורלציה'.

- `e1` **One / אחד**: takeaway 1; **sum / סכום**: a mini square wave as a sum; **corners / ופינות**: its sharp corners.
- `e2` **Two / שניים**: takeaway 2; **line / קו**: a mini line; **floor / רצפה**: a mini flat floor; **stands / בולט**: the line stands out.
- `e3` (hold 0.5) **Three / שלושה**: takeaway 3; **outside / שמחוץ**: outside the band removed; **inside / שבתוכו**: inside stays; **wide / רחב**: "as wide as the signal".
- `e4` (hold 1.6) **GPS / ג׳י**: a faint GPS hump under the floor; **filter / מסנן**: a filter mask, crossed out; **looks / להיראות**: a template card: "looks like"; **next / הבא**: the next-topic card.

### `ch09_t5` · סיכום נושא 5: קרוס-קורלציה (Topic 5 summary: cross-correlation)

38 rows (32 narrated); Hebrew `say` 517 words, English 633 words; estimated 4:48 in English
and 4:29 in Hebrew; 72 vocalized words (48 forms). Poster: `a6` at 0.9, the 31-chip template sitting exactly on its hidden copy at shift 57, a row of green +1 products under it, and the correlation curve below with one sharp peak of 31 standing far above the small sums at every other shift.

Takes (both languages): A = s1 to a6; B = a7 to b5; C = b6 to c5; D = d1 to d6; E = d7 to e4.

#### Title (S0, s1)

Drawn: Kicker, title and question over a faint peak rising out of noise.

Labels: 'Chapter 9 · Topic 5 · Summary' / 'פרק 9 · נושא 5 · סיכום'; 'Cross-correlation' / 'קרוס-קורלציה'; 'How do you find a known signal that is weaker than the noise?' / 'איך מוצאים אות מוכר שחלש מהרעש?'.

- `s1` (hold 0.3) **weaker / שחלש**: the question card; a faint peak rises out of the noise.

#### A · Sliding a template along the signal (a1, a2, a3, a4, a5, a6, a7, a8)

Drawn: Top lane: the 31-chip template (violet) at its current shift; middle lane: the received row (128 samples, as in t5-slide); under it the products (green +1, pink −1); bottom: the correlation plot (shift to the right, sum upward). Not mirrored. The formula card sits beside the lanes (reading order).

Labels: 'noise' / 'רעש'; 'GPS: 60 to 80 times weaker' / 'GPS: חלש פי 60 עד 80'; 'filter' / 'מסנן'; 'template' / 'תבנית'; 'cross-correlation' / 'קרוס-קורלציה'; 'multiply' / 'כופלים'; 'add' / 'מחברים'; 'shift' / 'הזזה'; 'c[s] = Σ x[s+k]·p[k]' / 'c[s] = Σ x[s+k]·p[k]'; 'x: received signal' / 'x: האות שהתקבל'; 'p: template' / 'p: התבנית'; 's: shift' / 's: ההזזה'; 'k: place in the template' / 'k: המקום בתבנית'; '31 chips of ±1' / '31 שבבים של פלוס או מינוס 1'; 'shift 57' / 'הזזה 57'; 'sum 31' / 'סכום 31'; 'not at 0: where it lines up' / 'לא באפס: איפה שהיא מתיישרת'; 'convolution without the flip' / 'קונבולוציה בלי היפוך'.

- `a1` **GPS / ג׳י**: a faint GPS hump under a flat noise floor; **sixty / שישים**: bracket "60 to 80 times weaker"; **filter / מסנן**: a filter mask slides over it and is crossed out.
- `a2` **knows / יודע**: the receiver holds a template card; **shape / הצורה**: the template shape lights; **cross-correlation / קרוס-קורלציה**: the term "cross-correlation".
- `a3` **template / תבנית**: the template lands on the received row; **multiply / כופלים**: products appear under each chip; **add / ומחברים**: they add into one sum dot; **shift / מזיזים**: the template steps one sample right.
- `a4` **correlation / הקורלציה**: the sum dots join into the correlation plot; **x / איקס**: x in the formula card glows with the received row; **p / פי**: p glows with the template; **s / ואס**: s glows with the shift.
- `a5` **thirty-one-bit / שלושים**: tag "31 chips of ±1"; **cancel / מתבטלות**: mixed green and pink products cancel; the sum stays small.
- `a6` **fifty-seven / חמישים**: the template snaps to shift 57; **product / המכפלות**: every product turns green, +1; **jumps / קופץ**: the sum dot jumps to 31: one peak.
- `a7` **there / שם**: tag "the signal is there"; **when / ומתי**: tag "it began here" on the time axis; **noise / רעש**: noise is added; the peak stays in place.
- `a8` (hold 0.5) **correction / ותיקון**: a book-correction note; **zero / האפס**: a crossed "point 0" mark; **meets / מתיישרת**: the peak marked at 57, "where it lines up"; a line "convolution without the flip".

#### B · A signal buried in noise: the processing gain (T1, b1, b2, b3, b4, b5, b6, b7)

Drawn: Two arrow walks side by side (signal arrows in a line, noise arrows wandering); a gain table; two correlation plots side by side in noise units with a gray band where noise almost always lies (as in t5-buried); the GPS strip.

Labels: '× 31' / 'פי 31'; '√31: about 5.6' / '√31: כ-5.6'; 'chip' / 'שבב'; 'processing gain: × N' / 'רווח עיבוד: פי N'; '31 chips · 15 dB' / '31 שבבים · 15 דציבל'; '127 chips · 21 dB' / '127 שבבים · 21 דציבל'; '1,023 chips · 30 dB · × 1,000' / '1,023 שבבים · 30 דציבל · פי 1,000'; '10 times weaker per chip' / 'חלש פי 10 בכל שבב'; 'lost' / 'נבלע'; 'about 10 above the noise' / 'פי 10 מעל הרעש'; 'GPS: 1,023 chips every 1 ms' / 'GPS: 1,023 שבבים בכל אלפית שנייה'; 'about 40 times weaker per chip (band of about 1 MHz)' / 'חלש פי 40 בכל שבב (פס של כמגה-הרץ)'; 'peak about 5 above the noise' / 'השיא פי 5 מעל הרעש'; 'not lost, if you know what to look for' / 'לא אבוד, אם יודעים מה לחפש'.

- `b1` **noise / הרעש**: the peak in noise again; **same / באותו**: signal arrows lining up; **thirty-one / שלושים**: 31 arrows reach × 31.
- `b2` **random / אקראי**: noise arrows wander; **root / לשורש**: their walk ends near √31; **five / כחמש**: readout about 5.6.
- `b3` **chip / שבב**: tag "chip" on one cell; **N / אן**: N chips: the signal × N against the noise √N; **processing / רווח**: the term "processing gain".
- `b4` **Thirty-one / שלושים**: table row 31 chips: 15 dB; **thousand / אלף**: row 1,023 chips: 30 dB, × 1,000 (row 127 already shown).
- `b5` **ten / עשרה**: two plots for a signal 10 times weaker per chip; **lose / נבלע**: left (31 chips): the true peak lost in the gray band; **above / עומד**: right (1,023 chips): the peak about 10 above.
- `b6` **GPS / ג׳י**: the GPS strip: 1,023 chips every millisecond; **forty / ארבעים**: tag "about 40 times weaker per chip", with the note on the 1 MHz band; **five / חמישה**: the peak about 5 above the band.
- `b7` (hold 0.5) **lost / אבוד**: stamp "not lost"; **look / לחפש**: "if you know what to look for".

#### C · Which template? Codes that resemble only themselves (T2, c1, c2, c3, c4, c5)

Drawn: Two correlation plots in reading order: a sine template (a comb of peaks) and a pseudo-random code (one peak); a shift-register circuit drawn as a row of memory cells with a feedback adder, the same circuit at transmitter and receiver; satellites on one frequency line, each with its own code color.

Labels: 'sine' / 'סינוס'; 'a cycle off' / 'מחזור אחד הצידה'; 'pseudo-random code' / 'קוד פסאודו-אקראי'; 'one sharp peak' / 'שיא אחד, חד'; 'memory cells' / 'תאי זיכרון'; 'transmitter' / 'משדר'; 'receiver' / 'מקלט'; '1,575.42 MHz' / '1,575.42 מגה-הרץ'; 'each with its own code' / 'כל אחד בקוד משלו'.

- `c1` **sine / סינוס**: a sine template and its correlation; **cycle / מחזור**: one cycle marked; **peaks / שיאים**: a comb of nearly equal peaks.
- `c2` **noise / רעש**: noise is added; **off / הלא**: the highest peak hops a cycle off, pink.
- `c3` **pseudo-random / פסאודו-אקראי**: a pseudo-random code and its correlation; **one / אחד**: one sharp peak; **other / אחרת**: flat at every other shift.
- `c4` **circuit / מעגל**: a shift-register circuit makes the code; **transmitter / המשדר**: the same circuit at the transmitter and at the receiver.
- `c5` (hold 0.5) **different / שונים**: two different codes: a flat cross-correlation; **GPS / ג׳י**: several GPS satellites on one frequency line; **own / משלו**: each with its own code color.

#### D · Time of arrival: the bridge to radar and navigation (T3, d1, d2, d3, d4, d5, d6, d7)

Drawn: A time axis to the right with the peak as an arrival mark; the d = c·t card; a long travel line from a satellite (left) to a receiver (right) with 67 code periods stacked along it; a radar dish with an echo there and back; four satellites around a receiver; a chapter-10 card.

Labels: 'arrival time' / 'זמן הגעה'; 'd = c·t' / 'd = c·t'; '1 chip: about 1 µs, about 300 m' / 'שבב: כמיליונית שנייה, כ-300 מטר'; '20,200 km' / '20,200 ק״מ'; 'about 67 ms' / 'כ-67 אלפיות שנייה'; '67 periods' / '67 מחזורים'; 'one period: 1 ms, 300 km' / 'מחזור אחד: אלפית שנייה, 300 ק״מ'; 'data from the satellite' / 'מידע מהלוויין'; 'radar' / 'מכ״ם'; 'R = c·t/2' / 'R = c·t/2'; '1 ms: 150 km' / 'אלפית שנייה: 150 ק״מ'; 'position and clock error' / 'מקום ושגיאת שעון'; 'Chapter 10: pulse compression' / 'פרק 10: דחיסת פולס'.

- `d1` **when / מתי**: the peak becomes an arrival mark; **speed / מהירות**: the card d = c·t.
- `d2` **microsecond / כמיליונית**: one chip: about 1 µs; **three / שלוש**: about 300 m of light; **meters / למטרים**: a fraction of a chip: meters.
- `d3` **twenty / עשרים**: a satellite 20,200 km away; **three / בשלוש**: divided by 300,000 km/s; **sixty-seven / כשישים**: readout about 67 ms.
- `d4` **repeated / חזר**: 67 code periods stack along the line; **one / אחד**: the peak places time inside one period (1 ms, 300 km); **data / מידע**: a data chip from the satellite fills in the whole periods.
- `d5` **Radar / מכ״ם**: a radar dish sends a known pulse; **back / וחוזר**: the echo comes back; **halved / שתיים**: the card R = c·t/2.
- `d6` **millisecond / אלפית**: an echo after 1 ms: 150 km; **Navigation / וניווט**: four satellites around a receiver; **clock / השעון**: tag "position and clock error".
- `d7` (hold 0.5) **ten / עשר**: card "Chapter 10: radar"; **compression / דחיסת**: "pulse compression".

#### E · Three things to take away; the next topic (T4, e1, e2, e3, e4, END)

Drawn: The takeaways with mini pictures (reading order); then a satellite and a ground station with no cable between them, an antenna radiating, and the next-topic card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהנושא'; 'no cable' / 'אין כבל'; 'Next topic: the electromagnetic wave and modulation' / 'בנושא הבא: הגל האלקטרומגנטי ואפנון'.

- `e1` **One / אחד**: takeaway 1; **multiplies / כופלת**: a mini sliding template; **line / מתיישרים**: a mini peak where they line up.
- `e2` **Two / שניים**: takeaway 2; **thirty / שלושים**: a mini gain bar: 1,023 = 30 dB.
- `e3` (hold 0.5) **Three / שלושה**: takeaway 3; **share / חולקים**: mini codes sharing one frequency; **arrival / ההגעה**: a mini time mark.
- `e4` (hold 1.6) **cable / כבל**: a satellite and a ground station: no cable; **Next / הבא**: the next-topic card; **bits / ביטים**: an antenna sends a wave with bits on it.

### `ch09_t6` · סיכום נושא 6: הגל האלקטרומגנטי ואפנון (Topic 6 summary: the electromagnetic wave and modulation)

34 rows (27 narrated); Hebrew `say` 530 words, English 634 words; estimated 4:47 in English
and 4:34 in Hebrew; 146 vocalized words (76 forms). Poster: `c5` at 0.95, the eight bits sent three ways (AM on and off, FM two frequencies, PSK flipped) with the receiver sums under each, and the three error readouts at 6 dB: PSK 1 in 420, FM 1 in 43, AM 1 in 13.

Takes (both languages): A = s1 to b1; B = b2 to c1; C = c2 to c6; D = d1 to e1; E = e2 to f4.

#### Title (S0, s1)

Drawn: Kicker, title and question over an antenna sending a wave with bits on it.

Labels: 'Chapter 9 · Topic 6 · Summary' / 'פרק 9 · נושא 6 · סיכום'; 'The electromagnetic wave and modulation' / 'הגל האלקטרומגנטי ואפנון'; 'How do you put bits on a radio wave and send them into space?' / 'איך שמים ביטים על גל רדיו ושולחים אותם לחלל?'.

- `s1` (hold 0.3) **bits / ביטים**: the question card; bits ride a wave out of an antenna.

#### A · From a current in an antenna to an electromagnetic wave (a1, a2, a3, a4)

Drawn: A charge with field lines and a spreading ring; a wire with swinging electrons sending ripples; the E (blue) and B (orange) fields at right angles along the travel direction (wave runs left to right, not mirrored); a dipole beside a person for scale (as in t6-wave).

Labels: 'c' / 'c'; 'alternating current' / 'זרם חילופין'; 'electromagnetic wave' / 'גל אלקטרומגנטי'; 'antenna' / 'אנטנה'; 'E: electric field' / 'E: שדה חשמלי'; 'B: magnetic field' / 'B: שדה מגנטי'; 'no medium' / 'בלי תווך'; 'dipole' / 'דיפול'; 'photons do not carry the wave' / 'פוטונים לא נושאים את הגל'; 'accelerating charges' / 'מטענים שמאיצים'; 'a photon at 100 MHz: about 7 × 10⁻²⁶ J' / 'פוטון ב-100 מגה-הרץ: כ-7 × 10⁻²⁶ ג׳אול'.

- `a1` **moves / זז**: a charge with field lines moves; **light / האור**: a ring of change spreads at "c".
- `a2` **alternating / חילופין**: a wire with electrons swinging up and down; **ripples / אדוות**: ripples leave the wire; **antenna / אנטנה**: the wire is tagged "antenna", the ripples "electromagnetic wave".
- `a3` **magnetic / מגנטי**: B (orange) joins E (blue) at right angles along the travel line; **medium / תווך**: tag "no medium"; **dipole / בדיפול**: a dipole of two rods, E parallel to them, a person for scale.
- `a4` (hold 0.5) **correction / ותיקון**: a book-correction note; **photons / פוטונים**: photons drawn as cars on the wave, crossed out; **accelerating / שמאיצים**: the oscillating charges in the antenna glow; the photon energy as a small readout.

#### B · Wavelength and frequency bands (T1, b1, b2, b3, b4, b5)

Drawn: Two waves at 100 and 1,000 MHz racing at one speed; the λ card; three wavelength bars with dipoles; a frequency ruler from 3 MHz to 100 GHz (low on the left in both versions, as in t6-bands) with band spans and three pins; a trade-off strip under the ruler.

Labels: '100 MHz' / '100 מגה-הרץ'; '1,000 MHz' / '1,000 מגה-הרץ'; 'same speed' / 'אותה מהירות'; 'λ = c/f' / 'λ = c/f'; 'λ: wavelength' / 'λ: אורך גל'; 'c: speed of light' / 'c: מהירות האור'; 'f: frequency' / 'f: תדר'; 'FM radio: 3 m' / 'רדיו FM: 3 מטר'; 'dipole 1.4 m' / 'דיפול 1.4 מטר'; 'GPS: 19 cm' / 'GPS: 19 ס״מ'; '10 GHz: 3 cm' / '10 גיגה-הרץ: 3 ס״מ'; 'VHF 30 to 300 MHz' / 'VHF 30 עד 300 מגה-הרץ'; 'UHF to 3,000 MHz' / 'UHF עד 3,000 מגה-הרץ'; 'L S C X Ku Ka' / 'L S C X Ku Ka'; 'space station relay 145.8 MHz' / 'ממסר תחנת החלל 145.8 מגה-הרץ'; 'observation downlink 8,025 to 8,400 MHz' / 'הורדת תצפית 8,025 עד 8,400 מגה-הרץ'; 'satellite TV' / 'טלוויזיה מלוויין'; 'ionosphere' / 'יונוספרה'; 'wide bands' / 'פסים רחבים'; 'rain' / 'גשם'.

- `b1` **speed / במהירות**: two waves at 100 and 1,000 MHz racing side by side, same speed; **wavelength / גל**: one wavelength bracketed; **lambda / למדא**: the λ card with each symbol tagged.
- `b2` **hundred / במאה**: 100 MHz: a 3 m bar, tag "FM radio"; **half / חצי**: a 1.4 m dipole beside a person; **nineteen / תשעה**: GPS: a 19 cm bar (10 GHz, 3 cm, beside it).
- `b3` **VHF / וי**: the frequency ruler: the VHF span; **UHF / יו**: the UHF span; **letters / אותיות**: the letters L to Ka above 1 GHz.
- `b4` **relay / ממסר**: pin: the space station relay; **Observation / תצפית**: pin: the observation X band; **TV / וטלוויזיה**: pin: satellite TV in Ku.
- `b5` (hold 0.5) **ionosphere / היונוספרה**: low end: the ionosphere bends a wave back; **wide / רחבים**: mid ruler: wide bands fit; **rain / הגשם**: above 10 GHz: rain drops absorb.

#### C · Modulation: AM, FM and PSK (T2, c1, c2, c3, c4, c5, c6)

Drawn: A carrier wave; eight bits (left to right) with three rows under them, one per method (as in t6-mod); the receiver sums per bit (green right, pink wrong); the shapes drawn apart; an offsets bar; three error readouts side by side (reading order).

Labels: 'carrier · 8,200 MHz' / 'גל נושא · 8,200 מגה-הרץ'; 'I'm here' / 'אני כאן'; 'modulation' / 'אפנון'; 'AM: amplitude' / 'AM: אמפליטודה'; 'FM: frequency' / 'FM: תדר'; 'PSK: phase' / 'PSK: פאזה'; 'opposite' / 'הפוכות'; 'silence' / 'שקט'; '+3 dB' / 'עוד 3 דציבל'; '+6 dB' / 'עוד 6 דציבל'; 'at 6 dB' / 'ב-6 דציבל'; 'PSK: 1 in 420' / 'PSK: 1 מ-420'; 'FM: 1 in 43' / 'FM: 1 מ-43'; 'AM: 1 in 13' / 'AM: 1 מ-13'; 'the PSK family' / 'משפחת PSK'; 'zeros or a lost link?' / 'אפסים או קישור שנפל?'.

- `c1` **carrier / נושא**: a carrier wave at 8,200 MHz; **here / כאן**: a bubble "I'm here"; **modulation / אפנון**: the term "modulation".
- `c2` **AM / באיי**: eight bits; row AM: on and off; **FM / באף**: row FM: two frequencies; **PSK / ובפי**: row PSK: flipped for 0.
- `c3` **multiplies / כופל**: the receiver multiplies and adds per bit; **opposite / הפוכות**: PSK shapes drawn far apart, opposite; **silence / שקט**: AM: one shape is flat silence, noise mimics a wave.
- `c4` **three / שלושה**: the offsets bar: FM +3 dB; **six / שישה**: AM +6 dB.
- `c5` **six / בשישה**: tag "at 6 dB"; **four / ארבע**: readout PSK 1 in 420; **forty-three / מארבעים**: FM 1 in 43; **thirteen / משלושה**: AM 1 in 13.
- `c6` (hold 0.5) **family / במשפחת**: tag "the PSK family"; **zeros / אפסים**: an AM row of zeros beside a dead link: both silent.

#### D · Bandwidth and data rate (T3, d1, d2, d3, d4)

Drawn: A PSK wave with one symbol marked; its spectrum around the carrier (frequency to the right) with the allowed channel shaded (as in t6-bw); a QPSK constellation and a shaped spectrum; an 8PSK constellation with a signal-to-noise meter; the observation downlink.

Labels: 'symbol' / 'סמל'; 'main lobe = 2 × symbol rate' / 'אונה ראשית = פי 2 מקצב הסמלים'; '10 Mb/s BPSK · 20 MHz' / '10 מגה-ביט בשנייה BPSK · 20 מגה-הרץ'; 'channel 36 MHz' / 'ערוץ 36 מגה-הרץ'; '40 MHz: does not fit' / '40 מגה-הרץ: לא נכנס'; 'QPSK: 2 bits a symbol' / 'QPSK: 2 ביטים לסמל'; 'shaped pulses: 1 to 1.35 × symbol rate' / 'פולסים מעוצבים: פי 1 עד 1.35 מקצב הסמלים'; '8PSK: crowded' / '8PSK: צפוף'; '560 Mb/s in 375 MHz' / '560 מגה-ביט בשנייה ב-375 מגה-הרץ'; 'power · antennas' / 'הספק · אנטנות'.

- `d1` **symbol / סמל**: one symbol marked on a PSK wave; **lobe / האונה**: the spectrum and its main lobe; **twice / שניים**: bracket "2 × the symbol rate".
- `d2` **ten / עשרה**: 10 Mb/s BPSK; **twenty / עשרים**: a 20 MHz lobe; **thirty-six / שלושים**: fits the shaded 36 MHz channel; **forty / ארבעים**: double: a 40 MHz lobe spills over, pink.
- `d3` **QPSK / קיו**: QPSK: four phases; **halves / נחצה**: the lobe halves; **shaped / ופולסים**: a shaped spectrum with no side lobes.
- `d4` (hold 0.5) **8PSK / משמונה**: an 8PSK constellation: crowded; the SNR meter rises; **five / חמש**: the observation downlink: 560 Mb/s in 375 MHz; **cost / עולים**: power and antenna icons grow.

#### E · The full chain (T4, e1, e2, e3)

Drawn: Ten links in one row, from the camera sensor on the left to the screen on the right (not mirrored), each lighting with its topic number; then three balance scales in reading order.

Labels: 'measure (1)' / 'מדידה (1)'; 'sample and quantize (2)' / 'דגימה וכימוי (2)'; 'code (3, 5)' / 'קוד (3, 5)'; 'modulate (6)' / 'אפנון (6)'; 'antenna (6)' / 'אנטנה (6)'; 'path (3)' / 'הדרך (3)'; 'filter (4)' / 'מסנן (4)'; 'correlation (5)' / 'קורלציה (5)'; 'decide and correct (3, 6)' / 'החלטה ותיקון (3, 6)'; 'rebuild (2)' / 'שחזור (2)'; 'bits per sample · data rate' / 'ביטים לדגימה · קצב נתונים'; 'wide band · noise' / 'פס רחב · רעש'; 'high rate · power' / 'קצב גבוה · הספק'.

- `e1` **back / ובחזרה**: the chain row appears; the question "and back" tag; **voltage / למתח**: links 1 and 2 light: sensor, voltage, bits; **sync / וסנכרון**: link 3: code and sync; **phase / הפאזה**: links 4 and 5: phase of an X-band carrier, antenna.
- `e2` **weakens / נחלש**: link 6: the wave weakens, thermal noise joins; **filters / מסנן**: link 7: filter; **correlation / בקורלציה**: link 8: correlation finds the sync; **numbers / למספרים**: links 9 and 10: decide, correct, numbers and image.
- `e3` (hold 0.5) **sample / לדגימה**: scale 1: bits per sample against data rate; **band / פס**: scale 2: wide band against noise; **power / הספק**: scale 3: high rate against power.

#### F · Three things to take away; the chapter summary (T5, f1, f2, f3, f4, END)

Drawn: The takeaways with mini pictures; then a small satellite over a ground station and the summary card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהנושא'; 'Chapter summary: plan a download' / 'בסיכום הפרק: מתכננים הורדה'.

- `f1` **One / אחד**: takeaway 1 with a mini dipole; **Lambda / למדא**: λ = c/f.
- `f2` **Two / שניים**: takeaway 2 with mini AM, FM and PSK rows; **least / מעט**: "PSK errs least".
- `f3` (hold 0.5) **Three / שלושה**: takeaway 3 with a mini lobe in a channel; **free / בחינם**: "QPSK almost free".
- `f4` (hold 1.6) **chain / השרשרת**: the chain shrinks to a line; **summary / בסיכום**: the summary card; **image / תמונה**: a small satellite over a ground station with an image.

### `ch09_summary` · סיכום הפרק: מהמדידה לגל ובחזרה (Chapter summary: from measurement to wave and back)

25 rows (19 narrated); Hebrew `say` 374 words, English 496 words; estimated 3:45 in English
and 3:15 in Hebrew; 46 vocalized words (40 forms). Poster: `c1` at 0.9, the whole chain in one row, from a camera sensor on the left to a screen on the right, with the six topic numbers over its links and the three trade-off scales (precision and data rate, band and noise, rate and power) under it.

Takes (both languages): A = s1 to b4; B = b5 to c3; C = d1 to d4; D = e1 to e4.

#### Title: the answer is a chain (S0, s1, a1)

Drawn: Kicker and the guiding question; the chain drawn as six linked boxes (left to right in both versions), a small "gives up" tag on each joint.

Labels: 'Chapter 9 · Summary' / 'פרק 9 · סיכום'; 'How do you turn information into a radio wave, and back?' / 'איך הופכים מידע לגל רדיו, ובחזרה?'; 'a chain of conversions' / 'שרשרת של המרות'; 'gives up' / 'מוותרים'.

- `s1` (hold 0.3) **pass / במעבר**: the guiding question over a faint chain.
- `a1` (hold 0.5) **chain / שרשרת**: the chain of six boxes draws itself; **give / מוותרים**: a "gives up" tag on each joint; **six / ששת**: the six topic numbers over the boxes.

#### A · The way out and back, link by link (T1, b1, b2, b3, b4, b5, b6)

Drawn: The chain row from the sensor (left) to the screen (right); each link lights in turn with a mini picture reused from the topic videos (graphs not mirrored).

Labels: 'topic 1 · cable' / 'נושא 1 · כבל'; 'signal' / 'אות'; 'topic 2 · more than 2 × the highest frequency' / 'נושא 2 · יותר מפעמיים התדר הגבוה'; '2ⁿ levels' / '2ⁿ רמות'; 'topic 3 · 7 dB to 10 dB: × 200 fewer errors' / 'נושא 3 · מ-7 ל-10 דציבל: פי 200 פחות שגיאות'; 'topic 4 · filter' / 'נושא 4 · מסנן'; 'topic 5 · 1,023 chips = 30 dB' / 'נושא 5 · 1,023 שבבים = 30 דציבל'; 'arrival time' / 'זמן הגעה'; 'topic 6 · modulation' / 'נושא 6 · אפנון'; 'PSK errs least' / 'PSK שוגה הכי מעט'; 'more bits a second, more band' / 'יותר ביטים בשנייה, יותר פס'.

- `b1` **cable / בכבל**: link 1 lights: a cable with charges and a field; **voltage / מתח**: a voltage pushes a current; **signal / אות**: a voltage trace changing in time: "signal".
- `b2` **sample / דוגמים**: link 2: sample dots on the wave; **twice / מפעמיים**: chip "more than 2 × the highest frequency"; **round / ומעגלים**: the dots snap to 2ⁿ levels.
- `b3` **Noise / רעש**: link 3: noise joins; bits flip pink; **seven / משבעה**: the error curve dot at 7 dB; **hundred / מאתיים**: the dot slides to 10 dB: "× 200 fewer".
- `b4` **spectrum / בספקטרום**: link 4: a spectrum with a tone and noise; **filter / ומסנן**: a filter window drops what is outside.
- `b5` **inside / בתוך**: link 5: noise inside the band, above the signal; **thousand / אלף**: a template and a peak: 1,023 chips = 30 dB; **arrival / ההגעה**: the peak becomes an arrival mark.
- `b6` (hold 0.5) **antenna / באנטנה**: link 6: an antenna sends a wave at c; **modulation / ואפנון**: bits ride it: modulation; tag "PSK errs least"; **band / פס**: a lobe grows in its channel: "more bits, more band".

#### B · The trade-offs and what the chapter left out (T2, c1, c2, c3)

Drawn: Three balance scales in reading order; a checklist card; a "simplified" stamp; a chapter-13 card.

Labels: 'precision · data rate' / 'דיוק · קצב נתונים'; 'band · noise' / 'פס · רעש'; 'rate · power' / 'קצב · הספק'; 'enough bits, correct enough, in the band and power available' / 'מספיק ביטים, נכונים מספיק, בפס ובהספק שיש'; 'simplified' / 'פישוט'; 'white noise · ideal filters · a slow carrier' / 'רעש לבן · מסננים אידאליים · גל נושא איטי'; 'Chapter 13: link budget' / 'פרק 13: תקציב קישור'.

- `c1` **precision / דיוק**: scale 1: precision against data rate; **band / פס**: scale 2: band against noise; **rate / קצב**: scale 3: rate against power.
- `c2` **perfect / המושלמת**: a "perfect chain" card crossed out; **enough / מספיק**: the checklist card: enough bits, correct enough.
- `c3` (hold 0.5) **simplified / פישט**: a "simplified" stamp over the three simplifications; **thirteen / עשרה**: card "Chapter 13: link budget".

#### C · The chapter's product (T3, d1, d2, d3, d4)

Drawn: A CubeSat with an image grid; a UHF channel strip and a pass arc over a ground station; five blank planning cards in reading order; three tool icons. No numbers from the sample answer.

Labels: 'The chapter's product' / 'התוצר של הפרק'; 'CubeSat' / 'CubeSat'; '1,024 × 1,024 pixels · 8 bits' / '1,024 × 1,024 פיקסלים · 8 ביטים'; 'UHF · 435 MHz' / 'UHF · 435 מגה-הרץ'; 'channel 25 kHz' / 'ערוץ 25 קילו-הרץ'; 'about 8 min a pass' / 'כ-8 דקות למעבר'; 'how many bits?' / 'כמה ביטים?'; 'which modulation, what rate?' / 'איזה אפנון, איזה קצב?'; 'what SNR?' / 'איזה SNR?'; '3 dB less?' / 'פחות 3 דציבל?'; 'where does the image start?' / 'איפה מתחילה התמונה?'; 'demonstrations: topics 3, 5, 6' / 'הדגמות: נושאים 3, 5, 6'.

- `d1` **product / התוצר**: card "The chapter's product"; **thousand / אלף**: a CubeSat and an image grid 1,024 × 1,024; **eight / שמונה**: tag "8 bits".
- `d2` **UHF / ביו**: a UHF channel strip at 435 MHz; **twenty-five / עשרים**: its width: 25 kHz; **eight / כשמונה**: a pass arc over the station: about 8 min.
- `d3` **bits / ביטים**: planning card "how many bits?"; **modulation / אפנון**: card "which modulation, what rate?"; **signal-to-noise / יחס**: card "what SNR?".
- `d4` (hold 0.5) **three / שלושה**: card "3 dB less?"; **start / תחילת**: card "where does the image start?"; **demonstrations / ההדגמות**: three tool icons: topics 3, 5, 6.

#### D · Three things to take away; the next chapter (T4, e1, e2, e3, e4, END)

Drawn: The takeaways with mini pictures; then a satellite sending a pulse to the ground and an echo returning (satellite left, ground right), a correlation peak as a time mark, and the next-chapter card.

Labels: 'Three things to take away' / 'שלושה דברים לקחת מהפרק'; 'echo' / 'הד'; 'arrival time' / 'זמן הגעה'; 'pulse compression' / 'דחיסת פולס'; 'Next chapter: radar' / 'בפרק הבא: מכ״ם'.

- `e1` **One / אחד**: takeaway 1; **chain / שרשרת**: a mini chain.
- `e2` **Two / שניים**: takeaway 2; **filter / מסנן**: a mini filter window; **correlation / וקורלציה**: a mini peak out of the noise.
- `e3` (hold 0.5) **Three / שלושה**: takeaway 3; **trade-off / הפשרה**: a mini balance scale.
- `e4` (hold 1.6) **echo / להד**: the satellite sends a pulse; an echo returns; **arrival / ההגעה**: the correlation peak marks the arrival time; **compression / דחיסת**: tag "pulse compression"; **radar / מכ״ם**: card "Next chapter: radar".

## Pronunciation list for a test recording

Every vocalized form in the eight scripts (268 forms, 631 uses), sorted by the Hebrew letters. The
reading is a plain Latin transcription; "why" says what the niqqud prevents. The forms of topics 1 to 4 are copied from
their `MARKED` lists unchanged.

| Form | Reading | Why | Uses | Videos |
|---|---|---|---|---|
| אַדְווֹת | advot | rare word: advot (ripples) | 1 | t6 |
| אוֹם | om | homograph: om (ohm) vs um (the UN) | 2 | t1 |
| אַחֵר | acher | homograph: acher (other) vs achar (after) | 2 | t4, summary |
| אַחֶרֶת | acheret | homograph: acheret (otherwise, other) vs ichart (you were late) | 1 | t5 |
| אֵיי | ey | letter names of an English acronym | 3 | opening, t2, t6 |
| אֵייץ׳ | eych | letter names of an English acronym | 4 | t6, summary |
| אִיקְס | iks | letter name (x) | 1 | t5 |
| אֶל | el | homograph: el (to) vs al (do not) | 3 | t1, t3, t4 |
| אֶלֶף | elef | homograph: elef (a thousand) vs alef (the letter) | 1 | t5 |
| אֶלֶקְטְרוֹמַגְנֶטִי | elektromagneti | technical loanword (electromagnetic) | 2 | t6 |
| אֶם | em | letter names of an English acronym | 11 | opening, t6 |
| אִם | im | homograph: im (if) vs em (a mother) | 2 | t2, t5 |
| אַמְפְּלִיטוּדָה | amplituda | loanword (amplitude) | 4 | t1, t6 |
| אֶן | en | letter name (N) | 5 | t5, summary |
| אֶס | es | letter names of an English acronym | 12 | opening, t6, summary |
| אֶף | ef | letter name (F): ef, not af (also, a nose) | 10 | opening, t6, summary |
| אִפְנוּן | ipnun | technical term: ipnun (modulation) | 3 | t6, summary |
| אֶקְס | eks | letter name (X, the band) | 2 | t6 |
| אָר | ar | letter name (R) | 1 | t4 |
| בְּאוֹם | be-om | homograph: om (ohm) vs um (the UN) | 1 | t1 |
| בְּאֵיי | be-ey | letter names of an English acronym (AM) | 2 | t6 |
| בָּאַמְפְּלִיטוּדָה | ba-amplituda | loanword (amplitude) | 1 | t4 |
| בְּאַמְפֶּר | be-amper | loanword (ampere) | 1 | t1 |
| בְּאֶף | be-ef | letter names of an English acronym (FM) | 1 | t6 |
| בַּגּוֹבַהּ | ba-gova | homograph: gova (height) vs gove (collects) | 1 | t4 |
| בְּדִיפּוֹל | be-dipol | loanword (dipole), with be- | 1 | t6 |
| בְּדֶצִיבֶּלִים | be-detsibelim | loanword (decibel) | 2 | opening, t3 |
| בַּהֶסְפֵּק | ba-hespek | homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier) | 4 | t4, t5, t6, summary |
| בְּהֶרְץ | be-herts | homograph: herts (hertz) vs ha-rats (the runner) | 2 | t1, t4 |
| בְּוָואט | be-vat | loanword (watt) | 1 | t1 |
| בְּווֹלְט | be-volt | loanword (volt) | 2 | t1 |
| בְּוִי | be-vi | letter names of an English acronym | 1 | t6 |
| בִּי | bi | letter names of an English acronym | 1 | t6 |
| בְּיוּ | be-yu | Latin letter name (U) of UHF, with be- | 1 | summary |
| בְּכֶבֶל | be-khevel | homograph: kevel (a cable) vs kaval (chained), with be- | 2 | opening, summary |
| בַּכֶּבֶל | ba-kevel | homograph: kevel (a cable) vs kaval (bound) | 1 | t1 |
| בְּמַעֲבָר | be-ma'avar | homograph: ma'avar (a pass) vs me'ever (beyond) | 1 | summary |
| בְּמַעְגָּל | be-ma'gal | homograph: ma'gal (a circuit) vs me'agel (rounds off) | 1 | t1 |
| בַּנַּגָּד | ba-nagad | homograph: nagad (a resistor) vs neged (against) | 1 | t1 |
| בַּסְּפֶּקְטְרוּם | ba-spektrum | loanword (spectrum) | 2 | t4, summary |
| בְּעֵרֶךְ | be-erech | homograph: erech (a value) vs arach (arranged) | 6 | opening, t2, t3, t5, t6 |
| בְּפִּי | be-pi | letter names of an English acronym (PSK): pi, not fi | 1 | t6 |
| בַּפַּס | ba-pas | short word: pas (a band) vs pes | 1 | t4 |
| בְּקוֹד | be-kod | short loanword: kod (a code) | 1 | t5 |
| בַּקּוֹרֶלַצְיָה | ba-korelatsya | technical loanword (correlation), with ba- | 1 | t5 |
| בְּקוֹרֶלַצְיָה | be-korelatsya | technical loanword (correlation), with be- | 1 | t6 |
| בְּקֵיי | be-key | letter names of an English acronym | 1 | t6 |
| בַּשָּׂדֶה | ba-sade | homograph: sade (a field) vs the construct sde | 3 | t1, t6 |
| בְּתֶדֶר | be-teder | technical term: teder (frequency) | 2 | t4, t6 |
| בַּתֶּדֶר | ba-teder | technical term: teder (frequency) | 1 | t4 |
| בַּתְּדָרִים | ba-tdarim | technical term: teder (frequency) | 1 | t3 |
| בְּתֵיבוֹת | be-teivot | homograph: teivot (boxes) vs tevot (words, arks) | 1 | opening |
| בְּתַיִל | be-tayil | rare word: tayil (a wire) | 1 | t6 |
| גּוֹבַהּ | gova | homograph: gova (height) vs gove (collects) | 2 | t1, t4 |
| גִּיגָה-הֶרְץ | giga-herts | loanword (gigahertz) | 2 | t6 |
| דֶּצִיבֶּל | detsibel | loanword (decibel) | 17 | t3, t4, t5, t6, summary |
| דֶּצִיבֶּלִים | detsibelim | loanword (decibel) | 3 | t3 |
| הָאוּנָּה | ha-una | technical term: una (a lobe of a spectrum) | 1 | t6 |
| הָאוֹפֶק | ha-ofek | homograph: ofek (the horizon) vs afak (restrained himself) | 1 | opening |
| הָאַמְפְּלִיטוּדָה | ha-amplituda | loanword (amplitude) | 1 | t6 |
| הַגּוֹבַהּ | ha-gova | homograph: gova (height) vs gove (collects) | 1 | t1 |
| הֵד | hed | short word: hed (an echo) | 1 | t5 |
| הַדָּבָר | ha-davar | homograph: davar (a thing) vs diber (spoke) | 1 | t1 |
| הַדֶּצִיבֶּלִים | ha-detsibelim | loanword (decibel) | 1 | opening |
| הַהֵד | ha-hed | short word: hed (an echo) | 2 | t5 |
| הַהֶסְפֵּק | ha-hespek | homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier) | 4 | t1, t3, t4 |
| הַהֶסְפֵּקִים | ha-hespekim | homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier) | 1 | t5 |
| הַזֶּרֶם | ha-zerem | homograph: zerem (a current) vs zaram (flowed) | 1 | t1 |
| הַחִצִּים | ha-chitsim | homograph: chitsim (arrows) vs chatsim (halve) | 1 | t1 |
| הַיּוֹנוֹסְפֵרָה | ha-yonosfera | technical loanword (ionosphere) | 1 | t6 |
| הַכֶּבֶל | ha-kevel | homograph: kevel (a cable) vs kaval (bound) | 1 | t1 |
| הַלָּבָן | ha-lavan | homograph: lavan (white) vs le-ven (to a son) | 1 | t4 |
| הַמִּטְעָן | ha-mit'an | homograph: mit'an (a charge) vs mat'en (a charger) | 2 | t1 |
| הַמִּטְעָנִים | ha-mit'anim | homograph: mit'an (a charge) vs mat'en (a charger) | 1 | t1 |
| הַמַּכָּ״ם | ha-makam | acronym read as a word: makam (radar) | 1 | opening |
| הַמְּסַנֵּן | ha-mesanen | homograph: mesanen (a filter, filters) vs the dictionary form masnen | 2 | t4 |
| הַמִּסְפָּר | ha-mispar | homograph: mispar (number) vs mesaper (tells) | 1 | t2 |
| הַמִּסְפָּרִים | ha-misparim | homograph: mispar (a number) vs sapar (a barber) | 1 | summary |
| הַמַּקְלֵט | ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 6 | t3, t4, t5, t6 |
| הֲמָרוֹת | hamarot | homograph: hamarot (conversions) vs hamarat (the conversion of) | 2 | summary |
| הַמַּשְׁדֵּר | ha-mashder | homograph: mashder (a transmitter) vs meshader (transmits) | 2 | t5, summary |
| הַמֶּתַח | ha-metach | homograph: metach (voltage) vs matach (stretched) | 4 | t1, t3 |
| הַנַּגָּד | ha-nagad | homograph: nagad (a resistor) vs neged (against) | 2 | t1, t4 |
| הַסְּמָלִים | ha-smalim | homograph: smalim (symbols) vs samalim (sergeants) | 1 | t6 |
| הַסִּנְכְּרוּן | ha-sinkrun | loanword (synchronization) | 1 | t6 |
| הַסַּף | ha-saf | short word: saf (a threshold) vs sof | 1 | t3 |
| הֶסְפֵּק | hespek | homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier) | 10 | t3, t6, summary |
| הַסְּפֶּקְטְרוּם | ha-spektrum | loanword (spectrum) | 2 | t4, t6 |
| הַעֲמָקָה | ha'amaka | homograph: ha'amaka (a deep dive) vs he'emika (deepened) | 1 | opening |
| הָעֵרֶךְ | ha-erech | homograph: erech (a value) vs arach (arranged) | 3 | t2, t3 |
| הַפָּאזָה | ha-faza | loanword (phase) | 2 | t6 |
| הַפוֹרְמָט | ha-format | loanword (format): f, not p | 1 | t2 |
| הַפַּס | ha-pas | short word: pas (a band) vs pes | 5 | t3, t4 |
| הַקַּבָּל | ha-kabal | homograph: kabal (a capacitor) vs kibel (received) | 2 | t4 |
| הַקּוֹד | ha-kod | short loanword: kod (a code) | 1 | t5 |
| הַקּוֹרֶלַצְיָה | ha-korelatsya | technical loanword (correlation) | 2 | opening, t5 |
| הַקִּיטָּעוֹן | ha-kita'on | technical term: kita'on (cutoff) | 1 | t4 |
| הַרְמוֹנְיוֹת | harmonyot | loanword (harmonics) | 1 | t4 |
| הָרַס | haras | homograph: haras (destroyed) vs heres (ruin) | 1 | t5 |
| הֶרְץ | herts | homograph: herts (hertz) vs ha-rats (the runner) | 11 | t1, t2, t4 |
| הַשָּׂדֶה | ha-sade | homograph: sade (a field) vs the construct sde | 5 | t1, t6, summary |
| הַתֶּדֶר | ha-teder | technical term: teder (frequency) | 6 | t2, t4, t6, summary |
| הַתְּדָרִים | ha-tdarim | technical term: teder (frequency) | 5 | t2, t3, t4 |
| הַתֶּרְמִי | ha-termi | loanword (thermal) | 1 | t4 |
| וְאֵיי | ve-ey | letter names of an English acronym (AM) | 2 | t6 |
| וְאֶלֶף | ve-elef | homograph: elef (a thousand) vs alef (the letter) | 1 | t5 |
| וְאֶס | ve-es | letter name (s) | 1 | t5 |
| וְאִפְנוּן | ve-ipnun | technical term: ipnun (modulation), with ve- | 1 | summary |
| וּבְאֵיי | u-ve-ey | letter names of an English acronym (AM) | 1 | t6 |
| וּבְאֶלֶף | u-ve-elef | homograph: elef (a thousand) vs alef (the letter) | 1 | t5 |
| וּבַפָאזָה | u-va-faza | loanword (phase): f, not p | 1 | t4 |
| וּבְפּוּלְסִים | u-ve-pulsim | loanword (pulses), with u-be- | 1 | t6 |
| וּבְפִּי | u-ve-pi | letter names of an English acronym (PSK): pi, not fi | 1 | t6 |
| וְדִיפּוֹל | ve-dipol | technical loanword (dipole) | 2 | t6 |
| וְהַהֶסְפֵּק | ve-ha-hespek | homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier) | 2 | t1, t4 |
| וְהַכִּימוּי | ve-ha-kimuy | technical term: kimuy (quantization) | 1 | t2 |
| וְהַמַּגְבֵּר | ve-ha-magber | homograph: magber (an amplifier) vs magbir (amplifies) | 1 | t3 |
| וְהַמַּקְלֵט | ve-ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 2 | t3, t5 |
| וְהָעֲקוּמָּה | ve-ha-akuma | technical term: akuma (a curve) | 1 | t3 |
| וְהַפוֹרְמָט | ve-ha-format | loanword (format): f, not p | 1 | t2 |
| וְהַקּוֹד | ve-ha-kod | short loanword: kod (a code) | 1 | t6 |
| וְהַקּוֹרֶלַצְיָה | ve-ha-korelatsya | technical loanword (correlation) | 1 | summary |
| וְהַשָּׂדֶה | ve-ha-sade | homograph: sade (a field) vs the construct sde | 1 | t1 |
| וְהַתַּיִל | ve-ha-tayil | rare word: tayil (a wire) | 1 | t6 |
| וָואט | vat | loanword (watt) | 3 | t1, t3 |
| ווֹלְט | volt | loanword (volt) | 8 | t1, t2, t3, t4 |
| וְזֶרֶם | ve-zerem | homograph: zerem (a current) vs zaram (flowed) | 1 | opening |
| וִי | vi | letter names of an English acronym | 1 | t6 |
| וְכִימוּי | ve-chimuy | technical term: kimuy (quantization) | 2 | t2 |
| וּמַגְבֵּר | u-magber | homograph: magber (an amplifier) vs magbir (amplifies) | 2 | t3 |
| וּמִטְעָנִים | u-mit'anim | homograph: mit'an (a charge) vs mat'en (a charger) | 1 | t1 |
| וּמְסַנֵּן | u-mesanen | homograph: mesanen (a filter, filters) vs the dictionary form masnen | 1 | summary |
| וּמְעַגְּלִים | u-me'aglim | homograph: me'aglim (round off) vs ma'galim (circles, circuits) | 1 | t2 |
| וּמְשַׁדֵּר | u-meshader | homograph: meshader (transmits) vs mashder (a transmitter) | 1 | t3 |
| וּמֶתַח | u-metach | homograph: metach (voltage) vs matach (stretched) | 1 | summary |
| וְנַגָּד | ve-nagad | homograph: nagad (a resistor) vs neged (against) | 1 | t1 |
| וְנִרְאֶה | ve-nire | homograph: nire (looks; we will see) vs nira (was seen) | 1 | t2 |
| וְסִנְכְּרוּן | ve-sinkhron | loanword (synchronization), with ve- | 1 | t6 |
| וּפָאזָה | u-faza | loanword (phase): f, not p | 2 | t1 |
| וּפּוּלְסִים | u-pulsim | loanword (pulses), with u- | 1 | t6 |
| וּפִּי | u-pi | Latin letter name (P), with u- | 1 | opening |
| וּפַס | u-fas | short word: pas (a band) vs pes | 1 | t4 |
| וְקַבָּל | ve-kabal | homograph: kabal (a capacitor) vs kibel (received) | 2 | t4 |
| וְקוֹדִים | ve-kodim | short loanword: kod (a code) | 2 | t5 |
| וְקוֹרֶלַצְיָה | ve-korelatsya | technical loanword (correlation) | 1 | summary |
| וְקֶצֶב | ve-ketsev | homograph: ketsev (a rate) vs katsav (a butcher) | 1 | t3 |
| וְשָׂדֶה | ve-sade | homograph: sade (a field) vs sh- readings | 1 | t6 |
| וְשָׂדוֹת | ve-sadot | homograph: sade (a field) vs the construct sde | 1 | t1 |
| זָז | zaz | short verb, read zaz (moves) | 2 | opening, t6 |
| זֶרֶם | zerem | homograph: zerem (a current) vs zaram (flowed) | 9 | t1, t5, t6, summary |
| חִילּוּפִין | chilufin | technical term: zerem chilufin (alternating current) | 1 | t6 |
| חֶלְקֵי | chelkei | homograph: chelkei (divided by) vs chelki (partial) | 9 | t1, t3, t4, t5, t6 |
| חַם | cham | homograph: cham (warm) vs chem | 1 | opening |
| חִצִּים | chitsim | homograph: chitsim (arrows) vs chatsim (halve) | 2 | t1 |
| יוּ | yu | letter names of an English acronym | 2 | t6 |
| יִשָּׁעֲנוּ | yisha'anu | passive future, read yisha'anu (will lean) | 1 | opening |
| כֶּבֶל | kevel | homograph: kevel (a cable) vs kaval (bound) | 4 | opening, t1, t3, t5 |
| כִּימוּי | kimuy | technical term: kimuy (quantization) | 1 | t2 |
| כְּמִסְפָּר | ke-mispar | homograph: mispar (number) vs mesaper (tells) | 1 | t2 |
| כְּמֶתַח | ke-metach | homograph: metach (voltage) vs matach (stretched) | 1 | t3 |
| כְּשֶׁאֶף | ke-she-ef | Latin letter name (f), with ke-she- | 1 | t6 |
| כְּשֶׁמִּטְעָנִים | kshe-mit'anim | homograph: mit'an (a charge) vs mat'en (a charger) | 1 | t1 |
| לָבָן | lavan | homograph: lavan (white) vs le-ven (to a son) | 4 | t4 |
| לְדֶצִיבֶּל | le-detsibel | loanword (decibel) | 1 | t4 |
| לַהֵד | la-hed | short word: hed (an echo) | 1 | summary |
| לוֹגָרִיתְמִים | logaritmim | loanword (logarithms) | 1 | opening |
| לַזֶּרֶם | la-zerem | homograph: zerem (a current) vs zaram (flowed) | 2 | t1 |
| לְחוֹם | le-chom | homograph: chom (heat) vs chum (brown) | 1 | t1 |
| לַמְדָּא | lamda | Greek letter name (lambda) | 2 | t6 |
| לְמִטְעָן | le-mit'an | homograph: mit'an (a charge) vs mat'en (a charger) | 2 | t1 |
| לְמִסְפָּר | le-mispar | homograph: mispar (number) vs mesaper (tells) | 1 | opening |
| לְמִסְפָּרִים | le-misparim | homograph: mispar (number) vs mesaper (tells) | 3 | opening, t2, t6 |
| לַמַּקְלֵט | la-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 1 | t3 |
| לְמֶתַח | le-metach | homograph: metach (voltage) vs matach (stretched) | 2 | opening, t6 |
| לְסִינוּס | le-sinus | loanword (sine) | 3 | t1, t3, t4 |
| לְסִינוּסִים | le-sinusim | loanword (sine) | 1 | t4 |
| לְסַף | le-saf | short word: saf (a threshold) vs sof | 1 | t3 |
| לַסְּפֶּקְטְרוּם | la-spektrum | loanword (spectrum) | 1 | t4 |
| לְסֵפֶר | le-sefer | homograph: sefer (a book) vs sapar (a barber) | 2 | t5, t6 |
| לַפַּס | la-pas | short word: pas (a band) vs pes | 1 | t4 |
| לְקוֹד | le-kod | short loanword: kod (a code) | 1 | t5 |
| לְרֶבַע | le-reva | homograph: reva (a quarter) vs rova (a district) | 1 | t1 |
| לְרֶצֶף | le-retsef | homograph: retsef (a sequence) vs ritsef (tiled), with le- | 1 | opening |
| לְתֶדֶר | le-teder | technical term: teder (frequency) | 1 | t4 |
| מֵאֶל | me-el | letter names of an English acronym | 1 | t6 |
| מַגְבֵּר | magber | homograph: magber (an amplifier) vs magbir (amplifies) | 1 | t3 |
| מֶגָה-ביט | mega-bit | loanword (megabit) | 3 | opening, t6 |
| מֶגָה-הֶרְץ | mega-herts | loanword (megahertz) | 7 | t6, summary |
| מֵהָאַמְפְּלִיטוּדָה | me-ha-amplituda | loanword (amplitude) | 1 | t4 |
| מֵהַהֶסְפֵּק | me-ha-hespek | homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier) | 1 | t4 |
| מֵהַחוֹם | me-ha-chom | homograph: chom (heat) vs chum (brown) | 1 | t3 |
| מוֹצֵא | motse | homograph: motse (finds) vs motsa (origin) | 1 | t3 |
| מֵחֶלְקֵי | me-chelkei | homograph: chelkei (divided by) vs chelki (partial) | 1 | t3 |
| מִטְעָן | mit'an | homograph: mit'an (a charge) vs mat'en (a charger) | 5 | opening, t1 |
| מִטְעָנִים | mit'anim | homograph: mit'an (a charge) vs mat'en (a charger) | 5 | t1, summary |
| מִילִיאַמְפֶּר | mili-amper | loanword (milliampere) | 1 | t1 |
| מַכָּ״ם | makam | acronym read as a word: makam (radar) | 3 | t5, summary |
| מִמִּטְעָן | mi-mit'an | homograph: mit'an (a charge) vs mat'en (a charger) | 1 | t1 |
| מִמְסָר | mimsar | technical term: mimsar (a relay) | 4 | t3 |
| מְסַנֵּן | mesanen | homograph: mesanen (a filter, filters) vs the dictionary form masnen | 8 | t4, t5, t6, summary |
| מְסַנְּנִים | mesanenim | homograph: mesanen (a filter, filters) vs the dictionary form masnen | 3 | t2, t4 |
| מִסְפַּר | mispar (construct) | construct state: mispar ha-... (the number of); the bare word can be read mesaper | 5 | t1, t2 |
| מִסְפָּר | mispar | homograph: mispar (number) vs mesaper (tells) | 2 | t2 |
| מִסְפָּרִים | misparim | homograph: mispar (number) vs mesaper (tells) | 5 | t1, t2 |
| מַעֲבָר | ma'avar | homograph: ma'avar (a pass) vs me'ever (beyond) | 1 | summary |
| מְעַגֵּל | me'agel | homograph: me'agel (rounds off) vs ma'gal (a circuit) | 1 | t2 |
| מַעְגָּל | ma'gal | homograph: ma'gal (a circuit) vs me'agel (rounds off) | 1 | t5 |
| מְעַגְּלִים | me'aglim | homograph: me'aglim (round off) vs ma'galim (circles, circuits) | 1 | t2 |
| מִפִּי | mi-pi | letter names of an English acronym (PSK): pi, not fi | 1 | t6 |
| מְצַבֶּרֶת | metsaberet | verb: metsaberet (accumulates), not matsberet | 1 | summary |
| מַקְלֵט | maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 2 | t3 |
| מִשְּׁבָב | mi-shvav | technical term: shvav (a chip of a code) | 1 | t5 |
| מַשְׁדֵּר | mashder | homograph: mashder (a transmitter) vs meshader (transmits) | 1 | t3 |
| מְשַׁדֵּר | meshader | homograph: meshader (transmits) vs mashder (a transmitter) | 1 | t5 |
| מִשְּׁמוֹנֶה | mi-shmone | number before a Latin name (8PSK), read mi-shmone | 1 | t6 |
| מַשְׁרֵן | mashren | technical term: mashren (an inductor) | 1 | t4 |
| מֶתַח | metach | homograph: metach (voltage) vs matach (stretched) | 8 | opening, t1, t3, summary |
| מְתַקֵּן | metaken | homograph: metaken (corrects) vs mitkan (a facility) | 1 | t3 |
| נַגָּד | nagad | homograph: nagad (a resistor) vs neged (against) | 2 | t3, t4 |
| נַיְיקְוִויסְט | naykvist | name (Nyquist) | 1 | t2 |
| נִרְאֶה | nire | homograph: nire (looks; we will see) vs nira (was seen) | 3 | t3, t5, t6 |
| סוּפֶּרְפּוֹזִיצְיָה | superpozitsya | technical loanword (superposition) | 1 | t1 |
| סִי | si | letter name (C) | 4 | t4, t6 |
| סִינוּס | sinus | loanword (sine) | 8 | t1, t2, t4, t5 |
| סִינוּסִים | sinusim | loanword (sine) | 3 | t4 |
| סֵמֶל | semel | homograph: semel (a symbol) vs samal (a sergeant) | 2 | t6 |
| סֶנְטִינֶל | sentinel | name (Sentinel) | 1 | opening |
| סַף | saf | short word: saf (a threshold) vs sof | 1 | t3 |
| סְפֶּקְטְרוּם | spektrum | loanword (spectrum) | 2 | opening, t4 |
| עוֹלֶה | ole | gender homograph: ole (rises; masculine) vs ola | 1 | t1 |
| עוֹלָה | ola | gender homograph: ola (rises; feminine) vs ole | 1 | t2 |
| עֵרֶךְ | erech | homograph: erech (a value) vs arach (arranged) | 3 | t2 |
| פָּאזָה | faza | loanword (phase) | 1 | t6 |
| פוֹטוֹנִים | fotonim | loanword (photon): f, not p | 1 | t6 |
| פּוּלְס | puls | loanword (pulse): p, not f | 2 | t5, summary |
| פוּרְיֵיה | furye | name (Fourier): f, not p | 3 | opening, t4 |
| פִּי | pi | letter name (P): pi, not fi or pe (a mouth) | 9 | t5, t6, summary |
| פַּס | pas | short word: pas (a band) vs pes | 4 | t3, t4 |
| פְּסֵאוּדוֹ-אַקְרָאִי | pse'udo-akra'i | technical loanword (pseudo-random) | 2 | t5 |
| קוֹד | kod | short loanword: kod (a code) | 7 | t3, t5 |
| קוּלוֹן | kulon | name of a unit and of a law (Coulomb) | 3 | t1 |
| קוֹרֶלַצְיָה | korelatsya | technical loanword (correlation) | 2 | t5, summary |
| קְיוּ | kyu | letter names of an English acronym | 2 | t6 |
| קֵיי | key | letter names of an English acronym | 13 | opening, t6, summary |
| קִילוֹ-הֶרְץ | kilo-herts | loanword (kilohertz) | 1 | summary |
| קֶצֶב | ketsev | homograph: ketsev (a rate) vs katsav (a butcher) | 8 | t1, t2, t3 |
| קָצָר | katsar | homograph: katsar (short) vs ketser (a short circuit) | 6 | t1, t2, t3, t4, t5, t6 |
| קְרוֹס-קוֹרֶלַצְיָה | kros-korelatsya | technical loanword (cross-correlation) | 1 | t5 |
| רֶבַע | reva | homograph: reva (a quarter) vs rova (a district) | 1 | t2 |
| רֶווַח | revach | homograph: revach (a gain) vs ravach (was relieved) | 1 | t5 |
| רָמוֹת | ramot | homograph: ramot (levels) vs ramut | 3 | t2 |
| רָצִיף | ratsif | homograph: ratsif (continuous) vs retsif (a platform) | 2 | opening, t1 |
| שְׁבָב | shvav | technical term: shvav (a chip of a code) | 4 | t5 |
| שְׁבָבִים | shvavim | technical term: shvav (a chip of a code) | 7 | t5, summary |
| שָׂדֶה | sade | homograph: sade (a field) vs the construct sde | 4 | opening, t1, t6 |
| שֶׁהַמְּסַנֵּן | she-ha-mesanen | homograph: mesanen (a filter, filters) vs the dictionary form masnen | 1 | t4 |
| שֶׁהַמַּקְלֵט | she-ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 3 | opening, t3 |
| שֶׁהַסְּפֶּקְטְרוּם | she-ha-spektrum | loanword (spectrum) | 1 | t4 |
| שֶׁהַקַּבָּל | she-ha-kabal | homograph: kabal (a capacitor) vs kibel (received) | 1 | t4 |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | 5 | t1, t4, t5 |
| שֶׁמִּשְׁתַּנֶּה | she-mishtane | homograph: mishtane (changes, varies) vs mishtane (a variable, said the same; kept for the stress) | 2 | t1 |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 9 | t1, t2, t4 |
| שֵׁשֶׁת | sheshet | construct state of six: sheshet (the six of) | 1 | summary |
| תֶּדֶר | teder | technical term: teder (frequency) | 11 | t2, t4, t5, t6 |
| תְּדָרִים | tdarim | technical term: teder (frequency) | 8 | opening, t2, t4, t5 |
| תָּוֶוךְ | tavekh | rare word: tavekh (a medium) | 1 | t6 |
| תַּכְנְנוּ | tachnenu | homograph: tachnenu (plan!) vs tichnanu (we planned) | 1 | summary |
| תֶּרְמִי | termi | loanword (thermal) | 3 | t3, t6 |

### Test text (145 sentences from the scripts that together hold every vocalized form, about 10,167 characters)

Read once with the chosen Hebrew voice before any take; listen for each vocalized word. Sentences are copied from the
`say` lines as they are.

1. לתחומים יש שמות: וִי אֵייץ׳ אֶף עד שלוש מאות מֶגָה-הֶרְץ, יוּ אֵייץ׳ אֶף עד שלושת אלפים, ומעל גִּיגָה-הֶרְץ אותיות, מֵאֶל ועד קֵיי אֵיי.
2. שניים: אִפְנוּן משנה אַמְפְּלִיטוּדָה, תֶּדֶר או פָּאזָה, ובאותו הֶסְפֵּק שיא פִּי אֶס קֵיי שוגה הכי מעט.
3. זה מתחיל בְּכֶבֶל: מִטְעָנִים דוחפים זה את זה דרך הַשָּׂדֶה, מֶתַח דוחף זֶרֶם, וּמֶתַח שמשתנה בזמן הוא אות.
4. הַמַּקְלֵט מְסַנֵּן, מוצא את הַסִּנְכְּרוּן בְּקוֹרֶלַצְיָה, מחליט, וְהַקּוֹד מתקן.
5. במחזור אחד הגל עובר אורך גל אחד, ולכן לַמְדָּא שווה סִי חֶלְקֵי אֶף, כְּשֶׁאֶף הוא הַתֶּדֶר.
6. הצעד השני הוא כִּימוּי: מְעַגְּלִים כל עֵרֶךְ לרמה הקרובה ביותר, מתוך מִסְפָּר קבוע של רָמוֹת.
7. זה רעש תֶּרְמִי, והוא נמצא בכל נַגָּד, כֶּבֶל וּמַגְבֵּר.
8. הרעש הַתֶּרְמִי הוא רעש לָבָן, ולכן הַהֶסְפֵּק שלו גדל עם רוחב הַפַּס.
9. בין מִטְעָן חיובי לְמִטְעָן שלילי הַחִצִּים פונים לאותו צד, וְהַשָּׂדֶה חזק.
10. המתמטיקה של פוּרְיֵיה ושל הַקּוֹרֶלַצְיָה מחכה בְּתֵיבוֹת הַעֲמָקָה, ואפשר לדלג עליה.
11. בְּפִּי אֶס קֵיי שתי הצורות הפוכות; בְּאֵיי אֶם אחת מהן שקט, ורעש לבדו נִרְאֶה כמו גל.
12. בדוגמה הוא אלף הֶרְץ: שָׁם עוברים שבעים ואחד אחוז מֵהָאַמְפְּלִיטוּדָה, חצי מֵהַהֶסְפֵּק.
13. אור הופך לְמֶתַח ולביטים, עם תיקון שגיאות וְסִנְכְּרוּן, על הַפָּאזָה של גל נושא בתחום אֶקְס.
14. אבל מַעְגָּל פשוט של תאי זיכרון מייצר אותו, ולכן הַמַּשְׁדֵּר וְהַמַּקְלֵט מייצרים את אותו קוֹד.
15. כל פרק זמן במצב אחד נקרא סֵמֶל, וּבְפּוּלְסִים מלבניים הָאוּנָּה הראשית רחבה פי שניים מקצב הַסְּמָלִים.
16. עם שלושים ואחד שְׁבָבִים מוסיפים חמישה עשר דֶּצִיבֶּל, ועם אֶלֶף עשרים ושלושה מוסיפים שלושים דֶּצִיבֶּל: פי אלף בַּהֶסְפֵּק.
17. הדגימה חותכת את הזמן, וְהַכִּימוּי מְעַגֵּל את הָעֵרֶךְ.
18. דוגמה: לְסִינוּס של ווֹלְט אחד יש הֶסְפֵּק של חצי וָואט.
19. חוק אוֹם מקשר ביניהם: הַמֶּתַח שווה לַזֶּרֶם כפול ההתנגדות.
20. שניים: ההמרה היא שְׁנֵי צעדים, דגימה בזמן וְכִימוּי בְּעֵרֶךְ.
21. והדרך חזרה, השחזור, מדויקת רק אִם אין באות תְּדָרִים מעל חצי קֶצֶב הדגימה.
22. שָׂדֶה חשמלי וְשָׂדֶה מגנטי, מאונכים זה לזה, ממשיכים זה את זה בלי תָּוֶוךְ.
23. רעש שֶׁהַסְּפֶּקְטְרוּם שלו שטוח, באותו גּוֹבַהּ בכל הַתְּדָרִים, נקרא רעש לָבָן.
24. מַשְׁרֵן וְקַבָּל יחד מעבירים פַּס צר סביב תֶּדֶר אחד: כך מכשיר רדיו מתכוונן לתחנה.
25. נכנס פחות רעש, אבל הַמְּסַנֵּן חותך את הדיבור עצמו, והיחס צונח אֶל מתחת לְדֶצִיבֶּל אחד.
26. זֶרֶם חִילּוּפִין בְּתַיִל, מאות מיליוני תנודות בשנייה, שולח את השינויים החוצה כמו אַדְווֹת.
27. כי הוא הַדָּבָר שזז: כְּשֶׁמִּטְעָנִים מתנודדים באנטנה, השינוי בַּשָּׂדֶה מתרחק במהירות האור.
28. נחשב יחס אות לרעש בְּדֶצִיבֶּלִים, נקרא סְפֶּקְטְרוּם, ונשווה בין אֵיי אֶם, אֶף אֶם וּפִּי אֶס קֵיי.
29. לְקוֹד פְּסֵאוּדוֹ-אַקְרָאִי יש שיא אחד, חד: הוא נִרְאֶה אקראי, ולכן לא דומה לעצמו בשום הזזה אַחֶרֶת.
30. הרעיון של פוּרְיֵיה: כמעט כל אות אפשר לבנות כסכום של סִינוּסִים, כל אחד בתדירות, בָּאַמְפְּלִיטוּדָה וּבַפָאזָה משלו.
31. הַמַּשְׁדֵּר שלו בְּיוּ אֵייץ׳ אֶף, בארבע מאות שלושים וחמישה מֶגָה-הֶרְץ, בערוץ ברוחב עשרים וחמישה קִילוֹ-הֶרְץ, ותחנת הקרקע רואה אותו כשמונה דקות בכל מַעֲבָר.
32. מַכָּ״ם מחפש את הַהֵד של אות מוכר.
33. תדירות: מִסְפַּר המחזורים בשנייה, בְּהֶרְץ.
34. הַקַּבָּל צריך זמן כדי להיטען דרך הַנַּגָּד.
35. מה שנשאר בַּנַּגָּד הוא אנרגיה, שהופכת לְחוֹם.
36. וּפּוּלְסִים מעוצבים דוחסים את הַסְּפֶּקְטְרוּם.
37. זה גל אֶלֶקְטְרוֹמַגְנֶטִי, וְהַתַּיִל הוא אנטנה.
38. זֶרֶם הוא הַמִּטְעָן שעובר בכל שנייה, בְּאַמְפֶּר.
39. אַמְפְּלִיטוּדָה: הַגּוֹבַהּ המרבי שלו, בְּווֹלְט.
40. ותיקון לְסֵפֶר הקורס: גל רדיו לא נישא על פוֹטוֹנִים.
41. כאן אִיקְס הוא האות שהתקבל, פִּי התבנית, וְאֶס ההזזה.
42. לוֹגָרִיתְמִים לא צריך: את הַדֶּצִיבֶּלִים סופרים באפסים.
43. אחר כך, איך אות רָצִיף הופך לְמִסְפָּרִים, ומה הרעש עושה להם.
44. האות הפשוט ביותר הוא סִינוּס, ושלושה מִסְפָּרִים מתארים אותו.
45. עם אֶן שְׁבָבִים, יחס הַהֶסְפֵּקִים של האות והרעש משתפר פי אֶן.
46. ופרקי הַמַּכָּ״ם, הניווט ותחנת הקרקע יִשָּׁעֲנוּ על מה שנלמד כאן.
47. הַזֶּרֶם הוא תשע חֶלְקֵי ארבע מאות וחמישים: עשרים מִילִיאַמְפֶּר.
48. המרחק יבוא מזמן ההגעה, וְהַקּוֹרֶלַצְיָה תחזור בשם דחיסת פּוּלְס.
49. הוא הפך לְמֶתַח, לְמִסְפָּר, לְרֶצֶף ביטים ולשינויים זעירים בגל רדיו.
50. תֶּדֶר הַקִּיטָּעוֹן שלו הוא אחד חֶלְקֵי שתיים פאי, כפול אָר, כפול סִי.
51. שלושה: ביט מתהפך כשהרעש חוצה את סַף ההחלטה, וְקֶצֶב השגיאות יורד בתלילות.
52. אחד: הכוח בין מִטְעָנִים נחלש עם ריבוע המרחק, וְשָׂדוֹת מתחברים כמו חִצִּים.
53. מִמְסָר אנלוגי מגביר וּמְשַׁדֵּר הלאה הכול, כולל הרעש, והרעש מצטבר מקטע לקטע.
54. כל הַהֶסְפֵּק שלו נמצא בְּתֶדֶר אחד, וְהַהֶסְפֵּק של הרעש מפוזר על מאות תְּדָרִים.
55. בַּסְּפֶּקְטְרוּם, צליל ורעש נראים שונים, וּמְסַנֵּן זורק את מה שמחוץ לפס של האות.
56. את גודל הכוח קובע חוק קוּלוֹן: קבוע, כפול שְׁנֵי הַמִּטְעָנִים, חֶלְקֵי ריבוע המרחק.
57. ובדקות הספורות שבהן הוא מעל הָאוֹפֶק, הוא שופך אליה תמונות בקצב של מאות מֶגָה-ביט בשנייה.
58. כל כך מעט, שהרעש שֶׁהַמַּקְלֵט של הטלפון מייצר בעצמו, רק מפני שהוא חַם, חזק מהאות פי עשרות.
59. הכפולות של הַתֶּדֶר הבסיסי נקראות הַרְמוֹנְיוֹת, והפירוק של אות לְסִינוּסִים הוא התמרת פוּרְיֵיה.
60. את היחס משפרים רק לפני שהרעש מתערבב באות: מַשְׁדֵּר חזק יותר, אנטנה גדולה יותר, מַקְלֵט קר יותר, פַּס צר יותר.
61. וכשהאות כבר דיגיטלי, מְסַנְּנִים במחשב: עוברים לַסְּפֶּקְטְרוּם, מאפסים את הַתְּדָרִים שלא רוצים, וחוזרים לזמן.
62. לכן באותו הֶסְפֵּק שיא, אֶף אֶם צריך שלושה דֶּצִיבֶּל יותר מִפִּי אֶס קֵיי כדי לשגות באותה מידה, וְאֵיי אֶם צריך שישה.
63. כשהרעש בתוך הפס וחזק מהאות, קוֹרֶלַצְיָה עם צורה מוכרת מְצַבֶּרֶת את האות: אלף עשרים ושלושה שְׁבָבִים הם שלושים דֶּצִיבֶּל, ומקום השיא הוא זמן ההגעה.
64. וּפַס צר יותר?
65. זה רֶווַח העיבוד.
66. וְהָעֲקוּמָּה תלולה מאוד.
67. למה הרעש לא הָרַס את השיא?
68. הכלי הוא קְרוֹס-קוֹרֶלַצְיָה.
69. בְּאֶף אֶם משנים את הַתֶּדֶר.
70. הכוח לא יורד לחצי, אלא לְרֶבַע.
71. אבל הם שונים בַּתְּדָרִים שלהם.
72. כל ביט של קוֹד כזה נקרא שְׁבָב.
73. שניים: דֶּצִיבֶּלִים סופרים אפסים.
74. במיקרופון הוא עוֹלֶה ויורד עם הקול.
75. לכן צליל שנבלע בזמן בולט בַּתֶּדֶר.
76. וְקוֹדִים שונים כמעט לא דומים זה לזה.
77. מידע שהלוויין מְשַׁדֵּר משלים את השאר.
78. והתנגדות, בְּאוֹם, אומרת כמה קשה לעבור.
79. מה שקובע איך לקרוא אותם הוא הַפוֹרְמָט.
80. שֵׁשֶׁת הנושאים של הפרק הם החוליות שלה.
81. וּפָאזָה: היכן במחזור הגל מתחיל, במעלות.
82. הַכֶּבֶל מלא אלקטרונים, כמו צינור מלא מים.
83. כמו הכספית במדחום ישן: היא עוֹלָה ברציפות.
84. שלושה: אות הוא מֶתַח שֶׁמִּשְׁתַּנֶּה בזמן.
85. בְּדִיפּוֹל, הַשָּׂדֶה החשמלי מקביל למוטות.
86. השגיאה מגיעה עד חצי מדרגה: כאן, רֶבַע ווֹלְט.
87. שָׂדֶה דוחף אותם, והם זורמים בְּמַעְגָּל סגור.
88. היחס לא משתפר, וְהַמַּגְבֵּר אף מוסיף רעש משלו.
89. מכאן והלאה, הלוויין ישלח אות משלו ויקשיב לַהֵד.
90. ממסר החובבים של תחנת החלל נמצא בְּוִי אֵייץ׳ אֶף.
91. הַמַּקְלֵט יודע משהו אַחֵר: איך האות אמור להיראות.
92. הֵד אחרי אלפית שנייה בא ממרחק מאה וחמישים קילומטר.
93. וּבְאֵיי אֶם, רצף אפסים נראה בדיוק כמו קישור שנפל.
94. ביטים הם רק בחירות, וְהַפוֹרְמָט קובע מה הם אומרים.
95. אות מהיר מתהפך לפני שֶׁהַקַּבָּל נטען, והיציאה קטנה.
96. וְאֶלֶף עשרים ושלושה שְׁבָבִים הם שלושים דֶּצִיבֶּל.
97. וּבְפִּי אֶס קֵיי משנים את הַפָּאזָה: לאפס הגל הפוך.
98. בנושא חמש נִרְאֶה איך הַמַּקְלֵט מוֹצֵא אותו בכל זאת.
99. מתחילים בשאלה פשוטה: מה זָז בתוך כֶּבֶל כשעובר בו אות?
100. אבל מַגְבֵּר מגדיל הכול פי עשרה, את האות ואת הרעש יחד.
101. קודם, מה זורם בְּכֶבֶל: מִטְעָן, שָׂדֶה, מֶתַח וְזֶרֶם.
102. התשובה: שרשרת של הֲמָרוֹת, ובכל אחת מהן מוותרים על משהו.
103. היחסים בתקשורת לוויינים נעים מֵחֶלְקֵי מאה ועד פי מיליון.
104. לַמְדָּא שווה סִי חֶלְקֵי אֶף, וְדִיפּוֹל ארוך כחצי ממנה.
105. נניח שאחד נשלח כְּמֶתַח של פלוס ווֹלְט, ואפס כמינוס ווֹלְט.
106. מתחת לכמה עשרות מֶגָה-הֶרְץ הַיּוֹנוֹסְפֵרָה מחזירה את הגל.
107. סיכום קָצָר של הנושא החמישי: איך מוצאים אות מוכר שחלש מהרעש?
108. רוחב התחום שֶׁהַמְּסַנֵּן מעביר, בְּהֶרְץ, הוא רוחב הסרט שלו.
109. קֶצֶב האנרגיה הזאת הוא הַהֶסְפֵּק: מֶתַח כפול זֶרֶם, בְּוָואט.
110. בְּאֵיי אֶם משנים את הָאַמְפְּלִיטוּדָה: דולק לאחד, כבוי לאפס.
111. ההדגמות של נושאים שלוש, חמש ושש יעזרו לבדוק את הַמִּסְפָּרִים.
112. דוגמה: סוללה של תשעה ווֹלְט וְנַגָּד של ארבע מאות וחמישים אוֹם.
113. כדי לקרוא שורה כְּמִסְפָּר: כל ביט שווה פי שניים מהביט שמימינו.
114. שלושה: מְסַנֵּן מסיר את מה שמחוץ לַפַּס, אבל לא את הרעש שבתוכו.
115. כך כל לווייני ג׳י פי אס חולקים תֶּדֶר אחד, כל אחד בְּקוֹד משלו.
116. מוצאים את השיא בדיוק של חלק קטן מִשְּׁבָב, והמרחק מדויק למטרים.
117. באותו רגע, לוויין צילום כמו סֶנְטִינֶל שתיים חולף מעל תחנת קרקע.
118. הַשָּׂדֶה פונה החוצה מִמִּטְעָן חיובי, ופנימה אֶל מִטְעָן שלילי.
119. כל הפרק התשיעי בְּמַעֲבָר אחד: איך הופכים מידע לגל רדיו, ובחזרה?
120. מִשְּׁמוֹנֶה פִּי אֶס קֵיי והלאה כל ביט דורש יחס אות לרעש גבוה יותר.
121. מִטְעָנִים מאותו סימן דוחים זה את זה, וּמִטְעָנִים מסימנים שונים מושכים.
122. באפנון קְיוּ פִּי אֶס קֵיי יש שני ביטים בכל סֵמֶל, והפס נחצה כמעט בחינם.
123. יש רעש שאי אפשר לברוח ממנו: בכל מוליך, האלקטרונים החופשיים רוטטים מֵהַחוֹם.
124. שגיאה קורית כשהרעש, ברגע המדידה, דוחף את הָעֵרֶךְ אֶל הצד הלא נכון של הַסַּף.
125. הַקּוֹד חזר בדרך שישים ושבע פעמים, ולכן השיא נותן רק את המקום בתוך מחזור אחד.
126. הכלל הוא תנאי נַיְיקְוִויסְט: דוגמים ביותר מפעמיים הַתֶּדֶר הגבוה ביותר שבאות.
127. לווייני תצפית מורידים נתונים בתחום אֶקְס, וטלוויזיה מלוויין מגיעה בְּקֵיי יוּ.
128. ולבסוף, זֶרֶם מתנודד באנטנה הפך לגל במהירות האור, וְאִפְנוּן שם עליו את הביטים.
129. הַמַּקְלֵט מודד את הַמֶּתַח באמצע כל ביט, ומשווה אותו לְסַף החלטה: מעל אפס, אחד.
130. בשלושים ואחד שְׁבָבִים הוא נבלע, וּבְאֶלֶף עשרים ושלושה הוא עומד פי עשרה מעל הרעש.
131. ואותם שמונה ביטים יכולים להיות הַמִּסְפָּר שישים וחמש, האות אֵיי, או פיקסל אפור כהה.
132. סִינוּס דומה לעצמו אחרי כל מחזור, ולכן בַּקּוֹרֶלַצְיָה שלו יש שיאים רבים כמעט שווים.
133. אבל הרעש הַלָּבָן שבתוך הַפַּס נשאר: שָׁם הַמְּסַנֵּן לא יכול להבדיל בינו לבין הדיבור.
134. הוא סִינוּס של מאתיים, ועוד שליש בַּגּוֹבַהּ בשש מאות, חמישית באלף, שביעית באלף וארבע מאות.
135. והפתעה: האות עובר בַּכֶּבֶל במאתיים אלף קילומטר בשנייה ויותר, והאלקטרונים זזים בפחות ממילימטר בשנייה.
136. כשיש כמה מִטְעָנִים, כל אחד פועל כאילו האחרים לא קיימים, והכוחות מתחברים כמו חִצִּים: סוּפֶּרְפּוֹזִיצְיָה.
137. ואות ג׳י פי אס מגיע לַמַּקְלֵט ביחס של מינוס תשעה עשר דֶּצִיבֶּל בְּעֵרֶךְ: הוא חלש מהרעש פי שישים עד שמונים.
138. מעביר נמוכים משאיר את מה שמתחת לְתֶדֶר מסוים, מעביר גבוהים את מה שמעליו, ומעביר פַּס את מה שבין שְׁנֵי קצוות.
139. יחס האות לרעש קובע את השגיאות, מְסַנֵּן מסיר רעש שמחוץ לפס, וְקוֹרֶלַצְיָה מוציאה אות מוכר גם מרעש שבתוך הפס.
140. ואת השגיאות שנשארו אפשר לתקן: קוֹד לתיקון שגיאות מוסיף לפני השידור ביטים מחושבים, וְהַמַּקְלֵט מְתַקֵּן בעזרתם.
141. תַּכְנְנוּ את ההורדה: כמה ביטים, איזה אִפְנוּן ובאיזה קצב כדי להיכנס לערוץ, ואיזה יחס אות לרעש לתמונה כמעט בלי שגיאות.
142. כמו גלגל בסרט: הוא מסתובב עשרים וחמש פעמים בשנייה, המצלמה מצלמת עשרים וארבע תמונות, וְנִרְאֶה שהוא מסתובב פעם אחת בשנייה.
143. דוגמה: עשרה מֶגָה-ביט בשנייה באפנון בִּי פִּי אֶס קֵיי תופסים עשרים מֶגָה-הֶרְץ, ונכנסים לערוץ של שלושים ושישה מֶגָה-הֶרְץ.
144. ביחד, ההמרה היא ארבעה שלבים: לוקחים את האות, מחלקים את הזמן למקטעים קבועים, מודדים את הָעֵרֶךְ בכל מקטע, וּמְעַגְּלִים אותו.
145. מְסַנֵּן בַּפַּס של הטלפון, שלוש מאות עד שלושת אלפים וארבע מאות הֶרְץ, מעלה אותו לאחד עשר דֶּצִיבֶּל: פי שישה עשר בַּהֶסְפֵּק.

### Words left without niqqud on purpose

- `ג׳י פי אס` (GPS), as in the earlier chapters: the letter names are read correctly bare; prefixed forms (`בג׳י`) too.
- `אות` (a signal; read the same as "a letter"), `גל`, `פס`, `קצב`, `רעש`, `ביט` / `ביטים`, `תבנית`, `שיא`, `הזזה`: one reading in context.
- Numbers are written as words in `say` and are not vocalized; their gender follows the noun (feminine for chapter
  numbers: "פרק שלוש עשרה"; masculine for bits: "שלושים ואחד ביטים").
- `מגה-ביט`, `וואט`, `קילומטר`, `סנטימטרים`, `מיליונית`, `מיליארדית`: read correctly bare.

### What the speech-to-text check will write differently (for `STT_SAME["he"]`)

- Numbers come back as digits: 1,023, 57, 31, 420, 43, 13, 20,200, 67, 150, 560, 375, 435, 1,024, 145.8, 8,200.
- Letter names come back in Latin letters: GPS, AM, FM, PSK, BPSK, QPSK, 8PSK, VHF, UHF, RF, the band letters X, Ku, Ka and L, and the symbols N, c, f, x, p, s.
- `סֶנְטִינֶל שתיים` as "Sentinel-2" or "סנטינל 2"; `מַכָּ״ם` as `מכ"ם`; `לַמְדָּא` as "למבדה" or "λ";
  `קְרוֹס-קוֹרֶלַצְיָה` with or without the hyphen; `דֶּצִיבֶּל` as "dB"; `מֶגָה-הֶרְץ` as "MHz" or "מגהרץ".

## Doubts and choices for the user

- The opening drops the meta outline's "a radio wave weakened trillions of times" (data/00-meta.json, video opening): the chapter never says it. The video uses the chapter's own numbers instead: about a tenth of a millionth of a billionth of a watt at the phone, tens of times weaker than the receiver's own noise. Should the meta outline be updated to match?
- Topic 5 says the GPS signal is about 40 times weaker than the noise per chip, while topic 3 and topic 5's opening say 60 to 80 times (in a 2 MHz band). The topic explains the difference in a parenthesis; the video says "about forty times" in b6 and shows the note on screen. Keep, or say only "tens of times" in the narration?
- The opening names Sentinel-2 (a public civilian ESA mission, named in the chapter's opening). Keep the name on screen and in the narration?
- The summary's next-chapter card says "radar" only; the course-design title of chapter 10 is "Radar and SAR". Add SAR to the card (it is not explained yet at that point)?
- Topic 6 leaves Shannon's limit, DVB-S2 and differential PSK out of the narration (deep dive on the page). The 1 to 1.35 factor of shaped pulses, the 10 GHz wavelength, the ISS relay frequency and the photon energy are on screen only. Enough?
- The summary describes the product (CubeSat, 435 MHz, 25 kHz, 8 minutes) and its five questions but gives none of the sample answer, so the video does not spoil the task. Should it show at least the first step (8.4 million bits)?
- Topic 6 and the summary use "we" ("למדנו", "נחשב", "מתכננים בעצמנו") and the summary's product row the plural imperative "תכננו", as gender-neutral forms; the chapter's page speaks to the learner in the masculine singular ("תתכנן"). Keep the neutral forms?

Fixes to done files: none. In `ch09_t1_script.py` the row `a4` vocalizes "מיקרו-קוּלוֹן" and `MARKED` lists the form
"קוּלוֹן"; this matches how the cue matcher splits the word and is not an error.

## English version

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English | Hebrew |
|---|---|---|---|
| `ch09_opening` | 343 | 2:40 | 2:17 |
| `ch09_t1` | 593 | 4:31 | 3:52 |
| `ch09_t2` | 630 | 4:45 | 4:16 |
| `ch09_t3` | 625 | 4:42 | 4:24 |
| `ch09_t4` | 633 | 4:44 | 4:16 |
| `ch09_t5` | 633 | 4:48 | 4:29 |
| `ch09_t6` | 634 | 4:47 | 4:34 |
| `ch09_summary` | 496 | 3:45 | 3:15 |

### Titles and fixed phrases

| Video | English | Hebrew |
|---|---|---|
| `ch09_opening` | Opening: how does a picture from space reach the screen? | סרטון פתיחה: איך תמונה מהחלל מגיעה למסך? |
| `ch09_t1` | Topic 1 summary: charge, field, voltage and current | סיכום נושא 1: מטען, שדה, מתח וזרם |
| `ch09_t2` | Topic 2 summary: from analog to digital | סיכום נושא 2: מאנלוגי לדיגיטלי |
| `ch09_t3` | Topic 3 summary: noise, SNR and bit errors | סיכום נושא 3: רעש, SNR ושגיאות ביטים |
| `ch09_t4` | Topic 4 summary: the frequency domain and filters | סיכום נושא 4: מרחב התדר ומסננים |
| `ch09_t5` | Topic 5 summary: cross-correlation | סיכום נושא 5: קרוס-קורלציה |
| `ch09_t6` | Topic 6 summary: the electromagnetic wave and modulation | סיכום נושא 6: הגל האלקטרומגנטי ואפנון |
| `ch09_summary` | Chapter summary: from measurement to wave and back | סיכום הפרק: מהמדידה לגל ובחזרה |
| kicker | Chapter 9 · Topic N · Summary | פרק 9 · נושא N · סיכום |
| takeaways | Three things to take away | שלושה דברים לקחת מהנושא (בסיכום: מהפרק) |
| next | Next topic: ... / Next chapter: ... | בנושא הבא: ... / בפרק הבא: ... |

### Key terms, as the narration says them

| English | Hebrew (caption) |
|---|---|
| charge | מטען |
| electric field | שדה חשמלי |
| voltage, current, resistance | מתח, זרם, התנגדות |
| signal | אות |
| amplitude, frequency, phase | אמפליטודה, תדירות, פאזה |
| sampling, sample rate | דגימה, קצב דגימה |
| quantization | כימוי |
| aliasing | קיפול |
| Nyquist criterion | תנאי נייקוויסט |
| thermal noise | רעש תרמי |
| signal-to-noise ratio | יחס אות לרעש |
| decibel | דציבל |
| decision threshold | סף החלטה |
| bit error rate | קצב שגיאות ביטים |
| error-correcting code | קוד לתיקון שגיאות |
| spectrum | ספקטרום |
| white noise | רעש לבן |
| filter, bandwidth | מסנן, רוחב סרט |
| cutoff frequency | תדר קיטעון |
| cross-correlation | קרוס-קורלציה |
| template | תבנית |
| chip | שבב |
| processing gain | רווח עיבוד |
| pseudo-random code | קוד פסאודו-אקראי |
| pulse compression | דחיסת פולס |
| electromagnetic wave | גל אלקטרומגנטי |
| dipole | דיפול |
| wavelength | אורך גל |
| ionosphere | יונוספרה |
| carrier | גל נושא |
| modulation | אפנון |
| symbol, symbol rate | סמל, קצב סמלים |
| main lobe | אונה ראשית |
| shaped pulses | פולסים מעוצבים |
| link budget | תקציב קישור |

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers in digits (1,023, 20,200, 1,575.42, 145.8); "8PSK" as "8 PSK"; "Sentinel-2" as "Sentinel 2"; "Ku" as "K U" or
  "Q"; "Ka" as "K A"; "lambda" as "λ"; "megahertz" as "MHz".


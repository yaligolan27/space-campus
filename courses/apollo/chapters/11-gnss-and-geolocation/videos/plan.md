# Chapter 11 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/11-gnss-and-geolocation` (ניווט לווייני ואיכון משדרים). Seven videos, each in two
versions on the same pictures: English narration and Hebrew narration (both recorded later; no voice is chosen yet, so
`VOICE` says "TBD" in every module). Captions are Hebrew in both versions; the words on screen follow the version's
language. Written 2026-12-22. Nothing is drawn or recorded yet.

Each topic video sits at the start of its topic page and works as a summary of the whole topic (the rule of
2026-12-21): every section of the topic page in its order, the key numbers, the formula with every symbol, a worked
example with real numbers, the course book difference the topic corrects, three takeaways and one bridging line.
Every video stays under 5:00 in both languages.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch11_opening` | `tools/video/ch11_opening_script.py` | `tools/video/docs/ch11_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch11_t1` | `tools/video/ch11_t1_script.py` | `tools/video/docs/ch11_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch11_t2` | `tools/video/ch11_t2_script.py` | `tools/video/docs/ch11_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch11_t3` | `tools/video/ch11_t3_script.py` | `tools/video/docs/ch11_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch11_t4` | `tools/video/ch11_t4_script.py` | `tools/video/docs/ch11_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch11_t5` | `tools/video/ch11_t5_script.py` | `tools/video/docs/ch11_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch11_summary` | `tools/video/ch11_summary_script.py` | `tools/video/docs/ch11_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log of each video (every number
with its place in the chapter or its computation) and `POSTER_ROW`, the row and fraction intended for the poster;
`videos.json` still points every chapter 11 poster at `s1`/0.9 and should be updated when the video is drawn (the rows
are in the table below). The chapter's own fact log is `plan/01-sources.md` (ids f1 to f59); the docs modules cite it
as "fact log f..".

The differences from the course book that the chapter notes are kept in the videos the way the chapter says them. The
two main ones: GNSS is one-way, the receiver only listens (a device that transmits and gets an answer is radar,
chapter 10; t1 b9 and b10), and a time difference of arrival leaves a hyperbola, not a parabola (t5 a7, f1, summary
f3). Two smaller ones: three satellites are enough only with a perfect clock, in three dimensions it takes four (t2
b3), and the systems do not all fly at "20,000 to 30,000 km and 12 hours" (t4 e3).

Locating a transmitter is shown only at the public, textbook level of the chapter: the geometry of TDOA, FDOA and
Doppler, and the civil uses the chapter names (search and rescue with Cospas-Sarsat, air traffic control, interference
to communication satellites). The storyboards add no operational detail.

## At a glance

| Video | Rows (narrated) | Hebrew `say` words | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|---|
| `ch11_opening` סרטון פתיחה: איך לוויין אומר לך איפה אתה? | 30 (24) | 292 | 1,609 / 1,703 | 3:20 / 2:39 | A 36, B 72, C 42, D 45 | A 28, B 60, C 32, D 34 | `b5` at 0.9 |
| `ch11_t1` סיכום נושא 1: מדידת מרחק מזמן הגעה | 38 (32) | 496 | 2,831 / 2,990 | 4:44 / 4:20 | A 55, B 48, C 77, D 60, E 41 | A 49, B 45, C 70, D 57, E 34 | `a4` at 0.9 |
| `ch11_t2` סיכום נושא 2: היסט השעון וארבעה לוויינים | 39 (32) | 481 | 2,795 / 2,939 | 4:41 / 4:14 | A 81, B 40, C 37, D 60, E 59 | A 73, B 34, C 31, D 57, E 55 | `a6` at 0.9 |
| `ch11_t3` סיכום נושא 3: מקורות שגיאה וגאומטריה | 39 (32) | 511 | 2,930 / 3,119 | 4:42 / 4:27 | A 80, B 41, C 67, D 48, E 42 | A 82, B 37, C 60, D 45, E 38 | `e4` at 0.9 |
| `ch11_t4` סיכום נושא 4: תיקונים ומערכות הניווט | 38 (31) | 528 | 2,967 / 3,132 | 4:45 / 4:35 | A 57, B 63, C 72, D 50, E 39 | A 49, B 60, C 73, D 54, E 34 | `d3` at 0.95 |
| `ch11_t5` סיכום נושא 5: איכון משדרים | 39 (32) | 508 | 2,914 / 3,244 | 4:45 / 4:26 | A 80, B 40, C 68, D 58, E 35 | A 73, B 36, C 61, D 62, E 29 | `b1` at 0.9 |
| `ch11_summary` סיכום הפרק: אותה משוואה, בשני כיוונים | 30 (23) | 361 | 2,093 / 2,305 | 3:43 / 3:12 | A 72, B 56, C 43, D 48 | A 60, B 49, C 40, D 38 | `d4` at 0.9 |

The length rule of the brief (Hebrew `say` words: 420 to 540 for a topic video, 230 to 330 for the opening, 330 to 450
for the summary) is met by all seven: 481 to 528 words in the topic videos, 292 in the opening and 361 in the summary.
The estimates are the ones `build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew,
0.55 s a row, plus holds and silent beats): 3:20 to 4:45 in English and 2:39 to 4:35 in Hebrew, all under 5:00. The
English versions are the longer ones (the English narration has about 1.25 English words for every Hebrew `say` word);
`ch11_t4` and `ch11_t5` in English, at 4:45, are the longest and have no room to grow. Takes run 29 to 82 seconds.

## The chapter's visual language

One idea carries the chapter: **a measured time is a distance, and a distance is a curve of possible places**. Every
measurement is drawn as the curve it leaves: a circle (topic 1), a sphere or a ring on the globe (topic 1), a circle
grown by the same rim when the clock is wrong (topic 2), a band when the measurement has an error (topics 3 and 5), a
hyperbola for a time difference and a second curve for a frequency difference (topic 5). The answer is always where
the curves cross, and it is always drawn in gold. What is known is drawn solid with a small check mark when it matters;
what is unknown is gold with a question mark. A signal is a wavefront (a thin ring) or a small packet travelling along
a line, never an arrow alone, so that the viewer sees the time it takes.

Colours, by token name (core.js `C`), the same in all seven videos and the same as the chapter's simulations:

| Meaning | Token |
|---|---|
| Known station A: tower A, receiver A, the first satellite, its circle, sphere, ring and signal; tropospheric delay in the error stack; GPS among the four systems; the net curve of relativity | `C.a` (blue) |
| Known station B and everything of B; the hyperbola of the pair A-B in t5; multipath in the error stack; GLONASS; the speed (special relativity) curve | `C.b` (orange) |
| Known station C and everything of C; the hyperbola A-C in t5; the FDOA curve; receiver noise in the error stack; the reference station and the RTK base; Galileo; the gravity (general relativity) curve | `C.c` (green) |
| The ionosphere and its delay; what is wrong or struck (a course book claim, a thrown-out satellite, a mislocated dot); the TDOA hyperbola of the FDOA scene; BeiDou | `C.d` (pink) |
| Clocks and time: the receiver's clock, the clock bias b and the rim it adds, the fourth satellite (the one "for the clock"), the satellite clocks, the orbit-and-clock error of the error stack | `C.e` (violet) |
| The answer and the unknown: the boat, the receiver whose place is sought, the transmitter that is sought, crossing points and patches, the total of the error stack | `C.you` (gold) |
| Footnotes, "not to scale", the frame of the course book callouts | `C.muted` |
| Land and the Earth's disc | `C.panel` fill with a `C.muted` edge |

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). Every caption is at most
160 characters, so no caption wraps to three lines. The captions are Hebrew in both versions.

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js):
the scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as
`'English' / 'עברית'`: the first is the string drawn in the English version (and the `DICT` key), the second its Hebrew
value. Symbols inside formulas (ρ, c, Δt, b, x, y, z, k, σ, λ, v, Δf) and the names GNSS, GPS, GLONASS, Galileo,
BeiDou, QZSS, NavIC, SBAS, WAAS, EGNOS, RTK, PPP, HAS, DOP, HDOP, VDOP, PDOP, TDOA, FDOA, MEOSAR, Cospas-Sarsat, L1, L5
stay in Latin letters in both versions, as in the chapter; outside a formula a unit is a word or the Hebrew
abbreviation ('km' / 'ק״מ', 'm' / 'מ׳', 'cm' / 'ס״מ'); μs, ns and ms are written out in Hebrew ('מיקרו-שניות',
'ננו-שניות', 'אלפיות שנייה'). On screen there is no lone "°", "≥" or arrow character beside Hebrew: a direction is a
drawn arrow, "more than" is a word, and a sign is a word ('ahead 38 μs a day' / 'מקדים 38 מיקרו-שניות ביום').

Mirroring. Diagrams are not mirrored: maps (east on the right, the coast where the scene puts it), the globe, the side
views of the sky (the satellite above, the receiver below), sky plots (north up, east on the right), graphs (time,
altitude, frequency, distance grow to the right or upward), the hyperbola scenes (A on the left, B on the right in
both versions). Everything that follows reading order is mirrored with `X()` in the Hebrew version: title cards, chips
and readouts beside a picture, lists and tables, the error stack beside the side view, panels side by side ("way 1,
way 2", "spread, bunched", "navigation, locating"), the takeaways, the next-topic card and the chain of the summary.
"In reading order" in the notes means from the side where a line starts (left in English, right in Hebrew).

Numbers on screen are the exact ones of the chapter even where the narration rounds (the narration says "about
twenty-three thousand two hundred kilometers" while '23,222 km' is shown; "one point eight times" while the readout may
show 1.79 if the scene has room).

Recurring pictures, so that a viewer recognises them from video to video:

- the foggy map with towers A, B and C and the boat (opening e5, t1 A, t2 a3 and B, t3 D, t5 A and B, summary D);
- the boat at night with its beacon (opening S and A, t5 a1 and E, summary E);
- the satellite that broadcasts "time + position" to a phone with an ear (opening b2, t1 b7, summary b1);
- the formula card 'ρ = c · Δt' (t1 b3 and e2, t5 e4, summary d4);
- the receiver clock in violet and the fourth satellite in violet (opening d3, t1 e5, t2, summary b2);
- the side view with the ionosphere and troposphere bands and the error stack beside it (t3 A and B, t4 a5, summary c1);
- the sky plot, spread and bunched (opening e2, t3 E, t4 e5, summary c1 and c3);
- the accuracy ladder (t4 d3, summary c2);
- the hyperbola between two receivers (opening e2, t5 A, B and C, summary d2);
- the course book callout: a book glyph, a muted frame, the claim struck in pink and the chapter's line beside it
  (t1 b9, t2 b3, t4 e3, t5 a7).

## The shared kit: `tools/video/ch11_kit.js`

Loaded after `core.js` and `ch01_kit.js`, like `ch05_kit.js`: the helpers of other chapters that the videos need are
copied into the kit, not loaded. The videos are pure functions of time, so the kit carries its own geometry: copy the
pure functions of the chapter's `sims/00-shared.js` (`window.CH11`, `H.*`; they have no DOM in them) instead of loading
the page's simulations. The orbital constants and `period()` they lean on are in the chapter 4 kit as `K4`.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `person`,
  `card`, `kicker`, `checkMark`, `crossMark`, the captions.
- `ch01_kit.js`: `topicTitle`, `takeaways`, `nextUp`, `readout`, `numChip`, `angleArc`, `formula` / `formulaCard`,
  `arrowP`, `rightAngle`, `planeIcon`, `carIcon`, `fitLines`.

Copy from the other kits (as `ch05_kit.js` copied from chapter 4):

- `ch04_kit.js`: `K4` (constants and `period`), `globe`, `worldMap`, `altRuler`, `phoneIcon`, `dishIcon`,
  `rocketIcon`, `clockChip`, `signalBars`, `qMark`, `countTo`, `lensInset`, `curveArrow`, `iconChip`, `tagPad`.
- `ch05_kit.js`: `term`, `bigFormula`, `plotBox`, `questionList`, `strike`, `bookIcon`, `drawerIcon`, `stopwatch`,
  `ltr`, `uw`.
- `ch03_kit.js`: `skyDome`, `packet`, `brace`, `plotFrame`, `curve`, `clockFace`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| geometry `K11` | `C` (speed of light), `L1`, `L2`, `L5` (frequency and wavelength), `WIDE` (0.751 m), `SYS` (the four systems with altitude, inclination, planes, period), `constellation(key, t)`, `ecef`, `look`, `inv`, `dop(list)` (HDOP, VDOP, PDOP), `slant(h, el)`, `lamOf`, `cross(p, r1, q, r2)`, `dist`, `hyper(A, B, d, ext, n)`, `contour` | `sims/00-shared.js`, `window.CH11` (`H.*`) |
| `fogMap(x, y, w, h, opts)` | the flat sea map: a coast, fog texture, up to four towers or receivers (masts in `C.a`, `C.b`, `C.c`, `C.e`), the boat or the transmitter in gold with an optional question mark; a scale bar in km | `sims/topic-01.js`, `Campus.sim('t1-circles')` (`T`, `P`, `cols`); `H.mast` |
| `rangeCircles(map, stations, P, opts)` | the circle of each distance around its station; with `bias` every circle grows by the same rim drawn in `C.e`; with `err` every circle becomes a band; the crossing points, the curved triangle of a wrong clock filled in `C.d`, the overlap patch in gold | `sims/topic-01.js` `t1-circles`; `sims/topic-02.js` `t2-bias` (`cor`, `H.fill`), `t2-solve`; `sims/topic-03.js` `t3-bands`; `H.cross`, `H.band` |
| `wave(x0, y0, x1, y1, u, color, opts)` | a signal travelling from a source to a receiver: a packet along the line (`H.packet`) or an expanding ring, with a clock at each end that reads the send and arrival times | `sims/topic-01.js`, `Campus.sim('t1-tof')`; `H.packet` |
| `timeReadout(x, y, s, digits, lit)` | a clock readout with many decimals (12:00:00.000100), the last digits glowing in `C.e` | new |
| `limbView(cx, cy, R, opts)` | the Earth's limb with a GPS satellite overhead and one at the horizon, the slant lines with km and ms | `sims/topic-01.js` `t1-tof` (`satXY`, `H.slant`); the chapter 3 `limbView` for the look |
| `sphereView(cx, cy, s, sats, t)` | wire spheres around satellites in a simple 3D sketch, the circle where two meet, the two points of three; the globe ring a sphere cuts and the 38% cap | new; `sims/topic-01.js` `Campus.sim('t1-earth')` (`H.lamOf`) on the chapter 4 `globe` |
| `msgCard(x, y, w, fields, lit)` | a packet that unfolds into a card with labelled fields (the navigation message: ephemeris, clock correction, status), and a bit stream that crawls at 50 bit/s | new; the numbers of `content/topic-01.html` |
| `segments3(x, y, w, lit)` | three columns: space (a small globe with six planes), control (dishes and an upload arrow), user (a phone, a car, a ship, an aircraft) | new |
| `relGraph(x, y, w, h, alt)` | microseconds a day against altitude: gravity, speed and the net curve, the zero crossing near 3,200 km, dots for the station and GPS | `sims/topic-02.js`, `Campus.sim('t2-rel')` (`relGR`, `relSR`) |
| `stepBars(x, y, w, h, n)` | the error of each guess-and-correct step on a log scale, each bar tens of times shorter | `sims/topic-02.js`, `Campus.sim('t2-solve')` |
| `pathView(x, y, w, h, el, opts)` | the side view: a satellite at a chosen elevation, the ionosphere band (`C.d`), the troposphere band (`C.a`), clouds, a building, the receiver, the slant path and a packet that slows in the bands | `sims/topic-03.js`, `Campus.sim('t3-budget')` (`lay`, `satXY`); `H.slant` |
| `errorStack(x, y, w, bars, lit)` | the stacked error bars: orbit and clock `C.e`, ionosphere `C.d`, troposphere `C.a`, multipath `C.b`, noise `C.c`, the total in gold as the root of the sum of squares; a removed part hatched; "before" and "after" columns | `sims/topic-03.js` `t3-budget` (`cols`, the bars); `sims/topic-04.js` `t4-diff` (`cols`) |
| `twoPackets(x, y, w, u, opts)` | an L1 packet and an L5 packet entering the ionosphere band together, L5 falling behind; the gap measured | new; `H.L1`, `H.L5` |
| `streetView(x, y, w, h, opts)` | a street from the side: a wall, a glass front, the direct ray (optionally blocked), the reflected ray, the extra path, the error readout; the receiver can step 1 m | `sims/topic-03.js`, `Campus.sim('t3-multipath')` |
| `bandCross(cx, cy, angle, err)` | two bands crossing at a chosen angle: the small square at a right angle, the long diamond at a shallow one | `sims/topic-03.js`, `Campus.sim('t3-bands')` |
| `skyPlot(cx, cy, R, sats, opts)` | the sky seen from below: elevation rings, north up, satellite dots in their system colours, HDOP readout and the error ellipse; a strip mask for a narrow street | `sims/00-shared.js` `H.sky`, `H.dop`; `sims/topic-03.js` `t3-dop`; `sims/topic-04.js` `t4-systems` |
| `diffView(x, y, w, h, d)` | a reference station on a surveyed marker, a receiver at distance d, the ionosphere patch above each, the error stack before and after the correction, the error against distance | `sims/topic-04.js`, `Campus.sim('t4-diff')` |
| `carrierView(x, y, w, h, opts)` | the code chips over the carrier wave, the 19 cm bracket, the phase dial, the code window with the candidates every 19 cm, the second frequency that leaves a match every 75 cm, the candidates fading as the satellites move | `sims/topic-04.js`, `Campus.sim('t4-carrier')`; `H.WIDE` |
| `accuracyLadder(x, y, w, h, rungs, lit)` | rungs on a log scale from 5 m to 1 cm, each with a glyph (phone, SBAS satellite, globe, RTK base) and an always-lit multipath bar beside it | new; the numbers of `content/topic-04.html` |
| `periodBars(x, y, w, sys, lit)` | the period of each system as a bar (about 11 h 15 min for GLONASS to about 14 h for Galileo) with a mark at 11 h 58 min (half a sidereal day) | new; `K4.period` of `H.SYS` |
| `hyperView(f, A, B, d, opts)` | the hyperbola of a time difference with its two foci, a point sliding along it with its two lines and the constant difference; the perpendicular bisector at d = 0; the asymptotes and their angle; an optional dashed parabola laid over it; a hyperboloid sketch | `sims/topic-05.js`, `Campus.sim('t5-hyper')`; `H.hyper` |
| `threeRx(f, R, P, err)` | three receivers, the hyperbolas A-B (`C.b`) and A-C (`C.c`), their bands and the crossing patch in gold; a fourth receiver for the double crossing | `sims/topic-05.js`, `Campus.sim('t5-three')` (the grid `G`, `H.hyper`) |
| `passView(x, y, w, h, opts)` | a low satellite on its track over a beacon, the Doppler curve beneath it with its zero, the slope at the zero, the mirror beacon | `sims/topic-05.js`, `Campus.sim('t5-pass')` |
| `fdoaView(f, R1, R2, P)` | two moving satellites with velocity arrows, the FDOA curve (`C.c`) and the TDOA hyperbola (`C.d`) crossing at the transmitter | `sims/topic-05.js`, `Campus.sim('t5-fdoa')`; `H.contour`, `H.segs` |
| `burstLine(x, y, w, t)` | a time line of a beacon: half-second bursts about every 50 seconds | new; the numbers of `content/topic-05.html` |
| `chainLinks(x, y, w, labels, lit)` | the five links of the summary, in reading order, each with the topic number | new |
| `bookCallout(x, y, w, claim, fix, t)` | the course book callout: a book glyph, a muted frame, the claim, a pink strike, the chapter's line | new; `bookIcon`, `strike` |
| glyphs | `boatIcon`, `beaconIcon` (with a flashing light), `chipIcon`, `earIcon`, `quartzIcon`, `atomicClock`, `cellTower`, `pylonIcon`, `bankIcon`, `tripodIcon`, `droneIcon`, `shipIcon`, `repeaterGlyph`, `magnifier`, `tapeMeasure`; the mast and the satellite of the simulations | `H.mast`, `H.phone`, `H.gsat`; new |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages).
«...» is the Hebrew caption (shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say`
text of the module. Rows `S0`, `T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch11_opening` · סרטון פתיחה: איך לוויין אומר לך איפה אתה?

30 rows (24 narrated), 292 Hebrew `say` words (1,609 characters without niqqud); about 3:20 in English and 2:39 in Hebrew. 20 vocalized words. Poster: row `b5` at 0.9 (the two ways side by side: a phone that only listens to satellites broadcasting the time and their position, and the boat's beacon whose signal reaches three satellites at slightly different times).

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4, b5, c1, c2, c3; C: d1, d2, d3, d4, d5, d6; D: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline starts from the phone in the pocket and comes to the boat's beacon at the end. The video follows the chapter's own opening page (content/opening.html), which starts from the fishing boat and its beacon and then shows the two ways the position can arrive (the beacon's own receiver, or satellites that hear it). The phone comes in as the example of the first way. Suggested outline: "סירת דייגים בלילה מפעילה משואת מצוקה, ותוך פחות מרבע שעה מרכז החילוץ יודע איפה היא. המיקום מגיע בשתי דרכים: מקלט שרק מקשיב לעשרות לוויינים בגובה 20 אלף ק״מ, כמו בכל טלפון, או לוויינים ששומעים את המשואה ומשווים זמני הגעה. שתיהן נשענות על רעיון אחד: זמן הוא מרחק. חמש השאלות של הפרק."

**S · The boat in the night**

- `S0` (silent, 1.2 s). Dark frame, a night sea along the bottom (a C.panel band with a few C.muted wave lines), a sky of faint dots. Kicker in reading order: 'Chapter 11 · Satellite navigation and locating transmitters' / 'פרק 11 · ניווט לווייני ואיכון משדרים'.
- `s1` (hold 0.3 s) «סירת דייגים קטנה, הרחק מהחוף, בלילה. המנוע מת, והמים נכנסים.»
  - EN: "A small fishing boat, far from shore, at night. The engine is dead, and water is coming in."
  - A small fishing boat (kit: boatIcon) in the middle of the sea. **@בלילה / night:** the sky darkens to night, a thin coast with two lights at the far left of the frame and a bracket from it to the boat: 'far from shore' / 'הרחק מהחוף' (a picture, not mirrored). **@המנוע / engine:** the small engine glyph on the stern stops: its exhaust puff fades, chip 'engine dead' / 'המנוע מת'. **@והמים / water:** water (C.a fill) rises inside the hull, the boat sits lower and tilts slightly.

**A · A beacon, minutes, a point on the map**

- `a1` «הדייג מפעיל משואת מצוקה בגודל של טלפון.»
  - EN: "The fisherman switches on a distress beacon, the size of a phone."
  - Close-up on the fisherman's hand and the beacon (kit: beaconIcon) beside a phone outline of the same size: 'the size of a phone' / 'בגודל של טלפון'. **@משואת / beacon:** the beacon's light starts to flash (C.you), small rings leave it.
- `a2` «תוך דקות ספורות, מרכז חילוץ במרחק מאות קילומטרים יודע שיש מצוקה.»
  - EN: "Within minutes, a rescue center hundreds of kilometers away knows that someone is in distress."
  - Zoom out to a map: sea, the coast at the far side, the boat a gold dot. **@דקות / minutes:** a stopwatch (ch05 kit: stopwatch) at the reading-order end starts, 'minutes' / 'דקות'. **@מרכז / rescue:** a rescue center icon on the coast lights; a bracket from it to the boat, 'hundreds of km' / 'מאות ק״מ'; a card 'Distress!' / 'מצוקה!' pops beside the icon.
- `a3` «ותוך פחות מרבע שעה הוא יודע גם איפה: נקודה על המפה, בדיוק של קילומטרים בודדים.»
  - EN: "Within less than a quarter of an hour, it also knows where: a point on the map, to within a few kilometers."
  - **@מרבע / quarter:** the stopwatch reaches a quarter-hour mark and stops just before it: 'less than 15 minutes' / 'פחות מרבע שעה'. **@נקודה / point:** a pin drops on the map at the boat (C.you). **@קילומטרים / few:** a circle of a few kilometers around the pin, 'a few km' / 'קילומטרים בודדים'.
- `a4` (hold 0.5 s) «ואם יש במשואה מקלט ניווט, בדיוק רב עוד יותר.»
  - EN: "And if the beacon carries a navigation receiver, even closer than that."
  - **@מקלט / receiver:** a tiny receiver chip appears inside the beacon (kit: chipIcon) and the circle around the pin shrinks to a tight dot: 'with a receiver: closer still' / 'עם מקלט: מדויק עוד יותר'.

**B · Two ways to the position**

- `T1` (silent, 0.6 s). The map slides up and dims; the frame divides into two panels in reading order.
- `b1` «המיקום יכול להגיע בשתי דרכים. בדרך הראשונה המשואה עצמה יודעת איפה היא, כי יש בה מקלט ניווט, כמו בכל טלפון.»
  - EN: "The position can arrive in two ways. In the first, the beacon itself knows where it is, because it has a navigation receiver, like every phone."
  - **@בשתי / two:** the two panel titles: 'Way 1' / 'דרך 1' and 'Way 2' / 'דרך 2'. **@הראשונה / first:** panel 1 lights: the beacon with its receiver chip, 'the beacon knows where it is' / 'המשואה יודעת איפה היא'. **@טלפון / phone:** a phone icon slides in beside it with the same chip: 'like every phone' / 'כמו בכל טלפון'.
- `b2` «מקלט כזה לא שולח כלום. הוא מקשיב לעשרות לוויינים בגובה של כ-20 אלף ק״מ, שמשדרים כל הזמן את השעה ואת מקומם.»
  - EN: "Such a receiver sends nothing. It listens to dozens of satellites, about twenty thousand kilometers up, that broadcast the time and their position all the time."
  - Panel 1: eight small satellites in an arc above the beacon (C.a). **@כלום / nothing:** an outgoing arrow from the receiver is drawn and struck through (C.d): 'sends nothing' / 'לא שולח כלום'. **@מקשיב / listens:** wavefronts run down from every satellite to the receiver; an ear glyph on it: 'listens' / 'מקשיב'; a bracket at the side: 'about 20,000 km' / 'כ-20,000 ק״מ'. **@השעה / time:** each wavefront carries a small tag with a clock and a pin: 'time + position' / 'שעה + מקום'.
- `b3` (hold 0.4 s) «מהם הוא מחשב את מקומו. כך הטלפון יודע איפה אתם, בדיוק של מטרים בודדים.»
  - EN: "From them it works out where it is. That is how your phone knows where you are, to within a few meters."
  - **@מחשב / works:** three of the satellites send circles down that cross at the receiver (C.you dot). **@הטלפון / phone:** the phone's screen enlarges: a map with a blue dot and a small ring, 'a few meters' / 'כמה מטרים'.
- `b4` «בדרך השנייה המשואה לא יודעת כלום. היא רק משדרת.»
  - EN: "In the second way, the beacon knows nothing. It only transmits."
  - **@השנייה / second:** panel 2 lights: the beacon alone, no chip, 'knows nothing' / 'לא יודעת כלום'. **@משדרת / transmits:** rings spread out from the beacon (C.you) toward the sky: 'only transmits' / 'רק משדרת'.
- `b5` (hold 0.5 s) «לוויינים שקולטים את השידור, כל אחד במקום אחר ובזמן מעט אחר, מגלים מההפרשים מאיפה הוא יצא.»
  - EN: "Satellites that pick up the signal, each in a different place and at a slightly different time, find from the differences where it came from."
  - Panel 2: three satellites A, B, C above (C.a, C.b, C.c). **@שקולטים / pick:** the ring reaches them one after another, each lights at its moment with a tick on a small time line beneath: t_A, t_B, t_C. **@מההפרשים / differences:** the two gaps between the ticks become bars, 'differences' / 'הפרשים'; a curve from the bars leads back down and a gold point marks the beacon. Both panels are now full. Poster frame.

**C · Time is distance**

- `T2` (silent, 0.6 s). The panels shrink side by side to the top half.
- `c1` «שתי הדרכים נשענות על אותו רעיון. אות רדיו נע במהירות האור, ולכן זמן הוא מרחק.»
  - EN: "Both ways rest on one idea. A radio signal travels at the speed of light, so time is distance."
  - **@רעיון / idea:** one line joins the two panels: 'one idea' / 'רעיון אחד'. **@האור / light:** under them a horizontal ruler; a wavefront runs along it at constant speed, 'speed of light' / 'מהירות האור'. **@מרחק / distance:** the card 'time is distance' / 'זמן הוא מרחק' (F.DISP), a stopwatch and a ruler beside it.
- `c2` «במיליונית שנייה, מיקרו-שנייה אחת, האור עובר 300 מטר.»
  - EN: "In one millionth of a second, one microsecond, light covers three hundred meters."
  - **@במיליונית / millionth:** the stopwatch ticks once: '1 microsecond' / 'מיקרו-שנייה אחת'. **@שלוש / three:** the wavefront stops at a mark on the ruler: '300 m' / '300 מ׳' (a football-pitch glyph three times along the bracket for scale).
- `c3` (hold 0.5 s) «לכן מיקום בדיוק של מטרים דורש שעונים בדיוק של מיליארדיות שנייה.»
  - EN: "So a position good to a few meters needs clocks good to a few billionths of a second."
  - **@מטרים / meters:** a map dot with a small ring, 'a few meters' / 'כמה מטרים'. **@מיליארדיות / billionths:** a clock readout with nine digits after the point, the last digits glowing (C.e): 'a few billionths of a second' / 'כמה מיליארדיות השנייה'.

**D · The five questions of the chapter**

- `T3` (silent, 0.6 s). Everything fades.
- `d1` «נבנה את הרעיון צעד אחרי צעד, בחמישה נושאים. כל נושא עונה על שאלה.»
  - EN: "We'll build the idea step by step, in five topics. Each one answers a question."
  - **@צעד / step:** a staircase of five steps draws in reading order. **@בחמישה / five:** each step gets its number and 'Topic' / 'נושא' 1 to 5; then the list layout (kit: questionList) replaces it, five lines with a number chip and a 60 px glyph.
- `d2` «הראשונה: איך מרחקים הופכים למיקום, ואיך מודדים מרחק ללוויין?»
  - EN: "One: how do distances turn into a position, and how do you measure the distance to a satellite?"
  - Line 1 lights. **@מרחקים / distances:** glyph: three circles crossing at one point; 'How do distances become a position?' / 'איך מרחקים הופכים למיקום?'. **@מודדים / measure:** a small packet runs from a satellite to a phone with a stopwatch: 'and how is the distance measured?' / 'ואיך מודדים את המרחק?'.
- `d3` «השנייה: אם השעון של המקלט טועה, איך המיקום מדויק? ולמה ארבעה לוויינים ולא שלושה?»
  - EN: "Two: if the receiver's clock is wrong, how is the position right? And why four satellites, not three?"
  - Line 2. **@השעון / clock:** glyph: a clock with a wrong hand (C.e), 'If the clock is wrong?' / 'אם השעון טועה?'. **@ארבעה / four:** four satellite dots with the fourth in C.e and a struck "3": 'Why four satellites, not three?' / 'למה ארבעה לוויינים ולא שלושה?'.
- `d4` «השלישית: למה המיקום בטלפון זז במטרים?»
  - EN: "Three: why does the position on your phone wander by meters?"
  - Line 3. **@זז / wander:** glyph: a phone map dot that jitters inside a ring; 'Why does the position wander by meters?' / 'למה המיקום זז במטרים?'.
- `d5` «הרביעית: איך מגיעים לסנטימטרים, ומי בכלל משדר?»
  - EN: "Four: how do you get down to centimeters, and who is broadcasting at all?"
  - Line 4. **@לסנטימטרים / centimeters:** glyph: a ruler with centimeter ticks; 'How do we get to centimeters?' / 'איך מגיעים לסנטימטרים?'. **@משדר / broadcasting:** four small badges GPS, GLONASS, Galileo, BeiDou: 'Who broadcasts?' / 'מי משדר?'.
- `d6` (hold 0.5 s) «והחמישית: ומה אם המשדר לא מודיע מתי שידר? שם נהפוך את הבעיה.»
  - EN: "And five: what if the transmitter doesn't say when it transmitted? There we turn the problem around."
  - Line 5. **@המשדר / transmitter:** glyph: a beacon with a stopwatch showing a question mark, 'A transmitter that does not say when?' / 'משדר שלא אומר מתי?'. **@נהפוך / around:** the arrows of the glyph flip (drawn arrows, receivers now listening to the transmitter): 'the problem turned around' / 'הבעיה הפוכה'. All five lines light together at the end.

**E · What you will be able to do; into topic 1**

- `T4` (silent, 0.6 s). The list slides away.
- `e1` «בסוף הפרק תדעו לחשב מרחק מזמן הגעה, ולהסביר למה מקלט רק מקשיב.»
  - EN: "By the end you'll be able to work out a distance from an arrival time, and explain why a receiver only listens."
  - Header 'By the end of the chapter' / 'בסוף הפרק'; tiles (240 x 200) in reading order. **@מרחק / distance:** tile 1: a stopwatch and a ruler, 'distance from arrival time' / 'מרחק מזמן הגעה'. **@מקשיב / listens:** tile 2: a receiver with an ear and a struck outgoing arrow, 'why it only listens' / 'למה הוא רק מקשיב'.
- `e2` «תדעו להעריך מפיזור הלוויינים כמה טוב יהיה המיקום, וכמה מקלטים צריך כדי לאתר משדר.»
  - EN: "You'll judge from the layout of the satellites how good a position will be, and how many receivers it takes to locate a transmitter."
  - **@מפיזור / layout:** tile 3: a sky plot (kit: skyPlot) with spread dots and a small error ring, 'how good a position will be' / 'כמה טוב יהיה המיקום'. **@מקלטים / receivers:** tile 4: three receivers and two crossing curves around a gold point, 'how many receivers?' / 'כמה מקלטים?'.
- `e3` «הכול נשען על פרקים קודמים: מסלולי ביניים, זמן GPS, קורלציה וזמן הגעה, ואפקט דופלר.»
  - EN: "It rests on earlier chapters: medium orbits, GPS time, correlation and arrival time, and the Doppler effect."
  - Reminder tiles replace the skill tiles, one per cue. **@מסלולי / orbits:** a ring on the altitude ruler (ch04 kit: altRuler) at 20,200 km, 'chapters 2 and 4' / 'פרקים 2 ו-4', and a clock tile 'GPS time · chapter 6' / 'זמן GPS · פרק 6'. **@קורלציה / correlation:** two waveforms sliding until they match, a peak: 'correlation · chapter 9' / 'קורלציה · פרק 9'. **@דופלר / Doppler:** wavefronts squeezed ahead of a moving source: 'Doppler · chapter 10' / 'דופלר · פרק 10'.
- `e4` «מספיק חשבון פשוט. האלגברה מחכה בצד, למי שרוצה.»
  - EN: "Simple arithmetic is enough. The algebra waits on the side, for those who want it."
  - **@חשבון / arithmetic:** a card with + − × ÷, 'simple arithmetic' / 'חשבון פשוט'. **@האלגברה / algebra:** a folded drawer at the reading-order end (ch05 kit: drawerIcon), 'for those who want' / 'למי שרוצה', slightly dimmed.
- `e5` (hold 1.6 s) «מתחילים מהשאלה הפשוטה ביותר: אם אתם יודעים כמה אתם רחוקים ממגדל אחד, איפה אתם?»
  - EN: "We start with the simplest question: if you know how far you are from one tower, where are you?"
  - The fog map returns: the boat as a gold dot with a question mark, tower A (C.a) on the coast. **@ממגדל / tower:** a line from the tower to the boat with a ruler glyph: 'the distance is known' / 'המרחק ידוע'. **@איפה / where:** a big question mark over the boat and a faint dashed ring hinting around the tower; nextUp('Topic 1' / 'נושא 1', 'Measuring distance from arrival time' / 'מדידת מרחק מזמן הגעה').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch11_t1` · סיכום נושא 1: מדידת מרחק מזמן הגעה

38 rows (32 narrated), 496 Hebrew `say` words (2,831 characters without niqqud); about 4:44 in English and 4:20 in Hebrew. 43 vocalized words. Poster: row `a4` at 0.9 (three towers A, B and C on the foggy map, their three circles crossing at the boat, with the term "trilateration" and the chips "distances only" and "no angles").

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, b6; C: b7, b8, b9, b10, c1, c2, c3, c4, c5; D: d1, d2, d3, d4, d5, d6; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline is followed in its order (circles, distance from arrival time, spheres, the navigation message). Added from the topic page: the one-way point with the course book difference (the device does not transmit), the three segments and the period of half a sidereal day.

**S · Title**

- `S0` (silent, 1.0 s). topicTitle: kicker 'Chapter 11 · Topic 1 · Summary' / 'פרק 11 · נושא 1 · סיכום', title 'Measuring distance from arrival time' / 'מדידת מרחק מזמן הגעה'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הראשון: איך מרחקים הופכים למיקום, ואיך מודדים מרחק ללוויין שאף פעם לא נוגעים בו?»
  - EN: "A short summary of topic one: how do distances become a position, and how do you measure the distance to a satellite?"
  - The subtitle under the title: 'How do distances become a position?' / 'איך מרחקים הופכים למיקום?', and a small satellite with a dashed line down to a phone, a question mark on the line.

**A · One distance, one locus**

- `a1` «השם הכללי הוא GNSS, מערכת ניווט לוויינית. GPS היא רק אחת מכמה מערכות.»
  - EN: "The general name is GNSS, a global navigation satellite system. GPS is only one of several."
  - **@מערכת / GNSS:** a term card 'GNSS' with its expansion 'Global Navigation Satellite System' / 'מערכת ניווט לוויינית גלובלית'. **@מכמה / several:** four badges in reading order, GPS, GLONASS, Galileo, BeiDou; GPS lights and the others stay: 'one of several' / 'אחת מכמה'.
- `a2` «אתם בסירה בערפל, ושומעים שאתם בדיוק 30 ק״מ ממגדל A. איפה אתם?»
  - EN: "You're on a boat in fog, and you hear that you're exactly thirty kilometers from tower A. Where are you?"
  - A flat map (sim t1-circles look): sea, a coast, fog texture over the sea. **@בערפל / fog:** the boat (C.you) with a question mark appears in the fog. **@שלושים / thirty:** tower A (C.a) on the coast; a readout 'distance from A: 30 km' / 'מרחק ממגדל A: 30 ק״מ'.
- `a3` «בכל נקודה במרחק 30 ק״מ מהמגדל: על מעגל. לקבוצת מקומות כזאת קוראים מקום גאומטרי.»
  - EN: "Anywhere thirty kilometers from the tower: on a circle. A set of places like that is called a locus."
  - **@מעגל / circle:** the circle of 30 km around A draws (C.a); ghost boats appear all along it. **@מקום / locus:** term 'locus' / 'מקום גאומטרי' on the circle.
- `a4` «מוסיפים 45 ק״מ ממגדל B, ונשארות שתי נקודות. מרחק שלישי משאיר אחת. זו טרילטרציה: רק מרחקים, בלי אף זווית.»
  - EN: "Add forty-five kilometers from tower B, and two points are left. A third distance leaves one. That is trilateration: only distances, not a single angle."
  - **@ארבעים / forty-five:** tower B (C.b) and its circle of 45 km; the two circles cross at two gold points. **@שלישי / third:** tower C (C.c) and its circle pass through one of them; the other point dims and is struck. **@טרילטרציה / trilateration:** the term 'trilateration' / 'טרילטרציה' with two chips: 'distances only' / 'רק מרחקים' and an angle arc struck through, 'no angles' / 'בלי זוויות'. Poster frame.
- `a5` (hold 0.4 s) «מלכודת: כשהמגדלים על קו ישר אחד, גם הנקודה המשתקפת מעבר לקו מתאימה. הגאומטריה חשובה.»
  - EN: "A trap: when the towers stand on one straight line, the mirror point across the line fits too. Geometry matters."
  - **@ישר / line:** the three towers slide onto one dashed straight line. **@המשתקפת / mirror:** the circles now cross at the boat and at its mirror image across the line, both gold, a question mark between them. **@הגאומטריה / Geometry:** chip 'geometry matters' / 'הגאומטריה חשובה'. The towers slide back.

**B · Distance from time: a one-way signal**

- `T1` (silent, 0.6 s). The map shrinks to the reading-order end.
- `b1` «אי אפשר למתוח סרט מדידה ללוויין, אבל אפשר למדוד זמן. מגדל משדר ב-12:00:00 בדיוק, והאות מגיע אחרי 100 מיקרו-שניות.»
  - EN: "You can't stretch a tape to a satellite, but you can measure time. A tower transmits at exactly noon, and the signal arrives a hundred microseconds later."
  - **@סרט / tape:** a tape measure stretches up toward a satellite and is struck (C.d). **@זמן / time:** a stopwatch replaces it. **@מאה / hundred:** tower A sends a wavefront when its clock reads '12:00:00.000000'; it reaches the receiver when the receiver's clock reads '12:00:00.000100'; readout 'Δt = 100 μs'.
- `b2` «במהירות האור, כ-300 אלף ק״מ בשנייה, זה 30 ק״מ.»
  - EN: "At the speed of light, about three hundred thousand kilometers a second, that is thirty kilometers."
  - **@האור / light:** chip 'c ≈ 300,000 km/s'. **@שלושים / thirty:** a bar from tower to receiver fills: '100 μs × 300,000 km/s = 30 km'.
- `b3` «המרחק שווה למהירות האור כפול הזמן מהשידור ועד הקליטה. מסמנים אותו באות היוונית רו.»
  - EN: "Distance equals the speed of light times the travel time. Its symbol is rho, for range."
  - formulaCard builds 'ρ = c · Δt'. **@שווה / equals:** 'ρ =' appears. **@כפול / times:** 'c · Δt' completes it; under each symbol its meaning: ρ 'range (distance)' / 'טווח (מרחק)', c 'speed of light' / 'מהירות האור', Δt 'travel time' / 'זמן המעוף'. **@רו / rho:** ρ glows with the gloss 'rho, for range' / 'רו, טווח'.
- `b4` «מיקרו-שנייה היא 300 מטר, ננו-שנייה 30 ס״מ, ואלפית שנייה 300 ק״מ.»
  - EN: "A microsecond is three hundred meters, a nanosecond thirty centimeters, a millisecond three hundred kilometers."
  - A three-line table in reading order (mirrored), one line per cue: **@מיקרו-שנייה / microsecond:** 'a microsecond: 300 m' / 'מיקרו-שנייה: 300 מ׳'; **@ננו-שנייה / nanosecond:** 'a nanosecond: 30 cm' / 'ננו-שנייה: 30 ס״מ'; **@ואלפית / millisecond:** 'a millisecond: 300 km' / 'אלפית שנייה: 300 ק״מ'. Each line has a small bar to scale with its neighbour (a log ladder).
- `b5` (hold 0.4 s) «לכן מיקום בדיוק של מטרים דורש זמן בדיוק של כמה ננו-שניות.»
  - EN: "So a position good to a few meters needs time good to a few nanoseconds."
  - **@מטרים / meters:** a map dot with a ring 'a few meters' / 'כמה מטרים'. **@ננו-שניות / nanoseconds:** a clock readout to the nanosecond, the last digits glowing, 'a few nanoseconds' / 'כמה ננו-שניות'.
- `b6` «לוויין GPS מעל הראש נמצא 20,200 ק״מ מכם: 67 אלפיות שנייה. באופק, 86.»
  - EN: "A GPS satellite overhead is twenty thousand two hundred kilometers away: sixty-seven milliseconds. At the horizon, eighty-six."
  - The Earth's limb at the bottom and a GPS satellite (not mirrored). **@הראש / overhead:** the satellite overhead with a vertical line, '20,200 km' / '20,200 ק״מ'. **@שישים / sixty-seven:** a packet runs down the line under a slowed clock: '67 ms' / '67 אלפיות שנייה'. **@באופק / horizon:** a second satellite at the horizon with a slanted, longer line, 'almost 25,800 km · 86 ms' / 'כמעט 25,800 ק״מ · 86 אלפיות שנייה'.
- `b7` «שימו לב מי מדבר. הלוויין משדר את השעה ואת מקומו, והמקלט רק מקשיב. המערכת חד-כיוונית.»
  - EN: "Notice who talks. The satellite broadcasts the time and its position, and the receiver only listens. The system is one-way."
  - **@הלוויין / satellite:** the satellite sends rings that carry the tag 'time + position' / 'שעה + מקום'. **@והמקלט / receiver:** the phone under them with an ear glyph, no outgoing arrow. **@חד-כיוונית / one-way:** chip 'one-way' / 'חד-כיווני' and a single drawn arrow from the satellite down.
- `b8` «לכן אין גבול למספר המשתמשים, והלוויין לא יודע מי משתמש בו ואיפה.»
  - EN: "So there's no limit to the number of users, and the satellite doesn't know who uses it, or where."
  - **@גבול / limit:** dozens of phones, cars and ships fill the ground under the rings: 'no limit on users' / 'אין גבול למשתמשים'. **@יודע / know:** a question mark over the satellite: 'it does not know who listens' / 'הוא לא יודע מי מקשיב'.
- `b9` «ספר הקורס אומר שהמכשיר משדר ללוויינים והם מחזירים אות. זה מכ״ם, מפרק 10, לא GNSS.»
  - EN: "The course book says the device transmits and the satellites answer. That's radar, from chapter ten, not GNSS."
  - A book callout (C.muted frame, ch05 kit: bookIcon). **@ספר / book:** 'The course book: the device transmits, the satellites answer' / 'ספר הקורס: המכשיר משדר והלוויינים עונים'. **@זה / radar:** the sentence is struck (C.d) and a tag appears: 'that is radar, chapter 10' / 'זה מכ״ם, פרק 10'.
- `b10` (hold 0.5 s) «מכ״ם מחלק ב-2, כי הגל הולך וחוזר. כאן האות עובר פעם אחת. המחיר: שני שעונים, בלוויין ובמקלט, שצריכים להסכים.»
  - EN: "Radar divides by two: the wave goes there and back. Here it goes one way. The price: two clocks, satellite and receiver, that must agree."
  - Two small diagrams side by side (mirrored order). **@מחלק / divides:** radar: a wave goes out and back, 'ρ = c · Δt / 2'. **@אחת / one:** GNSS: a wave goes one way, 'ρ = c · Δt'. **@המחיר / price:** two clocks (C.e), one on the satellite and one on the receiver, joined by a dashed line and a question mark: 'must agree' / 'חייבים להסכים'.

**C · Three dimensions: spheres**

- `T2` (silent, 0.6 s). Cross-fade to a 3D view.
- `c1` «בחלל, מרחק אחד משאיר כדור, לא מעגל.»
  - EN: "In space, one distance leaves a sphere, not a circle."
  - **@כדור / sphere:** a satellite with a translucent wire sphere around it (radius label); the flat circle of row a3 beside it is struck: 'a sphere, not a circle' / 'כדור, לא מעגל'.
- `c2` «שני כדורים נחתכים במעגל, ושלושה בשתי נקודות: המקלט, ועוד נקודה רחוק בחלל.»
  - EN: "Two spheres cut in a circle, and three in two points: the receiver, and another point far out in space."
  - **@שני / Two:** a second sphere; the two meet in a circle (C.you). **@ושלושה / three:** a third sphere; two gold points remain. **@ועוד / another:** one point zooms toward the Earth's surface, 'the receiver' / 'המקלט'; the other is far out, 'far in space' / 'רחוק בחלל'.
- `c3` «על פני הקרקע כל כדור הוא טבעת. לוויין GPS רואה כ-38% מכדור הארץ, ולכן הטבעות ענקיות.»
  - EN: "On the ground, each sphere is a ring. A GPS satellite sees about thirty-eight percent of the Earth, so the rings are huge."
  - The globe (ch04 kit: globe). **@טבעת / ring:** the first satellite's sphere cuts the surface in a ring (C.a). **@כשלושים / thirty-eight:** the cap the satellite sees is shaded: '38% of the Earth' / '38% מכדור הארץ'. **@ענקיות / huge:** the ring brightens and a second one appears: 'huge rings' / 'טבעות ענקיות'.
- `c4` «שתי טבעות נחתכות בשתי נקודות רחוקות זו מזו, ושלוש משאירות אחת. ההנחה שאנחנו על הקרקע היא בעצם מדידה נוספת.»
  - EN: "Two rings cross at two distant points; three leave one. Assuming we're on the ground is really one more measurement."
  - **@שתי / Two:** the second ring (C.b) crosses the first at two points far apart. **@ושלוש / three:** the third ring (C.c) leaves one. **@ההנחה / Assuming:** chip 'on the ground: one more measurement' / 'על הקרקע: עוד מדידה'.
- `c5` (hold 0.4 s) «מטוס, רחפן או לוויין נמוך לא יכולים להניח את זה. הם צריכים את הכדורים המלאים.»
  - EN: "An aircraft, a drone or a low satellite can't assume that. They need the full spheres."
  - **@מטוס / aircraft:** an aircraft, a drone and a low satellite above the surface, off the rings. **@המלאים / full:** full spheres return around three satellites: 'full spheres' / 'כדורים מלאים'.

**D · Where is the satellite: the navigation message**

- `T3` (silent, 0.6 s). The globe moves aside; a GPS orbit arc.
- `d1` «אבל איפה הלוויין? לווייני GPS נעים כמעט 4 ק״מ בשנייה. אם המקלט טועה במקום הלוויין, הוא טועה גם במקום שלו.»
  - EN: "But where is the satellite? GPS satellites move at almost four kilometers a second. A receiver wrong about the satellite's place is wrong about its own."
  - **@איפה / where:** a GPS satellite moves along its arc with a question mark on it. **@ארבעה / four:** readout 'almost 4 km/s' / 'כמעט 4 ק״מ בשנייה'. **@טועה / wrong:** a ghost of the satellite a little off its place; the receiver's dot shifts with it (two parallel arrows, C.d): 'wrong about its own place' / 'טועה במקום שלו'.
- `d2` «לכן כל לוויין משדר גם הודעת ניווט: אפמריס, תיאור מדויק של המסלול שלו, תיקון לשעון שלו, ומצב הלוויינים האחרים.»
  - EN: "So each satellite also broadcasts a navigation message: its ephemeris, an exact description of its orbit, a clock correction, and the others' status."
  - A packet from the satellite unfolds into a card with three fields (mirrored order). **@הודעת / message:** the card title 'navigation message' / 'הודעת ניווט'. **@אפמריס / ephemeris:** field 1: a small ellipse, 'ephemeris: the orbit' / 'אפמריס: המסלול'. **@לשעון / clock:** field 2 (C.e): 'clock correction' / 'תיקון לשעון'. **@ומצב / status:** field 3: 'status of the others' / 'מצב האחרים'.
- `d3` «ההודעה איטית, 50 סיביות בשנייה: לקרוא אותה מאפס לוקח כחצי דקה. טלפונים מורידים את אותו מידע מהרשת הסלולרית.»
  - EN: "The message is slow, fifty bits a second: reading it from scratch takes about half a minute. Phones download the same data over the cellular network."
  - **@איטית / slow:** a bit stream crawls along a line, '50 bits/s' / '50 סיביות בשנייה'. **@כחצי / half:** a progress bar fills under a stopwatch, 'about half a minute' / 'כחצי דקה'. **@הסלולרית / cellular:** a cell tower sends the same card in one quick hop: 'over the cellular network' / 'ברשת הסלולרית'.
- `d4` «לכל מערכת שלושה מקטעים. מקטע החלל: הלוויינים, ב-GPS יותר משלושים, בשישה מישורי מסלול.»
  - EN: "Each system has three segments. Space: the satellites, more than thirty in GPS, in six orbital planes."
  - Three columns in reading order (mirrored). **@שלושה / three:** the headers 'space segment' / 'מקטע החלל', 'control segment' / 'מקטע הבקרה', 'user segment' / 'מקטע המשתמש'. **@מקטע / Space:** column 1 lights: a small globe with orbit rings, 'more than 30 GPS satellites' / 'יותר מ-30 לווייני GPS'. **@בשישה / six:** the six planes light one after another, '6 planes' / '6 מישורים'.
- `d5` «מקטע הבקרה: תחנות קרקע שעוקבות אחרי הלוויינים, מחשבות מסלולים ושעונים, ומעלות הודעות מעודכנות. ומקטע המשתמש: כל המקלטים, בלי הגבלה.»
  - EN: "Control: ground stations that track the satellites, compute orbits and clocks, and upload fresh messages. And users: every receiver, without limit."
  - **@הבקרה / Control:** column 2: two ground dishes track a satellite, 'compute orbits and clocks' / 'מחשבות מסלולים ושעונים'. **@ומעלות / upload:** an upload arrow from a dish to the satellite, 'upload messages' / 'מעלות הודעות'. **@המשתמש / users:** column 3: a phone, a car, a ship and an aircraft, 'without limit' / 'בלי גבול'.
- `d6` (hold 0.5 s) «מסלול GPS בגובה 20,200 ק״מ, וזמן המחזור 11 שעות ו-58 דקות: חצי יממה כוכבית.»
  - EN: "A GPS orbit is twenty thousand two hundred kilometers high, with a period of eleven hours and fifty-eight minutes: half a sidereal day."
  - **@עשרים / twenty:** the altitude ruler (ch04 kit: altRuler) with the station at 420 km and GEO at 35,786 km faint, GPS lit at '20,200 km' / '20,200 ק״מ'. **@אחת / eleven:** a clock chip '11 h 58 min' / '11 שעות ו-58 דקות'. **@כוכבית / sidereal:** chip 'half a sidereal day' / 'חצי יממה כוכבית'.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Clear.
- `e1` «שלושה דברים לקחת מהנושא. אחד: כל מרחק משאיר מעגל, ובמרחב כדור. שלושה מרחקים משאירים נקודה אחת.»
  - EN: "Three things to take away. One: each distance leaves a circle, and in space a sphere. Three distances leave a single point."
  - takeaways, item 1 with a mini of three circles crossing. **@אחד / One:** '1' and the circle mini. **@כדור / sphere:** the mini turns into a sphere and a single point: 'three distances, one point' / 'שלושה מרחקים, נקודה אחת'.
- `e2` «שניים: המרחק הוא מהירות האור כפול זמן ההגעה. מיקרו-שנייה היא 300 מטר.»
  - EN: "Two: distance is the speed of light times the travel time. A microsecond is three hundred meters."
  - **@שניים / Two:** item 2: 'ρ = c · Δt'. **@מיקרו-שנייה / microsecond:** 'a microsecond: 300 m' / 'מיקרו-שנייה: 300 מ׳'.
- `e3` (hold 0.5 s) «שלושה: GNSS חד-כיווני. הלוויינים משדרים, והמקלט רק מקשיב ומחשב.»
  - EN: "Three: GNSS is one-way. The satellites broadcast, and the receiver only listens and computes."
  - **@שלושה / Three:** item 3: the one-way mini (satellite rings, phone with an ear). **@מקשיב / listens:** 'only listens' / 'רק מקשיב'.
- `e4` «אבל שעון הקוורץ הזול בטלפון יכול לטעות באלפית שנייה. זה 300 ק״מ.»
  - EN: "But the cheap quartz clock in a phone can be off by a thousandth of a second. That's three hundred kilometers."
  - The takeaways dim. **@הקוורץ / quartz:** a cheap quartz crystal glyph in a phone, its clock off by '1 ms' / 'אלפית שנייה' (C.e). **@שלוש / three:** the three circles of row a4 all grow by a wide band: '300 km' / '300 ק״מ'.
- `e5` (hold 1.6 s) «בנושא הבא: היסט השעון, ולמה המקלט צריך לוויין רביעי.»
  - EN: "Next topic: the clock bias, and why a receiver needs a fourth satellite."
  - **@השעון / clock:** the receiver clock (C.e) with a question mark. **@רביעי / fourth:** a fourth satellite (C.e) slides in; nextUp('Topic 2' / 'נושא 2', 'Clock bias and four satellites' / 'היסט השעון וארבעה לוויינים').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch11_t2` · סיכום נושא 2: היסט השעון וארבעה לוויינים

39 rows (32 narrated), 481 Hebrew `say` words (2,795 characters without niqqud); about 4:41 in English and 4:14 in Hebrew. 33 vocalized words. Poster: row `a6` at 0.9 (the flat map with towers A, B and C: three enlarged circles that left a small triangle collapse to one gold point as the guessed bias reaches 10 μs, with the readouts "b = 10 μs" and "position" ticked).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6, a7, a8; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4; D: d1, d2, d3, d4, d5, d6, d7; E: e1, e2, f1, f2, f3, f4, f5.

Outline in `data/00-meta.json`: The meta outline is followed in its order; the video adds the time transfer of the receiver as a clock (the last section of the topic page).

**S · Title**

- `S0` (silent, 1.0 s). topicTitle: kicker 'Chapter 11 · Topic 2 · Summary' / 'פרק 11 · נושא 2 · סיכום', title 'Clock bias and four satellites' / 'היסט השעון וארבעה לוויינים'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השני: אם השעון בטלפון טועה באלפית שנייה, איך המיקום יוצא מדויק?»
  - EN: "A short summary of topic two: if the phone's clock is off by a millisecond, how is the position right?"
  - Subtitle 'If the clock is wrong, how is the position right?' / 'אם השעון טועה, איך המיקום נכון?', and a phone with a clock glyph (C.e) off by a few ticks.

**A · A clock that is wrong: the pseudorange**

- `a1` «בלוויין יש שעון אטומי, מדויק לננו-שניות. בטלפון יש גביש קוורץ של כמה שקלים, שיכול לטעות באלפיות שנייה.»
  - EN: "The satellite's atomic clock is good to nanoseconds. A phone's quartz crystal costs a few shekels, and can be off by milliseconds."
  - Two clocks side by side (mirrored order). **@אטומי / atomic:** a satellite's atomic clock, 'atomic: nanoseconds' / 'אטומי: ננו-שניות'. **@קוורץ / quartz:** a phone's quartz crystal, 'a few shekels' / 'כמה שקלים'. **@באלפיות / milliseconds:** its hand jitters off: 'off by milliseconds' / 'טועה באלפיות שנייה' (C.e).
- `a2` (hold 0.4 s) «ואלפית שנייה היא 300 ק״מ. אבל לא צריך שעון טוב: את הטעות שלו מודדים יחד עם המקום.»
  - EN: "And a millisecond is three hundred kilometers. But you don't need a good clock: its error is measured along with the position."
  - **@שלוש / three:** '1 ms = 300 km' / 'אלפית שנייה = 300 ק״מ'. **@צריך / need:** a card 'a good clock' / 'שעון טוב' is struck. **@יחד / along:** a list of the unknowns, 'x, y, z' (C.you) and 'b' (C.e), with the line 'measured along with the position' / 'נמדדת יחד עם המיקום'.
- `a3` «שעון מקלט שמקדים מאריך את כל המרחקים, וכולם באותה כמות, כי זה אותו שעון.»
  - EN: "A receiver clock running ahead makes every distance too long, all by the same amount: it's one clock."
  - The flat map of topic 1 (sim t2-bias look): towers A, B, C (C.a, C.b, C.c) and the true point (C.you). **@שמקדים / ahead:** the receiver's clock (C.e) runs ahead. **@באותה / same:** all three circles grow by the same width; the added rim of each is drawn in C.e: 'the same amount' / 'אותו גודל'.
- `a4` «להפרש הזה קוראים היסט שעון, ולמרחק שנמדד איתו, פסאודו-טווח: ״כמעט מרחק״.»
  - EN: "That offset is the clock bias, and the distance measured with it is a pseudorange: almost a range."
  - **@היסט / bias:** term 'clock bias' / 'היסט השעון' with its symbol b (C.e). **@פסאודו-טווח / pseudorange:** term 'pseudorange' / 'פסאודו-טווח' on the enlarged circles.
- `a5` «דוגמה: שעון שמקדים ב-10 מיקרו-שניות מגדיל כל מעגל ב-3 ק״מ. המעגלים כבר לא נפגשים, ונשאר משולש.»
  - EN: "Example: a clock ten microseconds ahead grows every circle by three kilometers. They no longer meet; a triangle is left."
  - **@בעשר / ten:** readout 'bias: 10 μs' / 'היסט: 10 מיקרו-שניות'. **@בשלושה / three:** a bracket on each circle, '3 km' / '3 ק״מ'. **@משולש / triangle:** the circles no longer meet: a small curved triangle between them fills C.d, 'triangle' / 'משולש'.
- `a6` (hold 0.4 s) «המקלט מנחש את ההיסט, ורק ניחוש אחד מכווץ את המשולש לנקודה. הוא נותן גם את ההיסט וגם את המקום.»
  - EN: "The receiver guesses the bias, and only one guess shrinks the triangle to a point. It gives both the bias and the position."
  - **@מנחש / guesses:** a slider 'guessed b' / 'ניחוש של b' moves; the three circles shrink and grow together and the triangle changes size. **@אחד / one:** at one value the triangle collapses to a point (gold flash). **@גם / both:** two readouts with check marks: 'b = 10 μs' and 'position' / 'מיקום'. Poster frame.
- `a7` «בנוסחה: כל פסאודו-טווח שנמדד הוא המרחק האמיתי ללוויין k, ועוד היסט השעון כפול מהירות האור.»
  - EN: "In symbols: each measured pseudorange is the true distance to satellite k, plus the clock bias times the speed of light."
  - formulaCard: 'ρk = √((xk − x)² + (yk − y)² + (zk − z)²) + c · b', and under it 'ρk: measured pseudorange to satellite k' / 'ρk: הפסאודו-טווח שנמדד ללוויין k'. **@האמיתי / true:** the root is boxed, 'the true distance to satellite k' / 'המרחק האמיתי ללוויין k'. **@היסט / bias:** 'c · b' boxed in C.e, 'clock bias × speed of light' / 'היסט השעון כפול מהירות האור'.
- `a8` (hold 0.4 s) «המקום של המקלט הוא x, y, z. המקום של הלוויין מגיע מהודעת הניווט, ו-b הוא ההיסט.»
  - EN: "x, y, z: the receiver's position. The satellite's comes from the navigation message. b: the bias."
  - Glossary lines under the formula (mirrored order). **@המקלט / receiver's:** 'x, y, z: the receiver's position (unknown)' / 'x, y, z: מיקום המקלט (נעלם)'. **@הלוויין / satellite's:** 'xk, yk, zk: the satellite's position, from the navigation message' / 'xk, yk, zk: מיקום הלוויין, מהודעת הניווט'. **@ההיסט / bias:** 'b: the clock bias (unknown)' / 'b: היסט השעון (נעלם)'.

**B · The fourth satellite**

- `T1` (silent, 0.6 s). The formula shrinks to the top.
- `b1` «ארבעה נעלמים, שלושה למקום ואחד לשעון, דורשים ארבע משוואות: ארבעה לוויינים לפחות.»
  - EN: "Four unknowns, three for the position and one for the clock, need four equations: at least four satellites."
  - **@ארבעה / Four:** four unknown chips, x, y, z (C.you) and b (C.e). **@משוואות / equations:** four equation lines, one per satellite, in the colours of A, B, C and a fourth in C.e. **@ארבעה / four:** four satellites above, the fourth violet: 'at least four' / 'לפחות ארבעה'.
- `b2` «במישור יש רק שני נעלמים למקום, ולכן הספיקו שלושה משדרים.»
  - EN: "In the plane, the position has only two unknowns, so three transmitters were enough."
  - **@במישור / plane:** the flat map returns: 'in the plane: x, y and b' / 'במישור: x, y ו-b'. **@שלושה / three:** three towers: 'three are enough' / 'שלושה מספיקים'.
- `b3` «ספר הקורס אומר ששלושה לוויינים מספיקים. זה נכון רק עם שעון מושלם. במרחב צריך ארבעה.»
  - EN: "The course book says three satellites are enough. That's true only with a perfect clock. In three dimensions you need four."
  - Book callout (C.muted frame). **@ספר / book:** 'The course book: three satellites are enough' / 'ספר הקורס: שלושה לוויינים מספיקים'. **@מושלם / perfect:** tag 'only with a perfect clock' / 'רק עם שעון מושלם'. **@ארבעה / four:** the claim is struck (C.d) and the line '3 dimensions + clock: 4' / 'שלושה ממדים ושעון: ארבעה' replaces it.
- `b4` «ספינה, שיודעת את הגובה שלה, יכולה להסתפק בשלושה.»
  - EN: "A ship, which knows its height, can make do with three."
  - **@ספינה / ship:** a ship on the sea, 'height: known' / 'גובה: ידוע'. **@בשלושה / three:** three satellites above it and a check mark: 'three will do' / 'שלושה מספיקים'.
- `b5` (hold 0.5 s) «וההפתעה: המקלט לא צריך שעון מדויק. הוא שואל את הדיוק של השעונים האטומיים דרך הלוויין הרביעי, ולכן שבב זול מספיק.»
  - EN: "The surprise: the receiver needs no accurate clock. It borrows the atomic clocks' accuracy through the fourth satellite, so a cheap chip will do."
  - **@וההפתעה / surprise:** chip 'the surprise' / 'ההפתעה'. **@שואל / borrows:** a thread of light runs from the violet fourth satellite's atomic clock down to the phone. **@שבב / chip:** a cheap chip glyph lights: 'a cheap chip will do' / 'שבב זול מספיק'.

**C · How the receiver solves**

- `T2` (silent, 0.6 s). Clear to the map.
- `c1` «המשוואות לא ליניאריות, בגלל השורש. אז המקלט מנחש, בודק כמה הוא טועה, ומתקן.»
  - EN: "The equations aren't linear, because of the square root. So the receiver guesses, checks how far off it is, and corrects."
  - **@השורש / root:** the √ of the formula glows, 'not linear' / 'לא ליניארי'. **@מנחש / guesses:** a hollow guess point appears on the map. **@ומתקן / corrects:** an arrow carries it toward the true point.
- `c2` «הוא מתחיל מהמקום האחרון שלו, משווה את הפסאודו-טווחים הצפויים למדודים, ומתקן מקום ושעון יחד.»
  - EN: "It starts from its last position, compares the expected pseudoranges with the measured ones, and corrects position and clock together."
  - **@האחרון / last:** the guess starts at 'the last position' / 'המיקום האחרון'. **@משווה / compares:** a two-column table (mirrored): 'expected' / 'צפוי' and 'measured' / 'נמדד' per satellite, the gaps as small bars. **@יחד / together:** the point and the readout b move together.
- `c3` «כל צעד מקטין את הטעות פי עשרות. אחרי שלושה או ארבעה צעדים היא קטנה ממילימטר.»
  - EN: "Each step cuts the error tens of times. After three or four steps, it's smaller than a millimeter."
  - A log-scale bar per step (tag 'log scale' / 'סקאלה לוגריתמית'). **@עשרות / tens:** each bar is tens of times shorter than the one before: 'tens of times per step' / 'פי עשרות בכל צעד'. **@ממילימטר / millimeter:** after three or four steps the bar is tiny: 'under 1 mm' / 'פחות ממילימטר'.
- `c4` (hold 0.4 s) «בפועל רואים עשרה לוויינים ויותר. המקלט בוחר את הפתרון שמתאים לכולם הכי טוב, ולוויין שלא מסתדר עם האחרים נפסל.»
  - EN: "In practice, ten satellites and more are in view. The receiver takes the best fit, and a satellite that disagrees is thrown out."
  - A sky plot (kit: skyPlot). **@עשרה / ten:** ten and more satellite dots appear. **@הפתרון / best:** their bands cross around one point, 'best fit' / 'ההתאמה הטובה ביותר'. **@מסתדר / disagrees:** one satellite's band misses; it is crossed out (C.d), 'thrown out' / 'נזרק'.

**D · Atomic clocks and relativity**

- `T3` (silent, 0.6 s). Clear.
- `d1` «כל זה נשען על שעוני לוויינים שמסכימים לננו-שניות: כמה שעונים אטומיים בכל לוויין, של צזיום או רובידיום.»
  - EN: "All this rests on satellite clocks that agree to nanoseconds: several atomic clocks in each satellite, cesium or rubidium."
  - **@שמסכימים / agree:** several satellites, each with a clock, all hands aligned. **@אטומיים / atomic:** a cutaway of one satellite with a few clocks inside. **@צזיום / cesium:** labels 'cesium' / 'צזיום' and 'rubidium' / 'רובידיום'.
- `d2` «גם הם סוטים, לפעמים עד אלפית שנייה, ומקטע הבקרה משדר את התיקון בהודעת הניווט.»
  - EN: "They drift too, sometimes by up to a millisecond, and the control segment broadcasts the correction in the navigation message."
  - **@סוטים / drift:** one clock's hand drifts: 'up to 1 ms' / 'עד אלפית שנייה'. **@ומקטע / control:** a ground dish of the control segment measures it and the field 'clock correction' / 'תיקון לשעון' lights in a navigation message card.
- `d3` «ויש יחסות. לפי היחסות הכללית, כבידה חלשה, למעלה, מקדימה את השעון. לפי הפרטית, מהירות מאטה אותו.»
  - EN: "Then there's relativity. By general relativity, weaker gravity higher up makes a clock run fast. By special relativity, speed makes it run slow."
  - The Earth and a GPS satellite high above it, gravity drawn as a fading field. **@הכללית / general:** 'general relativity: weaker gravity, runs fast' / 'יחסות כללית: כבידה חלשה, מקדים' (C.c). **@הפרטית / special:** a velocity arrow on the satellite, 'special relativity: speed, runs slow' / 'יחסות פרטית: מהירות, מפגר' (C.b).
- `d4` «בגובה של GPS: 45 מיקרו-שניות ביום קדימה מהכבידה, 7 אחורה מהמהירות. בסך הכול 38 ביום.»
  - EN: "At GPS altitude: forty-five microseconds a day ahead from gravity, seven behind from speed. Net, thirty-eight a day."
  - Three bars per day in reading order (mirrored). **@ארבעים / forty-five:** 'ahead 45 μs a day' / 'מקדים 45 מיקרו-שניות ביום' (C.c). **@שבע / seven:** 'behind 7' / 'מפגר 7' (C.b). **@שלושים / thirty-eight:** the net bar 'ahead 38 μs a day' / 'מקדים 38 מיקרו-שניות ביום' (C.a).
- `d5` (hold 0.4 s) «כפול 300 מטר, זה יותר מ-11 ק״מ ביום. בלי תיקון, המיקום היה בורח בקילומטרים.»
  - EN: "Times three hundred meters, that's over eleven kilometers a day. Uncorrected, the position would be off by kilometers."
  - **@מאחד / eleven:** '38 μs × 300 m: over 11 km a day' / '38 מיקרו-שניות × 300 מ׳: יותר מ-11 ק״מ ביום'. **@בלי / Uncorrected:** a map dot drifts away day by day, tag 'uncorrected' / 'בלי תיקון'.
- `d6` «בתחנת החלל המהירות מנצחת, ובגובה של כ-3,200 ק״מ שתי ההשפעות מתקזזות.»
  - EN: "On the space station, speed wins. At about three thousand two hundred kilometers, the two cancel."
  - The graph of sim t2-rel: microseconds a day against altitude, gravity dashed (C.c), speed dashed (C.b), the net curve (C.a). **@בתחנת / station:** a dot at 420 km below zero, 'space station: speed wins' / 'תחנת החלל: המהירות מנצחת'. **@כשלושת / three:** a gold dot where the net curve crosses zero, 'about 3,200 km: they cancel' / 'כ-3,200 ק״מ: מתקזזים'; the GPS dot at 20,200 km stays lit.
- `d7` (hold 0.4 s) «את התיקון עושים לפני השיגור: מכוונים את השעון לתדר נמוך מעט, ובחלל הוא מתקתק בדיוק נכון.»
  - EN: "The fix is made before launch: the clock is tuned slightly low, and in orbit it ticks just right."
  - **@השיגור / launch:** a rocket on the pad with the clock beside it. **@נמוך / low:** a dial '10.23 MHz' and under it '10.22999999543 MHz', 'tuned low' / 'מכוון נמוך'. **@נכון / right:** in orbit the dial reads 10.23 and a check mark: 'just right' / 'בדיוק נכון'.

**E · The receiver as a clock**

- `T4` (silent, 0.6 s). Clear.
- `e1` «ותוצאת לוואי: אחרי הפתרון המקלט יודע את השעה בדיוק של כמאה ננו-שניות. כל מקלט ניווט הוא גם שעון מצוין.»
  - EN: "A bonus: the solved receiver knows the time to about a hundred nanoseconds. Every navigation receiver is also an excellent clock."
  - **@לוואי / bonus:** chip 'a bonus' / 'מוצר לוואי'. **@כמאה / hundred:** the receiver's clock readout 'about 100 ns' / 'כ-100 ננו-שניות'. **@שעון / clock:** the phone turns into a clock icon: 'every receiver is a clock' / 'כל מקלט הוא שעון'.
- `e2` (hold 0.5 s) «לזה קוראים העברת זמן. רשתות סלולריות, רשתות חשמל ומוסדות פיננסיים נשענים עליה, ורבים צריכים מ-GPS רק את השעה.»
  - EN: "That's time transfer, used by cellular networks, power grids and financial firms. Many GPS users need only the time."
  - **@העברת / transfer:** term 'time transfer' / 'העברת זמן'. **@רשתות / cellular:** three icons in reading order: a cell tower, a power-line pylon, a building with a coin, 'cellular networks, power grids, financial firms' / 'רשתות סלולריות, רשתות חשמל, מוסדות פיננסיים'. **@רק / only:** chip 'many need only the time' / 'רבים צריכים רק את השעה'.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Clear.
- `f1` «שלושה דברים לקחת מהנושא. אחד: טעות בשעון המקלט מוסיפה אותו מרחק לכל המדידות: פסאודו-טווח.»
  - EN: "Three things to take away. One: the receiver's clock error adds the same distance to every measurement: a pseudorange."
  - takeaways. **@אחד / One:** item 1 with the mini of three circles grown by the same rim. **@אותו / same:** 'pseudorange' / 'פסאודו-טווח'.
- `f2` «שניים: ארבעה נעלמים, ולכן ארבעה לוויינים לפחות. המקלט פותר בניחוש ותיקון, בלי שעון יקר.»
  - EN: "Two: four unknowns, so at least four satellites. The receiver solves by guessing and correcting, with no costly clock."
  - **@שניים / Two:** item 2. **@ארבעה / four:** four satellites, the fourth violet. **@בניחוש / guessing:** a loop arrow 'guess and correct' / 'מנחש ומתקן'.
- `f3` (hold 0.5 s) «שלושה: שעוני הלוויינים אטומיים, ומתוקנים גם ליחסות: 38 מיקרו-שניות ביום.»
  - EN: "Three: the satellite clocks are atomic, and corrected for relativity: thirty-eight microseconds a day."
  - **@שלושה / Three:** item 3: an atomic clock glyph. **@שלושים / thirty-eight:** '38 μs a day' / '38 מיקרו-שניות ביום'.
- `f4` «השעונים פתורים. ובכל זאת המיקום בטלפון זז במטרים, וליד בניינים גבוהים בעשרות מטרים.»
  - EN: "The clocks are solved. Yet a phone's position still wanders by meters, near tall buildings by tens."
  - The takeaways dim. **@פתורים / solved:** a check mark on the clocks. **@במטרים / meters:** a phone map dot wanders inside a ring, 'meters' / 'מטרים'. **@בניינים / buildings:** tall buildings rise around it and the ring grows, 'tens of meters' / 'עשרות מטרים'.
- `f5` (hold 1.6 s) «בנושא הבא: מה קורה לאות בדרך, ולמה הסידור של הלוויינים בשמיים חשוב.»
  - EN: "Next topic: what happens to the signal on its way, and why the layout of the satellites matters."
  - **@לאות / signal:** a signal path bends through two layers on its way down. **@הסידור / layout:** a small sky plot; nextUp('Topic 3' / 'נושא 3', 'Error sources and geometry' / 'מקורות שגיאה וגאומטריה').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch11_t3` · סיכום נושא 3: מקורות שגיאה וגאומטריה

39 rows (32 narrated), 511 Hebrew `say` words (2,930 characters without niqqud); about 4:42 in English and 4:27 in Hebrew. 41 vocalized words. Poster: row `e4` at 0.9 (two sky plots side by side: satellites spread over the sky with HDOP about 1 and a small error ring, and satellites bunched in one corner with HDOP about 15 and a long ellipse of about 60 m).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6, a7, a8; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, d1, d2, d3, d4; D: e1, e2, e3, e4, e5; E: f1, f2, f3, f4, f5.

Outline in `data/00-meta.json`: The meta outline is followed in its order; multipath, which the outline mentions only as "reflected from buildings", gets its own scene as in the topic page.

**S · Title**

- `S0` (silent, 1.0 s). topicTitle: kicker 'Chapter 11 · Topic 3 · Summary' / 'פרק 11 · נושא 3 · סיכום', title 'Error sources and geometry' / 'מקורות שגיאה וגאומטריה'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השלישי: למה המיקום בטלפון זז במטרים, וליד בניינים בעשרות מטרים?»
  - EN: "A short summary of topic three: why does a phone's position wander by meters?"
  - Subtitle 'Why does the position wander by meters?' / 'למה המיקום זז במטרים?', and a phone map dot that jitters.

**A · What happens to the signal on the way**

- `a1` (hold 0.3 s) «בשמיים פתוחים טלפון יודע את מקומו בתוך כ-5 מטרים, ובין בניינים הנקודה קופצת לרחוב הסמוך. המטרים באים מהדרך של האות, ומהסידור של הלוויינים.»
  - EN: "In open sky a phone is good to about five meters; between buildings the dot jumps streets. The meters come from the signal's path and the satellites' layout."
  - **@כחמישה / five:** a phone in an open field, its dot with a ring 'about 5 m' / 'כ-5 מ׳'. **@קופצת / jumps:** the field becomes a street of tall buildings; the dot jumps across a street. **@מהדרך / path:** a side view: a satellite, a signal path down through the air to a receiver, 'the path' / 'הדרך'. **@ומהסידור / layout:** a small sky plot, 'the layout' / 'הסידור'.
- `a2` «מלמעלה למטה: תחזית המסלול והשעון טועה מעט, עד 2 מטרים לפי ההתחייבות של GPS.»
  - EN: "Top to bottom: the orbit and clock forecast errs a little, up to two meters."
  - The side view (sim t3-budget look, not mirrored): the satellite at the top, the ionosphere band (C.d), the troposphere band (C.a), a building, the receiver. Beside it, in reading order, an empty stack of error bars. **@תחזית / forecast:** a ghost of the satellite beside the real one; the first bar 'orbit and clock' / 'מסלול ושעון' (C.e). **@שני / two:** its value 'up to 2 m' / 'עד 2 מ׳'.
- `a3` «היונוספרה, מכ-60 ועד מעל 1,000 ק״מ, מעכבת את האות בעד עשרות מטרים: השגיאה הגדולה במקלט פשוט.»
  - EN: "The ionosphere, sixty to over a thousand kilometers up, delays the signal by up to tens of meters: the biggest error in a simple receiver."
  - **@היונוספרה / ionosphere:** the ionosphere band lights, 'ionosphere: 60 to over 1,000 km' / 'יונוספרה: 60 עד יותר מ-1,000 ק״מ'; the packet slows inside it. **@עשרות / tens:** its bar grows long, 'up to tens of meters' / 'עד עשרות מטרים'. **@הגדולה / biggest:** tag 'the biggest' / 'הגדולה ביותר'.
- `a4` «הטרופוספרה מוסיפה כ-2.3 מטרים מעל הראש, ופי כמה באופק, אבל מודל מוריד את רובה.»
  - EN: "The troposphere adds about two point three meters overhead, more at the horizon, but a model removes most."
  - **@הטרופוספרה / troposphere:** the troposphere band lights; its bar 'about 2.3 m overhead' / 'כ-2.3 מ׳ מעל הראש' (C.a). **@באופק / horizon:** a low satellite's path slants through more air and the bar grows. **@מודל / model:** a card 'model' / 'מודל' removes most of the bar (the removed part hatched).
- `a5` «ואחר כך החזרים ורעש המקלט. לוויין נמוך סובל יותר: האות שלו עושה דרך ארוכה יותר באטמוספרה.»
  - EN: "Then reflections and receiver noise. Low satellites suffer more: a longer path through the air."
  - **@החזרים / reflections:** a ray bounces off the building (C.b), bar 'multipath' / 'ריבוי נתיבים'. **@ורעש / noise:** a noise squiggle at the receiver (C.c), bar 'noise' / 'רעש'. **@נמוך / Low:** two paths through the layers, overhead and low; the low one is visibly longer.
- `a6` «השגיאות בלתי תלויות, ולכן מצרפים אותן כמו צלעות של משולש ישר זווית: שורש סכום הריבועים, כשכל סיגמה היא שגיאה אחת במטרים.»
  - EN: "Independent errors add like the sides of a right triangle: the root of the sum of squares, each sigma one error in meters."
  - **@תלויות / Independent:** two error arrows at a right angle. **@משולש / triangle:** the hypotenuse closes a right triangle and the formula 'σ = √(σ1² + σ2² + …)' appears. **@סיגמה / sigma:** gloss 'σ: one error, in meters' / 'σ: שגיאה אחת, במטרים'.
- `a7` «דוגמה: לוויין 45 מעלות מעל האופק, מקלט חד-תדר. מטר של מסלול, 3.4 של יונוספרה, ופחות ממטר לכל השאר. יחד, כ-3.7 מטרים.»
  - EN: "Example: a satellite forty-five degrees up, one frequency. A meter of orbit, three point four of ionosphere, under a meter for the rest. Together, about three point seven."
  - A worked-example card (mirrored order). **@ארבעים / forty-five:** the satellite moves to 45° on the side view, chip 'one frequency' / 'תדר אחד'. **@יונוספרה / ionosphere:** three lines: 'orbit and clock: 1 m' / 'מסלול ושעון: 1 מ׳', 'ionosphere: 3.4 m' / 'יונוספרה: 3.4 מ׳', 'the rest: under 1 m' / 'השאר: פחות ממטר'. **@יחד / Together:** the total 'about 3.7 m' / 'כ-3.7 מ׳' in C.you, the bars stacking into one long bar.
- `a8` (hold 0.4 s) «עננים וגשם כמעט לא משפיעים: גל של 19 ס״מ עובר אותם בלי קושי.»
  - EN: "Clouds and rain hardly matter: a nineteen-centimeter wave goes right through them."
  - **@עננים / Clouds:** a cloud with rain drawn in the troposphere. **@תשעה / nineteen-centimeter:** a wave of 19 cm passes through the drops unchanged: 'L1 wave: 19 cm' / 'גל L1: 19 ס״מ'.

**B · The ionosphere and two frequencies**

- `T1` (silent, 0.6 s). The side view zooms to the ionosphere band.
- `b1` «ליונוספרה יש חולשה: ההשהיה שלה תלויה בתדר, כאחת חלקי ריבוע התדר.»
  - EN: "The ionosphere has a weakness: its delay goes as one over the frequency squared."
  - **@חולשה / weakness:** chip 'a weakness' / 'נקודת חולשה'. **@ריבוע / squared:** the formula 'delay ~ 1 / f²' and a small falling curve of delay against frequency.
- `b2` «לכן האות L5, בתדר נמוך יותר, מתעכב פי 1.8 מהאות L1.»
  - EN: "So the L-five signal, at a lower frequency, is delayed one point eight times as much as L-one."
  - Two packets enter the band together. **@אל / L-five:** 'L5: 1,176 MHz' (the longer wave). **@מתעכב / delayed:** it lags behind. **@אל / L-one:** 'L1: 1,575 MHz' arrives first; readout 'L5 delay: 1.8 × L1' / 'ההשהיה ב-L5: פי 1.8 מ-L1'.
- `b3` «מקלט חד-תדר נעזר במודל מהודעת הניווט, שמוריד כמחצית מהשגיאה.»
  - EN: "A single-frequency receiver uses a model from the navigation message, which removes about half."
  - **@חד-תדר / single-frequency:** a receiver with one antenna, 'single frequency' / 'חד-תדר'. **@כמחצית / half:** the ionosphere bar halves: 'model: about half' / 'מודל: כמחצית'.
- `b4` «מקלט דו-תדרי מודד בשני תדרים. ההפרש ביניהם כולו יונוספרה, ולכן אפשר לחשב את ההשהיה ולהוריד יותר מ-99.9% ממנה.»
  - EN: "A dual-frequency receiver measures on two frequencies. The difference is all ionosphere, so it computes the delay and removes over ninety-nine point nine percent."
  - **@דו-תדרי / dual-frequency:** a receiver with two antennas, 'dual frequency' / 'דו-תדרי'. **@ההפרש / difference:** the gap between the two packets is measured, 'the difference is the ionosphere' / 'ההפרש הוא היונוספרה'. **@מתשעים / ninety-nine:** the ionosphere bar almost vanishes: 'over 99.9% removed' / 'יותר מ-99.9% מוסר'.
- `b5` (hold 0.4 s) «המחיר: קצת יותר רעש. בדוגמה שלנו השגיאה יורדת מ-3.7 ל-1.6 מטרים בערך.»
  - EN: "The price: a little more noise. In our example, the error drops from three point seven to about one point six meters."
  - **@המחיר / price:** the noise bar grows a little, 'the price' / 'המחיר'. **@משלוש / three:** the total bar shows '3.7 m' / '3.7 מ׳'. **@לאחת / one:** it shrinks to 'about 1.6 m' / 'כ-1.6 מ׳'.

**C · Multipath**

- `T2` (silent, 0.6 s). Cut to the street.
- `c1` «אות רדיו מוחזר מקירות, מזכוכית ומהקרקע, ועושה דרך ארוכה יותר. זה ריבוי נתיבים.»
  - EN: "A radio signal bounces off walls, glass and the ground, and takes a longer path. That's multipath."
  - Side view of a street (sim t3-multipath look). **@מקירות / walls:** rays bounce off a wall, a glass front and the ground. **@ארוכה / longer:** the reflected path is drawn longer than the direct one; the extra length glows. **@ריבוי / multipath:** term 'multipath' / 'ריבוי נתיבים'.
- `c2` «כשגם האות הישיר מגיע, הנזק קטן. הקשה הוא לוויין מוסתר: רק ההחזר מגיע, והמקלט מודד בביטחון את הדרך הארוכה.»
  - EN: "If the direct signal arrives too, the harm is small. The hard case is a hidden satellite: only the reflection arrives, and the receiver trusts the long path."
  - **@הישיר / direct:** the direct ray arrives too: a short error bar, 'small harm' / 'נזק קטן'. **@מוסתר / hidden:** a building blocks the direct ray (struck); only the reflection arrives, 'hidden satellite' / 'לוויין מוסתר'. **@בביטחון / trusts:** the receiver puts its dot far off, with a confident check mark (C.d).
- `c3` «קיר במרחק 20 מטר ולוויין 30 מעלות מעל האופק: שגיאה של יותר מ-30 מטרים. כך קופצת הנקודה הכחולה.»
  - EN: "A wall twenty meters away, a satellite thirty degrees up: an error of over thirty meters. That's the jumping blue dot."
  - **@קיר / wall:** the wall at '20 m' / '20 מ׳', the satellite at '30°' with an angle arc. **@שגיאה / error:** readout 'error: over 30 m' / 'שגיאה: יותר מ-30 מ׳'. **@קופצת / jumping:** a phone map dot jumps.
- `c4` (hold 0.4 s) «וזו השגיאה הקשה ביותר לתיקון: היא משתנה כשהמקלט זז מטר אחד.»
  - EN: "And it's the hardest error to correct: it changes when the receiver moves one meter."
  - **@הקשה / hardest:** chip 'the hardest to correct' / 'הקשה ביותר לתיקון'. **@זז / moves:** the receiver steps 1 m and the reflection and the error readout change at once.

**D · Geometry: the angle of the crossing**

- `T3` (silent, 0.6 s). Cut to a flat map.
- `d1` «ועכשיו הגאומטריה. אותה שגיאת טווח יכולה לתת שגיאת מיקום קטנה או גדולה, לפי הכיוונים ללוויינים.»
  - EN: "Now geometry. The same range error can give a small or large position error, depending on directions."
  - **@הגאומטריה / geometry:** two transmitters (C.a, C.b) and a receiver (C.you) on a flat map. **@הכיוונים / directions:** a direction line from each to the receiver.
- `d2` «עם שגיאה, כל מרחק הוא פס ולא קו, והמקלט נמצא בחיתוך הפסים.»
  - EN: "With an error, each distance is a band, not a line, and the receiver is where the bands cross."
  - **@פס / band:** each distance becomes a band, '± error' / '± שגיאה'. **@בחיתוך / cross:** the overlap of the two bands fills C.you, 'the receiver is here' / 'המקלט כאן'.
- `d3` «בכיוונים ניצבים החיתוך הוא ריבוע קטן. בכיוונים כמעט זהים הוא נמתח לעשרות מטרים, אף שכל מדידה טועה רק ב-5.»
  - EN: "Perpendicular directions give a small square. Nearly the same direction stretches it over tens of meters, though each errs by only five."
  - **@ניצבים / Perpendicular:** the directions at a right angle: a small square. **@זהים / same:** the directions nearly the same: the overlap stretches into a long thin diamond. **@לעשרות / tens:** a bracket on it, 'tens of meters' / 'עשרות מטרים', and on each band 'error: 5 m' / 'שגיאה: 5 מ׳'.
- `d4` (hold 0.4 s) «הגאומטריה לא יוצרת שגיאה. היא מגדילה את השגיאות שכבר קיימות.»
  - EN: "Geometry doesn't create error. It magnifies the errors already there."
  - **@יוצרת / create:** chip 'geometry does not create error' / 'הגאומטריה לא יוצרת שגיאה'. **@מגדילה / magnifies:** a magnifying glass over the diamond: 'it magnifies it' / 'היא מגדילה אותה'.

**E · Dilution of precision (DOP)**

- `T4` (silent, 0.6 s). Clear.
- `e1` «במרחב זה הופך למספר אחד: דילול דיוק, DOP. שגיאת המיקום היא בערך DOP כפול שגיאת הטווח.»
  - EN: "In space it becomes one number, the dilution of precision, DOP. Position error is about DOP times the range error."
  - **@למספר / number:** term 'dilution of precision' / 'דילול הדיוק'. **@דופ / DOP:** 'DOP'. **@כפול / times:** 'position error ≈ DOP × range error' / 'שגיאת מיקום ≈ DOP × שגיאת טווח'.
- `e2` «הוא תלוי רק בכיוונים ללוויינים, ולכן ידוע מראש. יש HDOP לשגיאה האופקית, VDOP לאנכית ו-PDOP לשתיהן.»
  - EN: "It depends only on the directions, so it's known in advance. HDOP is for the horizontal error, VDOP the vertical, PDOP both."
  - **@בכיוונים / directions:** a sky plot (kit: skyPlot) with arrows from its center to each satellite. **@מראש / advance:** chip 'known in advance' / 'ידוע מראש'. **@האופקית / horizontal:** three chips: 'HDOP: horizontal' / 'HDOP: אופקי', 'VDOP: vertical' / 'VDOP: אנכי', 'PDOP: both' / 'PDOP: שניהם'.
- `e3` «לוויינים פזורים: HDOP קרוב ל-1. עם שגיאת טווח של 4 מטרים, כ-4.4 מטרים על המפה.»
  - EN: "Spread satellites: HDOP near one. With a four-meter range error, about four point four meters on the map."
  - Two sky plots in reading order (sim t3-dop numbers, range error 4 m). **@פזורים / Spread:** the first fills with spread satellites. **@קרוב / near:** 'HDOP ≈ 1.1'. **@ארבעה / four-meter:** 'range error 4 m: 4.4 m on the map' / 'שגיאת טווח 4 מ׳: 4.4 מ׳ במפה' and a small ring.
- `e4` «מקובצים בפינה אחת של השמיים: HDOP קרוב ל-15, כ-60 מטרים, אף שכל לוויין נקלט היטב.»
  - EN: "Bunched in one corner of the sky: HDOP near fifteen, about sixty meters, though each satellite is received well."
  - **@מקובצים / Bunched:** the second sky plot: satellites bunched in one corner. **@לחמש / fifteen:** 'HDOP ≈ 15'. **@כשישים / sixty:** a long ellipse, 'about 60 m' / 'כ-60 מ׳', and full signal bars on every satellite: 'each received well' / 'כל לוויין נקלט היטב'. Poster frame.
- `e5` (hold 0.5 s) «ברחוב צר נשארת שורת לוויינים לאורך הרחוב, והשגיאה לרוחבו גדלה. והגובה פחות מדויק מהמפה, כי כל הלוויינים מעלינו.»
  - EN: "In a narrow street only a row along the street is left, and the error across it grows. Height is worse than map position: every satellite is above us."
  - **@ברחוב / street:** a narrow street seen from above; on its sky plot only a strip along the street keeps satellites. **@לרוחבו / across:** the ellipse stretches across the street. **@והגובה / Height:** a vertical bar 'height' / 'גובה' next to the map error, longer: 'VDOP is larger' / 'VDOP גדול יותר'. **@מעלינו / above:** a half dome from the side: all satellites above, none below.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Clear.
- `f1` «שלושה דברים לקחת מהנושא. אחד: האות מתעכב ביונוספרה ובטרופוספרה, מוחזר ונמדד ברעש. במקלט פשוט היונוספרה היא השגיאה הגדולה.»
  - EN: "Three things to take away. One: the signal is delayed in the ionosphere and troposphere, reflected, and noisy. For a simple receiver, the ionosphere dominates."
  - takeaways. **@אחד / One:** item 1 with the mini error stack. **@פשוט / simple:** the ionosphere bar highlighted: 'simple receiver: the ionosphere' / 'מקלט פשוט: היונוספרה'.
- `f2` «שניים: מקלט דו-תדרי מודד את היונוספרה ומבטל אותה. ריבוי נתיבים הוא השגיאה הקשה ביותר.»
  - EN: "Two: a dual-frequency receiver measures the ionosphere and removes it. Multipath is the hardest error."
  - **@שניים / Two:** item 2: the two packets mini. **@ריבוי / Multipath:** the wall reflection mini, 'the hardest' / 'הקשה ביותר'.
- `f3` (hold 0.5 s) «שלושה: שגיאת המיקום היא בערך DOP כפול שגיאת הטווח. לוויינים פזורים טובים, מקובצים גרועים.»
  - EN: "Three: position error is about DOP times range error. Spread satellites are good, bunched ones bad."
  - **@שלושה / Three:** item 3. **@דופ / DOP:** 'error ≈ DOP × range error' / 'שגיאה ≈ DOP × שגיאת טווח'. **@פזורים / Spread:** the spread and bunched minis.
- `f4` «אבל מקלט קרוב, שעומד במקום ידוע, רואה כמעט אותן שגיאות.»
  - EN: "But a nearby receiver standing at a known spot sees almost the same errors."
  - The takeaways dim. **@ידוע / known:** a reference antenna on a surveyed marker (C.c), 'known spot' / 'נקודה ידועה', beside a receiver. **@אותן / same:** both get the same error bars.
- `f5` (hold 1.6 s) «בנושא הבא: איך תחנה כזאת מקטינה את השגיאה, איך מגיעים לסנטימטרים, ואילו מערכות ניווט פועלות.»
  - EN: "Next topic: how such a station cuts the error, how to reach centimeters, and which systems are up there."
  - **@תחנה / station:** the station sends a ring. **@לסנטימטרים / centimeters:** a ruler with centimeter ticks. **@מערכות / systems:** four badges; nextUp('Topic 4' / 'נושא 4', 'Corrections and navigation systems' / 'תיקונים ומערכות הניווט').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch11_t4` · סיכום נושא 4: תיקונים ומערכות הניווט

38 rows (31 narrated), 528 Hebrew `say` words (2,967 characters without niqqud); about 4:45 in English and 4:35 in Hebrew. 43 vocalized words. Poster: row `d3` at 0.95 (the accuracy ladder on a log scale: a phone about 5 m, SBAS up to 3 m, PPP and HAS tens of centimeters, RTK 1 to 2 cm, each rung with its small glyph).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6; B: b1, b2, b3, b4, c1, c2, c3; C: c4, c5, c6, c7, d1, d2, d3, d4; D: e1, e2, e3, e4, e5; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline is followed in its order (reference station, SBAS, RTK, PPP, the systems); the video adds HAS, the accuracy ladder and the course book difference on orbit altitudes and periods.

**S · Title**

- `S0` (silent, 1.0 s). topicTitle: kicker 'Chapter 11 · Topic 4 · Summary' / 'פרק 11 · נושא 4 · סיכום', title 'Corrections and navigation systems' / 'תיקונים ומערכות הניווט'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הרביעי: איך מגיעים ממטרים לסנטימטרים, ומי משדר את כל האותות?»
  - EN: "A short summary of topic four: from meters to centimeters, and who broadcasts all those signals?"
  - Subtitle 'From meters to centimeters' / 'ממטרים לסנטימטרים', and a ruler whose ticks go from meters to centimeters.

**A · A reference station: the differential correction**

- `a1` «כמה מטרים מספיקים לרכב, אבל לא למודד, לטרקטור או לרחפן שנוחת על משטח קטן.»
  - EN: "A few meters are fine for a car, not for a surveyor, a tractor, or a drone landing on a small pad."
  - Three tiles in reading order, each with a ring of a few meters. **@לרכב / car:** a car, check mark. **@למודד / surveyor:** a surveyor's tripod, cross. **@לרחפן / drone:** a drone over a small pad, cross.
- `a2` (hold 0.3 s) «רוב השגיאות נוצרות בדרך, ולכן הן שייכות לאזור: מקלט קרוב רואה כמעט אותן.»
  - EN: "Most errors arise on the way, so they belong to the area: a nearby receiver sees almost the same."
  - **@לאזור / area:** a map with an ionosphere patch over an area; two receivers under it get the same coloured error arrows: 'belongs to the area' / 'שייכת לאזור'. **@קרוב / nearby:** 'a nearby receiver sees almost the same' / 'מקלט קרוב רואה כמעט אותו דבר'.
- `a3` «תחנת ייחוס במקום ידוע מחשבת את המרחק הנכון לכל לוויין, ומשווה למרחק שהיא מודדת. ההפרש הוא השגיאה, כאן ועכשיו.»
  - EN: "A reference station at a known spot computes each satellite's true distance and compares it with the measured one. The difference is the error, here and now."
  - The scene of sim t4-diff. **@ייחוס / reference:** a reference station (C.c) on a surveyed marker, 'known spot' / 'נקודה ידועה'. **@ומשווה / compares:** per satellite two bars, 'true distance' / 'מרחק אמיתי' and 'measured' / 'נמדד'. **@ההפרש / difference:** the gap between them glows, 'the error, here and now' / 'השגיאה, כאן ועכשיו'.
- `a4` «היא משדרת את השגיאות, ומקלט קרוב מחסיר אותן. זה תיקון דיפרנציאלי.»
  - EN: "It broadcasts these errors, and a nearby receiver subtracts them. That's a differential correction."
  - **@משדרת / broadcasts:** the station sends rings to a receiver nearby. **@דיפרנציאלי / differential:** the receiver's error bars shrink; term 'differential correction' / 'תיקון דיפרנציאלי'.
- `a5` «ליד התחנה שגיאת הטווח יורדת מכמעט 4 מטרים לכמטר, לא לאפס: ריבוי נתיבים ורעש הם מקומיים.»
  - EN: "Near it, the range error drops from almost four meters to about one, not zero: multipath and noise are local."
  - The error stack of sim t4-diff (orbit C.e, ionosphere C.d, troposphere C.a, multipath C.b, noise C.c). **@ארבעה / four:** before: 'almost 4 m' / 'כמעט 4 מ׳'. **@לאפס / zero:** after: 'about 1 m' / 'כ-1 מ׳' with tag 'not zero' / 'לא אפס'. **@מקומיים / local:** the two bars left, multipath and noise, are labelled 'local' / 'מקומיים'.
- `a6` (hold 0.4 s) «ורחוק מהתחנה, מתחת ליונוספרה אחרת, התיקון נחלש.»
  - EN: "Far away, under a different ionosphere, the fix weakens."
  - **@ורחוק / Far:** the receiver moves far from the station; above it the ionosphere patch is a different shade. **@נחלש / weakens:** a small graph, error against distance, rising: 'the correction weakens' / 'התיקון נחלש'.

**B · SBAS: corrections from the sky**

- `T1` (silent, 0.6 s). Zoom out to a continent.
- `b1` «כדי לתקן יבשת, רשת תחנות ומרכז חישוב מחשבים תיקון למסלול ולשעון של כל לוויין, ומפה של היונוספרה.»
  - EN: "For a whole continent, a network of stations and a computing center work out orbit and clock corrections, and a map of the ionosphere."
  - A map of a continent (ch04 kit: worldMap, cropped). **@יבשת / continent:** a network of station dots. **@למסלול / orbit:** lines run to a computing center: 'orbit and clock corrections' / 'תיקונים למסלול ולשעון'. **@ומפה / map:** a coloured grid over the continent, 'ionosphere map' / 'מפת יונוספרה'.
- `b2` «התיקונים יורדים דרך לוויין גאוסטציונרי בתדר של GPS, כך שמקלט רגיל קולט אותם. זו מערכת תיקונים לוויינית, SBAS.»
  - EN: "They come down through a geostationary satellite on the GPS frequency, so an ordinary receiver picks them up. That's SBAS."
  - **@גאוסטציונרי / geostationary:** a geostationary satellite high above the continent relays the corrections down. **@רגיל / ordinary:** an ordinary phone receives them, 'on the GPS frequency' / 'בתדר של GPS'. **@אס-באס / SBAS:** term 'SBAS'.
- `b3` «בצפון אמריקה פועלת WAAS, ובאירופה EGNOS, עם כ-40 תחנות. היא מתחייבת לעד 3 מטרים באופק ו-4 בגובה.»
  - EN: "North America has WAAS, Europe EGNOS, with about forty stations. It commits to three meters horizontally, four vertically."
  - World map. **@וואס / WAAS:** North America shaded, 'WAAS'. **@כארבעים / forty:** Europe shaded, 'EGNOS', with about 40 station dots, 'about 40 stations' / 'כ-40 תחנות'. **@מתחייבת / commits:** a card '3 m horizontal, 4 m vertical' / '3 מ׳ אופקי, 4 מ׳ אנכי'.
- `b4` (hold 0.4 s) «והיא מתריעה כשלוויין משדר נתונים שגויים, ולכן מטוסים משתמשים בה בגישה לנחיתה.»
  - EN: "And it warns when a satellite sends bad data, so aircraft use it on landing approaches."
  - **@מתריעה / warns:** one satellite icon flagged with a warning triangle, 'bad data: alert' / 'נתונים שגויים: התרעה'. **@מטוסים / aircraft:** an aircraft on a descending approach path to a runway, 'landing approaches' / 'גישות לנחיתה'.

**C · RTK: a ruler of 19 centimeters**

- `T2` (silent, 0.6 s). Zoom into the signal.
- `c1` «עם כל התיקונים, מדידת הקוד מגיעה לכמטר. לסנטימטרים מודדים את הגל הנושא שעליו רכוב הקוד.»
  - EN: "With all that, the code gets to about a meter. For centimeters, you measure the carrier wave under the code."
  - **@לכמטר / meter:** a ruler at the code level, 'about 1 m' / 'כמטר'. **@הנושא / carrier:** the signal opens: the code chips on top and beneath them the carrier wave (a sine), 'carrier wave' / 'הגל הנושא'.
- `c2` «בתדר L1 הגל חוזר כל 19 ס״מ, ואת הפאזה שלו מודדים בדיוק של כאחוז: כ-2 מילימטרים.»
  - EN: "At L-one the wave repeats every nineteen centimeters, and its phase is measured to about one percent: some two millimeters."
  - The scene of sim t4-carrier. **@תשעה / nineteen:** a bracket on one wave, 'L1: 19 cm' / 'L1: 19 ס״מ'. **@הפאזה / phase:** a phase dial beside it. **@כשני / two:** '1% ≈ 2 mm' / '1% ≈ 2 מ״מ'.
- `c3` «אבל הפאזה לא אומרת כמה גלים שלמים יש בדרך: מאה מיליון, או מאה מיליון ועוד אחד? זו העמימות השלמה.»
  - EN: "But the phase doesn't say how many whole waves lie on the way: a hundred million, or one more? That's the integer ambiguity."
  - **@שלמים / whole:** a long chain of waves from satellite to receiver with a counter showing '?'. **@מאה / hundred:** '100,000,000 or 100,000,001?' / '100,000,000 או 100,000,001?'. **@העמימות / ambiguity:** term 'integer ambiguity' / 'עמימות שלמה'.
- `c4` «עם שגיאת קוד של מטר לכל צד, מתאימים כעשרה מועמדים.»
  - EN: "With a code error of a meter either way, about ten candidates fit."
  - **@מטר / meter:** the code window '±1 m' (C.b band). **@כעשרה / ten:** candidate ticks every 19 cm inside it: 'about 10 candidates' / 'כ-10 מועמדים'.
- `c5` «תחנה קרובה מקטינה את שגיאת הקוד, תדר שני משאיר התאמה רק כל 75 ס״מ, והזמן, כשהלוויינים זזים, משאיר את הנכון.»
  - EN: "A nearby station shrinks the code error, a second frequency leaves a match only every seventy-five centimeters, and time, as the satellites move, leaves the right one."
  - **@תחנה / station:** a nearby station narrows the window. **@שבעים / seventy-five:** a second frequency: only every 75 cm do the two waves match, most ticks fade: 'every 75 cm' / 'כל 75 ס״מ'. **@והזמן / time:** the satellites move; the other candidates fade one by one and one stays (C.you).
- `c6` «בזמן אמת זו שיטת RTK: תחנת בסיס שולחת את המדידות שלה, כולל הפאזה, והמקלט מגיע לסנטימטר או שניים.»
  - EN: "In real time, that's RTK: a base station sends its measurements, phase included, and the receiver gets to a centimeter or two."
  - **@קיי / RTK:** term 'RTK'. **@בסיס / base:** a base antenna (C.c) sends 'measurements, phase included' / 'מדידות, כולל פאזה' to a rover. **@שניים / two:** the rover's readout '1 to 2 cm' / '1 עד 2 ס״מ'.
- `c7` (hold 0.4 s) «הבסיס צריך להיות קרוב, עד 10 או 20 ק״מ, כי השגיאה גדלה בכמילימטר לכל קילומטר.»
  - EN: "The base must be close, ten or twenty kilometers at most: the error grows about a millimeter per kilometer."
  - **@עשרה / ten:** a bar between base and rover, '10 to 20 km at most' / '10 עד 20 ק״מ לכל היותר'. **@בכמילימטר / millimeter:** a small graph, error against distance: 'about 1 mm per km' / 'כמילימטר לכל ק״מ'.

**D · PPP and HAS: corrections for the whole world**

- `T3` (silent, 0.6 s). Cut to the open sea.
- `d1` «בלב ים אין בסיס קרוב. אז רשת עולמית מחשבת מסלולים ושעונים בדיוק של סנטימטרים, ומקלט דו-תדרי עושה את השאר.»
  - EN: "At sea there's no base. So a global network computes orbits and clocks to centimeters, and a dual-frequency receiver does the rest."
  - **@ים / sea:** a ship far out at sea, a struck base antenna: 'no base' / 'אין בסיס'. **@עולמית / global:** a globe with stations all over it, 'orbits and clocks to centimeters' / 'מסלולים ושעונים לסנטימטרים'. **@דו-תדרי / dual-frequency:** the ship's receiver with two frequency glyphs.
- `d2` «זה מיקום נקודתי מדויק, PPP: עשרות סנטימטרים, אחרי זמן התכנסות. ומאז ינואר 2023 Galileo משדרת שירות כזה בחינם, HAS.»
  - EN: "That's precise point positioning, PPP: tens of centimeters after a convergence time. Since January twenty twenty-three, Galileo's H-A-S offers it free."
  - **@פי / PPP:** term 'precise point positioning: PPP' / 'מיקום נקודתי מדויק: PPP'; a curve of error against time falling to 'tens of cm' / 'עשרות ס״מ', 'convergence time' / 'זמן התכנסות' bracketed. **@ינואר / January:** date chip 'January 2023' / 'ינואר 2023'. **@בחינם / free:** badge 'Galileo HAS: free' / 'Galileo HAS: בחינם'.
- `d3` «סולם הדיוק: טלפון, כ-5 מטרים. SBAS, עד 3. PPP ו-HAS, עשרות סנטימטרים. RTK, סנטימטר או שניים.»
  - EN: "The accuracy ladder: a phone, about five meters. SBAS, up to three. PPP and H-A-S, tens of centimeters. RTK, one or two centimeters."
  - The accuracy ladder (kit: accuracyLadder, log scale), one rung per cue. **@טלפון / phone:** 'phone: about 5 m' / 'טלפון: כ-5 מ׳'. **@אס-באס / SBAS:** 'SBAS: up to 3 m' / 'SBAS: עד 3 מ׳'. **@פי / PPP:** 'PPP, HAS: tens of cm' / 'PPP ו-HAS: עשרות ס״מ'. **@אר / RTK:** 'RTK: 1 to 2 cm' / 'RTK: 1 עד 2 ס״מ'. Poster frame.
- `d4` (hold 0.5 s) «ואף אחת מהן לא מתקנת ריבוי נתיבים: הוא נוצר בקירות שליד המקלט.»
  - EN: "None of them fixes multipath: it's born in the walls beside the receiver."
  - **@ואף / None:** beside every rung a small bar stays lit. **@ריבוי / multipath:** it is labelled 'multipath' / 'ריבוי נתיבים'. **@בקירות / walls:** a wall beside the receiver reflects a ray: 'born in the walls' / 'נולד בקירות'.

**E · The systems flying in 2026**

- `T4` (silent, 0.6 s). Clear.
- `e1` «פועלות היום ארבע מערכות עולמיות, כולן במסלול בינוני.»
  - EN: "Four global systems fly today, all in medium orbits."
  - **@ארבע / Four:** four badges GPS, GLONASS, Galileo, BeiDou in the sim t4-systems colours (C.a, C.b, C.c, C.d). **@בינוני / medium:** the altitude ruler (ch04 kit: altRuler) with the MEO band lit, 'medium orbits' / 'מסלולים בינוניים'.
- `e2` «GPS האמריקאית ב-20,200 ק״מ, GLONASS הרוסית ב-19,100, Galileo האירופית בכ-23,200, ו-BeiDou הסינית בכ-21,500.»
  - EN: "GPS at twenty thousand two hundred kilometers, GLONASS at nineteen thousand one hundred, Galileo at about twenty-three thousand two hundred, and BeiDou at about twenty-one thousand five hundred."
  - On the ruler the GPS tick '20,200 km' is lit from the start of the row. **@גלונאס / GLONASS:** 'GLONASS: 19,100 km'. **@גלילאו / Galileo:** 'Galileo: 23,222 km'. **@וביידו / BeiDou:** 'BeiDou: 21,500 km'. (Units per language: 'km' / 'ק״מ'.)
- `e3` «ספר הקורס אומר 20 עד 30 אלף ק״מ ו-12 שעות. בפועל זמני המחזור הם מכ-11 ורבע עד כ-14 שעות, ורק GPS מקיפה בדיוק פעמיים ביממה כוכבית.»
  - EN: "The course book says twenty to thirty thousand kilometers and twelve hours. In fact, periods run from about eleven and a quarter to fourteen hours; only GPS circles exactly twice a sidereal day."
  - **@ספר / book:** book callout: 'The course book: 20,000 to 30,000 km, 12 hours' / 'ספר הקורס: 20 עד 30 אלף ק״מ, 12 שעות'. **@מכאחת / eleven:** four period bars in order, with the values of the chapter's table: 'GLONASS: about 11 h 15 min' / 'GLONASS: כ-11 שעות ורבע', 'GPS: 11 h 58 min' / 'GPS: 11 שעות ו-58 דקות', 'BeiDou: about 13 h' / 'BeiDou: כ-13 שעות', 'Galileo: about 14 h' / 'Galileo: כ-14 שעות'. **@פעמיים / twice:** the GPS bar lights: 'twice a sidereal day' / 'פעמיים ביממה כוכבית'.
- `e4` «ל-BeiDou יש גם לוויינים שנשארים מעל אסיה, ויש שתי מערכות אזוריות: QZSS של יפן ו-NavIC של הודו.»
  - EN: "BeiDou also has satellites that stay over Asia, and there are two regional systems: Japan's QZSS and India's NavIC."
  - **@אסיה / Asia:** world map: BeiDou's extra satellites over Asia (a fixed dot and a figure-eight track). **@קיו / QZSS:** Japan lights, 'QZSS'. **@ונאביק / NavIC:** India lights, 'NavIC'; tag 'regional' / 'אזוריות'.
- `e5` (hold 0.5 s) «מקלט רב-מערכתי, כמו כמעט כל טלפון חדש, רואה 20 עד 35 לוויינים במקום 5 עד 10, וגם ברחוב צר יש לו מספיק.»
  - EN: "A multi-GNSS receiver, like almost every new phone, sees twenty to thirty-five satellites instead of five to ten: enough even in a narrow street."
  - **@רב-מערכתי / multi-GNSS:** a sky plot fills with dots in the four system colours, 'multi-GNSS' / 'רב-מערכתי'. **@עשרים / twenty:** a counter '20 to 35' / '20 עד 35' beside a struck '5 to 10' / '5 עד 10'. **@ברחוב / street:** the narrow-street strip of topic 3: several dots are still inside it.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Clear.
- `f1` «שלושה דברים לקחת מהנושא. אחד: תחנת ייחוס מבטלת את השגיאות המשותפות, לא את המקומיות, והתיקון נחלש עם המרחק.»
  - EN: "Three things to take away. One: a reference station cancels the shared errors, not the local ones, and the fix weakens with distance."
  - takeaways. **@אחד / One:** item 1: the station mini. **@המשותפות / shared:** 'cancels the shared errors' / 'מבטלת את השגיאות המשותפות'. **@נחלש / weakens:** 'weakens with distance' / 'נחלש עם המרחק'.
- `f2` «שניים: הפאזה מודדת מילימטרים, אבל מספר הגלים השלמים לא ידוע. RTK פותר אותו בעזרת בסיס קרוב.»
  - EN: "Two: phase measures millimeters, but the number of whole waves is unknown. RTK solves it with a nearby base."
  - **@שניים / Two:** item 2: the wave chain mini. **@השלמים / whole:** 'whole waves: unknown' / 'גלים שלמים: לא ידוע'. **@אר / RTK:** 'RTK: a nearby base' / 'RTK: בסיס קרוב'.
- `f3` (hold 0.5 s) «שלושה: ארבע מערכות עולמיות ושתיים אזוריות. מקלט רב-מערכתי רואה עשרות לוויינים.»
  - EN: "Three: four global systems and two regional ones. A multi-system receiver sees dozens of satellites."
  - **@שלושה / Three:** item 3: four badges. **@אזוריות / regional:** two more, smaller: QZSS, NavIC. **@עשרות / dozens:** the full sky plot, 'dozens of satellites' / 'עשרות לוויינים'.
- `f4` (hold 1.6 s) «עד עכשיו המשדרים היו ידועים. בנושא האחרון נהפוך את הבעיה, ונחפש משדר שלא מודיע מתי שידר.»
  - EN: "So far the transmitters were known. In the last topic we turn the problem around, and look for a transmitter that doesn't say when it transmitted."
  - The takeaways dim. **@ידועים / known:** satellites with check marks, 'known transmitters' / 'משדרים ידועים'. **@נהפוך / around:** the drawn arrows flip, receivers now listening. **@משדר / transmitter:** a gold transmitter with a stopwatch and a question mark; nextUp('Topic 5' / 'נושא 5', 'Locating transmitters: TDOA and FDOA' / 'איכון משדרים: TDOA ו-FDOA').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch11_t5` · סיכום נושא 5: איכון משדרים

39 rows (32 narrated), 508 Hebrew `say` words (2,914 characters without niqqud); about 4:45 in English and 4:26 in Hebrew. 74 vocalized words. Poster: row `b1` at 0.9 (three receivers A, B and C on the map, the hyperbolas A-B (orange) and A-C (green) crossing at the gold transmitter).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6, a7, a8; B: b1, b2, b3, b4, b5, b6; C: c1, c2, c3, c4, c5, c6, c7; D: d1, d2, e1, e2, e3, e4; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline is followed in its order. The meta block plans 6 minutes for this video; the brief caps every video at 5:00, and the script runs about 4:26 in Hebrew and 4:45 in English. The video adds the course book difference (a hyperbola, not a parabola) and why one geostationary satellite cannot locate. Emitter location stays at the public textbook level of the chapter.

**S · Title**

- `S0` (silent, 1.0 s). topicTitle: kicker 'Chapter 11 · Topic 5 · Summary' / 'פרק 11 · נושא 5 · סיכום', title 'Locating transmitters' / 'איכון משדרים'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא החמישי: ואם המשדר לא מודיע מתי שידר, איך מוצאים אותו?»
  - EN: "A short summary of topic five: if a transmitter doesn't say when it transmitted, how do you find it?"
  - Subtitle 'A transmitter that does not say when' / 'משדר שלא אומר מתי', and a beacon sending rings with a stopwatch showing a question mark.

**A · The inverse problem: a time difference and a hyperbola**

- `a1` «משואת המצוקה של הסירה משדרת ב-406 מגה-הרץ. כאן המקלטים ידועים, והמשדר הוא הנעלם.»
  - EN: "The boat's beacon transmits at four hundred six megahertz. Here the receivers are known, and the transmitter is the unknown."
  - A flat map (sim t5-hyper look). **@משואת / beacon:** the boat's beacon sends rings, '406 MHz'. **@המקלטים / receivers:** receivers A (C.a) and B (C.b) with check marks, 'known' / 'ידועים'. **@הנעלם / unknown:** the beacon turns into a gold question mark, 'the unknown' / 'הנעלם'.
- `a2` «והוא לא מודיע מתי שידר, ולכן זמן הגעה אחד לא אומר כלום.»
  - EN: "And it doesn't say when it transmitted, so one arrival time tells nothing."
  - **@מתי / when:** chip 'transmitted when?' / 'מתי שידר?'. **@כלום / nothing:** at A a single arrival tick; a circle around A tries to draw and is struck: 'one arrival time: nothing' / 'זמן הגעה אחד: כלום'.
- `a3` «אבל שני מקלטים מתואמים, A ו-B, יכולים להשוות: הפרש זמני ההגעה הוא הפרש הדרכים חלקי מהירות האור. זה TDOA.»
  - EN: "But two synchronized receivers, A and B, can compare: the arrival-time difference is the path difference over the speed of light. That's TDOA."
  - **@שני / two:** the clocks of A and B (C.e) joined by a line, 'synchronized' / 'מסונכרנים'. **@הפרש / difference:** the formula 'Δt = (dB − dA) / c' with 'd: path length' / 'd: אורך הדרך'. **@טי / TDOA:** term 'TDOA: time difference of arrival' / 'TDOA: הפרש זמני הגעה'.
- `a4` «דוגמה: האות מגיע ל-B עשר מיקרו-שניות אחרי A. מיקרו-שנייה היא 300 מטר, כלומר הדרך ל-B ארוכה ב-3 ק״מ.»
  - EN: "Example: the signal reaches B ten microseconds after A. A microsecond is three hundred meters, so the path to B is three kilometers longer."
  - **@עשר / ten:** B's tick comes later: 'B: 10 μs after A' / 'B: 10 מיקרו-שניות אחרי A', with the chip 'a microsecond: 300 m' / 'מיקרו-שנייה: 300 מ׳'. **@בשלושה / three:** 'dB − dA = 3 km'.
- `a5` «כל הנקודות עם אותו הפרש יושבות על היפרבולה, שהמוקדים שלה הם שני המקלטים.»
  - EN: "All the points with that difference lie on a hyperbola, whose foci are the two receivers."
  - **@היפרבולה / hyperbola:** the hyperbola draws (C.you); a point slides along it with its two lines to A and B and the readout 'difference: 3 km' / 'הפרש: 3 ק״מ' staying fixed. **@שהמוקדים / foci:** A and B are labelled 'foci' / 'מוקדים'.
- `a6` «הפרש אפס נותן את האנך האמצעי, והפרש גדול מהדק את העקומה סביב המקלט הקרוב. במרחב: היפרבולואיד.»
  - EN: "Zero difference gives the perpendicular bisector; a larger one tightens the curve around the nearer receiver. In space: a hyperboloid."
  - **@אפס / Zero:** the difference falls to zero: the curve straightens into the perpendicular bisector, 'zero: perpendicular bisector' / 'אפס: האנך האמצעי'. **@גדול / larger:** the difference grows: the curve tightens around A. **@במרחב / space:** a 3D sketch: the curve spins into a hyperboloid sheet, 'in space: a hyperboloid' / 'במרחב: היפרבולואיד'.
- `a7` «ספר הקורס אומר: צורה הדומה לפרבולה. ליד הקודקוד הן דומות, אבל זרועות הפרבולה נעשות מקבילות, וההיפרבולה נפתחת בזווית.»
  - EN: "The course book says: a shape like a parabola. Near the tip they look alike, but a parabola's arms turn parallel, while a hyperbola opens at an angle."
  - Book callout. **@לפרבולה / parabola:** 'The course book: a shape like a parabola' / 'ספר הקורס: צורה כמו פרבולה'; a dashed parabola (C.d) is laid over the hyperbola. **@הקודקוד / tip:** near the tip the two overlap. **@מקבילות / parallel:** far out the parabola's arms turn parallel, tag 'parallel' / 'מקבילות'. **@בזווית / angle:** the hyperbola's arms follow two straight asymptotes with an angle arc, tag 'at an angle' / 'בזווית'.
- `a8` (hold 0.4 s) «ושימו לב: ב-GNSS הנעלם הנוסף היה שעון המקלט, וכאן רגע השידור.»
  - EN: "Note the parallel: in GNSS the extra unknown was the receiver's clock; here, the moment of transmission."
  - Two panels in reading order. **@ושימו / parallel:** 'GNSS: the extra unknown' / 'GNSS: הנעלם הנוסף'. **@שעון / clock:** the receiver clock (C.e). **@רגע / moment:** 'here: the moment of transmission' / 'כאן: רגע השידור', a stopwatch with a question mark.

**B · Three receivers and more**

- `T1` (silent, 0.6 s). Back to the map.
- `b1` «מקלט שלישי, C, נותן היפרבולה שנייה, והמשדר בחיתוך.»
  - EN: "A third receiver, C, gives a second hyperbola, and the transmitter is at the crossing."
  - The scene of sim t5-three. **@שלישי / third:** receiver C (C.c) appears. **@שנייה / second:** the second hyperbola, A-C, draws in C.c (the first, A-B, is now C.b). **@בחיתוך / crossing:** the gold transmitter at the crossing. Poster frame.
- `b2` «עם שגיאת תזמון כל היפרבולה היא פס. בתוך משולש המקלטים החיתוך קטן, ורחוק מחוצה לו הוא נמתח.»
  - EN: "With timing errors each hyperbola is a band. Inside the receivers' triangle the crossing is small; far outside, it stretches."
  - **@פס / band:** each hyperbola thickens into a band, 'timing error' / 'שגיאת תזמון'. **@בתוך / Inside:** the transmitter inside the triangle ABC: a small crossing patch (C.you). **@ורחוק / outside:** the transmitter moved far outside: the patch stretches long.
- `b3` «לפעמים הן נחתכות פעמיים, ומקלט רביעי או ידע מוקדם מכריע.»
  - EN: "Sometimes they cross twice, and a fourth receiver or prior knowledge decides."
  - **@פעמיים / twice:** a layout where the curves cross twice: two gold question marks. **@רביעי / fourth:** a fourth receiver (C.e) and a chip 'or prior knowledge' / 'או ידע מוקדם'; one point is struck.
- `b4` «ננו-שנייה היא 30 ס״מ, ושגיאה של 3 מיקרו-שניות במקום אחת מנפחת את האזור פי 9.»
  - EN: "A nanosecond is thirty centimeters, and three microseconds of error instead of one make the area nine times larger."
  - **@ננו-שנייה / nanosecond:** 'a nanosecond: 30 cm' / 'ננו-שנייה: 30 ס״מ'. **@שלוש / three:** an error readout moves from '1 μs' to '3 μs'; the bands widen three times. **@תשעה / nine:** the patch area readout '× 9' / 'פי 9'.
- `b5` «במישור צריך שלושה מקלטים, במרחב ארבעה, ועל פני הקרקע שלושה.»
  - EN: "Three receivers in a plane, four in space, three on the surface."
  - A three-line table (mirrored). **@במישור / plane:** 'in a plane: 3 receivers' / 'במישור: 3 מקלטים'. **@במרחב / space:** 'in space: 4' / 'במרחב: 4'. **@הקרקע / surface:** 'on the surface: 3' / 'על הקרקע: 3'.
- `b6` (hold 0.4 s) «זו מולטילטרציה, וכך מאתרים מטוסים בפיקוח טיסה, מתחנות קרקע.»
  - EN: "That's multilateration: air traffic control locates aircraft this way."
  - **@מולטילטרציה / multilateration:** term 'multilateration' / 'מולטילטרציה'. **@בפיקוח / air:** an airport map: ground stations around it, an aircraft dot located between them, 'air traffic control' / 'פיקוח טיסה'.

**C · Frequency difference: FDOA and Doppler**

- `T2` (silent, 0.6 s). A low satellite enters.
- `c1` «וגם לוויינים יכולים לקלוט, והם זזים מהר. דופלר: כשהמרחק מתקצר התדר עולה, וכשהוא מתארך, יורד.»
  - EN: "Satellites can receive too, and they move fast. Doppler: as the distance shrinks, the frequency rises; as it grows, it drops."
  - **@לוויינים / Satellites:** a low satellite (C.a) passes over the beacon along a dashed track. **@דופלר / Doppler:** wavefronts squeeze ahead of it; a frequency readout above rises, 'Doppler' / 'דופלר'. **@מתארך / grows:** after it passes, the readout falls.
- `c2` «במכ״ם היה גורם 2. כאן האות עובר פעם אחת, וההיסט הוא מהירות ההתקרבות חלקי אורך הגל.»
  - EN: "Radar had a factor of two. Here the signal goes once, and the shift is the closing speed over the wavelength."
  - **@במכם / Radar:** a small radar mini, '2v / λ', with a struck '× 2' tag: 'radar: there and back' / 'מכ״ם: הלוך ושוב'. **@פעם / once:** one-way: 'Δf = v / λ'. **@אורך / wavelength:** glosses 'v: closing speed' / 'v: מהירות ההתקרבות', 'λ: wavelength' / 'λ: אורך הגל'.
- `c3` «דוגמה: ב-406 מגה-הרץ אורך הגל 74 ס״מ, ולוויין נמוך שמתקרב בעד 7.4 ק״מ בשנייה נותן היסט של כ-10 קילו-הרץ.»
  - EN: "Example: at four hundred six megahertz the wavelength is seventy-four centimeters; a low satellite closing at seven point four kilometers a second gives about ten kilohertz."
  - **@שבעים / seventy-four:** '406 MHz: λ = 74 cm' / '406 MHz: λ = 74 ס״מ'. **@שבע / seven:** 'v = 7.4 km/s'. **@כעשרה / ten:** 'Δf ≈ 7,400 / 0.74 ≈ 10 kHz' / 'כ-10 קילו-הרץ'.
- `c4` «ההיסט חיובי בהתקרבות, אפס בגישה הקרובה ושלילי אחריה. רגע האפס נותן את המקום לאורך העקבה, והשיפוע את המרחק ממנה.»
  - EN: "The shift is positive on approach, zero at closest approach, then negative. The zero moment gives the place along the track, the slope the distance from it."
  - The Doppler curve of sim t5-pass under the map: time across, shift up. **@חיובי / positive:** the curve high and positive. **@אפס / zero:** it crosses zero at a vertical marker, 'closest approach' / 'הגישה הקרובה', which drops a tick on the track: 'place along the track' / 'המקום לאורך העקבה'. **@ושלילי / negative:** then negative. **@והשיפוע / slope:** a tangent at the zero, 'slope: distance from the track' / 'השיפוע: המרחק מהעקבה'.
- `c5` (hold 0.4 s) «אבל משואה באותו מרחק בצד השני נותנת אותה עקומה: תמונת ראי. מעבר נוסף מכריע.»
  - EN: "But a beacon equally far on the other side gives the same curve: a mirror image. Another pass decides."
  - **@ראי / mirror:** a ghost beacon at the same distance on the other side of the track; its curve is drawn on top of the first, identical: 'a mirror image' / 'תמונת ראי'. **@מעבר / pass:** a second pass on another track; the ghost is struck.
- `c6` «עם שני לוויינים נעים, הפרש התדרים שהם שומעים, FDOA, נותן עוד עקומה.»
  - EN: "With two moving satellites, the frequency difference they hear, FDOA, gives another curve."
  - The scene of sim t5-fdoa. **@שני / two:** two moving satellites R1 (C.a) and R2 (C.b) with velocity arrows. **@אף / FDOA:** term 'FDOA: frequency difference of arrival' / 'FDOA: הפרש תדרי הגעה'. **@עקומה / curve:** the FDOA curve draws (C.c).
- `c7` (hold 0.4 s) «מאותו זוג מקבלים הפרש זמנים והפרש תדרים, ושתי העקומות נחתכות במשדר. כך גם מאתרים הפרעות ללווייני תקשורת.»
  - EN: "One pair gives a time and a frequency difference, and the two curves cross at the transmitter. That's also how interference to communication satellites is found."
  - **@זוג / pair:** the same pair also gives a time difference: the hyperbola (C.d). **@נחתכות / cross:** the two curves cross at the gold transmitter. **@הפרעות / interference:** a geostationary communication satellite and its neighbour hear one ground transmitter; the same two curves find it: 'interference to communication satellites' / 'הפרעות ללווייני תקשורת'.

**D · How many satellites are needed**

- `T3` (silent, 0.6 s). Clear.
- `d1` «בקיצור: הפרשי זמנים, שלושה או ארבעה מקלטים. זמן ותדר: שני לוויינים נעים. דופלר: לוויין נמוך אחד.»
  - EN: "In short: time differences, three or four receivers. Time and frequency: two moving satellites. Doppler: one low satellite."
  - A three-line table (mirrored). **@שלושה / three:** 'time differences: 3 or 4 receivers' / 'הפרשי זמנים: 3 או 4 מקלטים'. **@שני / two:** 'time and frequency: 2 moving satellites' / 'זמן ותדר: 2 לוויינים נעים'. **@אחד / one:** 'Doppler: 1 low satellite' / 'דופלר: לוויין נמוך אחד'.
- `d2` (hold 0.4 s) «ולוויין גאוסטציונרי אחד לא מאתר: הוא כמעט לא זז, ולבד אין לו הפרש זמנים. הוא רק מעביר את ההתרעה, אלא אם המשואה משדרת את מיקומה.»
  - EN: "One geostationary satellite can't locate: it barely moves, and alone it has no time difference. It only relays the alert, unless the beacon sends its own position."
  - **@גאוסטציונרי / geostationary:** a geostationary satellite high above the beacon, '35,786 km' / '35,786 ק״מ'. **@זז / moves:** a flat frequency line under it: 'barely moves: no Doppler' / 'כמעט לא זז: אין דופלר'. **@מעביר / relays:** an arrow passes the alert to a ground station, 'relays the alert' / 'מעביר את ההתרעה'. **@מיקומה / position:** a GNSS chip lights in the beacon and a pin rides on its signal: 'unless the beacon sends its position' / 'אלא אם המשואה משדרת את מיקומה'.

**E · Civil uses, and the answer to the question**

- `T4` (silent, 0.6 s). Clear.
- `e1` «השימוש החשוב ביותר הוא חיפוש והצלה. Cospas-Sarsat, מערכת בינלאומית מאז 1982, מאתרת משואות מצוקה, ועשרות אלפי אנשים חולצו בזכותה.»
  - EN: "The key use is search and rescue. Cospas-Sarsat, international since nineteen eighty-two, locates distress beacons, and tens of thousands have been rescued."
  - **@והצלה / rescue:** the boat at sea, its beacon flashing. **@קוספס / Cospas-Sarsat:** a name card 'Cospas-Sarsat, since 1982' / 'Cospas-Sarsat, מאז 1982'. **@ועשרות / tens:** a counter 'tens of thousands rescued' / 'עשרות אלפי ניצולים'.
- `e2` «הדור החדש שלה, MEOSAR, שם ממסרי חיפוש והצלה על לווייני הניווט עצמם: GPS, Galileo, GLONASS ו-BeiDou.»
  - EN: "Its new generation, MEOSAR, puts rescue repeaters on the navigation satellites: GPS, Galileo, GLONASS and BeiDou."
  - **@מיאוסאר / MEOSAR:** term 'MEOSAR' over a globe with medium orbits. **@הניווט / navigation:** four badges, GPS, Galileo, GLONASS, BeiDou, each with a small repeater glyph.
- `e3` «המשואה משדרת התפרצות של כחצי שנייה כל כ-50 שניות. כשהיא נקלטת דרך שלושה לוויינים או יותר, תחנות קרקע מאתרות אותה בתוך דקות, בדיוק של קילומטרים.»
  - EN: "The beacon sends a half-second burst about every fifty seconds. Heard through three satellites or more, it's located by ground stations within minutes, to a few kilometers."
  - **@התפרצות / burst:** a time line under the beacon: short bursts 'half a second' / 'חצי שנייה', spaced 'about 50 s' / 'כ-50 שניות'. **@שלושה / three:** three satellites relay one burst to a ground station; two hyperbolas cross at the beacon. **@דקות / minutes:** a stopwatch 'minutes' / 'דקות' and a ring 'a few km' / 'קילומטרים בודדים'.
- `e4` (hold 0.5 s) «והתשובה לשאלת הפרק: ניווט ואיכון משדרים הם אותה משוואה, משני הצדדים. והסירה שלנו משתמשת בשתיהן.»
  - EN: "The chapter's answer: navigation and locating a transmitter are one equation, seen from two sides. Our boat uses both."
  - **@והתשובה / answer:** chip 'the chapter's answer' / 'התשובה של הפרק'. **@משוואה / equation:** 'ρ = c · Δt' in the middle, 'navigation' / 'ניווט' on one side and 'locating' / 'איכון' on the other (mirrored order). **@והסירה / boat:** the boat with its receiver and its beacon: both sides light.

**F · Three things to take away; the chapter summary**

- `T5` (silent, 0.6 s). Clear.
- `f1` «שלושה דברים לקחת מהנושא. אחד: איכון משדר מודד הפרשי זמני הגעה, וכל זוג מקלטים משאיר היפרבולה, לא פרבולה.»
  - EN: "Three things to take away. One: locating a transmitter measures time differences, and each pair of receivers leaves a hyperbola, not a parabola."
  - takeaways. **@אחד / One:** item 1: two receivers and the hyperbola mini. **@היפרבולה / hyperbola:** 'a hyperbola, not a parabola' / 'היפרבולה, לא פרבולה'.
- `f2` «שניים: שלושה מקלטים במישור, ארבעה במרחב, והדיוק תלוי בגאומטריה ובתזמון.»
  - EN: "Two: three receivers in a plane, four in space, and the accuracy depends on geometry and timing."
  - **@שניים / Two:** item 2: the table mini '3 in a plane, 4 in space' / '3 במישור, 4 במרחב'. **@בגאומטריה / geometry:** 'geometry and timing' / 'גאומטריה ותזמון'.
- `f3` (hold 0.5 s) «שלושה: מקלטים נעים מוסיפים דופלר והפרש תדרים.»
  - EN: "Three: moving receivers add Doppler and frequency differences."
  - **@שלושה / Three:** item 3. **@דופלר / Doppler:** the Doppler curve mini. **@תדרים / frequency:** the FDOA mini.
- `f4` (hold 1.6 s) «זה היה הנושא האחרון. בסיכום נחבר הכול, על סירת הדיג: איך היא יודעת איפה היא, ואיך מוצאים אותה.»
  - EN: "That was the last topic. The summary ties it all together on the fishing boat: how it knows where it is, and how it's found."
  - The takeaways dim. **@האחרון / last:** chip 'topic 5 of 5' / 'נושא 5 מתוך 5'. **@סירת / boat:** the boat at sea. **@מוצאים / found:** a ring around it closes to a point; nextUp('Chapter summary' / 'סיכום הפרק', 'The same equation, both ways' / 'אותה משוואה, בשני כיוונים').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch11_summary` · סיכום הפרק: אותה משוואה, בשני כיוונים

30 rows (23 narrated), 361 Hebrew `say` words (2,093 characters without niqqud); about 3:43 in English and 3:12 in Hebrew. 39 vocalized words. Poster: row `d4` at 0.9 ("ρ = c · Δt" in the middle; on one side a receiver listening to four satellites ("navigation"), on the other three satellites listening to a beacon ("locating")).

Takes (the same in both languages): A: s1, a1, a2, a3, b1, b2, b3; B: c1, c2, c3, d1, d2, d3, d4; C: e1, e2, e3, e4; D: f1, f2, f3, f4, f5.

Outline in `data/00-meta.json`: The meta outline is followed in its order; the video then works through the chapter's own product (the boat 300 km from shore with a GNSS receiver and a 406 MHz beacon, content/summary.html) and names the simplifications the chapter made.

**S · Title: the chapter's question**

- `S0` (silent, 1.2 s). topicTitle: kicker 'Chapter 11 · Summary' / 'פרק 11 · סיכום', title 'The same equation, both ways' / 'אותה משוואה, בשני כיוונים'.
- `s1` (hold 0.3 s) «סיכום הפרק: איך לוויין אומר לך איפה אתה, ואיך מגלים איפה מי שמשדר?»
  - EN: "The chapter summary: how does a satellite tell you where you are, and how do you find someone who transmits?"
  - Two halves in reading order. **@לוויין / satellite:** the first: satellites above a phone, 'Where am I?' / 'איפה אני?'. **@שמשדר / transmits:** the second: a beacon sending rings up to satellites, 'Where is it?' / 'איפה הוא?'.

**A · Time is distance; who knows what; the chain**

- `a1` «שתי התשובות נשענות על עובדה אחת: אות רדיו נע במהירות האור, ולכן זמן הוא מרחק. מיקרו-שנייה היא 300 מטר.»
  - EN: "Both answers rest on one fact: a radio signal travels at the speed of light, so time is distance. A microsecond is three hundred meters."
  - **@האור / light:** a wavefront runs along a ruler, 'speed of light' / 'מהירות האור'. **@מרחק / distance:** 'time is distance' / 'זמן הוא מרחק'. **@מיקרו-שנייה / microsecond:** 'a microsecond: 300 m' / 'מיקרו-שנייה: 300 מ׳'.
- `a2` «כל השאר הוא שאלה של מי יודע מה.»
  - EN: "Everything else is a question of who knows what."
  - **@מי / who:** a two-column table (mirrored): 'who knows what' / 'מי יודע מה', columns 'navigation' / 'ניווט' and 'locating' / 'איכון', empty for now.
- `a3` (hold 0.4 s) «חמישה נושאים, שרשרת אחת: מרחק מזמן, לוויין רביעי בשביל השעון, השגיאות בדרך, התיקונים, והבעיה ההפוכה.»
  - EN: "Five topics, one chain: distance from time, a fourth satellite for the clock, the errors on the way, the corrections, and the problem turned around."
  - A chain of five links in reading order (kit: chainLinks), one per cue, each with the topic number: **@מרחק / distance:** 'distance from time' / 'מרחק מזמן'; **@רביעי / fourth:** 'a fourth satellite' / 'לוויין רביעי'; **@השגיאות / errors:** 'errors on the way' / 'שגיאות בדרך'; **@התיקונים / corrections:** 'corrections' / 'תיקונים'; **@ההפוכה / around:** 'the problem turned around' / 'הבעיה ההפוכה'.

**B · Navigation: listening, four satellites, clocks**

- `T1` (silent, 0.6 s). The chain shrinks to a strip at the top; link 1 and 2 stay lit.
- `b1` «בניווט הלוויינים יודעים איפה הם ומה השעה, ומשדרים את שניהם. המקלט רק מקשיב, ומכל לוויין מקבל מרחק: כדור של מקומות אפשריים.»
  - EN: "In navigation, the satellites know where they are and what time it is, and broadcast both. The receiver only listens, and each satellite gives it a distance: a sphere of possible places."
  - The table's first column fills. **@ומשדרים / broadcast:** satellites send rings tagged 'time + position' / 'שעה + מקום'. **@מקשיב / listens:** the receiver (C.you) with an ear, 'only listens' / 'רק מקשיב'. **@כדור / sphere:** one satellite's ring opens into a sphere, 'a sphere of places' / 'כדור של מקומות'.
- `b2` «השעון של המקלט טועה, ומוסיף את אותו מרחק לכל המדידות. הלוויין הרביעי פותר את זה: ארבעה לוויינים, לא שלושה.»
  - EN: "The receiver's clock is wrong, and adds the same distance to every measurement. A fourth satellite solves it: four satellites, not three."
  - **@השעון / clock:** the receiver's clock (C.e) is wrong: all spheres grow by the same rim. **@הרביעי / fourth:** a fourth satellite (C.e) arrives and the spheres meet at one point. **@שלושה / three:** '4, not 3' / '4, לא 3'.
- `b3` (hold 0.4 s) «שעוני הלוויינים אטומיים, ומתוקנים אפילו ליחסות: 38 מיקרו-שניות ביום. ואחרי הפתרון גם המקלט יודע את השעה, בדיוק של כמאה ננו-שניות.»
  - EN: "The satellites' clocks are atomic, and corrected even for relativity: thirty-eight microseconds a day. And once solved, the receiver itself knows the time to about a hundred nanoseconds."
  - **@אטומיים / atomic:** an atomic clock in a satellite. **@שלושים / thirty-eight:** 'ahead 38 μs a day, corrected' / 'מקדים 38 מיקרו-שניות ביום, מתוקן'. **@כמאה / hundred:** the receiver as a clock, 'about 100 ns' / 'כ-100 ננו-שניות'.

**C · Errors, corrections and systems**

- `T2` (silent, 0.6 s). Links 3 and 4 light on the strip.
- `c1` «המטרים באים מהיונוספרה, מהטרופוספרה, מההחזרים ומהרעש. והגאומטריה מכפילה את שגיאת הטווח ב-DOP.»
  - EN: "The meters come from the ionosphere, the troposphere, reflections and noise. And geometry multiplies the range error by DOP."
  - **@מהיונוספרה / ionosphere:** the error stack: ionosphere and troposphere bars. **@מההחזרים / reflections:** multipath and noise bars. **@בדופ / DOP:** 'error ≈ DOP × range error' / 'שגיאה ≈ DOP × שגיאת טווח' with the spread and bunched sky plot minis.
- `c2` «תחנת ייחוס מבטלת את מה שמשותף, SBAS עושה זאת ליבשת, עד 3 מטרים, ו-RTK מודד את הגל הנושא עצמו ומגיע לסנטימטר או שניים.»
  - EN: "A reference station cancels what's shared. SBAS does it for a continent, to within three meters. RTK measures the carrier wave itself, and reaches a centimeter or two."
  - The accuracy ladder of topic 4. **@ייחוס / reference:** a reference station (C.c) cancels the shared bars. **@אס-באס / SBAS:** the rung 'SBAS: 3 m' / 'SBAS: 3 מ׳' over a continent. **@ואר / RTK:** the rung 'RTK: 1 to 2 cm' / 'RTK: 1 עד 2 ס״מ' with the carrier wave.
- `c3` (hold 0.4 s) «וארבע מערכות עולמיות, GPS, GLONASS, Galileo ו-BeiDou, ממלאות את השמיים.»
  - EN: "And four global systems, GPS, GLONASS, Galileo and BeiDou, fill the sky."
  - **@וארבע / four:** four badges on the altitude ruler, GPS, GLONASS, Galileo, BeiDou. **@השמיים / sky:** a sky plot filling with dots in their four colours.

**D · The problem turned around**

- `T3` (silent, 0.6 s). Link 5 lights on the strip.
- `d1` «ואז הפכנו את הבעיה. כשהמשדר לא ידוע ולא מודיע מתי שידר, מודדים הפרשים.»
  - EN: "Then we turned the problem around. When the transmitter is unknown and doesn't say when it transmitted, you measure differences."
  - The table's second column fills. **@הפכנו / around:** the drawn arrows flip: receivers A, B, C known, the transmitter a gold question mark. **@הפרשים / differences:** 'differences' / 'הפרשים'.
- `d2` «הפרש זמני הגעה משאיר היפרבולה, ומקלטים נעים מוסיפים הפרש תדרים.»
  - EN: "A time difference of arrival leaves a hyperbola, and moving receivers add a frequency difference."
  - **@היפרבולה / hyperbola:** the TDOA hyperbola between A and B. **@תדרים / frequency:** the FDOA curve of two moving satellites crosses it at the transmitter.
- `d3` «כך Cospas-Sarsat מוצאת משואות מצוקה, דרך ממסרים שעל אותם לווייני ניווט.»
  - EN: "That's how Cospas-Sarsat finds distress beacons, through repeaters on the very same navigation satellites."
  - **@קוספס / Cospas-Sarsat:** name card 'Cospas-Sarsat'. **@ממסרים / repeaters:** navigation satellites with repeater glyphs relay a burst to a ground station.
- `d4` (hold 0.5 s) «ניווט ואיכון הם אותה משוואה, פעם מצד המקלט ופעם מצד המשדר.»
  - EN: "Navigation and locating are the same equation: once from the receiver's side, once from the transmitter's."
  - **@אותה / same:** 'ρ = c · Δt' in the middle, 'the same equation' / 'אותה משוואה'. **@המקלט / receiver's:** on one side the receiver listening to four satellites, 'navigation' / 'ניווט'. **@המשדר / transmitter's:** on the other the satellites listening to the beacon, 'locating' / 'איכון'. Poster frame.

**E · Back to the boat**

- `T4` (silent, 0.6 s). Cut to the map of the boat.
- `e1` «נחזור לסירה: 300 ק״מ מהחוף, עם מקלט GNSS ומשואת מצוקה ב-406 מגה-הרץ.»
  - EN: "Back to the boat: three hundred kilometers from shore, with a GNSS receiver and a distress beacon at four hundred six megahertz."
  - A map, the coast on one side (not mirrored). **@שלוש / three:** the boat with a bracket to the coast, '300 km' / '300 ק״מ'. **@מקלט / receiver:** a GNSS receiver chip on board. **@ומשואת / beacon:** a beacon, '406 MHz'.
- `e2` «המקלט שלה לא משדר כלום. הוא מקשיב לארבעה לוויינים לפחות, ובים פתוח יודע את מקומו בדיוק של כמה מטרים.»
  - EN: "Its receiver transmits nothing. It listens to at least four satellites, and in open sea knows its place to a few meters."
  - **@כלום / nothing:** an outgoing arrow from the receiver, struck: 'transmits nothing' / 'לא משדר כלום'. **@לארבעה / four:** four satellites send rings to it. **@כמה / few:** a ring around the boat, 'a few meters' / 'כמה מטרים'.
- `e3` «למשואה אין רגע שידור ידוע. ההתפרצות שלה, שנקלטת דרך שלושה לוויינים או יותר, מאותרת מהפרשי זמנים ותדרים, בתוך דקות, בדיוק של קילומטרים.»
  - EN: "The beacon has no known moment of transmission. Its burst, heard through three satellites or more, is located from time and frequency differences, within minutes, to a few kilometers."
  - **@רגע / moment:** the beacon's burst with a stopwatch showing a question mark, 'no known moment' / 'אין רגע ידוע'. **@שלושה / three:** three MEOSAR satellites relay it to a ground station; the curves cross at the boat. **@דקות / minutes:** a stopwatch 'minutes' / 'דקות' and a ring 'a few km' / 'קילומטרים בודדים'.
- `e4` (hold 0.5 s) «ולוויין גאוסטציונרי אחד ששומע אותה לא מאתר אותה: הוא כמעט לא זז, אז כמעט אין דופלר, ואין לו מקלט שני.»
  - EN: "And one geostationary satellite that hears it can't locate it: it barely moves, so there's almost no Doppler, and it has no second receiver."
  - **@גאוסטציונרי / geostationary:** a geostationary satellite high above hears the burst. **@דופלר / Doppler:** a flat frequency line, 'almost no Doppler' / 'כמעט אין דופלר'. **@שני / second:** a second receiver drawn dashed and struck, 'no second receiver' / 'אין מקלט שני'.

**F · Three things to take away; the next chapter**

- `T5` (silent, 0.6 s). Clear.
- `f1` «שלושה דברים לקחת מהפרק. אחד: זמן הוא מרחק, ומקלט שרק מקשיב צריך ארבעה לוויינים, שלושה למקום ואחד לשעון.»
  - EN: "Three things to take away from the chapter. One: time is distance, and a receiver that only listens needs four satellites: three for its place, one for its clock."
  - takeaways. **@אחד / One:** item 1: the ruler mini 'time is distance' / 'זמן הוא מרחק'. **@ארבעה / four:** four satellites, three plus one violet.
- `f2` «שניים: השגיאות באות מהדרך ומהגאומטריה, ותיקונים מתחנות קרובות או מרשת עולמית מורידים ממטרים לסנטימטרים.»
  - EN: "Two: errors come from the path and from geometry, and corrections from nearby or global stations take meters down to centimeters."
  - **@שניים / Two:** item 2: the error stack mini. **@ותיקונים / corrections:** the accuracy ladder mini, 'meters to centimeters' / 'ממטרים לסנטימטרים'.
- `f3` (hold 0.5 s) «שלושה: כדי למצוא משדר מודדים הפרשים, של זמנים ושל תדרים. היפרבולה, לא פרבולה.»
  - EN: "Three: to find a transmitter, you measure differences, of time and of frequency. A hyperbola, not a parabola."
  - **@שלושה / Three:** item 3: the difference bars. **@היפרבולה / hyperbola:** 'a hyperbola, not a parabola' / 'היפרבולה, לא פרבולה'.
- `f4` «הפרק פישט הרבה: רוב ההדמיות במישור, הקונסטלציות אחידות, ותקציב השגיאות מייצג, לא מדידה.»
  - EN: "The chapter simplified a lot: most simulations are flat, the constellations are ideal, and the error budget is representative, not measured."
  - The takeaways dim; a muted card 'what the chapter simplified' / 'מה הפרק פישט'. **@פישט / simplified:** line 1 'most simulations are flat' / 'רוב ההדמיות במישור'. **@הקונסטלציות / constellations:** line 2 'ideal constellations' / 'קונסטלציות אחידות'. **@ותקציב / budget:** line 3 'a representative error budget' / 'תקציב שגיאות מייצג'.
- `f5` (hold 1.6 s) «בפרק הבא: איך תמונה הופכת למספרים, ואיך מקטינים אותה בלי לאבד אותה.»
  - EN: "Next chapter: how an image becomes numbers, and how to shrink it without losing it."
  - **@תמונה / image:** a small picture breaks into a grid of pixels, each with its number. **@מקטינים / shrink:** the grid shrinks into a smaller block; nextUp('Chapter 12' / 'פרק 12', 'Image processing and compression' / 'עיבוד תמונה ודחיסה').
- `END` (silent, 0.8 s). Hold, then fade.

## Pronunciation list for a test recording

Before the Hebrew narration is recorded, one short test recording should check the words that carry niqqud in `say`
(the voice reads unvocalized Hebrew and guesses; the speech-to-text check cannot hear a homograph). 122 forms in the
seven videos, each listed once with the rows where it appears (the full list per video is `MARKED` in each module).

| Word as sent (`say`) | Reading | Why | Rows |
|---|---|---|---|
| מַשּׂוּאַת | masu'at | homograph and rare word: masu'at (beacon of; construct) vs mashu'at / mesu'at | opening a1, t5 a1 |
| בַּמַּשּׂוּאָה | ba-masu'a | homograph and rare word: masu'a (a beacon) vs mashu'a | opening a4 |
| מַקְלֵט | maklet | homograph: maklet (a receiver) vs miklat (a shelter) | opening a4, opening b1, opening b2, opening e1 and 13 more |
| הַמַּשּׂוּאָה | ha-masu'a | homograph and rare word: masu'a (a beacon) vs mashu'a | opening b1, opening b4, t5 d2, t5 e3 |
| שֶׁמְּשַׁדְּרִים | she-meshadrim | homograph: meshadrim (transmit; verb) vs mashdrim (transmitters) | opening b2 |
| מְשַׁדֶּרֶת | meshaderet | homograph: meshaderet (transmits; verb) vs mashderet | opening b4, t4 a4, t4 d2, t5 a1 and 2 more |
| אַחֵר | acher | homograph: acher (other) vs achar (after) | opening b5 |
| הַמַּקְלֵט | ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | opening d3, t1 c2, t1 d1, t1 e5 and 17 more |
| מְשַׁדֵּר | meshader | homograph: meshader (transmits; verb) vs mashder (a transmitter) | opening d5, t1 b1, t1 b7, t1 b9 and 5 more |
| הַמַּשְׁדֵּר | ha-mashder | homograph: mashder (a transmitter; noun) vs meshader (transmits) | opening d6, t5 s1, summary d4 |
| שִׁדֵּר | shider | homograph: shider (transmitted) vs shedar | opening d6, t4 f4, t5 s1, t5 a2 and 1 more |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | opening d6 |
| מַקְלְטִים | makletim | homograph: makletim (receivers) vs miklatim (shelters) | opening e2, t5 a3, t5 b5, t5 d1 and 3 more |
| מַשְׁדֵּר | mashder | homograph: mashder (a transmitter; noun) vs meshader (transmits) | opening e2, t4 f4, t5 f1, summary f3 |
| בֵּינַיִים | benayim | rare form: benayim (medium, in-between) | opening e3 |
| אֶן | en | letter name in an acronym (GNSS): en, not an / in | t1 a1, t1 b9, t1 e3, t5 a8 and 1 more |
| אֶס | es | letter name in an acronym (GNSS): es, not as | t1 a1, t1 b9, t1 e3, t4 d2 and 4 more |
| אֵיי | ey | letter name (A): ey, not iyey (islands of) | t1 a2, t4 d2, t4 d3, t5 a3 and 2 more |
| מַעְגָּל | ma'gal | homograph: ma'gal (a circle) vs me'agel (rounds off) | t1 a3, t1 c1, t1 e1, t2 a5 |
| גֵּאוֹמֶטְרִי | ge'ometri | technical loanword (geometric) | t1 a3 |
| טְרִילָטֶרַצְיָה | trilateratsya | technical loanword (trilateration) | t1 a4 |
| הַגֵּאוֹמֶטְרְיָה | ha-ge'ometrya | technical loanword (geometry) | t1 a5, t3 d1, t3 d4 |
| רוֹ | ro | Greek letter name: ro (rho), not ru | t1 b3 |
| וְהַמַּקְלֵט | ve-ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | t1 b7, t1 e3, t3 c2, t3 d2 and 1 more |
| לְמִסְפַּר | le-mispar | homograph: le-mispar (to the number of) vs le-mesaper (to a narrator) | t1 b8 |
| סֵפֶר | sefer | homograph: sefer (a book) vs sapar (a barber) / sfar | t1 b9, t2 b3, t4 e3, t5 a7 |
| מַכָּם | makam | acronym read as a word: makam (radar); written מכ״ם in the caption | t1 b9, t1 b10 |
| שְׁנֵי | shne | homograph: shne (two of; construct) vs shani | t1 b10, t1 c2, t2 b2, t5 a3 and 3 more |
| וּבַמַּקְלֵט | u-va-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | t1 b10 |
| בְּמַעְגָּל | be-ma'gal | homograph: ma'gal (a circle) vs me'agel (rounds off) | t1 c2 |
| אֶפֶמֶרִיס | efemeris | technical loanword (ephemeris) | t1 d2 |
| מִקְטָעִים | miktaim | technical term: miktaim (segments) | t1 d4 |
| מִקְטַע | mikta | technical term: mikta (segment of; construct) | t1 d4, t1 d5 |
| וּמִקְטַע | u-mikta | technical term: mikta (segment of; construct) | t1 d5, t2 d2 |
| הַמַּקְלְטִים | ha-makletim | homograph: makletim (receivers) vs miklatim (shelters) | t1 d5, t5 a1, t5 a5, t5 b2 |
| בְּגוֹבַהּ | be-gova | homograph: be-gova (at an altitude of) vs gove (collects) | t1 d6, t2 d4 |
| מְשַׁדְּרִים | meshadrim | homograph: meshadrim (transmit; verb) vs mashdrim (transmitters) | t1 e3 |
| הֵיסֵט | heset | technical term: heset (bias, offset), not hisat / hesit | t1 e5, t2 a4, t2 a7, t5 c3 |
| פְּסֵאוּדוֹ-טווח | pse'udo-tvach | technical loanword (pseudo-range); the second half is left unpointed, as טווח in ch05 | t2 a4, t2 a7, t2 f1 |
| הַמַּעְגָּלִים | ha-ma'galim | homograph: ma'galim (circles) vs me'aglim (round off) | t2 a5 |
| הַהֵיסֵט | ha-heset | technical term: heset (bias, offset), not hisat / hesit | t2 a6, t2 a8, t5 c4 |
| מַשְׁדְּרִים | mashdrim | homograph: mashdrim (transmitters; noun) vs meshadrim (transmit) | t2 b2, t5 e4 |
| הַגּוֹבַהּ | ha-gova | homograph: gova (altitude) vs gove (collects, collector) | t2 b4 |
| וּמְתַקֵּן | u-metaken | homograph: metaken (corrects) vs mitkan (a facility) | t2 c1, t2 c2 |
| הַפְּסֵאוּדוֹ-טווחים | ha-pse'udo-tvachim | technical loanword (pseudo-ranges); the second half is left unpointed | t2 c2 |
| צֶזְיוּם | tsezyum | technical loanword (caesium) | t2 d1 |
| רוּבִּידְיוּם | rubidyum | technical loanword (rubidium) | t2 d1 |
| וּבְגוֹבַהּ | u-ve-gova | homograph: gova (altitude) vs gove (collects, collector) | t2 d6 |
| הַיּוֹנוֹסְפֵרָה | ha-yonosfera | technical loanword (ionosphere) | t3 a3, t3 f1, t3 f2, t4 b1 |
| בְּמַקְלֵט | be-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | t3 a3, t3 f1 |
| הַטְּרוֹפּוֹסְפֵרָה | ha-troposfera | technical loanword (troposphere) | t3 a4 |
| בָּאַטְמוֹסְפֵרָה | ba-atmosfera | loanword (atmosphere) | t3 a5 |
| יוֹנוֹסְפֵרָה | yonosfera | technical loanword (ionosphere) | t3 a7, t3 b4 |
| לַיּוֹנוֹסְפֵרָה | la-yonosfera | technical loanword (ionosphere) | t3 b1, t4 a6 |
| אֶל | el | letter name (L, in L1 and L5): el, not al | t3 b2, t4 c2 |
| בִּשְׁנֵי | bi-shne | homograph: bi-shne (in two of) vs be-shani | t3 b4 |
| כְּשֶׁהַמַּקְלֵט | ke-she-ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | t3 c4 |
| לְמִסְפָּר | le-mispar | homograph: le-mispar (into a number) vs le-mesaper | t3 e1 |
| דּוֹפּ | dop | acronym read as a word: DOP (dop) | t3 e1, t3 e2, t3 e3, t3 e4 and 1 more |
| אֵייץ׳ | eych | letter name (H in HDOP): eych | t3 e2, t3 e3, t3 e4, t4 d2 |
| וִי | vi | letter name (V in VDOP): vi | t3 e2 |
| וּפִּי | u-pi | letter name with a prefix (P in PDOP): u-pi, not ufi | t3 e2 |
| וְהַגּוֹבַהּ | ve-ha-gova | homograph: gova (altitude) vs gove (collects, collector) | t3 e5 |
| בַּיּוֹנוֹסְפֵרָה | ba-yonosfera | technical loanword (ionosphere) | t3 f1 |
| וּבַטְּרוֹפּוֹסְפֵרָה | u-va-troposfera | technical loanword (troposphere) | t3 f1 |
| וּמַקְלֵט | u-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | t4 a4, t4 d1, t5 b3, summary f1 |
| דִּיפֶרֶנְצְיָאלִי | diferentsyali | technical loanword (differential) | t4 a4 |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'ostatsyonari | technical loanword (geostationary) | t4 b2, t5 d2, summary e4 |
| שֶׁמַּקְלֵט | she-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | t4 b2 |
| אֶס-בָּאס | es-bas | acronym read as a word: SBAS (es-bas) | t4 b2, t4 d3, summary c2 |
| וָואס | vas | acronym read as a word: WAAS (vas) | t4 b3 |
| אֶגְנוֹס | egnos | acronym read as a word: EGNOS (egnos) | t4 b3 |
| בַּגּוֹבַהּ | ba-gova | homograph: gova (altitude) vs gove (collects, collector) | t4 b3 |
| גָּלִילֵאוֹ | galile'o | proper name (Galileo): galile'o, not galil | t4 d2, t4 e2, t5 e2, summary c3 |
| ואֵייץ׳ | ve-eych | letter name with a prefix (H in HAS): ve-eych | t4 d3 |
| גְּלוֹנָאס | glonas | acronym read as a word: GLONASS (glonas) | t4 e2, t5 e2, summary c3 |
| וּבֵּייְדוֹ | u-beydo | proper name (BeiDou): beydo | t4 e2, t5 e2, summary c3 |
| לְבֵּייְדוֹ | le-beydo | proper name (BeiDou): beydo | t4 e4 |
| קְיוּ | kyu | letter name (Q in QZSS): kyu | t4 e4 |
| זֶד | zed | letter name (Z in QZSS): zed | t4 e4 |
| וְנָאבִיק | ve-navik | proper name (NavIC): navik | t4 e4 |
| מִסְפַּר | mispar | homograph: mispar (number of; construct) vs mesaper (tells) | t4 f2 |
| הַמַּשְׁדְּרִים | ha-mashdrim | homograph: ha-mashdrim (the transmitters; noun) vs ha-meshadrim (who transmit) | t4 f4 |
| וְהַמַּשְׁדֵּר | ve-ha-mashder | homograph: ha-mashder (the transmitter; noun) vs meshader (transmits) | t5 a1, t5 b1 |
| טִי | ti | letter name (T in TDOA): ti | t5 a3 |
| דִי | di | letter name (D in TDOA, FDOA): di | t5 a3, t5 c6 |
| אוֹ | o | letter name (O in TDOA, FDOA): o, not the word o (or) | t5 a3, t5 c6 |
| הִיפֶּרְבּוֹלָה | hiperbola | technical loanword (hyperbola) | t5 a5, t5 b1, t5 b2, t5 f1 and 2 more |
| הִיפֶּרְבּוֹלוֹאִיד | hiperbolo'id | technical loanword (hyperboloid) | t5 a6 |
| לְפָּרַבּוֹלָה | le-parabola | technical loanword (parabola) | t5 a7 |
| הַפָּרַבּוֹלָה | ha-parabola | technical loanword (parabola) | t5 a7 |
| וְהַהִיפֶּרְבּוֹלָה | ve-ha-hiperbola | technical loanword (hyperbola) | t5 a7 |
| מוּלְטִילָטֶרַצְיָה | multilateratsya | technical loanword (multilateration) | t5 b6 |
| עוֹלֶה | ole | gender homograph: ole (rises; masculine) vs ola | t5 c1 |
| בְּמַכָּם | be-makam | acronym read as a word: be-makam (in radar); written במכ״ם in the caption | t5 c2 |
| וְהַהֵיסֵט | ve-ha-heset | technical term: heset (shift, offset), not hisat / hesit | t5 c2 |
| הָעִקְבָה | ha-ikva | homograph: ha-ikva (the ground track) vs ha-akeva | t5 c4 |
| מַשּׂוּאָה | masu'a | homograph and rare word: masu'a (a beacon) vs mashu'a | t5 c5 |
| מַעֲבָר | ma'avar | homograph: ma'avar (a pass) vs me'ever (beyond) | t5 c5 |
| אֶף | ef | letter name (F in FDOA): ef, not af (nose, even) | t5 c6 |
| בַּמַּשְׁדֵּר | ba-mashder | homograph: ba-mashder (at the transmitter; noun) vs meshader | t5 c7 |
| קוֹסְפַּס | kospas | proper name (Cospas) | t5 e1, summary d3 |
| סַרְסַט | sarsat | proper name (Sarsat) | t5 e1, summary d3 |
| מַשּׂוּאוֹת | masu'ot | homograph and rare word: masu'ot (beacons) | t5 e1, summary d3 |
| מִיאוֹסָאר | meosar | acronym read as a word: MEOSAR (meosar) | t5 e2 |
| מִמְסְרֵי | mimsere | rare form: mimsere (relays of; construct) | t5 e2 |
| מִשְּׁנֵי | mi-shne | homograph: mi-shne (from two) vs mishni (secondary) | t5 e4 |
| פָּרַבּוֹלָה | parabola | technical loanword (parabola) | t5 f1, summary f3 |
| בַּגֵּאוֹמֶטְרְיָה | ba-ge'ometrya | technical loanword (geometry) | t5 f2 |
| שֶׁמְּשַׁדֵּר | she-meshader | homograph: meshader (transmits; verb) vs mashder (a transmitter) | summary s1 |
| וּמְשַׁדְּרִים | u-meshadrim | homograph: meshadrim (transmit; verb) vs mashdrim (transmitters) | summary b1 |
| מֵהַיּוֹנוֹסְפֵרָה | me-ha-yonosfera | technical loanword (ionosphere) | summary c1 |
| מֵהַטְּרוֹפּוֹסְפֵרָה | me-ha-troposfera | technical loanword (troposphere) | summary c1 |
| וְהַגֵּאוֹמֶטְרְיָה | ve-ha-ge'ometrya | technical loanword (geometry) | summary c1 |
| בְּדוֹפּ | be-dop | acronym read as a word with a prefix: be-dop (by DOP) | summary c1 |
| כְּשֶׁהַמַּשְׁדֵּר | ke-she-ha-mashder | homograph: ha-mashder (the transmitter; noun) vs meshader (transmits) | summary d1 |
| וּמַקְלְטִים | u-makletim | homograph: makletim (receivers) vs miklatim (shelters) | summary d2 |
| מִמְסָרִים | mimsarim | rare word: mimsarim (relays, repeaters) | summary d3 |
| וּמַשּׂוּאַת | u-masu'at | homograph and rare word: masu'at (beacon of; construct) | summary e1 |
| לַמַּשּׂוּאָה | la-masu'a | homograph and rare word: masu'a (a beacon) | summary e3 |
| וּמֵהַגֵּאוֹמֶטְרְיָה | u-me-ha-ge'ometrya | technical loanword (geometry) | summary f2 |
| לְמִסְפָּרִים | le-misparim | homograph: le-misparim (into numbers) vs le-mesaprim (to narrators) | summary f5 |

### Test text (100 phrases of the scripts that together hold every vocalized form, 2,537 characters without niqqud, 432 words, about three and a half minutes)

Read it in one take with the chosen Hebrew voice, then listen for the readings in the table above. With 120 and more
forms a shorter text cannot hold them all; the phrases are cut from the `say` texts at commas and full stops, as they
are, so the test also checks the numbers and the acronyms as the voice will meet them. A comma that ended a phrase is
written as a full stop.

הדייג מפעיל מַשּׂוּאַת מצוקה בגודל של טלפון. ואם יש בַּמַּשּׂוּאָה מַקְלֵט ניווט. שֶׁמְּשַׁדְּרִים כל הזמן את השעה ואת מקומם. כל אחד במקום אַחֵר ובזמן מעט אַחֵר. שָׁם נהפוך את הבעיה. מסלולי בֵּינַיִים. על מַעְגָּל. לקבוצת מקומות כזאת קוראים מקום גֵּאוֹמֶטְרִי. זו טְרִילָטֶרַצְיָה. הַגֵּאוֹמֶטְרְיָה חשובה. מסמנים אותו באות היוונית רוֹ. וְהַמַּקְלֵט רק מקשיב. לכן אין גבול לְמִסְפַּר המשתמשים. זה מַכָּם. בלוויין וּבַמַּקְלֵט. שְׁנֵי כדורים נחתכים בְּמַעְגָּל. אֶפֶמֶרִיס. מִקְטַע החלל. לכל מערכת שלושה מִקְטָעִים. כל הַמַּקְלְטִים. הלוויינים מְשַׁדְּרִים. הֵיסֵט השעון. פְּסֵאוּדוֹ-טווח. הַמַּעְגָּלִים כבר לא נפגשים. הַמַּקְלֵט מנחש את הַהֵיסֵט. ולכן הספיקו שלושה מַשְׁדְּרִים. שיודעת את הַגּוֹבַהּ שלה. וּמְתַקֵּן. משווה את הַפְּסֵאוּדוֹ-טווחים הצפויים למדודים. של צֶזְיוּם או רוּבִּידְיוּם. וּמִקְטַע הבקרה מְשַׁדֵּר את התיקון בהודעת הניווט. בְּגוֹבַהּ של ג׳י פי אס. וּבְגוֹבַהּ של כשלושת אלפים ומאתיים קילומטר שתי ההשפעות מתקזזות. הַטְּרוֹפּוֹסְפֵרָה מוסיפה כשתיים נקודה שלוש מטרים מעל הראש. האות שלו עושה דרך ארוכה יותר בָּאַטְמוֹסְפֵרָה. לַיּוֹנוֹסְפֵרָה יש חולשה. לכן האות אֶל חמש. ההפרש ביניהם כולו יוֹנוֹסְפֵרָה. מַקְלֵט דו-תדרי מודד בִּשְׁנֵי תדרים. היא משתנה כְּשֶׁהַמַּקְלֵט זז מטר אחד. במרחב זה הופך לְמִסְפָּר אחד. וִי דּוֹפּ לאנכית וּפִּי דּוֹפּ לשתיהן. וְהַגּוֹבַהּ פחות מדויק מהמפה. האות מתעכב בַּיּוֹנוֹסְפֵרָה וּבַטְּרוֹפּוֹסְפֵרָה. בְּמַקְלֵט פשוט הַיּוֹנוֹסְפֵרָה היא השגיאה הגדולה. וּמַקְלֵט קרוב מחסיר אותן. זה תיקון דִּיפֶרֶנְצְיָאלִי. אֶס-בָּאס. כך שֶׁמַּקְלֵט רגיל קולט אותם. ובאירופה אֶגְנוֹס. בצפון אמריקה פועלת וָואס. היא מתחייבת לעד שלושה מטרים באופק וארבעה בַּגּוֹבַהּ. אֵייץ׳ אֵיי אֶס. פי פי פי ואֵייץ׳ אֵיי אֶס. קְיוּ זֶד אֶס אֶס של יפן וְנָאבִיק של הודו. לְבֵּייְדוֹ יש גם לוויינים שנשארים מעל אסיה. אבל מִסְפַּר הגלים השלמים לא ידוע. ונחפש מַשְׁדֵּר שלא מודיע מתי שִׁדֵּר. עד עכשיו הַמַּשְׁדְּרִים היו ידועים. ואם הַמַּשְׁדֵּר לא מודיע מתי שִׁדֵּר. אבל שְׁנֵי מַקְלְטִים מתואמים. זה טִי דִי אוֹ אֵיי. הִיפֶּרְבּוֹלוֹאִיד. סֵפֶר הקורס אומר. צורה הדומה לְפָּרַבּוֹלָה. וְהַהִיפֶּרְבּוֹלָה נפתחת בזווית. אבל זרועות הַפָּרַבּוֹלָה נעשות מקבילות. וְהַמַּשְׁדֵּר בחיתוך. זו מוּלְטִילָטֶרַצְיָה. כשהמרחק מתקצר התדר עוֹלֶה. בְּמַכָּם היה גורם שתיים. וְהַהֵיסֵט הוא מהירות ההתקרבות חלקי אורך הגל. רגע האפס נותן את המקום לאורך הָעִקְבָה. מַעֲבָר נוסף מכריע. אבל מַשּׂוּאָה באותו מרחק בצד השני נותנת אותה עקומה. אֶף דִי אוֹ אֵיי. ושתי העקומות נחתכות בַּמַּשְׁדֵּר. אלא אם הַמַּשּׂוּאָה מְשַׁדֶּרֶת את מיקומה. ולוויין גֵּאוֹסְטַצְיוֹנָרִי אחד לא מאתר. גְּלוֹנָאס וּבֵּייְדוֹ. מִיאוֹסָאר. גָּלִילֵאוֹ. שם מִמְסְרֵי חיפוש והצלה על לווייני הניווט עצמם. מִשְּׁנֵי הצדדים. לא פָּרַבּוֹלָה. והדיוק תלוי בַּגֵּאוֹמֶטְרְיָה ובתזמון. ואיך מגלים איפה מי שֶׁמְּשַׁדֵּר? וּמְשַׁדְּרִים את שניהם. וְהַגֵּאוֹמֶטְרְיָה מכפילה את שגיאת הטווח בְּדוֹפּ. מֵהַטְּרוֹפּוֹסְפֵרָה. המטרים באים מֵהַיּוֹנוֹסְפֵרָה. כְּשֶׁהַמַּשְׁדֵּר לא ידוע ולא מודיע מתי שִׁדֵּר. וּמַקְלְטִים נעים מוסיפים הפרש תדרים. כך קוֹסְפַּס סַרְסַט מוצאת מַשּׂוּאוֹת מצוקה. דרך מִמְסָרִים שעל אותם לווייני ניווט. עם מַקְלֵט ג׳י אֶן אֶס אֶס וּמַשּׂוּאַת מצוקה בארבע מאות ושישה מגה-הרץ. לַמַּשּׂוּאָה אין רגע שידור ידוע. השגיאות באות מהדרך וּמֵהַגֵּאוֹמֶטְרְיָה. הִיפֶּרְבּוֹלָה. איך תמונה הופכת לְמִסְפָּרִים.

### Words left without niqqud on purpose

- `טווח` and the second half of `פְּסֵאוּדוֹ-טווח`: left plain, as in the chapter 5 scripts; the first half is
  pointed.
- Letter names with one reading: `ג׳י פי אס` (GPS), `בי`, `סי`, `קיי`, `אר טי קיי` (RTK), `פי פי פי` (PPP). In TDOA
  and FDOA the letters are pointed (`טִי דִי אוֹ אֵיי`, `אֶף דִי אוֹ אֵיי`), because `די` and `או` alone read as the
  words "enough" and "or".
- Words with one likely reading: the loanwords `דופלר` and `קורלציה`, and the common `לוויין` in all its forms.
  `מקלט`, `משדר`, `היפרבולה` and `גאוסטציונרי` are pointed wherever they appear in `say` (receiver, not shelter;
  transmits or a transmitter).
- Numbers are written in words in `say` and are not pointed; their gender follows the noun.

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every module until the takes are recorded. Expected differences, from the chapters already
recorded: numbers in digits; the acronyms in Latin letters (GPS, GNSS, DOP, SBAS, RTK, PPP, TDOA, FDOA, MEOSAR); names
in Latin letters (Galileo, BeiDou, GLONASS, Cospas-Sarsat, WAAS, EGNOS, QZSS, NavIC); "מכ״ם" for the spoken "מַכָּם";
"פסאודו טווח" without the hyphen. In English: digits for the numbers, "L1" and "L5" for "L-one" and "L-five", "HAS" for
"H-A-S", "Rho" or "row" for "rho".

## Doubts and choices for the user

1. **The opening starts from the boat, not from the phone.** The meta outline begins with the phone that knows where
   it is without transmitting; the chapter's opening page begins with the fishing boat and its beacon and then shows the
   two ways. The video follows the page (the phone is the example of the first way). If the phone should come first,
   rows `s1` to `a4` move after `b3`.
2. **Topic 5 is planned at about 4:26 / 4:45, not 6 minutes.** `data/00-meta.json` (line 149) gives this video 6
   minutes; the brief caps every video at 5:00. The meta value should become 5.
3. **Acronyms in the Hebrew voice.** The scripts read DOP as a word (`דּוֹפּ`, with `אֵייץ׳ דּוֹפּ`, `וִי דּוֹפּ`,
   `פִּי דּוֹפּ`), SBAS as `אֶס-בָּאס`, WAAS as `וָואס`, EGNOS as `אֶגְנוֹס`, MEOSAR as `מִיאוֹסָאר`, and HAS, RTK, PPP,
   TDOA, FDOA, GNSS, QZSS letter by letter. If the course says them otherwise in class, change `say` and `MARKED`.
4. **Galileo's altitude is rounded in speech.** The narration says "about 23,200 km" (Hebrew and English) while the
   screen shows 23,222 km, the chapter's number. BeiDou's 21,500 km is the chapter's rounded value.
5. **Left out to stay under 5:00:** the algebra of the "deepening" boxes (the videos give the formula and its symbols,
   not the derivations), and in topic 4 how QZSS keeps a satellite high over Japan and how far NavIC reaches (the video
   names them as the two regional systems).
6. **The quiz numbers are not used as examples.** Where a topic's worked example would give away a quiz answer, the
   video uses the topic text's own example instead (topic 3: the 45° budget of the simulation, the 20 m wall; topic 5:
   B hears the signal 10 microseconds after A, 3 km, where the topic quiz uses 20 microseconds and 6 km).
7. **Address form.** The Hebrew narration addresses the viewers in the plural ("תדעו", "שימו לב"), as the chapter 6
   opening script does; the chapter pages address one learner ("תדע"). Say if the videos should follow the pages.

## English version

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English | Hebrew |
|---|---|---|---|
| `ch11_opening` | 429 | 3:20 | 2:39 |
| `ch11_t1` | 622 | 4:44 | 4:20 |
| `ch11_t2` | 610 | 4:41 | 4:14 |
| `ch11_t3` | 616 | 4:42 | 4:27 |
| `ch11_t4` | 624 | 4:45 | 4:35 |
| `ch11_t5` | 622 | 4:45 | 4:26 |
| `ch11_summary` | 486 | 3:43 | 3:12 |

The English narration is not a word-for-word translation: it says the same thing in natural English, in the same
rows and with the same number of cues per row. American spelling (meters, center).

### Key terms, as the narration says them

| Term | English narration | Hebrew `say` |
|---|---|---|
| GNSS | "GNSS", spelled; "a global navigation satellite system" once | `ג׳י אֶן אֶס אֶס` |
| ρ | "rho, for range" (t1 b3) | `רוֹ` (caption: רו) |
| pseudorange | "pseudorange: almost a range" | `פְּסֵאוּדוֹ-טווח` |
| clock bias | "the clock bias", "b" | `הֵיסֵט השעון`, `בי` |
| L1, L5 | "L-one", "L-five" (written so in `en`, so that no digit is read as a number) | `אֶל אחת`, `אֶל חמש` |
| DOP, HDOP, VDOP, PDOP | spelled as written; the voice may say "dop" | `דּוֹפּ`, `אֵייץ׳ דּוֹפּ`... |
| HAS (Galileo) | "H-A-S" (written so, so that it is not read as the verb "has") | `אֵייץ׳ אֵיי אֶס` |
| TDOA, FDOA | spelled | `טִי דִי אוֹ אֵיי`, `אֶף דִי אוֹ אֵיי` |
| Cospas-Sarsat | "Cospas-Sarsat" | `קוֹסְפַּס סַרְסַט` |
| financial firms | "financial firms" (the chapter: "מוסדות פיננסיים") | `מוסדות פיננסיים` |

### Doubts for the English

- "H-A-S" and "L-one" are written for the voice; the screen keeps HAS, L1 and L5.
- `ch11_t4` and `ch11_t5` are 4:45 in English: any word added there should be paid for by a word taken out of the same take.
- The English is longer than the Hebrew in every video (199 to 285 s against 159 to 275 s); a slower English voice
  would need cuts in t1, t4 and t5 first.

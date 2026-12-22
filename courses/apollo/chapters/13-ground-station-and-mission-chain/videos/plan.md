# Chapter 13 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/13-ground-station-and-mission-chain`
(תחנת הקרקע ושרשרת המשימה), the last chapter of the course. Eight videos, each in two versions on the same
pictures: English narration (recorded first, Microsoft neural voice en-US-AndrewNeural) and Hebrew narration (recorded
later; the voice is not chosen yet). Captions are Hebrew in both versions; the words on screen follow the version's
language. Written 2026-12-22. Nothing is drawn or recorded yet. The summary video closes the chapter and, in its last
two rows, the course.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch13_opening` | `tools/video/ch13_opening_script.py` | `tools/video/docs/ch13_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch13_t1` | `tools/video/ch13_t1_script.py` | `tools/video/docs/ch13_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch13_t2` | `tools/video/ch13_t2_script.py` | `tools/video/docs/ch13_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch13_t3` | `tools/video/ch13_t3_script.py` | `tools/video/docs/ch13_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch13_t4` | `tools/video/ch13_t4_script.py` | `tools/video/docs/ch13_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch13_t5` | `tools/video/ch13_t5_script.py` | `tools/video/docs/ch13_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch13_t6` | `tools/video/ch13_t6_script.py` | `tools/video/docs/ch13_t6.py` | `videos/t6/timeline.en.json`, `videos/t6/timeline.he.json` |
| `ch13_summary` | `tools/video/ch13_summary_script.py` | `tools/video/docs/ch13_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log (every number with its source
or computation) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still points every
chapter 13 poster at `s1`/0.9 and should be updated when the video is drawn. The chapter's own fact log is
`plan/01-sources.md` (ids f1 to f48); the docs modules cite it as "fact log f..".

## At a glance

| Video | Rows (narrated) | Hebrew `say`: words, characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|
| `ch13_opening` סרטון פתיחה: מה קורה בין הבקשה לצילום לבין התמונה על המסך? | 26 (21) | 260 words, 1,478 / 1,574 | 2:59 / 2:22 | A 30, B 44, C 49, D 53 | A 24, B 35, C 35, D 43 | `b5` at 0.9 |
| `ch13_t1` סיכום נושא 1: תחנת הקרקע ותכולותיה | 37 (31) | 501 words, 2,858 / 3,169 | 4:44 / 4:21 | A 73, B 68, C 33, D 68, E 38 | A 66, B 62, C 28, D 66, E 34 | `d5` at 0.9 |
| `ch13_t2` סיכום נושא 2: אנטנות | 37 (30) | 518 words, 2,876 / 3,350 | 4:45 / 4:30 | A 85, C 69, D 48, E 41, F 37 | A 77, C 70, D 48, E 36, F 33 | `c5` at 0.9 |
| `ch13_t3` סיכום נושא 3: מעקב | 34 (26) | 513 words, 2,880 / 3,347 | 4:44 / 4:25 | A 52, B 44, C 67, D 73, F 44 | A 44, B 43, C 65, D 67, F 41 | `b3` at 0.9 |
| `ch13_t4` סיכום נושא 4: תקציב קישור | 33 (26) | 529 words, 2,871 / 3,220 | 4:45 / 4:32 | A 74, B 54, C 54, D 52, E 46 | A 66, B 57, C 51, D 53, E 40 | `c4` at 0.9 |
| `ch13_t5` סיכום נושא 5: סוגי תחנות ורשתות | 34 (27) | 540 words, 2,966 / 3,231 | 4:44 / 4:37 | A 68, B 78, C 65, D 24, E 45 | A 62, B 74, C 67, D 23, E 46 | `a3` at 0.9 |
| `ch13_t6` סיכום נושא 6: תכנון משימה ושרשרת המשימה | 33 (25) | 516 words, 2,931 / 3,136 | 4:45 / 4:26 | A 56, B 83, C 60, D 41, E 40 | A 57, B 76, C 61, D 34, E 34 | `e1` at 0.9 |
| `ch13_summary` סיכום הפרק והקורס: מהבקשה ועד התמונה | 25 (19) | 367 words, 2,105 / 2,271 | 3:46 / 3:12 | A 61, B 46, C 48, D 66 | A 54, B 35, C 38, D 59 | `c3` at 0.9 |

The rule for these videos is at most 5:00 in either language, holds included, with Hebrew `say` of 420 to 540 words
for a topic video (3:45 to 4:45), 230 to 330 for the opening (2:15 to 3:00) and 330 to 450 for the summary. The six
topic videos have 501 to 540 words, the opening 260 and the summary 367. The estimates are the ones
`build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and
silent beats): the topic videos are 4:44 to 4:45 in English and 4:21 to 4:37 in Hebrew; English is the
binding language. The two chapter 1 videos that were checked came out about 9 % shorter than their estimate when
recorded (the measurements are in chapter 4's plan). The meta file plans 4 to 6 minutes; see the doubts below.
A take is named after the row letter it starts with (t2 has no take B and t3 no take E: those rows ride in the take before).

## The chapter's visual language

One picture carries the chapter: **the mission chain**, a row of link glyphs from the request to the product (request,
plan, command up, image, store, downlink, process, deliver). It runs from left to right in both versions, like a
signal chain, and appears in the opening, in t5's bridge, all through t6 and all through the summary; in the other
topic videos a small copy of it sits in the title card with the topic's own links lit. The chapter's answer is drawn
into it: the links that are waiting are grey, and they are by far the longest.

Colours, by token name (core.js `C`), the same in all eight videos:

| Meaning | Token |
|---|---|
| Commands, planning, the control channel (TT&C, S band, uplink), the orbit | `C.a` (blue) |
| Payload data, the X-band channel, processing | `C.b` (orange) |
| Contact: a pass arc, a station that sees the satellite, a downlink, gain, the link margin, what works | `C.c` (green) |
| Silence (the dashed part of an orbit), loss (path loss, pointing loss, side lobes, noise), a fault, the keyhole, a struck misconception | `C.d` (pink) |
| Relays and the geostationary ring, the ionosphere and the turning field of polarization | `C.e` (violet) |
| The Sun and daylight | `C.flare` |
| The satellite, the number to watch now, the moment of imaging | `C.star` / `C.you` (gold) |
| Waiting (in the chain strip and the chain time lines of t6 and the summary) | `rgba(255,255,255,0.16)`, as in the chapter's demo `t6-chain` |
| Footnotes, the course-book cards, "on screen only" numbers | `C.muted` |
| Land, the Earth's disc | `C.panel` fill with a `C.muted` edge |

In the three chain time lines of t6 (and their copy in the summary) the stage colours are the ones of the chapter's
demo `t6-chain` (plan `C.a`, waiting grey, imaging `C.you`, downlink `C.c`, processing `C.b`, delivery `C.d`), so a
learner recognises the demo.

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). The captions are Hebrew in
both versions. The longest caption is under 190 characters (two lines).

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js):
the scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as
`'English' / 'עברית'`: the first is drawn in the English version (and is the `DICT` key), the second its Hebrew value.
Symbols inside formulas (G, η, π, D, λ, L, d, e, θ, Eb/N0, G/T) and the names S, X, Ka, UHF, TT&C, CCSDS, TLE, EIRP,
dBi, dBm, UTC, GPS, GNSS, L0 to L2A, GCS, GRS, SOP, UCS, ESTRACK, DSN, EDRS, SatNOGS, SvalSat and UNOOSA stay in Latin
letters in both versions, as in the chapter. Outside a formula a unit is a word ('dB' / 'דציבל', 'km' / 'ק"מ',
'Mbit/s' / 'מגה-ביט בשנייה'). No lone degree sign, comparison sign or arrow character is set next to Hebrew text: the
Hebrew label writes 'מעלות', 'פחות מ-', 'עד', and a drawn arrow replaces an arrow character. A minus in a Hebrew label
is written as a word ('3 דציבל פחות').

Mirroring. Diagrams are not mirrored: maps (north up, east to the right), the globe and the view from above the north
pole, the sky dome (drawn as the chapter's `H.skyDisc` / `H.skyXY` draw it: zenith in the centre, the horizon as the rim,
north up and east to the right, rings at 30 and 60 degrees of elevation), the dish cross-section (axis left to right), graphs (time,
distance, angle, frequency and Eb/N0 to the right; power, decibels and rate up), the decibel columns (transmitter on
the left, dish on the right, as a signal chain), the mission chain and its time lines (request on the left). Everything
that follows reading order is mirrored with `X()` in the Hebrew version: title cards, chips and readouts beside a
picture, lists, question cards, the permission ladder of t5, tables, side-by-side panels (book card and chapter card),
the takeaways and the next-topic card. "In reading order" means from the side where a line starts.

Numbers on screen are the chapter's exact ones even where the narration rounds; a few numbers are on screen only, and
are marked so in the docs modules (t4: 2.25 GHz, 31.5 dB/K, 2,100 km, 42 GB; t6: 70 degrees north with 12
opportunities, the Charter's year 2000 and single point of contact).

Recurring pictures, so that a viewer recognises them from video to video:

- the mission chain strip (opening T1 to b5, t5 e4, t6 S0 and E, summary throughout);
- the orbit seen edge-on with the station, the green pass arc and the red dashed silence (t1 A and B, opening b2,
  summary a1);
- a day bar of 1,440 minutes with contact windows (t1 a5 and b4 to b7, t5 B, t6 c4);
- the dish cross-section with the feed at the focus (t2 B, opening c3, summary a3);
- the radiation pattern in decibels (t2 C and D, t4 b3);
- the sky dome from above with a pass and the keyhole (t3 A and B, opening c4, summary a4);
- the decibel columns and the margin bracket (t4 B and C, opening c5, summary b1);
- the view from above the north pole with a day of converging ground tracks (t5 A, opening c6, summary b2);
- the takeaways (three cards) and the next-topic card, as in the earlier chapters.

## The shared kit: `tools/video/ch13_kit.js`

Loaded after `core.js` and `ch01_kit.js` and before a video's scene file. As in chapter 5, the kits of chapters 3, 4
and 5 are NOT loaded (their names clash); the few helpers needed from them are copied into this kit. The videos are
pure functions of time, so the kit carries its own physics: copy the pure functions of the chapter's
`sims/00-shared.js` (`window.CH13`, `H.*`; no DOM in them) and of the topic files, instead of loading the page's
simulations.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `card`,
  `kicker`, `checkMark`, `crossMark`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle(t, t0, t1, kick, title, sub)`, `takeaways(t, t0, t1, items, starts)`,
  `nextUp(t, t0, kick, title, y)`, `readout`, `numChip`, `angleArc`, `formula` / `formulaCard`, `arrowP`, `fitLines`.

Copy from earlier kits (rename if needed so that nothing clashes):

- from `ch04_kit.js`: `countTo`, `iconChip`, `curveArrow`, `poleView`, `worldMap` (with the chapter 4 coastline data),
  `dishIcon`, `flatAntenna`, `clockChip`, `calendarStrip`, `lockIcon`, `tvIcon`, `coinStack`, `batteryIcon`,
  `cameraIcon`, `sunDisc`, `moonIcon`, `signalBars`;
- from `ch05_kit.js`: `term`, `bigFormula`, `plotBox`, `stopwatch`, `questionList`, `crosshairIcon`, `wrenchIcon`,
  `bookIcon`, `strike`;
- from `ch03_kit.js`: `skyDome`, `skyPath`, `domePath`, `dayStrip`, `brace`, `plotFrame`, `curve` (check them against
  the chapter's `t3-track` drawing, which is the one the learner has seen).

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| physics `K13` | the constants and pure functions of the chapter: `S2` (786 km, period, longest pass), `BANDS`, `ETA`, `BW_K`, `BOLTZ`, `UNO` (the UNOOSA example), `LAT_P` / `LAT_M` (passes and minutes a day by latitude), `latLook`, `period`, `passMax`, `sky`, `halfArc`, `deltaFor`, `lamOf`, `gainLin`, `gainDb`, `bw3`, `db`, `fspl`, `pointLoss`, `pattern`, `taperEff`, `bits`, `bytes`, `rate`; plus `budget()` of topic 4, `track`, `seen`, `runs`, `longestGap` of topic 5, `track`, `reach`, `days`, `feasible`, `schedule` of topic 6 | `sims/00-shared.js` (`window.CH13`); `sims/topic-04.js` `budget()`; `sims/topic-05.js` top; `sims/topic-06.js` top |
| `chainStrip(x, y, w, links, opts, t)` | the mission chain as a row of link glyphs, left to right in both versions; lit links, grey waiting links, a running dot, optional chapter-number chips under each link | `sims/topic-06.js`, `Campus.gloss('g-chain')`: `draw()` (a snake there; one row here) |
| `passOrbit(cx, cy, R, t, opts)` | the Earth, the orbit seen edge-on, the station, the green pass arc, the red dashed silence, the satellite at its true rate (100 min an orbit) | `sims/topic-01.js`, `Campus.gloss('g-pass')`: `draw()`; `Campus.sim('t1-door')`: `geo()` |
| `dayBar(x, y, w, windows, opts)` | a 24-hour bar of 1,440 minutes with contact windows, a total readout and a bracket on the longest gap | `sims/topic-05.js`, `Campus.sim('t5-network')`: `lay()`, `TX()`; `runs()`, `longestGap()` |
| `powerTimeline(x, y, w, h, faultAt, t)` | the safe-mode demo: battery curve, threshold, fault mark, safe-mode marker, four passes, the bracket to the pass that finds the fault | `sims/topic-01.js`: `powerRun()`; `Campus.sim('t1-power')`: `lay()`, `X()` |
| `twoPipes(x, y, w, h, opts)` | the satellite with the TT&C pipe (S) and the payload pipe (X), rate chips, and the two volume columns of a ten-minute pass | `sims/topic-01.js`, `Campus.sim('t1-links')`: `row()`; `Campus.gloss('g-ttc')`: `draw()` |
| `dishSection(cx, cy, D, opts, t)` | the dish cross-section, the feed at the focus, parallel rays with equal path ticks, a tilted wave and the sum bar | `sims/topic-02.js`, `Campus.sim('t2-focus')`: `power()`, `halfPower()`, `lay()`; `H.dish` |
| `patternPlot(x, y, w, h, opts)` | the radiation pattern in decibels: main lobe, side lobes, half-power points, the even and the weakened-rim lighting | `sims/topic-02.js`, `Campus.sim('t2-pattern')`: `gainAt()`; `H.pattern`, `H.taperEff`; `Campus.gloss('g-pattern')` |
| `beamWedge(x, y, deg, len, opts)` | a beam drawn to its true angle (a third of a degree, 4 degrees, a tenth), with the footprint at a distance | `sims/topic-02.js`, `Campus.sim('t2-gain')`: `widthOf()`; `H.bw3`, `H.gainDb` |
| `polScene(x, y, w, h, mode, t)` | a field arrow swinging (linear) or turning (circular), the cos² curve, the ionosphere band turning the field (Faraday) | `sims/topic-02.js`, `Campus.sim('t2-pol')`: `faraday()`, `loss()`; `Campus.gloss('g-pol')` |
| `skyPass(cx, cy, R, peak, t, opts)` | the sky dome from above with one pass, the dish's azimuth and elevation, the keyhole circle around the zenith | `sims/topic-03.js`: `passOf()`, `azRate()`; `Campus.sim('t3-track')`: `satXY()`; `H.skyDisc`, `H.skyXY`, `H.sky`; `Campus.gloss('g-keyhole')` |
| `azRateGraph(x, y, w, h, peaks, t)` | the azimuth rate against time for passes peaking at 40, 87 and 89 degrees | `sims/topic-03.js`: `azRate()`; `Campus.sim('t3-track')` |
| `beamsToScale(x, y, w, h, errKm)` | three beams to scale (2.4 m S, 7.5 m X, Ka) with the same pointing error, and the pointing-loss curve | `sims/topic-03.js`, `Campus.sim('t3-pointing')`: `scale()`; `H.pointLoss` |
| `dopplerPlot(x, y, w, h, band, t)` | the range rate and the frequency shift across a pass, the steepest point mid-pass | `sims/topic-03.js`, `Campus.sim('t3-doppler')`: `rr()`, `topOf()` |
| `spheres(cx, cy, r, n, t)` | the spreading spheres and the patch that becomes 1, 4 and 16 squares | `sims/topic-04.js`, `Campus.sim('t4-spread')`: `half()`, `chartOf()`, `screen()`; `Campus.gloss('g-fspl')` |
| `budgetColumns(x, y, w, h, steps, t, zoom)` | the decibel columns left to right (20 dBm, cable, antenna, EIRP, path loss, dish, arrival) and the zoom on noise floor, needed line and margin | `sims/topic-04.js`: `budget()`, `row()`, `nice()`; `Campus.sim('t4-budget')`: `steps()`, `slot()`, `WY()`, `ZY()`; `Campus.gloss('g-budget')` |
| `latMinutes(x, y, w, h, lats)` | minutes and passes a day by latitude (equator, Matera, Svalbard) as bars, with the quarter bar of one station | `sims/topic-04.js`, `Campus.sim('t4-volume')`: `st()`; `sims/topic-05.js`, `Campus.sim('t5-latitude')`: `chX()`, `chY()`; `H.LAT_P`, `H.LAT_M` |
| `polarTracks(cx, cy, R, stations, t)` | the Earth from above the north pole with a day of Sentinel-2 ground tracks converging, and station visibility circles | `sims/topic-05.js`: `track()`, `seen()`; `Campus.gloss('g-polar')`: `P()`; the chapter 4 `poleView` |
| `relayScene(cx, cy, R, n, t)` | one or two geostationary relays linked to a low satellite, with the share of the day covered | `sims/topic-05.js`, `Campus.sim('t5-relay')`: `relays()`, `link()`; `sims/topic-04.js`, `Campus.gloss('g-relay')` |
| `permLadder(x, y, w, rungs, lit)` | the book's station types as rungs with permission icons (command, plan, receive, process, survival) | new; the table of `content/topic-05.html` |
| `oppMonth(x, y, w, h, roll, clouds)` | the month calendar of imaging opportunities for a roll limit, with clouds; the swaths on a small map | `sims/topic-06.js`: `days()`, `reach()`, `rnd()`; `Campus.sim('t6-opportunity')`: `D()`, `lay()` |
| `passPlanner(x, y, w, h, rate, order, t)` | nine targets by time and roll, the slew path with settle ticks, the chosen five | `sims/topic-06.js`: `feasible()`, `schedule()`; `Campus.sim('t6-plan')`: `X()`, `Y()`, `lay()` |
| `chainTimes(x, y, w, h, wait, polar, t)` | the three chain time lines in hours with the longest link boxed and a time marker | `sims/topic-06.js`, `Campus.sim('t6-chain')`: `paths()`, `span()`, `lay()`, `X()` |
| `levelStack(x, y, level, t)` | the product levels L0, L1A/L1B, L1C, L2A as stacked cards with a field tile that changes at each level | new; the list in `content/topic-06.html` |
| small glyphs | station rack, LED bulb, feed box, thermometer, rain cloud, a dish on a truck, generator, archive shelf, GNSS glyph, star tracker, request card, monitor frame, magnifier | new |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages).
«...» is the Hebrew caption (shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say`
text of the module. Rows `S0`, `T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch13_opening` · סרטון פתיחה: מה קורה בין הבקשה לצילום לבין התמונה על המסך?

26 rows (21 narrated), 260 words of Hebrew `say` (1,478 characters without niqqud) and 386 English words; about 2:59 in English and 2:22 in Hebrew. 23 vocalized words. Poster: row `b5` at 0.9 (the mission chain drawn as a row of links from a flooded river to a map on a screen: request, plan, uplink over a station, the satellite imaging alone, a dish near the pole receiving the bits, computers, and the map with the water edges, blocked roads and cut-off villages).

Takes (the same in both languages): A: s1, a1, a2, a3; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5, c6, c7; D: d1, d2, d3, d4, d5.

Outline in `data/00-meta.json`: The meta outline names a height (786 km) and a station (Svalbard). The chapter's own opening, which the video follows, names neither: "from a height of hundreds of kilometres" and "perhaps near the North Pole"; a flood map is not tied to one satellite. The meta file also plans 4 minutes; the video is 2:22 in Hebrew and 2:59 in English (the rule for openings is 2:15 to 3:00). Suggested outline: "שיטפון פורץ בבוקר, ועד הערב יש מפה מלוויין על המסכים של צוותי ההצלה. בדרך: בקשה, תכנון, פקודה שעלתה בחליפה קצרה, צילום לבד, הורדה לצלחת ליד הקוטב, עיבוד ומפה. שש שאלות, אחת לכל נושא, והפרק האחרון מחבר את כל הקורס לשרשרת אחת." and minutes 3.


**S · Title and hook**

- `S0` (silent, 1.2 s). Dark frame; a river valley drawn flat at the bottom (C.panel land, a C.a river line). Kicker in reading order: 'Chapter 13 · The ground station and the mission chain' / 'פרק 13 · תחנת הקרקע ושרשרת המשימה'.
- `s1` (hold 0.3 s) «בוקר אחד נהר באירופה עולה על גדותיו.»
  - EN: "One morning, a river in Europe bursts its banks."
  - The river swells over its banks: the C.a water spreads across the valley floor. Chip 'Morning' / 'בוקר' at the reading-order start.
- `a1` «עד הצהריים רשות החירום המקומית מבקשת מפה של השטח המוצף.»
  - EN: "By noon, the local emergency authority asks for a map of the flooded area."
  - **@הצהריים / noon:** a clock chip runs to 12:00 and the chip becomes 'Noon' / 'צהריים'. **@מפה / map:** a request card slides in: 'Emergency authority: a map of the flooded area' / 'רשות החירום: מפה של השטח המוצף'.
- `a2` «ובערב המפה כבר על המסכים של צוותי ההצלה: גבולות המים, הכבישים החסומים, הכפרים המנותקים.»
  - EN: "By evening, the map is on the rescue teams' screens: the edges of the water, the blocked roads, the villages cut off."
  - **@ובערב / evening:** chip 'Evening' / 'ערב'; a screen frame (a monitor outline) closes over the valley, which becomes a map. **@המים / water:** the water edge is traced in C.a. **@הכבישים / roads:** two roads turn C.d with block marks. **@הכפרים / villages:** three village dots ring in C.b with the tag 'cut off' / 'מנותק'.
- `a3` (hold 0.8 s) «היא נבנתה מתמונות לוויין שצולמו באותו יום, מגובה של מאות קילומטרים. מה קרה בדרך?»
  - EN: "It was built from satellite images taken that same day, from hundreds of kilometers up. What happened in between?"
  - **@לוויין / satellite:** far above the valley a satellite dot (C.star) with a dashed line down to the map; altitude tag 'hundreds of km' / 'מאות ק"מ'. **@בדרך / between:** a large question mark between the request card (reading-order start) and the map (reading-order end).

**A · The chain**

- `T1` (silent, 0.6 s). Cross-fade: the request card at the left edge and the map at the right edge stay; between them an empty row of six link slots (the chain runs left to right in both versions).
- `b1` «מישהו קיבל את הבקשה, ובדק אילו לוויינים יעברו מעל האזור, ומתי.»
  - EN: "Someone took the request and worked out which satellites would pass over the area, and when."
  - **@הבקשה / request:** slot 1 fills: a planner glyph with the request. **@לוויינים / satellites:** a small globe with three ground tracks; one crosses the valley dot; chip 'which satellite, when?' / 'איזה לוויין, מתי?'.
- `b2` «מישהו כתב פקודות, והן עלו ללוויין בכמה דקות של קשר מעל תחנה.»
  - EN: "Someone wrote commands, and they went up to a satellite in a few minutes of contact over a station."
  - **@פקודות / commands:** slot 2: a command list (three lines with clock glyphs). **@דקות / minutes:** a station dish under a short green pass arc; the list flies up along the arc; chip 'a few minutes' / 'כמה דקות'.
- `b3` «הלוויין צילם לבד, כשאיש לא דיבר איתו, ושמר את התמונות בזיכרון.»
  - EN: "The satellite took the images alone, with no one talking to it, and kept them in memory."
  - **@לבד / alone:** slot 3: the satellite over the valley with a camera footprint, no link line ('alone' / 'לבד'). **@בזיכרון / memory:** a memory bar on the satellite fills.
- `b4` «מעל תחנה אחרת, אולי ליד הקוטב הצפוני, צלחת עקבה אחריו בשמיים וקלטה את הביטים.»
  - EN: "Over another station, perhaps near the North Pole, a dish tracked it across the sky and caught the bits."
  - **@הקוטב / Pole:** slot 4: a polar map inset with a station near the North Pole (C.c dot). **@צלחת / dish:** the dish turns to follow the satellite across a small sky arc. **@הביטים / bits:** bits stream down as small squares into the dish.
- `b5` (hold 0.8 s) «מחשבים הפכו אותם לתמונה, תיקנו אותה והניחו אותה על מפה. כל חוליה בשרשרת הזאת היא נושא שלמדנו בקורס.»
  - EN: "Computers turned them into an image, corrected it and laid it on a map. Every link in that chain is a topic we learned in this course."
  - **@מחשבים / Computers:** slot 5: a computer glyph turns the squares into an image tile, then corrects it (the tile straightens). **@מפה / map:** slot 6: the tile lands on the map; the chain is complete, request to map. **@חוליה / link:** each slot gets a small row of chapter-number chips under it (the course chapters behind it), lighting in turn.

**B · The questions: a map of the six topics**

- `T2` (silent, 0.6 s). The chain shrinks to a thin strip along the top; below it six empty question cards in two rows (reading order).
- `c1` «הפרק האחרון עוסק במה שקורה על הקרקע, ובשרשרת כולה. שש שאלות.»
  - EN: "This last chapter is about what happens on the ground, and about the chain as a whole. Six questions."
  - **@הקרקע / ground:** a ground strip with a dish glyph lights under the chain. **@שש / Six:** the six cards show their numbers 1 to 6.
- `c2` «מה תחנת קרקע עושה בכל חליפה, ולמה השרידות של הלוויין קודמת לכל צילום?»
  - EN: "What does a ground station do in each pass, and why does the satellite's survival come before any image?"
  - Card 1: a station under a pass arc. **@השרידות / survival:** a heart-rate style telemetry line on the card; tag 'survival first' / 'שרידות קודם'.
- `c3` «איך צלחת שומעת לחישה מאלפי קילומטרים?»
  - EN: "How does a dish hear a whisper from thousands of kilometers away?"
  - Card 2: a dish with a thin beam to a faint satellite; tag 'a whisper' / 'לחישה'.
- `c4` «איך היא עוקבת אחרי לוויין שחוצה את השמיים בדקות?»
  - EN: "How does it follow a satellite that crosses the sky in minutes?"
  - Card 3: a sky dome with a pass arc and the dish following it.
- `c5` «איך מחשבים אם הקישור בכלל ייסגר?»
  - EN: "How do you work out whether the link will close at all?"
  - Card 4: a column chart with a check mark and a cross: 'does the link close?' / 'הקישור נסגר?'.
- `c6` «למה התחנות החשובות ביותר ללווייני צילום נמצאות ליד הקטבים, ומי עוד מחזיק אנטנות בעולם?»
  - EN: "Why are the most important stations for imaging satellites near the poles, and who else keeps antennas around the world?"
  - Card 5: **@הקטבים / poles:** a pole view with converging tracks and a station near the pole. **@אנטנות / antennas:** small dish dots around a world map.
- `c7` (hold 0.5 s) «ואיפה, בשרשרת מהבקשה ועד התמונה, הולך הזמן?»
  - EN: "And where, in the chain from request to image, does the time go?"
  - Card 6: **@בשרשרת / chain:** the chain strip glyph. **@הזמן / time:** a clock over one long grey link.

**C · What you will be able to do; what it rests on; the first topic**

- `T3` (silent, 0.6 s). The cards fold away; a goal list in reading order.
- `d1` «בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שבח ורוחב אלומה של צלחת, ולבנות תקציב קישור פשוט בדציבלים.»
  - EN: "By the end you'll be able to tell the control channel from the data channel, estimate a dish's gain and beamwidth, and build a simple link budget in decibels."
  - **@השליטה / channel:** chip: two pipes, S and X ('control' / 'שליטה', 'data' / 'נתונים'). **@שבח / gain:** chip: a dish with 'G' and a beam angle. **@תקציב / budget:** chip: decibel columns.
- `d2` «תשווה בין סוגי תחנות, ותתאר את השרשרת מהבקשה ועד המוצר, עם החוליה האיטית שבה.»
  - EN: "You'll compare types of station, and trace the chain from request to product, slow link included."
  - **@תשווה / compare:** chip: three station glyphs of different sizes. **@השרשרת / chain:** chip: the chain strip. **@האיטית / slow:** the slowest link in the strip glows.
- `d3` «הפרק נשען על פרקים 3, 4, 9 ו-10: חליפה ודממה, מסלול הליוסינכרוני, דציבלים, אלומות ודופלר. כל מושג מקבל כאן שורת תזכורת.»
  - EN: "It builds on chapters three, four, nine and ten: passes and silence, sun-synchronous orbits, decibels, beams and Doppler. Each gets a reminder line here."
  - A row of chapter tiles. **@שלוש / three:** tiles 3, 4, 9 and 10 light. **@חליפה / passes:** under them their concepts as small labels: 'pass and silence' / 'חליפה ודממה', 'sun-synchronous' / 'הליוסינכרוני', 'decibels' / 'דציבלים', 'beams' / 'אלומות'. **@ודופלר / Doppler:** 'Doppler' / 'דופלר' joins them. **@תזכורת / reminder:** a small reminder icon (a note card) on each.
- `d4` «ומכיוון שזה הפרק האחרון, הוא מפנה לכל הפרקים שלפניו. כשעתיים של טקסט והדגמות, ועוד כשעה למבחני התרגול.»
  - EN: "And since this is the last chapter, it points back to every chapter before it. About two hours of text and demos, and an hour more for the practice tests."
  - **@לכל / every:** all twelve earlier chapter tiles light and point arrows into a tile '13'. **@כשעתיים / hours:** a clock chip: 'about 2 h + 1 h of practice tests' / 'כשעתיים + שעה למבחני תרגול'.
- `d5` (hold 1.6 s) «נתחיל בתחנת הקרקע: מה היא עושה בכמה הדקות שהלוויין מעליה?»
  - EN: "We start at the ground station: what does it do in the few minutes a satellite is overhead?"
  - Next-topic card: 'Topic 1: the ground station' / 'נושא 1: תחנת הקרקע', with a dish under a short pass arc.
- `END` (silent, 0.8 s). Fade to the background.

### `ch13_t1` · סיכום נושא 1: תחנת הקרקע ותכולותיה

37 rows (31 narrated), 501 words of Hebrew `say` (2,858 characters without niqqud) and 625 English words; about 4:44 in English and 4:21 in Hebrew. 90 vocalized words. Poster: row `d5` at 0.9 (the two columns of the ten-minute pass: a thin S-band bar (1.2 Gbit, a seventh of an image) beside a tall X-band bar (336 Gbit, about 42 images), with "Volume = rate × time" above them and the label "280 times").

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6, a7; B: b1, b2, b3, b4, b5, b6, b7; C: c1, c2, c3, c4; D: d1, d2, d3, d4, d5, d6, d7; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The video follows the meta outline and adds what the topic text holds besides it: the safe-mode example of the chapter's demo, the book's four operational functions and the Sentinel-2 ground network, and the worked example of a ten-minute pass. No change to the outline is needed.


**S · Title**

- `S0` (silent, 1.0 s). Dark frame; a station dish silhouette at the bottom.
- `s1` (hold 0.3 s) «סיכום הנושא הראשון: למה לוויין צריך תחנה על הקרקע, ומה היא עושה בשבילו?»
  - EN: "Topic one in brief: why does a satellite need a station on the ground, and what does it do for it?"
  - topicTitle: kicker 'Chapter 13 · Topic 1 · Summary' / 'פרק 13 · נושא 1 · סיכום', title 'The ground station and what it does' / 'תחנת הקרקע ותכולותיה', the question as subtitle.

**A · One pass in every orbit**

- `a1` «לוויין שאיש לא מדבר איתו הוא גוש מתכת יקר. בתחנת קרקע יש אנטנות, ציוד שידור וקליטה, ומערכות תכנון ועיבוד.»
  - EN: "A satellite nobody talks to is an expensive lump of metal. A ground station has antennas, radio gear, and planning and processing systems."
  - Cross-fade to the orbit seen edge-on around the Earth (C.panel disc). **@גוש / lump:** a satellite alone, greyed, tag 'expensive metal' / 'גוש מתכת יקר'. **@אנטנות / antennas:** a station appears below: dish, racks. **@תכנון / planning:** two more chips: 'planning' / 'תכנון', 'processing' / 'עיבוד'.
- `a2` «ויש לה שני תפקידים: שהלוויין יחיה, ושיעשה את העבודה שלשמה שוגר.»
  - EN: "It has two jobs: keep the satellite alive, and get its work done."
  - **@יחיה / alive:** chip 'keep it alive' / 'לשמור שיחיה' (C.c). **@העבודה / work:** chip 'get the work done' / 'שיעשה את העבודה' (C.a).
- `a3` «אבל הקשר לא רציף. לוויין נמוך נראה מהתחנה רק בזמן חליפה, ובשאר ההקפה יש דממה.»
  - EN: "But contact is not continuous. A low satellite is seen from the station only during a pass. The rest of the orbit is silence."
  - **@רציף / continuous:** a link line from the dish to the satellite blinks and breaks. **@חליפה / pass:** the green pass arc (C.c) over the station. **@דממה / silence:** the rest of the orbit dashed red (C.d), tag 'silence' / 'דממה'.
- `a4` «בגובה של סנטינל 2, 786 ק״מ, הקפה נמשכת כ-100 דקות, והחליפה הארוכה ביותר כ-12.5 דקות: שמינית.»
  - EN: "At Sentinel-2's altitude, seven hundred eighty-six kilometers, an orbit takes about a hundred minutes; the longest pass, about twelve and a half: one eighth."
  - Readouts beside the orbit: '786 km' / '786 ק"מ'. **@הקפה / orbit:** 'orbit about 100 min' / 'הקפה כ-100 דקות' with the satellite lapping. **@והחליפה / longest:** the pass arc at its longest: '12.5 min' / '12.5 דקות'. **@שמינית / eighth:** a pie of the orbit with one eighth in C.c, '1/8'.
- `a5` «ורוב החליפות קצרות יותר. תחנה בקו רוחב בינוני רואה את הלוויין כ-43 דקות ביום, מתוך 1,440.»
  - EN: "Most passes are shorter. A station at a middle latitude sees the satellite about forty-three minutes a day, out of fourteen hundred and forty."
  - **@קצרות / shorter:** several shorter pass arcs, offset sideways. **@כארבעים / forty-three:** a day bar of 1,440 minutes with short green slivers adding up to '43 min' / '43 דקות'. **@אלף / fourteen:** the bar label '1,440' (countTo).
- `a6` «אז רוב הזמן הלוויין לבד. הוא מבצע פקודות מתוזמנות שעלו בחליפה: לצלם בשעה כזאת, להפעיל משדר בשעה אחרת.»
  - EN: "So mostly it is alone, running time-tagged commands from the last pass: image at this time, transmit at that one."
  - **@לבד / alone:** the satellite alone in the dashed silence. **@מתוזמנות / time-tagged:** a command list unrolls beside it, each line with a clock glyph. **@לצלם / image:** lines: 'image at 10:31:05' / 'צילום ב-10:31:05' and 'transmit at 11:02' / 'שידור ב-11:02'.
- `a7` (hold 0.4 s) «כדי ששני השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו UTC.»
  - EN: "For the two clocks to agree, both keep the same time scale, such as UTC."
  - **@השעונים / clocks:** two clocks, satellite and station, side by side, ticking together. **@יו / UTC:** both faces carry 'UTC'.

**B · Survival before operations**

- `T1` (silent, 0.6 s). Cross-fade to a card: 'Survival before operations' / 'שרידות לפני תפעול'.
- `b1` «לוויין הוא יקר, ואי אפשר לתקן אותו בחלל. לכן יש כלל ברזל: שרידות קודמת למבצעיות.»
  - EN: "A satellite is expensive, and nobody can repair it in space. Hence the iron rule: survival comes before operations."
  - **@לתקן / repair:** a wrench glyph over the satellite, struck through. **@שרידות / survival:** the card's title lights (the iron rule).
- `b2` «הכלי הראשון הוא טלמטריה: מתח הסוללה, הזרם מהלוחות, טמפרטורות, הכוון. הכלי השני הוא פקודה, למשל מעבר ליחידת גיבוי.»
  - EN: "The first tool is telemetry: battery voltage, panel current, temperatures, attitude. The second is the command, such as: switch to a backup unit."
  - **@טלמטריה / telemetry:** four telemetry gauges stream down: 'battery voltage' / 'מתח סוללה', 'panel current' / 'זרם פאנלים', 'attitude' / 'הכוון'. **@טמפרטורות / temperatures:** a 'temperatures' / 'טמפרטורות' gauge joins. **@פקודה / command:** an up arrow with a command chip 'switch to backup unit' / 'מעבר ליחידת גיבוי'.
- `b3` «ואם משהו מתקלקל בדממה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את המטע״ד ומפנה את הלוחות לשמש.»
  - EN: "And if something breaks in the silence, the satellite doesn't wait. It goes into safe mode: payload off, panels to the Sun."
  - **@מתקלקל / breaks:** a fault flash on one solar panel during the dashed silence. **@בטוח / safe:** status chip 'SAFE MODE' / 'מצב בטוח'; the payload icon greys out. **@לשמש / Sun:** the panels swing to face a sun glyph.
- `b4` «בהדגמה של הפרק המערך הסולרי נפגע אחרי שלוש שעות. כשש שעות אחר כך הלוויין נכנס לבד למצב בטוח.»
  - EN: "In the chapter's example the solar array fails three hours in. About six hours later, the satellite enters safe mode on its own."
  - The chapter demo as a time line (hours left to right in both versions) with the battery curve above it. **@שלוש / three:** a red fault mark at 3 h. **@כשש / six:** the battery curve falls to the threshold and a 'safe mode' / 'מצב בטוח' marker appears about 6 h later.
- `b5` «אבל התחנה רואה אותו רק בארבע חליפות, ויש ביניהן הפסקה של כמעט עשר שעות. היא מגלה את התקלה כמעט תשע שעות אחריה.»
  - EN: "But the station sees it in only four passes, with a gap of almost ten hours. It finds the fault almost nine hours late."
  - **@בארבע / four:** four green pass blocks on the time line. **@עשר / ten:** a bracket over the longest gap: 'almost 10 h' / 'כמעט 10 שעות'. **@תשע / nine:** a bracket from the fault to the first pass that sees it: 'found almost 9 h late' / 'נמצאה באיחור של כמעט 9 שעות'.
- `b6` «היא מאבחנת, עוברת לגיבוי, ורק אז מוציאה את הלוויין ממצב בטוח.»
  - EN: "It diagnoses, switches to the backup, and only then takes the satellite out of safe mode."
  - **@מאבחנת / diagnoses:** three steps tick in reading order: 'diagnose' / 'אבחון', 'backup' / 'גיבוי'. **@מוציאה / only:** 'out of safe mode' / 'יציאה ממצב בטוח' ticks last.
- `b7` (hold 0.4 s) «אם התקלה קורית אחרי שעה אחת, החליפה הבאה תופסת אותה מיד. אותה תקלה, תוצאה אחרת: הכול תלוי בעיתוי ביחס לחליפות.»
  - EN: "If the fault comes after one hour, the next pass catches it at once. Same fault, different outcome: it all depends on timing against the passes."
  - The fault mark slides to 1 h. **@אחת / one:** a pass block sits right after it. **@תופסת / catches:** the fault is caught: check mark. **@תקלה / Same:** the two time lines side by side: 'same fault, different outcome' / 'אותה תקלה, תוצאה אחרת'.

**C · The operational functions**

- `T2` (silent, 0.6 s). Cross-fade to four empty cards in reading order.
- `c1` «הספר מונה ארבע תכולות מבצעיות: תכנון משימת הצילום, ופיקוד מבצעי שהופך את התכנית לפקודות מתוזמנות.»
  - EN: "The book lists four operational functions. Mission planning. And operational command, which turns the plan into time-tagged commands."
  - **@ארבע / four:** the four cards get numbers. **@תכנון / planning:** card 1 'Mission planning' / 'תכנון משימה'. **@ופיקוד / command:** card 2 'Operational command' / 'פיקוד מבצעי', with a time-tagged list glyph.
- `c2` «עקיבה וקליטה: לכוון אנטנה ולקלוט. וטיפול בתמונה: עיבוד, ארכוב והפצה.»
  - EN: "Tracking and reception: point the antenna and receive. And image handling: processing, archiving and distribution."
  - **@עקיבה / Tracking:** card 3 'Tracking and reception' / 'עקיבה וקליטה'. **@וטיפול / image:** card 4 'Image handling' / 'טיפול בתמונות': processing, archive, distribution.
- `c3` «במשימה גדולה זו לא תחנה אחת. סנטינל 2 מופעל ממרכז בקרה בדרמשטאט, והפקודות עוברות בעיקר דרך קירונה שבשוודיה.»
  - EN: "A big mission has no single station. Sentinel-2 is run from a control center in Darmstadt; its commands go mostly through Kiruna, in Sweden."
  - A map of Europe (north up, not mirrored). **@אחת / single:** one big station glyph splits into several. **@בדרמשטאט / Darmstadt:** a control-centre pin at Darmstadt. **@קירונה / Kiruna:** a command station pin at Kiruna, Sweden, with an up arrow.
- `c4` (hold 0.4 s) «התמונות יורדות לסבאלברד, למאטרה ולמספלומס. תחנת הקרקע של המשימה היא רשת שלמה.»
  - EN: "The images come down to Svalbard, Matera and Maspalomas. The mission's ground station is a whole network."
  - **@לסבאלברד / Svalbard:** three downlink pins: Svalbard, Matera, Maspalomas, each with a down arrow. **@רשת / network:** lines join all five pins: 'a network' / 'רשת'.

**D · Two channels, two rates: TT&C and payload data**

- `T3` (silent, 0.6 s). Cross-fade to the satellite with two pipes down to two dishes.
- `d1` «לשתי העבודות צריך שני ערוצים. ערוץ השליטה, TT&C, חייב לעבוד גם במצב בטוח. לכן הוא איטי ואמין, בתחום S, סביב 2 ג׳יגה-הרץ.»
  - EN: "The two jobs need two channels. The control channel, TT&C, must work even in safe mode, so it is slow and reliable: S band, around two gigahertz."
  - **@טי / TT&C:** the left pipe labelled 'TT&C'. **@איטי / slow:** a slow pulse runs along it; tag 'reliable, works in safe mode' / 'אמין, עובד גם במצב בטוח'. **@אס / S:** band chip 'S · about 2 GHz' / 'S · כ-2 ג׳יגה-הרץ' and a wide antenna.
- `d2` «התמונות עוברות בערוץ נתוני המטע״ד: מהיר, בתחום X, סביב 8 ג׳יגה-הרץ, עם אנטנה מכוונת.»
  - EN: "The images go over the payload-data channel: fast, in X band around eight gigahertz, with a pointed antenna."
  - **@המטעד / payload-data:** the right pipe labelled 'payload data' / 'נתוני מטע"ד', a dense fast stream. **@אקס / X:** band chip 'X · about 8 GHz' / 'X · כ-8 ג׳יגה-הרץ' and a narrow pointed beam.
- `d3` «בסנטינל 2 ה-S עולה ב-64 קילו-ביט ויורד ב-2 מגה-ביט בשנייה. ה-X יורד ב-560.»
  - EN: "On Sentinel-2, S goes up at sixty-four kilobits per second and down at two megabits. X comes down at five hundred sixty."
  - Rate chips on the pipes: **@בשישים / sixty-four:** 'S up: 64 kbit/s' / 'S למעלה: 64 קילו-ביט בשנייה'. **@בשניים / two:** 'S down: 2 Mbit/s' / 'S למטה: 2 מגה-ביט בשנייה'. **@בחמש / hundred:** 'X down: 560 Mbit/s' / 'X למטה: 560 מגה-ביט בשנייה'.
- `d4` «דוגמה: חליפה של עשר דקות. נפח שווה קצב כפול זמן.»
  - EN: "A worked example: a ten-minute pass. Volume equals rate times time."
  - **@עשר / ten-minute:** a stopwatch '10 min' / '10 דקות'. **@נפח / Volume:** the word formula 'Volume = rate × time' / 'נפח = קצב × זמן'.
- `d5` «ה-S מוריד 1.2 ג׳יגה-ביט, כשביעית מצילום אחד. ה-X מוריד 336 ג׳יגה-ביט, כ-42 צילומים: פי 280.»
  - EN: "S brings down one point two gigabits, about a seventh of one image. X brings down three hundred thirty-six gigabits, about forty-two images: two hundred eighty times more."
  - Two columns grow from a common base: **@אחת / one:** S: '1.2 Gbit · 1/7 of an image' / '1.2 ג׳יגה-ביט · שביעית צילום'. **@שלוש / three:** X: '336 Gbit · 42 images' / '336 ג׳יגה-ביט · 42 צילומים', a stack of image tiles. **@מאתיים / eighty:** a brace '× 280'.
- `d6` «ובכל זאת, בערוץ ה-S עולים בחליפה כ-38 מגה-ביט של פקודות. פקודות קצרות, ולכן קצב נמוך מספיק לשליטה.»
  - EN: "Still, up the S channel go about thirty-eight megabits of commands. Commands are short, so a slow rate is enough for control."
  - **@כשלושים / thirty-eight:** an up arrow on the S pipe: '38 Mbit of commands' / '38 מגה-ביט פקודות'. **@מספיק / enough:** a check mark: 'enough for control' / 'מספיק לשליטה'.
- `d7` (hold 0.4 s) «ושני הצדדים מדברים בשפה משותפת: תקני CCSDS, של ועדה בין-לאומית של סוכנויות חלל. בזכותם תחנה של סוכנות אחת משרתת לוויין של סוכנות אחרת.»
  - EN: "And both sides speak a common language: the CCSDS standards, set by a committee of space agencies. With them, one agency's station can serve another's satellite."
  - **@בשפה / language:** a speech-bubble glyph between satellite and station. **@סי / CCSDS:** it reads 'CCSDS'. **@משרתת / serve:** a second satellite with another agency's colour is served by the same dish.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: לוויין נמוך מדבר עם תחנה רק בחליפות קצרות, ובשאר הזמן עובד לבד לפי פקודות מתוזמנות.»
  - EN: "Three things to take away. One: a low satellite talks to a station only in short passes, and the rest of the time works alone, by time-tagged commands."
  - takeaways card 1 of 3. **@אחד / One:** the card: a pass arc and a command list. **@לבד / alone:** 'alone' / 'לבד' under the dashed silence.
- `e2` «שניים: שרידות קודמת למבצעיות.»
  - EN: "Two: survival comes before operations."
  - **@שניים / Two:** card 2: 'survival before operations' / 'שרידות לפני תפעול'.
- `e3` (hold 0.5 s) «שלושה: TT&C איטי ואמין לשליטה, וערוץ מטע״ד מהיר לתמונות.»
  - EN: "Three: slow, reliable TT&C for control, and a fast payload-data channel for images."
  - **@שלושה / Three:** card 3: the two pipes. **@מהיר / fast:** the X pipe glows.
- `e4` «אבל איך מורידים 560 מגה-ביט בשנייה ממשדר של כמה וואטים, ממרחק של אלפי קילומטרים?»
  - EN: "But how do you bring down five hundred sixty megabits per second from a few-watt transmitter, thousands of kilometers away?"
  - **@חמש / five:** readout '560 Mbit/s' / '560 מגה-ביט בשנייה' over a long dashed line from a tiny satellite. **@וואטים / few-watt:** a small transmitter glyph: 'a few watts' / 'כמה וואטים'; a question mark.
- `e5` (hold 1.6 s) «בנושא הבא: אנטנות, וצלחת שמרכזת את כל האנרגיה לכיוון אחד.»
  - EN: "Next topic: antennas, and a dish that gathers all the energy into one direction."
  - nextUp card: 'Next topic' / 'בנושא הבא'. **@אנטנות / antennas:** title 'Antennas' / 'אנטנות' with a dish glyph. **@אחד / one:** the dish gathers rays into one direction.
- `END` (silent, 0.8 s). Fade.

### `ch13_t2` · סיכום נושא 2: אנטנות

37 rows (30 narrated), 518 words of Hebrew `say` (2,876 characters without niqqud) and 625 English words; about 4:45 in English and 4:30 in Hebrew. 126 vocalized words. Poster: row `c5` at 0.9 (the dish cross-section with the feed at the focus and parallel rays meeting there, beside the formula G = η(πD/λ)² and the worked example "7.5 m · X · 200 λ · about 54 dBi").

Takes (the same in both languages): A: s1, a1, a2, a3, a4, b1, b2, b3, b4; C: c1, c2, c3, c4, c5, c6, c7, c8; D: d1, d2, d3, d4, d5; E: e1, e2, e3, e4; F: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the meta outline in the order of the topic's sections. It adds the two corrections of the course book (most antennas have no dish, and the dish concentrates; efficiency is the share that works) and the worked 7.5 m example. No change needed.


**S · Title**

- `S0` (silent, 1.0 s). Dark frame; a dish silhouette with a faint beam.
- `s1` (hold 0.3 s) «סיכום הנושא השני: איך צלחת אחת שומעת לחישה מלוויין במרחק אלפי קילומטרים?»
  - EN: "Topic two in brief: how does one dish hear a whisper from thousands of kilometers away?"
  - topicTitle: 'Chapter 13 · Topic 2 · Summary' / 'פרק 13 · נושא 2 · סיכום', 'Antennas' / 'אנטנות', the question as subtitle.

**A · What an antenna does**

- `a1` «לוויין משדר וואטים בודדים, כמו נורת לד, ממרחק של עד שלושת אלפים ק״מ. אם האנרגיה תתפזר לכל הכיוונים, יגיע מעט מדי.»
  - EN: "A satellite sends a few watts, like an LED bulb, from up to three thousand kilometers. Spread every way, too little would arrive."
  - A satellite (left) and a station (right), far apart; a dashed distance line 'up to 3,000 km' / 'עד 3,000 ק"מ'. **@וואטים / watts:** an LED bulb glyph on the satellite: 'a few watts' / 'כמה וואטים'. **@אלפים / thousand:** the distance line draws out. **@תתפזר / every:** energy rings spread every way; only a speck reaches the dish.
- `a2` «אנטנה ממירה זרם חשמלי משתנה לגל, ובקליטה, גל לזרם.»
  - EN: "An antenna turns an alternating current into a wave, and a received wave back into current."
  - **@זרם / current:** a rod with an alternating current arrow; wave crests leave it. **@ובקליטה / received:** the arrow flips: crests arrive and a small current flows.
- `a3` «מוט באורך חצי גל משדר כמעט לכל הצדדים. רוב האנטנות בעולם הן כאלה, בלי צלחת.»
  - EN: "A half-wave rod sends almost every way. Most antennas are like that, with no dish."
  - **@מוט / rod:** a half-wave rod with its doughnut pattern (side view). **@רוב / Most:** a strip of everyday antennas without a dish (a rod, a phone, a flat patch), tag 'most antennas' / 'רוב האנטנות'.
- `a4` (hold 0.3 s) «כדי לשדר לכיוון אחד, אנטנה צריכה להיות גדולה ביחס לאורך הגל: 3.7 ס״מ בתחום X. הדרך הזולה היא מראה.»
  - EN: "To beam one way, an antenna must be large against the wavelength, three point seven centimeters in X band. The cheap way: a mirror."
  - **@גדולה / large:** an aperture growing against the wavelength; the pattern narrows. **@שלוש / three:** a ruler: 'X: 3.7 cm' / 'X: 3.7 ס"מ'. **@מראה / mirror:** a curved mirror appears behind a small rod: the cheap way.

**B · The dish focuses waves**

- `T1` (silent, 0.6 s). Cross-fade to the dish cross-section (axis left to right, not mirrored).
- `b1` «במוקד הצלחת יש קופסה קטנה, המזין. היא האנטנה עצמה, והצלחת היא מחזיר: מראה פרבולית.»
  - EN: "At the focus sits a small box, the feed: the antenna itself. The dish is a reflector, a parabolic mirror."
  - **@המזין / feed:** a box at the focus: 'feed = the antenna' / 'מזין = האנטנה'. **@מחזיר / reflector:** the dish surface lights: 'reflector' / 'מחזיר'.
- `b2` «גל שמגיע לאורך הציר מגיע למוקד באותו מופע, כי הדרך של כל קרן שווה. האות הוא סכום של כל הצלחת.»
  - EN: "Along the axis every ray travels the same distance, so all reach the focus in phase. The signal is the sum of the whole dish."
  - **@הציר / axis:** parallel rays come in along the axis. **@שווה / same:** each ray's path to the focus shows the same length tick. **@סכום / sum:** at the focus the crests add: a tall sum bar.
- `b3` «בהטיה של ארבע מעלות הסכום יורד ביותר מחצי. הצלחת שומעת היטב רק את הכיוון שאליו היא מכוונת.»
  - EN: "Tilt the wave four degrees, and the sum falls by more than half. The dish hears well only where it points."
  - **@ארבע / four:** the incoming wave tilts by '4°' / '4 מעלות' (angle arc). **@רק / only:** the sum bar falls below half; chip 'hears only where it points' / 'שומעת רק לאן שהיא מכוונת'.
- `b4` (hold 0.4 s) «הספר כותב שלרוב האנטנות יש צלחת, ושהיא מפזרת את הגלים. בפועל לרובן אין, והצלחת מרכזת: היא הופכת את מה שהמזין מפזר לאלומה צרה.»
  - EN: "The book says most antennas have a dish, and that it scatters waves. In fact most have none, and the dish concentrates: it turns the feed's spread into a narrow beam."
  - Two cards in reading order: **@הספר / book:** 'The book: most antennas have a dish; it scatters' / 'בספר: לרוב האנטנות צלחת, והיא מפזרת' (C.muted). **@אין / none:** 'The chapter: most have none' / 'בפרק: לרובן אין' (C.c). **@לאלומה / beam:** 'the dish concentrates the feed's spread into a beam' / 'הצלחת מרכזת את הפיזור של המזין לאלומה', with the beam drawn.

**C · Gain and beamwidth**

- `T2` (silent, 0.6 s). Cross-fade to an isotropic sphere beside a beam of the same total power.
- `c1` «שבח: פי כמה האנטנה משדרת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה איזוטרופית שמשדרת שווה לכל הכיוונים.»
  - EN: "Gain: how many times stronger an antenna sends in its best direction than an isotropic one, sending equally every way."
  - **@שבח / Gain:** the beam's peak labelled 'gain' / 'שבח'. **@איזוטרופית / isotropic:** the sphere labelled 'isotropic' / 'איזוטרופית'.
- `c2` (hold 0.3 s) «השבח לא מוסיף אנרגיה. אנטנה היא לא מגבר: מה שהולך לכיוון אחד נלקח מכל השאר.»
  - EN: "Gain adds no energy; an antenna is no amplifier. What goes one way is taken from all the others."
  - **@אנרגיה / energy:** an energy meter equal on both sides. **@מגבר / amplifier:** an amplifier glyph struck through: 'not an amplifier' / 'לא מגבר'. **@נלקח / taken:** the sphere's sides dim where the beam takes from them.
- `c3` «לצלחת: G שווה η כפול πD חלקי λ, בריבוע: D הקוטר, λ אורך הגל, η הנצילות. ביחידות dBi: דציבלים ביחס לאיזוטרופית.»
  - EN: "For a dish, G equals eta times pi D over lambda, squared: D the diameter, lambda the wavelength, eta the efficiency. In dBi: decibels over isotropic."
  - **@שווה / equals:** bigFormula 'G = η(πD/λ)²'. **@הקוטר / diameter:** D, λ and η get their terms one by one: 'diameter' / 'קוטר', 'wavelength' / 'אורך גל', 'efficiency' / 'נצילות'. **@ביחידות / dBi:** unit chip 'dBi = dB over isotropic' / 'dBi = דציבל מעל איזוטרופית'.
- `c4` «רוחב האלומה: הזווית בין שתי נקודות חצי העוצמה, 3 דציבל מתחת לשיא: בערך 70λ/D מעלות.»
  - EN: "Beamwidth is the angle between the half-power points, three decibels down: about seventy lambda over D, in degrees."
  - A pattern plot (angle to the right, decibels up). **@חצי / half-power:** the two half-power points marked at minus 3 dB. **@שבעים / seventy:** '≈ 70λ/D degrees' / 'כ-70λ/D מעלות' (written as a word in Hebrew, no lone sign).
- `c5` «דוגמה: צלחת של 7.5 מטר בתחום X היא 200 אורכי גל. השבח שלה כ-54 dBi: ריכוז של פי רבע מיליון.»
  - EN: "Example: a seven-and-a-half-meter dish in X band spans two hundred wavelengths. Gain: about fifty-four dBi, a quarter of a million times."
  - Worked example card. **@שבעה / seven-and-a-half-meter:** a 7.5 m dish drawn to its X wavelength. **@מאתיים / two:** 'D = 200 λ'. **@כחמישים / fifty-four:** '≈ 54 dBi' (countTo). **@רבע / quarter:** '× 250,000' / 'פי 250,000'.
- `c6` «האלומה שלה רחבה כשליש מעלה: במרחק 1,000 ק״מ, עיגול בקוטר של כשישה קילומטרים.»
  - EN: "Its beam is a third of a degree: at a thousand kilometers, a circle some six kilometers across."
  - **@כשליש / third:** the beam drawn as a thin wedge: 'a third of a degree' / 'שליש מעלה'. **@כשישה / six:** at 1,000 km a circle 'about 6 km' / 'כ-6 ק"מ'.
- `c7` «חצי מהקוטר: רבע מהשבח, 6 דציבל פחות, ואלומה רחבה פי שניים. בתחום S אותה צלחת נותנת 43 dBi.»
  - EN: "Half the diameter: a quarter of the gain, six decibels less, and twice the beam. In S band the same dish gives forty-three dBi."
  - A second dish, half the diameter. **@רבע / quarter:** its gain bar is a quarter: '−6 dB'. **@שניים / twice:** its beam wedge doubles. **@ארבעים / forty-three:** chip 'same dish, S band: 43 dBi' / 'אותה צלחת, S: 43 dBi'.
- `c8` (hold 0.4 s) «לכן צלחת גדולה צריך לכוון בדיוק.»
  - EN: "So a big dish must be pointed precisely."
  - **@בדיוק / precisely:** a pointing arrow with a crosshair on the satellite.

**D · Efficiency and the radiation pattern**

- `T3` (silent, 0.6 s). Cross-fade to the dish aperture seen face-on.
- `d1` «אף צלחת לא מנצלת את כל השטח: ההארה לא אחידה, והזרועות מסתירות. הנצילות, החלק שעובד, היא בדרך כלל 55% עד 70%.»
  - EN: "No dish uses all its area: the lighting is uneven, and the arms block some. Efficiency, the share that works, is usually fifty-five to seventy percent."
  - **@השטח / area:** the aperture lit unevenly, brighter at the centre. **@והזרועות / arms:** the feed arms cast shadows. **@חמישים / fifty-five:** a bar 'efficiency 55 to 70 percent' / 'נצילות 55 עד 70 אחוז'.
- `d2` (hold 0.3 s) «הספר מגדיר יעילות כמה שמתבזבז. זה הפוך: בנצילות של 60%, הולכים לאיבוד 40%.»
  - EN: "The book calls efficiency the waste. It is the reverse: at sixty percent, forty percent is lost."
  - **@שמתבזבז / waste:** book card 'efficiency = what is wasted' / 'יעילות = מה שמתבזבז' (C.muted, struck). **@ארבעים / forty:** a 60/40 bar: '60% used, 40% lost' / '60% מנוצל, 40% אובד'.
- `d3` «עקום הקרינה, בדציבלים: אונה ראשית, ולצידה אונות צד.»
  - EN: "The radiation pattern, in decibels: a main lobe, and beside it, side lobes."
  - The pattern in decibels (angle right, dB up). **@עקום / pattern:** the curve draws. **@אונה / main:** the main lobe fills C.a. **@אונות / side:** the side lobes fill C.d.
- `d4` «בהארה אחידה אונת הצד הראשונה נמוכה ב-17.6 דציבל: בצלחת של 7.5 מטר זה עדיין כ-38 dBi לכיוון לא רצוי. משם נכנס רעש.»
  - EN: "With even lighting the first side lobe is seventeen point six decibels down: on our dish, still thirty-eight dBi toward where we don't want. Noise gets in."
  - **@בשבעה / seventeen:** first side lobe marked '−17.6 dB'. **@כשלושים / thirty-eight:** readout 'still ≈ 38 dBi' / 'עדיין כ-38 dBi'. **@רעש / Noise:** noise dots leak in through the side lobe.
- `d5` (hold 0.4 s) «החלשה בשוליים מורידה את אונות הצד ל-24.6 דציבל, אבל הנצילות יורדת ל-75% והאלומה מתרחבת. זו פשרה.»
  - EN: "Weaken the rim, and side lobes fall to twenty-four point six decibels down, but efficiency drops to seventy-five percent and the beam widens. A trade-off."
  - **@בשוליים / rim:** the aperture lighting fades at the rim. **@לעשרים / twenty-four:** side lobes drop to '−24.6 dB'. **@לשבעים / seventy-five:** chip 'efficiency 75%' / 'נצילות 75%'; the main lobe widens. **@פשרה / trade-off:** a balance glyph: 'trade-off' / 'פשרה'.

**E · Polarization**

- `T4` (silent, 0.6 s). Cross-fade to a field arrow in front of a dish.
- `e1` «ולבסוף, קיטוב: הכיוון שבו השדה החשמלי מתנודד. ליניארי, לאורך קו, או מעגלי, שמסתובב פעם בכל מחזור.»
  - EN: "Last, polarization: the direction the electric field swings. Linear, along one line, or circular, turning once a cycle."
  - **@קיטוב / polarization:** the arrow swings: 'polarization' / 'קיטוב'. **@ליניארי / Linear:** it swings along one line: 'linear' / 'קווי'. **@מעגלי / circular:** it turns once a cycle: 'circular' / 'מעגלי'.
- `e2` «אנטנה ליניארית בזווית לגל מאבדת כמו ריבוע הקוסינוס: חצי ב-45 מעלות, 3 דציבל, וכמעט הכול ב-90.»
  - EN: "A linear antenna at an angle to the wave loses as cosine squared: half at forty-five degrees, three decibels; almost all at ninety."
  - A linear antenna at an angle to the wave. **@הקוסינוס / cosine:** the cos² curve (angle right). **@בארבעים / forty-five:** a dot at 45: 'half, −3 dB' / 'חצי, 3 דציבל פחות'. **@בתשעים / ninety:** a dot at 90: 'almost all lost' / 'כמעט הכול אובד'.
- `e3` «והיונוספרה מסובבת את הקיטוב: סיבוב פאראדיי. ב-UHF יותר מסיבוב וחצי, בתחום S כ-20 מעלות, ובתחום X פחות משתיים.»
  - EN: "And the ionosphere turns the polarization: Faraday rotation. At UHF, over a turn and a half; in S band, about twenty degrees; in X, under two."
  - **@והיונוספרה / ionosphere:** an ionosphere band between satellite and station. **@פארדיי / Faraday:** the field arrow turns as it crosses: 'Faraday rotation' / 'סיבוב פאראדיי'. **@ביו / UHF:** chip 'UHF: more than 1.5 turns' / 'UHF: יותר מסיבוב וחצי'. **@אקס / X:** chips 'S: about 20 degrees' / 'S: כ-20 מעלות' and 'X: under 2' / 'X: פחות משתיים'.
- `e4` (hold 0.4 s) «הפתרון: קיטוב מעגלי. לשדה שמסתובב אין זווית לפספס, בתנאי שכיוון הסיבוב מתאים. לכן תחנות בונות מזינים לשני הכיוונים.»
  - EN: "The fix is circular polarization: a turning field has no angle to miss, if the sense of turning matches. So stations build feeds for both senses."
  - **@מעגלי / circular:** a circular arrow passes the band unchanged. **@זווית / angle:** the 'angle' / 'זווית' label struck through; sense chips 'right' / 'ימני' and 'left' / 'שמאלי' must match. **@לשני / both:** a feed with two ports, one per sense.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: האנטנה היא המזין, והצלחת היא מראה. שבח הוא ריכוז, לא הגברה.»
  - EN: "Three things to take away. One: the antenna is the feed, and the dish is a mirror. Gain is concentration, not amplification."
  - **@אחד / One:** card 1: feed at the focus, dish as mirror. **@שבח / Gain:** 'gain = concentration' / 'שבח = ריכוז'.
- `f2` «שניים: קוטר כפול או תדר כפול נותנים פי ארבעה שבח, 6 דציבל, ואלומה צרה בחצי.»
  - EN: "Two: double the diameter or the frequency, and gain grows four times, six decibels, as the beam halves."
  - **@שניים / Two:** card 2: two dishes. **@ארבעה / four:** '× 4, +6 dB'. **@בחצי / halves:** the beam halves.
- `f3` (hold 0.5 s) «שלושה: אונות צד הן מחיר, וקיטוב מעגלי חסין לסיבוב הלוויין ולסיבוב פאראדיי.»
  - EN: "Three: side lobes are a price, and circular polarization ignores both the satellite's spin and Faraday rotation."
  - **@שלושה / Three:** card 3: side lobes in C.d. **@וקיטוב / circular:** a circular arrow.
- `f4` (hold 1.6 s) «בנושא הבא: מעקב. איך אלומה של שליש מעלה עוקבת אחרי לוויין שחוצה את השמיים, ומה קורה בדיוק מעל הראש.»
  - EN: "Next topic: tracking. How a beam a third of a degree wide follows a satellite across the sky, and what happens overhead."
  - nextUp card. **@מעקב / tracking:** title 'Tracking' / 'מעקב'. **@שליש / third:** a third-of-a-degree beam following a dot across a sky arc. **@הראש / overhead:** the dot passes overhead; a question mark.
- `END` (silent, 0.8 s). Fade.

### `ch13_t3` · סיכום נושא 3: מעקב

34 rows (26 narrated), 513 words of Hebrew `say` (2,880 characters without niqqud) and 629 English words; about 4:44 in English and 4:25 in Hebrew. 121 vocalized words. Poster: row `b3` at 0.9 (the sky dome seen from above, north up, with a near-zenith pass cutting across the centre, the red keyhole circle around the zenith and the azimuth-rate readout "10 degrees a second at 87, 30 at 89").

Takes (the same in both languages): A: s1, s2, a1, a2, a3, a4; B: b1, b2, b3, b4; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, e1, e2; F: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the meta outline and adds the geostationary case (the last section of the topic). The topic's aside on amateur Yagi antennas (SatNOGS) is left to topic 5, where the network is named. No change needed.


**S · Title**

- `S0` (silent, 1.0 s). Dark frame; a sky dome outline.
- `s1` (hold 0.3 s) «סיכום הנושא השלישי: איך מכוונים צלחת צרה אל לוויין שחולף בשמיים במהירות 7 ק״מ בשנייה?»
  - EN: "Topic three in brief: how do you point a narrow dish at a satellite racing across the sky at seven kilometers a second?"
  - topicTitle: 'Chapter 13 · Topic 3 · Summary' / 'פרק 13 · נושא 3 · סיכום', 'Tracking' / 'מעקב', the question; readout '7 km/s' / '7 ק"מ בשנייה'.
- `s2` «האלומה של צלחת גדולה בתחום X רחבה כשליש מעלה, צרה מהירח, והלוויין חוצה את השמיים בפחות מ-13 דקות.»
  - EN: "The beam of a big X-band dish is a third of a degree, narrower than the Moon, and the satellite crosses the sky in under thirteen minutes."
  - **@כשליש / third:** a beam wedge 'a third of a degree' / 'שליש מעלה'. **@מהירח / Moon:** the Moon's disc beside it, larger. **@משלוש / thirteen:** a satellite crossing the dome; stopwatch 'under 13 min' / 'פחות מ-13 דקות'.

**A · Azimuth and elevation**

- `T1` (silent, 0.6 s). Cross-fade to the sky dome from above (north up, zenith in the centre; never mirrored).
- `a1` «כדי לכוון צריך שתי זוויות: הגבהה מעל האופק, ואזימוט לאורכו, מהצפון בכיוון השעון.»
  - EN: "Pointing takes two angles: elevation above the horizon, and azimuth along it, from north, clockwise."
  - **@שתי / two:** two angle arcs on a side view of a dish. **@הגבהה / elevation:** 'elevation' / 'הגבהה' above the horizon. **@ואזימוט / azimuth:** 'azimuth' / 'אזימוט' along the horizon. **@מהצפון / north:** a north arrow and a clockwise arc from it.
- `a2` «רוב הצלחות מסתובבות בדיוק על שני הצירים האלה.»
  - EN: "Most dishes turn on exactly these two axes."
  - **@הצירים / axes:** a dish with its two axes highlighted: 'az-el mount' / 'הרכבת אזימוט-הגבהה'.
- `a3` «בחליפה עם שיא של 40 מעלות שתי הזוויות משתנות לאט: האזימוט מסתובב בפחות מחצי מעלה בשנייה. כל מנוע עומד בזה.»
  - EN: "In a pass that peaks at forty degrees, both angles change slowly: the azimuth turns under half a degree a second. Any motor can do that."
  - A pass on the dome peaking at 40. **@ארבעים / forty:** the peak marked '40°' / '40 מעלות'. **@מחצי / half:** azimuth-rate readout 'under 0.5°/s' / 'פחות מחצי מעלה בשנייה'. **@מנוע / motor:** a motor glyph with a check mark.
- `a4` (hold 0.3 s) «ולפי לוח החליפות, הצלחת מחכה באזימוט הנכון עוד לפני שהלוויין מופיע.»
  - EN: "And from the pass schedule, the dish is already waiting at the right azimuth before the satellite appears."
  - **@לוח / schedule:** a pass-schedule table row. **@מחכה / waiting:** the dish parked at the rise azimuth, a clock ticking.

**B · The zenith pass and the keyhole**

- `T2` (silent, 0.6 s). Cross-fade to a pass straight through the centre of the dome.
- `b1` «החליפה הטובה ביותר לקישור עוברת ממש מעל הראש: טווח קצר, אטמוספרה דקה. והיא גם הקשה ביותר למעקב.»
  - EN: "The best pass for the link goes straight overhead: short range, thin air. It is also the hardest to track."
  - **@הראש / overhead:** the pass crosses the zenith; chips 'short range' / 'טווח קצר', 'thin air' / 'אוויר דק'. **@הקשה / hardest:** chip 'hardest to track' / 'הכי קשה למעקב' (C.d).
- `b2` «בשיא של 87 מעלות, באמצע החליפה הצלחת צריכה להסתובב כעשר מעלות בשנייה. ב-89, שלושים. ובדיוק דרך הזניט, האזימוט קופץ ב-180 ברגע אחד.»
  - EN: "At an eighty-seven-degree peak, the dish must turn about ten degrees a second mid-pass; at eighty-nine, thirty. Through the zenith, the azimuth jumps one-eighty at once."
  - An azimuth-rate graph against time beside the dome. **@שמונים / eighty-seven-degree:** the 87 pass: a peak 'about 10°/s' / 'כ-10 מעלות בשנייה'. **@כעשר / ten:** the peak marked. **@בשמונים / eighty-nine:** the 89 pass: '30°/s' / '30 מעלות בשנייה'. **@הזניט / zenith:** through the zenith: a 180 jump drawn as a vertical step.
- `b3` «צלחת של כמה טונות לא מסתובבת כך. האזור ליד הזניט, שבו מנוע האזימוט לא עומד בקצב, נקרא בור המנעול. ככל שהלוויין נמוך יותר, הוא רחב יותר.»
  - EN: "A dish of several tons can't turn that fast. The area near the zenith where the azimuth motor falls behind is the keyhole. The lower the satellite, the wider it gets."
  - **@טונות / tons:** a heavy dish glyph 'several tons' / 'כמה טונות'. **@בור / keyhole:** a red circle round the zenith: 'keyhole' / 'בור המנעול'. **@נמוך / lower:** a lower satellite: the circle widens.
- `b4` (hold 0.4 s) «הפתרונות: לוותר על כמה שניות, להוסיף ציר שלישי, או צלחת X-Y שמעבירה את בור המנעול לאופק.»
  - EN: "The fixes: lose a few seconds, add a third axis, or use an X-Y mount, which moves the keyhole to the horizon."
  - Three chips in reading order: **@שניות / seconds:** 'lose a few seconds' / 'לוותר על כמה שניות'. **@שלישי / third:** 'a third axis' / 'ציר שלישי'. **@לאופק / horizon:** 'X-Y mount' / 'הרכבת X-Y': the keyhole slides to the horizon.

**C · Program track and autotrack**

- `T3` (silent, 0.6 s). Cross-fade to a table of azimuth and elevation per second.
- `c1` «לאן לכוון? מעקב לפי תכנית: אזימוט והגבהה לכל שנייה, שחושבו מראש מהמסלול.»
  - EN: "Where to point? Program track: azimuth and elevation for every second, computed in advance from the orbit."
  - **@מעקב / Program:** title 'program track' / 'מעקב לפי תכנית'. **@מראש / advance:** the table fills from an orbit glyph, ahead of time.
- `c2` «ב-TLE השגיאה כקילומטר ביום הפרסום, וגדלה בקילומטר עד שלושה ביום. קילומטר במרחק 1,000 ק״מ הוא 0.06 מעלות.»
  - EN: "With a TLE, the error is about a kilometer on day one, growing one to three kilometers a day. One kilometer at a thousand is point zero six degrees."
  - **@בטי / TLE:** 'TLE' card: error '≈ 1 km on day one' / 'כקילומטר ביום הראשון'. **@וגדלה / growing:** the error bar grows '1 to 3 km a day' / '1 עד 3 ק"מ ביום'. **@אפס / point:** '1 km at 1,000 km = 0.06°' / '1 ק"מ ב-1,000 ק"מ = 0.06 מעלה'.
- `c3` «האם זה הרבה? לצלחת של 2.4 מטר בתחום S, עם אלומה של כמעט 4 מעלות, זה לא משנה.»
  - EN: "Is that a lot? A two-point-four-meter S-band dish, with a beam of almost four degrees, doesn't mind."
  - Three beams to scale, each with the same error dot. **@שתיים / two-point-four-meter:** the 2.4 m S dish beam: 'almost 4°' / 'כמעט 4 מעלות'. **@ארבע / four:** the dot sits well inside: check mark.
- `c4` «בצלחת של 7.5 מטר בתחום X, שלושה קילומטרים כבר עולים חצי מהאות, 3 דציבל. בתחום Ka, עם אלומה של עשירית מעלה, גם קילומטר אחד עולה יותר מ-3 דציבל.»
  - EN: "On the seven-and-a-half-meter X-band dish, three kilometers already cost half the signal, three decibels. At Ka band, with a beam a tenth of a degree wide, even one kilometer costs more than three."
  - **@שלושה / three:** the 7.5 m X beam with a 3 km error: '−3 dB'. **@קיי / Ka:** the Ka beam 'a tenth of a degree' / 'עשירית מעלה'. **@אחד / one:** even 1 km: 'more than −3 dB' / 'יותר מ-3 דציבל'.
- `c5` «זה הפסד הצבעה: בקירוב 12 כפול e חלקי θ, בריבוע, בדציבלים. e היא שגיאת ההצבעה, θ רוחב האלומה. שגיאה של חצי רוחב אלומה עולה 3 דציבל.»
  - EN: "That is pointing loss: about twelve times e over theta, squared, in decibels, where e is the pointing error and theta the beamwidth. Half a beamwidth off costs three decibels."
  - **@הפסד / pointing:** bigFormula 'L ≈ 12 (e/θ)² dB', e and θ named: 'pointing error' / 'שגיאת הכוון', 'beamwidth' / 'רוחב אלומה'. **@שתים / twelve:** '12' highlighted. **@חצי / Half:** the curve with the point 'e = θ/2: 3 dB' / 'e = θ/2: הפסד של 3 דציבל'.
- `c6` (hold 0.4 s) «לכן צלחות גדולות מוסיפות מעקב עצמי: המזין מודד לאיזה צד של האלומה הלוויין נמצא, והמנועים מתקנים לפי האות. משתמשים בשניהם.»
  - EN: "So big dishes add autotrack: the feed senses which side of the beam the satellite is on, and the motors follow the signal. Stations use both."
  - **@מעקב / autotrack:** title 'autotrack' / 'מעקב אוטומטי'. **@צד / side:** the feed senses the side: a left-right meter. **@בשניהם / both:** both chips together: 'program + autotrack' / 'תכנית + אוטומטי'.

**D · Doppler on reception**

- `T4` (silent, 0.6 s). Cross-fade to a range-rate curve across a pass (time to the right).
- `d1` «גם כשהכיוון מושלם, האות מגיע בתדר אחר: דופלר. הלוויין מתקרב עד אמצע החליפה ואז מתרחק, במהירות של עד 6.6 ק״מ בשנייה לאורך קו הראייה.»
  - EN: "And the signal arrives shifted: Doppler. The satellite approaches until mid-pass, then recedes, at up to six point six kilometers a second along the line of sight."
  - **@דופלר / Doppler:** title 'Doppler' / 'דופלר'. **@מתקרב / approaches:** the satellite approaches: the curve above zero. **@שש / six:** peak readout '6.6 km/s' / '6.6 ק"מ בשנייה'.
- `d2` «בתחום X ההסטה מגיעה ל-179 קילו-הרץ לכל כיוון, ובתחום S לכ-50. היא משתנה הכי מהר באמצע החליפה: בחליפת זניט כ-1.7 קילו-הרץ בכל שנייה.»
  - EN: "In X band the shift reaches a hundred seventy-nine kilohertz each way; in S band, about fifty. It changes fastest mid-pass: about one point seven kilohertz every second on a zenith pass."
  - A frequency-shift curve. **@למאה / hundred:** X: '±179 kHz' / 'עד 179 קילו-הרץ לכל כיוון'. **@לכחמישים / fifty:** S: 'about ±50' / 'כ-50 לכל כיוון'. **@מהר / fastest:** the steepest point mid-pass glows. **@כאחת / one:** '1.7 kHz every second' / '1.7 קילו-הרץ בכל שנייה'.
- `d3` «המקלט ננעל על התדר הנודד בלולאה. ובשידור ללוויין, התחנה מזיזה את התדר שלה מראש.»
  - EN: "The receiver locks onto the moving frequency with a loop. Uplinking, the station shifts its own frequency in advance."
  - **@בלולאה / loop:** a loop glyph locks on the moving frequency. **@ובשידור / Uplinking:** an uplink arrow with a pre-shift tick.
- `d4` (hold 0.4 s) «ולדופלר יש גם צד מועיל: מההסטה המדויקת מחשבים את מהירות הלוויין לאורך קו הראייה. זה ה-Tracking שב-TT&C, אחד הכלים לקביעת המסלול.»
  - EN: "And Doppler is useful too: the exact shift gives the satellite's speed along the line of sight. That is the Tracking in TT&C, one of the tools that fix the orbit."
  - **@מועיל / useful:** a check mark: 'useful' / 'מועיל'. **@מהירות / speed:** the shift turns into a speed arrow along the line of sight. **@הטרקינג / Tracking:** 'TT&C' with the first T lit: 'Tracking'.

**E · A geostationary satellite: a dish that does not move**

- `T5` (silent, 0.6 s). Cross-fade to a geostationary satellite over a rooftop.
- `e1` «כל זה נכון ללוויין נמוך. לוויין גאוסטציונרי עומד במקום בשמיים: מכוונים פעם אחת, אין חליפות וכמעט אין דופלר. לכן צלחת טלוויזיה על הגג לא זזה.»
  - EN: "All this is for a low satellite. A geostationary one stands still in the sky: point once, no passes, almost no Doppler. That is why a TV dish on a roof never moves."
  - **@גאוסטציונרי / geostationary:** the satellite fixed in the sky. **@פעם / once:** one pointing line, drawn once. **@טלוויזיה / TV:** a TV dish on a roof, unmoving.
- `e2` (hold 0.4 s) «צלחות גדולות עוד מתקנות לאט בגלל שמינייה קטנה בשמיים: שבריר מעלה ביום, לא מרוץ של עשר דקות.»
  - EN: "Big dishes still correct slowly for a small figure eight in the sky: a fraction of a degree a day, not a ten-minute race."
  - **@שמינייה / eight:** a small figure eight drawn in the sky around the satellite. **@שבריר / fraction:** chip 'a fraction of a degree a day' / 'שבריר מעלה ביום'.

**F · Three things to take away; the next topic**

- `T6` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: מכוונים צלחת באזימוט ובהגבהה, וליד הזניט יש בור מנעול.»
  - EN: "Three things to take away. One: a dish points in azimuth and elevation, and near the zenith lies the keyhole."
  - **@אחד / One:** card 1: two angle arcs. **@בור / keyhole:** the keyhole circle.
- `f2` «שניים: מעקב לפי תכנית מכוון לפי חיזוי, ומעקב עצמי מתקן לפי האות. צלחת צרה צריכה את שניהם: חצי רוחב אלומה עולה 3 דציבל.»
  - EN: "Two: program track points by prediction, and autotrack corrects by the signal. A narrow dish needs both: half a beamwidth off costs three decibels."
  - **@שניים / Two:** card 2: program track table. **@ומעקב / autotrack:** autotrack meter. **@חצי / half:** 'half a beamwidth = 3 dB' / 'חצי אלומה = 3 דציבל'.
- `f3` (hold 0.5 s) «שלושה: הדופלר מזיז את התדר בעשרות עד מאות קילו-הרץ, הכי מהר באמצע החליפה. המקלט עוקב אחריו, והמדידה עוזרת לקבוע את המסלול.»
  - EN: "Three: Doppler shifts the frequency by tens to hundreds of kilohertz, fastest mid-pass. The receiver tracks it, and the shift helps fix the orbit."
  - **@שלושה / Three:** card 3: the shift curve. **@המקלט / receiver:** a receiver glyph locked.
- `f4` (hold 1.6 s) «הצלחת מכוונת והמקלט נעול. בנושא הבא, תקציב הקישור: כמה אות בכלל מגיע, והאם הוא מספיק ל-560 מגה-ביט בשנייה?»
  - EN: "The dish points, the receiver is locked. Next topic, the link budget: how much signal arrives, and is it enough for five hundred sixty megabits per second?"
  - nextUp card. **@נעול / locked:** a lock icon on the dish. **@תקציב / budget:** title 'The link budget' / 'תקציב קישור'. **@לחמש / five:** readout '560 Mbit/s?' / '560 מגה-ביט בשנייה?'.
- `END` (silent, 0.8 s). Fade.

### `ch13_t4` · סיכום נושא 4: תקציב קישור

33 rows (26 narrated), 529 words of Hebrew `say` (2,871 characters without niqqud) and 633 English words; about 4:45 in English and 4:32 in Hebrew. 108 vocalized words. Poster: row `c4` at 0.9 (the decibel budget as columns left to right: 20 dBm, 23 after cable and antenna, the drop of 162.5 dB, the dish adding 32, the arrival at minus 107.4 dBm, and beside it the needed line with a green bracket "margin about 10 dB").

Takes (the same in both languages): A: s1, s2, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5; C: c1, c3, c4, c5, c6; D: d1, d2, d3, d4, d5; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: The video follows the meta outline ("a tenth of a watt, 1,400 km, 162 dB; add gains, subtract losses, compare with noise, get a margin; double rate costs 3 dB; volume = rate × contact minutes"). The relay with its laser rate is left to topic 5, where the chapter discusses relays. No change needed.


**S · Title**

- `S0` (silent, 1.0 s). Dark frame; a dashed link line from a tiny satellite to a dish.
- `s1` (hold 0.3 s) «סיכום הנושא הרביעי: כמה חלש מגיע האות, וכמה ביטים אפשר להוציא ממנו?»
  - EN: "Topic four in brief: how weak does the signal arrive, and how many bits can we get out of it?"
  - topicTitle: 'Chapter 13 · Topic 4 · Summary' / 'פרק 13 · נושא 4 · סיכום', 'The link budget' / 'תקציב קישור', the question.
- `s2` «לוויין קטן משדר עשירית וואט, ולצלחת מגיע פחות ממיליונית של מיליונית מזה. האם זה מספיק? זה תקציב הקישור.»
  - EN: "A small satellite sends a tenth of a watt; less than a millionth of a millionth reaches the dish. Enough? That is the link budget."
  - **@עשירית / tenth:** readout on the satellite '0.1 W' / '0.1 וואט'. **@ממיליונית / millionth:** readout at the dish 'less than 10⁻¹² of it' / 'פחות ממיליונית של מיליונית'. **@תקציב / budget:** a column-chart frame appears: 'link budget' / 'תקציב קישור'.

**A · Free-space path loss**

- `T1` (silent, 0.6 s). Cross-fade to a point source with growing spheres (drawn as circles).
- `a1` «האנרגיה מתפרשת על כדור, ששטחו גדל עם ריבוע המרחק. במרחק כפול: רבע לכל מטר רבוע, 6 דציבל פחות.»
  - EN: "Energy spreads over a sphere, whose area grows with the square of the distance. Twice as far: a quarter per square meter, six decibels less."
  - **@כדור / sphere:** energy spreads on a sphere. **@כפול / Twice:** a second sphere at twice the radius. **@רבע / quarter:** one square patch becomes four: 'a quarter' / 'רבע'. **@שישה / six:** chip '−6 dB'.
- `a2` (hold 0.3 s) «האינטואיציה אומרת פי שניים רחוק, פי שניים חלש. הגאומטריה אומרת רבע: משבצת אחת ב-500 ק״מ, ארבע ב-1,000, שש עשרה ב-2,000.»
  - EN: "Intuition says twice as far, half as strong. Geometry says a quarter: one square at five hundred kilometers, four at a thousand, sixteen at two thousand."
  - Misconception card, two columns in reading order: **@האינטואיציה / Intuition:** 'Intuition: half' / 'אינטואיציה: חצי' (C.muted). **@הגאומטריה / Geometry:** 'Geometry: a quarter' / 'גאומטריה: רבע' (C.c). **@בחמש / five:** squares 1 at '500 km' / '500 ק"מ', 4 at '1,000'. **@שש / sixteen:** 16 at '2,000'.
- `a3` «במספר אחד, הפסד המרחב החופשי: L שווה 4πd חלקי λ, בריבוע. d הוא המרחק, λ אורך הגל.»
  - EN: "In one number, the free-space path loss: L equals four pi d over lambda, squared, where d is the distance and lambda the wavelength."
  - **@הפסד / path:** bigFormula 'Lfs = (4πd/λ)²', name 'free-space path loss' / 'הפסד המרחב החופשי'. **@שווה / equals:** the '=' lights. **@המרחק / distance:** d and λ named: 'distance' / 'מרחק', 'wavelength' / 'אורך גל'.
- `a4` «בתחום S, במרחק 1,407 ק״מ, זה 162.5 דציבל: חלק אחד מכ-18 מיליון מיליארד.»
  - EN: "In S band, at fourteen hundred and seven kilometers, that is a hundred sixty-two point five decibels: one part in about eighteen million billion."
  - Worked example: S band '2.25 GHz' / '2.25 ג׳יגה-הרץ'. **@אלף / fourteen:** 'd = 1,407 km' / 'd = 1,407 ק"מ'. **@שישים / sixty-two:** '162.5 dB' (countTo). **@מכשמונה / eighteen:** '1 in 18 million billion' / 'אחד מ-18 מיליון מיליארד'.
- `a5` (hold 0.4 s) «ואורך הגל? תדר גבוה לא הולך לאיבוד בחלל. הוא נכנס כי השטח האפקטיבי של אנטנה איזוטרופית, λ² חלקי 4π, קטן.»
  - EN: "And the wavelength? High frequencies don't get lost in space. It enters because an isotropic antenna's catching area, lambda squared over four pi, shrinks."
  - **@לאיבוד / lost:** a misconception chip 'high frequency gets lost' / 'תדר גבוה הולך לאיבוד', struck through. **@השטח / area:** the catching area of an isotropic antenna, 'λ²/4π', shrinking as λ shortens.

**B · EIRP, receive gain and G/T**

- `T2` (silent, 0.6 s). Cross-fade to the UNOOSA scene: a satellite at 500 km and a 2.4 m dish; an empty column chart below (left to right in both versions).
- `b1` «מה מפצה? הדוגמה הפתורה של UNOOSA: לוויין בגובה 500 ק״מ משדר בתחום S לצלחת של 2.4 מטר.»
  - EN: "What makes up for it? The chapter's worked example, from UNOOSA: a satellite at five hundred kilometers sends in S band to a two-point-four-meter dish."
  - **@יונוסה / UNOOSA:** source chip 'UNOOSA example' / 'הדוגמה של UNOOSA'. **@חמש / five:** '500 km' / '500 ק"מ' on the orbit. **@שתיים / two-point-four-meter:** '2.4 m · S' / '2.4 מ' · S' on the dish.
- `b2` «עשירית וואט היא 20 dBm. פחות 1 לכבל, ועוד 4 לאנטנת הלוויין: EIRP של 23 dBm.»
  - EN: "A tenth of a watt is twenty dBm. Minus one for the cable, plus four for the satellite's antenna: an EIRP of twenty-three dBm."
  - **@עשרים / twenty:** first column '20 dBm = 0.1 W' / '20 dBm = 0.1 וואט'. **@לכבל / cable:** 'cable −1' / 'כבל: דציבל אחד פחות' step. **@אי / EIRP:** 'antenna +4 dBi' / 'אנטנה +4 dBi', column 'EIRP 23 dBm'.
- `b3` «הצלחת מוסיפה 32 dBi. כל הרעש מסוכם בטמפרטורת מערכת אחת, 135 קלווין, כשהקרקע החמה נכנסת דרך אונות הצד.»
  - EN: "The dish adds thirty-two dBi. All the noise adds up to one system temperature, a hundred thirty-five kelvin, with warm ground leaking in through side lobes."
  - **@שלושים / thirty-two:** the dish column '+32 dBi'. **@בטמפרטורת / temperature:** a thermometer 'system temperature 135 K' / 'טמפרטורת מערכת 135 K'. **@כשהקרקע / ground:** warm ground arrows leak in through a side lobe.
- `b4` «השבח חלקי הטמפרטורה, G/T: 32 פחות 21.3, כלומר 10.7 דציבל לקלווין. זה מדד האיכות של תחנה קולטת.»
  - EN: "Gain over temperature, G over T: thirty-two minus twenty-one point three, ten point seven decibels per kelvin. That is a receiving station's quality mark."
  - **@ג׳י / G:** 'G/T'. **@פחות / minus:** '32 − 21.3 = 10.7 dB/K'. **@מדד / quality:** chip 'quality mark of a receiving station' / 'מדד האיכות של תחנה קולטת'; footnote 'a 7.5 m X dish: 31.5 dB/K' / 'צלחת 7.5 מ' ב-X: 31.5 dB/K'.
- `b5` (hold 0.4 s) «בתחום X ההפסד גדל ב-11 דציבל, אבל אותה צלחת מקבלת בדיוק 11 יותר: התדר מתקזז. המחיר האמיתי שלו הוא גשם.»
  - EN: "In X band the loss grows by eleven decibels, but the same dish gains exactly eleven more: frequency cancels out. Its real price is rain."
  - Switch to X. **@באחת / eleven:** the loss column grows '+11 dB'. **@אותה / same:** the dish column grows '+11 dB'. **@מתקזז / cancels:** the two cancel (equal brackets). **@גשם / rain:** a rain cloud over the link: 'the real price' / 'המחיר האמיתי'.

**C · The link margin**

- `T3` (silent, 0.6 s). Cross-fade to the BPSK error curve (Eb/N0 to the right, errors down).
- `c1` «כמה צריך? תלוי בקצב: Eb/N0, אנרגיה לביט מול הרעש, קובע כמה ביטים יתהפכו. ב-BPSK צריך 9.6 דציבל לשגיאה אחת מכל 100,000.»
  - EN: "How much is needed depends on the rate: Eb over N zero, energy per bit over noise, sets how many bits flip. BPSK needs nine point six decibels for one error in a hundred thousand."
  - **@בקצב / rate:** a bit-rate dial. **@אי / Eb:** 'Eb/N0' named 'energy per bit over noise' / 'אנרגיה לביט חלקי רעש'. **@יתהפכו / flip:** flipping bit glyphs. **@תשע / nine:** a dot with two chips: '9.6 dB' and '1 in 100,000' / 'אחד מ-100,000'.
- `c3` «מחברים: 23, פחות 162.5, ועוד 32. מגיעים לכ-107.4 dBm מתחת למיליוואט.»
  - EN: "Add it up: twenty-three, minus a hundred sixty-two point five, plus thirty-two. About a hundred seven dBm below a milliwatt arrives."
  - The column chart adds up. **@עשרים / twenty-three:** '23'. **@ועוד / plus:** '−162.5' drop and '+32'. **@ושבע / seven:** arrival '−107.4 dBm'.
- `c4` «ההפרש בין מה שמגיע לבין מה שנדרש הוא מרווח הקישור. כאן, כ-10 דציבל.»
  - EN: "The gap between what arrives and what is needed is the link margin. Here, about ten decibels."
  - Zoom: noise floor, a dashed 'needed' / 'נדרש' line, the signal. **@ההפרש / gap:** the gap between signal and needed lights. **@מרווח / margin:** labelled 'link margin' / 'מרווח קישור'. **@כעשרה / ten:** '≈ 10 dB' / 'כ-10 דציבל'.
- `c5` «קצב פי 10, והמרווח כמעט נעלם. בהגבהה של 5 מעלות הולכים עוד כ-3.4 דציבל.»
  - EN: "Ten times the rate, and the margin is nearly gone. At five degrees elevation, about three point four decibels more are lost."
  - **@עשרה / Ten:** rate × 10: the needed line rises, the margin almost gone. **@חמש / five:** elevation '5°' / '5 מעלות': range '2,100 km' / '2,100 ק"מ'. **@כשלוש / three:** '−3.4 dB'.
- `c6` (hold 0.4 s) «למה צריך מרווח? הצבעה, קיטוב, גשם והזדקנות לוקחים עוד. ומרווח שלילי הוא לא שקט: הוא יותר שגיאות ממה שהמשימה מקבלת.»
  - EN: "Why keep a margin? Pointing, polarization, rain and aging take more. And a negative margin is not silence: it is more bit errors than the mission accepts."
  - **@מרווח / margin:** a reserve block on top of the margin. **@גשם / rain:** chips 'pointing, polarization, rain, aging' / 'הכוון, קיטוב, גשם, הזדקנות'. **@ומרווח / negative:** a negative margin: bit errors pile up, not silence.

**D · Data rate, pass time and volume**

- `T4` (silent, 0.6 s). Cross-fade to a rate-against-margin line.
- `d1` «קצב כפול עולה 3 דציבל, וקצב פי 10 עולה 10. ביטים נוספים משלמים במקום אחר: צלחת גדולה, משדר חזק, קוד יעיל.»
  - EN: "Double the rate costs three decibels, ten times costs ten. More bits are paid for elsewhere: a bigger dish, a stronger transmitter, a better code."
  - **@כפול / Double:** '× 2 rate = −3 dB' / 'קצב כפול: 3 דציבל פחות'. **@עשרה / ten:** '× 10 = −10 dB' / 'פי 10: 10 דציבל פחות'. **@צלחת / dish:** three ways to pay: dish, transmitter, code.
- `d2` «וצריך רוחב סרט: פחות מ-100 מגה-הרץ בתחום S, ו-375 בתחום X. לכן התמונות יורדות ב-X.»
  - EN: "Bandwidth too: under a hundred megahertz in S band, three hundred seventy-five in X. So the images go in X."
  - **@רוחב / Bandwidth:** bandwidth bars. **@ממאה / hundred:** 'S: under 100 MHz' / 'S: פחות מ-100 מגה-הרץ'. **@ושלוש / three:** 'X: 375 MHz' / 'X: 375 מגה-הרץ'. **@התמונות / images:** image tiles flow into the X bar.
- `d3` «החצי השני הוא זמן. נפח שווה קצב כפול זמן קשר: 560 מגה-ביט בשנייה במשך 10 דקות הם 336 ג׳יגה-ביט.»
  - EN: "The other half is time. Volume equals rate times contact time: five hundred sixty megabits per second for ten minutes is three hundred thirty-six gigabits."
  - **@זמן / time:** a stopwatch '10 min' / '10 דקות'. **@נפח / Volume:** 'Volume = rate × time' / 'נפח = קצב × זמן'. **@שלוש / three:** '560 Mbit/s × 10 min = 336 Gbit (≈ 42 GB)' / '560 מגה-ביט בשנייה × 10 דקות = 336 ג׳יגה-ביט (כ-42 ג׳יגה-בייט)'.
- `d4` «מאטרה, בקו רוחב 41, רואה את סנטינל 2 כ-50 דקות ביממה: כ-1.6 טרה-ביט, רבע ממה שהוא מצלם. סבאלברד, ב-78, כ-150 דקות.»
  - EN: "Matera, at forty-one degrees, sees Sentinel-2 about fifty minutes a day: one point six terabits, a quarter of what it images. Svalbard, at seventy-eight, about a hundred fifty minutes."
  - A latitude map (north up). **@מאטרה / Matera:** Matera at '41°' / '41 מעלות'. **@כחמישים / fifty:** '≈ 50 min a day' / 'כ-50 דקות ביום'. **@כאחת / one:** '≈ 1.6 Tbit' / 'כ-1.6 טרה-ביט'. **@רבע / quarter:** a quarter bar. **@סבאלברד / Svalbard:** Svalbard at '78°' / '78 מעלות': '≈ 150 min' / 'כ-150 דקות'.
- `d5` (hold 0.4 s) «הגבהה מינימלית גבוהה יותר מקצצת זמן בשני קצות החליפה: בהגבהה נמוכה הקישור חלש יותר, אבל ארוך יותר.»
  - EN: "A higher minimum elevation cuts time at both ends of the pass: low elevation gives a weaker link, but longer."
  - **@מקצצת / cuts:** a pass curve with the minimum elevation line raised; both ends trimmed. **@חלש / weaker:** low-elevation ends tagged 'weaker, but longer' / 'חלש יותר, אבל ארוך יותר'.

**E · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: במרחק כפול מגיע רבע, 6 דציבל פחות. בין לוויין נמוך לתחנה ההפסד הוא 160 דציבל ויותר.»
  - EN: "Three things to take away. One: twice the distance, a quarter of the power, six decibels less. From a low satellite to a station, a hundred sixty decibels and more."
  - **@אחד / One:** card 1: two spheres. **@רבע / quarter:** 'a quarter, −6 dB' / 'רבע, 6 דציבל פחות'. **@מאה / hundred:** '160 dB and more' / '160 דציבל ויותר'.
- `e2` «שניים: התקציב מחבר הכול בדציבלים, והמרווח הוא מה שנשאר מעל ה-Eb/N0 הנדרש, עם רזרבה.»
  - EN: "Two: the budget adds everything in decibels, and the margin is what is left above the needed Eb over N zero, with some kept in reserve."
  - **@שניים / Two:** card 2: the columns. **@והמרווח / margin:** the margin bracket. **@רזרבה / reserve:** a reserve block.
- `e3` (hold 0.5 s) «שלושה: קצב כפול עולה 3 דציבל, ונפח הוא קצב כפול זמן קשר. לכן מיקום התחנה חשוב כמו הצלחת.»
  - EN: "Three: double the rate costs three decibels, and volume is rate times contact time. Where the station stands matters as much as the dish."
  - **@שלושה / Three:** card 3: '× 2 = 3 dB'. **@ונפח / volume:** 'Volume = rate × time' / 'נפח = קצב × זמן'. **@מיקום / station:** a map pin.
- `e4` (hold 1.6 s) «תחנה אחת בקו רוחב בינוני מורידה רבע ממה שהלוויין מצלם. בנושא הבא: רשתות של תחנות, ואיפה להציב אותן.»
  - EN: "One mid-latitude station brings down a quarter of a day's images. Next topic: station networks, and where to put them."
  - nextUp card. **@רבע / quarter:** the quarter bar of one station. **@רשתות / networks:** title 'Station networks' / 'רשתות תחנות'.
- `END` (silent, 0.8 s). Fade.

### `ch13_t5` · סיכום נושא 5: סוגי תחנות ורשתות

34 rows (27 narrated), 540 words of Hebrew `say` (2,966 characters without niqqud) and 630 English words; about 4:44 in English and 4:37 in Hebrew. 102 vocalized words. Poster: row `a3` at 0.9 (the globe from above the north pole with fourteen Sentinel-2 ground tracks converging near the pole, the Svalbard station circle touched by almost all of them, and the readout "78 degrees: about 150 min a day; equator: about 36").

Takes (the same in both languages): A: s1, s2, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, b7, b8; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: The video follows the meta outline. To stay under five minutes it leaves out the Kiruna example (about 11 passes at 68 degrees), the southern polar station and the cross-support story of a Japanese satellite received in Sweden; they are on the topic page. No change needed.


**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the polar view of the Earth.
- `s1` (hold 0.3 s) «סיכום הנושא החמישי: איפה מציבים תחנות, איך הן עובדות יחד, ומי רשאי לעשות מה?»
  - EN: "Topic five in brief: where do you put stations, how do they work together, and who may do what?"
  - topicTitle: 'Chapter 13 · Topic 5 · Summary' / 'פרק 13 · נושא 5 · סיכום', 'Station types and networks' / 'סוגי תחנות ורשתות', the question.
- `s2` «תחנה אחת בקו רוחב בינוני מורידה רק רבע מהצילומים, וצלחת גדולה לא מוסיפה זמן קשר. הפתרון הוא גאוגרפי.»
  - EN: "One mid-latitude station brings down only a quarter of the images, and a bigger dish adds no contact time. The answer is geography."
  - **@רבע / quarter:** a quarter bar 'one mid-latitude station' / 'תחנה אחת בקו רוחב בינוני'. **@וצלחת / dish:** a bigger dish; the bar does not grow. **@גאוגרפי / geography:** a globe icon: 'geography' / 'גאוגרפיה'.

**A · One station, how many passes a day?**

- `T1` (silent, 0.6 s). Cross-fade to the globe seen from above the north pole (not mirrored) with the 14 ground tracks of a day.
- `a1` «לוויין במסלול מסונכרן שמש עובר ליד שני הקטבים בכל הקפה. אז איפה כדאי להציב תחנה?»
  - EN: "A sun-synchronous satellite passes near both poles on every orbit. So where should a station stand?"
  - **@הקטבים / poles:** the tracks converge near the pole. **@תחנה / station:** a question-mark station pin.
- `a2` «בקו המשווה: כ-3.7 חליפות ביממה, כ-36 דקות, פחות משלושה אחוזים מהזמן. במאטרה, בקו רוחב 41: כחמש.»
  - EN: "On the equator: about three point seven passes a day, some thirty-six minutes, under three percent of the time. At Matera, forty-one degrees: about five."
  - A bar chart by latitude (latitude up). **@המשווה / equator:** equator bar: '≈ 3.7 passes, ≈ 36 min' / 'כ-3.7 חליפות, כ-36 דקות'; chip 'under 3%' / 'פחות מ-3%'. **@כשלושים / thirty-six:** the 36 lights. **@במאטרה / Matera:** Matera '41°' / '41 מעלות': '≈ 5'.
- `a3` «ובסבאלברד, ב-78: כמעט כל 14 ההקפות, כ-150 דקות ביממה. כל המסלולים של לוויין קוטבי מתכנסים ליד הקוטב.»
  - EN: "And at Svalbard, seventy-eight degrees: almost all fourteen orbits, about a hundred fifty minutes a day. All of a polar satellite's orbits meet near the pole."
  - **@ובסבאלברד / Svalbard:** Svalbard '78°' / '78 מעלות'; its circle touched by almost all tracks. **@כמאה / hundred:** '≈ 150 min a day' / 'כ-150 דקות ביום', 'almost all 14' / 'כמעט כל 14'. **@הקוטב / pole:** the tracks' meeting point near the pole glows.
- `a4` «לכן תחנה קוטבית היא הנכס היקר ביותר של משימה קוטבית: ב-SvalSat, ב-78 צפון, יש יותר מ-160 אנטנות.»
  - EN: "So a polar station is a polar mission's most precious asset: SvalSat, at seventy-eight north, has more than a hundred sixty antennas."
  - **@הנכס / precious:** a crown over the station: 'most precious' / 'הנכס היקר ביותר'. **@ממאה / hundred:** a field of dish dots: 'SvalSat: more than 160 antennas' / 'SvalSat: יותר מ-160 אנטנות'.
- `a5` (hold 0.4 s) «אבל רק ללוויין קוטבי: תחנה קוטבית לא תראה לעולם לוויין משווני נמוך. התחנה הטובה ביותר תלויה במסלול.»
  - EN: "But only for a polar satellite: a polar station never sees a low equatorial one. The best station depends on the orbit."
  - **@רק / only:** a low equatorial orbit drawn as a band around the equator. **@לעולם / never:** the polar station's circle never reaches it: cross mark. **@תלויה / depends:** chip 'the best station depends on the orbit' / 'התחנה הטובה תלויה במסלול'.

**B · Networks of stations**

- `T2` (silent, 0.6 s). Cross-fade to a day timeline (hours to the right) with three station rows.
- `b1` «משימות מחברות תחנות לרשת, והמדד החשוב הוא הפער הארוך ביותר בלי קשר.»
  - EN: "Missions join stations into networks, and what counts is the longest gap without contact."
  - **@לרשת / networks:** contact windows appear on the rows. **@הארוך / longest:** the longest gap between windows bracketed: 'longest gap' / 'הפער הארוך'.
- `b2` «שלוש תחנות הליבה של סנטינל 2, מאטרה, מספלומס וסבאלברד, נותנות כ-230 דקות ביממה, והפער הארוך כשעה וחצי. זה יותר ממה שהוא מצלם.»
  - EN: "Sentinel-2's three core stations, Matera, Maspalomas and Svalbard, give about two hundred thirty minutes a day, and the longest gap is about an hour and a half. That is more than it images."
  - **@שלוש / three:** rows 'Matera', 'Maspalomas', 'Svalbard'. **@כמאתיים / thirty:** total '≈ 230 min a day' / 'כ-230 דקות ביום'. **@כשעה / hour:** longest gap '≈ 1.5 h' / 'כשעה וחצי'. **@יותר / more:** chip 'more than it images' / 'יותר ממה שהוא מצלם'.
- `b3` «בלי סבאלברד, זמן הקשר יורד לכ-80 דקות, והפער הארוך מתארך לכמעט שמונה שעות.»
  - EN: "Without Svalbard, contact drops to about eighty minutes, and the longest gap grows to almost eight hours."
  - **@סבאלברד / Svalbard:** the Svalbard row switches off. **@לכשמונים / eighty:** total falls to '≈ 80 min' / 'כ-80 דקות'. **@שמונה / eight:** the gap bracket stretches to 'almost 8 h' / 'כמעט 8 שעות'.
- `b4` «אף אחד לא בונה רשת לבד, ותקני CCSDS מאפשרים לשתף: ESTRACK האירופית משרתת יותר מ-20 משימות, וה-DSN של NASA מחזיקה שלושה אתרים, 120 מעלות זה מזה.»
  - EN: "Nobody builds this alone, and CCSDS lets them share: ESA's ESTRACK serves over twenty missions, and NASA's Deep Space Network has three sites, a hundred twenty degrees apart."
  - A world map (north up). **@לבד / alone:** one station glyph struck: nobody builds alone. **@סי / CCSDS:** 'CCSDS' joins dishes of several colours. **@אסטראק / ESTRACK:** ESTRACK dots: 'more than 20 missions' / 'יותר מ-20 משימות'. **@שלושה / three:** the DSN: three sites '120° apart' / '120 מעלות זה מזה'.
- `b5` «רשתות מסחריות משכירות דקות אנטנה, בהזמנה של רבע שעה עד שבוע מראש: תחנת קרקע כשירות. ו-SatNOGS, רשת פתוחה של חובבים, מונה יותר מ-500 תחנות.»
  - EN: "Commercial networks rent antenna minutes, booked a quarter of an hour to a week ahead: ground station as a service. SatNOGS, an open amateur network, has over five hundred stations."
  - **@דקות / minutes:** a booking calendar with minute blocks, '15 min to a week ahead' / '15 דקות עד שבוע מראש'. **@כשירות / service:** chip 'ground station as a service' / 'תחנה כשירות'. **@וסאט / SatNOGS:** a scatter of small dots 'SatNOGS: more than 500' / 'SatNOGS: יותר מ-500'.
- `b7` «או בלי קרקע: ממסר גאוסטציונרי רואה את הלוויין הנמוך כ-70% מהיממה, ושניים כמעט את כולה. EDRS האירופית שולחת בלייזר עד 1.8 ג׳יגה-ביט בשנייה.»
  - EN: "Or skip the ground: a geostationary relay sees the low satellite about seventy percent of the day, and two see nearly all of it. Europe's EDRS sends up to one point eight gigabits per second by laser."
  - **@ממסר / relay:** a geostationary relay above the Earth with a link to the low satellite. **@כשבעים / seventy:** '≈ 70% of the day' / 'כ-70% מהיום'. **@ושניים / two:** a second relay: 'nearly all' / 'כמעט כולו'. **@אי / EDRS:** a laser line 'EDRS: up to 1.8 Gbit/s' / 'EDRS: עד 1.8 ג׳יגה-ביט בשנייה'.
- `b8` (hold 0.4 s) «המחיר: לוויין נוסף ויקר, ומסוף שצריך לכוון בדיוק לנקודה במרחק 40,000 ק״מ.»
  - EN: "The price: an extra, costly satellite, and a terminal that must point at a spot forty thousand kilometers away."
  - **@המחיר / price:** a price tag: 'an extra satellite' / 'לוויין נוסף'. **@ארבעים / forty:** the terminal's pointing line '40,000 km' / '40,000 ק"מ'.

**C · Station types by the book: GCS, GRS, SOP, UCS and BDB**

- `T3` (silent, 0.6 s). Cross-fade to a ladder of five rungs (reading order).
- `c1` «הספר ממיין תחנות לפי הרשאות. GCS, תחנת השליטה, עושה הכול.»
  - EN: "The book sorts stations by permissions. GCS, the control station, does everything."
  - **@הספר / book:** a book glyph: 'the book sorts by permissions' / 'הספר ממיין לפי הרשאות'. **@ג׳י / GCS:** top rung 'GCS'. **@הכול / everything:** all permission icons lit on it.
- `c2` «GRS רק קולטת ומעבדת. היא לא שולחת פקודות, ומזמינה צילומים מהמפעיל: היום, עד כ-45 דקות לפני החליפה.»
  - EN: "GRS only receives and processes. It sends no commands, and orders images from the operator: today, as late as about forty-five minutes before the pass."
  - **@ג׳י / GRS:** rung 'GRS': receive and process icons lit. **@פקודות / commands:** the command icon struck through. **@כארבעים / forty-five:** a clock '≈ 45 min before the pass' / 'כ-45 דקות לפני החליפה'.
- `c3` «SOP מקבלת הרשאות מבצעיות מהמפעיל הראשי: מתכננת יעפים ושולחת פיקוד מבצעי, אבל השרידות נשארת אצלו.»
  - EN: "SOP gets operational permissions from the main operator: it plans passes and sends operational commands, but survival stays with the operator."
  - **@אס / SOP:** rung 'SOP': operational permissions. **@מתכננת / plans:** a plan icon lit. **@השרידות / survival:** the survival icon stays with the operator (an arrow back to GCS).
- `c4` «UCS הוא החלק המבצעי בתוך התחנה הראשית, עם כל ההרשאות. ומה שהספר קורא Buck Data Buy הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה.»
  - EN: "UCS is the operational part inside the main station, with all permissions. And what the book calls Buck Data Buy is really a data buy or an archive order: no station at all."
  - **@יו / UCS:** 'UCS' drawn inside the GCS rung. **@באק / Buck:** book card 'Buck Data Buy' struck through. **@מהארכיון / archive:** 'data buy / archive order' / 'רכישת נתונים / הזמנה מהארכיון' at the bottom, no station.
- `c5` «התשובה בספר על SOP מול UCS משווה בפועל בין SOP ל-GRS. ההבדל האמיתי: UCS בפנים, עם כל ההרשאות; SOP שותף חיצוני עם הרשאות מוגבלות.»
  - EN: "The book's answer on SOP versus UCS really compares SOP with GRS. The real difference: UCS is inside, with every permission; SOP is an outside partner with limited ones."
  - Book card for the SOP and UCS question. **@התשובה / answer:** the book's answer appears. **@בפועל / really:** an arrow re-points it at GRS: 'really SOP against GRS' / 'בעצם SOP מול GRS'. **@האמיתי / real:** the real difference: 'UCS inside, all permissions; SOP outside, limited' / 'UCS בפנים, כל ההרשאות; SOP בחוץ, מוגבלות'.
- `c6` (hold 0.4 s) «סולם אחד: יותר שליטה פירושה תמונה מהירה ומדויקת יותר, במחיר ובאחריות גבוהים יותר. הארכיון הכי זול, אבל יש בו רק מה שכבר צולם.»
  - EN: "One ladder: more control means a faster, more tailored image, at a higher price and responsibility. The archive is cheapest, but holds only what was already taken."
  - **@סולם / ladder:** the ladder glows top to bottom. **@במחיר / price:** a price arrow beside it: 'more control, more price and responsibility' / 'יותר שליטה, יותר מחיר ואחריות'. **@הארכיון / archive:** the archive rung: 'cheapest, only what was taken' / 'הכי זול, רק מה שכבר צולם'.

**D · Survivability of the ground segment**

- `T4` (silent, 0.6 s). Cross-fade to a ground segment map with several sites.
- `d1` «גם בקרקע, אף כשל יחיד לא אמור לעצור את המשימה. רשת היא כבר יתירות.»
  - EN: "On the ground too, no single failure may stop the mission. A network is already redundancy."
  - **@יחיד / single:** one site fails (cross); the mission continues. **@יתירות / redundancy:** chip 'redundancy' / 'יתירות'.
- `d2` «ועוד: מרכז גיבוי רחוק, תחנות ניידות על משאיות, גנרטורים, שני קווי תקשורת, ופקודות מאומתות ומוצפנות.»
  - EN: "Add a distant backup center, mobile stations on trucks, generators, two separate lines, and authenticated, encrypted commands."
  - **@גיבוי / backup:** a distant 'backup center' / 'מרכז גיבוי'. **@ניידות / mobile:** a dish on a truck: 'mobile station' / 'תחנה ניידת'; a generator glyph; two lines. **@ומוצפנות / encrypted:** a padlock on the command link.
- `d3` (hold 0.4 s) «כל שכבה עולה כסף: לוויין מזג אוויר שמדינה שלמה תלויה בו מקבל יותר מניסוי של אוניברסיטה.»
  - EN: "Each layer costs money: a weather satellite a whole country relies on gets more of it than a university experiment."
  - **@כסף / money:** coin stacks of different heights. **@מזג / weather:** the tall stack: 'weather satellite' / 'לוויין מזג אוויר'. **@אוניברסיטה / university:** the short stack: 'university experiment' / 'ניסוי של אוניברסיטה'.

**E · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: לוויין קוטבי עובר ליד הקטבים בכל הקפה, ולכן התחנה הטובה תלויה במסלול: כ-4 חליפות ביום בקו המשווה, כמעט 14 ב-78.»
  - EN: "Three things to take away. One: a polar satellite passes the poles every orbit, so the best station depends on the orbit: about four passes a day at the equator, almost fourteen at seventy-eight degrees."
  - **@אחד / One:** card 1: converging tracks. **@במסלול / orbit:** 'depends on the orbit' / 'תלוי במסלול'. **@כארבע / four:** 'equator ≈ 4' / 'משווה: כ-4'. **@ארבע / fourteen:** '78°: almost 14' / '78 מעלות: כמעט 14'.
- `e2` «שניים: רשתות משותפות שמדברות CCSDS מקצרות את הפער הארוך, וממסר מקצר אותו עוד.»
  - EN: "Two: shared networks that speak CCSDS shorten the longest gap, and a relay shortens it more."
  - **@שניים / Two:** card 2: a network timeline with a short gap. **@וממסר / relay:** a relay.
- `e3` (hold 0.5 s) «שלושה: GCS עושה הכול, GRS רק קולטת, SOP מקבלת הרשאות מבצעיות, UCS הוא החלק המבצעי בפנים, ורכישת נתונים לא צריכה תחנה.»
  - EN: "Three: GCS does it all, GRS only receives, SOP gets operational rights, UCS is the operational part inside, and a data buy needs no station."
  - **@שלושה / Three:** card 3: the ladder. **@ג׳י / GCS:** 'GCS · GRS · SOP · UCS'. **@ורכישת / data:** 'data buy' / 'רכישת נתונים'.
- `e4` (hold 1.6 s) «תחנות, רשתות, הרשאות. בנושא הבא, האחרון בקורס: השרשרת כולה, מבקשת הלקוח ועד התמונה על המסך.»
  - EN: "Stations, networks, permissions. Next topic, the last of the course: the whole chain, from a customer's request to the image on the screen."
  - nextUp card. **@האחרון / last:** 'the last topic' / 'הנושא האחרון'. **@מבקשת / request:** the chain of links from a request card. **@המסך / screen:** to a map on a screen.
- `END` (silent, 0.8 s). Fade.

### `ch13_t6` · סיכום נושא 6: תכנון משימה ושרשרת המשימה

33 rows (25 narrated), 516 words of Hebrew `say` (2,931 characters without niqqud) and 631 English words; about 4:45 in English and 4:26 in Hebrew. 67 vocalized words. Poster: row `e1` at 0.9 (the chain demo as three time lines in hours (through the operator, direct reception, from the archive): the operator line with a long grey "waiting for a pass over the target" block of 20 h boxed in white, a short orange processing block of 1.5 h, and the end marker "about 25.5 h").

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, c1, c2, c3, c4; C: d1, d2, d3, d4, d5; D: e1, e2, e3; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the meta outline link by link and ends, as the outline does, on the slow link being waiting, not computing. No change needed.


**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the chain strip as a row of empty link glyphs (left to right in both versions).
- `s1` (hold 0.3 s) «סיכום הנושא השישי: מבקשה ועד תמונה על המסך, ואיפה הולך הזמן.»
  - EN: "Topic six in brief: from a request to an image on the screen, and where the time goes."
  - topicTitle: 'Chapter 13 · Topic 6 · Summary' / 'פרק 13 · נושא 6 · סיכום', 'Mission planning and the mission chain' / 'תכנון משימה ושרשרת המשימה', the question.

**A · Planning an image: requests, opportunities, constraints**

- `T1` (silent, 0.6 s). Cross-fade to a map of northern Italy (north up) with the Po Valley shaded.
- `a1` «חקלאים בעמק הפו, בקו רוחב 45, מבקשים תמונה של השדות בחודש הקרוב: אזור, פרק זמן, רזולוציה, וכמה עננים מותר.»
  - EN: "Farmers in Italy's Po Valley, forty-five degrees north, want an image of their fields this month: area, window, resolution, cloud limit."
  - **@הפו / Po:** a pin in the valley, '45° N' / '45 מעלות צפון'. **@אזור / area:** a request card: 'area' / 'אזור', 'window' / 'פרק זמן', 'resolution' / 'רזולוציה'. **@עננים / cloud:** the last line 'max cloud' / 'עננים מותרים'.
- `a2` «השאלה הראשונה: מתי אפשר לצלם בכלל? יעף קרוב מספיק, המטרה ברוחב הפס, ביום: זו הזדמנות צילום.»
  - EN: "First question: when is imaging possible at all? A pass close enough, the target in the swath, in daylight: an imaging opportunity."
  - **@בכלל / possible:** a question mark over a calendar: 'when is it possible?' / 'מתי אפשר בכלל?'. **@הזדמנות / opportunity:** one swath passes over the pin in daylight: tag 'imaging opportunity' / 'הזדמנות צילום'.
- `a3` «סנטינל 2, שמצלם רק אנכית: שלוש הזדמנויות בחודש, פעם בעשרה ימים. עם סיכוי של חצי לעננים, כתמונה וחצי שימושיות.»
  - EN: "Sentinel-2, looking straight down: three opportunities a month, one every ten days. With fifty percent cloud, about one and a half usable images."
  - A month calendar beside the map; descending swaths cross the map. **@שלוש / three:** three days light, ten days apart: '3 a month' / '3 בחודש'. **@לעננים / cloud:** half of them get a cloud glyph: '≈ 1.5 usable' / 'כ-1.5 שימושיות'; on the map a pin in northern Norway '70°: 12' / '70 מעלות: 12' (on screen only).
- `a4` «לוויין זריז מטה את עצמו הצידה. עד 15 מעלות: 9 ימים מתוך 30. עד 30: 21. עד 45: כל יום. המחיר: פיקסל גדול יותר על הקרקע.»
  - EN: "An agile satellite rolls sideways. Fifteen degrees: nine days of thirty. Thirty: twenty-one. Forty-five: every day. The price: a bigger ground pixel."
  - The satellite rolls sideways; a roll-limit dial. **@חמש / Fifteen:** '15°' / '15 מעלות': 9 of 30 days light. **@שלושים / Thirty:** '30°' / '30 מעלות': 21 days light; a beat later '45°' / '45 מעלות': every day. **@פיקסל / pixel:** a pixel square beside the dial grows with the roll.
- `a5` (hold 0.4 s) «ועוד אילוצים: עננים, שרק מכ"ם רואה דרכם; אור, ולכן רק המעברים של 10:30 בבוקר; זיכרון ואנרגיה.»
  - EN: "Plus clouds, which only radar sees through; light, so only the ten-thirty morning passes count; and memory and energy."
  - Three constraint chips in reading order: **@עננים / clouds:** 'clouds' / 'עננים', with a small radar glyph that sees through them. **@אור / light:** 'light: 10:30 descending' / 'אור: 10:30, מצפון לדרום'. **@זיכרון / memory:** 'memory and energy' / 'זיכרון ואנרגיה' with a memory bar and a battery.

**B · Priorities and conflicts**

- `T2` (silent, 0.6 s). Cross-fade to the one-pass planner: time across (two minutes), roll angle up and down, nine target circles (three ringed as high priority).
- `b1` «ביעף יש בדרך כלל הרבה בקשות, ובין צילום לצילום הלוויין מסתובב ומתייצב. שתי דקות, תשע בקשות, 1.5 מעלות בשנייה: נכנסות חמש, ושלוש החשובות ביניהן.»
  - EN: "A pass usually meets many requests, and between shots the satellite turns and settles. Two minutes, nine requests, one and a half degrees a second: five fit, all three important ones included."
  - **@בקשות / many:** the nine circles appear. **@מסתובב / turns:** a slew path draws between targets with settle ticks. **@תשע / nine:** '9 requests' / '9 בקשות'. **@חמש / five:** at '1.5°/s' / '1.5 מעלות בשנייה' five are taken, all three ringed among them.
- `b2` «מילוי לפי הסדר ביעף: שוב חמש, אבל מטרה חשובה יוצאת. פי שניים מהר: שש. איטי: שלוש.»
  - EN: "Fill in pass order: five again, but an important one drops out. Twice as fast: six. Slow: three."
  - **@הסדר / order:** pass order: again five, one ringed target drops out (C.d) and a low one gets in. **@פי / Twice:** '× 2 speed: 6' / 'מהיר פי 2: 6'. **@איטי / Slow:** 'slow: 3' / 'איטי: 3'.
- `b3` (hold 0.4 s) «זה תכנון משימה: החשוב קודם, ועדכון כל יום לפי תחזית העננים. סנטינל 2 לא מקבל בקשות: הוא מצלם כל יבשה לפי תכנית קבועה.»
  - EN: "That is mission planning: the most important first, updated daily with the cloud forecast. Sentinel-2 takes no requests: it images all land on a fixed plan."
  - **@תכנון / planning:** the word 'mission planning' / 'תכנון משימה' over the planner. **@תחזית / forecast:** a cloud-forecast icon refreshing daily. **@סנטינל / Sentinel-2:** a Sentinel-2 stamp 'fixed plan, no requests' / 'תכנית קבועה, בלי בקשות'.

**C · From command to image: upload, imaging, storage, download**

- `T3` (silent, 0.6 s). Cross-fade to the satellite and a station; the plan card at the station.
- `c1` «התכנית הופכת לפקודות מתוזמנות: בשעה כזאת להסתובב, לפתוח את המצלמה לשמונה שניות, לשדר מעל תחנה. השעונים על UTC או זמן GPS.»
  - EN: "The plan becomes time-tagged commands: at this time, turn; open the camera for eight seconds; transmit over a station. Clocks keep UTC or GPS time."
  - **@מתוזמנות / time-tagged:** the plan turns into a list of time-tagged commands. **@המצלמה / camera:** a line 'open the camera for 8 s' / 'לפתוח מצלמה ל-8 שניות'. **@יו / UTC:** a clock chip 'UTC'.
- `c2` «הן עולות בחליפה, בתחום S, אחרי שהטלמטריה מראה שהכול תקין. מכאן הלוויין לבד: מסתובב, מצלם, דוחס ושומר.»
  - EN: "They go up in S band during a pass, after telemetry shows all is well. Then the satellite works alone: turns, images, compresses, stores."
  - **@אס / S:** the list goes up the S pipe during a pass. **@שהטלמטריה / telemetry:** a telemetry tick before it. **@לבד / alone:** the satellite alone: turn, image, compress, store icons in sequence.
- `c3` «טעות נפוצה: התמונה לא יורדת ברגע הצילום. לרוב אין תחנה בטווח, אז היא מחכה בזיכרון לחליפה הבאה, ויורדת בתחום X ב-560 מגה-ביט בשנייה.»
  - EN: "A common mistake: the image is not sent as it is taken. Usually no station is in range, so it waits in memory for the next pass, then goes down in X band: five hundred sixty megabits a second."
  - **@טעות / mistake:** misconception card 'sent as it is taken?' / 'יורדת ברגע הצילום?' struck through. **@בזיכרון / memory:** a memory bar fills and waits; a clock runs. **@אקס / X:** next pass: the X pipe opens, '560 Mbit/s' / '560 מגה-ביט בשנייה'.
- `c4` (hold 0.4 s) «עם תחנה קוטבית ההמתנה קצרה משעה בממוצע; בלעדיה, שעות. ממסר גאוסטציונרי או תחנת קליטה של לקוח מקצרים אותה כמעט לאפס.»
  - EN: "With a polar station the wait averages under an hour; without one, hours. A geostationary relay or a customer's station cuts it to almost nothing."
  - A day timeline of waits. **@קוטבית / polar:** with a polar station: a short wait, 'under 1 h' / 'פחות משעה'; without: 'hours' / 'שעות'. **@ממסר / relay:** a geostationary relay link. **@קליטה / customer's:** a customer's dish under the satellite in the same pass.

**D · From bits to product: processing, archive, distribution**

- `T4` (silent, 0.6 s). Cross-fade to a station receiving a stream of bits.
- `d1` «בקרקע המקלט מפענח, מתקן שגיאות ומפרק את מנות ה-CCSDS. משם, רמות עיבוד.»
  - EN: "On the ground, the receiver decodes, corrects errors and unpacks the CCSDS packets. Then come processing levels."
  - **@מנות / CCSDS:** the stream decodes into packet boxes labelled 'CCSDS'. **@רמות / levels:** a stack of level cards appears.
- `d2` «L0: גולמי ודחוס. L1A ו-L1B: מכוילים. L1C: כל פיקסל במקומו על המפה, בראש האטמוספרה, באריחים של 100 ק"מ. L2A: אחרי תיקון אטמוספרי, הקרקע עצמה, מה שהחקלאי משווה.»
  - EN: "L zero: raw and compressed. L one A and B: calibrated. L one C: each pixel on the map, top of atmosphere, in hundred-kilometer tiles. L two A: atmosphere corrected, the ground itself, what a farmer compares."
  - A field tile beside the stack changes at each level. **@אפס / zero:** 'L0: raw, compressed' / 'L0: גולמי, דחוס'. **@מכוילים / calibrated:** 'L1A, L1B: calibrated' / 'L1A, L1B: מכוילים': striped detectors become even. **@המפה / map:** 'L1C: on the map, top of atmosphere, 100 km tiles' / 'L1C: על המפה, בראש האטמוספרה, אריחים של 100 ק"מ'. **@שתיים / two:** 'L2A: the surface' / 'L2A: פני הקרקע': the haze lifts.
- `d3` «כדי למקם פיקסל: מיקום מ-GNSS, הכוון מעוקב הכוכבים. עשירית מעלה של טעות מזיזה אותו בכ-1.4 ק"מ.»
  - EN: "To place a pixel: position from GNSS, pointing from the star tracker. A tenth of a degree off moves it about one point four kilometers."
  - **@מג׳י / GNSS:** a GNSS glyph gives the position. **@הכוכבים / star:** a star tracker gives the pointing. **@עשירית / tenth:** a tilt of '0.1°' / '0.1 מעלה' from 786 km moves the pixel '≈ 1.4 km' / 'כ-1.4 ק"מ'.
- `d4` «המוצרים נשמרים בארכיון עם קטלוג. מוצרי סנטינל 2 חינם בפורטל של קופרניקוס, ותמונה מהעבר צריכה רק חיפוש.»
  - EN: "Products are archived with a catalogue. Sentinel-2 products are free on a Copernicus portal; a past image needs only a search."
  - **@בארכיון / archived:** an archive shelf with a catalogue card ('where, when, how cloudy' / 'איפה, מתי, כמה עננים'). **@חינם / free:** a portal glyph 'free' / 'חינם'. **@חיפוש / search:** a search box.
- `d5` (hold 0.4 s) «באסון השרשרת מתקצרת: מיפוי החירום של קופרניקוס נותן דיווח ראשון כ-4 שעות מההפעלה, ומזמין צילומים עד 48 שעות מראש. האמנה הבין-לאומית לאסונות, 17 סוכנויות, הופעלה בפעם ה-1,000 בנובמבר 2025.»
  - EN: "In a disaster the chain shortens: Copernicus emergency mapping gives a first report about four hours after activation, and can order images forty-eight hours ahead. The International Charter, seventeen agencies, reached its thousandth activation in November twenty twenty-five."
  - **@באסון / disaster:** a flood glyph; the chain strip shortens. **@כארבע / four:** 'Copernicus emergency mapping: first report ≈ 4 h' / 'מיפוי החירום של קופרניקוס: דיווח ראשון כ-4 שעות'. **@ארבעים / forty-eight:** 'ordering up to 48 h ahead' / 'הזמנה עד 48 שעות מראש'. **@האמנה / Charter:** 'International Charter: since 2000, 17 agencies, 1,000th activation (Nov 2025)' / 'האמנה הבין-לאומית: מאז 2000, 17 סוכנויות, הפעלה 1,000 (נובמבר 2025)'.

**E · The whole chain**

- `T5` (silent, 0.6 s). Cross-fade to the chain demo: three time lines in hours (left to right in both versions), 'through the operator' / 'דרך המפעיל', 'direct reception' / 'קליטה ישירה', 'from the archive' / 'מהארכיון'; legend colours as in the chapter (plan C.a, waiting grey, imaging gold, downlink C.c, processing C.b, delivery C.d).
- `e1` «השרשרת כולה על ציר זמן אחד: בהדגמה היעף הבא מגיע אחרי 20 שעות, והתמונה אצל הלקוח אחרי כ-25 וחצי. העיבוד: שעה וחצי.»
  - EN: "On one time line: in the demo the next pass comes after twenty hours, and the customer has the image after about twenty-five and a half. Processing: one and a half."
  - **@ציר / line:** the time axis 'hours from the request' / 'שעות מהבקשה'. **@עשרים / twenty:** the operator line: a grey block 'waiting for a pass: 20 h' / 'המתנה ליעף: 20 שעות', boxed in white. **@הלקוח / customer:** the end marker 'image at ≈ 25.5 h' / 'התמונה אחרי כ-25.5 שעות'. **@העיבוד / Processing:** the orange processing block '1.5 h' / '1.5 שעות' glows, small.
- `e2` «בלי תחנה קוטבית: עוד כחמש וחצי שעות. יעף מיד: פחות משש שעות. מהארכיון: כשעתיים, אבל רק ממה שכבר צולם.»
  - EN: "No polar station: about five and a half hours more. A pass right away: under six hours. The archive: about two hours, but only for what was already imaged."
  - **@קוטבית / polar:** the polar station toggled off: the two station waits stretch, '+5.5 h' / 'עוד 5.5 שעות'. **@מיד / away:** wait set to zero: the line ends 'under 6 h' / 'פחות מ-6 שעות'. **@מהארכיון / archive:** the archive line ends at '≈ 2 h' / 'כ-2 שעות', tag 'only what was already imaged' / 'רק מה שכבר צולם'.
- `e3` (hold 0.5 s) «העיבוד הוא לא החוליה האיטית; ההמתנה היא, להזדמנות או לחליפה. לכן מקצרים בעוד לוויינים, הטיה מהירה, תחנות קוטביות, ממסרים והזמנה מראש, לא במחשב מהיר יותר.»
  - EN: "Processing is not the slow link; waiting is, for an opportunity or a pass. So shorten the chain with more satellites, fast tilting, polar stations, relays and ordering ahead, not a faster computer."
  - **@האיטית / slow:** misconception card 'processing is slow' / 'העיבוד איטי' struck through. **@ההמתנה / waiting:** the waiting blocks glow. **@לוויינים / satellites:** chips: 'more satellites' / 'עוד לוויינים', 'fast tilt' / 'הטיה מהירה', 'polar stations' / 'תחנות קוטביות', 'relays' / 'ממסרים', 'order ahead' / 'הזמנה מראש'. **@במחשב / computer:** a fast computer glyph struck through.

**F · Three things to take away; the summary**

- `T6` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `f1` «שלושה דברים לקחת מהנושא. אחד: מצלמים מטרה רק ביעף קרוב מספיק, ביום ובלי עננים; הטיה מוסיפה הזדמנויות ועולה ברזולוציה.»
  - EN: "Three things to take away. One: a target is imaged only on a pass close enough, by day, without cloud; tilting adds chances but costs resolution."
  - **@אחד / One:** card 1: a swath over a pin, sun and no cloud. **@הטיה / tilting:** a tilt with a growing pixel.
- `f2` «שניים: התכנון בוחר לפי עדיפות ומעלה פקודות מתוזמנות בחליפה; התמונה יורדת רק בחליפה הבאה.»
  - EN: "Two: planning chooses by priority and uploads time-tagged commands in a pass; the image comes down at the next pass."
  - **@שניים / Two:** card 2: a priority list into time-tagged commands up a pass arc. **@התמונה / image:** an image waiting in memory for the next pass.
- `f3` (hold 0.5 s) «שלושה: ביטים הופכים למוצרים, מ-L0 עד L2A, והחוליה האיטית היא ההמתנה, לא העיבוד.»
  - EN: "Three: bits become products, L zero to L two A, and the slow link is the wait, not the processing."
  - **@שלושה / Three:** card 3: 'L0 · L1C · L2A'. **@האיטית / slow:** the grey waiting block.
- `f4` (hold 1.6 s) «זה היה הנושא האחרון. בסיכום: בקשת צילום אחת מתחילתה ועד סופה, והקורס כולו בתוכה.»
  - EN: "That was the last topic. In the summary: one request from start to finish, with the whole course in it."
  - nextUp card. **@האחרון / last:** 'the last topic' / 'הנושא האחרון' ticks. **@בסיכום / summary:** title 'Chapter summary' / 'סיכום הפרק'. **@והקורס / course:** the chain strip with one request running from start to finish.
- `END` (silent, 0.8 s). Fade.

### `ch13_summary` · סיכום הפרק והקורס: מהבקשה ועד התמונה

25 rows (19 narrated), 367 words of Hebrew `say` (2,105 characters without niqqud) and 500 English words; about 3:46 in English and 3:12 in Hebrew. 41 vocalized words. Poster: row `c3` at 0.9 (the whole mission chain as one row of links, request to map, with the chapter numbers of the course under each link and the slowest link (waiting for a pass) highlighted).

Takes (the same in both languages): A: s1, s2, a1, a2, a3, a4; B: b1, b2, b3; C: c1, c2, c3, c4; D: d1, d2, d3, e1, e2, e3.

Outline in `data/00-meta.json`: The meta outline says "the whole chain in six minutes" and plans 6 minutes; the rule caps every video at 5:00, and the video is 3:12 in Hebrew and 3:46 in English. It also says the chain "is as strong as its slowest link"; for a chain measured in hours "as fast as its slowest link" is what the chapter means. Suggested outline: "השרשרת כולה, וכל חוליה מחזירה לפרק שלה: מסלול וחליפות, הכוון, סביבה, חיישן, אותות, עיבוד ודחיסה, אנטנה וקישור, תחנות ותכנון. והתשובה לשאלה המנחה: בין הבקשה לתמונה יש שרשרת, והיא מהירה כמו החוליה האיטית שלה, שהיא כמעט תמיד המתנה. בסוף: התוצר של הפרק, תוכנית לשרשרת משימה בשיטפון." and minutes 4.


**S · Title and the short answer**

- `S0` (silent, 1.2 s). Dark frame; the chain strip of the whole chapter, empty, left to right in both versions.
- `s1` (hold 0.3 s) «סיכום הפרק: מה קורה בין הבקשה לצילום לבין התמונה על המסך?»
  - EN: "The chapter in brief: what happens between the request for an image and the image on the screen?"
  - Kicker 'Chapter 13 · Summary' / 'פרק 13 · סיכום', the guiding question as the title.
- `s2` (hold 0.5 s) «התשובה הקצרה: שרשרת של חוליות, ורוב הזמן בה הוא המתנה. ששת הנושאים הם הדרך אליה.»
  - EN: "The short answer: a chain of links, and most of its time is waiting. The six topics are the way there."
  - **@שרשרת / chain:** the chain strip fills: request, plan, command, image, store, downlink, process, deliver. **@המתנה / waiting:** most of its length turns grey: 'waiting' / 'המתנה'. **@ששת / six:** six topic chips line up under it.

**A · Topics 1 to 3**

- `T1` (silent, 0.6 s). Cross-fade; topic chip 1 lights.
- `a1` «בנושא הראשון: לוויין נמוך בקשר עם תחנה רק בחליפות של דקות, ובכל חליפה השרידות קודמת: קודם טלמטריה, ורק אחר כך פקודות מתוזמנות ותמונות.»
  - EN: "Topic one: a low satellite talks to a station only in passes of a few minutes, and in every pass survival comes first: telemetry, then time-tagged commands and images."
  - **@בחליפות / passes:** an orbit with a short green pass and the red dashed silence. **@השרידות / survival:** chip 'survival first' / 'שרידות קודם' with a telemetry line. **@פקודות / commands:** a time-tagged command list.
- `a2` «לשני הצרכים שני ערוצים: ערוץ שליטה איטי ואמין בתחום S, וערוץ נתונים מהיר בתחום X.»
  - EN: "Two needs, two channels: a slow, reliable control channel in S band, and a fast data channel in X band."
  - Two pipes from the satellite: **@אס / S:** 'S: slow, reliable' / 'S: איטי ואמין'. **@אקס / X:** 'X: fast' / 'X: מהיר'.
- `a3` «בנושא השני: הצלחת לא מגבירה את האות, אלא מרכזת אותו. קוטר כפול נותן פי ארבעה שבח, ואלומה צרה בחצי.»
  - EN: "Topic two: a dish does not amplify, it concentrates. Twice the diameter gives four times the gain and half the beam."
  - Topic chip 2; the dish cross-section. **@מגבירה / amplify:** an amplifier glyph struck through. **@ארבעה / four:** a dish of double diameter: '× 4 gain' / 'פי 4 שבח'. **@בחצי / half:** its beam halves.
- `a4` (hold 0.4 s) «בנושא השלישי, המחיר של אלומה צרה: לעקוב בדיוק אחרי לוויין שחוצה את השמיים בדקות, להתמודד עם בור המנעול ליד הזניט, ולתקן את הדופלר.»
  - EN: "Topic three is the price of a narrow beam: follow a satellite across the sky in minutes, deal with the keyhole near the zenith, and correct for Doppler."
  - Topic chip 3; the sky dome. **@המחיר / price:** a narrow beam following a pass. **@בור / keyhole:** the keyhole circle at the zenith. **@הדופלר / Doppler:** a small Doppler curve.

**B · Topics 4 to 6**

- `T2` (silent, 0.6 s). Cross-fade; topic chip 4 lights; the decibel columns.
- `b1` «בנושא הרביעי חיברנו הכול לתקציב קישור: מעשירית וואט בלוויין מגיע לצלחת פחות ממיליונית של מיליונית, ועדיין נשארים כ-10 דציבל מרווח.»
  - EN: "Topic four put it all into a link budget: from a tenth of a watt on the satellite, less than a millionth of a millionth reaches the dish, and about ten decibels of margin still remain."
  - **@מעשירית / tenth:** '0.1 W' / '0.1 וואט' at the first column. **@ממיליונית / millionth:** the drop: 'less than a millionth of a millionth' / 'פחות ממיליונית של מיליונית'. **@מרווח / margin:** the margin bracket '≈ 10 dB' / 'כ-10 דציבל'.
- `b2` «בנושא החמישי: המקום חשוב לא פחות מהצלחת. תחנה ליד הקוטב רואה לוויין קוטבי כמעט בכל הקפה, ורשתות משותפות, תחנות כשירות ולווייני ממסר מקצרים את הפערים.»
  - EN: "Topic five: place matters as much as the dish. A station near the pole sees a polar satellite on almost every orbit, and shared networks, service stations and relays shorten the gaps."
  - Topic chip 5. **@המקום / place:** a dish beside a map pin: 'place' / 'מקום'. **@הקוטב / pole:** the polar view with converging tracks and a station near the pole. **@ורשתות / networks:** a network, a booking calendar and a relay.
- `b3` (hold 0.5 s) «ובנושא השישי חיברנו את החוליות לשרשרת אחת. בהדגמה התמונה מגיעה אחרי כ-25 וחצי שעות, ומתוכן העיבוד שעה וחצי: החוליה האיטית היא ההמתנה ליעף ולחליפה.»
  - EN: "Topic six joined the links into one chain. In the demo the image arrives after about twenty-five and a half hours, and processing is one and a half of them: the slow link is the wait for a pass."
  - Topic chip 6. **@לשרשרת / chain:** the chain strip again. **@כעשרים / twenty-five:** the operator time line: '≈ 25.5 h' / 'כ-25.5 שעות'. **@העיבוד / processing:** the processing block '1.5 h' / '1.5 שעות'. **@האיטית / slow:** the waiting blocks glow: 'the slow link' / 'החוליה האיטית'.

**C · The course: every link was a chapter; what we simplified**

- `T3` (silent, 0.6 s). Cross-fade to the chain strip, larger, with an empty chapter row under it.
- `c1` «זה גם סוף הקורס, וכל חוליה בשרשרת הייתה פרק.»
  - EN: "This is also the end of the course, and every link of the chain was a chapter."
  - **@הקורס / course:** chip 'the end of the course' / 'סוף הקורס'. **@פרק / chapter:** chapter-number chips start to appear under the links.
- `c2` «המסלול והעקבה קבעו מתי אפשר לצלם. ההכוון והמצלמה קבעו מה רואים. סביבת החלל קבעה מה הלוויין צריך לשרוד.»
  - EN: "The orbit and the ground track set when you can image. Pointing and the camera set what you see. The space environment sets what the satellite must survive."
  - **@המסלול / orbit:** under the opportunity link: '1 to 5' / '1 עד 5' (orbit and ground track). **@ההכוון / Pointing:** under imaging: '6, 8, 10' (pointing, camera, radar). **@סביבת / environment:** on the satellite: '7' (the space environment).
- `c3` «הקישור והדחיסה קבעו כמה יורד, והעיבוד והמיקום הפכו ביטים למפה. מי שמבין את השרשרת יודע איפה לחפש כשמשהו בה מתעכב.»
  - EN: "The link and compression set how much comes down, and processing and location turn bits into a map. Whoever understands the chain knows where to look when something in it is late."
  - **@הקישור / link:** under storage and downlink: '9, 12' and 'topics 2 to 4' / 'נושאים 2 עד 4'; under the station pass: '3, topic 5' / '3, נושא 5'. **@והעיבוד / processing:** under processing: '6, 8, 11, 12'; the image becomes a map. **@מתעכב / late:** a magnifier moves along the strip: 'where it is late' / 'איפה מתעכב'.
- `c4` (hold 0.5 s) «התמונה שבנינו פשוטה מהמציאות: מסלולים מעגליים, כדור ארץ כדורי, תקציב קישור אחד בלי גשם, וזמנים טיפוסיים. רישוי תדרים, אבטחת סייבר של מערך הקרקע ותוכנת התזמון הם עולמות בפני עצמם.»
  - EN: "Our picture was simpler than reality: circular orbits, a spherical Earth, one example budget without rain, typical times. Frequency licensing, ground cyber security and scheduling software are each a world of their own."
  - **@פשוטה / simpler:** a card 'simplified' / 'פשטנו': 'circular orbits' / 'מסלולים מעגליים', 'a spherical Earth' / 'כדור ארץ כדורי', 'one budget, no rain' / 'תקציב אחד, בלי גשם', 'typical times' / 'זמנים טיפוסיים'. **@רישוי / Frequency:** a second card 'left out' / 'לא נגענו': 'frequency licensing' / 'רישוי תדרים', 'ground cyber security' / 'אבטחת סייבר בקרקע', 'scheduling software' / 'תוכנת תזמון'.

**D · Three things to take away; the product; the end of the course**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways layout.
- `d1` «שלושה דברים לקחת מהפרק. אחד: לוויין נמוך מדבר עם הקרקע רק בחליפות של דקות: קודם שרידות, אחר כך המשימה, בשני ערוצים.»
  - EN: "Three things to take away. One: a low satellite talks to the ground only in passes of minutes: survival first, then the mission, over two channels."
  - **@אחד / One:** card 1: a pass arc. **@שרידות / survival:** 'survival first, two channels' / 'קודם שרידות, שני ערוצים'.
- `d2` «שניים: צלחת מרכזת ולא מגבירה, ותקציב הקישור מחבר שבחים, מחסיר הפסדים ובודק את המרווח.»
  - EN: "Two: a dish concentrates and does not amplify, and the link budget adds gains, subtracts losses and checks the margin."
  - **@שניים / Two:** card 2: a dish beam. **@ותקציב / budget:** the decibel columns with the margin.
- `d3` (hold 0.5 s) «שלושה: השרשרת מהירה כמו החוליה האיטית שלה, וזו כמעט תמיד ההמתנה. מקצרים אותה בגאוגרפיה, ברשתות, בממסרים ובהזמנה מראש.»
  - EN: "Three: the chain is as fast as its slowest link, and that is almost always waiting. Geography, networks, relays and ordering ahead shorten it."
  - **@שלושה / Three:** card 3: the chain strip. **@ההמתנה / waiting:** the grey waiting link glows; chips 'geography, networks, relays, order ahead' / 'גאוגרפיה, רשתות, ממסרים, הזמנה מראש'.
- `e1` «התוצר שלך: נהר בצפון איטליה צפוי לעלות על גדותיו בעוד כיומיים, ורשות ההגנה האזרחית פונה לשירות מיפוי החירום של קופרניקוס.»
  - EN: "Your product: a river in northern Italy is expected to flood in about two days, and civil protection turns to Copernicus emergency mapping."
  - The product card (reading order). **@התוצר / product:** title 'Your product' / 'התוצר שלך'. **@נהר / river:** a map of northern Italy with a river and a clock 'in ≈ 2 days' / 'בעוד כיומיים'. **@קופרניקוס / Copernicus:** 'civil protection to Copernicus emergency mapping' / 'הגנה אזרחית אל מיפוי החירום של קופרניקוס'.
- `e2` «בשמונה עד שתים עשרה משפטים, עקוב אחרי הבקשה עד המפה: מה קורה בכל חוליה, מה קובע את הזמן שלה, איפה למדת עליה, ואיך תקצר את הארוכה.»
  - EN: "In eight to twelve sentences, follow the request to the map: what happens in each link, what sets its time, where you learned it, and how you would shorten the longest one."
  - **@בשמונה / eight:** '8 to 12 sentences' / '8 עד 12 משפטים'. **@בכל / each:** four prompts per link: 'what happens' / 'מה קורה', 'what sets its time' / 'מה קובע את הזמן', 'where you learned it' / 'איפה למדת'. **@הארוכה / longest:** 'the longest link, and how to shorten it' / 'החוליה הארוכה, ואיך לקצר'.
- `e3` (hold 1.6 s) «כאן הקורס נגמר: מהמסלול הראשון ועד המפה על המסך של צוות ההצלה, כל החוליות עכשיו אצלך.»
  - EN: "Here the course ends: from the first orbit to a map on a rescue team's screen, every link is now yours."
  - The first orbit of the course (a thin ellipse) at the reading-order start, the map on a rescue team's screen at the other end, joined by the chain strip; every link lights once. Hold, then fade.
- `END` (silent, 0.8 s). Fade.

## Pronunciation list for a test recording

The eight scripts send 678 words to the Hebrew voice with niqqud (in `say` only, never in the caption): 261
different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading.
Before the real takes, record the test text below once with the chosen voice and listen for every word of the table; a
word the voice still gets wrong needs a different spelling in `say` (the caption does not change). The forms that
earlier chapters already used (הַקָּפָה, גֵּאוֹסְטַצְיוֹנָרִי, הֶלְיוֹסִינְכְרוֹנִי, אַטְמוֹסְפֵרָה, אִם, אֶל and others) keep their readings.

| Word in `say` | Intended reading | Why it is vocalized | Uses | A sentence that holds it |
|---|---|---|---|---|
| אוֹ | o | letter name (O); bare also o (or) | 5: t5.c3, t5.c5, t5.c5, t5.c5 ... | אֶס אוֹ פִּי מקבלת הרשאות מִבְצָעִיּוֹת מהמפעיל הראשי: מתכננת יְעָפִים ושולחת פיקוד מִבְצָעִי, אבל הַשְּׂרִידוּת נשארת אצלו. |
| אוּנָּה | una | technical term: una (a lobe); the bare word can be read ona (a season) | 1: t2.d3 | עֲקוּם הקרינה, בְּדֶצִיבֶּלִים: אוּנָּה ראשית, ולצידה אוּנּוֹת צד. |
| אוּנּוֹת | unot | technical term: unot (lobes); the bare word can be read onot (seasons) | 4: t2.d3, t2.d5, t2.f3, t4.b3 | עֲקוּם הקרינה, בְּדֶצִיבֶּלִים: אוּנָּה ראשית, ולצידה אוּנּוֹת צד. |
| אוּנַּת | unat | technical term: unat (the lobe of); the bare word can be read onat | 1: t2.d4 | בהארה אחידה אוּנַּת הצד הראשונה נמוכה בשבעה עשר נקודה שש דֶּצִיבֶּל: בְּצַלַּחַת של שבעה וחצי מטר זה עדיין כשלושים ושמונה דִּי בִּי אַיי לכיוון לא רצוי. |
| אָזִימוּט | azimut | loanword (azimuth) | 1: t3.c1 | מַעֲקָב לפי תָּכְנִית: אָזִימוּט וְהַגְבָּהָה לכל שנייה, שחושבו מראש מהמסלול. |
| אַחֵר | acher | homograph: acher (other) vs achar (after) | 2: t3.d1, t4.d1 | גם כשהכיוון מושלם, האות מגיע בְּתֶדֶר אַחֵר: דּוֹפְּלֶר. |
| אַחַר | achar | homograph: achar (after, in achar kach) vs acher (other) | 3: t1.b4, summary.a1, summary.d1 | כשש שעות אַחַר כך הלוויין נכנס לבד למצב בטוח. |
| אַחֶרֶת | acheret | homograph: acheret (other) vs ichart (you were late) | 4: opening.b4, t1.a6, t1.b7, t1.d7 | מעל תחנה אַחֶרֶת, אולי ליד הקוטב הצפוני, צַלַּחַת עָקְבָה אחריו בשמיים וקלטה את הביטים. |
| אֵטָה | eta | Greek letter eta | 2: t2.c3, t2.c3 | לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. |
| אַטְמוֹסְפֵרָה | atmosfera | loanword (atmosphere) | 1: t3.b1 | הַחֲלִיפָה הטובה ביותר לקישור עוברת ממש מעל הראש: טווח קצר, אַטְמוֹסְפֵרָה דקה. |
| אַטְמוֹסְפֵרִי | atmosferi | loanword: atmosferi (atmospheric) | 1: t6.d2 | אֶל שתיים אֵיי: אחרי תיקון אַטְמוֹסְפֵרִי, הקרקע עצמה, מה שהחקלאי משווה. |
| אִי | i | letter name (E); bare also i (an island) or ei | 6: t3.c2, t3.c5, t3.c5, t4.b2 ... | בְּטִי אֶל אִי השגיאה כקילומטר ביום הפרסום, וגדלה בקילומטר עד שלושה ביום. |
| אִיזוֹטְרוֹפִּית | izotropit | loanword (isotropic) | 2: t2.c1, t4.a5 | שֶׁבַח: פִּי כמה האנטנה מְשַׁדֶּרֶת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה אִיזוֹטְרוֹפִּית שֶׁמְּשַׁדֶּרֶת שווה לכל הכיוונים. |
| אֵיי | ey | letter name (A), in Ka band | 4: t3.c4, t6.d2, t6.d2, t6.f3 | בתחום קֵיי אֵיי, עם אֲלוּמָּה של עשירית מעלה, גם קילומטר אחד עוֹלֶה יותר משלושה דֶּצִיבֶּל. |
| אַיי | ai | letter name (I) | 6: t2.c3, t2.c5, t2.c7, t2.d4 ... | ביחידות דִּי בִּי אַיי: דֶּצִיבֶּלִים ביחס לָאִיזוֹטְרוֹפִּית. |
| אֵייץ׳ | eych | letter name (H) | 1: t2.e3 | בְּיוּ אֵייץ׳ אֶף יותר מסיבוב וחצי, בתחום אֶס כעשרים מעלות, ובתחום אֶקְס פחות משתיים. |
| אֶל | el | homograph: el (to; also the letter L) vs al (do not) | 8: t3.s1, t3.c2, t4.a3, t6.d2 ... | סיכום הנושא השלישי: איך מְכַוְּונִים צַלַּחַת צרה אֶל לוויין שחולף בשמיים במהירות שבעה קילומטר בשנייה? |
| אֲלוּמָּה | aluma | technical term: aluma (a beam) | 7: opening.d1, t2.f4, t3.c3, t3.c4 ... | בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שֶׁבַח ורוחב אֲלוּמָּה של צַלַּחַת, ולבנות תקציב קישור פשוט בִּדְצִיבֶּלִים. |
| אֲלוּמּוֹת | alumot | technical term: alumot (beams) | 1: opening.d3 | הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר. |
| אִם | im | homograph: im (if) vs em (a mother) | 3: opening.c5, t1.b7, t2.a1 | איך מְחַשְּׁבִים אִם הקישור בכלל ייסגר? |
| אֶם | em | letter name (M); bare also im (if) or em (a mother) | 3: t4.b2, t4.b2, t4.c3 | עשירית וואט היא עשרים דִּי בִּי אֶם. |
| אֶן | en | letter name (N) | 4: t4.c1, t4.e2, t5.b4, t6.d3 | תלוי בקצב: אִי בִּי חֶלְקֵי אֶן אֶפֶס, אנרגיה לביט מול הרעש, קובע כמה ביטים יתהפכו. |
| אֶנְד | end | English word and, in TT&C | 3: t1.d1, t1.e3, t3.d4 | ערוץ השליטה, טִי טִי אֶנְד סִי, חייב לעבוד גם במצב בטוח. |
| אֶס | es | letter name (S): the S band | 38: t1.d1, t1.d7, t1.d7, t2.c7 ... | לכן הוא איטי ואמין, בתחום אֶס, סביב שְׁנֵי ג׳יגה-הֶרְץ. |
| אֶסְטְרָאק | estrak | network name ESTRACK | 1: t5.b4 | אף אחד לא בונה רשת לבד, ותקני סִי סִי אֶס דִּי אֶס מאפשרים לשתף: אֶסְטְרָאק האירופית משרתת יותר מעשרים משימות, וְהַדִּי אֶס אֶן של נָאסָא מחזיקה שלושה אתרים, מאה ועשרים מעלות זה מזה. |
| אֶף | ef | letter name (F): ef, not af (also, a nose) | 1: t2.e3 | בְּיוּ אֵייץ׳ אֶף יותר מסיבוב וחצי, בתחום אֶס כעשרים מעלות, ובתחום אֶקְס פחות משתיים. |
| אֶפֶס | efes | short word: efes (zero), in N zero | 4: t4.c1, t4.e2, t6.d2, t6.f3 | תלוי בקצב: אִי בִּי חֶלְקֵי אֶן אֶפֶס, אנרגיה לביט מול הרעש, קובע כמה ביטים יתהפכו. |
| אֶקְס | eks | letter name (X): the X band | 12: t1.d2, t2.a4, t2.c5, t2.e3 ... | התמונות עוברות בערוץ נתוני הַמַּטְעָד: מהיר, בתחום אֶקְס, סביב שמונה ג׳יגה-הֶרְץ, עם אנטנה מְכוּוֶּנֶת. |
| אָר | ar | letter name (R) | 5: t4.b2, t5.b7, t5.c2, t5.c5 ... | פחות אחד לַכֶּבֶל, ועוד ארבע לאנטנת הלוויין: אִי אַיי אָר פִּי של עשרים ושלושה דִּי בִּי אֶם. |
| בְּאָזִימוּט | be-azimut | loanword (azimuth) | 1: t3.f1 | אחד: מְכַוְּונִים צַלַּחַת בְּאָזִימוּט וּבְהַגְבָּהָה, וליד הַזֵּנִיט יש בּוֹר מנעול. |
| בָּאָזִימוּט | ba-azimut | loanword (azimuth), with ba- | 1: t3.a4 | ולפי לוח הַחֲלִיפוֹת, הַצַּלַּחַת מחכה בָּאָזִימוּט הנכון עוד לפני שהלוויין מופיע. |
| בַּאק | bak | English word Buck, in the book's term | 1: t5.c4 | ומה שֶׁהַסֵּפֶר קורא בַּאק דָּאטָה בַּיי הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה. |
| בְּאֶקְס | be-eks | letter name (X): the X band, with be- | 1: t4.d2 | לכן התמונות יורדות בְּאֶקְס. |
| בְּבִּי | be-bi | letter name (B) in BPSK, with be- | 1: t4.c1 | בְּבִּי פִּי אֶס קֵיי צריך תשע נקודה שש דֶּצִיבֶּל לשגיאה אחת מכל מאה אלף. |
| בַּדְּמָמָה | ba-dmama | short technical word: dmama (silence, no contact); with ba- | 1: t1.b3 | וְאִם משהו מתקלקל בַּדְּמָמָה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את הַמַּטְעָד וּמְפַנֶּה את הלוחות לשמש. |
| בְּדֶצִיבֶּלִים | be-detsibelim | loanword (decibel) | 3: t2.d3, t3.c5, t4.e2 | עֲקוּם הקרינה, בְּדֶצִיבֶּלִים: אוּנָּה ראשית, ולצידה אוּנּוֹת צד. |
| בִּדְצִיבֶּלִים | bi-detsibelim | loanword: bi-detsibelim (in decibels) | 1: opening.d1 | בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שֶׁבַח ורוחב אֲלוּמָּה של צַלַּחַת, ולבנות תקציב קישור פשוט בִּדְצִיבֶּלִים. |
| בְּדַרְמְשְׁטַאט | be-darmshtat | place name Darmstadt | 1: t1.c3 | סֶנְטִינֶל שתיים מופעל ממרכז בקרה בְּדַרְמְשְׁטַאט, והפקודות עוברות בעיקר דרך קִירוּנָה שבשוודיה. |
| בְּהַגְבָּהָה | be-hagbaha | technical term: hagbaha (elevation) | 2: t4.c5, t4.d5 | בְּהַגְבָּהָה של חמש מעלות הולכים עוד כשלוש נקודה ארבע דֶּצִיבֶּל. |
| בּוֹר | bor | homograph: bor (a pit, the keyhole) vs bur (uncultivated) | 4: t3.b3, t3.b4, t3.f1, summary.a4 | האזור ליד הַזֵּנִיט, שבו מנוע הָאָזִימוּט לא עומד בקצב, נקרא בּוֹר המנעול. |
| בַּחֲלִיפָה | ba-chalifa | technical term: chalifa (a pass); with ba- | 6: t1.a6, t1.d6, t3.a3, t6.c2 ... | הוא מבצע פקודות מְתוּזְמָנוֹת שעלו בַּחֲלִיפָה: לצלם בשעה כזאת, להפעיל מַשְׁדֵּר בשעה אַחֶרֶת. |
| בַּחֲלִיפוֹת | ba-chalifot | technical term: chalifot (passes); with ba- | 3: t1.e1, summary.a1, summary.d1 | אחד: לוויין נמוך מדבר עם תחנה רק בַּחֲלִיפוֹת קצרות, ובשאר הזמן עובד לבד לפי פקודות מְתוּזְמָנוֹת. |
| בַּחֲלִיפַת | ba-chalifat | technical term: chalifat (a pass of), construct, with ba- | 1: t3.d2 | היא משתנה הכי מהר באמצע הַחֲלִיפָה: בַּחֲלִיפַת זֵנִיט כאחת נקודה שבע קילו-הֶרְץ בכל שנייה. |
| בְּטִי | be-ti | letter name (T) in TLE, with be- | 1: t3.c2 | בְּטִי אֶל אִי השגיאה כקילומטר ביום הפרסום, וגדלה בקילומטר עד שלושה ביום. |
| בִּי | bi | letter name (B) | 11: t2.c3, t2.c5, t2.c7, t2.d4 ... | ביחידות דִּי בִּי אַיי: דֶּצִיבֶּלִים ביחס לָאִיזוֹטְרוֹפִּית. |
| בְּיוּ | be-yu | letter name (U) in UHF, with be- | 1: t2.e3 | בְּיוּ אֵייץ׳ אֶף יותר מסיבוב וחצי, בתחום אֶס כעשרים מעלות, ובתחום אֶקְס פחות משתיים. |
| בַּיי | bai | English word buy | 1: t5.c4 | ומה שֶׁהַסֵּפֶר קורא בַּאק דָּאטָה בַּיי הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה. |
| בְּיַעַף | be-yaaf | course term: be-yaaf (on a pass over the target) | 2: t6.b1, t6.f1 | בְּיַעַף יש בדרך כלל הרבה בקשות, ובין צילום לצילום הלוויין מסתובב ומתייצב. |
| בַּיַּעַף | ba-yaaf | course term: ba-yaaf (on the pass) | 1: t6.b2 | מילוי לפי הסדר בַּיַּעַף: שוב חמש, אבל מטרה חשובה יוצאת. |
| בְּמָאטֶרָה | be-matera | place name Matera; the bare word can be read be-matara (in a target) | 1: t5.a2 | בְּמָאטֶרָה, בקו רוחב ארבעים ואחת: כחמש. |
| בְּמִמְסָרִים | be-mimsarim | technical term: be-mimsarim (with relays) | 1: summary.d3 | מקצרים אותה בגאוגרפיה, ברשתות, בְּמִמְסָרִים ובהזמנה מראש. |
| בִּנְצִילוּת | bi-netsilut | technical term: netsilut (efficiency) | 1: t2.d2 | זה הפוך: בִּנְצִילוּת של שישים אחוז, הולכים לאיבוד ארבעים. |
| בִּסְבָאלְסָאט | bi-svalsat | place name SvalSat (a station on Svalbard), with bi- | 1: t5.a4 | לכן תחנה קוֹטְבִּית היא הנכס היקר ביותר של משימה קוֹטְבִּית: בִּסְבָאלְסָאט, בשבעים ושמונה צפון, יש יותר ממאה ושישים אנטנות. |
| בְּסֶנְטִינֶל | be-sentinel | proper name Sentinel | 1: t1.d3 | בְּסֶנְטִינֶל שתיים הָאֶס עוֹלֶה בשישים וארבעה קילו-ביט ויורד בשניים מגה-ביט בשנייה. |
| בַּסֵּפֶר | ba-sefer | homograph: ba-sefer (in the book) vs ba-sapar | 1: t5.c5 | התשובה בַּסֵּפֶר על אֶס אוֹ פִּי מול יוּ סִי אֶס משווה בפועל בין אֶס אוֹ פִּי לְג׳י אָר אֶס. |
| בְּעֵרֶךְ | be-erech | homograph: be-erech (about) vs be-arach | 1: t2.c4 | רוחב הָאֲלוּמָּה: הזווית בין שתי נקודות חצי העוצמה, שלושה דֶּצִיבֶּל מתחת לשיא: בְּעֵרֶךְ שבעים לַמְדָּא חֶלְקֵי דִּי מעלות. |
| בְּצַלַּחַת | be-tsalachat | technical term: tsalachat (a dish antenna) | 2: t2.d4, t3.c4 | בהארה אחידה אוּנַּת הצד הראשונה נמוכה בשבעה עשר נקודה שש דֶּצִיבֶּל: בְּצַלַּחַת של שבעה וחצי מטר זה עדיין כשלושים ושמונה דִּי בִּי אַיי לכיוון לא רצוי. |
| בִּשְׁנֵי | bi-shnei | homograph: bi-shnei (in two of) vs be-sheni (on Monday) | 2: t4.d5, summary.d1 | הַגְבָּהָה מינימלית גבוהה יותר מקצצת זמן בִּשְׁנֵי קצות הַחֲלִיפָה: בְּהַגְבָּהָה נמוכה הקישור חלש יותר, אבל ארוך יותר. |
| בְּתֶדֶר | be-teder | technical term: teder (frequency) | 1: t3.d1 | גם כשהכיוון מושלם, האות מגיע בְּתֶדֶר אַחֵר: דּוֹפְּלֶר. |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'ostatsyonari | loanword (geostationary) | 3: t3.e1, t5.b7, t6.c4 | לוויין גֵּאוֹסְטַצְיוֹנָרִי עומד במקום בשמיים: מְכַוְּונִים פעם אחת, אין חֲלִיפוֹת וכמעט אין דּוֹפְּלֶר. |
| גָּדֵל | gadel | homograph: gadel (grows) vs gadal (grew) | 2: t4.a1, t4.b5 | האנרגיה מתפרשת על כדור, ששטחו גָּדֵל עם ריבוע המרחק. |
| ג׳יגה-הֶרְץ | giga-herts | homograph: herts (hertz) vs ha-rats (the runner) | 2: t1.d1, t1.d2 | לכן הוא איטי ואמין, בתחום אֶס, סביב שְׁנֵי ג׳יגה-הֶרְץ. |
| דָּאטָה | data | English word data | 1: t5.c4 | ומה שֶׁהַסֵּפֶר קורא בַּאק דָּאטָה בַּיי הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה. |
| דּוֹפְּלֶר | dopler | name: Doppler | 2: t3.d1, t3.e1 | גם כשהכיוון מושלם, האות מגיע בְּתֶדֶר אַחֵר: דּוֹפְּלֶר. |
| דִּי | di | letter name (D) | 18: t1.d7, t2.c3, t2.c3, t2.c3 ... | וּשְׁנֵי הצדדים מדברים בשפה משותפת: תקני סִי סִי אֶס דִּי אֶס, של ועדה בין-לאומית של סוכנויות חלל. |
| דְּמָמָה | dmama | short technical word: dmama (silence, no contact) | 1: t1.a3 | לוויין נמוך נראה מהתחנה רק בזמן חֲלִיפָה, ובשאר הַהַקָּפָה יש דְּמָמָה. |
| דֶּצִיבֶּל | detsibel | loanword (decibel) | 22: t2.c4, t2.c7, t2.d4, t2.d5 ... | רוחב הָאֲלוּמָּה: הזווית בין שתי נקודות חצי העוצמה, שלושה דֶּצִיבֶּל מתחת לשיא: בְּעֵרֶךְ שבעים לַמְדָּא חֶלְקֵי דִּי מעלות. |
| דֶּצִיבֶּלִים | detsibelim | loanword (decibel) | 2: opening.d3, t2.c3 | הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר. |
| הָאָזִימוּט | ha-azimut | loanword (azimuth) | 3: t3.a3, t3.b2, t3.b3 | בַּחֲלִיפָה עם שיא של ארבעים מעלות שתי הזוויות משתנות לאט: הָאָזִימוּט מסתובב בפחות מחצי מעלה בשנייה. |
| הָאַטְמוֹסְפֵרָה | ha-atmosfera | loanword (atmosphere) | 1: t6.d2 | אֶל אחת סִי: כל פיקסל במקומו על המפה, בראש הָאַטְמוֹסְפֵרָה, באריחים של מאה קילומטר. |
| הָאִי | ha-i | letter name (E), with ha-; bare also ha-i (the island) | 1: t4.e2 | שניים: התקציב מחבר הכול בְּדֶצִיבֶּלִים, וְהַמִּרְווָח הוא מה שנשאר מעל הָאִי בִּי חֶלְקֵי אֶן אֶפֶס הנדרש, עם רזרבה. |
| הָאֲלוּמָּה | ha-aluma | technical term: aluma (a beam) | 5: t2.c4, t2.c6, t3.s2, t3.c5 ... | רוחב הָאֲלוּמָּה: הזווית בין שתי נקודות חצי העוצמה, שלושה דֶּצִיבֶּל מתחת לשיא: בְּעֵרֶךְ שבעים לַמְדָּא חֶלְקֵי דִּי מעלות. |
| הָאֶס | ha-es | letter name (S): the S band, with ha- | 3: t1.d3, t1.d5, t1.d6 | בְּסֶנְטִינֶל שתיים הָאֶס עוֹלֶה בשישים וארבעה קילו-ביט ויורד בשניים מגה-ביט בשנייה. |
| הָאֶקְס | ha-eks | letter name (X): the X band, with ha- | 2: t1.d3, t1.d5 | הָאֶקְס יורד בחמש מאות ושישים. |
| הַגֵּאוֹמֶטְרְיָה | ha-ge'ometriya | loanword (geometry) | 1: t4.a2 | הַגֵּאוֹמֶטְרְיָה אומרת רבע: משבצת אחת בחמש מאות קילומטר, ארבע באלף, שש עשרה באלפיים. |
| הַגְבָּהָה | hagbaha | technical term: hagbaha (elevation) | 2: t3.a1, t4.d5 | כדי לְכַוֵּון צריך שתי זוויות: הַגְבָּהָה מעל האופק, וְאָזִימוּט לאורכו, מהצפון בכיוון השעון. |
| הַדּוֹפְּלֶר | ha-dopler | name: Doppler, with ha- | 2: t3.f3, summary.a4 | שלושה: הַדּוֹפְּלֶר מזיז את הַתֶּדֶר בעשרות עד מאות קילו-הֶרְץ, הכי מהר באמצע הַחֲלִיפָה. |
| הַהֶכְוֵון | ha-hechven | technical term: ha-hechven (the pointing, attitude) | 1: summary.c2 | הַהֶכְוֵון והמצלמה קבעו מה רואים. |
| הַהַצְבָּעָה | ha-hatsba'a | homograph: hatsba'a (pointing) vs a vote | 1: t3.c5 | אִי היא שגיאת הַהַצְבָּעָה, תֵּטָא רוחב הָאֲלוּמָּה. |
| הַהַקָּפָה | ha-hakafa | homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee) | 1: t1.a3 | לוויין נמוך נראה מהתחנה רק בזמן חֲלִיפָה, ובשאר הַהַקָּפָה יש דְּמָמָה. |
| הַהַקָּפוֹת | ha-hakafot | homograph: hakafot (orbits) vs ha-kafot (spoons) | 1: t5.a3 | וּבִסְבָאלְבָּרְד, בשבעים ושמונה: כמעט כל ארבע עשרה הַהַקָּפוֹת, כמאה וחמישים דקות ביממה. |
| הַזֵּנִיט | ha-zenit | loanword (zenith) | 4: t3.b2, t3.b3, t3.f1, summary.a4 | ובדיוק דרך הַזֵּנִיט, הָאָזִימוּט קופץ במאה ושמונים ברגע אחד. |
| הַזֶּרֶם | ha-zerem | homograph: zerem (a current) vs zaram (flowed) | 1: t1.b2 | הכלי הראשון הוא טֶלֶמֶטְרִיָּה: מֶתַח הסוללה, הַזֶּרֶם מהלוחות, טמפרטורות, הֶכְוֵון. |
| הַחֲלִיפָה | ha-chalifa | technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit) | 8: t1.b7, t3.b1, t3.b2, t3.d1 ... | אִם התקלה קורית אחרי שעה אחת, הַחֲלִיפָה הבאה תופסת אותה מיד. |
| הַחֲלִיפוֹת | ha-chalifot | technical term: chalifot (passes) | 2: t1.a5, t3.a4 | ורוב הַחֲלִיפוֹת קצרות יותר. |
| הַטְּרֶקִינְג | ha-treking | English word Tracking, with ha- | 1: t3.d4 | זה הַטְּרֶקִינְג שֶׁבְּטִי טִי אֶנְד סִי, אחד הכלים לקביעת המסלול. |
| הַיַּעַף | ha-yaaf | course term: ha-yaaf (the pass over the target) | 1: t6.e1 | השרשרת כולה על ציר זמן אחד: בהדגמה הַיַּעַף הבא מגיע אחרי עשרים שעות, והתמונה אצל הלקוח אחרי כעשרים וחמש וחצי. |
| הֶכְוֵון | hechven | technical term: hechven (attitude); the bare word can be read as other forms of kivun | 2: t1.b2, t6.d3 | הכלי הראשון הוא טֶלֶמֶטְרִיָּה: מֶתַח הסוללה, הַזֶּרֶם מהלוחות, טמפרטורות, הֶכְוֵון. |
| הֶלְיוֹסִינְכְרוֹנִי | heliosinchroni | loanword: heliosinchroni (sun-synchronous) | 1: opening.d3 | הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר. |
| הַמִּבְצָעִי | ha-mivtsa'i | technical term: mivtsa'i (operational) | 2: t5.c4, t5.e3 | יוּ סִי אֶס הוא החלק הַמִּבְצָעִי בתוך התחנה הראשית, עם כל ההרשאות. |
| הַמֵּזִין | ha-mezin | technical term: mezin (a feed); the bare word can be read ha-mazin (who feeds) | 3: t2.b1, t2.f1, t3.c6 | במוקד הַצַּלַּחַת יש קופסה קטנה, הַמֵּזִין. |
| הַמַּטְעָד | ha-mat'ad | acronym read as a word: mat'ad (payload) | 2: t1.b3, t1.d2 | וְאִם משהו מתקלקל בַּדְּמָמָה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את הַמַּטְעָד וּמְפַנֶּה את הלוחות לשמש. |
| הַמַּקְלֵט | ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 3: t3.d3, t3.f3, t6.d1 | הַמַּקְלֵט ננעל על הַתֶּדֶר הנודד בלולאה. |
| הַמִּרְווָח | ha-mirvach | technical term: mirvach (margin) | 1: summary.d2 | שניים: צַלַּחַת מרכזת ולא מגבירה, ותקציב הקישור מחבר שְׁבָחִים, מחסיר הֶפְסֵדִים ובודק את הַמִּרְווָח. |
| הַנְּצִילוּת | ha-netsilut | technical term: netsilut (efficiency) | 3: t2.c3, t2.d1, t2.d5 | לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. |
| הַסִּי | ha-si | letter name with the article: ha-si (the C of CCSDS) | 1: t6.d1 | בקרקע הַמַּקְלֵט מפענח, מְתַקֵּן שגיאות ומפרק את מנות הַסִּי סִי אֶס דִּי אֶס. |
| הַסֵּפֶר | ha-sefer | homograph: ha-sefer (the book) vs ha-sapar (the barber) | 4: t1.c1, t2.b4, t2.d2, t5.c1 | הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת. |
| הַפּוֹ | ha-Po | place name: ha-Po (the Po river and valley) | 1: t6.a1 | חקלאים בעמק הַפּוֹ, בקו רוחב ארבעים וחמש, מבקשים תמונה של השדות בחודש הקרוב: אזור, פרק זמן, רזולוציה, וכמה עננים מותר. |
| הֶפְסֵד | hefsed | homograph: hefsed (a loss) vs hifsid (lost) | 2: t3.c5, t4.a3 | זה הֶפְסֵד הַצְבָּעָה: בקירוב שתים עשרה כפול אִי חֶלְקֵי תֵּטָא, בריבוע, בְּדֶצִיבֶּלִים. |
| הֶפְסֵדִים | hefsedim | technical term: hefsedim (losses) | 1: summary.d2 | שניים: צַלַּחַת מרכזת ולא מגבירה, ותקציב הקישור מחבר שְׁבָחִים, מחסיר הֶפְסֵדִים ובודק את הַמִּרְווָח. |
| הַצְבָּעָה | hatsba'a | homograph: hatsba'a (pointing) vs hatsba'a (a vote); stress and vowels | 2: t3.c5, t4.c6 | זה הֶפְסֵד הַצְבָּעָה: בקירוב שתים עשרה כפול אִי חֶלְקֵי תֵּטָא, בריבוע, בְּדֶצִיבֶּלִים. |
| הַצַּלָּחוֹת | ha-tsalachot | technical term: tsalachot (dish antennas) | 1: t3.a2 | רוב הַצַּלָּחוֹת מסתובבות בדיוק על שְׁנֵי הצירים האלה. |
| הַצַּלַּחַת | ha-tsalachat | technical term: tsalachat (a dish antenna) | 9: t2.b1, t2.b2, t2.b3, t3.a4 ... | במוקד הַצַּלַּחַת יש קופסה קטנה, הַמֵּזִין. |
| הַקִּיטּוּב | ha-kitov | technical term: kitov (polarization) | 1: t2.e3 | וְהַיּוֹנוֹסְפֵרָה מסובבת את הַקִּיטּוּב: סיבוב פָארָדֵיי. |
| הַקָּפָה | hakafa | homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee) | 4: t1.a4, t5.a1, t5.e1, summary.b2 | בגובה של סֶנְטִינֶל שתיים, שבע מאות שמונים ושישה קילומטר, הַקָּפָה נמשכת כמאה דקות, וְהַחֲלִיפָה הארוכה ביותר כשתים עשרה וחצי דקות: שמינית. |
| הַשֶּׁבַח | ha-shevach | technical term: shevach (gain); the bare word can be read ha-shibach | 3: t2.c2, t2.c5, t4.b4 | הַשֶּׁבַח לא מוסיף אנרגיה. |
| הַשָּׂדֶה | ha-sade | homograph: sade (a field) vs the construct sde | 1: t2.e1 | ולבסוף, קִיטּוּב: הכיוון שבו הַשָּׂדֶה החשמלי מתנודד. |
| הַשְּׂרִידוּת | ha-sridut | technical term: sridut (survivability) | 3: opening.c2, t5.c3, summary.a1 | מה תחנת קרקע עושה בכל חֲלִיפָה, ולמה הַשְּׂרִידוּת של הלוויין קודמת לכל צילום? |
| הַתֶּדֶר | ha-teder | technical term: teder (frequency) | 4: t3.d3, t3.d3, t3.f3, t4.b5 | הַמַּקְלֵט ננעל על הַתֶּדֶר הנודד בלולאה. |
| הַתָּכְנִית | ha-tochnit | homograph: tochnit (a plan) vs tachnit | 2: t1.c1, t6.c1 | הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת. |
| וְאָזִימוּט | ve-azimut | loanword (azimuth) | 1: t3.a1 | כדי לְכַוֵּון צריך שתי זוויות: הַגְבָּהָה מעל האופק, וְאָזִימוּט לאורכו, מהצפון בכיוון השעון. |
| וְאֶל | ve-el | letter name with and: ve-el (and L) | 1: t6.d2 | אֶל אחת אֵיי וְאֶל אחת בִּי: מְכוּיָּלִים. |
| וַאֲלוּמָּה | va-aluma | technical term: aluma (a beam), with va- | 3: t2.c7, t2.f2, summary.a3 | חצי מהקוטר: רבע מֵהַשֶּׁבַח, שישה דֶּצִיבֶּל פחות, וַאֲלוּמָּה רחבה פִּי שניים. |
| וְאִם | ve-im | homograph: im (if) vs em (a mother) | 1: t1.b3 | וְאִם משהו מתקלקל בַּדְּמָמָה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את הַמַּטְעָד וּמְפַנֶּה את הלוחות לשמש. |
| וּבְהַגְבָּהָה | u-ve-hagbaha | technical term: hagbaha (elevation) | 1: t3.f1 | אחד: מְכַוְּונִים צַלַּחַת בְּאָזִימוּט וּבְהַגְבָּהָה, וליד הַזֵּנִיט יש בּוֹר מנעול. |
| וּבִסְבָאלְבָּרְד | u-vi-svalbard | place name Svalbard | 1: t5.a3 | וּבִסְבָאלְבָּרְד, בשבעים ושמונה: כמעט כל ארבע עשרה הַהַקָּפוֹת, כמאה וחמישים דקות ביממה. |
| וְדוֹפְּלֶר | ve-Doppler | name: ve-Doppler (and Doppler) | 1: opening.d3 | הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר. |
| וּדְמָמָה | u-dmama | course term: u-dmama (and silence, the time between passes) | 1: opening.d3 | הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר. |
| וְהָאֲלוּמָּה | ve-ha-aluma | technical term: aluma (a beam), with ve-ha- | 1: t2.d5 | החלשה בשוליים מורידה את אוּנּוֹת הצד לעשרים וארבע נקודה שש דֶּצִיבֶּל, אבל הַנְּצִילוּת יורדת לשבעים וחמישה אחוז וְהָאֲלוּמָּה מתרחבת. |
| וְהַגְבָּהָה | ve-ha-hagbaha | technical term: hagbaha (elevation) | 1: t3.c1 | מַעֲקָב לפי תָּכְנִית: אָזִימוּט וְהַגְבָּהָה לכל שנייה, שחושבו מראש מהמסלול. |
| וְהַדִּי | ve-ha-di | letter name (D) in DSN, with ve-ha- | 1: t5.b4 | אף אחד לא בונה רשת לבד, ותקני סִי סִי אֶס דִּי אֶס מאפשרים לשתף: אֶסְטְרָאק האירופית משרתת יותר מעשרים משימות, וְהַדִּי אֶס אֶן של נָאסָא מחזיקה שלושה אתרים, מאה ועשרים מעלות זה מזה. |
| וְהַזְּרוֹעוֹת | ve-ha-zro'ot | homograph: zro'ot (arms, struts) vs zera'ot | 1: t2.d1 | אף צַלַּחַת לא מנצלת את כל השטח: ההארה לא אחידה, וְהַזְּרוֹעוֹת מסתירות. |
| וְהַחֲלִיפָה | ve-ha-chalifa | technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit) | 1: t1.a4 | בגובה של סֶנְטִינֶל שתיים, שבע מאות שמונים ושישה קילומטר, הַקָּפָה נמשכת כמאה דקות, וְהַחֲלִיפָה הארוכה ביותר כשתים עשרה וחצי דקות: שמינית. |
| וְהַיּוֹנוֹסְפֵרָה | ve-ha-yonosfera | loanword (ionosphere) | 1: t2.e3 | וְהַיּוֹנוֹסְפֵרָה מסובבת את הַקִּיטּוּב: סיבוב פָארָדֵיי. |
| וְהַמַּקְלֵט | ve-ha-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 1: t3.f4 | הַצַּלַּחַת מְכוּוֶּנֶת וְהַמַּקְלֵט נעול. |
| וְהַמִּרְווָח | ve-ha-mirvach | technical term: mirvach (margin) | 2: t4.c5, t4.e2 | קצב פִּי עשרה, וְהַמִּרְווָח כמעט נעלם. |
| וְהָעִקְבָה | ve-ha-ikva | homograph: ve-ha-ikva (and the ground track) vs ve-ha-akva (and she tracked) | 1: summary.c2 | המסלול וְהָעִקְבָה קבעו מתי אפשר לצלם. |
| וְהַצַּלַּחַת | ve-ha-tsalachat | technical term: tsalachat (a dish antenna) | 3: t2.b1, t2.b4, t2.f1 | היא האנטנה עצמה, וְהַצַּלַּחַת היא מַחֲזִיר: מַרְאָה פָּרָבּוֹלִית. |
| וָואט | vat | loanword: vat (watt) | 1: summary.b1 | בנושא הרביעי חיברנו הכול לתקציב קישור: מעשירית וָואט בלוויין מגיע לַצַּלַּחַת פחות ממיליונית של מיליונית, ועדיין נשארים כעשרה דֶּצִיבֶּל מִרְווָח. |
| וָואטִים | vatim | loanword (watts); the double vav is v, not u- or ve- | 2: t1.e4, t2.a1 | אבל איך מורידים חמש מאות ושישים מגה-ביט בשנייה מִמַּשְׁדֵּר של כמה וָואטִים, ממרחק של אלפי קילומטרים? |
| וַויי | va-way | letter name (Y), with va- | 1: t3.b4 | הפתרונות: לוותר על כמה שניות, להוסיף ציר שלישי, או צַלַּחַת אֶקְס וַויי שמעבירה את בּוֹר המנעול לאופק. |
| וּלְדוֹפְּלֶר | u-le-dopler | name: Doppler, with u-le- | 1: t3.d4 | וּלְדוֹפְּלֶר יש גם צד מועיל: מההסטה המדויקת מְחַשְּׁבִים את מהירות הלוויין לאורך קו הראייה. |
| וְלַחֲלִיפָה | ve-la-chalifa | course term: ve-la-chalifa (and for the pass over a station); the bare word reads as a suit | 1: summary.b3 | בהדגמה התמונה מגיעה אחרי כעשרים וחמש וחצי שעות, ומתוכן העיבוד שעה וחצי: החוליה האיטית היא ההמתנה לַיַּעַף וְלַחֲלִיפָה. |
| וּלְמַסְפָּלוֹמַס | u-le-maspalomas | place name Maspalomas | 1: t1.c4 | התמונות יורדות לִסְבָאלְבָּרְד, לְמָאטֶרָה וּלְמַסְפָּלוֹמַס. |
| וְלַצַּלַּחַת | ve-la-tsalachat | technical term: tsalachat (a dish antenna), with ve-la- | 1: t4.s2 | לוויין קטן מְשַׁדֵּר עשירית וואט, וְלַצַּלַּחַת מגיע פחות ממיליונית של מיליונית מזה. |
| וּמִמְסָר | u-mimsar | technical term: mimsar (a relay), with u- | 1: t5.e2 | שניים: רשתות משותפות שמדברות סִי סִי אֶס דִּי אֶס מקצרות את הפער הארוך, וּמִמְסָר מקצר אותו עוד. |
| וּמַעֲקָב | u-ma'akav | technical term: ma'akav (tracking) | 1: t3.f2 | שניים: מַעֲקָב לפי תָּכְנִית מְכַוֵּון לפי חיזוי, וּמַעֲקָב עצמי מְתַקֵּן לפי האות. |
| וּמְפַנֶּה | u-mefane | homograph: mefane (turns, points) vs mifne (a turning point) | 1: t1.b3 | וְאִם משהו מתקלקל בַּדְּמָמָה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את הַמַּטְעָד וּמְפַנֶּה את הלוחות לשמש. |
| וּמִרְווָח | u-mirvach | technical term: mirvach (margin) | 1: t4.c6 | וּמִרְווָח שלילי הוא לא שקט: הוא יותר שגיאות ממה שהמשימה מקבלת. |
| וְסָאט | ve-sat | name SatNOGS, first part, with ve- | 1: t5.b5 | וְסָאט נוֹגְס, רשת פתוחה של חובבים, מונה יותר מחמש מאות תחנות. |
| וּסְבָאלְבָּרְד | u-svalbard | place name Svalbard, with u- | 1: t5.b2 | שלוש תחנות הליבה של סֶנְטִינֶל שתיים, מָאטֶרָה, מַסְפָּלוֹמַס וּסְבָאלְבָּרְד, נותנות כמאתיים ושלושים דקות ביממה, והפער הארוך כשעה וחצי. |
| וְעוֹלָה | ve-ola | homograph: ve-ola (and costs) vs ve-ole (and rises, masculine) | 1: t6.f1 | אחד: מצלמים מטרה רק בְּיַעַף קרוב מספיק, ביום ובלי עננים; הטיה מוסיפה הזדמנויות וְעוֹלָה ברזולוציה. |
| וְצַלַּחַת | ve-tsalachat | technical term: tsalachat (a dish antenna), with ve- | 2: t1.e5, t5.s2 | בנושא הבא: אנטנות, וְצַלַּחַת שמרכזת את כל האנרגיה לכיוון אחד. |
| וְקִיטּוּב | ve-kitov | technical term: kitov (polarization) | 1: t2.f3 | שלושה: אוּנּוֹת צד הן מחיר, וְקִיטּוּב מעגלי חסין לסיבוב הלוויין ולסיבוב פָארָדֵיי. |
| וּשְׁנֵי | u-shnei | homograph: shnei (two of, construct) vs sheni (second) | 1: t1.d7 | וּשְׁנֵי הצדדים מדברים בשפה משותפת: תקני סִי סִי אֶס דִּי אֶס, של ועדה בין-לאומית של סוכנויות חלל. |
| זֵנִיט | zenit | loanword (zenith) | 1: t3.d2 | היא משתנה הכי מהר באמצע הַחֲלִיפָה: בַּחֲלִיפַת זֵנִיט כאחת נקודה שבע קילו-הֶרְץ בכל שנייה. |
| זֶרֶם | zerem | homograph: zerem (a current) vs zaram (flowed) | 1: t2.a2 | אנטנה ממירה זֶרֶם חשמלי משתנה לגל, ובקליטה, גל לְזֶרֶם. |
| חוֹצֶה | chotse | homograph: chotse (crosses) vs chutsa (outward) | 1: t3.s2 | הָאֲלוּמָּה של צַלַּחַת גדולה בתחום אֶקְס רחבה כשליש מעלה, צרה מהירח, והלוויין חוֹצֶה את השמיים בפחות משלוש עשרה דקות. |
| חֲלִיפָה | chalifa | technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit) | 5: opening.c2, opening.d3, t1.a3, t1.d4 ... | מה תחנת קרקע עושה בכל חֲלִיפָה, ולמה הַשְּׂרִידוּת של הלוויין קודמת לכל צילום? |
| חֲלִיפוֹת | chalifot | technical term: chalifot (passes) | 4: t1.b5, t3.e1, t5.a2, t5.e1 | אבל התחנה רוֹאָה אותו רק בארבע חֲלִיפוֹת, ויש ביניהן הפסקה של כמעט עשר שעות. |
| חֶלְקֵי | chelkei | homograph: chelkei (divided by) vs chelki (partial) | 9: t2.c3, t2.c4, t3.c5, t4.a3 ... | לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. |
| טִי | ti | letter name (T) | 8: t1.a7, t1.d1, t1.d1, t1.e3 ... | כדי שֶׁשְּׁנֵי השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו יוּ טִי סִי. |
| טֶלֶמֶטְרִיָּה | telemetriya | loanword (telemetry) | 2: t1.b2, summary.a1 | הכלי הראשון הוא טֶלֶמֶטְרִיָּה: מֶתַח הסוללה, הַזֶּרֶם מהלוחות, טמפרטורות, הֶכְוֵון. |
| יוּ | yu | letter name (U), in UTC | 6: t1.a7, t5.c4, t5.c5, t5.c5 ... | כדי שֶׁשְּׁנֵי השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו יוּ טִי סִי. |
| יוּנוּסָה | yunusa | acronym read as a word: UNOOSA | 1: t4.b1 | הדוגמה הפתורה של יוּנוּסָה: לוויין בגובה חמש מאות קילומטר מְשַׁדֵּר בתחום אֶס לְצַלַּחַת של שתיים נקודה ארבע מטר. |
| יַעַף | yaaf | course term: yaaf (a pass over a target, a flyby); the bare word is rare and can be misread | 2: t6.a2, t6.e2 | יַעַף קרוב מספיק, המטרה ברוחב הפס, ביום: זו הזדמנות צילום. |
| יְעָפִים | ye'afim | technical term: ye'afim (passes for imaging) | 1: t5.c3 | אֶס אוֹ פִּי מקבלת הרשאות מִבְצָעִיּוֹת מהמפעיל הראשי: מתכננת יְעָפִים ושולחת פיקוד מִבְצָעִי, אבל הַשְּׂרִידוּת נשארת אצלו. |
| יְתִירוּת | yetirut | technical term: yetirut (redundancy) | 1: t5.d1 | רשת היא כבר יְתִירוּת. |
| כְּלַל | klal | homograph: klal (a rule, construct) vs kalal (included) | 1: t1.b1 | לכן יש כְּלַל ברזל: שְׂרִידוּת קודמת לְמִבְצָעִיּוּת. |
| לָאִיזוֹטְרוֹפִּית | la-izotropit | loanword (isotropic) | 1: t2.c3 | ביחידות דִּי בִּי אַיי: דֶּצִיבֶּלִים ביחס לָאִיזוֹטְרוֹפִּית. |
| לַאֲלוּמָּה | la-aluma | technical term: aluma (a beam), with la- | 1: t2.b4 | בפועל לרובן אין, וְהַצַּלַּחַת מרכזת: היא הופכת את מה שֶׁהַמֵּזִין מפזר לַאֲלוּמָּה צרה. |
| לְג׳י | le-ji | letter name (G) in GRS, with le- | 1: t5.c5 | התשובה בַּסֵּפֶר על אֶס אוֹ פִּי מול יוּ סִי אֶס משווה בפועל בין אֶס אוֹ פִּי לְג׳י אָר אֶס. |
| לֶד | led | loanword (LED), read as a word | 1: t2.a1 | לוויין מְשַׁדֵּר וָואטִים בודדים, כמו נורת לֶד, ממרחק של עד שלושת אלפים קילומטר. |
| לְזֶרֶם | le-zerem | homograph: zerem (a current) vs zaram (flowed) | 1: t2.a2 | אנטנה ממירה זֶרֶם חשמלי משתנה לגל, ובקליטה, גל לְזֶרֶם. |
| לְחִישָׁה | lechisha | homograph: lechisha (a whisper) vs lachash (a spell); the bare word is ambiguous | 2: opening.c3, t2.s1 | איך צַלַּחַת שומעת לְחִישָׁה מאלפי קילומטרים? |
| לַחֲלִיפָה | la-chalifa | course term: la-chalifa (for a pass over a station); the bare word reads as a suit | 2: t6.c3, t6.e3 | לרוב אין תחנה בטווח, אז היא מחכה בזיכרון לַחֲלִיפָה הבאה, ויורדת בתחום אֶקְס בחמש מאות ושישים מגה-ביט בשנייה. |
| לַחֲלִיפוֹת | la-chalifot | technical term: chalifot (passes); with la- | 1: t1.b7 | אותה תקלה, תוצאה אַחֶרֶת: הכול תלוי בעיתוי ביחס לַחֲלִיפוֹת. |
| לִינֵיאָרִי | lineari | loanword (linear) | 1: t2.e1 | לִינֵיאָרִי, לאורך קו, או מעגלי, שמסתובב פעם בכל מחזור. |
| לִינֵיאָרִית | linearit | loanword (linear) | 1: t2.e2 | אנטנה לִינֵיאָרִית בזווית לגל מאבדת כמו ריבוע הקוסינוס: חצי בארבעים וחמש מעלות, שלושה דֶּצִיבֶּל, וכמעט הכול בתשעים. |
| לַיַּעַף | la-yaaf | course term: la-yaaf (for the pass over the target) | 1: summary.b3 | בהדגמה התמונה מגיעה אחרי כעשרים וחמש וחצי שעות, ומתוכן העיבוד שעה וחצי: החוליה האיטית היא ההמתנה לַיַּעַף וְלַחֲלִיפָה. |
| לַכֶּבֶל | la-kevel | homograph: kevel (a cable) vs kaval (bound) | 1: t4.b2 | פחות אחד לַכֶּבֶל, ועוד ארבע לאנטנת הלוויין: אִי אַיי אָר פִּי של עשרים ושלושה דִּי בִּי אֶם. |
| לְכַוֵּון | lechaven | homograph: lechaven (to point) vs le-kivun (to a direction) | 5: t1.c2, t2.c8, t3.a1, t3.c1 ... | עֲקִיבָה וקליטה: לְכַוֵּון אנטנה ולקלוט. |
| לְמָאטֶרָה | le-matera | place name Matera; the bare word can be read le-matara (to a target) | 1: t1.c4 | התמונות יורדות לִסְבָאלְבָּרְד, לְמָאטֶרָה וּלְמַסְפָּלוֹמַס. |
| לְמִבְצָעִיּוּת | le-mivtsa'iyut | technical term: mivtsa'iyut (operations, operability) | 2: t1.b1, t1.e2 | לכן יש כְּלַל ברזל: שְׂרִידוּת קודמת לְמִבְצָעִיּוּת. |
| לַמְדָּא | lamda | Greek letter lambda | 6: t2.c3, t2.c3, t2.c4, t4.a3 ... | לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. |
| לְמַעֲקָב | le-ma'akav | technical term: ma'akav (tracking) | 1: t3.b1 | והיא גם הקשה ביותר לְמַעֲקָב. |
| לִסְבָאלְבָּרְד | li-svalbard | place name Svalbard | 1: t1.c4 | התמונות יורדות לִסְבָאלְבָּרְד, לְמָאטֶרָה וּלְמַסְפָּלוֹמַס. |
| לְצַלַּחַת | le-tsalachat | technical term: tsalachat (a dish antenna) | 3: t2.c3, t3.c3, t4.b1 | לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. |
| לַצַּלַּחַת | la-tsalachat | technical term: la-tsalachat (to the dish antenna) | 1: summary.b1 | בנושא הרביעי חיברנו הכול לתקציב קישור: מעשירית וָואט בלוויין מגיע לַצַּלַּחַת פחות ממיליונית של מיליונית, ועדיין נשארים כעשרה דֶּצִיבֶּל מִרְווָח. |
| לְקֶלְווִין | le-kelvin | loanword (kelvin) | 1: t4.b4 | הַשֶּׁבַח חֶלְקֵי הטמפרטורה, ג׳י חֶלְקֵי טִי: שלושים ושתיים פחות עשרים ואחת נקודה שלוש, כלומר עשר נקודה שבע דֶּצִיבֶּל לְקֶלְווִין. |
| לְשָׂדֶה | le-sade | homograph: sade (a field) vs the construct sde | 1: t2.e4 | לְשָׂדֶה שמסתובב אין זווית לפספס, בתנאי שכיוון הסיבוב מתאים. |
| לִשְׁנֵי | li-shnei | homograph: li-shnei (to two of) vs le-sheni | 2: t2.e4, summary.a2 | לכן תחנות בונות מְזִינִים לִשְׁנֵי הכיוונים. |
| מָאטֶרָה | matera | place name Matera; the bare word can be read matara (a target) | 2: t4.d4, t5.b2 | מָאטֶרָה, בקו רוחב ארבעים ואחת, רוֹאָה את סֶנְטִינֶל שתיים כחמישים דקות ביממה: כאחת נקודה שש טרה-ביט, רבע ממה שהוא מצלם. |
| מֵאֶל | me-el | letter name with from: me-el (from L) | 1: t6.f3 | שלושה: ביטים הופכים למוצרים, מֵאֶל אֶפֶס עד אֶל שתיים אֵיי, והחוליה האיטית היא ההמתנה, לא העיבוד. |
| מִבְצָעִי | mivtsa'i | technical term: mivtsa'i (operational) | 2: t1.c1, t5.c3 | הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת. |
| מִבְצָעִיּוֹת | mivtsa'iyot | technical term: mivtsa'iyot (operational, feminine plural) | 3: t1.c1, t5.c3, t5.e3 | הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת. |
| מַגְבֵּר | magber | homograph: magber (an amplifier) vs migbar | 1: t2.c2 | אנטנה היא לא מַגְבֵּר: מה שהולך לכיוון אחד נלקח מכל השאר. |
| מגה-הֶרְץ | mega-herts | homograph: herts (hertz) vs ha-rats (the runner) | 1: t4.d2 | וצריך רוחב סרט: פחות ממאה מגה-הֶרְץ בתחום אֶס, ושלוש מאות שבעים וחמישה בתחום אֶקְס. |
| מֵהַצַּלַּחַת | me-ha-tsalachat | technical term: me-ha-tsalachat (than the dish antenna) | 1: summary.b2 | בנושא החמישי: המקום חשוב לא פחות מֵהַצַּלַּחַת. |
| מֵהַשֶּׁבַח | me-ha-shevach | technical term: shevach (gain) | 1: t2.c7 | חצי מהקוטר: רבע מֵהַשֶּׁבַח, שישה דֶּצִיבֶּל פחות, וַאֲלוּמָּה רחבה פִּי שניים. |
| מְזִינִים | mezinim | technical term: mezinim (feeds) | 1: t2.e4 | לכן תחנות בונות מְזִינִים לִשְׁנֵי הכיוונים. |
| מַחֲזִיר | machazir | homograph: machazir (a reflector; returns) vs muchzar (returned) | 1: t2.b1 | היא האנטנה עצמה, וְהַצַּלַּחַת היא מַחֲזִיר: מַרְאָה פָּרָבּוֹלִית. |
| מְחַשְּׁבִים | mechashvim | homograph: mechashvim (calculate) vs machshevim (computers) | 2: opening.c5, t3.d4 | איך מְחַשְּׁבִים אִם הקישור בכלל ייסגר? |
| מַחְשְׁבִים | machshevim | homograph: machshevim (computers) vs mechashvim (they calculate) | 1: opening.b5 | מַחְשְׁבִים הפכו אותם לתמונה, תיקנו אותה והניחו אותה על מפה. |
| מַטֶּה | mate | homograph: mate (tilts) vs mate (headquarters, a staff) vs mata (down) | 1: t6.a4 | לוויין זריז מַטֶּה את עצמו הצידה. |
| מַטְעָד | mat'ad | acronym read as a word: mat'ad (payload) | 1: t1.e3 | שלושה: טִי טִי אֶנְד סִי איטי ואמין לשליטה, וערוץ מַטְעָד מהיר לתמונות. |
| מַכָּ"ם | makam | acronym read as a word: makam (radar) | 1: t6.a5 | ועוד אילוצים: עננים, שרק מַכָּ"ם רוֹאֶה דרכם; אור, ולכן רק המעברים של עשר וחצי בבוקר; זיכרון ואנרגיה. |
| מְכַוֵּון | mechaven | homograph: mechaven (points, aims) vs mechuvan (pointed) | 1: t3.f2 | שניים: מַעֲקָב לפי תָּכְנִית מְכַוֵּון לפי חיזוי, וּמַעֲקָב עצמי מְתַקֵּן לפי האות. |
| מְכַוְּונִים | mechavnim | homograph: mechavnim (point, aim; plural) vs mechuvanim (pointed) | 3: t3.s1, t3.e1, t3.f1 | סיכום הנושא השלישי: איך מְכַוְּונִים צַלַּחַת צרה אֶל לוויין שחולף בשמיים במהירות שבעה קילומטר בשנייה? |
| מְכוּוֶּנֶת | mechuvenet | homograph: mechuvenet (pointed, directional) vs mechavenet (points) | 3: t1.d2, t2.b3, t3.f4 | התמונות עוברות בערוץ נתוני הַמַּטְעָד: מהיר, בתחום אֶקְס, סביב שמונה ג׳יגה-הֶרְץ, עם אנטנה מְכוּוֶּנֶת. |
| מְכוּיָּלִים | mechuyalim | technical term: mechuyalim (calibrated) | 1: t6.d2 | אֶל אחת אֵיי וְאֶל אחת בִּי: מְכוּיָּלִים. |
| מִמְסָר | mimsar | technical term: mimsar (a relay) | 3: t5.b7, t6.c4, summary.b2 | או בלי קרקע: מִמְסָר גֵּאוֹסְטַצְיוֹנָרִי רוֹאֶה את הלוויין הנמוך כשבעים אחוז מהיממה, ושניים כמעט את כולה. |
| מִמְסָרִים | mimsarim | technical term: mimsarim (relays) | 1: t6.e3 | לכן מקצרים בעוד לוויינים, הטיה מהירה, תחנות קוֹטְבִּיּוֹת, מִמְסָרִים והזמנה מראש, לא במחשב מהיר יותר. |
| מִמַּשְׁדֵּר | mi-mashder | homograph: mashder (a transmitter) vs meshader (transmits) | 1: t1.e4 | אבל איך מורידים חמש מאות ושישים מגה-ביט בשנייה מִמַּשְׁדֵּר של כמה וָואטִים, ממרחק של אלפי קילומטרים? |
| מַסְפָּלוֹמַס | maspalomas | place name Maspalomas | 1: t5.b2 | שלוש תחנות הליבה של סֶנְטִינֶל שתיים, מָאטֶרָה, מַסְפָּלוֹמַס וּסְבָאלְבָּרְד, נותנות כמאתיים ושלושים דקות ביממה, והפער הארוך כשעה וחצי. |
| מַעֲקָב | ma'akav | technical term: ma'akav (tracking) | 4: t2.f4, t3.c1, t3.c6, t3.f2 | בנושא הבא: מַעֲקָב. |
| מַרְאָה | mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 3: t2.a4, t2.b1, t2.f1 | הדרך הזולה היא מַרְאָה. |
| מִרְווַח | mirvach | technical term: mirvach (margin), construct | 1: t4.c4 | ההפרש בין מה שמגיע לבין מה שנדרש הוא מִרְווַח הקישור. |
| מִרְווָח | mirvach | technical term: mirvach (margin); the bare word can be read marvach (spacious) | 2: t4.c6, summary.b1 | למה צריך מִרְווָח? |
| מְשַׁדֵּר | meshader | homograph: meshader (transmits; verb) vs mashder (a transmitter) | 4: t2.a1, t2.a3, t4.s2, t4.b1 | לוויין מְשַׁדֵּר וָואטִים בודדים, כמו נורת לֶד, ממרחק של עד שלושת אלפים קילומטר. |
| מַשְׁדֵּר | mashder | homograph: mashder (a transmitter) vs meshader (transmits) | 2: t1.a6, t4.d1 | הוא מבצע פקודות מְתוּזְמָנוֹת שעלו בַּחֲלִיפָה: לצלם בשעה כזאת, להפעיל מַשְׁדֵּר בשעה אַחֶרֶת. |
| מְשַׁדֶּרֶת | meshaderet | homograph: meshaderet (transmits; feminine) vs mashderet | 1: t2.c1 | שֶׁבַח: פִּי כמה האנטנה מְשַׁדֶּרֶת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה אִיזוֹטְרוֹפִּית שֶׁמְּשַׁדֶּרֶת שווה לכל הכיוונים. |
| מִשָּׁם | mi-sham | homograph: mi-sham (from there) vs mi-shem (from a name) | 2: t2.d4, t6.d1 | מִשָּׁם נכנס רעש. |
| מְתוּזְמָנוֹת | metuzmanot | technical term: metuzmanot (time-tagged) | 6: t1.a6, t1.c1, t1.e1, t6.c1 ... | הוא מבצע פקודות מְתוּזְמָנוֹת שעלו בַּחֲלִיפָה: לצלם בשעה כזאת, להפעיל מַשְׁדֵּר בשעה אַחֶרֶת. |
| מֶתַח | metach | homograph: metach (voltage) vs matach (stretched) | 1: t1.b2 | הכלי הראשון הוא טֶלֶמֶטְרִיָּה: מֶתַח הסוללה, הַזֶּרֶם מהלוחות, טמפרטורות, הֶכְוֵון. |
| מְתַקֵּן | metaken | homograph: metaken (corrects) vs mitkan (a facility) | 2: t3.f2, t6.d1 | שניים: מַעֲקָב לפי תָּכְנִית מְכַוֵּון לפי חיזוי, וּמַעֲקָב עצמי מְתַקֵּן לפי האות. |
| מְתַקְּנוֹת | metaknot | homograph: metaknot (correct, verb; feminine) vs mitkanot | 1: t3.e2 | צַלָּחוֹת גדולות עוד מְתַקְּנוֹת לאט בגלל שְׁמִינִיָּיה קטנה בשמיים: שבריר מעלה ביום, לא מרוץ של עשר דקות. |
| מְתַקְּנִים | metaknim | homograph: metaknim (correct, verb) vs mitkanim (facilities) | 1: t3.c6 | לכן צַלָּחוֹת גדולות מוסיפות מַעֲקָב עצמי: הַמֵּזִין מודד לאיזה צד של הָאֲלוּמָּה הלוויין נמצא, והמנועים מְתַקְּנִים לפי האות. |
| נָאסָא | nasa | agency name NASA | 1: t5.b4 | אף אחד לא בונה רשת לבד, ותקני סִי סִי אֶס דִּי אֶס מאפשרים לשתף: אֶסְטְרָאק האירופית משרתת יותר מעשרים משימות, וְהַדִּי אֶס אֶן של נָאסָא מחזיקה שלושה אתרים, מאה ועשרים מעלות זה מזה. |
| נוֹגְס | nogs | name SatNOGS, second part | 1: t5.b5 | וְסָאט נוֹגְס, רשת פתוחה של חובבים, מונה יותר מחמש מאות תחנות. |
| סְבָאלְבָּרְד | svalbard | place name Svalbard | 2: t4.d4, t5.b3 | סְבָאלְבָּרְד, בשבעים ושמונה, כמאה וחמישים דקות. |
| סִי | si | letter name (C) | 19: t1.a7, t1.d1, t1.d7, t1.d7 ... | כדי שֶׁשְּׁנֵי השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו יוּ טִי סִי. |
| סֶנְטִינֶל | sentinel | proper name Sentinel | 7: t1.a4, t1.c3, t4.d4, t5.b2 ... | בגובה של סֶנְטִינֶל שתיים, שבע מאות שמונים ושישה קילומטר, הַקָּפָה נמשכת כמאה דקות, וְהַחֲלִיפָה הארוכה ביותר כשתים עשרה וחצי דקות: שמינית. |
| עוֹלֶה | ole | gender homograph: ole (goes up, costs; masculine) vs ola | 7: opening.s1, t1.d3, t3.c4, t3.f2 ... | בוקר אחד נהר באירופה עוֹלֶה על גדותיו. |
| עוֹלָה | ola | gender homograph: ola (goes up, costs; feminine) vs ole | 2: t3.c5, t5.d3 | שגיאה של חצי רוחב אֲלוּמָּה עוֹלָה שלושה דֶּצִיבֶּל. |
| עוֹקֶבֶת | okevet | verb: okevet (follows, tracks), not akevet | 2: opening.c4, t2.f4 | איך היא עוֹקֶבֶת אחרי לוויין שֶׁחוֹצֶה את השמיים בדקות? |
| עָקְבָה | akva | homograph: akva (it tracked, the dish) vs ikva (a ground track) | 1: opening.b4 | מעל תחנה אַחֶרֶת, אולי ליד הקוטב הצפוני, צַלַּחַת עָקְבָה אחריו בשמיים וקלטה את הביטים. |
| עֲקוּם | akum | technical term: akum (a curve, a pattern) | 1: t2.d3 | עֲקוּם הקרינה, בְּדֶצִיבֶּלִים: אוּנָּה ראשית, ולצידה אוּנּוֹת צד. |
| עֲקִיבָה | akiva | technical term: akiva (tracking); also a first name | 1: t1.c2 | עֲקִיבָה וקליטה: לְכַוֵּון אנטנה ולקלוט. |
| פַּאי | pai | Greek letter pi, as in English | 3: t2.c3, t4.a3, t4.a5 | לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת. |
| פָארָדֵיי | faradey | name: Faraday (f, not p) | 2: t2.e3, t2.f3 | וְהַיּוֹנוֹסְפֵרָה מסובבת את הַקִּיטּוּב: סיבוב פָארָדֵיי. |
| פִּי | pi | homograph: pi (times, a factor; also the letter P) vs pe (a mouth) | 19: t1.d5, t2.c1, t2.c5, t2.c7 ... | הָאֶקְס מוריד שלוש מאות שלושים ושישה ג׳יגה-ביט, כארבעים ושניים צילומים: פִּי מאתיים ושמונים. |
| פָּרָבּוֹלִית | parabolit | loanword (parabolic) | 1: t2.b1 | היא האנטנה עצמה, וְהַצַּלַּחַת היא מַחֲזִיר: מַרְאָה פָּרָבּוֹלִית. |
| צַלָּחוֹת | tsalachot | technical term: tsalachot (dish antennas) | 2: t3.c6, t3.e2 | לכן צַלָּחוֹת גדולות מוסיפות מַעֲקָב עצמי: הַמֵּזִין מודד לאיזה צד של הָאֲלוּמָּה הלוויין נמצא, והמנועים מְתַקְּנִים לפי האות. |
| צַלַּחַת | tsalachat | technical term: tsalachat (a dish antenna) | 20: opening.b4, opening.c3, opening.d1, t2.s1 ... | מעל תחנה אַחֶרֶת, אולי ליד הקוטב הצפוני, צַלַּחַת עָקְבָה אחריו בשמיים וקלטה את הביטים. |
| קוֹטְבִּי | kotbi | technical term: kotbi (polar); the bare word can be read kutbi | 4: t5.a3, t5.a5, t5.e1, summary.b2 | כל המסלולים של לוויין קוֹטְבִּי מתכנסים ליד הקוטב. |
| קוֹטְבִּיּוֹת | kotbiyot | technical term: kotbiyot (polar, plural) | 1: t6.e3 | לכן מקצרים בעוד לוויינים, הטיה מהירה, תחנות קוֹטְבִּיּוֹת, מִמְסָרִים והזמנה מראש, לא במחשב מהיר יותר. |
| קוֹטְבִּית | kotbit | technical term: kotbit (polar, feminine) | 5: t5.a4, t5.a4, t5.a5, t6.c4 ... | לכן תחנה קוֹטְבִּית היא הנכס היקר ביותר של משימה קוֹטְבִּית: בִּסְבָאלְסָאט, בשבעים ושמונה צפון, יש יותר ממאה ושישים אנטנות. |
| קִיטּוּב | kitov | technical term: kitov (polarization) | 3: t2.e1, t2.e4, t4.c6 | ולבסוף, קִיטּוּב: הכיוון שבו הַשָּׂדֶה החשמלי מתנודד. |
| קֵיי | key | letter name (K), in Ka band | 2: t3.c4, t4.c1 | בתחום קֵיי אֵיי, עם אֲלוּמָּה של עשירית מעלה, גם קילומטר אחד עוֹלֶה יותר משלושה דֶּצִיבֶּל. |
| קילו-הֶרְץ | kilo-herts | homograph: herts (hertz) vs ha-rats (the runner) | 3: t3.d2, t3.d2, t3.f3 | בתחום אֶקְס ההסטה מגיעה למאה שבעים ותשעה קילו-הֶרְץ לכל כיוון, ובתחום אֶס לכחמישים. |
| קִירוּנָה | kiruna | place name Kiruna | 1: t1.c3 | סֶנְטִינֶל שתיים מופעל ממרכז בקרה בְּדַרְמְשְׁטַאט, והפקודות עוברות בעיקר דרך קִירוּנָה שבשוודיה. |
| קֶלְווִין | kelvin | loanword (kelvin) | 1: t4.b3 | כל הרעש מסוכם בטמפרטורת מערכת אחת, מאה שלושים וחמישה קֶלְווִין, כשהקרקע החמה נכנסת דרך אוּנּוֹת הצד. |
| רוֹאֶה | ro'e | gender homograph: ro'e (sees; masculine) vs ro'a | 2: t5.b7, t6.a5 | או בלי קרקע: מִמְסָר גֵּאוֹסְטַצְיוֹנָרִי רוֹאֶה את הלוויין הנמוך כשבעים אחוז מהיממה, ושניים כמעט את כולה. |
| רוֹאָה | ro'a | gender homograph: ro'a (sees; feminine) vs ro'e | 4: t1.a5, t1.b5, t4.d4, summary.b2 | תחנה בקו רוחב בינוני רוֹאָה את הלוויין כארבעים ושלוש דקות ביום, מתוך אלף ארבע מאות וארבעים. |
| שֶׁבַח | shevach | technical term: shevach (gain); the bare word can be read shibach (praised) | 5: opening.d1, t2.c1, t2.f1, t2.f2 ... | בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שֶׁבַח ורוחב אֲלוּמָּה של צַלַּחַת, ולבנות תקציב קישור פשוט בִּדְצִיבֶּלִים. |
| שְׁבָחִים | shvachim | technical term: shvachim (antenna gains) | 1: summary.d2 | שניים: צַלַּחַת מרכזת ולא מגבירה, ותקציב הקישור מחבר שְׁבָחִים, מחסיר הֶפְסֵדִים ובודק את הַמִּרְווָח. |
| שֶׁבְּטִי | she-be-ti | letter name (T) in TT&C, with she-be- | 1: t3.d4 | זה הַטְּרֶקִינְג שֶׁבְּטִי טִי אֶנְד סִי, אחד הכלים לקביעת המסלול. |
| שֶׁהַטֶּלֶמֶטְרִיָּה | she-ha-telemetriya | technical term: she-ha-telemetriya (that the telemetry) | 1: t6.c2 | הן עולות בַּחֲלִיפָה, בתחום אֶס, אחרי שֶׁהַטֶּלֶמֶטְרִיָּה מראה שהכול תקין. |
| שֶׁהַמֵּזִין | she-ha-mezin | technical term: mezin (a feed), with she-ha- | 1: t2.b4 | בפועל לרובן אין, וְהַצַּלַּחַת מרכזת: היא הופכת את מה שֶׁהַמֵּזִין מפזר לַאֲלוּמָּה צרה. |
| שֶׁהַסֵּפֶר | she-ha-sefer | homograph: ha-sefer (the book) vs ha-sapar (the barber) | 1: t5.c4 | ומה שֶׁהַסֵּפֶר קורא בַּאק דָּאטָה בַּיי הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה. |
| שֶׁחוֹצֶה | she-chotse | homograph: chotse (crosses) vs chutsa (outward) | 3: opening.c4, t2.f4, summary.a4 | איך היא עוֹקֶבֶת אחרי לוויין שֶׁחוֹצֶה את השמיים בדקות? |
| שְׁמִינִיָּיה | shminiya | homograph: shminiya (a figure eight) vs shminiya (an eighth-grade class) | 1: t3.e2 | צַלָּחוֹת גדולות עוד מְתַקְּנוֹת לאט בגלל שְׁמִינִיָּיה קטנה בשמיים: שבריר מעלה ביום, לא מרוץ של עשר דקות. |
| שֶׁמְּשַׁדֶּרֶת | she-meshaderet | homograph: meshaderet (transmits; feminine), with she- | 1: t2.c1 | שֶׁבַח: פִּי כמה האנטנה מְשַׁדֶּרֶת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה אִיזוֹטְרוֹפִּית שֶׁמְּשַׁדֶּרֶת שווה לכל הכיוונים. |
| שְׁנֵי | shnei | homograph: shnei (two of, construct) vs sheni (second, Monday) | 7: t1.a2, t1.d1, t1.d1, t3.a2 ... | ויש לה שְׁנֵי תפקידים: שהלוויין יחיה, ושיעשה את העבודה שלשמה שוגר. |
| שְׂרִידוּת | sridut | technical term: sridut (survivability) | 3: t1.b1, t1.e2, summary.d1 | לכן יש כְּלַל ברזל: שְׂרִידוּת קודמת לְמִבְצָעִיּוּת. |
| שֶׁשְּׁנֵי | she-shnei | homograph: she-shnei (that the two) vs she-sheni (that the second) | 1: t1.a7 | כדי שֶׁשְּׁנֵי השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו יוּ טִי סִי. |
| תֶּדֶר | teder | technical term: teder (frequency) | 2: t2.f2, t4.a5 | שניים: קוטר כפול או תֶּדֶר כפול נותנים פִּי ארבעה שֶׁבַח, שישה דֶּצִיבֶּל, וַאֲלוּמָּה צרה בחצי. |
| תֵּטָא | teta | Greek letter theta | 2: t3.c5, t3.c5 | זה הֶפְסֵד הַצְבָּעָה: בקירוב שתים עשרה כפול אִי חֶלְקֵי תֵּטָא, בריבוע, בְּדֶצִיבֶּלִים. |
| תְּכוּלוֹת | tchulot | technical term: tchulot (functions, duties) | 1: t1.c1 | הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת. |
| תָּכְנִית | tochnit | homograph: tochnit (a plan, program) vs tachnit | 3: t3.c1, t3.f2, t6.b3 | מַעֲקָב לפי תָּכְנִית: אָזִימוּט וְהַגְבָּהָה לכל שנייה, שחושבו מראש מהמסלול. |

### Test text (126 sentences that together hold every vocalized form, about 10,135 characters, about 12 minutes)

Send these sentences to the voice exactly as written (each is a sentence of the `say` text of the row named):

- `opening.b4` מעל תחנה אַחֶרֶת, אולי ליד הקוטב הצפוני, צַלַּחַת עָקְבָה אחריו בשמיים וקלטה את הביטים.
- `opening.b5` מַחְשְׁבִים הפכו אותם לתמונה, תיקנו אותה והניחו אותה על מפה.
- `opening.c3` איך צַלַּחַת שומעת לְחִישָׁה מאלפי קילומטרים?
- `opening.c4` איך היא עוֹקֶבֶת אחרי לוויין שֶׁחוֹצֶה את השמיים בדקות?
- `opening.c5` איך מְחַשְּׁבִים אִם הקישור בכלל ייסגר?
- `opening.d1` בסוף הפרק תדע להבחין בין ערוץ השליטה לערוץ הנתונים, לחשב בקירוב שֶׁבַח ורוחב אֲלוּמָּה של צַלַּחַת, ולבנות תקציב קישור פשוט בִּדְצִיבֶּלִים.
- `opening.d3` הפרק נשען על פרקים שלוש, ארבע, תשע ועשר: חֲלִיפָה וּדְמָמָה, מסלול הֶלְיוֹסִינְכְרוֹנִי, דֶּצִיבֶּלִים, אֲלוּמּוֹת וְדוֹפְּלֶר.
- `t1.a3` לוויין נמוך נראה מהתחנה רק בזמן חֲלִיפָה, ובשאר הַהַקָּפָה יש דְּמָמָה.
- `t1.a4` בגובה של סֶנְטִינֶל שתיים, שבע מאות שמונים ושישה קילומטר, הַקָּפָה נמשכת כמאה דקות, וְהַחֲלִיפָה הארוכה ביותר כשתים עשרה וחצי דקות: שמינית.
- `t1.a7` כדי שֶׁשְּׁנֵי השעונים יסכימו, שניהם עובדים באותה סקאלת זמן, כמו יוּ טִי סִי.
- `t1.b1` לכן יש כְּלַל ברזל: שְׂרִידוּת קודמת לְמִבְצָעִיּוּת.
- `t1.b2` הכלי הראשון הוא טֶלֶמֶטְרִיָּה: מֶתַח הסוללה, הַזֶּרֶם מהלוחות, טמפרטורות, הֶכְוֵון.
- `t1.b3` וְאִם משהו מתקלקל בַּדְּמָמָה, הלוויין לא מחכה: הוא נכנס למצב בטוח, מכבה את הַמַּטְעָד וּמְפַנֶּה את הלוחות לשמש.
- `t1.b7` אותה תקלה, תוצאה אַחֶרֶת: הכול תלוי בעיתוי ביחס לַחֲלִיפוֹת.
- `t1.c1` הַסֵּפֶר מונה ארבע תְּכוּלוֹת מִבְצָעִיּוֹת: תכנון משימת הצילום, ופיקוד מִבְצָעִי שהופך את הַתָּכְנִית לפקודות מְתוּזְמָנוֹת.
- `t1.c2` עֲקִיבָה וקליטה: לְכַוֵּון אנטנה ולקלוט.
- `t1.c3` סֶנְטִינֶל שתיים מופעל ממרכז בקרה בְּדַרְמְשְׁטַאט, והפקודות עוברות בעיקר דרך קִירוּנָה שבשוודיה.
- `t1.c4` התמונות יורדות לִסְבָאלְבָּרְד, לְמָאטֶרָה וּלְמַסְפָּלוֹמַס.
- `t1.d1` לכן הוא איטי ואמין, בתחום אֶס, סביב שְׁנֵי ג׳יגה-הֶרְץ.
- `t1.d3` בְּסֶנְטִינֶל שתיים הָאֶס עוֹלֶה בשישים וארבעה קילו-ביט ויורד בשניים מגה-ביט בשנייה.
- `t1.d3` הָאֶקְס יורד בחמש מאות ושישים.
- `t1.d7` וּשְׁנֵי הצדדים מדברים בשפה משותפת: תקני סִי סִי אֶס דִּי אֶס, של ועדה בין-לאומית של סוכנויות חלל.
- `t1.e3` שלושה: טִי טִי אֶנְד סִי איטי ואמין לשליטה, וערוץ מַטְעָד מהיר לתמונות.
- `t1.e4` אבל איך מורידים חמש מאות ושישים מגה-ביט בשנייה מִמַּשְׁדֵּר של כמה וָואטִים, ממרחק של אלפי קילומטרים?
- `t1.e5` בנושא הבא: אנטנות, וְצַלַּחַת שמרכזת את כל האנרגיה לכיוון אחד.
- `t2.a1` לוויין מְשַׁדֵּר וָואטִים בודדים, כמו נורת לֶד, ממרחק של עד שלושת אלפים קילומטר.
- `t2.a2` אנטנה ממירה זֶרֶם חשמלי משתנה לגל, ובקליטה, גל לְזֶרֶם.
- `t2.b1` היא האנטנה עצמה, וְהַצַּלַּחַת היא מַחֲזִיר: מַרְאָה פָּרָבּוֹלִית.
- `t2.b4` בפועל לרובן אין, וְהַצַּלַּחַת מרכזת: היא הופכת את מה שֶׁהַמֵּזִין מפזר לַאֲלוּמָּה צרה.
- `t2.c1` שֶׁבַח: פִּי כמה האנטנה מְשַׁדֶּרֶת חזק יותר לכיוון הטוב ביותר, לעומת אנטנה אִיזוֹטְרוֹפִּית שֶׁמְּשַׁדֶּרֶת שווה לכל הכיוונים.
- `t2.c2` אנטנה היא לא מַגְבֵּר: מה שהולך לכיוון אחד נלקח מכל השאר.
- `t2.c3` לְצַלַּחַת: ג׳י שווה אֵטָה כפול פַּאי דִּי חֶלְקֵי לַמְדָּא, בריבוע: דִּי הקוטר, לַמְדָּא אורך הגל, אֵטָה הַנְּצִילוּת.
- `t2.c3` ביחידות דִּי בִּי אַיי: דֶּצִיבֶּלִים ביחס לָאִיזוֹטְרוֹפִּית.
- `t2.c4` רוחב הָאֲלוּמָּה: הזווית בין שתי נקודות חצי העוצמה, שלושה דֶּצִיבֶּל מתחת לשיא: בְּעֵרֶךְ שבעים לַמְדָּא חֶלְקֵי דִּי מעלות.
- `t2.c7` חצי מהקוטר: רבע מֵהַשֶּׁבַח, שישה דֶּצִיבֶּל פחות, וַאֲלוּמָּה רחבה פִּי שניים.
- `t2.d1` אף צַלַּחַת לא מנצלת את כל השטח: ההארה לא אחידה, וְהַזְּרוֹעוֹת מסתירות.
- `t2.d2` זה הפוך: בִּנְצִילוּת של שישים אחוז, הולכים לאיבוד ארבעים.
- `t2.d3` עֲקוּם הקרינה, בְּדֶצִיבֶּלִים: אוּנָּה ראשית, ולצידה אוּנּוֹת צד.
- `t2.d4` בהארה אחידה אוּנַּת הצד הראשונה נמוכה בשבעה עשר נקודה שש דֶּצִיבֶּל: בְּצַלַּחַת של שבעה וחצי מטר זה עדיין כשלושים ושמונה דִּי בִּי אַיי לכיוון לא רצוי.
- `t2.d4` מִשָּׁם נכנס רעש.
- `t2.d5` החלשה בשוליים מורידה את אוּנּוֹת הצד לעשרים וארבע נקודה שש דֶּצִיבֶּל, אבל הַנְּצִילוּת יורדת לשבעים וחמישה אחוז וְהָאֲלוּמָּה מתרחבת.
- `t2.e1` ולבסוף, קִיטּוּב: הכיוון שבו הַשָּׂדֶה החשמלי מתנודד.
- `t2.e1` לִינֵיאָרִי, לאורך קו, או מעגלי, שמסתובב פעם בכל מחזור.
- `t2.e2` אנטנה לִינֵיאָרִית בזווית לגל מאבדת כמו ריבוע הקוסינוס: חצי בארבעים וחמש מעלות, שלושה דֶּצִיבֶּל, וכמעט הכול בתשעים.
- `t2.e3` וְהַיּוֹנוֹסְפֵרָה מסובבת את הַקִּיטּוּב: סיבוב פָארָדֵיי.
- `t2.e3` בְּיוּ אֵייץ׳ אֶף יותר מסיבוב וחצי, בתחום אֶס כעשרים מעלות, ובתחום אֶקְס פחות משתיים.
- `t2.e4` לְשָׂדֶה שמסתובב אין זווית לפספס, בתנאי שכיוון הסיבוב מתאים.
- `t2.e4` לכן תחנות בונות מְזִינִים לִשְׁנֵי הכיוונים.
- `t2.f3` שלושה: אוּנּוֹת צד הן מחיר, וְקִיטּוּב מעגלי חסין לסיבוב הלוויין ולסיבוב פָארָדֵיי.
- `t3.s2` הָאֲלוּמָּה של צַלַּחַת גדולה בתחום אֶקְס רחבה כשליש מעלה, צרה מהירח, והלוויין חוֹצֶה את השמיים בפחות משלוש עשרה דקות.
- `t3.a1` כדי לְכַוֵּון צריך שתי זוויות: הַגְבָּהָה מעל האופק, וְאָזִימוּט לאורכו, מהצפון בכיוון השעון.
- `t3.a2` רוב הַצַּלָּחוֹת מסתובבות בדיוק על שְׁנֵי הצירים האלה.
- `t3.a4` ולפי לוח הַחֲלִיפוֹת, הַצַּלַּחַת מחכה בָּאָזִימוּט הנכון עוד לפני שהלוויין מופיע.
- `t3.b1` הַחֲלִיפָה הטובה ביותר לקישור עוברת ממש מעל הראש: טווח קצר, אַטְמוֹסְפֵרָה דקה.
- `t3.b1` והיא גם הקשה ביותר לְמַעֲקָב.
- `t3.b2` ובדיוק דרך הַזֵּנִיט, הָאָזִימוּט קופץ במאה ושמונים ברגע אחד.
- `t3.b4` הפתרונות: לוותר על כמה שניות, להוסיף ציר שלישי, או צַלַּחַת אֶקְס וַויי שמעבירה את בּוֹר המנעול לאופק.
- `t3.c1` מַעֲקָב לפי תָּכְנִית: אָזִימוּט וְהַגְבָּהָה לכל שנייה, שחושבו מראש מהמסלול.
- `t3.c2` בְּטִי אֶל אִי השגיאה כקילומטר ביום הפרסום, וגדלה בקילומטר עד שלושה ביום.
- `t3.c5` זה הֶפְסֵד הַצְבָּעָה: בקירוב שתים עשרה כפול אִי חֶלְקֵי תֵּטָא, בריבוע, בְּדֶצִיבֶּלִים.
- `t3.c5` אִי היא שגיאת הַהַצְבָּעָה, תֵּטָא רוחב הָאֲלוּמָּה.
- `t3.c5` שגיאה של חצי רוחב אֲלוּמָּה עוֹלָה שלושה דֶּצִיבֶּל.
- `t3.c6` לכן צַלָּחוֹת גדולות מוסיפות מַעֲקָב עצמי: הַמֵּזִין מודד לאיזה צד של הָאֲלוּמָּה הלוויין נמצא, והמנועים מְתַקְּנִים לפי האות.
- `t3.d1` גם כשהכיוון מושלם, האות מגיע בְּתֶדֶר אַחֵר: דּוֹפְּלֶר.
- `t3.d2` היא משתנה הכי מהר באמצע הַחֲלִיפָה: בַּחֲלִיפַת זֵנִיט כאחת נקודה שבע קילו-הֶרְץ בכל שנייה.
- `t3.d4` וּלְדוֹפְּלֶר יש גם צד מועיל: מההסטה המדויקת מְחַשְּׁבִים את מהירות הלוויין לאורך קו הראייה.
- `t3.d4` זה הַטְּרֶקִינְג שֶׁבְּטִי טִי אֶנְד סִי, אחד הכלים לקביעת המסלול.
- `t3.e1` לוויין גֵּאוֹסְטַצְיוֹנָרִי עומד במקום בשמיים: מְכַוְּונִים פעם אחת, אין חֲלִיפוֹת וכמעט אין דּוֹפְּלֶר.
- `t3.e2` צַלָּחוֹת גדולות עוד מְתַקְּנוֹת לאט בגלל שְׁמִינִיָּיה קטנה בשמיים: שבריר מעלה ביום, לא מרוץ של עשר דקות.
- `t3.f1` אחד: מְכַוְּונִים צַלַּחַת בְּאָזִימוּט וּבְהַגְבָּהָה, וליד הַזֵּנִיט יש בּוֹר מנעול.
- `t3.f2` שניים: מַעֲקָב לפי תָּכְנִית מְכַוֵּון לפי חיזוי, וּמַעֲקָב עצמי מְתַקֵּן לפי האות.
- `t3.f3` שלושה: הַדּוֹפְּלֶר מזיז את הַתֶּדֶר בעשרות עד מאות קילו-הֶרְץ, הכי מהר באמצע הַחֲלִיפָה.
- `t3.f4` הַצַּלַּחַת מְכוּוֶּנֶת וְהַמַּקְלֵט נעול.
- `t4.s2` לוויין קטן מְשַׁדֵּר עשירית וואט, וְלַצַּלַּחַת מגיע פחות ממיליונית של מיליונית מזה.
- `t4.a1` האנרגיה מתפרשת על כדור, ששטחו גָּדֵל עם ריבוע המרחק.
- `t4.a2` הַגֵּאוֹמֶטְרְיָה אומרת רבע: משבצת אחת בחמש מאות קילומטר, ארבע באלף, שש עשרה באלפיים.
- `t4.a5` תֶּדֶר גבוה לא הולך לאיבוד בחלל.
- `t4.b1` הדוגמה הפתורה של יוּנוּסָה: לוויין בגובה חמש מאות קילומטר מְשַׁדֵּר בתחום אֶס לְצַלַּחַת של שתיים נקודה ארבע מטר.
- `t4.b2` פחות אחד לַכֶּבֶל, ועוד ארבע לאנטנת הלוויין: אִי אַיי אָר פִּי של עשרים ושלושה דִּי בִּי אֶם.
- `t4.b3` כל הרעש מסוכם בטמפרטורת מערכת אחת, מאה שלושים וחמישה קֶלְווִין, כשהקרקע החמה נכנסת דרך אוּנּוֹת הצד.
- `t4.b4` הַשֶּׁבַח חֶלְקֵי הטמפרטורה, ג׳י חֶלְקֵי טִי: שלושים ושתיים פחות עשרים ואחת נקודה שלוש, כלומר עשר נקודה שבע דֶּצִיבֶּל לְקֶלְווִין.
- `t4.c1` בְּבִּי פִּי אֶס קֵיי צריך תשע נקודה שש דֶּצִיבֶּל לשגיאה אחת מכל מאה אלף.
- `t4.c4` ההפרש בין מה שמגיע לבין מה שנדרש הוא מִרְווַח הקישור.
- `t4.c5` בְּהַגְבָּהָה של חמש מעלות הולכים עוד כשלוש נקודה ארבע דֶּצִיבֶּל.
- `t4.c6` וּמִרְווָח שלילי הוא לא שקט: הוא יותר שגיאות ממה שהמשימה מקבלת.
- `t4.d1` ביטים נוספים משלמים במקום אַחֵר: צַלַּחַת גדולה, מַשְׁדֵּר חזק, קוד יעיל.
- `t4.d2` וצריך רוחב סרט: פחות ממאה מגה-הֶרְץ בתחום אֶס, ושלוש מאות שבעים וחמישה בתחום אֶקְס.
- `t4.d2` לכן התמונות יורדות בְּאֶקְס.
- `t4.d4` סְבָאלְבָּרְד, בשבעים ושמונה, כמאה וחמישים דקות.
- `t4.e2` שניים: התקציב מחבר הכול בְּדֶצִיבֶּלִים, וְהַמִּרְווָח הוא מה שנשאר מעל הָאִי בִּי חֶלְקֵי אֶן אֶפֶס הנדרש, עם רזרבה.
- `t5.a2` בְּמָאטֶרָה, בקו רוחב ארבעים ואחת: כחמש.
- `t5.a3` וּבִסְבָאלְבָּרְד, בשבעים ושמונה: כמעט כל ארבע עשרה הַהַקָּפוֹת, כמאה וחמישים דקות ביממה.
- `t5.a4` לכן תחנה קוֹטְבִּית היא הנכס היקר ביותר של משימה קוֹטְבִּית: בִּסְבָאלְסָאט, בשבעים ושמונה צפון, יש יותר ממאה ושישים אנטנות.
- `t5.b2` שלוש תחנות הליבה של סֶנְטִינֶל שתיים, מָאטֶרָה, מַסְפָּלוֹמַס וּסְבָאלְבָּרְד, נותנות כמאתיים ושלושים דקות ביממה, והפער הארוך כשעה וחצי.
- `t5.b4` אף אחד לא בונה רשת לבד, ותקני סִי סִי אֶס דִּי אֶס מאפשרים לשתף: אֶסְטְרָאק האירופית משרתת יותר מעשרים משימות, וְהַדִּי אֶס אֶן של נָאסָא מחזיקה שלושה אתרים, מאה ועשרים מעלות זה מזה.
- `t5.b5` וְסָאט נוֹגְס, רשת פתוחה של חובבים, מונה יותר מחמש מאות תחנות.
- `t5.c3` אֶס אוֹ פִּי מקבלת הרשאות מִבְצָעִיּוֹת מהמפעיל הראשי: מתכננת יְעָפִים ושולחת פיקוד מִבְצָעִי, אבל הַשְּׂרִידוּת נשארת אצלו.
- `t5.c4` יוּ סִי אֶס הוא החלק הַמִּבְצָעִי בתוך התחנה הראשית, עם כל ההרשאות.
- `t5.c4` ומה שֶׁהַסֵּפֶר קורא בַּאק דָּאטָה בַּיי הוא בפועל רכישת נתונים או הזמנה מהארכיון: בלי תחנה.
- `t5.c5` התשובה בַּסֵּפֶר על אֶס אוֹ פִּי מול יוּ סִי אֶס משווה בפועל בין אֶס אוֹ פִּי לְג׳י אָר אֶס.
- `t5.d1` רשת היא כבר יְתִירוּת.
- `t5.e2` שניים: רשתות משותפות שמדברות סִי סִי אֶס דִּי אֶס מקצרות את הפער הארוך, וּמִמְסָר מקצר אותו עוד.
- `t6.a1` חקלאים בעמק הַפּוֹ, בקו רוחב ארבעים וחמש, מבקשים תמונה של השדות בחודש הקרוב: אזור, פרק זמן, רזולוציה, וכמה עננים מותר.
- `t6.a4` לוויין זריז מַטֶּה את עצמו הצידה.
- `t6.a5` ועוד אילוצים: עננים, שרק מַכָּ"ם רוֹאֶה דרכם; אור, ולכן רק המעברים של עשר וחצי בבוקר; זיכרון ואנרגיה.
- `t6.b2` מילוי לפי הסדר בַּיַּעַף: שוב חמש, אבל מטרה חשובה יוצאת.
- `t6.c2` הן עולות בַּחֲלִיפָה, בתחום אֶס, אחרי שֶׁהַטֶּלֶמֶטְרִיָּה מראה שהכול תקין.
- `t6.d1` בקרקע הַמַּקְלֵט מפענח, מְתַקֵּן שגיאות ומפרק את מנות הַסִּי סִי אֶס דִּי אֶס.
- `t6.d2` אֶל אחת אֵיי וְאֶל אחת בִּי: מְכוּיָּלִים.
- `t6.d2` אֶל אחת סִי: כל פיקסל במקומו על המפה, בראש הָאַטְמוֹסְפֵרָה, באריחים של מאה קילומטר.
- `t6.d2` אֶל שתיים אֵיי: אחרי תיקון אַטְמוֹסְפֵרִי, הקרקע עצמה, מה שהחקלאי משווה.
- `t6.e1` השרשרת כולה על ציר זמן אחד: בהדגמה הַיַּעַף הבא מגיע אחרי עשרים שעות, והתמונה אצל הלקוח אחרי כעשרים וחמש וחצי.
- `t6.e2` יַעַף מיד: פחות משש שעות.
- `t6.e3` העיבוד הוא לא החוליה האיטית; ההמתנה היא, להזדמנות או לַחֲלִיפָה.
- `t6.e3` לכן מקצרים בעוד לוויינים, הטיה מהירה, תחנות קוֹטְבִּיּוֹת, מִמְסָרִים והזמנה מראש, לא במחשב מהיר יותר.
- `t6.f1` אחד: מצלמים מטרה רק בְּיַעַף קרוב מספיק, ביום ובלי עננים; הטיה מוסיפה הזדמנויות וְעוֹלָה ברזולוציה.
- `t6.f3` שלושה: ביטים הופכים למוצרים, מֵאֶל אֶפֶס עד אֶל שתיים אֵיי, והחוליה האיטית היא ההמתנה, לא העיבוד.
- `summary.b1` בנושא הרביעי חיברנו הכול לתקציב קישור: מעשירית וָואט בלוויין מגיע לַצַּלַּחַת פחות ממיליונית של מיליונית, ועדיין נשארים כעשרה דֶּצִיבֶּל מִרְווָח.
- `summary.b2` בנושא החמישי: המקום חשוב לא פחות מֵהַצַּלַּחַת.
- `summary.b2` תחנה ליד הקוטב רוֹאָה לוויין קוֹטְבִּי כמעט בכל הַקָּפָה, ורשתות משותפות, תחנות כשירות ולווייני מִמְסָר מקצרים את הפערים.
- `summary.b3` בהדגמה התמונה מגיעה אחרי כעשרים וחמש וחצי שעות, ומתוכן העיבוד שעה וחצי: החוליה האיטית היא ההמתנה לַיַּעַף וְלַחֲלִיפָה.
- `summary.c2` המסלול וְהָעִקְבָה קבעו מתי אפשר לצלם.
- `summary.c2` הַהֶכְוֵון והמצלמה קבעו מה רואים.
- `summary.d1` אחד: לוויין נמוך מדבר עם הקרקע רק בַּחֲלִיפוֹת של דקות: קודם שְׂרִידוּת, אַחַר כך המשימה, בִּשְׁנֵי ערוצים.
- `summary.d2` שניים: צַלַּחַת מרכזת ולא מגבירה, ותקציב הקישור מחבר שְׁבָחִים, מחסיר הֶפְסֵדִים ובודק את הַמִּרְווָח.
- `summary.d3` מקצרים אותה בגאוגרפיה, ברשתות, בְּמִמְסָרִים ובהזמנה מראש.

### Words left without niqqud on purpose

`לוויין`, `תחנה`, `תחנות`, `קשר`, `קרקע`, `פקודות`, `תמונה`, `דקות`, `שעות`, `ביטים`, `אנטנה`, `רשת`, `ארכיון`,
`בקשה`, `מפה`, `קצב`, `רוחב`, `מעלות` after a number, `כפול`, `רבע` and the number words have one common reading
here and are written without marks, as in the earlier chapters. A few words are marked only where the context leaves
two readings:

- `או` is bare as "or" (t2 e1, f2; t3 b4; t5 b7, c4; t6 c1, c4, e3) and marked `אוֹ` only as the letter O of SOP.
- `אף` is bare as "not one" (t2 d1; t5 b4, d1) and marked `אֶף` only as the letter F of UHF.
- `אפס` is bare in a decimal (t3 c2, "אפס נקודה אפס שש") and marked `אֶפֶס` in N0 and L0.
- `כלל` is bare in `בדרך כלל` (t2 d1, t6 b1) and marked `כְּלַל` in `כְּלַל ברזל` (t1 b1).
- `מראה` is bare once (t6 c2, "the telemetry shows"): both readings sound the same there. It is marked `מַרְאָה` where it
  is the mirror.
- `וואט` is bare in t4 (s2, b2) and marked `וָואט` in the summary (b1); listen to both in the test.

They were not heard in a recording here, so listen for them in the test recording.

Symbols and names are spoken as words in `say`: the bands are `אֶס`, `אֶקְס`, `קֵיי אֵיי` and `יוּ אֵייץ׳ אֶף`; TT&C is
`טִי טִי אֶנְד סִי`; CCSDS `סִי סִי אֶס דִּי אֶס`; UTC `יוּ טִי סִי`; GPS `ג׳י פִּי אֶס`; GNSS `ג׳י אֶן אֶס אֶס`; the
station types `ג׳י סִי אֶס`, `ג׳י אָר אֶס`, `אֶס אוֹ פִּי`, `יוּ סִי אֶס`; the networks `הַדִּי אֶס אֶן`, `אִי דִּי אָר אֶס`,
`אֶסְטְרָאק`, `סָאט נוֹגְס`; dBi and dBm `דִּי בִּי אַיי`, `דִּי בִּי אֶם`; EIRP `אִי אַיי אָר פִּי`; Eb/N0 `אִי בִּי חֶלְקֵי
אֶן אֶפֶס`; G/T `ג׳י חֶלְקֵי טִי`; the product levels `אֶל אֶפֶס`, `אֶל אחת אֵיי`, `אֶל אחת בִּי`, `אֶל אחת סִי`, `אֶל שתיים
אֵיי`; Sentinel-2 is `סֶנְטִינֶל שתיים`; η, λ, θ and π are `אֵטָה`, `לַמְדָּא`, `תֵּטָא` and `פַּאי`. Decimals are read digit
by digit after `נקודה`. The captions keep the Latin letters and the digits.

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script, in both languages, until the takes exist. For Hebrew expect these, and add the
ones that appear:

- Acronyms and symbols said as words: `אֶס` / `אֶקְס` → S / X, `טִי טִי אֶנְד סִי` → TT&C, `סִי סִי אֶס דִּי אֶס` → CCSDS,
  `יוּ טִי סִי` → UTC, `ג׳י פִּי אֶס` → GPS, `ג׳י אֶן אֶס אֶס` → GNSS, `דִּי בִּי אַיי` → dBi, `אִי בִּי חֶלְקֵי אֶן אֶפֶס` →
  Eb/N0, the station types and the levels (`אֶל אחת סִי` → L1C).
- Numbers said in words and written in digits (`חמש מאות ושישים` → 560, `אחת נקודה שמונה` → 1.8, `מאה שישים ושתיים נקודה חמש`
  → 162.5, `עשר וחצי` → 10:30, `אלפיים עשרים וחמש` → 2025).
- Loanwords and names with more than one spelling: `סנטינל`, `טלמטריה`, `אזימוט`, `דציבל` / `דצי-בל`, `דופלר`,
  `פרבולית`, `איזוטרופית`, `גאוסטציונרי` / `גיאוסטציונרי`, `סבאלברד` / `סבלברד` / `סוולבארד`, `מאטרה` / `מטרה`,
  `דרמשטאט` / `דרמשטט`, `מספלומס`, `קירונה`, `קופרניקוס`, `פאראדיי` / `פרדיי`, `טרקינג`, `לד` / `LED`.
- `חליפה` / `חליפות`, `יעף` / `יעפים`, `מכ"ם` / `מכ״ם`. The cues of these scripts are word positions, not words, so
  a different spelling does not move a cue; still add the pairs the check reports.

## Doubts and choices for the user

1. **Length.** The rule is at most 5:00 in either language. The six topic videos are 4:44 to 4:45 in English and 4:21
   to 4:37 in Hebrew by the estimate (English is the binding language; the two chapter 1 videos that were recorded came
   out about 9 % shorter than their estimate, as chapter 4's plan measured). Hebrew `say` is 501 to 540 words in the
   topic videos (the rule: 420 to 540), 260 in the opening (230 to 330) and 367 in the summary (330 to 450). If a recorded
   English take still runs long, the rows to cut first are: t1 c2 (the four functions, second half), t2 a4, t3 e2,
   t4 d5, t5 d3, t6 d4.
2. **Takes.** Five takes per topic video, four in the opening and the summary, the same grouping in both languages,
   each a run of consecutive rows. The longest takes are about 83 to 85 s in English (t2 A, t6 B); split them in two
   if the voice tool needs shorter pieces.
3. **Public names.** Only public civilian names are used: Sentinel-2 (the course's example satellite), ESA, NASA,
   ESTRACK, the DSN, EDRS, SvalSat, SatNOGS, UNOOSA, Copernicus, the International Charter, and the sites Darmstadt
   (the control center), Kiruna, Svalbard, Matera and Maspalomas, all as the chapter names them. No unit, base or branch, no product or site
   name, and nothing beyond the chapter's own public material. The book's term "Buck Data Buy" is shown once, struck
   through, because the chapter corrects it.
4. **Where the videos follow the chapter against the course book.** t2 b4 (most antennas have no dish; the dish
   concentrates rather than scatters), t2 d2 (efficiency is the share that works), t5 c2 (a receiving station orders
   as late as about 45 minutes before the pass), t5 c4 ("Buck Data Buy" is a data buy or an archive order), t5 c5 (the
   book's SOP against UCS answer really compares SOP with GRS). Each is said the way the chapter says it.
5. **Small differences inside the chapter** (the video follows the topic text; the chapter's owner may want to align
   the rest):
   - Doppler: `content/topic-03.html` (lines 32 and 34) says up to 6.6 km/s, 179 kHz in X and about 50 in S; the
     fact log `plan/01-sources.md` f35 says 6.5 km/s, 175 and 48 kHz.
   - Contact at 78 degrees: the text and fact log f12 say about 14.3 passes and 150 minutes a day; the demo's table
     (`sims/00-shared.js` lines 38 and 39, every 5 degrees) interpolates to about 13.7 and 146 at 78. Small, but a
     learner who sets the demo to 78 sees a different number.
   - The S-band gain of the 7.5 m dish: the text (`content/topic-02.html` line 29) computes 43 dBi; fact log f27
     records the published 40 dBi.
   - The equator: the body of topic 5 (line 12) says 3.7 passes a day, its takeaway (line 65) "about 4"; the video
     says both, in the same places.
   - Spelling: topic 1 (line 34) writes "במטרה שבאיטליה" (which also reads as "for the purpose") and "דרמשטאט"; topic
     5 writes "מאטרה" (lines 12, 21) and "דרמשטט" (line 44); topic 4 (line 42) writes "Matera" in Latin letters. The captions use מאטרה and דרמשטאט throughout.
6. **Meta minutes.** `data/00-meta.json` plans 4 minutes for the opening and 6 for the summary. The videos are 2:22 /
   2:59 and 3:12 / 3:46 (Hebrew / English). The meta values and the summary's outline ("in six minutes") should be
   updated when the videos are drawn; a suggested outline is under each video above.
7. **Reading L0 to L2A.** The Hebrew `say` reads the levels as "אֶל אֶפֶס", "אֶל אחת אֵיי", "אֶל אחת סִי", "אֶל
   שתיים אֵיי". Many Hebrew speakers in the field say "אל וואן סי" and "אל טו איי". Choose one before recording; the
   test text holds the current reading.
8. **The chain demo's hours** (20 h to the pass, about 25.5 h in all, 1.5 h of processing) are the chapter's typical,
   illustrative times, as the chapter says, not those of a real mission. The video says "in the demo".

## English version

Both languages were written together, row by row: every narrated row has `en` next to `he`, and `cues.en` holds the
same number of cue words as `cues.he`, in the same order. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. The
English is recorded first (Microsoft neural voice en-US-AndrewNeural, through Edge read-aloud) over Hebrew captions.

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | Hebrew words | English estimate | Hebrew estimate | Ratio (time) | Ratio (words) |
|---|---|---|---|---|---|---|
| `ch13_opening` | 386 | 260 | 2:59 | 2:22 | 1.27 | 1.48 |
| `ch13_t1` | 625 | 501 | 4:44 | 4:21 | 1.09 | 1.25 |
| `ch13_t2` | 625 | 518 | 4:45 | 4:30 | 1.06 | 1.21 |
| `ch13_t3` | 629 | 513 | 4:44 | 4:25 | 1.07 | 1.23 |
| `ch13_t4` | 633 | 529 | 4:45 | 4:32 | 1.05 | 1.20 |
| `ch13_t5` | 630 | 540 | 4:44 | 4:37 | 1.03 | 1.17 |
| `ch13_t6` | 631 | 516 | 4:45 | 4:26 | 1.07 | 1.22 |
| `ch13_summary` | 500 | 367 | 3:46 | 3:12 | 1.18 | 1.36 |

The English is 1.17 to 1.48 times the Hebrew in words and 1.03 to 1.27 times in estimated time. It was written
tight on purpose: a few contractions ("doesn't", "can't", "you'll"), the short form "fourteen hundred and forty" for 1,440, and no
restating of the caption. No row and no fact of the Hebrew is missing from the English.

### Titles and fixed phrases

| Hebrew | English |
|---|---|
| סרטון פתיחה: מה קורה בין הבקשה לצילום לבין התמונה על המסך? | Chapter opening: what happens between the request for an image and the image on the screen? |
| סיכום נושא 1: תחנת הקרקע ותכולותיה | Topic 1 summary: the ground station and what it does |
| סיכום נושא 2: אנטנות | Topic 2 summary: antennas |
| סיכום נושא 3: מעקב | Topic 3 summary: tracking |
| סיכום נושא 4: תקציב קישור | Topic 4 summary: the link budget |
| סיכום נושא 5: סוגי תחנות ורשתות | Topic 5 summary: station types and networks |
| סיכום נושא 6: תכנון משימה ושרשרת המשימה | Topic 6 summary: mission planning and the mission chain |
| סיכום הפרק והקורס: מהבקשה ועד התמונה | Chapter and course summary: from the request to the image |
| סיכום הנושא הראשון (השני, ...): ... | Topic one (two, ...) in brief: ... |
| שלושה דברים לקחת מהנושא. אחד: ... שניים: ... שלושה: ... | Three things to take away. One: ... Two: ... Three: ... |
| בנושא הבא: ... | Next topic: ... |
| זה היה הנושא האחרון. בסיכום: ... | That was the last topic. In the summary: ... |
| סיכום הפרק: מה קורה בין הבקשה לצילום לבין התמונה על המסך? | The chapter in brief: what happens between the request for an image and the image on the screen? |
| זה גם סוף הקורס, וכל חוליה בשרשרת הייתה פרק. | This is also the end of the course, and every link of the chain was a chapter. |
| כאן הקורס נגמר: מהמסלול הראשון ועד המפה על המסך של צוות ההצלה, כל החוליות עכשיו אצלך. | Here the course ends: from the first orbit to a map on a rescue team's screen, every link is now yours. |

The six questions (opening c2 to c7; each topic video asks its own form of it in `s1`):

| # | Opening, Hebrew | Opening, English | In the topic video (`s1`, English) |
|---|---|---|---|
| 1 | מה תחנת קרקע עושה בכל חליפה, ולמה השרידות של הלוויין קודמת לכל צילום? | What does a ground station do in each pass, and why does the satellite's survival come before any image? | Topic one in brief: why does a satellite need a station on the ground, and what does it do for it? |
| 2 | איך צלחת שומעת לחישה מאלפי קילומטרים? | How does a dish hear a whisper from thousands of kilometers away? | Topic two in brief: how does one dish hear a whisper from thousands of kilometers away? |
| 3 | איך היא עוקבת אחרי לוויין שחוצה את השמיים בדקות? | How does it follow a satellite that crosses the sky in minutes? | Topic three in brief: how do you point a narrow dish at a satellite racing across the sky at seven kilometers a second? |
| 4 | איך מחשבים אם הקישור בכלל ייסגר? | How do you work out whether the link will close at all? | Topic four in brief: how weak does the signal arrive, and how many bits can we get out of it? |
| 5 | למה התחנות החשובות ביותר ללווייני צילום נמצאות ליד הקטבים, ומי עוד מחזיק אנטנות בעולם? | Why are the most important stations for imaging satellites near the poles, and who else keeps antennas around the world? | Topic five in brief: where do you put stations, how do they work together, and who may do what? |
| 6 | ואיפה, בשרשרת מהבקשה ועד התמונה, הולך הזמן? | And where, in the chain from request to image, does the time go? | Topic six in brief: from a request to an image on the screen, and where the time goes. |

### Key terms, as the narration says them

On-screen English labels should use the same words.

| Hebrew | English in the narration | Note |
|---|---|---|
| תחנת קרקע | ground station | then "station" |
| חליפה, חליפות | pass, passes | the chapter's word for a contact; "pass" also for יעף over a target in t6 |
| יעף | pass (over the target) | t6; on screen 'pass over the target' / 'יעף מעל המטרה' where both appear |
| שרידות | survival; survivability | "survival first" in the takeaways |
| ערוץ שליטה (TT&C), ערוץ מטען | TT&C, the control channel; the payload-data channel |  |
| טלמטריה | telemetry |  |
| פקודות מתוזמנות | time-tagged commands |  |
| מצב בטוח | safe mode | t1 |
| צלחת, מזין | dish, feed | "the antenna is the feed, and the dish is a mirror" |
| שבח | gain | "gain is concentration, not amplification" |
| נצילות | efficiency |  |
| רוחב אלומה | beamwidth | one word, as in the chapter's English sources |
| אונות צד | side lobes |  |
| קיטוב | polarization | American spelling, as all the English narration |
| הגבהה, אזימוט | elevation, azimuth |  |
| בור מנעול | keyhole |  |
| דופלר | Doppler |  |
| תקציב קישור | link budget |  |
| הפסד מרחב חופשי | free-space path loss | said once in full (t4), then "path loss" |
| מרווח | margin | "about ten decibels of margin" |
| רעש | noise |  |
| תחנה קוטבית | polar station |  |
| ממסר | relay | "a geostationary relay" |
| הרשאות | permissions | t5's ladder |
| הזדמנות צילום | imaging opportunity; chance | "tilting adds chances" in the takeaway |
| הטיה | rolls sideways; tilting | "an agile satellite rolls sideways" (t6 a4); "tilting" in t6 e3 and f1 |
| רמות עיבוד | processing levels | "L zero", "L one A and B", "L one C", "L two A" |
| ארכיון | archive |  |
| שרשרת המשימה, חוליה | the mission chain, a link |  |
| המתנה | waiting | the chapter's answer: most of the chain's time is waiting |
| דציבל | decibels | "dB" appears only inside "dBi" and "dBm", written so in `en` |

Numbers are said in words in `en` (the caption keeps the digits): "five hundred sixty megabits per second",
"a hundred sixty-two point five decibels", "fourteen hundred and seven kilometers", "seventy-eight degrees", "twenty twenty-five". Sentinel-2
stays "Sentinel-2" (read "Sentinel two").

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers in digits and symbols: 560, 1.8, 162, 7.5, 786, 10:30, 2025, "km", "dB", "%", "°".
- Acronyms: TT&C (T T and C), CCSDS, UTC, GNSS, EIRP, Eb/N0 ("E b over N zero"), G/T ("G over T"), dBi, dBm, L0 / L1C /
  L2A ("L zero", "L one C", "L two A"), GCS, GRS, SOP, UCS, EDRS, DSN, UHF, Ka.
- Names and rare words: Sentinel-2 / Sentinel 2, Svalbard, SvalSat, Matera, Maspalomas, Kiruna, Darmstadt, ESTRACK,
  SatNOGS, UNOOSA, Copernicus, Faraday, Doppler, isotropic, parabolic, beamwidth / beam width, keyhole.
- Hyphens: "time-tagged", "free-space", "S-band" / "S band", "X-band" / "X band", "mid-latitude", "payload-data".
  Add the pairs the check reports.

### Doubts for the English

1. **"Pass" for both חליפה and יעף.** English has one everyday word for both; in t6 the context tells which (over the
   target in a2 to b3, e1 and e2; over a station in c2, c3, e3 and f2). Where a label needs the difference, it says
   'pass over the target' / 'יעף מעל המטרה' or 'pass over a station' / 'חליפה מעל תחנה'.
2. **"Beamwidth"** is one word in the narration; a label that writes "beam width" reads the same.
3. **How the voice reads "TT&C", "Eb over N zero", "L one C" and "Sentinel-2".** They are written for the voice; if one
   comes out wrong, respell it in `en` only (several are cue words: check `cues.en` after a respelling).
4. **Length.** English is the binding language: the six topic videos are 4:44 to 4:45 by the estimate. The longest English
   takes are about 83 to 85 s (t2 A, t6 B); they are fine for the Microsoft voice, which is recorded row by row.
5. **Address.** The narration says "you" throughout; the Hebrew of the summary's product task follows the chapter, which
   addresses the learner in the masculine singular (`התוצר שלך`, `כתוב`); the English needs no choice.

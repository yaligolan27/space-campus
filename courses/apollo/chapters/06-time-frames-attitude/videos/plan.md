# Chapter 6 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/06-time-frames-attitude` (זמן, מערכות צירים והכוונת הלוויין). Seven videos, each in two
versions on the same pictures: English narration (recorded first) and Hebrew narration (recorded later). Neither voice is
set in the scripts yet (`VOICE` is "TBD (recorded later)" in both languages). Captions are Hebrew in both versions; the
words on screen follow the version's language. Written 2026-12-22. Nothing is drawn or recorded yet.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch06_opening` | `tools/video/ch06_opening_script.py` | `tools/video/docs/ch06_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch06_t1` | `tools/video/ch06_t1_script.py` | `tools/video/docs/ch06_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch06_t2` | `tools/video/ch06_t2_script.py` | `tools/video/docs/ch06_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch06_t3` | `tools/video/ch06_t3_script.py` | `tools/video/docs/ch06_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch06_t4` | `tools/video/ch06_t4_script.py` | `tools/video/docs/ch06_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch06_t5` | `tools/video/ch06_t5_script.py` | `tools/video/docs/ch06_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch06_summary` | `tools/video/ch06_summary_script.py` | `tools/video/docs/ch06_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log of each video (every number
with its source or computation) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still
points every chapter 6 poster at `s1`/0.9 and should be updated when the video is drawn. The chapter's own fact log is
`plan/01-sources.md` (ids f1 to f66); the docs modules cite it as "fact log f..".

Each topic video sits at the top of its topic page and works as a summary of the whole topic: every section of the
topic text in its order, the key numbers, the formulas with every symbol said, a worked example with real numbers, the
misconception the topic corrects (mostly a line of the course book that the chapter corrects), three takeaways and a
one-line bridge to the next topic. A learner who already knows the topic can watch the video and go straight to the quiz.

## At a glance

| Video | Rows (narrated) | Hebrew words in `say` | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|---|
| `ch06_opening` סרטון פתיחה: מה השעה, איפה אני ולאן אני מסתכל? | 26 (21) | 278 | 1,569 / 1,638 | 3:01 / 2:28 | A 63, B 62, C 51 | A 56, B 50, C 39 | `b5` at 0.9 |
| `ch06_t1` סיכום נושא 1: סקאלות זמן ופורמטי זמן | 36 (30) | 520 | 2,744 / 2,945 | 4:33 / 4:28 | A 60, B 58, C 47, D 60, E 44 | A 54, B 58, C 49, D 58, E 45 | `b5` at 0.9 |
| `ch06_t2` סיכום נושא 2: סיבוב כדור הארץ, עונות השנה ונקודת האביב | 32 (26) | 467 | 2,579 / 2,698 | 4:42 / 4:01 | A 55, B 52, C 56, D 65, E 50 | A 50, B 45, C 44, D 58, E 41 | `c4` at 0.9 |
| `ch06_t3` סיכום נושא 3: מערכות צירים | 37 (30) | 486 | 2,772 / 2,945 | 4:47 / 4:13 | A 52, B 58, C 49, D 61, E 64 | A 44, B 53, C 45, D 53, E 54 | `c4` at 0.95 |
| `ch06_t4` סיכום נושא 4: הכוון הלוויין | 39 (32) | 525 | 2,934 / 3,150 | 4:44 / 4:32 | A 54, B 47, C 61, D 58, E 59 | A 51, B 46, C 60, D 57, E 54 | `d3` at 0.9 |
| `ch06_t5` סיכום נושא 5: זוויות שמש ומצבי הכוון | 34 (27) | 495 | 2,757 / 3,004 | 4:44 / 4:16 | A 52, B 52, C 57, D 54, E 64 | A 39, B 51, C 54, D 53, E 54 | `a2` at 0.95 |
| `ch06_summary` סיכום הפרק: שעון, צירים והכוון | 24 (19) | 403 | 2,233 / 2,387 | 3:41 / 3:26 | A 62, B 57, C 56, D 43 | A 64, B 48, C 52, D 39 | `c6` at 0.9 |

The length targets are met: the five topic videos have 467 to 525 Hebrew words in `say` (target 420 to 540),
the opening 278 (target 230 to 330) and the chapter summary 403 (target 330 to 450). The estimates are the ones
`build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and
silent beats): the topic videos 4:01 to 4:32 in Hebrew and 4:33 to 4:47 in English, every video under 5:00 in both languages.
The English is the longer version here; it has the least room (t3 at 4:47). The two chapter 1 videos that were
checked came out about 9 % shorter than their estimate when recorded (the measurements are in chapter 4's plan).

## The chapter's visual language

One idea carries the chapter: **one command, three hidden questions**. The opening shows a short command card, "10:30:00 ·
tilt the camera 20° right · shoot", and asks by which clock, right of what, and how a satellite turns in a vacuum. Every
video answers a piece of it, and the chapter summary fills the card in line by line as a command file. Two pictures carry
the rest: the **clock dial** (a time is always "by which clock?") and the **set of three axes** (a number is always "in
which frame?"). Whenever a number appears on screen it carries its clock or its frame as a small tag ('UTC', 'ECEF',
'body' / 'גוף'). Where a picture cannot be to scale (the tilt of the axis, the ellipse in t3 d5, the Earth's orbit around
the Sun) it carries the tag 'not to scale' / 'לא בקנה מידה' or 'exaggerated' / 'מוגזם'.

Colours, by token name (core.js `C`), as the chapter's simulations use them (`plan/02-design.md`), the same in all seven
videos:

| Meaning | Token |
|---|---|
| The satellite, the Sun as the thing being followed, sunlight and its rays, the number to look at now, a result; the clock UTC | `C.you` (gold) |
| The Earth, the ECEF frame, the Z axis, the Earth's own clock UT1, the celestial equator | `C.a` (blue) |
| The X axis, the orbit and the orbit plane | `C.b` (orange) |
| The Y axis, the solution (the right answer, a correction, "it works"); GPS time | `C.c` (green) |
| The problem: an error, a drift, saturation, a miss on the ground, drag; what is struck through | `C.d` (pink) |
| The ecliptic, the eclipse and the shadow, the arc of β | `C.e` (violet) |
| The atomic clock TAI | `C.text` (white) |
| Footnotes, sources, the gloss that names the course book, "as of December 2026" | `C.muted` |
| Land and the Earth's disc | `C.panel` fill with a `C.muted` edge |

The three axes are always X orange, Y green, Z blue, in every frame and every video, so that a viewer reads a frame by its
colours before its letters.

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). Every caption is under 140
characters, so no caption wraps to three lines. The captions are Hebrew in both versions.

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js):
the scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as
`'English' / 'עברית'`: the first is the string drawn in the English version (and the `DICT` key), the second its
Hebrew value. The names UT1, TAI, UTC, GPS, JD, MJD, J2000, ECI, ECEF, the axis letters X, Y, Z and the symbols θ, β, α,
γ, L, I, ω stay in Latin and Greek letters in both versions, as in the chapter. Outside a formula a unit is a word
('km' / 'ק״מ', 'degrees' / 'מעלות'): on screen, a Hebrew label never holds a lone "°", "≥", "″" or an arrow character
(bidi); the word is written instead ('81 מעלות', '8 שניות קשת'), and an arrow is drawn. A bare number with its unit and no
Hebrew around it ('23.44°', '3,000 rpm') may keep the symbol; such runs are wrapped in `ltr()` inside a Hebrew string.

Mirroring. Diagrams are not mirrored: the Earth and its orbits (north up, the Earth turning eastward, counter-clockwise
seen from above the north pole), the celestial sphere, maps (east on the right), graphs (time, angle and error grow to
the right or upward), the satellite model and its axes (a right-handed set must stay right-handed), the sunlight in a
diagram (it keeps its side in both languages). Everything that follows reading order is mirrored with `X()` in the Hebrew
version: title cards, chips and readouts beside a picture, lists, tables, cards and panels side by side, the command card
and the command file, the takeaways, the next-topic card. "In reading order" in the notes means from the side where a
line starts (left in English, right in Hebrew); "the reading-order end" is the other side.

Numbers on screen are the exact ones of the chapter even where the narration rounds ("a little over ten thousand days"
is said while 10,201.9375 is shown; "about fifty-seven degrees" while 57° is shown; "more than nine billion cycles"
while 9,192,631,770 is shown).

Recurring pictures, so that a viewer recognises them from video to video:

- the command card, which becomes the command file (opening s1, a2 and d5; t5 a1 and f4; summary a1 and section C);
- the ground strip seen from above, with the camera footprint sliding 7 km every second past the target (opening b2,
  t1 a1 and c4, t3 e5, t4 a4, summary a4, c2 and c4);
- the clock dials UT1, TAI, UTC and GPS (opening b1 and c3, t1 throughout, summary a2 and a3);
- the staircase of leap seconds climbing to 37 seconds, flat from 20 May 2027 (t1 b4 to b7, summary a3);
- the Earth on its orbit around the Sun, turning 360° and then about one degree more (t2 A, summary b1);
- the celestial sphere with the equator, the ecliptic and the gold arrow to the vernal equinox (t2 C, t3 b1, summary b1);
- the view from above the north pole with the vernal-equinox arrow, the Greenwich meridian and the angle θ between them
  (t2 D, t3 c6, summary c3);
- the three axes X orange, Y green, Z blue (opening c2, all of t3, t4 A, summary b2);
- the satellite model with its camera, its panels and its body frame (opening c1, t3 E, t4 A and B, t5 a2, summary b3
  and c4);
- the reaction wheel spinning one way inside the satellite while the body turns the other way (opening c6, t4 D and E,
  summary b4 and c4);
- the picture of the three Sun angles β, α and γ (opening c7, t5 a2, summary b5 and c5);
- the four attitude-mode cards with a power bar and a drag bar (t5 E, summary b5 and c6).

## The shared kit: `tools/video/ch06_kit.js`

Loaded after `core.js` and `ch01_kit.js`. The kits of chapters 4 and 5 are not loaded on chapter 6 pages: what this
chapter needs from them is copied into `ch06_kit.js`, as chapter 5 did with chapter 4. The videos are pure functions of
time, so the kit carries its own math: copy the pure functions of the chapter's `sims/00-shared.js` (`window.CH06`; they
have no DOM in them) and of the topic files, instead of loading the page's simulations. The page helpers that use the
simulation API (`H.orbit3d`, `H.proj`, `H.viewDir`, which take the page's draggable camera) are replaced by one fixed
projection in the kit, `proj3(P, cam)`, with a camera per scene.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `card`,
  `kicker`, `checkMark`, `crossMark`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle(t, t0, t1, kick, title, sub)`, `takeaways(t, t0, t1, items, starts)`,
  `nextUp(t, t0, kick, title, y)`, `readout`, `numChip`, `angleArc`, `formula` / `formulaCard`, `arrowP`, `fitLines`,
  `rightAngle`.

Copy from `ch05_kit.js` (and its DICT entries): `ltr`, `FG` and `k5Fonts` (the Greek letters θ β α γ ω need the
STIX fallback), `uw`, `runText`, `tagPad`, `countTo`, `glide`, `orbDot`, `lensInset`, `curveArrow`, `iconChip`, `term`,
`bigFormula`, `plotBox`, `globe`, `poleView`, `worldMap`, `sunDisc`, `dishIcon`, `clockChip`, `calendarStrip`,
`batteryIcon`, `qMark`, `stopwatch`, `bookIcon`, `strike`, `questionList`, and from `K4` the constants and `vcirc`,
`period`, `wrap`, `fmt`, `clamp`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| math `K6` | the chapter's constants (`OBL` 23.44, `MJD_J2000`, `MJD_GPS0`, `TAI_GPS` 19, `MJD_CONT` 20 May 2027, `H_IMG` 500 km, the leap-second table), dates (`mjd`, `cal`, `doy`, `taiUtc`), the Sun and the sky (`sun(D)`, `gmst(D)`, `D2027`, `dayLen`), rotations (`Rx`, `Ry`, `Rz`, `mul`, `app`, `tr`, `rotAxis`, `att(roll, pitch, yaw)`, `angleOf`), `offNadir(h, eta)` (183 km for 20° at 500 km), `sgn`; from topic 5 `betaOf`, `dark`, `attitude(mode, ...)`, `averages`, `gammaOf(lat, dec, t)` | `sims/00-shared.js` (`window.CH06`, `H.*`); `sims/topic-05.js` |
| `proj3(P, cam)` | one fixed 3-D projection for the globe, the celestial sphere, the orbits and the satellite model (replaces the page camera) | `sims/00-shared.js`: `H.proj`, `H.orbit3d` (without the API) |
| `triad(P, R, o)` | three axes from one origin, X orange, Y green, Z blue, with their letters; options: dashed (a frame that stays), a label chip with the frame's name, a turn about one axis | `sims/00-shared.js`, `H.triad` |
| `satModel(P, R, o)` | the imaging satellite: the box, the two panels, the camera and its sight line, the body frame; turned by `K6.att` | `sims/00-shared.js`, `H.satModel` |
| `cmdCard(x, y, lines, lit, o)` | the command card of the opening (three lines that type in) and, with four lines and filled values, the command file of the summary; reading order | new |
| `clockDial(x, y, r, name, col, o)` | a clock dial with its name (UT1, TAI, UTC, GPS), a hand that can run fast or slow, a sliver of lag, a question mark | new; the look of the chapter 5 `clockChip` |
| `groundStrip(x, y, w, h, t, o)` | the ground seen from above: the dashed ground track, the target (a block of streets), the camera footprint sliding at 7 km a second, a bracket for a miss; options for a footprint 183 km to the side | `sims/topic-01.js`, `Campus.sim('t1-miss')` |
| `lodGraph(x, y, w, h, t)` | the Earth's clock against an ideal one: the daily sliver of 1 to 2 ms that stacks into a whole second | `sims/topic-01.js`, `Campus.sim('t1-lod')` |
| `leapStairs(x0, y0, x1, y1, yearA, yearB, t)` | TAI − UTC against the years: 10 s in 1972, a step per leap second up to 37 s, flat after 20 May 2027 | `sims/topic-01.js`, `leapChart()`, `Campus.sim('t1-leap')`; `K6.taiUtc` |
| `timeBar(x, y, w, t)` | TAI, GPS and UTC as three parallel lines with the gaps 19 s, 18 s and 37 s between them; the GPS week counter with its 10 bits and the rollover at 1,024 | `sims/topic-01.js`, `Campus.sim('t1-gps')` |
| `mjdLine(x, y, w, t, o)` | a number line of days: JD, MJD = JD − 2,400,000.5, midnight ticks, a day split into 24 hours with the fraction 0.375 | `sims/topic-01.js`, `Campus.sim('t1-mjd')`; `K6.mjd` |
| `dayScene(n, o)` | the Earth on its orbit around the Sun from above: one turn of 360° against a far star, the extra turn of about one degree to face the Sun again, the two days 23 h 56 min and 24 h | `sims/topic-02.js`, `dayOrbit()`, `dayScene()`, `Campus.sim('t2-day')` |
| `seasonGlobe(cx, cy, R, lat, lon0, o)` and `orbitInset(...)` | the tilted Earth in June and in December with the axis kept in one direction, Tel Aviv's day arc, the noon Sun height; a small inset of the year's orbit | `sims/topic-02.js`, `seasonGlobe()`, `orbitInset()`, `Campus.sim('t2-seasons')`; `K6.dayLen` |
| `skyScene(o)` | the celestial sphere from the Earth's centre: the celestial equator (blue), the ecliptic (violet) at 23.44°, the Sun moving about a degree a day, the two crossings, the gold arrow to the vernal equinox | `sims/topic-02.js`, `skyView()`, `ecl()`, `skyScene()`, `Campus.sim('t2-ecliptic')` |
| `gmstScene(D, o)` | the Earth from above the north pole, the fixed arrow to the vernal equinox, the Greenwich meridian turning, and the angle θ between them with its readout | `sims/topic-02.js`, `gmstScene()`, `Campus.sim('t2-gmst')`; `K6.gmst` |
| `pageAxes(x, y, s, t, o)` | a point on a page and the axes under it: (4, 3), the axes turned 30° (5.0, 0.6), the origin moved (2, 0); the point never moves | new; `sims/topic-03.js`, `axis2()`, `arc()`, `Campus.sim('t3-origin')` |
| `framesScene(hours, ecef, o)` | the inertial frame and ECEF side by side over hours: the Earth turning inside the fixed axes, Tel Aviv and a geostationary satellite sweeping (0.39 and 3.07 km/s), both frozen in ECEF while the stars turn | `sims/topic-03.js`, `framesScene()`, `Campus.sim('t3-frames')` |
| `lvlhScene(nu, ecc, o)` | the orbital frame riding the orbit: Z to the nadir, X forward, Y across the plane; 90° a quarter lap; on an ellipse Z stays on the nadir and X leaves the velocity | `sims/topic-03.js`, `lvlhScene()`, `Campus.sim('t3-lvlh')` |
| `bodyScene(roll, o)` | the satellite model with its body frame over the dashed orbital frame; a roll of 20° and the sight line landing 183 km right of the track | `sims/topic-03.js`, `bodyScene()`, `Campus.sim('t3-body')`; `K6.offNadir` |
| `frameTable(rows, lit)` | the table of the four frames: name, origin, what stands still in it, its job | new |
| `miniSat(cx, cy, s, R, names, rot)` and `dial(...)` | a small satellite model with three angle dials (roll, pitch, yaw); two models side by side doing the same two turns in the opposite order | `sims/topic-04.js`, `miniSat()`, `dial()`, `Campus.sim('t4-euler')`, `Campus.sim('t4-order')` |
| `oneVec(t, o)` | a Sun sensor and the Sun line: the satellite turns about the line and the sensor's reading does not change; a second vector (the Earth) fixes it | `sims/topic-04.js`, `Campus.sim('t4-onevec')` |
| `sensorRuler(x, y, h, rows, lit)` | the satellite at 500 km over the ground and, per sensor, a bar for its error on the ground on a log scale (19 m, 870 m, 8.7 km) | new; the numbers of `content/topic-04.html` |
| `gyroGraph(x, y, w, h, fix, t)` | the gyro's attitude error growing with time (0.15° an hour) and dropping to zero at each star-tracker fix: once a lap 2.1 km, every five minutes under 130 m | `sims/topic-04.js`, `Campus.sim('t4-gyro')` |
| `wheelScene(cx, cy, s, satA, wheelA)` | the satellite from above with the wheel inside it: the wheel spun up to 3,000 rpm one way, the body turning the other way at 3° a second, the formula card L = I · ω | `sims/topic-04.js`, `wheelScene()`, `Campus.sim('t4-wheel')` |
| `desatGraph(x, y, w, h, t)` | the wheel's speed creeping up under a small steady torque to its limit after 17.5 hours (about 11 laps), then dropped by a magnetorquer or a thruster | `sims/topic-04.js`, `Campus.sim('t4-desat')` |
| `loopRing(items, lit, t)` | the control loop as a ring: sensors, computer, wheels, magnetorquers or thrusters, with a pulse running around it | new |
| `betaSide(cx, cy, R, b, o)` | the orbit seen edge-on with the sunlight at the angle β, the Earth's shadow and the part of the lap inside it | `sims/topic-05.js`, `betaSide()`; `K6.dark` |
| `betaYear(x, y, w, h, orbits, t)` | β over one year for the station (a swing of about 60 days, up to 75°), the 10:30 sun-synchronous orbit (17° to 27°) and the dawn-dusk orbit (58° to 87°), with the no-eclipse line at 69.7° | `sims/topic-05.js`, `Campus.sim('t5-betayear')`; `K6.betaOf` |
| `orbitView(cx, cy, R, b, h, att, mark)` and `powerGraph(...)` | the orbit from above with the Sun on the right, the satellite going around in a chosen attitude, the gold arrow on its panel and the eclipse arc; under it the panel's power around the lap | `sims/topic-05.js`, `orbitView()`, `powerGraph()`, `Campus.sim('t5-alpha')`; `K6.attitude` |
| `cosBeam(x, y, s, a)` | a panel tilting in a beam of parallel rays: the beam it catches narrows as cos α (100 %, 87 %, 71 %, 50 %, 0) | new |
| `shadowScene(cx, gy, s, g, o)` and `gammaGraph(...)` | a building of 10 m and its shadow for a given γ (4 m in June at 10:30, 14.6 m at noon in December); γ through a day at Tel Aviv | `sims/topic-05.js`, `shadowScene()`, `gammaOf()`, `Campus.sim('t5-gamma')` |
| `modeCards(b, lit)` | the four attitude modes at β = 20°: imaging, maximum Sun, minimum drag, cruise, each with a small attitude picture, a gold power bar and a pink drag bar (20.9 / 63.1 / 21.6 / 63.1 % and 100 / 59.8 / 0 / 41.8 %) | `sims/topic-05.js`, `Campus.sim('t5-modes')`; `K6.averages` |
| `cesiumIcon`, `starIcon`, `gyroIcon`, `magnetIcon`, `thrusterPuff`, `buildingIcon`, `pinIcon`, `handIcon` | small glyphs used in several videos | new |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages).
«...» is the Hebrew caption (shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say`
text of the module. Rows `S0`, `T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch06_opening` · סרטון פתיחה: מה השעה, איפה אני ולאן אני מסתכל?

26 rows (21 narrated), 278 Hebrew words and 1,569 characters of `say` without niqqud; about 3:01 in English and 2:28 in Hebrew. 18 vocalized words. Poster: row `b5` at 0.9 (the command card "10:30:00 · tilt the camera 20° right · shoot" over the satellite above the limb, with the three question cards under it: "By which clock?", "Right of what?", "How do you turn in a vacuum?").

Takes (the same in both languages): A: s1, a1, a2, b1, b2, b3, b4, b5; B: c1, c2, c3, c4, c5, c6, c7; C: d1, d2, d3, d4, d5, d6.

Outline in `data/00-meta.json`: The meta outline sends the satellite a command to photograph "this port" and asks what time it is, where it is and where it faces. The chapter's own opening page gives a sharper command, and the video uses it word for word: "at 10:30:00 tilt the camera 20° right and shoot" (content/opening.html). Its three hidden questions are the chapter's (by which clock, right of what, how do you turn in a vacuum), and they come back in t5 and in the chapter summary. Suggested outline: "תחנת קרקע שולחת ללוויין צילום פקודה: בשעה 10:30:00 הטה את המצלמה 20 מעלות ימינה וצלם. בפקודה מסתתרות שלוש שאלות: לפי איזה שעון, ימינה ביחס למה, ואיך מסתובבים בריק. מפת חמשת הנושאים, ומה תדעו לעשות בסוף הפרק."

**S · Title**

- `S0` (silent, 1.2 s). Dark frame. The Earth's limb along the bottom (a wide arc, `C.panel` fill, thin `C.muted` atmosphere line). Kicker in reading order: 'Chapter 6 · Time, reference frames and attitude' / 'פרק 6 · זמן, מערכות צירים והכוונת הלוויין'.

**A · The command**

- `s1` (hold 0.3 s) «תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה 10:30:00 הטה את המצלמה 20 מעלות ימינה, וצלם.»
  - EN: "A ground station sends an imaging satellite a short command: at ten thirty and zero seconds, tilt the camera twenty degrees right, and shoot."
  - A ground-station dish (iconChip with a dish glyph) on the limb, the imaging satellite (`C.you`, with a camera and two panels) above it. **@פקודה / command:** a command card flies up from the dish and opens over the satellite, in reading order: '10:30:00'. **@הטה / tilt:** the second line types in: 'tilt the camera 20° right' / 'הטה את המצלמה 20 מעלות ימינה'. **@וצלם / shoot:** the third line: 'shoot' / 'צלם', and a small shutter flash on the camera.
- `a1` «הלוויין טס בגובה 500 ק״מ, בכמעט 8 ק״מ בשנייה, ואין איתו אף אחד. את הפקודה הוא צריך לבצע לבד.»
  - EN: "The satellite is five hundred kilometers up, flying at almost eight kilometers a second, with nobody on board. It must carry out the command alone."
  - The satellite moves left to right along an orbit arc over the limb. **@חמש / five:** readout('Altitude' / 'גובה', '500 km' / '500 ק״מ') with a thin altitude bracket. **@שמונה / eight:** readout('Speed' / 'מהירות', 'almost 8 km/s' / 'כמעט 8 ק״מ בשנייה'). **@לבד / alone:** a small empty-seat glyph struck through beside the satellite, and the chip 'alone' / 'לבד'.
- `a2` (hold 0.4 s) «זה נשמע פשוט. אבל בתוך הפקודה הזאת מסתתרות שלוש שאלות.»
  - EN: "It sounds simple. But three questions hide inside this command."
  - The command card stays in the upper part of the frame. **@שלוש / three:** three gold question marks (`qMark`) pop out of the card, one under each line: the time, 'right', the turn.

**B · Three hidden questions**

- `T1` (silent, 0.6 s). The card shrinks to the reading-order start of the frame and stays as a small tab for the rest of section B.
- `b1` «השאלה הראשונה: 10:30:00 לפי איזה שעון?»
  - EN: "The first question: ten thirty and zero seconds, by which clock?"
  - Question card 1 in the middle: a clock dial (clockChip) showing 10:30:00. **@שעון / clock:** the dial gets a question mark and four small dials appear behind it, each a few seconds apart, labelled only with '?'.
- `b2` «שעון שטועה בשנייה אחת מזיז את התמונה 7 ק״מ. המטרה כבר לא בתמונה.»
  - EN: "A clock one second off moves the picture seven kilometers. The target is out of the frame."
  - A ground strip seen from above: the ground track (`C.b` dashed), the target (a small block of streets) and the camera footprint (`C.you` square) on it. **@בשנייה / second:** a one-second chip '1 s' / 'שנייה אחת' in `C.d`. **@שבעה / seven:** the footprint slides 7 km along the track, a bracket '7 km' / '7 ק״מ' between the old and new footprints. **@המטרה / target:** the target is outside the footprint; the target outline flashes `C.d`.
- `b3` «השאלה השנייה: ימינה ביחס למה? בחלל אין רצפה, אין צפון ואין אופק.»
  - EN: "The second question: right relative to what? In space there is no floor, no north and no horizon."
  - Question card 2: the satellite alone in black space with a dashed arrow 'right?' / 'ימינה?'. **@ימינה / right:** the arrow wobbles between three directions. **@רצפה / floor:** a floor line appears under the satellite and is struck through. **@צפון / north:** a north arrow, struck through. **@אופק / horizon:** a horizon line, struck through.
- `b4` «ימינה צריך להיות מוגדר לפי משהו שגם הלוויין וגם המתכננים מסכימים עליו.»
  - EN: "Right must be defined by something both the satellite and the planners agree on."
  - Two small figures: the satellite and a planner's desk glyph at the ground station, joined by a dashed line. **@מסכימים / agree:** one shared set of axes appears between them, drawn once and copied to both ends (a hint of topic 3).
- `b5` (hold 0.4 s) «והשאלה השלישית: איך בכלל מסתובבים בריק, כשאין במה להיאחז ואין במה לדחוף?»
  - EN: "And the third: how do you turn at all in a vacuum, with nothing to hold and nothing to push against?"
  - Question card 3: the satellite with an open hand glyph reaching out into empty space. **@מסתובבים / turn:** the satellite turns slightly and a question mark spins. **@לדחוף / push:** the hand pushes and finds nothing (a small empty dashed circle where a wall would be). The three question cards now stand in a row in reading order: 'By which clock?' / 'לפי איזה שעון?', 'Right of what?' / 'ימינה ביחס למה?', 'How do you turn?' / 'איך מסתובבים?'. Poster frame.

**C · The map of the chapter**

- `T2` (silent, 0.6 s). Cross-fade to the satellite as a small dot on an orbit ring around the Earth (chapter 1 style).
- `c1` «בפרקים הקודמים הלוויין היה נקודה שנעה במסלול. בפרק הזה הוא מפסיק להיות נקודה.»
  - EN: "Until now the satellite was a point moving along an orbit. In this chapter it stops being a point."
  - **@נקודה / point:** the dot runs on the ring with a label 'a point' / 'נקודה'. **@מפסיק / stops:** the dot grows into the full satellite body (camera, panels, a small body frame) and the label is struck through.
- `c2` «נבנה לו שעון. נבנה מערכות צירים, שלפיהן מודדים מקום וכיוון. ונראה איך הוא מודד לאן הוא פונה, ואיך הוא משנה את זה.»
  - EN: "We will build it a clock, and sets of axes for measuring place and direction. And we will see how it measures where it points, and how it changes that."
  - Three glyphs come in reading order beside the satellite: **@שעון / clock:** a clock (clockChip), **@צירים / axes:** a set of three axes X, Y, Z in the chapter colours (orange, green, blue), **@פונה / points:** an attitude arrow out of the camera that swings once.
- `c3` «בנושא הראשון: איזה שעון קובע מה השעה, כשכדור הארץ עצמו לא מדייק?»
  - EN: "Topic one: which clock sets the time, when the Earth itself is not exact?"
  - Five topic cards slide in from the reading-order start, each with a number and a small picture; the current one is lit. **@שעון / clock:** card 1 lights: three small dials 'UT1 · TAI · UTC'. **@הארץ / Earth:** a tiny Earth with a wobbling dial beside it.
- `c4` «בנושא השני: ביחס למה כדור הארץ מסתובב, ואיפה יש בשמיים כיוון שלא זז?»
  - EN: "Topic two: what does the Earth turn relative to, and where in the sky is a direction that does not move?"
  - **@מסתובב / turn:** card 2 lights: the Earth turning with a short extra arc ('4 min' / '4 דק׳'). **@כיוון / direction:** a gold arrow from the Earth to a star, labelled 'a fixed direction' / 'כיוון קבוע'.
- `c5` «בנושא השלישי: איפה הלוויין? תלוי ביחס למה מודדים. נכיר ארבע מערכות צירים.»
  - EN: "Topic three: where is the satellite? That depends on what you measure from. We will meet four sets of axes."
  - **@איפה / where:** card 3 lights: a question mark over a satellite. **@ארבע / four:** four small frames side by side (two at the Earth's centre, two on the satellite).
- `c6` «בנושא הרביעי: איך הלוויין יודע לאן הוא פונה, ואיך הוא מסתובב בלי להיאחז בדבר?»
  - EN: "Topic four: how does the satellite know where it points, and how does it turn with nothing to hold?"
  - **@יודע / know:** card 4 lights: the satellite with a star-tracker sight line. **@מסתובב / turn:** a reaction wheel glyph spinning inside it and the body turning the other way.
- `c7` (hold 0.4 s) «ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הפאנלים ועל המטרה?»
  - EN: "And topic five: where does the Sun shine from, on the orbit, the panels and the target?"
  - Card 5 lights: the Sun and three short arcs: **@המסלול / orbit:** one on an edge-on orbit, **@הפאנלים / panels:** one on a panel, **@המטרה / target:** one on a target on the ground. All five cards stay, slightly dimmed.

**D · What you will be able to do; into topic 1**

- `T3` (silent, 0.6 s). The cards fade; a column of skill chips appears.
- `d1` «בסוף הפרק תדעו להמיר שעה משעון לשעון, ולכתוב רגע אחד כמספר אחד.»
  - EN: "By the end you will convert a time from one clock to another, and write one moment as a single number."
  - Skill chip 1: **@להמיר / convert:** a time converting from one dial to another ('10:30 Israel' / '10:30 ישראל' becomes '08:30 UTC'). **@כמספר / number:** the moment becomes one number in a box: 'MJD 61,746.3542'.
- `d2` «תדעו לבחור מערכת צירים לכל עבודה, ולתאר הכוון בשלוש זוויות: גלגול, עלרוד וסבסוב.»
  - EN: "You will choose axes for each job, and describe an attitude with three angles: roll, pitch and yaw."
  - Skill chip 2: **@צירים / axes:** three small frames, one ticked. **@גלגול / roll:** a satellite model rocking about X: 'roll' / 'גלגול'. **@עלרוד / pitch:** about Y: 'pitch' / 'עלרוד'. **@וסבסוב / yaw:** about Z: 'yaw' / 'סבסוב'.
- `d3` «ותדעו לומר, לפי שלוש זוויות שמש, אם יש ללוויין חשמל ואם המטרה מוארת.»
  - EN: "And from three Sun angles you will tell whether the satellite has power and whether the target is lit."
  - Skill chip 3: **@שמש / Sun:** the Sun with three arcs. **@חשמל / power:** a battery icon filling. **@מוארת / lit:** a target in light with a short shadow.
- `d4` «הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עקבת הקרקע והליקוי, והמסלול ההליוסינכרוני.»
  - EN: "The chapter rests on what you know: speed and period, the orbital plane, the ground track and the eclipse, and the sun-synchronous orbit."
  - A strip of four small cards from earlier chapters along the bottom of the frame, in reading order: **@מהירות / speed:** 'speed and period' / 'מהירות וזמן מחזור'; **@מישור / plane:** 'the orbit plane' / 'מישור המסלול'; **@עקבת / track:** 'ground track and eclipse' / 'עקבת קרקע וליקוי'; **@ההליוסינכרוני / sun-synchronous:** 'sun-synchronous orbit' / 'מסלול הליוסינכרוני'.
- `d5` «בסוף נחזור לפקודה הזאת, ותכתבו לה תיק פקודה: מתי בדיוק, לפי אילו צירים, ואיזה סיבוב.»
  - EN: "At the end we return to this command, and you will write its command file: when exactly, in which axes, and which rotation."
  - **@לפקודה / command:** the command card returns to the middle, and an empty command file opens under it with three lines. **@מתי / when:** line 1 'When exactly?' / 'מתי בדיוק?'. **@צירים / axes:** line 2 'In which axes?' / 'לפי אילו צירים?'. **@סיבוב / rotation:** line 3 'Which rotation?' / 'איזה סיבוב?'.
- `d6` (hold 0.6 s) «מתחילים בשאלה הראשונה. מה השעה?»
  - EN: "We start with the first question. What time is it?"
  - Everything fades except the clock dial of question 1. **@השעה / time:** the dial grows; the title 'What time is it?' / 'מה השעה?' in `F.DISP(64)`; small kicker 'Topic 1' / 'נושא 1'.
- `END` (silent, 0.8 s). Hold on the dial and the title; fade.

### `ch06_t1` · סיכום נושא 1: סקאלות זמן ופורמטי זמן

36 rows (30 narrated), 520 Hebrew words and 2,744 characters of `say` without niqqud; about 4:33 in English and 4:28 in Hebrew. 56 vocalized words. Poster: row `b5` at 0.9 (three clock dials side by side (UT1 the Earth, TAI the atom, UTC the compromise) over the staircase of leap seconds climbing to the 37-second gap, with the flat end of the staircase at 20 May 2027).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, b6, b7; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5, d6; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The video follows the meta outline and adds what the topic text opens with: why a clock error is a position error (7 m for every millisecond), and the difference between a time scale and a time format, which the GPS week rollover then shows. Suggested outline: "שגיאת שעון היא שגיאת מקום: 7 מטרים לכל אלפית שנייה. שלושה שעונים: כדור הארץ (UT1), האטום (TAI) והפשרה (UTC), המדרגות של השניות המעוברות עד 37 והעצירה שלהן ב-20 במאי 2027. זמן GPS שמקדים את UTC ב-18 שניות, ו-MJD כמספר אחד לכל רגע, עם דוגמה."

**S · Title**

- `S0` (silent, 1.0 s). Kicker 'Chapter 6 · Topic 1 · Summary' / 'פרק 6 · נושא 1 · סיכום' and the title 'Time scales and time formats' / 'סקאלות זמן ופורמטי זמן' (ch01 kit: topicTitle).
- `s1` (hold 0.3 s) «הנושא הראשון, בקיצור: איזה שעון קובע מה השעה, כשכדור הארץ עצמו לא מדייק?»
  - EN: "Topic one, in short: which clock sets the time, when the Earth itself is not exact?"
  - The question under the title: 'Which clock sets the time?' / 'איזה שעון קובע מה השעה?'. **@שעון / clock:** a single clock dial appears beside it. **@הארץ / Earth:** a small Earth beside the dial wobbles, its own hand drifting.

**A · Scale and format; the Earth's clock (UT1)**

- `a1` «לוויין הצילום שלנו עובר 7 ק״מ על הקרקע בכל שנייה. לכן שגיאת שעון היא שגיאת מקום: אלפית שנייה היא 7 מטרים.»
  - EN: "Our imaging satellite covers seven kilometers of ground every second. So a clock error is a position error: one millisecond is seven meters."
  - The ground strip of the opening (track, footprint, target). **@שבעה / seven:** the footprint slides along the track, readout '7 km every second' / '7 ק״מ בכל שנייה'. **@שגיאת / error:** chip 'clock error = position error' / 'שגיאת שעון = שגיאת מקום' in `C.d`. **@אלפית / millisecond:** a stopwatch at '1 ms' / 'אלפית שנייה' and a short bar '7 m' / '7 מטרים'.
- `a2` «סקאלת זמן קובעת איך מודדים: כמה ארוכה שנייה, ומאיזה רגע סופרים. פורמט זמן קובע רק איך מציגים את הרגע.»
  - EN: "A time scale sets how we measure: how long a second is, and from when we count. A time format only sets how we display it."
  - Two cards in reading order. **@סקאלת / scale:** card 'Time scale' / 'סקאלת זמן': a ruler. **@שנייה / second:** the ruler's unit tick is marked 'one second' / 'שנייה אחת'. **@סופרים / count:** its zero mark gets a flag 'start of the count' / 'מאיזה רגע סופרים'. **@פורמט / format:** card 'Format' / 'פורמט': the same moment written twice, as a date and time and as one number.
- `a3` «השעון הראשון, UT1, הוא כדור הארץ עצמו: יממה אחת, שמחולקת ל-86,400 שניות.»
  - EN: "The first clock, UT1, is the Earth itself: one day, divided into eighty-six thousand four hundred seconds."
  - Dial 1 at the reading-order start: the Earth as a clock face. **@יו / UT1:** label 'UT1'. **@יממה / day:** the Earth turns once, the dial hand sweeps a full day. **@שניות / seconds:** readout '86,400 s' / '86,400 שניות'.
- `a4` «אבל כדור הארץ שעון איטי. במאה העשרים היממה הייתה ארוכה מזה באלפית שנייה עד שתיים, ובפחות משנתיים זה מצטבר לשנייה שלמה.»
  - EN: "But the Earth runs slow. In the twentieth century the day was one to two milliseconds too long, and in under two years that adds up to a whole second."
  - Beside the dial, a strip of days. **@איטי / slow:** the Earth dial runs slightly behind an ideal dial. **@באלפית / milliseconds:** each day gets a sliver '1 to 2 ms' / 'אלפית עד שתיים'. **@לשנייה / second:** the slivers stack up into one whole second, chip 'under 2 years' / 'פחות משנתיים'.
- `a5` (hold 0.4 s) «זה לא שעון שהולך ומאט. זה שעון שכבר איטי, ולכן הוא צובר פיגור בכל יום.»
  - EN: "It is not a clock that keeps slowing down. It is a clock that is already slow, so it falls behind every day."
  - A small graph: delay against days. **@לא / not:** a curve bending ever steeper (slowing down more and more) is drawn, then struck through. **@שכבר / already:** a straight sloped line: 'already slow' / 'כבר איטי'. **@פיגור / behind:** the line's height grows day by day: 'falls behind' / 'צובר פיגור'.

**B · The atomic clock (TAI) and the compromise (UTC)**

- `T1` (silent, 0.6 s). Dial 2 joins the row.
- `b1` «השעון השני, TAI, הוא הזמן האטומי: שנייה היא יותר מ-9 מיליארד מחזורים של קרינת צסיום, תמיד.»
  - EN: "The second clock, TAI, is atomic time: a second is over nine billion cycles of cesium radiation, always."
  - **@טי / TAI:** dial 2, 'TAI', with a cesium atom glyph. **@מתשעה / nine:** a fast wave under it, '9,192,631,770 cycles = 1 s' / '9,192,631,770 מחזורים = שנייה'. **@תמיד / always:** the wave keeps an even beat ('always' / 'תמיד').
- `b2` «הוא אדיש לכדור הארץ, ולכן מתרחק ממנו לאט: כבר 37 שניות.»
  - EN: "It ignores the Earth, so it slowly drifts away from it: thirty-seven seconds so far."
  - A graph: time against years, the Earth's line and the TAI line. **@מתרחק / drifts:** the lines pull apart. **@שלושים / thirty-seven:** the gap reaches '37 s' / '37 שניות' (gold bracket).
- `b3` «השלישי, UTC, הוא הזמן שהעולם חי לפיו. זו פשרה: השנייה שלו אטומית.»
  - EN: "The third, UTC, is the time the world lives by. It is a compromise: its second is atomic."
  - **@יו / UTC:** dial 3, 'UTC', between the two lines. **@פשרה / compromise:** chip 'compromise' / 'פשרה'. **@אטומית / atomic:** its ticks copy the TAI ticks: 'atomic second' / 'שנייה אטומית'.
- `b4` «ומדי פעם מוסיפים לו שנייה מעוברת, כדי שלא יתרחק מכדור הארץ ביותר מ-0.9 שניות.»
  - EN: "And now and then a leap second is added, so that it never strays more than zero point nine seconds from the Earth."
  - UTC becomes a staircase along the TAI slope. **@מעוברת / leap:** at each step a gold '+1 s' and the clock '23:59:60'. **@תשע / nine:** a band '0.9 s' / '0.9 שניות' around the Earth's line: every step comes before the staircase leaves the band.
- `b5` «עד היום נוספו 27 שניות מעוברות. עם 10 השניות של ההתחלה, UTC מפגר אחרי הזמן האטומי ב-37 שניות.»
  - EN: "Twenty-seven leap seconds were added so far. With the ten seconds it started with, UTC is thirty-seven seconds behind atomic time."
  - The staircase as in the chapter's simulation (t1-leap). **@עשרים / Twenty-seven:** counter of steps runs to '27'. **@עשר / ten:** the first riser at 1972 labelled '10 s at the start' / '10 שניות בהתחלה'. **@בשלושים / thirty-seven:** the total gap: '37 s' / '37 שניות'. Poster frame.
- `b6` «אבל דקה של 61 שניות מפילה תוכנות. לכן הוחלט: מ-20 במאי 2027 אין עוד שניות מעוברות.»
  - EN: "But a minute of sixty-one seconds crashes software. So it was decided: from May twentieth, twenty twenty-seven, no more leap seconds."
  - **@שישים / sixty-one:** a minute counter shows ':60' and a software window glyph cracks (`C.d`). **@במאי / May:** a calendar chip '20 May 2027' / '20 במאי 2027'. **@אין / no:** the staircase goes flat after that date, chip 'no more leap seconds' / 'אין עוד שניות מעוברות'.
- `b7` (hold 0.4 s) «ו-UTC איננו השעון של לונדון. הוא שעון אטומי, שהוזז בשניות שלמות.»
  - EN: "And UTC is not London's clock. It is an atomic clock, shifted by whole seconds."
  - **@לונדון / London's:** a Big Ben-like clock-tower silhouette labelled 'London' / 'לונדון', struck through. **@אטומי / atomic:** the UTC dial with the atom glyph. **@שלמות / whole:** the staircase's risers marked 'whole seconds' / 'שניות שלמות'.

**C · GPS time**

- `T2` (silent, 0.6 s). Dial 4 joins the row.
- `c1` «ללוויינים יש שעון רביעי: זמן GPS. גם הוא אטומי, והוא רציף: לא היו בו שניות מעוברות אף פעם.»
  - EN: "Satellites have a fourth clock: GPS time. It is atomic too, and continuous: it never had a leap second."
  - **@ג׳י / GPS:** dial 4, 'GPS', with a satellite glyph. **@רציף / continuous:** on the graph its line is straight and continuous, chip 'no leap seconds' / 'בלי שניות מעוברות'.
- `c2` «הוא הופעל ב-1980, ומאז הוא מפגר אחרי הזמן האטומי ב-19 שניות בדיוק.»
  - EN: "It was started in nineteen eighty, and ever since it is exactly nineteen seconds behind atomic time."
  - **@ושמונים / eighty:** a calendar chip '6 January 1980' / '6 בינואר 1980' at its start. **@בתשע / nineteen:** a fixed bracket between TAI and GPS: '19 s' / '19 שניות'.
- `c3` «מחסרים: 37 פחות 19. זמן GPS מקדים את UTC ב-18 שניות.»
  - EN: "Subtract: thirty-seven minus nineteen. GPS time is eighteen seconds ahead of UTC."
  - A subtraction on a bar, in reading order: **@שלושים / thirty-seven:** '37' (the TAI-UTC gap) minus '19'. **@בשמונה / eighteen:** the result '18 s' / '18 שניות': GPS ahead of UTC, a gold bracket between the two lines.
- `c4` (hold 0.4 s) «לוויין ששוכח אותן מצלם 127 ק״מ מהמטרה.»
  - EN: "A satellite that forgets them shoots a hundred twenty-seven kilometers from the target."
  - The ground strip again. **@ששוכח / forgets:** the footprint slides 18 s worth along the track (sped up). **@מאה / hundred:** bracket '127 km' / '127 ק״מ' between the target and the footprint, in `C.d`.
- `c5` «בשידור, למספר השבוע יש רק 10 סיביות, ולכן הוא מתאפס כל 1,024 שבועות: כמעט 20 שנים.»
  - EN: "In the broadcast, the week number has only ten bits, so it resets every one thousand twenty-four weeks: almost twenty years."
  - A ten-bit counter (ten small cells) for the week number. **@עשר / ten:** the cells count up in binary. **@מתאפס / resets:** at '1,023' all cells are lit; the next week they all go dark: 'rollover' / 'גלישה'. **@עשרים / twenty:** chip '1,024 weeks, almost 20 years' / '1,024 שבועות, כמעט 20 שנים'.
- `c6` (hold 0.4 s) «זה קרה כבר פעמיים, ויקרה שוב ב-2038. הסקאלה תקינה. התקלה כולה בפורמט.»
  - EN: "It happened twice, and will happen again in twenty thirty-eight. The scale is fine. The fault is all in the format."
  - A timeline with three rollover marks. **@פעמיים / twice:** '1999' and '2019' in `C.d`. **@שוב / again:** '2038' dashed. **@הסקאלה / scale:** a check mark on a 'scale' / 'סקאלה' chip. **@בפורמט / format:** a cross on a 'format' / 'פורמט' chip.

**D · Time formats: local time, JD and MJD**

- `T3` (silent, 0.6 s). The dials shrink to a strip at the top; a world strip appears.
- `d1` «ועכשיו הפורמטים. זמן מקומי הוא UTC ועוד היסט של שעות שלמות: בישראל שעתיים בחורף, שלוש בקיץ.»
  - EN: "Now the formats. Local time is UTC plus a whole number of hours: in Israel two in winter, three in summer."
  - **@מקומי / Local:** a world strip with a UTC line and the local-time band of Israel. **@שעתיים / two:** winter chip 'UTC + 2'. **@שלוש / three:** summer chip 'UTC + 3'.
- `d2` «למחשב נוח מספר אחד שרץ קדימה. התאריך היוליאני, JD, סופר ימים, כולל שבר של יום.»
  - EN: "A computer prefers one number that runs forward. The Julian date, JD, counts days, with a fraction of a day."
  - A number line of days. **@מספר / number:** a big running number appears on it. **@היוליאני / Julian:** label 'JD, the Julian date' / 'JD, התאריך היוליאני'. **@שבר / fraction:** its digits after the point light: 'fraction of a day' / 'שבר של יום'.
- `d3` «ה-MJD הוא התאריך היוליאני פחות 2,400,000.5: מספר קצר יותר, שמתחלף בחצות.»
  - EN: "MJD is the Julian date minus two million four hundred thousand, point five: a shorter number, that changes at midnight."
  - The formula chip, in Latin in both versions: 'MJD = JD − 2,400,000.5'. **@ג׳יי / MJD:** the label 'MJD'. **@פחות / minus:** the subtraction lights. **@קצר / shorter:** the number gets shorter on screen. **@בחצות / midnight:** the day boundary moves from noon to midnight (a small Sun to a small Moon).
- `d4` «דוגמה: 10 בינואר 2000 בתשע בבוקר. בחצות של אותו יום המספר הוא 51,553.»
  - EN: "An example: January tenth, two thousand, at nine in the morning. At midnight that day the number is fifty-one thousand, five hundred fifty-three."
  - Worked example card. **@בינואר / January:** 'January 10, 2000, 09:00' / '10 בינואר 2000, 09:00'. **@בחצות / midnight:** a midnight tick on the day line. **@חמישים / fifty-one:** the number '51,553'.
- `d5` «תשע שעות הן 9 חלקי 24, כלומר 0.375 של יממה. את השבר הזה כותבים אחרי הנקודה.»
  - EN: "Nine hours are nine over twenty-four, that is zero point three seven five of a day. That fraction goes after the point."
  - **@תשע / Nine:** a clock face shaded 9 of 24 hours. **@אפס / zero:** '9 / 24 = 0.375'. **@אחרי / after:** the fraction slides after the point: '51,553.375'.
- `d6` (hold 0.4 s) «ובספר הקורס התשובה היא 8.875. זה מספר הימים מאז J2000, צהרי 1 בינואר 2000, ולא ה-MJD.»
  - EN: "In the course book the answer is eight point eight seven five. That is the number of days since J2000, noon on January first, two thousand, not the MJD."
  - A note card with the course book glyph (bookIcon). **@שמונה / eight:** '8.875' in `C.d`. **@ג׳יי / J2000:** a second number line from 'J2000 = January 1, 2000, 12:00' / 'J2000 = 1 בינואר 2000, 12:00' to the example: 8.875 days. **@ולא / not:** the label 'not MJD' / 'לא MJD'.

**E · Three takeaways; next topic**

- `T4` (silent, 0.6 s). Everything clears; the takeaways frame (ch01 kit: takeaways).
- `e1` «שלושה דברים לקחת מהנושא. אחד: UT1 צמוד לכדור הארץ, TAI אטומי, ו-UTC הוא שעון אטומי שהוזז ב-37 שניות.»
  - EN: "Three things to take from this topic. One: UT1 follows the Earth, TAI is atomic, and UTC is an atomic clock shifted by thirty-seven seconds."
  - **@אחד / One:** item 1 with the three dials. **@טי / TAI:** the TAI dial lights. **@ויו / UTC:** the UTC dial with '37 s' / '37 שניות'.
- `e2` «שניים: זמן GPS רציף, ומקדים את UTC ב-18 שניות.»
  - EN: "Two: GPS time is continuous, and eighteen seconds ahead of UTC."
  - **@שניים / Two:** item 2 with the GPS dial. **@בשמונה / eighteen:** chip '+18 s'.
- `e3` (hold 0.4 s) «שלושה: סקאלה קובעת איך מודדים, ופורמט רק איך מציגים. MJD הוא מספר רץ של ימים, מאז 1858.»
  - EN: "Three: a scale sets how we measure, a format only how we display. MJD is a running count of days, since eighteen fifty-eight."
  - **@שלושה / Three:** item 3: the scale and format cards. **@ופורמט / format:** the format card lights. **@ג׳יי / MJD:** 'MJD' with a running number and '1858'.
- `e4` «יש לנו שעון מוסכם. אבל סיבוב נמדד תמיד ביחס למשהו: לשמש, או לכוכבים?»
  - EN: "We have an agreed clock. But rotation is always measured relative to something: the Sun, or the stars?"
  - **@שעון / clock:** a single dial (agreed clock) at the reading-order start. **@לשמש / Sun:** the Earth turning with a small Sun at the side. **@לכוכבים / stars:** a distant star at the other side.
- `e5` (hold 0.6 s) «בנושא הבא: שתי התשובות שונות בארבע דקות, ובהבדל הזה מסתתר כיוון קבוע בשמיים.»
  - EN: "Next topic: the two answers differ by four minutes, and in that difference hides a fixed direction in the sky."
  - **@בארבע / four:** the two turns side by side with a gap '4 minutes' / '4 דקות'. **@כיוון / direction:** a gold arrow to the stars and the next-topic card 'Next topic: the Earth's rotation and a fixed direction' / 'בנושא הבא: סיבוב כדור הארץ וכיוון קבוע' (ch01 kit: nextUp).
- `END` (silent, 0.8 s). Hold; fade.

### `ch06_t2` · סיכום נושא 2: סיבוב כדור הארץ, עונות השנה ונקודת האביב

32 rows (26 narrated), 467 Hebrew words and 2,579 characters of `say` without niqqud; about 4:42 in English and 4:01 in Hebrew. 36 vocalized words. Poster: row `c4` at 0.9 (the celestial sphere with the equator (blue) and the ecliptic (violet) tilted 23.44° to it, the Sun on the ecliptic at the March crossing, and the gold arrow from the Earth's centre to the vernal equinox labelled "a direction, not a point").

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d4, d5, d6; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The video follows the meta outline and ends with sidereal time, the topic's last section, with the chapter's worked example (7 December 2027, 10:30 UTC, 233.5°). Suggested outline: "כדור הארץ מסתובב 360 מעלות ועדיין לא צהריים: ארבע הדקות של היממה השמשית. הציר הנטוי שיוצר את העונות, המילקה שחוצה את המשווה, החץ אל נקודת האביב, והזמן הכוכבי: הזווית מנקודת האביב אל גריניץ׳."

**S · Title**

- `S0` (silent, 1.0 s). Kicker 'Chapter 6 · Topic 2 · Summary' / 'פרק 6 · נושא 2 · סיכום' and the title 'The Earth's rotation, the seasons and the vernal equinox' / 'סיבוב כדור הארץ, עונות השנה ונקודת האביב'.
- `s1` (hold 0.3 s) «הנושא השני, בקיצור: ביחס למה כדור הארץ מסתובב, ואיפה יש בשמיים כיוון שלא זז?»
  - EN: "Topic two, in short: what does the Earth turn relative to, and where in the sky is a direction that does not move?"
  - The question under the title. **@מסתובב / turn:** a small Earth turning. **@כיוון / direction:** a gold arrow out to the stars with a question mark.

**A · Solar day and sidereal day**

- `a1` «כדור הארץ מסתובב סיבוב שלם, 360 מעלות, והצופה שוב מול אותו כוכב רחוק. אבל עדיין לא צהריים.»
  - EN: "The Earth makes one full turn, three hundred sixty degrees, and the observer faces the same distant star again. But it is not noon yet."
  - The view from above the north pole (the chapter's t2-day scene): the Sun in the middle, the Earth on its orbit, an observer dot on the Earth, a distant star off the frame edge (a dashed line to it). **@סיבוב / turn:** the Earth turns once, an arc '360°' traced. **@כוכב / star:** the observer faces the star again (the dashed line lights). **@צהריים / noon:** the Sun is not overhead yet: chip 'not noon yet' / 'עדיין לא צהריים'.
- `a2` «בינתיים הוא התקדם כמעט מעלה אחת סביב השמש. כדי לחזור אל מתחת לשמש צריך להסתובב עוד כמעלה, וזה לוקח כמעט ארבע דקות.»
  - EN: "Meanwhile it moved almost one degree around the Sun. To get back under the Sun it must turn about one degree more, and that takes almost four minutes."
  - **@מעלה / degree:** the Earth's step along its orbit shown as a small arc around the Sun: 'almost 1°' / 'כמעט מעלה'. **@עוד / more:** the Earth turns the extra degree until the observer is under the Sun. **@ארבע / four:** a stopwatch runs to 'almost 4 min' / 'כמעט 4 דק׳'.
- `a3` «מכאן שתי יממות. יממה כוכבית, ביחס לכוכבים: 23 שעות ו-56 דקות. יממה שמשית, מצהריים עד צהריים: 24 שעות.»
  - EN: "So there are two days. A sidereal day, relative to the stars: twenty-three hours fifty-six minutes. A solar day, noon to noon: twenty-four hours."
  - Two clock chips in reading order: **@כוכבית / sidereal:** 'sidereal day 23 h 56 min' / 'יממה כוכבית 23:56' with a star glyph; **@שמשית / solar:** 'solar day 24 h' / 'יממה שמשית 24 שעות' with a Sun glyph.
- `a4` (hold 0.4 s) «ארבע הדקות מצטברות: בשנה אחת כדור הארץ מסתובב 366 פעמים, אבל השמש זורחת רק 365 פעמים.»
  - EN: "The four minutes add up: in one year the Earth turns three hundred sixty-six times, but the Sun rises only three hundred sixty-five times."
  - A year counter around the orbit. **@בשנה / year:** the Earth runs around the Sun once (sped up). **@ושש / sixty-six:** counter of turns '366'. **@וחמש / sixty-five:** counter of sunrises '365'.

**B · The tilt of the axis and the seasons**

- `T1` (silent, 0.6 s). Cross-fade to the Earth's orbit seen at a slant with four positions of the Earth (the chapter's t2-seasons inset).
- `b1` «ציר הסיבוב נוטה ב-23.44 מעלות מהאנך למישור המסלול סביב השמש, ושומר על הכיוון שלו במרחב כל השנה.»
  - EN: "The rotation axis is tilted twenty-three point four four degrees from the perpendicular to the orbit plane, and keeps its direction in space all year."
  - **@נוטה / tilted:** the Earth's axis drawn tilted, arc '23.44°'. **@מהאנך / perpendicular:** the perpendicular to the orbit plane drawn dashed; the arc is between it and the axis. **@ושומר / keeps:** at all four positions the axis stays parallel to itself (four copies light in turn).
- `b2` «ביוני הצפון מוטה אל השמש: בתל אביב היום נמשך 14 שעות, והשמש מגיעה בצהריים לגובה 81 מעלות.»
  - EN: "In June the north leans toward the Sun: in Tel Aviv the day lasts fourteen hours, and the noon Sun climbs to eighty-one degrees."
  - **@ביוני / June:** the June position: the north half leans toward the Sun. A Tel Aviv chip: **@ארבע / fourteen:** 'day: 14 hours' / 'יום: 14 שעות'; **@שמונים / eighty-one:** 'noon Sun: 81°' / 'שמש בצהריים: 81 מעלות' with a tall Sun arc over a ground line.
- `b3` «בדצמבר הצפון מוטה ממנה: היום נמשך פחות מ-10 שעות, והשמש מגיעה רק ל-34.5 מעלות.»
  - EN: "In December the north leans away: the day lasts under ten hours, and the Sun reaches only thirty-four and a half degrees."
  - **@בדצמבר / December:** the December position: the north leans away. Chip: **@מעשר / ten:** 'day: under 10 hours' / 'יום: פחות מ-10 שעות'; **@לשלושים / thirty-four:** 'noon Sun: 34.5°' with a low Sun arc.
- `b4` «והמרחק מהשמש? דווקא בינואר כדור הארץ הכי קרוב אליה, ובישראל חורף. העונות נובעות מהנטייה, לא מהמרחק.»
  - EN: "And the distance from the Sun? The Earth is closest in January, when Israel has winter. The seasons come from the tilt, not the distance."
  - **@והמרחק / distance:** a distance scale beside the orbit (exaggerated ellipse, tag 'exaggerated' / 'מוגזם'). **@בינואר / January:** the closest point marked 'January' / 'ינואר' with a snow glyph over Israel. **@מהנטייה / tilt:** chip 'the tilt, not the distance' / 'הנטייה, לא המרחק'; the distance chip struck through.
- `b5` (hold 0.4 s) «שימו לב: הנטייה לא נמדדת ביחס לקו המשווה, כמו שכתוב בספר הקורס. הציר תמיד ניצב למשווה.»
  - EN: "Note: the tilt is not measured from the equator, as the course book says. The axis is always perpendicular to the equator."
  - A course book card (bookIcon): 'tilt measured from the equator' / 'נטייה ביחס לקו המשווה'. **@המשווה / equator:** the equator drawn on the Earth; the card struck through. **@ניצב / perpendicular:** a right-angle mark between the axis and the equator.

**C · The ecliptic and the vernal equinox**

- `T2` (silent, 0.6 s). Cross-fade to the sky as a sphere seen from outside (the chapter's t2-ecliptic scene), the Earth small at its centre.
- `c1` «מכדור הארץ נראה שהשמש היא שנעה: כמעלה ביום על רקע הכוכבים. המסלול שהיא מציירת בשמיים הוא מישור המילקה.»
  - EN: "Seen from the Earth, it is the Sun that moves: about a degree a day against the stars. The path it draws in the sky is the ecliptic plane."
  - **@שהשמש / Sun:** the Sun on the sphere. **@כמעלה / degree:** it creeps along a path, a tick per day: '1° a day' / 'מעלה ביום'. **@המילקה / ecliptic:** the path closes into a violet ring: 'the ecliptic' / 'המילקה'.
- `c2` «המילקה והמשווה השמימי נוטים זה מזה באותה זווית, ולכן הם נחתכים בקו ישר אחד.»
  - EN: "The ecliptic and the celestial equator are tilted to each other by the same angle, so they cross along one straight line."
  - **@והמשווה / equator:** the celestial equator as a blue ring. **@זווית / angle:** the angle between the rings: '23.44°'. **@בקו / line:** the two rings cross along one straight line through the centre (gold).
- `c3` «השמש חוצה את הקו הזה פעמיים בשנה, בימי השוויון: ב-20 במרץ וב-23 בספטמבר.»
  - EN: "The Sun crosses that line twice a year, at the equinoxes: March twentieth and September twenty-third."
  - **@פעמיים / twice:** the Sun reaches the crossing twice. **@במרץ / March:** chip at one end 'March 20' / '20 במרץ'. **@בספטמבר / September:** at the other 'September 23' / '23 בספטמבר'.
- `c4` «נקודת האביב היא הכיוון ממרכז כדור הארץ אל השמש, ברגע שבו היא חוצה את המשווה מדרום לצפון, במרץ.»
  - EN: "The vernal equinox is the direction from the Earth's center to the Sun, at the moment it crosses the equator from south to north, in March."
  - **@הכיוון / direction:** a gold arrow from the Earth's centre to the Sun at the March crossing. **@חוצה / crosses:** the Sun crossing the equator from south to north (a small arrow along the ecliptic). **@במרץ / March:** the label 'vernal equinox' / 'נקודת האביב' at the arrow's tip. Poster frame.
- `c5` (hold 0.4 s) «למרות השם, זו לא נקודה בחלל. זה כיוון, כמו צפון. ספר הקורס מתאר קו, אבל הקו קיים רק רגע בשנה, והכיוון קבוע תמיד.»
  - EN: "It is not a point in space. It is a direction, like north. The course book describes a line, but the line exists for one moment a year, and the direction is always fixed."
  - **@נקודה / point:** a point marker at the tip, struck through. **@כיוון / direction:** the arrow alone, beside a north arrow on a compass: 'a direction' / 'כיוון'. **@קו / line:** the course book's line between the Sun and the Earth flashes for one moment and fades. **@קבוע / fixed:** the arrow stays: 'always fixed' / 'קבוע תמיד'.

**D · Sidereal time**

- `T3` (silent, 0.6 s). Cross-fade to the Earth from above the north pole (the chapter's t2-gmst scene), the fixed gold arrow to the vernal equinox to one side.
- `d1` «נשאר לקשור את הכיוון הזה לקרקע. הזמן הכוכבי הוא הזווית מנקודת האביב אל קו האורך של גריניץ׳.»
  - EN: "It remains to tie this direction to the ground. Sidereal time is the angle from the vernal equinox to the Greenwich meridian."
  - **@לקרקע / ground:** a ground meridian through Greenwich (blue) on the turning Earth. **@הזווית / angle:** the angle between the gold arrow and the meridian as an arc. **@גריניץ׳ / Greenwich:** label 'sidereal time' / 'הזמן הכוכבי' on the arc.
- `d2` «הוא גדל בקצב קבוע: קצת יותר מ-15 מעלות בשעה, וסיבוב שלם ועוד מעלה אחת ב-24 שעות.»
  - EN: "It grows at a steady rate: a little over fifteen degrees an hour, and a full turn plus one degree in twenty-four hours."
  - The Earth turns; the arc grows. **@מחמש / fifteen:** readout '15.04° an hour' / '15.04 מעלות בשעה'. **@וסיבוב / turn:** a full turn completes. **@אחת / one:** the arc goes on one more degree: '+1° a day' / 'ועוד מעלה ביום'.
- `d3` «הנוסחה: θ היא כ-280 מעלות, ועוד כמעט 361 מעלות לכל יום שעבר מאז J2000.»
  - EN: "The formula: theta is about two hundred eighty degrees, plus almost three hundred sixty-one degrees for every day since J2000."
  - The formula card (ch01 kit: formulaCard), in Latin and Greek in both versions: 'θ = 280.4606° + 360.9856474° · D'. **@תטא / theta:** θ lit and named 'sidereal time at Greenwich' / 'הזמן הכוכבי בגריניץ׳'. **@ועוד / plus:** the second term lit, '361° for every day' / 'כ-361 מעלות לכל יום'. **@ג׳יי / J2000:** D lit, 'days since J2000' / 'ימים מאז J2000'.
- `d4` «דוגמה: ב-7 בדצמבר 2027, בשעה 10:30 UTC, עברו קצת יותר מ-10,000 ימים. מורידים סיבובים שלמים, ונשארות 233.5 מעלות.»
  - EN: "An example: on December seventh, twenty twenty-seven, at ten thirty UTC, a little over ten thousand days have passed. Remove the whole turns, and two hundred thirty-three and a half degrees remain."
  - A worked line under the card. **@בדצמבר / December:** 'December 7, 2027, 10:30 UTC' / '7 בדצמבר 2027, 10:30 UTC'. **@מעשרת / thousand:** 'D = 10,201.9375'. **@מורידים / Remove:** the whole turns fall away (a stack of rings dissolving: '10,230 turns' / '10,230 סיבובים'). **@ונשארות / remain:** the result '233.5°' in gold.
- `d5` «ולמחרת, באותה שעה: 234.5 מעלות. מעלה אחת יותר. זו אותה מעלה של ארבע הדקות.»
  - EN: "And the next day, at the same hour: two hundred thirty-four and a half. One degree more. It is the same degree as the four minutes."
  - **@ולמחרת / next:** the calendar flips a day: '234.5°'. **@מעלה / One:** the difference '+1°'. **@ארבע / four:** the four-minute arc of section A returns beside it.
- `d6` (hold 0.4 s) «למה זה חשוב ללוויין? המסלול שלו מתואר ביחס לכוכבים, והמטרה שלו על הקרקע. הזמן הכוכבי מחבר ביניהם.»
  - EN: "Why does a satellite care? Its orbit is described relative to the stars, and its target is on the ground. Sidereal time connects the two."
  - **@המסלול / orbit:** an orbit ring among the stars. **@והמטרה / target:** a target dot on the turning Earth. **@מחבר / connects:** the sidereal-time arc joins the two: 'connects' / 'מחבר'.

**E · Three takeaways; next topic**

- `T4` (silent, 0.6 s). The takeaways frame.
- `e1` «שלושה דברים לקחת מהנושא. אחד: יממה כוכבית קצרה בארבע דקות מיממה שמשית, כי כדור הארץ מתקדם בינתיים סביב השמש.»
  - EN: "Three things to take from this topic. One: a sidereal day is four minutes shorter than a solar day, because the Earth moves on around the Sun meanwhile."
  - **@אחד / One:** item 1 with the two clock chips. **@בארבע / four:** the '4 min' arc. **@השמש / Sun:** the Earth stepping around the Sun.
- `e2` «שניים: הציר נוטה 23.44 מעלות ושומר על כיוונו. מכאן העונות, ולא מהמרחק.»
  - EN: "Two: the axis is tilted twenty-three point four four degrees and keeps its direction. That makes the seasons, not the distance."
  - **@שניים / Two:** item 2: the tilted axis with '23.44°'. **@העונות / seasons:** the four seasons positions, the distance chip struck through.
- `e3` (hold 0.4 s) «שלושה: נקודת האביב היא כיוון קבוע בין הכוכבים, והזמן הכוכבי הוא הזווית ממנה אל קו גריניץ׳.»
  - EN: "Three: the vernal equinox is a fixed direction among the stars, and sidereal time is the angle from it to the Greenwich meridian."
  - **@שלושה / Three:** item 3: the gold arrow to the vernal equinox. **@הזווית / angle:** the sidereal-time arc to Greenwich.
- `e4` «יש לנו שעון, ויש לנו כיוון קבוע בשמיים. עכשיו אפשר לענות על השאלה איפה.»
  - EN: "We have a clock, and we have a fixed direction in the sky. Now we can answer the question where."
  - **@שעון / clock:** a clock glyph. **@כיוון / direction:** the gold arrow. **@איפה / where:** a question mark over a satellite: 'where?' / 'איפה?'.
- `e5` (hold 0.6 s) «בנושא הבא: ארבע מערכות צירים. אותו לוויין עומד במקום באחת, וטס במהירות עצומה באחרת.»
  - EN: "Next topic: four sets of axes. The same satellite stands still in one, and flies at enormous speed in another."
  - **@ארבע / four:** four small frames in reading order. **@עומד / still:** a satellite frozen in one (a pin glyph). **@וטס / flies:** the same satellite streaking in another. Next-topic card 'Next topic: coordinate frames' / 'בנושא הבא: מערכות צירים'.
- `END` (silent, 0.8 s). Hold; fade.

### `ch06_t3` · סיכום נושא 3: מערכות צירים

37 rows (30 narrated), 486 Hebrew words and 2,772 characters of `say` without niqqud; about 4:47 in English and 4:13 in Hebrew. 44 vocalized words. Poster: row `c4` at 0.95 (two panels side by side over six hours: in the inertial frame the Earth turns 90° and Tel Aviv and the geostationary satellite sweep along their arcs (0.39 and 3.07 km/s); in ECEF both are frozen and the star field turns; the caption chip "It stands still in ECEF").

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4, c1, c2; C: c3, c4, c5, c6, d1, d2; D: d3, d4, d5, e1, e2, e3, e4; E: e5, e6, f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline says "the same satellite stands still in ECEF and flies in ECI"; that holds for a geostationary satellite only, and the video says so (c4, c5). It starts one step earlier, with what a frame is (an origin and three axes; the point (4, 3) under a turn and a move), as the topic text does. Suggested outline: "מערכת צירים היא ראשית ושלושה צירים, ואותה נקודה מקבלת מספרים אחרים בכל מערכת. ארבע מערכות: האינרציאלית (ECI) קבועה בין הכוכבים, ECEF מסתובבת עם הקרקע (ובה לוויין גאוסטציונרי עומד), המסלולית מסתובבת פעם בהקפה, ומערכת הגוף צמודה למבנה. מה כל מערכת מחזיקה קבוע, ולאיזו עבודה היא משמשת."

**S · Title**

- `S0` (silent, 1.0 s). Kicker 'Chapter 6 · Topic 3 · Summary' / 'פרק 6 · נושא 3 · סיכום' and the title 'Coordinate frames' / 'מערכות צירים'.
- `s1` (hold 0.3 s) «הנושא השלישי, בקיצור: איפה הלוויין? תלוי ביחס למה מודדים.»
  - EN: "Topic three, in short: where is the satellite? It depends on what you measure from."
  - The question: 'Where is the satellite?' / 'איפה הלוויין?'. **@איפה / where:** a satellite with a question mark. **@מודדים / measure:** three small reference glyphs around it (a city, the Earth's centre, a target): 'from what?' / 'ביחס למה?'.

**A · A frame: an origin and three directions**

- `a1` «הלוויין 500 ק״מ מעל תל אביב, 6,871 ק״מ ממרכז כדור הארץ, והמטרה מתחתיו ומעט ימינה.»
  - EN: "The satellite is five hundred kilometers above Tel Aviv, six thousand eight hundred seventy-one kilometers from the Earth's center, and the target is below, a little to the right."
  - The Earth's limb with Tel Aviv, the satellite above it and the target below, slightly right. Three chips appear, each with a thin line to its own reference: **@תל / Tel:** '500 km above Tel Aviv' / '500 ק״מ מעל תל אביב' (line to the city); **@ממרכז / center:** '6,871 km from the centre' / '6,871 ק״מ מהמרכז' (line to the centre); **@ימינה / right:** 'below, a little right' / 'מתחתיו, ומעט ימינה' (line from the satellite).
- `a2` «כל תיאור מודד מנקודה שונה. מערכת צירים היא ראשית ושלושה צירים ניצבים: X, Y ו-Z. מקום הוא שלושה מספרים.»
  - EN: "Each measures from somewhere else. A frame is an origin and three axes at right angles: X, Y and Z. A place is three numbers."
  - **@שונה / else:** the three reference points pulse, each a different colour. **@ראשית / origin:** an origin dot appears in empty space. **@איקס / X:** three perpendicular arrows grow from it: X orange, Y green, Z blue, with their letters. **@שלושה / three:** a point gets three dashed projections and a readout '(x, y, z)'.
- `a3` «נקודה על דף: 4 ו-3. מסובבים את הצירים ב-30 מעלות: 5.0 ו-0.6. מזיזים את הראשית: 2 ו-0. הנקודה לא זזה.»
  - EN: "A point on a page: four and three. Turn the axes thirty degrees: five and zero point six. Move the origin: two and zero. The point never moved."
  - The chapter's t3-origin scene: a page grid with axes and a gold point. **@ארבע / four:** readout '(4, 3)'. **@מסובבים / Turn:** the axes turn 30° (arc '30°'); the readout counts to '(5.0, 0.6)'. **@מזיזים / Move:** the origin slides to (2, 3); the readout becomes '(2, 0)'. **@לא / never:** the gold point pulses: it never moved; chip 'the point did not move' / 'הנקודה לא זזה'.
- `a4` (hold 0.4 s) «לכן מספרים בלי המערכת שלהם חסרי משמעות. ובחלל יש עוד שאלה: עם מה הצירים מסתובבים?»
  - EN: "So numbers without their frame mean nothing. In space there is one more question: what do the axes turn with?"
  - **@בלי / without:** a bare '(4, 3)' with no frame label, struck through. **@מסתובבים / turn:** the axes start to rotate slowly with a question mark: 'turn with what?' / 'מסתובבים עם מה?'.

**B · The inertial frame (IF, ECI)**

- `T1` (silent, 0.6 s). Cross-fade to the Earth at the centre of the frame (the chapter's t3-frames scene, small star field around it).
- `b1` «המערכת הראשונה: האינרציאלית, ECI. הראשית במרכז כדור הארץ, ציר Z לקוטב הצפוני, ציר X לנקודת האביב, וציר Y משלים.»
  - EN: "First, the inertial frame, ECI. Origin at the Earth's center, Z to the north pole, X to the vernal equinox, and Y completing the set."
  - **@האינרציאלית / inertial:** label 'inertial frame · ECI' / 'מערכת אינרציאלית · ECI' (with 'IF in the course book' / 'IF בספר הקורס' in `C.muted`). **@הראשית / Origin:** the origin dot at the Earth's centre. **@זד / Z:** Z (blue) up along the rotation axis to the north pole. **@איקס / X:** X (orange) in the equator plane toward the gold vernal-equinox arrow of topic 2. **@וואי / Y:** Y (green) completing the right-handed set.
- `b2` «הצירים לא מסתובבים עם כדור הארץ. הם קבועים ביחס לכוכבים הרחוקים, וכדור הארץ מסתובב בתוכם.»
  - EN: "The axes don't turn with the Earth. They are fixed among the distant stars, and the Earth spins inside them."
  - **@לא / don't:** the Earth spins while the three axes stay still. **@לכוכבים / stars:** the star field around them stays still too (a few bright stars ticked). **@מסתובב / spins:** the Earth keeps spinning inside the axes; a ground meridian sweeps past X.
- `b3` «בה ציירנו מסלולים מאז פרק 1, ובה מוגדרים האלמנטים של המסלול.»
  - EN: "We have drawn orbits here since chapter one, and the orbital elements are defined here."
  - **@מסלולים / orbits:** a faint orbit ellipse appears around the Earth with a satellite on it. **@האלמנטים / elements:** its elements are drawn as in chapter 2: the inclination arc from the XY plane, capital omega from X along the equator.
- `b4` (hold 0.4 s) «בספר הקורס כתוב שהכיוונים קבועים ביחס לשמש. הם קבועים ביחס לכוכבים: השמש נעה בה כמעלה ביום.»
  - EN: "The course book says fixed to the Sun. In fact, fixed to the stars: the Sun moves through this frame about a degree a day."
  - A course book card (bookIcon): 'fixed relative to the Sun' / 'קבועים ביחס לשמש'. **@לשמש / Sun:** the Sun appears outside the frame and the card is struck through. **@לכוכבים / stars:** the replacement 'fixed relative to the stars' / 'קבועים ביחס לכוכבים'. **@כמעלה / degree:** the Sun creeps around the frame, 'about 1° a day' / 'כמעלה ביום'.

**C · ECEF: the frame that turns with the Earth**

- `T2` (silent, 0.6 s). A city dot appears on the spinning Earth.
- `c1` «אבל עיר נעה במערכת הזאת כל הזמן. לכן יש מערכת שנייה, ECEF, שקבועה בכדור הארץ ומסתובבת איתו.»
  - EN: "But a city keeps moving through it. So a second frame, ECEF, is fixed to the Earth and turns with it."
  - **@עיר / city:** the city dot sweeps around in the inertial frame, leaving a trail. **@אי / ECEF:** label 'ECEF' with a second set of axes appearing on the Earth itself. **@ומסתובבת / turns:** the new axes turn with the ground.
- `c2` «ציר Z לקוטב, כמו קודם. ציר X עובר בקו המשווה בקו אורך 0, במפרץ גינאה. לכל מקום יש בה שלושה מספרים קבועים.»
  - EN: "Z to the pole, as before; X through the equator at longitude zero, in the Gulf of Guinea. Every place gets three fixed numbers."
  - **@זד / Z:** Z (blue) to the pole, same as before. **@איקס / X:** X (orange) through the equator at longitude 0, a small map inset in reading order with 'Gulf of Guinea' / 'מפרץ גינאה' marked. **@גינאה / Guinea:** the inset dot. **@קבועים / fixed:** the city now has a fixed readout of three numbers, then 'latitude, longitude, altitude' / 'קו רוחב, קו אורך, גובה'.
- `c3` «צופים בשתיהן שש שעות. באינרציאלית כדור הארץ מסתובב 90 מעלות, ותל אביב נעה ב-0.39 ק״מ בשנייה.»
  - EN: "Watch both for six hours. In the inertial frame the Earth turns ninety degrees, and Tel Aviv moves at zero point three nine kilometers a second."
  - Two panels side by side in reading order: 'inertial' / 'אינרציאלית' and 'ECEF'. A clock chip runs '0 to 6 h' / '0 עד 6 שעות'. **@שש / six:** the clock starts. **@תשעים / ninety:** in the inertial panel the Earth turns 90° (arc). **@ותל / Tel:** the Tel Aviv dot moves along its arc, readout '0.39 km/s' / '0.39 ק״מ בשנייה'.
- `c4` «ולוויין גאוסטציונרי טס בה ב-3.07 ק״מ בשנייה. ב-ECEF שניהם קפואים במקום.»
  - EN: "A geostationary satellite flies there at three point zero seven kilometers a second. In ECEF, both are frozen."
  - **@גאוסטציונרי / geostationary:** a geostationary satellite on its big ring in the inertial panel moves along its arc, readout '3.07 km/s'. **@באי / ECEF:** in the ECEF panel both Tel Aviv and the satellite stay put. **@קפואים / frozen:** the star field in the ECEF panel turns instead. Poster frame.
- `c5` «לוויין גאוסטציונרי לא עומד. הוא עומד ב-ECEF.»
  - EN: "So a geostationary satellite does not stand still. It stands still in ECEF."
  - **@לא / not:** a chip 'stands still' / 'עומד' over the geostationary satellite, struck through. **@באי / ECEF:** the replacement 'stands still in ECEF' / 'עומד ב-ECEF'.
- `c6` (hold 0.4 s) «והזווית בין שני צירי ה-X, מנקודת האביב לגריניץ׳, היא הזמן הכוכבי.»
  - EN: "And the angle between the two X axes, from the vernal equinox to Greenwich, is sidereal time."
  - Back to one Earth with both X axes. **@והזווית / angle:** the arc between them. **@האביב / vernal:** the inertial X marked with the vernal-equinox arrow. **@לגריניץ׳ / Greenwich:** the ECEF X marked 'Greenwich' / 'גריניץ׳'. **@הכוכבי / sidereal:** the arc labelled 'sidereal time' / 'הזמן הכוכבי'.

**D · The orbital frame (RF, LVLH)**

- `T3` (silent, 0.6 s). Zoom out: the satellite on a circular orbit around a small Earth (the chapter's t3-lvlh scene).
- `d1` «הלוויין עצמו צריך לדעת איפה למטה ואיפה קדימה. לכך יש את המערכת המסלולית.»
  - EN: "The satellite itself cares about down and forward: that is the orbital frame."
  - Three short gold arrows on the satellite with words: **@למטה / down:** 'down' / 'למטה'; **@קדימה / forward:** 'forward' / 'קדימה'; **@המסלולית / orbital:** label 'orbital frame · LVLH' / 'מערכת מסלולית · LVLH' ('RF in the course book' / 'RF בספר הקורס' in `C.muted`).
- `d2` «הראשית בלוויין. ציר Z למרכז כדור הארץ: הנדיר. ציר X קדימה, בכיוון התנועה. ציר Y ניצב למישור המסלול.»
  - EN: "Origin at the satellite. Z to the Earth's center: the nadir. X forward, along the motion. Y perpendicular to the orbit plane."
  - The arrows become a dashed frame riding the satellite. **@הראשית / Origin:** origin dot on the satellite. **@זד / Z:** Z (blue, dashed) to the Earth's centre, label 'nadir' / 'נדיר'. **@איקס / X:** X (orange, dashed) along the motion. **@וואי / Y:** Y (green, dashed) perpendicular to the plane (drawn as a dot or cross).
- `d3` «המערכת נוסעת עם הלוויין ומסתובבת איתו: רבע הקפה, 90 מעלות. הקפה שלמה, סיבוב שלם. ב-500 ק״מ זה 3.8 מעלות בדקה.»
  - EN: "It travels with the satellite and turns as it goes: a quarter lap, ninety degrees; a whole lap, a whole turn. At five hundred kilometers, three point eight degrees a minute."
  - The satellite moves around the orbit with its frame. **@רבע / quarter:** at a quarter lap the frame has turned: arc '90°'; at half a lap it is upside down. **@הקפה / whole:** a full lap: the frame has made one full turn. **@שלוש / three:** readout '3.8° a minute' / '3.8 מעלות בדקה'.
- `d4` «לכן לוויין שהמצלמה שלו תמיד למטה נראה יציב לגמרי. אבל הוא מסתובב בלי הפסקה: סיבוב כל 94.5 דקות.»
  - EN: "So a satellite whose camera always looks down seems steady. But it turns nonstop: once every ninety-four and a half minutes."
  - A camera ray (gold) from the satellite always to the nadir. **@יציב / steady:** chip 'looks steady' / 'נראה יציב'. **@מסתובב / turns:** a small turn counter on the satellite ticks. **@תשעים / ninety-four:** readout 'one turn every 94.5 min' / 'סיבוב כל 94.5 דקות'.
- `d5` (hold 0.4 s) «זהירות: X בכיוון המהירות רק במסלול מעגלי. באליפסה שומרים את Z על הנדיר, ו-X ניצב לו.»
  - EN: "One caution: X lies along the velocity only in a circular orbit. In an ellipse, Z stays on the nadir and X perpendicular to it."
  - An inset in reading order: an ellipse (exaggerated). **@מעגלי / circular:** on a circle the velocity arrow lies on X. **@באליפסה / ellipse:** on the ellipse the velocity arrow leaves X; Z stays on the nadir and X stays perpendicular to it.

**E · The body frame (BF); a frame for every job**

- `T4` (silent, 0.6 s). Zoom in on the satellite model (the chapter's t3-body scene).
- `e1` «המערכת הרביעית, מערכת הגוף, מודבקת למבנה הלוויין.»
  - EN: "The fourth frame, the body frame, is glued to the satellite's structure."
  - **@הגוף / body:** label 'body frame · BF' / 'מערכת הגוף · BF'. **@מודבקת / glued:** a solid frame snaps onto the structure (a glue flash at the centre of mass).
- `e2` «בספר הקורס ציר X יוצא מהצד הרגיש של הפאנלים, Z לאורך קו הראייה של המטען, המצלמה, וציר Y לאורך הפאנלים.»
  - EN: "In the course book, X points out of the panels' sensitive side, Z along the payload's line of sight, the camera, and Y along the panels."
  - **@איקס / X:** X (orange, solid) out of the sensitive side of the panels. **@זד / Z:** Z (blue, solid) along the camera's line of sight. **@המצלמה / camera:** the camera glyph lights. **@וואי / Y:** Y (green, solid) along the panels.
- `e3` «לכל רכיב יש בה מספרים קבועים, מהיום שבו הורכב.»
  - EN: "Every part has fixed numbers in it, from the day it was mounted."
  - **@קבועים / fixed:** three parts on the body get fixed coordinate tags: a sensor, a thruster, an antenna. **@הורכב / mounted:** a wrench glyph: 'set when mounted' / 'נקבע בהרכבה'.
- `e4` «כשהגוף לא מוטה, שתי המערכות שעל הלוויין מתלכדות.»
  - EN: "Untilted, the two frames on the satellite coincide."
  - The dashed orbital frame appears on the same satellite. **@מוטה / Untilted:** chip 'untilted' / 'לא מוטה'. **@מתלכדות / coincide:** the solid and dashed frames coincide exactly.
- `e5` (hold 0.4 s) «מטים אותו 20 מעלות ימינה, כמו בפקודה. מערכת הגוף מסתובבת, המסלולית נשארת, והמצלמה מביטה 183 ק״מ מימין לעקבה.»
  - EN: "Tilt it twenty degrees right, as in the command: the body frame turns, the orbital frame stays, and the camera looks a hundred eighty-three kilometers right of the track."
  - **@עשרים / twenty:** the body tilts 20° right (arc '20°'). **@מסתובבת / turns:** the solid frame turns with it. **@נשארת / stays:** the dashed frame stays. **@מאה / hundred:** the camera ray lands on the ground strip 183 km right of the track: bracket '183 km' / '183 ק״מ'.
- `e6` (hold 0.4 s) «ארבע המערכות לא מתחרות. כל אחת נבחרה כי משהו עומד בה במקום: המסלול באינרציאלית, המטרות ב-ECEF, הנדיר במסלולית, והרכיבים בגוף.»
  - EN: "The four frames don't compete. Each holds something still: the orbit in the inertial frame, targets in ECEF, the nadir in the orbital frame, parts in the body frame."
  - A table of the four frames, in reading order (one row per frame: name, origin, what stands still in it). **@מתחרות / compete:** header 'they don't compete' / 'הן לא מתחרות'. **@המסלול / orbit:** row 'inertial · the orbit' / 'אינרציאלית · המסלול'. **@המטרות / targets:** row 'ECEF · targets' / 'ECEF · המטרות'. **@הנדיר / nadir:** row 'orbital · the nadir' / 'מסלולית · הנדיר'. **@והרכיבים / parts:** row 'body · the parts' / 'גוף · הרכיבים'.

**F · Three takeaways; next topic**

- `T5` (silent, 0.6 s). The takeaways frame.
- `f1` «שלושה דברים לקחת. אחד: אותה נקודה מקבלת מספרים אחרים בכל מערכת, ולכן תמיד אומרים באיזו.»
  - EN: "Three things to take. One: the same point gets other numbers in each frame, so always name the frame."
  - **@אחד / One:** item 1. **@אותה / same:** the page with axes and an origin. **@באיזו / name:** '(4, 3)' and '(5.0, 0.6)' side by side for the same point.
- `f2` «שניים: במרכז כדור הארץ, האינרציאלית קבועה בין הכוכבים ו-ECEF מסתובבת עם הקרקע. הזווית ביניהן היא הזמן הכוכבי.»
  - EN: "Two: at the Earth's center, the inertial frame is fixed among the stars, ECEF turns with the ground, and the angle between them is sidereal time."
  - **@שניים / Two:** item 2. **@האינרציאלית / inertial:** the inertial axes among stars. **@ואי / ECEF:** the ECEF axes on the ground. **@הזווית / angle:** the sidereal-time arc between their X axes.
- `f3` (hold 0.4 s) «שלושה: על הלוויין, המסלולית מסתובבת פעם בהקפה, ומערכת הגוף צמודה למבנה.»
  - EN: "Three: on the satellite, the orbital frame turns once a lap, and the body frame is glued to the structure."
  - **@שלושה / Three:** item 3. **@המסלולית / orbital:** the dashed orbital frame turning once a lap. **@הגוף / body:** the solid body frame glued to the structure.
- `f4` (hold 0.6 s) «כשהלוויין מטה את המצלמה, שתי המערכות שעליו נפרדות. לזווית ביניהן קוראים הכוון, והיא הנושא הבא.»
  - EN: "When the satellite tilts its camera, those two frames part. The angle between them is attitude: the next topic."
  - The satellite large. **@מטה / tilts:** the body frame tilts away from the dashed orbital frame. **@נפרדות / part:** the two separate. **@הכוון / attitude:** the angle between them is labelled 'attitude' / 'הכוון'. **@הבא / next:** next-topic card 'Next topic: attitude' / 'בנושא הבא: הכוון'.
- `END` (silent, 0.8 s). Hold; fade.

### `ch06_t4` · סיכום נושא 4: הכוון הלוויין

39 rows (32 narrated), 525 Hebrew words and 2,934 characters of `say` without niqqud; about 4:44 in English and 4:32 in Hebrew. 54 vocalized words. Poster: row `d3` at 0.9 (the satellite seen from above with the reaction wheel inside it: the wheel spinning one way at "3,000 rpm" (C.c), the body turning the other way at "3° a second" (C.you), and the formula card "L = I · ω" beside it).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, c1, c2, c3; C: c4, c5, c6, c7, d1, d2; D: d3, d4, d5, d6, e1, e2, e3; E: e4, e5, e6, f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the meta outline and adds the topic's last section (saturation and how the momentum is dumped: magnetorquers or thrusters). The meta file plans 6 minutes; the brief caps every video at 5:00, so the script fits in 4:44 (English) and 4:32 (Hebrew): Kepler, the quaternion and the narration about the horizon sensor are left out (the sensor stays as a dim line on screen in c4). Suggested outline: "גלגול, עלרוד וסבסוב על דגם אחד, ולמה הסדר קובע. חיישן שמש שלא מרגיש סיבוב סביב קו השמש, עוקב כוכבים מדויק וג׳ירוסקופ שסוחף, וגלגל תנע שמסובב את הלוויין הפוך עד שהוא מגיע לרוויה, ואז פורקים את התנע במוט מגנטי או במנוע."

**S · Title**

- `S0` (silent, 1.0 s). Kicker 'Chapter 6 · Topic 4 · Summary' / 'פרק 6 · נושא 4 · סיכום' and the title 'Attitude: Euler angles, sensors and actuators' / 'הכוון הלוויין: זוויות אוילר, חיישנים ומפעילים'.
- `s1` (hold 0.3 s) «הנושא הרביעי, בקיצור: איך הלוויין יודע לאן הוא פונה, ואיך הוא מסתובב בלי במה להיאחז?»
  - EN: "Topic four, in short: how does a satellite know where it faces, and how does it turn with nothing to hold on to?"
  - The question: 'How does it know where it faces, and how does it turn?' / 'איך הוא יודע לאן הוא פונה, ואיך הוא מסתובב?'. **@יודע / know:** a sight line from the satellite to a star. **@מסתובב / turn:** the satellite turns a little with an empty hand glyph beside it.

**A · Euler angles: roll, pitch, yaw**

- `a1` «הכוון הוא המצב של מערכת הגוף ביחס למסלולית. הוא לא מקום: באותה נקודה הלוויין יכול לפנות לכל כיוון.»
  - EN: "Attitude is the body frame relative to the orbital frame. Not a place: at the same point, a satellite can face any way."
  - The satellite model of the chapter's t4-euler scene, the dashed orbital frame and the solid body frame. **@הכוון / Attitude:** the body turns away from the dashed frame; the angle between them labelled 'attitude' / 'הכוון'. **@מקום / Not:** a chip 'not a place' / 'לא מקום' and a pin on the orbit: the satellite stays on the same point. **@לכל / any:** the body turns to several orientations around the pin.
- `a2` «מתארים אותו בשלוש זוויות אוילר: גלגול סביב X, עלרוד סביב Y, וסבסוב סביב Z.»
  - EN: "Three Euler angles describe it: roll about X, pitch about Y, yaw about Z."
  - Three dials in reading order under the model. **@גלגול / roll:** 'roll · about X · φ' / 'גלגול · סביב X · φ'; the model rocks about X. **@עלרוד / pitch:** 'pitch · about Y · θ' / 'עלרוד · סביב Y · θ'; it nods about Y. **@וסבסוב / yaw:** 'yaw · about Z · ψ' / 'סבסוב · סביב Z · ψ'; it swivels about Z.
- `a3` «כששלושתן אפס, המערכות מתלכדות: המצלמה לנדיר, והפאנלים קדימה.»
  - EN: "At zero, the frames coincide: camera at the nadir, panels forward."
  - **@אפס / zero:** the three dials go to 0. **@לנדיר / nadir:** the frames coincide; the gold camera ray points to the nadir. **@והפאנלים / panels:** the panels face forward (a small arrow on them).
- `a4` «גלגול של מינוס 20 מעלות מטה את המצלמה 183 ק״מ ימינה. עלרוד של 30 מעלות מטה אותה קדימה, לנקודה שהלוויין יגיע אליה בעוד כ-40 שניות.»
  - EN: "A roll of minus twenty degrees tilts the camera a hundred eighty-three kilometers right. A pitch of thirty tilts it forward, about forty seconds ahead."
  - A ground strip below the model with the track and the footprint. **@גלגול / roll:** roll dial to '−20°' ('20°−' in Hebrew); the footprint moves 183 km right: bracket '183 km' / '183 ק״מ'. **@עלרוד / pitch:** roll back to 0, pitch dial to '30°'; the footprint moves ahead of the satellite. **@כארבעים / forty:** chip 'about 40 s ahead' / 'כ-40 שניות קדימה'.
- `a5` (hold 0.4 s) «וסבסוב של 90 מעלות? המצלמה מסתובבת סביב קו הראייה שלה, ונשארת על הנדיר. רק הפאנלים פונים הצידה.»
  - EN: "And a yaw of ninety? The camera spins about its own line of sight and stays on the nadir. Only the panels turn sideways."
  - **@וסבסוב / yaw:** pitch back to 0, yaw dial to '90°'. **@ונשארת / stays:** the camera ray stays on the nadir (the footprint does not move). **@הפאנלים / panels:** the panels swing to the side.

**B · The order of the turns**

- `T1` (silent, 0.6 s). Two identical satellite models side by side in reading order (the chapter's t4-order scene).
- `b1` «אבל יש מלכודת. שני לוויינים זהים מבצעים אותם שני סיבובים של 90 מעלות, רק בסדר הפוך.»
  - EN: "But there's a trap. Two identical satellites make the same two ninety-degree turns in opposite order."
  - **@מלכודת / trap:** a chip 'trap' / 'מלכודת' in `C.d`. **@אותם / same:** both get the same two step cards: '90° about X' and '90° about Z'. **@הפוך / opposite:** the left one does X then Z, the right one Z then X (the step cards light in order on each).
- `b2` «הם מסיימים 120 מעלות זה מזה. סיבובים לא מתחברים כמו מספרים: הסדר שלהם קובע.»
  - EN: "They end up a hundred twenty degrees apart. Turns don't add like numbers: order counts."
  - **@מאה / hundred:** the two end poses differ; a gold arc between the camera rays: '120°'. **@הסדר / order:** chip 'the order counts' / 'הסדר קובע'.
- `b3` (hold 0.4 s) «בעשר מעלות ההבדל הוא 1.7, ובחמש פחות מחצי מעלה. לכן מסכימים על סדר: סבסוב, עלרוד, ואז גלגול.»
  - EN: "At ten degrees the gap is one point seven; at five, under half a degree. So the agreed order is yaw, pitch, roll."
  - **@בעשר / ten:** the step angle shrinks to 10°: the gap reads '1.7°'. **@ובחמש / five:** to 5°: 'under 0.5°' / 'פחות מחצי מעלה'. **@סבסוב / yaw:** three chips in a row, in reading order: 'yaw' / 'סבסוב', 'pitch' / 'עלרוד', 'roll' / 'גלגול'.

**C · Attitude sensors**

- `T2` (silent, 0.6 s). The satellite alone with three dashed sight lines out of the frame.
- `c1` «אין מכשיר שמודד הכוון ישירות. מודדים כיוון למשהו ידוע: השמש, כדור הארץ, כוכב.»
  - EN: "No instrument measures attitude directly. Sensors measure directions to known things: the Sun, the Earth, the stars."
  - **@אין / No:** a chip 'no attitude meter' / 'אין מד הכוון' with an empty dial. **@מודדים / directions:** the three sight lines light one by one: **@השמש / Sun:** to the Sun, **@כוכב / stars:** to a star (the Earth's line lit between them).
- `c2` «חיישן שמש לבדו לא מספיק: מסובבים את הלוויין סביב הקו לשמש, והוא לא רואה שינוי.»
  - EN: "A Sun sensor alone won't do: turn the satellite about the Sun line, and it sees no change."
  - The chapter's t4-onevec scene: a Sun-sensor dial beside the satellite with the Sun dot. **@שמש / Sun:** the dial lights. **@מסובבים / turn:** the satellite turns 120° about the line to the Sun; camera and panels swing far. **@לא / no:** the dot in the dial does not move; chip 'no change' / 'אין שינוי' in `C.d`.
- `c3` «חיישן שני, לכיוון כדור הארץ, משלים את התמונה. הכלל: צריך שני כיוונים שונים.»
  - EN: "Add a sensor toward the Earth, and the picture is complete. The rule: two different directions."
  - **@שני / Earth:** a second dial, the Earth's direction; its dot moves as the satellite turns. **@הכלל / rule:** chip 'two directions' / 'שני כיוונים'. **@שני / two:** the two dials together lock the model (a check mark).
- `c4` «מגובה 500 ק״מ, עוקב כוכבים של 8 שניות קשת מכוון ל-19 מטרים. חיישן שמש של עשירית מעלה, 870 מטרים. מגנטומטר של מעלה, 8.7 ק״מ.»
  - EN: "From five hundred kilometers: a star tracker of eight arcseconds, nineteen meters. A Sun sensor of a tenth of a degree, eight hundred seventy meters. A magnetometer of one degree, eight point seven kilometers."
  - A tall ruler from the satellite at 500 km down to the ground, and beside it three rows, one per sensor: the label in reading order, and a bar for the error on the ground on a log scale (the bars grow to the right in both languages: a graph, not mirrored). **@עוקב / star:** 'star tracker · 8″ · 19 m' / 'עוקב כוכבים · 8 שניות קשת · 19 מטרים'. **@חיישן / Sun:** 'Sun sensor · 0.1° · 870 m' / 'חיישן שמש · 0.1 מעלה · 870 מטרים' (and a dim row 'horizon sensor · 0.25°' / 'חיישן אופק · 0.25 מעלה'). **@מגנטומטר / magnetometer:** 'magnetometer · 1° · 8.7 km' / 'מגנטומטר · מעלה · 8.7 ק״מ'.
- `c5` «הג׳ירוסקופ שונה. הוא לא מביט החוצה, ולכן עובד תמיד, גם בצל. אבל הוא מודד רק קצב סיבוב, והשגיאה שלו מצטברת.»
  - EN: "The gyroscope differs: it doesn't look outside, so it always works, even in shadow. But it measures only turn rate, and its error builds up."
  - **@הג׳ירוסקופ / gyroscope:** a gyroscope glyph inside the satellite. **@תמיד / always:** it keeps working: the satellite enters shadow (violet) and turns fast, the gyro stays lit. **@קצב / rate:** its readout is a rate: '°/s' with no direction. **@והשגיאה / error:** a pink error band starts to widen.
- `c6` «בסחיפה של 0.15 מעלה בשעה ותיקון פעם בהקפה, הטעות מגיעה ל-2.1 ק״מ. בתיקון כל חמש דקות, פחות מ-130 מטרים.»
  - EN: "Drifting zero point one five degrees an hour, fixed once a lap, it misses by two point one kilometers. Fixed every five minutes, under a hundred thirty meters."
  - The chapter's t4-gyro graph: error against time over two laps. **@בסחיפה / Drifting:** drift '0.15° an hour' / '0.15 מעלה בשעה'. **@לשתיים / two:** with a fix once a lap the sawtooth reaches '2.1 km' / '2.1 ק״מ'. **@חמש / five:** with a fix every 5 minutes the teeth stay under '130 m' / '130 מטרים'.
- `c7` (hold 0.4 s) «לכן הג׳ירוסקופ נותן רצף, ועוקב הכוכבים מאפס את השגיאה שלו בכל פעם שהוא רואה שמיים.»
  - EN: "So the gyro gives continuity, and the star tracker resets it whenever it sees the sky."
  - **@רצף / continuity:** a continuous gold line from the gyro across the graph. **@מאפס / resets:** at each fix the star tracker flashes and the pink tooth drops to zero.

**D · Reaction wheels**

- `T3` (silent, 0.6 s). The satellite seen from above, alone in empty space (the chapter's t4-wheel scene).
- `d1` «עכשיו, להסתובב. בחלל אין במה לדחוף, אבל יש חוק שימור.»
  - EN: "Now, turning. In space there's nothing to push on, but there's a conservation law."
  - **@אין / nothing:** a hand pushes and finds nothing (dashed empty circle). **@שימור / conservation:** a chip 'conservation' / 'חוק שימור'.
- `d2` «תנע זוויתי, L, שווה I כפול אומגה: מומנט ההתמדה כפול קצב הסיבוב. בלי מומנט מבחוץ, הסכום הכולל לא משתנה.»
  - EN: "Angular momentum, L, is I times omega: moment of inertia times turn rate. With no outside torque, the total stays fixed."
  - The formula card, Latin and Greek in both versions: 'L = I · ω'. **@אל / L:** L lit: 'angular momentum' / 'תנע זוויתי'. **@איי / I:** I lit: 'moment of inertia' / 'מומנט התמדה'. **@אומגה / omega:** ω lit: 'turn rate' / 'קצב סיבוב'. **@מבחוץ / torque:** chip 'no outside torque: the total stays' / 'בלי מומנט מבחוץ: הסכום נשמר'.
- `d3` «לכן שמים בו גלגל עם מנוע. מאיצים אותו ל-3,000 סיבובים בדקה, והלוויין מסתובב לצד השני, ב-3 מעלות בשנייה.»
  - EN: "So put a motorized wheel inside. Spin it to three thousand turns a minute, and the satellite turns the other way, three degrees a second."
  - **@גלגל / wheel:** a wheel with a motor glyph appears inside the body. **@לשלושת / three:** it spins up, readout '3,000 rpm' / '3,000 סיבובים בדקה' (`C.c`). **@השני / other:** the body turns the other way, readout '3° a second' / '3 מעלות בשנייה' (`C.you`). Poster frame.
- `d4` «בולמים את הגלגל, והלוויין נעצר בזווית החדשה. בלי דלק, רק חשמל.»
  - EN: "Stop the wheel, and the satellite stops at its new angle. No fuel, only electricity."
  - **@בולמים / Stop:** the wheel stops and the body stops at its new angle (the gold side marker now points elsewhere). **@דלק / fuel:** chips 'no fuel' / 'בלי דלק' and 'electricity' / 'חשמל' with a battery icon.
- `d5` «למה לאט? מומנט ההתמדה של הלוויין גדול פי 6,000. הגלגל לא צריך להיות כבד: הוא מפצה במהירות.»
  - EN: "Why so slow? The satellite's moment of inertia is six thousand times the wheel's. The wheel needn't be heavy: it makes up with speed."
  - **@לאט / slow:** a chip 'slow?' / 'לאט?'. **@שישה / six:** two bars of moment of inertia, the body's 6,000 times the wheel's ('× 6,000'). **@כבד / heavy:** a heavy-wheel glyph struck through; 'speed instead' / 'במקום זה: מהירות'.
- `d6` (hold 0.4 s) «בטלסקופ האבל ארבעה גלגלים של 45 ק״ג מסובבים 11 טון. גלגל לכל ציר: שלושה, ולרוב גם רזרבי.»
  - EN: "On Hubble, four forty-five-kilogram wheels turn eleven tonnes. One wheel per axis: three, plus usually a spare."
  - **@האבל / Hubble:** a telescope silhouette with four small wheels: '4 × 45 kg' / '4 × 45 ק״ג'. **@אחד / eleven:** '11 t' / '11 טון'. **@לכל / axis:** three wheels on three axes and a fourth dimmed: 'spare' / 'רזרבי'.

**E · Saturation and momentum dumping**

- `T4` (silent, 0.6 s). Back to the satellite seen from above with its wheel.
- `e1` «אבל מומנט מבחוץ יש, קטן וקבוע: שאריות אוויר, לחץ אור השמש, כוח המשיכה והשדה המגנטי.»
  - EN: "But small, steady outside torques exist: leftover air, sunlight pressure, gravity, the magnetic field."
  - Four small push arrows on the satellite (`C.d`) with labels: **@וקבוע / steady:** the pushes appear, steady. **@אוויר / air:** 'air' / 'אוויר'. **@השמש / sunlight:** 'sunlight' / 'אור השמש' (and 'gravity' / 'כוח המשיכה'). **@המגנטי / magnetic:** 'magnetic field' / 'שדה מגנטי'.
- `e2` «הגלגל סופג אותו ומאיץ עוד ועוד, עד המהירות המרבית. אז הוא מפסיק לשלוט: רוויה.»
  - EN: "The wheel absorbs them, spinning faster and faster up to its top speed. Then it loses control: saturation."
  - The chapter's t4-desat graph: wheel speed against time, two days. **@סופג / absorbs:** the wheel speeds up to hold the satellite still. **@המרבית / top:** the curve reaches the top-speed line. **@רוויה / saturation:** label 'saturation' / 'רוויה' in `C.d`.
- `e3` «בהפרעה של 100 מיליוניות ניוטון·מטר זה קורה אחרי 17.5 שעות, כ-11 הקפות.»
  - EN: "At a hundred millionths of a newton meter, that takes seventeen and a half hours: about eleven laps."
  - **@מאה / hundred:** chip '100 millionths of N·m' / '100 מיליוניות ניוטון·מטר'. **@שבע / seventeen:** the time to saturation: '17.5 h' / '17.5 שעות'. **@כאחת / eleven:** 'about 11 laps' / 'כ-11 הקפות' with lap ticks along the time axis.
- `e4` «לכן פורקים את התנע. מוט מגנטי נאחז בשדה של כדור הארץ ועולה רק חשמל, אבל הוא חלש: כלי למסלולים נמוכים.»
  - EN: "So the momentum is dumped. A magnetorquer grips the Earth's field for electricity alone, but it is weak: a tool for low orbits."
  - Two tool cards in reading order. **@פורקים / dumped:** the graph again: the wheel speed drops each time it passes half (dumping). **@מגנטי / magnetorquer:** card 1: 'magnetorquer' / 'מוט מגנטי', a coil gripping the field lines, chip 'electricity only' / 'רק חשמל'. **@חלש / weak:** chips 'weak' / 'חלש', 'low orbits' / 'מסלולים נמוכים'.
- `e5` «מנוע הכוון חזק בכל מסלול, אבל שורף דלק, והדלק קובע את אורך החיים.»
  - EN: "A thruster is strong in any orbit, but burns fuel, and fuel sets the lifetime."
  - **@מנוע / thruster:** card 2: 'thruster' / 'מנוע הכוון', a puff of gas off the body. **@דלק / fuel:** chip 'fuel' / 'דלק' with a fuel gauge dropping. **@החיים / lifetime:** chip 'sets the lifetime' / 'קובע את אורך החיים'.
- `e6` (hold 0.4 s) «וזו הלולאה: חיישנים מודדים, המחשב משווה, הגלגלים מתקנים, והמוטות או המנועים מרוקנים אותם, כמה פעמים בשנייה.»
  - EN: "The loop: sensors measure, the computer compares, wheels correct, and magnetorquers or thrusters empty them, several times a second."
  - A loop diagram, in reading order around a ring: **@חיישנים / sensors:** 'sensors' / 'חיישנים'; **@המחשב / computer:** 'computer' / 'מחשב'; **@הגלגלים / wheels:** 'wheels' / 'גלגלים'; **@מרוקנים / empty:** 'magnetorquers or thrusters' / 'מוטות או מנועים'. A pulse runs around the ring: 'several times a second' / 'כמה פעמים בשנייה'.

**F · Three takeaways; next topic**

- `T5` (silent, 0.6 s). The takeaways frame.
- `f1` «שלושה דברים לקחת. אחד: הכוון הוא גלגול, עלרוד וסבסוב, ורק בסדר מוסכם.»
  - EN: "Three things to take. One: attitude is roll, pitch and yaw, and only in an agreed order."
  - **@אחד / One:** item 1. **@גלגול / roll:** the three dials. **@בסדר / order:** the yaw-pitch-roll chips.
- `f2` «שניים: מודדים אותו משני כיוונים לפחות. עוקב הכוכבים מדויק, והג׳ירוסקופ ממלא את הרצף.»
  - EN: "Two: it is measured from two directions at least. The star tracker is precise; the gyroscope fills the gaps."
  - **@שניים / Two:** item 2. **@עוקב / star:** two sight lines with a star tracker. **@והג׳ירוסקופ / gyroscope:** the gyro line filling between fixes.
- `f3` (hold 0.4 s) «שלושה: גלגלים מסובבים את הלוויין בלי דלק, עד רוויה, ואז פורקים את התנע.»
  - EN: "Three: wheels turn the satellite without fuel, up to saturation, and then the momentum is dumped."
  - **@שלושה / Three:** item 3: a wheel spinning. **@רוויה / saturation:** its speed bar at the top in `C.d`. **@פורקים / dumped:** a magnetorquer and a thruster emptying it.
- `f4` (hold 0.6 s) «עכשיו הלוויין יכול לפנות לאן שירצה. לאן כדאי לו? זה תלוי כמעט תמיד בדבר אחד: היכן השמש.»
  - EN: "Now it can face anywhere. But where should it? That almost always depends on one thing: where the Sun is."
  - **@שירצה / anywhere:** the satellite free to turn in any direction (a halo of arrows). **@כדאי / should:** a question mark. **@השמש / Sun:** the Sun rises at the frame edge; next-topic card 'Next topic: Sun angles and attitude modes' / 'בנושא הבא: זוויות שמש ומצבי הכוון'.
- `END` (silent, 0.8 s). Hold; fade.

### `ch06_t5` · סיכום נושא 5: זוויות שמש ומצבי הכוון

34 rows (27 narrated), 495 Hebrew words and 2,757 characters of `say` without niqqud; about 4:44 in English and 4:16 in Hebrew. 62 vocalized words. Poster: row `a2` at 0.95 (one picture with the three Sun angles: beta between the sunlight and the orbit plane (seen edge-on), alpha between the sunlight and the panel normal on the satellite, gamma between the sunlight and the vertical over the target on the ground, each arc in its own colour with its name).

Takes (the same in both languages): A: s1, a1, a2, a3, b1; B: b2, b3, b4, c1, c2; C: c3, c4, c5, d1, d2; D: d3, d4, e1, e2, e3; E: e4, e5, e6, f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline says "three attitude modes"; the topic has four (imaging, maximum Sun, minimum drag and cruise; content/topic-05.html and fact log f61), and the video shows all four. Suggested outline: "שלוש זוויות ושלוש שאלות: β והליקוי, α והחשמל, γ והאור במטרה. הקפה אחת בארבעה מצבי הכוון (צילום, מקסימום שמש, מינימום גרר ושיוט), ומה כל אחד מקריב."

**S · Title**

- `S0` (silent, 1.0 s). Kicker 'Chapter 6 · Topic 5 · Summary' / 'פרק 6 · נושא 5 · סיכום' and the title 'Sun angles and attitude modes' / 'זוויות שמש ומצבי הכוון'.
- `s1` (hold 0.3 s) «הנושא החמישי, בקיצור: מאיפה השמש מאירה? על המסלול, על הפאנלים ועל המטרה.»
  - EN: "Topic five, in short: where does the Sun shine from? On the orbit, on the panels, and on the target."
  - The question 'Where does the Sun shine from?' / 'מאיפה השמש מאירה?' and three small targets of the light: **@המסלול / orbit:** an edge-on orbit line; **@הפאנלים / panels:** a panel; **@המטרה / target:** a ground target.

**A · Three Sun angles**

- `a1` «חוזרים לפקודה. לפני הצילום, שלוש שאלות: האם הלוויין באור? האם הפאנלים מקבלים שמש? והאם המטרה מוארת?»
  - EN: "Back to the command. Before the shot, three questions: is the satellite in sunlight? Do the panels get Sun? Is the target lit?"
  - The command card of the opening returns small at the top. **@לפקודה / command:** it lights. Three question chips under it, in reading order: **@באור / sunlight:** 'in sunlight?' / 'באור?' with the satellite and the Earth's shadow cone; **@הפאנלים / panels:** 'panels lit?' / 'פאנלים בשמש?'; **@מוארת / lit:** 'target lit?' / 'מטרה מוארת?'.
- `a2` «לכל אחת זווית משלה. בטא: בין השמש למישור המסלול. אלפא: בין השמש לניצב לפאנלים, ציר X של הגוף. גמא: בין השמש לאנך במטרה.»
  - EN: "Each has its own angle. Beta: between the Sun and the orbit plane. Alpha: between the Sun and the panels' normal, the body's X axis. Gamma: between the Sun and the vertical at the target."
  - One picture builds up (the poster): sunlight as parallel gold rays from the right (a diagram: the same side in both languages). **@בטא / Beta:** the orbit plane seen edge-on (an orange line) and the arc 'β' (violet) between the rays and the plane. **@אלפא / Alpha:** the satellite on the plane with its panel normal (body X, orange arrow) and the arc 'α' (gold). **@גמא / Gamma:** the Earth's surface below with the target, its vertical (green) and the arc 'γ' (green). Poster frame.
- `a3` (hold 0.4 s) «רק אלפא תלויה בהכוון. בטא שייכת למסלול, וגמא לקרקע.»
  - EN: "Only alpha depends on attitude. Beta belongs to the orbit, and gamma to the ground."
  - Frame tags appear beside the arcs: β 'inertial' / 'אינרציאלית', α 'body' / 'גוף', γ 'ground' / 'קרקע'. **@אלפא / alpha:** the satellite turns: only α changes (its arc and readout move). **@בטא / Beta:** β stays. **@וגמא / gamma:** γ stays.

**B · Beta through the year**

- `T1` (silent, 0.6 s). Cross-fade to the satellite spinning freely beside a β readout.
- `b1` «בטא נקבעת מהשמש וממישור המסלול, ושניהם נעים לאט. הלוויין יכול להסתובב איך שירצה, ובטא לא תזוז.»
  - EN: "Beta is set by the Sun and the orbit plane, and both move slowly. The satellite can turn however it likes; beta won't move."
  - **@מהשמש / Sun:** the Sun's direction creeps (1° a day). **@וממישור / plane:** the orbit plane turns slowly (precession). **@לא / won't:** the satellite spins in all directions; the readout 'β' does not move.
- `b2` «בתחנת החלל היא מתנדנדת במחזור של כ-60 יום, עד 75 מעלות לכל צד. מעל 69.7 מעלות אין ליקוי בכלל.»
  - EN: "For the space station it swings in a cycle of about sixty days, up to seventy-five degrees each way. Above sixty-nine point seven, there is no eclipse at all."
  - The chapter's t5-betayear graph: β against the months of 2027, with the yellow 'no eclipse' band at the edges. **@החלל / station:** the station curve (`C.b`) swings, period chip 'about 60 days' / 'כ-60 יום'. **@שבעים / seventy-five:** its peaks reach '75°'. **@ליקוי / eclipse:** where it crosses '69.7°' the band lights: 'no eclipse' / 'אין ליקוי'.
- `b3` «בהליוסינכרוני של 10:30 בטא כמעט קבועה, בין 17 ל-27 מעלות, וכ-34 דקות מכל 100 עוברות בצל.»
  - EN: "In the ten-thirty sun-synchronous orbit beta barely moves, seventeen to twenty-seven degrees, and about thirty-four minutes of every hundred are in shadow."
  - **@בהליוסינכרוני / sun-synchronous:** a second curve for the 10:30 sun-synchronous orbit (`C.c`), nearly flat. **@שבע / seventeen:** labels '17°' and '27°'. **@וכשלושים / thirty-four:** chip '34 of 100 min in shadow' / '34 מתוך 100 דקות בצל' with a violet shadow arc on an orbit glyph.
- `b4` (hold 0.4 s) «במסלול דמדומים היא גבוהה, 58 עד 87 מעלות. רק סביב 21 ביוני יש ליקוי, עד 19 דקות בהקפה.»
  - EN: "In a dawn-dusk orbit it stays high, fifty-eight to eighty-seven degrees. Only around June twenty-first is there an eclipse, up to nineteen minutes a lap."
  - **@דמדומים / dawn-dusk:** a third curve for the dawn-dusk orbit (`C.you`), high, '58° to 87°' / '58 עד 87 מעלות'. **@ביוני / June:** around June it dips under the no-eclipse line; date chip 'June 21' / '21 ביוני'. **@תשע / nineteen:** chip 'up to 19 min a lap' / 'עד 19 דקות בהקפה'.

**C · Alpha and the panels**

- `T2` (silent, 0.6 s). Cross-fade to a single panel in a beam of sunlight.
- `c1` «פאנל נוטה רואה אלומה צרה יותר. ההספק שווה להספק המרבי, כשהשמש פוגעת חזיתית, כפול קוסינוס אלפא.»
  - EN: "A tilted panel sees a narrower beam. Power, P, is the maximum power, with the Sun head-on, times the cosine of alpha."
  - **@צרה / narrower:** the panel tilts and the beam it catches narrows (the caught width drawn in gold). **@המרבי / maximum:** the formula card 'P = Pmax · cos α' (Latin and Greek in both versions); Pmax lit, named 'Sun head-on' / 'שמש חזיתית'. **@קוסינוס / cosine:** cos α lit.
- `c2` «לכן ב-45 מעלות הפאנל נותן 71%, ולא חצי. ב-30 מעלות 87%, ב-60 חצי, וב-90 כלום.»
  - EN: "So at forty-five degrees a panel gives seventy-one percent, not half. At thirty, eighty-seven; at sixty, half; at ninety, nothing."
  - A cosine curve: power (0 to 100%) against α (0 to 90°). **@בארבעים / forty-five:** a dot at 45°: '71%'. **@ולא / not:** a straight line from 100% to 0 with 'half at 45°' / 'חצי ב-45 מעלות' struck through. **@בשלושים / thirty:** dots at 30° '87%' and 60° '50%'. **@ובתשעים / ninety:** 90°: '0'.
- `c3` «לוויין שמביט תמיד לנדיר מסתובב פעם בהקפה, ולכן אלפא משתנה כל הזמן. פאנל שפונה קדימה עובד רק מהזריחה עד הצהריים: 22% בממוצע.»
  - EN: "A nadir-pointing satellite turns once a lap, so alpha keeps changing. A panel facing forward works only from sunrise to noon: twenty-two percent on average."
  - The chapter's t5-alpha scene: the orbit from above, the Sun on the right, a nadir-pointing satellite going around, the gold arrow on its panel, the violet eclipse arc. **@לנדיר / nadir-pointing:** the satellite starts around. **@משתנה / changing:** α's readout changes all the time. **@שפונה / forward:** the panel faces forward; the power graph under the orbit lights only from sunrise to noon. **@עשרים / twenty-two:** average chip '22%'.
- `c4` «במסלול דמדומים, סבסוב של 270 מעלות מפנה את הפאנלים הצידה, ישר לשמש: 100% כל ההקפה, והמצלמה עדיין על הנדיר.»
  - EN: "In a dawn-dusk orbit, a yaw of two hundred seventy degrees turns the panels sideways, straight at the Sun: a hundred percent all lap, with the camera still on the nadir."
  - A dawn-dusk orbit (β near 90°, the Sun nearly perpendicular to the plane). **@סבסוב / yaw:** the yaw dial to '270°'; the panels swing sideways. **@לשמש / Sun:** they face the Sun straight on. **@מאה / hundred:** the power line flat at '100%'. **@והמצלמה / camera:** the camera ray stays on the nadir.
- `c5` (hold 0.4 s) «ובכל הסיבובים האלה בטא לא השתנתה. רק אלפא.»
  - EN: "And through all those turns, beta never changed. Only alpha did."
  - **@בטא / beta:** the β readout, unchanged through every turn, flashes once. **@אלפא / alpha:** the α readout flashes: 'only α' / 'רק α'.

**D · Gamma and the light on the target**

- `T3` (silent, 0.6 s). Cross-fade to the ground: a target in Tel Aviv with its vertical, a 10 m building and the Sun (the chapter's t5-gamma scene).
- `d1` «גמא נקבעת על הקרקע: לפי השעה, העונה וקו הרוחב. ב-21 ביוני ב-10:30 בתל אביב היא 21.6 מעלות: בניין של 10 מטרים מטיל צל של 4 מטרים.»
  - EN: "Gamma is set on the ground, by hour, season and latitude. On June twenty-first at ten thirty in Tel Aviv it is twenty-one point six degrees: a ten-meter building casts a four-meter shadow."
  - **@הקרקע / ground:** the arc γ between the Sun and the vertical. **@ביוני / June:** date chip 'June 21, 10:30' / '21 ביוני, 10:30'. **@עשרים / twenty-one:** readout '21.6°'. **@בניין / building:** the building's shadow '4 m' / '4 מטרים' (violet).
- `d2` «בצהריים היא יורדת ל-8.6 מעלות, אבל לא לאפס. בצהריים, גמא שווה לקו הרוחב פחות נטיית השמש: קו הרוחב שהשמש עומדת בדיוק מעליו.»
  - EN: "At noon it drops to eight point six degrees, but never to zero. At noon, gamma is the latitude minus the Sun's declination: the latitude the Sun stands straight above."
  - The γ curve over the day (hours to the right). **@לשמונה / eight:** the curve's lowest point at noon: '8.6°', shadow '1.5 m'. **@לא / never:** a dashed line at 0, not reached: 'never zero' / 'אף פעם לא אפס'. **@לקו / latitude:** the formula card 'γ(noon) = |φ − δ|': φ lit, 'latitude' / 'קו רוחב'. **@נטיית / declination:** δ lit, 'solar declination: where the Sun is overhead' / 'נטיית השמש: שם השמש מעל הראש'.
- `d3` «תל אביב בקו רוחב 32, צפונית ל-23.44, ולכן השמש לעולם לא בדיוק מעליה. בדצמבר גמא בצהריים 55.5 מעלות: צל של 14.6 מטרים.»
  - EN: "Tel Aviv is at thirty-two degrees, north of twenty-three point four four, so the Sun is never straight overhead. In December, noon gamma is fifty-five point five: a fourteen point six meter shadow."
  - A latitude strip. **@שלושים / thirty-two:** Tel Aviv at '32°'. **@לעולם / never:** the band between '23.44° N' and '23.44° S' where the Sun can stand overhead; Tel Aviv is outside it. **@בדצמבר / December:** the December curve: noon '55.5°'. **@ארבעה / fourteen:** the building's shadow at December noon: '14.6 m' / '14.6 מטרים'.
- `d4` (hold 0.4 s) «בספר הקורס כתוב שבצהריים גמא היא אפס. זה נכון רק בין קווי הרוחב 23.44 צפון ודרום. בתל אביב, אף פעם.»
  - EN: "The course book says gamma is zero at noon. That holds only between twenty-three point four four north and south. In Tel Aviv, never."
  - A course book card (bookIcon): 'γ = 0 at 12:00' / 'γ = 0 ב-12:00'. **@בספר / book:** the card appears. **@רק / only:** the band of section d3 lights: 'only here' / 'רק כאן'. **@פעם / never:** the card is struck through over Tel Aviv.

**E · Attitude modes**

- `T4` (silent, 0.6 s). Cross-fade to the satellite with three wishes around it.
- `e1` «עכשיו הכול נפגש: המצלמה רוצה את המטרה, הפאנלים את השמש, ובמסלול נמוך הגרר מעניש כל משטח שפונה קדימה.»
  - EN: "Now it all meets: the camera wants the target, the panels want the Sun, and in low orbit, drag punishes every surface facing forward."
  - **@המצלמה / camera:** a camera ray to the target (`C.you`). **@הפאנלים / panels:** the panels toward the Sun. **@הגרר / drag:** thin air streaming at the front surfaces (`C.d`): 'drag' / 'גרר'.
- `e2` «בבטא של 20 מעלות, בהכוון צילום המצלמה על הנדיר, אבל החשמל 21% בלבד, והגרר מרבי.»
  - EN: "At a beta of twenty degrees, in imaging attitude the camera is on the nadir, but power is only twenty-one percent, and drag is maximal."
  - The chapter's t5-modes scene: four mode cards in reading order at β = 20°, each with a small attitude picture, a gold power bar and a pink drag bar. **@צילום / imaging:** card 'imaging' / 'צילום': the camera on the nadir. **@עשרים / twenty-one:** power bar '21%'. **@והגרר / drag:** drag bar full: 'maximum' / 'מרבי'.
- `e3` «במקסימום שמש החשמל קופץ ל-63%, יותר מפי שלושה, אבל המצלמה מביטה הצידה.»
  - EN: "In maximum-Sun attitude power jumps to sixty-three percent, over three times as much, but the camera looks sideways."
  - **@במקסימום / maximum-Sun:** card 'maximum Sun' / 'מקסימום שמש': the panels to the Sun. **@לשישים / sixty-three:** power bar '63%', a '× 3' chip. **@הצידה / sideways:** the camera ray off to the side.
- `e4` «במינימום גרר הפאנלים מקבילים לתנועה והמצלמה חוזרת לנדיר, אבל החשמל יורד ל-22%.»
  - EN: "In minimum-drag attitude the panels lie along the motion and the camera is back on the nadir, but power drops to twenty-two percent."
  - **@במינימום / minimum-drag:** card 'minimum drag' / 'מינימום גרר': the panels edge-on along the motion. **@לנדיר / nadir:** the camera back on the nadir. **@לעשרים / twenty-two:** power bar '22%', drag bar empty.
- `e5` «ובשיוט החשמל כמו במקסימום שמש, והגרר קטן בכשליש, כי בצל הפאנלים מסתובבים לקצה.»
  - EN: "And in cruise, power matches maximum Sun while drag falls by about a third, because in shadow the panels turn edge-on."
  - **@ובשיוט / cruise:** card 'cruise' / 'שיוט': in light like maximum Sun, in shadow the panels turn edge-on. **@בכשליש / third:** power bar '63%', drag bar about a third shorter than maximum Sun's. **@לקצה / edge-on:** the panels turning edge-on in the violet shadow arc.
- `e6` (hold 0.4 s) «כל מצב משפר דבר אחד ומקריב אחר. ואפילו את אלפא לבדה אי אפשר לחשב בלי שעון, מערכת צירים והכוון.»
  - EN: "Each mode gains one thing and gives up another. And even alpha alone needs a clock, a frame and an attitude."
  - **@משפר / gains:** each card gets a small gain chip and a loss chip. **@שעון / clock:** a clock glyph, **@מערכת / frame:** a frame glyph, **@והכוון / attitude:** an attitude glyph feed into an 'α' chip.

**F · Three takeaways; the chapter summary**

- `T5` (silent, 0.6 s). The takeaways frame.
- `f1` «שלושה דברים לקחת. אחד: בטא קובעת את הליקוי, אלפא את החשמל, וגמא את האור במטרה.»
  - EN: "Three things to take. One: beta sets the eclipse, alpha the power, and gamma the light on the target."
  - **@אחד / One:** item 1. **@בטא / beta:** the β arc with an eclipse glyph. **@אלפא / alpha:** the α arc with a battery. **@וגמא / gamma:** the γ arc with a lit target.
- `f2` «שניים: בטא תלויה רק במסלול ובתאריך. אלפא תלויה בהכוון, וההספק יחסי לקוסינוס שלה.»
  - EN: "Two: beta depends only on orbit and date. Alpha depends on attitude, and power follows its cosine."
  - **@שניים / Two:** item 2. **@אלפא / Alpha:** α's cosine curve. **@לקוסינוס / cosine:** the dots on it.
- `f3` (hold 0.4 s) «שלושה: גמא הכי קטנה בצהריים, ובתל אביב אף פעם לא אפס. ומצבי ההכוון הם פשרה בין המצלמה, החשמל והגרר.»
  - EN: "Three: gamma is smallest at noon, and never zero in Tel Aviv. And attitude modes trade camera, power and drag."
  - **@שלושה / Three:** item 3. **@בצהריים / noon:** γ's noon minimum, not touching zero. **@ומצבי / modes:** the four mode cards small.
- `f4` (hold 0.6 s) «בסיכום הפרק נחזור לפקודה ונבנה אותה מההתחלה: מתי, איפה, ולאן להביט.»
  - EN: "In the chapter summary we return to the command and build it from scratch: when, where, and where to look."
  - **@בסיכום / summary:** the command card returns. **@מתי / when:** its three empty lines light: 'when' / 'מתי', **@איפה / where:** 'where' / 'איפה', **@ולאן / look:** 'where to look' / 'לאן להביט'. Next card 'Next: the chapter summary' / 'בהמשך: סיכום הפרק'.
- `END` (silent, 0.8 s). Hold; fade.

### `ch06_summary` · סיכום הפרק: שעון, צירים והכוון

24 rows (19 narrated), 403 Hebrew words and 2,233 characters of `say` without niqqud; about 3:41 in English and 3:26 in Hebrew. 40 vocalized words. Poster: row `c6` at 0.9 (the finished command file beside the satellite tilted 20° right over Tel Aviv: four lines filled in (time: 08:30:00 UTC · GPS 08:30:18 · week 2,500 · 203,418 s; axes: ECEF to inertial by 203.4°; rotation: roll −20° about X, 183 km; Sun: γ ≈ 57°, batteries during the shot)).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, b1; B: b2, b3, b4, b5, c1; C: c2, c3, c4, c5; D: c6, d1, d2, d3.

Outline in `data/00-meta.json`: The video follows the meta outline: the command of the opening, step by step. The time line gives the moment in UTC and in GPS time (week and seconds, as the summary page does); MJD is named in section A. Suggested outline: "חוזרים לפקודת הצילום מהפתיחה ועוברים עליה שלב אחרי שלב: הרגע ב-UTC ובזמן GPS, הזמן הכוכבי שמעביר את המטרה מ-ECEF לאינרציאלית, ההכוון כגלגול של מינוס 20 מעלות, והשמש שקובעת אם יש חשמל ואור. בסוף: מה הפרק פישט, והגשר לסביבת החלל."

**S · Title**

- `S0` (silent, 1.0 s). Kicker 'Chapter 6 · Summary' / 'פרק 6 · סיכום' and the title 'A clock, frames and attitude' / 'שעון, צירים והכוון'.
- `s1` (hold 0.3 s) «כל הפרק השישי בסיפור אחד: איך הלוויין יודע מה השעה, איפה הוא, ולאן הוא מסתכל?»
  - EN: "All of chapter six in one story: how does a satellite know what time it is, where it is, and where it is looking?"
  - Three glyphs in reading order under the title: **@השעה / time:** a clock; **@איפה / where:** a set of axes with a satellite at the origin; **@מסתכל / looking:** a camera ray.

**A · What time is it?**

- `a1` «חוזרים לפקודה: ב-10:30:00 להטות את המצלמה 20 מעלות ימינה ולצלם. היא נראתה פשוטה. מסתתרות בה שלוש שאלות.»
  - EN: "Back to the command: at ten thirty, tilt the camera twenty degrees right and shoot. It looked simple. It hides three questions."
  - The satellite over the limb and the command card of the opening. **@לפקודה / command:** the card lights line by line. **@פשוטה / simple:** a chip 'looked simple' / 'נראתה פשוטה'. **@שלוש / three:** the card splits into three question chips: 'what time?' / 'מה השעה?', 'where?' / 'איפה?', 'where am I looking?' / 'לאן אני מסתכל?'.
- `a2` «מה השעה? אין שעון אחד. UT1 עוקב אחרי סיבוב כדור הארץ, ו-TAI סופר שניות אטומיות קבועות.»
  - EN: "What time? There is no single clock. UT1 follows the Earth's rotation, and TAI counts steady atomic seconds."
  - The first chip grows. **@מה / What:** 'What time?' / 'מה השעה?'. **@יו / UT1:** dial 'UT1' with the Earth. **@וטי / TAI:** dial 'TAI' with the atom.
- `a3` «UTC הוא TAI שהוזז ב-37 שניות, ומ-20 במאי 2027 הוא רציף. זמן GPS מקדים אותו ב-18 שניות, ו-MJD שומר כל רגע כמספר אחד.»
  - EN: "UTC is TAI shifted by thirty-seven seconds, continuous since May twentieth, twenty twenty-seven. GPS time runs eighteen seconds ahead of it, and MJD keeps each moment as one number."
  - The staircase of topic 1 (time to the right). **@יו / UTC:** 'UTC' steps to '37 s' and goes flat at '20 May 2027' / '20 במאי 2027'. **@ג׳י / GPS:** a parallel line 'GPS +18 s'. **@ואם / MJD:** an MJD counter: 'MJD 61,746.3542'.
- `a4` (hold 0.4 s) «והשעון חייב להיות מדויק, כי שנייה אחת היא 7 ק״מ על הקרקע.»
  - EN: "And the clock must be exact, because one second is seven kilometers on the ground."
  - The ground strip: **@מדויק / exact:** a stopwatch at one second. **@שבעה / seven:** the footprint slides '7 km' / '7 ק״מ'.

**B · Where am I? Where am I looking?**

- `T1` (silent, 0.6 s). The second chip grows.
- `b1` «איפה אני? נקודת האביב נותנת כיוון שלא זז. כדור הארץ מסתובב ביחס אליה כ-361 מעלות ביממה, והזווית שלו היא הזמן הכוכבי.»
  - EN: "Where am I? The vernal equinox gives a direction that does not move. The Earth turns about three hundred sixty-one degrees a day against it, and its angle is sidereal time."
  - **@איפה / Where:** 'Where am I?' / 'איפה אני?' and the Earth from above the pole. **@האביב / vernal:** the gold vernal-equinox arrow. **@כשלוש / three:** the Earth turns, readout 'about 361° a day' / 'כ-361 מעלות ביממה'. **@הכוכבי / sidereal:** the arc to Greenwich labelled 'sidereal time' / 'הזמן הכוכבי'.
- `b2` «המסלול מחושב במערכת האינרציאלית, המטרה קבועה ב-ECEF, והזמן הכוכבי מחבר ביניהן. ״ימינה״ מוגדר במערכת המסלולית, והמצלמה והפאנלים במערכת הגוף.»
  - EN: "The orbit is computed in the inertial frame, the target is fixed in ECEF, and sidereal time links them. Right is defined in the orbital frame, and the camera and panels in the body frame."
  - The four frames in one picture. **@האינרציאלית / inertial:** the inertial axes at the centre with the orbit. **@באי / ECEF:** the ECEF axes with the target on the ground, the sidereal-time arc linking them. **@ימינה / Right:** the dashed orbital frame on the satellite, with an arrow 'right' / 'ימינה' to the satellite's right as it looks forward. **@הגוף / body:** the solid body frame with the camera and the panels.
- `b3` «לאן אני מסתכל? ההכוון הוא מערכת הגוף ביחס למסלולית. ״20 מעלות ימינה״ הוא גלגול של מינוס 20 מעלות.»
  - EN: "Where am I looking? Attitude is the body frame relative to the orbital frame. Twenty degrees right is a roll of minus twenty degrees."
  - The third chip grows. **@מסתכל / looking:** 'Where am I looking?' / 'לאן אני מסתכל?'. **@ההכוון / Attitude:** the body frame tilts from the dashed frame: 'attitude' / 'הכוון'. **@גלגול / roll:** a roll dial at '−20°' ('20°−' in Hebrew).
- `b4` «עוקב כוכבים וג׳ירוסקופ אומרים ללוויין לאן הוא פונה, וגלגלי תנע מסובבים אותו בלי דלק, עד שצריך לפרוק את התנע.»
  - EN: "A star tracker and a gyroscope tell the satellite where it faces, and reaction wheels turn it without fuel, until their momentum must be dumped."
  - **@עוקב / star:** a star-tracker sight line and a gyro glyph inside the body. **@וגלגלי / wheels:** a reaction wheel spinning, the body turning the other way. **@לפרוק / dumped:** the wheel's speed bar fills to the top and drains through a magnetorquer coil.
- `b5` (hold 0.4 s) «והשמש: בטא קובעת אם הלוויין בצל, אלפא כמה חשמל, וגמא אם המטרה מוארת. מצב ההכוון הוא הפשרה.»
  - EN: "And the Sun: beta decides if the satellite is in shadow, alpha how much power, and gamma whether the target is lit. The attitude mode is the compromise."
  - The three Sun arcs of topic 5 on one small picture. **@בטא / beta:** β with a shadow glyph. **@אלפא / alpha:** α with a battery. **@וגמא / gamma:** γ with a lit target. **@הפשרה / compromise:** a mode card between them: 'compromise' / 'פשרה'.

**C · The command file**

- `T2` (silent, 0.6 s). Clear to an empty command file with four lines, in reading order: 'Time' / 'זמן', 'Axes' / 'צירים', 'Rotation' / 'סיבוב', 'Sun' / 'שמש'.
- `c1` «ועכשיו תיק הפקודה. יום שלישי, 7 בדצמבר 2027, 10:30 שעון ישראל, הן 08:30 UTC.»
  - EN: "Now the command file. Tuesday, December seventh, twenty twenty-seven, ten thirty Israel time, is eight thirty UTC."
  - **@תיק / file:** the file's header 'Command file' / 'תיק פקודה'. **@בדצמבר / December:** line 1 fills: 'Tuesday, December 7, 2027' / 'יום שלישי, 7 בדצמבר 2027'. **@שמונה / eight:** '10:30 Israel = 08:30:00 UTC' / '10:30 ישראל = 08:30:00 UTC'.
- `c2` «בזמן GPS: 08:30:18, שבוע 2,500, 203,418 שניות מתחילתו. מי ששוכח את 18 השניות מזיז את התמונה כ-127 ק״מ.»
  - EN: "In GPS time that is eight thirty and eighteen seconds: week two thousand five hundred, two hundred three thousand four hundred eighteen seconds in. Forget the eighteen seconds, and the image moves a hundred twenty-seven kilometers."
  - **@ג׳י / GPS:** line 1 continues: 'GPS 08:30:18'. **@שבוע / week:** 'week 2,500 · 203,418 s' / 'שבוע 2,500 · 203,418 שניות', and 'MJD 61,746.3542'. **@ששוכח / Forget:** a pink warning beside it: 'forget the 18 s: 127 km' / 'שוכחים 18 שניות: 127 ק״מ', with the footprint sliding off the target on a small ground strip.
- `c3` «הזמן הכוכבי בגריניץ׳ הוא 203.4 מעלות: הסיבוב שמעביר את המטרה מ-ECEF לאינרציאלית. ומשם למערכת המסלולית, שבה ״ימינה״ מוגדר.»
  - EN: "Sidereal time at Greenwich is two hundred three point four degrees: the turn that takes the target from ECEF to the inertial frame. From there, into the orbital frame, where right is defined."
  - Line 2 fills. **@בגריניץ׳ / Greenwich:** 'GMST 203.4°' with the Earth and the arc. **@מאי / ECEF:** the target dot jumps from the ECEF frame to the inertial frame: 'ECEF to inertial' / 'מ-ECEF לאינרציאלית'. **@המסלולית / orbital:** then into the dashed orbital frame: 'right is here' / 'כאן מוגדר ימינה'.
- `c4` «גלגול של מינוס 20 מעלות סביב X מטה את המצלמה 183 ק״מ מהעקבה. עוקב הכוכבים מודד, והגלגלים מסובבים.»
  - EN: "A roll of minus twenty degrees about X tilts the camera a hundred eighty-three kilometers off the track. The star tracker measures it, and the wheels turn it."
  - Line 3 fills. **@גלגול / roll:** 'roll −20° about X' / 'גלגול מינוס 20 מעלות סביב X'; the model tilts. **@מאה / hundred:** the footprint lands 183 km right of the track. **@עוקב / star:** the star-tracker glyph lights. **@והגלגלים / wheels:** the wheel glyph spins.
- `c5` «השמש: גמא במטרה כ-57 מעלות. המטרה מוארת, אבל בניין של 10 מטרים מטיל צל של כ-15 מטרים. גם בצהריים, רק 54.7.»
  - EN: "The Sun: gamma at the target is about fifty-seven degrees. The target is lit, but a ten-meter building casts a fifteen-meter shadow. Even at noon, gamma only falls to fifty-four point seven."
  - Line 4 fills. **@גמא / gamma:** 'γ about 57°' / 'γ כ-57 מעלות', the Sun low over the target. **@בניין / building:** a 10 m building with a '15 m' / '15 מטרים' shadow. **@בצהריים / noon:** a noon chip: 'noon only 54.7°' / 'בצהריים רק 54.7 מעלות'.
- `c6` (hold 0.4 s) «בזמן הצילום המצלמה קובעת את ההכוון, והמצברים מכסים את החשמל. לפניו ואחריו, מקסימום שמש או שיוט.»
  - EN: "During the shot the camera sets the attitude and the batteries cover the power. Before and after it, maximum Sun or cruise."
  - **@המצלמה / camera:** a camera icon sets the attitude for a short block of minutes on a time strip. **@והמצברים / batteries:** a battery icon drains a little during the block. **@לפניו / Before:** before and after it the strip reads 'maximum Sun or cruise' / 'מקסימום שמש או שיוט'. The file is complete. Poster frame.

**D · Simplifications; the next chapter**

- `T3` (silent, 0.6 s). The file shrinks to the side.
- `d1` «הפרק פישט: המעבר האמיתי צריך גם את תנודות הציר של כדור הארץ ואת UT1, מחשבי לוויינים עובדים בקווטרניונים, ותורת היחסות מחכה לפרק 11.»
  - EN: "The chapter simplified: the real transformation also needs the slow wobble of the Earth's axis and UT1, satellite computers use quaternions, and relativity waits for chapter eleven."
  - A short list 'simplified here' / 'פישטנו כאן'. **@פישט / simplified:** the list appears. **@בקווטרניונים / quaternions:** item 'quaternions' / 'קווטרניונים' (after 'the axis wobble and UT1' / 'תנודות הציר ו-UT1'). **@היחסות / relativity:** item 'relativity: chapter 11' / 'תורת היחסות: פרק 11'.
- `d2` (hold 0.4 s) «שעון, מערכות צירים והכוון: טעות באחד מהם היא תמונה של מקום אחר.»
  - EN: "A clock, frames and an attitude: a mistake in any one of them is a picture of somewhere else."
  - **@שעון / clock:** the clock, axes and attitude glyphs in a row. **@טעות / mistake:** one of them flickers `C.d`. **@מקום / somewhere:** the camera footprint lands on a different place: 'somewhere else' / 'מקום אחר'.
- `d3` (hold 0.6 s) «אבל הלוויין לא לבד שם למעלה. שאריות אטמוספרה, קרינה, חלקיקים מהשמש ושדה מגנטי פוגשים אותו בכל הקפה. בפרק הבא: סביבת החלל.»
  - EN: "But the satellite is not alone up there. Leftover air, radiation, particles from the Sun and a magnetic field meet it every lap. Next chapter: the space environment."
  - The satellite on its orbit, zoomed out. **@לבד / alone:** it is alone; then thin air streaks, **@קרינה / radiation:** radiation rays and particles from the Sun, and magnetic field lines appear around it. **@בפרק / Next:** next-chapter card 'Next chapter: the space environment' / 'בפרק הבא: סביבת החלל'.
- `END` (silent, 0.8 s). Hold; fade.

## Pronunciation list for a test recording

The seven scripts send 310 words to the Hebrew voice with niqqud (in `say` only, never in the caption): 151
different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading.
Before the real takes, record the test text below once with the chosen voice and listen for every word of the table; a
word the voice still gets wrong needs a different spelling in `say` (the caption does not change). The readings of the
forms that chapters 1 to 5 already used (הַקָּפָה, עִקְבָה, הֶלְיוֹסִינְכְרוֹנִי, גֵּאוֹסְטַצְיוֹנָרִי, מִסְפָּרִים and others) are the same as there.

| Word in `say` | Intended reading | Why it is vocalized | Uses | A sentence that holds it |
|---|---|---|---|---|
| אוֹילֶר | oyler | name: Euler | 1: t4.a2 | מתארים אותו בשלוש זוויות אוֹילֶר: גלגול סביב איקס, עִלְרוּד סביב וואי, וְסִבְסוּב סביב זֶד. |
| אוֹמֶגָה | omega | name of a Greek letter | 1: t4.d2 | תנע זוויתי, אֶל, שווה אַיי כפול אוֹמֶגָה: מומנט ההתמדה כפול קצב הסיבוב. |
| אַחֵר | acher | homograph: acher (another) vs achar (after) | 2: t5.e6, summary.d2 | כל מצב משפר דבר אחד ומקריב אַחֵר. |
| אָטוֹמִי | atomi | loanword: atomi (atomic); the bare letters can be read atumi (opaque) | 4: t1.b7, t1.c1, t1.e1, t1.e1 | הוא שעון אָטוֹמִי, שֶׁהוּזַז בשניות שְׁלֵמוֹת. |
| אֲטוֹמִיּוֹת | atomiyot | loanword: atomi (atomic); the bare letters can be read atumi (opaque) | 1: summary.a2 | יו טי אחת עוקב אחרי סיבוב כדור הארץ, וטי אֵיי אַיי סופר שניות אֲטוֹמִיּוֹת קבועות. |
| אָטוֹמִית | atomit | loanword: atomi (atomic); the bare letters can be read atumi (opaque) | 1: t1.b3 | זו פְּשָׁרָה: השנייה שלו אָטוֹמִית. |
| אֵיי | ei (the letter A) | a Latin letter said by its name | 4: t1.b1, t1.e1, summary.a2, summary.a3 | השעון השני, טי אֵיי אַיי, הוא הזמן הָאָטוֹמִי: שנייה היא יותר מתשעה מיליארד מחזורים של קרינת צֶסְיוּם, תמיד. |
| אַיי | ai (the letter I) | a Latin letter said by its name | 6: t1.b1, t1.e1, t3.b1, t4.d2 ... | השעון השני, טי אֵיי אַיי, הוא הזמן הָאָטוֹמִי: שנייה היא יותר מתשעה מיליארד מחזורים של קרינת צֶסְיוּם, תמיד. |
| אֶל | el | homograph: el (to; also the name of the letter L) vs al (do not) | 6: t2.a2, t2.b2, t2.c4, t2.d1 ... | כדי לחזור אֶל מתחת לשמש צריך להסתובב עוד כְּמַעֲלָה, וזה לוקח כמעט ארבע דקות. |
| אַלְפָא | alfa | name of a Greek letter | 9: t5.a2, t5.a3, t5.c1, t5.c3 ... | אַלְפָא: בין השמש לניצב לַפָּאנֵלִים, ציר איקס של הגוף. |
| אַלְפִּית | alpit | rare form: alpit (a thousandth) | 1: t1.a1 | לכן שגיאת שעון היא שגיאת מקום: אַלְפִּית שנייה היא שבעה מטרים. |
| אִם | im | homograph: im (if) vs em (a mother) | 3: opening.d3, summary.b5, summary.b5 | ותדעו לומר, לפי שלוש זוויות שמש, אִם יש ללוויין חשמל וְאִם המטרה מוּאֶרֶת. |
| אֶם | em (the letter M) | a Latin letter said by its name | 3: t1.d3, t1.d6, t1.e3 | אֶם ג׳יי די הוא התאריך הַיּוּלְיָאנִי פחות שְׁנֵי מיליון ארבע מאות אלף, נקודה חמש: מִסְפָּר קצר יותר, שמתחלף בחצות. |
| אֶף | ef (the letter F) | a Latin letter said by its name; the bare letters read af (nose; also) | 7: t3.c1, t3.c4, t3.c5, t3.e6 ... | לכן יש מערכת שנייה, אי סי אי אֶף, שקבועה בכדור הארץ ומסתובבת איתו. |
| בָּאִינֶרְצְיָאלִית | ba-inertsyalit | technical loanword (inertial) | 2: t3.c3, t3.e6 | בָּאִינֶרְצְיָאלִית כדור הארץ מסתובב תשעים מעלות, ותל אביב נעה באפס נקודה שלוש תשע קילומטר בשנייה. |
| בָּאֶלִיפְּסָה | ba-elipsa | loanword: elipsa (an ellipse) | 1: t3.d5 | בָּאֶלִיפְּסָה שומרים את זֶד על הנדיר, ואיקס ניצב לו. |
| בְּאַלְפִּית | be-alpit | rare form: alpit (a thousandth) | 1: t1.a4 | במאה העשרים היממה הייתה ארוכה מזה בְּאַלְפִּית שנייה עד שתיים, ובפחות מִשְּׁנָתַיִים זה מצטבר לשנייה שְׁלֵמָה. |
| בְּבֵטָא | be-veta | name of a Greek letter | 1: t5.e2 | בְּבֵטָא של עשרים מעלות, בְּהֶכְוֵון צילום המצלמה על הנדיר, אבל החשמל עשרים ואחד אחוז בלבד, והגרר מְרַבִּי. |
| בִּגְרִינִיץ׳ | bi-grinich | name: Greenwich | 1: summary.c3 | הזמן הכוכבי בִּגְרִינִיץ׳ הוא מאתיים ושלוש נקודה ארבע מעלות: הסיבוב שמעביר את המטרה מאי סי אי אֶף לָאִינֶרְצְיָאלִית. |
| בְּהֶכְוֵון | be-hekhven | homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction) | 3: t5.a3, t5.e2, t5.f2 | רק אַלְפָא תלויה בְּהֶכְוֵון. |
| בַּהֶלְיוֹסִינְכְרוֹנִי | ba-helyo-sinkhroni | technical loanword (sun-synchronous) | 1: t5.b3 | בַּהֶלְיוֹסִינְכְרוֹנִי של עשר וחצי בֵּטָא כמעט קבועה, בין שבע עשרה לעשרים ושבע מעלות, וכשלושים וארבע דקות מכל מאה עוברות בצל. |
| בְּהַקָּפָה | be-hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 4: t3.f3, t4.c6, t5.b4, t5.c3 | שלושה: על הלוויין, המסלולית מסתובבת פעם בְּהַקָּפָה, ומערכת הגוף צמודה למבנה. |
| בֵּטָא | beta | name of a Greek letter | 8: t5.a2, t5.a3, t5.b1, t5.b3 ... | בֵּטָא: בין השמש למישור המסלול. |
| בִּכְשְׁלִישׁ | bi-khshlish | prefixed form: bi-khe-shlish (by about a third) | 1: t5.e5 | ובשיוט החשמל כמו במקסימום שמש, והגרר קטן בִּכְשְׁלִישׁ, כי בצל הַפָּאנֵלִים מסתובבים לקצה. |
| בְּמַאי | be-may | homograph: be-may (in May) vs bamai (a director) | 2: t1.b6, summary.a3 | לכן הוּחְלַט: מעשרים בְּמַאי אלפיים עשרים ושבע אין עוד שניות מְעוּבָּרוֹת. |
| בַּמֶּה | ba-me | homograph: ba-me (on what) vs bama (a stage) | 2: t4.s1, t4.d1 | הנושא הרביעי, בקיצור: איך הלוויין יודע לאן הוא פּוֹנֶה, ואיך הוא מסתובב בלי בַּמֶּה להיאחז? |
| בְּמֶרְץ | be-merts | homograph: be-merts (in March) vs be-merets (vigorously) | 2: t2.c3, t2.c4 | השמש חוֹצָה את הקו הזה פעמיים בשנה, בימי השוויון: בעשרים בְּמֶרְץ ובעשרים ושלושה בספטמבר. |
| בְּסֵפֶר | be-sefer | homograph: sefer (a book) vs sapar (a barber) / safar (counted) | 4: t2.b5, t3.b4, t3.e2, t5.d4 | שִׂימוּ לב: הנטייה לא נמדדת ביחס לקו הַמַּשְׁוֶוה, כמו שכתוב בְּסֵפֶר הקורס. |
| בַּפוֹרְמָט | ba-format | loanword: format | 1: t1.c6 | התקלה כולה בַּפוֹרְמָט. |
| בִּקְוָוטֶרְנְיוֹנִים | bi-kvaternyonim | technical loanword (quaternions) | 1: summary.d1 | הפרק פִּישֵּׁט: המעבר האמיתי צריך גם את תנודות הציר של כדור הארץ ואת יו טי אחת, מחשבי לוויינים עובדים בִּקְוָוטֶרְנְיוֹנִים, ותורת היחסות מחכה לפרק אחת עשרה. |
| בָּרִיק | ba-rik | homograph: ba-rik (in a vacuum) vs barik / brik | 1: opening.b5 | והשאלה השלישית: איך בכלל מסתובבים בָּרִיק, כשאין במה להיאחז ואין במה לדחוף? |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'o-statsyonari | technical loanword (geostationary) | 2: t3.c4, t3.c5 | ולוויין גֵּאוֹסְטַצְיוֹנָרִי טס בה בשלוש נקודה אפס שבע קילומטר בשנייה. |
| גָּדֵל | gadel | homograph: gadel (grows) vs gadal (grew) | 1: t2.d2 | הוא גָּדֵל בקצב קבוע: קצת יותר מחמש עשרה מעלות בשעה, וסיבוב שָׁלֵם ועוד מַעֲלָה אחת בעשרים וארבע שעות. |
| גִּינֵאָה | gine'a | name: Guinea | 1: t3.c2 | ציר איקס עובר בקו הַמַּשְׁוֶוה בקו אורך אפס, במפרץ גִּינֵאָה. |
| גַּלְגַּל | galgal | homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll) | 2: t4.d3, t4.d6 | לכן שמים בו גַּלְגַּל עם מנוע. |
| גַּלְגַּלִּים | galgalim | homograph: galgalim (wheels) vs gilgulim (rolls, incarnations) | 2: t4.d6, t4.f3 | בטלסקופ האבל ארבעה גַּלְגַּלִּים של ארבעים וחמישה קילוגרם מסובבים אחד עשר טון. |
| גַּמָּא | gama | name of a Greek letter | 7: t5.a2, t5.d1, t5.d2, t5.d3 ... | גַּמָּא: בין השמש לָאֲנָךְ במטרה. |
| גְּרִינִיץ׳ | grinich | name: Greenwich | 2: t2.d1, t2.e3 | הזמן הכוכבי הוא הזווית מנקודת האביב אֶל קו האורך של גְּרִינִיץ׳. |
| הָאָטוֹמִי | ha-atomi | loanword: atomi (atomic); the bare letters can be read atumi (opaque) | 3: t1.b1, t1.b5, t1.c2 | השעון השני, טי אֵיי אַיי, הוא הזמן הָאָטוֹמִי: שנייה היא יותר מתשעה מיליארד מחזורים של קרינת צֶסְיוּם, תמיד. |
| הָאִינֶרְצְיָאלִית | ha-inertsyalit | technical loanword (inertial) | 3: t3.b1, t3.f2, summary.b2 | המערכת הראשונה: הָאִינֶרְצְיָאלִית, אי סי אַיי. |
| הַאִם | ha'im | homograph: ha'im (whether) vs ha-em (the mother) | 2: t5.a1, t5.a1 | לפני הצילום, שלוש שאלות: הַאִם הלוויין באור? |
| הַגַּלְגַּל | ha-galgal | homograph: galgal (a wheel) vs gilgel (rolled) / gilgul (roll) | 3: t4.d4, t4.d5, t4.e2 | בולמים את הַגַּלְגַּל, והלוויין נעצר בזווית החדשה. |
| הַגַּלְגַּלִּים | ha-galgalim | homograph: galgalim (wheels) vs gilgulim (rolls, incarnations) | 1: t4.e6 | וזו הלולאה: חיישנים מודדים, המחשב מַשְׁוֶוה, הַגַּלְגַּלִּים מתקנים, והמוטות או המנועים מרוקנים אותם, כמה פעמים בשנייה. |
| הַג׳ִירוֹסְקוֹפּ | ha-jiroskop | loanword: jiroskop (a gyroscope) | 2: t4.c5, t4.c7 | הַג׳ִירוֹסְקוֹפּ שונה. |
| הַהֶכְוֵון | ha-hekhven | homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction) | 4: t5.f3, summary.b3, summary.b5, summary.c6 | ומצבי הַהֶכְוֵון הם פְּשָׁרָה בין המצלמה, החשמל והגרר. |
| הַהֶלְיוֹסִינְכְרוֹנִי | ha-helyo-sinkhroni | technical loanword (sun-synchronous) | 1: opening.d4 | הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עִקְבַת הקרקע והליקוי, והמסלול הַהֶלְיוֹסִינְכְרוֹנִי. |
| הַהַקָּפָה | ha-hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 1: t5.c4 | במסלול דמדומים, סִבְסוּב של מָאתַיִים ושבעים מעלות מפנה את הַפָּאנֵלִים הצידה, ישר לשמש: מאה אחוז כל הַהַקָּפָה, והמצלמה עדיין על הנדיר. |
| הוּחְלַט | huchlat | passive form: huchlat (it was decided) | 1: t1.b6 | לכן הוּחְלַט: מעשרים בְּמַאי אלפיים עשרים ושבע אין עוד שניות מְעוּבָּרוֹת. |
| הוּפְעַל | huf'al | passive form: huf'al (was started) | 1: t1.c2 | הוא הוּפְעַל באלף תשע מאות ושמונים, ומאז הוא מפגר אחרי הזמן הָאָטוֹמִי בתשע עשרה שניות בדיוק. |
| הוּרְכַּב | hurkav | passive form: hurkav (was mounted) | 1: t3.e3 | לכל רכיב יש בה מִסְפָּרִים קבועים, מהיום שבו הוּרְכַּב. |
| הַטֵּה | hate | imperative: hate (tilt!) vs hita (he tilted) | 1: opening.s1 | תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה עשר שלושים ואפס שניות הַטֵּה את המצלמה עשרים מעלות ימינה, וְצַלֵּם. |
| הַיּוּלְיָאנִי | ha-yulyani | loanword: yulyani (Julian) | 2: t1.d2, t1.d3 | התאריך הַיּוּלְיָאנִי, ג׳יי די, סוֹפֵר ימים, כולל שֶׁבֶר של יום. |
| הֶכְוֵון | hekhven | homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction) | 6: opening.d2, t3.f4, t4.a1, t4.c1 ... | תדעו לבחור מערכת צירים לכל עבודה, ולתאר הֶכְוֵון בשלוש זוויות: גלגול, עִלְרוּד וְסִבְסוּב. |
| הַמִּילְקָה | ha-milka | rare word: milka (the ecliptic) | 2: t2.c1, t2.c2 | המסלול שהיא מציירת בשמיים הוא מישור הַמִּילְקָה. |
| הַמִּסְפָּר | ha-mispar | homograph: mispar (number) vs mesaper (tells) | 1: t1.d4 | בחצות של אותו יום הַמִּסְפָּר הוא חמישים ואחד אלף חמש מאות חמישים ושלוש. |
| הַמְּרַבִּי | ha-merabi | homograph: merabi (maximal) vs marbe (increases) / ribi (interest) | 1: t5.c1 | ההספק שווה להספק הַמְּרַבִּי, כשהשמש פוגעת חזיתית, כפול קוֹסִינוּס אַלְפָא. |
| הַמַּשְׁוֶוה | ha-mashve | the bare word can be read mishve / hishva: mashve (the equator) | 3: t2.b5, t2.c4, t3.c2 | שִׂימוּ לב: הנטייה לא נמדדת ביחס לקו הַמַּשְׁוֶוה, כמו שכתוב בְּסֵפֶר הקורס. |
| הַסְּקָאלָה | ha-skala | loanword: skala (a scale) | 1: t1.c6 | הַסְּקָאלָה תקינה. |
| הַפָּאנֵל | ha-panel | loanword: panel (a solar panel) | 1: t5.c2 | לכן בארבעים וחמש מעלות הַפָּאנֵל נותן שבעים ואחד אחוז, ולא חצי. |
| הַפָּאנֵלִים | ha-panelim | loanword: panel (a solar panel) | 10: opening.c7, t3.e2, t3.e2, t4.a5 ... | ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הַפָּאנֵלִים ועל המטרה? |
| הַפוֹרְמָטִים | ha-formatim | loanword: format | 1: t1.d1 | ועכשיו הַפוֹרְמָטִים. |
| הַפְּשָׁרָה | ha-pshara | homograph: pshara (a compromise) vs hafshara (thawing) | 1: summary.b5 | מצב הַהֶכְוֵון הוא הַפְּשָׁרָה. |
| הַקָּפָה | hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 3: t3.d3, t3.d3, summary.d3 | המערכת נוסעת עם הלוויין ומסתובבת איתו: רבע הַקָּפָה, תשעים מעלות. |
| הַקָּפוֹת | hakafot | the bare word can be read hekefot: hakafot (laps, orbits) | 1: t4.e3 | בהפרעה של מאה מיליוניות ניוטון מטר זה קורה אחרי שבע עשרה וחצי שעות, כאחת עשרה הַקָּפוֹת. |
| הָרֶצֶף | ha-retsef | homograph: retsef (continuity) vs ritsef (paved) | 1: t4.f2 | עוקב הכוכבים מדויק, וְהַג׳ִירוֹסְקוֹפּ ממלא את הָרֶצֶף. |
| וְאִם | ve-im | homograph: im (if) vs em (a mother) | 1: opening.d3 | ותדעו לומר, לפי שלוש זוויות שמש, אִם יש ללוויין חשמל וְאִם המטרה מוּאֶרֶת. |
| וְאֶם | ve-em (and the letter M) | a Latin letter said by its name | 1: summary.a3 | זמן ג׳י פי אס מקדים אותו בשמונה עשרה שניות, וְאֶם ג׳יי די שומר כל רגע כְּמִסְפָּר אחד. |
| וּבֵטָא | u-veta | name of a Greek letter | 1: t5.b1 | הלוויין יכול להסתובב איך שירצה, וּבֵטָא לא תזוז. |
| וּבְסֵפֶר | u-ve-sefer | homograph: sefer (a book) vs sapar (a barber) / safar (counted) | 1: t1.d6 | וּבְסֵפֶר הקורס התשובה היא שמונה נקודה שמונה שבע חמש. |
| וְגַלְגַּלֵּי | ve-galgalei | construct state: galgalei (wheels of); the bare word can be read gilgulei | 1: summary.b4 | עוקב כוכבים וְג׳ִירוֹסְקוֹפּ אומרים ללוויין לאן הוא פּוֹנֶה, וְגַלְגַּלֵּי תנע מסובבים אותו בלי דלק, עד שצריך לפרוק את התנע. |
| וְגַמָּא | ve-gama | name of a Greek letter | 3: t5.a3, t5.f1, summary.b5 | בֵּטָא שייכת למסלול, וְגַמָּא לקרקע. |
| וְג׳ִירוֹסְקוֹפּ | ve-jiroskop | loanword: jiroskop (a gyroscope) | 1: summary.b4 | עוקב כוכבים וְג׳ִירוֹסְקוֹפּ אומרים ללוויין לאן הוא פּוֹנֶה, וְגַלְגַּלֵּי תנע מסובבים אותו בלי דלק, עד שצריך לפרוק את התנע. |
| וְהַאִם | ve-ha'im | homograph: ha'im (whether) vs ha-em (the mother) | 1: t5.a1 | וְהַאִם המטרה מוּאֶרֶת? |
| וְהַגַּלְגַּלִּים | ve-ha-galgalim | homograph: galgalim (wheels) vs gilgulim (rolls, incarnations) | 1: summary.c4 | עוקב הכוכבים מודד, וְהַגַּלְגַּלִּים מסובבים. |
| וְהַג׳ִירוֹסְקוֹפּ | ve-ha-jiroskop | loanword: jiroskop (a gyroscope) | 1: t4.f2 | עוקב הכוכבים מדויק, וְהַג׳ִירוֹסְקוֹפּ ממלא את הָרֶצֶף. |
| וְהֶכְוֵון | ve-hekhven | homograph: hekhven (attitude, the chapter's term) vs ha-kivun (the direction) | 2: t5.e6, summary.d2 | ואפילו את אַלְפָא לבדה אי אפשר לחשב בלי שעון, מערכת צירים וְהֶכְוֵון. |
| וְהַמַּשְׁוֶוה | ve-ha-mashve | the bare word can be read mishve / hishva: mashve (the equator) | 1: t2.c2 | הַמִּילְקָה וְהַמַּשְׁוֶוה השמימי נוטים זה מזה באותה זווית, ולכן הם נחתכים בקו ישר אחד. |
| וְהַפָּאנֵלִים | ve-ha-panelim | loanword: panel (a solar panel) | 2: t4.a3, summary.b2 | כששלושתן אפס, המערכות מתלכדות: המצלמה לנדיר, וְהַפָּאנֵלִים קדימה. |
| וְזֶד | ve-zed | a Latin letter said by its name; the bare letters can be read zad | 1: t3.a2 | מערכת צירים היא ראשית ושלושה צירים ניצבים: איקס, וואי וְזֶד. |
| וְנִרְאֶה | ve-nir'e | homograph: nir'e (looks; we will see) vs nir'a (was seen) | 1: opening.c2 | וְנִרְאֶה איך הוא מודד לאן הוא פּוֹנֶה, ואיך הוא מְשַׁנֶּה את זה. |
| וְסִבְסוּב | ve-sivsuv | technical term: sivsuv (yaw) | 4: opening.d2, t4.a2, t4.a5, t4.f1 | תדעו לבחור מערכת צירים לכל עבודה, ולתאר הֶכְוֵון בשלוש זוויות: גלגול, עִלְרוּד וְסִבְסוּב. |
| וּפוֹרְמָט | u-format | loanword: format | 1: t1.e3 | שלושה: סְקָאלָה קובעת איך מודדים, וּפוֹרְמָט רק איך מציגים. |
| וְצַלֵּם | ve-tsalem | imperative: tsalem (shoot!) vs tselem (an image) / tsalam (a photographer) | 1: opening.s1 | תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה עשר שלושים ואפס שניות הַטֵּה את המצלמה עשרים מעלות ימינה, וְצַלֵּם. |
| זֶד | zed (the letter Z) | a Latin letter said by its name; the bare letters can be read zad | 6: t3.b1, t3.c2, t3.d2, t3.d5 ... | הראשית במרכז כדור הארץ, ציר זֶד לקוטב הצפוני, ציר איקס לנקודת האביב, וציר וואי משלים. |
| חוֹצָה | chotsa | gender homograph: chotsa (crosses, feminine) vs chotse | 2: t2.c3, t2.c4 | השמש חוֹצָה את הקו הזה פעמיים בשנה, בימי השוויון: בעשרים בְּמֶרְץ ובעשרים ושלושה בספטמבר. |
| כָּבֵד | kaved | homograph: kaved (heavy) vs kibed (honored) | 1: t4.d5 | הַגַּלְגַּל לא צריך להיות כָּבֵד: הוא מפצה במהירות. |
| כְּמִסְפָּר | ke-mispar | homograph: mispar (number) vs mesaper (tells) | 2: opening.d1, summary.a3 | בסוף הפרק תדעו להמיר שעה משעון לשעון, ולכתוב רגע אחד כְּמִסְפָּר אחד. |
| כְּמַעֲלָה | ke-ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 3: t2.a2, t2.c1, t3.b4 | כדי לחזור אֶל מתחת לשמש צריך להסתובב עוד כְּמַעֲלָה, וזה לוקח כמעט ארבע דקות. |
| לָאִינֶרְצְיָאלִית | la-inertsyalit | technical loanword (inertial) | 1: summary.c3 | הזמן הכוכבי בִּגְרִינִיץ׳ הוא מאתיים ושלוש נקודה ארבע מעלות: הסיבוב שמעביר את המטרה מאי סי אי אֶף לָאִינֶרְצְיָאלִית. |
| לָאֲנָךְ | la-anakh | rare word: anakh (a vertical line, a perpendicular) | 1: t5.a2 | גַּמָּא: בין השמש לָאֲנָךְ במטרה. |
| לִגְרִינִיץ׳ | li-grinich | name: Greenwich | 1: t3.c6 | והזווית בין שני צירי האיקס, מנקודת האביב לִגְרִינִיץ׳, היא הזמן הכוכבי. |
| לְמִסְפַּר | le-mispar (construct) | construct state: mispar ha-... (the number of); the bare word can be read le-saper | 1: t1.c5 | בשידור, לְמִסְפַּר השבוע יש רק עשר סִיבִיּוֹת, ולכן הוא מתאפס כל אלף עשרים וארבעה שבועות: כמעט עשרים שנים. |
| לַמַּשְׁוֶוה | la-mashve | the bare word can be read mishve / hishva: mashve (the equator) | 1: t2.b5 | הציר תמיד ניצב לַמַּשְׁוֶוה. |
| לָעִקְבָה | la-ikva | homograph: ikva (track) vs Aqaba (the city) | 1: t3.e5 | מערכת הגוף מסתובבת, המסלולית נשארת, והמצלמה מביטה מאה שמונים ושלושה קילומטר מימין לָעִקְבָה. |
| לַפָּאנֵלִים | la-panelim | loanword: panel (a solar panel) | 1: t5.a2 | אַלְפָא: בין השמש לניצב לַפָּאנֵלִים, ציר איקס של הגוף. |
| לַקּוֹסִינוּס | la-kosinus | technical loanword (cosine) | 1: t5.f2 | אַלְפָא תלויה בְּהֶכְוֵון, וההספק יחסי לַקּוֹסִינוּס שלה. |
| מֵאֶפֶס | me-efes | homograph: me-efes (than zero) vs me'apes (resets) | 1: t1.b4 | ומדי פעם מוסיפים לו שנייה מְעוּבֶּרֶת, כדי שלא יתרחק מכדור הארץ ביותר מֵאֶפֶס נקודה תשע שניות. |
| מְאַפֵּס | me'apes | homograph: me'apes (resets) vs me-efes (than zero) | 1: t4.c7 | לכן הַג׳ִירוֹסְקוֹפּ נותן רֶצֶף, ועוקב הכוכבים מְאַפֵּס את השגיאה שלו בכל פעם שהוא רואה שמיים. |
| מָאתַיִים | matayim | number word: matayim (two hundred); the bare letters can be read me'atayim | 1: t5.c4 | במסלול דמדומים, סִבְסוּב של מָאתַיִים ושבעים מעלות מפנה את הַפָּאנֵלִים הצידה, ישר לשמש: מאה אחוז כל הַהַקָּפָה, והמצלמה עדיין על הנדיר. |
| מַגְנֶטוֹמֶטֶר | magnetometer | technical loanword (magnetometer) | 1: t4.c4 | מַגְנֶטוֹמֶטֶר של מַעֲלָה, שמונה נקודה שבע קילומטר. |
| מֵהָאֲנָךְ | me-ha-anakh | rare word: anakh (a vertical line, a perpendicular) | 1: t2.b1 | ציר הסיבוב נוֹטֶה בעשרים ושלוש נקודה ארבע ארבע מעלות מֵהָאֲנָךְ למישור המסלול סביב השמש, ושומר על הכיוון שלו במרחב כל השנה. |
| מֵהָעִקְבָה | me-ha-ikva | homograph: ikva (track) vs Aqaba (the city) | 1: summary.c4 | גלגול של מינוס עשרים מעלות סביב איקס מַטֶּה את המצלמה מאה שמונים ושלושה קילומטר מֵהָעִקְבָה. |
| מוּאֶרֶת | mu'eret | passive form: mu'eret (lit, feminine) | 4: opening.d3, t5.a1, summary.b5, summary.c5 | ותדעו לומר, לפי שלוש זוויות שמש, אִם יש ללוויין חשמל וְאִם המטרה מוּאֶרֶת. |
| מוּטֶה | mute | homograph: mute (tilted, masculine) vs mota | 3: t2.b2, t2.b3, t3.e4 | ביוני הצפון מוּטֶה אֶל השמש: בתל אביב היום נמשך ארבע עשרה שעות, והשמש מגיעה בצהריים לגובה שמונים ואחת מעלות. |
| מַטֶּה | mate | homograph: mate (tilts) vs mita (a bed) / mute (tilted) | 4: t3.f4, t4.a4, t4.a4, summary.c4 | כשהלוויין מַטֶּה את המצלמה, שתי המערכות שעליו נפרדות. |
| מַטִּים | matim | homograph: matim (tilt, plural) vs mitot (beds) / metim (the dead) | 1: t3.e5 | מַטִּים אותו עשרים מעלות ימינה, כמו בפקודה. |
| מְכַוֵּון | mekhaven | homograph: mekhaven (aims) vs mekhuvan (aimed) | 1: t4.c4 | מגובה חמש מאות קילומטר, עוקב כוכבים של שמונה שניות קשת מְכַוֵּון לתשעה עשר מטרים. |
| מִסְפָּר | mispar | homograph: mispar (number) vs mesaper (tells) | 3: t1.d2, t1.d3, t1.e3 | למחשב נוח מִסְפָּר אחד שרץ קדימה. |
| מִסְפַּר | mispar (construct) | construct state: mispar ha-... (the number of); the bare word can be read mesaper | 1: t1.d6 | זה מִסְפַּר הימים מאז ג׳יי אלפיים, צהרי אחד בינואר אלפיים, ולא אֶם ג׳יי די. |
| מִסְפָּרִים | misparim | homograph: misparim (numbers) vs mesaprim (tell) | 6: t3.a2, t3.a4, t3.c2, t3.e3 ... | מקום הוא שלושה מִסְפָּרִים. |
| מְעוּבָּרוֹת | me'ubarot | technical term: shniya me'uberet (a leap second) | 3: t1.b5, t1.b6, t1.c1 | עד היום נוספו עשרים ושבע שניות מְעוּבָּרוֹת. |
| מְעוּבֶּרֶת | me'uberet | technical term: shniya me'uberet (a leap second) | 1: t1.b4 | ומדי פעם מוסיפים לו שנייה מְעוּבֶּרֶת, כדי שלא יתרחק מכדור הארץ ביותר מֵאֶפֶס נקודה תשע שניות. |
| מַעֲלָה | ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 8: t2.a2, t2.d2, t2.d5, t2.d5 ... | בינתיים הוא התקדם כמעט מַעֲלָה אחת סביב השמש. |
| מְרַבִּי | merabi | homograph: merabi (maximal) vs marbe (increases) / ribi (interest) | 1: t5.e2 | בְּבֵטָא של עשרים מעלות, בְּהֶכְוֵון צילום המצלמה על הנדיר, אבל החשמל עשרים ואחד אחוז בלבד, והגרר מְרַבִּי. |
| מַשְׁוֶוה | mashve | homograph: mashve (compares) vs mushve (compared) / meshave | 1: t4.e6 | וזו הלולאה: חיישנים מודדים, המחשב מַשְׁוֶוה, הַגַּלְגַּלִּים מתקנים, והמוטות או המנועים מרוקנים אותם, כמה פעמים בשנייה. |
| מְשַׁנֶּה | meshane | homograph: meshane (changes something) vs mishne (secondary) | 1: opening.c2 | וְנִרְאֶה איך הוא מודד לאן הוא פּוֹנֶה, ואיך הוא מְשַׁנֶּה את זה. |
| מִשְּׁנֵי | mi-shnei | homograph: mi-shnei (from two of) vs mi-sheni (from the second) | 1: t4.f2 | שניים: מודדים אותו מִשְּׁנֵי כיוונים לפחות. |
| מִשְּׁנָתַיִים | mi-shnatayim | prefixed form: mi-shnatayim (than two years) | 1: t1.a4 | במאה העשרים היממה הייתה ארוכה מזה בְּאַלְפִּית שנייה עד שתיים, ובפחות מִשְּׁנָתַיִים זה מצטבר לשנייה שְׁלֵמָה. |
| נוֹטֶה | note | gender homograph: note (is tilted, masculine) vs nota | 3: t2.b1, t2.e2, t5.c1 | ציר הסיבוב נוֹטֶה בעשרים ושלוש נקודה ארבע ארבע מעלות מֵהָאֲנָךְ למישור המסלול סביב השמש, ושומר על הכיוון שלו במרחב כל השנה. |
| נִרְאֶה | nir'e | homograph: nir'e (looks; we will see) vs nir'a (was seen) | 2: t2.c1, t3.d4 | מכדור הארץ נִרְאֶה שהשמש היא שנעה: כְּמַעֲלָה ביום על רקע הכוכבים. |
| נִרְאֲתָה | nir'ata | homograph: nir'ata (looked, feminine) vs nir'ate (we will see you) | 1: summary.a1 | היא נִרְאֲתָה פשוטה. |
| סִבְסוּב | sivsuv | technical term: sivsuv (yaw) | 2: t4.b3, t5.c4 | לכן מסכימים על סדר: סִבְסוּב, עִלְרוּד, ואז גלגול. |
| סוֹפֵר | sofer | homograph: sofer (counts) vs super | 1: t1.d2 | התאריך הַיּוּלְיָאנִי, ג׳יי די, סוֹפֵר ימים, כולל שֶׁבֶר של יום. |
| סוֹפְרִים | sofrim | homograph: sofrim (count) vs sfarim (books) | 1: t1.a2 | סְקָאלַת זמן קובעת איך מודדים: כמה ארוכה שנייה, ומאיזה רגע סוֹפְרִים. |
| סִיבִיּוֹת | sibiyot | rare word: sibiyot (bits) | 1: t1.c5 | בשידור, לְמִסְפַּר השבוע יש רק עשר סִיבִיּוֹת, ולכן הוא מתאפס כל אלף עשרים וארבעה שבועות: כמעט עשרים שנים. |
| סֵפֶר | sefer | homograph: sefer (a book) vs sapar (a barber) / safar (counted) | 1: t2.c5 | סֵפֶר הקורס מתאר קו, אבל הקו קיים רק רגע בשנה, והכיוון קבוע תמיד. |
| סְקָאלָה | skala | loanword: skala (a scale) | 1: t1.e3 | שלושה: סְקָאלָה קובעת איך מודדים, וּפוֹרְמָט רק איך מציגים. |
| סְקָאלַת | skalat | loanword: skala (a scale) | 1: t1.a2 | סְקָאלַת זמן קובעת איך מודדים: כמה ארוכה שנייה, ומאיזה רגע סוֹפְרִים. |
| עִלְרוּד | ilrud | technical term: ilrud (pitch) | 5: opening.d2, t4.a2, t4.a4, t4.b3 ... | תדעו לבחור מערכת צירים לכל עבודה, ולתאר הֶכְוֵון בשלוש זוויות: גלגול, עִלְרוּד וְסִבְסוּב. |
| עִקְבַת | ikvat | homograph: ikva (track) vs Aqaba (the city) | 1: opening.d4 | הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עִקְבַת הקרקע והליקוי, והמסלול הַהֶלְיוֹסִינְכְרוֹנִי. |
| פָּאנֵל | panel | loanword: panel (a solar panel) | 2: t5.c1, t5.c3 | פָּאנֵל נוֹטֶה רואה אלומה צרה יותר. |
| פּוֹנֶה | pone | gender homograph: pone (faces, masculine) vs pona | 4: opening.c2, opening.c6, t4.s1, summary.b4 | וְנִרְאֶה איך הוא מודד לאן הוא פּוֹנֶה, ואיך הוא מְשַׁנֶּה את זה. |
| פּוֹנִים | ponim | homograph: ponim (face, verb, plural) vs panim (a face) | 1: t4.a5 | רק הַפָּאנֵלִים פּוֹנִים הצידה. |
| פוֹרְמָט | format | loanword: format | 1: t1.a2 | פוֹרְמָט זמן קובע רק איך מציגים את הרגע. |
| פִּישֵּׁט | pishet | homograph: pishet (simplified) vs pashat (stripped off) / peshet (flax) | 1: summary.d1 | הפרק פִּישֵּׁט: המעבר האמיתי צריך גם את תנודות הציר של כדור הארץ ואת יו טי אחת, מחשבי לוויינים עובדים בִּקְוָוטֶרְנְיוֹנִים, ותורת היחסות מחכה לפרק אחת עשרה. |
| פְּשָׁרָה | pshara | homograph: pshara (a compromise) vs hafshara (thawing) | 2: t1.b3, t5.f3 | זו פְּשָׁרָה: השנייה שלו אָטוֹמִית. |
| צֶסְיוּם | tsesyum | loanword: tsesyum (cesium) | 1: t1.b1 | השעון השני, טי אֵיי אַיי, הוא הזמן הָאָטוֹמִי: שנייה היא יותר מתשעה מיליארד מחזורים של קרינת צֶסְיוּם, תמיד. |
| קוֹסִינוּס | kosinus | technical loanword (cosine) | 1: t5.c1 | ההספק שווה להספק הַמְּרַבִּי, כשהשמש פוגעת חזיתית, כפול קוֹסִינוּס אַלְפָא. |
| רְוָוָיָה | revaya | rare word: revaya (saturation); the bare letters can be read ravuy | 2: t4.e2, t4.f3 | אז הוא מפסיק לשלוט: רְוָוָיָה. |
| רָצִיף | ratsif | homograph: ratsif (continuous) vs retsif (a platform) | 3: t1.c1, t1.e2, summary.a3 | גם הוא אָטוֹמִי, והוא רָצִיף: לא היו בו שניות מְעוּבָּרוֹת אף פעם. |
| רֶצֶף | retsef | homograph: retsef (continuity) vs ritsef (paved) | 1: t4.c7 | לכן הַג׳ִירוֹסְקוֹפּ נותן רֶצֶף, ועוקב הכוכבים מְאַפֵּס את השגיאה שלו בכל פעם שהוא רואה שמיים. |
| שֶׁבֶר | shever | homograph: shever (a fraction) vs shavar (broke) | 1: t1.d2 | התאריך הַיּוּלְיָאנִי, ג׳יי די, סוֹפֵר ימים, כולל שֶׁבֶר של יום. |
| שֶׁהוּזַז | she-huzaz | passive form: huzaz (was shifted) | 3: t1.b7, t1.e1, summary.a3 | הוא שעון אָטוֹמִי, שֶׁהוּזַז בשניות שְׁלֵמוֹת. |
| שֶׁטּוֹעֶה | she-to'e | gender homograph: to'e (errs, masculine) vs to'a | 1: opening.b2 | שעון שֶׁטּוֹעֶה בשנייה אחת מזיז את התמונה שבעה קילומטרים. |
| שִׂימוּ | simu | imperative simu (with sin): simu lev (note) | 1: t2.b5 | שִׂימוּ לב: הנטייה לא נמדדת ביחס לקו הַמַּשְׁוֶוה, כמו שכתוב בְּסֵפֶר הקורס. |
| שָׁלֵם | shalem | homograph: shalem (whole) vs shilem (he paid) | 3: t2.a1, t2.d2, t3.d3 | כדור הארץ מסתובב סיבוב שָׁלֵם, שלוש מאות ושישים מעלות, והצופה שוב מול אותו כוכב רחוק. |
| שְׁלֵמָה | shlema | homograph: shlema (whole, feminine) vs Shlomo (the name) | 2: t1.a4, t3.d3 | במאה העשרים היממה הייתה ארוכה מזה בְּאַלְפִּית שנייה עד שתיים, ובפחות מִשְּׁנָתַיִים זה מצטבר לשנייה שְׁלֵמָה. |
| שְׁלֵמוֹת | shlemot | homograph: shlemot (whole, plural) vs shlemut (perfection) | 2: t1.b7, t1.d1 | הוא שעון אָטוֹמִי, שֶׁהוּזַז בשניות שְׁלֵמוֹת. |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 2: t1.d3, t4.c3 | אֶם ג׳יי די הוא התאריך הַיּוּלְיָאנִי פחות שְׁנֵי מיליון ארבע מאות אלף, נקודה חמש: מִסְפָּר קצר יותר, שמתחלף בחצות. |
| שֶׁפּוֹנֶה | she-pone | gender homograph: pone (faces, masculine) vs pona | 2: t5.c3, t5.e1 | פָּאנֵל שֶׁפּוֹנֶה קדימה עובד רק מהזריחה עד הצהריים: עשרים ושניים אחוז בממוצע. |
| תֵּטָא | teta | name of a Greek letter | 1: t2.d3 | הנוסחה: תֵּטָא היא כמאתיים ושמונים מעלות, ועוד כמעט שלוש מאות שישים ואחת מעלות לכל יום שעבר מאז ג׳יי אלפיים. |

### Test text (91 sentences that together hold every vocalized form, about 5,685 characters, about 5 minutes)

Send these sentences to the voice exactly as written (each is a sentence of the `say` text of the row named):

- `opening.s1` תחנת קרקע שולחת ללוויין צילום פקודה קצרה: בשעה עשר שלושים ואפס שניות הַטֵּה את המצלמה עשרים מעלות ימינה, וְצַלֵּם.
- `opening.b2` שעון שֶׁטּוֹעֶה בשנייה אחת מזיז את התמונה שבעה קילומטרים.
- `opening.b5` והשאלה השלישית: איך בכלל מסתובבים בָּרִיק, כשאין במה להיאחז ואין במה לדחוף?
- `opening.c2` וְנִרְאֶה איך הוא מודד לאן הוא פּוֹנֶה, ואיך הוא מְשַׁנֶּה את זה.
- `opening.d3` ותדעו לומר, לפי שלוש זוויות שמש, אִם יש ללוויין חשמל וְאִם המטרה מוּאֶרֶת.
- `opening.d4` הפרק נשען על מה שכבר למדתם: מהירות וזמן מחזור, מישור המסלול, עִקְבַת הקרקע והליקוי, והמסלול הַהֶלְיוֹסִינְכְרוֹנִי.
- `t1.a1` לכן שגיאת שעון היא שגיאת מקום: אַלְפִּית שנייה היא שבעה מטרים.
- `t1.a2` סְקָאלַת זמן קובעת איך מודדים: כמה ארוכה שנייה, ומאיזה רגע סוֹפְרִים.
- `t1.a2` פוֹרְמָט זמן קובע רק איך מציגים את הרגע.
- `t1.a4` במאה העשרים היממה הייתה ארוכה מזה בְּאַלְפִּית שנייה עד שתיים, ובפחות מִשְּׁנָתַיִים זה מצטבר לשנייה שְׁלֵמָה.
- `t1.b1` השעון השני, טי אֵיי אַיי, הוא הזמן הָאָטוֹמִי: שנייה היא יותר מתשעה מיליארד מחזורים של קרינת צֶסְיוּם, תמיד.
- `t1.b3` זו פְּשָׁרָה: השנייה שלו אָטוֹמִית.
- `t1.b4` ומדי פעם מוסיפים לו שנייה מְעוּבֶּרֶת, כדי שלא יתרחק מכדור הארץ ביותר מֵאֶפֶס נקודה תשע שניות.
- `t1.b6` לכן הוּחְלַט: מעשרים בְּמַאי אלפיים עשרים ושבע אין עוד שניות מְעוּבָּרוֹת.
- `t1.b7` הוא שעון אָטוֹמִי, שֶׁהוּזַז בשניות שְׁלֵמוֹת.
- `t1.c2` הוא הוּפְעַל באלף תשע מאות ושמונים, ומאז הוא מפגר אחרי הזמן הָאָטוֹמִי בתשע עשרה שניות בדיוק.
- `t1.c5` בשידור, לְמִסְפַּר השבוע יש רק עשר סִיבִיּוֹת, ולכן הוא מתאפס כל אלף עשרים וארבעה שבועות: כמעט עשרים שנים.
- `t1.c6` הַסְּקָאלָה תקינה.
- `t1.c6` התקלה כולה בַּפוֹרְמָט.
- `t1.d1` ועכשיו הַפוֹרְמָטִים.
- `t1.d2` התאריך הַיּוּלְיָאנִי, ג׳יי די, סוֹפֵר ימים, כולל שֶׁבֶר של יום.
- `t1.d3` אֶם ג׳יי די הוא התאריך הַיּוּלְיָאנִי פחות שְׁנֵי מיליון ארבע מאות אלף, נקודה חמש: מִסְפָּר קצר יותר, שמתחלף בחצות.
- `t1.d4` בחצות של אותו יום הַמִּסְפָּר הוא חמישים ואחד אלף חמש מאות חמישים ושלוש.
- `t1.d6` וּבְסֵפֶר הקורס התשובה היא שמונה נקודה שמונה שבע חמש.
- `t1.d6` זה מִסְפַּר הימים מאז ג׳יי אלפיים, צהרי אחד בינואר אלפיים, ולא אֶם ג׳יי די.
- `t1.e3` שלושה: סְקָאלָה קובעת איך מודדים, וּפוֹרְמָט רק איך מציגים.
- `t2.b1` ציר הסיבוב נוֹטֶה בעשרים ושלוש נקודה ארבע ארבע מעלות מֵהָאֲנָךְ למישור המסלול סביב השמש, ושומר על הכיוון שלו במרחב כל השנה.
- `t2.b5` שִׂימוּ לב: הנטייה לא נמדדת ביחס לקו הַמַּשְׁוֶוה, כמו שכתוב בְּסֵפֶר הקורס.
- `t2.b5` הציר תמיד ניצב לַמַּשְׁוֶוה.
- `t2.c1` מכדור הארץ נִרְאֶה שהשמש היא שנעה: כְּמַעֲלָה ביום על רקע הכוכבים.
- `t2.c2` הַמִּילְקָה וְהַמַּשְׁוֶוה השמימי נוטים זה מזה באותה זווית, ולכן הם נחתכים בקו ישר אחד.
- `t2.c4` נקודת האביב היא הכיוון ממרכז כדור הארץ אֶל השמש, ברגע שבו היא חוֹצָה את הַמַּשְׁוֶוה מדרום לצפון, בְּמֶרְץ.
- `t2.c5` סֵפֶר הקורס מתאר קו, אבל הקו קיים רק רגע בשנה, והכיוון קבוע תמיד.
- `t2.d1` הזמן הכוכבי הוא הזווית מנקודת האביב אֶל קו האורך של גְּרִינִיץ׳.
- `t2.d2` הוא גָּדֵל בקצב קבוע: קצת יותר מחמש עשרה מעלות בשעה, וסיבוב שָׁלֵם ועוד מַעֲלָה אחת בעשרים וארבע שעות.
- `t2.d3` הנוסחה: תֵּטָא היא כמאתיים ושמונים מעלות, ועוד כמעט שלוש מאות שישים ואחת מעלות לכל יום שעבר מאז ג׳יי אלפיים.
- `t3.a2` מערכת צירים היא ראשית ושלושה צירים ניצבים: איקס, וואי וְזֶד.
- `t3.b1` המערכת הראשונה: הָאִינֶרְצְיָאלִית, אי סי אַיי.
- `t3.c2` ציר איקס עובר בקו הַמַּשְׁוֶוה בקו אורך אפס, במפרץ גִּינֵאָה.
- `t3.c3` בָּאִינֶרְצְיָאלִית כדור הארץ מסתובב תשעים מעלות, ותל אביב נעה באפס נקודה שלוש תשע קילומטר בשנייה.
- `t3.c5` לוויין גֵּאוֹסְטַצְיוֹנָרִי לא עומד.
- `t3.c6` והזווית בין שני צירי האיקס, מנקודת האביב לִגְרִינִיץ׳, היא הזמן הכוכבי.
- `t3.d3` הַקָּפָה שְׁלֵמָה, סיבוב שָׁלֵם.
- `t3.d5` בָּאֶלִיפְּסָה שומרים את זֶד על הנדיר, ואיקס ניצב לו.
- `t3.e3` לכל רכיב יש בה מִסְפָּרִים קבועים, מהיום שבו הוּרְכַּב.
- `t3.e4` כשהגוף לא מוּטֶה, שתי המערכות שעל הלוויין מתלכדות.
- `t3.e5` מַטִּים אותו עשרים מעלות ימינה, כמו בפקודה.
- `t3.e5` מערכת הגוף מסתובבת, המסלולית נשארת, והמצלמה מביטה מאה שמונים ושלושה קילומטר מימין לָעִקְבָה.
- `t4.a2` מתארים אותו בשלוש זוויות אוֹילֶר: גלגול סביב איקס, עִלְרוּד סביב וואי, וְסִבְסוּב סביב זֶד.
- `t4.a5` רק הַפָּאנֵלִים פּוֹנִים הצידה.
- `t4.c1` אין מכשיר שמודד הֶכְוֵון ישירות.
- `t4.c4` מגובה חמש מאות קילומטר, עוקב כוכבים של שמונה שניות קשת מְכַוֵּון לתשעה עשר מטרים.
- `t4.c4` מַגְנֶטוֹמֶטֶר של מַעֲלָה, שמונה נקודה שבע קילומטר.
- `t4.c7` לכן הַג׳ִירוֹסְקוֹפּ נותן רֶצֶף, ועוקב הכוכבים מְאַפֵּס את השגיאה שלו בכל פעם שהוא רואה שמיים.
- `t4.d1` בחלל אין בַּמֶּה לדחוף, אבל יש חוק שימור.
- `t4.d2` תנע זוויתי, אֶל, שווה אַיי כפול אוֹמֶגָה: מומנט ההתמדה כפול קצב הסיבוב.
- `t4.d3` לכן שמים בו גַּלְגַּל עם מנוע.
- `t4.d5` הַגַּלְגַּל לא צריך להיות כָּבֵד: הוא מפצה במהירות.
- `t4.e3` בהפרעה של מאה מיליוניות ניוטון מטר זה קורה אחרי שבע עשרה וחצי שעות, כאחת עשרה הַקָּפוֹת.
- `t4.e6` וזו הלולאה: חיישנים מודדים, המחשב מַשְׁוֶוה, הַגַּלְגַּלִּים מתקנים, והמוטות או המנועים מרוקנים אותם, כמה פעמים בשנייה.
- `t4.f2` שניים: מודדים אותו מִשְּׁנֵי כיוונים לפחות.
- `t4.f2` עוקב הכוכבים מדויק, וְהַג׳ִירוֹסְקוֹפּ ממלא את הָרֶצֶף.
- `t4.f3` שלושה: גַּלְגַּלִּים מסובבים את הלוויין בלי דלק, עד רְוָוָיָה, ואז פורקים את התנע.
- `t5.a1` הַאִם הַפָּאנֵלִים מקבלים שמש?
- `t5.a1` וְהַאִם המטרה מוּאֶרֶת?
- `t5.a2` אַלְפָא: בין השמש לניצב לַפָּאנֵלִים, ציר איקס של הגוף.
- `t5.a2` גַּמָּא: בין השמש לָאֲנָךְ במטרה.
- `t5.b1` הלוויין יכול להסתובב איך שירצה, וּבֵטָא לא תזוז.
- `t5.b3` בַּהֶלְיוֹסִינְכְרוֹנִי של עשר וחצי בֵּטָא כמעט קבועה, בין שבע עשרה לעשרים ושבע מעלות, וכשלושים וארבע דקות מכל מאה עוברות בצל.
- `t5.b4` רק סביב העשרים ואחד ביוני יש ליקוי, עד תשע עשרה דקות בְּהַקָּפָה.
- `t5.c1` פָּאנֵל נוֹטֶה רואה אלומה צרה יותר.
- `t5.c1` ההספק שווה להספק הַמְּרַבִּי, כשהשמש פוגעת חזיתית, כפול קוֹסִינוּס אַלְפָא.
- `t5.c2` לכן בארבעים וחמש מעלות הַפָּאנֵל נותן שבעים ואחד אחוז, ולא חצי.
- `t5.c3` פָּאנֵל שֶׁפּוֹנֶה קדימה עובד רק מהזריחה עד הצהריים: עשרים ושניים אחוז בממוצע.
- `t5.c4` במסלול דמדומים, סִבְסוּב של מָאתַיִים ושבעים מעלות מפנה את הַפָּאנֵלִים הצידה, ישר לשמש: מאה אחוז כל הַהַקָּפָה, והמצלמה עדיין על הנדיר.
- `t5.e2` בְּבֵטָא של עשרים מעלות, בְּהֶכְוֵון צילום המצלמה על הנדיר, אבל החשמל עשרים ואחד אחוז בלבד, והגרר מְרַבִּי.
- `t5.e5` ובשיוט החשמל כמו במקסימום שמש, והגרר קטן בִּכְשְׁלִישׁ, כי בצל הַפָּאנֵלִים מסתובבים לקצה.
- `t5.f2` אַלְפָא תלויה בְּהֶכְוֵון, וההספק יחסי לַקּוֹסִינוּס שלה.
- `summary.a1` היא נִרְאֲתָה פשוטה.
- `summary.a2` יו טי אחת עוקב אחרי סיבוב כדור הארץ, וטי אֵיי אַיי סופר שניות אֲטוֹמִיּוֹת קבועות.
- `summary.a3` יו טי סי הוא טי אֵיי אַיי שֶׁהוּזַז בשלושים ושבע שניות, ומעשרים בְּמַאי אלפיים עשרים ושבע הוא רָצִיף.
- `summary.a3` זמן ג׳י פי אס מקדים אותו בשמונה עשרה שניות, וְאֶם ג׳יי די שומר כל רגע כְּמִסְפָּר אחד.
- `summary.b2` ימינה מוגדר במערכת המסלולית, והמצלמה וְהַפָּאנֵלִים במערכת הגוף.
- `summary.b4` עוקב כוכבים וְג׳ִירוֹסְקוֹפּ אומרים ללוויין לאן הוא פּוֹנֶה, וְגַלְגַּלֵּי תנע מסובבים אותו בלי דלק, עד שצריך לפרוק את התנע.
- `summary.b5` והשמש: בֵּטָא קובעת אִם הלוויין בצל, אַלְפָא כמה חשמל, וְגַמָּא אִם המטרה מוּאֶרֶת.
- `summary.b5` מצב הַהֶכְוֵון הוא הַפְּשָׁרָה.
- `summary.c3` הזמן הכוכבי בִּגְרִינִיץ׳ הוא מאתיים ושלוש נקודה ארבע מעלות: הסיבוב שמעביר את המטרה מאי סי אי אֶף לָאִינֶרְצְיָאלִית.
- `summary.c4` גלגול של מינוס עשרים מעלות סביב איקס מַטֶּה את המצלמה מאה שמונים ושלושה קילומטר מֵהָעִקְבָה.
- `summary.c4` עוקב הכוכבים מודד, וְהַגַּלְגַּלִּים מסובבים.
- `summary.d1` הפרק פִּישֵּׁט: המעבר האמיתי צריך גם את תנודות הציר של כדור הארץ ואת יו טי אחת, מחשבי לוויינים עובדים בִּקְוָוטֶרְנְיוֹנִים, ותורת היחסות מחכה לפרק אחת עשרה.
- `summary.d2` שעון, מערכות צירים וְהֶכְוֵון: טעות באחד מהם היא תמונה של מקום אַחֵר.

### Words left without niqqud on purpose

`גלגול`, `הנדיר` and `לנדיר`, `קדימה`, `ימינה`, `למטה`, `שעון`, `קו`, `צל` and `בצל`, `עוקב` (in `עוקב כוכבים`),
`המסלולית`, `מערכת` and `מערכות`, `צירים`, `מסובבים` (active, as in `מסובבים את הלוויין`), `משלים` (in `וציר וואי
משלים`), `לבדו`, `רזרבי`, the prefixed `בגובה`, and the number words have one common reading in their sentence and are
written without marks, as in the scripts of chapters 1 to 5. They were not heard in a recording here, so listen for them
in the test recording.

The axis letters are said `איקס`, `וואי` and `זֶד` (only `זֶד` is pointed, so that it is not read `זַד`); the Greek
letters are pointed everywhere: `בֵּטָא`, `אַלְפָא`, `גַּמָּא`, `תֵּטָא`, `אוֹמֶגָה`. If the course says the axis
letters differently, only `say` changes (the caption shows X, Y and Z).

Homographs of the chapter that look alike and are pointed every time they appear: `הֶכְוֵון` (attitude) against
`הכוונה`; `מַטֶּה` (tilts) and `מוּטֶה` (tilted); `מְכַוֵּון` (aims, t4 c4); `מֵאֶפֶס` (than zero, t1 b4) against `מְאַפֵּס`
(resets, t4 c7); `מַעֲלָה` (a degree) against `מעלה` (up); `מִסְפָּר` (a number) against `מספר` (tells).

Symbols and acronyms are spoken as words in `say`: UT1 `יו טי אחת`, TAI `טי אֵיי אַיי`, UTC `יו טי סי`, GPS `ג׳י פי
אס`, JD `ג׳יי די`, MJD `אֶם ג׳יי די`, J2000 `ג׳יי אלפיים`, ECI `אי סי אַיי`, ECEF `אי סי אי אֶף`, L `אֶל`, I `אַיי`,
ω `אוֹמֶגָה`, θ `תֵּטָא`, newton-metre `ניוטון מטר`. Decimals are read digit by digit after `נקודה`; times as people say
them (`עשר וחצי`, `שמונה וחצי`).

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script, in both languages, until the takes exist. For Hebrew expect these, and add the
ones that appear:

- Acronyms and symbols said as words: `יו טי אחת` → UT1, `טי אי איי` → TAI, `יו טי סי` → UTC, `ג׳י פי אס` → GPS,
  `אם ג׳יי די` → MJD, `ג׳יי אלפיים` → J2000, `אי סי איי` → ECI, `אי סי אי אף` → ECEF, `איקס` / `וואי` / `זד` → X / Y / Z,
  `בטא` / `אלפא` / `גמא` / `תטא` → β / α / γ / θ, `אל` → L, `אומגה` → ω.
- Numbers said in words and written in digits: `שמונה וחצי ושמונה עשרה שניות` → 08:30:18, `עשר וחצי` → 10:30,
  `מאתיים ושלושה אלף ארבע מאות ושמונה עשרה` → 203,418, `תשעה מיליארד ...` → 9,192,631,770, `אפס נקודה שלוש שבע חמש` → 0.375,
  `אלף תשע מאות ושמונים` → 1980, years and dates.
- Loanwords with more than one spelling: `ג׳ירוסקופ` / `גירוסקופ`, `מגנטומטר`, `אינרציאלית` / `אינרציאלי`,
  `קווטרניונים` / `קוואטרניונים`, `צסיום` / `צזיום`, `הליוסינכרוני`, `גאוסטציונרי` / `גיאוסטציונרי`, `המילקה` / `המליקה`.
- Many of these are cue words (`איקס`, `וואי`, `זד`, `אי` and `ואי` of ECEF, `יו`, `טי`, `ג׳י`, `בטא`, `אלפא`, `גמא`,
  `וגמא`, `תטא`, `אל`, `אומגה`, `הג׳ירוסקופ`, `המילקה`, `בהליוסינכרוני`, `גאוסטציונרי`), so add the pairs the check reports.

## Doubts and choices for the user

1. **Length.** Every video is under 5:00 in both languages. The topic videos have 467 to 525 Hebrew words
   (target 420 to 540) and run 4:01 to 4:32 in Hebrew and 4:33 to 4:47 in English by the estimate.
   The English has the least room (t3 4:47, t5 4:44, t4 4:44). If a recorded English take runs long, the rows to cut
   first are t3 b3 (where the orbit elements live), t4 d6 (the space telescope's four wheels) and t5 b4 (the dawn-dusk
   eclipse in June).
2. **Topic 4 and the meta file.** `data/00-meta.json` (line 47) plans 6 minutes for t4; the brief caps every video at
   5:00, so the script was cut to 4:44 / 4:32: Kepler's laws, the quaternion and the narration about the horizon sensor
   are left out (the sensor stays as a dim line in c4; the quaternion is named once in the chapter summary, d1). The
   meta file should say 5.
3. **Takes.** Five takes per topic video, four for the chapter summary, three for the opening, the same grouping in both
   languages, each a run of consecutive rows. The English takes are 43 to 65 s, the Hebrew ones 39 to 64 s
   (the brief asks for about 60 to 90 s; the longest could be split into two).
4. **The command of the opening.** The meta outline (line 28) says "photograph this port"; the chapter's opening page has
   the command "at 10:30:00 tilt the camera 20° right and shoot", and the videos use the chapter's. No port, no place
   name and no operator is named; where the chapter puts its example over Tel Aviv (t3, t5, the summary), the videos do too.
5. **One example time, two clocks.** `content/topic-02.html` (lines 48 and 55) gives the sidereal-time example "7 December
   2027 at 10:30" with MJD 61,746.4375, which is 10:30 UTC (θ = 233.47°). The chapter summary's command is 10:30 Israel
   time, 08:30 UTC (θ = 203.4°). The t2 video says "10:30 UTC" in the caption and the narration (row d4), so the two
   numbers do not seem to clash; the topic text would be clearer with "UTC" after its 10:30 too.
6. **Where the videos follow the chapter against the course book** (said the way the chapter says it, with the book named
   only as "the course book"): t1 b7 (UTC is not London's clock), t1 d6 (the book's 8.875 is days since J2000, not an
   MJD), t2 b5 (the tilt is measured from the perpendicular to the orbit plane, not from the equator), t2 c5 (the vernal
   equinox is a direction, not a line), t3 b4 (the inertial axes are fixed to the stars, not to the Sun), t5 d4 (γ at
   noon is zero only between 23.44° north and south). t3 e2 takes the body axes from the course book, as the chapter does.
   t4 d5 says "the wheel need not be heavy" without quoting the book, as the chapter corrects it in its text.
7. **Left out on purpose.** The deep-dive boxes (העמקה) of the topic pages, for example the precession of the equinoxes
   (topic 2). In t5 the wall-clock time of the Sun's noon in Tel Aviv (about 12:40) is left out; the video says "at
   noon". The chapter summary names what the chapter simplified (the wobble of the axis, quaternions, relativity in
   chapter 11) in one row, d1.
8. **Rounded numbers in speech.** "More than nine billion cycles" (9,192,631,770), "a little over ten thousand days"
   (10,201.9375), "almost twenty years" (1,024 weeks), "about fifty-seven degrees" (57°), "a fifteen-meter shadow"
   (10 × tan 57° = 15.4 m); the exact numbers are on screen.
9. **Names.** The Hubble Space Telescope is named in t4 d6 ("On Hubble, four forty-five-kilogram wheels turn eleven
   tonnes"), as the chapter names it; the sun-synchronous example of 10:30 is not tied to a named mission. No other
   mission or product is named.
10. **The axis letters in Hebrew** are said `איקס`, `וואי`, `זֶד` (t3, t4, summary). Check them in the test recording; if the
    course says them differently, only `say` changes.
11. **Outlines in `data/00-meta.json`.** Each video's section above starts with a note on its outline and a proposed
    wording (sharpened for the opening, t3, t4, t5 and the summary). The meta file itself was not changed.
12. **Files not changed here:** `tools/video/videos.json` (every chapter 6 poster still at `s1`/0.9; `POSTER_ROW` in
    each docs module gives the intended poster) and `data/00-meta.json`.
13. **Form of address.** The videos speak in the plural (תדעו, שימו לב, תכתבו), as the videos of chapters 1 to 5 do.
14. **The voices** are not chosen (`VOICE` is "TBD (recorded later)" in both languages); the pronunciation list and the
    test text above are for the Hebrew recording day.

## English version

Both languages were written together, row by row: every narrated row has `en` next to `he`, and `cues.en` holds the
same number of cue words as `cues.he`, in the same order. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. The
English is recorded first, over Hebrew captions.

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | Hebrew words | English estimate | Hebrew estimate | Ratio (time) | Ratio (words) |
|---|---|---|---|---|---|---|
| `ch06_opening` | 394 | 278 | 3:01 | 2:28 | 1.22 | 1.42 |
| `ch06_t1` | 601 | 520 | 4:33 | 4:28 | 1.02 | 1.16 |
| `ch06_t2` | 629 | 467 | 4:42 | 4:01 | 1.17 | 1.35 |
| `ch06_t3` | 634 | 486 | 4:47 | 4:13 | 1.13 | 1.30 |
| `ch06_t4` | 623 | 525 | 4:44 | 4:32 | 1.04 | 1.19 |
| `ch06_t5` | 630 | 495 | 4:44 | 4:16 | 1.11 | 1.27 |
| `ch06_summary` | 493 | 403 | 3:41 | 3:26 | 1.07 | 1.22 |

The English is 1.16 to 1.42 times the Hebrew in words and 1.02 to 1.22 times in estimated time. It was written
tight on purpose (contractions where they are natural, one idea per sentence), and still it is the longer version of every
video. No row and no fact of the Hebrew is missing from the English.

### Titles and fixed phrases

| Hebrew | English |
|---|---|
| סרטון פתיחה: מה השעה, איפה אני ולאן אני מסתכל? | Chapter opening: what time is it, where am I, and where am I looking? |
| סיכום נושא 1: סקאלות זמן ופורמטי זמן | Topic 1 summary: time scales and time formats |
| סיכום נושא 2: סיבוב כדור הארץ, עונות השנה ונקודת האביב | Topic 2 summary: the Earth's rotation, the seasons and the vernal equinox |
| סיכום נושא 3: מערכות צירים | Topic 3 summary: coordinate frames |
| סיכום נושא 4: הכוון הלוויין | Topic 4 summary: the satellite's attitude |
| סיכום נושא 5: זוויות שמש ומצבי הכוון | Topic 5 summary: Sun angles and attitude modes |
| סיכום הפרק: שעון, צירים והכוון | Chapter summary: a clock, frames and attitude |
| פרק 6 · זמן, מערכות צירים והכוונת הלוויין | Chapter 6 · Time, reference frames and attitude |
| הנושא הראשון (השני, ...), בקיצור: ... | Topic one (two, ...), in short: ... |
| שלושה דברים לקחת (מהנושא). אחד: ... שניים: ... שלושה: ... | Three things to take (from this topic). One: ... Two: ... Three: ... |
| בנושא הבא: ... | Next topic: ... |
| כל הפרק השישי בסיפור אחד | All of chapter six in one story |
| שעון, מערכות צירים והכוון: טעות באחד מהם היא תמונה של מקום אחר. | A clock, frames and an attitude: a mistake in any one of them is a picture of somewhere else. |
| בפרק הבא: סביבת החלל. | Next chapter: the space environment. |

The title card of t4 uses the topic page's full name, 'Attitude: Euler angles, sensors and actuators' / 'הכוון הלוויין:
זוויות אוילר, חיישנים ומפעילים'; the video's title in `videos.json` stays the meta title.

The opening's five topic questions are also the first row of each topic video:

| # | Hebrew (opening c3 to c7) | English | In the topic video (`s1`) |
|---|---|---|---|
| 1 | בנושא הראשון: איזה שעון קובע מה השעה, כשכדור הארץ עצמו לא מדייק? | Topic one: which clock sets the time, when the Earth itself is not exact? | Topic one, in short: which clock sets the time, when the Earth itself is not exact? |
| 2 | בנושא השני: ביחס למה כדור הארץ מסתובב, ואיפה יש בשמיים כיוון שלא זז? | Topic two: what does the Earth turn relative to, and where in the sky is a direction that does not move? | Topic two, in short: what does the Earth turn relative to, and where in the sky is a direction that does not move? |
| 3 | בנושא השלישי: איפה הלוויין? תלוי ביחס למה מודדים. נכיר ארבע מערכות צירים. | Topic three: where is the satellite? That depends on what you measure from. We will meet four sets of axes. | Topic three, in short: where is the satellite? It depends on what you measure from. |
| 4 | בנושא הרביעי: איך הלוויין יודע לאן הוא פונה, ואיך הוא מסתובב בלי להיאחז בדבר? | Topic four: how does the satellite know where it points, and how does it turn with nothing to hold? | Topic four, in short: how does a satellite know where it faces, and how does it turn with nothing to hold on to? |
| 5 | ובנושא החמישי: מאיפה השמש מאירה, על המסלול, על הפאנלים ועל המטרה? | And topic five: where does the Sun shine from, on the orbit, the panels and the target? | Topic five, in short: where does the Sun shine from? On the orbit, on the panels, and on the target. |

### Key terms, as the narration says them

On-screen English labels should use the same words. The English names follow the chapter's glossary
(`data/30-glossary-t1.json` to `t5`).

| Hebrew | English in the narration | Note |
|---|---|---|
| פקודה, תיק פקודה | command; command file | the card of the opening; the file of the summary |
| לוויין צילום | imaging satellite |  |
| תחנת קרקע | ground station |  |
| סקאלת זמן, פורמט זמן | time scale; time format | "a scale sets how you measure, a format only how you show it" |
| UT1, TAI, UTC | U T one; T A I; U T C | written "UT1" in `en`; the voice reads the letters |
| שנייה מעוברת | leap second |  |
| זמן GPS, מספר השבוע | GPS time; week number | "resets" for מתאפס |
| זמן מקומי | local time |  |
| תאריך יוליאני, MJD | Julian date; M J D |  |
| J2000 | J two thousand |  |
| יממה שמשית, יממה כוכבית | solar day; sidereal day |  |
| נטיית הציר | axial tilt | "the tilt of the axis" |
| יום השוויון | equinox |  |
| מישור המילקה, המילקה | the ecliptic |  |
| המשווה השמימי | the celestial equator |  |
| נקודת האביב | the vernal equinox | "a direction, not a point" |
| הזמן הכוכבי | sidereal time | θ on screen |
| מערכת צירים | frame; a set of axes | "frame" in the narration; 'coordinate frame' on the title card |
| ראשית | origin |  |
| המערכת האינרציאלית | the inertial frame | ECI on screen |
| ECEF | E C E F | written "ECEF" in `en` |
| המערכת המסלולית | the orbital frame | LVLH on screen once |
| מערכת הגוף | the body frame |  |
| הנדיר | the nadir |  |
| הכוון | attitude |  |
| זוויות אוילר | Euler angles |  |
| גלגול, עלרוד, סבסוב | roll, pitch, yaw | always in this order on screen; the agreed order of the turns is yaw, pitch, roll |
| עוקב כוכבים | star tracker |  |
| חיישן שמש, חיישן אופק | Sun sensor; horizon sensor |  |
| מגנטומטר | magnetometer |  |
| ג׳ירוסקופ, סחיפה | gyro; drift |  |
| שניות קשת | arcseconds |  |
| תנע זוויתי, מומנט ההתמדה, מומנט | angular momentum; moment of inertia; torque | L = I · ω read "L equals I times omega" |
| גלגל תנע | reaction wheel | the glossary's English; the Hebrew says "momentum wheel" |
| רוויה, פריקת תנע | saturation; dumping the momentum |  |
| מוט מגנטי, מנוע הכוון | magnetorquer; thruster |  |
| זווית β, α, γ | beta, alpha, gamma | the glossary: beta angle, Sun incidence angle, solar zenith angle |
| ליקוי, בצל | eclipse; in shadow |  |
| מסלול דמדומים | dawn-dusk orbit |  |
| מסלול הליוסינכרוני | sun-synchronous orbit |  |
| נטיית השמש | the Sun's declination |  |
| מצבי הכוון: צילום, מקסימום שמש, מינימום גרר, שיוט | attitude modes: imaging, maximum Sun, minimum drag, cruise |  |
| גרר | drag |  |
| מצברים | batteries |  |
| קווטרניונים | quaternions | summary d1 only |
| סביבת החלל | the space environment | the next chapter |
| ספר הקורס | the course book |  |

Numbers are written as they are said, the same numbers as in the Hebrew: "ten thirty and zero seconds", "twenty-three
point four four degrees", "thirty-seven seconds", "one thousand twenty-four weeks", "two hundred three point four
degrees", "a hundred eighty-three kilometers".

### Rows where the English needed a different emphasis

- **opening s1.** "At ten thirty and zero seconds" for בשעה 10:30:00, so that the seconds are heard, as on the card.
- **t2 d4.** "At ten thirty UTC, a little over ten thousand days": the clock is said, and the second cue rides on
  "thousand" (on "ten" it fired at "ten thirty").
- **t3 a2 and the axis rows.** "X, Y and Z" are letters in English; the Hebrew spells them as words in `say`.
- **t4 d2.** "L equals I times omega": the formula is read out; the caption shows L = I · ω.
- **t5 c1 and d2.** The formulas are said in words in both languages (power equals the maximum power times cos α;
  at noon γ equals the latitude minus the Sun's declination); the caption keeps the words, and the screen shows the
  formula card.
- **summary b4.** "Reaction wheels" for גלגלי תנע, as the glossary does.

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

Expect "UT1" as "UT 1" or "UT one", "J2000" as "J 2000", "ECEF" as "E-CEF" or "ECF", "MJD" as "M.J.D.", "10:30" for "ten
thirty", and digits for the numbers. Add the pairs the check reports.

### Doubts for the English

1. **The voice** is not set (`VOICE["en"]` is "TBD"). Chapter 5 used a free Microsoft neural voice through Edge
   read-aloud; if this chapter uses the same, the estimate fits it.
2. **"Frame" or "set of axes".** The narration says "frame" (t3 a2 defines it: "a frame is an origin and three axes at
   right angles"); the title card says "Coordinate frames".
3. **"Reaction wheel"** (the glossary's English) is used, though the Hebrew term means "momentum wheel".


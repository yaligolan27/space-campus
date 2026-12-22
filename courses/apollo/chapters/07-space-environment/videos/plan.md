# Chapter 7 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/07-space-environment` (סביבת החלל). Seven videos, each in two versions on the same
pictures: English narration (recorded first, Microsoft neural voice en-US-AndrewNeural) and Hebrew narration (recorded
later; the voice is not chosen yet). Captions are Hebrew in both versions; the words on screen follow the version's
language. Written 2026-12-22. Nothing is drawn or recorded yet.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch07_opening` | `tools/video/ch07_opening_script.py` | `tools/video/docs/ch07_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch07_t1` | `tools/video/ch07_t1_script.py` | `tools/video/docs/ch07_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch07_t2` | `tools/video/ch07_t2_script.py` | `tools/video/docs/ch07_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch07_t3` | `tools/video/ch07_t3_script.py` | `tools/video/docs/ch07_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch07_t4` | `tools/video/ch07_t4_script.py` | `tools/video/docs/ch07_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch07_t5` | `tools/video/ch07_t5_script.py` | `tools/video/docs/ch07_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch07_summary` | `tools/video/ch07_summary_script.py` | `tools/video/docs/ch07_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log (every number with its source
or computation) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still points every
chapter 7 poster at `s1`/0.9 and should be updated when the video is drawn. The chapter's own fact log is
`plan/01-sources.md` (ids f1 to f85); the docs modules cite it as "fact log f..".

The five topic videos open their topic pages. Each sums up the whole topic: every sub-topic in the topic's order, the key
numbers, the formulas symbol by symbol, at least one worked example, the misconception, three takeaways and the bridge to
the next topic, so a learner who already knows the material can watch it and go straight to the quiz. The opening opens
the chapter page; the summary closes it and sets the chapter's product.

## At a glance

| Video | Rows (narrated) | Hebrew `say` words | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|---|
| `ch07_opening` סרטון פתיחה: מה מחכה ללוויין שם למעלה? | 26 (21) | 280 | 1,513 / 1,579 | 3:01 / 2:31 | A 57, B 32, C 43, D 45 | A 52, B 26, C 32, D 36 | `b2` at 0.9 |
| `ch07_t1` סיכום נושא 1: גבול החלל והאטמוספרה השיורית | 35 (29) | 491 | 2,864 / 3,013 | 4:45 / 4:15 | A 60, B 67, C 66, D 44, E 42 | A 57, B 59, C 58, D 41, E 36 | `b5` at 0.95 |
| `ch07_t2` סיכום נושא 2: ריק וטמפרטורות | 35 (29) | 508 | 2,866 / 3,096 | 4:44 / 4:23 | A 61, B 76, C 51, D 49, E 43 | A 55, B 73, C 47, D 46, E 37 | `b7` at 0.9 |
| `ch07_t3` סיכום נושא 3: מיקרומטאורואידים וזבל חללי | 32 (26) | 510 | 3,046 / 3,202 | 4:47 / 4:22 | A 69, B 58, C 48, D 57, E 51 | A 66, B 54, C 44, D 53, E 40 | `b5` at 0.9 |
| `ch07_t4` סיכום נושא 4: השמש והשדה המגנטי של כדור הארץ | 33 (27) | 525 | 2,923 / 3,117 | 4:49 / 4:30 | A 65, B 39, C 67, D 73, E 40 | A 60, B 43, C 59, D 65, E 39 | `d5` at 0.9 |
| `ch07_t5` סיכום נושא 5: קרינה בחלל והשפעתה על לוויינים | 31 (24) | 496 | 2,995 / 3,230 | 4:50 / 4:16 | A 70, B 51, C 57, D 63, E 44 | A 61, B 43, C 50, D 60, E 37 | `a5` at 0.9 |
| `ch07_summary` סיכום הפרק: הריק איננו ריק | 33 (26) | 450 | 2,698 / 2,887 | 4:39 / 3:56 | A 62, B 73, C 59, D 80 | A 52, B 65, C 51, D 63 | `d4` at 0.9 |

The length rule is never over 5:00 in either language. Hebrew words in `say`: the topic videos 491 to 525 (the target
is 420 to 540), the opening 280 (230 to 330), the summary 450 (330 to 450). The estimates are the ones
`build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and
silent beats): 3:01 to 4:50 in English and 2:31 to 4:30 in Hebrew. The two chapter 1 videos that were checked came out
about 9 % shorter than their estimate when recorded (the measurements are in chapter 4's plan), so the longest English
estimate, 4:50 (t5), leaves room. The takes are 32 to 80 s in English and 26 to 73 s in Hebrew.

## The chapter's visual language

One idea carries the chapter: **the vacuum is not empty**. The picture that says it is the window of the space station:
black above, the blue Earth below, nothing moving. The opening adds the hidden things to it as layers; t5 ends on it; the
summary returns to it and fills a layer stack, one layer per topic. Every hazard has its own colour in all seven videos,
and every answer to a hazard is green. Where a picture cannot be to scale (the altitude column, the belts, the Earth
beside the Sun, the offset of the magnet) it carries the tag 'not to scale' / 'לא בקנה מידה' or 'exaggerated' / 'מוגזם'.

Colours, by token name (core.js `C`), the same in all seven videos:

| Meaning | Token |
|---|---|
| Air and the residual atmosphere: gas dots, density curves and bars, the thermosphere band, the air layer of the window | `C.a` (blue) |
| Heat: hot surfaces, emitted heat (wavy arrows), temperatures above zero, the heaters | `C.b` (orange) |
| Cold and shadow: the shaded side, the Earth's shadow, temperatures below zero | `C.ice` (pale blue) |
| Protection and the answers: coatings, the blanket, the radiator, the Whipple shield, avoidance pushes, mitigation, hardened parts and the other layers of protection, a warning that comes in time, check marks | `C.c` (green) |
| Damage and danger: grains, debris and fragments, impacts, erosion pits, drag arrows, falling satellites, flipped bits, latch-up, sparks, "no warning" | `C.d` (pink) |
| The magnetic field and what it holds: field lines, the dipole, the magnetosphere, trapped particles, the belts (inner dense, outer lighter), the anomaly | `C.e` (violet) |
| The Sun, sunlight, UV and X-rays, the solar wind, eruptions, the sunspot curve | `C.flare`, the disc in `C.you` (`sunDisc`) |
| The satellite or the number to look at now, a result, the climbing marker | `C.star` / `C.you` (gold) |
| Footnotes, sources, "as of November 2026", scale tags | `C.muted` |
| Land and the Earth's disc | `C.panel` fill with a `C.muted` edge; the limb seen from the window has a thin `C.a` haze |

`C.a` (air) and `C.ice` (cold) are both blue. They meet only in t2 A, where the gas loop of convection is `C.a` and
nothing is cold, so they do not clash; keep `C.ice` paler and never use it for air.

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). The longest caption is 176
characters (t5 e2), so plan for two caption lines. The captions are Hebrew in both versions.

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js):
the scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as
`'English' / 'עברית'`: the first is the string drawn in the English version (and the `DICT` key), the second its
Hebrew value. Symbols and units inside formulas (ρ, ρ₀, h, H, e, T, α, ε, S, σ, E, m, v, v⊥, q, B, F, r, Δv, t) and the
names LEO, MEO, GEO, FAI, ESA, UV, MeV, nT, rad, K, O and O₂ stay in Latin letters in both versions, as in the chapter;
outside a formula the unit is a word ('km' / 'ק״מ', 'km/s' / 'ק״מ בשנייה', 'minutes' / 'דקות'). Temperatures are one
token with the sign attached ('−71°C', as the chapter's `CH07.cel` writes them); a difference or an angle is written
with the word ('34 degrees' / '34 מעלות', 'about 9 degrees' / 'כ-9 מעלות'). No lone degree sign, no comparison sign
(≥, ≤, ≈) and no arrow character is set next to Hebrew text: the word is written ('over' / 'יותר מ-', 'about' / 'כ-')
or the arrow is drawn. A number with a sign or a unit inside a Hebrew string is wrapped in a left-to-right isolate
(`ltr()`, as in the chapter 5 kit).

Mirroring. Diagrams, maps and graphs are not mirrored: the window (the Earth below), the altitude column and ruler
(altitude grows upward), the density graph (altitude upward, density to the right on a log axis), the wing-speed graph,
the debris bar chart and the dose graph (the quantity on the horizontal axis grows to the right), every time axis (to
the right), the Sun on the left of the Earth and of a plate in every scene, maps (west on the left, north up), the
Earth's cuts and the belts (north up), the right hand of the right-hand rule (a physical rule, never flipped), and a
memory bit row (left to right). Everything that follows reading order is mirrored with `X()` in the Hebrew version:
title cards, chips and readouts beside a picture, lists, tables, panels side by side, the layer stack, the takeaways,
the next-topic card. "In reading order" in the notes means from the side where a line starts (left in English, right
in Hebrew); "the reading-order end" is the other side.

Numbers on screen are the exact ones of the chapter even where the narration rounds: "about three minutes" is said
where 3.2 minutes may be shown (t5 a3), "under a second" where 0.83 s may be shown, "about four days" where 3.8 days
may be shown (t4 a5).

No company or satellite names on screen: the 49 satellites of February 2022 are dots, the 2009 collision is two unnamed
satellites, the two satellites of January 1994 are unnamed. ESA appears once, as the source of the debris count (t3
b1), and FAI as the body behind the Kármán line (t1 b6), as in the chapter.

Recurring pictures, so that a viewer recognises them from video to video:

- the station window (opening S to B, t5 f4, summary S, A and e1), with its layers: air haze, sunlight, grains, field
  lines;
- the altitude column and ruler, growing upward (opening C and d5, t1 a1 and B, summary D);
- the train of 49 dots, 38 falling (opening a4, t1 c5, summary c1);
- the density graph and the three density bars (t1 A and c4, summary a3);
- the plate in sunlight with its α and ε (t2 B, t2 e1);
- the orbit with the Earth's shadow and the temperature wave (t2 C, t2 e2, summary a5);
- the impact balance, a 1 cm ball against a car (t3 a5, t3 e1, summary b1);
- the size pyramid (t3 B, t3 e2, summary b2);
- the Sun with its three lanes and the three-wave timeline (t4 A, t4 e1, summary b3);
- the sunspot wave with cycle 25 (t4 B, t4 e2, summary b3 and e3);
- the helix on a field line (t4 c6, t5 a1, summary b4);
- the dipole and the magnetosphere bubble, squeezed inside GEO in a storm (t4 D, t4 e3, summary b4 and d4);
- the belts in a cut with the orbits through them (t5 A, t5 f1, summary b5 and D);
- the anomaly map (t5 B, t5 f2, summary b5 and d2);
- the three damage icons: dose, a flipped bit, a spark (t5 D, t5 f3, summary b6);
- the layer stack of the summary, one slot per topic.

## The shared kit: `tools/video/ch07_kit.js`

Loaded after `core.js` and `ch01_kit.js`, the way the chapter 5 kit is: chapter 4's kit is not loaded on chapter 7
pages, and what the chapter needs from the kits of chapters 4 and 5 is copied into this one. The videos are pure
functions of time, so the kit must carry its own physics: copy the pure functions of the chapter's `sims/00-shared.js`
(`window.CH07`; they have no DOM in them) and the `M.*` models of the topic files (`X.t2`, `X.t3`...) instead of loading
the page's simulations. Everything draws with the global `ctx` of core.js, in the 1280 x 720 design space, with the
tokens `C` and fonts `F`; every word goes through `T()`, and the kit's Hebrew is in one `DICT` block.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `card`,
  `kicker`, `checkMark`, `crossMark`, `stars`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle(t, t0, t1, kick, title, sub)`, `takeaways(t, t0, t1, items, starts)`,
  `nextUp(t, t0, kick, title, y)`, `readout`, `numChip`, `angleArc`, `formula` / `formulaCard`, `arrowP`,
  `rightAngle`, `fitLines`, `planeTop`, `carIcon`.
- copied from `ch05_kit.js`: `ltr`, `FG` and `k5Fonts` (the Greek letters ρ α ε σ Δ µ), `uw`, `tagPad`, `countTo`,
  `lensInset`, `curveArrow`, `iconChip`, `runText`, `glide`, `orbDot`, `term`, `bigFormula`, `pow10`, `plotBox`,
  `globe`, `poleView`, `worldMap`, `altRulerMini`, `sunDisc`, `clockChip`, `calendarStrip`, `rocketIcon`,
  `batteryIcon`, `qMark`, `strike`, `stopwatch`, `questionList`, and from `K4` the constants and `period`, `vcirc`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| physics `K7` | the chapter's numbers and models: `SIGMA`, `S0`, `AU`, `AMU`, `QE`, `MP_MEV`, `ME_MEV`, `C`, `ISS_H`, the atmosphere table `ATM` / `ATM_T` / `MOLM` with `rho(h, act)`, `gasT`, `molm`, `ncm3`, `above`; the sunspot series `SSN`, `SSN_S`, `PRED`, `SSN_LAST`; the field `IGRF_N`, `B0`, `TILT`, `POLE_LAT`, `POLE_LON`, `field(lat, lon, h, n)`, `dipole(mlat, r)`; `degC`, `cel`, `lerp`, `mix`; and the topic models `t2` (`cool`, `halfTime`, `balance`, `cycle`, `blanket`), `t3` (`mass`, `energy`, `count`, `cascade`, `shift`), `t4` (`beta`, `tProton`, `tCloud`, `ssn`, `smooth`, `cycleOf`, `peak`, `gyro`, `ram`, `standoff`), `t5` (`mirrorLat`, `mirrorAlt`, `lossCone`, `periods`, `inner`, `outer`, `dose`, `saaDay`) | `sims/00-shared.js` (`window.CH07`) and the `M.*` functions of `sims/topic-02.js` to `topic-05.js` |
| `graph(o)` | the chapter's small graph frame: axes, ticks, log axes, `G.X`, `G.Y`, `G.curve`, `G.pts` | `sims/00-shared.js`, `X.graph` (drawn with core.js `ctx` and the video fonts) |
| `stationWindow(t, o)` | the window of the space station: a rounded frame, black sky with stars, the Earth's limb with a `C.a` haze, the edge of a solar panel; `o.layers` draws any of the four layers over it (air haze, unfiltered sunlight, grain streaks, field lines with spiralling dots), each with its chip | new (opening S to B, t5 f4, summary) |
| `layerStack(x, y, slots, lit, t)` | five numbered slots in reading order that fill one by one, each with its icon and name | new (summary A, B and e1) |
| `dotsTrain(x, y, n, fall, t)` | the 49 dots of February 2022, 38 of them turning `C.d` and sinking into the air band | new (opening a4, t1 c5, summary c1) |
| `airColumn(x, y, w, h, hmax, t)` | a column of air dots whose density follows `K7.rho`; slabs pressing down; a dashed "edge" that fades | `sims/topic-01.js`, `Campus.sim('t1-air')`; `K7.rho`, `K7.ncm3` |
| `densityGraph(x, y, w, h, o)` | density on a log axis against altitude (upward), 0 to 100 km or 0 to 400 km, with dots and readouts ('3.5 times thinner'), the halving ticks | `sims/topic-01.js`, `Campus.sim('t1-air')`, `times()`; `K7.rho`, `K7.graph` |
| `karmanGraph(x, y, w, h, o)` | the speed a wing needs against altitude (to the right), the orbital-speed line, the crossings for a heavy airplane (63 km) and a light glider (85 km) | `sims/topic-01.js`: `wingSpeed()`, `crossing()`, `Campus.sim('t1-karman')`, `crossAt()` |
| `densityBars(x, y, h, levels, t)` | three bars at one altitude on a log scale: quiet 1, average about 7, very stormy 89 | `sims/topic-01.js`, `Campus.sim('t1-thermo')`; `K7.rho(400, act)` |
| `aoErosion(x, y, w, t)` | a satellite meeting O atoms on its ram side; pits; a Kapton sheet thinning (97 microns a year) along a calendar strip | `sims/topic-01.js`: `aoShare()`, `Campus.sim('t1-ao')`, `calc()`, `draw()`, `endAt()` |
| `heatWays(x, y, lit, vac)` | three panels: conduction, convection, radiation; in vacuum convection is struck | new (t2 a2, a3) |
| `coolCurves(x, y, w, h, t)` | the black cube cooling in air and in vacuum, half-way marks at 32 and 69 minutes | `sims/topic-02.js`: `M.cool`, `M.halfTime`, `Campus.sim('t2-cool')`, `dur()` |
| `plateBalance(x, y, coat, t)` | a plate facing the Sun with its α and ε dials, the in and out columns that meet, the thermometer that settles; three plates side by side | `sims/topic-02.js`: `M.balance`, `Campus.sim('t2-balance')`, `plate()`, `draw()` |
| `shadowOrbit(cx, cy, R, t)` | the orbit at 420 km from above, the Earth's shadow, the 93-minute lap and the 36-minute shadow arc | new; `T_ORB` and `ECL` of `sims/topic-02.js` |
| `orbitTemp(x, y, w, h, mm, t)` | temperature against time over two laps at 420 km, light and shadow bands; the 1 mm and 20 mm plates | `sims/topic-02.js`: `M.cycle`, `Campus.sim('t2-cycle')` |
| `mliStack(x, y, layers, t)` | a wall with 0, 1 or 10 shiny sheets, heat arrows hopping sheet to sheet, the watt readout; the blanket stopping heat both ways | `sims/topic-02.js`: `M.blanket`, `Campus.sim('t2-mli')` |
| `radiatorPanel(x, y, t)`, `heaterCoil(x, y, on)` | a panel facing deep space with wavy arrows out; a small coil that clicks on at the minimum line | new |
| `impactScene(x, y, t)`, `balanceBeam(x, y, left, right, t)` | the 1 cm aluminum ball, its speed, the kJ readout; a beam that levels the ball against a car | `sims/topic-03.js`: `M.mass`, `M.energy`, `Campus.sim('t3-energy')`, `scene()`, `like()`, `kmh()` |
| `sizePyramid(x, y, w, h, lit)` | three bands (over 10 cm, 1 to 10 cm, 1 mm to 1 cm) with their counts and the tags dodge, shield, no defense | `sims/topic-03.js`: `M.count`, `Campus.sim('t3-pop')`, `boxes()`, `sq()` |
| `debrisBars(x, y, w, h, t)` | debris by altitude (to the right), the 750 to 1,000 km peak, markers at 600 and 800 km | new; the numbers of "כמה יש, ואיפה" in `content/topic-03.html` |
| `cascadeGraph(x, y, w, h, shell, t)` | fragment count over 200 years for one shell (800 or 550 km), the dashed "today" line | `sims/topic-03.js`: `M.cascade`, `Campus.sim('t3-cascade')` |
| `avoidShift(x, y, w, h, lead, t)` | the gap at the meeting point against time after a 1 cm/s push: 2.6 km a day ahead, 169 m one lap ahead | `sims/topic-03.js`: `M.shift`, `Campus.sim('t3-avoid')` |
| `whipple(x, y, t)` | a grain hitting a thin plate, vaporizing, the cloud spreading before the wall | `sims/topic-03.js`, `Campus.gloss('g-whipple')` |
| `burstTimeline(x, y, w, t)` | the Sun's three lanes and the three waves on a log time axis (8.3 minutes, within an hour, half a day to 4 days), the warning band | `sims/topic-04.js`: `M.tProton`, `M.tCloud`, `Campus.sim('t4-burst')`, `line()`, `spiral()` |
| `sunspotGraph(x, y, w, h, o)` | monthly and smoothed sunspot numbers from 1985, cycle 25's peak (161, October 2024) and its last month (67, November 2026), the 2003 storms | `sims/topic-04.js`: `M.ssn`, `M.smooth`, `M.cycleOf`, `M.peak`, `Campus.sim('t4-cycle')`, `tOf()`, `label()`, `markY()`; `K7.SSN`, `K7.SSN_S`, `K7.PRED` |
| `lorentzView(x, y, t, o)` | a field as a grid of dots, a charge with v, B and F at right angles, the turn into a circle, the radius card, the helix | `sims/topic-04.js`: `M.gyro`, `Campus.sim('t4-lorentz')`, `draw()` |
| `rightHand(x, y, s)` | a right hand with thumb, index and middle finger labelled v, B, F; never mirrored | new |
| `earthCut(cx, cy, R, o)` | the Earth in a cut: the outer core and its depth, current loops; the magnet's offset (exaggerated) | new (t4 d1, t5 b1) |
| `dipoleField(cx, cy, R, tilt, t)` | field lines of the tilted dipole around the Earth, north up, the 9-degree arc | `sims/topic-04.js`: `fieldLine()`, `Campus.sim('t4-dipole')`, `probe()`; `K7.dipole`, `K7.TILT` |
| `magnetosphere(cx, cy, k, standoff, t)` | the bubble from above the pole, the solar wind bending around it, the edge at 10 or 5.7 Earth radii, the GEO ring at 6.6 | `sims/topic-04.js`: `M.ram`, `M.standoff`, `mpause()`, `drawMpause()`, `Campus.sim('t4-msphere')` |
| `trapView(cx, cy, R, t)` | one field line with a particle spiralling, bouncing at the two mirror points, and drifting (protons west, electrons east) | `sims/topic-05.js`: `M.mirrorLat`, `M.mirrorAlt`, `M.periods`, `fieldPt()`, `poly3()`, `Campus.sim('t5-trap')` |
| `beltsSection(cx, cy, k, o)` | the two belts in a cut (inner dense, outer lighter), altitude rings, the orbits drawn through them (low, 20,200 km, GEO) | `sims/topic-05.js`: `M.inner`, `M.outer`, `bell()`, `Campus.sim('t5-belts')`, `sect()`, `tidy()`, `where()` |
| `saaMap(x, y, w, h, o)` | a world map shaded by field strength at 420 km from `K7.field`, the dent's outline, a ground track crossing it, the second lobe | `sims/topic-05.js`: `M.saaDay`, `Campus.sim('t5-saa')`, `apex()`, `grid()`; `K7.field`, `K7.IGRF_N` |
| `seuGrid(x, y, n, t)` | a memory grid, a particle track, one bit flipping from 0 to 1; a current gauge for latch-up | `sims/topic-05.js`: `Campus.sim('t5-seu')`, `clear()`, `draw()` |
| `doseGraph(x, y, w, h, o)` | annual dose (log) against shield thickness for low orbit, GEO and the transfer orbit; the dots at 1, 5 and 10 mm | `sims/topic-05.js`: `M.dose`, `Campus.sim('t5-dose')` |
| `damageIcons(x, y, lit)` | the three damage icons in reading order: dose (an ageing chip), a flipped bit, a spark | new |
| `orbitEnvTable(x, y, rows, lit)` | the closing table: altitude rows against drag, debris, radiation and charging, lighting row by row | new; the closing table of `content/topic-05.html` |
| `altRulerClimb(x, y, h, stops, t)` | the altitude ruler of chapter 4 with a climbing marker and hazard chips at each stop (400 km, 800 km, 20,200 km, GEO) | new, on top of `altRulerMini` |
| `thermo`, `kettleIcon`, `lensFog`, `solderJoint`, `radarDish`, `bulletIcon`, `cometIcon`, `stageIcon`, `cubeIcon`, `powerIcon`, `sparkIcon`, `seesaw`, `handIcon`, `reportSheet`, `detectorGrid` | small glyphs used in several videos | new |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages; the
Hebrew word is the one the voice reads in `say`, so a number appears as a word). «...» is the Hebrew caption (shown in
both versions), and "EN" the English narration. Rows `S0`, `T1`... and `END` have no narration. A label is written
`'English' / 'עברית'`; a helper in `backticks` is one of the kit's.

### `ch07_opening` · סרטון פתיחה: מה מחכה ללוויין שם למעלה?

26 rows (21 narrated), 280 Hebrew words in `say` (1,513 characters without niqqud); about 3:01 in English and 2:31 in Hebrew. 23 vocalized words. Poster: row `b2` at 0.9 (the space station window with the four things the vacuum holds drawn over it: a faint haze of leftover air, unfiltered sunlight, a grain streaking past and charged particles spiralling along the Earth's field lines).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5.

Outline in `data/00-meta.json`: the window (quiet, black, empty), then one by one what the eye does not see
(leftover air, unfiltered sunlight, grains ten times faster than a bullet, a rain of charged particles), and why a
satellite is a machine designed against all of these. The video follows it and starts with the five concrete clues of
the chapter's opening text (holes in the panels, the station moving aside, hot and cold sides, the 38 lost satellites,
instruments switched off over the South Atlantic) before naming the four things; "a machine designed against all
these" becomes "and what engineers do about it" in c1, and the five topics come as five questions. Suggested outline:
"מבט מחלון תחנת החלל: שקט, שחור וריק. חמישה רמזים שזה לא כך, ארבעת הדברים שהריק מכיל, וחמש שאלות לחמשת הנושאים,
מהקרקע ועד גובה הלוויינים." The meta file plans 4 minutes; the estimates are 3:01 in English and 2:31 in Hebrew.

**S · The window**

- `S0` (silent, 1.2 s). Black; the station window fades in (`stationWindow`): a rounded frame (C.panel3 with a C.line bevel), black space in the upper two thirds, the Earth's blue limb across the bottom (a C.a haze line over C.panel), the edge of a sunlit solar panel (C.muted grid with a C.you rim) entering from the right. The window is a picture and is not mirrored. Kicker in reading order: 'Chapter 7 · The space environment' / 'פרק 7 · סביבת החלל'.
- `s1` (hold 0.3 s) «מהחלון של תחנת החלל הכול נראה שקט. שחור למעלה, כדור הארץ כחול למטה, ושום דבר לא זז.»
  - EN: "From the window of the space station, everything looks quiet. Black above, the blue Earth below, and nothing moves."
  - Title in reading order above the window: 'What waits for a satellite up there?' / 'מה מחכה ללוויין שם למעלה?'. **@שחור / Black:** the black above deepens and a sparse star field settles (core `stars`). **@כדור / Earth:** the limb brightens; a few clouds below drift too slowly to see. **@זז / moves:** a small tag 'nothing moves' / 'שום דבר לא זז' (C.muted) under the window; the picture holds still.
**A · What the eye does not see**

- `a1` «קל לחשוב שלוויין שהגיע למסלול הגיע למקום ריק, שבו שום דבר כבר לא נוגע בו.»
  - EN: "It's easy to think that a satellite in orbit has reached an empty place, where nothing touches it any more."
  - The window slides to the reading-order start and shrinks; on the other side a satellite (core `sat`) floats in an empty dark frame. **@ריק / empty:** a dashed outline around it and the tag 'an empty place?' / 'מקום ריק?' (C.muted).
- `a2` «אבל בלוחות הסולריים של התחנה יש נקבים קטנים. ומדי פעם היא מזיזה את עצמה, כדי שמשהו לא יפגע בה.»
  - EN: "But the station's solar panels have small holes in them. And now and then it moves itself, so that something won't hit it."
  - Back on the window. **@נקבים / holes:** a lens inset (`lensInset`) on the solar panel: one magnified cell with three tiny holes ringed in C.d; label 'small holes' / 'נקבים קטנים'. **@מזיזה / moves:** a small station glyph shifts upward along a dashed C.c arrow while a C.d dot crosses its old place; label 'moves aside' / 'זזה הצידה'.
- `a3` «הצד המואר של לוויין חם ממים רותחים. הצד המוצל שלו קר מכל מקום על פני כדור הארץ. באותו רגע.»
  - EN: "The sunlit side of a satellite is hotter than boiling water. Its shaded side is colder than any place on Earth. At the same moment."
  - One satellite, the Sun (`sunDisc`) on the left. **@חם / hotter:** its sunlit side glows C.b; thermometer chip 'hotter than boiling water' / 'חם ממים רותחים'. **@קר / colder:** its shaded side turns C.ice; thermometer chip 'colder than anywhere on Earth' / 'קר מכל מקום על פני כדור הארץ'. **@רגע / moment:** a clock chip between the two thermometers: 'the same moment' / 'באותו רגע'.
- `a4` «בפברואר 2022 שוגרו 49 לוויינים, ו-38 מהם נפלו בתוך ימים, בגלל סערה שהתחילה על השמש.»
  - EN: "In February twenty twenty-two, forty-nine satellites were launched, and thirty-eight of them fell within days, because of a storm that began on the Sun."
  - Date chip 'February 2022' / 'פברואר 2022'. **@ארבעים / forty-nine:** a train of 49 small dots (C.a) slides in above a low limb with a faint air band; counter '49'. **@ושלושים / thirty-eight:** 38 of the dots turn C.d and sink into the band, leaving short bright trails; counter '38 / 49'. **@סערה / storm:** a small Sun at the upper left flares (C.flare) and a front sweeps down to the limb; label 'a storm on the Sun' / 'סערה על השמש'. No company name on screen.
- `a5` (hold 0.6 s) «ומעל דרום האוקיינוס האטלנטי מכבים בלוויינים מכשירים רגישים, פעם אחר פעם, בכל מעבר.»
  - EN: "And over the South Atlantic, operators switch off sensitive instruments, again and again, on every pass."
  - **@דרום / South:** a map strip (`worldMap`, west on the left) centred on the South Atlantic; a faint C.e oval over South America and the ocean; a low satellite's track crosses it. **@מכבים / switch:** each time the satellite enters the oval an instrument icon beside it greys out, and lights again as it leaves; tally 'every pass' / 'בכל מעבר'.
**B · The vacuum is not empty**

- `T1` (silent, 0.6 s). Cross-fade back to the full station window.
- `b1` «הריק אינו ריק. יש בו שאריות של אוויר, ואור שמש בלי שום מסנן.»
  - EN: "The vacuum is not empty. It holds leftover air, and sunlight with no filter at all."
  - Title in reading order: 'The vacuum is not empty' / 'הריק אינו ריק'. **@אינו / not:** the tag 'an empty place?' from a1 returns on the window and is struck through. **@שאריות / leftover:** layer 1: a faint haze of C.a dots drifts across the window; chip 'leftover air' / 'שאריות אוויר'. **@ואור / sunlight:** layer 2: a beam (C.flare) enters from the left with no haze around it; chip 'sunlight, no filter' / 'אור שמש בלי מסנן'.
- `b2` «יש בו גרגרים שנעים מהר פי עשרה מקליע, וחלקיקים טעונים שכלואים בשדה המגנטי של כדור הארץ.»
  - EN: "It holds grains moving ten times faster than a bullet, and charged particles trapped in the Earth's magnetic field."
  - **@גרגרים / grains:** layer 3: short bright streaks (C.d) cross the window; beside them a bullet glyph and the chip 'ten times faster than a bullet' / 'מהר פי עשרה מקליע'. **@וחלקיקים / charged:** layer 4: faint dipole field lines (C.e) arch over the limb with small dots spiralling along them; chip 'charged particles, trapped' / 'חלקיקים טעונים, לכודים'. Poster frame: all four layers on the window.
- `b3` (hold 0.4 s) «לכל אלה יחד קוראים סביבת החלל.»
  - EN: "All of these together are called the space environment."
  - **@סביבת / space:** the four chips gather under one bracket: 'the space environment' / 'סביבת החלל' (F.DISP, C.you).
- `b4` (hold 0.5 s) «בפרקים הקודמים הלוויין היה נקודה שנעה במסלול. בפרק הזה נשאל מה קורה לה בדרך.»
  - EN: "In the earlier chapters the satellite was a point moving along an orbit. In this chapter we ask what happens to it on the way."
  - The window dims. **@נקודה / point:** a plain dot moves along a thin ellipse around a small Earth; chip 'earlier chapters: a point on an orbit' / 'בפרקים הקודמים: נקודה על מסלול'. **@קורה / happens:** the dot becomes a satellite glyph and small question marks (`qMark`) pop along its path: 'what happens on the way?' / 'מה קורה בדרך?'.
**C · Five questions on the way up**

- `T2` (silent, 0.6 s). Cross-fade to an altitude column on the picture side: ground at the bottom, broken axis with ticks 0, 100, 400, 1,000, 20,000 and 36,000 km, tag 'not to scale' / 'לא בקנה מידה'. The column grows upward in both versions.
- `c1` «נעלה מפני הקרקע אל גובה הלוויינים, בחמישה נושאים. בכל אחד נגלה עוד משהו שנמצא בריק, ומה מהנדסים עושים נגדו.»
  - EN: "We'll climb from the ground to the altitude of satellites, in five topics. In each we'll find one more thing that's in the vacuum, and what engineers do about it."
  - **@נעלה / climb:** a gold marker climbs from the ground. **@בחמישה / five:** five step marks light on the column, numbered 1 to 5. **@מהנדסים / engineers:** beside each step a pair of small icons: a hazard (C.d) and a shield with a wrench (C.c); tag 'and what engineers do' / 'ומה עושים המהנדסים'.
- `c2` «הראשון: היכן מתחיל החלל, ומה נשאר שם מהאוויר?»
  - EN: "First: where does space begin, and what's left of the air up there?"
  - Question card 1 in reading order beside the column, with an icon of a thinning air column: 'Where does space begin, and what is left of the air?' / 'היכן מתחיל החלל, ומה נשאר מהאוויר?'. Step 1 glows.
- `c3` «השני: למה לוויין חם בצד אחד וקר בצד אחר?»
  - EN: "Second: why is a satellite hot on one side and cold on the other?"
  - Card 2, icon a plate half C.b and half C.ice: 'Why is a satellite hot on one side and cold on the other?' / 'למה לוויין חם בצד אחד וקר בצד אחר?'. Step 2 glows.
- `c4` «השלישי: מה עוד נע שם, וכמה זה מסוכן?»
  - EN: "Third: what else is moving up there, and how dangerous is it?"
  - Card 3, icon a few C.d grains: 'What else is moving up there, and how dangerous is it?' / 'מה עוד נע שם, וכמה זה מסוכן?'. Step 3 glows.
- `c5` «הרביעי: מי שולח את החלקיקים הטעונים, ומה עומד בדרכם?»
  - EN: "Fourth: who sends the charged particles, and what stands in their way?"
  - Card 4, icon the Sun with two field lines: 'Who sends the charged particles, and what stands in their way?' / 'מי שולח את החלקיקים הטעונים, ומה עומד בדרכם?'. Step 4 glows.
- `c6` (hold 0.5 s) «והחמישי: איפה הקרינה מסוכנת, ומה היא עושה ללוויין?»
  - EN: "And fifth: where is radiation dangerous, and what does it do to a satellite?"
  - Card 5, icon two belts around a small Earth: 'Where is radiation dangerous, and what does it do to a satellite?' / 'איפה הקרינה מסוכנת, ומה היא עושה ללוויין?'. All five cards stay; the five steps are lit.
**D · What you will be able to do; the first question**

- `T3` (silent, 0.6 s). The five cards shrink into a column of five chips at the reading-order end.
- `d1` «בסוף הפרק תדעו להסביר מה קובע את הטמפרטורה של לוויין, ולהעריך כמה מסוכן רסיס לפי הגודל והמהירות שלו.»
  - EN: "By the end you'll be able to explain what sets a satellite's temperature, and to judge how dangerous a fragment is from its size and its speed."
  - Header in reading order 'By the end of the chapter' / 'בסוף הפרק'. Goal chips in reading order: **@הטמפרטורה / temperature:** a thermometer, 'what sets a satellite's temperature' / 'מה קובע את הטמפרטורה של לוויין'. **@רסיס / fragment:** a grain with a speed arrow, 'how dangerous a fragment is: size and speed' / 'כמה מסוכן רסיס: גודל ומהירות'.
- `d2` «תדעו לקשור סערה על השמש למה שקורה ללוויין, ולהתאים לכל מסלול את הסכנות העיקריות שלו.»
  - EN: "You'll connect a storm on the Sun to what happens to a satellite, and match each orbit with its main hazards."
  - **@סערה / storm:** a curved arrow from a small Sun to a satellite, 'from a storm on the Sun to the satellite' / 'מסערה על השמש ועד הלוויין'. **@מסלול / orbit:** three rings labelled LEO, MEO, GEO, 'each orbit and its main hazards' / 'לכל מסלול הסכנות שלו'.
- `d3` «הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים LEO, MEO ו-GEO.»
  - EN: "It all rests on what you already know: orbital velocity and period, and the orbit families LEO, MEO and GEO."
  - A strip 'You already know' / 'כבר למדתם': **@מהירות / velocity:** 'orbital velocity and period (chapter 1)' / 'מהירות מסלולית וזמן מחזור (פרק 1)'. **@ומשפחות / families:** a mini altitude ruler with LEO, MEO, GEO, 'orbit families (chapter 4)' / 'משפחות המסלולים (פרק 4)'.
- `d4` «הנוסחאות מחכות בצד, למי שרוצה. אפשר להבין את הפרק כולו גם בלעדיהן.»
  - EN: "The formulas wait on the side, for those who want them. You can follow the whole chapter without them."
  - **@הנוסחאות / formulas:** a closed box at the reading-order end, 'formulas: for those who want them' / 'נוסחאות: למי שרוצה' (C.muted), its lid shut; under it a check mark and 'the whole chapter, also without them' / 'הפרק כולו, גם בלעדיהן'.
- `d5` (hold 1.6 s) «מתחילים מהשאלה הפשוטה ביותר: איפה בכלל מתחיל החלל?»
  - EN: "We start with the simplest question: where does space begin at all?"
  - Everything fades except the altitude column. **@איפה / where:** a bracket on the column from the ground to 400 km and the question 'Where does space begin?' / 'איפה מתחיל החלל?' (F.DISP, C.you).
- `END` (silent, 0.8 s). Hold, then fade to black.

### `ch07_t1` · סיכום נושא 1: גבול החלל והאטמוספרה השיורית

35 rows (29 narrated), 491 Hebrew words in `say` (2,864 characters without niqqud); about 4:45 in English and 4:15 in Hebrew. 36 vocalized words. Poster: row `b5` at 0.95 (the Kármán graph: the speed a wing needs, a curve for a heavy airplane and one for a light glider, crossing the orbital-speed line at 63 km and 85 km, with the 80 km and 100 km lines marked).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6; B: b1, b2, b3, b4, b5, b6, b7; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: an air column that thins without end, Kármán's idea and the numbers 100 and 80,
the leftover gas at satellite altitudes that swells with the Sun, and atomic oxygen eroding the ram side. The video
follows it in that order and adds the misconception of the thermosphere ("temperature is not heat"). Suggested
outline: "עמוד אוויר שמתדלדל בלי סוף (פי 2.4 מיליון ב-100 ק״מ), הרעיון של קרמן והמספרים 100 ו-80, שאריות הגז
בגובה הלוויינים שמתנפחות עם השמש (פי 7 עד פי 89 ב-400 ק״מ), טמפרטורה שאינה חום, וחמצן אטומרי ששוחק את החזית."

**S · Title**

- `S0` (silent, 1.0 s). A dark frame; the Earth's limb along the bottom with a thin blue haze (C.a).
- `s1` (hold 0.3 s) «סיכום הנושא הראשון: היכן מתחיל החלל, ומה נשאר שם מהאוויר?»
  - EN: "Topic one in short: where does space begin, and what is left of the air up there?"
  - `topicTitle`: kicker 'Chapter 7 · Topic 1 · Summary' / 'פרק 7 · נושא 1 · סיכום', title 'The edge of space and the residual atmosphere' / 'גבול החלל והאטמוספרה השיורית', question 'Where does space begin, and what is left of the air up there?' / 'היכן מתחיל החלל, ומה נשאר שם מהאוויר?'.
**A · An atmosphere with no edge**

- `a1` «רוב האנשים יענו שהחלל מתחיל במקום שבו נגמר האוויר. אבל האוויר לא נגמר בשום מקום.»
  - EN: "Most people would say space begins where the air ends. But the air doesn't end anywhere."
  - An air column (`airColumn`) from the ground to the top of the frame: dense C.a dots at the bottom, thinning upward. **@נגמר / ends:** a dashed line across it at 100 km with the tag 'where the air ends?' / 'איפה נגמר האוויר?'. **@אבל / But:** the line fades; the dots go on above it, fewer and fewer.
- `a2` «האוויר שלמעלה לוחץ על האוויר שלמטה. לכן הוא דחוס ליד הקרקע, ומתדלדל ככל שעולים.»
  - EN: "The air above presses on the air below. So it is dense near the ground, and thins as you climb."
  - The column becomes a stack of slabs. **@לוחץ / presses:** each slab presses on the one below (small C.muted arrows). **@דחוס / dense:** the bottom slabs squeeze and the dots crowd; label 'dense' / 'דחוס'. **@ומתדלדל / thins:** upward the slabs thin out; label 'thinner' / 'דליל יותר'.
- `a3` «בגובה 11 ק״מ, שבו טסים מטוסי נוסעים, הוא דליל פי 3.5. בגובה 100 ק״מ, פי 2.4 מיליון.»
  - EN: "At eleven kilometers, where airliners fly, it is three and a half times thinner. At a hundred kilometers, two point four million times."
  - The density graph builds beside the column (`densityGraph`: altitude upward from 0 to 100 km, density on a log axis growing to the right; not mirrored). **@אחד / eleven:** a dot at 11 km with an airliner glyph (`planeTop`) and readout '3.5 times thinner' / 'דליל פי 3.5'. **@מאה / hundred:** a dot at 100 km, readout '2.4 million times thinner' / 'דליל פי 2.4 מיליון'.
- `a4` «במאה הקילומטרים הראשונים הצפיפות יורדת בממוצע פי שניים בכל 5 ק״מ.»
  - EN: "Over the first hundred kilometers, density halves about every five kilometers."
  - **@שניים / halves:** halving steps along the curve: every 5 km a short tick with '½', twenty of them up to 100 km; chip 'half every 5 km' / 'חצי בכל 5 ק״מ'.
- `a5` «זו הנוסחה הברומטרית: הצפיפות בגובה פני הים, כפול e בחזקת מינוס הגובה חלקי גובה הסקאלה, כ-7 ק״מ.»
  - EN: "The barometric formula: density at sea level, times e to the minus altitude over the scale height, about seven kilometers."
  - `formulaCard` in reading order: ρ = ρ₀ · e^(−h/H). Symbol by symbol, each lit as it is said: **@הצפיפות / density:** ρ₀, 'density at sea level' / 'הצפיפות בגובה פני הים'. **@אי / e:** e. **@הגובה / altitude:** h/H, 'altitude over scale height' / 'הגובה חלקי גובה הסקאלה'. **@כשבעה / seven:** chip 'H: about 7 km' / 'H: כ-7 ק״מ'.
- `a6` (hold 0.4 s) «והעקומה לא מגיעה לאפס. בגובה 400 ק״מ האוויר דליל יותר מפי 300 מיליארד, ועדיין יש בכל סנטימטר מעוקב כ-150 מיליון חלקיקים.»
  - EN: "And it never reaches zero. At four hundred kilometers the air is three hundred billion times thinner, yet each cubic centimeter still holds a hundred fifty million particles."
  - The graph's altitude axis stretches to 400 km; the curve keeps falling and never touches the axis. **@ארבע / four:** a dot at 400 km, readout 'over 300 billion times thinner' / 'דליל יותר מפי 300 מיליארד'. **@סנטימטר / cubic:** a lens inset of one cubic centimeter with dots inside: 'about 150 million particles' / 'כ-150 מיליון חלקיקים'.
**B · The Kármán line**

- `T1` (silent, 0.6 s). The graph slides aside; the altitude ruler stays.
- `b1` «אם לאוויר אין קצה, איפה מעבירים את הקו? המהנדס תיאודור פון קרמן הציע רעיון.»
  - EN: "If the air has no edge, where do you draw the line? The engineer Theodore von Kármán had an idea."
  - **@הקו / line:** a dashed question line across the ruler: 'where to draw the line?' / 'איפה מעבירים את הקו?'. **@קרמן / Kármán:** name card 'Theodore von Kármán' / 'תיאודור פון קרמן' with the tag 'engineer' / 'מהנדס'.
- `b2` «מטוס נשען על האוויר. כשהאוויר דליל יותר, הוא חייב לטוס מהר יותר כדי לקבל אותו עילוי.»
  - EN: "An airplane leans on the air. In thinner air it must fly faster to get the same lift."
  - An airplane (`planeTop`) flying left to right through a stream of air dots. **@נשען / leans:** a lift arrow (C.c) up from the wing. **@מהר / faster:** the air dots thin and the plane's speed arrow lengthens; chip 'thinner air: faster' / 'אוויר דליל: מהר יותר'.
- `b3` «התנאי: עילוי ששווה למשקל. מכאן המהירות שהכנף צריכה, והיא גדלה ככל שהצפיפות יורדת.»
  - EN: "The condition: lift equals weight. That gives the speed the wing needs, and it grows as density drops."
  - **@עילוי / lift:** card 'lift = weight' / 'עילוי = משקל' with the two arrows balanced. **@המהירות / speed:** the wing-speed graph (`karmanGraph`: altitude growing to the right, speed upward): the curve 'speed the wing needs' / 'המהירות שהכנף צריכה'. **@גדלה / grows:** the curve climbs steeply as the altitude grows.
- `b4` «בגובה מסוים היא משתווה למהירות המסלולית, כ-7.8 ק״מ בשנייה. מעליו הכנף לא מוסיפה דבר: שם נגמרת התעופה.»
  - EN: "At some altitude it equals orbital speed, about seven point eight kilometers a second. Above that the wing adds nothing: flight ends there."
  - **@משתווה / equals:** a horizontal line 'orbital speed, about 7.8 km/s' / 'מהירות מסלולית, כ-7.8 ק״מ בשנייה'; the curve meets it, a dot at the crossing. **@מעליו / Above:** the region beyond the crossing shades. **@נגמרת / ends:** label 'flight ends here' / 'כאן נגמרת התעופה'.
- `b5` «הגובה תלוי במטוס: 63 ק״מ למטוס כבד, 85 לדאון קל. לכן המספר הוא עניין של הסכמה.»
  - EN: "The altitude depends on the aircraft: sixty-three kilometers for a heavy airplane, eighty-five for a light glider. So the number is a matter of agreement."
  - **@שישים / sixty-three:** the curve of a heavy airplane crosses at 63 km (dot, label '63 km' / '63 ק״מ'). **@שמונים / eighty-five:** a second curve, a light glider, crosses at 85 km. **@הסכמה / agreement:** a bracket between the two crossings: 'a matter of agreement' / 'עניין של הסכמה'. Poster frame.
- `b6` «100 ק״מ לפי FAI, הפדרציה האווירונאוטית הבין-לאומית: זה קו קרמן המקובל. 80 ק״מ בארצות הברית. והחוק הבין-לאומי אינו קובע גבול.»
  - EN: "A hundred kilometers, by the International Aeronautical Federation, the FAI: the accepted Kármán line. Eighty in the United States. And international law sets no boundary."
  - An altitude ruler (`altRulerMini`) with marks whose labels sit in reading order: **@מאה / hundred:** 100 km, 'FAI: the Kármán line' / 'FAI: קו קרמן'. **@שמונים / Eighty:** 80 km, 'United States' / 'ארצות הברית'. **@והחוק / law:** a document glyph, 'international law: no boundary' / 'החוק הבין-לאומי: אין גבול'.
- `b7` (hold 0.4 s) «וזה אינו הגובה שבו אפשר להקיף את כדור הארץ: לוויין בגובה 100 ק״מ היה נבלם ונופל כמעט מיד.»
  - EN: "And it is not the altitude where you can orbit: a satellite at a hundred kilometers would brake and fall almost at once."
  - **@להקיף / orbit:** a satellite on a circle at 100 km around a small Earth (tag 'not to scale' / 'לא בקנה מידה'). **@נבלם / brake:** drag arrows (C.d) and the path spirals down within part of a lap; cross mark 'not an orbit' / 'לא מסלול'.
**C · The residual atmosphere and the Sun**

- `T2` (silent, 0.6 s). The ruler zooms upward; a band above 100 km comes into view.
- `c1` «לגז הדליל שנשאר בגובה הלוויינים קוראים האטמוספרה השיורית, ולשכבה שלו תרמוספרה.»
  - EN: "The thin gas left at satellite altitudes is the residual atmosphere, and its layer is the thermosphere."
  - **@השיורית / residual:** a faint band of C.a dots above 100 km, label 'the residual atmosphere' / 'האטמוספרה השיורית'. **@תרמוספרה / thermosphere:** a bracket on the band: 'thermosphere' / 'תרמוספרה'.
- `c2` «לוויין חוצה אותו ב-7.7 ק״מ בשנייה, וכל מטר רבוע בחזית שלו פוגע בשנה בכמעט קילוגרם של גז. זה מקור הגרר.»
  - EN: "A satellite crosses it at seven point seven kilometers a second. Each square meter of its front meets almost a kilogram of gas a year: the source of drag."
  - **@חוצה / crosses:** a satellite crosses the band left to right; chip '7.7 km/s' / '7.7 ק״מ בשנייה'. **@קילוגרם / kilogram:** a square meter on its front sweeps up dots that pile into a small bag: 'almost 1 kg a year, per square meter' / 'כמעט 1 ק״ג בשנה, לכל מטר רבוע'. **@הגרר / drag:** a backward C.d arrow: 'drag' / 'גרר'.
- `c3` «וכמות הגז אינה קבועה: קרינה אולטרה-סגולה וקרני X מהשמש מחממות את התרמוספרה, והיא מתנפחת כלפי מעלה.»
  - EN: "And the amount isn't constant: ultraviolet light and X-rays from the Sun heat the thermosphere, and it swells upward."
  - **@קבועה / constant:** the tag 'constant?' / 'קבועה?' with a cross. **@מחממות / heat:** the Sun at the upper left sends rays (C.flare) 'UV and X-rays' / 'אולטרה-סגול וקרני X' into the band, which warms (a C.b tint). **@מתנפחת / swells:** the band's upper edge rises.
- `c4` «בגובה 400 ק״מ הצפיפות בשמש ממוצעת גדולה כמעט פי 7 מאשר בשמש שקטה. בשמש סוערת מאוד, פי 89.»
  - EN: "At four hundred kilometers, the density under an average Sun is almost seven times that of a quiet Sun. Under a very stormy Sun, eighty-nine times."
  - Three bars at 400 km in reading order, on a log scale (tag 'log scale' / 'סקאלה לוגריתמית'): 'quiet Sun' / 'שמש שקטה' at 1. **@שבעה / seven:** 'average Sun' / 'שמש ממוצעת' grows to almost 7 times. **@שמונים / eighty-nine:** 'very stormy Sun' / 'שמש סוערת מאוד' grows to 89 times.
- `c5` «כך אבדו 38 מתוך 49 לוויינים בפברואר 2022: סערה מהשמש ניפחה את האטמוספרה בגובה של כ-210 ק״מ.»
  - EN: "That is how thirty-eight of forty-nine satellites were lost in February twenty twenty-two: a storm from the Sun swelled the atmosphere at about two hundred ten kilometers."
  - The train of 49 dots from the opening, at about 210 km. **@שלושים / thirty-eight:** 38 turn C.d and fall; counter '38 / 49'. **@סערה / storm:** a storm front from the Sun; the band swells over the train; chip 'February 2022' / 'פברואר 2022'.
- `c6` (hold 0.4 s) «הגז שם חם מאות מעלות, ובשמש סוערת יותר מאלף, ובכל זאת לוויין לא נשרף בו. טמפרטורה אינה חום: כמעט אין שם חלקיקים שימסרו אותו.»
  - EN: "The gas there is hundreds of degrees, over a thousand under a stormy Sun, yet a satellite doesn't burn. Temperature is not heat: there are almost no particles to hand the heat over."
  - A thermometer beside the band reads 'hundreds of degrees' / 'מאות מעלות'. **@מאלף / thousand:** the stormy-Sun readout: 'over 1,000°C' / 'יותר מ-1,000°C'. **@אינה / not:** a lens inset: a satellite surface with only a few dots hitting it, far apart; card 'temperature is not heat' / 'טמפרטורה אינה חום'.
**D · Atomic oxygen**

- `T3` (silent, 0.6 s). The band stays; the Sun's rays turn violet.
- `d1` «ממה עשוי הגז? הקרינה האולטרה-סגולה מפרקת מולקולות חמצן לאטומים בודדים: חמצן אטומרי.»
  - EN: "What is the gas made of? Ultraviolet light splits oxygen molecules into single atoms: atomic oxygen."
  - **@מפרקת / splits:** a UV ray (C.flare) hits an O₂ molecule (two joined circles), which splits. **@אטומרי / atomic:** two single O atoms fly apart; label 'atomic oxygen' / 'חמצן אטומרי'.
- `d2` «בין 180 ל-650 ק״מ בערך הוא המרכיב העיקרי של האטמוספרה השיורית.»
  - EN: "Between about a hundred eighty and six hundred fifty kilometers, it is the main component."
  - **@המרכיב / main:** on the altitude ruler a band from 180 to 650 km lights: 'the main component' / 'המרכיב העיקרי'.
- `d3` «הלוויין פוגש את האטומים מלפנים, בצד שפונה לכיוון התנועה: החזית. כל אטום מתרכב עם החומר, ושוחק אותו.»
  - EN: "The satellite meets the atoms head-on, on the side facing its motion: the ram side. Each atom combines with the material, and erodes it."
  - A satellite moving left to right. **@מלפנים / head-on:** O atoms meet it head-on. **@החזית / ram:** its front face highlights: 'ram side' / 'החזית'. **@ושוחק / erodes:** small pits (C.d) appear on the face; the surface roughens.
- `d4` «בגובה 400 ק״מ נשחקים מקפטון חשוף כ-97 מיקרון בשנה. יריעה של 25 מיקרון הייתה נעלמת בתוך שלושה חודשים.»
  - EN: "At four hundred kilometers, bare Kapton loses about ninety-seven microns a year. A twenty-five micron sheet would be gone in three months."
  - A side cut of a Kapton sheet (gold). **@כתשעים / ninety-seven:** a thickness bar 'bare Kapton: about 97 microns a year' / 'קפטון חשוף: כ-97 מיקרון בשנה' shrinks. **@שלושה / three:** a 25 micron sheet thins away along a calendar strip of three months.
- `d5` (hold 0.5 s) «לכן בוחרים לחזית חומרים שאינם מתחמצנים, ומצפים חומרים רגישים בשכבה דקה של תחמוצת צורן: בעצם, זכוכית.»
  - EN: "So the ram side gets materials that don't oxidize, and sensitive ones get a thin coat of silicon oxide: in fact, glass."
  - **@מתחמצנים / oxidize:** chip 'materials that do not oxidize' / 'חומרים שאינם מתחמצנים' (C.c) on the ram side. **@זכוכית / glass:** a thin C.c coat on a sensitive surface, 'silicon oxide: glass' / 'תחמוצת צורן: זכוכית'; the atoms bounce off.
**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways card.
- `e1` «שלושה דברים לקחת מהנושא. אחד: לאטמוספרה אין קצה, וקו קרמן הוא הסכמה: 100 ק״מ ברוב העולם, 80 בארצות הברית.»
  - EN: "Three things to take away. One: the atmosphere has no edge, and the Kármán line is an agreement: a hundred kilometers in most of the world, eighty in the United States."
  - `takeaways`, item 1, with a mini ruler: **@אחד / One:** 'No edge; the Kármán line is an agreement' / 'אין קצה; קו קרמן הוא הסכמה'. **@מאה / hundred:** the marks 100 and 80 light on the mini ruler.
- `e2` «שניים: בגובה הלוויינים נשאר גז דליל, וכשהשמש פעילה הצפיפות שלו גדלה פי כמה ועד פי עשרות.»
  - EN: "Two: a thin gas remains at satellite altitudes, and when the Sun is active its density grows several-fold, up to tens of times."
  - **@שניים / Two:** item 2: 'A thin gas remains, and the Sun swells it' / 'נשאר גז דליל, והשמש מנפחת אותו'. **@פעילה / active:** a mini density bar grows several-fold as a mini Sun brightens.
- `e3` (hold 0.5 s) «שלושה: חמצן אטומרי שוחק את חזית הלוויין, ולכן מתחשבים בו כבר בתכנון.»
  - EN: "Three: atomic oxygen erodes the satellite's ram side, so it is designed for from the start."
  - **@שלושה / Three:** item 3: 'Atomic oxygen erodes the ram side' / 'חמצן אטומרי שוחק את החזית', with a mini pitted face.
- `e4` (hold 1.6 s) «גז דליל כל כך כמעט אינו מוסר חום. אז מה קובע את הטמפרטורה של לוויין? זה הנושא הבא: ריק וטמפרטורות.»
  - EN: "A gas this thin hardly passes any heat. So what sets a satellite's temperature? That is the next topic: vacuum and temperatures."
  - **@חום / heat:** a few far-apart dots by a satellite; no heat passes. **@הטמפרטורה / temperature:** a thermometer with a question mark on the satellite. **@הבא / next:** `nextUp`: 'Next topic: vacuum and temperatures' / 'בנושא הבא: ריק וטמפרטורות'.
- `END` (silent, 0.8 s). Hold, then fade to black.

### `ch07_t2` · סיכום נושא 2: ריק וטמפרטורות

35 rows (29 narrated), 508 Hebrew words in `say` (2,866 characters without niqqud); about 4:44 in English and 4:23 in Hebrew. 66 vocalized words. Poster: row `b7` at 0.9 (three plates side by side in the same sunlight, each with its absorptivity and emissivity and its temperature: black 129°C, white −3°C, polished aluminum 245°C).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6; B: b1, b2, b3, b4, b5, b6, b7, b8; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d4, d5; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: a cup of tea in air and in vacuum, one plate facing the Sun in four coatings, a
whole lap of light and shadow, and a thermal blanket built layer by layer. The video uses the chapter's own pictures:
the black cube of the simulation `t2-cool` (not a cup of tea), and three coatings (black, white, polished aluminum);
the fourth coating of the simulation, the radiator mirror, comes back as the radiator of d5 without its number.
Suggested outline: "קובייה חמה שמתקררת לאט יותר בריק, לוח אחד מול השמש בשלושה ציפויים (129°C, 3°C מתחת לאפס,
245°C), הקפה שלמה של אור וצל (מאתיים מעלות בכל הקפה), ושמיכה תרמית שמבודדת לשני הכיוונים."

**S · Title**

- `S0` (silent, 1.0 s). A dark frame; a satellite half lit by the Sun on the left.
- `s1` (hold 0.3 s) «סיכום הנושא השני: למה לוויין חם בצד אחד וקר בצד אחר?»
  - EN: "Topic two in short: why is a satellite hot on one side and cold on the other?"
  - `topicTitle`: 'Chapter 7 · Topic 2 · Summary' / 'פרק 7 · נושא 2 · סיכום', 'Vacuum and temperatures' / 'ריק וטמפרטורות', 'Why is a satellite hot on one side and cold on the other?' / 'למה לוויין חם בצד אחד וקר בצד אחר?'.
**A · What is missing without air**

- `a1` «לריק עצמו אין טמפרטורה: אין בו כמעט מה שיהיה חם או קר. טמפרטורה יש לעצמים.»
  - EN: "Vacuum itself has no temperature: almost nothing in it can be hot or cold. Objects have temperatures."
  - An empty box 'vacuum' / 'ריק' with a few dots in it. **@אין / no:** a thermometer at the box shows a question mark; tag 'no temperature' / 'אין טמפרטורה'. **@לעצמים / Objects:** a satellite and a plate move into the box, each with its own thermometer: 'objects have temperatures' / 'טמפרטורה יש לעצמים'.
- `a2` «חום עובר בשלוש דרכים. הולכה: דרך חומר שנוגע בחומר. הסעה: עם גז או נוזל שנע. וקרינה: אור שנושא חום.»
  - EN: "Heat moves in three ways. Conduction: through material that touches material. Convection: with a moving gas or liquid. And radiation: light that carries heat."
  - Three panels in reading order: **@הולכה / Conduction:** two touching blocks, C.b dots crossing the contact: 'conduction' / 'הולכה'. **@הסעה / Convection:** a rising loop of gas: 'convection' / 'הסעה'. **@וקרינה / radiation:** wavy C.b arrows from a hot ball: 'radiation' / 'קרינה'.
- `a3` «בריק אין אוויר, ולכן אין הסעה. נשארות הולכה בתוך הלוויין, וקרינה כלפי חוץ.»
  - EN: "In vacuum there is no air, so no convection. What remains is conduction inside the satellite, and radiation outward."
  - The panels get the header 'in vacuum' / 'בריק': **@הסעה / convection:** the convection panel is struck through, 'no air' / 'אין אוויר'. **@הולכה / conduction:** conduction stays, retitled 'inside the satellite' / 'בתוך הלוויין'. **@וקרינה / radiation:** radiation stays, retitled 'outward' / 'כלפי חוץ'.
- `a4` «קובייה חמה צבועה שחור מתקררת חצי מהדרך בתוך 32 דקות באוויר, ובתוך 69 דקות בריק.»
  - EN: "A hot cube painted black cools halfway in thirty-two minutes in air, and in sixty-nine minutes in vacuum."
  - Cooling graph (`coolCurves`: time in minutes to the right, temperature upward from 20°C to 100°C) with a black cube icon. **@שלושים / thirty-two:** the 'in air' / 'באוויר' curve drops; its half-way point marked '32 min' / '32 דקות'. **@שישים / sixty-nine:** the 'in vacuum' / 'בריק' curve, slower; half-way at '69 min' / '69 דקות'.
- `a5` «כלומר, עצם חם בריק אינו קופא מיד: הוא מתקרר לאט. בלוויינים הבעיה הנפוצה היא דווקא עודף חום.»
  - EN: "So a hot object in vacuum does not freeze at once: it cools slowly. In satellites the common problem is too much heat."
  - **@קופא / freeze:** the tag 'freezes at once?' / 'קופא מיד?' is crossed out over the slow vacuum curve. **@עודף / too:** a satellite with a glowing C.b box inside: 'the common problem: too much heat' / 'הבעיה הנפוצה: עודף חום'.
- `a6` (hold 0.4 s) «ועוד: בריק גזים מתנדפים מחומרים ומתעבים על עדשות, ומתכות נקיות עלולות להיצמד זו לזו, בריתוך קר.»
  - EN: "Also, in vacuum gases evaporate from materials and condense on lenses, and clean metals can stick together: cold welding."
  - **@מתנדפים / evaporate:** faint dots leave a panel and settle on a lens, which fogs: 'gases evaporate' / 'גזים מתנדפים'. **@להיצמד / stick:** two clean metal blocks touch and merge at the seam: 'cold welding' / 'ריתוך קר'.
**B · Heat balance by radiation**

- `T1` (silent, 0.6 s). Cross-fade to a plate facing the Sun (on the left) and a card with two columns.
- `b1` «את הטמפרטורה מחשבים כמו חשבון בנק. נכנס: אור השמש, 1,361 ואט על כל מטר רבוע. זה קבוע השמש.»
  - EN: "Temperature is worked out like a bank account. In: sunlight, one thousand three hundred sixty-one watts on every square meter. That is the solar constant."
  - A bank-account card in reading order with two columns, 'in' / 'נכנס' and 'out' / 'יוצא'. **@נכנס / In:** the 'in' column fills with sunlight (C.flare). **@קבוע / solar:** readout '1,361 W/m²' and the name 'the solar constant' / 'קבוע השמש'.
- `b2` «יוצא: קרינת החום שהעצם פולט. היא גדלה כמו החזקה הרביעית של הטמפרטורה המוחלטת: טמפרטורה כפולה, פליטה פי 16.»
  - EN: "Out: the heat the object radiates. It grows as the fourth power of the absolute temperature: double the temperature, sixteen times the emission."
  - **@יוצא / Out:** the 'out' column: wavy C.b arrows leave the plate, 'the heat it radiates' / 'קרינת החום שהוא פולט'. **@הרביעית / fourth:** chip 'grows as T⁴ (T in kelvin)' / 'גדלה כמו T⁴ (T בקלווין)'. **@שישה / sixteen:** two mini bars: 'temperature × 2' / 'טמפרטורה פי 2' and 'emission × 16' / 'פליטה פי 16'.
- `b3` «העצם מתחמם עד שהפליטה משתווה לבליעה. שם הטמפרטורה מתייצבת.»
  - EN: "The object heats up until emission equals absorption. There the temperature settles."
  - A thermometer on the plate rises while the 'out' column grows. **@משתווה / equals:** the two columns reach the same height; an equals sign between them. **@מתייצבת / settles:** the thermometer stops: 'equilibrium' / 'שיווי משקל'.
- `b4` «שני מספרים של הציפוי קובעים: הבליעה, אלפא, החלק של אור השמש שנבלע; והפליטה, אפסילון, כמה קרינת חום נפלטת.»
  - EN: "Two numbers of the coating decide. Absorptivity, alpha: the share of sunlight absorbed. And emissivity, epsilon: how much heat it radiates."
  - Two coating dials on the plate: **@אלפא / alpha:** 'α: the share of sunlight absorbed' / 'α: החלק של אור השמש שנבלע'. **@אפסילון / epsilon:** 'ε: how much heat it radiates' / 'ε: כמה קרינת חום נפלטת'.
- `b5` «הנוסחה: הטמפרטורה היא השורש הרביעי של אלפא כפול קבוע השמש, חלקי אפסילון כפול קבוע סטפן-בולצמן, סיגמא.»
  - EN: "The formula: the temperature is the fourth root of alpha times the solar constant, over epsilon times the Stefan-Boltzmann constant, sigma."
  - `formulaCard` T = (α·S / (ε·σ))^¼, symbol by symbol: **@השורש / root:** the fourth root. **@אלפא / alpha:** α·S. **@אפסילון / epsilon:** ε. **@סיגמא / sigma:** σ, footnote 'the Stefan-Boltzmann constant' / 'קבוע סטפן-בולצמן'.
- `b6` «לוח שחור מול השמש, בליעה 0.95 ופליטה 0.87: יוצא 402 קלווין, שהם 129 מעלות צלזיוס. חם ממים רותחים.»
  - EN: "A black plate facing the Sun, alpha zero point nine five and epsilon zero point eight seven: four hundred two kelvin, a hundred twenty-nine degrees Celsius. Hotter than boiling water."
  - A black plate (`plateBalance`). **@בליעה / alpha:** chips 'α 0.95' and 'ε 0.87'. **@ארבע / four:** readout '402 K'. **@מאה / twenty-nine:** '= 129°C' and a kettle glyph, 'hotter than boiling water' / 'חם ממים רותחים'.
- `b7` «לוח לבן, באותה שמש: 3 מעלות מתחת לאפס. ואלומיניום מבריק: 245 מעלות. הוא בולע רק 12%, אבל פולט רק 4%.»
  - EN: "A white plate, in the same sunlight: three degrees below zero. And shiny aluminum: two hundred forty-five. It absorbs only twelve percent, but emits only four."
  - Three plates in reading order under the same sunlight, the black one first: **@לבן / white:** white plate, '−3°C' (α 0.20, ε 0.90). **@ואלומיניום / aluminum:** polished aluminum, '245°C'. **@בולע / absorbs:** its chips light: 'absorbs 12%' / 'בולע 12%', 'emits 4%' / 'פולט 4%'. Poster frame.
- `b8` (hold 0.4 s) «לכן קובע היחס בין הבליעה לפליטה, ולא הבליעה לבדה.»
  - EN: "So what decides is the ratio of absorption to emission, not absorption alone."
  - **@היחס / ratio:** a ratio bar α/ε under each plate; the three bars stand in the order of the temperatures; card 'the ratio decides' / 'היחס קובע'.
**C · Hot side, cold side and eclipse**

- `T2` (silent, 0.6 s). Cross-fade to one satellite between the Sun (left) and deep space (right).
- `c1` «לוויין אינו לוח אחד. הצד שפונה לשמש לוהט, והצד שפונה לחלל העמוק יורד הרחק מתחת לאפס. ואין אוויר שישווה ביניהם.»
  - EN: "A satellite is not one plate. The side facing the Sun is scorching, and the side facing deep space drops far below zero. And no air evens them out."
  - **@לוהט / scorching:** the sunlit face glows C.b. **@מתחת / below:** the face toward deep space turns C.ice. **@אוויר / air:** a crossed-out air stream between them: 'no air to even them out' / 'אין אוויר שישווה ביניהם'.
- `c2` «ויש גם זמן. בגובה 420 ק״מ הקפה נמשכת 93 דקות, והצל של כדור הארץ יכול להימשך עד 36 מהן.»
  - EN: "And there is time. At four hundred twenty kilometers a lap takes ninety-three minutes, and the Earth's shadow can last up to thirty-six of them."
  - An orbit at 420 km around the Earth seen from above, the Earth's shadow as a dark band away from the Sun. **@תשעים / ninety-three:** a satellite laps; clock chip '93 min a lap' / '93 דקות להקפה'. **@שלושים / thirty-six:** the shadow arc highlights: 'up to 36 min in shadow' / 'עד 36 דקות בצל'.
- `c3` «לוח שחור בעובי מילימטר מטפס ל-132 מעלות בשמש, וצונח ל-71 מתחת לאפס בצל. מאתיים מעלות, בכל הקפה.»
  - EN: "A black plate one millimeter thick climbs to a hundred thirty-two degrees in sunlight, and plunges to seventy-one below zero in shadow. Two hundred degrees, every lap."
  - Orbit-temperature graph (`orbitTemp`: time to the right over two laps, temperature upward, light and shadow bands). **@מטפס / climbs:** the 1 mm black plate climbs to '132°C'. **@וצונח / plunges:** it drops to '−71°C' in the shadow band. **@מאתיים / Two:** a bracket: '200 degrees, every lap' / '200 מעלות, בכל הקפה'.
- `c4` «לוח בעובי 20 מ״מ משתנה רק ב-34 מעלות. מסה היא זיכרון של חום.»
  - EN: "A plate twenty millimeters thick swings only thirty-four degrees. Mass is a memory of heat."
  - **@עשרים / twenty:** a second curve, the 20 mm plate, swings only 34 degrees: bracket '34 degrees' / '34 מעלות'. **@מסה / Mass:** card 'mass is a memory of heat' / 'מסה היא זיכרון של חום'.
- `c5` (hold 0.4 s) «לכן סובלים החלקים הדקים והחשופים: יותר מ-5,600 מחזורים בשנה מעייפים חומרים וסודקים הלחמות.»
  - EN: "So thin, exposed parts suffer: over five thousand six hundred cycles a year fatigue materials and crack solder joints."
  - **@הדקים / thin:** a thin exposed part (a cable and a solder joint) blinks hot and cold. **@מחזורים / cycles:** counter 'over 5,600 cycles a year' / 'יותר מ-5,600 מחזורים בשנה'; a crack (C.d) runs through the solder.
**D · Thermal control**

- `T3` (silent, 0.6 s). Cross-fade to a thermometer band.
- `d1` «רוב האלקטרוניקה עובדת בין 20 מתחת לאפס ל-50 מעלות. על הטווח הזה שומרת הבקרה התרמית, בארבעה כלים.»
  - EN: "Most electronics work between twenty below zero and fifty degrees. Thermal control keeps that range, with four tools."
  - **@עשרים / twenty:** a band on a thermometer, '−20°C to +50°C: most electronics' / 'מ-20°C מתחת לאפס עד 50°C: רוב האלקטרוניקה'. **@בארבעה / four:** four tool slots in reading order: 'coatings' / 'ציפויים', 'thermal blanket' / 'שמיכה תרמית', 'radiator' / 'רדיאטור', 'heaters' / 'תנורי חימום'.
- `d2` «ציפויים, שקובעים בליעה ופליטה. ושמיכה תרמית: 10 עד 20 יריעות מבריקות וריק ביניהן, כך שחום עובר רק בקרינה.»
  - EN: "Coatings, which set absorption and emission. And a thermal blanket: ten to twenty shiny sheets with vacuum between them, so heat crosses only by radiation."
  - **@ציפויים / Coatings:** slot 1 opens: three swatches (white, black, metal) with their α and ε. **@ושמיכה / blanket:** slot 2: a blanket opens like a book into shiny sheets with gaps: '10 to 20 layers' / '10 עד 20 יריעות'. **@בקרינה / radiation:** wavy arrows hop from sheet to sheet only: 'heat crosses by radiation only' / 'חום עובר רק בקרינה'.
- `d3` «בצל, מטר רבוע של דופן חשופה מאבד 313 ואט. שכבה אחת מורידה את זה לפחות מ-6, ועשר שכבות ל-2.»
  - EN: "In shadow, a square meter of bare wall loses three hundred thirteen watts. One layer cuts that to under six, and ten layers to two."
  - Three wall panels in shadow, in reading order (`mliStack`): **@שלוש / three:** bare wall, '313 W per square meter' / '313 ואט למטר רבוע', with a long C.b arrow. **@אחת / One:** one layer, 'under 6 W' / 'פחות מ-6 ואט'. **@ועשר / ten:** ten layers, '2 W' / '2 ואט'.
- `d4` «השמיכה אינה מחממת. היא מבודדת, לשני הכיוונים: בשמש היא מונעת מהלוויין להתלהט, ובצל, לקפוא.»
  - EN: "The blanket does not heat. It insulates, both ways: in sunlight it stops overheating, and in shadow, freezing."
  - **@אינה / not:** the tag 'heats?' / 'מחממת?' is crossed out. **@בשמש / sunlight:** sunlight hits the blanket and stops at the outer layer: 'no overheating' / 'לא מתלהט'. **@ובצל / shadow:** in shadow the heat from inside stops at the inner layer: 'no freezing' / 'לא קופא'.
- `d5` (hold 0.5 s) «רדיאטור הוא חלון שנשאר פתוח: משטח שבולע מעט ופולט הרבה, ופונה אל החלל העמוק. ותנורי חימום קטנים שומרים על המינימום.»
  - EN: "A radiator is a window left open: a surface that absorbs little and emits a lot, facing deep space. And small heaters guard the minimum."
  - **@רדיאטור / radiator:** a radiator panel facing deep space with chips 'absorbs little' / 'בולע מעט' and 'emits a lot' / 'פולט הרבה'; wavy arrows out. **@ותנורי / heaters:** a small heater coil (C.b) clicks on as a thermometer reaches its minimum line.
**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways card.
- `e1` «שלושה דברים לקחת מהנושא. אחד: בריק אין הסעה. חום נכנס ויוצא רק בקרינה, והיחס בין הבליעה לפליטה קובע את הטמפרטורה.»
  - EN: "Three things to take away. One: in vacuum there is no convection. Heat enters and leaves only by radiation, and the ratio of absorption to emission sets the temperature."
  - **@אחד / One:** item 1, with a mini plate: 'No convection: radiation in, radiation out' / 'אין הסעה: קרינה נכנסת, קרינה יוצאת'. **@והיחס / ratio:** the mini α/ε bar lights: 'the ratio sets the temperature' / 'היחס קובע את הטמפרטורה'.
- `e2` «שניים: אין טמפרטורה אחת בחלל. משטח חשוף מגיע ל-120 מעלות ויותר בשמש, ול-100 מתחת לאפס בצל, כ-16 פעמים ביממה.»
  - EN: "Two: space has no single temperature. A bare surface reaches a hundred twenty degrees and more in sunlight, and a hundred below zero in shadow, about sixteen times a day."
  - **@שניים / Two:** item 2: 'No single temperature' / 'אין טמפרטורה אחת', chips '120°C' and '−100°C'. **@כשש / sixteen:** a mini orbit strip ticking light and shadow: 'about 16 times a day' / 'כ-16 פעמים ביממה'.
- `e3` (hold 0.5 s) «שלושה: שמיכה תרמית מבודדת לשני הכיוונים, רדיאטור פולט את עודף החום, ותנורים שומרים על המינימום.»
  - EN: "Three: a thermal blanket insulates both ways, a radiator sheds the extra heat, and heaters guard the minimum."
  - **@שלושה / Three:** item 3: a mini blanket, radiator and heater: 'insulate, shed, guard' / 'מבודדת, פולט, שומרים'.
- `e4` (hold 1.6 s) «עד כאן הסביבה פעלה לאט. בנושא הבא: גרגרים שפוגעים בלוויין במהירות של קילומטרים בשנייה.»
  - EN: "So far the environment worked slowly. Next topic: grains that hit a satellite at kilometers per second."
  - **@לאט / slowly:** the slow temperature wave of c3 fades. **@גרגרים / grains:** fast grains streak toward a satellite; `nextUp`: 'Next topic: micrometeoroids and space debris' / 'בנושא הבא: מיקרומטאורואידים וזבל חללי'.
- `END` (silent, 0.8 s). Hold, then fade to black.

### `ch07_t3` · סיכום נושא 3: מיקרומטאורואידים וזבל חללי

32 rows (26 narrated), 510 Hebrew words in `say` (3,046 characters without niqqud); about 4:47 in English and 4:22 in Hebrew. 39 vocalized words. Poster: row `b5` at 0.9 (the size pyramid of debris in three bands: about 68 thousand objects over 10 cm (tracked, dodge), about 1.5 million of 1 to 10 cm (highlighted: too small to track, too big to shield) and about 230 million of 1 mm to 1 cm (shield)).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6; B: b1, b2, b3, b4, b5, b6; C: c1, c2, c3, c4; D: d1, d2, d3, d4, d5; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: a one-centimeter grain against an aluminum plate, the size pyramid from 47,500
tracked objects to hundreds of millions of grains, Kessler's chain reaction, and a push of one centimeter per second
that moves a satellite by kilometers. The video follows it; the grain is weighed against a car (the chapter's own
comparison, simulation `t3-energy`), and the plate comes as the thin wall of a6 and the Whipple shield of d3.
Suggested outline: "כדור אלומיניום של סנטימטר שפוגע כמו מכונית, פירמידת הגדלים מ-47,500 עצמים במעקב ועד מאות
מיליוני גרגרים, תגובת השרשרת של קסלר, ודחיפה של סנטימטר בשנייה שמזיזה לוויין 2.6 ק״מ."

**S · Title**

- `S0` (silent, 1.0 s). A dark frame; a few slow streaks cross it.
- `s1` (hold 0.3 s) «סיכום הנושא השלישי: מה עוד נע שם, וכמה זה מסוכן?»
  - EN: "Topic three in short: what else is moving up there, and how dangerous is it?"
  - `topicTitle`: 'Chapter 7 · Topic 3 · Summary' / 'פרק 7 · נושא 3 · סיכום', 'Micrometeoroids and space debris' / 'מיקרומטאורואידים וזבל חללי', 'What else is moving up there, and how dangerous is it?' / 'מה עוד נע שם, וכמה זה מסוכן?'.
**A · Meteoroids and space debris**

- `a1` «שני סוגי עצמים פוגעים בלוויינים. מטאורואידים: גרגרים טבעיים של שביטים ואסטרואידים, במהירות 11 עד 72 ק״מ בשנייה. הם חולפים פעם אחת.»
  - EN: "Two kinds of objects hit satellites. Meteoroids: natural grains from comets and asteroids, at eleven to seventy-two kilometers per second. They pass once."
  - Two panels in reading order. **@מטאורואידים / Meteoroids:** panel 1: a comet and an asteroid shedding grains; label 'meteoroids' / 'מטאורואידים'. **@אחד / eleven:** chip '11 to 72 km/s' / '11 עד 72 ק״מ בשנייה'. **@חולפים / pass:** a grain streaks past the Earth once and is gone: 'pass once' / 'חולפים פעם אחת'.
- `a2` «וזבל חללי, פסולת חלל: לוויינים מתים, שלבי טילים, ובעיקר רסיסים. הוא נשאר במסלול, והכמות שלו גדלה.»
  - EN: "And space debris: dead satellites, rocket stages and, above all, fragments. It stays in orbit, and it keeps growing."
  - **@וזבל / debris:** panel 2, 'space debris' / 'זבל חללי': a dead satellite and a rocket stage. **@רסיסים / fragments:** a cloud of small C.d fragments joins them. **@נשאר / stays:** they circle on an orbit and stay; a counter creeps upward, 'keeps growing' / 'הכמות גדלה'.
- `a3` «במסלול נמוך כל עצם נע בכ-7.7 ק״מ בשנייה. פגיעה חזיתית: 15. פגיעה טיפוסית: כ-10, מהר פי עשרה מקליע של רובה.»
  - EN: "In low orbit everything moves at about seven point seven kilometers per second. Head-on, that is fifteen. A typical hit: about ten, ten times a rifle bullet."
  - Two satellites on crossing orbits. **@בכשבע / seven:** each with the chip '7.7 km/s' / '7.7 ק״מ בשנייה'. **@חמישה / fifteen:** head-on: 'up to 15 km/s' / 'עד 15 ק״מ בשנייה'. **@כעשרה / ten:** at a typical angle: 'about 10 km/s' / 'כ-10 ק״מ בשנייה', beside a rifle-bullet glyph and '× 10'.
- `a4` «והאנרגיה? חצי המסה כפול ריבוע המהירות. מהירות פי עשרה, אנרגיה פי מאה.»
  - EN: "And the energy? Half the mass times the speed squared. Ten times the speed, a hundred times the energy."
  - `formulaCard` E = ½·m·v². **@חצי / Half:** ½·m lights, then v². **@מאה / hundred:** two bars: 'speed × 10' / 'מהירות פי 10' and 'energy × 100' / 'אנרגיה פי 100'.
- `a5` «דוגמה: כדור אלומיניום בקוטר סנטימטר שוקל 1.4 גרם. ב-10 ק״מ בשנייה יש לו 71 קילוג׳אול, כמו מכונית של 1.4 טון ב-36 קמ״ש.»
  - EN: "For example: a one-centimeter aluminum ball weighs one point four grams. At ten kilometers per second it carries seventy-one kilojoules, like a one-point-four-ton car at thirty-six kilometers per hour."
  - `impactScene`. **@שוקל / weighs:** a 1 cm aluminum ball on a scale: '1.4 g' / '1.4 גרם'. **@שבעים / seventy-one:** it streaks at 10 km/s; readout '71 kJ' / '71 קילוג׳אול'. **@מכונית / car:** a balance: the ball on one pan, a car (`carIcon`) on the other, '1.4 t at 36 km/h' / '1.4 טון ב-36 קמ״ש'; the beam levels.
- `a6` (hold 0.4 s) «גרגר של מילימטר מנקב דופן דקה. גוש של 10 ס״מ מפרק לוויין לאלפי רסיסים. כלומר, גם הזעירים מסוכנים.»
  - EN: "A one-millimeter grain punctures a thin wall. A ten-centimeter lump shatters a satellite into thousands of fragments. So the tiny ones are dangerous too."
  - **@מנקב / punctures:** a 1 mm grain punches a hole through a thin wall. **@מפרק / shatters:** a 10 cm lump hits a satellite, which bursts into a spray of fragments. **@הזעירים / tiny:** card 'the tiny ones are dangerous too' / 'גם הזעירים מסוכנים'.
**B · How many, and where**

- `T1` (silent, 0.6 s). Cross-fade to a counter.
- `b1` «כמה יש? לפי סוכנות החלל האירופית, נכון לנובמבר 2026: כ-47,500 עצמים במעקב.»
  - EN: "How many? The European Space Agency's count for November twenty twenty-six: about forty-seven thousand five hundred tracked objects."
  - **@כארבעים / forty-seven:** the counter rolls to 'about 47,500 tracked objects' / 'כ-47,500 עצמים במעקב'; footnote 'ESA, November 2026' / 'ESA, נובמבר 2026' (C.muted).
- `b2` «רק כ-15,700 מהם הם לוויינים פועלים. רובם רסיסים, של התפוצצויות ושל התנגשויות.»
  - EN: "Only some fifteen thousand seven hundred of them are working satellites. Most are fragments of explosions and collisions."
  - The count as a block of dots. **@כחמישה / fifteen:** a slice turns gold: 'about 15,700 working satellites' / 'כ-15,700 לוויינים פועלים'. **@רסיסים / fragments:** the rest turns C.d: 'mostly fragments' / 'רובם רסיסים', with tiny burst icons 'explosions, collisions' / 'התפוצצויות, התנגשויות'.
- `b3` «מהקרקע עוקבים רק אחרי עצמים של כ-10 ס״מ ומעלה. כאלה יש כ-68 אלף: אחריהם עוקבים, ומהם מתחמקים.»
  - EN: "From the ground we track only objects of about ten centimeters and up: some sixty-eight thousand. We track those, and dodge."
  - The size pyramid (`sizePyramid`, largest at the top) starts with its top band. **@כעשרה / ten:** band 'over 10 cm' / 'מעל 10 ס״מ' with a radar dish, 'tracked from the ground' / 'עוקבים מהקרקע'. **@כשישים / sixty-eight:** count 'about 68 thousand' / 'כ-68 אלף'. **@מתחמקים / dodge:** tag 'dodge' / 'מתחמקים' (C.c).
- `b4` «ממילימטר עד סנטימטר יש כ-230 מיליון. מפניהם ממגנים.»
  - EN: "From a millimeter to a centimeter there are about two hundred thirty million. Against those, we shield."
  - **@כמאתיים / two:** the bottom band, '1 mm to 1 cm' / 'ממילימטר עד סנטימטר': 'about 230 million' / 'כ-230 מיליון'. **@ממגנים / shield:** tag 'shield' / 'ממגנים' (C.c).
- `b5` «ובאמצע, 1 עד 10 ס״מ: כמיליון וחצי. קטנים מכדי לעקוב אחריהם, וגדולים מכדי שמגן יעצור אותם. זו הקבוצה המסוכנת ביותר.»
  - EN: "And in between, one to ten centimeters: about one and a half million. Too small to track, too big to shield. This is the most dangerous group."
  - **@כמיליון / million:** the middle band, '1 to 10 cm' / '1 עד 10 ס״מ': 'about 1.5 million' / 'כמיליון וחצי'. **@לעקוב / track:** two crossed tags: 'too small to track' / 'קטן מכדי לעקוב', 'too big to shield' / 'גדול מכדי למגן'. **@המסוכנת / dangerous:** the band glows C.d: 'the most dangerous group' / 'הקבוצה המסוכנת ביותר'. Poster frame.
- `b6` (hold 0.4 s) «איפה? בעיקר מתחת ל-2,000 ק״מ, והשיא בין 750 ל-1,000. מתחת ל-600 ק״מ הגרר מנקה בתוך שנים. בגובה 800 ק״מ רסיס נשאר מאות שנים.»
  - EN: "Where? Mostly below two thousand kilometers, peaking between seven hundred fifty and a thousand. Below six hundred, drag cleans up within years. At eight hundred, a fragment stays for centuries."
  - A bar chart of debris by altitude (altitude growing to the right, 0 to 2,500 km). **@לאלפיים / two:** most bars stand below 2,000 km; the peak band 750 to 1,000 km is shaded. **@לשש / six:** a marker at 600 km: 'below: drag clears it within years' / 'מתחת: הגרר מנקה בתוך שנים'. **@שמונה / eight:** a marker at 800 km: 'centuries' / 'מאות שנים'.
**C · The Kessler syndrome**

- `T2` (silent, 0.6 s). Cross-fade to two orbits crossing at an angle.
- `c1` «בפברואר 2009, בגובה 789 ק״מ, לוויין תקשורת פעיל התנגש בלוויין שיצא משימוש. לקטלוג נוספו יותר מ-2,000 רסיסים.»
  - EN: "In February two thousand nine, at seven hundred eighty-nine kilometers, a working satellite hit a dead one. More than two thousand fragments joined the catalog."
  - Date chip 'February 2009 · 789 km' / 'פברואר 2009 · 789 ק״מ'. **@התנגש / hit:** a working satellite (gold) and a dead one (C.muted) meet; a flash. **@מאלפיים / two:** a fan of fragments spreads along both orbits; counter 'more than 2,000' / 'יותר מ-2,000'. No satellite names on screen.
- `c2` «כבר ב-1978 הזהירו דונלד קסלר ועמיתו מתהליך שמזין את עצמו: התנגשויות יוצרות רסיסים, ורסיסים יוצרים התנגשויות. זו תסמונת קסלר.»
  - EN: "In nineteen seventy-eight Donald Kessler and a colleague warned of a process that feeds itself: collisions make fragments, and fragments make more collisions. This is the Kessler syndrome."
  - **@קסלר / Kessler:** name card 'Donald Kessler, 1978' / 'דונלד קסלר, 1978'. **@רסיסים / fragments:** a loop of two arrows: 'collisions make fragments' / 'התנגשויות יוצרות רסיסים' and 'fragments make collisions' / 'רסיסים יוצרים התנגשויות'. **@תסמונת / syndrome:** the loop's title: 'the Kessler syndrome' / 'תסמונת קסלר'.
- `c3` «במודל פשוט, בגובה 800 ק״מ, גם אם מפסיקים לשגר היום, מספר הרסיסים מוכפל בתוך 200 שנה. הקליפה עברה את הצפיפות הקריטית.»
  - EN: "In a simple model at eight hundred kilometers, even if launches stop today, the fragments double within two hundred years. The shell has passed the critical density."
  - Cascade graph (`cascadeGraph`: time to the right, 0 to 200 years; fragment count upward), shell '800 km' / '800 ק״מ'. **@מפסיקים / stop:** a rocket icon struck through: 'no more launches' / 'בלי שיגורים'. **@מוכפל / double:** the curve climbs to twice the dashed 'today' / 'היום' line within 200 years. **@הקריטית / critical:** label 'past the critical density' / 'מעל הצפיפות הקריטית'.
- `c4` (hold 0.4 s) «בגובה 550 ק״מ הרסיסים כמעט נעלמים: הגרר מוריד אותם מהר משהם נוצרים. כלומר, קובע לא כמה משגרים, אלא מה נשאר מאחור.»
  - EN: "At five hundred fifty kilometers the fragments almost vanish: drag removes them faster than they form. What matters is not how much we launch, but what is left behind."
  - **@נעלמים / vanish:** the shell switches to '550 km' / '550 ק״מ'; the curve falls toward zero. **@משגרים / launch:** a struck tag 'how much we launch' / 'כמה משגרים'. **@נשאר / left:** a gold tag 'what is left behind' / 'מה נשאר מאחור'.
**D · Avoidance, shielding and mitigation**

- `T3` (silent, 0.6 s). Cross-fade to three columns in reading order, one per size band.
- `d1` «שלוש קבוצות גודל, שלוש תשובות. הראשונה: התחמקות. דחיפה של סנטימטר בשנייה, יממה לפני המפגש, מזיזה את הלוויין 2.6 ק״מ.»
  - EN: "Three size groups, three answers. First: avoidance. A push of one centimeter per second, a day ahead, moves the satellite two point six kilometers."
  - **@התחמקות / avoidance:** column 1, 'avoidance' / 'התחמקות'. **@דחיפה / push:** a tiny forward push (C.c) of '1 cm/s' / '1 ס״מ בשנייה', a day ahead; the avoidance graph (`avoidShift`: time to the right, the gap upward) starts to grow. **@שניים / two:** the gap at the meeting point: '2.6 km' / '2.6 ק״מ'.
- `d2` «הכלל: ההזזה היא בערך שלוש פעמים שינוי המהירות כפול הזמן. הקפה אחת לפני המפגש, אותה דחיפה מזיזה רק 169 מטר. קובעת ההתראה המוקדמת, לא מנוע חזק.»
  - EN: "The rule: the shift is about three times the speed change times the time. One lap ahead, the same push gives only a hundred sixty-nine meters. Early warning decides, not engine power."
  - **@שלוש / three:** rule card '3·Δv·t' with the label 'the shift' / 'ההזזה'. **@מאה / hundred:** the same push one lap ahead: '169 m' / '169 מטר'. **@ההתראה / warning:** card 'early warning, not a big engine' / 'התראה מוקדמת, לא מנוע חזק'.
- `d3` «השנייה: מיגון. מגן וויפל הוא לוח דק לפני הדופן. הגרגר מתנדף עליו, והענן מתפזר. כך נעצרים גרגרים של עד סנטימטר בערך.»
  - EN: "Second: shielding. A Whipple shield is a thin plate ahead of the wall. The grain vaporizes on it, and the cloud spreads out. That stops grains up to about a centimeter."
  - **@מיגון / shielding:** column 2, 'shielding' / 'מיגון'. **@לוח / plate:** a Whipple shield: a thin plate ahead of the wall; a grain hits the plate and vaporizes. **@מתפזר / spreads:** the cloud spreads and only dusts the wall: 'up to about 1 cm' / 'עד כסנטימטר'.
- `d4` «השלישית: צמצום פסולת. לא משחררים חלקים, מרוקנים דלק וסוללות בסוף החיים, ומפנים את המסלול: לא בתוך 25 שנה, אלא בתוך 5.»
  - EN: "Third: debris mitigation. Release no parts, empty fuel and batteries at the end of life, and clear the orbit: not within twenty-five years, but within five."
  - **@צמצום / mitigation:** column 3, 'mitigation' / 'צמצום פסולת', with a bolt that stays attached: 'release no parts' / 'לא משחררים חלקים'. **@מרוקנים / empty:** a tank and a battery drain: 'empty at end of life' / 'מרוקנים בסוף החיים'. **@ומפנים / clear:** a satellite sinks into the air: 'clear the orbit' / 'מפנים את המסלול'. **@חמש / five:** '25 years' / '25 שנה' struck through, '5 years' / '5 שנים' in C.c.
- `d5` (hold 0.5 s) «לוויין גאוסטציונרי אינו יכול לרדת. הוא עולה למסלול קבורה, כ-300 ק״מ מעל.»
  - EN: "A geostationary satellite cannot come down. It climbs to a graveyard orbit, about three hundred kilometers higher."
  - The geostationary ring. **@עולה / climbs:** a satellite climbs off the ring. **@כשלוש / three:** it settles on a dashed ring: 'graveyard orbit, about 300 km higher' / 'מסלול קבורה, כ-300 ק״מ מעל'.
**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways card.
- `e1` «שלושה דברים לקחת מהנושא. אחד: זבל חללי פוגע בכ-10 ק״מ בשנייה, והאנרגיה גדלה כמו ריבוע המהירות. כדור של סנטימטר פוגע כמו מכונית נוסעת.»
  - EN: "Three things to take away. One: debris hits at about ten kilometers per second, and energy grows as the speed squared. A one-centimeter ball hits like a moving car."
  - **@אחד / One:** item 1: 'About 10 km/s; energy grows as speed squared' / 'כ-10 ק״מ בשנייה; האנרגיה גדלה כמו ריבוע המהירות'. **@מכונית / car:** the mini balance: the ball and the car.
- `e2` «שניים: מהגדולים מתחמקים, מפני הקטנים ממגנים, ונגד הקבוצה האמצעית אין הגנה: כמיליון וחצי עצמים בגודל 1 עד 10 ס״מ.»
  - EN: "Two: we dodge the big ones, shield against the small, and have no defense against the middle group: about one and a half million objects of one to ten centimeters."
  - **@שניים / Two:** item 2: a mini pyramid with 'dodge' and 'shield'. **@אין / no:** its middle band lights: 'no defense: about 1.5 million' / 'אין הגנה: כמיליון וחצי'.
- `e3` (hold 0.5 s) «שלושה: תסמונת קסלר. מעל צפיפות קריטית הפסולת גדלה מעצמה. לכן מרוקנים לוויינים בסוף חייהם, ומפנים אותם מהמסלול בתוך שנים ספורות.»
  - EN: "Three: the Kessler syndrome. Above a critical density, debris grows by itself. So satellites are emptied at the end of life, and cleared from orbit within a few years."
  - **@שלושה / Three:** item 3: a mini cascade loop with 'empty and clear within years' / 'לרוקן ולפנות בתוך שנים'.
- `e4` (hold 1.6 s) «ירדנו מגושים לגרגרים. נשאר הקטן מכולם: חלקיקים טעונים שמגיעים מהשמש. בנושא הבא: השמש, והשדה המגנטי.»
  - EN: "We went down from lumps to grains. The smallest remain: charged particles that come from the Sun. Next topic: the Sun, and the magnetic field."
  - **@לגרגרים / grains:** a zoom down in size: a lump, a grain, then tiny charged particles leaving a Sun. **@הבא / Next:** `nextUp`: 'Next topic: the Sun and the Earth's magnetic field' / 'בנושא הבא: השמש והשדה המגנטי של כדור הארץ'.
- `END` (silent, 0.8 s). Hold, then fade to black.

### `ch07_t4` · סיכום נושא 4: השמש והשדה המגנטי של כדור הארץ

33 rows (27 narrated), 525 Hebrew words in `say` (2,923 characters without niqqud); about 4:49 in English and 4:30 in Hebrew. 42 vocalized words. Poster: row `d5` at 0.9 (the magnetosphere seen from above the pole: the Sun on the left, the solar wind streaming in, the sunward edge pushed in from 10 to 5.7 Earth radii by a plasma cloud, and the geostationary ring at 6.6 radii left outside).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6; B: b1, b2, b3, b4; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5, d6; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: one eruption and three waves arriving at different times, thirty years of
sunspots up to December 2026, a charge circling in a magnetic field, and the Earth's magnetic bubble squeezed in a
storm. The video follows it. Two details differ from the outline: the chapter's sunspot data start in 1985 (four
cycles, about 41 years, simulation `t4-cycle`) and end in November 2026, the last month in `CH07.SSN`, so the video
says "November 2026". Suggested outline: "התפרצות אחת ושלושה גלים שמגיעים בזמנים שונים, ארבעה מחזורים של כתמי שמש
עד נובמבר 2026, מטען שמסתובב בשדה מגנטי, והבועה המגנטית של כדור הארץ שנדחסת בסערה אל מתחת למסלול הגאוסטציונרי."

**S · Title**

- `S0` (silent, 1.0 s). A dark frame; the Sun's limb glowing on the left.
- `s1` (hold 0.3 s) «סיכום הנושא הרביעי: מי שולח את החלקיקים, ומה עומד בדרכם?»
  - EN: "Topic four in short: who sends the particles, and what stands in their way?"
  - `topicTitle`: 'Chapter 7 · Topic 4 · Summary' / 'פרק 7 · נושא 4 · סיכום', 'The Sun and the Earth's magnetic field' / 'השמש והשדה המגנטי של כדור הארץ', 'Who sends the particles, and what stands in their way?' / 'מי שולח את החלקיקים, ומה עומד בדרכם?'.
**A · The Sun: light, wind and eruptions**

- `a1` «השמש היא כדור של פלזמה: גז חם של חלקיקים טעונים. היא שולחת לחלל שלושה דברים.»
  - EN: "The Sun is a ball of plasma: a hot gas of charged particles. It sends out three things."
  - The Sun (`sunDisc`) on the left, a small Earth on the right (tag 'not to scale' / 'לא בקנה מידה'). **@פלזמה / plasma:** a lens inset into the Sun: + and − dots in motion, 'plasma: a hot gas of charged particles' / 'פלזמה: גז חם של חלקיקים טעונים'. **@שלושה / three:** three empty lanes from the Sun to the Earth, numbered 1 to 3.
- `a2` «אור, שמגיע בתוך 8.3 דקות. ורוח השמש: זרם קבוע של חלקיקים, בכ-400 ק״מ בשנייה.»
  - EN: "Light, arriving in eight point three minutes. And the solar wind: a steady stream of particles at about four hundred kilometers per second."
  - **@אור / Light:** lane 1: a light front (C.flare) reaches the Earth; chip '8.3 min' / '8.3 דקות'. **@ורוח / wind:** lane 2: a steady stream of dots, 'solar wind' / 'רוח השמש'. **@בכארבע / four:** chip 'about 400 km/s' / 'כ-400 ק״מ בשנייה'.
- `a3` «והתפרצויות: התלקחות שמבזיקה בקרני X, חלקיקים אנרגטיים, וענן ענק של פלזמה: פליטת מסה כלילית.»
  - EN: "And eruptions: a flare of X-rays, energetic particles, and a huge plasma cloud, a coronal mass ejection."
  - Lane 3: an eruption on the Sun's limb. **@התלקחות / flare:** a flash, 'flare: X-rays' / 'התלקחות: קרני X'. **@אנרגטיים / energetic:** fast bright dots, 'energetic particles' / 'חלקיקים אנרגטיים'. **@וענן / cloud:** a huge cloud swells out, 'coronal mass ejection' / 'פליטת מסה כלילית'.
- `a4` «לכן התפרצות אחת מגיעה בשלושה גלים: קרני ה-X אחרי 8.3 דקות, החלקיקים בתוך שעה, והענן אחרי חצי יום עד ארבעה ימים.»
  - EN: "So one eruption arrives in three waves: X-rays after eight point three minutes, particles within an hour, and the cloud after half a day to four days."
  - The three-wave timeline (`burstTimeline`: time to the right on a log axis, from minutes to days). **@קרני / X-rays:** wave 1 at 8.3 minutes. **@החלקיקים / particles:** wave 2, 'within an hour' / 'בתוך שעה'. **@והענן / cloud:** wave 3, a band 'half a day to 4 days' / 'חצי יום עד 4 ימים'.
- `a5` «דוגמה: ענן של 2,000 ק״מ בשנייה עובר את 150 מיליון הקילומטרים בתוך 21 שעות. ענן של 450: כארבעה ימים.»
  - EN: "For example: a cloud at two thousand kilometers per second crosses the hundred fifty million kilometers in twenty-one hours. At four hundred fifty, about four days."
  - A distance bar '150 million km' / '150 מיליון ק״מ'. **@עשרים / twenty-one:** a fast cloud, '2,000 km/s' / '2,000 ק״מ בשנייה', arrives: '21 hours' / '21 שעות'. **@ארבע / four:** a slow one, '450 km/s' / '450 ק״מ בשנייה': 'about 4 days' / 'כ-4 ימים'.
- `a6` (hold 0.4 s) «ההבדל בזמנים הוא ההבדל באזהרה: מפני קרני ה-X אין אזהרה, ומפני הענן יש חצי יום ויותר.»
  - EN: "The gap in time is the gap in warning: none against the X-rays, half a day or more against the cloud."
  - A warning band under the timeline. **@אין / none:** at the X-ray wave, 'no warning' / 'אין אזהרה' (C.d). **@חצי / half:** at the cloud, 'half a day and more' / 'חצי יום ויותר' (C.c).
**B · Sunspots and the solar cycle**

- `T1` (silent, 0.6 s). Cross-fade to the Sun's disc, larger.
- `b1` «את פעילות השמש מודדים בכתמי שמש: אזורים של שדה מגנטי חזק, שנראים כהים. המספר שלהם עולה ויורד במחזור של כ-11 שנים.»
  - EN: "Solar activity is counted in sunspots: dark regions of strong magnetic field. Their number rises and falls in a cycle of about eleven years."
  - **@בכתמי / sunspots:** dark spots appear on the disc; a lens on one: 'strong magnetic field' / 'שדה מגנטי חזק'. **@כאחת / eleven:** the sunspot graph (`sunspotGraph`: years from 1985 to 2027 to the right, count upward) draws its waves; a span 'about 11 years' / 'כ-11 שנים'.
- `b2` «מחזור 25 הגיע לשיא של 161 באוקטובר 2024. בנובמבר 2026 נספרו רק 67 כתמים: המחזור בירידה.»
  - EN: "Cycle twenty-five peaked at a hundred sixty-one in October twenty twenty-four. By November twenty twenty-six the count had fallen to sixty-seven."
  - Cycle 25 highlighted. **@לשיא / peaked:** the peak dot, 'October 2024: 161' / 'אוקטובר 2024: 161'. **@שישים / sixty-seven:** the last dot, 'November 2026: 67' / 'נובמבר 2026: 67', and the descent tagged 'declining' / 'בירידה'.
- `b3` «בין מינימום לשיא האור הנראה כמעט אינו משתנה. אבל האולטרה-סגול משתנה פי כמה, וקרני ה-X פי מאות. זה מזג האוויר בחלל.»
  - EN: "From minimum to peak, visible light hardly changes, but ultraviolet changes severalfold and X-rays hundreds of times. This is space weather."
  - Three pairs of bars, minimum against peak, in reading order. **@האור / visible:** 'visible light' / 'אור נראה': almost equal. **@האולטרה-סגול / ultraviolet:** 'UV' / 'אולטרה-סגול' several times taller, and 'X-rays' / 'קרני X' hundreds of times (log scale). **@מזג / weather:** title over them: 'space weather' / 'מזג האוויר בחלל'.
- `b4` (hold 0.4 s) «טעות נפוצה: סערות קורות רק בשנת השיא. לא נכון. הסערות הגדולות של 2003 הגיעו שנתיים אחרי השיא.»
  - EN: "A common mistake: storms come only at the peak. Not so: the great storms of two thousand three came two years after it."
  - **@טעות / mistake:** card 'storms only at the peak?' / 'סערות רק בשיא?' with a cross. **@אלפיים / two:** on the sunspot graph, cycle 23's peak and the year 2003 two years after it, with storm icons: 'the great storms of 2003' / 'הסערות הגדולות של 2003'.
**C · The force on a moving charge**

- `T2` (silent, 0.6 s). Cross-fade to a field drawn as a grid of dots (the field toward the viewer) (`lorentzView`).
- `c1` «חלקיקים טעונים מרגישים שדה מגנטי. על מטען שעומד השדה אינו פועל. על מטען שנע פועל כוח, שניצב גם למהירות וגם לשדה.»
  - EN: "Charged particles feel a magnetic field. A charge at rest feels nothing. A moving charge feels a force, at right angles to both its velocity and the field."
  - **@שעומד / rest:** a charge at rest: no arrow, 'no force' / 'אין כוח'. **@שנע / moving:** the charge moves: a velocity arrow v. **@שניצב / angles:** the force F appears at right angles to v and to B, with right-angle marks.
- `c2` «את הכיוון נותן כלל יד ימין, למטען חיובי. על מטען שלילי, כמו אלקטרון, הכוח הפוך.»
  - EN: "The right-hand rule gives its direction for a positive charge. For a negative one, like an electron, it is reversed."
  - **@כלל / right-hand:** a right hand with thumb, index and middle finger along v, B and F; the hand is never mirrored. **@שלילי / negative:** an electron: F flips, 'negative: reversed' / 'שלילי: הפוך'.
- `c3` «כוח כזה אינו מאיץ את המטען ואינו בולם אותו. הוא רק מסובב אותו. התוצאה: מעגל, במהירות קבועה.»
  - EN: "Such a force neither speeds the charge up nor slows it down. It only turns it. The result: a circle, at constant speed."
  - **@מסובב / turns:** the force keeps turning the velocity; the speed readout stays the same. **@מעגל / circle:** the path closes into a circle: 'constant speed' / 'מהירות קבועה'.
- `c4` «רדיוס המעגל: המסה כפול המהירות שניצבת לשדה, חלקי המטען כפול עוצמת השדה. שדה חזק פי שניים, מעגל קטן פי שניים.»
  - EN: "The radius of the circle: mass times the speed across the field, over charge times field strength. Twice the field, half the circle."
  - `formulaCard` r = m·v⊥ / (q·B). **@המסה / mass:** m·v⊥ lights. **@המטען / charge:** q·B lights. **@חזק / Twice:** B doubles and the circle halves: 'twice the field, half the circle' / 'שדה כפול, מעגל חצי'.
- `c5` «דוגמה: פרוטון של רוח השמש, ב-400 ק״מ בשנייה ובשדה של 50 ננו-טסלה, מסתובב במעגל שרדיוסו 84 ק״מ, פעם ב-1.3 שניות.»
  - EN: "For example: a solar-wind proton, at four hundred kilometers per second in a field of fifty nanotesla, turns in a circle of radius eighty-four kilometers, once every one point three seconds."
  - **@פרוטון / proton:** a proton with the chips 'solar wind, 400 km/s, 50 nT' / 'רוח השמש, 400 ק״מ בשנייה, 50 ננו-טסלה'. **@שמונים / eighty-four:** its circle with a radius line, '84 km' / '84 ק״מ'. **@פעם / once:** a clock chip, '1.3 s a turn' / '1.3 שניות לסיבוב'.
- `c6` (hold 0.4 s) «ואם המטען נע באלכסון, המעגל נפתח לסליל סביב קו השדה. כלומר, חלקיק טעון אינו חוצה קווי שדה בקלות: הוא נע לאורכם.»
  - EN: "At a slant, the circle opens into a helix around the field line. So a charged particle does not cross field lines easily: it moves along them."
  - **@לסליל / helix:** the charge enters at a slant; the circle stretches into a helix around a field line. **@לאורכם / along:** several helices slide along parallel field lines: 'moves along the lines' / 'נע לאורך הקווים'.
**D · The Earth's field and the magnetosphere**

- `T3` (silent, 0.6 s). Cross-fade to a cut through the Earth.
- `d1` «לכדור הארץ יש שדה משלו. הוא נוצר בגלעין החיצוני, כ-2,900 ק״מ מתחת לרגליים: ברזל נוזלי שזורם ויוצר זרמים. זה הדינמו.»
  - EN: "The Earth has its own field, made in the outer core, about two thousand nine hundred kilometers down: liquid iron that flows and drives currents. This is the dynamo."
  - **@בגלעין / core:** the outer core as a C.b band with swirling liquid iron; a depth arrow 'about 2,900 km' / 'כ-2,900 ק״מ'. **@הדינמו / dynamo:** loops of current and the label 'dynamo' / 'דינמו'.
- `d2` «מרחוק הוא דומה לשדה של מגנט מוט, דיפול, שנוטה כ-9 מעלות מציר הסיבוב.»
  - EN: "From afar it looks like the field of a bar magnet, a dipole, tilted about nine degrees from the spin axis."
  - **@דיפול / dipole:** field lines of a bar magnet around the Earth (`dipoleField`, north up). **@כתשע / nine:** the magnet's axis tilts away from the spin axis; an angle arc 'about 9 degrees' / 'כ-9 מעלות'.
- `d3` «שדה של דיפול נחלש כמו החזקה השלישית של המרחק מהמרכז. המסלול הגאוסטציונרי רחוק פי 6.6, ולכן השדה שם חלש פי 290 בערך.»
  - EN: "A dipole field weakens as the cube of the distance from the center. Geostationary orbit is six point six times farther, so the field there is about two hundred ninety times weaker."
  - A graph of field strength against distance (Earth radii growing to the right). **@השלישית / cube:** the curve falls as the cube: '1/r³'. **@שש / six:** a marker at 6.6, 'geostationary orbit' / 'מסלול גאוסטציונרי'. **@מאתיים / two:** readout 'about 290 times weaker' / 'חלש פי 290 בערך'.
- `d4` «השדה הזה מסיט את רוח השמש, ויוצר סביב כדור הארץ בועה: המגנטוספרה. בצד השמש הגבול שלה כ-10 רדיוסים של כדור הארץ מהמרכז.»
  - EN: "This field deflects the solar wind, making a bubble around the Earth: the magnetosphere. Its sunward edge is about ten Earth radii from the center."
  - The magnetosphere seen from above the pole (`magnetosphere`, the Sun on the left). **@מסיט / deflects:** solar-wind dots stream in and bend around. **@המגנטוספרה / magnetosphere:** the bubble's outline: 'magnetosphere' / 'מגנטוספרה'. **@כעשרה / ten:** the sunward edge marked 'about 10 Earth radii' / 'כ-10 רדיוסים של כדור הארץ'.
- `d5` «ענן פלזמה מהיר וצפוף דוחף את הגבול עד 5.7 רדיוסים. המסלול הגאוסטציונרי, ב-6.6, נשאר בחוץ. כך מתחילה סערה גאומגנטית.»
  - EN: "A fast, dense plasma cloud pushes that edge in to five point seven radii. Geostationary orbit, at six point six, is left outside. So begins a geomagnetic storm."
  - **@חמש / five:** a dense, fast cloud hits; the edge moves in to '5.7'. **@בחוץ / outside:** the geostationary ring at 6.6 is now outside the bubble; the satellite on it turns C.d. **@סערה / storm:** label 'geomagnetic storm' / 'סערה גאומגנטית'. Poster frame.
- `d6` (hold 0.5 s) «המגנטוספרה היא מגן, אבל לא קיר. אור וקרני X עוברים, כי אין להם מטען. וליד הקטבים חלקיקים מחליקים פנימה לאורך קווי השדה, והשמיים זוהרים: הזוהר הצפוני.»
  - EN: "The magnetosphere is a shield, not a wall. Light and X-rays pass: they carry no charge. Near the poles, particles slide in along the field lines and the sky glows: the aurora."
  - **@מגן / shield:** card 'a shield, not a wall' / 'מגן, לא קיר'. **@אור / Light:** light and X-ray rays pass straight through the bubble: 'no charge' / 'אין מטען'. **@הקטבים / poles:** near the poles, dots slide in along the field lines. **@הזוהר / aurora:** a glowing ring over the pole: 'aurora' / 'זוהר צפוני'.
**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways card.
- `e1` «שלושה דברים לקחת מהנושא. אחד: התפרצות מגיעה בשלושה גלים, בהפרש של דקות עד ימים. רק מפני ענן הפלזמה יש אזהרה של ממש.»
  - EN: "Three things to take away. One: an eruption arrives in three waves, minutes to days apart. Only the plasma cloud gives real warning."
  - **@אחד / One:** item 1: a mini three-wave timeline. **@רק / Only:** only the cloud's wave gets a C.c tick, 'warning' / 'אזהרה'.
- `e2` «שניים: פעילות השמש עולה ויורדת במחזור של כ-11 שנים, אבל סערות חזקות קורות גם בירידה.»
  - EN: "Two: solar activity rises and falls in a cycle of about eleven years, but strong storms also come on the way down."
  - **@שניים / Two:** item 2: a mini sunspot wave. **@סערות / storms:** storm icons on its falling side.
- `e3` (hold 0.5 s) «שלושה: מטען בשדה מגנטי נע בסליל סביב קו השדה. השדה של כדור הארץ, דיפול נטוי, יוצר את המגנטוספרה, שמסיטה את רוח השמש.»
  - EN: "Three: a charge in a magnetic field spirals around the field line. The Earth's field, a tilted dipole, makes the magnetosphere, which deflects the solar wind."
  - **@שלושה / Three:** item 3: a mini helix on a field line. **@המגנטוספרה / magnetosphere:** it sits inside a mini magnetosphere that turns the wind's dots aside.
- `e4` (hold 1.6 s) «אבל חלק מהחלקיקים אינו מוסט החוצה. הוא נלכד בפנים. בנושא הבא: קרינה בחלל.»
  - EN: "But some particles are not turned away. They are trapped inside. Next topic: radiation in space."
  - **@נלכד / trapped:** a few dots bounce between field lines inside the bubble, caught. **@הבא / Next:** `nextUp`: 'Next topic: radiation in space and its effect on satellites' / 'בנושא הבא: קרינה בחלל והשפעתה על לוויינים'.
- `END` (silent, 0.8 s). Hold, then fade to black.

### `ch07_t5` · סיכום נושא 5: קרינה בחלל והשפעתה על לוויינים

31 rows (24 narrated), 496 Hebrew words in `say` (2,995 characters without niqqud); about 4:50 in English and 4:16 in Hebrew. 56 vocalized words. Poster: row `a5` at 0.9 (a cross-section of the Van Allen belts around the Earth, the inner proton belt (about 1,000 to 6,000 km) and the outer electron belt (about 13,000 to 60,000 km), with three orbits drawn through them: low orbit below the inner belt, navigation at 20,200 km in the heart of the outer belt, geostationary in its outer part).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4; C: c1, c2, d1, d2, d3; D: e1, e2, e3, e4, e5; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: a trapped particle bouncing between two mirror points, a cut through the two
belts with the familiar orbits, the dent over the South Atlantic, and three kinds of damage with the protection for
each. The video follows it and adds the galactic cosmic rays (the topic's third section) and the closing table by
altitude. The meta file plans 6 minutes; the rule is at most 5, and the estimates are 4:50 in English and 4:16 in
Hebrew. Suggested outline: "חלקיק לכוד שקופץ בין שתי נקודות מראה, חתך של שתי החגורות עם המסלולים המוכרים, השקע מעל
דרום האוקיינוס האטלנטי, שלושה מקורות של קרינה, ושלושה סוגי נזק עם ההגנה בשכבות."

**S · Title**

- `S0` (silent, 1.0 s). A dark frame; two faint belts around the Earth (north up).
- `s1` (hold 0.3 s) «סיכום הנושא החמישי: איפה הקרינה מסוכנת, ומה היא עושה ללוויין?»
  - EN: "Topic five in short: where is radiation dangerous, and what does it do to a satellite?"
  - `topicTitle`: 'Chapter 7 · Topic 5 · Summary' / 'פרק 7 · נושא 5 · סיכום', 'Radiation in space and its effect on satellites' / 'קרינה בחלל והשפעתה על לוויינים', 'Where is radiation dangerous, and what does it do to a satellite?' / 'איפה הקרינה מסוכנת, ומה היא עושה ללוויין?'.
**A · The Van Allen belts**

- `a1` «חלקיק טעון נע בסליל סביב קו שדה. ליד הקטבים השדה מתחזק, והחלקיק נעצר וחוזר לאחור: זו נקודת מראה.»
  - EN: "A charged particle spirals around a field line. Near the poles the field grows stronger, and the particle stops and turns back: a mirror point."
  - One dipole field line from pole to pole (`trapView`). **@בסליל / spirals:** a particle spirals along it. **@הקטבים / poles:** near the pole the lines crowd, 'stronger field' / 'שדה חזק יותר'; the spiral tightens and slows. **@מראה / mirror:** it stops and turns back at a dot: 'mirror point' / 'נקודת מראה'.
- `a2` «שלוש תנועות בבת אחת: הוא מסתובב סביב הקו, קופץ בין שתי נקודות מראה, וסוחף לאט סביב כדור הארץ. פרוטונים מערבה, אלקטרונים מזרחה.»
  - EN: "Three motions at once: it circles the line, bounces between two mirror points, and drifts slowly around the Earth. Protons westward, electrons eastward."
  - Three motion chips in reading order. **@מסתובב / circles:** 'gyration' / 'סיבוב': a small circle. **@קופץ / bounces:** 'bounce' / 'קפיצה': back and forth between the two mirror points. **@וסוחף / drifts:** 'drift' / 'סחיפה': around the Earth, seen from above the pole. **@פרוטונים / Protons:** two drawn arrows: 'protons west' / 'פרוטונים מערבה', 'electrons east' / 'אלקטרונים מזרחה'.
- `a3` «פרוטון של 10 MeV מסתובב 130 פעם בשנייה, קופץ הלוך וחזור בפחות משנייה, ומקיף את כדור הארץ בכשלוש דקות. כך הוא לכוד שנים.»
  - EN: "A ten-MeV proton circles a hundred thirty times a second, bounces back and forth in under a second, and rounds the Earth in about three minutes. It stays trapped for years."
  - A readout row for a '10 MeV proton' / 'פרוטון של 10 MeV': **@מאה / hundred:** '130 times a second' / '130 פעם בשנייה'. **@קופץ / bounces:** 'a bounce: under a second' / 'קפיצה: פחות משנייה'. **@בכשלוש / three:** 'around the Earth: about 3 minutes' / 'סביב כדור הארץ: כ-3 דקות', and the tag 'trapped for years' / 'לכוד שנים'.
- `a4` «מיליארדי חלקיקים לכודים יוצרים את חגורות ואן אלן. הפנימית: פרוטונים, מכ-1,000 עד 6,000 ק״מ, והיא יציבה. החיצונית: אלקטרונים, מכ-13,000 עד 60,000, והיא סוערת.»
  - EN: "Billions of trapped particles form the Van Allen belts. The inner: protons, from about a thousand to six thousand kilometers, stable. The outer: electrons, from about thirteen thousand to sixty thousand, stormy."
  - The belts in a cut (`beltsSection`, north up, altitude rings). **@אלן / Allen:** many dots settle into two zones; title 'the Van Allen belts' / 'חגורות ואן אלן'. **@הפנימית / inner:** the inner belt (C.e, dense): 'protons, about 1,000 to 6,000 km, stable' / 'פרוטונים, כ-1,000 עד 6,000 ק״מ, יציבה'. **@החיצונית / outer:** the outer belt (a lighter violet, flickering): 'electrons, about 13,000 to 60,000 km, stormy' / 'אלקטרונים, כ-13,000 עד 60,000 ק״מ, סוערת'.
- `a5` (hold 0.4 s) «ואיפה הלוויינים? הנמוכים מתחת לחגורה הפנימית. לווייני הניווט, ב-20,200 ק״מ, בלב החגורה החיצונית. והגאוסטציונריים בחלק החיצוני שלה.»
  - EN: "And the satellites? Low ones fly below the inner belt. Navigation satellites, at twenty thousand two hundred kilometers, sit in the heart of the outer belt. Geostationary ones, in its outer part."
  - Orbits as circles through the cut. **@הנמוכים / Low:** a low orbit just above the Earth, under the inner belt: 'low orbits' / 'מסלולים נמוכים'. **@הניווט / Navigation:** '20,200 km: navigation' / '20,200 ק״מ: ניווט', through the heart of the outer belt. **@והגאוסטציונריים / Geostationary:** the geostationary ring in its outer part, 'GEO'. Poster frame.
**B · The South Atlantic Anomaly**

- `T1` (silent, 0.6 s). Cross-fade to a cut through the Earth.
- `b1` «אבל המגנט של כדור הארץ מוסט מהמרכז, בכמה מאות קילומטרים. לכן מעל דרום אמריקה ודרום האוקיינוס האטלנטי השדה חלש יותר.»
  - EN: "But the Earth's magnet is offset from the center, by a few hundred kilometers. So over South America and the South Atlantic the field is weaker."
  - **@מוסט / offset:** the magnet's center shifts away from the Earth's center; tags 'a few hundred km' / 'כמה מאות ק״מ' and 'exaggerated' / 'מוגזם'. **@חלש / weaker:** the far side, over South America and the South Atlantic, shades: 'weaker field' / 'שדה חלש יותר'.
- `b2` «בגובה 420 ק״מ: כ-19,000 ננו-טסלה, במקום כ-24,600. בשדה חלש החגורה הפנימית יורדת, עד כ-200 ק״מ. זו האנומליה הדרום-אטלנטית.»
  - EN: "At four hundred twenty kilometers: about nineteen thousand nanotesla, instead of some twenty-four thousand six hundred. In a weak field the inner belt dips to about two hundred kilometers. This is the South Atlantic Anomaly."
  - The anomaly map (`saaMap`: a world map at 420 km, west on the left, north up, field strength as shading). **@כתשעה / nineteen:** in the dent 'about 19,000 nT' / 'כ-19,000 ננו-טסלה', elsewhere 'about 24,600 nT' / 'כ-24,600 ננו-טסלה'. **@יורדת / dips:** a side view: the inner belt's lower edge dips to 'about 200 km' / 'כ-200 ק״מ'. **@האנומליה / Anomaly:** the dent outlined: 'the South Atlantic Anomaly' / 'האנומליה הדרום-אטלנטית'.
- `b3` «לוויין נמוך עובר בה כמה פעמים ביום, לכמה דקות, ושם הוא סופג את רוב הקרינה שלו. לכן מכשירים רגישים כבויים במעבר.»
  - EN: "A low satellite crosses it several times a day, for a few minutes, and takes most of its radiation there. So sensitive instruments are switched off in passing."
  - **@עובר / crosses:** a low orbit's ground track crosses the dent several times in a day; a crossing counter. **@רוב / most:** a dose bar per pass: most of it from the passes through the dent, 'most of the dose' / 'רוב המינון'. **@כבויים / off:** an instrument icon switches off inside the dent: 'off in passing' / 'כבוי במעבר'.
- `b4` (hold 0.4 s) «ומה פוגע שם ברכיבים? הפרוטונים של החגורה, ולא מטען שמצטבר על הלוויין. והאנומליה משתנה: היא גדלה, נסחפת מערבה ומתפצלת לשניים.»
  - EN: "And what does the damage there? The belt's protons, not charge building up on the satellite. The anomaly also changes: it grows, drifts west, and is splitting in two."
  - **@הפרוטונים / protons:** card: 'belt protons' / 'פרוטונים של החגורה' with a check mark, 'charge building up' / 'מטען שמצטבר' with a cross. **@גדלה / grows:** the dent grows. **@מערבה / west:** it drifts west. **@לשניים / two:** a second lobe forms: 'splitting in two' / 'מתפצלת לשניים'.
**C · Cosmic rays**

- `T2` (silent, 0.6 s). Cross-fade to three source icons.
- `c1` «לקרינה שלושה מקורות. חלקיקים לכודים בחגורות. חלקיקים אנרגטיים מהשמש, באירועים של שעות עד ימים. וקרינה קוסמית גלקטית, מפיצוצים של כוכבים.»
  - EN: "Radiation has three sources. Particles trapped in the belts. Energetic particles from the Sun, in events of hours to days. And galactic cosmic rays, from exploding stars."
  - In reading order: **@לכודים / trapped:** 'trapped in the belts' / 'לכודים בחגורות'. **@מהשמש / Sun:** 'from the Sun: hours to days' / 'מהשמש: שעות עד ימים'. **@גלקטית / galactic:** 'galactic cosmic rays: exploding stars' / 'קרינה קוסמית גלקטית: פיצוצי כוכבים'.
- `c2` (hold 0.4 s) «הקרינה הגלקטית חלשה דווקא כשהשמש פעילה, וכמעט שום מיגון אינו עוצר אותה.»
  - EN: "The galactic kind is weaker precisely when the Sun is active, and almost no shield stops it."
  - **@חלשה / weaker:** a seesaw: the Sun's activity up, the galactic rays down. **@מיגון / shield:** a thick shield, and a galactic ray straight through it: 'almost no shield stops it' / 'כמעט שום מיגון אינו עוצר'.
**D · What radiation does to a satellite**

- `T3` (silent, 0.6 s). Cross-fade to three damage cards in reading order.
- `d1` «שלושה סוגי נזק. מינון מצטבר: שחיקה לאורך שנים, שנמדדת ב-rad. רכיב מסחרי עומד באלפים עד עשרות אלפי rad. רכיב מוקשח, במאה אלף ויותר.»
  - EN: "Three kinds of damage. Total dose: wear over years, measured in rad. A commercial part stands thousands to tens of thousands of rad. A hardened one, a hundred thousand and more."
  - Card 1 opens. **@מינון / dose:** 'total dose' / 'מינון מצטבר': a chip ageing along a bar of years; the unit 'rad'. **@מסחרי / commercial:** a scale: 'commercial: thousands to tens of thousands of rad' / 'מסחרי: אלפים עד עשרות אלפי rad'. **@מוקשח / hardened:** 'hardened: 100,000 rad and more' / 'מוקשח: 100,000 rad ויותר'.
- `d2` «אירוע בודד: חלקיק אחד הופך ביט בזיכרון מאפס לאחת. או גרוע מזה, נעילה: זרם גדול שעלול לשרוף את הרכיב.»
  - EN: "A single event: one particle flips a memory bit from zero to one. Or worse, a latch-up: a large current that can burn the part."
  - Card 2. **@בודד / single:** 'single event' / 'אירוע בודד': a particle track through a memory grid (`seuGrid`). **@הופך / flips:** one cell flips from 0 to 1. **@נעילה / latch-up:** 'latch-up' / 'נעילה': a current gauge spikes and the part glows C.d.
- `d3` (hold 0.4 s) «וטעינה חשמלית: אלקטרונים מצטברים על הלוויין ובתוכו, עד שנוצר ניצוץ. כך יצאו מפעולה שני לווייני תקשורת ביום אחד, בינואר 1994.»
  - EN: "And charging: electrons build up on the satellite and inside it, until a spark jumps. That knocked out two communications satellites in one day, in January nineteen ninety-four."
  - Card 3. **@וטעינה / charging:** 'charging' / 'טעינה': electrons collect on and inside a satellite. **@ניצוץ / spark:** a spark jumps. **@שני / two:** chip 'January 1994: two communications satellites, one day' / 'ינואר 1994: שני לווייני תקשורת, יום אחד'. No satellite names on screen.
**E · Protection, and the whole picture**

- `T4` (silent, 0.6 s). Cross-fade to a stack of layers beside a dose graph.
- `e1` «ההגנה בנויה בשכבות. הראשונה: מיגון. במסלול נמוך, מאחורי 5 מ״מ אלומיניום, רכיב סופג כ-430 rad בשנה.»
  - EN: "Protection comes in layers. First, shielding. In low orbit, behind five millimeters of aluminum, a part takes about four hundred thirty rad a year."
  - **@מיגון / shielding:** layer 1, 'shielding' / 'מיגון'. The dose graph (`doseGraph`: shield thickness to the right, dose upward on a log axis) draws the low-orbit curve. **@כארבע / four:** at 5 mm: 'about 430 rad a year' / 'כ-430 rad בשנה'.
- `e2` «דוגמה: רכיב מסחרי שעומד ב-10,000 rad יחזיק שם 10,000 חלקי 430: כ-23 שנים. במסלול הגאוסטציונרי המינון גבוה פי 14, ובמסלול ההעברה אליו פי יותר ממאה: שם הרכיב אינו שורד אפילו שנה.»
  - EN: "For example: a commercial part that stands ten thousand rad lasts there ten thousand over four hundred thirty: about twenty-three years. The geostationary dose is fourteen times higher, and the transfer-orbit dose over a hundred times: there the part does not last a year."
  - **@כעשרים / twenty-three:** a division card '10,000 ÷ 430: about 23 years' / '10,000 חלקי 430: כ-23 שנים'. **@ארבעה / fourteen:** the GEO curve, '× 14'. **@ממאה / hundred:** the transfer-orbit curve, 'over 100 times' / 'פי יותר ממאה', and 'not even a year' / 'אפילו לא שנה'.
- `e3` «ומיגון עבה יותר? במילימטר אחד במקום חמישה, המינון במסלול הגאוסטציונרי קופץ פי 50. בעשרה מילימטרים הוא יורד רק בחצי. כל מילימטר נוסף עוזר פחות.»
  - EN: "And thicker shielding? With one millimeter instead of five, the geostationary dose jumps fifty-fold. With ten millimeters it only halves. Each extra millimeter helps less."
  - On the GEO curve: **@קופץ / jumps:** at 1 mm the dot jumps, '× 50'. **@בחצי / halves:** at 10 mm, 'half' / 'חצי'. **@פחות / less:** the flat tail of the curve: 'each extra mm helps less' / 'כל מ״מ נוסף עוזר פחות'.
- `e4` «לכן באות עוד שכבות: רכיבים מוקשחים, יתירות והצבעת רוב, קוד לתיקון שגיאות, הגנה מנעילה, ומצב בטוח.»
  - EN: "So more layers follow: hardened parts, redundancy with majority voting, error-correcting code, latch-up protection, and a safe mode."
  - More layers stack on: **@מוקשחים / hardened:** 'hardened parts' / 'רכיבים מוקשחים'. **@יתירות / redundancy:** 'redundancy, majority vote' / 'יתירות והצבעת רוב' (three boxes, two agree). **@קוד / code:** 'error-correcting code' / 'קוד לתיקון שגיאות'. **@מנעילה / latch-up:** 'latch-up protection' / 'הגנה מנעילה'. **@ומצב / safe:** 'safe mode' / 'מצב בטוח'.
- `e5` (hold 0.5 s) «והתמונה כולה תלויה בגובה. ב-400 ק״מ: גרר חזק וקרינה נמוכה. ב-800: שיא הפסולת. במסלולי הניווט ובמסלול הגאוסטציונרי: אין גרר, אבל קרינה וטעינה גבוהות.»
  - EN: "And the whole picture depends on altitude. At four hundred kilometers: strong drag, low radiation. At eight hundred: the debris peak. In navigation and geostationary orbits: no drag, but high radiation and charging."
  - The closing table (`orbitEnvTable`: columns 'drag', 'debris', 'radiation', 'charging' / 'גרר', 'פסולת', 'קרינה', 'טעינה' in reading order). Rows light: **@בארבע / four:** '400 km': strong drag, low radiation. **@בשמונה / eight:** '800 km': the debris peak. **@הניווט / navigation:** 'navigation, GEO' / 'ניווט, GEO': no drag; high radiation and charging.
**F · Three things to take away; the next video**

- `T5` (silent, 0.6 s). Cross-fade to the takeaways card.
- `f1` «שלושה דברים לקחת מהנושא. אחד: השדה של כדור הארץ לוכד חלקיקים בשתי חגורות, פנימית של פרוטונים וחיצונית של אלקטרונים.»
  - EN: "Three things to take away. One: the Earth's field traps particles in two belts, an inner one of protons and an outer one of electrons."
  - **@אחד / One:** item 1: a mini belts cut, 'two belts' / 'שתי חגורות'. **@פנימית / inner:** the inner lights, 'protons' / 'פרוטונים'. **@וחיצונית / outer:** the outer lights, 'electrons' / 'אלקטרונים'.
- `f2` «שניים: באנומליה הדרום-אטלנטית השדה חלש, והחגורה הפנימית יורדת עד כ-200 ק״מ. שם לוויין נמוך סופג את רוב הקרינה שלו.»
  - EN: "Two: in the South Atlantic Anomaly the field is weak, and the inner belt comes down to about two hundred kilometers. There a low satellite takes most of its radiation."
  - **@שניים / Two:** item 2: a mini map with the dent. **@כמאתיים / two:** 'down to about 200 km' / 'עד כ-200 ק״מ'.
- `f3` (hold 0.5 s) «שלושה: שלושה סוגי נזק, מינון מצטבר, אירוע בודד וטעינה, והגנה בשכבות: מיגון, רכיבים מוקשחים, יתירות ותיקון שגיאות.»
  - EN: "Three: three kinds of damage, total dose, single events and charging, and protection in layers: shielding, hardened parts, redundancy and error correction."
  - **@שלושה / Three:** item 3: the three damage icons. **@בשכבות / layers:** a mini stack of layers beside them.
- `f4` (hold 1.6 s) «פגשנו את כל מה שמחכה ללוויין שם למעלה. בסרטון הבא: הפרק כולו, בסיכום אחד.»
  - EN: "We have now met everything that waits for a satellite up there. Next: the whole chapter, in one summary."
  - **@כל / everything:** the station window with all the chapter's layers faintly over it. **@הבא / Next:** `nextUp`: 'Next: the whole chapter in one summary' / 'בסרטון הבא: הפרק כולו בסיכום אחד'.
- `END` (silent, 0.8 s). Hold, then fade to black.

### `ch07_summary` · סיכום הפרק: הריק איננו ריק

33 rows (26 narrated), 450 Hebrew words in `say` (2,698 characters without niqqud); about 4:39 in English and 3:56 in Hebrew. 46 vocalized words. Poster: row `d4` at 0.9 (the climb through the orbits: an altitude ruler from the station at about 400 km through 800 km and the navigation orbits at 20,200 km to GEO at 35,786 km, each stop with its hazard chips (air and atomic oxygen; debris and the anomaly; total dose in the outer belt; charging and a squeezed magnetosphere), the belts shaded behind).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, b6; C: c1, c2, d1, d2, d3, d4; D: e1, e2, e3, f1, f2, f3, f4, f5.

Outline in `data/00-meta.json`: back to the station window, adding layer after layer of what we learned to see,
then climbing from LEO through MEO to GEO and watching the picture change with altitude. The video follows it,
adds the link between the hazards (the Sun ties them together, as the summary page says), names MEO as "the
navigation orbits at 20,200 km", and ends with the chapter's product and the bridge to chapter 8. Suggested outline:
"חוזרים לחלון של תחנת החלל ומוסיפים שכבה אחרי שכבה (אוויר, חום וקור, גרגרים, השמש והמגנטוספרה, החגורות),
רואים שהשמש קושרת את כולן, עולים מ-LEO דרך 800 ק״מ ומסלולי הניווט ל-GEO, ומסיימים בדוח הסביבה של הפרק."

**S · Title**

- `S0` (silent, 1.0 s). The station window of the opening (`stationWindow`), empty and still.
- `s1` (hold 0.3 s) «כל הפרק השביעי בתמונה אחת: מה מחכה ללוויין שם למעלה?»
  - EN: "All of chapter seven in one picture: what awaits a satellite up there?"
  - Title card in reading order above the window: kicker 'Chapter 7 · Summary' / 'פרק 7 · סיכום', title 'The vacuum is not empty' / 'הריק איננו ריק', question 'What waits for a satellite up there?' / 'מה מחכה ללוויין שם למעלה?'.
**A · Layers one and two: air, heat and cold**

- `a1` «חוזרים לחלון של תחנת החלל. הריק שבחוץ מלא, וכל נושא בפרק הוסיף לתמונה שכבה.»
  - EN: "Back to the space station's window. The vacuum outside is full, and each topic added a layer to the picture."
  - **@לחלון / window:** the window centred. **@מלא / full:** the tag 'empty' / 'ריק' on it is struck through and replaced by 'full' / 'מלא'. **@שכבה / layer:** a layer stack (`layerStack`) appears at the reading-order end: five empty slots numbered by topic.
- `a2` «השכבה הראשונה: אוויר. אין לו קצה, וקו קרמן הוא מוסכמה: 100 ק״מ ברוב העולם, 80 בארצות הברית.»
  - EN: "The first layer: air. It has no edge, and the Kármán line is an agreement: a hundred kilometers in most of the world, eighty in the US."
  - **@אוויר / air:** slot 1, 'air' / 'אוויר', fills; a haze of C.a dots over the window and a mini air column thinning upward. **@קרמן / Kármán:** mark '100 km: the Kármán line' / '100 ק״מ: קו קרמן'. **@שמונים / eighty:** mark '80 km: United States' / '80 ק״מ: ארצות הברית'.
- `a3` (hold 0.3 s) «בגובה 400 ק״מ נשאר גז שבולם את הלוויין, וחמצן אטומרי ששוחק את החזית. וכשהשמש פעילה, כמות הגז גדלה פי עשרה ויותר.»
  - EN: "At four hundred kilometers, gas still brakes the satellite, and atomic oxygen erodes its front. With an active Sun, the gas grows tenfold and more."
  - **@שבולם / brakes:** a satellite at 400 km with a C.d drag arrow. **@אטומרי / oxygen:** pits on its ram side: 'atomic oxygen' / 'חמצן אטומרי'. **@עשרה / tenfold:** a density bar grows, 'tenfold and more' / 'פי עשרה ויותר', as a mini Sun brightens.
- `a4` «השכבה השנייה: חום וקור. בלי אוויר אין הסעה, והטמפרטורה היא מאזן בין קרינה שנבלעת לקרינה שנפלטת.»
  - EN: "The second layer: heat and cold. With no air there's no convection, and temperature is a balance of radiation absorbed and emitted."
  - **@חום / heat:** slot 2, 'heat and cold' / 'חום וקור'. **@הסעה / convection:** a convection loop struck through. **@מאזן / balance:** a balance: 'absorbed' / 'נבלעת' against 'emitted' / 'נפלטת'.
- `a5` (hold 0.4 s) «משטח כהה מול השמש מגיע ל-120 מעלות, ובצל ליותר מ-100 מתחת לאפס. ולוויין נמוך עובר בין אור לצל כ-16 פעמים ביממה.»
  - EN: "A dark surface facing the Sun reaches a hundred twenty degrees; in shadow, more than a hundred below zero. And a low satellite goes from light to shadow about sixteen times a day."
  - A dark surface. **@למאה / hundred:** '120°C' in sunlight. **@ובצל / shadow:** 'over 100 degrees below zero' / 'יותר מ-100 מעלות מתחת לאפס' in shadow. **@כשש / sixteen:** a mini orbit with light and shadow ticks: 'about 16 times a day' / 'כ-16 פעמים ביממה'.
**B · Layers three to five: grains, the Sun, the belts**

- `T1` (silent, 0.6 s). The window again; slots 1 and 2 filled.
- `b1` «השכבה השלישית: גרגרים. מטאורואידים, וזבל חללי שנשאר במסלול. גרגר של סנטימטר, ב-10 ק״מ בשנייה, פוגע כמו מכונית נוסעת.»
  - EN: "The third layer: grains. Meteoroids, and debris that stays in orbit. A one-centimeter grain at ten kilometers per second hits like a moving car."
  - **@גרגרים / grains:** slot 3, 'grains' / 'גרגרים': streaks cross the window. **@וזבל / debris:** chips 'meteoroids' / 'מטאורואידים' and 'space debris' / 'זבל חללי'. **@מכונית / car:** the mini balance: a 1 cm grain at 10 km/s against a moving car.
- `b2` (hold 0.3 s) «נכון לסוף 2026: כ-47,500 עצמים במעקב, וכמיליון וחצי בגודל 1 עד 10 ס״מ. התשובות: התחמקות, מיגון וצמצום פסולת.»
  - EN: "As of late twenty twenty-six: about forty-seven thousand five hundred tracked objects, and one and a half million of one to ten centimeters. The answers: avoidance, shielding and debris mitigation."
  - **@כארבעים / forty-seven:** counter 'about 47,500 tracked' / 'כ-47,500 במעקב'; footnote 'end of 2026' / 'סוף 2026'. **@וכמיליון / million:** 'about 1.5 million of 1 to 10 cm' / 'כמיליון וחצי בגודל 1 עד 10 ס״מ'. **@התחמקות / avoidance:** three answer chips in C.c: 'avoidance' / 'התחמקות', 'shielding' / 'מיגון', 'mitigation' / 'צמצום פסולת'.
- `b3` «השכבה הרביעית: השמש. אור, רוח שמש וסערות, במחזור של כ-11 שנים. מחזור 25 הגיע לשיא באוקטובר 2024, ועכשיו הוא בירידה.»
  - EN: "The fourth layer: the Sun. Light, the solar wind and storms, in a cycle of about eleven years. Cycle twenty-five peaked in October twenty twenty-four, and is now declining."
  - **@השמש / Sun:** slot 4, 'the Sun' / 'השמש': a Sun on the left of the window sends light, wind and a cloud. **@כאחת / eleven:** a mini sunspot wave, 'about 11 years' / 'כ-11 שנים'. **@בירידה / declining:** the peak 'October 2024' / 'אוקטובר 2024' and the falling tail, 'declining' / 'בירידה'.
- `b4` (hold 0.3 s) «מטען שנע בשדה מגנטי מסתובב סביב קו השדה. לכן השדה של כדור הארץ מסיט את רוב החלקיקים, ובונה סביבנו בועה: המגנטוספרה.»
  - EN: "A moving charge circles a magnetic field line. So the Earth's field turns most particles away, and builds a bubble around us: the magnetosphere."
  - **@מסתובב / circles:** a charge circling a field line. **@מסיט / away:** the wind's dots bend away from the Earth. **@המגנטוספרה / magnetosphere:** the bubble, 'magnetosphere' / 'מגנטוספרה', drawn over the scene.
- `b5` «השכבה החמישית היא המחיר של המגן הזה: חלקיקים שנלכדו בו יוצרים את חגורות ואן אלן. ובאנומליה הדרום-אטלנטית, מעל דרום אמריקה, החגורה הפנימית יורדת עד כ-200 ק״מ.»
  - EN: "The fifth layer is the price of that shield: trapped particles form the Van Allen belts. And in the South Atlantic Anomaly, over South America, the inner belt dips to about two hundred kilometers."
  - **@המחיר / price:** slot 5, 'the belts' / 'החגורות', with a price tag on the bubble: 'the price of the shield' / 'המחיר של המגן'. **@שנלכדו / trapped:** trapped dots settle into the two belts. **@ובאנומליה / Anomaly:** the inner belt dips over the South Atlantic: 'about 200 km' / 'כ-200 ק״מ'.
- `b6` (hold 0.4 s) «והקרינה פוגעת בשלוש דרכים: מינון מצטבר ששוחק רכיבים, חלקיק בודד שהופך ביט, ומטען שמצטבר ומתפרק בניצוץ.»
  - EN: "Radiation harms in three ways: a total dose that wears parts out, one particle that flips a bit, and charge that builds up into a spark."
  - Three damage icons in reading order: **@מינון / dose:** 'total dose' / 'מינון מצטבר'. **@ביט / bit:** a bit flipping from 0 to 1. **@בניצוץ / spark:** a spark. The window now carries all five layers.
**C · The Sun links the hazards**

- `T2` (silent, 0.6 s). The five slots lift off as cards and arrange on a ring with the Sun at its center.
- `c1` «אבל הסכנות קשורות, והשמש קושרת אותן. סערה מהשמש מנפחת את האטמוספרה ומורידה לוויינים, כמו בפברואר 2022.»
  - EN: "But the hazards are linked, and the Sun links them. A solar storm swells the atmosphere and brings satellites down, as in February twenty twenty-two."
  - **@קשורות / linked:** lines join the cards: 'linked' / 'קשורות'. **@מנפחת / swells:** a storm arrow from the Sun to 'air': the air band swells. **@בפברואר / February:** 49 dots, 38 falling; chip 'February 2022' / 'פברואר 2022'.
- `c2` (hold 0.4 s) «והיא משנה מסלולים של אלפי עצמים, ולכן קשה יותר לחזות התנגשויות.»
  - EN: "It also shifts the orbits of thousands of objects, so collisions are harder to predict."
  - **@מסלולים / orbits:** a second arrow to 'grains': many tracked orbits shift a little. **@התנגשויות / collisions:** the uncertainty ellipse of a close approach grows: 'collisions harder to predict' / 'קשה יותר לחזות התנגשויות'.
**D · Climbing through the orbits**

- `T3` (silent, 0.6 s). Cross-fade to the altitude ruler of chapter 4 (`altRulerMini`, broken axis, 'not to scale' / 'לא בקנה מידה'), the belts shaded faintly behind it.
- `d1` «עכשיו נעלה במסלולים של פרק 4. ב-LEO הנמוך, כמו תחנת החלל, שולטים האוויר והחמצן האטומרי, והשמש קובעת כמה.»
  - EN: "Now let's climb the orbits of chapter four. In low LEO, like the space station, air and atomic oxygen rule, and the Sun decides how much."
  - **@נעלה / climb:** a gold marker starts to climb. **@בליאו / LEO:** stop 1, 'LEO, about 400 km, like the station' / 'LEO, כ-400 ק״מ, כמו תחנת החלל', with chips 'air' / 'אוויר' and 'atomic oxygen' / 'חמצן אטומרי'. **@והשמש / Sun:** a small Sun dial on the chips: 'the Sun decides how much' / 'השמש קובעת כמה'.
- `d2` «בגובה 800 ק״מ האוויר כמעט נעלם, אבל שם צפיפות הפסולת הגבוהה ביותר, והאנומליה גדולה יותר.»
  - EN: "At eight hundred kilometers the air is almost gone, but the debris is densest there, and the anomaly is larger."
  - **@שמונה / eight:** stop 2, '800 km'; the air chip fades. **@הפסולת / debris:** chip 'debris peak' / 'שיא הפסולת' (C.d). **@והאנומליה / anomaly:** chip 'larger anomaly' / 'אנומליה גדולה יותר' (C.e).
- `d3` «מסלולי הניווט, בגובה 20,200 ק״מ, עוברים בלב החגורה החיצונית: שם המינון המצטבר הוא האויב העיקרי.»
  - EN: "Navigation orbits, at twenty thousand two hundred kilometers, run through the heart of the outer belt: total dose is the main enemy."
  - **@הניווט / Navigation:** stop 3, '20,200 km: navigation' / '20,200 ק״מ: ניווט'. **@בלב / heart:** the outer belt brightens around the marker. **@המינון / dose:** chip 'total dose: the main enemy' / 'מינון מצטבר: האויב העיקרי'.
- `d4` (hold 0.5 s) «וב-GEO אין אוויר והפסולת מעטה. אבל אלקטרונים טוענים את הלוויין, וסערה חזקה יכולה לדחוס את המגנטוספרה עד מתחת לגובה שלו.»
  - EN: "In GEO there's no air and little debris. But electrons charge the satellite, and a strong storm can push the magnetosphere in below it."
  - **@אוויר / air:** stop 4, 'GEO, 35,786 km', with 'no air' / 'אין אוויר' and 'little debris' / 'מעט פסולת' in C.muted. **@אלקטרונים / electrons:** electrons collect on the satellite: chip 'charging' / 'טעינה'. **@וסערה / storm:** a storm squeezes the magnetosphere's edge below the GEO stop: 'storm: the magnetosphere below GEO' / 'סערה: המגנטוספרה מתחת ל-GEO'. Poster frame.
**E · Three things to take away**

- `T4` (silent, 0.6 s). Cross-fade to the takeaways card.
- `e1` «שלושה דברים לקחת מהפרק. אחד: הריק איננו ריק: אוויר, חום וקור, גרגרים וחלקיקים טעונים.»
  - EN: "Three things to take away from the chapter. One: the vacuum is not empty: air, heat and cold, grains and charged particles."
  - **@אחד / One:** item 1, with the mini window full of layers. **@ריק / empty:** 'the vacuum is not empty' / 'הריק איננו ריק'.
- `e2` «שניים: לכל מסלול סביבה משלו, ולכן ההגנה מתחילה מהמסלול ומהמשימה.»
  - EN: "Two: every orbit has its own environment, so protection starts from the orbit and the mission."
  - **@שניים / Two:** item 2: the mini ruler. **@משלו / own:** each stop with its own chips: 'every orbit, its own environment' / 'לכל מסלול סביבה משלו'. **@ההגנה / protection:** a shield glyph at its foot: 'protection starts from the orbit and the mission' / 'ההגנה מתחילה מהמסלול ומהמשימה'.
- `e3` (hold 0.5 s) «שלושה: השמש מזיזה את כל התמונה, במחזור של כ-11 שנים, ובסערות שמגיעות גם כשהמחזור בירידה.»
  - EN: "Three: the Sun moves the whole picture, in a cycle of about eleven years, and in storms that come even as it declines."
  - **@שלושה / Three:** item 3: a mini sunspot wave; the whole mini ruler tints with it. **@ובסערות / storms:** storm icons on the falling side.
**F · Your turn; the next chapter**

- `T5` (silent, 0.6 s). Cross-fade to the product card.
- `f1` «ועכשיו תורכם. חברה קטנה תשגר ב-2027 לוויין תצפית למסלול הליוסינכרוני בגובה 550 ק״מ, לחמש שנים.»
  - EN: "Now it's your turn. In twenty twenty-seven, a small company will launch an observation satellite into a sun-synchronous orbit at five hundred fifty kilometers, for five years."
  - **@תורכם / turn:** card header 'Your turn' / 'תורכם'. **@הליוסינכרוני / sun-synchronous:** a small observation satellite on a polar orbit: '550 km, sun-synchronous, 97.6 degrees' / '550 ק״מ, הליוסינכרוני, 97.6 מעלות'; launch chip '2027'. **@שנים / years:** a time bar '5 years' / '5 שנים' from 2027 to 2032.
- `f2` «כדי לחסוך הוא בנוי מרכיבים מסחריים רגילים, והדופן שלו דקה: כ-2 מ״מ אלומיניום.»
  - EN: "To save money it is built from ordinary commercial parts, and its wall is thin: about two millimeters of aluminum."
  - **@מסחריים / commercial:** chip 'ordinary commercial parts' / 'רכיבים מסחריים רגילים'. **@והדופן / wall:** a wall cut, 'about 2 mm of aluminum' / 'כ-2 מ״מ אלומיניום'.
- `f3` (hold 0.5 s) «כתבו לחברה דוח סביבה: שלוש הסכנות העיקריות, מספר והגנה לכל אחת, ומה ישנה מחזור השמש במהלך המשימה.»
  - EN: "Write the company an environment report: the three main hazards, a number and a protection for each, and what the solar cycle will change during the mission."
  - A report sheet in reading order: **@דוח / report:** title 'Environment report' / 'דוח סביבה' and 'three main hazards' / 'שלוש הסכנות העיקריות'. **@מספר / number:** a column 'a number' / 'מספר'. **@והגנה / protection:** a column 'a protection' / 'הגנה'. **@מחזור / solar:** a last line 'what the solar cycle will change' / 'מה ישנה מחזור השמש'. The lines stay empty: the learner writes them.
- `f4` «והלוויין הזה נבנה כדי לצלם. גם המצלמה שלו חשופה: הקרינה משאירה בגלאי שלה פיקסלים פגומים.»
  - EN: "And this satellite is built to take pictures. Its camera is exposed too: radiation leaves bad pixels in its detector."
  - **@לצלם / pictures:** the satellite turns its lens to the Earth. **@המצלמה / camera:** a lens inset: the camera's detector grid. **@פיקסלים / pixels:** a few bright dots appear on the grid: 'bad pixels' / 'פיקסלים פגומים'.
- `f5` (hold 1.6 s) «אז איך מצלמים מגובה 500 קילומטר ורואים מכונית? זה הפרק הבא: אופטיקה וחישה אלקטרו-אופטית.»
  - EN: "So how do you photograph from five hundred kilometers and see a car? That's the next chapter: optics and electro-optical sensing."
  - **@מצלמים / photograph:** from the satellite at '500 km' / '500 ק״מ' a narrow view cone to the ground. **@מכונית / car:** the cone ends on a tiny car (`carIcon`) in a lens inset. **@הבא / next:** `nextUp`: 'Next chapter: optics and electro-optical sensing' / 'הפרק הבא: אופטיקה וחישה אלקטרו-אופטית'.
- `END` (silent, 0.8 s). Hold, then fade to black.

## Pronunciation list for a test recording

The seven scripts send 308 words to the Hebrew voice with niqqud (in `say` only, never in the caption): 168 different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading. Before the real takes, record the test text below once with the chosen voice and listen for every word of the table; a word the voice still gets wrong needs a different spelling in `say` (the caption does not change). Forms that chapters 1 to 5 already used (שָׁם, הֶלְיוֹסִינְכְרוֹנִי, לִיאוֹ, מִיאוֹ, גִ׳יאוֹ, תּוֹרְכֶם and others) keep the readings they have there.

| Word in `say` | Intended reading | Why it is vocalized | Uses | A sentence that holds it |
|---|---|---|---|---|
| אַחַר | achar | homograph: achar (after), in 'time after time', vs acher (other) | 1: opening.a5 | ומעל דרום האוקיינוס האטלנטי מכבים בלוויינים מכשירים רגישים, פעם אַחַר פעם, בכל מַעֲבָר. |
| אַחֵר | acher | homograph: acher (other) vs achar (after) | 2: opening.c3, t2.s1 | השני: למה לוויין חם בצד אחד וקר בצד אַחֵר? |
| אָטוֹמָרִי | atomari | the chapter's term atomari (atomic, of oxygen): rare word | 3: t1.d1, t1.e3, summary.a3 | הקרינה האולטרה-סגולה מפרקת מולקולות חמצן לאטומים בודדים: חמצן אָטוֹמָרִי. |
| אִי | i | the letter e (base of the natural logarithm), said as a letter name | 1: t1.a5 | זו הנוסחה הַבָּרוֹמֶטְרִית: הצפיפות בגובה פני הים, כפול אִי בחזקת מינוס הַגּוֹבַהּ חלקי גּוֹבַהּ הסקאלה, כשבעה קילומטר. |
| אֶל | el | homograph: el (to) vs al (do not) | 2: opening.c1, t2.d5 | נַעֲלֶה מפני הקרקע אֶל גּוֹבַהּ הלוויינים, בחמישה נושאים. |
| אָלֶן | alen | name (Van Allen) | 2: t5.a4, summary.b5 | מיליארדי חלקיקים לכודים יוצרים את חֲגוֹרוֹת וָאן אָלֶן. |
| אֶלֶקְטְרוֹ-אוֹפְּטִית | elektro-optit | technical loanword (electro-optical) | 1: summary.f5 | זה הפרק הבא: אופטיקה וחישה אֶלֶקְטְרוֹ-אוֹפְּטִית. |
| אִם | im | homograph: im (if) vs em (a mother) | 2: t1.b1, t3.c3 | אִם לאוויר אין קצה, איפה מעבירים את הקו? |
| אֶפְּסִילוֹן | epsilon | Greek letter name (epsilon) | 2: t2.b4, t2.b5 | שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אלפא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת. |
| בָּאָנוֹמַלְיָה | ba-anomalya | technical term (loanword): anomalya | 1: t5.f2 | שניים: בָּאָנוֹמַלְיָה הדרום-אטלנטית השדה חלש, וְהַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר. |
| בַּגַּלַּאי | ba-galai | technical term: galai (a detector); can be read as the construct plural gal'ei | 1: summary.f4 | גם המצלמה שלו חשופה: הקרינה משאירה בַּגַּלַּאי שלה פיקסלים פגומים. |
| בּוֹלְצְמָן | boltsman | name (Boltzmann) | 1: t2.b5 | הנוסחה: הטמפרטורה היא השורש הרביעי של אלפא כפול קבוע השמש, חלקי אֶפְּסִילוֹן כפול קבוע סְטֶפָן בּוֹלְצְמָן, סיגמא. |
| בַּחֲגוֹרוֹת | ba-chagorot | homograph: chagora (a belt) vs chagura (girded) | 1: t5.c1 | חלקיקים לכודים בַּחֲגוֹרוֹת. |
| בַּחֵלֶק | ba-chelek | homograph: chelek (a part) vs chalak (smooth) | 1: t5.a5 | וְהַגֵּאוֹסְטַצְיוֹנָרִיִּים בַּחֵלֶק החיצוני שלה. |
| בִּיט | bit | loanword (bit) | 2: t5.d2, summary.b6 | אירוע בודד: חלקיק אחד הופך בִּיט בזיכרון מאפס לאחת. |
| בְּכִתְמֵי | be-kitmei | construct plural: kitmei (spots of) | 1: t4.b1 | את פעילות השמש מודדים בְּכִתְמֵי שמש: אזורים של שדה מגנטי חזק, שנראים כהים. |
| בְּלִיאוֹ | be-li-o | LEO said as a word, as in the field | 1: summary.d1 | בְּלִיאוֹ הנמוך, כמו תחנת החלל, שולטים האוויר והחמצן הָאָטוֹמָרִי, והשמש קובעת כמה. |
| בַּמַּעֲבָר | ba-ma'avar | homograph: ma'avar (a passage) vs me'ever (beyond) | 1: t5.b3 | לכן מכשירים רגישים כבויים בַּמַּעֲבָר. |
| בִּסְלִיל | bi-slil | homograph: slil (a helix, a coil) vs salil (paved) | 2: t4.e3, t5.a1 | שלושה: מטען בשדה מגנטי נע בִּסְלִיל סביב קו השדה. |
| בַּצֵּל | ba-tsel | homograph: tsel (shadow) with a prefix vs batsal (onion) | 3: t2.c3, t2.d3, t2.e2 | לוח שחור בעובי מילימטר מטפס למאה שלושים ושתיים מעלות בשמש, וצונח לשבעים ואחת מתחת לאפס בַּצֵּל. |
| בְּרָאד | be-rad | unit name (rad) | 1: t5.d1 | מינון מצטבר: שחיקה לאורך שנים, שנמדדת בְּרָאד. |
| בָּרִיק | ba-rik | homograph: rik (a vacuum, noun) vs rek (empty) | 6: opening.c1, t2.a3, t2.a4, t2.a5 ... | בכל אחד נְגַלֶּה עוד משהו שנמצא בָּרִיק, ומה מהנדסים עושים נגדו. |
| גֵּאוֹמַגְנֶטִית | ge'omagnetit | technical term (geomagnetic, feminine) | 1: t4.d5 | כך מתחילה סערה גֵּאוֹמַגְנֶטִית. |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'ostatsyonari | technical loanword (geostationary) | 1: t3.d5 | לוויין גֵּאוֹסְטַצְיוֹנָרִי אינו יכול לרדת. |
| גְּדֵלָה | gdela | homograph: gdela (grows, present) vs gadla (grew) | 8: t1.b3, t1.e2, t2.b2, t3.a2 ... | מכאן המהירות שהכנף צריכה, והיא גְּדֵלָה ככל שהצפיפות יורדת. |
| גּוֹבַהּ | gova | homograph: gova (altitude) vs gove (collects, collector) | 2: opening.c1, t1.a5 | נַעֲלֶה מפני הקרקע אֶל גּוֹבַהּ הלוויינים, בחמישה נושאים. |
| גָּלַקְטִית | galaktit | loanword (galactic, feminine) | 1: t5.c1 | וקרינה קוסמית גָּלַקְטִית, מפיצוצים של כוכבים. |
| גַּרְגֵּר | garger | homograph: garger (a grain) vs girger (gargled) | 2: t3.a6, summary.b1 | גַּרְגֵּר של מילימטר מנקב דופן דקה. |
| גַּרְגְּרִים | gargerim | garger (a grain): the bare letters can be read gargar or girger | 6: opening.b2, t2.e4, t3.a1, t3.d3 ... | יש בו גַּרְגְּרִים שנעים מהר פי עשרה מִקָּלִיעַ, וחלקיקים טעונים שכלואים בשדה המגנטי של כדור הארץ. |
| גְּרָר | grar | homograph: grar (drag, noun) vs garar (he dragged) | 2: t5.e5, t5.e5 | בארבע מאות קילומטר: גְּרָר חזק וקרינה נמוכה. |
| דִּיפּוֹל | dipol | loanword (dipole) | 3: t4.d2, t4.d3, t4.e3 | מרחוק הוא דומה לשדה של מגנט מוֹט, דִּיפּוֹל, שֶׁנּוֹטֶה כתשע מעלות מציר הסיבוב. |
| דֶּלֶק | delek | homograph: delek (fuel) vs dalak (burned, chased) | 1: t3.d4 | לא משחררים חֲלָקִים, מרוקנים דֶּלֶק וסוללות בסוף החיים, וּמְפַנִּים את המסלול: לא בתוך עשרים וחמש שנה, אלא בתוך חמש. |
| הָאָטוֹמָרִי | ha-atomari | the chapter's term atomari (atomic, of oxygen): rare word | 1: summary.d1 | בְּלִיאוֹ הנמוך, כמו תחנת החלל, שולטים האוויר והחמצן הָאָטוֹמָרִי, והשמש קובעת כמה. |
| הָאַטְמוֹסְפֵרָה | ha-atmosfera | loanword (atmosphere) | 4: t1.c1, t1.c5, t1.d2, summary.c1 | לגז הדליל שנשאר בגובה הלוויינים קוראים הָאַטְמוֹסְפֵרָה הַשִּׁיּוּרִית, ולשכבה שלו תֶּרְמוֹסְפֵרָה. |
| הָאָנוֹמַלְיָה | ha-anomalya | technical term (loanword): anomalya | 1: t5.b2 | זו הָאָנוֹמַלְיָה הדרום-אטלנטית. |
| הַבָּרוֹמֶטְרִית | ha-barometrit | technical loanword (barometric) | 1: t1.a5 | זו הנוסחה הַבָּרוֹמֶטְרִית: הצפיפות בגובה פני הים, כפול אִי בחזקת מינוס הַגּוֹבַהּ חלקי גּוֹבַהּ הסקאלה, כשבעה קילומטר. |
| הַגֵּאוֹסְטַצְיוֹנָרִי | ha-ge'ostatsyonari | technical loanword (geostationary) | 5: t4.d3, t4.d5, t5.e2, t5.e3 ... | המסלול הַגֵּאוֹסְטַצְיוֹנָרִי רחוק פי שש נקודה שש, ולכן השדה שָׁם חלש פי מאתיים ותשעים בערך. |
| הַגּוֹבַהּ | ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 3: t1.a5, t1.b5, t1.b7 | זו הנוסחה הַבָּרוֹמֶטְרִית: הצפיפות בגובה פני הים, כפול אִי בחזקת מינוס הַגּוֹבַהּ חלקי גּוֹבַהּ הסקאלה, כשבעה קילומטר. |
| הַגָּלַקְטִית | ha-galaktit | loanword (galactic, feminine) | 1: t5.c2 | הקרינה הַגָּלַקְטִית חלשה דווקא כשהשמש פעילה, וכמעט שום מיגון אינו עוצר אותה. |
| הַגַּרְגֵּר | ha-garger | homograph: garger (a grain) vs girger (gargled) | 1: t3.d3 | הַגַּרְגֵּר מתנדף עליו, והענן מתפזר. |
| הַגְּרָר | ha-grar | homograph: grar (drag, noun) vs garar (he dragged) | 3: t1.c2, t3.b6, t3.c4 | זה מקור הַגְּרָר. |
| הַדִּינָמוֹ | ha-dinamo | loanword (dynamo) | 1: t4.d1 | זה הַדִּינָמוֹ. |
| הוֹלָכָה | holacha | technical term: holacha (conduction) | 2: t2.a2, t2.a3 | הוֹלָכָה: דרך חומר שנוגע בחומר. |
| הַזּוֹהַר | ha-zohar | homograph: zohar (glow, aurora) vs zoher (glows) | 1: t4.d6 | וליד הַקְּטָבִים חלקיקים מחליקים פנימה לאורך קווי השדה, והשמיים זוהרים: הַזּוֹהַר הצפוני. |
| הַחֲגוֹרָה | ha-chagora | homograph: chagora (a belt) vs chagura (girded) | 5: t5.a5, t5.b2, t5.b4, summary.b5 ... | לווייני הניווט, בעשרים אלף ומאתיים קילומטר, בלב הַחֲגוֹרָה החיצונית. |
| הַחוֹם | ha-chom | homograph: chom (heat) vs chum (brown) | 2: t2.b2, t2.e3 | יוצא: קרינת הַחוֹם שֶׁהָעֶצֶם פולט. |
| הַחֵלֶק | ha-chelek | homograph: ha-chelek (the part) vs he-chalak (the smooth one) | 1: t2.b4 | שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אלפא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת. |
| הַכּוֹחַ | ha-koach | homograph: koach (a force) vs kavach / ko'ach spellings; pointed so the final patach is read | 1: t4.c2 | על מטען שלילי, כמו אלקטרון, הַכּוֹחַ הפוך. |
| הֶלְיוֹסִינְכְרוֹנִי | helyo-sinkhroni | technical loanword (sun-synchronous) | 1: summary.f1 | חברה קטנה תשגר באלפיים עשרים ושבע לוויין תצפית למסלול הֶלְיוֹסִינְכְרוֹנִי בגובה חמש מאות וחמישים קילומטר, לחמש שנים. |
| הַמָּגֵן | ha-magen | homograph: magen (a shield) vs megen (protects) | 1: summary.b5 | השכבה החמישית היא המחיר של הַמָּגֵן הזה: חלקיקים שנלכדו בו יוצרים את חֲגוֹרוֹת וָאן אָלֶן. |
| הַמַּגְנֶטוֹסְפֵרָה | ha-magnetosfera | technical term (magnetosphere) | 5: t4.d4, t4.d6, t4.e3, summary.b4 ... | השדה הזה מסיט את רוח השמש, ויוצר סביב כדור הארץ בועה: הַמַּגְנֶטוֹסְפֵרָה. |
| הַמִּסְפָּר | ha-mispar | homograph: mispar (number) vs mesaper (tells) | 2: t1.b5, t4.b1 | לכן הַמִּסְפָּר הוא עניין של הסכמה. |
| הַנִּרְאֶה | ha-nir'e | homograph: nir'e (visible) vs nir'a (was seen) | 1: t4.b3 | בין מינימום לשיא האור הַנִּרְאֶה כמעט אינו מִשְׁתַּנֶּה. |
| הַסָּעָה | hasa'a | technical term: hasa'a (convection) | 4: t2.a2, t2.a3, t2.e1, summary.a4 | הַסָּעָה: עם גז או נוזל שנע. |
| הָעֶצֶם | ha-etsem | homograph: etsem (an object) vs atsam (he closed his eyes) / otsem | 1: t2.b3 | הָעֶצֶם מתחמם עד שֶׁהַפְּלִיטָה משתווה לבליעה. |
| הַפְּלַזְמָה | ha-plazma | loanword (plasma) | 1: t4.e1 | רק מפני ענן הַפְּלַזְמָה יש אזהרה של ממש. |
| הַפְּרוֹטוֹנִים | ha-protonim | loanword (protons) | 1: t5.b4 | הַפְּרוֹטוֹנִים של הַחֲגוֹרָה, ולא מטען שמצטבר על הלוויין. |
| הַקְּטָבִים | ha-ktavim | plural: ktavim (poles); the bare word can be read ha-kotvim | 2: t4.d6, t5.a1 | וליד הַקְּטָבִים חלקיקים מחליקים פנימה לאורך קווי השדה, והשמיים זוהרים: הַזּוֹהַר הצפוני. |
| הַקָּפָה | hakafa | homograph: hakafa (a lap, an orbit) vs ha-kafe (the coffee) | 3: t2.c2, t2.c3, t3.d2 | בגובה ארבע מאות ועשרים קילומטר הַקָּפָה נמשכת תשעים ושלוש דקות, וְהַצֵּל של כדור הארץ יכול להימשך עד שלושים ושש מהן. |
| הָרִיק | ha-rik | homograph: rik (a vacuum, noun) vs rek (empty) | 3: opening.b1, summary.a1, summary.e1 | הָרִיק אינו רֵיק. |
| הַשִּׁיּוּרִית | ha-shiyurit | rare word: shiyurit (residual) | 2: t1.c1, t1.d2 | לגז הדליל שנשאר בגובה הלוויינים קוראים הָאַטְמוֹסְפֵרָה הַשִּׁיּוּרִית, ולשכבה שלו תֶּרְמוֹסְפֵרָה. |
| הַתֶּרְמוֹסְפֵרָה | ha-termosfera | technical loanword (thermosphere) | 1: t1.c3 | וכמות הגז אינה קבועה: קרינה אולטרה-סגולה וקרני איקס מהשמש מחממות את הַתֶּרְמוֹסְפֵרָה, והיא מתנפחת כלפי מעלה. |
| הַתֶּרְמִית | ha-termit | homograph: termit (thermal, feminine) vs tarmit (a fraud) | 1: t2.d1 | על הטווח הזה שומרת הבקרה הַתֶּרְמִית, בארבעה כלים. |
| וָאט | vat | unit name (watt) | 2: t2.b1, t2.d3 | נכנס: אור השמש, אלף שלוש מאות שישים ואחד וָאט על כל מטר רבוע. |
| וְאִם | ve-im | homograph: im (if) vs em (a mother) | 1: t4.c6 | וְאִם המטען נע באלכסון, המעגל נפתח לִסְלִיל סביב קו השדה. |
| וָאן | van | name (Van Allen) | 2: t5.a4, summary.b5 | מיליארדי חלקיקים לכודים יוצרים את חֲגוֹרוֹת וָאן אָלֶן. |
| וּבָאָנוֹמַלְיָה | u-va-anomalya | technical loanword (anomaly) | 1: summary.b5 | וּבָאָנוֹמַלְיָה הדרום-אטלנטית, מעל דרום אמריקה, הַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר. |
| וּבְגִ׳יאוֹ | u-ve-ji-o | GEO said as a word | 1: summary.d4 | וּבְגִ׳יאוֹ אין אוויר והפסולת מְעַטָּה. |
| וּבַצֵּל | u-va-tsel | homograph: tsel (shadow) with a prefix vs batsal (onion) | 2: t2.d4, summary.a5 | היא מבודדת, לִשְׁנֵי הכיוונים: בשמש היא מונעת מהלוויין להתלהט, וּבַצֵּל, לקפוא. |
| וְגִ׳יאוֹ | ve-ji-o | GEO said as a word | 1: opening.d3 | הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים לִיאוֹ, מִיאוֹ וְגִ׳יאוֹ. |
| וְהָאָנוֹמַלְיָה | ve-ha-anomalya | technical term (loanword): anomalya | 2: t5.b4, summary.d2 | וְהָאָנוֹמַלְיָה מִשְׁתַּנָּה: היא גְּדֵלָה, נסחפת מַעֲרָבָה ומתפצלת לשניים. |
| וְהַגֵּאוֹסְטַצְיוֹנָרִיִּים | ve-ha-ge'ostatsyonariyim | technical loanword (geostationary, plural) | 1: t5.a5 | וְהַגֵּאוֹסְטַצְיוֹנָרִיִּים בַּחֵלֶק החיצוני שלה. |
| וְהַחֲגוֹרָה | ve-ha-chagora | homograph: chagora (a belt) vs chagura (girded) | 1: t5.f2 | שניים: בָּאָנוֹמַלְיָה הדרום-אטלנטית השדה חלש, וְהַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר. |
| וְהַפְּלִיטָה | ve-ha-plita | homograph: plita (emission) vs pleta (a refugee, feminine) | 1: t2.b4 | שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אלפא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת. |
| וְהַצֵּל | ve-ha-tsel | homograph: ha-tsel (the shadow) vs hatsel (rescue!) | 1: t2.c2 | בגובה ארבע מאות ועשרים קילומטר הַקָּפָה נמשכת תשעים ושלוש דקות, וְהַצֵּל של כדור הארץ יכול להימשך עד שלושים ושש מהן. |
| וִויפֶּל | wipel | name (Whipple) | 1: t3.d3 | מָגֵן וִויפֶּל הוא לוח דק לפני הדופן. |
| וּמְפַנִּים | u-mefanim | homograph: mefanim (clear, vacate) vs mafnim (refer, turn) / mi-pnim (from inside) | 2: t3.d4, t3.e3 | לא משחררים חֲלָקִים, מרוקנים דֶּלֶק וסוללות בסוף החיים, וּמְפַנִּים את המסלול: לא בתוך עשרים וחמש שנה, אלא בתוך חמש. |
| וּפוֹנֶה | u-fone | gender homograph: pone (faces, masculine) vs pona | 1: t2.d5 | רַדְיָאטוֹר הוא חלון שנשאר פתוח: משטח שבולע מעט ופולט הרבה, וּפוֹנֶה אֶל החלל העמוק. |
| וּפְלִיטָה | u-flita | homograph: plita (emission) vs pleta (a refugee, feminine) | 2: t2.b6, t2.d2 | לוח שחור מול השמש, בליעה אפס נקודה תשעים וחמש וּפְלִיטָה אפס נקודה שמונים ושבע: יוצא ארבע מאות ושניים קלווין, שהם מאה עשרים ותשע מעלות צלזיוס. |
| וְרִיק | ve-rik | homograph: rik (a vacuum, noun) vs rek (empty) | 1: t2.d2 | ושמיכה תֶּרְמִית: עשר עד עשרים יריעות מבריקות וְרִיק ביניהן, כך שֶׁחוֹם עובר רק בקרינה. |
| וְשָׁם | ve-sham | homograph: sham (there) vs shem (a name) | 1: t5.b3 | לוויין נמוך עובר בה כמה פעמים ביום, לכמה דקות, וְשָׁם הוא סופג את רוב הקרינה שלו. |
| חֲגוֹרוֹת | chagorot | homograph: chagora (a belt) vs chagura (girded) | 3: t5.a4, t5.f1, summary.b5 | מיליארדי חלקיקים לכודים יוצרים את חֲגוֹרוֹת וָאן אָלֶן. |
| חוֹם | chom | homograph: chom (heat) vs chum (brown) | 10: t1.c6, t1.e4, t2.a2, t2.a2 ... | טמפרטורה אינה חוֹם: כמעט אין שָׁם חלקיקים שימסרו אותו. |
| חוֹצֶה | chotse | homograph: chotse (crosses) vs chutsa (outward) | 2: t1.c2, t4.c6 | לוויין חוֹצֶה אותו בשבע נקודה שבע קילומטר בשנייה, וכל מטר רבוע בחזית שלו פוגע בשנה בכמעט קילוגרם של גז. |
| חֵלֶק | chelek | homograph: chelek (a part) vs chalak (smooth) | 1: t4.e4 | אבל חֵלֶק מהחלקיקים אינו מוּסָט החוצה. |
| חֲלָקִים | chalakim | homograph: chalakim (parts) vs chalakim (smooth, plural) read alike; pointed to keep the stress and vowels | 1: t3.d4 | לא משחררים חֲלָקִים, מרוקנים דֶּלֶק וסוללות בסוף החיים, וּמְפַנִּים את המסלול: לא בתוך עשרים וחמש שנה, אלא בתוך חמש. |
| יְשַׁנֶּה | yeshane | homograph: yeshane (will change) vs yashan (old; sleeps) | 1: summary.f3 | כתבו לחברה דוח סביבה: שלוש הסכנות העיקריות, מִסְפָּר והגנה לכל אחת, ומה יְשַׁנֶּה מחזור השמש במהלך המשימה. |
| יְתִירוּת | yetirut | technical term: yetirut (redundancy) | 2: t5.e4, t5.f3 | לכן באות עוד שכבות: רכיבים מוקשחים, יְתִירוּת והצבעת רוב, קוד לתיקון שגיאות, הגנה מִנְּעִילָה, ומצב בטוח. |
| כּוֹחַ | koach | homograph: koach (a force) vs kavach / ko'ach spellings; pointed so the final patach is read | 2: t4.c1, t4.c3 | על מטען שנע פועל כּוֹחַ, שניצב גם למהירות וגם לשדה. |
| כְּלִילִית | klilit | technical term: klilit (coronal) | 1: t4.a3 | והתפרצויות: התלקחות שמבזיקה בקרני איקס, חלקיקים אנרגטיים, וענן ענק של פְּלַזְמָה: פְּלִיטַת מסה כְּלִילִית. |
| כְּלַל | klal | homograph: klal (the rule of, construct) vs kalal (included) | 1: t4.c2 | את הכיוון נותן כְּלַל יד ימין, למטען חיובי. |
| כְּתָמִים | ktamim | plural: ktamim (spots) | 1: t4.b2 | בנובמבר אלפיים עשרים ושש נספרו רק שישים ושבעה כְּתָמִים: המחזור בירידה. |
| לָאַטְמוֹסְפֵרָה | la-atmosfera | loanword (atmosphere) | 1: t1.e1 | אחד: לָאַטְמוֹסְפֵרָה אין קצה, וקו קַרְמָן הוא הסכמה: מאה קילומטר ברוב העולם, שמונים בארצות הברית. |
| לָבָן | lavan | homograph: lavan (white) vs leben (a sour-milk drink) / Lavan | 1: t2.b7 | לוח לָבָן, באותה שמש: שלוש מעלות מתחת לאפס. |
| לְגַרְגְּרִים | le-gargerim | homograph: gargerim (grains) vs gargarim / megargerim | 1: t3.e4 | ירדנו מגושים לְגַרְגְּרִים. |
| לְדָאוֹן | le-da'on | da'on (a glider): rare word, the bare letters can be read as the English 'down' | 1: t1.b5 | הַגּוֹבַהּ תלוי במטוס: שישים ושלושה קילומטר למטוס כבד, שמונים וחמישה לְדָאוֹן קל. |
| לַחֲגוֹרָה | la-chagora | homograph: chagora (a belt) vs chagura (girded) | 1: t5.a5 | הנמוכים מתחת לַחֲגוֹרָה הפנימית. |
| לִיאוֹ | li-o | LEO said as a word, as in the field | 1: opening.d3 | הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים לִיאוֹ, מִיאוֹ וְגִ׳יאוֹ. |
| לִסְלִיל | li-slil | homograph: slil (a helix, a coil) vs salil (paved) | 1: t4.c6 | וְאִם המטען נע באלכסון, המעגל נפתח לִסְלִיל סביב קו השדה. |
| לָעֲצָמִים | la-atsamim | uncommon plural: atsamim (objects) | 1: t2.a1 | טמפרטורה יש לָעֲצָמִים. |
| לַפְּלִיטָה | la-plita | homograph: plita (emission) vs pleta (a refugee, feminine) | 2: t2.b8, t2.e1 | לכן קובע היחס בין הבליעה לַפְּלִיטָה, ולא הבליעה לבדה. |
| לְצֵל | le-tsel | homograph: tsel (shadow) vs tsal (roasting) | 1: summary.a5 | ולוויין נמוך עובר בין אור לְצֵל כשש עשרה פעמים ביממה. |
| לָרִיק | la-rik | homograph: rik (a vacuum, noun) vs rek (empty) | 1: t2.a1 | לָרִיק עצמו אין טמפרטורה: אין בו כמעט מה שיהיה חם או קר. |
| לִשְׁנֵי | li-shnei | homograph: shnei (two of) vs sheni (second) | 2: t2.d4, t2.e3 | היא מבודדת, לִשְׁנֵי הכיוונים: בשמש היא מונעת מהלוויין להתלהט, וּבַצֵּל, לקפוא. |
| מֶגָה | mega | unit prefix (mega) | 1: t5.a3 | פְּרוֹטוֹן של עשרה מֶגָה אלקטרון וולט מסתובב מאה ושלושים פעם בשנייה, קופץ הלוך וחזור בפחות משנייה, ומקיף את כדור הארץ בכשלוש דקות. |
| מָגֵן | magen | homograph: magen (a shield) vs megen (protects) | 2: t3.d3, t4.d6 | מָגֵן וִויפֶּל הוא לוח דק לפני הדופן. |
| מוֹט | mot | homograph: mot (a bar, a rod) vs mut | 1: t4.d2 | מרחוק הוא דומה לשדה של מגנט מוֹט, דִּיפּוֹל, שֶׁנּוֹטֶה כתשע מעלות מציר הסיבוב. |
| מוּסָט | musat | homograph: musat (deflected) vs mi-set | 2: t4.e4, t5.b1 | אבל חֵלֶק מהחלקיקים אינו מוּסָט החוצה. |
| מְחַשְּׁבִים | mechashvim | homograph: mechashvim (compute) vs machshevim (computers) | 1: t2.b1 | את הטמפרטורה מְחַשְּׁבִים כמו חשבון בנק. |
| מֵטֵאוֹרוֹאִידִים | mete'oro'idim | technical term (meteoroids) | 2: t3.a1, summary.b1 | מֵטֵאוֹרוֹאִידִים: גַּרְגְּרִים טבעיים של שביטים ואסטרואידים, במהירות אחד עשר עד שבעים ושניים קילומטר בשנייה. |
| מִיאוֹ | mi-o | MEO said as a word | 1: opening.d3 | הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים לִיאוֹ, מִיאוֹ וְגִ׳יאוֹ. |
| מָלֵא | male | homograph: male (full) vs mile (he filled) | 1: summary.a1 | הָרִיק שבחוץ מָלֵא, וכל נושא בפרק הוסיף לתמונה שִׁכְבָה. |
| מְמַגְּנִים | memagnim | uncommon verb: memagnim (they shield) | 2: t3.b4, t3.e2 | מפניהם מְמַגְּנִים. |
| מִנְּעִילָה | mi-ne'ila | technical term: ne'ila (latch-up) | 1: t5.e4 | לכן באות עוד שכבות: רכיבים מוקשחים, יְתִירוּת והצבעת רוב, קוד לתיקון שגיאות, הגנה מִנְּעִילָה, ומצב בטוח. |
| מַסְנֵן | masnen | homograph: masnen (a filter, noun) vs mesanen (filters, verb) | 1: opening.b1 | יש בו שאריות של אוויר, ואור שמש בלי שום מַסְנֵן. |
| מִסְפַּר | mispar | homograph: mispar (the number of, construct) vs mesaper (tells) / mispar | 1: t3.c3 | במודל פשוט, בגובה שמונה מאות קילומטר, גם אִם מפסיקים לשגר היום, מִסְפַּר הרסיסים מוכפל בתוך מאתיים שנה. |
| מִסְפָּר | mispar | homograph: mispar (number) vs mesaper (tells) | 1: summary.f3 | כתבו לחברה דוח סביבה: שלוש הסכנות העיקריות, מִסְפָּר והגנה לכל אחת, ומה יְשַׁנֶּה מחזור השמש במהלך המשימה. |
| מִסְפָּרִים | misparim | homograph: misparim (numbers) vs mesaprim (tell) | 1: t2.b4 | שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אלפא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת. |
| מַעֲבָר | ma'avar | homograph: ma'avar (a pass, a passage) vs me'ever (beyond) | 1: opening.a5 | ומעל דרום האוקיינוס האטלנטי מכבים בלוויינים מכשירים רגישים, פעם אַחַר פעם, בכל מַעֲבָר. |
| מְעַטָּה | me'ata | homograph: me'ata (little, feminine) vs ma'ate (a cloak, a mantle) | 1: summary.d4 | וּבְגִ׳יאוֹ אין אוויר והפסולת מְעַטָּה. |
| מַעֲרָבָה | ma'arava | westward; the bare word can be read me'arva / me'urbe | 2: t5.a2, t5.b4 | פְּרוֹטוֹנִים מַעֲרָבָה, אלקטרונים מזרחה. |
| מִקָּלִיעַ | mi-kali'a | homograph: kali'a (a bullet) vs kli'a (weaving; a shot at a basket) | 2: opening.b2, t3.a3 | יש בו גַּרְגְּרִים שנעים מהר פי עשרה מִקָּלִיעַ, וחלקיקים טעונים שכלואים בשדה המגנטי של כדור הארץ. |
| מִקַּפְּטוֹן | mi-kapton | material name (Kapton) | 1: t1.d4 | בגובה ארבע מאות קילומטר נשחקים מִקַּפְּטוֹן חשוף כתשעים ושבעה מיקרון בשנה. |
| מַרְאָה | mar'a | homograph: mar'a (a mirror) vs mar'e (a sight) / mar'a | 2: t5.a1, t5.a2 | ליד הַקְּטָבִים השדה מתחזק, והחלקיק נעצר וחוזר לאחור: זו נקודת מַרְאָה. |
| מְשַׁגְּרִים | meshagrim | homograph: meshagrim (they launch) vs mashgerim (launchers) | 1: t3.c4 | כלומר, קובע לא כמה מְשַׁגְּרִים, אלא מה נשאר מאחור. |
| מְשַׁנָּה | meshana | gender homograph: meshana (she changes) vs meshane / mishne | 1: summary.c2 | והיא מְשַׁנָּה מסלולים של אלפי עֲצָמִים, ולכן קשה יותר לחזות התנגשויות. |
| מִשְׁתַּנֶּה | mishtane | gender homograph: mishtane (it changes, masculine) vs mishtana | 3: t2.c4, t4.b3, t4.b3 | לוח בעובי עשרים מילימטר מִשְׁתַּנֶּה רק בשלושים וארבע מעלות. |
| מִשְׁתַּנָּה | mishtana | gender homograph: mishtana (it changes, feminine) vs mishtane | 1: t5.b4 | וְהָאָנוֹמַלְיָה מִשְׁתַּנָּה: היא גְּדֵלָה, נסחפת מַעֲרָבָה ומתפצלת לשניים. |
| נְגַלֶּה | negale | homograph: negale (we will find out) vs nigla (was revealed) | 1: opening.c1 | בכל אחד נְגַלֶּה עוד משהו שנמצא בָּרִיק, ומה מהנדסים עושים נגדו. |
| נָנוֹ-טֶסְלָה | nano-tesla | unit name (nanotesla) | 2: t4.c5, t5.b2 | דוגמה: פְּרוֹטוֹן של רוח השמש, בארבע מאות קילומטר בשנייה ובשדה של חמישים נָנוֹ-טֶסְלָה, מסתובב במעגל שרדיוסו שמונים וארבעה קילומטר, פעם באחת נקודה שלוש שניות. |
| נְעִילָה | ne'ila | technical term: ne'ila (latch-up) | 1: t5.d2 | או גרוע מזה, נְעִילָה: זרם גדול שעלול לשרוף את הרכיב. |
| נַעֲלֶה | na'ale | homograph: na'ale (we will go up) vs na'ala (lofty) | 2: opening.c1, summary.d1 | נַעֲלֶה מפני הקרקע אֶל גּוֹבַהּ הלוויינים, בחמישה נושאים. |
| נִרְאֶה | nir'e | homograph: nir'e (looks, is seen; we will see) vs nir'a | 1: opening.s1 | מהחלון של תחנת החלל הכול נִרְאֶה שקט. |
| סְטֶפָן | stefan | name (Stefan) | 1: t2.b5 | הנוסחה: הטמפרטורה היא השורש הרביעי של אלפא כפול קבוע השמש, חלקי אֶפְּסִילוֹן כפול קבוע סְטֶפָן בּוֹלְצְמָן, סיגמא. |
| עוֹלֶה | ole | gender homograph: ole (rises, masculine) vs ola | 2: t3.d5, t4.b1 | הוא עוֹלֶה למסלול קבורה, כשלוש מאות קילומטר מעל. |
| עוֹלָה | ola | gender homograph: ola (rises, feminine) vs ole | 1: t4.e2 | שניים: פעילות השמש עוֹלָה ויורדת במחזור של כאחת עשרה שנים, אבל סערות חזקות קורות גם בירידה. |
| עֶצֶם | etsem | homograph: etsem (an object) vs atsam (he closed his eyes) / otsem | 2: t2.a5, t3.a3 | כלומר, עֶצֶם חם בָּרִיק אינו קופא מיד: הוא מתקרר לאט. |
| עֲצָמִים | atsamim | uncommon plural: atsamim (objects) | 6: t3.a1, t3.b1, t3.b3, t3.e2 ... | שְׁנֵי סוגי עֲצָמִים פוגעים בלוויינים. |
| פְּלַזְמָה | plazma | loanword (plasma) | 3: t4.a1, t4.a3, t4.d5 | השמש היא כדור של פְּלַזְמָה: גז חם של חלקיקים טעונים. |
| פְּלִיטָה | plita | homograph: plita (emission) vs pleta (a refugee, feminine) | 1: t2.b2 | היא גְּדֵלָה כמו החזקה הרביעית של הטמפרטורה המוחלטת: טמפרטורה כפולה, פְּלִיטָה פי שישה עשר. |
| פְּלִיטַת | plitat | homograph: plitat (emission of, construct) vs pletat (refugee of) | 1: t4.a3 | והתפרצויות: התלקחות שמבזיקה בקרני איקס, חלקיקים אנרגטיים, וענן ענק של פְּלַזְמָה: פְּלִיטַת מסה כְּלִילִית. |
| פְּרוֹטוֹן | proton | loanword (proton) | 2: t4.c5, t5.a3 | דוגמה: פְּרוֹטוֹן של רוח השמש, בארבע מאות קילומטר בשנייה ובשדה של חמישים נָנוֹ-טֶסְלָה, מסתובב במעגל שרדיוסו שמונים וארבעה קילומטר, פעם באחת נקודה שלוש שניות. |
| פְּרוֹטוֹנִים | protonim | loanword (protons) | 3: t5.a2, t5.a4, t5.f1 | פְּרוֹטוֹנִים מַעֲרָבָה, אלקטרונים מזרחה. |
| צוֹרָן | tsoran | tsoran (silicon): rare word | 1: t1.d5 | לכן בוחרים לחזית חומרים שאינם מתחמצנים, ומצפים חומרים רגישים בשכבה דקה של תחמוצת צוֹרָן: בעצם, זכוכית. |
| קוֹרֶה | kore | homograph: kore (happens) vs kora (a beam) | 1: opening.b4 | בפרק הזה נשאל מה קוֹרֶה לה בדרך. |
| קִילוֹגָ׳אוּל | kilojaul | unit name (kilojoule) | 1: t3.a5 | בעשרה קילומטר בשנייה יש לו שבעים ואחד קִילוֹגָ׳אוּל, כמו מכונית של אחד נקודה ארבע טון בשלושים ושישה קילומטר לשעה. |
| קֶסְלֶר | kesler | name (Kessler) | 3: t3.c2, t3.c2, t3.e3 | כבר באלף תשע מאות שבעים ושמונה הזהירו דונלד קֶסְלֶר ועמיתו מתהליך שמזין את עצמו: התנגשויות יוצרות רסיסים, ורסיסים יוצרים התנגשויות. |
| קַרְמָן | karman | name (Karman) | 4: t1.b1, t1.b6, t1.e1, summary.a2 | המהנדס תיאודור פון קַרְמָן הציע רעיון. |
| רָאד | rad | unit name (rad) | 3: t5.d1, t5.e1, t5.e2 | רכיב מסחרי עומד באלפים עד עשרות אלפי רָאד. |
| רַדְיָאטוֹר | radyator | loanword (radiator) | 2: t2.d5, t2.e3 | רַדְיָאטוֹר הוא חלון שנשאר פתוח: משטח שבולע מעט ופולט הרבה, וּפוֹנֶה אֶל החלל העמוק. |
| רוֹבֶה | rove | homograph: rove (a rifle) vs ruba (most of it) | 1: t3.a3 | פגיעה טיפוסית: כעשרה, מהר פי עשרה מִקָּלִיעַ של רוֹבֶה. |
| רֵיק | rek | homograph: rek (empty) vs rik (a vacuum) | 3: opening.a1, opening.b1, summary.e1 | קל לחשוב שלוויין שהגיע למסלול הגיע למקום רֵיק, שבו שום דבר כבר לא נוגע בו. |
| רִיק | rik | homograph: rik (a vacuum, noun) vs rek (empty) | 1: t1.e4 | זה הנושא הבא: רִיק וטמפרטורות. |
| שֶׁהָעֶצֶם | she-ha-etsem | homograph: etsem (an object) vs atsam (he closed his eyes) / otsem | 1: t2.b2 | יוצא: קרינת הַחוֹם שֶׁהָעֶצֶם פולט. |
| שֶׁהַפְּלִיטָה | she-ha-plita | homograph: plita (emission) vs pleta (a refugee, feminine) | 1: t2.b3 | הָעֶצֶם מתחמם עד שֶׁהַפְּלִיטָה משתווה לבליעה. |
| שׁוּגְּרוּ | shugru | passive form: shugru (were launched); the bare word can be read shigru (they launched) | 1: opening.a4 | בפברואר אלפיים עשרים ושתיים שׁוּגְּרוּ ארבעים ותשעה לוויינים, ושלושים ושמונה מהם נפלו בתוך ימים, בגלל סערה שהתחילה על השמש. |
| שֶׁחוֹם | she-chom | homograph: chom (heat) vs chum (brown) | 1: t2.d2 | ושמיכה תֶּרְמִית: עשר עד עשרים יריעות מבריקות וְרִיק ביניהן, כך שֶׁחוֹם עובר רק בקרינה. |
| שִׁכְבָה | shichva | homograph: shichva (a layer) vs shakhva (she lay down) | 1: summary.a1 | הָרִיק שבחוץ מָלֵא, וכל נושא בפרק הוסיף לתמונה שִׁכְבָה. |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | 17: opening.c2, opening.c4, t1.s1, t1.b4 ... | הראשון: היכן מתחיל החלל, ומה נשאר שָׁם מהאוויר? |
| שֶׁמָּגֵן | she-magen | homograph: magen (a shield) vs megen (protects) | 1: t3.b5 | קטנים מכדי לעקוב אחריהם, וגדולים מכדי שֶׁמָּגֵן יעצור אותם. |
| שֶׁנּוֹטֶה | she-note | gender homograph: note (tilts, masculine) vs nota | 1: t4.d2 | מרחוק הוא דומה לשדה של מגנט מוֹט, דִּיפּוֹל, שֶׁנּוֹטֶה כתשע מעלות מציר הסיבוב. |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 3: t2.b4, t3.a1, t5.d3 | שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אלפא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת. |
| שֶׁפּוֹנֶה | she-pone | gender homograph: pone (faces, masculine) vs pona | 3: t1.d3, t2.c1, t2.c1 | הלוויין פוגש את האטומים מלפנים, בצד שֶׁפּוֹנֶה לכיוון התנועה: החזית. |
| שֶׁקּוֹרֶה | she-kore | homograph: kore (happens) vs kora (a beam) | 1: opening.d2 | תדעו לקשור סערה על השמש למה שֶׁקּוֹרֶה ללוויין, ולהתאים לכל מסלול את הסכנות העיקריות שלו. |
| שֵׁשֶׁת | sheshet | homograph: sheshet (six of, construct) vs shishit | 1: t5.a4 | הפנימית: פְּרוֹטוֹנִים, מכאלף עד שֵׁשֶׁת אלפים קילומטר, והיא יציבה. |
| תּוֹרְכֶם | torkhem | rare form: torkhem (your turn) | 1: summary.f1 | ועכשיו תּוֹרְכֶם. |
| תֶּרְמוֹסְפֵרָה | termosfera | technical loanword (thermosphere) | 1: t1.c1 | לגז הדליל שנשאר בגובה הלוויינים קוראים הָאַטְמוֹסְפֵרָה הַשִּׁיּוּרִית, ולשכבה שלו תֶּרְמוֹסְפֵרָה. |
| תֶּרְמִית | termit | homograph: termit (thermal, feminine) vs tarmit (a fraud) | 2: t2.d2, t2.e3 | ושמיכה תֶּרְמִית: עשר עד עשרים יריעות מבריקות וְרִיק ביניהן, כך שֶׁחוֹם עובר רק בקרינה. |

### Test text (109 sentences that together hold every vocalized form, about 6,314 characters, 1093 words, about 9:34 at the estimate rate)

Send these sentences to the voice exactly as written (each is a sentence of the `say` text of the row named):

- `opening.s1` מהחלון של תחנת החלל הכול נִרְאֶה שקט.
- `opening.a4` בפברואר אלפיים עשרים ושתיים שׁוּגְּרוּ ארבעים ותשעה לוויינים, ושלושים ושמונה מהם נפלו בתוך ימים, בגלל סערה שהתחילה על השמש.
- `opening.a5` ומעל דרום האוקיינוס האטלנטי מכבים בלוויינים מכשירים רגישים, פעם אַחַר פעם, בכל מַעֲבָר.
- `opening.b1` יש בו שאריות של אוויר, ואור שמש בלי שום מַסְנֵן.
- `opening.b4` בפרק הזה נשאל מה קוֹרֶה לה בדרך.
- `opening.c1` נַעֲלֶה מפני הקרקע אֶל גּוֹבַהּ הלוויינים, בחמישה נושאים.
- `opening.c1` בכל אחד נְגַלֶּה עוד משהו שנמצא בָּרִיק, ומה מהנדסים עושים נגדו.
- `opening.c3` השני: למה לוויין חם בצד אחד וקר בצד אַחֵר?
- `opening.d2` תדעו לקשור סערה על השמש למה שֶׁקּוֹרֶה ללוויין, ולהתאים לכל מסלול את הסכנות העיקריות שלו.
- `opening.d3` הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים לִיאוֹ, מִיאוֹ וְגִ׳יאוֹ.
- `t1.a5` זו הנוסחה הַבָּרוֹמֶטְרִית: הצפיפות בגובה פני הים, כפול אִי בחזקת מינוס הַגּוֹבַהּ חלקי גּוֹבַהּ הסקאלה, כשבעה קילומטר.
- `t1.b5` הַגּוֹבַהּ תלוי במטוס: שישים ושלושה קילומטר למטוס כבד, שמונים וחמישה לְדָאוֹן קל.
- `t1.c1` לגז הדליל שנשאר בגובה הלוויינים קוראים הָאַטְמוֹסְפֵרָה הַשִּׁיּוּרִית, ולשכבה שלו תֶּרְמוֹסְפֵרָה.
- `t1.c2` זה מקור הַגְּרָר.
- `t1.c3` וכמות הגז אינה קבועה: קרינה אולטרה-סגולה וקרני איקס מהשמש מחממות את הַתֶּרְמוֹסְפֵרָה, והיא מתנפחת כלפי מעלה.
- `t1.d3` הלוויין פוגש את האטומים מלפנים, בצד שֶׁפּוֹנֶה לכיוון התנועה: החזית.
- `t1.d4` בגובה ארבע מאות קילומטר נשחקים מִקַּפְּטוֹן חשוף כתשעים ושבעה מיקרון בשנה.
- `t1.d5` לכן בוחרים לחזית חומרים שאינם מתחמצנים, ומצפים חומרים רגישים בשכבה דקה של תחמוצת צוֹרָן: בעצם, זכוכית.
- `t1.e1` אחד: לָאַטְמוֹסְפֵרָה אין קצה, וקו קַרְמָן הוא הסכמה: מאה קילומטר ברוב העולם, שמונים בארצות הברית.
- `t1.e3` שלושה: חמצן אָטוֹמָרִי שוחק את חזית הלוויין, ולכן מתחשבים בו כבר בתכנון.
- `t1.e4` זה הנושא הבא: רִיק וטמפרטורות.
- `t2.a1` לָרִיק עצמו אין טמפרטורה: אין בו כמעט מה שיהיה חם או קר.
- `t2.a1` טמפרטורה יש לָעֲצָמִים.
- `t2.a2` הוֹלָכָה: דרך חומר שנוגע בחומר.
- `t2.a5` כלומר, עֶצֶם חם בָּרִיק אינו קופא מיד: הוא מתקרר לאט.
- `t2.b1` את הטמפרטורה מְחַשְּׁבִים כמו חשבון בנק.
- `t2.b2` יוצא: קרינת הַחוֹם שֶׁהָעֶצֶם פולט.
- `t2.b2` היא גְּדֵלָה כמו החזקה הרביעית של הטמפרטורה המוחלטת: טמפרטורה כפולה, פְּלִיטָה פי שישה עשר.
- `t2.b3` הָעֶצֶם מתחמם עד שֶׁהַפְּלִיטָה משתווה לבליעה.
- `t2.b4` שְׁנֵי מִסְפָּרִים של הציפוי קובעים: הבליעה, אלפא, הַחֵלֶק של אור השמש שנבלע; וְהַפְּלִיטָה, אֶפְּסִילוֹן, כמה קרינת חוֹם נפלטת.
- `t2.b5` הנוסחה: הטמפרטורה היא השורש הרביעי של אלפא כפול קבוע השמש, חלקי אֶפְּסִילוֹן כפול קבוע סְטֶפָן בּוֹלְצְמָן, סיגמא.
- `t2.b7` לוח לָבָן, באותה שמש: שלוש מעלות מתחת לאפס.
- `t2.b8` לכן קובע היחס בין הבליעה לַפְּלִיטָה, ולא הבליעה לבדה.
- `t2.c2` בגובה ארבע מאות ועשרים קילומטר הַקָּפָה נמשכת תשעים ושלוש דקות, וְהַצֵּל של כדור הארץ יכול להימשך עד שלושים ושש מהן.
- `t2.d1` על הטווח הזה שומרת הבקרה הַתֶּרְמִית, בארבעה כלים.
- `t2.d2` ציפויים, שקובעים בליעה וּפְלִיטָה.
- `t2.d2` ושמיכה תֶּרְמִית: עשר עד עשרים יריעות מבריקות וְרִיק ביניהן, כך שֶׁחוֹם עובר רק בקרינה.
- `t2.d3` בַּצֵּל, מטר רבוע של דופן חשופה מאבד שלוש מאות ושלושה עשר וָאט.
- `t2.d5` רַדְיָאטוֹר הוא חלון שנשאר פתוח: משטח שבולע מעט ופולט הרבה, וּפוֹנֶה אֶל החלל העמוק.
- `t2.e1` אחד: בָּרִיק אין הַסָּעָה.
- `t2.e3` שלושה: שמיכה תֶּרְמִית מבודדת לִשְׁנֵי הכיוונים, רַדְיָאטוֹר פולט את עודף הַחוֹם, ותנורים שומרים על המינימום.
- `t3.a3` פגיעה טיפוסית: כעשרה, מהר פי עשרה מִקָּלִיעַ של רוֹבֶה.
- `t3.a5` בעשרה קילומטר בשנייה יש לו שבעים ואחד קִילוֹגָ׳אוּל, כמו מכונית של אחד נקודה ארבע טון בשלושים ושישה קילומטר לשעה.
- `t3.a6` גַּרְגֵּר של מילימטר מנקב דופן דקה.
- `t3.b4` מפניהם מְמַגְּנִים.
- `t3.b5` קטנים מכדי לעקוב אחריהם, וגדולים מכדי שֶׁמָּגֵן יעצור אותם.
- `t3.c2` זו תסמונת קֶסְלֶר.
- `t3.c3` במודל פשוט, בגובה שמונה מאות קילומטר, גם אִם מפסיקים לשגר היום, מִסְפַּר הרסיסים מוכפל בתוך מאתיים שנה.
- `t3.c4` כלומר, קובע לא כמה מְשַׁגְּרִים, אלא מה נשאר מאחור.
- `t3.d3` מָגֵן וִויפֶּל הוא לוח דק לפני הדופן.
- `t3.d3` הַגַּרְגֵּר מתנדף עליו, והענן מתפזר.
- `t3.d4` לא משחררים חֲלָקִים, מרוקנים דֶּלֶק וסוללות בסוף החיים, וּמְפַנִּים את המסלול: לא בתוך עשרים וחמש שנה, אלא בתוך חמש.
- `t3.d5` לוויין גֵּאוֹסְטַצְיוֹנָרִי אינו יכול לרדת.
- `t3.e4` ירדנו מגושים לְגַרְגְּרִים.
- `t4.a3` והתפרצויות: התלקחות שמבזיקה בקרני איקס, חלקיקים אנרגטיים, וענן ענק של פְּלַזְמָה: פְּלִיטַת מסה כְּלִילִית.
- `t4.b1` את פעילות השמש מודדים בְּכִתְמֵי שמש: אזורים של שדה מגנטי חזק, שנראים כהים.
- `t4.b1` הַמִּסְפָּר שלהם עוֹלֶה ויורד במחזור של כאחת עשרה שנים.
- `t4.b2` בנובמבר אלפיים עשרים ושש נספרו רק שישים ושבעה כְּתָמִים: המחזור בירידה.
- `t4.b3` בין מינימום לשיא האור הַנִּרְאֶה כמעט אינו מִשְׁתַּנֶּה.
- `t4.c2` את הכיוון נותן כְּלַל יד ימין, למטען חיובי.
- `t4.c2` על מטען שלילי, כמו אלקטרון, הַכּוֹחַ הפוך.
- `t4.c3` כּוֹחַ כזה אינו מאיץ את המטען ואינו בולם אותו.
- `t4.c6` וְאִם המטען נע באלכסון, המעגל נפתח לִסְלִיל סביב קו השדה.
- `t4.c6` כלומר, חלקיק טעון אינו חוֹצֶה קווי שדה בקלות: הוא נע לאורכם.
- `t4.d1` זה הַדִּינָמוֹ.
- `t4.d2` מרחוק הוא דומה לשדה של מגנט מוֹט, דִּיפּוֹל, שֶׁנּוֹטֶה כתשע מעלות מציר הסיבוב.
- `t4.d5` כך מתחילה סערה גֵּאוֹמַגְנֶטִית.
- `t4.d6` הַמַּגְנֶטוֹסְפֵרָה היא מָגֵן, אבל לא קיר.
- `t4.d6` וליד הַקְּטָבִים חלקיקים מחליקים פנימה לאורך קווי השדה, והשמיים זוהרים: הַזּוֹהַר הצפוני.
- `t4.e1` רק מפני ענן הַפְּלַזְמָה יש אזהרה של ממש.
- `t4.e2` שניים: פעילות השמש עוֹלָה ויורדת במחזור של כאחת עשרה שנים, אבל סערות חזקות קורות גם בירידה.
- `t4.e4` אבל חֵלֶק מהחלקיקים אינו מוּסָט החוצה.
- `t5.a1` חלקיק טעון נע בִּסְלִיל סביב קו שדה.
- `t5.a1` ליד הַקְּטָבִים השדה מתחזק, והחלקיק נעצר וחוזר לאחור: זו נקודת מַרְאָה.
- `t5.a3` פְּרוֹטוֹן של עשרה מֶגָה אלקטרון וולט מסתובב מאה ושלושים פעם בשנייה, קופץ הלוך וחזור בפחות משנייה, ומקיף את כדור הארץ בכשלוש דקות.
- `t5.a4` הפנימית: פְּרוֹטוֹנִים, מכאלף עד שֵׁשֶׁת אלפים קילומטר, והיא יציבה.
- `t5.a5` הנמוכים מתחת לַחֲגוֹרָה הפנימית.
- `t5.a5` וְהַגֵּאוֹסְטַצְיוֹנָרִיִּים בַּחֵלֶק החיצוני שלה.
- `t5.b2` בגובה ארבע מאות ועשרים קילומטר: כתשעה עשר אלף נָנוֹ-טֶסְלָה, במקום כעשרים וארבעה אלף ושש מאות.
- `t5.b2` זו הָאָנוֹמַלְיָה הדרום-אטלנטית.
- `t5.b3` לוויין נמוך עובר בה כמה פעמים ביום, לכמה דקות, וְשָׁם הוא סופג את רוב הקרינה שלו.
- `t5.b3` לכן מכשירים רגישים כבויים בַּמַּעֲבָר.
- `t5.b4` הַפְּרוֹטוֹנִים של הַחֲגוֹרָה, ולא מטען שמצטבר על הלוויין.
- `t5.b4` וְהָאָנוֹמַלְיָה מִשְׁתַּנָּה: היא גְּדֵלָה, נסחפת מַעֲרָבָה ומתפצלת לשניים.
- `t5.c1` חלקיקים לכודים בַּחֲגוֹרוֹת.
- `t5.c1` וקרינה קוסמית גָּלַקְטִית, מפיצוצים של כוכבים.
- `t5.c2` הקרינה הַגָּלַקְטִית חלשה דווקא כשהשמש פעילה, וכמעט שום מיגון אינו עוצר אותה.
- `t5.d1` מינון מצטבר: שחיקה לאורך שנים, שנמדדת בְּרָאד.
- `t5.d2` אירוע בודד: חלקיק אחד הופך בִּיט בזיכרון מאפס לאחת.
- `t5.d2` או גרוע מזה, נְעִילָה: זרם גדול שעלול לשרוף את הרכיב.
- `t5.e2` דוגמה: רכיב מסחרי שעומד בעשרת אלפים רָאד יחזיק שָׁם עשרת אלפים חלקי ארבע מאות ושלושים: כעשרים ושלוש שנים.
- `t5.e4` לכן באות עוד שכבות: רכיבים מוקשחים, יְתִירוּת והצבעת רוב, קוד לתיקון שגיאות, הגנה מִנְּעִילָה, ומצב בטוח.
- `t5.e5` במסלולי הניווט ובמסלול הַגֵּאוֹסְטַצְיוֹנָרִי: אין גְּרָר, אבל קרינה וטעינה גבוהות.
- `t5.f2` שניים: בָּאָנוֹמַלְיָה הדרום-אטלנטית השדה חלש, וְהַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר.
- `summary.a1` הָרִיק שבחוץ מָלֵא, וכל נושא בפרק הוסיף לתמונה שִׁכְבָה.
- `summary.a5` משטח כהה מול השמש מגיע למאה ועשרים מעלות, וּבַצֵּל ליותר ממאה מתחת לאפס.
- `summary.a5` ולוויין נמוך עובר בין אור לְצֵל כשש עשרה פעמים ביממה.
- `summary.b1` מֵטֵאוֹרוֹאִידִים, וזבל חללי שנשאר במסלול.
- `summary.b5` השכבה החמישית היא המחיר של הַמָּגֵן הזה: חלקיקים שנלכדו בו יוצרים את חֲגוֹרוֹת וָאן אָלֶן.
- `summary.b5` וּבָאָנוֹמַלְיָה הדרום-אטלנטית, מעל דרום אמריקה, הַחֲגוֹרָה הפנימית יורדת עד כמאתיים קילומטר.
- `summary.c2` והיא מְשַׁנָּה מסלולים של אלפי עֲצָמִים, ולכן קשה יותר לחזות התנגשויות.
- `summary.d1` בְּלִיאוֹ הנמוך, כמו תחנת החלל, שולטים האוויר והחמצן הָאָטוֹמָרִי, והשמש קובעת כמה.
- `summary.d4` וּבְגִ׳יאוֹ אין אוויר והפסולת מְעַטָּה.
- `summary.e1` אחד: הָרִיק איננו רֵיק: אוויר, חוֹם וקור, גַּרְגְּרִים וחלקיקים טעונים.
- `summary.f1` ועכשיו תּוֹרְכֶם.
- `summary.f1` חברה קטנה תשגר באלפיים עשרים ושבע לוויין תצפית למסלול הֶלְיוֹסִינְכְרוֹנִי בגובה חמש מאות וחמישים קילומטר, לחמש שנים.
- `summary.f3` כתבו לחברה דוח סביבה: שלוש הסכנות העיקריות, מִסְפָּר והגנה לכל אחת, ומה יְשַׁנֶּה מחזור השמש במהלך המשימה.
- `summary.f4` גם המצלמה שלו חשופה: הקרינה משאירה בַּגַּלַּאי שלה פיקסלים פגומים.
- `summary.f5` זה הפרק הבא: אופטיקה וחישה אֶלֶקְטְרוֹ-אוֹפְּטִית.

### Words left without niqqud on purpose

`לוויין`, `מסלול`, `שמש`, `אור`, `אוויר`, `קרינה`, `חלקיקים`, `מטען`, `שדה`, `מעלות`, the prefixed `בגובה` (22
times), `מטר`, `קו`, `רוב`, `חם` and `קר`, `שחור`, `מסה`, `דופן`, `זרם`, `ניצוץ`, `מוקשח`, `דוח`, and the number words
have one common reading in their sentences and are written without marks, as in the scripts of chapters 1 to 5. `עם`
(with) appears twice (t1 d3, t2 a2), both times where only `im` fits. They were not heard in a recording here, so listen
for them in the test recording.

Symbols are spoken as words in `say`: X-rays are `קרני איקס`, UV is `אולטרה-סגול` (as in the caption), MeV is `מגה
אלקטרון וולט`, nT is `ננו-טסלה`, rad is `ראד`, kJ is `קילוג׳אול`, LEO, MEO and GEO are `לִיאוֹ`, `מִיאוֹ` and `גִ׳יאוֹ`
(as in chapter 4), e is `אי`, and α, ε and σ are said by name (`אלפא`, `אפסילון`, `סיגמא`). Decimals are read digit by
digit after `נקודה` (`שבע נקודה שבע`).

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script, in both languages, until the takes exist. For Hebrew expect these, and add the
ones that appear:

- Symbols and acronyms said as words: `קרני איקס` as קרני X, `מגה אלקטרון וולט` as MeV, `ננו-טסלה` as ננוטסלה or
  nT, `ראד` as rad, `ליאו` / `מיאו` / `גיאו` as LEO / MEO / GEO, `אי` as e.
- Numbers said in words and written in digits (`ארבעים ושבעה אלף וחמש מאות` as 47,500; `שבע נקודה שבע` as 7.7;
  `אלפיים עשרים ושתיים` as 2022).
- Loanwords with more than one spelling: `תרמוספרה`, `מגנטוספרה`, `מטאורואידים`, `הליוסינכרוני`, `גאוסטציונרי` /
  `גיאוסטציונרי`, `גאומגנטית` / `גיאומגנטית`, `קילוג׳אול` / `קילו ג׳ול`, `קפטון`, `וויפל` / `ויפל`, `קרמן` /
  `קארמן`, `רדיאטור`, `פלזמה` / `פלסמה`; and the hyphens of `דרום-אטלנטית`, `אולטרה-סגול`, `אלקטרו-אופטית`.
  Several of these are cue words (`קרמן`, `האולטרה-סגול`, `המגנטוספרה`, `ובאנומליה`, `הליוסינכרוני`), so add the
  pairs the check reports.

## Doubts and choices for the user

1. **Length.** Every video is under 5:00 in both languages. The English estimates of t3, t4 and t5 (4:47 to 4:50) are
   the closest to the limit; recordings usually come out shorter than the estimate, but if one runs over, the rows to
   shorten first are t3 d5 (the graveyard orbit), t4 d3 (the 290 times weaker field) and t5 e4 (five layers of
   protection could be three).
2. **Takes.** Four takes for the opening and the summary, five for each topic video (six for t5's six sections would
   also work: its D and E are merged into the takes D and E as written), the same grouping in both languages, each a
   run of consecutive rows. The Hebrew takes are 26 to 73 s, the English ones 32 to 80 s (summary D is the longest);
   the Microsoft voice records row by row, so the length of a take only matters for a human or a cloned voice.
3. **Names.** No company or satellite is named in the narration or on screen: the chapter names Starlink (opening, t1,
   t4), the 2009 collision's two satellites and the two satellites of January 1994; the videos say "49 satellites",
   "a working satellite and a dead one", "two communications satellites". ESA (t3 b1) and FAI (t1 b6) are named as in
   the chapter; Kapton, the material of t1 d4, is the chapter's word (a trade name of a polyimide film).
4. **Where the videos follow the chapter against the course book** (the chapter's `callout book` notes): t1 b6, the
   Kármán line is an FAI convention, not the UN's, with 80 km in the United States and no number in law; t2, the
   temperature range depends on the material and the orbit, and its cause is the radiation balance in vacuum, not the
   "thin atmosphere"; t3 a1, meteoroids (not meteorites) at 11 to 72 km/s; t3 a3, 15 km/s is the head-on maximum and
   about 10 the typical hit; t1 c3 and t4 b3, what heats the upper atmosphere is the Sun's UV and X-rays; t4 c2, the
   right-hand rule is for a positive charge and is reversed for an electron; t5 B, the anomaly comes from a weaker
   field (an offset, tilted magnet), its center is over South America today, and the damage there is from protons,
   not from charge building up. The videos never mention the book.
5. **One fix in a done script.** t1 c6 said "hotter than a thousand degrees"; it now says "hundreds of degrees, over a
   thousand under a stormy Sun", as topic 1 itself says after the simulation `t1-thermo` (fact log f9: about 700,
   1,000 and 1,600 K). Two other places in the chapter still say "חם מאלף מעלות" without the condition: the question at
   the end of topic 1 (`content/topic-01.html` line 69) and the first paragraph of topic 2 (`content/topic-02.html`
   line 6).
6. **Numbers that are the chapter's own computation.** t3 d2: "one lap ahead, 169 m" is the simulation's value for a
   lead of 1.5 hours; for an exact lap of 92.8 minutes the rule 3·Δv·t gives 167 m. t5 e2: 23 years is 10,000 / 430,
   where the chapter says "עשרות שנים". The summary's "tenfold and more" (a3) is the summary page's phrase for topic 1's
   7 and 89.
7. **Data month.** The sunspot data end in November 2026 (67), so t4 b2 and the summary say "November 2026" and "now
   declining"; the meta outline of t4 says "עד דצמבר 2026" and "שלושים שנה" (the data start in 1985).
8. **Meta minutes.** `data/00-meta.json` plans 4 minutes for the opening and t1, 5 for t2 to t4 and the summary, and 6
   for t5. The videos are 2:31 to 4:50; the numbers there can be updated when the videos are drawn (the meta file was
   not changed here).
9. **The chapter summary gives the product's inputs, not its answer.** The narration says 2027, 550 km,
   sun-synchronous, five years, commercial parts, a 2 mm wall; 97.6 degrees is on the product card only. The sample
   answer's numbers (7 of 15 laps in the anomaly, about 4 % of the time, about 1,900 rad a year behind 2 mm, about 330
   behind 5 mm, a solar minimum around 2030) are left for the learner. Row f4 adds topic 5's sentence on bad pixels in
   the camera's detector, as the bridge to chapter 8 (its name and question from `plan/course-design.md`).
10. **Files not changed here:** `tools/video/videos.json` (every chapter 7 poster still at `s1`/0.9; `POSTER_ROW` in
    each docs module gives the intended poster) and `data/00-meta.json`.
11. **Form of address.** The chapter text speaks to one reader; the videos speak in the plural (תדעו, כתבו, תורכם), as
    the videos of chapters 1 to 5 do.
12. **The Hebrew voice** is not chosen (`VOICE["he"]` is "TBD (recorded later)"); the pronunciation list and the test
    text above are for that day.

## English version

Both languages were written together, row by row: every narrated row has `en` next to `he`, and `cues.en` holds the
same number of cue words as `cues.he`, in the same order. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. The
English is recorded first (Microsoft neural voice en-US-AndrewNeural, through Edge read-aloud) over Hebrew captions.

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | Hebrew words | English estimate | Hebrew estimate | Ratio (time) | Ratio (words) |
|---|---|---|---|---|---|---|
| `ch07_opening` | 390 | 280 | 3:01 | 2:31 | 1.20 | 1.39 |
| `ch07_t1` | 629 | 491 | 4:45 | 4:15 | 1.12 | 1.28 |
| `ch07_t2` | 628 | 508 | 4:44 | 4:23 | 1.08 | 1.24 |
| `ch07_t3` | 639 | 510 | 4:47 | 4:22 | 1.09 | 1.25 |
| `ch07_t4` | 641 | 525 | 4:49 | 4:30 | 1.07 | 1.22 |
| `ch07_t5` | 645 | 496 | 4:50 | 4:16 | 1.13 | 1.30 |
| `ch07_summary` | 615 | 450 | 4:39 | 3:56 | 1.18 | 1.37 |

The English is 1.22 to 1.39 times the Hebrew in words and 1.07 to 1.20 times in estimated time. No row and no fact of
the Hebrew is missing from the English.

### Titles and fixed phrases

| Hebrew | English |
|---|---|
| סרטון פתיחה: מה מחכה ללוויין שם למעלה? | Chapter opening: what waits for a satellite up there? |
| סיכום נושא 1: גבול החלל והאטמוספרה השיורית | Topic 1 summary: the edge of space and the residual atmosphere |
| סיכום נושא 2: ריק וטמפרטורות | Topic 2 summary: vacuum and temperatures |
| סיכום נושא 3: מיקרומטאורואידים וזבל חללי | Topic 3 summary: micrometeoroids and space debris |
| סיכום נושא 4: השמש והשדה המגנטי של כדור הארץ | Topic 4 summary: the Sun and the Earth's magnetic field |
| סיכום נושא 5: קרינה בחלל והשפעתה על לוויינים | Topic 5 summary: radiation in space and its effect on satellites |
| סיכום הפרק: הריק איננו ריק | Chapter summary: the vacuum is not empty |
| סיכום הנושא הראשון (השני, ...): | Topic one (two, ...) in short: |
| שלושה דברים לקחת מהנושא. אחד: ... שניים: ... שלושה: ... | Three things to take away. One: ... Two: ... Three: ... |
| בנושא הבא: ... | Next topic: ... |
| כל הפרק השביעי בתמונה אחת | All of chapter seven in one picture |
| ועכשיו תורכם. | Now it's your turn. |
| זה הפרק הבא: אופטיקה וחישה אלקטרו-אופטית. | That's the next chapter: optics and electro-optical sensing. |

The five questions (opening c2 to c6; each is also the first row of its topic video):

| # | Hebrew (opening) | English (opening) | In the topic video (`s1`) |
|---|---|---|---|
| 1 | הראשון: היכן מתחיל החלל, ומה נשאר שם מהאוויר? | First: where does space begin, and what's left of the air up there? | Topic one in short: where does space begin, and what is left of the air up there? |
| 2 | השני: למה לוויין חם בצד אחד וקר בצד אחר? | Second: why is a satellite hot on one side and cold on the other? | Topic two in short: why is a satellite hot on one side and cold on the other? |
| 3 | השלישי: מה עוד נע שם, וכמה זה מסוכן? | Third: what else is moving up there, and how dangerous is it? | Topic three in short: what else is moving up there, and how dangerous is it? |
| 4 | הרביעי: מי שולח את החלקיקים הטעונים, ומה עומד בדרכם? | Fourth: who sends the charged particles, and what stands in their way? | Topic four in short: who sends the particles, and what stands in their way? |
| 5 | והחמישי: איפה הקרינה מסוכנת, ומה היא עושה ללוויין? | And fifth: where is radiation dangerous, and what does it do to a satellite? | Topic five in short: where is radiation dangerous, and what does it do to a satellite? |

### Key terms, as the narration says them

On-screen English labels should use the same words.

| Hebrew | English in the narration | Note |
|---|---|---|
| סביבת החלל | the space environment | opening b3 |
| האטמוספרה השיורית, תרמוספרה | the residual atmosphere; the thermosphere | the chapter's term; English texts often say "upper atmosphere" |
| קו קרמן | the Kármán line | FAI, 100 km; United States, 80 km |
| גובה הסקאלה | scale height | t1 a5 |
| גרר | drag |  |
| חמצן אטומרי | atomic oxygen | the chapter also says חמצן אטומי |
| החזית | the ram side | the face toward the motion |
| הולכה, הסעה, קרינה | conduction, convection, radiation |  |
| קבוע השמש | the solar constant | 1,361 W/m² |
| בליעה (אלפא), פליטה (אפסילון) | absorptivity, alpha; emissivity, epsilon | "absorption" and "emission" in b3 and b8 |
| שמיכה תרמית | thermal blanket |  |
| ריתוך קר | cold welding |  |
| מטאורואידים | meteoroids |  |
| זבל חללי, פסולת חלל | space debris | "debris" alone after the first time |
| רסיסים | fragments |  |
| מגן וויפל | Whipple shield |  |
| צמצום פסולת | debris mitigation |  |
| מסלול קבורה | graveyard orbit |  |
| תסמונת קסלר | the Kessler syndrome |  |
| התלקחות, פליטת מסה כלילית | flare; coronal mass ejection |  |
| רוח השמש | the solar wind |  |
| כתמי שמש, מחזור השמש | sunspots; the solar cycle |  |
| מזג האוויר בחלל | space weather |  |
| כלל יד ימין | the right-hand rule |  |
| סליל | helix |  |
| דיפול, דינמו | dipole; dynamo |  |
| מגנטוספרה, סערה גאומגנטית | magnetosphere; geomagnetic storm |  |
| הזוהר הצפוני | the aurora |  |
| נקודת מראה | mirror point |  |
| חגורות ואן אלן | the Van Allen belts |  |
| האנומליה הדרום-אטלנטית | the South Atlantic Anomaly |  |
| קרינה קוסמית גלקטית | galactic cosmic rays |  |
| מינון מצטבר | total dose | measured in rad |
| אירוע בודד, נעילה | a single event; latch-up |  |
| טעינה | charging |  |
| רכיב מוקשח | a hardened part |  |
| יתירות והצבעת רוב | redundancy with majority voting |  |
| קוד לתיקון שגיאות | error-correcting code |  |
| מצב בטוח | safe mode |  |
| מסלול ההעברה | the transfer orbit | t5 e2 (GTO on the dose graph) |
| לווייני הניווט, מסלולי הניווט | navigation satellites; navigation orbits | MEO, 20,200 km |
| מסלול הליוסינכרוני | a sun-synchronous orbit |  |

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers in digits and symbols: 7.7, 1,361, 47,500, 20,200, 2022, 1994, "km", "%", "MeV".
- Hyphens: "sun-synchronous" / "sun synchronous", "head-on", "error-correcting", "latch-up" / "latchup",
  "right-hand", "nanotesla" / "nano-tesla", "ten-MeV", and the compound numbers ("ninety-seven", "sixty-three").
  Several of these are cue words (t1 a3, b5; t3 a1; t4 c2; t5 d2, e4; summary f1), so add the pairs the check reports.
- Names and rare words: Kármán (Karman, Carmen), Kessler, Whipple, Van Allen, Kapton, meteoroids, magnetosphere,
  thermosphere, epsilon, sigma.

### Doubts for the English

1. **"Ram side"** for החזית is the field's term; a label that says "front" would not match the narration.
2. **"Residual atmosphere"** is the chapter's term; the narration pairs it with "thermosphere" once (t1 c1).
3. **"Total dose", "single event", "latch-up", "charging"** are the standard names of the three kinds of damage; the
   on-screen cards use the same words.
4. **How the voice reads "Kármán", "MeV" and "Kapton".** They are written for the voice; if one comes out wrong,
   respell it in `en` only ("Kármán" is a cue word in t1 b1 and the summary's a2).
5. **Length.** The English takes reach 80 s (summary D) and 76 s (t2 B); they are fine for the Microsoft voice, which
   is recorded row by row.


# Chapter 5 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/05-perturbations-and-maneuvers` (הפרעות מסלול ותמרונים). Eight videos, each in two
versions on the same pictures: English narration (recorded first, Microsoft neural voice en-US-AndrewNeural) and Hebrew
narration (recorded later; the voice is not chosen yet). Captions are Hebrew in both versions; the words on screen
follow the version's language. Written 2026-12-09. Nothing is drawn or recorded yet.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch05_opening` | `tools/video/ch05_opening_script.py` | `tools/video/docs/ch05_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch05_t1` | `tools/video/ch05_t1_script.py` | `tools/video/docs/ch05_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch05_t2` | `tools/video/ch05_t2_script.py` | `tools/video/docs/ch05_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch05_t3` | `tools/video/ch05_t3_script.py` | `tools/video/docs/ch05_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch05_t4` | `tools/video/ch05_t4_script.py` | `tools/video/docs/ch05_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch05_t5` | `tools/video/ch05_t5_script.py` | `tools/video/docs/ch05_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch05_t6` | `tools/video/ch05_t6_script.py` | `tools/video/docs/ch05_t6.py` | `videos/t6/timeline.en.json`, `videos/t6/timeline.he.json` |
| `ch05_summary` | `tools/video/ch05_summary_script.py` | `tools/video/docs/ch05_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log (every number with its source
or computation) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still points every
chapter 5 poster at `s1`/0.9 and should be updated when the video is drawn. The chapter's own fact log is
`plan/01-sources.md` (ids f1 to f50); the docs modules cite it as "fact log f..".

## At a glance

| Video | Rows (narrated) | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|
| `ch05_opening` פתיחת הפרק: למה מסלול לא נשאר במקומו? | 33 (27) | 2,072 / 2,206 | 3:52 / 3:19 | A 35, B 40, C 34, D 48, E1 39, E2 31 | A 34, B 34, C 33, D 41, E1 28, E2 25 | `c4` at 0.9 |
| `ch05_t1` סיכום נושא 1: פחיסות כדור הארץ ופרצסיה של קו הצמתים | 34 (28) | 2,397 / 2,587 | 4:00 / 3:48 | A 46, B 44, C 41, D1 38, D2 27, E 41 | A 42, B 44, C 38, D1 35, D2 27, E 39 | `c5` at 0.95 |
| `ch05_t2` סיכום נושא 2: סיבוב קו האפסידים והפרעות כבידה נוספות | 32 (26) | 2,471 / 2,795 | 4:09 / 3:50 | A 51, B 48, C1 20, C2 36, D 48, E 43 | A 46, B 43, C1 20, C2 32, D 45, E 39 | `d3` at 0.95 |
| `ch05_t3` סיכום נושא 3: גרר אטמוספרי ודעיכת מסלול | 32 (26) | 2,313 / 2,490 | 4:04 / 3:35 | A 51, B 49, C 37, D1 30, D2 27, E 47 | A 47, B 45, C 30, D1 27, D2 21, E 41 | `d3` at 0.95 |
| `ch05_t4` סיכום נושא 4: תמרונים | 31 (25) | 2,523 / 2,736 | 4:18 / 3:48 | A 53, B1 29, B2 30, C 49, D 45, E 47 | A 43, B1 28, B2 31, C 43, D 40, E 38 | `b5` at 0.9 |
| `ch05_t5` סיכום נושא 5: תחזוקת מסלול וסילוק בסוף החיים | 30 (24) | 2,394 / 2,567 | 4:14 / 3:40 | A 53, B 46, C 39, D1 32, D2 32, E 48 | A 47, B 39, C 34, D1 28, D2 27, E 41 | `a3` at 0.6 |
| `ch05_t6` סיכום נושא 6: שימושים בהפרעות מסלול | 29 (23) | 2,544 / 2,805 | 4:16 / 3:49 | A1 37, A2 33, B 42, C 44, D 52, E 45 | A1 31, A2 30, B 41, C 43, D 42, E 37 | `a4` at 0.95 |
| `ch05_summary` סיכום הפרק: מסלול הוא דבר שמתחזקים | 30 (23) | 2,179 / 2,399 | 4:07 / 3:24 | A 38, B 44, C 42, D 43, E 43, F 32 | A 33, B 36, C 35, D 35, E 34, F 26 | `e2` at 0.9 |

The length rule (2,000 to 2,600 characters of Hebrew `say`) is met by all eight: 2,072 to 2,544 characters without niqqud,
the count that measures duration (the vocalization marks add characters, not time). The estimates are the ones
`build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and
silent beats): 3:52 to 4:18 in English and 3:19 to 3:50 in Hebrew. The two chapter 1 videos that were
checked came out about 9 % shorter than their estimate when recorded (the measurements are in chapter 4's plan).

## The chapter's visual language

One idea carries the chapter: **the orbit as planned against the orbit as it really is**. The planned orbit is a thin
dashed line (or the clean closed ellipse of the model); the real one is solid and leaves it. Every perturbation is drawn
the same way in all eight videos: a small arrow on the satellite, in the perturbation's colour, beside the long arrow
of gravity. Where a picture cannot be to scale (the belt, the flattening, the ellipse of the frozen orbit, the gap
between two rings) it carries the tag 'exaggerated' / 'מוגזם' or 'not to scale' / 'לא בקנה מידה'.

Colours, by token name (core.js `C`), the same in all eight videos:

| Meaning | Token |
|---|---|
| The orbit as planned, the model, a satellite's own orbit, gravity's main pull; "before" in a comparison; a second curve or force in a comparison (the push of J3 in t6) | `C.a` (blue) |
| The oblateness: the belt, its sideways pull, the plane and the ellipse it turns, the capital-omega readouts; in t6 and the summary also "what the oblateness does for free" | `C.b` (orange) |
| A burn and what it buys: forward arrows, the orbit after a burn, the delta-v side of the velocity triangle, "cheap", "kept", status lights | `C.c` (green) |
| Drag and loss: the air, a sinking line, the perigee dot, a braking arrow, the price, "expensive", what is struck through | `C.d` (pink) |
| The Moon, and the tilt the Moon and the Sun give a high orbit | `C.e` (violet) |
| The Sun, sunlight and radiation pressure | `C.flare` |
| The satellite or the number to look at now, a result, the direction to the Sun as a ray | `C.star` / `C.you` (gold) |
| Footnotes, sources, "as of December 2026", the gloss that names the course book | `C.muted` |
| Land and the Earth's disc | `C.panel` fill with a `C.muted` edge |

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). Every caption is under 140
characters, so no caption wraps to three lines. The captions are Hebrew in both versions.

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js):
the scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as
`'English' / 'עברית'`: the first is the string drawn in the English version (and the `DICT` key), the second its
Hebrew value. Symbols and units inside formulas (ΔΩ, Δω, Δv, J2, J3, a, e, i, m/s, km) and the names GPS, GEO, IADC,
FCC and ESA stay in Latin letters in both versions, as in the chapter; outside a formula the unit is a word
('m/s' / 'מטר בשנייה', 'km' / 'ק״מ'). A number with a sign or a unit is written per language (for example
'−5° a day' / '5°− ליום').

Mirroring. Diagrams are not mirrored: the Earth and its orbits (north up, the Earth turning eastward, direct orbits
counter-clockwise seen from the north), maps (east on the right), graphs (time, altitude, angle and burn size grow to
the right or upward), the view from above the north pole (east is counter-clockwise). Everything that follows reading
order is mirrored with `X()` in the Hebrew version: title cards, chips and readouts beside a picture, lists, tables,
panels side by side, the takeaways, the next-topic card, the life line of the summary. "In reading order" in the notes
means from the side where a line starts (left in English, right in Hebrew); "the reading-order end" is the other side.

Numbers on screen are the exact ones of the chapter even where the narration rounds ("about five degrees a day" is
said while 4.95° is shown; "a little under one degree a day" while 0.9856° is shown).

Recurring pictures, so that a viewer recognises them from video to video:

- the globe with an orbit ring that turns about the Earth's axis (opening c2, t1, t4 C, t6 D, summary b1);
- the Earth with its belt (opening b3, t1 B and C, t2 a2, t6 a1 and a6, summary a2 and b1);
- the three small perturbation arrows on a satellite: sideways `C.b`, backward `C.d`, outward `C.e` (t1 a4, t5 a1 and
  e4, t6 e4);
- the station's sinking altitude line, which becomes the sawtooth (opening c1, t3 a1 and e4, t5 A, summary c3);
- the face-on ellipse turning inside its plane (t1 e4, t2 A, summary b2);
- the lifetime graph (t3 D, t5 d3);
- the price tag 'Δv' and the price ladder (t4 a4 and D, t6 d1 and d3, summary c1);
- the fuel gauge and the budget bar (t4 e4, t5 C, t5 e4, summary c3 and D);
- the view from above the north pole with the plane line (t5 d5, t6 A, B and D, summary d1);
- the timetable of rates with clock glyphs, which closes t5 and opens t6.

## The shared kit: `tools/video/ch05_kit.js`

Loaded after `core.js`, `ch01_kit.js` and `ch04_kit.js`. The videos are pure functions of time, so the kit must carry
its own physics: copy the pure functions of the chapter's `sims/00-shared.js` (`window.CH05`; they have no DOM in
them) instead of loading the page's simulations. The constants and the Kepler helpers they lean on (`window.ApolloKit`
on the pages) are already in the kit of chapter 4 as `K4`.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `card`,
  `kicker`, `checkMark`, `crossMark`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle(t, t0, t1, kick, title, sub)`, `takeaways(t, t0, t1, items, starts)`,
  `nextUp(t, t0, kick, title, y)`, `readout`, `numChip`, `angleArc`, `formula` / `formulaCard`, `arrowP`, `fitLines`.
- `ch04_kit.js`: the math `K4` (`period`, `vcirc`, `vis`, `kepler`, `ellPoint`, `ring3`, `nodeRate`, `apsRate`,
  `ssoInc`, the constants) and the pictures `globe`, `worldMap`, `altRuler`, `poleView`, `geoBelt`, `orbitFace`,
  `planeView`, `critGraph`, `yearView`, `rateGraph`, `sunScene`, `frozenGraph`, and the glyphs `sunDisc`, `moonIcon`,
  `dishIcon`, `lockIcon`, `clockChip`, `calendarStrip`, `motorIcon`, `rocketIcon`, `batteryIcon`, `qMark`,
  `countTo`, `lensInset`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| physics `K5` | `rho(h, f)` (air density by altitude and solar activity, with the levels `F_LOW`, `F_MID`, `F_HIGH`), `dragForce`, `decayRate`, `life`, `decayPath`, `hohmann(r1, r2)`, `planeDv(v, deg)`, `propFrac(dv, isp)`, `perigeeDv(h, hp)`, `bulgePull(r, lat)`, `integrate` and `nodeState` (laps around an Earth with exaggerated oblateness), `revsPerNodalDay`, `lockAlt`, `frozenE`, and the constants `J3`, `GEO_DI`, `GEO_ACC`, `GEO_STABLE`, `P_SUN`, `CD` | `sims/00-shared.js`, `window.CH05` (`H.*`) |
| `orbit3d(globe, inc, node, opts)` | an orbit ring on the chapter 4 `globe`: the far half dimmed, the node dot on the equator, the plane as a faint disc; with `rate` the ring turns about the Earth's axis and the node slides along the equator | `sims/topic-01.js`, `Campus.sim('t1-kick')`: `compute()`, `draw()`; `K4.ring3`, `K4.nodeRate` |
| `beltEarth(cx, cy, R, opts)` | the flattened Earth (exaggerated) that becomes a sphere plus a belt; at a chosen latitude the pull toward the centre and the small sideways pull toward the equatorial plane | `sims/topic-01.js`, `Campus.sim('t1-belt')`: `geo()`; `K5.bulgePull` |
| `spinTop(x, y, s, t)` | a spinning top pushed sideways: it does not fall, its axis turns (the analogy of t1 c2) | new |
| `nodeRateGraph(x, y, w, h, opts)` | degrees a day the plane turns, against altitude for one inclination (dots for the station and for GPS) and against inclination (zero at 90°, the sign flips beyond) | `sims/topic-01.js`, `Campus.sim('t1-rate')`: `box()`, `curveAlt()`, `draw()`; `K4.nodeRate` |
| `rosette(cx, cy, k, laps, opts)` | the orbit plane face-on: several laps around an oblate Earth, the perigee dot landing a little further each lap, the line of apsides sweeping | `sims/topic-02.js`, `Campus.sim('t2-rosette')`: `compute()`, `draw()`; on top of the chapter 4 `planeView` |
| the bracket graph | (4 − 5·sin² i) against inclination with its two zeros, and the cosine curve of the plane over it: use the chapter 4 `critGraph` | `sims/topic-02.js`, `Campus.sim('t2-rates')`: `box()`, `setInc()`, `pt()`; `K4.apsRate` |
| `whoGraph(x, y, w, h, opts)` | who dominates at which altitude: the perturbing accelerations (oblateness, Moon, Sun, radiation pressure, drag) against altitude, both axes logarithmic, with a sliding marker | `sims/topic-02.js`: `accels(h)`, `Campus.sim('t2-who')`: `box()`, `draw()` |
| `sweepTube(x, y, len, t)` | the tube of thin air a satellite sweeps in one second, with the molecules it hits | new (t3 a2) |
| `densityGraph(x, y, w, h, f)` | air density (log axis) against altitude, 150 to 1,000 km, for a chosen solar activity, with the band from a quiet Sun to a stormy one | `sims/topic-03.js`, `Campus.sim('t3-density')`: `box()`, `curveAlt()`; `K5.rho` |
| `decayView(cx, cy, k, hp, ha, t)` | an elliptical orbit decaying: a drag flash at perigee on every lap, the apogee coming down, the orbit closing into a circle, with the two lines 'apogee' and 'perigee' against time | `sims/topic-03.js`, `Campus.sim('t3-decay')`: `path()`, `at()`, `lay()`, `graph()`; `K5.decayPath` |
| `lifeGraph(x, y, w, h, opts)` | lifetime in orbit (log axis) against altitude, the band the Sun makes, and optional dashed lines at 25 and at 5 years | `sims/topic-03.js`, `Campus.sim('t3-life')`: `box()`, `draw()`; `K5.life` |
| `fuelGraph(x, y, w, h, isp)` | the share of the mass that is fuel against delta-v (the rocket equation), with a moving dot | `sims/topic-04.js`, `Campus.sim('t4-fuel')`: `box()`, `bar()`, `setDv()`; `K5.propFrac` |
| `transferView(cx, cy, k, h1, h2, t)` | two circular orbits to scale, the half ellipse between them, the two forward burns, the satellite moving at its true rate; also what happens with one burn only | `sims/topic-04.js`, `Campus.sim('t4-hohmann')`: `geo()`, `draw()`; `K5.hohmann` |
| `velTriangle(x, y, s, v, deg)` | the triangle of velocities of a plane change: 'before', 'after', and the third side, the burn | `sims/topic-04.js`, `Campus.sim('t4-plane')`: `geo()`; `K5.planeDv` |
| `priceLadder(x, y, w, rungs, lit)` | maneuvers as rungs, each with its delta-v and the share of the mass it burns; also used as two or three price bars side by side | new; the numbers of the table in `content/topic-04.html` |
| `sawtooth(x, y, w, h, alt, f, t)` | altitude against the days of one year: sinking by drag, a step up at each reboost, the yearly total; steeper teeth for an active Sun | `sims/topic-05.js`, `Campus.sim('t5-reboost')`; `K5.decayRate` |
| `geoBox(x, y, w, h, t, keep)` | the sky seen from the ground: the box of ±0.1°, the satellite's daily north-south swing growing week by week, the drift along the ring toward a stable point; with `keep` the burns that hold it | `sims/topic-05.js`, `Campus.sim('t5-box')`: `lonWord()`, `ewAcc()`; `K5.GEO_DI`, `K5.GEO_ACC`, `K5.GEO_STABLE` |
| `budgetBar(x, y, w, slices, t)` | the delta-v budget as a bar with labelled slices that empty one by one | new |
| `disposalView(cx, cy, k, alt, dv, t)` | one braking burn that lowers only the far side of the orbit into the air, the decay that follows, and the graph of years left in orbit against the size of the burn | `sims/topic-05.js`: `hpFor()`, `stay()`, `Campus.sim('t5-disposal')`: `curve()`, `box()`, `now()`, `geo()`; `K5.perigeeDv`, `K5.decayPath` |
| `ssoView(cx, cy, R, inc, month)` | the Earth from above the north pole with the orbit plane as a line and the direction to the Sun as a ray, and beside it the local time of the crossing against the months of a year | `sims/topic-06.js`, `Campus.sim('t6-sso')`: `box()`, `ltAt()`; `K4.nodeRate`, `K4.SUN_RATE`; the look of the chapter 4 `yearView` |
| `lockLadder(x, y, w, inc)` | two ladders of lock altitudes, on a perfect sphere and on the real Earth at the chosen inclination, joined by slanted lines | `sims/topic-06.js`: `gcd()`, `Campus.sim('t6-lock')`: `list()`; `K5.revsPerNodalDay`, `K5.lockAlt` |
| `frozenPushes(cx, cy, k, e)` | the orbit from the side with the perigee at the top (much exaggerated) and the two pushes on it, backward and forward, as arrows and as bars in degrees a day | `sims/topic-06.js`, `Campus.sim('t6-frozen')`: `rates()`, `bars()`, `draw()`; `K5.frozenE`, `K4.apsRate` |
| `planeFan(view, alts, inc, t)` | on the pole view, the node lines of satellites at one inclination and different altitudes, opening like a fan as the days run | new; `K4.nodeRate`; the table of `content/topic-06.html` |
| `fightUseTable(rows, lit)` | the table of the whole chapter: perturbation, what it changes, fight or use; lighting row by row | new; the table "the full picture" of `content/topic-06.html` |
| `lifeLine(x0, x1, y, stations, t)` | the life of one satellite as a line with year ticks: pictures above it (what works for free), burn ticks below it (what is paid for), a fuel bar at the frame edge | new (summary D and E) |
| `questionList(items, lit)` | a numbered list that lights line by line, each line with a small glyph (the six questions of the opening; the slots of the life plan) | new |
| `fuelGauge`, `priceTag`, `burnFlash`, `stopwatch`, `tankCutaway`, `timetable` | small glyphs used in several videos | new |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages).
«...» is the Hebrew caption (shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say`
text of the module. Rows `S0`, `T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch05_opening` · פתיחת הפרק: למה מסלול לא נשאר במקומו?

33 rows (27 narrated), 2,072 characters of `say` without niqqud; about 3:52 in English and 3:19 in Hebrew. 35 vocalized words. Poster: row `c4` at 0.9 (the three examples side by side (the station sinking 2 km a month, its plane turning 5° a day, the geostationary satellite burning fuel) under the question "Who moves the orbits?").

Takes (the same in both languages): A: s1, a1, a2, a3; B: b1, b2, b3, b4; C: c1, c2, c3, c4; D: d1, d2, d3, d4, d5, d6, d7, d8; E1: e1, e2, e3, e4; E2: e5, e6, e7.

Outline in `data/00-meta.json`: The meta outline starts from the three examples. The video starts one step earlier, with the story the chapter page itself opens with (the 38 satellites lost in February 2022), because it shows an orbit failing with nothing broken; the three examples then come as "and it happens to everyone, all the time". Suggested outline: "49 לוויינים שוגרו ב-2022, ו-38 מהם נשרפו בתוך ימים בלי שדבר התקלקל. מסלול אינו מסילה: תחנת החלל מאבדת שני קילומטרים בחודש, המישור שלה מסתובב חמש מעלות ביום, ולוויין תקשורת שורף דלק רק כדי לעמוד במקום. שש השאלות של הפרק."

**S · Title**

- `S0` (silent, 1.2 s). Dark frame. The Earth's limb rises along the bottom of the frame (a wide arc, C.panel fill, thin C.muted atmosphere line). Kicker in reading order: 'Chapter 5 · Perturbations and maneuvers' / 'פרק 5 · הפרעות מסלול ותמרונים'.

**A · The hook: 38 satellites lost with nothing broken**

- `s1` (hold 0.3 s) «בפברואר 2022 שוגרו 49 לוויינים למסלול נמוך מאוד, כ-210 ק״מ מעל הקרקע.»
  - EN: "In February twenty twenty-two, forty-nine satellites were launched to a very low orbit, about two hundred ten kilometers up."
  - Date chip 'February 2022' / 'פברואר 2022'. **@ארבעים / forty-nine:** a train of 49 small satellite dots (C.a) slides in along a line above the limb, in reading order; counter '49'. **@כמאתיים / two:** an upright altitude scale at the reading-order start with ticks 0, 210 and 420 km (the 420 tick labelled with a tiny station glyph, C.muted); a dashed line at 210 km through the train; readout('Altitude' / 'גובה', '210 km' / '210 ק״מ').
- `a1` «יום אחרי השיגור פגעה בכדור הארץ סערה מהשמש. האוויר הדליל שבגובה הזה התחמם והתנפח.»
  - EN: "A day later, a storm from the Sun hit the Earth. The thin air up there heated and swelled."
  - Chip 'One day later' / 'יום אחרי'. **@סערה / storm:** a Sun disc (ch04 kit: sunDisc) at the upper corner on the reading-order end flares; a C.flare front sweeps across the frame to the limb. **@התחמם / heated:** the thin air above the limb (a faint C.d gradient band, densest at the ground, tag 'not to scale' / 'לא בקנה מידה') brightens and its upper edge rises past the 210 km line.
- `a2` «ההתנגדות שהלוויינים הרגישו קפצה בעשרות אחוזים. 38 מהם לא הצליחו לטפס משם, ונשרפו באטמוספרה בתוך ימים.»
  - EN: "The drag on the satellites jumped by tens of percent. Thirty-eight couldn't climb out, and burned up in the atmosphere within days."
  - **@קפצה / jumped:** a gauge 'Drag' / 'גרר' beside the train: its bar jumps by half (label 'tens of percent' / 'עשרות אחוזים'); a short C.d arrow against the motion on every dot. **@שלושים / Thirty-eight:** 38 of the 49 dots turn C.d and start to sink below the dashed line; 11 stay C.a and climb slowly; counter '38 / 49'. **@ונשרפו / burned:** the 38 dive into the band and end as short bright trails.
- `a3` (hold 0.8 s) «אף אחד לא ירה עליהם, ושום דבר לא התקלקל בהם. המסלול שלהם פשוט לא נשאר כמו שתכננו אותו.»
  - EN: "Nobody shot at them, and nothing on board broke. Their orbit just didn't stay as planned."
  - **@ירה / shot:** a crosshair glyph appears and is struck through. **@התקלקל / broke:** a wrench glyph appears and is struck through. **@המסלול / orbit:** the dashed line at 210 km is labelled 'the planned orbit' / 'המסלול המתוכנן'; under it the real path of the lost satellites is redrawn as one C.d curve sagging away from it and ending at the band.

**B · An orbit is not a rail**

- `T1` (silent, 0.6 s). Cross-fade to the Earth (ch04 kit: globe, R = 120 px at the frame's centre, tilted 20°) with one inclined ellipse.
- `b1` «עד עכשיו ציירנו מסלול כמו מסילה: שישה מספרים, אליפסה אחת, ולוויין שחוזר עליה לנצח.»
  - EN: "So far we've drawn an orbit as a rail: six numbers, one ellipse, and a satellite that repeats it forever."
  - **@מסילה / rail:** the ellipse is drawn as a rail: a double line with sleepers (C.b). **@מספרים / six:** six small chips tick in at the reading-order end: a, e, i, Ω, ω, ν ('six numbers' / 'שישה מספרים'). **@אליפסה / ellipse:** the ellipse glows once. **@שחוזר / repeats:** a satellite laps on exactly the same line again and again; lap counter 1, 2, 3.
- `b2` «זה נכון רק אם כדור הארץ הוא כדור מושלם, אם אין סביבו טיפת אוויר, ואם אין בשמיים שמש וירח.»
  - EN: "That holds only if the Earth is a perfect sphere, with not a wisp of air around it, and no Sun or Moon in the sky."
  - Three cards in reading order under the picture, one per cue, each with a glyph: **@מושלם / sphere:** a perfect circle, 'a perfect sphere' / 'כדור מושלם'; **@אוויר / air:** an empty box, 'no air' / 'אין אוויר'; **@שמש / Sun:** an empty sky, 'no Sun, no Moon' / 'בלי שמש וירח'.
- `b3` «במציאות שום דבר מזה לא מתקיים. כדור הארץ פחוס, האטמוספרה מגיעה הרבה יותר גבוה ממה שנדמה, והירח והשמש מושכים גם הם.»
  - EN: "In reality none of that holds. The Earth is flattened, the atmosphere reaches far higher than it seems, and the Moon and the Sun pull too."
  - Each card flips at its cue. **@פחוס / flattened:** the circle flattens into an ellipse with a belt around its equator (C.b; tag 'exaggerated' / 'מוגזם'). **@האטמוספרה / atmosphere:** the box fills with a gradient that thins upward but reaches past a small orbit line (C.d). **@והירח / Moon:** the sky gets a Moon icon (ch04 kit: moonIcon) and a Sun disc, each with a pull arrow toward a satellite dot (C.e and C.flare).
- `b4` (hold 0.5 s) «כל אחד מהם משנה את המסלול קצת, כל הזמן. וקצת, כל הזמן, מצטבר.»
  - EN: "Each one changes the orbit a little, all the time. And a little, all the time, adds up."
  - Back on the globe: the sleepers fade and the rail becomes a thin line. **@קצת / little:** each new lap is drawn slightly beside the last one (the plane turned 2° a lap, exaggerated; a trail of six fading laps); chip 'a little' / 'קצת'. **@מצטבר / adds:** an accumulator bar under the picture grows one notch per lap, label 'adds up' / 'מצטבר'.

**C · Three examples and the question**

- `T2` (silent, 0.6 s). The globe shrinks into the middle card; three card frames (360 x 300) appear in reading order.
- `c1` «הנה שלוש דוגמאות. תחנת החלל, 420 ק״מ מעלינו, מאבדת כ-70 מטר של גובה בכל יום: שני קילומטרים בחודש.»
  - EN: "Three examples. The space station, four hundred twenty kilometers up, loses about seventy meters of altitude a day: two kilometers a month."
  - First card, title 'The space station' / 'תחנת החלל'. **@מאבדת / loses:** a small graph of altitude against days: a line sinking steadily from 420 km (C.d), a station glyph riding it; readout '−70 m a day' / '70 מ׳ ביום'. **@שני / two:** a bracket over 30 days: '2 km a month' / '2 ק״מ בחודש'.
- `c2` «וזה לא הכול: מישור המסלול שלה מסתובב כ-5° בכל יום, ומשלים סיבוב שלם ב-73 ימים.»
  - EN: "And that's not all: its orbit plane turns about five degrees a day, a full turn in seventy-three days."
  - Second card: the globe with the station's orbit ring (kit: orbit3d, i = 51.6°, C.b) and the Earth's axis. **@כחמש / five:** the ring swings westward around the axis, day counter running (sped up: one day every 0.1 s); readout '5° a day' / '5° ביום'; a faint trail of earlier positions. **@שלם / full:** the ring comes back to where it started; the counter stops at '73 days' / '73 ימים'.
- `c3` «ולוויין תקשורת גאוסטציונרי, זה שהצלחת על הגג פונה אליו, שורף דלק בכל שנה רק כדי להישאר במקום.»
  - EN: "And a geostationary communications satellite, the one your rooftop dish points at, burns fuel every year just to stay in place."
  - Third card: a geostationary satellite (C.b) above the equator's line, small box drawn around it. **@שהצלחת / dish:** a rooftop dish (ch04 kit: dishIcon) with its fixed sight line to the satellite. **@דלק / fuel:** a fuel gauge on the satellite drops one notch per year tick (five ticks), with a tiny thruster puff each time; chip 'just to stay in place' / 'רק כדי להישאר במקום'.
- `c4` (hold 0.8 s) «מי מזיז את המסלולים האלה? וכמה עולה להחזיר אותם למקום?»
  - EN: "Who is moving these orbits? And what does it cost to put them back?"
  - The three cards stay, slightly dimmed. **@מזיז / Who:** the first line of the question in F.DISP(56) over them: 'Who moves the orbits?' / 'מי מזיז את המסלולים?'. **@וכמה / what:** the second line in C.star: 'And what does it cost to put them back?' / 'וכמה עולה להחזיר אותם?'. Poster frame.

**D · The chapter's six questions**

- `T3` (silent, 0.6 s). Cards fade.
- `d1` «לכוחות הקטנים האלה קוראים הפרעות מסלול.»
  - EN: "These small forces are called orbital perturbations."
  - **@הפרעות / perturbations:** the term 'orbital perturbations' / 'הפרעות מסלול' in F.DISP(64) with a C.d underline; the three flipped cards of row b3 return small beside it (the flattened Earth, the air, the Moon and the Sun).
- `d2` «בפרק הזה נעבור עליהן אחת אחת: מה כל אחת עושה למסלול, כמה מהר, ובאיזה גובה היא חשובה.»
  - EN: "We'll take them one by one: what each does to the orbit, how fast, and at which altitude."
  - Under the term three column heads light at their cues: **@עושה / does:** 'what it does' / 'מה היא עושה'; **@מהר / fast:** 'how fast' / 'כמה מהר'; **@גובה / altitude:** 'at which altitude' / 'באיזה גובה'.
- `d3` «נשאל שש שאלות. הראשונה: מי מסובב את מישור המסלול?»
  - EN: "We'll ask six questions. First: who turns the orbit's plane?"
  - The term moves up as a header. A list of six lines in reading order (kit: questionList), each with a number chip and a 60 px glyph; the line of the row lights, the earlier ones dim. **@הראשונה / First:** line 1: a tilted ring turning about the Earth's axis; 'Who turns the orbit's plane?' / 'מי מסובב את מישור המסלול?'.
- `d4` «מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?»
  - EN: "What else changes in the orbit, and who's responsible at each altitude?"
  - Line 2: an ellipse turning inside its plane, with a Moon dot and a Sun dot beside it; 'What else changes, and who is responsible at each altitude?' / 'מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?'.
- `d5` «למה לוויין נמוך מאבד גובה, ומתי הוא נופל?»
  - EN: "Why does a low satellite lose altitude, and when does it fall?"
  - Line 3: a tight spiral winding down to the Earth (C.d); 'Why does a low satellite lose altitude, and when does it fall?' / 'למה לוויין נמוך מאבד גובה, ומתי הוא נופל?'.
- `d6` «איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?»
  - EN: "How do you move a satellite from orbit to orbit, and what does it cost?"
  - Line 4: two rings joined by half an ellipse with two burn arrows (C.c); 'How do you move a satellite from orbit to orbit, and what does it cost?' / 'איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?'.
- `d7` «כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?»
  - EN: "How much fuel does staying in place take, and what do you do when it runs out?"
  - Line 5: a fuel gauge beside a small sawtooth line; 'How much fuel to stay in place, and what then?' / 'כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?'.
- `d8` (hold 0.5 s) «והאחרונה הופכת את הסיפור: איך גורמים להפרעות לעבוד בשבילנו?»
  - EN: "The last turns the story around: how do you make perturbations work for you?"
  - Line 6: a ring with a small Sun and a lock (C.star). **@הופכת / around:** the glyph's turn arrow flips from C.d to C.c; 'How do you make the perturbations work for us?' / 'איך גורמים להפרעות לעבוד בשבילנו?'. All six lines light together at the end of the row.

**E · What you will be able to do; into topic 1**

- `T4` (silent, 0.6 s). The list slides away.
- `e1` «בסוף הפרק תדעו לחשב בכמה מעלות ביום מסתובב מישור של מסלול, ולהעריך כמה זמן לוויין נמוך יישאר למעלה.»
  - EN: "By the end you'll be able to work out how many degrees a day an orbit's plane turns, and estimate how long a low satellite stays up."
  - Header 'By the end of the chapter' / 'בסוף הפרק'. Tiles (240 x 200) in reading order. **@מעלות / degrees:** tile 1: a tilted ring turning, with a line 'ΔΩ = ?° a day' / 'ΔΩ = ?° ביום'. **@זמן / long:** tile 2: an altitude column with a bar beside it marked 'days? years?' / 'ימים? שנים?'.
- `e2` «תדעו לתכנן מעבר בין שני מסלולים, ולהסביר למה שינוי קטן בנטייה יקר כל כך.»
  - EN: "You'll plan a transfer between two orbits, and explain why a small change of inclination costs so much."
  - **@מעבר / transfer:** tile 3: two rings and the half ellipse between them, two burn arrows. **@בנטייה / inclination:** tile 4: a narrow velocity triangle (two long sides, a short third side) with a large price tag 'Δv'.
- `e3` «תדעו לומר מה נדרש מלוויין בסוף חייו, ואיך בוחרים מסלול שההפרעות שומרות עליו.»
  - EN: "You'll know what is required of a satellite at the end of its life, and how to choose an orbit the perturbations keep for you."
  - **@חייו / life:** tile 5: a satellite leaving its ring, down toward the Earth or up to a higher dashed ring ('end of life' / 'סוף החיים'). **@שומרות / keep:** tile 6: a ring with a lock and a small Sun (ch04 kit: lockIcon), 'kept by the perturbations' / 'ההפרעות שומרות עליו'.
- `e4` «ובסוף תכתבו תוכנית חיים ללוויין אחד: מהמסלול הראשון ועד הפינוי.»
  - EN: "And at the end you'll write a life plan for one satellite: from its first orbit to its disposal."
  - Under the tiles a line 'a life plan' / 'תוכנית חיים' draws in reading order with four stops: 'first orbit' / 'מסלול ראשון', 'keeping' / 'תחזוקה', 'fuel budget' / 'תקציב דלק', and **@הפינוי / disposal:** 'disposal' / 'פינוי' (the last stop lights).
- `e5` «הכול נשען על מה שכבר למדתם: מהירות מסלולית, ששת האלמנטים, עקבת קרקע, והמסלולים של הפרק הקודם.»
  - EN: "It all rests on what you already know: orbital velocity, the six elements, the ground track, and last chapter's orbits."
  - Four reminder tiles replace the skill tiles, one per cue: **@מהירות / velocity:** a velocity arrow tangent to a ring, 'chapter 1' / 'פרק 1'; **@ששת / six:** the six element chips, 'chapter 2' / 'פרק 2'; **@עקבת / ground:** a ground track on a small map (ch04 kit: worldMap), 'chapter 3' / 'פרק 3'; **@והמסלולים / orbits:** the altitude ruler with its rings (ch04 kit: altRuler), 'chapter 4' / 'פרק 4'.
- `e6` «הנוסחאות של ספר הקורס מופיעות עם דוגמה פתורה, והחישובים הכבדים מחכים בצד, למי שרוצה.»
  - EN: "The course book's formulas come with a worked example, and the heavier math waits on the side, for those who want it."
  - **@הנוסחאות / formulas:** a book glyph with one formula line beside it and a card 'worked example' / 'דוגמה פתורה' with three step ticks. **@הכבדים / heavier:** a folded drawer at the reading-order end, 'for those who want' / 'למי שרוצה', slightly dimmed.
- `e7` (hold 1.6 s) «מתחילים מחוב ישן: מי מסובב את המישור של תחנת החלל? התשובה נמצאת בצורה של כדור הארץ.»
  - EN: "We start with an old debt: who turns the plane of the space station's orbit? The answer is in the shape of the Earth."
  - The globe with the station's ring from row c2 returns at full size, the ring swinging west. **@מסובב / turns:** a gold curved arrow around the axis with a question mark. **@בצורה / shape:** the globe flattens slightly (tag 'exaggerated' / 'מוגזם') and a belt lights around its equator; nextUp('Topic 1' / 'נושא 1', "The Earth's oblateness and nodal precession" / 'פחיסות כדור הארץ ופרצסיה של קו הצמתים').
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_t1` · סיכום נושא 1: פחיסות כדור הארץ ופרצסיה של קו הצמתים

34 rows (28 narrated), 2,397 characters of `say` without niqqud; about 4:00 in English and 3:48 in Hebrew. 45 vocalized words. Poster: row `c5` at 0.95 (the globe with the station's orbit ring turning west around the Earth's axis (a trail of earlier positions), the term "nodal precession", Ω counting down and the inclination locked).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5; D1: d1, d2, d3, d4; D2: d5, d6, d7; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline is good and the video follows it. Two additions from the topic text: the opening table (three of the "constants" are not constant) before the belt, and the three things the rate depends on (altitude, inclination, eccentricity) rather than only two numbers. Suggested outline: "שלושה מה'קבועים' של המסלול אינם קבועים. כדור הארץ הוא כדור ועוד חגורה; המשיכה אל מישור המשווה לא מפילה את המסלול אלא מסובבת אותו, כמו סביבון. נוסחת הספר ושלושת הדברים שהקצב תלוי בהם: חמש מעלות ביום לתחנת החלל, אפס למסלול קוטבי, מזרחה במסלול נסוג."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Topic 1 · Summary' / 'פרק 5 · נושא 1 · סיכום', 'Oblateness and nodal precession' / 'פחיסות ופרצסיה של קו הצמתים', "Who turns the orbit's plane?" / 'מי מסובב את מישור המסלול?') fades in. (The full topic name is too long for F.DISP(108); the card uses the short form.)
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הראשון: מי מסובב את מישור המסלול?»
  - EN: "A short summary of the first topic: who turns the orbit's plane?"
  - The title card holds; the gold arrow draws.

**A · The ideal orbit and orbital perturbations**

- `a1` «במסלול של קפלר פועל כוח אחד, הכבידה של כדור ארץ כדורי, וחמישה מששת האלמנטים קבועים.»
  - EN: "In Kepler's orbit one force acts, the gravity of a spherical Earth, and five of the six elements stay fixed."
  - A globe (ch04 kit: globe, R = 110 px) with one inclined orbit ring (kit: orbit3d, C.b) and a satellite. **@אחד / one:** a single long C.a arrow from the satellite to the Earth's centre, chip 'one force' / 'כוח אחד'. **@וחמישה / five:** at the reading-order end a table of the six elements (a, e, i, Ω, ω, ν): five rows get a small lock one after the other (ch04 kit: lockIcon); the ν row keeps ticking.
- `a2` «עוקבים חודש אחרי לוויין במסלול של תחנת החלל, ומגלים שלא: אומגה גדולה יורדת כ-5° ביום, ואומגה קטנה עולה כמעט 4°.»
  - EN: "Track a satellite in the station's orbit for a month, and it isn't so: capital omega drops about five degrees a day, small omega climbs almost four."
  - **@חודש / month:** the table's title becomes 'the station's orbit, one month' / 'המסלול של תחנת החלל, חודש אחד' and a day counter runs 0 to 30. **@גדולה / capital:** the Ω row loses its lock: its value counts down from 120°, chip '−5° a day' / '5°− ביום' (C.d). **@קטנה / small:** the ω row loses its lock: its value counts up from 30°, chip '+3.7° a day' / '3.7°+ ביום' (C.d).
- `a3` (hold 0.3 s) «הגובה יורד כשני קילומטרים בחודש. רק הנטייה נשארת במקומה.»
  - EN: "The altitude sinks about two kilometers a month. Only the inclination stays put."
  - **@הגובה / altitude:** the a row loses its lock: 'altitude 420.0 → 417.9 km' / 'גובה 420.0 → 417.9 ק״מ' (C.d). **@הנטייה / inclination:** the i row keeps its lock and glows C.c: '51.6°'. Footnote in C.muted: 'a computed example' / 'דוגמה מחושבת'.
- `a4` «כל כוח חוץ מהכבידה של כדור ארץ כדורי נקרא הפרעת מסלול.»
  - EN: "Any force besides a spherical Earth's gravity is called an orbital perturbation."
  - On the globe three short arrows appear on the satellite beside the long gravity arrow: sideways (C.b), backward (C.d), outward (C.e); tag 'not to scale' / 'לא בקנה מידה'. **@הפרעת / perturbation:** the term 'orbital perturbation' / 'הפרעת מסלול' in F.DISP(56) under the picture.
- `a5` (hold 0.4 s) «ההפרעות קטנות מאוד, אבל לא מפסיקות לרגע, ולכן האלמנטים משתנים לאט, יום אחרי יום.»
  - EN: "Perturbations are tiny, but they never let up. So the elements drift slowly, day after day."
  - **@מפסיקות / never:** the three short arrows pulse once per lap while a lap counter runs ('15 laps a day' / '15 הקפות ביום'). **@לאט / slowly:** in the table the Ω and ω values creep on with the day counter; a small bucket-and-drip glyph fills beside it (the chapter's image: a slow drip fills a bucket).

**B · A flattened Earth: the belt model**

- `T1` (silent, 0.6 s). Cross-fade to the Earth seen from the side, north up (a disc, R = 150 px, with a faint perfect circle behind it).
- `b1` «הגדולה שבהן נובעת מהצורה של כדור הארץ: הרדיוס שלו במשווה גדול ב-21 ק״מ מהרדיוס בקטבים. זו הפחיסות.»
  - EN: "The biggest comes from the Earth's shape: its equatorial radius is twenty-one kilometers longer than its polar one. That's oblateness."
  - (kit: beltEarth, as sim t1-belt.) **@הרדיוס / radius:** the disc widens at the equator and flattens at the poles (exaggerated 30 times; tag 'exaggerated' / 'מוגזם'); two dimension lines: '6,378 km' along the equator radius, '6,357 km' along the polar radius. **@בעשרים / twenty-one:** the gap between the circle and the bulge at the equator is marked '21 km' / '21 ק״מ' (C.b). **@הפחיסות / oblateness:** the term 'oblateness' / 'פחיסות'.
- `b2` «מודל החגורה מתאר אותו כך: כדור מושלם, ועוד חגורה של מסה סביב קו המשווה.»
  - EN: "The belt model pictures it like this: a perfect sphere, plus a belt of mass around the equator."
  - Header 'the belt model' / 'מודל החגורה'. **@כדור / sphere:** the flattened disc becomes a perfect sphere (C.panel fill) and **@חגורה / belt:** the extra material gathers into a belt around the equator (C.b, a thick band seen edge-on), label 'a belt of mass' / 'חגורת מסה'.
- `b3` «הכדור מושך את הלוויין אל המרכז, כמו תמיד. החגורה מוסיפה משיכה קטנה הצידה, אל מישור המשווה.»
  - EN: "The sphere pulls the satellite toward the center, as always. The belt adds a small sideways pull, toward the equatorial plane."
  - A satellite on an inclined orbit seen edge-on (a slanted line through the centre), at latitude 40°; the equatorial plane as a dashed line. **@המרכז / center:** a long C.a arrow from the satellite to the centre, label 'the sphere' / 'הכדור'. **@הצידה / sideways:** a short C.b arrow at the satellite, at right angles to the long one and pointing to the equator's side, label 'the belt' / 'החגורה' (drawn 100 times too long; tag).
- `b4` «מעל קו המשווה ומעל הקוטב המשיכה הצידית היא אפס. היא הכי גדולה בקו רוחב 45.»
  - EN: "Over the equator and over the pole the sideways pull is zero. It peaks at latitude forty-five."
  - The satellite slides along a meridian arc and the short arrow's length follows the model (K5.bulgePull): **@המשווה / equator:** at the equator it shrinks to nothing (chip '0'); **@הקוטב / pole:** over the pole again '0'; **@ארבעים / forty-five:** it is longest at a tick '45°'. A small side graph of the pull against latitude (one hump, peak at 45°) draws with the motion.
- `b5` (hold 0.4 s) «וגם שם, בגובה של תחנת החלל, היא רק אחד חלקי 700 מהכבידה. המספר שמודד אותה נקרא J2: קצת יותר מאלפית.»
  - EN: "And even there, at the station's altitude, it's only one seven-hundredth of gravity. Its measure is called J two: just over a thousandth."
  - **@שבע / seven-hundredth:** two bars in reading order: 'gravity 8.6 m/s²' / 'כבידה 8.6 מ׳/ש׳²' (full width) and 'sideways 12 mm/s²' / 'הצידה 12 מ״מ/ש׳²' (a sliver); between them '1 / 700'. **@שתיים / J:** 'J2 = 0.00108' in F.DISP(64), C.b.

**C · Precession: the plane turns, it does not fall**

- `T2` (silent, 0.6 s). Cross-fade to the globe (R = 120 px, seen from 25° above the equator) with the station's ring (orbit3d, i = 51.6°, C.b) and the equatorial plane as a translucent disc.
- `c1` «הייתם מצפים שמשיכה אל מישור המשווה תשכיב את המסלול על קו המשווה. זה לא קורה.»
  - EN: "You'd expect a pull toward the equatorial plane to lay the orbit down onto the equator. It doesn't."
  - **@שמשיכה / pull:** short C.b arrows on the ring at four points, each toward the equatorial plane. **@תשכיב / lay:** a dashed ghost ring (C.d) leaves the real one and tips down toward the equator, with a question mark. **@לא / doesn't:** the ghost snaps back and gets a cross mark.
- `c2` «הלוויין מקיף מהר, והמסלול שלו מתנהג כמו סביבון: דוחפים אותו הצידה, והוא לא נופל. הוא מסתובב.»
  - EN: "The satellite circles fast, and its orbit behaves like a spinning top: push it sideways and it doesn't fall. It turns."
  - **@סביבון / top:** an inset at the reading-order end: a leaning spinning top (kit: spinTop), spinning fast; a finger-push arrow (C.b) on its side. **@נופל / fall:** its axis does not drop. **@מסתובב / turns:** the axis sweeps a slow cone instead, leaving a trail. On the globe the orbit's own axis (a gold stick at right angles to the ring) starts the same slow cone.
- `c3` «בכל הקפה, המשיכה הצידית מסיטה מעט את המהירות, והלוויין חוצה את קו המשווה קצת לפני הנקודה הקודמת.»
  - EN: "On every lap the sideways pull bends the velocity a little, and the satellite crosses the equator slightly before the previous point."
  - Close-up of the ascending equator crossing (as sim t1-kick): the equator as a horizontal line, the satellite coming up from the south-west. **@מסיטה / bends:** its velocity arrow gets a tiny C.b kick and bends (the angle exaggerated; tag). **@חוצה / crosses:** the crossing lands a notch to the west of the previous lap's mark; the marks, numbered 1, 2, 3, 4, step westward lap after lap.
- `c4` «כך קו הצמתים נודד מערבה, והמישור כולו מסתובב סביב הציר של כדור הארץ.»
  - EN: "So the line of nodes drifts west, and the whole plane turns around the Earth's axis."
  - Back to the whole globe. **@נודד / drifts:** the line of nodes (a gold line through the centre, where the ring meets the equatorial disc) swings westward. **@מסתובב / turns:** the whole ring swings with it around the Earth's axis (the axis drawn, a curved arrow around it), leaving a faint trail of earlier ring positions.
- `c5` (hold 0.5 s) «זו הפרצסיה של קו הצמתים: אומגה גדולה משתנה, והנטייה נשארת כפי שהייתה.»
  - EN: "This is nodal precession: capital omega changes, and the inclination stays as it was."
  - The term 'nodal precession' / 'פרצסיה של קו הצמתים' in F.DISP(52). **@אומגה / capital:** readout 'Ω' counting down. **@והנטייה / inclination:** readout 'i = 51.6°' with a lock; the angle arc between the ring and the equatorial disc keeps its size while the ring turns. Poster frame.

**D · The rate: the book's formula**

- `T3` (silent, 0.6 s). The small globes fade; a formula card comes in.
- `d1` «כמה מהר? הנוסחה של ספר הקורס נותנת את הקצב במעלות ביום, לפי שלושה דברים.»
  - EN: "How fast? The course book's formula gives the rate in degrees a day, from three things."
  - **@הנוסחה / formula:** formulaCard: 'ΔΩ ≅ −2.06474·10¹⁴ · a^−3.5 · cos i · (1 − e²)^−2' (as the chapter writes it; left to right in both versions). **@במעלות / degrees:** unit chip '° a day' / '° ליום'. **@שלושה / three:** the three letters get underlines: a (C.a), i (C.b), e (C.e).
- `d2` «הראשון הוא הגובה, והוא החזק מכולם: כ-5° ביום לתחנת החלל, ורק כ-14° בשנה ללווייני GPS.»
  - EN: "First, altitude, the strongest of all: about five degrees a day for the space station, only about fourteen degrees a year for the GPS satellites."
  - A graph under the formula (kit: nodeRateGraph, as sim t1-rate): degrees a day against altitude, 200 to 36,000 km (log axis), for i = 51.6°. **@הגובה / altitude:** the curve draws, falling steeply (the 'a' underline pulses). **@כחמש / five:** a gold dot at 420 km: '4.95° a day' / '4.95° ביום'. **@כארבע / fourteen:** a C.a dot at 20,200 km (i = 55°): '0.04° a day = 14° a year' / '0.04° ביום = 14° בשנה'.
- `d3` «השני הוא הנטייה: הקצב הולך לפי הקוסינוס שלה. במסלול ישר, מתחת ל-90°, המישור מסתובב מערבה.»
  - EN: "Second, inclination: the rate follows its cosine. In a direct orbit, below ninety degrees, the plane turns west."
  - The graph changes: degrees a day against inclination, 0° to 180°, at 420 km. **@הקוסינוס / cosine:** a cosine curve draws (the 'i' underline pulses). Beside it three small globes in reading order, each ring turning at its true relative rate: **@מערבה / west:** the first, i = 51.6°, 'direct' / 'ישר', turns west (arrow C.d); its dot lights on the curve.
- `d4` (hold 0.3 s) «במסלול קוטבי הוא לא מסתובב בכלל, ובמסלול נסוג, מעל 90°, הוא מסתובב מזרחה. את זה נצטרך בנושא האחרון.»
  - EN: "In a polar orbit it doesn't turn at all, and in a retrograde orbit, above ninety, it turns east. We'll need that in the last topic."
  - **@קוטבי / polar:** the second globe: i = 90°, 'polar' / 'קוטבי', the ring stands still; the curve's zero crossing at 90° gets a dot, chip '0° a day' / '0° ביום'. **@נסוג / retrograde:** the third globe: i = 98°, 'retrograde' / 'נסוג', the ring turns east (arrow C.c); the curve beyond 90° turns C.c. **@האחרון / last:** a small gold pin on the third globe: 'topic 6' / 'נושא 6'.
- `d5` (hold 0.3 s) «השלישי הוא האקסצנטריות: במסלול אליפטי מאוד כמו מולניה, הקצב גדול כמעט פי חמישה.»
  - EN: "Third, eccentricity: in a very elliptical orbit like Molniya, the rate is almost five times larger."
  - **@האקסצנטריות / eccentricity:** two orbits of the same semi-major axis face-on (ch04 kit: orbitFace): a circle and a long ellipse with e = 0.74 whose perigee skims the belt (the 'e' underline pulses). **@חמישה / five:** the factor '(1 − e²)^−2 = 4.9' beside the ellipse; '1' beside the circle.
- `d6` «מציבים את תחנת החלל: חצי ציר ראשי 6,798 ק״מ ונטייה 51.6°. יוצא 4.95° ביום, מערבה.»
  - EN: "Put in the space station: a semi-major axis of six thousand seven hundred ninety-eight kilometers, an inclination of fifty-one point six degrees. Out comes four point nine five degrees a day, westward."
  - A substitution card, three lines at their cues: **@ששת / six:** 'a = 6,378 + 420 = 6,798 km'; **@חמישים / fifty-one:** 'i = 51.6°, cos i = 0.621'; **@ארבע / four:** 'ΔΩ = −2.06474·10¹⁴ × 0.621 / 6,798^3.5 = −4.95° a day' / '… = 4.95°− ליום', the result in C.star with the word 'westward' / 'מערבה'.
- `d7` (hold 0.5 s) «כלומר המישור של תחנת החלל משלים סיבוב שלם ב-73 ימים.»
  - EN: "So the station's plane completes a full turn in seventy-three days."
  - A small globe beside the card with the ring turning west and a day counter. **@שלם / full:** the ring closes one full turn as the counter reaches 73; line '360° / 4.95° = 73 days' / '360° / 4.95° = 73 ימים'.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cards fade to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: ההפרעות קטנות אבל מתמידות, והגדולה שבהן היא הפחיסות.»
  - EN: "Three things to take away. One: perturbations are small but persistent, and the biggest is the Earth's oblateness."
  - takeaways('Three things to take away' / 'שלושה דברים לקחת מהנושא'). **@אחד / One:** item 1 with a mini flattened Earth, its belt and one short sideways arrow: 'small but persistent; the biggest is the oblateness' / 'קטנות אבל מתמידות; הגדולה היא הפחיסות'.
- `e2` «שניים: הפחיסות לא מפילה את המסלול. היא מסובבת את המישור סביב הציר של כדור הארץ, והנטייה נשארת.»
  - EN: "Two: the oblateness doesn't topple the orbit. It turns the plane around the Earth's axis, and the inclination stays."
  - **@שניים / Two:** item 2 with a mini globe whose ring turns about the axis, the tilt arc locked: 'Ω changes, i stays' / 'Ω משתנה, i נשארת'.
- `e3` (hold 0.5 s) «שלושה: הקצב תלוי בגובה, בנטייה ובאקסצנטריות. הוא צונח עם הגובה, ומתאפס במסלול קוטבי.»
  - EN: "Three: the rate depends on altitude, inclination and eccentricity. It plunges with altitude, and vanishes in a polar orbit."
  - **@שלושה / Three:** item 3 with a mini falling curve and its two dots ('5° a day' / '5° ביום', '14° a year' / '14° בשנה') and a still polar ring: 'a, i, e'.
- `e4` «אבל אומגה קטנה של תחנת החלל זזה גם היא. גם האליפסה עצמה מסתובבת, בתוך המישור שלה.»
  - EN: "But the station's small omega was moving too. The ellipse itself also turns, inside its own plane."
  - **@קטנה / small:** the table row 'ω: +3.7° a day' from row a2 returns alone. **@האליפסה / ellipse:** an orbit face-on with an exaggerated ellipse (ch04 kit: planeView; tag 'exaggerated' / 'מוגזם'): the ellipse turns slowly inside its plane, the launch-day ellipse left dashed.
- `e5` (hold 1.6 s) «בנושא הבא: סיבוב קו האפסידים, ומי עוד מושך את הלוויין חוץ מכדור הארץ.»
  - EN: "Next topic: apsidal rotation, and who else pulls on the satellite besides the Earth."
  - **@האפסידים / apsidal:** nextUp('Topic 2' / 'נושא 2', 'Apsidal rotation and more gravity perturbations' / 'סיבוב קו האפסידים והפרעות כבידה נוספות'). **@ומי / who:** a Moon icon and a Sun disc appear beside the ellipse, each with a faint pull arrow.
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_t2` · סיכום נושא 2: סיבוב קו האפסידים והפרעות כבידה נוספות

32 rows (26 narrated), 2,471 characters of `say` without niqqud; about 4:09 in English and 3:50 in Hebrew. 67 vocalized words. Poster: row `d3` at 0.95 (the graph of who dominates at which altitude (oblateness falling, the Moon and the Sun rising, drag plunging), with the marker at the geostationary altitude).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5; C1: c1, c2; C2: c3, c4, c5; D: d1, d2, d3, d4, d5; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline fits. One point from the topic text deserves a place in it: the difference between a periodic change and a cumulative one, which is what explains why the Moon (100 times stronger than drag at 800 km) does not bring satellites down. Suggested outline: "האליפסה מסתובבת בתוך המישור שלה, חוץ מבנטייה של 63.4 מעלות. שדה כבידה לא אחיד, הירח, השמש ולחץ האור; מה מחזורי ומה מצטבר; וגרף אחד שמראה מי שולט בכל גובה, ולמה רק הגרר מוריד את המסלול."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Topic 2 · Summary' / 'פרק 5 · נושא 2 · סיכום', 'Apsidal rotation and more perturbations' / 'סיבוב קו האפסידים והפרעות נוספות', 'What else changes in the orbit, and who is responsible at each altitude?' / 'מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השני: מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?»
  - EN: "A short summary of the second topic: what else changes in the orbit, and who's responsible at each altitude?"
  - The title card holds; the gold arrow draws.

**A · Apsidal rotation**

- `a1` «במסלול אליפטי, הקו שמחבר את הפריגיאה ואת האפוגיאה הוא קו האפסידים. אומגה קטנה מודדת לאן הוא פונה.»
  - EN: "In an elliptical orbit, the line joining perigee and apogee is the line of apsides. Small omega measures where it points."
  - The orbit plane face-on (ch04 kit: planeView; kit: rosette, as sim t2-rosette): the Earth at the focus (R = 40 px), an ellipse with e = 0.5 (C.a; tag 'exaggerated' / 'מוגזם'). **@הפריגיאה / perigee:** the perigee dot (C.d) with its label 'perigee' / 'פריגיאה'. **@האפוגיאה / apogee:** the apogee dot, 'apogee' / 'אפוגיאה'. **@האפסידים / apsides:** a gold line through both and the Earth's centre: 'line of apsides' / 'קו האפסידים'. **@אומגה / omega:** a dashed node line and an angle arc from it to the perigee: 'ω'.
- `a2` «סביב כדור מושלם האליפסה נסגרת על עצמה. החגורה מקלקלת את זה.»
  - EN: "Around a perfect sphere the ellipse closes on itself. The belt spoils that."
  - **@נסגרת / closes:** the satellite runs two laps and retraces exactly the same ellipse, the perigee dot flashing at the same place each lap; chip 'a perfect sphere' / 'כדור מושלם'. **@החגורה / belt:** the belt appears on the Earth (C.b); short inward arrows along the orbit: a little longer ('+') where it passes the equatorial plane, a little shorter ('−') where it is highest over the poles.
- `a3` «עכשיו הפריגיאה מתקדמת מעט בכל הקפה: האליפסה מסתובבת לאט בתוך המישור שלה, בלי לשנות גודל או צורה. זה סיבוב קו האפסידים.»
  - EN: "Now perigee advances a little each lap: the ellipse slowly turns inside its plane, keeping its size and shape. That is apsidal rotation."
  - **@מתקדמת / advances:** the satellite runs five laps; each perigee lands a little further along (C.d dots numbered 1 to 5, as in the simulation). **@מסתובבת / turns:** the laps together draw a rosette: the ellipse is turning inside the plane (the gold line of apsides sweeps). **@גודל / size:** the first and the fifth ellipse are overlaid, one turned onto the other: they match; chips 'a' and 'e' with locks, the readout 'ω' counting up. **@סיבוב / apsidal:** the term 'apsidal rotation' / 'סיבוב קו האפסידים' in F.DISP(52).
- `a4` «אצל תחנת החלל: 3.7° ביום קדימה, סיבוב שלם ב-97 ימים.»
  - EN: "For the space station: three point seven degrees a day, forward, a full turn in ninety-seven days."
  - Header 'the space station' / 'תחנת החלל'. **@שלוש / three:** readout 'Δω = +3.7° a day' / 'Δω = 3.7°+ ליום' with a 'forward' arrow along the motion ('forward' / 'קדימה'). **@שלם / full:** a day counter runs; the (exaggerated) ellipse completes one turn inside the plane as the counter reaches 97.
- `a5` (hold 0.4 s) «אלה שני האלמנטים שהפחיסות משנה בהתמדה: אומגה גדולה, המישור, ואומגה קטנה, האליפסה שבתוכו.»
  - EN: "These are the two elements the oblateness keeps changing: capital omega, the plane, and small omega, the ellipse inside it."
  - Two small pictures in reading order: **@גדולה / capital:** a globe with a ring turning about the Earth's axis, 'Ω · the plane' / 'Ω · המישור' (C.b). **@קטנה / small:** a face-on ellipse turning inside its plane, 'ω · the ellipse' / 'ω · האליפסה' (C.a).

**B · The critical inclination**

- `T1` (silent, 0.6 s). Cross-fade to a formula card over an empty graph.
- `b1` «בנוסחה של אומגה קטנה, במקום הקוסינוס מופיע הסוגר (4 − 5·sin² i).»
  - EN: "In small omega's formula, the cosine gives way to the bracket four minus five sine squared of the inclination."
  - The two book formulas, one under the other (left to right in both versions): 'ΔΩ ≅ −2.06474·10¹⁴ · a^−3.5 · cos i · (1 − e²)^−2' (dim) and **@קטנה / omega's:** 'Δω ≅ 1.032·10¹⁴ · a^−3.5 · (4 − 5·sin² i) · (1 − e²)^−2' (bright). **@הסוגר / bracket:** 'cos i' in the first and '(4 − 5·sin² i)' in the second get matching boxes; the bracket glows C.a.
- `b2` «בנטייה אפס הוא שווה ארבע, והפריגיאה נעה קדימה. ככל שהנטייה גדלה הוא יורד, ובנטייה 63.4° הוא מתאפס.»
  - EN: "At zero inclination it equals four, and perigee moves forward. As the inclination grows it drops, and at sixty-three point four degrees it hits zero."
  - A graph (ch04 kit: critGraph, as sim t2-rates): the bracket against inclination, 0° to 180°, the zero line drawn. **@ארבע / four:** a dot at 0°: '4', with a small 'forward' / 'קדימה' arrow (C.c). **@יורד / drops:** the dot slides down the C.a curve as an inclination readout counts up. **@שישים / sixty-three:** it stops on the zero line at a dashed vertical: '63.4°'.
- `b3` «זו הנטייה הקריטית. שם האליפסה לא מסתובבת, ולכן האפוגיאה של מסלול מולניה נשארת מעל הצפון.»
  - EN: "That is the critical inclination. There the ellipse doesn't turn, which is why a Molniya orbit's apogee stays over the north."
  - **@הקריטית / critical:** the term 'critical inclination' / 'נטייה קריטית' on the dashed line. **@האליפסה / ellipse:** beside the graph a face-on ellipse marked 'i = 63.4°' that does not turn (a lock on its line of apsides). **@האפוגיאה / apogee:** a globe inset (ch04 kit: globe) with a Molniya orbit (C.e), its apogee high over the north, laps passing, the apogee not moving.
- `b4` «יש נטייה קריטית שנייה, 116.6°, במסלול נסוג. בין שתיהן הפריגיאה נעה אחורה.»
  - EN: "There is a second critical inclination, one hundred sixteen point six degrees, in a retrograde orbit. Between the two, perigee moves backward."
  - **@מאה / hundred:** a second dashed vertical where the curve climbs back through zero: '116.6°'. **@אחורה / backward:** the stretch of the curve between the two lines fills C.d, 'backward' / 'אחורה'; the two outer stretches fill C.c, 'forward' / 'קדימה'.
- `b5` (hold 0.4 s) «הגובה והאקסצנטריות קובעים רק כמה מהר האליפסה מסתובבת, לא איפה היא נעצרת. והמישור ממשיך להסתובב גם שם.»
  - EN: "Altitude and eccentricity only set how fast the ellipse turns, not where it stops. And the plane keeps turning there too."
  - **@מהר / fast:** two more curves on the same axes, for a higher orbit and for a Molniya orbit (smaller swings). **@נעצרת / stops:** all three cross zero on the same two dashed lines. **@והמישור / plane:** the plane's rate (the cosine curve of the topic 1 video, C.b) overlays: at 63.4° it is not zero (a dot), at 90° it is zero while the C.a curve is not; chip 'no inclination zeroes both' / 'אין נטייה שמאפסת את שניהם'.

**C · An uneven field, the Moon, the Sun and sunlight**

- `T2` (silent, 0.6 s). Cross-fade to a globe with a low orbit ring.
- `c1` «המסה של כדור הארץ לא מפוזרת בו באופן אחיד, והמסלול מקבל שקעים ובליטות קטנים. ספר הקורס קורא להם נשימות מסלול.»
  - EN: "The Earth's mass isn't spread evenly, and the orbit picks up small dips and bumps. The course book calls them orbit breathing."
  - A globe (ch04 kit: globe) with a low orbit ring. **@המסה / mass:** six soft patches on the globe: three 'heavy' (C.d) and three 'light' (C.a); tag 'schematic' / 'סכמטי'. **@שקעים / dips:** as the satellite passes over them its path wiggles in and out by a few pixels (tag 'exaggerated' / 'מוגזם'). **@נשימות / breathing:** the term 'orbit breathing' / 'נשימות מסלול' (in the English version with the gloss 'periodic gravity perturbations').
- `c2` (hold 0.3 s) «הן מחזוריות: מה שמוסיפה הקפה אחת, מבטלת הקפה אחרת. רק שינוי מצטבר, כמו הסיבוב של המישור, משנה את המסלול עצמו.»
  - EN: "They are periodic: what one lap adds, another cancels. Only a cumulative change, like the turning of the plane, alters the orbit itself."
  - Two strip charts under the globe. **@מחזוריות / periodic:** altitude against laps: a small wiggle around a flat mean line, the areas above and below shaded equally; label 'periodic' / 'מחזורי'. **@מצטבר / cumulative:** Ω against days: a straight slope running off the chart; label 'cumulative' / 'מצטבר' (C.b); the first strip dims.
- `c3` «גם הירח והשמש מושכים את הלוויין. אבל הם מושכים גם את כדור הארץ, ורק ההפרש בין המשיכות משנה את המסלול.»
  - EN: "The Moon and the Sun pull on the satellite too. But they pull on the Earth as well, and only the difference between the pulls changes the orbit."
  - A new picture (tag 'not to scale' / 'לא בקנה מידה'): the Earth with a satellite on a ring; a Moon icon (ch04 kit: moonIcon) and a Sun disc far to one side. **@הלוויין / satellite:** a pull arrow on the satellite toward the Moon (C.e). **@הארץ / Earth:** an almost equal arrow on the Earth's centre. **@ההפרש / difference:** both fade except their difference, a short arrow on the satellite: 'the difference' / 'ההפרש'.
- `c4` «זו הפרעת גוף שלישי. במסלולים גבוהים הירח והשמש מטים את המישור: כ-0.85° בשנה אצל לוויין גאוסטציונרי שלא מתקנים.»
  - EN: "That is the third-body perturbation. In high orbits the Moon and the Sun tilt the plane: about zero point eight five degrees a year for an uncorrected geostationary satellite."
  - **@שלישי / third-body:** the term 'third-body perturbation' / 'הפרעת גוף שלישי'; a second, higher ring whose difference arrow is longer; readouts '420 km: 1 / 7,000,000 of gravity' and 'GEO: 1 / 30,000' ('מהכבידה'). **@מטים / tilt:** the high ring tips slowly out of its plane. **@כאפס / zero:** the geostationary ring edge-on over the equator's line with year ticks 1, 2, 3: its tilt grows (drawn 10 times larger; tag) and the readout counts 'i = 0.85°', '1.7°', '2.55°'.
- `c5` (hold 0.4 s) «וההפרעה האחרונה אינה כבידה: אור השמש דוחף כל משטח שהוא פוגע בו. זה לחץ קרינת השמש: זעיר, אבל לא נחלש עם הגובה.»
  - EN: "And the last one isn't gravity: sunlight pushes on every surface it hits. That is solar radiation pressure: tiny, but it doesn't fade with altitude."
  - **@אור / sunlight:** rays from the Sun disc reach a satellite with wide panels (core.js: saticon); short push arrows on the panels, away from the Sun (C.flare). **@לחץ / pressure:** the term 'solar radiation pressure' / 'לחץ קרינת השמש' and readout '4.5 µN per m²' / '4.5 מיליוניות ניוטון למ״ר'. **@נחלש / fade:** a flat line across a small altitude axis (200 to 36,000 km), beside the falling line of the oblateness.

**D · Who dominates at which altitude**

- `T3` (silent, 0.6 s). Cross-fade to a graph that fills the frame above the captions.
- `d1` «מי שולט באיזה גובה? בגובה של תחנת החלל הפחיסות גדולה מכל שאר ההפרעות פי אלפים.»
  - EN: "Who rules at which altitude? At the station's altitude the oblateness is thousands of times bigger than any other perturbation."
  - (kit: whoGraph, as sim t2-who.) **@שולט / rules:** axes: altitude 200 to 40,000 km (log) against size relative to the Earth's gravity (log, each tick a factor of 100); the lines draw: oblateness (C.b), the Moon (C.e), the Sun (C.flare), radiation pressure (C.muted), drag (C.d, plunging). **@החלל / station's:** a gold marker at 420 km. **@אלפים / thousands:** a bracket from the oblateness line down to the next one: '× thousands' / 'פי אלפים'.
- `d2` «ככל שעולים היא נחלשת מהר, והירח והשמש מתחזקים. בגובה של לווייני GPS היא מובילה רק פי 11 על הירח.»
  - EN: "Going up, it weakens fast, and the Moon and the Sun gain. At GPS altitude it leads the Moon by only eleven times."
  - **@נחלשת / weakens:** the marker slides to the right along the falling C.b line. **@מתחזקים / gain:** the C.e and C.flare lines brighten as they rise. **@אחד / eleven:** the marker stops at 20,200 km; the bracket between the oblateness and the Moon: '× 11' / 'פי 11'.
- `d3` (hold 0.4 s) «בגובה הגאוסטציונרי הירח כמעט משתווה לה, והירח והשמש יחד כבר עולים עליה.»
  - EN: "At geostationary altitude the Moon nearly matches it, and the Moon and the Sun together already exceed it."
  - **@משתווה / matches:** the marker stops at 35,786 km: the C.b and C.e lines almost touch. **@יחד / together:** a dashed line 'Moon + Sun' / 'ירח + שמש' just above the oblateness line there. Poster frame.
- `d4` «והגרר? בגובה 800 ק״מ הירח מושך את הלוויין חזק פי 100 משאריות האוויר. ובכל זאת, רק הגרר מוריד לוויינים.»
  - EN: "And drag? At eight hundred kilometers the Moon pulls a hundred times harder than the leftover air. Yet only drag brings satellites down."
  - **@שמונה / eight:** the marker jumps back to 800 km; the C.d drag line lights. **@מאה / hundred:** a bracket from the Moon's line down to the drag line: '× 100' / 'פי 100'. **@מוריד / brings:** an inset: a small satellite spiralling down to the Earth, tagged with the drag colour.
- `d5` (hold 0.5 s) «המשיכה של הירח מחליפה כיוון ביחס למסלול, ורוב ההשפעה שלה מתבטלת. הגרר פועל תמיד נגד התנועה, ולוקח אנרגיה בכל הקפה.»
  - EN: "The Moon's pull keeps changing direction along the orbit, and mostly cancels. Drag always acts against the motion, and takes energy every lap."
  - Two small orbits in reading order, each with eight arrows around one lap. **@כיוון / direction:** the first: the Moon's arrows (C.e), some along the motion and some against it. **@מתבטלת / cancels:** their sum beside the ring shrinks to a dot: 'cancels' / 'מתבטל'. **@נגד / against:** the second: drag arrows (C.d), all against the velocity. **@אנרגיה / energy:** an energy bar beside it drops one notch per lap: 'adds up' / 'מצטבר'.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). The graph shrinks into the third takeaway.
- `e1` «שלושה דברים לקחת מהנושא. אחד: הפחיסות מסובבת גם את האליפסה בתוך המישור. אומגה גדולה ואומגה קטנה משתנות, והשאר נשמר.»
  - EN: "Three things to take away. One: the oblateness also turns the ellipse inside its plane. Capital and small omega change; the rest is kept."
  - takeaways('Three things to take away' / 'שלושה דברים לקחת מהנושא'). **@אחד / One:** item 1 with a mini rosette: 'Ω and ω change; size, shape and tilt are kept' / 'Ω ו-ω משתנות; הגודל, הצורה והנטייה נשמרים'.
- `e2` «שניים: בנטייה הקריטית, 63.4°, האליפסה לא מסתובבת, בכל גובה ובכל אקסצנטריות.»
  - EN: "Two: at the critical inclination, sixty-three point four degrees, the ellipse doesn't turn, at any altitude and any eccentricity."
  - **@שניים / Two:** item 2 with the mini bracket graph and its two zero lines: '63.4° (and 116.6°)' / '63.4° (וגם 116.6°)'.
- `e3` «שלושה: למטה שולטות הפחיסות והגרר. למעלה הפחיסות נחלשת, הגרר נעלם, והירח, השמש ואור השמש תופסים את מקומם.»
  - EN: "Three: down low, oblateness and drag rule. Higher up the oblateness weakens, drag vanishes, and the Moon, the Sun and sunlight take their place."
  - **@שלושה / Three:** item 3 with the mini who-dominates graph, its low end lit (C.b and C.d). **@למעלה / Higher:** its high end lit (C.e, C.flare).
- `e4` (hold 0.5 s) «כוחות הכבידה מסובבים את המסלול ומטים אותו. רק הגרר מוריד אותו.»
  - EN: "Gravity's forces turn the orbit and tilt it. Only drag lowers it."
  - Under the list three verbs with glyphs in reading order: **@מסובבים / turn:** 'turn' / 'מסובבות' (a ring about the axis, C.b); **@ומטים / tilt:** 'tilt' / 'מטות' (a ring tipping, C.e); both tagged 'gravity' / 'כבידה'. **@הגרר / drag:** 'lower' / 'מורידות' (a spiral, C.d), tagged 'drag only' / 'רק הגרר'.
- `e5` (hold 1.6 s) «בנושא הבא: למה לוויין נמוך מאבד גובה, ומתי הוא נופל.»
  - EN: "Next topic: why a low satellite loses altitude, and when it falls."
  - nextUp('Topic 3' / 'נושא 3', 'Atmospheric drag and orbital decay' / 'גרר אטמוספרי ודעיכת מסלול'). **@גובה / altitude:** a low satellite over the Earth's limb, its line sinking. **@נופל / falls:** a question mark where the line meets the air.
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_t3` · סיכום נושא 3: גרר אטמוספרי ודעיכת מסלול

32 rows (26 narrated), 2,313 characters of `say` without niqqud; about 4:04 in English and 3:35 in Hebrew. 39 vocalized words. Poster: row `d3` at 0.95 (the lifetime graph: the curve from two days at 200 km to 300 years at 800 km with the band of the Sun around it, and the bracket "4 months to 5 years" at 400 km).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4; D1: d1, d2, d3; D2: d4, d5, d6; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline fits the video. The topic text adds one thing worth a line in it: the lifetime is a range, not a number, because nobody knows the Sun five years ahead. Suggested outline: "כוח במשקל של גרגיר אורז שלא מרפה לרגע. הצפיפות מול הגובה, מול פעילות השמש ומול יום ולילה; למה המסלול מתעגל והלוויין מאיץ; וכמה זמן לוויין נשאר בכל גובה: טווח, ולא מספר."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Topic 3 · Summary' / 'פרק 5 · נושא 3 · סיכום', 'Atmospheric drag and orbital decay' / 'גרר אטמוספרי ודעיכת מסלול', 'Why does a low satellite lose altitude, and when does it fall?' / 'למה לוויין נמוך מאבד גובה, ומתי הוא נופל?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השלישי: למה לוויין נמוך מאבד גובה, ומתי הוא נופל?»
  - EN: "A short summary of the third topic: why does a low satellite lose altitude, and when does it fall?"
  - The title card holds; the gold arrow draws.

**A · The drag force**

- `a1` «בגובה של תחנת החלל האוויר דליל פי 400 מיליארד מהאוויר שאנחנו נושמים. ובכל זאת היא מאבדת שם כ-70 מטר ביום.»
  - EN: "Where the space station flies, the air is four hundred billion times thinner than the air we breathe. Yet it loses about seventy meters a day."
  - Side view: the Earth's limb along the bottom with a thin air layer; the station glyph on a line at 420 km; an altitude scale at the reading-order start. **@דליל / thinner:** two boxes in reading order: 'at the ground' / 'על הקרקע', packed with dots, and 'at 420 km' / 'בגובה 420 ק״מ', with a single dot; between them '÷ 400,000,000,000'. **@מאבדת / loses:** the station's line sinks a few pixels; readout '−70 m a day' / '70 מ׳ ביום' (C.d).
- `a2` «התשובה היא המהירות. בכל שנייה הלוויין חוצה 7.7 ק״מ של אוויר, ומתנגש בכל מולקולה בדרך.»
  - EN: "The answer is speed. Each second the satellite sweeps through seven point seven kilometers of air, hitting every molecule in it."
  - Close-up on a satellite moving in reading order. **@המהירות / speed:** a velocity arrow (C.c) with readout '7.7 km/s' / '7.7 ק״מ בשנייה'. **@חוצה / sweeps:** a tube ahead of it with the satellite's cross-section, marked '7.7 km, one second' / '7.7 ק״מ, שנייה אחת' (kit: sweepTube), a few molecule dots inside. **@ומתנגש / hitting:** the satellite runs through the tube; each dot it meets flashes on its front face.
- `a3` «הכוח שנוצר פועל תמיד נגד כיוון התנועה. זה הגרר.»
  - EN: "The force always acts against the motion. That is drag."
  - **@נגד / against:** a C.d arrow on the satellite pointing backward, opposite the velocity arrow (drawn far too long; tag 'not to scale' / 'לא בקנה מידה'). **@הגרר / drag:** the term 'drag' / 'גרר' in F.DISP(64), C.d.
- `a4` «נוסחת הספר: חצי, כפול מקדם הגרר, כפול שטח החתך, כפול צפיפות האוויר, כפול המהירות בריבוע.»
  - EN: "The book's formula: one half, times the drag coefficient, times the cross-section area, times air density, times speed squared."
  - formulaCard 'F = ½ · C · A · ρ · v²' (left to right in both versions). Each symbol lights with its label at its cue: **@מקדם / coefficient:** C, 'drag coefficient ≈ 2.2' / 'מקדם הגרר ≈ 2.2'; **@שטח / area:** A, 'cross-section area' / 'שטח החתך' (the satellite's front face is outlined); **@צפיפות / density:** ρ, 'air density' / 'צפיפות האוויר' (the dots in the tube pulse); **@המהירות / speed:** v², 'speed squared' / 'המהירות בריבוע' (the velocity arrow pulses).
- `a5` (hold 0.4 s) «על מטר רבוע אחד, בגובה 420 ק״מ, יוצא כוח כמו המשקל של גרגיר אורז.»
  - EN: "On one square meter, at four hundred twenty kilometers, that comes to the weight of a grain of rice."
  - **@רבוע / square:** the substitution under the formula: '½ · 2.2 · 1 m² · 3·10⁻¹² kg/m³ · (7,660 m/s)² = 0.0002 N'. **@אורז / rice:** a grain of rice on a tiny scale that reads '0.0002 N'; the backward arrow keeps pulsing lap after lap, a lap counter running.

**B · Air density: altitude, the Sun, day and night**

- `T1` (silent, 0.6 s). Cross-fade to a graph at the reading-order end and a small Earth-limb inset at the start.
- `b1` «הגורם שקובע יותר מכול הוא הצפיפות. בגובה של לוויינים נמוכים היא נחתכת בחצי בכל 40 עד 50 ק״מ.»
  - EN: "The factor that matters most is density. At low-orbit altitudes it halves every forty to fifty kilometers."
  - (kit: densityGraph, as sim t3-density.) **@הצפיפות / density:** air density (log axis) against altitude, 150 to 1,000 km: a C.d line for a moderate Sun ('ρ' underlined in a small copy of the formula). **@בחצי / halves:** a staircase on the line near 400 km: each step 45 km wide and one half down, '½' on each step.
- `b2` «השמש מחממת את האטמוספרה העליונה, והיא מתנפחת כלפי מעלה. לכן בגובה הלוויין יש יותר אוויר.»
  - EN: "The Sun heats the upper atmosphere, and it swells upward. So at the satellite's altitude there is more air."
  - The inset: the Earth's limb with an air shell (C.d gradient) and a satellite's line at a fixed altitude. **@מחממת / heats:** rays from a Sun disc reach the shell, which glows. **@מעלה / upward:** upward arrows: the shell's top edge rises. **@יותר / more:** the number of dots at the satellite's line grows; on the graph the C.d line moves up.
- `b3` «פעילות השמש עולה ויורדת במחזור של כ-11 שנים. בין שפל לשיא חזק, הצפיפות בגובה 400 ק״מ שונה פי 20 ויותר.»
  - EN: "Solar activity rises and falls over about eleven years. Between a minimum and a strong peak, the density at four hundred kilometers changes twenty-fold or more."
  - **@כאחת / eleven:** a small curve of solar activity against years with two peaks 11 years apart and a moving dot ('the solar cycle' / 'מחזור השמש'); on the graph the C.d line swings across a faint C.d band (quiet Sun to stormy Sun) in step with the dot. **@עשרים / twenty-fold:** a bracket across the band at 400 km: '× 20 and more' / 'פי 20 ויותר'.
- `b4` «ויש קפיצות קצרות: סופה גאומגנטית מחממת את האטמוספרה בתוך שעות. כך אבדו 38 הלוויינים מפתיחת הפרק.»
  - EN: "And there are short jumps: a geomagnetic storm heats the atmosphere within hours. That is how the thirty-eight satellites of the opening were lost."
  - **@סופה / storm:** a sharp spike on the activity curve, 'geomagnetic storm' / 'סופה גאומגנטית'; an hours counter; the line on the graph jumps at its low end (210 km marked). **@שלושים / thirty-eight:** the train of 49 dots of the opening video returns small in the inset: 38 turn C.d and sink.
- `b5` (hold 0.4 s) «וגם בתוך כל הקפה: בצד היום האטמוספרה נפוחה יותר, ובגובה הלוויין האוויר צפוף יותר מאשר בצד הלילה.»
  - EN: "And within each lap: on the day side the atmosphere is more swollen, so at the satellite's altitude the air is denser than at night."
  - The inset changes to the Earth seen from above the pole with the Sun to one side (tag 'not to scale' / 'לא בקנה מידה'). **@היום / day:** the air shell is thicker on the day side, its bulge a little past noon ('14:00 to 15:00' / '14:00 עד 15:00'). **@צפוף / denser:** a satellite on a ring of fixed radius: its drag arrow is longer inside the bulge than on the night side.

**C · Decay: the orbit sinks and becomes round**

- `T2` (silent, 0.6 s). Cross-fade to an orbit view at the reading-order start and an empty graph at the end (kit: decayView, as sim t3-decay).
- `c1` «מה הגרר עושה למסלול? הוא לוקח ממנו אנרגיה, וחצי הציר הראשי מתקצר. זו דעיכת מסלול.»
  - EN: "What does drag do to the orbit? It takes energy from it, and the semi-major axis shrinks. That is orbital decay."
  - The Earth with a low circular orbit and the air shell shaded. **@אנרגיה / energy:** an energy bar beside it drains a notch per lap. **@מתקצר / shrinks:** the ring's radius shrinks lap after lap (a tight inward spiral; tag 'exaggerated' / 'מוגזם'); the line 'a' on the picture shortens. **@דעיכת / decay:** the term 'orbital decay' / 'דעיכת מסלול'.
- `c2` «במסלול אליפטי כמעט כל הגרר מתרכז ליד הפריגיאה, שם האוויר צפוף בהרבה.»
  - EN: "In an elliptical orbit nearly all the drag is concentrated near perigee, where the air is far denser."
  - **@אליפטי / elliptical:** the orbit becomes an ellipse (perigee 250 km, apogee 1,500 km, to scale). **@הפריגיאה / perigee:** the satellite's drag arrow is drawn only on the short arc near perigee, inside the dense shading; at apogee there is none.
- `c3` «בלימה בפריגיאה מורידה את האפוגיאה, והפריגיאה עצמה כמעט לא זזה. לכן המסלול גם מתעגל.»
  - EN: "Braking at perigee lowers the apogee, while perigee itself hardly moves. So the orbit also becomes rounder."
  - A brake flash at perigee on every lap. **@האפוגיאה / apogee:** the apogee comes down lap after lap; on the graph the C.a line 'apogee' / 'אפוגיאה' falls ('−500 km'). **@זזה / hardly:** the C.d line 'perigee' / 'פריגיאה' stays almost flat ('−10 km'). **@מתעגל / rounder:** the ellipse closes into a circle; from there both lines fall together.
- `c4` (hold 0.4 s) «והפתעה: הלוויין שהגרר בולם מקיף מהר יותר. הבלימה מורידה אותו למסלול נמוך יותר, ומסלול נמוך הוא מסלול מהיר.»
  - EN: "And a surprise: the satellite that drag brakes circles faster. The braking drops it to a lower orbit, and a lower orbit is a faster one."
  - **@מהר / faster:** readouts beside the orbit: 'period' / 'זמן מחזור' counting down and 'speed' / 'מהירות' counting up as the ring shrinks. **@נמוך / lower:** two rings side by side, a higher one and a lower one, each with a satellite at its true rate: the lower one pulls ahead; line 'each km down: +0.5 m/s' / 'כל ק״מ של ירידה: 0.5+ מ׳ בשנייה'.

**D · Lifetime in orbit and re-entry**

- `T3` (silent, 0.6 s). Cross-fade to a graph that fills the frame (kit: lifeGraph, as sim t3-life): lifetime (log axis, days to centuries) against altitude, 200 to 800 km.
- `d1` «כמה זמן יישאר במסלול לוויין שלא מתקנים? בגובה 200 ק״מ כיומיים. בגובה 400, כתשעה חודשים.»
  - EN: "How long does a satellite nobody corrects stay up? At two hundred kilometers, about two days. At four hundred, about nine months."
  - Header 'lifetime in orbit' / 'זמן חיים במסלול' (a typical satellite, a moderate Sun). The curve draws from the low end. **@מאתיים / two:** a dot at 200 km: '2 days' / 'יומיים'. **@ארבע / four:** a dot at 400 km: '9 months' / '9 חודשים'.
- `d2` «בגובה 600 ק״מ כ-20 שנה, ובגובה 800 כ-300 שנה. זמן החיים גדל מהר מאוד עם הגובה.»
  - EN: "At six hundred kilometers, about twenty years, and at eight hundred, about three hundred. Lifetime grows very fast with altitude."
  - **@שש / six:** a dot at 600 km: '20 years' / '20 שנה'. **@שמונה / eight:** a dot at 800 km: '300 years' / '300 שנה'. **@מהר / fast:** a bracket between the dots at 400 and 600 km: '× 25'.
- `d3` (hold 0.4 s) «אבל הכול תלוי בשמש: בגובה 400 ק״מ, בין ארבעה חודשים לחמש שנים. לכן מחשבים טווח, ולא מספר.»
  - EN: "But it all depends on the Sun: at four hundred kilometers, from four months to five years. So you compute a range, not a number."
  - **@בשמש / Sun:** a band opens around the curve, from a stormy Sun (below) to a quiet Sun (above). **@ארבעה / months:** a vertical bracket across the band at 400 km: '4 months to 5 years' / '4 חודשים עד 5 שנים'. **@טווח / range:** chip 'a range, not a number' / 'טווח, לא מספר'. Poster frame.
- `d4` «ככל שהוא יורד האוויר מצטופף, והירידה מאיצה. רוב חייו עוברים עליו למעלה, והסוף מהיר.»
  - EN: "As it sinks the air thickens, and the descent speeds up. It spends most of its life near the top, and the end is quick."
  - An inset graph: one satellite's altitude against time, starting at 500 km (K5.decayPath). **@מאיצה / speeds:** the line bends downward more and more. **@למעלה / top:** its long, almost flat first part is shaded: 'most of its life' / 'רוב החיים'. **@מהיר / quick:** the last steep drop lights in C.d.
- `d5` «בגובה של כ-80 ק״מ הוא מתפרק, ורובו נשרף. זו הכניסה לאטמוספרה.»
  - EN: "At about eighty kilometers it breaks up, and most of it burns. That is re-entry."
  - Close-up over the Earth's limb with a tick at 80 km. **@מתפרק / breaks:** the satellite breaks into pieces at the tick; the pieces leave short bright trails and fade. **@הכניסה / re-entry:** the term 're-entry' / 'כניסה לאטמוספרה'.
- `d6` (hold 0.5 s) «גופים גדולים באמת לא משאירים למזל: פעימת מנוע גדולה מורידה אותם אל אזור ריק באוקיינוס.»
  - EN: "Really big objects aren't left to chance: one large engine burn brings them down over an empty stretch of ocean."
  - A globe turned to the South Pacific (ch04 kit: globe). **@פעימת / burn:** a large object on its ring fires one long burn against its motion (C.d arrow). **@ריק / empty:** its path drops steeply and a narrow debris ellipse lands in the empty ocean, far from every coast; the term 'controlled re-entry' / 'כניסה מבוקרת'.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). The globe fades to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: הגרר פועל נגד התנועה, ותלוי יותר מכול בצפיפות האוויר, שיורדת מהר עם הגובה ועולה כשהשמש פעילה.»
  - EN: "Three things to take away. One: drag acts against the motion, and depends above all on air density, which falls fast with altitude and rises with solar activity."
  - takeaways('Three things to take away' / 'שלושה דברים לקחת מהנושא'). **@אחד / One:** item 1 with a mini satellite and its backward arrow over the mini density line and band: 'F = ½ · C · A · ρ · v²'.
- `e2` «שניים: הגרר מוריד את המסלול ומעגל אותו, והלוויין עצמו מקיף מהר יותר.»
  - EN: "Two: drag lowers the orbit and rounds it, and the satellite itself circles faster."
  - **@שניים / Two:** item 2 with a mini ellipse closing into a smaller circle: 'a and e shrink; the lap gets shorter' / 'a ו-e קטנים; ההקפה מתקצרת'.
- `e3` (hold 0.5 s) «שלושה: זמן החיים גדל מהר מאוד עם הגובה, מימים עד מאות שנים, ובגלל השמש אפשר לחזות אותו רק כטווח.»
  - EN: "Three: lifetime grows very fast with altitude, from days to centuries, and because of the Sun it can only be predicted as a range."
  - **@שלושה / Three:** item 3 with the mini lifetime curve and its band: 'days at 200 km, centuries at 800 km' / 'ימים ב-200 ק״מ, מאות שנים ב-800 ק״מ'.
- `e4` «אז איך נשארים למעלה? מחזירים ללוויין את המהירות שהגרר לקח. לזה צריך מנוע.»
  - EN: "So how do you stay up? You give the satellite back the speed drag took. That takes an engine."
  - The station's sinking line from row a1 returns. **@מחזירים / back:** a forward arrow (C.c) on the station: the line steps back up to 420 km. **@מנוע / engine:** a small thruster flame on the station glyph (ch04 kit: motorIcon).
- `e5` (hold 1.6 s) «בנושא הבא: תמרונים. איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה.»
  - EN: "Next topic: maneuvers. How to move a satellite from orbit to orbit, and what it costs."
  - **@תמרונים / maneuvers:** nextUp('Topic 4' / 'נושא 4', 'Maneuvers: Δv, raising altitude and changing inclination' / 'תמרונים: Δv, העלאת גובה ושינוי נטייה'). **@עולה / costs:** a price tag 'Δv = ?' beside two rings joined by half an ellipse.
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_t4` · סיכום נושא 4: תמרונים

31 rows (25 narrated), 2,523 characters of `say` without niqqud; about 4:18 in English and 3:48 in Hebrew. 51 vocalized words. Poster: row `b5` at 0.9 (the Hohmann transfer to scale: the 420 km ring, the 4,500 km ring, the half ellipse between them and the two forward burns with their prices (839 and 745 m/s)).

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B1: b1, b2, b3; B2: b4, b5, b6; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d4; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline fits. The topic text gives the video two things the outline does not mention: the three rules of a burn (which explain "push forward, not up") and the fuel curve (fuel grows faster than Δv). Suggested outline: "שלושה כללים לפעימה, ו-Δv כמטבע שהדלק גדל מהר ממנו. שתי פעימות קדימה להעלאת גובה, ומה קורה אחרי אחת בלבד. משולש המהירויות של שינוי נטייה, ולמה מעלה אחת עולה כמו מאות קילומטרים של גובה. סולם אחד: מה זול, מה משאירים למשגר, וממה נמנעים."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Topic 4 · Summary' / 'פרק 5 · נושא 4 · סיכום', 'Maneuvers' / 'תמרונים', 'How do you move a satellite from orbit to orbit, and what does it cost?' / 'איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הרביעי: איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?»
  - EN: "A short summary of the fourth topic: how do you move a satellite from orbit to orbit, and what does it cost?"
  - The title card holds; the gold arrow draws.

**A · A burn and delta-v**

- `a1` «תמרון הוא שינוי של המסלול בעזרת מנוע. המנוע פועל זמן קצר, ולכן חושבים עליו כעל פעימה: רגע שבו רק המהירות משתנה.»
  - EN: "A maneuver changes the orbit with an engine. The engine runs briefly, so we treat it as a burn: an instant in which only the velocity changes."
  - The Earth with a circular orbit (C.a) and a satellite. **@תמרון / maneuver:** the term 'maneuver' / 'תמרון' (small gloss: 'in the course book: orbit correction' / 'בספר הקורס: תיקון מסלול'). **@קצר / briefly:** two bars in reading order: 'engine: minutes' / 'מנוע: דקות' (a sliver) and 'one lap: 92 minutes' / 'הקפה: 92 דקות'. **@פעימה / burn:** a flash at one point of the orbit: the velocity arrow jumps longer while the satellite's dot stays where it is; the term 'burn' / 'פעימה'.
- `a2` «שלושה כללים לפעימה: המסלול החדש הוא שוב אליפסה, נקודת הפעימה נשארת עליו, והשינוי מתבטא בצד הנגדי.»
  - EN: "Three rules for a burn: the new orbit is again an ellipse, the burn point stays on it, and the change shows up on the opposite side."
  - Three rule cards in reading order, each drawn on the picture as it appears: **@אליפסה / ellipse:** '1 · again an ellipse' / '1 · שוב אליפסה' (the new orbit draws, C.b). **@נקודת / point:** '2 · the burn point stays on it' / '2 · נקודת הפעימה נשארת' (a gold pin where the old and the new orbit touch). **@הנגדי / opposite:** '3 · the change shows opposite' / '3 · השינוי בצד הנגדי' (the far side of the new orbit lifts away from the old one, a double arrow).
- `a3` «לכן כדי להעלות מסלול לא דוחפים למעלה. דוחפים קדימה, בכיוון התנועה, והצד הנגדי עולה.»
  - EN: "So to raise an orbit you don't push up. You push forward, along the motion, and the opposite side rises."
  - **@למעלה / up:** a ghost arrow on the satellite pointing away from the Earth, 'up' / 'למעלה', struck through (C.d). **@קדימה / forward:** the burn arrow along the motion (C.c), 'forward' / 'קדימה'. **@עולה / rises:** as the arrow grows the far side of the orbit rises.
- `a4` (hold 0.3 s) «גודל התמרון נמדד בשינוי המהירות, Δv, במטר בשנייה. זה המטבע: לכל מעבר יש מחיר, והוא לא תלוי בגודל הלוויין.»
  - EN: "Its size is the change in velocity, delta-v, in meters per second. That is the currency: every transfer has a price, whatever the satellite's size."
  - **@דלתא / delta-v:** 'Δv' in F.DISP(96) with the unit 'm/s' / 'מטר בשנייה'. **@המטבע / currency:** it turns into a price tag hanging on the transfer arrow: 'the currency' / 'המטבע'. **@בגודל / size:** two satellites, a small one and a large one, make the same move; both carry the same tag.

**B · Raising altitude in two burns: the Hohmann transfer**

- `T1` (silent, 0.6 s). Cross-fade to the transfer picture, to scale (kit: transferView, as sim t4-hohmann): 1 px = 50 km, the Earth R = 127 px at the frame's centre; tag 'distances to scale' / 'המרחקים בקנה מידה'.
- `b1` «לוויין במסלול מעגלי בגובה 420 ק״מ צריך לעבור למסלול מעגלי בגובה 4,500 ק״מ.»
  - EN: "A satellite in a circular orbit at four hundred twenty kilometers must move to a circular orbit at forty-five hundred."
  - **@ארבע / four:** the inner ring at 420 km (r = 136 px, C.a) with the satellite moving counter-clockwise; readouts '420 km' and '7.66 km/s' ('ק״מ בשנייה'). **@ארבעת / forty-five:** the outer ring at 4,500 km (r = 217 px, dashed C.c); readout '4,500 km'.
- `b2` «פעימה ראשונה קדימה, 839 מטר בשנייה. המסלול נעשה אליפסה: הפריגיאה בנקודת הפעימה, והאפוגיאה בצד הנגדי, בגובה 4,500.»
  - EN: "A first burn forward, eight hundred thirty-nine meters per second. The orbit becomes an ellipse: perigee at the burn point, apogee opposite, at forty-five hundred kilometers."
  - **@שמונה / eight:** a flash at the left point of the inner ring and a forward arrow (C.c) with the tag 'Δv₁ = 839 m/s'. **@אליפסה / ellipse:** the satellite leaves the ring on the transfer ellipse (C.b). **@הפריגיאה / perigee:** the label 'perigee' / 'פריגיאה' at the burn point. **@והאפוגיאה / apogee:** the ellipse touches the outer ring at the right: 'apogee, 4,500 km' / 'אפוגיאה, 4,500 ק״מ'.
- `b3` (hold 0.3 s) «בלי פעימה נוספת הלוויין יחזור למטה בכל הקפה. באפוגיאה הוא איטי מדי בשביל מסלול מעגלי.»
  - EN: "With no second burn it comes back down every lap. At apogee it is too slow for a circular orbit."
  - **@יחזור / comes:** a ghost satellite runs the whole ellipse twice and comes back down to the burn point each time; lap counter 1, 2. **@איטי / slow:** at apogee two readouts in reading order: 'it has 5.31 km/s' / 'יש לו 5.31 ק״מ בשנייה' (C.d) and 'a circle needs 6.06' / 'מעגל דורש 6.06' (C.c).
- `b4` «פעימה שנייה, 745 מטר בשנייה, שוב קדימה, מרימה את הפריגיאה, והמסלול שוב מעגלי.»
  - EN: "A second burn, seven hundred forty-five meters per second, forward again, lifts perigee, and the orbit is circular again."
  - **@שבע / seven:** a flash at apogee and a forward arrow with the tag 'Δv₂ = 745 m/s'. **@מרימה / lifts:** the perigee side of the path lifts until the path lies on the outer ring. **@מעגלי / circular:** the outer ring turns solid (C.c); the satellite runs on it.
- `b5` (hold 0.4 s) «זה מעבר הוהמן: שתי פעימות, שתיהן קדימה, בהפרש של חצי הקפה. כאן הוא עולה 1,584 מטר בשנייה ונמשך 69 דקות.»
  - EN: "That is a Hohmann transfer: two burns, both forward, half a lap apart. Here it costs fifteen hundred eighty-four meters per second and takes sixty-nine minutes."
  - **@הוהמן / Hohmann:** the term 'Hohmann transfer' / 'מעבר הוהמן'; the two burn marks stay, joined by the half ellipse, with an arc 'half a lap' / 'חצי הקפה'. **@אלף / fifteen:** the sum '839 + 745 = 1,584 m/s'. **@שישים / sixty-nine:** a clock: '69 min' / '69 דקות'. Poster frame.
- `b6` (hold 0.4 s) «במסלול נמוך, כל קילומטר של גובה עולה כחצי מטר בשנייה. עד המסלול הגאוסטציונרי צריך 3,849.»
  - EN: "In low orbit, a kilometer of altitude costs about half a meter per second. Reaching geostationary orbit takes thirty-eight hundred forty-nine."
  - **@כחצי / half:** a close-up of the low ring: a step from 420 to 440 km with the tag '20 km = 11 m/s', and under it '1 km ≈ 0.5 m/s' / '1 ק״מ ≈ 0.5 מטר בשנייה'. **@שלושת / thirty-eight:** the view zooms out until the geostationary ring fits (the low ring hugs the Earth): a long half ellipse and the tag '3,849 m/s', 'more than 5 hours' / 'יותר מחמש שעות'.

**C · Changing inclination**

- `T2` (silent, 0.6 s). Cross-fade to a globe (ch04 kit: globe, R = 130 px) with an inclined ring (kit: orbit3d, C.a).
- `c1` «ומה אם רוצים לשנות את המישור עצמו? את הפעימה נותנים בצומת, מעל קו המשווה, בניצב לכיוון התנועה.»
  - EN: "And to change the plane itself? You burn at the node, over the equator, at right angles to the motion."
  - **@המישור / plane:** a second ring at a larger inclination (dashed C.c), sharing the line of nodes with the first. **@בצומת / node:** a gold dot where both rings meet the equator: 'node' / 'צומת'. **@בניצב / right:** at the dot a burn arrow at right angles to the satellite's velocity arrow (a small right-angle mark).
- `c2` «בשינוי מישור לא מוסיפים מהירות. מסובבים אותה: אותו גודל, כיוון אחר.»
  - EN: "A plane change adds no speed. It turns the velocity: same size, new direction."
  - Beside the globe a velocity triangle (kit: velTriangle, as sim t4-plane). **@מוסיפים / adds:** a C.a arrow 'before' / 'לפני', '7.66 km/s'. **@מסובבים / turns:** a dashed C.a arrow 'after' / 'אחרי' from the same point, the same length, turned by the angle Δi (an arc between them); chip 'same size' / 'אותו גודל'.
- `c3` «המחיר הוא פעמיים המהירות, כפול הסינוס של חצי הזווית. במסלול נמוך, מעלה אחת עולה 134 מטר בשנייה.»
  - EN: "The price is twice the speed, times the sine of half the angle. In low orbit, one degree costs a hundred thirty-four meters per second."
  - **@פעמיים / twice:** the third side (C.c, the burn) closes the triangle, 'what the engine adds' / 'מה שהמנוע מוסיף', and the formula 'Δv = 2 · v · sin(Δi / 2)'. **@אחת / one:** the angle closes to 1°: the triangle is a sliver and the C.c side reads '134 m/s'.
- `c4` «באותו מחיר אפשר להעלות את המסלול ביותר מ-200 ק״מ. ו-60° עולות 7.66 ק״מ בשנייה: כמו שיגור חדש.»
  - EN: "The same price would raise the orbit by more than two hundred kilometers. And sixty degrees cost seven point six six kilometers per second: a whole new launch."
  - **@ממאתיים / two:** a small transfer glyph (two rings and a half ellipse) with the same tag: '134 m/s = +200 km and more' / '134 מטר בשנייה = 200+ ק״מ'. **@ושישים / sixty:** the triangle opens to 60°: its three sides are equal and the C.c side reads '7.66 km/s'. **@שיגור / launch:** a rocket on a pad beside it (ch04 kit: rocketIcon), 'a new launch' / 'שיגור מחדש'.
- `c5` (hold 0.4 s) «לכן את הנטייה קובעים בשיגור. ואם חייבים לסובב, עושים את זה במקום שבו הלוויין איטי: גבוה, באפוגיאה.»
  - EN: "So inclination is set at launch. And if you must turn the plane, do it where the satellite is slow: high up, at apogee."
  - **@בשיגור / launch:** the rocket's trail bends into the ring: chip 'set at launch' / 'נקבעת בשיגור'. **@איטי / slow:** three price tags for ten degrees in reading order, the velocity arrow shorter in each: 'low orbit: 1,335 m/s' / 'מסלול נמוך', 'geostationary altitude: 536' / 'גובה גאוסטציונרי', 'apogee of a transfer orbit: 282' / 'אפוגיאה של מסלול מעבר'.

**D · What is cheap and what is expensive**

- `T3` (silent, 0.6 s). Cross-fade to an empty graph.
- `d1` «וכמה דלק עולה כל זה? הדלק גדל מהר יותר מה-Δv: במנוע הידרזין קטן, 100 מטר בשנייה עולים 4.5% מהמסה, ו-4,000 כבר 84%.»
  - EN: "And what does all this cost in fuel? Fuel grows faster than delta-v: with a small hydrazine engine, a hundred meters per second cost four and a half percent of the mass, and four thousand, eighty-four."
  - (kit: fuelGraph, as sim t4-fuel.) **@מהר / faster:** a graph of the fuel's share of the satellite's mass against Δv, 0 to 4,000 m/s, for a hydrazine engine: the curve bends upward and then flattens toward 100 %; above it a bar 'one ton of satellite' / 'טון אחד של לוויין' with its fuel part in C.d. **@מאה / hundred:** a dot at 100 m/s: '4.5%'; the bar's fuel part is a sliver. **@וארבעת / thousand:** a dot at 4,000 m/s: '84%'; nearly the whole bar is tank.
- `d2` «שמים הכול על סולם אחד. העלאה של 20 ק״מ במסלול נמוך: 11 מטר בשנייה, חצי אחוז מהמסה.»
  - EN: "Put it all on one scale. Raising a low orbit by twenty kilometers: eleven meters per second, half a percent of the mass."
  - The graph folds down into a horizontal ladder (kit: priceLadder): Δv from 0.5 to 4,000 m/s on a log scale, growing to the right, with a second row under it for the fuel share (the curve of row d1 becomes that row). **@סולם / scale:** the ladder's first rung, 'one kilometer up: 0.56 m/s · 0.03%' / 'קילומטר אחד: 0.56 מטר בשנייה · 0.03%' (dim). **@עשרים / twenty:** the rung '420 → 440 km: 11 m/s · 0.5%' lights in C.c.
- `d3` «שינוי נטייה של עשר מעלות: 1,335 מטר בשנייה, כמעט חצי מהלוויין. המעבר למסלול הגאוסטציונרי: 83%.»
  - EN: "A ten-degree inclination change: thirteen hundred thirty-five meters per second, nearly half the satellite. The transfer to geostationary orbit: eighty-three percent."
  - The middle rungs appear dim ('1°: 134 m/s · 6%', '420 → 800 km: 206 m/s · 9%'). **@עשר / ten-degree:** the rung '10° in low orbit: 1,335 m/s' / '10° במסלול נמוך' lights in C.d. **@חצי / half:** its fuel bar: '46%'. **@המעבר / transfer:** the last rung, '420 km → GEO: 3,849 m/s · 83%', lights in C.b.
- `d4` (hold 0.5 s) «תיקוני גובה קטנים זולים מאוד. מעברים רחוקים משאירים למשגר. ומשינוי מישור נמנעים בכל דרך.»
  - EN: "Small altitude corrections are very cheap. Long transfers are left to the launcher. And a plane change is avoided any way you can."
  - Three verdict chips over the ladder, each over its rungs: **@זולים / cheap:** 'cheap: hundreds of them' / 'זול: מאות כאלה' (C.c). **@למשגר / launcher:** 'left to the launcher' / 'משאירים למשגר' (C.b). **@נמנעים / avoided:** 'avoided' / 'נמנעים' (C.d).

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). The ladder fades to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: תמרון הוא שינוי מהירות בפעימה קצרה, והמחיר שלו נמדד ב-Δv.»
  - EN: "Three things to take away. One: a maneuver is a change of velocity in a short burn, priced in delta-v."
  - takeaways('Three things to take away' / 'שלושה דברים לקחת מהנושא'). **@אחד / One:** item 1 with a mini orbit, a burn flash and a price tag 'Δv', and the mini fuel curve.
- `e2` «שניים: ממסלול מעגלי אחד לאחר עוברים בשתי פעימות קדימה, בהפרש של חצי הקפה: מעבר הוהמן.»
  - EN: "Two: from one circular orbit to another you go in two forward burns, half a lap apart: a Hohmann transfer."
  - **@שניים / Two:** item 2 with the mini transfer: two rings, the half ellipse and two forward arrows; '1 km ≈ 0.5 m/s' under it.
- `e3` (hold 0.5 s) «שלושה: שינוי נטייה נותנים בצומת, בניצב למסלול, והוא התמרון היקר ביותר: 134 מטר בשנייה על כל מעלה.»
  - EN: "Three: an inclination change is made at the node, at right angles to the orbit, and it is the costliest maneuver: a hundred thirty-four meters per second per degree."
  - **@שלושה / Three:** item 3 with the mini velocity triangle and 'Δv = 2 · v · sin(Δi / 2)'; '1° = 134 m/s'.
- `e4` «ואם כל תמרון עולה דלק, והדלק סופי, כמה זמן אפשר להחזיק לוויין במקומו?»
  - EN: "And if every maneuver costs fuel, and fuel is finite, how long can you hold a satellite in place?"
  - **@דלק / fuel:** a satellite with a fuel gauge that drops a notch with each small burn flash. **@זמן / long:** a calendar strip under it (ch04 kit: calendarStrip) running on, with a question mark at its end.
- `e5` (hold 1.6 s) «בנושא הבא: תחזוקת מסלול, ומה עושים כשהדלק נגמר.»
  - EN: "Next topic: station keeping, and what you do when the fuel runs out."
  - **@תחזוקת / keeping:** nextUp('Topic 5' / 'נושא 5', 'Station keeping and end-of-life disposal' / 'תחזוקת מסלול וסילוק בסוף החיים'). **@נגמר / runs:** the gauge reaches empty.
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_t5` · סיכום נושא 5: תחזוקת מסלול וסילוק בסוף החיים

30 rows (24 narrated), 2,394 characters of `say` without niqqud; about 4:14 in English and 3:40 in Hebrew. 38 vocalized words. Poster: row `a3` at 0.6 (the sawtooth of the space station's altitude over a year, with the reboost arrows and the yearly price (about 15 m/s)).

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4; C: c1, c2, c3, c4; D1: d1, d2, d3; D2: d4, d5, d6; E: e1, e2, e3, e4, e5.

Outline in `data/00-meta.json`: The meta outline fits the video exactly. One wording note: the outline says "down within five or 25 years"; the video says where each number comes from (25: the international guidelines; 5: the new rules in the United States and in Europe), as the topic text does. Suggested outline: "שיני המסור של תחנת החלל, התיבה של לוויין גאוסטציונרי, ותקציב Δv שקובע את אורך החיים. ובסוף מפנים את המסלול: למטה אל האטמוספרה (25 שנים לפי ההנחיות הבין-לאומיות, חמש לפי הכללים החדשים), או למעלה למסלול קבורה, ותמיד פסיבציה."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Topic 5 · Summary' / 'פרק 5 · נושא 5 · סיכום', 'Station keeping and disposal' / 'תחזוקת מסלול וסילוק', 'How much fuel does staying in place take, and what do you do when it runs out?' / 'כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא החמישי: כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?»
  - EN: "A short summary of the fifth topic: how much fuel does staying in place take, and what do you do when it runs out?"
  - The title card holds; the gold arrow draws.

**A · Keeping a low orbit**

- `a1` «לוויין פעיל אינו נמצא במסלול שלו. הוא מוחזק בו: ההפרעות דוחפות אותו החוצה, והוא חוזר בפעימות קטנות. זו תחזוקת מסלול.»
  - EN: "An active satellite isn't just in its orbit. It is held there: perturbations push it out, and small burns bring it back. That is station keeping."
  - A satellite on a ring around the Earth. **@מוחזק / held:** small arrows in three colours push it off the ring line (backward C.d, sideways C.b, outward C.e); a thin band around the ring marks 'where it must stay' / 'איפה שצריך להישאר'. **@בפעימות / burns:** small burn flashes bring it back each time it nears the band's edge. **@תחזוקת / keeping:** the term 'station keeping' / 'תחזוקת מסלול' in F.DISP(56).
- `a2` «במסלול נמוך האויב הוא הגרר. תחנת החלל מאבדת כ-70 מטר ביום, ופעימה קדימה מחזירה אותה למעלה: הרמת מסלול.»
  - EN: "In low orbit the enemy is drag. The space station loses about seventy meters a day, and a forward burn lifts it back: a reboost."
  - (kit: sawtooth, as sim t5-reboost.) A graph of the station's altitude against the days of one year. **@הגרר / drag:** the station glyph with its backward drag arrow. **@כשבעים / seventy:** the line sinks from its top value; readout '−70 m a day' / '70 מ׳ ביום'. **@הרמת / reboost:** a forward arrow (C.c) on the station and the line steps straight up; the term 'reboost' / 'הרמת מסלול'.
- `a3` «גרף הגובה שלה נראה כמו שיני מסור: שתיים או שלוש הרמות בשנה, כ-15 מטר בשנייה. בשנת שיא של השמש, 40.»
  - EN: "Its altitude graph is a sawtooth: two or three reboosts a year, about fifteen meters per second. In a peak solar year, forty."
  - **@מסור / sawtooth:** the whole year draws: three teeth, a C.c arrow under each step. Poster frame. **@כחמישה / fifteen:** a total at the reading-order end: '≈ 15 m/s a year' / 'כ-15 מטר בשנייה לשנה'. **@ארבעים / forty:** a small Sun dial turns to 'peak' / 'שיא': the teeth get steeper and more frequent (almost 200 m a day), and the total counts up to '40'.
- `a4` (hold 0.4 s) «גבוה יותר זה זול יותר: כ-8 מטר בשנייה לשנה בגובה 500 ק״מ, ופחות ממטר אחד בגובה 700.»
  - EN: "Higher is cheaper: about eight meters per second a year at five hundred kilometers, and less than one at seven hundred."
  - Three thin strips stacked by altitude, each with its own sawtooth and yearly price: '420 km: 15' stays; **@כשמונה / eight:** '500 km: 8' (shallower teeth); **@ופחות / less:** '700 km: under 1' / '700 ק״מ: פחות מ-1' (an almost flat line).

**B · Keeping station in the geostationary orbit**

- `T1` (silent, 0.6 s). Cross-fade to the sky seen from the ground (kit: geoBox, as sim t5-box): a dark sky panel with a faint grid in tenths of a degree.
- `b1` «לוויין גאוסטציונרי עומד במקומו רק מפני שמחזיקים אותו. יש לו תיבה בשמיים: עשירית מעלה לכל כיוון, כ-74 ק״מ.»
  - EN: "A geostationary satellite stands still only because it is held. It has a box in the sky: a tenth of a degree each way, about seventy-four kilometers."
  - **@שמחזיקים / held:** a rooftop dish (ch04 kit: dishIcon) at the bottom with its fixed sight line to a gold satellite dot. **@תיבה / box:** a square box around the dot: '±0.1°'; the term 'station-keeping box' / 'תיבת העמדה'. **@כשבעים / seventy-four:** a dimension line along one side: '≈ 74 km' / 'כ-74 ק״מ'.
- `b2` «השמש והירח מטים את המישור שלו, כ-0.85° בשנה, והוא מתחיל לעלות ולרדת בשמיים. התיקון: תחזוקת צפון-דרום.»
  - EN: "The Sun and the Moon tilt its plane, about zero point eight five degrees a year, and it starts to ride up and down in the sky. The fix: north-south keeping."
  - **@מטים / tilt:** a Sun disc and a Moon icon at the sky's edge; an inset of the ring edge-on, tipping: 'i: +0.85° a year' / '0.85°+ בשנה'. **@לעלות / ride:** in the box the dot swings up and down once a day, a little further each week, until it crosses the top and bottom edges (a week counter). **@התיקון / fix:** two short burn arrows, up and down, bring the swing back to a point: 'north-south keeping' / 'תחזוקת צפון-דרום'.
- `b3` «הצורה של קו המשווה סוחפת אותו לאורך הטבעת, אל אחת משתי נקודות יציבות. התיקון: תחזוקת מזרח-מערב.»
  - EN: "The shape of the equator drags it along the ring, toward one of two stable points. The fix: east-west keeping."
  - **@סוחפת / drags:** the dot drifts sideways and leaves the box through its side. **@יציבות / stable:** an inset: the ring seen from above the pole, the equator under it drawn slightly oval (tag 'exaggerated' / 'מוגזם'), with two marked points: '75° E' / '75° מזרח' and '105° W' / '105° מערב'; the drifting dot slides toward the nearer one. **@התיקון / fix:** two short burn arrows, left and right, hold it: 'east-west keeping' / 'תחזוקת מזרח-מערב'.
- `b4` (hold 0.4 s) «המחיר: כ-46 מטר בשנייה לשנה לצפון-דרום, ועד 1.7 למזרח-מערב. כמעט כל הדלק הולך על השמש והירח.»
  - EN: "The price: about forty-six meters per second a year north-south, and up to one point seven east-west. Nearly all the fuel goes to the Sun and the Moon."
  - Two price bars in reading order under the box: **@כארבעים / forty-six:** 'north-south: 46 m/s a year' / 'צפון-דרום: 46 מטר בשנייה לשנה' (a long bar). **@אחד / one:** 'east-west: up to 1.7' / 'מזרח-מערב: עד 1.7' (a sliver). **@הדלק / fuel:** the Sun and Moon icons settle on the long bar.

**C · The delta-v budget**

- `T2` (silent, 0.6 s). Cross-fade to a satellite with a visible tank (core.js: saticon) over an empty bar.
- `c1` «לוויין משוגר עם כמות דלק קבועה, ואי אפשר לתדלק אותו. הדלק הזה הוא תקציב Δv, וכל תמרון יורד ממנו.»
  - EN: "A satellite is launched with a fixed amount of fuel, and can't be refueled. That fuel is its delta-v budget, and every maneuver draws on it."
  - **@קבועה / fixed:** the tank's gauge reads full; a fuel-pump glyph beside it is struck through. **@תקציב / budget:** the fuel pours into the bar (kit: budgetBar): 'Δv budget' / 'תקציב Δv', with slices labelled in reading order 'reaching the orbit' / 'הגעה למסלול', 'keeping, year by year' / 'תחזוקה, שנה אחרי שנה', 'avoidance' / 'התחמקות', 'disposal' / 'פינוי'. **@תמרון / maneuver:** a small burn flash on the satellite and one slice empties.
- `c2` «לוויין תקשורת גאוסטציונרי שמתוכנן ל-15 שנה צריך 750 מטר בשנייה רק כדי להישאר בתיבה.»
  - EN: "A geostationary communications satellite planned for fifteen years needs seven hundred fifty meters per second just to stay in its box."
  - **@לחמש / fifteen:** fifteen yearly slices tick into the 'keeping' part of the bar, each '50'. **@שבע / seven:** their sum: '15 × 50 = 750 m/s'.
- `c3` «במנוע הידרזין זה 29% מהמסה שלו. במנוע חשמלי, פחות מ-5%.»
  - EN: "With a hydrazine engine that is twenty-nine percent of its mass. With an electric engine, under five percent."
  - Two mass bars in reading order, each 'one satellite' / 'לוויין אחד' with its fuel part in C.d: **@עשרים / twenty-nine:** 'hydrazine: 29%' / 'הידרזין: 29%'. **@חשמלי / electric:** 'electric: under 5%' / 'חשמלי: פחות מ-5%'.
- `c4` (hold 0.4 s) «כשהדלק נגמר, המשימה נגמרת, גם אם כל המכשירים עובדים. ברוב המשימות הדלק הוא שקובע את הסוף.»
  - EN: "When the fuel runs out, the mission ends, even if every instrument works. In most missions it is fuel that sets the end."
  - **@נגמר / runs:** the budget bar's last keeping slice empties; the tank gauge reads zero. **@המכשירים / instrument:** a row of small C.c status lights on the satellite stays lit. **@הסוף / end:** a calendar strip (ch04 kit: calendarStrip) stops at year 15 with the chip 'fuel sets the end' / 'הדלק קובע את הסוף'.

**D · End of life: clear the orbit**

- `T3` (silent, 0.6 s). Cross-fade to the Earth with a ring at 800 km, to scale (kit: disposalView, as sim t5-disposal).
- `d1` «לוויין שנגמר לו הדלק לא נעלם. בגובה 800 ק״מ הוא יישאר במסלול מאות שנים, בלי שליטה, ויסכן לוויינים אחרים.»
  - EN: "A satellite out of fuel doesn't vanish. At eight hundred kilometers it stays in orbit for centuries, uncontrolled, a danger to other satellites."
  - **@נעלם / vanish:** a grey satellite on the ring, tumbling slowly, its lights off. **@שנים / centuries:** a year counter beside it races through decades to '280 years' / '280 שנה'. **@ויסכן / danger:** two other rings cross near its path; a C.d warning flash where they come close.
- `d2` «לכן בסוף החיים מפנים את המסלול. במסלול נמוך מספיקה פעימת בלימה אחת שמורידה את הפריגיאה, והגרר עושה את השאר.»
  - EN: "So at the end of its life you clear the orbit. In low orbit one braking burn that lowers the perigee is enough, and drag does the rest."
  - **@מפנים / clear:** the term 'post-mission disposal' / 'סילוק בסוף החיים'. **@בלימה / braking:** the satellite, still alive, fires one burn against its motion (C.d arrow); the opposite side of its orbit drops into the shaded air: 'perigee' / 'פריגיאה'. **@והגרר / drag:** a drag flash at perigee on every lap; the apogee comes down lap after lap until the path ends in the air.
- `d3` «ההנחיות הבין-לאומיות: לא יותר מ-25 שנים במסלול. הכללים החדשים בארצות הברית ובאירופה: 5 שנים.»
  - EN: "The international guidelines: no more than twenty-five years in orbit. The new rules in the United States and in Europe: five years."
  - The lifetime graph of the topic 3 video returns small (lifetime against altitude). **@מעשרים / twenty-five:** a dashed line at 25 years: 'international guidelines (IADC, 2025)' / 'ההנחיות הבין-לאומיות (IADC, 2025)'. **@חמש / five:** a dashed line at 5 years: 'United States (FCC), Europe (ESA)' / 'ארצות הברית (FCC), אירופה (ESA)'. Footnote in C.muted: 'as of December 2026' / 'נכון לדצמבר 2026'.
- `d4` «בגובה 800 ק״מ, פעימה של 116 מטר בשנייה מקצרת 280 שנה לחמש שנים.»
  - EN: "At eight hundred kilometers, a burn of a hundred sixteen meters per second turns two hundred eighty years into five."
  - The graph changes (as sim t5-disposal): years left in orbit (log axis) against the size of the braking burn, for 800 km, with the two dashed lines. **@ושישה / sixteen:** a dot slides down the curve from '0 m/s: 280 years' to '116 m/s'. **@לחמש / five:** it lands on the 5-year line: '5 years' / '5 שנים', '≈ 5% of the mass' / 'כ-5% מהמסה'.
- `d5` «ממסלול גאוסטציונרי אי אפשר לרדת. מעלים את הלוויין כ-300 ק״מ מעל הטבעת, למסלול קבורה, ב-11 מטר בשנייה.»
  - EN: "From geostationary orbit you can't come down. You raise the satellite about three hundred kilometers above the ring, to a graveyard orbit, for eleven meters per second."
  - The geostationary ring from above the pole with its dots (ch04 kit: poleView, geoBelt). **@לרדת / down:** a long arrow from one satellite down to the Earth, tagged '1,500 m/s', struck through. **@קבורה / graveyard:** the satellite steps outward to a dashed ring just above the belt (the 300 km gap drawn 10 times too wide; tag): 'graveyard orbit' / 'מסלול קבורה'. **@באחד / eleven:** the tag '11 m/s ≈ three months of keeping' / '11 מטר בשנייה ≈ שלושה חודשי תחזוקה'.
- `d6` (hold 0.5 s) «ובכל מסלול, הצעד האחרון הוא פסיבציה: מרוקנים את הדלק והלחץ ומנתקים את הסוללות, כדי שהלוויין לא יתפוצץ.»
  - EN: "And in every orbit, the last step is passivation: empty the fuel and the pressure and disconnect the batteries, so the satellite can't explode."
  - A cut-away satellite. **@פסיבציה / passivation:** the term 'passivation' / 'פסיבציה'. **@מרוקנים / empty:** its tank vents through a small nozzle and the gauge falls to zero. **@הסוללות / batteries:** a switch opens between the battery (ch04 kit: batteryIcon) and the solar panels; a small check mark.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). The cut-away fades to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: כל לוויין פעיל מתקן את המסלול שלו שוב ושוב. למטה נגד הגרר, ובמסלול גאוסטציונרי נגד השמש והירח.»
  - EN: "Three things to take away. One: every active satellite corrects its orbit again and again. Down low against drag, and in geostationary orbit against the Sun and the Moon."
  - takeaways('Three things to take away' / 'שלושה דברים לקחת מהנושא'). **@אחד / One:** item 1 with a mini sawtooth and a mini box: 'low orbit: drag' / 'מסלול נמוך: גרר'; 'GEO: about 50 m/s a year' / 'GEO: כ-50 מטר בשנייה לשנה'.
- `e2` «שניים: הדלק הוא תקציב Δv סופי, ובדרך כלל הוא שקובע את אורך החיים.»
  - EN: "Two: fuel is a finite delta-v budget, and it usually sets the length of life."
  - **@שניים / Two:** item 2 with the mini budget bar, its last slice marked 'disposal' / 'פינוי' and kept aside.
- `e3` (hold 0.5 s) «שלושה: בסוף החיים מפנים את המסלול. לוויין נמוך מורידים אל האטמוספרה, לוויין גאוסטציונרי מעלים למסלול קבורה, ואת שניהם מנטרלים.»
  - EN: "Three: at the end of life you clear the orbit. A low satellite is brought down into the atmosphere, a geostationary one is raised to a graveyard orbit, and both are made safe."
  - **@שלושה / Three:** item 3 with two mini exits: a low ring with an arrow down into the air ('25 years; 5 years' / '25 שנים; 5 שנים') and the geostationary ring with a step up ('+300 km').
- `e4` «עד כאן ההפרעות היו אויב שנלחמים בו בדלק. אבל את הקצב שלהן אפשר לחשב מראש.»
  - EN: "So far perturbations were an enemy you fight with fuel. But their rates can be computed in advance."
  - **@אויב / enemy:** the three small perturbation arrows of row a1 return around a satellite, a fuel gauge beside them. **@לחשב / computed:** the arrows turn into a small timetable: 'ΔΩ: ° a day', 'Δω: ° a day', each with a clock glyph.
- `e5` (hold 1.6 s) «בנושא הבא: איך גורמים להפרעות לעבוד בשבילנו.»
  - EN: "Next topic: how to make perturbations work for you."
  - nextUp('Topic 6' / 'נושא 6', 'Using orbital perturbations' / 'שימושים בהפרעות מסלול'). **@לעבוד / work:** the fuel gauge fades and a ring with a small Sun and a lock (ch04 kit: lockIcon) takes its place.
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_t6` · סיכום נושא 6: שימושים בהפרעות מסלול

29 rows (23 narrated), 2,544 characters of `say` without niqqud; about 4:16 in English and 3:49 in Hebrew. 54 vocalized words. Poster: row `a4` at 0.95 (the orbit plane seen from above the north pole, turning east together with the direction to the Sun, and the local-time graph as one straight line at 10:30 (97.8° at 600 km)).

Takes (the same in both languages): A1: s1, a1, a2, a3; A2: a4, a5, a6; B: b1, b2, b3, b4; C: c1, c2, c3, c4; D: d1, d2, d3, d4; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: The meta outline promises "the book's calculation, step by step, and one table that sums up all the perturbations". The video keeps both, and adds the two things the topic text adds to the book: the frozen orbit as two perturbations that cancel, and the plane change bought with precession instead of fuel. Suggested outline: "הפרעות פועלות בקצב ידוע מראש, ולכן אפשר לרתום אותן. הפחיסות מסובבת את המישור יחד עם השמש (97.8° בגובה 600 ק״מ), מתקנת את גובה הנעילה לפי הנטייה, ויחד עם האי-סימטריה בין צפון לדרום מקפיאה את הפריגיאה. ובסוף: שינוי מישור בלי דלק, וטבלה אחת של במה נלחמים ובמה משתמשים."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Topic 6 · Summary' / 'פרק 5 · נושא 6 · סיכום', 'Using orbital perturbations' / 'שימושים בהפרעות מסלול', 'How do you make perturbations work for you?' / 'איך גורמים להפרעות לעבוד בשבילנו?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השישי: איך גורמים להפרעות לעבוד בשבילנו?»
  - EN: "A short summary of the sixth topic: how do you make perturbations work for you?"
  - The title card holds; the gold arrow draws.

**A · The sun-synchronous orbit: the calculation**

- `a1` «הפרעות אינן רעש אקראי: הקצב שלהן ידוע מראש, ותלוי בגובה ובנטייה. לכן אפשר לבחור מסלול שההפרעות שומרות עליו.»
  - EN: "Perturbations aren't random noise: their rates are known in advance, set by altitude and inclination. So you can choose an orbit that the perturbations keep for you."
  - The small timetable that closed the topic 5 video: **@מראש / advance:** two rows with clock glyphs, 'ΔΩ: ° a day' / 'ΔΩ: ° ביום' and 'Δω: ° a day' / 'Δω: ° ביום', the numbers steady. **@בגובה / altitude:** two dials beside it, 'altitude' / 'גובה' and 'inclination' / 'נטייה'; turning them changes the numbers. **@שומרות / keep:** a satellite on its ring with the belt arrows (C.b) now drawn as hands that hold the ring in place; chip 'for free' / 'בחינם'.
- `a2` «מסלול הליוסינכרוני צריך זווית קבועה מול השמש. הכיוון אל השמש מתקדם מזרחה 360° בשנה, קצת פחות ממעלה ביום.»
  - EN: "A sun-synchronous orbit needs a fixed angle to the Sun. The Sun's direction moves east, three hundred sixty degrees a year, a little under one degree a day."
  - (kit: ssoView, as sim t6-sso; ch04 kit: sunScene, sunDisc.) The Earth seen from above the north pole; the orbit plane is a line through it (C.b), the direction to the Sun a gold ray. **@זווית / angle:** the angle between them is marked with an arc and a lock; the term 'sun-synchronous orbit' / 'מסלול הליוסינכרוני'; a clock chip '10:30'. **@מזרחה / east:** a month counter runs and the gold ray turns counter-clockwise (east): '360° a year' / '360° בשנה'. **@ממעלה / under:** readout '0.9856° a day' / '0.9856° ביום'.
- `a3` «מישור קוטבי לא מסתובב, ושעת המעבר שלו בורחת: שעתיים בכל חודש.»
  - EN: "A polar plane doesn't turn, and its crossing time slips: two hours every month."
  - A second panel in reading order: the local-time graph (crossing time against the months of one year), a dashed line at 10:30. **@קוטבי / polar:** chip 'i = 90°'; the plane line stays on its grey dashed start while the gold ray keeps turning; the arc between them opens. **@שעתיים / two:** the graph line slopes away from 10:30: '−2 hours a month' / 'שעתיים בכל חודש'; after three months the dot reads '4:30'.
- `a4` «כדי שהמישור יסתובב מזרחה צריך מסלול נסוג, מעט מעבר ל-90°. מנוסחת הפרצסיה, בגובה 600 ק״מ: 97.8°.»
  - EN: "For the plane to turn east you need a retrograde orbit, just past ninety degrees. From the precession formula, at six hundred kilometers: ninety-seven point eight degrees."
  - **@נסוג / retrograde:** the inclination chip slides past 90° and turns to 'retrograde' / 'נסוג'; the plane line starts to turn counter-clockwise, at first too slowly. **@מנוסחת / formula:** formulaCard: '0.9856 = −7.27 · cos i' (from ΔΩ = −2.06474·10¹⁴ · a⁻³·⁵ · cos i). **@תשעים / ninety-seven:** 'i = 97.8°': the plane line now turns exactly with the gold ray, the arc stays locked, and the graph redraws as one flat line at 10:30 for the whole year. Poster frame.
- `a5` «בנוסחה מציבים את המרחק ממרכז כדור הארץ, 6,978 ק״מ, ולא את הגובה.»
  - EN: "The formula takes the distance from the Earth's center, sixty-nine hundred seventy-eight kilometers, not the altitude."
  - **@המרחק / distance:** in the formula card the letter 'a' lights; a small Earth with a radius line from the centre to the orbit. **@ששת / sixty-nine:** 'a = 6,378 + 600 = 6,978 km' / 'a = 6,378 + 600 = 6,978 ק״מ'. **@הגובה / altitude:** a second line in C.muted: 'with 600: 90.0°' / 'עם 600: 90.0°', struck through (gloss: 'the course book's example writes 600' / 'בדוגמה שבספר הקורס מוצב 600').
- `a6` (hold 0.4 s) «האיזון עדין: עשירית מעלה בנטייה היא 19 דקות בשנה. לכן המנוע מתקן סטיות קטנות, ואת המישור מסובבת הפחיסות, בלי דלק.»
  - EN: "The balance is delicate: a tenth of a degree of inclination is nineteen minutes a year. So the engine trims small drifts, and the oblateness turns the plane, with no fuel."
  - **@עשירית / tenth:** the chip reads 'i + 0.1°' and the flat line tips a little: '19 minutes a year' / '19 דקות בשנה'. **@המנוע / engine:** a small burn flash on the satellite (C.c) and the line is flat again; chip 'engine: small corrections' / 'מנוע: תיקונים קטנים'. **@הפחיסות / oblateness:** the belt on the Earth lights (C.b) with the tag '360° a year, no fuel' / '360° בשנה, בלי דלק'.

**B · The repeat ground track orbit: the precession correction**

- `T1` (silent, 0.6 s). Cross-fade to the world map (ch04 kit: worldMap).
- `b1` «במסלול נעול העקבה חוזרת על עצמה: הלוויין משלים מספר שלם של הקפות במספר שלם של ימים.»
  - EN: "In a repeat ground track orbit the track repeats: the satellite completes a whole number of laps in a whole number of days."
  - **@העקבה / track:** a ground track draws on the map lap after lap and closes on its own start (a gold pin); the term 'repeat ground track orbit' / 'מסלול נעול'. **@הקפות / laps:** a lap counter stops at a whole number. **@ימים / days:** a day counter stops at a whole number; example chip from chapter 4: '143 laps · 10 days' / '143 הקפות · 10 ימים'.
- `b2` «העקבה זזה כי כדור הארץ מסתובב ביחס למישור המסלול. ואם המישור עצמו מסתובב, הסיבוב הזה כבר לא נמשך 24 שעות.»
  - EN: "The track shifts because the Earth turns relative to the orbit plane. And if the plane itself turns, that turn no longer takes twenty-four hours."
  - The view from above the north pole returns: the Earth with one marked meridian, the orbit plane as a line. **@ביחס / relative:** the Earth turns counter-clockwise under the fixed line; an arc from the line to the meridian closes after one turn. **@עצמו / itself:** the plane line itself starts to turn slowly (C.b arrow). **@עשרים / twenty-four:** a stopwatch on the arc: '24:00' flickers to '≠ 24 h' / '≠ 24 שעות'.
- `b3` «רק במסלול הליוסינכרוני זה 24 שעות בדיוק. מול המישור של תחנת החלל: 23 שעות ו-37 דקות.»
  - EN: "Only in a sun-synchronous orbit is it exactly twenty-four hours. Against the space station's plane: twenty-three hours thirty-seven minutes."
  - Two pole views in reading order. **@הליוסינכרוני / sun-synchronous:** 'sun-synchronous' / 'הליוסינכרוני': the plane turns east with the Sun, about 1° a day; stopwatch '24 h 00 min' / '24 שעות'. **@תחנת / plane:** 'the space station, 51.6°' / 'תחנת החלל, 51.6°': the plane turns the other way, '5° a day west' / '5° ביום מערבה', toward the oncoming meridian. **@ושלוש / twenty-three:** its stopwatch stops early: '23 h 37 min' / '23 שעות ו-37 דקות'.
- `b4` (hold 0.4 s) «לכן גובה הנעילה תלוי בנטייה: 15 הקפות ביום ננעלות ב-562 ק״מ בנטייה הליוסינכרונית, וב-497 בנטייה של תחנת החלל.»
  - EN: "So the lock altitude depends on inclination: fifteen laps a day lock at five hundred sixty-two kilometers for a sun-synchronous inclination, and at four ninety-seven for the station's."
  - (kit: lockLadder, as sim t6-lock.) Two altitude ladders, one above the other: 'a perfect sphere' / 'כדור מושלם' (ticks at 16, 15, 14 laps a day; 15 at 554 km) and 'the real Earth' / 'כדור הארץ האמיתי'; slanted lines join each tick to its corrected place. **@תלוי / depends:** an inclination slider moves and the lower ticks slide. **@ננעלות / lock:** at 'i = 98°' the tick '15' sits at '562 km' / '562 ק״מ'. **@ובארבע / four:** at 'i = 51.6°' it slides to '497 km' / '497 ק״מ'; the slanted line is now long: '57 km'.

**C · The frozen orbit: two perturbations that cancel**

- `T2` (silent, 0.6 s). Cross-fade to the orbit seen from the side, north up (kit: frozenPushes, as sim t6-frozen; ch04 kit: frozenGraph).
- `c1` «גם האליפסה מסתובבת: בנטייה של כ-98° הפחיסות דוחפת את הפריגיאה אחורה, כמעט 3° ביום, והלוויין חולף מעל אותו מקום פעם נמוך ופעם גבוה.»
  - EN: "The ellipse turns too: near ninety-eight degrees the oblateness pushes perigee backward, almost three degrees a day, so the satellite passes the same place now low, now high."
  - **@מסתובבת / turns:** a near-polar ellipse around the Earth (tag 'exaggerated' / 'מוגזם'), its perigee dot (C.d) creeping around the orbit against the satellite's motion. **@אחורה / backward:** a C.b arrow at the perigee, 'oblateness: almost 3° a day, backward' / 'פחיסות: כמעט 3° ביום, אחורה'. **@נמוך / low:** a pin on the ground at latitude 32°; two passes over it, one near perigee and one near apogee, with a height bar that changes between them.
- `c2` «כדור הארץ גם לא סימטרי בין צפון לדרום: הוא מעט בצורת אגס. את זה מודד J3, קטן פי 430 מ-J2.»
  - EN: "The Earth is also not symmetric north to south: it is slightly pear-shaped. J three measures that, four hundred thirty times smaller than J two."
  - **@סימטרי / symmetric:** the Earth's outline with a dashed mirror line along the equator; the two halves do not match. **@אגס / pear-shaped:** the outline swells into a slight pear (tag 'much exaggerated' / 'מוגזם מאוד'). **@ג׳יי / J:** two bars in reading order: 'J2' (long, C.b) and 'J3' (a sliver, C.a): '430 times smaller' / 'קטן פי 430'.
- `c3` «כשהפריגיאה מעל הנקודה הצפונית של המסלול, האי-סימטריה דוחפת אותה קדימה, וחזק יותר ככל שהמסלול עגול יותר.»
  - EN: "With perigee over the orbit's northernmost point, the asymmetry pushes it forward, harder the rounder the orbit."
  - **@הצפונית / northernmost:** the perigee dot is set at the top of the side view, over the north. **@קדימה / forward:** a second arrow at the perigee, pointing the other way (C.a): 'north-south asymmetry: forward' / 'אי-סימטריה: קדימה'. **@עגול / rounder:** an eccentricity slider moves toward a rounder orbit and the C.a arrow grows while the C.b arrow stays the same length.
- `c4` (hold 0.4 s) «באקסצנטריות של כאלפית שתי הדחיפות שוות, והפריגיאה עומדת במקומה: מסלול קפוא. שתי ההפרעות פועלות במלוא הכוח, ומבטלות זו את זו.»
  - EN: "At an eccentricity of about a thousandth the two pushes are equal, and perigee stands still: a frozen orbit. Both perturbations act at full strength, and cancel each other."
  - Two bars under the picture, one to each side of a zero line: 'backward' / 'אחורה' (C.b) and 'forward' / 'קדימה' (C.a), in degrees a day. **@כאלפית / thousandth:** the slider stops at 'e ≈ 0.001' and the bars are the same length; the perigee dot stays at the top, a small lock on it. **@קפוא / frozen:** the term 'frozen orbit' / 'מסלול קפוא'; the two passes over the pin now show the same height bar: 'the same altitude on every pass' / 'אותו גובה בכל מעבר'. **@ומבטלות / cancel:** the two bars pulse at full length, each tagged '≈ 3° a day' / 'כ-3° ביום', with the sum line '−3 + 3 = 0'.

**D · Precession instead of fuel; the full picture**

- `T3` (silent, 0.6 s). Cross-fade to the globe with two rings (kit: orbit3d, planeFan).
- `d1` «ואפשר להרוויח גם שינוי מישור: קצב הפרצסיה תלוי בגובה, ולכן לוויינים בגבהים שונים מרחיקים את המישורים שלהם זה מזה, בלי מנוע.»
  - EN: "You can also earn a plane change: the precession rate depends on altitude, so satellites at different altitudes drift their planes apart, with no engine."
  - **@מישור / plane:** the price tag of the topic 4 video, 'plane change' / 'שינוי מישור', the costliest rung of the ladder, with a question mark. **@בגובה / altitude:** two rings of the same tilt around the globe, a low one and a high one (the gap exaggerated; tag), each with its rate: the low one turns faster about the Earth's axis. **@מרחיקים / apart:** seen from above the pole the two node lines open like a fan, the angle between them counting up; no burn flashes.
- `d2` «כך נפרסה ב-2006 קונסטלציה של שישה לוויינים משיגור אחד: המישור של מי שחיכה למטה הסתובב מהר יותר, והתרחק ב-30° בכשלושה חודשים.»
  - EN: "That's how a constellation of six satellites was spread in two thousand six from one launch: the plane of each one waiting below turned faster, and drifted thirty degrees away in about three months."
  - Header in C.muted: 'FORMOSAT-3/COSMIC, 2006 · i = 72°'. **@שישה / six:** six dots on one low ring and one rocket glyph (ch04 kit: rocketIcon) under them: 'one launch' / 'שיגור אחד'. **@שחיכה / waiting:** the first dot climbs to a higher ring, '516 → 800 km' / '516 ← 800 ק״מ' (the arrow follows reading order); from above the pole two node lines turn westward (clockwise), '516 km: 2.35° a day' / '516 ק״מ: 2.35° ביום' and '800 km: 2.04° a day' / '800 ק״מ: 2.04° ביום'; the difference: '0.31° a day' / '0.31° ביום'. **@בשלושים / thirty:** a day counter reaches 97 and the angle between the lines reads '30°'; then the second dot climbs and its angle stays. In fast motion the six planes end as a fan, 30° apart.
- `d3` «כל העלאה עלתה כ-150 מטר בשנייה. שינוי מישור כזה במנוע עולה כ-3,700, כמעט פי 25. המחיר הוא זמן.»
  - EN: "Each raise cost about a hundred fifty meters per second. The same plane change by engine costs about thirty-seven hundred, almost twenty-five times more. The price is time."
  - Two price bars in reading order (kit: priceLadder): **@כמאה / hundred:** 'raising 516 → 800 km: ≈ 150 m/s' / 'העלאה מ-516 ל-800 ק״מ: כ-150 מטר בשנייה' (short). **@כשלושת / thirty-seven:** 'turning the plane 30° with the engine: ≈ 3,700 m/s' / 'סיבוב המישור ב-30° במנוע: כ-3,700 מטר בשנייה' (long; '× 25'). **@זמן / time:** the calendar strip under the short bar fills: 'more than a year and a half' / 'יותר משנה וחצי'; chip 'the price: time' / 'המחיר: זמן'.
- `d4` (hold 0.5 s) «וזו התמונה המלאה: בגרר, בשמש ובירח נלחמים בדלק. את הפחיסות רותמים. ובסוף החיים גם הגרר עובד בשבילנו.»
  - EN: "And here is the full picture: drag, the Sun and the Moon you fight with fuel. The oblateness you harness. And at the end of life, even drag works for you."
  - (kit: fightUseTable.) A table in reading order: 'perturbation' / 'הפרעה', 'what it changes' / 'מה היא משנה', 'fight or use' / 'נלחמים או משתמשים'. Rows: oblateness J2 (Ω, ω); north-south asymmetry J3 (e, ω); uneven gravity field (drift along the equator at GEO); drag (a, e); the Sun and the Moon (i); solar radiation pressure (e). **@נלחמים / fight:** the rows of drag, the Sun and the Moon, the uneven field and radiation pressure get a fuel-gauge mark: 'fight' / 'נלחמים'. **@רותמים / harness:** the rows of J2 and J3 get a harness mark (C.b): 'use: sun-synchronous, repeat track, frozen, spreading planes' / 'משתמשים: הליוסינכרוני, נעול, קפוא, פריסת מישורים'. **@עובד / works:** the drag row gets a second, small mark: 'and at the end of life: clears the orbit' / 'ובסוף החיים: מפנה את המסלול'.

**E · Three things to take away; the chapter summary**

- `T4` (silent, 0.6 s). The table shrinks away to the takeaways layout.
- `e1` «שלושה דברים לקחת מהנושא. אחד: במסלול הליוסינכרוני הפחיסות מסובבת את המישור מזרחה, בקצב של השמש. זה מסלול נסוג, מעט מעבר ל-90°.»
  - EN: "Three things to take away. One: in a sun-synchronous orbit the oblateness turns the plane east at the Sun's pace. It is a retrograde orbit, just past ninety degrees."
  - takeaways('Three things to take away' / 'שלושה דברים לקחת מהנושא'). **@אחד / One:** item 1 with the mini pole view, the plane line and the Sun ray turning together: '0.9856° a day east' / '0.9856° ביום מזרחה'; '600 km: 97.8°' / '600 ק״מ: 97.8°'.
- `e2` «שניים: במסלול נעול סופרים את הסיבובים של כדור הארץ ביחס למישור המסלול. לכן גובה הנעילה תלוי בנטייה.»
  - EN: "Two: in a repeat ground track orbit you count the Earth's turns relative to the orbit plane. So the lock altitude depends on inclination."
  - **@שניים / Two:** item 2 with the mini lock ladder and its slanted lines: '24 h only when sun-synchronous' / '24 שעות רק בהליוסינכרוני'.
- `e3` (hold 0.5 s) «שלושה: במסלול קפוא בוחרים אקסצנטריות של כאלפית ופריגיאה מעל הצפון. ההפרעות לא נעלמות. הן מאזנות זו את זו.»
  - EN: "Three: for a frozen orbit you pick an eccentricity of about a thousandth and perigee over the north. The perturbations don't vanish. They balance each other."
  - **@שלושה / Three:** item 3 with the mini pair of equal bars, backward and forward, and 'e ≈ 0.001'.
- `e4` (hold 1.6 s) «בסיכום הפרק נחבר את כל החלקים לחיים של לוויין אחד, מהשיגור ועד הפינוי.»
  - EN: "In the chapter summary we join all the pieces into the life of one satellite, from launch to disposal."
  - **@החלקים / pieces:** three chips in reading order under the list: 'who moves it' / 'מי מזיז' (the three perturbation arrows), 'what a fix costs' / 'כמה עולה לתקן' (a price tag 'Δv'), 'what comes free' / 'מה בחינם' (the belt holding a ring); they slide together into nextUp('Chapter summary' / 'סיכום הפרק', 'An orbit is something you maintain' / 'מסלול הוא דבר שמתחזקים'). **@הפינוי / disposal:** a life line of one satellite draws under the card, from a rocket glyph at its start to an arrow down into the air at its end.
- `END` (silent, 0.8 s). Hold, then fade.

### `ch05_summary` · סיכום הפרק: מסלול הוא דבר שמתחזקים

30 rows (23 narrated), 2,179 characters of `say` without niqqud; about 4:07 in English and 3:24 in Hebrew. 49 vocalized words. Poster: row `e2` at 0.9 (the life line of one satellite, from launch to disposal, with the forces that are fought marked below it and the forces that are used marked above it, under the line "an orbit is a state you hold").

Takes (the same in both languages): A: s1, a1, a2, a3; B: b1, b2, b3, b4; C: c1, c2, c3, c4; D: d1, d2, d3, d4; E: e1, e2, e3, e4; F: f1, f2, f3.

Outline in `data/00-meta.json`: The meta outline fits. Two wording notes: it says "מי מעוות" for the Sun and the Moon; the video says "מטים" (tilt), the verb the topics use for what they do to the plane. And the life of the satellite is told as a general story; the numbers of the chapter product (590 km) are left for the learner. Suggested outline: "כל ההפרעות בחמש דקות: מי מסובב, מי מטה ומי מוריד. מה מתקנים בדלק ומה מקבלים בחינם, ואיך נראים חייו של לוויין צילום אחד, מהשיגור ועד הפינוי. מסלול אינו מסילה; הוא מצב שמחזיקים."

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('Chapter 5 · Summary' / 'פרק 5 · סיכום', 'An orbit is something you maintain' / 'מסלול הוא דבר שמתחזקים', 'Why doesn\'t an orbit stay as we planned it, and how do you correct it?' / 'למה מסלול לא נשאר כמו שתכננו אותו, ואיך מתקנים אותו?') fades in.
- `s1` (hold 0.3 s) «כל הפרק החמישי בסיפור אחד: למה מסלול לא נשאר כמו שתכננו אותו, ואיך מתקנים אותו?»
  - EN: "All of chapter five in one story: why doesn't an orbit stay as we planned it, and how do you correct it?"
  - The title card holds; the gold arrow draws.

**A · The answer: Kepler's orbit is a model**

- `a1` «התשובה: כי המסלול של קפלר הוא מודל. הוא מניח כדור ארץ כדורי, ריק מוחלט סביבו, ושום גוף אחר בשמיים.»
  - EN: "The answer: because Kepler's orbit is a model. It assumes a spherical Earth, a perfect vacuum around it, and no other body in the sky."
  - A perfect sphere with one clean closed ellipse (C.a) that the satellite retraces. **@מודל / model:** the tag 'a model' / 'מודל' on the ellipse. Three chips in reading order: **@כדורי / spherical:** 'a spherical Earth' / 'כדור ארץ כדורי'; **@ריק / vacuum:** 'a perfect vacuum' / 'ריק מוחלט'; **@גוף / body:** 'no other body' / 'אין גוף אחר'.
- `a2` «כל מה שהמודל מזניח הוא הפרעה. ההפרעות קטנות, אבל הן לא מרפות לרגע, ולכן האלמנטים של המסלול זזים כל הזמן.»
  - EN: "Everything the model leaves out is a perturbation. Perturbations are small, but they never let go, so the orbit's elements keep moving."
  - **@הפרעה / perturbation:** the three chips crack one by one: the sphere gets its belt (C.b), a thin haze of air appears (C.d), a Sun disc and a Moon icon enter at the edge (C.e; ch04 kit: sunDisc, moonIcon); the term 'perturbation' / 'הפרעה'. **@קטנות / small:** the arrows they put on the satellite are tiny beside the gravity arrow (scale tag '1 : 700'). **@האלמנטים / elements:** six dials in reading order, 'a  e  i  Ω  ω' and the position on the orbit; five of them creep slowly and never stop.
- `a3` (hold 0.3 s) «ובפרק מצאנו שהן עושות שלושה דברים שונים: מסובבות, מטות ומורידות.»
  - EN: "And in this chapter we found they do three different things: turn, tilt and lower."
  - Three empty columns in reading order, each headed by a verb with its glyph: **@מסובבות / turn:** 'turn' / 'מסובבות' (a ring turning about the Earth's axis, C.b). **@מטות / tilt:** 'tilt' / 'מטות' (a ring tipping, C.e). **@ומורידות / lower:** 'lower' / 'מורידות' (a spiral, C.d).

**B · Who turns, who tilts, who lowers**

- `T1` (silent, 0.6 s). The first column grows to fill the frame.
- `b1` «הפחיסות מסובבת. היא מסובבת את מישור המסלול סביב ציר כדור הארץ, כ-5° ביום בתחנת החלל.»
  - EN: "The oblateness turns. It turns the orbit plane about the Earth's axis, about five degrees a day for the space station."
  - (kit: orbit3d, beltEarth.) **@הפחיסות / oblateness:** the Earth with its belt (C.b); the term 'oblateness (J2)' / 'פחיסות (J2)' heads the column. **@ציר / axis:** the station's ring turns about the Earth's axis, its node sliding along the equator; chip 'topic 1' / 'נושא 1'. **@כחמש / five:** readout 'ΔΩ ≈ −5° a day' / 'ΔΩ ≈ 5°− ליום'.
- `b2` «והיא מסובבת גם את האליפסה בתוך המישור, חוץ מבנטייה הקריטית, 63.4°.»
  - EN: "And it turns the ellipse inside its plane too, except at the critical inclination, sixty-three point four degrees."
  - (kit: rosette.) **@האליפסה / ellipse:** under the ring a face-on ellipse (exaggerated; tag) turns inside its plane, drawing a rosette: 'Δω'; chip 'topic 2' / 'נושא 2'. **@הקריטית / critical:** an inclination chip slides to '63.4°' and the ellipse stops: 'critical inclination' / 'נטייה קריטית'.
- `b3` «השמש והירח מטים. במסלולים הגבוהים הם מטים את המישור לאט: כ-0.85° בשנה אצל לוויין גאוסטציונרי.»
  - EN: "The Sun and the Moon tilt. In high orbits they slowly tilt the plane: about zero point eight five degrees a year for a geostationary satellite."
  - The second column grows. **@מטים / tilt:** the Sun disc and the Moon icon head it: 'the Sun and the Moon' / 'השמש והירח' (C.e). **@הגבוהים / high:** the geostationary ring seen edge-on, far from the Earth (not to scale; tag), tipping slowly. **@כאפס / zero:** readout 'i: +0.85° a year' / '0.85°+ בשנה'; chip 'topics 2 and 5' / 'נושאים 2 ו-5'.
- `b4` (hold 0.4 s) «והגרר מוריד. הוא היחיד שלוקח מהמסלול אנרגיה: תחנת החלל יורדת כ-70 מטר ביום, ולוויין שנעזב בגובה 400 ק״מ נופל בתוך חודשים.»
  - EN: "And drag lowers. It is the only one that takes energy from the orbit: the space station sinks about seventy meters a day, and a satellite abandoned at four hundred kilometers falls within months."
  - The third column grows. **@והגרר / drag:** a thin haze over the Earth's limb and a backward arrow on a low satellite: 'drag' / 'גרר' (C.d); chip 'topic 3' / 'נושא 3'. **@אנרגיה / energy:** the tag 'the only one that takes energy' / 'היחיד שלוקח אנרגיה'; the other two columns get a small 'energy kept' / 'האנרגיה נשמרת' mark. **@כשבעים / seventy:** the station's line sinks: '−70 m a day' / '70 מ׳ ביום'. **@חודשים / months:** a satellite at '400 km' spirals in while a month counter runs (kit: decayView); then the three columns stand side by side, full.

**C · What you do about it: delta-v, a budget, and what comes free**

- `T2` (silent, 0.6 s). The three columns shrink to a strip at the top; a satellite with a small engine below.
- `c1` «מה עושים עם כל זה? כל תיקון הוא Δv. קילומטר של גובה עולה כחצי מטר בשנייה, ומעלה אחת של נטייה עולה 134.»
  - EN: "What do you do about all this? Every correction is delta-v. A kilometer of altitude costs about half a meter per second, and one degree of inclination costs a hundred thirty-four."
  - **@דלתא / delta-v:** a burn flash on the satellite and a price tag 'Δv' in m/s / 'מטר בשנייה'; chip 'topic 4' / 'נושא 4'. Two price tags in reading order (kit: priceLadder): **@קילומטר / kilometer:** '1 km of altitude ≈ 0.5 m/s' / 'קילומטר של גובה: כחצי מטר בשנייה'. **@ומעלה / degree:** '1° of inclination = 134 m/s' / 'מעלה אחת של נטייה: 134 מטר בשנייה' (a bar 270 times longer, broken).
- `c2` «גובה משנים בשתי פעימות קטנות. מישור משנים בפעימה אחת, והיא היקרה מכולן.»
  - EN: "Altitude is changed in two small burns. The plane is changed in one, and it is the costliest of all."
  - Two small pictures in reading order: **@בשתי / two:** the Hohmann transfer (kit: transferView): two rings, the half ellipse, two forward arrows (C.c). **@בפעימה / one:** the velocity triangle at the node (kit: velTriangle) with one long sideways arrow (C.d).
- `c3` «לכן כל לוויין פעיל מתקן את עצמו שוב ושוב, והדלק שלו הוא תקציב: כשהוא נגמר, המשימה נגמרת.»
  - EN: "So every active satellite corrects itself again and again, and its fuel is a budget: when it runs out, the mission ends."
  - **@שוב / again:** a mini sawtooth and a mini geostationary box side by side (kit: sawtooth, geoBox), each with small burn flashes; chip 'topic 5' / 'נושא 5'. **@תקציב / budget:** the budget bar (kit: budgetBar) under them, one slice emptying with each flash: 'Δv budget' / 'תקציב Δv'. **@נגמרת / ends:** the last slice empties and a calendar strip stops.
- `c4` (hold 0.4 s) «אבל לא תמיד מתקנים. במסלול הליוסינכרוני, נעול וקפוא, הפחיסות עושה בחינם את מה שהמשימה צריכה.»
  - EN: "But you don't always correct. In sun-synchronous, repeat ground track and frozen orbits, the oblateness does for free what the mission needs."
  - **@תמיד / always:** the budget bar dims; in the strip at the top the 'turn' column lights (C.b). **@הליוסינכרוני / sun-synchronous:** three orbit chips rise from it in reading order: 'sun-synchronous' / 'הליוסינכרוני' (a ring and a Sun), 'repeat ground track' / 'נעול' (a lock; ch04 kit: lockIcon), 'frozen' / 'קפוא' (two equal bars); chip 'topic 6' / 'נושא 6'. **@בחינם / free:** a tag on all three: '0 m/s' with 'for free' / 'בחינם'.

**D · The life of one satellite**

- `T3` (silent, 0.6 s). Cross-fade to one empty life line across the frame (kit: lifeLine), a rocket glyph at its reading-order start.
- `d1` «כך נראים החיים של לוויין צילום אחד. הוא משוגר לנטייה של כ-98°, והפחיסות מסובבת את המישור שלו יחד עם השמש.»
  - EN: "This is the life of one imaging satellite. It is launched to an inclination of about ninety-eight degrees, and the oblateness turns its plane together with the Sun."
  - **@החיים / life:** the life line draws from the rocket glyph (ch04 kit: rocketIcon), with year ticks. **@משוגר / launched:** the first station on the line, 'launch · i ≈ 98°' / 'שיגור · נטייה של כ-98°'. **@והפחיסות / oblateness:** above the line a mini pole view: the plane line and the Sun ray turn together, a clock chip '10:30' (C.b: for free).
- `d2` «הגובה שלו נעול, והמסלול שלו קפוא: אקסצנטריות של כאלפית ופריגיאה מעל הצפון.»
  - EN: "Its altitude is locked, and its orbit frozen: an eccentricity of about a thousandth, and perigee over the north."
  - Two more pictures above the line, in reading order: **@נעול / locked:** a mini map whose track closes on itself, with a lock: 'repeat ground track' / 'מסלול נעול'. **@קפוא / frozen:** a mini side view with the perigee dot at the top and two equal bars: 'frozen · e ≈ 0.001' / 'קפוא · e ≈ 0.001'. A bracket over all three: 'the oblateness works for it' / 'הפחיסות עובדת בשבילו'.
- `d3` (hold 0.3 s) «פעימות קטנות ותכופות מחזירות את הגובה שהגרר לקח, ומדי פעם מתקנים גם את הנטייה, בגלל השמש והירח.»
  - EN: "Small, frequent burns give back the altitude that drag took, and now and then the inclination is corrected too, because of the Sun and the Moon."
  - Below the line, what is paid for. **@פעימות / burns:** a row of small burn ticks (C.c) all along the line. **@הגובה / altitude:** a fine sawtooth runs under them: 'against drag' / 'נגד הגרר' (C.d). **@הנטייה / inclination:** a few larger ticks, far apart: 'inclination: the Sun and the Moon' / 'נטייה: השמש והירח' (C.e); a fuel bar at the frame edge drops a little with every tick.
- `d4` «ובסוף החיים: פעימת בלימה אחת מורידה את הפריגיאה, מרוקנים את הדלק ומנתקים את הסוללות, והגרר משלים את העבודה.»
  - EN: "And at the end of its life: one braking burn lowers the perigee, the fuel is emptied and the batteries disconnected, and drag finishes the job."
  - The line reaches its last station, 'end of the mission' / 'סוף המשימה'. **@בלימה / braking:** one long tick against the motion (C.d arrow) and a mini orbit whose far side drops into the air (kit: disposalView): 'post-mission disposal' / 'סילוק בסוף החיים'. **@מרוקנים / emptied:** a mini cut-away: the tank vents, the battery switch opens: 'passivation' / 'פסיבציה'. **@והגרר / drag:** the line bends down into the shaded air, drag flashes along it, and it ends: drag, drawn below the line until now, moves above it.

**E · A state you hold; your turn**

- `e1` «מסלול אינו מסילה שמניחים פעם אחת. הוא מצב שמחזיקים.»
  - EN: "An orbit is not a rail laid once. It is a state you hold."
  - **@מסילה / rail:** a ghost rail track along the whole life line fades out. **@מצב / state:** the sentence in F.DISP(52) over the line: 'An orbit is a state you hold' / 'מסלול הוא מצב שמחזיקים'.
- `e2` (hold 0.6 s) «נלחמים בהפרעות שמזיקות, רותמים את ההפרעות שעוזרות, ומשאירים מספיק דלק כדי לפנות את המקום בסוף.»
  - EN: "You fight the perturbations that harm, harness the ones that help, and keep enough fuel to clear the place at the end."
  - Three labels land on the finished picture: **@נלחמים / fight:** 'fight' / 'נלחמים' on the ticks below the line. **@רותמים / harness:** 'harness' / 'רותמים' on the three pictures above it. **@ומשאירים / keep:** 'keep fuel for the end' / 'משאירים דלק לסוף' on the last slice of the fuel bar, beside the braking burn. Poster frame.
- `T4` (silent, 0.6 s). The finished life line slides up and a blank one takes its place.
- `e3` «ועכשיו תורכם. לוויין צילום קטן, חמש שנים, בגובה של כ-590 ק״מ: תמיד באותה שעה מקומית, מאותה זווית ומאותו גובה.»
  - EN: "Now it's your turn. A small imaging satellite, five years, at about five hundred ninety kilometers: always at the same local time, from the same angle and the same altitude."
  - **@תורכם / turn:** the heading 'Your turn' / 'תורכם' over the blank life line. **@חמש / five:** a mission card in reading order: 'a small imaging satellite' / 'לוויין צילום קטן', '5 years' / '5 שנים', '≈ 590 km' / 'כ-590 ק״מ'. **@שעה / local:** three requirement chips: 'the same local time: 10:30' / 'אותה שעה מקומית: 10:30', 'the same angle' / 'אותה זווית', 'the same altitude' / 'אותו גובה'.
- `e4` (hold 0.5 s) «כתבו לו תוכנית חיים: איזו נטייה ואיזו צורה, באילו הפרעות תשתמשו ובאילו תילחמו, כמה Δv לשריין, ומה יקרה בסוף.»
  - EN: "Write it a life plan: which inclination and which shape, which perturbations you'll use and which you'll fight, how much delta-v to set aside, and what happens at the end."
  - (kit: questionList.) The title 'a life plan for a satellite' / 'תוכנית חיים ללוויין'; four blank slots appear along the life line: **@נטייה / inclination:** at the launch, 'inclination? shape?' / 'נטייה? צורה?'. **@הפרעות / perturbations:** above and below the line, 'use?' / 'משתמשים?' and 'fight?' / 'נלחמים?'. **@דלתא / delta-v:** on the fuel bar, 'Δv = ?'. **@בסוף / end:** at the end, 'and at the end?' / 'ובסוף?'.

**F · What we took for granted; chapter 6**

- `T5` (silent, 0.6 s). The card fades; three phrases from the chapter stay on a dark frame.
- `f1` «ועוד דבר אחד. בכל הפרק אמרנו: פעימה קדימה, פריגיאה מעל הצפון, מעבר ב-10:30.»
  - EN: "And one more thing. All through the chapter we said: a burn forward, perigee over the north, a crossing at ten thirty."
  - Three phrases in reading order, each with its small picture from the chapter: **@קדימה / forward:** 'a burn forward' / 'פעימה קדימה' (the forward arrow on a satellite). **@הצפון / north:** 'perigee over the north' / 'פריגיאה מעל הצפון' (the side view with the dot at the top). **@בעשר / ten:** 'a crossing at 10:30' / 'מעבר ב-10:30' (the clock chip).
- `f2` «אבל קדימה ביחס למה? 10:30 לפי איזה שעון? ואיך הלוויין יודע לאן המנוע שלו פונה?»
  - EN: "But forward relative to what? Ten thirty by which clock? And how does the satellite know where its engine is pointing?"
  - **@קדימה / forward:** the forward arrow loses its orbit and hangs in an empty frame; three faint axes appear behind it with a question mark. **@שעון / clock:** the clock chip splits into several clocks that disagree by a little, with a question mark. **@המנוע / engine:** the satellite turns slowly about itself, its engine nozzle sweeping around, with a question mark.
- `f3` (hold 1.6 s) «אז איך הלוויין יודע מה השעה, איפה הוא ולאן הוא מסתכל? זה הפרק הבא: זמן, מערכות צירים והכוונת הלוויין.»
  - EN: "So how does a satellite know what time it is, where it is and where it is looking? That's the next chapter: time, reference frames and attitude."
  - The three question marks gather into one line: **@השעה / time:** 'what time is it?' / 'מה השעה?'; **@איפה / where:** 'where am I?' / 'איפה אני?'; **@מסתכל / looking:** 'where am I looking?' / 'לאן אני מסתכל?'. **@הבא / next:** nextUp('Chapter 6' / 'פרק 6', 'Time, reference frames and attitude' / 'זמן, מערכות צירים והכוונת הלוויין').
- `END` (silent, 0.8 s). Hold, then fade.

## Pronunciation list for a test recording

The eight scripts send 378 words to the Hebrew voice with niqqud (in `say` only, never in the caption): 135
different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading.
Before the real takes, record the test text below once with the chosen voice and listen for every word of the table; a
word the voice still gets wrong needs a different spelling in `say` (the caption does not change). The readings of the
forms that chapters 1 to 4 already used (הַקָּפָה, גּוֹבַהּ, עִקְבָה, הֶלְיוֹסִינְכְרוֹנִי, גֵּאוֹסְטַצְיוֹנָרִי and others) are the same as there.

| Word in `say` | Intended reading | Why it is vocalized | Uses | A sentence that holds it |
|---|---|---|---|---|
| אוֹמֶגָה | omega | Greek letter name | 7: t1.a2, t1.c5, t1.e4, t2.a1 ... | עוקבים חודש אחרי לוויין במסלול של תחנת החלל, ומגלים שלא: אוֹמֶגָה גדולה יורדת כחמש מעלות ביום, וְאוֹמֶגָה קטנה עוֹלָה כמעט ארבע. |
| אַחֵר | acher | homograph: acher (other) vs achar (after) | 2: t4.c2, summary.a1 | מְסוֹבְבִים אותה: אותו גודל, כיוון אַחֵר. |
| אֶל | el | homograph: el (to) vs al (do not) | 7: t1.b3, t1.b3, t1.c1, t3.d6 ... | הכדור מושך את הלוויין אֶל המרכז, כמו תמיד. |
| אֶלִיפְּטִי | elipti | loanword (elliptical) | 3: t1.d5, t2.a1, t3.c2 | השלישי הוא הָאֶקְסְצֶנְטְרִיּוּת: במסלול אֶלִיפְּטִי מאוד כמו מוֹלְנִיָה, הקצב גדול כמעט פי חמישה. |
| אֶלִיפְּסָה | elipsa | loanword (ellipse) | 3: opening.b1, t4.a2, t4.b2 | עד עכשיו ציירנו מסלול כמו מסילה: שישה מִסְפָּרִים, אֶלִיפְּסָה אחת, ולוויין שחוזר עָלֶיהָ לָנֶצַח. |
| אִם | im | homograph: im (if) vs em (a mother) | 4: opening.b2, opening.b2, t4.c1, t5.c4 | זה נכון רק אִם כדור הארץ הוא כדור מושלם, אִם אין סביבו טיפת אוויר, וְאִם אין בשמיים שמש וירח. |
| אֶקְסְצֶנְטְרִיּוּת | ektsentriyut | technical loanword (eccentricity) | 3: t2.e2, t6.e3, summary.d2 | שניים: בנטייה הקריטית, שישים ושלוש נקודה ארבע מעלות, הָאֶלִיפְּסָה לא מסתובבת, בכל גּוֹבַהּ ובכל אֶקְסְצֶנְטְרִיּוּת. |
| בָּאַטְמוֹסְפֵרָה | ba-atmosfera | loanword (atmosphere) | 1: opening.a2 | שלושים ושמונה מהם לא הצליחו לטפס מִשָּׁם, ונשרפו בָּאַטְמוֹסְפֵרָה בתוך ימים. |
| בָּאַפּוֹגֵיאָה | ba-apoge'a | technical loanword (apogee) | 2: t4.b3, t4.c5 | בָּאַפּוֹגֵיאָה הוא איטי מדי בשביל מסלול מעגלי. |
| בְּאֶקְסְצֶנְטְרִיּוּת | be-ektsentriyut | technical loanword (eccentricity) | 1: t6.c4 | בְּאֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית שתי הדחיפות שוות, וְהַפֶּרִיגֵיאָה עומדת במקומה: מסלול קָפוּא. |
| בַּגְּרָר | ba-grar | homograph: grar (drag, noun) vs garar (he dragged) | 1: t6.d4 | וזו התמונה המלאה: בַּגְּרָר, בשמש ובירח נלחמים בְּדֶלֶק. |
| בְּדֶלֶק | be-delek | homograph: delek (fuel) vs dalak (burned, chased) | 2: t5.e4, t6.d4 | עד כאן ההפרעות היו אויב שנלחמים בו בְּדֶלֶק. |
| בְּמִסְפָּר | be-mispar | homograph: mispar (number) vs mesaper (tells) | 1: t6.b1 | במסלול נעול הָעִקְבָה חוזרת על עצמה: הלוויין משלים מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים. |
| בַּפֶּרִיגֵיאָה | ba-perige'a | technical loanword (perigee) | 1: t3.c3 | בלימה בַּפֶּרִיגֵיאָה מורידה את הָאַפּוֹגֵיאָה, וְהַפֶּרִיגֵיאָה עצמה כמעט לא זזה. |
| בַּצּוֹמֶת | ba-tsomet | technical term: tsomet (a node) | 2: t4.c1, t4.e3 | את הפעימה נותנים בַּצּוֹמֶת, מעל קו המשווה, בניצב לכיוון התנועה. |
| בַּקְּטָבִים | ba-ktavim | rare plural: ktavim (poles) of kotev | 1: t1.b1 | הגדולה שבהן נובעת מהצורה של כדור הארץ: הרדיוס שלו במשווה גדול בעשרים ואחד קילומטר מהרדיוס בַּקְּטָבִים. |
| גֵּאוֹמַגְנֶטִית | ge'o-magnetit | technical loanword (geomagnetic) | 1: t3.b4 | ויש קפיצות קצרות: סופה גֵּאוֹמַגְנֶטִית מחממת את הָאַטְמוֹסְפֵרָה בתוך שעות. |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'o-statsyonari | technical loanword (geostationary) | 8: opening.c3, t2.c4, t5.b1, t5.c2 ... | ולוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי, זה שֶׁהַצַּלַּחַת על הגג פּוֹנָה אליו, שורף דֶּלֶק בכל שנה רק כדי להישאר במקום. |
| גָּדֵל | gadel | homograph: gadel (grows) vs gadal (grew) | 3: t3.d2, t3.e3, t4.d1 | זמן החיים גָּדֵל מהר מאוד עם הַגּוֹבַהּ. |
| גְּדֵלָה | gdela | homograph: gdela (grows, present) vs gadla (grew) | 1: t2.b2 | ככל שהנטייה גְּדֵלָה הוא יורד, ובנטייה שישים ושלוש נקודה ארבע מעלות הוא מתאפס. |
| גּוֹבַהּ | gova | homograph: gova (altitude) vs gove (collects, collector) | 16: opening.c1, opening.d2, opening.d4, opening.d5 ... | תחנת החלל, ארבע מאות ועשרים קילומטר מעלינו, מאבדת כשבעים מטר של גּוֹבַהּ בכל יום: שְׁנֵי קילומטרים בחודש. |
| דֶּלֶק | delek | homograph: delek (fuel) vs dalak (burned, chased) | 8: opening.c3, opening.d7, t4.d1, t4.e4 ... | ולוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי, זה שֶׁהַצַּלַּחַת על הגג פּוֹנָה אליו, שורף דֶּלֶק בכל שנה רק כדי להישאר במקום. |
| הָאַטְמוֹסְפֵרָה | ha-atmosfera | loanword (atmosphere) | 5: opening.b3, t3.b2, t3.b4, t3.b5 ... | כדור הארץ פָּחוּס, הָאַטְמוֹסְפֵרָה מגיעה הרבה יותר גבוה ממה שנדמה, והירח והשמש מושכים גם הם. |
| הָאֶלִיפְּסָה | ha-elipsa | loanword (ellipse) | 10: t1.e4, t2.a2, t2.a3, t2.a5 ... | גם הָאֶלִיפְּסָה עצמה מסתובבת, בתוך המישור שלה. |
| הָאַפּוֹגֵיאָה | ha-apoge'a | technical loanword (apogee) | 3: t2.a1, t2.b3, t3.c3 | במסלול אֶלִיפְּטִי, הקו שמחבר את הַפֶּרִיגֵיאָה ואת הָאַפּוֹגֵיאָה הוא קו הָאַפְּסִידִים. |
| הָאַפְּסִידִים | ha-apsidim | technical loanword (apsides) | 3: t1.e5, t2.a1, t2.a3 | בנושא הבא: סיבוב קו הָאַפְּסִידִים, ומי עוד מושך את הלוויין חוץ מכדור הארץ. |
| הָאֶקְסְצֶנְטְרִיּוּת | ha-ektsentriyut | technical loanword (eccentricity) | 1: t1.d5 | השלישי הוא הָאֶקְסְצֶנְטְרִיּוּת: במסלול אֶלִיפְּטִי מאוד כמו מוֹלְנִיָה, הקצב גדול כמעט פי חמישה. |
| הַגֵּאוֹסְטַצְיוֹנָרִי | ha-ge'o-statsyonari | technical loanword (geostationary) | 3: t2.d3, t4.b6, t4.d3 | בגובה הַגֵּאוֹסְטַצְיוֹנָרִי הירח כמעט משתווה לה, והירח והשמש יחד כבר עולים עָלֶיהָ. |
| הַגּוֹבַהּ | ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 12: t1.a3, t1.d2, t1.e3, t2.b5 ... | הַגּוֹבַהּ יורד כשני קילומטרים בחודש. |
| הַגְּרָר | ha-grar | homograph: grar (drag, noun) vs garar (he dragged) | 13: t2.d4, t2.d5, t2.e3, t2.e4 ... | ובכל זאת, רק הַגְּרָר מוריד לוויינים. |
| הַדֶּלֶק | ha-delek | homograph: delek (fuel) vs dalak (burned, chased) | 8: t4.d1, t5.b4, t5.c1, t5.c4 ... | הַדֶּלֶק גָּדֵל מהר יותר מהדלתא וי: במנוע הִידְרָזִין קטן, מאה מטר בשנייה עולים ארבעה וחצי אחוזים מהמסה, וארבעת אלפים כבר שמונים וארבעה. |
| הוֹהְמָן | homan | name (Hohmann) | 2: t4.b5, t4.e2 | זה מַעֲבַר הוֹהְמָן: שתי פעימות, שתיהן קדימה, בהפרש של חצי הַקָּפָה. |
| הַחֲגוֹרָה | ha-chagora | homograph: chagora (a belt) vs chagura (girded) | 3: t1.b2, t1.b3, t2.a2 | מודל הַחֲגוֹרָה מתאר אותו כך: כדור מושלם, ועוד חֲגוֹרָה של מסה סביב קו המשווה. |
| הִידְרָזִין | hidrazin | loanword (hydrazine) | 2: t4.d1, t5.c3 | הַדֶּלֶק גָּדֵל מהר יותר מהדלתא וי: במנוע הִידְרָזִין קטן, מאה מטר בשנייה עולים ארבעה וחצי אחוזים מהמסה, וארבעת אלפים כבר שמונים וארבעה. |
| הֶלְיוֹסִינְכְרוֹנִי | helyo-sinkhroni | technical loanword (sun-synchronous) | 4: t6.a2, t6.b3, t6.e1, summary.c4 | מסלול הֶלְיוֹסִינְכְרוֹנִי צריך זווית קבועה מול השמש. |
| הֶלְיוֹסִינְכְרוֹנִית | helyo-sinkhronit | technical loanword (sun-synchronous), feminine | 1: t6.b4 | לכן גּוֹבַהּ הנעילה תלוי בנטייה: חמש עשרה הַקָּפוֹת ביום ננעלות בחמש מאות שישים ושניים קילומטר בנטייה הֶלְיוֹסִינְכְרוֹנִית, ובארבע מאות תשעים ושבעה בנטייה של תחנת החלל. |
| הַמַּטְבֵּעַ | ha-matbe'a | homograph: matbe'a (a coin, the currency) vs mitba'a (a mint) | 1: t4.a4 | זה הַמַּטְבֵּעַ: לכל מַעֲבָר יש מחיר, והוא לא תלוי בגודל הלוויין. |
| הַמַּעֲבָר | ha-ma'avar | homograph: ma'avar (a transfer, a passage) vs me'ever (beyond) | 2: t4.d3, t6.a3 | הַמַּעֲבָר למסלול הַגֵּאוֹסְטַצְיוֹנָרִי: שמונים ושלושה אחוזים. |
| הַסֵּפֶר | ha-sefer | homograph: ha-sefer (the book) vs ha-sapar (the barber) | 1: t3.a4 | נוסחת הַסֵּפֶר: חצי, כפול מְקַדֵּם הַגְּרָר, כפול שטח החתך, כפול צפיפות האוויר, כפול המהירות בריבוע. |
| הָעִקְבָה | ha-ikva | homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed) | 2: t6.b1, t6.b2 | במסלול נעול הָעִקְבָה חוזרת על עצמה: הלוויין משלים מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים. |
| הַפְּחִיסוּת | ha-pkhisut | rare word: pkhisut (the Earth's flattening); can be read pachisot | 13: t1.b1, t1.e1, t1.e2, t2.d1 ... | זו הַפְּחִיסוּת. |
| הַפֶּרִיגֵיאָה | ha-perige'a | technical loanword (perigee) | 9: t2.a1, t2.a3, t2.b4, t3.c2 ... | במסלול אֶלִיפְּטִי, הקו שמחבר את הַפֶּרִיגֵיאָה ואת הָאַפּוֹגֵיאָה הוא קו הָאַפְּסִידִים. |
| הַפְּרֶצֶסְיָה | ha-pretsesya | technical loanword (precession) | 3: t1.c5, t6.a4, t6.d1 | זו הַפְּרֶצֶסְיָה של קו הַצְּמָתִים: אוֹמֶגָה גדולה מִשְׁתַּנָּה, והנטייה נשארת כפי שהייתה. |
| הַצְּמָתִים | ha-tsmatim | rare plural form: tsmatim (nodes) | 2: t1.c4, t1.c5 | כך קו הַצְּמָתִים נודד מַעֲרָבָה, והמישור כולו מסתובב סביב הציר של כדור הארץ. |
| הַקּוֹטֶב | ha-kotev | kotev (pole); the bare word can be read ha-kotev / ha-kutav | 1: t1.b4 | מעל קו המשווה ומעל הַקּוֹטֶב המשיכה הצידית היא אפס. |
| הַקָּפָה | hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 9: t1.c3, t2.a3, t2.c2, t2.c2 ... | בכל הַקָּפָה, המשיכה הצידית מסיטה מעט את המהירות, והלוויין חוֹצֶה את קו המשווה קצת לפני הנקודה הקודמת. |
| הַקָּפוֹת | hakafot | plural of hakafa; the bare word can be read ha-kupot / ha-kafot | 2: t6.b1, t6.b4 | במסלול נעול הָעִקְבָה חוזרת על עצמה: הלוויין משלים מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים. |
| הַתִּמְרוֹן | ha-timron | technical term: timron (a maneuver) | 2: t4.a4, t4.e3 | גודל הַתִּמְרוֹן נמדד בשינוי המהירות, דלתא וי, במטר בשנייה. |
| וְאוֹמֶגָה | ve-omega | Greek letter name | 3: t1.a2, t2.a5, t2.e1 | עוקבים חודש אחרי לוויין במסלול של תחנת החלל, ומגלים שלא: אוֹמֶגָה גדולה יורדת כחמש מעלות ביום, וְאוֹמֶגָה קטנה עוֹלָה כמעט ארבע. |
| וְאִם | ve-im | homograph: im (if) vs em (a mother) | 4: opening.b2, t4.c5, t4.e4, t6.b2 | זה נכון רק אִם כדור הארץ הוא כדור מושלם, אִם אין סביבו טיפת אוויר, וְאִם אין בשמיים שמש וירח. |
| וּבָאֶקְסְצֶנְטְרִיּוּת | u-va-ektsentriyut | technical loanword (eccentricity) | 1: t1.e3 | שלושה: הקצב תלוי בגובה, בנטייה וּבָאֶקְסְצֶנְטְרִיּוּת. |
| וְהָאַפּוֹגֵיאָה | ve-ha-apoge'a | technical loanword (apogee) | 1: t4.b2 | המסלול נעשה אֶלִיפְּסָה: הַפֶּרִיגֵיאָה בנקודת הפעימה, וְהָאַפּוֹגֵיאָה בצד הנגדי, בגובה ארבעת אלפים וחמש מאות. |
| וְהָאֶקְסְצֶנְטְרִיּוּת | ve-ha-ektsentriyut | technical loanword (eccentricity) | 1: t2.b5 | הַגּוֹבַהּ וְהָאֶקְסְצֶנְטְרִיּוּת קובעים רק כמה מהר הָאֶלִיפְּסָה מסתובבת, לא איפה היא נעצרת. |
| וְהַגְּרָר | ve-ha-grar | homograph: grar (drag, noun) vs garar (he dragged) | 5: t2.d4, t2.e3, t5.d2, summary.b4 ... | וְהַגְּרָר? |
| וְהַדֶּלֶק | ve-ha-delek | homograph: delek (fuel) vs dalak (burned, chased) | 2: t4.e4, summary.c3 | וְאִם כל תִּמְרוֹן עוֹלֶה דֶּלֶק, וְהַדֶּלֶק סופי, כמה זמן אפשר להחזיק לוויין במקומו? |
| וְהַכְוָונַת | ve-hakhvanat | homograph: hakhvanat (the pointing of, attitude control) vs ha-kavanat (the intention of) | 1: summary.f3 | זה הפרק הבא: זמן, מערכות צירים וְהַכְוָונַת הלוויין. |
| וְהַפְּחִיסוּת | ve-ha-pkhisut | rare word: pkhisut (the Earth's flattening); can be read pachisot | 1: summary.d1 | הוא משוגר לנטייה של כתשעים ושמונה מעלות, וְהַפְּחִיסוּת מְסוֹבֶבֶת את המישור שלו יחד עם השמש. |
| וְהַפֶּרִיגֵיאָה | ve-ha-perige'a | technical loanword (perigee) | 3: t2.b2, t3.c3, t6.c4 | בנטייה אפס הוא שווה ארבע, וְהַפֶּרִיגֵיאָה נעה קדימה. |
| וּמַטִּים | u-matim | homograph: matim (tilt, plural) vs metim (dead) | 1: t2.e4 | כוחות הכבידה מְסוֹבְבִים את המסלול וּמַטִּים אותו. |
| וּמְעַגֵּל | u-me'agel | homograph: me'agel (rounds, makes round) vs ma'gal (a circle) | 1: t3.e2 | שניים: הַגְּרָר מוריד את המסלול וּמְעַגֵּל אותו, והלוויין עצמו מקיף מהר יותר. |
| וּמַעֲלָה | u-ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 1: summary.c1 | קילומטר של גּוֹבַהּ עוֹלֶה כחצי מטר בשנייה, וּמַעֲלָה אחת של נטייה עוֹלָה מאה שלושים וארבעה. |
| וְעוֹלָה | ve-ola | gender homograph: ola (rises; feminine) vs ole | 1: t3.e1 | אחד: הַגְּרָר פועל נגד התנועה, ותלוי יותר מכול בצפיפות האוויר, שיורדת מהר עם הַגּוֹבַהּ וְעוֹלָה כשהשמש פעילה. |
| וּפֶרִיגֵיאָה | u-ferige'a | technical loanword (perigee) | 2: t6.e3, summary.d2 | שלושה: במסלול קָפוּא בוחרים אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית וּפֶרִיגֵיאָה מעל הצפון. |
| וְקָפוּא | ve-kafu | homograph: kafu (frozen) vs kaf'u (they froze) | 1: summary.c4 | במסלול הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא, הַפְּחִיסוּת עושה בחינם את מה שהמשימה צריכה. |
| וּתְכוּפוֹת | u-tkhufot | rare word: tkhufot (frequent, plural) | 1: summary.d3 | פעימות קטנות וּתְכוּפוֹת מחזירות את הַגּוֹבַהּ שֶׁהַגְּרָר לקח, ומדי פעם מְתַקְּנִים גם את הנטייה, בגלל השמש והירח. |
| חֲגוֹרָה | chagora | homograph: chagora (a belt) vs chagura (girded) | 1: t1.b2 | מודל הַחֲגוֹרָה מתאר אותו כך: כדור מושלם, ועוד חֲגוֹרָה של מסה סביב קו המשווה. |
| חוֹצֶה | chotse | homograph: chotse (crosses) vs chutsa (outward) | 2: t1.c3, t3.a2 | בכל הַקָּפָה, המשיכה הצידית מסיטה מעט את המהירות, והלוויין חוֹצֶה את קו המשווה קצת לפני הנקודה הקודמת. |
| יַצִּיבוֹת | yatsivot | homograph: yatsivot (stable, plural) vs yetsivut (stability) | 1: t5.b3 | הצורה של קו המשווה סוחפת אותו לאורך הטבעת, אֶל אחת משתי נקודות יַצִּיבוֹת. |
| יָרָה | yara | homograph: yara (he fired) vs yore / yira | 1: opening.a3 | אף אחד לא יָרָה עליהם, ושום דבר לא התקלקל בהם. |
| כְּאַלְפִּית | ke-alpit | rare form: ke-alpit (about a thousandth) | 3: t6.c4, t6.e3, summary.d2 | בְּאֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית שתי הדחיפות שוות, וְהַפֶּרִיגֵיאָה עומדת במקומה: מסלול קָפוּא. |
| כְּיוֹמַיִים | ke-yomayim | prefixed form: ke-yomayim (about two days) | 1: t3.d1 | בגובה מאתיים קילומטר כְּיוֹמַיִים. |
| כְּשֶׁהַדֶּלֶק | kshe-ha-delek | homograph: delek (fuel) vs dalak (burned, chased) | 2: t4.e5, t5.c4 | בנושא הבא: תחזוקת מסלול, ומה עושים כְּשֶׁהַדֶּלֶק נגמר. |
| כְּשֶׁהַפֶּרִיגֵיאָה | kshe-ha-perige'a | technical loanword (perigee) | 1: t6.c3 | כְּשֶׁהַפֶּרִיגֵיאָה מעל הנקודה הצפונית של המסלול, האי סימטריה דוחפת אותה קדימה, וחזק יותר ככל שהמסלול עגול יותר. |
| לְאַחֵר | le-acher | homograph: le-acher (to another) vs le-achar (after) | 1: t4.e2 | שניים: ממסלול מעגלי אחד לְאַחֵר עוברים בשתי פעימות קדימה, בהפרש של חצי הַקָּפָה: מַעֲבַר הוֹהְמָן. |
| לָאַטְמוֹסְפֵרָה | la-atmosfera | loanword (atmosphere) | 1: t3.d5 | זו הכניסה לָאַטְמוֹסְפֵרָה. |
| לָנֶצַח | la-netsach | homograph: la-netsach (forever) vs le-natse'ach (to win) | 1: opening.b1 | עד עכשיו ציירנו מסלול כמו מסילה: שישה מִסְפָּרִים, אֶלִיפְּסָה אחת, ולוויין שחוזר עָלֶיהָ לָנֶצַח. |
| לְפַנּוֹת | lefanot | homograph: lefanot (to vacate) vs lifnot (to turn to) | 1: summary.e2 | נלחמים בהפרעות שמזיקות, רותמים את ההפרעות שעוזרות, ומשאירים מספיק דֶּלֶק כדי לְפַנּוֹת את המקום בסוף. |
| מֵאַלְפִּית | me-alpit | rare form: me-alpit (than a thousandth); can be read me'alfit | 1: t1.b5 | המספר שמודד אותה נקרא ג׳יי שתיים: קצת יותר מֵאַלְפִּית. |
| מוֹלְנִיָה | molniya | Russian name (Molniya) | 2: t1.d5, t2.b3 | השלישי הוא הָאֶקְסְצֶנְטְרִיּוּת: במסלול אֶלִיפְּטִי מאוד כמו מוֹלְנִיָה, הקצב גדול כמעט פי חמישה. |
| מַטּוֹת | matot | homograph: matot (tilt, feminine plural) vs mitot (beds) | 1: summary.a3 | ובפרק מצאנו שהן עושות שלושה דברים שונים: מְסוֹבְבוֹת, מַטּוֹת ומורידות. |
| מַטִּים | matim | homograph: matim (tilt, verb) vs metim (the dead) | 4: t2.c4, t5.b2, summary.b3, summary.b3 | במסלולים גבוהים הירח והשמש מַטִּים את המישור: כאפס נקודה שמונים וחמש מעלות בשנה אצל לוויין גֵּאוֹסְטַצְיוֹנָרִי שלא מְתַקְּנִים. |
| מִמַּעֲלָה | mi-ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 1: t6.a2 | הכיוון אֶל השמש מתקדם מזרחה שלוש מאות ושישים מעלות בשנה, קצת פחות מִמַּעֲלָה ביום. |
| מִנּוּסְחַת | mi-nuschat | homograph: mi-nuschat (from the formula of) vs menusachat (is worded) | 1: t6.a4 | מִנּוּסְחַת הַפְּרֶצֶסְיָה, בגובה שש מאות קילומטר: תשעים ושבע נקודה שמונה מעלות. |
| מְסוֹבֵב | mesovev | homograph: mesovev (turns something, active) vs mesuvav (turned) | 3: opening.d3, opening.e7, t1.s1 | הראשונה: מי מְסוֹבֵב את מישור המסלול? |
| מְסוֹבְבוֹת | mesovevot | homograph: mesovev (turns something, active) vs mesuvav (turned) | 1: summary.a3 | ובפרק מצאנו שהן עושות שלושה דברים שונים: מְסוֹבְבוֹת, מַטּוֹת ומורידות. |
| מְסוֹבְבִים | mesovevim | homograph: mesovev (turns something, active) vs mesuvav (turned) | 2: t2.e4, t4.c2 | כוחות הכבידה מְסוֹבְבִים את המסלול וּמַטִּים אותו. |
| מְסוֹבֶבֶת | mesovevet | homograph: mesovev (turns something, active) vs mesuvav (turned) | 8: t1.e2, t2.e1, t6.a6, t6.e1 ... | היא מְסוֹבֶבֶת את המישור סביב הציר של כדור הארץ, והנטייה נשארת. |
| מַסּוֹר | masor | homograph: masor (a saw) vs masur (devoted, handed over) | 1: t5.a3 | גרף הַגּוֹבַהּ שלה נִרְאֶה כמו שִׁינֵּי מַסּוֹר: שתיים או שלוש הרמות בשנה, כחמישה עשר מטר בשנייה. |
| מִסְפָּר | mispar | homograph: mispar (number) vs mesaper (tells) | 2: t3.d3, t6.b1 | לכן מחשבים טווח, ולא מִסְפָּר. |
| מִסְפָּרִים | misparim | homograph: misparim (numbers) vs mesaprim (tell) | 1: opening.b1 | עד עכשיו ציירנו מסלול כמו מסילה: שישה מִסְפָּרִים, אֶלִיפְּסָה אחת, ולוויין שחוזר עָלֶיהָ לָנֶצַח. |
| מַעֲבָר | ma'avar | homograph: ma'avar (a transfer, a passage) vs me'ever (beyond) | 3: opening.e2, t4.a4, summary.f1 | תדעו לתכנן מַעֲבָר בין שְׁנֵי מסלולים, ולהסביר למה שינוי קטן בנטייה יקר כל כך. |
| מַעֲבַר | ma'avar | homograph: ma'avar (a transfer, a passage) vs me'ever (beyond); construct state | 2: t4.b5, t4.e2 | זה מַעֲבַר הוֹהְמָן: שתי פעימות, שתיהן קדימה, בהפרש של חצי הַקָּפָה. |
| מֵעֵבֶר | me'ever | homograph: me'ever (beyond) vs ma'avar (a passage) | 2: t6.a4, t6.e1 | כדי שהמישור יסתובב מזרחה צריך מסלול נָסוֹג, מעט מֵעֵבֶר לתשעים מעלות. |
| מַעֲלָה | ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 4: t4.c3, t4.e3, t5.b1, t6.a6 | במסלול נמוך, מַעֲלָה אחת עוֹלָה מאה שלושים וארבעה מטר בשנייה. |
| מַעֲלִים | ma'alim | homograph: ma'alim (raise, verb) vs ma'alim (conceals) / me'alim | 2: t5.d5, t5.e3 | מַעֲלִים את הלוויין כשלוש מאות קילומטר מעל הטבעת, למסלול קבורה, באחד עשר מטר בשנייה. |
| מַעֲרָבָה | ma'arava | westward; the bare word can be read me'arva / me'urbe | 3: t1.c4, t1.d3, t1.d6 | כך קו הַצְּמָתִים נודד מַעֲרָבָה, והמישור כולו מסתובב סביב הציר של כדור הארץ. |
| מְפַנִּים | mefanim | homograph: mefanim (clear, vacate) vs mafnim (refer, turn) / mi-pnim (from inside) | 2: t5.d2, t5.e3 | לכן בסוף החיים מְפַנִּים את המסלול. |
| מְקַדֵּם | mekadem | homograph: mekadem (a coefficient) vs mukdam (early) / mi-kedem | 1: t3.a4 | נוסחת הַסֵּפֶר: חצי, כפול מְקַדֵּם הַגְּרָר, כפול שטח החתך, כפול צפיפות האוויר, כפול המהירות בריבוע. |
| מִשָּׁם | mi-sham | homograph: mi-sham (from there) vs mi-shem (from the name of) | 1: opening.a2 | שלושים ושמונה מהם לא הצליחו לטפס מִשָּׁם, ונשרפו בָּאַטְמוֹסְפֵרָה בתוך ימים. |
| מְשַׁנֶּה | meshane | homograph: meshane (changes, verb) vs mishna / mishne | 3: opening.b4, t2.c2, t2.c3 | כל אחד מהם מְשַׁנֶּה את המסלול קצת, כל הזמן. |
| מְשַׁנָּה | meshana | gender homograph: meshana (she changes) vs meshane / mishna | 1: t2.a5 | אלה שְׁנֵי האלמנטים שֶׁהַפְּחִיסוּת מְשַׁנָּה בהתמדה: אוֹמֶגָה גדולה, המישור, וְאוֹמֶגָה קטנה, הָאֶלִיפְּסָה שבתוכו. |
| מְשַׁנִּים | meshanim | homograph: meshanim (change, plural verb) vs mi-shanim (from years) | 2: summary.c2, summary.c2 | גּוֹבַהּ מְשַׁנִּים בשתי פעימות קטנות. |
| מִשְׁתַּנֶּה | mishtane | gender homograph: mishtane (it changes, masculine) vs mishtana | 2: opening.d4, t2.s1 | מה עוד מִשְׁתַּנֶּה במסלול, ומי אחראי לזה בכל גּוֹבַהּ? |
| מִשְׁתַּנָּה | mishtana | gender homograph: mishtana (it changes, feminine) vs mishtane | 2: t1.c5, t4.a1 | זו הַפְּרֶצֶסְיָה של קו הַצְּמָתִים: אוֹמֶגָה גדולה מִשְׁתַּנָּה, והנטייה נשארת כפי שהייתה. |
| מְתַקֵּן | metaken | homograph: metaken (corrects) vs mitkan (a facility) | 3: t5.e1, t6.a6, summary.c3 | אחד: כל לוויין פעיל מְתַקֵּן את המסלול שלו שוב ושוב. |
| מְתַקְּנִים | metaknim | homograph: metaknim (correct, verb) vs mitkanim (facilities) | 5: t2.c4, t3.d1, summary.s1, summary.c4 ... | במסלולים גבוהים הירח והשמש מַטִּים את המישור: כאפס נקודה שמונים וחמש מעלות בשנה אצל לוויין גֵּאוֹסְטַצְיוֹנָרִי שלא מְתַקְּנִים. |
| נָסוֹג | nasog | technical term: nasog (retrograde) | 4: t1.d4, t2.b4, t6.a4, t6.e1 | במסלול קוֹטְבִּי הוא לא מסתובב בכלל, ובמסלול נָסוֹג, מעל תשעים מעלות, הוא מסתובב מזרחה. |
| נִפְרְסָה | nifresa | passive form: nifresa (was deployed); the bare word can be read nifrosa | 1: t6.d2 | כך נִפְרְסָה באלפיים ושש קוֹנְסְטֶלַצְיָה של שישה לוויינים משיגור אחד: המישור של מי שחיכה למטה הסתובב מהר יותר, והתרחק בשלושים מעלות בכשלושה חודשים. |
| נִרְאֶה | nir'e | homograph: nir'e (looks, is seen; we will see) vs nir'a (was seen) | 1: t5.a3 | גרף הַגּוֹבַהּ שלה נִרְאֶה כמו שִׁינֵּי מַסּוֹר: שתיים או שלוש הרמות בשנה, כחמישה עשר מטר בשנייה. |
| סֵפֶר | sefer | homograph: sefer (a book) vs sapar (a barber) / safar (he counted) | 3: opening.e6, t1.d1, t2.c1 | הנוסחאות של סֵפֶר הקורס מופיעות עם דוגמה פתורה, והחישובים הכבדים מחכים בצד, למי שרוצה. |
| עוֹלֶה | ole | gender homograph: ole (rises, costs; masculine) vs ola | 11: opening.c4, opening.d6, t3.e5, t4.s1 ... | וכמה עוֹלֶה להחזיר אותם למקום? |
| עוֹלָה | ola | gender homograph: ola (costs; feminine) vs ole | 4: t1.a2, t3.b3, t4.c3, summary.c1 | עוקבים חודש אחרי לוויין במסלול של תחנת החלל, ומגלים שלא: אוֹמֶגָה גדולה יורדת כחמש מעלות ביום, וְאוֹמֶגָה קטנה עוֹלָה כמעט ארבע. |
| עָלֶיהָ | aleha | homograph: aleha (on it) vs aliya (a rise) | 2: opening.b1, t2.d3 | עד עכשיו ציירנו מסלול כמו מסילה: שישה מִסְפָּרִים, אֶלִיפְּסָה אחת, ולוויין שחוזר עָלֶיהָ לָנֶצַח. |
| עִקְבַת | ikvat | construct state of ikva (ground track of) | 1: opening.e5 | הכול נשען על מה שכבר למדתם: מהירות מסלולית, שֵׁשֶׁת האלמנטים, עִקְבַת קרקע, והמסלולים של הפרק הקודם. |
| פּוֹנָה | pona | gender homograph: pona (faces, feminine) vs pone | 1: opening.c3 | ולוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי, זה שֶׁהַצַּלַּחַת על הגג פּוֹנָה אליו, שורף דֶּלֶק בכל שנה רק כדי להישאר במקום. |
| פּוֹנֶה | pone | gender homograph: pone (faces, masculine) vs pona | 2: t2.a1, summary.f2 | אוֹמֶגָה קטנה מודדת לאן הוא פּוֹנֶה. |
| פָּחוּס | pachus | rare word: pachus (flattened) | 1: opening.b3 | כדור הארץ פָּחוּס, הָאַטְמוֹסְפֵרָה מגיעה הרבה יותר גבוה ממה שנדמה, והירח והשמש מושכים גם הם. |
| פָּסִיבַצְיָה | pasivatsya | technical loanword (passivation) | 1: t5.d6 | ובכל מסלול, הצעד האחרון הוא פָּסִיבַצְיָה: מרוקנים את הַדֶּלֶק והלחץ ומנתקים את הסוללות, כדי שהלוויין לא יתפוצץ. |
| פֶּרִיגֵיאָה | perige'a | technical loanword (perigee) | 1: summary.f1 | בכל הפרק אמרנו: פעימה קדימה, פֶּרִיגֵיאָה מעל הצפון, מַעֲבָר בעשר וחצי. |
| קוֹטְבִּי | kotbi | technical term: kotbi (polar); the bare word can be read kutbi | 3: t1.d4, t1.e3, t6.a3 | במסלול קוֹטְבִּי הוא לא מסתובב בכלל, ובמסלול נָסוֹג, מעל תשעים מעלות, הוא מסתובב מזרחה. |
| קוֹנְסְטֶלַצְיָה | konstelatsya | technical loanword (constellation) | 1: t6.d2 | כך נִפְרְסָה באלפיים ושש קוֹנְסְטֶלַצְיָה של שישה לוויינים משיגור אחד: המישור של מי שחיכה למטה הסתובב מהר יותר, והתרחק בשלושים מעלות בכשלושה חודשים. |
| קָפוּא | kafu | homograph: kafu (frozen) vs kaf'u (they froze) | 3: t6.c4, t6.e3, summary.d2 | בְּאֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית שתי הדחיפות שוות, וְהַפֶּרִיגֵיאָה עומדת במקומה: מסלול קָפוּא. |
| קֶפְּלֶר | kepler | name (Kepler) | 2: t1.a1, summary.a1 | במסלול של קֶפְּלֶר פועל כוח אחד, הכבידה של כדור ארץ כדורי, וחמישה מששת האלמנטים קבועים. |
| שֶׁהַגְּרָר | she-ha-grar | homograph: grar (drag, noun) vs garar (he dragged) | 3: t3.c4, t3.e4, summary.d3 | והפתעה: הלוויין שֶׁהַגְּרָר בולם מקיף מהר יותר. |
| שֶׁהַפְּחִיסוּת | she-ha-pkhisut | rare word: pkhisut (the Earth's flattening); can be read pachisot | 1: t2.a5 | אלה שְׁנֵי האלמנטים שֶׁהַפְּחִיסוּת מְשַׁנָּה בהתמדה: אוֹמֶגָה גדולה, המישור, וְאוֹמֶגָה קטנה, הָאֶלִיפְּסָה שבתוכו. |
| שֶׁהַצַּלַּחַת | she-ha-tsalachat | homograph: tsalachat (a dish) vs tsalachta / hitslachta (you succeeded) | 1: opening.c3 | ולוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי, זה שֶׁהַצַּלַּחַת על הגג פּוֹנָה אליו, שורף דֶּלֶק בכל שנה רק כדי להישאר במקום. |
| שׁוּגְּרוּ | shugru | passive form: shugru (were launched); the bare word can be read shigru (they launched) | 1: opening.s1 | בפברואר אלפיים עשרים ושתיים שׁוּגְּרוּ ארבעים ותשעה לוויינים למסלול נמוך מאוד, כמאתיים ועשרה קילומטר מעל הקרקע. |
| שִׁינֵּי | shinei | construct state: shinei (teeth of); the bare word can be read sheni / shinui | 1: t5.a3 | גרף הַגּוֹבַהּ שלה נִרְאֶה כמו שִׁינֵּי מַסּוֹר: שתיים או שלוש הרמות בשנה, כחמישה עשר מטר בשנייה. |
| שָׁלֵם | shalem | homograph: shalem (whole) vs shilem (paid) | 5: opening.c2, t1.d7, t2.a4, t6.b1 ... | וזה לא הכול: מישור המסלול שלה מסתובב כחמש מעלות בכל יום, ומשלים סיבוב שָׁלֵם בשבעים ושלושה ימים. |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | 5: t1.b5, t2.b3, t2.b5, t3.a1 ... | וגם שָׁם, בגובה של תחנת החלל, היא רק אחד חלקי שבע מאות מהכבידה. |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 3: opening.c1, opening.e2, t2.a5 | תחנת החלל, ארבע מאות ועשרים קילומטר מעלינו, מאבדת כשבעים מטר של גּוֹבַהּ בכל יום: שְׁנֵי קילומטרים בחודש. |
| שֵׁשֶׁת | sheshet | construct state of six: sheshet (the six of) | 3: opening.e5, t1.d6, t6.a5 | הכול נשען על מה שכבר למדתם: מהירות מסלולית, שֵׁשֶׁת האלמנטים, עִקְבַת קרקע, והמסלולים של הפרק הקודם. |
| תּוֹרְכֶם | torkhem | rare form: torkhem (your turn) | 1: summary.e3 | ועכשיו תּוֹרְכֶם. |
| תִּמְרוֹן | timron | technical term: timron (a maneuver) | 4: t4.a1, t4.e1, t4.e4, t5.c1 | תִּמְרוֹן הוא שינוי של המסלול בעזרת מנוע. |
| תִּמְרוֹנִים | timronim | technical term: timronim (maneuvers) | 1: t3.e5 | בנושא הבא: תִּמְרוֹנִים. |

### Test text (75 sentences that together hold every vocalized form, about 4,877 characters, 4 to 5 minutes)

Send these sentences to the voice exactly as written (each is a sentence of the `say` text of the row named):

- `opening.s1` בפברואר אלפיים עשרים ושתיים שׁוּגְּרוּ ארבעים ותשעה לוויינים למסלול נמוך מאוד, כמאתיים ועשרה קילומטר מעל הקרקע.
- `opening.a2` שלושים ושמונה מהם לא הצליחו לטפס מִשָּׁם, ונשרפו בָּאַטְמוֹסְפֵרָה בתוך ימים.
- `opening.a3` אף אחד לא יָרָה עליהם, ושום דבר לא התקלקל בהם.
- `opening.b1` עד עכשיו ציירנו מסלול כמו מסילה: שישה מִסְפָּרִים, אֶלִיפְּסָה אחת, ולוויין שחוזר עָלֶיהָ לָנֶצַח.
- `opening.b3` כדור הארץ פָּחוּס, הָאַטְמוֹסְפֵרָה מגיעה הרבה יותר גבוה ממה שנדמה, והירח והשמש מושכים גם הם.
- `opening.b4` כל אחד מהם מְשַׁנֶּה את המסלול קצת, כל הזמן.
- `opening.c3` ולוויין תקשורת גֵּאוֹסְטַצְיוֹנָרִי, זה שֶׁהַצַּלַּחַת על הגג פּוֹנָה אליו, שורף דֶּלֶק בכל שנה רק כדי להישאר במקום.
- `opening.d3` הראשונה: מי מְסוֹבֵב את מישור המסלול?
- `opening.d4` מה עוד מִשְׁתַּנֶּה במסלול, ומי אחראי לזה בכל גּוֹבַהּ?
- `opening.e5` הכול נשען על מה שכבר למדתם: מהירות מסלולית, שֵׁשֶׁת האלמנטים, עִקְבַת קרקע, והמסלולים של הפרק הקודם.
- `t1.b1` הגדולה שבהן נובעת מהצורה של כדור הארץ: הרדיוס שלו במשווה גדול בעשרים ואחד קילומטר מהרדיוס בַּקְּטָבִים.
- `t1.b2` מודל הַחֲגוֹרָה מתאר אותו כך: כדור מושלם, ועוד חֲגוֹרָה של מסה סביב קו המשווה.
- `t1.b4` מעל קו המשווה ומעל הַקּוֹטֶב המשיכה הצידית היא אפס.
- `t1.b5` המספר שמודד אותה נקרא ג׳יי שתיים: קצת יותר מֵאַלְפִּית.
- `t1.c5` זו הַפְּרֶצֶסְיָה של קו הַצְּמָתִים: אוֹמֶגָה גדולה מִשְׁתַּנָּה, והנטייה נשארת כפי שהייתה.
- `t1.d5` השלישי הוא הָאֶקְסְצֶנְטְרִיּוּת: במסלול אֶלִיפְּטִי מאוד כמו מוֹלְנִיָה, הקצב גדול כמעט פי חמישה.
- `t1.d6` יוצא ארבע נקודה תשעים וחמש מעלות ביום, מַעֲרָבָה.
- `t1.e3` הוא צונח עם הַגּוֹבַהּ, ומתאפס במסלול קוֹטְבִּי.
- `t1.e3` שלושה: הקצב תלוי בגובה, בנטייה וּבָאֶקְסְצֶנְטְרִיּוּת.
- `t2.a1` אוֹמֶגָה קטנה מודדת לאן הוא פּוֹנֶה.
- `t2.a3` זה סיבוב קו הָאַפְּסִידִים.
- `t2.a5` אלה שְׁנֵי האלמנטים שֶׁהַפְּחִיסוּת מְשַׁנָּה בהתמדה: אוֹמֶגָה גדולה, המישור, וְאוֹמֶגָה קטנה, הָאֶלִיפְּסָה שבתוכו.
- `t2.b2` ככל שהנטייה גְּדֵלָה הוא יורד, ובנטייה שישים ושלוש נקודה ארבע מעלות הוא מתאפס.
- `t2.b5` הַגּוֹבַהּ וְהָאֶקְסְצֶנְטְרִיּוּת קובעים רק כמה מהר הָאֶלִיפְּסָה מסתובבת, לא איפה היא נעצרת.
- `t2.c1` סֵפֶר הקורס קורא להם נשימות מסלול.
- `t2.d4` וְהַגְּרָר?
- `t2.e4` כוחות הכבידה מְסוֹבְבִים את המסלול וּמַטִּים אותו.
- `t3.a2` בכל שנייה הלוויין חוֹצֶה שבע נקודה שבע קילומטר של אוויר, ומתנגש בכל מולקולה בדרך.
- `t3.a4` נוסחת הַסֵּפֶר: חצי, כפול מְקַדֵּם הַגְּרָר, כפול שטח החתך, כפול צפיפות האוויר, כפול המהירות בריבוע.
- `t3.b4` ויש קפיצות קצרות: סופה גֵּאוֹמַגְנֶטִית מחממת את הָאַטְמוֹסְפֵרָה בתוך שעות.
- `t3.c2` במסלול אֶלִיפְּטִי כמעט כל הַגְּרָר מתרכז ליד הַפֶּרִיגֵיאָה, שָׁם האוויר צפוף בהרבה.
- `t3.c3` בלימה בַּפֶּרִיגֵיאָה מורידה את הָאַפּוֹגֵיאָה, וְהַפֶּרִיגֵיאָה עצמה כמעט לא זזה.
- `t3.d1` בגובה מאתיים קילומטר כְּיוֹמַיִים.
- `t3.d5` זו הכניסה לָאַטְמוֹסְפֵרָה.
- `t3.e1` אחד: הַגְּרָר פועל נגד התנועה, ותלוי יותר מכול בצפיפות האוויר, שיורדת מהר עם הַגּוֹבַהּ וְעוֹלָה כשהשמש פעילה.
- `t3.e2` שניים: הַגְּרָר מוריד את המסלול וּמְעַגֵּל אותו, והלוויין עצמו מקיף מהר יותר.
- `t3.e5` בנושא הבא: תִּמְרוֹנִים.
- `t4.a4` זה הַמַּטְבֵּעַ: לכל מַעֲבָר יש מחיר, והוא לא תלוי בגודל הלוויין.
- `t4.b2` המסלול נעשה אֶלִיפְּסָה: הַפֶּרִיגֵיאָה בנקודת הפעימה, וְהָאַפּוֹגֵיאָה בצד הנגדי, בגובה ארבעת אלפים וחמש מאות.
- `t4.b3` בָּאַפּוֹגֵיאָה הוא איטי מדי בשביל מסלול מעגלי.
- `t4.c2` מְסוֹבְבִים אותה: אותו גודל, כיוון אַחֵר.
- `t4.d1` הַדֶּלֶק גָּדֵל מהר יותר מהדלתא וי: במנוע הִידְרָזִין קטן, מאה מטר בשנייה עולים ארבעה וחצי אחוזים מהמסה, וארבעת אלפים כבר שמונים וארבעה.
- `t4.d3` הַמַּעֲבָר למסלול הַגֵּאוֹסְטַצְיוֹנָרִי: שמונים ושלושה אחוזים.
- `t4.e2` שניים: ממסלול מעגלי אחד לְאַחֵר עוברים בשתי פעימות קדימה, בהפרש של חצי הַקָּפָה: מַעֲבַר הוֹהְמָן.
- `t4.e3` שלושה: שינוי נטייה נותנים בַּצּוֹמֶת, בניצב למסלול, והוא הַתִּמְרוֹן היקר ביותר: מאה שלושים וארבעה מטר בשנייה על כל מַעֲלָה.
- `t4.e4` וְאִם כל תִּמְרוֹן עוֹלֶה דֶּלֶק, וְהַדֶּלֶק סופי, כמה זמן אפשר להחזיק לוויין במקומו?
- `t5.a3` גרף הַגּוֹבַהּ שלה נִרְאֶה כמו שִׁינֵּי מַסּוֹר: שתיים או שלוש הרמות בשנה, כחמישה עשר מטר בשנייה.
- `t5.b3` הצורה של קו המשווה סוחפת אותו לאורך הטבעת, אֶל אחת משתי נקודות יַצִּיבוֹת.
- `t5.c4` כְּשֶׁהַדֶּלֶק נגמר, המשימה נגמרת, גם אִם כל המכשירים עובדים.
- `t5.d2` לכן בסוף החיים מְפַנִּים את המסלול.
- `t5.d6` ובכל מסלול, הצעד האחרון הוא פָּסִיבַצְיָה: מרוקנים את הַדֶּלֶק והלחץ ומנתקים את הסוללות, כדי שהלוויין לא יתפוצץ.
- `t5.e3` לוויין נמוך מורידים אֶל הָאַטְמוֹסְפֵרָה, לוויין גֵּאוֹסְטַצְיוֹנָרִי מַעֲלִים למסלול קבורה, ואת שניהם מנטרלים.
- `t6.a2` הכיוון אֶל השמש מתקדם מזרחה שלוש מאות ושישים מעלות בשנה, קצת פחות מִמַּעֲלָה ביום.
- `t6.a4` מִנּוּסְחַת הַפְּרֶצֶסְיָה, בגובה שש מאות קילומטר: תשעים ושבע נקודה שמונה מעלות.
- `t6.a6` לכן המנוע מְתַקֵּן סטיות קטנות, ואת המישור מְסוֹבֶבֶת הַפְּחִיסוּת, בלי דֶּלֶק.
- `t6.b1` במסלול נעול הָעִקְבָה חוזרת על עצמה: הלוויין משלים מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים.
- `t6.b4` לכן גּוֹבַהּ הנעילה תלוי בנטייה: חמש עשרה הַקָּפוֹת ביום ננעלות בחמש מאות שישים ושניים קילומטר בנטייה הֶלְיוֹסִינְכְרוֹנִית, ובארבע מאות תשעים ושבעה בנטייה של תחנת החלל.
- `t6.c3` כְּשֶׁהַפֶּרִיגֵיאָה מעל הנקודה הצפונית של המסלול, האי סימטריה דוחפת אותה קדימה, וחזק יותר ככל שהמסלול עגול יותר.
- `t6.c4` בְּאֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית שתי הדחיפות שוות, וְהַפֶּרִיגֵיאָה עומדת במקומה: מסלול קָפוּא.
- `t6.d2` כך נִפְרְסָה באלפיים ושש קוֹנְסְטֶלַצְיָה של שישה לוויינים משיגור אחד: המישור של מי שחיכה למטה הסתובב מהר יותר, והתרחק בשלושים מעלות בכשלושה חודשים.
- `t6.d4` וזו התמונה המלאה: בַּגְּרָר, בשמש ובירח נלחמים בְּדֶלֶק.
- `t6.e1` זה מסלול נָסוֹג, מעט מֵעֵבֶר לתשעים מעלות.
- `summary.a1` התשובה: כי המסלול של קֶפְּלֶר הוא מודל.
- `summary.a3` ובפרק מצאנו שהן עושות שלושה דברים שונים: מְסוֹבְבוֹת, מַטּוֹת ומורידות.
- `summary.b3` השמש והירח מַטִּים.
- `summary.c1` קילומטר של גּוֹבַהּ עוֹלֶה כחצי מטר בשנייה, וּמַעֲלָה אחת של נטייה עוֹלָה מאה שלושים וארבעה.
- `summary.c2` גּוֹבַהּ מְשַׁנִּים בשתי פעימות קטנות.
- `summary.c4` במסלול הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא, הַפְּחִיסוּת עושה בחינם את מה שהמשימה צריכה.
- `summary.d1` הוא משוגר לנטייה של כתשעים ושמונה מעלות, וְהַפְּחִיסוּת מְסוֹבֶבֶת את המישור שלו יחד עם השמש.
- `summary.d2` הַגּוֹבַהּ שלו נעול, והמסלול שלו קָפוּא: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית וּפֶרִיגֵיאָה מעל הצפון.
- `summary.d3` פעימות קטנות וּתְכוּפוֹת מחזירות את הַגּוֹבַהּ שֶׁהַגְּרָר לקח, ומדי פעם מְתַקְּנִים גם את הנטייה, בגלל השמש והירח.
- `summary.e2` נלחמים בהפרעות שמזיקות, רותמים את ההפרעות שעוזרות, ומשאירים מספיק דֶּלֶק כדי לְפַנּוֹת את המקום בסוף.
- `summary.e3` ועכשיו תּוֹרְכֶם.
- `summary.f1` בכל הפרק אמרנו: פעימה קדימה, פֶּרִיגֵיאָה מעל הצפון, מַעֲבָר בעשר וחצי.
- `summary.f3` זה הפרק הבא: זמן, מערכות צירים וְהַכְוָונַת הלוויין.

### Words left without niqqud on purpose

`קו המשווה`, `נטייה`, `מישור`, `מסלול`, `לוויין`, `פעימה`, `קדימה`, `אחורה`, `מזרחה`, `הפרעה`, `נעול`, `תחזוקת`, the
prefixed `בגובה` and `לגובה` (only the bare `גובה` is marked), `למעלה`, `כלפי מעלה` and `למטה` as "up" and "down", and the number
words have one common reading and are written without marks, as in the scripts of chapters 1 to 4. They were not heard
in a recording here, so listen for them in the test recording.

Words the narration avoids because no spelling makes them safe: the feminine `מטה` (tilts; the narration says
`מסיטה`, and keeps `מַטִּים` and `מַטּוֹת` for the plural), the verb `קטן` (gets smaller; `מתקצר`, `יורד`),
`מכוון` and `מכוונת` (`פונה`, `מורידה אותם`), `למעלה אחת` (for one degree; `על כל מַעֲלָה`), `מעלה אותה`
(raises it; `מחזירה אותה למעלה`) and `ממעבר למעבר` (`פעם נמוך ופעם גבוה`).

Symbols are spoken as words in `say`: Δv is `דלתא וי`, J2 and J3 are `ג׳יי שתיים` and `ג׳יי שלוש`, GPS is
`ג׳י פי אס`; Ω and ω are `אוֹמֶגָה גדולה` and `אוֹמֶגָה קטנה`, also in the caption. Decimals are read digit by digit after
`נקודה` (`אפס נקודה שמונים וחמש` for 0.85 is the one exception, read as a two-digit number, as people say it).


### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script, in both languages, until the takes exist. For Hebrew expect these, and add the
ones that appear:

- Symbols and acronyms said as words: `דלתא וי` → Δv or דלתא V, `ג׳יי שתיים` → J2, `ג׳יי שלוש` → J3,
  `ג׳י פי אס` → GPS, `אומגה גדולה` / `אומגה קטנה` → Ω / ω.
- Numbers said in words and written in digits (`שֵׁשֶׁת אלפים תשע מאות שבעים ושמונה` → 6,978; `אפס נקודה שמונים וחמש` → 0.85;
  `עשר וחצי` → 10:30; `אלפיים ושש` → 2006).
- Loanwords with more than one spelling: `הליוסינכרוני` / `הליו-סינכרוני`, `גאוסטציונרי` / `גיאוסטציונרי`,
  `פרצסיה` / `פרסציה`, `אפסידים`, `אקסצנטריות`, `הוהמן` / `הומן`, `פסיבציה`, `הידרזין`, `קונסטלציה`, `גאומגנטית`.
- `עקבה` / `עקבא`, `מעלה` / `מעלות` after a number. Several of these are cue words (`הליוסינכרוני`, `הפחיסות`,
  `דלתא`, `ג׳יי`), so add the pairs the check reports.


## Doubts and choices for the user

1. **Length.** Every script is inside 2,000 to 2,600 characters. The Hebrew estimates are 3:19 to 3:50 and the English
   ones 3:52 to 4:18; the meta file plans 4 to 5 minutes a video, so both fit. Topic 6 is the densest (2,544
   characters); if it must be shorter, the rows to cut first are a5 (the course book's 600) and d2 to d3 (the 2006
   constellation).
2. **Takes.** Six takes per video, the same grouping in both languages, each a run of consecutive rows. The Hebrew
   takes are 20 to 47 s. The English ones reach 51 to 53 s in five places (t2 A, t3 A, t4 A, t5 A, t6 D); chapter 4's
   English takes reached 61 s. Splitting them would give seven takes.
3. **The hook of the opening** (49 satellites launched in February 2022, 38 lost after a storm from the Sun) names no
   operator and no product, in the narration or on screen. The fact and its source are the chapter's (opening text;
   fact log).
4. **Names on screen.** The 2006 constellation of topic 6 is not named in the narration; its name
   (FORMOSAT-3/COSMIC) appears once on screen, as the header of row t6 d2, because the chapter names it as the source
   of the example. Sentinel-2 is not named anywhere in these eight videos. If scientific mission names count as
   product names for the public site, delete that one header.
5. **Where the videos follow the chapter against the course book.** t1 d3: the rate depends on the inclination too
   (cosine). t2 c1: "orbit breathing" comes from the uneven spread of mass. t3 b5: the day side is the denser one.
   t6 a5: the formula takes the distance from the Earth's centre, 6,978 km, not the altitude, 600 (the screen shows
   that 600 would give 90.0°). t6 b2 and b3: a "whole number of days" is 24 hours only for a sun-synchronous plane.
   The book's slip about 8 laps a day (16 is right) is not mentioned.
6. **The station's numbers are a computed example**, as in the chapter: t1 a2 says "track a satellite in the station's
   orbit for a month", and the readouts are the formula's (ΔΩ −4.95° a day, Δω +3.7° a day).
7. **Two numbers for one thing.** A satellite left at 800 km stays "about 300 years" in the table of topic 3 (said in
   t3 d2) and "280 years" in the disposal simulation of topic 5 (said in t5 d4). Both are the chapter's; the videos
   follow each topic's own number.
8. **Rules on disposal** (t5 d3): "the international guidelines: no more than 25 years" (IADC, 2025 text) and "the new
   rules in the United States and in Europe: 5 years" (FCC; the European Space Agency for its own missions). The
   narration says "Europe" as the chapter does; the screen says 'Europe (ESA)' and 'as of December 2026'. Check again
   before the Hebrew recording.
9. **Things moved or left out.** t4: the fuel curve (the rocket equation) is shown at the start of section D, next to
   the price ladder, not in section A where the topic text has it. t3: the seasonal change of density (April and
   October) is left out. t1: the direction of the turn by inclination (direct, polar, retrograde) is told with the
   formula in section D. t6: the "pear shape" and J3 are kept; the deep-dive on the eccentricity vector is left out.
10. **The chapter summary gives no numbers of the chapter product.** The life of the imaging satellite is told in
    general terms (about 98°, an eccentricity of about a thousandth); 97.8°, the lock altitude, the yearly keeping and
    the braking burn at 590 km are left for the learner. Rows f1 and f2 (forward relative to what, 10:30 by which
    clock) are the video's own bridge to chapter 6.
11. **Spoken forms.** Δv is said `דלתא וי`, J2 `ג׳יי שתיים`, GPS `ג׳י פי אס`; Ω and ω are `אומגה גדולה` and
    `אומגה קטנה`, also in the caption (t1 a2, c5, e4; t2 a1, a5, b1, e1). If the course says them differently, only `say`
    (and for omega the caption) changes.
12. **Numbers rounded in speech.** "About five degrees a day" (4.95), "a little under one degree a day" (0.9856),
    "almost twenty-five times" (24), "about a hundred fifty" (152), "about thirty-seven hundred" (3,670), "about a
    thousandth" (0.00103 to 0.00115); the exact numbers are on screen.
13. **Outlines in `data/00-meta.json`.** Each video's section above starts with a note on its outline and, where the
    topic text suggested better, a proposed wording. The meta file itself was not changed.
14. **Files not changed here:** `tools/video/videos.json` (every chapter 5 poster still at `s1`/0.9; `POSTER_ROW` in
    each docs module gives the intended poster) and `data/00-meta.json`.
15. **Form of address.** The chapter text speaks to one reader; the videos speak in the plural (תדעו, כתבו, תורכם), as
    the videos of chapters 1 to 4 do.
16. **The Hebrew voice** is not chosen (`VOICE["he"]` is "TBD (recorded later)"); the pronunciation list and the test
    text above are for that day.
17. **Short names on three title cards.** To fit one line, the title card of t1 says 'Oblateness and nodal precession'
    / 'פחיסות ופרצסיה של קו הצמתים', that of t2 '... and more perturbations' / '... והפרעות נוספות', and that of t5
    'Station keeping and disposal' / 'תחזוקת מסלול וסילוק'. The full topic names are on the "next topic" cards and in
    the titles table of the English section.


## English version

Both languages were written together, row by row: every narrated row has `en` next to `he`, and `cues.en` holds the
same number of cue words as `cues.he`, in the same order. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. The
English is recorded first (Microsoft neural voice en-US-AndrewNeural, through Edge read-aloud) over Hebrew captions.

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | Hebrew words | English estimate | Hebrew estimate | Ratio (time) | Ratio (words) |
|---|---|---|---|---|---|---|
| `ch05_opening` | 502 | 373 | 3:52 | 3:19 | 1.16 | 1.35 |
| `ch05_t1` | 521 | 432 | 4:00 | 3:48 | 1.06 | 1.21 |
| `ch05_t2` | 546 | 440 | 4:09 | 3:50 | 1.08 | 1.24 |
| `ch05_t3` | 535 | 408 | 4:04 | 3:35 | 1.14 | 1.31 |
| `ch05_t4` | 568 | 437 | 4:18 | 3:48 | 1.13 | 1.30 |
| `ch05_t5` | 561 | 422 | 4:14 | 3:40 | 1.15 | 1.33 |
| `ch05_t6` | 568 | 442 | 4:16 | 3:49 | 1.12 | 1.29 |
| `ch05_summary` | 543 | 388 | 4:07 | 3:24 | 1.21 | 1.40 |

The English is 1.21 to 1.40 times the Hebrew in words and 1.06 to 1.21 times in estimated time. It was written tight on
purpose: contractions ("doesn't", "can't", "you'll"), and four-digit numbers said the short way ("forty-five hundred",
"fifteen hundred eighty-four", "thirty-eight hundred forty-nine", "thirteen hundred thirty-five", "sixty-nine hundred
seventy-eight", "thirty-seven hundred"). No row and no fact of the Hebrew is missing from the English.

### Titles and fixed phrases

| Hebrew | English |
|---|---|
| פתיחת הפרק: למה מסלול לא נשאר במקומו? | Chapter opening: why doesn't an orbit stay put? |
| סיכום נושא 1: פחיסות כדור הארץ ופרצסיה של קו הצמתים | Topic 1 summary: the Earth's oblateness and nodal precession |
| סיכום נושא 2: סיבוב קו האפסידים והפרעות כבידה נוספות | Topic 2 summary: apsidal rotation and more perturbations |
| סיכום נושא 3: גרר אטמוספרי ודעיכת מסלול | Topic 3 summary: atmospheric drag and orbital decay |
| סיכום נושא 4: תמרונים | Topic 4 summary: maneuvers |
| סיכום נושא 5: תחזוקת מסלול וסילוק בסוף החיים | Topic 5 summary: station keeping and end-of-life disposal |
| סיכום נושא 6: שימושים בהפרעות מסלול | Topic 6 summary: using orbital perturbations |
| סיכום הפרק: מסלול הוא דבר שמתחזקים | Chapter summary: an orbit is something you maintain |
| סיכום קצר של הנושא ה... | A short summary of the first (second, ...) topic: |
| שלושה דברים לקחת מהנושא. אחד: ... שניים: ... שלושה: ... | Three things to take away. One: ... Two: ... Three: ... |
| בנושא הבא: ... | Next topic: ... |
| כל הפרק החמישי בסיפור אחד | All of chapter five in one story |
| מסלול אינו מסילה שמניחים פעם אחת. הוא מצב שמחזיקים. | An orbit is not a rail laid once. It is a state you hold. |
| ועכשיו תורכם. | Now it's your turn. |
| זה הפרק הבא: זמן, מערכות צירים והכוונת הלוויין. | That's the next chapter: time, reference frames and attitude. |

The six questions (opening d3 to d8; each is also the first row of its topic video):

| # | Hebrew | English | In the topic video (`s1`) |
|---|---|---|---|
| 1 | נשאל שש שאלות. הראשונה: מי מסובב את מישור המסלול? | We'll ask six questions. First: who turns the orbit's plane? | A short summary of the first topic: who turns the orbit's plane? |
| 2 | מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה? | What else changes in the orbit, and who's responsible at each altitude? | A short summary of the second topic: what else changes in the orbit, and who's responsible at each altitude? |
| 3 | למה לוויין נמוך מאבד גובה, ומתי הוא נופל? | Why does a low satellite lose altitude, and when does it fall? | A short summary of the third topic: why does a low satellite lose altitude, and when does it fall? |
| 4 | איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה? | How do you move a satellite from orbit to orbit, and what does it cost? | A short summary of the fourth topic: how do you move a satellite from orbit to orbit, and what does it cost? |
| 5 | כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר? | How much fuel does staying in place take, and what do you do when it runs out? | A short summary of the fifth topic: how much fuel does staying in place take, and what do you do when it runs out? |
| 6 | והאחרונה הופכת את הסיפור: איך גורמים להפרעות לעבוד בשבילנו? | The last turns the story around: how do you make perturbations work for you? | A short summary of the sixth topic: how do you make perturbations work for you? |

### Key terms, as the narration says them

On-screen English labels should use the same words.

| Hebrew | English in the narration | Note |
|---|---|---|
| הפרעת מסלול, הפרעות | orbital perturbation; perturbations | the name once in each video, then "perturbations" |
| מסילה | rail | opening b1, summary e1: "an orbit is not a rail laid once" |
| המסלול של קפלר, מודל | Kepler's orbit; model |  |
| מישור המסלול, המישור | the orbit plane; the plane | "the orbit's plane" in the question of topic 1; chapter 4 said "the orbital plane" |
| ששת האלמנטים, האלמנטים | the six elements; the elements | as in chapter 2 |
| אומגה גדולה, אומגה קטנה | capital omega; small omega | Ω and ω on screen |
| גובה | altitude | as in chapter 4 |
| הקפה | lap | as in chapters 1 to 4 |
| חצי ציר ראשי | semi-major axis | t6 a5 says "the distance from the Earth's center", as the Hebrew does |
| נטייה | inclination |  |
| אקסצנטריות | eccentricity | "about a thousandth" |
| פחוס, הפחיסות | flattened; oblateness | "the Earth's oblateness", then "the oblateness"; chapters 1 to 4 said "flattening" |
| מודל החגורה, חגורה | the belt model; belt |  |
| המשיכה הצידית | sideways pull |  |
| קו המשווה, מישור המשווה | the equator; the equatorial plane |  |
| J2, J3 | J two; J three | written so in `en`, so that the voice reads the digit |
| סביבון | spinning top |  |
| קו הצמתים, צומת | line of nodes; node |  |
| הפרצסיה של קו הצמתים | nodal precession | "the precession formula", "the precession rate" |
| מערבה, מזרחה | west; westward; east |  |
| מסלול ישר, מסלול קוטבי, מסלול נסוג | direct orbit; polar orbit; retrograde orbit |  |
| קו האפסידים | line of apsides |  |
| סיבוב קו האפסידים | apsidal rotation |  |
| פריגיאה, אפוגיאה | perigee; apogee | mostly without "the" |
| הנטייה הקריטית | the critical inclination |  |
| נשימות מסלול | orbit breathing | the course book's own term; not a standard English one |
| מחזוריות, מצטבר | periodic; cumulative | t2 c2 |
| הפרעת גוף שלישי | third-body perturbation |  |
| לחץ קרינת השמש | solar radiation pressure |  |
| מטים | tilt | what the Sun and the Moon do to the plane; the three verbs of the summary: turn, tilt and lower |
| מי שולט באיזה גובה | who rules at which altitude | t2 d1 |
| גרר | drag |  |
| מקדם הגרר, שטח החתך, צפיפות האוויר | drag coefficient; cross-section area; air density | t3 a4 |
| פעילות השמש | solar activity | "a minimum" and "a strong peak"; "a peak solar year" in t5 |
| סופה גאומגנטית | geomagnetic storm | "a storm from the Sun" in the opening |
| דעיכת מסלול | orbital decay |  |
| מתעגל | becomes rounder | "rounds it" in the takeaway |
| זמן החיים | lifetime | "how long ... stays up" |
| הכניסה לאטמוספרה | re-entry |  |
| תמרון | maneuver |  |
| פעימה | burn | "a forward burn", "a braking burn" |
| Δv | delta-v | one word with a hyphen, so that it is one cue token |
| מטר בשנייה | meters per second |  |
| המטבע | the currency | t4 a4 |
| מעבר | transfer | "crossing" where מעבר is a pass over the equator (t6 a3, a6; summary f1) |
| מעבר הוהמן | Hohmann transfer |  |
| שינוי מישור, שינוי נטייה | plane change; inclination change |  |
| בניצב | at right angles |  |
| משגר | launcher |  |
| הידרזין, מנוע חשמלי | hydrazine; electric engine |  |
| תחזוקת מסלול | station keeping |  |
| הרמת מסלול | reboost | "raise" for one of the six raises of t6 d3 |
| שיני מסור | sawtooth |  |
| תיבה | box | on screen: 'station-keeping box' / 'תיבת העמדה' |
| תחזוקת צפון-דרום, תחזוקת מזרח-מערב | north-south keeping; east-west keeping |  |
| נקודות יציבות | stable points |  |
| תקציב Δv | delta-v budget |  |
| מפנים את המסלול, הפינוי | clear the orbit; disposal | on screen: 'post-mission disposal' / 'סילוק בסוף החיים' |
| פעימת בלימה | braking burn |  |
| ההנחיות הבין-לאומיות | the international guidelines |  |
| מסלול קבורה | graveyard orbit |  |
| פסיבציה | passivation | "made safe" for מנטרלים (t5 e3) |
| מסלול הליוסינכרוני | sun-synchronous orbit |  |
| שעת המעבר | crossing time |  |
| שעה מקומית | local time |  |
| עקבה | track | "the ground track" in the opening |
| מסלול נעול | repeat ground track orbit | the field's term, as in chapter 4; the lock stays in "lock altitude", "lock at" and "locked" |
| גובה הנעילה | lock altitude |  |
| מסלול קפוא | frozen orbit |  |
| האי-סימטריה | the asymmetry | "not symmetric north to south", "pear-shaped" |
| קונסטלציה | constellation |  |
| נלחמים, רותמים | fight; harness |  |
| בחינם | for free |  |
| מצב שמחזיקים | a state you hold |  |
| תוכנית חיים | life plan |  |
| מערכות צירים, הכוונת הלוויין | reference frames; attitude | the name of chapter 6 |
| תחנת החלל | the space station | "the station" after the first mention in a video |
| לוויין תקשורת גאוסטציונרי | geostationary communications satellite |  |
| ספר הקורס | the course book | "the book's formula" |
| לוויין צילום | imaging satellite |  |

Numbers are written as they are said, the same numbers as in the Hebrew: "four point nine five degrees a day", "zero
point eight five degrees a year", "sixty-three point four degrees", "ten thirty", "two thousand six", "twenty
twenty-two", "one seven-hundredth", "four hundred billion times".

### Rows where the English needed a different emphasis

- **Short number forms** (t4 b1, b2, b5, b6, d3; t6 a5, d3): "forty-five hundred", "fifteen hundred eighty-four",
  "thirty-eight hundred forty-nine", "thirteen hundred thirty-five", "sixty-nine hundred seventy-eight",
  "thirty-seven hundred". The cue rides on the first word of the number ("fifteen", "sixty-nine", "thirty-seven").
- **t1 a2.** "Track a satellite in the station's orbit for a month, and it isn't so" for עוקבים חודש ... ומגלים שלא.
- **t2 b1.** The bracket is read out: "four minus five sine squared of the inclination"; the caption shows the formula.
- **t3 a1.** "Where the space station flies" for בגובה של תחנת החלל, so that "altitude" is not said twice in the row.
- **opening c3.** "The one your rooftop dish points at" for זה שהצלחת על הגג פונה אליו.
- **t5 d2, e3; summary e2.** מפנים את המסלול is "you clear the orbit" and "clear the place"; the noun on screen is
  'post-mission disposal'.
- **t6 b1, e2; summary c4, d2.** מסלול נעול is "a repeat ground track orbit"; in the summary's life story the altitude
  "is locked".
- **t6 a3, a6; summary f1.** שעת המעבר is "the crossing time", מעבר ב-10:30 "a crossing at ten thirty".
- **summary a3.** The three verbs are bare: "turn, tilt and lower" (the Hebrew has three participles).
- **Takeaway rows** (e1 to e3 of every topic video): the cue is on "One", "Two", "Three", as the Hebrew cue is on
  אחד, שניים, שלושה.

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers in digits and symbols: 4.95, 0.85, 63.4, 97.8, 6,978, 10:30, 2006, 2022, 1/700, "km", "m/s", "%".
- "J two" → J2, "J three" → J3, "delta-v" → Delta V or ΔV, "capital omega" / "small omega" → Ω / ω.
- Hyphens: "sun-synchronous" / "sun synchronous", "re-entry" / "reentry", "semi-major", "north-south", "east-west",
  "pear-shaped", "third-body", and the compound numbers ("ninety-seven", "sixty-nine"). Several of these are cue words, so add the pairs the check reports.
- Names and rare words: Hohmann (Homan), Molniya, Kepler, hydrazine, apsides, apsidal, perigee, apogee, reboost,
  passivation, oblateness.

### Doubts for the English

1. **"Oblateness" here, "flattening" in chapters 1 to 4.** Chosen on purpose: it is the field's word and the name of
   the chapter's first topic; chapter 4's plan already notes the change.
2. **"Repeat ground track orbit"** is the standard name but long; an on-screen label that says "locked orbit" would not
   match the narration. "Lock altitude" keeps the chapter's picture of a lock.
3. **"Orbit breathing"** (t2 c1) translates the course book's נשימות מסלול literally and says so ("the course book
   calls them"); there is no standard English term for it.
4. **"Burn" for פעימה.** The Hebrew term means an impulse; "burn" is what English-speaking operators say. A label that
   says "impulse" would not match.
5. **"Station keeping"** is used for a low satellite too (t5 a1), as the chapter uses תחזוקת מסלול for both; for the
   space station the row says "reboost".
6. **How the voice reads "J two", "delta-v" and "Hohmann".** They are written for the voice; if one comes out wrong,
   respell it in `en` only ("delta-v" and "J" are cue words in t4 a4, the summary's c1 and e4, and t6 c2).
7. **Length.** The English takes of 51 to 53 s (t2 A, t3 A, t4 A, t5 A, t6 D) are one long breath for a synthetic
   voice; they are fine for the Microsoft voice, which is recorded row by row.


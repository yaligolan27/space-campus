# Chapter 4 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/04-orbit-types` (סוגי מסלולים והתאמתם למשימה). Eight videos, Hebrew only (narration and
captions in Hebrew, no English version). Written 2026-12-09. Nothing is drawn or recorded yet; the voice is not chosen.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timeline |
|---|---|---|---|
| `ch04_opening` | `tools/video/ch04_opening_script.py` | `tools/video/docs/ch04_opening.py` | `videos/opening/timeline.he.json` |
| `ch04_t1` | `tools/video/ch04_t1_script.py` | `tools/video/docs/ch04_t1.py` | `videos/t1/timeline.he.json` |
| `ch04_t2` | `tools/video/ch04_t2_script.py` | `tools/video/docs/ch04_t2.py` | `videos/t2/timeline.he.json` |
| `ch04_t3` | `tools/video/ch04_t3_script.py` | `tools/video/docs/ch04_t3.py` | `videos/t3/timeline.he.json` |
| `ch04_t4` | `tools/video/ch04_t4_script.py` | `tools/video/docs/ch04_t4.py` | `videos/t4/timeline.he.json` |
| `ch04_t5` | `tools/video/ch04_t5_script.py` | `tools/video/docs/ch04_t5.py` | `videos/t5/timeline.he.json` |
| `ch04_t6` | `tools/video/ch04_t6_script.py` | `tools/video/docs/ch04_t6.py` | `videos/t6/timeline.he.json` |
| `ch04_summary` | `tools/video/ch04_summary_script.py` | `tools/video/docs/ch04_summary.py` | `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words, the row ids, the cue words and the takes. This file
says what is on screen in each row. The docs modules hold the fact log (every number with its source or computation)
and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still points every poster at `s1`/0.9
and should be updated when the video is drawn.

## At a glance

| Video | Rows | `say` characters (without niqqud / with) | Estimated length | Takes (s) | Poster row |
|---|---|---|---|---|---|
| `ch04_opening` פתיחת הפרק | 35 | 2,016 / 2,083 | 3:17 | A1 31, A2 28, B 46, C 48, D 41 | `a7` at 0.9 |
| `ch04_t1` סיכום נושא 1: דרישות משימה והמחיר של הגובה | 35 | 2,343 / 2,595 | 3:36 | A 22, B 35, C 43, D 43, E1 31, E2 38 | `e5` at 0.95 |
| `ch04_t2` סיכום נושא 2: גאוסינכרוני וגאוסטציונרי | 34 | 2,435 / 2,597 | 3:44 | A1 38, A2 28, B 46, C 42, D 24, E 41 | `b6` at 0.95 |
| `ch04_t3` סיכום נושא 3: מסלולים אליפטיים גבוהים | 34 | 2,332 / 2,595 | 3:37 | A 40, B 39, C 31, D 30, E 30, F 42 | `a4` at 0.95 |
| `ch04_t4` סיכום נושא 4: קוטבי והליוסינכרוני | 30 | 2,388 / 2,573 | 3:43 | A1 32, A2 21, B 34, C 45, D 40, E 48 | `c1` at 0.95 |
| `ch04_t5` סיכום נושא 5: מסלול נעול ומסלול קפוא | 29 | 2,262 / 2,596 | 3:33 | A1 40, A2 26, B1 23, B2 30, C 44, E 46 | `b3` at 0.95 |
| `ch04_t6` סיכום נושא 6: מסלול נטוי, קונסטלציות ובחירת מסלול | 33 | 2,440 / 2,595 | 3:41 | A 44, B 37, C 45, D 24, E 26, F 39 | `c3` at 0.95 |
| `ch04_summary` סיכום הפרק: כל מסלול הוא עסקה | 30 | 2,074 / 2,250 | 3:15 | A 35, B 39, C 38, D 28, E 27, F 24 | `d4` at 0.9 |

The length rule (2,000 to 2,600 characters) is met on both counts; the count without niqqud is the one that measures
duration (the vocalization marks add characters, not time). The estimate is the one `build_timeline.py --estimate`
gives (0.47 s a word, 0.55 s a row, plus holds and silent beats); the two chapter 1 videos checked came out about 9 % shorter when recorded (`ch01_t4`: 221.6 s estimated, 201.1 s recorded; `ch01_summary`: 177.4 s and 161.5 s), which would put these eight at about 2:58 to 3:24.

## The chapter's visual language

One picture carries the chapter: **the Earth and its orbits, to scale**. Wherever distances are compared the picture is
to scale and carries the tag `המרחקים בקנה מידה`; where it cannot be (the Sun, the exaggerated flattening, the
exaggerated ellipse of the frozen orbit) it carries `לא בקנה מידה` or `מוגזם`.

Colours, by token name (core.js `C`), the same in all eight videos:

| Meaning | Token |
|---|---|
| Low orbit (LEO) shell; coverage, "what the orbit gives", a swath, a covered area | `C.c` (green) |
| Medium orbit (MEO), the navigation ring; a second satellite or plane | `C.a` (blue) |
| The geostationary ring and belt; an orbit ring on a globe; a ground track | `C.b` (orange) |
| Highly elliptical orbits (Molniya, Tundra), their tracks and half-hour dots | `C.e` (violet) |
| The satellite we follow, the ground station or site, the thing to look at now | `C.star` / `C.you` (gold) |
| The price: a hole in coverage, a miss, darkness, what is given up | `C.d` (pink) |
| The Sun and its direction | `C.flare` |
| The frozen orbit's glow | `C.ice` |
| Land on maps and globes | `C.panel` fill with a `C.muted` coastline |

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). Every caption is under 140
characters, so no caption wraps to three lines. Diagrams are not mirrored (the Earth, the altitude ruler with the Earth
at the left, maps with east at the right, graphs); everything that follows reading order is mirrored with `X()`:
title cards, readouts beside a picture, lists, tables, panels side by side, the takeaways, the next-topic card.
"Reading-order end" in the notes below means the side where a Hebrew line ends (the left of the frame).

Words on screen are Hebrew. LEO, MEO, GEO, HEO, SSO, GPS, QZSS, ITU and the names of satellites stay in Latin
letters, as in the chapter. Numbers on screen are the exact ones of the chapter even where the narration rounds
(for example "almost 36,000 km" is said while 35,786 is shown).

Recurring pictures, so that a viewer recognises them from video to video: the altitude ruler (opening, t1, t3 end,
t6, summary); the view from above the pole with the rigid spoke (t2, summary); the figure 8 on the map (t2, t3); the
face-on ellipse with half-hour dots (t3, t5, summary); the globe striped by a polar orbit (t4, summary); the year
seen from above with the plane line (t4, summary); the "one degree a day" pin (t2 a8 and t4 b3); the zoom window with
numbered day lines (t5, summary); the balance of "gives" against "costs" (opening, t1, t5, t6).

## The shared kit: `tools/video/ch04_kit.js`

Loaded after `core.js` and `ch01_kit.js`. The videos are pure functions of time, so the kit must carry its own orbit
math: copy the pure functions from the chapter's `sims/00-common.js` (they have no DOM in them) instead of loading the
page's simulations.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, mirroring `X()` / `RX()` / `AL()`, timing `S` / `E` / `at` / `cue`, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `person`,
  `stick`, `tri`, `tangents`, `card`, `kicker`, `checkMark`, `crossMark`, `star5`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle(t, t0, t1, kick, title, sub)`, `takeaways(t, t0, t1, items, starts)`, `itemText`,
  `nextUp(t, t0, kick, title, y)`, `readout`, `numChip`, `vlabel`, `angleArc`, `formula` / `formulaCard`, `arrowP`,
  `rightAngle`, `checkLine`, `fitLines`, `polar`, `basketball` (the basketball of t1 b2), `RE`, `H_ISS`, `R_GEO`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| orbit math `K` | `period`, `vcirc`, `kepler`, `sub`, `track`, `ring3`, `lam`, `capFrac`, `elev`, `range`, `central`, `nodeRate`, `apsRate`, `nodalPeriod`, `ssoInc`, `eclipse` | `sims/00-common.js`, `window.ApolloCh4` (`K.*`) |
| `land` | coastline rings `[lon, lat, ...]` | `sims/00-land.js`, `window.ApolloCh4Land` |
| `worldMap(x, y, w, h)` | equirectangular map with land; returns `X`, `Y`, `track`, `cap`, `dot` | `sims/00-common.js`, `K.map` (`M.X`, `M.Y`, `M.track`, `M.cap`, `M.dot`), `K.region` |
| `globe(cx, cy, R, lat0, lon0)` | orthographic globe with land; returns `P`, `path`, `cap`, `band` (hidden side dimmed) | `sims/00-common.js`, `K.globe` (`G.V`, `G.P`, `G.path`, `G.cap`, `G.band`), `K.earthDisc` |
| `altRuler(x0, y, kmToPx, opts)` | the altitude ruler to scale: Earth at the left, LEO shell, MEO, GEO ring, HEO dashed ellipse, ticks, a marker; also upright (`vertical`) | `sims/topic-01.js`, `Campus.sim('t1-ruler')`: `draw()`, `ticks()`, `className(h)` |
| `footprintSide(cx, cy, R, h)` | the Earth from the side with the two tangent sight lines and the visible cap; the percentage | `sims/topic-01.js`, `Campus.sim('t1-footprint')`; `tangents` (core.js), `K.lam`, `K.capFrac` |
| `sceneTile(kind, x, y, w, h, blur)` | a small "what the camera sees" tile: parking lot with cars, airliner, field with shadows, terrain, street canyon; `blur` coarsens it into pixels | `sims/topic-01.js`, `buildScene()` and the `render(P, g)` of `Campus.sim('t1-cost')` |
| `poleView(cx, cy, kmToPx, t)` | the Earth from above the north pole, turning, with a ground station, the dashed line above it, an orbit ring and a satellite at its true angular rate; can switch to the ground's frame | `sims/topic-02.js`, `Campus.sim('t2-sync')`: `draw()`, `P(a, rad)` |
| `fig8(map, inc, ecc, lon, opts)` | the daily ground track of a one-sidereal-day orbit: a point, a figure 8, an east-west swing, the asymmetric 8 of Tundra and QZSS | `sims/topic-02.js`, `K.fig8` (used by `t2-fig8` and by `t3-family` with the `TUNDRA` and `QZSS` presets in `sims/topic-03.js`) |
| `elevSection(cx, cy, R, lat)` | section through the satellite's meridian: station, local horizon, line of sight, elevation arc, the limit at 81.3° | `sims/topic-02.js`, `Campus.sim('t2-elev')`; `K.elev` |
| `geoCoverage(map, n)` | n geostationary satellites and their coverage on the map, polar strips left out | `sims/topic-02.js`, `Campus.sim('t2-three')`: `compute()`, `draw()` |
| `geoBelt(view, n)` | the belt as a ring of dots on `poleView`, one slot picked out with its longitude and frequency bars | new (on top of `poleView`) |
| `orbitFace(cx, cy, kmToPx, a, e, opts)` | an orbit seen face-on with the Earth at the focus: half-hour dots, the two halves and their counts, swept sectors, velocity arrows; `exaggerate` for the frozen orbit | `sims/topic-03.js`: `ellipsePoint(a, e, E)`, `Campus.sim('t3-dwell')` `draw()` / `S(q)` |
| `molniyaTrack(map, opts)` | the Molniya ground track with half-hour dots, a station, the hours above an elevation, the 24-hour bar for 1 to 3 satellites | `sims/topic-03.js`, `Campus.sim('t3-track')`: `compute(N)`, `elevOf(p)`, `draw()` |
| `planeView(cx, cy, k, rot)` | the orbit plane face-on, north up: the launch-day ellipse dashed and the turned ellipse solid; the small rate graph (4 − 5 sin² i) | `sims/topic-03.js`, `Campus.sim('t3-critical')`: `ell(ctx, cx, cy, k, rot, color, wd, dash)`, `draw()`; `K.apsRate` |
| `polarStripes(globe, inc, laps)` | a fixed ring, the globe turning under it, the band of covered latitudes, the swath stripes lap after lap | `sims/topic-04.js`, `Campus.sim('t4-polar')`: `draw()`, `parallel(lat)`; `G.band` |
| `yearView(cx, cy, R, day, sso)` | the Earth's year from above: Earth discs by month, the orbit plane as a line, the crossing dot, the local-time clock | `sims/topic-04.js`, `Campus.sim('t4-sun')`: `turn(d)`, `localTime(d)`, `earth(ctx, cx, cy, D, d, r, strong)` |
| `rateGraph(x, y, w, h, alt)` | degrees a day the plane turns against inclination, with the Sun's rate as a dashed line and the meeting point | `sims/topic-04.js`, `Campus.sim('t4-rate')`: `X(q)`, `Y(q)`; `K.nodeRate`, `K.ssoInc` |
| `sunScene(cx, cy, R, ltan, t)` | the Earth lit from one side, the orbit ring bright in sunlight and dim in shadow, the terminator, the shadow | `sims/topic-04.js`: `sunFrame(lat, lon, rho)`, `inShadow()`, `litRing(S, ring, rho, C, width)`, `sunScene(ctx, cx, cy, R, C, t, lat0, lon0)`, `Campus.sim('t4-ltan')`; `K.eclipse` |
| `zoomBar(x, y, w, kmSpan, alt, days)` | the zoom window on the first equator crossing: the gold line of day 0 and one numbered line per day | `sims/topic-05.js`, `Campus.sim('t5-repeat')`: `compute()`, `draw()`, `X(km)`; `sso(h)`, `lockAlt(target, h0)`, `returns(Q)` |
| `trackGrid(x, y, w, cycleDays, swathKm)` | a stretch of the equator from above: the tracks of one cycle with day numbers, swaths in green, holes in pink | `sims/topic-05.js`, `Campus.sim('t5-grid')`: `familyRevs(d)`, `X(km)` |
| `frozenGraph(x, y, w, h, ecc, frozen)` | altitude over one latitude against time, and the little circle of the eccentricity vector | `sims/topic-05.js`, `Campus.sim('t5-frozen')`: `vec(day)`, `altAt(day)`, `X(d)`, `Y(a)` |
| `passesMap(map, inc)` | one day of tracks, the site and its visibility circle, the passes that cut it, the bars of time per latitude, the curve of passes against inclination | `sims/topic-06.js`: `passStats(inc)`, `Campus.sim('t6-passes')`: `draw()`, `LY(la)`, `F(la)` |
| `lightChart(x, y, w, h, days, gap)` | local time of the two daily pass series over months, day and night bands, the green and pink strip | `sims/topic-06.js`, `Campus.sim('t6-light')`: `lt(day, sat, ser)`, `lit(x)`, `X(q)`, `Y(q)` |
| `walkerMap(map, planes, perPlane, alt, t)` | a constellation on the map: one dot per satellite, one colour per plane, covered green and holes pink, the number in view | `sims/topic-06.js`: `cells()`, `walker(P, S, h, star)`, `coverage(sats, h, t)`, `worst()`, `Campus.sim('t6-walker')` |
| `shells(ruler, list)` | the real constellations as rings of dots on the altitude ruler | new (on top of `altRuler`); the table of topic 6 |
| `missionTable(rows, lit)` | the mission, orbit, price table, lighting row by row | `sims/topic-06.js`, `Campus.sim('t6-mission')` (the orbits), the table in `content/topic-06.html` |
| `ladder(x, y, w, h, rungs, lit)` | the summary's ladder of six needs: need, orbit glyph, price | new |
| `dealScale(cx, cy, gives, costs)` | a balance with a "gives" pan (green) and a "costs" pan (pink) | new |
| `dishIcon`, `flatAntenna`, `phoneIcon`, `clockChip`, `lockIcon`, `calendarStrip`, `idCard` | small glyphs used in several videos | new |

## The videos, row by row

In the notes, `@word` is the cue word of the row at which the change happens (the cue words are in the script
module, in spoken order). Rows `S0`, `T1`... and `END` have no narration.

### `ch04_opening` · פתיחת הפרק

35 rows, 2,016 characters of `say` without niqqud, about 3:17. 18 vocalized words. Poster: row `a7` at 0.9 (the three orbits to scale around the Earth (low, navigation, geostationary), each with its chip, and the question mark).

**S · Title beat and the hook: a dish that never moves**

- `S0` (silent, 1.2 s). Evening sky fades in over a rooftop silhouette (groundBand-like strip, a low house at X(300)); no text.
- `s1` (hold 0.3 s) «צלחת לוויין על הגג של השכנים מכוונת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה.»
  - A dish bolted to the house wall (kit: dishIcon). A thin dashed gold sight line runs from the dish up to one point in the sky. @נקודה: the point gets a small gold ring that pulses once. @עשר: a year counter beside the dish runs 1 to 10 (F.SN) while the stars drift sideways; the ring and the sight line do not move.

**A · Three satellites, three very different orbits**

- `a1` «אין לה מנוע, והיא לא עוקבת אחרי שום דבר. ובכל זאת, השידור לא נפסק.»
  - Close on the dish. @מנוע: a small crossed-out motor glyph beside its mount ('בלי מנוע'). @השידור: a steady C.b signal wave runs down the sight line into the dish, and a small TV glyph in the window below stays lit.
- `a2` «הלוויין שלה נמצא כמעט 36,000 ק״מ מעל קו המשווה, ונראה תלוי במקום.»
  - Pull back (1.2 s) from the roof to the Earth seen from above the north pole, to scale: Earth r = 26 px at (640, 330), the geostationary ring r = 172 px in C.b. The sight line becomes a gold radius from the house (a gold tick on the Earth's rim) to the satellite on the ring. @שלושים: numChip '35,786 ק״מ' on the radius. @תלוי: Earth, tick and satellite turn together by 40 degrees; the radius stays rigid. Tag: 'המרחקים בקנה מידה'.
- `a3` «לוויין צילום, לעומת זאת, לא נשאר לרגע: הוא חוצה את השמיים בפחות מעשר דקות, ונעלם.»
  - Back on the roof (cross-fade). @חוצה: a gold satellite dot rises at the left horizon, crosses a high arc over the house and sets at the right; a timer chip counts 0:00 to 9:30 during the crossing. @ונעלם: the dot is gone, the arc fades; the dish's sight line and ring are still there, unchanged.
- `a4` «הוא טס כמה מאות קילומטרים בלבד מעל הקרקע, ומקיף את כדור הארץ בערך בכל שעה וחצי.»
  - Earth view again, same scale. @מאות: a thin C.c ring hugging the Earth (r = 29 px, the 786 km orbit) and a zoom lens inset at X(1010) showing the gap between ground and orbit to scale with numChip '786 ק״מ'. @ומקיף: the satellite runs one and a half laps on the thin ring during the rest of the row; chip 'הקפה: כ-100 דקות'.
- `a5` «ולטלפון שלכם מגיעים ברגע זה אותות מלווייני ניווט, רחוקים פי חמישים מתחנת החלל.»
  - A phone icon in a hand at X(300), 430 (kit: phoneIcon). @אותות: four thin C.a signal lines arrive from four satellites spread on a C.a ring (r = 108 px, 20,200 km), each with a travelling pulse. @חמישים: a dim() from the Earth's rim to the station's height (1.7 px, shown in the zoom lens: 420 ק״מ) and a second one to the C.a ring (20,200 ק״מ); numChip '×48 ≈ פי 50'.
- `a6` «שלושתם לוויינים. שלושתם מקיפים את אותו כדור הארץ, ומצייתים לאותם חוקים שלמדתם בפרקים הקודמים.»
  - All three rings together, to scale, each with its satellite moving at its true relative angular rate (low: fast; middle: slower; far: turning with the Earth). Three chips in reading order along the top, each tied to its ring by colour: 'צילום' (C.c), 'ניווט' (C.a), 'שידור' (C.b). @חוקים: three small formula ghosts fade in and out beside the Earth: v = √(GM/r), the ellipse, a ground track wave (reminders of chapters 1 to 3, C.muted).
- `a7` (hold 1.0 s) «ובכל זאת, המסלולים שלהם שונים לגמרי: בגובה, בצורה ובכיוון. למה?»
  - The three rings brighten one after the other, outwards. @למה: a large gold question mark (F.DISP(120)) pops at X(1010), 330. This is the poster frame (0.9 into the previous row or here).

**B · The orbit is the first decision, and every orbit is a deal**

- `T1` (silent, 0.6 s). The question mark fades; the three rings dim to 40 %.
- `b1` «כי מסלול לא בוחרים במקרה. הוא ההחלטה הראשונה בתכנון של כל משימת חלל.»
  - A mission card (card()) at X(200..560): title 'משימה' and an empty first line. @הראשונה: the first line fills with 'מסלול' and a gold '1' badge; three greyed lines under it ('לוויין', 'מצלמה', 'תחנת קרקע') stay locked (small lock glyphs) to show that the rest waits for it.
- `b2` «הוא קובע מה הלוויין רואה, באיזה פירוט, כל כמה זמן, ובאיזה אור.»
  - Four chips pop in reading order beside the Earth, one per cue: 'מה רואים' (with a small footprint cap on the Earth), 'באיזה פירוט' (a pixel grid), 'כל כמה זמן' (a clock), 'באיזה אור' (a small sun).
- `b3` «והוא קובע גם כמה לוויינים צריך, וכמה כל זה יעלה.»
  - Two more chips join the four, in reading order. @לוויינים: 'כמה לוויינים' with one satellite glyph that multiplies to five. @יעלה: 'כמה זה עולה' with a small stack of coins.
- `b4` «ואין מסלול אחד שטוב לכול. כדי לראות למה, ננסה להחליף ביניהם.»
  - Earth with the low ring (C.c) and the far ring (C.b) only, to scale. @להחליף: two curved arrows swap between the two rings.
- `b5` «נעלה את לוויין הצילום גבוה, כדי שיראה יותר. הוא באמת רואה יותר, אבל הפרטים נעלמים.»
  - @נעלה: the imaging satellite climbs radially from the low ring to the far ring (2 s, eio3). @באמת: its footprint cap on the Earth (C.c fill) grows from a small cap to almost the whole facing side; chip 'רואה יותר' with a green check. @הפרטים: an image inset at X(1010) (a parking lot with cars and a plane, kit: sceneTile) coarsens in steps from fine to 8 x 8 blocks; chip 'הפרטים נעלמים' in C.d with a cross.
- `b6` «נוריד את לוויין הטלוויזיה קרוב, כדי שהאות יהיה חזק. עכשיו הוא חולף בדקות, והצלחת מאבדת אותו.»
  - @נוריד: the broadcast satellite drops from the far ring to the low ring. @חזק: signal bars beside the dish inset grow from 1 to 5 (C.c); chip 'אות חזק' with a check. @חולף: on the low ring it now races around the Earth while the dish's sight line stays fixed in the Earth frame. @מאבדת: the line turns C.d and dashed, a cross mark on the dish; chip 'הצלחת מאבדת אותו'.
- `b7` (hold 0.6 s) «כל מסלול נותן משהו, ולוקח משהו אחר. כל מסלול הוא עסקה.»
  - A two-pan balance (kit: dealScale) centred at 640, 300. @נותן: a C.c weight 'נותן' lands on the reading-order first pan. @ולוקח: a C.d weight 'לוקח' lands on the other; the beam settles level. @עסקה: the sentence 'כל מסלול הוא עסקה' in F.DISP(84), C.text, under the balance with a gold underline drawn in reading order.

**C · The promise: a catalogue built as a ladder, and its six questions**

- `T2` (silent, 0.6 s). The balance shrinks to a small icon in the reading-order end corner (it returns in every topic video and in the summary).
- `c1` «בפרק הזה נעבור על קטלוג המסלולים, מהנמוך ביותר ועד הרחוק ביותר, אבל לא כרשימה.»
  - Six small orbit silhouettes laid out as a plain list in reading order (grey rows, C.muted). @כרשימה: the list tilts and rearranges into six ascending steps (kit: ladder), reading order from the bottom step.
- `c2` «נתחיל מלוויין נמוך אחד, כמו אלה שפגשתם בפרקים הקודמים. הוא קרוב, ולכן רואה חד. אבל הוא רואה מעט, ולזמן קצר.»
  - @נמוך: on the bottom step a small Earth with one low satellite (gold) on a thin ring. @חד: a C.c chip 'רואה חד' with a crisp little picture tile. @מעט: its footprint is a tiny C.c cap, the rest of the Earth is hatched in C.d, and a C.d gap mark appears on the step: 'מעט, ולזמן קצר'.
- `c3` «נחפש מסלול שפותר את הבעיה. הפתרון ייצור בעיה חדשה, והיא תוביל למסלול הבא.»
  - @שפותר: a gold arrow climbs from step 1 to step 2 and a green check lands on step 1's gap. @חדשה: a new C.d gap mark appears on step 2. @הבא: the arrow continues to step 3; the pattern (check, new gap, arrow) runs quickly up to step 6.
- `c4` «בדרך נשאל שש שאלות. הראשונה: מה קונים בגובה, ומה משלמים עליו?»
  - The ladder stays, small, at the reading-order start side. The questions appear one per row as a stacked list (F.UI(30)), each with its silhouette drawn large at the other side and a gold step number. Row c4, step 1: a short altitude ruler with a satellite sliding outwards.
- `c5` «איך גורמים ללוויין לעמוד במקום בשמיים?»
  - Step 2: Earth from above the pole with one satellite on a far ring, turning rigidly with a ground tick.
- `c6` «איך משרתים את הצפון הרחוק?»
  - Step 3: Earth seen from the side with a long, narrow ellipse reaching over the north (C.e), the satellite slow at the far end.
- `c7` «איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?»
  - Step 4: a globe turning under a fixed ring that passes over both poles, with a small sun at the side.
- `c8` «איך חוזרים בדיוק לאותה נקודה?»
  - Step 5: a strip of map with slanted track lines; one gold line is retraced exactly by a second pass.
- `c9` (hold 0.5 s) «ומה עושים כשלוויין אחד לא מספיק?»
  - Step 6: a globe with three rings of dots (a small constellation) circling it.

**D · What you will be able to do, and into topic 1**

- `T3` (silent, 0.6 s). The list fades; the ladder stays at 30 %.
- `d1` «בסוף הדרך תדעו לקרוא שורה כזאת: 786 ק״מ, הליוסינכרוני, 10:30, מחזור של 10 ימים.»
  - An identity-card line of a satellite (card() 900 x 120 at centre, F.NUM / F.UI): four fields type in at their cues, in reading order: '786 ק״מ' · 'הליוסינכרוני' · '10:30' · 'מחזור של 10 ימים'. The fields are still plain text (C.ink2): the meaning comes at the end of the chapter.
- `d2` «ולהבין ממנה מה הלוויין הזה נועד לעשות, ועל מה המתכננים שלו ויתרו כדי להשיג את זה.»
  - @נועד: under the card a C.c chip with a question mark, 'מה הוא נותן?'. @ויתרו: beside it a C.d chip, 'על מה ויתרו?'. The small balance icon tips once and levels.
- `d3` «ותדעו גם ללכת בכיוון ההפוך: לקחת משימה, ולבחור לה מסלול. בסוף הפרק תכתבו הצעת מסלול משלכם.»
  - @ההפוך: a gold arrow that pointed from the card to the chips flips direction. @משימה: a mission card ('משימה: דרישות') slides in at the reading-order start, the arrow runs from it to an empty orbit ring that draws itself around a small Earth. @הצעת: a sheet titled 'הצעת מסלול' with five empty lines slides in under the ring (the chapter's closing task).
- `d4` «הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אליפסה, ועקבת קרקע.»
  - Three small reminder tiles in reading order, one per cue, each with its chapter number: 'פרק 1' a circular orbit with a velocity arrow; 'פרק 2' an ellipse with its focus; 'פרק 3' a ground-track wave on a map strip.
- `d5` «כל מה שצריך זה חשבון פשוט. הנוסחאות מחכות בצד, למי שרוצה.»
  - The three tiles stay. @הנוסחאות: a closed drawer-like box labelled 'העמקה' at the reading-order end slides half open, showing the edge of a formula card, and closes again.
- `d6` (hold 1.6 s) «מתחילים מההחלטה הראשונה: הגובה.»
  - The tiles fade. The Earth at the left of the frame and the altitude ruler (kit: altRuler) growing out of it to the right, ticks appearing as it grows. nextUp('הנושא הראשון', 'סיווג מסלולים לפי גובה') under it.
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_t1` · סיכום נושא 1: דרישות משימה והמחיר של הגובה

35 rows, 2,343 characters of `say` without niqqud, about 3:36. 46 vocalized words. Poster: row `e5` at 0.95 (the altitude ruler to scale with the four families: the green LEO shell, the MEO zone, the orange geostationary ring and the dashed violet HEO ellipse).

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('פרק 4 · נושא 1 · סיכום', 'סיווג מסלולים לפי גובה', 'מה קונים בגובה, ומה משלמים עליו?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הראשון: מה קונים בגובה, ומה משלמים עליו?»
  - The title card holds (window S0 to the end of s1); the gold arrow draws in reading order.

**A · The mission sets the orbit: four questions**

- `a1` «תכנון של מסלול לא מתחיל במסלול. הוא מתחיל במשימה, ובארבע שאלות עליה.»
  - An empty orbit ring around a small Earth at the diagram side, drawn dashed and greyed (not chosen yet). @במשימה: a mission card ('משימה') pops at the reading-order start side, a gold arrow from the card to the ring. @ובארבע: four empty numbered lines appear on the card.
- `a2` «מה צריך לראות? באיזה פירוט? כל כמה זמן? ומאיפה?»
  - The four lines fill, one per cue, each with a small glyph: 'מה צריך לראות?' (footprint cap), 'באיזה פירוט?' (pixel grid), 'כל כמה זמן?' (clock), 'מאיפה?' (a globe with a latitude band).
- `a3` (hold 0.3 s) «התשובות הן דרישות המשימה, וההחלטה הראשונה שנגזרת מהן היא הגובה.»
  - @דרישות: the card's title changes to 'דרישות המשימה' (C.star). @הגובה: the dashed ring starts to breathe in and out radially (its radius is the open choice), with a double-headed radial arrow and the label 'גובה?'.

**B · One altitude ruler, to scale**

- `T1` (silent, 0.6 s). Card and ring fade.
- `b1` «נניח את כל המסלולים המעגליים על סרגל אחד, בקנה מידה.»
  - altRuler (kit), as in the chapter's sim t1-ruler: the Earth at the left (centre x = 150, y = 320, R = 6,371 km at 0.0235 px/km = 150 px... use k = 0.0235 so that 40,000 km fits to x = 1,240), the ruler line growing to the right with ticks every 5,000 km and numbers every 10,000 (F.SN(16), C.muted). @סרגל: the line draws left to right in 1.2 s. Tag: 'הגובה בקנה מידה'.
- `b2` «רוב הלוויינים נמצאים ברצועה דקה, עד 2,000 ק״מ מעל הקרקע. אילו כדור הארץ היה כדורסל, עובי הרצועה היה ארבעה סנטימטרים.»
  - @דקה: the LEO shell (annulus from R to R + 2,000 km, C.c at 33 %) fades in around the Earth, with a bracket on the ruler 0 to 2,000 and the chip 'עד 2,000 ק״מ'; a few gold dots circle inside it. @כדורסל: the Earth disc cross-fades to basketball() of the same radius. @ארבעה: a dim() across the shell: '4 ס״מ'; a second small dim() for the station's height: 'פחות מ-1 ס״מ'.
- `b3` «הגובה הגאוסטציונרי, 35,786 ק״מ, רחוק הרבה יותר: 67 סנטימטרים מהכדורסל.»
  - @שלושים: the geostationary ring (C.b, 2 px; only its arc inside the frame) draws through the ruler at 35,786, with a tick and numChip '35,786 ק״מ'. @שישים: a long dim() along the ruler from the ball's surface to the ring: '67 ס״מ'. The ball cross-fades back to the Earth at the end of the row.
- `b4` (hold 0.3 s) «וככל שעולים, ההקפה מתארכת: 93 דקות בגובה של תחנת החלל, כמעט 12 שעות אצל לווייני הניווט, וכמעט יממה בגובה הגאוסטציונרי.»
  - A gold satellite slides out along the ruler and stops three times; at each stop a readout pops above it and a gold arc on its orbit shows the path covered in 10 minutes (shorter each time: 4,600 km, 2,320 km, 1,840 km). @תשעים: at 420: readout('תחנת החלל · 420 ק״מ', '93 דקות'). @שתים: at 20,200: readout('GPS · 20,200 ק״מ', '11:58 שעות'). @יממה: at 35,786: readout('35,786 ק״מ', '23:56 שעות').

**C · What altitude gives: footprint and time**

- `T2` (silent, 0.6 s). The readouts fade; the ruler dims to 40 % and slides down to y = 560 as a reference strip.
- `c1` «מה הגובה נותן? קודם כול שטח כיסוי: האזור שממנו רואים את הלוויין מעל האופק.»
  - Side view, to scale: the Earth (R = 120 px) at (430, 300), the satellite above it on the right (at 420 km: 8 px above the rim) with the two sight lines tangent to the Earth (tangents() from core.js) and the visible cap filled C.c (kit: footprintSide). @נותן: kicker 'מה הגובה נותן' (C.c). @כיסוי: the cap fills; label 'שטח כיסוי' with a leader.
- `c2` «מגובה 420 ק״מ, הגובה של תחנת החלל, רואים רק 3% מכדור הארץ.»
  - A second panel at the reading-order end: the globe seen from above the satellite (kit: globe, centred on Israel, coastlines from the chapter's land data) with the cap outline. @תחנת: the cap's circle draws on the globe (its edge reaches almost to Rome); dim 'רדיוס כ-2,250 ק״מ'. @שלושה: readout('420 ק״מ', '3%') in C.c.
- `c3` «מגובה 20,200 ק״מ רואים כבר 38%, ומהגובה הגאוסטציונרי 42%.»
  - The side view zooms out (the Earth shrinks to R = 36 px so that 35,786 km fits). @עשרים: the satellite climbs to 20,200 km; the tangent points slide apart, the cap grows on both views; readout '38%'. @הגאוסטציונרי: it climbs to 35,786 km; readout '42%'. The percentage counts up continuously with the climb (F.NUM(64)).
- `c4` «ולא יותר: קו הראייה משיק לכדור, ורק ממרחק אינסופי היה מגיע לחצי.»
  - @משיק: the two tangent points get gold dots and right-angle marks (rightAngle) between the sight line and the Earth's radius. A dashed C.muted line through the Earth's centre, perpendicular to the satellite direction, marks 'חצי כדור'. @אינסופי: the satellite runs off the frame to the right; the sight lines become parallel and the tangent dots creep towards the dashed line without touching it during the row.
- `c5` (hold 0.3 s) «גם מהירח רואים רק 49%: אף פעם לא חצי.»
  - @ארבעים: readout('מהירח · 384,400 ק״מ', '49%'); a tiny moon glyph at the frame edge. @חצי: the dashed half line pulses; chip 'תמיד פחות מחצי' (C.star).
- `c6` «הגובה נותן גם זמן: לוויין נמוך חולף מעל אתר בתוך כעשר דקות, ולוויין גבוה נשאר מעל האופק שעות.»
  - A site (stick figure, stick()) on top of the Earth in the side view, with its horizon line. @זמן: kicker 'וגם זמן'. @דקות: a low satellite sweeps over the site from horizon to horizon in 1.5 s; timer chip 'כ-10 דקות'. @שעות: a high satellite (20,200 km) creeps across the same sky during the rest of the row; timer chip 'שעות'.

**D · What altitude costs: distance**

- `T3` (silent, 0.6 s). Fade to the next scene.
- `d1` «אז למה לא לשים את כולם למעלה? כי לגובה יש מחיר, והמחיר הוא מרחק.»
  - The ruler returns to the centre. @למעלה: all the gold dots of the LEO shell start drifting up the ruler towards the far ring. @מחיר: they stop; kicker 'מה הגובה עולה' (C.d). @מרחק: a long C.d dim() from the Earth to the far satellite: 'מרחק'.
- `d2` «מגובה 500 ק״מ אפשר לספור מכוניות במגרש חניה. מהגובה הגאוסטציונרי, מטוס נוסעים שלם הוא פיקסל אחד.»
  - A picture tile 300 x 300 at the reading-order end (kit: sceneTile, the synthetic scene of sim t1-cost: a road, a parking lot with cars, an airliner on the apron). @מכוניות: at 500 km the tile is sharp (0.5 m per pixel): the cars are countable; a small counter ticks over them. @פיקסל: the satellite slides up the ruler to 35,786 km and the tile coarsens continuously (pixel size proportional to altitude) until the airliner is one block; chip 'פיקסל ≈ 36 מ׳'.
- `d3` «החוק: מרחק גדול פי עשרה פירושו פרטים גסים פי עשרה, אות חלש פי מאה, והשהיה ארוכה פי עשרה.»
  - A card titled 'מרחק ×10' with three rows in reading order, one per cue, each with a bar that grows to its factor: 'פרטים גסים ×10' (a pixel block ten times wider), 'אות חלש ×100' (a 10 x 10 grid of cells with one lit: the same power spread on 100 times the area), 'השהיה ארוכה ×10' (a pulse travelling a line ten times longer).
- `d4` «מגובה 550 ק״מ האות מגיע אחרי פחות מ-2 אלפיות שנייה. מהגובה הגאוסטציונרי, אחרי 119.»
  - On the ruler, two pulses leave the ground together towards two satellites, at 550 km and at 35,786 km, at the same on-screen speed. @פחות: the near one arrives at once: numChip '1.8 אלפיות שנייה'. @מאה: the far pulse is still crawling along the ruler and arrives at the cue: numChip '119 אלפיות שנייה'.
- `d5` (hold 0.4 s) «מצלמה גדולה ואנטנה גדולה מקזזות את שני הראשונים. את ההשהיה אי אפשר לקזז: מהירות האור היא גבול.»
  - Back on the card of d3. @מקזזות: the first two rows get a small 'bigger camera' and 'bigger antenna' glyph and their bars shrink halfway (C.c). @ההשהיה: the third row stays full, outlined in C.d. @האור: under it 'c = 300,000 ק״מ בשנייה' with a small lock glyph.

**E · The four families; three things to take away; the next topic**

- `T4` (silent, 0.6 s). The card fades; the ruler comes back to full brightness at y = 320.
- `e1` «לפי הפשרה הזאת מחלקים את הסרגל לארבע משפחות.»
  - The full ruler with Earth, shell and far ring. @לארבע: four empty legend rows appear at the reading-order end (kit: legend).
- `e2` «מסלול נמוך, LEO: עד 2,000 ק״מ. כאן תחנת החלל, לווייני הצילום ורשתות האינטרנט.»
  - @נמוך: the shell lights (C.c); legend row 1: 'LEO · מסלול נמוך · עד 2,000 ק״מ'. An inset magnifies the first 2,000 km of the ruler (as the sim's zoom view) and three ticks pop at the cues: 'תחנת החלל 420', 'Sentinel-2 786', 'Starlink כ-480'.
- `e3` «מסלול בינוני, MEO: מעליו, ועד הגובה הגאוסטציונרי. כאן לווייני הניווט.»
  - @בינוני: the wide zone between the shell and the far ring fills C.a at 12 %; legend row 2: 'MEO · מסלול בינוני · 2,000 עד 35,786 ק״מ'. @הניווט: ticks 'GPS 20,200' and 'Galileo 23,222' on the ruler.
- `e4` «מסלול גאוסטציונרי, GEO: לא אזור, אלא מעגל אחד מעל קו המשווה.»
  - @גאוסטציונרי: legend row 3: 'GEO · מסלול גאוסטציונרי · 35,786 ק״מ'. @מעגל: the far ring (C.b) thickens to 3 px and a bright point runs once along its visible arc.
- `e5` (hold 0.5 s) «ומסלול אליפטי גבוה, HEO: מוגדר לפי צורה, לא לפי גובה. אליפסה שחוצה את כל האזורים, פעמיים בכל הקפה.»
  - @אליפטי: legend row 4: 'HEO · מסלול אליפטי גבוה'. @צורה: the dashed C.e ellipse of the sim draws (focus at the Earth's centre, perigee 600 km at the left, apogee 39,767 km at the right, long axis along the ruler). @שחוצה: a satellite runs one lap on it (fast near the Earth, slow far away); each time it crosses the shell edge and the far ring a small flash marks the crossing. Poster frame near the end of this row.
- `e6` «שלושה דברים לקחת מהנושא.»
  - takeaways() card, kicker 'שלושה דברים לקחת מהנושא'.
- `e7` «הגובה הוא עסקה. למעלה: שטח כיסוי גדול וזמן ארוך. למטה: פירוט, אות חזק והשהיה קצרה.»
  - Item 1: 'הגובה הוא עסקה' with the small balance icon. @למעלה: an up arrow and C.c words 'כיסוי וזמן'. @למטה: a down arrow and C.c words 'פירוט, אות, השהיה קצרה'.
- `e8` «לוויין רואה תמיד פחות מחצי כדור. ומרחק גדול פי עשרה: פרטים גסים פי עשרה, ואות חלש פי מאה.»
  - Item 2: a mini side view with the cap and the dashed half line, '3% · 42% · פחות מחצי'. @ואות: '×10 · ×100' (C.d).
- `e9` (hold 0.4 s) «שלוש משפחות לפי גובה: נמוך, בינוני וגאוסטציונרי. ואחת לפי צורה: אליפטי גבוה.»
  - Item 3: a mini ruler with the three colour zones and 'LEO · MEO · GEO'. @צורה: the dashed C.e ellipse over it and 'HEO'.
- `e10` (hold 1.6 s) «מסלול נמוך ובינוני הם טווחים של אלפי קילומטרים. מסלול גאוסטציונרי הוא מספר אחד, מדויק עד הקילומטר. מה מיוחד בו? זה הנושא הבא.»
  - The takeaways fade; the ruler returns. @טווחים: two wide brackets under LEO and MEO ('אלפי ק״מ'). @אחד: a single sharp tick at 35,786 with the number in F.NUM(64), C.b. @מיוחד: a gold question mark over the tick. @הבא: nextUp('הנושא הבא', 'מסלול גאוסינכרוני ומסלול גאוסטציונרי').
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_t2` · סיכום נושא 2: גאוסינכרוני וגאוסטציונרי

34 rows, 2,435 characters of `say` without niqqud, about 3:44. 34 vocalized words. Poster: row `b6` at 0.95 (two panels: geosynchronous (a figure 8 over the map) and geostationary (the 8 shrunk to a point on the equator), with the three conditions).

**S · Title**

- `S0` (silent, 1.0 s). topicTitle('פרק 4 · נושא 2 · סיכום', 'גאוסינכרוני וגאוסטציונרי', 'איך גורמים ללוויין לעמוד במקום בשמיים?') fades in. (The full topic name is too long for F.DISP(108); the card uses the short form.)
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השני: איך גורמים ללוויין לעמוד במקום בשמיים?»
  - The title card holds; the gold arrow draws.

**A · A satellite that laps at the Earth's rate**

- `a1` «מסתכלים על כדור הארץ מעל הקוטב הצפוני. הוא מסתובב, ואיתו תחנת קרקע.»
  - Top view from above the north pole (kit: poleView), to scale: Earth R = 40 px at (520, 310) with a simple polar coastline cap, the equator as its rim, turning counter-clockwise (one turn every 8 s of video throughout section A). @תחנת: a gold ground station dot on the rim and a dashed gold line from the centre through it out to the frame ('מה שמעל התחנה'), turning with the Earth. Tag: 'המרחקים בקנה מידה', 'מבט מעל הקוטב הצפוני'.
- `a2` «לוויין במסלול מעגלי מעל קו המשווה מקיף באותו כיוון. בגובה 20,200 ק״מ הוא מהיר מהתחנה, ועוקף אותה.»
  - @מעגלי: an orbit ring at 20,200 km (r = 167 px, C.b) with a satellite (C.b body, gold halo) moving counter-clockwise. @עשרים: readout('גובה', '20,200 ק״מ') and readout('הקפה', '11:58 שעות') at the reading-order end. @ועוקף: the satellite runs at twice the Earth's angular rate, passes the dashed station line and pulls ahead; a small C.c arc arrow marks the growing lead.
- `a3` «מעלים אותו. ההקפה מתארכת, והוא מקדים פחות ופחות.»
  - @מעלים: the ring grows smoothly from r = 167 px to r = 258 px over the row (altitude readout counting up from 20,200; period readout counting 12 to 23 hours). @פחות: the satellite's angular rate falls with the radius (true Kepler rate), so its lead over the dashed line grows more and more slowly; chip 'מקדים' in C.c shrinking.
- `a4` (hold 0.3 s) «בגובה 35,786 ק״מ הוא לא מקדים ולא מפגר: ההקפה שלו נמשכת בדיוק כמו סיבוב אחד של כדור הארץ.»
  - @שלושים: the ring locks at r = 264 px (42,164 km); altitude readout '35,786 ק״מ' in C.star; the satellite snaps onto the dashed station line. @מפגר: a ghost ring just outside (42,000 km altitude) with a dim ghost satellite that falls behind, chip 'מפגר' in C.d; it fades. @בדיוק: Earth, station, line and satellite turn together as one rigid spoke for a full half turn; period readout '23:56 שעות'.
- `a5` «מהקרקע הוא נראה תלוי במקום. זה מסלול גאוסטציונרי.»
  - @תלוי: the view switches frame: the whole picture counter-rotates so that the Earth and the spoke stand still and the star field turns clockwise instead (label 'מבט מהקרקע'). An inset at the reading-order end: the rooftop dish of the opening with its fixed sight line. @גאוסטציונרי: the term 'מסלול גאוסטציונרי' in F.DISP(56) under the diagram, chip 'GEO'.
- `a6` «אבל הוא לא עומד. הוא נע ב-3.07 ק״מ בשנייה, ורק נראה עומד, כי אנחנו מסתובבים איתו.»
  - @עומד: back to the space frame (the Earth turns again, label 'מבט מהחלל'). @בשלוש: a C.c velocity arrow on the satellite, tangent to the ring, with readout('מהירות', '3.07 ק״מ/ש׳'); a small second arrow on the station at the rim, '0.47 ק״מ/ש׳' (C.muted), to show the same turn on a circle 6.6 times shorter. @מסתובבים: the spoke sweeps on.
- `a7` «וזמן המחזור אינו 24 שעות, אלא 23 שעות ו-56 דקות: יממה כוכבית, סיבוב אחד ביחס לכוכבים.»
  - A clock readout at the reading-order end: '24:00' struck through in C.d, then '23:56:04' in C.star. @יממה: the term 'יממה כוכבית' under it. @לכוכבים: a fixed distant star at the top of the frame (star5) and a thin line from the Earth's centre to it: the spoke returns to this line once per turn; a tick flashes each time it does.
- `a8` (hold 0.4 s) «ארבע הדקות החסרות נובעות מהתנועה סביב השמש: כמעלה ביום.»
  - A small inset (not to scale, tag 'לא בקנה מידה'): the Sun at the left, the Earth at two positions of its orbit one day apart, with the spoke pointing at the star (parallel in both) and at the Sun (turned by a small extra angle). @כמעלה: the extra angle is drawn exaggerated as an angleArc with the label '≈ 1° ביום = 4 דקות'. The '1°' label ends with a small gold pin: the same degree returns in the video of topic 4.

**B · Three conditions; geosynchronous against geostationary**

- `T1` (silent, 0.6 s). Cross-fade from the top view to a world map.
- `b1` «יממה כוכבית הכרחית, אבל לא מספיקה. ננסה להזיז את הלוויין צפונה, שיעמוד מעל ישראל.»
  - World map (kit: worldMap, equirectangular, 1,000 x 500 at (140, 70), land from the chapter's 00-land.js, as sim t2-fig8). The geostationary sub-satellite point is one gold dot on the equator at longitude 35° E, exactly south of Israel; Israel is a small C.you marker with the label 'ישראל'. @הכרחית: chip 'T = יממה כוכבית' with a check. @צפונה: a gold arrow from the dot northward to Israel with a question mark.
- `b2` «מוסיפים נטייה, והנקודה נפתחת לספרה 8: הלוויין עובר מעל ישראל רק לרגע, יורד אל מעבר לקו המשווה, וחוזר.»
  - @נטייה: an inclination readout counts 0° to 31.5° and the dot opens into a figure 8 (the ground track of a circular one-sidereal-day orbit with i = 31.5°, computed as in K.fig8: K.sub with a = 42,164 km), C.b line, crossing point on the equator. @רק: the satellite dot, running the 8, touches Israel at its top; a flash. @יורד: it runs down through the crossing to 31.5° S. @וחוזר: back up; a small 24 h dial completes one turn per full 8. Poster candidate.
- `b3` (hold 0.3 s) «מישור המסלול עובר תמיד במרכז כדור הארץ. לכן חצי מהזמן הלוויין מצפון לקו המשווה, וחצי מדרום לו.»
  - An inset globe at the reading-order end (kit: globe, tilted 20°) with the inclined orbit ring (C.b) and the equatorial plane as a translucent disc. @במרכז: a gold dot at the Earth's centre, with both planes passing through it. @מצפון: the half of the ring north of the equator lights. @מדרום: the southern half lights. On the map the 8 keeps running.
- `b4` «גם הצורה חשובה: במסלול אליפטי הלוויין מקדים ליד הפריגיאה ומפגר ליד האפוגיאה, ומתנדנד מזרחה ומערבה.»
  - The map resets to the single dot (i = 0). @אליפטי: an eccentricity readout counts 0 to 0.1. @מקדים / @ומפגר: the dot starts to swing along the equator, east then west (amplitude 2e rad = 11.5° of longitude), once a day. @ומתנדנד: a double-headed arrow over the swing, labels 'מזרחה' at the right and 'מערבה' at the left (map directions, not mirrored).
- `b5` «לכן יש שני שמות. גאוסינכרוני: כל מסלול שזמן המחזור שלו יממה כוכבית.»
  - Two panels side by side in reading order (cards 500 x 300). @גאוסינכרוני: the first panel: title 'גאוסינכרוני' (C.b), a small map tile with a running 8 and one with the swinging dot; line 'זמן מחזור = יממה כוכבית'.
- `b6` (hold 0.5 s) «גאוסטציונרי: ה-8 מתכווץ לנקודה. שלושה תנאים יחד: יממה כוכבית, מסלול מעגלי, ונטייה אפס.»
  - @גאוסטציונרי: the second panel: title 'גאוסטציונרי' (C.star). @מתכווץ: in its map tile the 8 shrinks to a gold point on the equator. Three checkLine rows appear at their cues: 'יממה כוכבית', 'מסלול מעגלי', 'נטייה אפס'. Poster frame: both panels, the 8 and the point.

**C · What you see from there, and what you do not**

- `T2` (silent, 0.6 s). Panels fade.
- `c1` «מה רואים משם? 42% מכדור הארץ. אבל לא מכל מקום רואים אותו באותה זווית מעל האופק.»
  - A section through the satellite's meridian, to scale (kit: elevSection, as sim t2-elev): Earth R = 60 px at (330, 320), north up, the satellite at 6.6 R to the right on the equator's line (x = 727), the two tangent sight lines and the visible cap filled C.c. @ארבעים: readout('שטח כיסוי', '42%'). @זווית: a station dot on the rim at latitude 32° N with its local horizon line (white) and the line of sight to the satellite (C.b); the elevation angle between them as an angleArc. Tag: 'המרחקים בקנה מידה'.
- `c2` «מישראל הוא נראה 53° מעל האופק, גבוה בדרום. לכן הצלחות אצלנו פונות דרומה.»
  - @חמישים: readout('ישראל · קו רוחב 32°', '53°') beside the arc. @הצלחות: an inset of the rooftop dish, tilted up 53° and facing 'דרום' (a small compass).
- `c3` «מזיזים את התחנה צפונה, והלוויין שוקע אל האופק: 22° בקו רוחב 60, ו-11° בקו רוחב 70.»
  - @צפונה: the station slides north along the rim; its horizon line tilts with it and the elevation arc closes continuously (number counting down). @עשרים: stop at 60° N: '22°' (labels 'קו רוחב 60°'). @ואחת: stop at 70° N: '11°'; a small hill glyph on the horizon is enough to block the line (C.d).
- `c4` (hold 0.3 s) «ומעבר לקו רוחב 81, הוא מתחת לאופק.»
  - @שמונים: the station reaches 81.3° N, where the sight line is tangent to the Earth: elevation '0°'; beyond it the line turns C.d and dashed, cut by the Earth. The two polar caps beyond 81° are hatched C.d on the section.
- `c5` (hold 0.4 s) «שלושה לוויינים מכסים 98% מכדור הארץ. שתי כיפות סביב הקטבים נשארות בחוץ, ולוויינים נוספים מעל קו המשווה לא יכסו אותן.»
  - World map again (as sim t2-three). @שלושה: three gold dots on the equator 120° apart; their coverage areas (M.cap with K.lam(35786, 0) = 81.3°) fill C.b at 25 %, one after the other; readout '98%'. @הקטבים: the two uncovered strips above 81° N and below 81° S fill C.d. @נוספים: three more dots pop between the first three: the C.d strips do not change; chip 'מוסיפים קווי אורך, לא קווי רוחב'.

**D · One belt for everyone**

- `T3` (silent, 0.6 s). Map fades to the top view.
- `d1` «לכל זה יש כתובת אחת: מעגל יחיד מעל קו המשווה, חגורת GEO. כל המדינות חולקות אותו.»
  - Top view from above the pole again, to scale, the ring at r = 264 px (kit: geoBelt). @מעגל: the ring brightens (C.b, 3 px). @חגורת: label 'חגורת GEO' and readout('היקף', '265,000 ק״מ').
- `d2` «בסוף 2026 פעלו בו כ-580 לוויינים. כל אחד מקבל נקודת שמיים: עמדה מעל קו אורך מסוים, ותדרים לשדר בהם.»
  - @כחמש: 580 small dots populate the ring (prng, denser over some longitudes), turning rigidly with the Earth; readout('לוויינים פעילים, סוף 2026', 'כ-580'). @שמיים: one dot is picked out in gold; term 'נקודת שמיים'. @אורך: a radial line from the Earth's centre through it with a longitude label (for example '13° מזרח'). @ותדרים: a small frequency band glyph (three coloured bars) attached to the dot; a neighbouring dot with the same bars flashes C.d ('אותו תדר: הפרעה') and changes its bars.
- `d3` (hold 0.4 s) «את העמדות והתדרים מתאם איגוד הטלקומוניקציה הבין-לאומי.»
  - @מתאם: a register card at the reading-order end: title 'ITU · איגוד הטלקומוניקציה הבין-לאומי', two columns 'עמדה' and 'תדרים' with three sample rows ticking in.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Fade.
- `e1` «שלושה דברים לקחת מהנושא.»
  - takeaways() card.
- `e2` «בגובה של כמעט 36,000 ק״מ ההקפה נמשכת יממה כוכבית. הלוויין נע מהר, ורק נראה עומד.»
  - Item 1: a mini top view with the rigid spoke turning; '35,786 ק״מ · 23:56'. @נע: '3.07 ק״מ/ש׳' with a small velocity arrow.
- `e3` «גאוסינכרוני: זמן מחזור של יממה כוכבית. גאוסטציונרי: גם מעגלי וגם בנטייה אפס, ולכן אפשר לעמוד רק מעל קו המשווה.»
  - Item 2: @גאוסינכרוני: a mini 8 (C.b). @גאוסטציונרי: it shrinks to a gold point. @המשווה: a short equator line under the point.
- `e4` (hold 0.4 s) «משם רואים 42% מכדור הארץ, אבל ככל שמצפינים הלוויין נמוך יותר בשמיים, ומעבר לקו רוחב 81 הוא לא נראה.»
  - Item 3: a mini section with the cap, '42%'. @שמצפינים: three small elevation arcs closing: '53° · 22° · 11°'. @שמונים: a C.d cap at the pole, '81°'.
- `e5` (hold 1.6 s) «הצפון הרחוק נשאר בלי שירות. בנושא הבא נוותר על העמידה, ונחפש לוויין שמתעכב שעות מעל הצפון.»
  - The takeaways fade; the globe (tilted to show the north) with the C.d cap over the Arctic. @נוותר: the gold point on the equator fades to 30 %. @שמתעכב: a long C.e ellipse reaching far over the north draws, with a satellite slowing at its top. nextUp('הנושא הבא', 'מסלולים אליפטיים גבוהים').
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_t3` · סיכום נושא 3: מסלולים אליפטיים גבוהים

34 rows, 2,332 characters of `say` without niqqud, about 3:37. 56 vocalized words. Poster: row `a4` at 0.95 (an orbit seen face-on with its 24 half-hour dots: 18 crowded in the far half, 6 in the near half).

**S · Title; A · To linger instead of standing: equal areas**

- `S0` (silent, 1.0 s). topicTitle('פרק 4 · נושא 3 · סיכום', 'מסלולים אליפטיים גבוהים', 'איך משרתים את הצפון הרחוק?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השלישי: איך משרתים את הצפון הרחוק?»
  - The title card holds; the gold arrow draws.
- `a1` «אי אפשר להעמיד לוויין מעל הצפון. אבל אפשר לגרום לו להתעכב שם.»
  - Globe tilted to show the north (kit: globe, view latitude 35°), the Arctic cap beyond 81° N filled C.d as at the end of the previous video; the gold geostationary point on the equator. @הצפון: a ghost gold point tries to sit over the north and slides back to the equator (crossMark). @להתעכב: a small clock appears over the north; the word 'להתעכב' in F.DISP(48).
- `a2` «החוק השני של קפלר: שטחים שווים בזמנים שווים. קרוב לכדור הארץ הלוויין מהיר, ורחוק ממנו איטי.»
  - Face-on view of an elliptical orbit (kit: orbitFace, as sim t3-dwell): the Earth at the focus at the right (680, 320), the ellipse reaching to the left, e = 0.5 for this row, a satellite moving on it by Kepler's equation (K.kepler). @שטחים: two swept sectors of equal area and equal time, one short and wide near perigee and one long and thin near apogee, filled C.star at 35 %; label 'שטחים שווים בזמנים שווים'. @מהיר: the satellite races through perigee, chip 'מהיר' (C.c). @איטי: it crawls over apogee, chip 'איטי' (C.d).
- `a3` (hold 0.3 s) «במסלול מעגלי של כמעט 12 שעות נסמן את מקום הלוויין כל חצי שעה: 12 נקודות בכל חצי.»
  - The same view, to scale: the orbit becomes a circle of radius 26,562 km (160 px) around the Earth (R = 38 px); readout('זמן מחזור', '11:58 שעות'). @נסמן: 24 dots appear along the circle, one per half hour, evenly spaced (C.e). @נקודות: a dashed line through the orbit's centre, perpendicular to the future major axis, splits it into two halves; counters '12' on each side; the half-labels 'החצי הקרוב' (Earth side, right) and 'החצי הרחוק' (left) appear dim, ready for the next row.
- `a4` (hold 0.4 s) «מותחים את המעגל לאליפסה, בלי לשנות את זמן המחזור. הנקודות נודדות אל החצי הרחוק: 18 שם, ורק 6 בקרוב.»
  - @מותחים: the eccentricity readout counts 0 to 0.737 while the circle stretches into the ellipse (same major axis 2a, the Earth staying at the right focus; the period readout does not move). @נודדות: the 24 half-hour dots slide along the curve and crowd toward the far end. @שמונה: counter '18' on the far half (C.e, large). @שש: counter '6' on the near half. The dashed line still cuts the orbit into two halves of equal length. Poster frame.

**B · Dwell time, and the Molniya recipe**

- `T1` (silent, 0.6 s). The counters stay; the picture holds.
- `b1` «שני החצאים באותו אורך, אבל בחצי הרחוק הלוויין מבלה כמעט 9 שעות מתוך 12.»
  - @אורך: the two halves of the curve flash one after the other with the same length label. @תשע: a time bar under the picture, 12 hours long: the far-half part fills C.e to '8:47', the near-half part C.muted '3:11'; readout('בחצי הרחוק', 'כמעט 9 שעות').
- `b2` «בפריגיאה, הנקודה הקרובה, הוא חולף ב-10 ק״מ בשנייה. באפוגיאה הוא זוחל ב-1.5.»
  - @בפריגיאה: a gold dot and the label 'פריגיאה' at the near end. @בעשרה: a long C.c velocity arrow there, '10 ק״מ/ש׳'. @באפוגיאה: a dot and the label 'אפוגיאה' at the far end. @בקילומטר: a short arrow, '1.5 ק״מ/ש׳' (arrows to scale with each other, 6.6 to 1).
- `b3` (hold 0.3 s) «לזמן שלוויין נשאר מעל אזור אחד קוראים זמן שהייה. מסלול אליפטי גבוה נותן זמן שהייה ארוך ליד האפוגיאה.»
  - @קוראים: the term 'זמן שהייה' in F.DISP(56). @אליפטי: the chip 'מסלול אליפטי גבוה · HEO' (C.e). @ארוך: the crowd of dots around the apogee glows and a bracket marks it.
- `b4` «כך בנוי מסלול מולניה: מטים את המסלול ומסובבים את האליפסה, עד שהאפוגיאה מעל הצפון.»
  - The face-on view turns into a 3D globe view (kit: globe, tilted 20°): the same ellipse drawn around the globe (K.ring3 with a = 26,562 km, e = 0.737), at first in the equatorial plane. @מולניה: title 'מסלול מולניה' (C.e). @מטים: the plane tilts to 63.4° (inclination readout counting). @ומסובבים: the ellipse turns inside its plane (argument of perigee to 270°). @הצפון: the apogee end stands high over the north, the perigee low under the south; label 'אפוגיאה מעל הצפון'.
- `b5` (hold 0.4 s) «זמן המחזור: חצי יממה כוכבית. שתי הקפות בכל סיבוב של כדור הארץ, והעקבה חוזרת בכל יום.»
  - @חצי: readout('זמן מחזור', '11:58 שעות = חצי יממה כוכבית'). @שתי: the Earth turns once under the orbit while the satellite makes two laps (a lap counter 1, 2 beside a turn counter 1). @והעקבה: a thin ground track begins to draw on the globe and closes on itself after the two laps; chip 'חוזרת בכל יום'.

**C · The Molniya orbit on the map**

- `T2` (silent, 0.6 s). The globe unrolls into the world map.
- `c1` «הפריגיאה נמוכה, מעל הדרום. האפוגיאה בגובה של כמעט 40,000 ק״מ, מעט מעל הגובה הגאוסטציונרי.»
  - A side strip at the reading-order end (the chapter's altitude ruler turned upright, to scale: kit altRuler vertical, 0 to 42,000 km). @הפריגיאה: a mark at the bottom, 'פריגיאה 500 עד 1,000 ק״מ'. @האפוגיאה: a mark near the top, 'אפוגיאה כ-39,700 ק״מ' (C.e). @מעט: the GEO line at 35,786 km (C.b, dashed) just under it. The world map (kit: worldMap) is already on screen beside it, empty.
- `c2` «הלוויין חוצה את הדרום במהירות, מטפס צפונה, וכמעט נעצר מעל קו רוחב 63. ואחרי חצי יממה, שוב, מעל צפון קנדה.»
  - World map, 1,000 x 500 (as sim t3-track; the track from K.track / K.sub with a = 26,562 km, e = 0.737, i = 63.4°, argument of perigee 270°, apogees over 90° E and 90° W). The satellite dot (gold) draws the track (C.e) and leaves a dot every half hour. @חוצה: the fast southern arc, dots far apart. @מטפס: the steep climb north. @נעצר: the dots crowd into a small hook above latitude 63° N over Siberia; a dashed parallel '63° צפון'. @קנדה: the second lobe draws over northern Canada, 180° of longitude away.
- `c3` «אבל הוא לא עומד. אחרי כשמונה שעות הוא יורד: צריך שלושה לוויינים, ואנטנות שעוקבות אחריהם.»
  - A ground station (C.you) in northern Siberia at latitude 65° N with a 24-hour bar under the map. @יורד: the first satellite's shift fills 8 hours of the bar in gold, then it drops out of the hook and the bar turns C.d. @שלושה: two more satellites on the same track, 8 hours apart (C.a, C.c), fill the rest of the bar: three shifts, '8 + 8 + 8'. @ואנטנות: at the station a dish icon turns to follow the satellite in the hook and jumps to the next one.
- `c4` (hold 0.4 s) «השימוש: תקשורת, שידורי טלוויזיה, וכיום צילום מזג האוויר באזור הארקטי.»
  - The hook over Siberia stays lit. Three chips in reading order at their cues: 'תקשורת', 'שידורי טלוויזיה', 'מזג אוויר · האזור הארקטי' (the last with a small view of the Arctic cap from above, lit C.c).

**D · Why 63.4 degrees: the critical inclination**

- `T3` (silent, 0.6 s). Map fades.
- `d1` «את הגובה ואת הצורה בחר המתכנן. את הנטייה, 63.4°, בחרה הפיזיקה.»
  - Three readouts in reading order: 'גובה', 'צורה' (a small ellipse glyph) with a pencil mark, then @הנטייה: 'נטייה 63.4°' in C.star, large. @הפיזיקה: a question mark beside it.
- `d2` «כדור הארץ פחוס מעט בקטבים, והפחיסות מסובבת לאט כל אליפסה בתוך המישור.»
  - The orbit plane seen face-on (as sim t3-critical: north up, the Earth at the centre-focus, equator as a horizontal line). @פחוס: the Earth's disc is drawn visibly squashed for a moment (exaggerated, tag 'מוגזם'), with the bulge at the equator tinted C.b. @מסובבת: the Molniya ellipse (apogee up, over the north) with a curved arrow showing a slow turn inside the plane; the launch-day ellipse stays as a dashed ghost.
- `d3` «בנטייה של 50° האפוגיאה מגיעה אחרי שנה וחצי אל קו המשווה, ואחרי שלוש שנים אל הדרום.»
  - @חמישים: readout('נטייה', '50°'); a year counter runs and the solid ellipse (C.b) turns away from the dashed ghost; readout('קצב הסיבוב', '63° בשנה'). @וחצי: at 1.5 years the apogee points sideways, over the equator line; a marker. @שלוש: at 3 years the apogee points down, over the south; the station in the north turns C.d ('הלוויין מתעכב מעל הדרום').
- `d4` (hold 0.4 s) «רק בנטייה אחת הסיבוב מתאפס: זו הנטייה הקריטית. היא לא תלויה בגובה ולא בצורה.»
  - A small graph at the reading-order end: turning rate of the ellipse against inclination 0° to 90° (the curve 4 − 5 sin² i, positive at the left, negative at the right), a moving marker. @מתאפס: the marker slides to the zero crossing; in the plane view the solid ellipse snaps back onto the ghost and stays while the years run. @הקריטית: the term 'הנטייה הקריטית · 63.4°' in C.star. @תלויה: the ellipse is resized and reshaped twice (lower, rounder): it still does not turn.

**E · The price, and the family: Tundra and QZSS**

- `T4` (silent, 0.6 s). Fade to the map.
- `e1` «ומה המחיר? אנטנה שעוקבת, מרחק שמשתנה כל הזמן, וארבעה מעברים ביממה בחגורות הקרינה.»
  - Three price cards in reading order (C.d frames), each drawn at its cue: a dish turning to follow a moving satellite ('אנטנה עוקבת'); a range line that stretches and shrinks with a number running between 1,000 and 40,000 km ('המרחק משתנה'); the face-on ellipse crossing two shaded belts around the Earth, with a counter 1 to 4 ('חגורות הקרינה · 4 ביממה').
- `e2` «ואם רוצים להתעכב מעל אזור אחד? בוחרים זמן מחזור של יממה כוכבית שלמה: מסלול טונדרה.»
  - World map with the two Molniya hooks (Siberia and Canada). @אחד: the Canadian one is struck out. @יממה: readout('זמן מחזור', '23:56 שעות'); the remaining track redraws as a closed figure. @טונדרה: title 'מסלול טונדרה'.
- `e3` «אותה נטייה קריטית, והעקבה היא 8 לא סימטרי: כ-16 שעות ביממה הלוויין בלולאה הצפונית.»
  - (As sim t3-family, K.fig8 with the Tundra preset: i = 63.4°, e = 0.27.) @קריטית: readout('נטייה', '63.4°'). @שמונה: the asymmetric 8 draws over North America: a small northern loop and a large southern one, with half-hour dots crowded in the north. @כשש: a 24 h bar: 16 hours C.e ('בלולאה הצפונית'), 8 hours muted.
- `e4` (hold 0.4 s) «גם QZSS של יפן מציירת 8 כזה. מטוקיו לוויין נראה כמעט ישר מעל הראש, כשמונה שעות.»
  - The map slides to east Asia and Australia. @יפן: chip 'QZSS · מערכת הניווט האזורית של יפן'. @מציירת: a slimmer 8 draws along longitude 135° E (K.fig8 with the QZSS preset of sim t3-family: i about 43°, small e), its northern loop over Japan; readout('נטייה', 'כ-43°'). @מטוקיו: a street inset: two tall buildings and a person between them (kit: sceneTile 'street canyon'). @הראש: the line of sight goes almost straight up between the buildings; label 'כמעט בזנית · כ-8 שעות'.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Fade.
- `f1` «שלושה דברים לקחת מהנושא.»
  - takeaways() card.
- `f2` «לוויין במסלול אליפטי נע לאט כשהוא רחוק, ולכן מבלה את רוב זמנו ליד האפוגיאה.»
  - Item 1: a mini face-on ellipse with the 24 dots, '18 | 6'. @האפוגיאה: the crowd near the apogee glows.
- `f3` «מסלול מולניה: חצי יממה כוכבית, ואפוגיאה מעל הצפון. הלוויין מתעכב אבל לא עומד, ולכן צריך שלושה.»
  - Item 2: a mini map with the Molniya hook; '11:58 · 63.4° · כ-39,700 ק״מ'. @מתעכב: the dot creeps through the hook. @שלושה: three dots on the track.
- `f4` (hold 0.4 s) «הנטייה הקריטית היא 63.4°: רק בה האליפסה לא מסתובבת, והאפוגיאה נשארת בצפון. טונדרה ו-QZSS: אותו רעיון, עם זמן מחזור של יממה.»
  - Item 3: a mini plane view: the ellipse and its ghost, locked together, '63.4°'. @טונדרה: two mini 8 figures (asymmetric), 'טונדרה · QZSS'.
- `f5` (hold 1.6 s) «מ-40,000 ק״מ לא רואים פרטים. בנושא הבא חוזרים למטה, אל מסלול נמוך שעובר מעל כל כדור הארץ, ותמיד באותו אור.»
  - The takeaways fade; the chapter's altitude ruler (kit: altRuler) with the satellite marker high at 40,000 km and a blurred ground tile. @למטה: the marker drops to the low shell (C.c) and the tile sharpens. @אור: a small Sun lights the globe from one side. nextUp('הנושא הבא', 'מסלול קוטבי ומסלול הליוסינכרוני').
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_t4` · סיכום נושא 4: קוטבי והליוסינכרוני

30 rows, 2,388 characters of `say` without niqqud, about 3:43. 43 vocalized words. Poster: row `c1` at 0.95 (the Earth at twelve places around the Sun, seen from above, the orbit plane at each one turned to keep the same angle to the Sun; the clock reads 10:30).

**S · Title; A · Inclination and coverage: the polar orbit**

- `S0` (silent, 1.0 s). topicTitle('פרק 4 · נושא 4 · סיכום', 'קוטבי והליוסינכרוני', 'איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?') fades in. (The card uses the short form of the topic name, which is too long for F.DISP(108).)
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הרביעי: איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?»
  - The title card holds; the gold arrow draws.
- `a1` «מסלול הוא טבעת שקבועה במרחב, וכדור הארץ מסתובב מתחתיה.»
  - Globe (kit: globe, R = 150 px at (640, 320), tilted 20°, land from 00-land.js) with one orbit ring at 800 km (C.b), inclination 30° (as sim t4-polar). @טבעת: the ring draws and a satellite (gold) runs on it; the ring does not move for the whole section. @מסתובב: the globe starts to turn eastward under the ring (one turn every 9 s of video); the track the satellite leaves on the ground draws in C.star.
- `a2` «בנטייה של 30° הלוויין נע רק בין קו רוחב 30 צפון ל-30 דרום. מעל ישראל הוא לא עובר לעולם.»
  - @שלושים: readout('נטייה', '30°'). @צפון: the band of latitudes the satellite passes over (G.band, C.c at 25 %) between 30° N and 30° S, with the two parallels labelled. @ישראל: Israel's marker (C.you) just outside the band's northern edge, with a crossMark.
- `a3` (hold 0.3 s) «מגדילים את הנטייה, והרצועה מתרחבת. רק ב-90° היא מכסה הכול: זה מסלול קוטבי, שעובר מעל שני הקטבים.»
  - @מגדילים: the ring tilts up continuously (readout counting 30° to 90°, pausing for a beat at 51.6° with the chip 'תחנת החלל · 78%') and the green band widens with it. @בתשעים: at 90° the band covers the whole globe. @קוטבי: the term 'מסלול קוטבי' in F.DISP(56); the ring passes over both poles, two small gold pole marks.
- `a4` «בכל הקפה, כ-100 דקות, כדור הארץ מסתובב 25°, והלוויין מוצא מתחתיו רצועה חדשה, כ-2,800 ק״מ מערבה.»
  - The polar ring stays; the camera's strip under the satellite is drawn as a narrow C.c stripe along the track. @כמאה: readout('הקפה', 'כ-100 דקות'). @עשרים: an angleArc at the pole between two successive passes over the equator, '25°'. @רצועה: the second stripe is laid beside the first, to its west. @כאלפיים: a dim() line on the equator between the two stripes, '2,800 ק״מ'.
- `a5` (hold 0.4 s) «אחרי יממה ו-14 הקפות כל קווי האורך עברו מתחתיו. המישור לא מסתובב עם כדור הארץ, ולכן המסלול הקוטבי סורק את כולו.»
  - @וארבע: time runs fast: a lap counter goes 1 to 14 while the stripes fill the globe one beside the other, until the whole surface is striped. @המישור: the ring flashes: it has not moved; a small label 'המישור קבוע' with a pin. @סורק: the word 'סורק' beside the globe.

**B · The problem: the local time drifts**

- `T1` (silent, 0.6 s). The stripes fade; the globe shrinks toward the centre of a wider view.
- `b1` «אבל באיזה אור? כדי להשוות תמונות צריך אותה שעה מקומית, ואותם צללים.»
  - Two image tiles of the same field side by side in reading order (kit: sceneTile 'field', a tree and a shed with shadows). @אור: tile 1 labelled '10:00', short shadows pointing one way. @מקומית: the term 'שעה מקומית' with a small Sun-height dial. @צללים: tile 2 labelled '16:00', long shadows the other way and warmer colours; a C.d 'not equal' mark between the tiles.
- `b2` «מסתכלים מלמעלה על שנה שלמה. המישור שומר על הכיוון שלו במרחב, כמו מחט של מצפן.»
  - Top view of the Earth's orbit around the Sun (as sim t4-sun; not to scale, tag 'לא בקנה מידה'): the Sun (C.flare) at the centre (640, 320), the Earth's orbit a circle of 230 px, small Earth discs at the 12 months. @המישור: on the first Earth the orbit plane, seen edge-on from above, is a short C.b line with a gold dot where the satellite crosses the equator on the day side; label '10:30'. @מחט: the Earth moves along its orbit (three months per 2 s) and the C.b line keeps its direction in the frame, like a compass needle; ghosts are left at each month.
- `b3` «אבל כדור הארץ מתקדם סביב השמש, והכיוון אל השמש משתנה כמעלה ביום. אותה מעלה מהיממה הכוכבית.»
  - @מתקדם: at each Earth a thin C.flare line points to the Sun. @כמעלה: the angle between the plane line and the Sun line opens as the Earth moves; angleArc with the label '≈ 1° ביום'. @הכוכבית: the gold pin from the video of topic 2 appears on the '1°' label (the four minutes of the sidereal day).
- `b4` (hold 0.4 s) «לכן השעה המקומית נודדת כארבע דקות ביום. מי שהתחיל ב-10:30 בבוקר חוצה את קו המשווה, אחרי שלושה חודשים, ב-4:30 לפנות בוקר.»
  - A clock readout at the reading-order end. @כארבע: '4 דקות ביום' (C.d). @בעשר: the clock shows '10:30' and the crossing dot is on the day side of the first Earth. @שלושה: the Earth is a quarter of the way round. @בארבע: the clock has run back to '04:30'; the crossing dot is now on the night side (the Earth's dark half), C.d; the image tile beside it goes black.

**C · The sun-synchronous orbit**

- `T2` (silent, 0.6 s). The year view stays; the clock resets to 10:30.
- `c1` (hold 0.3 s) «הפתרון: לסובב את המישור מזרחה, מעלה אחת ביום, יחד עם השמש. זה מסלול הליוסינכרוני.»
  - The same year view, run again. @מזרחה: now the C.b plane line turns as the Earth goes round, counter-clockwise, one full turn a year; a curved arrow. @מעלה: the angle to the Sun line stays closed at every month; the clock stays '10:30' while the months run. @הליוסינכרוני: the term 'מסלול הליוסינכרוני' in F.DISP(56) and the chip 'SSO'. Poster frame: twelve Earths, each with its plane line at the same angle to the Sun.
- `c2` «מי מסובב אותו? לא מנועים. הפחיסות של כדור הארץ מסובבת את המישור, בקצב שתלוי בגובה ובנטייה.»
  - Globe view. @מנועים: a small thruster flame on the satellite, struck out (crossMark). @הפחיסות: the Earth drawn squashed for a moment (exaggerated, tag 'מוגזם') with its equatorial bulge tinted C.b; the orbit ring turns slowly about the Earth's axis (a curved arrow at the pole). @בגובה: two readouts, 'גובה' and 'נטייה', feeding a rate readout 'מעלות ביום'.
- `c3` «בנטייה קטנה מ-90° המישור מסתובב מערבה. ב-90° בדיוק הוא לא מסתובב. רק בנטייה גדולה מ-90°, במסלול נסוג, הוא מסתובב מזרחה.»
  - A graph (as sim t4-rate): x = inclination 0° to 180°, y = degrees per day the plane turns, west below the axis and east above (labels 'מערבה', 'מזרחה'); the C.b curve for 700 km; a dashed gold horizontal line at +0.986° a day, 'קצב השמש'. A marker rides the curve. @מערבה: marker at 51.6°: '5° ביום מערבה · תחנת החלל'. @בדיוק: marker at 90°: '0'. @נסוג: marker moves past 90°; the right part of the graph is shaded and labelled 'מסלול נסוג'.
- `c4` «במסלול נמוך הנטייה המתאימה היא כ-98°. לכל גובה יש נטייה אחת, ולכן בוחרים גובה, והנטייה נקבעת מעצמה.»
  - @כתשעים: the marker stops where the curve meets the dashed line: '98.2° · 700 ק״מ' in C.star. @אחת: the curve redraws for 500 km and 1,000 km; the meeting point slides: '97.4° · 500 ק״מ', '99.5° · 1,000 ק״מ' (a small table of three rows in reading order). @נקבעת: a slider 'גובה' moves and the inclination readout follows it.
- `c5` (hold 0.4 s) «זה כמעט קוטבי: הלוויין עובר מעל כמעט כל כדור הארץ, ותמיד באותה שעה. לכן רוב לווייני הצילום נמצאים כאן.»
  - Globe with a ring at 98° (leaning 8° past the pole). @קוטבי: the green band covers everything up to 82° latitude, two tiny uncovered caps at the poles. @שעה: a clock chip '10:30' pinned to the ring's day-side crossing. @הצילום: a few camera-satellite icons gather on the ring.

**D · Which hour**

- `T3` (silent, 0.6 s). Fade to the side view with the Sun.
- `d1` «איזו שעה? את זה בוחר המתכנן. סביב 10:30 בבוקר, כמו Sentinel-2: השמש מאירה היטב, והצללים הקצרים מבליטים את צורת השטח.»
  - The Earth lit from the right (as sim t4-ltan: sunScene with the day half bright and the night half dark; the orbit ring drawn with litRing, C.b in sunlight and muted in shadow). A dial 'שעה מקומית בצומת'. @עשר: the ring turned so that its day-side equator crossing is at 10:30 (22.5° before the sub-solar point); chip 'Sentinel-2 · 10:30'. @השמש / @והצללים: an image tile of terrain with short crisp shadows.
- `d2` «ב-6:00 או ב-18:00 הלוויין טס מעל הקו שבין יום ללילה. זה מסלול דמדומים: הקרקע חשוכה, אבל הלוויין באור כמעט כל הזמן.»
  - @בשש: the dial turns to 06:00 / 18:00 and the ring swings round until it lies over the terminator. @הקו: the terminator is drawn as a gold dashed line under the ring. @דמדומים: the term 'מסלול דמדומים'. @באור: the whole ring is drawn bright (never in shadow); the image tile goes almost black; a small solar-panel glyph on the satellite glows.
- `d3` «לכן זה המסלול של לווייני מכ״ם, שמאירים את הקרקע בעצמם וצורכים הרבה חשמל.»
  - @המסלול: chip 'לווייני מכ״ם'. @שמאירים: the satellite sends its own beam (a C.a fan) down to the dark ground and the tile shows a grey radar image. @חשמל: a battery glyph beside the panel stays full.
- `d4` (hold 0.4 s) «ושימו לב: הליוסינכרוני אינו תמיד באור. במסלול של 10:30 הלוויין נכנס לצל כדור הארץ בכל הקפה, ונשאר בו כשליש ממנה.»
  - The dial back at 10:30. @לצל: the Earth's shadow is drawn as a dark cylinder to the left; the satellite runs its ring and dims when it enters. @כשליש: the part of the ring inside the shadow is drawn muted and dashed; readout('בצל', '34 דקות מתוך 100').

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Fade.
- `e1` «שלושה דברים לקחת מהנושא.»
  - takeaways() card.
- `e2` «לוויין עובר רק מעל קווי רוחב שאינם גבוהים מהנטייה שלו. במסלול קוטבי כדור הארץ מסתובב מתחת למישור, ובתוך יממה כולו עובר מתחת ללוויין.»
  - Item 1: a mini globe with the green band at 30°. @קוטבי: the ring goes to 90° and the band fills the globe. @יממה: stripes fill it, '14 הקפות'.
- `e3` «מישור שקבוע במרחב משנה את הזווית שלו ביחס לשמש כמעלה ביום, ולכן השעה המקומית נודדת כארבע דקות ביום.»
  - Item 2: a mini year view with the plane line keeping its direction; '1° ביום'. @כארבע: a mini clock running back from 10:30, '4 דקות ביום'.
- `e4` (hold 0.4 s) «במסלול הליוסינכרוני הפחיסות מסובבת את המישור מזרחה במעלה ביום, והשעה נשארת קבועה. הנטייה היא כ-98°, ואת השעה בוחרים לפי המשימה.»
  - Item 3: the mini year view with the plane line turning with the Sun; the clock fixed at 10:30. @כתשעים: '≈ 98°'. @המשימה: two chips, '10:30 · צילום' and '6:00 / 18:00 · מכ״ם'.
- `e5` (hold 1.6 s) «יש לנו לוויין שעובר מעל כל כדור הארץ, ותמיד באותה שעה. אבל האם הוא חוזר בדיוק מעל אותו שדה? בנושא הבא ננעל את העקבה.»
  - The takeaways fade; a map tile with one field marked (C.you) and a track passing right over it; the next day's track misses it to the side, and the next. @שדה: a question mark over the field. @ננעל: a small lock closes on the track. nextUp('הנושא הבא', 'מסלול נעול ומסלול קפוא').
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_t5` · סיכום נושא 5: מסלול נעול ומסלול קפוא

29 rows, 2,262 characters of `say` without niqqud, about 3:33. 77 vocalized words. Poster: row `b3` at 0.95 (a stretch of the equator seen from above: ten numbered tracks, their 290 km swaths touching, the whole strip green).

**S · Title; A · The repeat ground track**

- `S0` (silent, 1.0 s). topicTitle('פרק 4 · נושא 5 · סיכום', 'מסלול נעול ומסלול קפוא', 'איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גובה?') fades in.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא החמישי: איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גובה?»
  - The title card holds; the gold arrow draws.
- `a1` «העקבה זזה מערבה מהקפה להקפה. אחרי יממה הוא שוב באזור שממנו התחיל. האם בדיוק על אותה עקבה?»
  - World map (kit: worldMap, as sim t5-repeat), a sun-synchronous orbit at 770 km. @מערבה: the satellite dot (gold) draws the first track (C.star, thick) and then the following ones (C.a), each further west. @יממה: after 14 laps the next track comes back beside the first one. @בדיוק: a zoom window opens on the equator crossing of the first track (kit: zoomBar, 600 km wide): the gold line of day 0 and, a little to its side, the line of day 1.
- `a2` «בגובה 770 ק״מ התשובה היא לא: בכל יום העקבות נופלות במקום חדש.»
  - readout('גובה', '770 ק״מ'), readout('הקפות ביממה', '14.348'). @העקבות: in the zoom window numbered lines appear one per day (1, 2, 3, 4...), each at a new place; none falls on the gold line; the closest is day 3, with a dim() '125 ק״מ'. On the map the tracks of day 2 fall between those of day 1.
- `a3` «מעלים אותו ל-786 ק״מ, והוא משלים 14.3 הקפות ביממה בדיוק.»
  - @מעלים: the altitude readout counts 770 to 786; the day lines in the zoom window slide. @ארבע: readout('הקפות ביממה', '14.3') in C.star; the day lines settle at ten equal steps across the window.
- `a4` (hold 0.4 s) «אחרי עשרה ימים הוא השלים 143 הקפות שלמות, וההקפה הבאה נופלת בדיוק על הראשונה.»
  - @עשרה: a day counter runs 1 to 10 while the lines of days 1 to 9 land at their steps. @מאה: a lap counter reaches 143. @בדיוק: the line of day 10 lands exactly on the gold line of day 0; a flash and a checkMark; on the map the whole net of tracks is now complete and stops growing.
- `a5` «זה מסלול נעול: מספר שלם של הקפות במספר שלם של ימים. למספר הימים קוראים מחזור החזרה.»
  - @נעול: the term 'מסלול נעול' in F.DISP(56) with a small closed lock. @שלם: formulaCard: '143 הקפות = 10 ימים'. @מחזור: the term 'מחזור החזרה' under the '10 ימים'.
- `a6` «זה המסלול של Sentinel-2. לווייני Landsat נעולים על 233 הקפות ב-16 ימים.»
  - Two rows of a small table in reading order: @סנטינל: 'Sentinel-2 · 143 הקפות · 10 ימים'. @לנדסט: 'Landsat · 233 הקפות · 16 ימים'.
- `a7` (hold 0.4 s) «והנעילה עדינה: קילומטר אחד בגובה, ואחרי עשרה ימים העקבה מחטיאה ב-84 ק״מ. לכן הלוויין מתקן את הגובה שוב ושוב.»
  - The zoom window again. @קילומטר: the altitude readout steps 786 to 787. @מחטיאה: the line of day 10 slides off the gold line; dim() '84 ק״מ' in C.d; the lock opens. @מתקן: a tiny thruster puff on the satellite icon, the readout returns to 786 and the lock closes; a small sawtooth of altitude against time is drawn beside it (decay and correction).

**B · Track spacing: frequent visits against a dense grid**

- `T1` (silent, 0.6 s). The map fades; the equator strip grows to fill the frame.
- `b1` «אז למה לא לנעול על יממה אחת, ולחזור לכל מקום בכל יום?»
  - A question card; under it the empty equator strip seen from above (kit: trackGrid, as sim t5-grid): a horizontal band 1,040 px wide standing for the stretch of the equator between two tracks of the first day (2,862 km), east at the right.
- `b2` «כי בעשרה ימים הלוויין מצייר 143 עקבות. המרווח ביניהן בקו המשווה: 280 ק״מ.»
  - @עקבות: the tracks of the ten days cross the strip as vertical lines, each with its day number above it (the order of days is not left to right), ten gaps. @ביניהן: formulaCard 'היקף כדור הארץ / מספר ההקפות = 40,075 ק״מ / 143'. @מאתיים: '= 280 ק״מ' and a dim() between two neighbouring lines; the term 'מרווח עקבות'.
- `b3` (hold 0.4 s) «רוחב הפס של המצלמה הוא 290 ק״מ, מעט יותר מהמרווח. הפסים נוגעים זה בזה, ואין חורים.»
  - @הפס: a C.c band 290 km wide is drawn around the first line; the term 'רוחב פס · 290 ק״מ'. @הפסים: the bands of all ten lines fill in, each just overlapping its neighbours. @חורים: the whole strip is green; a checkMark. Poster frame: the full green grid with day numbers.
- `b4` «במחזור של שלושה ימים יש רק 43 עקבות, במרווח של יותר מ-900 ק״מ. אותו פס מכסה פחות משליש, ומי שגר בין העקבות לא מצולם.»
  - @שלושה: the cycle readout changes 10 to 3; the lines regroup: only three lines in the strip, days 1, 2, 3. @ארבעים: dim() '932 ק״מ' between neighbours (the narration says 'more than 900'); '43 עקבות'. @משליש: the same 290 km bands; the gaps between them fill C.d; readout('מכוסה', '31%'). @העקבות: a small house icon in the middle of a pink gap.
- `b5` «זו העסקה: מחזור קצר נותן ביקור תכוף ורשת דלילה. מחזור ארוך נותן רשת צפופה וביקור נדיר.»
  - A balance (kit: dealScale). @קצר: one pan: 'מחזור קצר' with the chips 'ביקור תכוף' (C.c) and 'רשת דלילה' (C.d) and a mini strip with three lines. @ארוך: the other pan: 'מחזור ארוך' with 'רשת צפופה' (C.c) and 'ביקור נדיר' (C.d) and a mini strip with ten lines.
- `b6` (hold 0.4 s) «רוצים גם וגם? מוסיפים לוויין. שני לווייני Sentinel-2 מצלמים כל מקום פעם בחמישה ימים: זמן הביקור החוזר.»
  - A small polar ring view at the reading-order end. @מוסיפים: a second satellite (C.a) appears on the same ring. @שני: the two sit opposite each other, 180° apart. @בחמישה: in the ten-line strip every line gets a second day number, five days after the first; readout '10 ימים → 5 ימים'. @הביקור: the term 'זמן ביקור חוזר'.

**C · The frozen orbit; the identity card**

- `T2` (silent, 0.6 s). Fade.
- `c1` «נשאר הגובה. שום מסלול אינו מעגל מושלם, והפחיסות מסובבת את האליפסה בתוך המישור.»
  - The orbit plane face-on (kit: orbitFace): the Earth with a nearly circular orbit whose out-of-roundness is exaggerated 100 times (tag 'מוגזם פי 100'). @מושלם: the perigee and apogee are marked, 'פריגיאה', 'אפוגיאה'. @מסובבת: the ellipse turns slowly inside the plane; readout('סיבוב שלם', '122 ימים').
- `c2` «לכן הלוויין חולף מעל אותו שדה פעם ליד הפריגיאה ופעם ליד האפוגיאה, והגובה שלו שם משתנה.»
  - A field marker (C.you) on the Earth's rim at latitude 32° N. @הפריגיאה: the turning ellipse brings its perigee over the field; a short altitude bar. @האפוגיאה: two months later its apogee is there; a longer bar. @משתנה: a graph at the reading-order end (as sim t5-frozen): altitude over latitude 32° against time, 8 months: a wave of 26 km peak to peak; label 'אקסצנטריות 0.003 · 26 ק״מ'.
- `c3` «הפתרון: אקסצנטריות של כאלפית, ופריגיאה מעל הנקודה הצפונית ביותר. שם שתי השפעות של כדור הארץ מבטלות זו את זו.»
  - @כאלפית: readout('אקסצנטריות', '≈ 0.001'). @הצפונית: the ellipse is set with its perigee at the top of the picture (the northernmost point of the orbit); a gold mark. @מבטלות: two small curved arrows on the ellipse, opposite in direction (C.b 'הפחיסות', C.a 'אי-סימטריה צפון-דרום'), shrink to nothing; the ellipse stops turning.
- `c4` (hold 0.4 s) «זה מסלול קפוא. הלוויין ממשיך לנוע, ב-7.5 ק״מ בשנייה. קפואים הצורה והכיוון של האליפסה, ולכן הגובה מעל כל קו רוחב נשמר.»
  - @קפוא: the term 'מסלול קפוא' in F.DISP(56). @בשבעה: the satellite keeps running round the fixed ellipse, velocity arrow '7.5 ק״מ/ש׳'. @קפואים: the ellipse outline gets a thin C.ice glow, with the labels 'צורה' and 'כיוון'. @נשמר: the wave on the graph flattens to a straight line.
- `c5` (hold 0.5 s) «זו תעודת הזהות של Sentinel-2: הליוסינכרוני, נעול וקפוא. אותו אור, אותה זווית ואותו גובה, בכל ביקור.»
  - An identity card (card 760 x 300, mirrored): title 'Sentinel-2'. Three lines light at their cues, each with its meaning opposite: 'הליוסינכרוני' ↔ @אור 'אותו אור'; 'נעול' ↔ @זווית 'אותה זווית'; 'קפוא' ↔ @גובה 'אותו גובה'. Under them, dim: '786 ק״מ · 10:30 · 10 ימים'.

**E · Three things to take away; the next topic**

- `T3` (silent, 0.6 s). Fade.
- `e1` «שלושה דברים לקחת מהנושא.»
  - takeaways() card.
- `e2` «במסלול נעול: מספר שלם של הקפות במספר שלם של ימים, והעקבה חוזרת על עצמה. קילומטר אחד בגובה שובר את הנעילה.»
  - Item 1: a mini zoom window: the day-10 line landing on the gold line; '143 הקפות = 10 ימים'. @שובר: the line slips, '1 ק״מ → 84 ק״מ'.
- `e3` «המרווח בין העקבות הוא היקף כדור הארץ חלקי מספר ההקפות. מחזור קצר: ביקור תכוף ורשת דלילה. מחזור ארוך: רשת צפופה וביקור נדיר.»
  - Item 2: '40,075 ק״מ / מספר ההקפות'. @קצר: a mini strip with three lines and pink gaps. @ארוך: a mini strip with ten lines, all green.
- `e4` (hold 0.4 s) «במסלול קפוא הצורה והכיוון של האליפסה לא נודדים, והלוויין עובר מעל כל קו רוחב תמיד באותו גובה.»
  - Item 3: a mini ellipse with the C.ice glow and the flat altitude line.
- `e5` (hold 1.6 s) «לוויין אחד חוזר לכל מקום רק פעם בכמה ימים. מי שצריך תמונה בכל יום, או קשר בכל רגע, צריך יותר מלוויין אחד. זה הנושא הבא.»
  - The takeaways fade; a globe with one satellite on a polar ring and a calendar strip with one day in five marked. @רגע: a phone icon on the ground with a broken link to the satellite as it leaves. @מלוויין: more satellites appear on the ring, then more rings. nextUp('הנושא הבא', 'מסלול נטוי, קונסטלציות ובחירת מסלול').
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_t6` · סיכום נושא 6: מסלול נטוי, קונסטלציות ובחירת מסלול

33 rows, 2,440 characters of `say` without niqqud, about 3:41. 38 vocalized words. Poster: row `c3` at 0.95 (a world map covered all green by six planes of eleven satellites, each plane in its own colour (66 satellites)).

**S · Title; A · The inclined orbit**

- `S0` (silent, 1.0 s). topicTitle('פרק 4 · נושא 6 · סיכום', 'קונסטלציות ובחירת מסלול', 'מה עושים כשלוויין אחד לא מספיק?') fades in. (The card uses a short form of the topic name.)
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השישי: מה עושים כשלוויין אחד לא מספיק?»
  - The title card holds; the gold arrow draws.
- `a1` «יש שתי דרכים: מסלול שמעדיף את האזור שלנו, או עוד לוויינים.»
  - Two cards in reading order. @מסלול: card 1: a globe with one orbit ring leaning over a marked region (C.you). @עוד: card 2: a globe with one satellite, then three, then many (dots popping on the ring).
- `a2` «ניקח אתר בקו רוחב 32, ולוויין נמוך. במסלול כמעט קוטבי יש לו מעל האתר שלוש חליפות ביממה.»
  - World map (kit: worldMap, as sim t6-passes). @אתר: the site (C.you) at 32° N, 35° E with its visibility circle for a satellite at 550 km (readout('גובה', '550 ק״מ'); M.cap, elevation above 10°, radius about 1,500 km). @קוטבי: the tracks of one day of a 97° orbit (C.b) cross the map nearly north-south; readout('נטייה', '97°'). @שלוש: the three tracks that cut the circle flash gold; readout('חליפות ביממה', '3').
- `a3` «מקטינים את הנטייה ל-45°, ומספר החליפות עולה ליותר משש: כפליים, מאותו לוויין ובאותו גובה.»
  - @מקטינים: the inclination readout counts 97° down to 45°; the tracks lean over and their turning points come down to 45° N, just north of the site. @משש: six tracks cut the circle and flash; readout('חליפות ביממה', 'יותר מ-6'). @כפליים: a small curve at the reading-order end (passes a day against inclination, as in the sim) with the marker at its peak near 45°, and zero below about 20°.
- `a4` (hold 0.3 s) «לוויין מתעכב ליד קו הרוחב הצפוני ביותר שלו, כמו נדנדה בקצה התנופה. כשהקצה הזה מעט מצפון לאתר, האתר מרוויח.»
  - @מתעכב: beside the map, horizontal C.b bars show the time spent in each latitude band (the sim's bars): short near the equator, longest just under 45°. @נדנדה: a small swing drawn beside the bars, lingering at the top of its arc. @מרוויח: the site's latitude line (C.you) crosses the bars just under the longest one.
- `a5` «זה מסלול נטוי. המחיר: אין כיסוי מצפון לנטייה, והשעה המקומית נודדת.»
  - @נטוי: the term 'מסלול נטוי' in F.DISP(56). @כיסוי: the map north of 45° (plus the reach of the circle) is veiled C.d. @נודדת: a small clock whose hand creeps.

**B · Light and dark, and a first constellation**

- `T1` (silent, 0.6 s). Map fades to a time chart.
- `b1` «במסלול כמו של תחנת החלל, השעה המקומית של החליפות מקדימה ב-23 דקות ביום, ומשלימה סיבוב בתוך כחודשיים.»
  - A chart (as sim t6-light): x = 120 days, y = local time 0 to 24, the hours 6 to 18 shaded light (day) and the rest dark (night). Two rows of dots, one dot per day for each of the two pass series, 8 hours apart (C.b and C.a). @בעשרים: the dots step down 23 minutes a day; readout '23 דקות ביום'. @כחודשיים: the lines wrap around the 24 hours after 63 days; a bracket '≈ חודשיים'.
- `b2` «ללוויין צילום זו בעיה: פעם בחודשיים, במשך כעשרה ימים, כל החליפות הטובות מעל האתר נופלות בלילה.»
  - A strip under the chart: green on days when at least one series is in daylight, C.d on days when both are in the dark. @כעשרה: the pink stretch (about ten days) is bracketed. @בלילה: both dots of those days are inside the dark band; a camera glyph with a crossMark.
- `b3` «לוויין שני באותו מישור לא עוזר: הוא חולף באותן שעות. במישור אחר, בזווית של 90°, הוא חולף שש שעות מאוחר יותר.»
  - A small top view of the Earth with the first plane as a C.b line. @שני: a second satellite on the same line; its dots fall on the first one's dots in the chart; the strip does not change. @אחר: a second plane (C.c line) at 90° to the first. @שש: its dots are drawn 6 hours away from the first one's (C.c); a second strip appears under the first.
- `b4` (hold 0.4 s) «כשהראשון בחושך, השני באור. שני לוויינים שמשלימים זה את זה הם כבר קונסטלציה: קבוצת לוויינים שפועלת כמערכת אחת.»
  - @באור: the combined strip is green all along. @קונסטלציה: the term 'קונסטלציה' in F.DISP(56). @כמערכת: the two planes on the top view are joined by a thin gold frame.

**C · A constellation for continuous coverage**

- `T2` (silent, 0.6 s). Fade to the coverage map.
- `c1` «לטלפון לווייני צריך לוויין בשמיים בכל רגע, ובכל מקום. נתחיל ב-11 לוויינים נמוכים, במישור קוטבי אחד.»
  - World map (as sim t6-walker; coverage counted above 8° of elevation), all C.d at first ('חור בכיסוי'), a phone icon. @באחד: 11 dots (C.a) in a north-south line, each with its coverage circle (radius about 2,000 km) filled C.c; readout('לוויינים', '11') and readout('גובה', '780 ק״מ'). @קוטבי: the dots move along the line; the map slides under them.
- `c2` «הם מציירים רצועה אחת של כיסוי, כ-30% מכדור הארץ. לוויינים נוספים באותו מישור רק מצופפים אותה.»
  - @רצועה: the circles merge into one green strip around the Earth along the plane (two vertical bands on the map, 180° apart). @כשלושים: readout('כיסוי', '30%'). @מצופפים: the count goes 11 to 16: the dots crowd along the same strip; the readout stays 30 %.
- `c3` (hold 0.4 s) «כדי לסגור את הרווחים מוסיפים מישורים. שישה מישורים של 11 סוגרים הכול: 66 לוויינים, רשת הטלפונים Iridium.»
  - @מישורים: planes are added one at a time, each in its own colour (C.a, C.b, C.c, C.d-free palette: use C.a, C.b, C.c, C.e, C.ice, C.star), spread around the equator; the pink shrinks; with five planes diamond-shaped holes remain near the equator. @שישה: the sixth plane closes them: the map is all green. @שישים: readout('לוויינים', '6 × 11 = 66'). @אירידיום: chip 'Iridium · 780 ק״מ'. Poster frame: the green map with six colours of dots.
- `c4` «ב-20,200 ק״מ כל לוויין רואה הרבה יותר: 24 לוויינים בשישה מישורים, וכל מקום רואה לפחות ארבעה. זו מערכת GPS.»
  - @בעשרים: the altitude readout counts 780 to 20,200 km; each coverage circle swells until one covers about a third of the map. @עשרים: the dots regroup: 24 in six inclined planes (tracks at 55°). @ארבעה: the map is shaded by the number of satellites in view; a counter at a sample point never drops under 4. @מערכת: chip 'GPS · 20,200 ק״מ'.
- `c5` (hold 0.3 s) «זה המחיר של הגובה, והפעם הוא נמדד בלוויינים: ככל שיורדים, צריך יותר.»
  - The altitude ruler of topic 1 (kit: altRuler) with a satellite count at each family. @המחיר: the chip 'המחיר של הגובה' from the video of topic 1. @שיורדים: as the marker comes down, the count beside it grows (3, 24, 66...).

**D · Constellations in 2026**

- `T3` (silent, 0.6 s). The ruler stays.
- `d1` «כך זה נראה ב-2026: שלושה לוויינים ב-GEO, עשרות במסלול בינוני לניווט, ועשרות עד אלפים במסלול נמוך.»
  - The altitude ruler, to scale, with the shells of the constellations (kit: shells). @שלושה: three gold dots on the GEO ring (C.b), label 'GEO · 3'. @עשרות: a ring at 20,200 km with 24 dots (C.a), 'GPS · 24', and one at 23,222 km, 'Galileo · 24'. @ועשרות: the low shell (C.c): 'Iridium · 66', 'OneWeb · יותר מ-600', then a dense swarm, 'Starlink'.
- `d2` «Starlink לבדה מפעילה יותר מ-11,000 לוויינים: כשני שלישים מכל הלוויינים הפעילים.»
  - @מאחד: a counter runs up to 'יותר מ-11,000' beside the swarm. @שלישים: a bar of all active satellites ('יותר מ-17,000 · סוף 2026'): two thirds of it fill C.c, 'Starlink'.
- `d3` (hold 0.4 s) «מה קונים באלפי לוויינים? השהיה קצרה ואות חזק. ומה משלמים? אלפי שיגורים, ומסלול נמוך שהולך ומצטופף.»
  - A balance (kit: dealScale). @קונים / @השהיה: the 'gives' pan: 'השהיה של אלפיות שנייה' and 'אות חזק' with the small flat antenna of the opening (C.c). @משלמים: the 'costs' pan: a row of small rockets, 'אלפי שיגורים' (C.d). @ומצטופף: the low shell thickens with dots.

**E · From the mission to the orbit**

- `T4` (silent, 0.6 s). Fade.
- `e1` «חוזרים לארבע השאלות מתחילת הפרק: מה לראות, באיזה פירוט, כל כמה זמן, ומאיפה.»
  - The four question chips of the opening video return in reading order, one per cue: 'מה לראות?', 'באיזה פירוט?', 'כל כמה זמן?', 'מאיפה?'.
- `e2` «לכל דרישה יש מסלול: אנטנה שלא זזה, גאוסטציונרי. הצפון הרחוק, מולניה. צילום של כל העולם, הליוסינכרוני. כיסוי בכל רגע, קונסטלציה.»
  - A table of four rows, mirrored (columns in reading order: 'המשימה דורשת', 'המסלול', 'מוותרים על'). Each row lights at its cue, with a small orbit glyph in the family colour: 'אנטנה שלא זזה → גאוסטציונרי → אין כיסוי בקטבים'; 'הצפון הרחוק → מולניה → אנטנות עוקבות, שלושה לוויינים'; 'צילום של כל העולם → הליוסינכרוני, נעול וקפוא → ביקור פעם בכמה ימים'; 'כיסוי בכל רגע → קונסטלציה → עשרות עד אלפי לוויינים'.
- `e3` (hold 0.4 s) «אין בטבלה שורה של המסלול הטוב ביותר. כל מסלול מצטיין במשהו ומשלם במשהו אחר. לכן מתחילים מהדרישות, לא מהמסלול.»
  - @הטוב: an empty fifth row 'המסלול הטוב ביותר' appears and is struck out. @ומשלם: the third column ('מוותרים על') glows C.d. @מהדרישות: a gold arrow runs along the table in reading order, from the first column to the second.

**F · Three things to take away; the next chapter**

- `T5` (silent, 0.6 s). Fade.
- `f1` «שלושה דברים לקחת מהנושא.»
  - takeaways() card.
- `f2` «לוויין מבלה את רוב זמנו ליד קו הרוחב הצפוני ביותר שלו. לכן נטייה מעט גבוהה מקו הרוחב של האתר נותנת הכי הרבה חליפות.»
  - Item 1: a mini map with the 45° tracks turning just north of the site; 'יותר מ-6 חליפות ביממה'.
- `f3` «קונסטלציה היא קבוצת לוויינים שפועלת כמערכת אחת. ככל שהמסלול נמוך יותר, צריך יותר לוויינים.»
  - Item 2: a mini map with six colours of dots, all green; '3 · עשרות · אלפים' along a mini ruler.
- `f4` (hold 0.4 s) «ואין מסלול טוב ביותר: בוחרים מסלול לפי דרישות המשימה, וכל בחירה היא ויתור על משהו אחר.»
  - Item 3: a mini table with the arrow from the mission to the orbit and the pink third column.
- `f5` (hold 1.6 s) «בכל הפרק הנחנו שמסלול נשאר במקומו. בפרק הבא נראה מה מזיז אותו, ומה עולה לשמור עליו.»
  - The takeaways fade; a globe with one clean orbit ring. @מזיז: the ring starts to drift and sag slightly (a ghost of the planned ring stays dashed). @לשמור: a tiny thruster puff pushes it back. nextUp('הפרק הבא', 'הפרעות מסלול ותמרונים').
- `END` (silent, 0.8 s). Hold, then the veil.

### `ch04_summary` · סיכום הפרק: כל מסלול הוא עסקה

30 rows, 2,074 characters of `say` without niqqud, about 3:15. 39 vocalized words. Poster: row `d4` at 0.9 (a ladder of six needs, each rung with its orbit and its price, under the line "every orbit is a deal").

**S · Title; A · Start from the mission; need 1: see more**

- `S0` (silent, 1.0 s). Chapter title card (as ch01_summary.js): kicker 'פרק 4 · סיכום' (C.a), the title 'כל מסלול הוא עסקה' in F.DISP(96), the sub-line 'אז איך בוחרים מסלול למשימה?'.
- `s1` (hold 0.3 s) «כל הפרק הרביעי בסיפור אחד: איך בוחרים מסלול למשימה?»
  - The title card holds; the gold arrow draws.
- `a1` «התשובה קצרה: מתחילים מהמשימה, ולא מהמסלול. כל ששת הנושאים היו הדרך אליה.»
  - Two words in reading order with a gold arrow between them: @מהמשימה: 'משימה' lights (C.star) and the arrow draws toward @מהמסלול: 'מסלול' (C.ink2). The four question chips of the opening sit small under 'משימה'. @ששת: six small numbered dots (1 to 6) line up along the arrow.
- `a2` «כל הפרק היה סולם של צרכים. בכל שלב קיבלנו משהו, ושילמנו במשהו אחר.»
  - @סולם: an empty ladder of six rungs (kit: ladder) appears at the reading-order end (x from 860 to 1,220 before mirroring, y from 110 to 560), rungs numbered 1 to 6 from the bottom. Each rung has three slots: the need, the orbit glyph, the price. @קיבלנו: the 'need' slots pulse C.c. @ושילמנו: the 'price' slots pulse C.d. The rest of the frame (the stage, 800 px wide) is where each orbit is drawn before it files into its rung.
- `a3` «צורך ראשון: לראות יותר. עולים. מגובה 420 ק״מ רואים 3% מכדור הארץ, ומהגובה הגאוסטציונרי 42%.»
  - Stage: the chapter's altitude ruler, to scale (kit: altRuler; the Earth at the left, GEO at the right), with the visible cap drawn on the Earth (kit: footprintSide). @יותר: rung 1 lights: 'לראות יותר'. @עולים: a satellite marker climbs from 420 km. @שלושה: at 420 km the cap is a sliver, '3%'. @ארבעים: at 35,786 km the cap is almost a hemisphere, '42%'.
- `a4` (hold 0.3 s) «המחיר: מרחק. לוויין נמוך רואה חד יותר, מקבל אות חזק יותר, ועונה מהר יותר.»
  - @מרחק: a dim() line from the ground to the high marker, C.d. Then the marker drops back to the low shell and three small glyphs show what the low satellite has and the high one pays, at their cues: a ground tile sharp (low) beside a blurred one (high); signal bars full beside one bar; a clock '2 אלפיות שנייה' beside '0.12 שניות'. They shrink into the price slot of rung 1; the rung's orbit slot gets a small ruler glyph.

**B · Needs 2 and 3: stand still; serve the north**

- `T1` (silent, 0.6 s). The stage clears; the ladder stays.
- `b1` «צורך שני: לעמוד במקום. בגובה של כמעט 36,000 ק״מ ההקפה נמשכת יממה כוכבית, והלוויין נשאר מעל נקודה אחת.»
  - Stage: the top view from above the pole of the topic 2 video (kit: poleView), to scale, the Earth turning. @במקום: rung 2 lights: 'לעמוד במקום'. @יממה: the ring at 35,786 km (C.b) with the satellite; readout '23:56'. @נקודה: the rigid spoke from the Earth's centre through the ground station to the satellite turns as one.
- `b2` (hold 0.3 s) «המחיר: הוא מחייב מסלול מעגלי ונטייה אפס. לכן הוא עומד רק מעל קו המשווה, והצפון הרחוק כמעט לא רואה אותו.»
  - @מעגלי: two checkLine chips, 'מסלול מעגלי' and 'נטייה אפס'. The view tips to a side section (north up): @המשווה: the satellite sits on the equator's line. @והצפון: a station at 70° N with its low sight line (11°) and the cap beyond 81° hatched C.d. The glyphs file into rung 2: a point on a ring; price 'רק מעל קו המשווה'.
- `b3` «צורך שלישי: לשרת את הצפון. מוותרים על העמידה. מסלול מולניה, אליפסה ארוכה וצרה בנטייה של 63.4°, מתעכב שעות מעל הצפון.»
  - Stage: the globe tilted to the north (kit: globe) with the Molniya ellipse (C.e, K.ring3), half-hour dots on it. @הצפון: rung 3 lights: 'לשרת את הצפון'. @מולניה: the ellipse draws. @שישים: readout('נטייה', '63.4°'). @מתעכב: the satellite crawls through the crowded dots at the apogee, over the north.
- `b4` (hold 0.3 s) «המחיר: הוא לא עומד. צריך שלושה לוויינים בזה אחר זה, ואנטנות שעוקבות אחריהם.»
  - @עומד: the satellite leaves the apogee and falls away south. @שלושה: three satellites on the ellipse, 8 hours apart. @ואנטנות: a dish on the ground turning after them. They file into rung 3: the ellipse glyph; price 'שלושה לוויינים, אנטנות עוקבות'.

**C · Needs 4 and 5: everything in the same light; back to the same point**

- `T2` (silent, 0.6 s). The stage clears.
- `c1` «צורך רביעי: לראות הכול מקרוב, ותמיד באותו אור. מי שרוצה פירוט חוזר למטה, ומסלול קוטבי סורק משם את כל כדור הארץ.»
  - Stage: the globe turning under a fixed polar ring (C.b) at 800 km, as in the topic 4 video. @אור: rung 4 lights: 'הכול, באותו אור'. @למטה: the ring is low, hugging the globe. @סורק: stripe after stripe fills the globe (C.c).
- `c2` «ונטייה של כ-98° מסובבת את המישור יחד עם השמש. זה מסלול הליוסינכרוני, והשעה המקומית נשארת קבועה. רוב לווייני הצילום נמצאים שם.»
  - @כתשעים: the ring leans to 98°. @השמש: a small Sun at the side; the ring's plane turns slowly to keep facing it the same way (the mini year view of topic 4, four Earths). @הליוסינכרוני: the term. @קבועה: a clock chip '10:30' pinned. @הצילום: a few camera-satellite icons gather on the ring. Files into rung 4: a near-polar ring with a Sun; the price slot stays open for the next row.
- `c3` «צורך חמישי: לחזור בדיוק לאותה נקודה. נועלים את העקבה, מספר שלם של הקפות במספר שלם של ימים, ומקפיאים את הגובה.»
  - Stage: the zoom window of the topic 5 video with the gold line of day 0. @נקודה: rung 5 lights: 'לחזור לאותה נקודה'. @נועלים: the line of day 10 lands on the gold line; a lock closes. @שלם: '143 הקפות = 10 ימים'. @ומקפיאים: a small ellipse gets the C.ice glow and a flat altitude line.
- `c4` (hold 0.3 s) «המחיר: לוויין אחד כזה חוזר לכל מקום רק פעם בכמה ימים.»
  - @ימים: a calendar strip with one day in ten marked. Rungs 4 and 5 share the price 'ביקור פעם בכמה ימים' (C.d).

**D · Need 6: cover without a break; every orbit is a deal**

- `T3` (silent, 0.6 s). The stage clears.
- `d1` «צורך שישי: לכסות בלי הפסקה. מתאימים את הנטייה לאזור, ובונים קונסטלציות: שלושה לוויינים ב-GEO, עשרות במסלול בינוני, אלפים במסלול נמוך.»
  - Stage: the altitude ruler with the shells (kit: shells), as in the topic 6 video. @הפסקה: rung 6 lights: 'לכסות בלי הפסקה'. @הנטייה: a small map with leaning tracks over a marked region. @שלושה: three dots on the GEO ring. @עשרות: 24 dots on the ring at 20,200 km. @אלפים: the swarm in the low shell. Files into rung 6: a ring of dots.
- `d2` (hold 0.3 s) «ככל שהמסלול נמוך יותר, צריך יותר לוויינים. זה המחיר של הקרבה לקרקע.»
  - @נמוך: a count beside each shell on the ruler: '3', '24', 'אלפים', growing as the eye goes down. @המחיר: the price slot of rung 6 fills: 'עשרות עד אלפי לוויינים' (C.d).
- `d3` «לכן אין מסלול טוב ואין מסלול רע. יש מסלול שמתאים לדרישות, ויש מתכנן שיודע על מה הוא מוותר.»
  - The ladder moves to the centre and grows (all six rungs readable: need, orbit glyph, price). @רע: the words 'טוב' and 'רע' appear above it and are struck out. @לדרישות: the 'need' column glows C.c. @מוותר: the 'price' column glows C.d.
- `d4` (hold 0.6 s) «כל מסלול הוא עסקה.»
  - The sentence in F.DISP(72), gold, above the full ladder. Poster frame: the six rungs with their orbit glyphs in the family colours, and the title.

**E · Read one line; your turn**

- `T4` (silent, 0.6 s). The ladder shrinks to the side.
- `e1` «עכשיו אפשר לקרוא שורה כזאת ולהבין כל מילה: 786 ק״מ, הליוסינכרוני, 10:30, מחזור חזרה של עשרה ימים.»
  - @שורה: a data-sheet line in a card (mirrored): 'Sentinel-2 · 786 ק״מ · הליוסינכרוני · 10:30 · מחזור חזרה 10 ימים'. Each field lights at its cue and gets a tiny picture above it: the low shell on the ruler; the plane turning with the Sun; a clock; the day-10 line landing on the gold line.
- `e2` (hold 0.3 s) «לכל מילה בה יש צורך: גובה נמוך בשביל פירוט, הליוסינכרוני בשביל אור קבוע, ומחזור חזרה בשביל אותה זווית.»
  - Thin gold links run from the fields of the line to the rungs of the small ladder at the side, at their cues: '786 ק״מ' → the low end of rung 1 ('פירוט'); 'הליוסינכרוני · 10:30' → rung 4 ('אותו אור'); 'מחזור חזרה 10 ימים' → rung 5 ('אותה נקודה, אותה זווית').
- `e3` (hold 0.5 s) «ועכשיו תורכם: קחו משימה, והציעו לה מסלול. ואל תשכחו לומר על מה ויתרתם.»
  - kicker 'תורכם' (C.star). @מסלול: a blank proposal card: 'משימה: ...', 'מסלול: ...'. @ויתרתם: a third line in C.d: 'ויתרתי על: ...'.

**F · What we assumed; the question of chapter 5**

- `T5` (silent, 0.6 s). Fade to one globe with one orbit.
- `f1` «ועוד דבר אחד. בכל הפרק הנחנו שמסלול נשאר כמו שתכננו אותו.»
  - kicker 'מה הנחנו' (C.star). A globe with one clean orbit ring (C.b), drawn as planned; label 'המסלול המתוכנן'.
- `f2` «אבל שאריות האטמוספרה, המשיכה של השמש ושל הירח, והפחיסות של כדור הארץ מזיזות אותו כל הזמן.»
  - The planned ring stays as a dashed ghost; the real ring (solid) begins to leave it. @האטמוספרה: a thin haze near the Earth and the ring sinking slightly. @השמש / @הירח: two small bodies at the frame's edge with faint pull arrows. @והפחיסות: the Earth drawn squashed for a moment (tag 'מוגזם') and the ring's plane turning away from the ghost.
- `f3` (hold 1.6 s) «אז למה מסלול לא נשאר כמו שתכננו אותו, ואיך מתקנים אותו? זה הפרק הבא: הפרעות מסלול ותמרונים.»
  - @למה: a large question mark between the ghost and the real ring. @מתקנים: a thruster puff pushes the ring back onto the ghost. @הבא: nextUp('הפרק הבא · פרק 5', 'הפרעות מסלול ותמרונים').
- `END` (silent, 0.8 s). Hold, then the veil.

## Pronunciation list for a test recording

The eight scripts send 351 words to the voice with niqqud (in `say` only, never in the caption): 164 different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading. Before the real takes, record the test text below once with the chosen voice and listen for every word of the table; a word the voice still gets wrong needs a different spelling in `say` (for example a hyphen or a plene spelling), and the same change in every row that uses it.

| Word in `say` | Intended reading | Why it is vocalized | Uses | A sentence that holds it |
|---|---|---|---|---|
| אַחֵר | acher | homograph: acher (other) vs achar (after) | 5: opening.b7, t6.b3, t6.e3, t6.f4 ... | כל מסלול נותן משהו, ולוקח משהו אַחֵר. |
| אַחַר | achar | homograph: achar (after), in 'one after the other', vs acher (other) | 1: summary.b4 | צריך שלושה לוויינים בזה אַחַר זה, ואנטנות שעוקבות אחריהם. |
| אִירִידְיוּם | iridyum | constellation name (Iridium) | 1: t6.c3 | שישה מישורים של אחד עשר סוגרים הכול: שישים ושישה לוויינים, רשת הטלפונים אִירִידְיוּם. |
| אֶל | el | homograph: el (to) vs al (do not) | 7: t2.b2, t2.c3, t3.a4, t3.d3 ... | הנקודות נודדות אֶל החצי הרחוק: שמונה עשרה שָׁם, ורק שש בקרוב. |
| אֶלִיפְּטִי | elipti | loanword (elliptical) | 5: t1.e5, t1.e9, t2.b4, t3.b3 ... | ואחת לפי צורה: אֶלִיפְּטִי גבוה. |
| אֶלִיפְּסָה | elipsa | loanword (ellipse) | 4: opening.d4, t1.e5, t3.d2, summary.b3 | אֶלִיפְּסָה שֶׁחוֹצָה את כל האזורים, פעמיים בכל הַקָּפָה. |
| אֶקְסְצֶנְטְרִיּוּת | ektsentriyut | technical loanword (eccentricity) | 1: t5.c3 | הפתרון: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית, וּפֶרִיגֵיאָה מעל הנקודה הצפונית ביותר. |
| בָּאַפּוֹגֵיאָה | ba-apoge'a | technical loanword (apogee) | 1: t3.b2 | בָּאַפּוֹגֵיאָה הוא זוחל בקילומטר וחצי. |
| בְּגִ׳יאוֹ | be-ji-o | GEO said as a word | 2: t6.d1, summary.d1 | כך זה נִרְאֶה באלפיים עשרים ושש: שלושה לוויינים בְּגִ׳יאוֹ, עשרות במסלול בינוני לניווט, ועשרות עד אלפים במסלול נמוך. |
| בַּלּוּלָאָה | ba-lula'a | rare word: lula'a (loop) | 1: t3.e3 | אותה נטייה קריטית, וְהָעִקְבָה היא שמונה לא סימטרי: כשש עשרה שעות ביממה הלוויין בַּלּוּלָאָה הצפונית. |
| בְּמִסְפָּר | be-mispar | homograph: mispar (number) vs mesaper (tells) | 3: t5.a5, t5.e2, summary.c3 | זה מסלול נעול: מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים. |
| בְּמַעֲלָה | be-ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 1: t4.e4 | במסלול הֶלְיוֹסִינְכְרוֹנִי הַפְּחִיסוּת מְסוֹבֶבֶת את המישור מזרחה בְּמַעֲלָה ביום, והשעה נשארת קבועה. |
| בְּמִרְוָח | be-mirvach | homograph: mirvach (spacing, gap) vs meruvach (spacious) | 1: t5.b4 | במחזור של שלושה ימים יש רק ארבעים ושלוש עִקְבוֹת, בְּמִרְוָח של יותר מתשע מאות קילומטר. |
| בַּפֶּרִיגֵיאָה | ba-perige'a | technical loanword (perigee) | 1: t3.b2 | בַּפֶּרִיגֵיאָה, הנקודה הקרובה, הוא חולף בעשרה קילומטרים בשנייה. |
| בַּקְּטָבִים | ba-ktavim | rare plural: ktavim (poles) of kotev | 1: t3.d2 | כדור הארץ פָּחוּס מעט בַּקְּטָבִים, וְהַפְּחִיסוּת מְסוֹבֶבֶת לאט כל אֶלִיפְּסָה בתוך המישור. |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'o-statsyonari | technical loanword (geostationary) | 6: t1.e4, t1.e10, t2.a5, t2.b6 ... | זה מסלול גֵּאוֹסְטַצְיוֹנָרִי. |
| גֵּאוֹסִינְכְרוֹנִי | ge'o-sinkhroni | technical loanword (geosynchronous) | 2: t2.b5, t2.e3 | גֵּאוֹסִינְכְרוֹנִי: זמן מחזור של יממה כוכבית. |
| גּוֹבַהּ | gova | homograph: gova (altitude) vs gove (collects, collector) | 9: t1.e5, t1.e9, t4.c4, t4.c4 ... | אותו אור, אותה זווית ואותו גּוֹבַהּ, בכל ביקור. |
| גִ׳יאוֹ | ji-o | GEO said as a word | 2: t1.e4, t2.d1 | לכל זה יש כתובת אחת: מעגל יחיד מעל קו המשווה, חגורת גִ׳יאוֹ. |
| דְּלִילָה | dlila | homograph: dlila (sparse) vs Delila (the name) | 2: t5.b5, t5.e3 | מחזור קצר: ביקור תָּכוּף ורשת דְּלִילָה. |
| דִּמְדּוּמִים | dimdumim | rare word: dimdumim (twilight) | 1: t4.d2 | זה מסלול דִּמְדּוּמִים: הקרקע חשוכה, אבל הלוויין באור כמעט כל הזמן. |
| הָאַטְמוֹסְפֵרָה | ha-atmosfera | loanword (atmosphere) | 1: summary.f2 | אבל שאריות הָאַטְמוֹסְפֵרָה, המשיכה של השמש ושל הירח, וְהַפְּחִיסוּת של כדור הארץ מזיזות אותו כל הזמן. |
| הָאֶלִיפְּסָה | ha-elipsa | loanword (ellipse) | 5: t3.b4, t3.f4, t5.c1, t5.c4 ... | קְפוּאִים הצורה והכיוון של הָאֶלִיפְּסָה, ולכן הַגּוֹבַהּ מעל כל קו רוחב נשמר. |
| הַאִם | ha'im | homograph: ha'im (question word) vs ha-em (the mother) | 2: t4.e5, t5.a1 | הַאִם בדיוק על אותה עִקְבָה? |
| הָאַפּוֹגֵיאָה | ha-apoge'a | technical loanword (apogee) | 6: t2.b4, t3.b3, t3.c1, t3.d3 ... | מסלול אֶלִיפְּטִי גבוה נותן זמן שְׁהִיָּה ארוך ליד הָאַפּוֹגֵיאָה. |
| הָאַרְקְטִי | ha-arkti | loanword (Arctic) | 1: t3.c4 | השימוש: תקשורת, שידורי טלוויזיה, וכיום צילום מזג האוויר באזור הָאַרְקְטִי. |
| הַגֵּאוֹסְטַצְיוֹנָרִי | ha-ge'o-statsyonari | technical loanword (geostationary) | 8: t1.b3, t1.b4, t1.c3, t1.d2 ... | מֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, אחרי מאה ותשע עשרה. |
| הַגּוֹבַהּ | ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 15: opening.d6, t1.a3, t1.b3, t1.c1 ... | נשאר הַגּוֹבַהּ. |
| הַהַקָּפָה | ha-hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 5: t1.b4, t2.a3, t2.a4, t2.e2 ... | הַהַקָּפָה מתארכת, והוא מקדים פחות ופחות. |
| הַהַקָּפוֹת | ha-hakafot | plural of hakafa; the bare word can be read ha-kupot / ha-kafot | 1: t5.e3 | הַמִּרְוָח בין הָעִקְבוֹת הוא היקף כדור הארץ חֶלְקֵי מִסְפַּר הַהַקָּפוֹת. |
| הַהַשְׁהָיָה | ha-hash'haya | homograph: hash'haya (latency, delay) vs ha-shehiya (the stay) | 1: t1.d5 | את הַהַשְׁהָיָה אי אפשר לקזז: מהירות האור היא גבול. |
| הַחֲזָרָה | ha-chazara | homograph: chazara (return, repeat) vs chazra (she returned) | 1: t5.a5 | לְמִסְפַּר הימים קוראים מחזור הַחֲזָרָה. |
| הַחֲלִיפוֹת | ha-chalifot | homograph: ha-chalifot (the passes) vs hechlifot / he-chlifot | 3: t6.a3, t6.b1, t6.b2 | ללוויין צילום זו בעיה: פעם בחודשיים, במשך כעשרה ימים, כל הַחֲלִיפוֹת הטובות מעל האתר נופלות בלילה. |
| הַחֲצָאִים | ha-chatsa'im | rare plural: chatsa'im (halves) | 1: t3.b1 | שְׁנֵי הַחֲצָאִים באותו אורך, אבל בחצי הרחוק הלוויין מְבַלֶּה כמעט תשע שעות מתוך שתים עשרה. |
| הַטֶּלֶקוֹמוּנִיקַצְיָה | ha-telekomunikatsya | long loanword (telecommunication) | 1: t2.d3 | את העמדות והתדרים מְתָאֵם איגוד הַטֶּלֶקוֹמוּנִיקַצְיָה הבין-לאומי. |
| הִיאוֹ | hi-o | HEO said as a word | 1: t1.e5 | ומסלול אֶלִיפְּטִי גבוה, הִיאוֹ: מוגדר לפי צורה, לא לפי גּוֹבַהּ. |
| הֶלְיוֹסִינְכְרוֹנִי | helyo-sinkhroni | technical loanword (sun-synchronous) | 9: opening.d1, t4.c1, t4.d4, t4.e4 ... | זה מסלול הֶלְיוֹסִינְכְרוֹנִי. |
| הַמִּרְוָח | ha-mirvach | homograph: mirvach (spacing, gap) vs meruvach (spacious) | 2: t5.b2, t5.e3 | הַמִּרְוָח ביניהן בקו המשווה: מאתיים ושמונים קילומטר. |
| הָעִסְקָה | ha-iska | homograph: iska (a deal) vs aska (she dealt) | 1: t5.b5 | זו הָעִסְקָה: מחזור קצר נותן ביקור תָּכוּף ורשת דְּלִילָה. |
| הָעִקְבָה | ha-ikva | homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed) | 4: t4.e5, t5.a1, t5.a7, summary.c3 | בנושא הבא ננעל את הָעִקְבָה. |
| הָעִקְבוֹת | ha-ikvot | plural (the tracks); the bare word can be read ha-okvot | 3: t5.a2, t5.b4, t5.e3 | אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם. |
| הַפְּחִיסוּת | ha-pkhisut | rare word: pkhisut (the Earth's flattening); can be read pachisot | 2: t4.c2, t4.e4 | הַפְּחִיסוּת של כדור הארץ מְסוֹבֶבֶת את המישור, בקצב שתלוי בגובה ובנטייה. |
| הַפֶּרִיגֵיאָה | ha-perige'a | technical loanword (perigee) | 3: t2.b4, t3.c1, t5.c2 | הַפֶּרִיגֵיאָה נמוכה, מעל הדרום. |
| הַפְּשָׁרָה | ha-pshara | homograph: ha-pshara (the compromise) vs hafshara (thawing) | 1: t1.e1 | לפי הַפְּשָׁרָה הזאת מחלקים את הסרגל לארבע משפחות. |
| הַצַּלָּחוֹת | ha-tsalachot | homograph: ha-tsalachot (the dishes) vs hatslachot (successes) | 1: t2.c2 | לכן הַצַּלָּחוֹת אצלנו פונות דרומה. |
| הַצָּעַת | hatsa'at | homograph: hatsa'at (a proposal of) vs hitsa'ta (you proposed) | 1: opening.d3 | בסוף הפרק תכתבו הַצָּעַת מסלול משלכם. |
| הַקּוֹטֶב | ha-kotev | kotev (pole); the bare word can be read ha-kotev / ha-kutav | 1: t2.a1 | מסתכלים על כדור הארץ מעל הַקּוֹטֶב הצפוני. |
| הַקּוֹטְבִּי | ha-kotbi | technical term: kotbi (polar); the bare word can be read kutbi | 1: t4.a5 | המישור לא מסתובב עם כדור הארץ, ולכן המסלול הַקּוֹטְבִּי סורק את כולו. |
| הַקְּטָבִים | ha-ktavim | rare plural: ktavim (poles) of kotev | 2: t2.c5, t4.a3 | שתי כיפות סביב הַקְּטָבִים נשארות בחוץ, ולוויינים נוספים מעל קו המשווה לא יכסו אותן. |
| הַקָּפָה | hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 3: t1.e5, t4.a4, t4.d4 | אֶלִיפְּסָה שֶׁחוֹצָה את כל האזורים, פעמיים בכל הַקָּפָה. |
| הַקָּפוֹת | hakafot | plural of hakafa; the bare word can be read ha-kupot / ha-kafot | 8: t3.b5, t4.a5, t5.a3, t5.a4 ... | אחרי יממה וארבע עשרה הַקָּפוֹת כל קווי האורך עברו מתחתיו. |
| הַקִּרְבָה | ha-kirva | homograph: ha-kirva (the closeness) vs hakrava (sacrifice) | 1: summary.d2 | זה המחיר של הַקִּרְבָה לקרקע. |
| הַשְׁהָיָה | hash'haya | homograph: hash'haya (latency, delay) vs ha-shehiya (the stay) | 1: t6.d3 | הַשְׁהָיָה קצרה ואות חזק. |
| וְאַל | ve-al | homograph: ve-al (and do not) vs ve-el (and to) | 1: summary.e3 | וְאַל תשכחו לומר על מה ויתרתם. |
| וְאִם | ve-im | homograph: ve-im (and if) vs ve-em (and a mother) | 1: t3.e2 | וְאִם רוצים להתעכב מעל אזור אחד? |
| וְאַפּוֹגֵיאָה | ve-apoge'a | technical loanword (apogee) | 1: t3.f3 | מסלול מוֹלְנִיָה: חצי יממה כוכבית, וְאַפּוֹגֵיאָה מעל הצפון. |
| וְגֵאוֹסְטַצְיוֹנָרִי | ve-ge'o-statsyonari | technical loanword (geostationary) | 1: t1.e9 | שלוש משפחות לפי גּוֹבַהּ: נמוך, בינוני וְגֵאוֹסְטַצְיוֹנָרִי. |
| וְהָאַפּוֹגֵיאָה | ve-ha-apoge'a | technical loanword (apogee) | 1: t3.f4 | הנטייה הקריטית היא שישים ושלוש נקודה ארבע מעלות: רק בה הָאֶלִיפְּסָה לא מסתובבת, וְהָאַפּוֹגֵיאָה נשארת בצפון. |
| וְהַגּוֹבַהּ | ve-ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 1: t5.c2 | לכן הלוויין חולף מעל אותו שדה פעם ליד הַפֶּרִיגֵיאָה ופעם ליד הָאַפּוֹגֵיאָה, וְהַגּוֹבַהּ שלו שָׁם מִשְׁתַּנֶּה. |
| וְהַהַקָּפָה | ve-ha-hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 1: t5.a4 | אחרי עשרה ימים הוא השלים מאה ארבעים ושלוש הַקָּפוֹת שְׁלֵמוֹת, וְהַהַקָּפָה הבאה נופלת בדיוק על הראשונה. |
| וְהָעִקְבָה | ve-ha-ikva | homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed) | 3: t3.b5, t3.e3, t5.e2 | שתי הַקָּפוֹת בכל סיבוב של כדור הארץ, וְהָעִקְבָה חוזרת בכל יום. |
| וְהַפְּחִיסוּת | ve-ha-pkhisut | rare word: pkhisut (the Earth's flattening); can be read pachisot | 3: t3.d2, t5.c1, summary.f2 | שום מסלול אינו מעגל מושלם, וְהַפְּחִיסוּת מְסוֹבֶבֶת את הָאֶלִיפְּסָה בתוך המישור. |
| וְהַצִּיעוּ | ve-hatsi'u | imperative: hatsi'u (propose); same letters as the past tense hitsi'u | 1: summary.e3 | ועכשיו תּוֹרְכֶם: קחו משימה, וְהַצִּיעוּ לה מסלול. |
| וְהַצַּלַּחַת | ve-ha-tsalachat | homograph: tsalachat (a dish) vs tsalachta / hitslachta (you succeeded) | 1: opening.b6 | עכשיו הוא חולף בדקות, וְהַצַּלַּחַת מאבדת אותו. |
| וְהַשְׁהָיָה | ve-hash'haya | homograph: hash'haya (latency, delay) vs ha-shehiya (the stay) | 2: t1.d3, t1.e7 | למטה: פירוט, אות חזק וְהַשְׁהָיָה קצרה. |
| וּמֵהַגּוֹבַהּ | u-me-ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 2: t1.c3, summary.a3 | מִגּוֹבַהּ ארבע מאות ועשרים קילומטר רואים שלושה אחוזים מכדור הארץ, וּמֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי ארבעים ושניים. |
| וּמְסוֹבְבִים | u-mesovevim | homograph: mesovev (turns something, active) vs mesuvav (turned) | 1: t3.b4 | כך בנוי מסלול מוֹלְנִיָה: מַטִּים את המסלול וּמְסוֹבְבִים את הָאֶלִיפְּסָה, עד שֶׁהָאַפּוֹגֵיאָה מעל הצפון. |
| וּמִסְפַּר | u-mispar (construct) | construct state: mispar ha-chalifot (the number of passes); the bare word can be read u-mesaper | 1: t6.a3 | מקטינים את הנטייה לארבעים וחמש מעלות, וּמִסְפַּר הַחֲלִיפוֹת עוֹלֶה ליותר מִשֵּׁשׁ: כִּפְלַיִים, מאותו לוויין ובאותו גּוֹבַהּ. |
| וּמֵעֵבֶר | u-me'ever | homograph: me'ever (beyond) vs ma'avar (a passage) | 2: t2.c4, t2.e4 | וּמֵעֵבֶר לקו רוחב שמונים ואחת, הוא מתחת לאופק. |
| וּמַעֲרָבָה | u-ma'arava | westward; the bare word can be read me'arva / me'urbe | 1: t2.b4 | גם הצורה חשובה: במסלול אֶלִיפְּטִי הלוויין מקדים ליד הַפֶּרִיגֵיאָה ומפגר ליד הָאַפּוֹגֵיאָה, ומתנדנד מזרחה וּמַעֲרָבָה. |
| וְנִרְאֶה | ve-nir'e | homograph: nir'e (looks, is seen) vs nir'a (was seen) | 1: opening.a2 | הלוויין שלה נמצא כמעט שלושים ושישה אלף קילומטר מעל קו המשווה, וְנִרְאֶה תלוי במקום. |
| וְעוֹנֶה | ve-one | homograph: ve-one (and answers, masculine) vs ve-ona (and a season) | 1: summary.a4 | לוויין נמוך רוֹאֶה חד יותר, מקבל אות חזק יותר, וְעוֹנֶה מהר יותר. |
| וְעִקְבַת | ve-ikvat | construct state of ikva (ground track of) | 1: opening.d4 | הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אֶלִיפְּסָה, וְעִקְבַת קרקע. |
| וּפֶרִיגֵיאָה | u-ferige'a | technical loanword (perigee) | 1: t5.c3 | הפתרון: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית, וּפֶרִיגֵיאָה מעל הנקודה הצפונית ביותר. |
| וּקְיוּ-זֶד-אֶס-אֶס | u-kyu zed es es | QZSS spelled out letter by letter | 1: t3.f4 | טוּנְדְרָה וּקְיוּ-זֶד-אֶס-אֶס: אותו רעיון, עם זמן מחזור של יממה. |
| וְקָפוּא | ve-kafu | homograph: kafu (frozen) vs kaf'u (they froze) | 1: t5.c5 | זו תעודת הזהות של סֶנְטִינֶל שתיים: הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא. |
| וְשִׂימוּ | ve-simu | imperative simu (with sin): simu lev (note) | 1: t4.d4 | וְשִׂימוּ לב: הֶלְיוֹסִינְכְרוֹנִי אינו תמיד באור. |
| וְתִמְרוֹנִים | ve-timronim | technical term: timronim (maneuvers) | 1: summary.f3 | זה הפרק הבא: הפרעות מסלול וְתִמְרוֹנִים. |
| חוֹצֶה | chotse | gender homograph: chotse (he crosses) vs chotsa (she crosses) | 3: opening.a3, t3.c2, t4.b4 | הלוויין חוֹצֶה את הדרום במהירות, מטפס צפונה, וכמעט נעצר מעל קו רוחב שישים ושלוש. |
| חֲזָרָה | chazara | homograph: chazara (return, repeat) vs chazra (she returned) | 2: summary.e1, summary.e2 | לכל מילה בה יש צורך: גּוֹבַהּ נמוך בשביל פירוט, הֶלְיוֹסִינְכְרוֹנִי בשביל אור קבוע, ומחזור חֲזָרָה בשביל אותה זווית. |
| חֲלִיפוֹת | chalifot | the course term for satellite passes; same letters as 'suits' and 'alternately' | 2: t6.a2, t6.f2 | במסלול כמעט קוֹטְבִּי יש לו מעל האתר שלוש חֲלִיפוֹת ביממה. |
| חֶלְקֵי | chelkei | homograph: chelkei (divided by) vs chelki (partial) | 1: t5.e3 | הַמִּרְוָח בין הָעִקְבוֹת הוא היקף כדור הארץ חֶלְקֵי מִסְפַּר הַהַקָּפוֹת. |
| טוּנְדְרָה | tundra | loanword (Tundra orbit) | 2: t3.e2, t3.f4 | בוחרים זמן מחזור של יממה כוכבית שְׁלֵמָה: מסלול טוּנְדְרָה. |
| יַעֲלֶה | ya'ale | ya'ale (it will cost); the bare word can be read ya'ala | 1: opening.b3 | והוא קובע גם כמה לוויינים צריך, וכמה כל זה יַעֲלֶה. |
| יַפָּן | yapan | name (Japan) | 1: t3.e4 | גם קְיוּ-זֶד-אֶס-אֶס של יַפָּן מציירת שמונה כזה. |
| כְּאַלְפִּית | ke-alpit | rare form: ke-alpit (about a thousandth) | 1: t5.c3 | הפתרון: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית, וּפֶרִיגֵיאָה מעל הנקודה הצפונית ביותר. |
| כְּמַעֲלָה | ke-ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 3: t2.a8, t4.b3, t4.e3 | ארבע הדקות החסרות נובעות מהתנועה סביב השמש: כְּמַעֲלָה ביום. |
| כִּפְלַיִים | kiflayim | rare word: kiflayim (twice as much) | 1: t6.a3 | מקטינים את הנטייה לארבעים וחמש מעלות, וּמִסְפַּר הַחֲלִיפוֹת עוֹלֶה ליותר מִשֵּׁשׁ: כִּפְלַיִים, מאותו לוויין ובאותו גּוֹבַהּ. |
| כִּשְׁלִישׁ | ki-shlish | prefixed form: ki-shlish (about a third) | 1: t4.d4 | במסלול של עשר וחצי הלוויין נכנס לצל כדור הארץ בכל הַקָּפָה, ונשאר בו כִּשְׁלִישׁ ממנה. |
| כִּשְׁנֵי | ki-shnei | homograph: shnei (two of) vs sheni (second) | 1: t6.d2 | סְטַארְלִינְק לבדה מפעילה יותר מאחד עשר אלף לוויינים: כִּשְׁנֵי שלישים מכל הלוויינים הפעילים. |
| לְאֶלִיפְּסָה | le-elipsa | loanword (ellipse) | 1: t3.a4 | מותחים את המעגל לְאֶלִיפְּסָה, בלי לשנות את זמן המחזור. |
| לַגּוֹבַהּ | la-gova | homograph: gova (altitude) vs gove (collects, collector) | 1: t1.d1 | כי לַגּוֹבַהּ יש מחיר, והמחיר הוא מרחק. |
| לְהַקָּפָה | le-hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 1: t5.a1 | הָעִקְבָה זזה מַעֲרָבָה מֵהַקָּפָה לְהַקָּפָה. |
| לִיאוֹ | li-o | LEO said as a word, as in the field | 1: t1.e2 | מסלול נמוך, לִיאוֹ: עד אלפיים קילומטר. |
| לְמִסְפַּר | le-mispar (construct) | construct state: le-mispar ha-yamim (to the number of days); the bare word can be read le-saper | 1: t5.a5 | לְמִסְפַּר הימים קוראים מחזור הַחֲזָרָה. |
| לַנְדְסַט | landsat | satellite name (Landsat) | 1: t5.a6 | לווייני לַנְדְסַט נעולים על מאתיים שלושים ושלוש הַקָּפוֹת בשישה עשר ימים. |
| לַסִּפְרָה | la-sifra | homograph: sifra (digit) vs safra (she counted) / sfara | 1: t2.b2 | מוסיפים נטייה, והנקודה נפתחת לַסִּפְרָה שמונה: הלוויין עובר מעל ישראל רק לרגע, יורד אֶל מֵעֵבֶר לקו המשווה, וחוזר. |
| מְבַלֶּה | mevale | gender homograph: mevale (he spends time) vs mevala | 3: t3.b1, t3.f2, t6.f2 | לוויין מְבַלֶּה את רוב זמנו ליד קו הרוחב הצפוני ביותר שלו. |
| מִגּוֹבַהּ | mi-gova | homograph: mi-gova (from an altitude of) vs megube (backed up) | 5: t1.c2, t1.c3, t1.d2, t1.d4 ... | מִגּוֹבַהּ חמש מאות קילומטר אפשר לספור מכוניות במגרש חניה. |
| מֵהַגּוֹבַהּ | me-ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 2: t1.d2, t1.d4 | מֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, אחרי מאה ותשע עשרה. |
| מֵהַמִּרְוָח | me-ha-mirvach | homograph: mirvach (spacing, gap) vs meruvach (spacious) | 1: t5.b3 | רוחב הפס של המצלמה הוא מאתיים ותשעים קילומטר, מעט יותר מֵהַמִּרְוָח. |
| מֵהַקָּפָה | me-hakafa | homograph: hakafa (lap, orbit) vs ha-kafe (the coffee) | 1: t5.a1 | הָעִקְבָה זזה מַעֲרָבָה מֵהַקָּפָה לְהַקָּפָה. |
| מוֹלְנִיָה | molniya | Russian name (Molniya) | 4: t3.b4, t3.f3, t6.e2, summary.b3 | הצפון הרחוק, מוֹלְנִיָה. |
| מוֹצֵא | motse | homograph: motse (finds) vs motsa (origin) | 1: t4.a4 | בכל הַקָּפָה, כמאה דקות, כדור הארץ מסתובב עשרים וחמש מעלות, והלוויין מוֹצֵא מתחתיו רצועה חדשה, כאלפיים ושמונה מאות קילומטר מַעֲרָבָה. |
| מִטּוֹקְיוֹ | mi-tokyo | name (Tokyo) | 1: t3.e4 | מִטּוֹקְיוֹ לוויין נִרְאֶה כמעט ישר מעל הראש, כשמונה שעות. |
| מַטִּים | matim | homograph: matim (tilt, verb) vs metim | 1: t3.b4 | כך בנוי מסלול מוֹלְנִיָה: מַטִּים את המסלול וּמְסוֹבְבִים את הָאֶלִיפְּסָה, עד שֶׁהָאַפּוֹגֵיאָה מעל הצפון. |
| מִיאוֹ | mi-o | MEO said as a word | 1: t1.e3 | מסלול בינוני, מִיאוֹ: מעליו, ועד הַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי. |
| מְכֻוֶּנֶת | mechuvenet | homograph: mechuvenet (aimed) vs mechavenet (aims) | 1: opening.s1 | צַלַּחַת לוויין על הגג של השכנים מְכֻוֶּנֶת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה. |
| מְכַסָּה | mechasa | gender homograph: mechasa (she covers) vs mechase / michsa (quota) | 1: t4.a3 | רק בתשעים מעלות היא מְכַסָּה הכול: זה מסלול קוֹטְבִּי, שעובר מעל שְׁנֵי הַקְּטָבִים. |
| מְכַסֶּה | mechase | homograph: mechase (covers) vs michsa (quota) / michse (lid) | 1: t5.b4 | אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם. |
| מַכָּ״ם | makam | acronym read as a word (radar); the bare letters can be read mi-kem | 1: t4.d3 | לכן זה המסלול של לווייני מַכָּ״ם, שמאירים את הקרקע בעצמם וצורכים הרבה חשמל. |
| מְסוֹבֵב | mesovev | homograph: mesovev (turns something, active) vs mesuvav (turned) | 1: t4.c2 | מי מְסוֹבֵב אותו? |
| מְסוֹבֶבֶת | mesovevet | homograph: mesovev (turns something, active) vs mesuvav (turned) | 5: t3.d2, t4.c2, t4.e4, t5.c1 ... | ונטייה של כתשעים ושמונה מעלות מְסוֹבֶבֶת את המישור יחד עם השמש. |
| מִסְפָּר | mispar | homograph: mispar (number) vs mesaper (tells) | 4: t1.e10, t5.a5, t5.e2, summary.c3 | מסלול גֵּאוֹסְטַצְיוֹנָרִי הוא מִסְפָּר אחד, מדויק עד הקילומטר. |
| מִסְפַּר | mispar (construct) | construct state: mispar ha-... (the number of); the bare word can be read mesaper | 1: t5.e3 | הַמִּרְוָח בין הָעִקְבוֹת הוא היקף כדור הארץ חֶלְקֵי מִסְפַּר הַהַקָּפוֹת. |
| מֵעֵבֶר | me'ever | homograph: me'ever (beyond) vs ma'avar (a passage) | 1: t2.b2 | מוסיפים נטייה, והנקודה נפתחת לַסִּפְרָה שמונה: הלוויין עובר מעל ישראל רק לרגע, יורד אֶל מֵעֵבֶר לקו המשווה, וחוזר. |
| מַעֲלָה | ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mala (up) | 2: t4.b3, t4.c1 | אותה מַעֲלָה מהיממה הכוכבית. |
| מַעֲלִים | ma'alim | homograph: ma'alim (raise, verb) vs ma'alim (conceals) / me'alim | 2: t2.a3, t5.a3 | מַעֲלִים אותו. |
| מֵעַצְמָהּ | me-atsma | homograph: me-atsma (by itself) vs ma'atsama (a great power) | 1: t4.c4 | לכל גּוֹבַהּ יש נטייה אחת, ולכן בוחרים גּוֹבַהּ, והנטייה נקבעת מֵעַצְמָהּ. |
| מַעֲרָבָה | ma'arava | westward; the bare word can be read me'arva / me'urbe | 3: t4.a4, t4.c3, t5.a1 | הָעִקְבָה זזה מַעֲרָבָה מֵהַקָּפָה לְהַקָּפָה. |
| מִצָּפוֹן | mi-tsafon | homograph: mi-tsafon (north of) vs matspun (conscience) | 3: t2.b3, t6.a4, t6.a5 | כשהקצה הזה מעט מִצָּפוֹן לאתר, האתר מרוויח. |
| מַצְפֵּן | matspen | homograph: matspen (compass) vs mitspan | 1: t4.b2 | המישור שומר על הכיוון שלו במרחב, כמו מחט של מַצְפֵּן. |
| מִשְּׁלִישׁ | mi-shlish | prefixed form: mi-shlish (than a third); can be read meshalesh | 1: t5.b4 | אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם. |
| מְשַׁנֶּה | meshane | homograph: meshane (changes, verb) vs mishna / mishne | 1: t4.e3 | מישור שקבוע במרחב מְשַׁנֶּה את הזווית שלו ביחס לשמש כְּמַעֲלָה ביום, ולכן השעה המקומית נודדת כארבע דקות ביום. |
| מִשֵּׁשׁ | mi-shesh | prefixed form: mi-shesh (than six); can be read mishesh | 1: t6.a3 | מקטינים את הנטייה לארבעים וחמש מעלות, וּמִסְפַּר הַחֲלִיפוֹת עוֹלֶה ליותר מִשֵּׁשׁ: כִּפְלַיִים, מאותו לוויין ובאותו גּוֹבַהּ. |
| מִשְׁתַּנֶּה | mishtane | gender homograph: mishtane (it changes, masculine) vs mishtana | 2: t4.b3, t5.c2 | אבל כדור הארץ מתקדם סביב השמש, והכיוון אֶל השמש מִשְׁתַּנֶּה כְּמַעֲלָה ביום. |
| מְתָאֵם | meta'em | homograph: meta'em (coordinates, verb) vs mit'am (correlation) | 1: t2.d3 | את העמדות והתדרים מְתָאֵם איגוד הַטֶּלֶקוֹמוּנִיקַצְיָה הבין-לאומי. |
| מְתַקֵּן | metaken | homograph: metaken (corrects) vs mitkan (a facility) | 1: t5.a7 | לכן הלוויין מְתַקֵּן את הַגּוֹבַהּ שוב ושוב. |
| מְתַקְּנִים | metaknim | homograph: metaken (corrects) vs mitkan (a facility) | 1: summary.f3 | אז למה מסלול לא נשאר כמו שתכננו אותו, ואיך מְתַקְּנִים אותו? |
| נָטוּי | natuy | technical term: natuy (inclined) | 1: t6.a5 | זה מסלול נָטוּי. |
| נָסוֹג | nasog | technical term: nasog (retrograde) | 1: t4.c3 | רק בנטייה גדולה מתשעים, במסלול נָסוֹג, הוא מסתובב מזרחה. |
| נַעֲלֶה | na'ale | homograph: na'ale (we will raise) vs na'ala (lofty) | 1: opening.b5 | נַעֲלֶה את לוויין הצילום גבוה, כדי שיראה יותר. |
| נִרְאֶה | nir'e | homograph: nir'e (looks, is seen) vs nir'a (was seen) | 8: t2.a5, t2.a6, t2.c2, t2.e2 ... | מהקרקע הוא נִרְאֶה תלוי במקום. |
| סְטַארְלִינְק | starlink | constellation name (Starlink) | 1: t6.d2 | סְטַארְלִינְק לבדה מפעילה יותר מאחד עשר אלף לוויינים: כִּשְׁנֵי שלישים מכל הלוויינים הפעילים. |
| סֶנְטִינֶל | sentinel | satellite name (Sentinel) | 4: t4.d1, t5.a6, t5.b6, t5.c5 | זה המסלול של סֶנְטִינֶל שתיים. |
| עוֹלֶה | ole | gender homograph: ole (rises, costs; masculine) vs ola | 2: t6.a3, t6.f5 | בפרק הבא נִרְאֶה מה מזיז אותו, ומה עוֹלֶה לשמור עליו. |
| עָלֶיהָ | aleha | homograph: aleha (about it) vs aliya (a rise) | 1: t1.a1 | הוא מתחיל במשימה, ובארבע שאלות עָלֶיהָ. |
| עֶמְדָּה | emda | homograph: emda (a position, slot) vs amda (she stood) | 1: t2.d2 | כל אחד מקבל נקודת שמיים: עֶמְדָּה מעל קו אורך מסוים, ותדרים לשדר בהם. |
| עִסְקָה | iska | homograph: iska (a deal) vs aska (she dealt) | 3: opening.b7, t1.e7, summary.d4 | כל מסלול הוא עִסְקָה. |
| עִקְבָה | ikva | homograph: ikva (ground track) vs Aqaba (the city) / akva (she followed) | 1: t5.a1 | הַאִם בדיוק על אותה עִקְבָה? |
| עִקְבוֹת | ikvot | plural (tracks); the bare word can be read ikvot / okvot | 2: t5.b2, t5.b4 | כי בעשרה ימים הלוויין מצייר מאה ארבעים ושלוש עִקְבוֹת. |
| פָּחוּס | pachus | rare word (flattened) | 1: t3.d2 | כדור הארץ פָּחוּס מעט בַּקְּטָבִים, וְהַפְּחִיסוּת מְסוֹבֶבֶת לאט כל אֶלִיפְּסָה בתוך המישור. |
| צַלַּחַת | tsalachat | homograph: tsalachat (a dish) vs tsalachta / hitslachta (you succeeded) | 1: opening.s1 | צַלַּחַת לוויין על הגג של השכנים מְכֻוֶּנֶת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה. |
| קוֹטְבִּי | kotbi | technical term: kotbi (polar); the bare word can be read kutbi | 6: t4.a3, t4.c5, t4.e2, t6.a2 ... | נתחיל באחד עשר לוויינים נמוכים, במישור קוֹטְבִּי אחד. |
| קוֹנְסְטֶלַצְיָה | konstelatsya | technical loanword (constellation) | 3: t6.b4, t6.e2, t6.f3 | כיסוי בכל רגע, קוֹנְסְטֶלַצְיָה. |
| קוֹנְסְטֶלַצְיוֹת | konstelatsyot | technical loanword (constellations) | 1: summary.d1 | מתאימים את הנטייה לאזור, ובונים קוֹנְסְטֶלַצְיוֹת: שלושה לוויינים בְּגִ׳יאוֹ, עשרות במסלול בינוני, אלפים במסלול נמוך. |
| קְיוּ-זֶד-אֶס-אֶס | kyu zed es es | QZSS spelled out letter by letter | 1: t3.e4 | גם קְיוּ-זֶד-אֶס-אֶס של יַפָּן מציירת שמונה כזה. |
| קָפוּא | kafu | homograph: kafu (frozen) vs kaf'u (they froze) | 2: t5.c4, t5.e4 | זה מסלול קָפוּא. |
| קְפוּאִים | kfu'im | homograph: kafu (frozen) vs kaf'u (they froze) | 1: t5.c4 | קְפוּאִים הצורה והכיוון של הָאֶלִיפְּסָה, ולכן הַגּוֹבַהּ מעל כל קו רוחב נשמר. |
| קֶפְּלֶר | kepler | name (Kepler) | 1: t3.a2 | החוק השני של קֶפְּלֶר: שטחים שווים בזמנים שווים. |
| רוֹאֶה | ro'e | gender homograph: ro'e (he sees) vs ro'a (she sees) | 9: opening.b2, opening.b5, opening.c2, opening.c2 ... | הוא קרוב, ולכן רוֹאֶה חד. |
| שֶׁגָּר | she-gar | homograph: she-gar (who lives) vs shager (launch!) | 1: t5.b4 | אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם. |
| שֶׁהָאַפּוֹגֵיאָה | she-ha-apoge'a | technical loanword (apogee) | 1: t3.b4 | כך בנוי מסלול מוֹלְנִיָה: מַטִּים את המסלול וּמְסוֹבְבִים את הָאֶלִיפְּסָה, עד שֶׁהָאַפּוֹגֵיאָה מעל הצפון. |
| שְׁהִיָּה | shehiya | dwell time (zman shehiya); must not sound like hash'haya (latency) | 2: t3.b3, t3.b3 | לזמן שלוויין נשאר מעל אזור אחד קוראים זמן שְׁהִיָּה. |
| שֶׁחוֹצָה | she-chotsa | gender homograph: chotsa (she crosses; the subject is an ellipse) vs chotse | 1: t1.e5 | אֶלִיפְּסָה שֶׁחוֹצָה את כל האזורים, פעמיים בכל הַקָּפָה. |
| שָׁלֵם | shalem | homograph: shalem (whole) vs shilem (paid) | 7: t1.d2, t5.a5, t5.a5, t5.e2 ... | מֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, מטוס נוסעים שָׁלֵם הוא פיקסל אחד. |
| שְׁלֵמָה | shlema | homograph: shlema (whole, feminine) vs Shlomo (the name) | 2: t3.e2, t4.b2 | מסתכלים מלמעלה על שנה שְׁלֵמָה. |
| שְׁלֵמוֹת | shlemot | homograph: shlemot (whole, plural) vs shlemut (perfection) | 1: t5.a4 | אחרי עשרה ימים הוא השלים מאה ארבעים ושלוש הַקָּפוֹת שְׁלֵמוֹת, וְהַהַקָּפָה הבאה נופלת בדיוק על הראשונה. |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | 5: t3.a1, t3.a4, t5.c2, t5.c3 ... | אבל אפשר לגרום לו להתעכב שָׁם. |
| שֶׁמִּשְׁתַּנֶּה | she-mishtane | gender homograph: mishtane (it changes, masculine) vs mishtana | 1: t3.e1 | אנטנה שעוקבת, מרחק שֶׁמִּשְׁתַּנֶּה כל הזמן, וארבעה מעברים ביממה בחגורות הקרינה. |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 6: t1.d5, t2.b5, t3.b1, t4.a3 ... | לכן יש שְׁנֵי שמות. |
| שֵׁנִי | sheni | homograph: sheni (second) vs shnei (two of) | 2: t6.b3, summary.b1 | צורך שֵׁנִי: לעמוד במקום. |
| תּוֹרְכֶם | torkhem | rare form: torkhem (your turn) | 1: summary.e3 | ועכשיו תּוֹרְכֶם: קחו משימה, וְהַצִּיעוּ לה מסלול. |
| תָּכוּף | takhuf | rare word: takhuf (frequent) | 2: t5.b5, t5.e3 | מחזור קצר: ביקור תָּכוּף ורשת דְּלִילָה. |

### Test text (101 sentences that together hold every vocalized form, about 5,562 characters, 4 to 5 minutes)

Send these sentences to the voice exactly as written (each is a sentence of the `say` text of the row named):

- `opening.a2` הלוויין שלה נמצא כמעט שלושים ושישה אלף קילומטר מעל קו המשווה, וְנִרְאֶה תלוי במקום.
- `opening.b3` והוא קובע גם כמה לוויינים צריך, וכמה כל זה יַעֲלֶה.
- `opening.b5` נַעֲלֶה את לוויין הצילום גבוה, כדי שיראה יותר.
- `opening.b6` עכשיו הוא חולף בדקות, וְהַצַּלַּחַת מאבדת אותו.
- `opening.b7` כל מסלול נותן משהו, ולוקח משהו אַחֵר.
- `opening.d3` בסוף הפרק תכתבו הַצָּעַת מסלול משלכם.
- `opening.d4` הכול נשען על מה שכבר למדתם: מהירות וזמן מחזור, אֶלִיפְּסָה, וְעִקְבַת קרקע.
- `opening.s1` צַלַּחַת לוויין על הגג של השכנים מְכֻוֶּנֶת לאותה נקודה בשמיים כבר עשר שנים, ואף אחד לא נוגע בה.
- `t1.a1` הוא מתחיל במשימה, ובארבע שאלות עָלֶיהָ.
- `t1.d1` כי לַגּוֹבַהּ יש מחיר, והמחיר הוא מרחק.
- `t1.d4` מֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי, אחרי מאה ותשע עשרה.
- `t1.d5` את הַהַשְׁהָיָה אי אפשר לקזז: מהירות האור היא גבול.
- `t1.e1` לפי הַפְּשָׁרָה הזאת מחלקים את הסרגל לארבע משפחות.
- `t1.e2` מסלול נמוך, לִיאוֹ: עד אלפיים קילומטר.
- `t1.e3` מסלול בינוני, מִיאוֹ: מעליו, ועד הַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי.
- `t1.e4` מסלול גֵּאוֹסְטַצְיוֹנָרִי, גִ׳יאוֹ: לא אזור, אלא מעגל אחד מעל קו המשווה.
- `t1.e5` אֶלִיפְּסָה שֶׁחוֹצָה את כל האזורים, פעמיים בכל הַקָּפָה.
- `t1.e5` ומסלול אֶלִיפְּטִי גבוה, הִיאוֹ: מוגדר לפי צורה, לא לפי גּוֹבַהּ.
- `t1.e7` הַגּוֹבַהּ הוא עִסְקָה.
- `t1.e7` למטה: פירוט, אות חזק וְהַשְׁהָיָה קצרה.
- `t1.e9` שלוש משפחות לפי גּוֹבַהּ: נמוך, בינוני וְגֵאוֹסְטַצְיוֹנָרִי.
- `t2.a1` מסתכלים על כדור הארץ מעל הַקּוֹטֶב הצפוני.
- `t2.a3` מַעֲלִים אותו.
- `t2.a3` הַהַקָּפָה מתארכת, והוא מקדים פחות ופחות.
- `t2.b2` מוסיפים נטייה, והנקודה נפתחת לַסִּפְרָה שמונה: הלוויין עובר מעל ישראל רק לרגע, יורד אֶל מֵעֵבֶר לקו המשווה, וחוזר.
- `t2.b4` גם הצורה חשובה: במסלול אֶלִיפְּטִי הלוויין מקדים ליד הַפֶּרִיגֵיאָה ומפגר ליד הָאַפּוֹגֵיאָה, ומתנדנד מזרחה וּמַעֲרָבָה.
- `t2.c2` לכן הַצַּלָּחוֹת אצלנו פונות דרומה.
- `t2.c4` וּמֵעֵבֶר לקו רוחב שמונים ואחת, הוא מתחת לאופק.
- `t2.d2` כל אחד מקבל נקודת שמיים: עֶמְדָּה מעל קו אורך מסוים, ותדרים לשדר בהם.
- `t2.d3` את העמדות והתדרים מְתָאֵם איגוד הַטֶּלֶקוֹמוּנִיקַצְיָה הבין-לאומי.
- `t2.e3` גֵּאוֹסִינְכְרוֹנִי: זמן מחזור של יממה כוכבית.
- `t3.a2` החוק השני של קֶפְּלֶר: שטחים שווים בזמנים שווים.
- `t3.a4` מותחים את המעגל לְאֶלִיפְּסָה, בלי לשנות את זמן המחזור.
- `t3.b1` שְׁנֵי הַחֲצָאִים באותו אורך, אבל בחצי הרחוק הלוויין מְבַלֶּה כמעט תשע שעות מתוך שתים עשרה.
- `t3.b2` בָּאַפּוֹגֵיאָה הוא זוחל בקילומטר וחצי.
- `t3.b2` בַּפֶּרִיגֵיאָה, הנקודה הקרובה, הוא חולף בעשרה קילומטרים בשנייה.
- `t3.b3` לזמן שלוויין נשאר מעל אזור אחד קוראים זמן שְׁהִיָּה.
- `t3.b4` כך בנוי מסלול מוֹלְנִיָה: מַטִּים את המסלול וּמְסוֹבְבִים את הָאֶלִיפְּסָה, עד שֶׁהָאַפּוֹגֵיאָה מעל הצפון.
- `t3.c2` הלוויין חוֹצֶה את הדרום במהירות, מטפס צפונה, וכמעט נעצר מעל קו רוחב שישים ושלוש.
- `t3.c4` השימוש: תקשורת, שידורי טלוויזיה, וכיום צילום מזג האוויר באזור הָאַרְקְטִי.
- `t3.d2` כדור הארץ פָּחוּס מעט בַּקְּטָבִים, וְהַפְּחִיסוּת מְסוֹבֶבֶת לאט כל אֶלִיפְּסָה בתוך המישור.
- `t3.e1` אנטנה שעוקבת, מרחק שֶׁמִּשְׁתַּנֶּה כל הזמן, וארבעה מעברים ביממה בחגורות הקרינה.
- `t3.e2` בוחרים זמן מחזור של יממה כוכבית שְׁלֵמָה: מסלול טוּנְדְרָה.
- `t3.e2` וְאִם רוצים להתעכב מעל אזור אחד?
- `t3.e3` אותה נטייה קריטית, וְהָעִקְבָה היא שמונה לא סימטרי: כשש עשרה שעות ביממה הלוויין בַּלּוּלָאָה הצפונית.
- `t3.e4` גם קְיוּ-זֶד-אֶס-אֶס של יַפָּן מציירת שמונה כזה.
- `t3.e4` מִטּוֹקְיוֹ לוויין נִרְאֶה כמעט ישר מעל הראש, כשמונה שעות.
- `t3.f3` מסלול מוֹלְנִיָה: חצי יממה כוכבית, וְאַפּוֹגֵיאָה מעל הצפון.
- `t3.f4` טוּנְדְרָה וּקְיוּ-זֶד-אֶס-אֶס: אותו רעיון, עם זמן מחזור של יממה.
- `t3.f4` הנטייה הקריטית היא שישים ושלוש נקודה ארבע מעלות: רק בה הָאֶלִיפְּסָה לא מסתובבת, וְהָאַפּוֹגֵיאָה נשארת בצפון.
- `t4.a3` רק בתשעים מעלות היא מְכַסָּה הכול: זה מסלול קוֹטְבִּי, שעובר מעל שְׁנֵי הַקְּטָבִים.
- `t4.a4` בכל הַקָּפָה, כמאה דקות, כדור הארץ מסתובב עשרים וחמש מעלות, והלוויין מוֹצֵא מתחתיו רצועה חדשה, כאלפיים ושמונה מאות קילומטר מַעֲרָבָה.
- `t4.a5` המישור לא מסתובב עם כדור הארץ, ולכן המסלול הַקּוֹטְבִּי סורק את כולו.
- `t4.b2` המישור שומר על הכיוון שלו במרחב, כמו מחט של מַצְפֵּן.
- `t4.b3` אותה מַעֲלָה מהיממה הכוכבית.
- `t4.c2` מי מְסוֹבֵב אותו?
- `t4.c3` רק בנטייה גדולה מתשעים, במסלול נָסוֹג, הוא מסתובב מזרחה.
- `t4.c4` לכל גּוֹבַהּ יש נטייה אחת, ולכן בוחרים גּוֹבַהּ, והנטייה נקבעת מֵעַצְמָהּ.
- `t4.d2` זה מסלול דִּמְדּוּמִים: הקרקע חשוכה, אבל הלוויין באור כמעט כל הזמן.
- `t4.d3` לכן זה המסלול של לווייני מַכָּ״ם, שמאירים את הקרקע בעצמם וצורכים הרבה חשמל.
- `t4.d4` וְשִׂימוּ לב: הֶלְיוֹסִינְכְרוֹנִי אינו תמיד באור.
- `t4.d4` במסלול של עשר וחצי הלוויין נכנס לצל כדור הארץ בכל הַקָּפָה, ונשאר בו כִּשְׁלִישׁ ממנה.
- `t4.e3` מישור שקבוע במרחב מְשַׁנֶּה את הזווית שלו ביחס לשמש כְּמַעֲלָה ביום, ולכן השעה המקומית נודדת כארבע דקות ביום.
- `t4.e4` במסלול הֶלְיוֹסִינְכְרוֹנִי הַפְּחִיסוּת מְסוֹבֶבֶת את המישור מזרחה בְּמַעֲלָה ביום, והשעה נשארת קבועה.
- `t5.a1` הָעִקְבָה זזה מַעֲרָבָה מֵהַקָּפָה לְהַקָּפָה.
- `t5.a1` הַאִם בדיוק על אותה עִקְבָה?
- `t5.a4` אחרי עשרה ימים הוא השלים מאה ארבעים ושלוש הַקָּפוֹת שְׁלֵמוֹת, וְהַהַקָּפָה הבאה נופלת בדיוק על הראשונה.
- `t5.a5` לְמִסְפַּר הימים קוראים מחזור הַחֲזָרָה.
- `t5.a6` לווייני לַנְדְסַט נעולים על מאתיים שלושים ושלוש הַקָּפוֹת בשישה עשר ימים.
- `t5.a7` לכן הלוויין מְתַקֵּן את הַגּוֹבַהּ שוב ושוב.
- `t5.b3` רוחב הפס של המצלמה הוא מאתיים ותשעים קילומטר, מעט יותר מֵהַמִּרְוָח.
- `t5.b4` אותו פס מְכַסֶּה פחות מִשְּׁלִישׁ, ומי שֶׁגָּר בין הָעִקְבוֹת לא מצולם.
- `t5.b4` במחזור של שלושה ימים יש רק ארבעים ושלוש עִקְבוֹת, בְּמִרְוָח של יותר מתשע מאות קילומטר.
- `t5.b5` זו הָעִסְקָה: מחזור קצר נותן ביקור תָּכוּף ורשת דְּלִילָה.
- `t5.c2` לכן הלוויין חולף מעל אותו שדה פעם ליד הַפֶּרִיגֵיאָה ופעם ליד הָאַפּוֹגֵיאָה, וְהַגּוֹבַהּ שלו שָׁם מִשְׁתַּנֶּה.
- `t5.c3` הפתרון: אֶקְסְצֶנְטְרִיּוּת של כְּאַלְפִּית, וּפֶרִיגֵיאָה מעל הנקודה הצפונית ביותר.
- `t5.c4` זה מסלול קָפוּא.
- `t5.c4` קְפוּאִים הצורה והכיוון של הָאֶלִיפְּסָה, ולכן הַגּוֹבַהּ מעל כל קו רוחב נשמר.
- `t5.c5` זו תעודת הזהות של סֶנְטִינֶל שתיים: הֶלְיוֹסִינְכְרוֹנִי, נעול וְקָפוּא.
- `t5.e2` במסלול נעול: מִסְפָּר שָׁלֵם של הַקָּפוֹת בְּמִסְפָּר שָׁלֵם של ימים, וְהָעִקְבָה חוזרת על עצמה.
- `t5.e3` הַמִּרְוָח בין הָעִקְבוֹת הוא היקף כדור הארץ חֶלְקֵי מִסְפַּר הַהַקָּפוֹת.
- `t6.a2` במסלול כמעט קוֹטְבִּי יש לו מעל האתר שלוש חֲלִיפוֹת ביממה.
- `t6.a3` מקטינים את הנטייה לארבעים וחמש מעלות, וּמִסְפַּר הַחֲלִיפוֹת עוֹלֶה ליותר מִשֵּׁשׁ: כִּפְלַיִים, מאותו לוויין ובאותו גּוֹבַהּ.
- `t6.a4` כשהקצה הזה מעט מִצָּפוֹן לאתר, האתר מרוויח.
- `t6.a5` זה מסלול נָטוּי.
- `t6.c3` שישה מישורים של אחד עשר סוגרים הכול: שישים ושישה לוויינים, רשת הטלפונים אִירִידְיוּם.
- `t6.d2` סְטַארְלִינְק לבדה מפעילה יותר מאחד עשר אלף לוויינים: כִּשְׁנֵי שלישים מכל הלוויינים הפעילים.
- `t6.d3` הַשְׁהָיָה קצרה ואות חזק.
- `t6.e2` כיסוי בכל רגע, קוֹנְסְטֶלַצְיָה.
- `summary.a3` מִגּוֹבַהּ ארבע מאות ועשרים קילומטר רואים שלושה אחוזים מכדור הארץ, וּמֵהַגּוֹבַהּ הַגֵּאוֹסְטַצְיוֹנָרִי ארבעים ושניים.
- `summary.a4` לוויין נמוך רוֹאֶה חד יותר, מקבל אות חזק יותר, וְעוֹנֶה מהר יותר.
- `summary.b1` צורך שֵׁנִי: לעמוד במקום.
- `summary.b4` צריך שלושה לוויינים בזה אַחַר זה, ואנטנות שעוקבות אחריהם.
- `summary.d1` מתאימים את הנטייה לאזור, ובונים קוֹנְסְטֶלַצְיוֹת: שלושה לוויינים בְּגִ׳יאוֹ, עשרות במסלול בינוני, אלפים במסלול נמוך.
- `summary.d2` זה המחיר של הַקִּרְבָה לקרקע.
- `summary.e2` לכל מילה בה יש צורך: גּוֹבַהּ נמוך בשביל פירוט, הֶלְיוֹסִינְכְרוֹנִי בשביל אור קבוע, ומחזור חֲזָרָה בשביל אותה זווית.
- `summary.e3` ועכשיו תּוֹרְכֶם: קחו משימה, וְהַצִּיעוּ לה מסלול.
- `summary.e3` וְאַל תשכחו לומר על מה ויתרתם.
- `summary.f2` אבל שאריות הָאַטְמוֹסְפֵרָה, המשיכה של השמש ושל הירח, וְהַפְּחִיסוּת של כדור הארץ מזיזות אותו כל הזמן.
- `summary.f3` זה הפרק הבא: הפרעות מסלול וְתִמְרוֹנִים.
- `summary.f3` אז למה מסלול לא נשאר כמו שתכננו אותו, ואיך מְתַקְּנִים אותו?

### Words left without niqqud on purpose

`קו המשווה`, `נטייה`, `יממה כוכבית`, `מסלול`, `לוויין`, `בגובה`, `למעלה`, `השני`, `ומשלם` and the number words have one
common reading and are written without marks, as in the scripts of chapters 1 and 3. They were not heard in a
recording here, so listen for them in the test recording. Three words of the chapter's text are avoided in the narration
because no spelling makes them safe: `מוארכת` (the narration says `ארוכה וצרה`), `המרבי` (`הצפוני ביותר`) and `מוסט`
(`בזווית של 90°`).

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script until the takes exist. Expect these, and add the ones that appear:

- Acronyms said as words or letters, which the check may write in Latin letters: `ליאו` → LEO, `מיאו` → MEO,
  `ג׳יאו` → GEO, `היאו` → HEO, `ג׳י פי אס` → GPS, `קיו-זד-אס-אס` → QZSS.
- Names: `סנטינל שתיים` → Sentinel-2, `לנדסט` → Landsat, `סטארלינק` → Starlink, `אירידיום` → Iridium.
- Numbers said in words and written in digits (`שלושים וחמישה אלף שבע מאות שמונים ושישה` → 35,786; `עשר וחצי` → 10:30).
- Spelling variants: `שהייה` / `שהיה`, `מרווח` / `מרוח`, `מכוונת` / `מכונת`, `כפליים` / `כפלים` (the vocalized form
  strips to the shorter spelling). None of these is used as a cue word.

## Doubts and choices for the user

1. **Plural of עקבה.** Decided 2026-12-09: `עִקְבוֹת` (ikvot), the plural of `עִקְבָה` (ikva), as the chapter 3 scripts read the singular.
2. **Acronyms.** LEO, MEO, GEO and HEO are said as words (li-o, mi-o, ji-o, hi-o), GPS letter by letter in English
   (ji pi es), QZSS letter by letter with "zed". If the course says them differently, only `say` changes.
3. **Length.** The estimates are 3:15 to 3:45, a little over the 2:45 to 3:30 aimed at, because the estimator is
   slower than the chapter 1 voice was (about 9 % in the two videos checked, which gives about 2:58 to 3:24 here).
   Every script is inside 2,000 to 2,600 characters. If a video must be shorter,
   the rows to cut first are marked by content: t1 c5 (the Moon), t2 a8 (the four minutes), t3 c4 (uses), t4 a2 (30°),
   t5 a6 (Landsat), t6 d3 (what thousands buy).
4. **Takes.** Four to six takes per video, each a run of consecutive rows inside one section; a few are 46 to 48 s
   (opening B and C, t2 B, t4 E, t5 E).
5. **Short title cards.** The names of topics 2, 4 and 6 are too long for the title size, so their cards use a short
   form (`גאוסינכרוני וגאוסטציונרי`, `קוטבי והליוסינכרוני`, `קונסטלציות ובחירת מסלול`). The full names stay in the
   narration's first row only where they fit ("the second topic", "the fourth topic").
6. **Numbers rounded in speech.** "Almost 36,000 km" (35,786), "almost 40,000 km" (the Molniya apogee, about 39,700),
   "more than 900 km" (932) and "about 30 %" are said; the exact numbers are on screen.
7. **Facts that rest on the chapter only.** That QZSS's inclination is about 43° and that the Sentinel-2 orbit is
   "frozen" are the chapter's statements; the primary pages checked do not say so in these words. The narration does
   not give the Arktika-M imaging interval and does not say that the QZSS figure 8 reaches Australia.
8. **The count of geostationary satellites** ("about 580", t2 d2) is the "synchronous" category of McDowell's list
   (577 on 2026 Nov 27), slightly wider than the belt itself.
9. **The chapter's data file** (`data/00-meta.json`) still says `video_language.narration: "en"`, and `videos.json`
   points every chapter 4 poster at `s1`/0.9. Neither file was changed here; `POSTER_ROW` in each docs module gives the
   intended poster.
10. **Form of address.** The chapter text speaks to one reader (masculine singular); the videos speak in the plural
    (נניח, ניקח, קחו), as the chapter 1 videos do.
11. **Chapter 5 is mentioned twice,** in one line at the end of t6 and as the full bridge question at the end of the
    summary.


## English version

Added 2026-12-09. This section replaces the words "Hebrew only" at the top of this file: the English narration is
recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions), and the Hebrew narration is recorded
later on the same pictures. Every narrated row of the eight modules has an `en` text next to `he`, and `cues.en` holds
the same number of cue words as `cues.he`, in the same order: cue k is the same picture change in both languages.
`TAKES["en"]` groups the rows exactly as `TAKES["he"]`, and `STT_SAME["en"]` is empty until the takes exist. Nothing in
the Hebrew (text, `say`, cues, `hold`, `dur`, `MARKED`) was changed. `spoken(rid, lang)` in the eight modules now
returns the `en` text for English (it used to accept Hebrew only). The estimates are in `videos/<id>/timeline.en.json`,
beside `timeline.he.json` (rebuilt by the same run; only `t5/timeline.he.json` changed, in the niqqud of two words that
the module already had, with no change in timing).

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English estimate | Hebrew estimate | Ratio | English takes (s) |
|---|---|---|---|---|---|
| `ch04_opening` | 503 | 3:52 | 3:17 | 1.18 | A1 34, A2 33, B 52, C 61, D 50 |
| `ch04_t1` | 522 | 4:00 | 3:36 | 1.11 | A 28, B 37, C 46, D 47, E1 36, E2 43 |
| `ch04_t2` | 554 | 4:13 | 3:44 | 1.13 | A1 45, A2 33, B 54, C 43, D 26, E 49 |
| `ch04_t3` | 552 | 4:13 | 3:37 | 1.16 | A 44, B 48, C 34, D 35, E 35, F 52 |
| `ch04_t4` | 577 | 4:20 | 3:43 | 1.17 | A1 36, A2 24, B 40, C 50, D 48, E 59 |
| `ch04_t5` | 554 | 4:10 | 3:33 | 1.17 | A1 46, A2 33, B1 27, B2 33, C 53, E 56 |
| `ch04_t6` | 576 | 4:22 | 3:41 | 1.18 | A 54, B 47, C 47, D 29, E 34, F 46 |
| `ch04_summary` | 504 | 3:50 | 3:15 | 1.18 | A 43, B 43, C 44, D 35, E 32, F 29 |

No row and no fact was dropped. The English is 1.27 to 1.37 times the Hebrew in words, as in chapters 1 and 2: numbers
are written out ("thirty-five thousand seven hundred eighty-six kilometers"), and questions need "how do you". The
estimator reads English at 0.414 s a word; if the recorded voice is faster, as it was in chapter 1, the videos come out
shorter. The longest English takes are opening C (61 s), t4 E (59 s) and t5 E (56 s).

### Titles and fixed phrases

| Hebrew | English |
|---|---|
| פתיחת הפרק: איך בוחרים מסלול למשימה? | Chapter opening: how do you choose an orbit for a mission? |
| סיכום נושא 1: דרישות משימה והמחיר של הגובה | Topic 1 summary: mission requirements and the price of altitude |
| סיכום נושא 2: גאוסינכרוני וגאוסטציונרי | Topic 2 summary: geosynchronous and geostationary |
| סיכום נושא 3: מסלולים אליפטיים גבוהים | Topic 3 summary: highly elliptical orbits |
| סיכום נושא 4: קוטבי והליוסינכרוני | Topic 4 summary: polar and sun-synchronous |
| סיכום נושא 5: מסלול נעול ומסלול קפוא | Topic 5 summary: repeat ground track and frozen orbits |
| סיכום נושא 6: מסלול נטוי, קונסטלציות ובחירת מסלול | Topic 6 summary: inclined orbits, constellations and choosing an orbit |
| סיכום הפרק: כל מסלול הוא עסקה | Chapter summary: every orbit is a deal |
| סיכום קצר של הנושא ה... | A short summary of the first (second, ...) topic: |
| שלושה דברים לקחת מהנושא. | Three things to take away from this topic. |
| זה הנושא הבא. / בנושא הבא ... | That's the next topic. / In the next topic, ... |
| כל מסלול הוא עסקה. | Every orbit is a deal. |
| צורך ראשון (שני, ...): ... / המחיר: ... | First (second, ...) need: to ... / The price: ... |
| 786 ק״מ, הליוסינכרוני, 10:30, מחזור (חזרה) של 10 ימים | seven hundred eighty-six kilometers, sun-synchronous, ten thirty, a (repeat) cycle of ten days |

The six questions (opening c4 to c9; each is also the first row of its topic video, word for word):

| # | Hebrew | English |
|---|---|---|
| 1 | מה קונים בגובה, ומה משלמים עליו? | What does altitude buy, and what does it cost? |
| 2 | איך גורמים ללוויין לעמוד במקום בשמיים? | How do you make a satellite stand still in the sky? |
| 3 | איך משרתים את הצפון הרחוק? | How do you serve the far north? |
| 4 | איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור? | How do you see the whole Earth up close, and always in the same light? |
| 5 | איך חוזרים בדיוק לאותה נקודה? | How do you return to exactly the same point? (t5 s1 adds "at the same angle and altitude", as the Hebrew does) |
| 6 | ומה עושים כשלוויין אחד לא מספיק? | What do you do when one satellite isn't enough? |

### Key terms, as the narration says them

On-screen English labels should use the same words.

| Hebrew | English in the narration | Note |
|---|---|---|
| משימה, דרישות המשימה | mission, mission requirements | |
| גובה | altitude | chapters 1 to 3 said "height"; this chapter classifies orbits by altitude, the field's word, as chapter 5 does. למעלה / למטה: "up high" / "down low" |
| הגובה הגאוסטציונרי | geostationary altitude | without "the" |
| הקפה | lap | as in chapters 1 to 3 |
| זמן מחזור | period | |
| יממה כוכבית | sidereal day | "one turn relative to the stars" |
| סרגל, בקנה מידה | ruler, to scale | |
| רצועה דקה (the LEO region) | a thin shell | t1 b2 |
| שטח כיסוי | footprint | "the area that sees the satellite above the horizon"; as in chapter 3 |
| כיסוי | coverage | |
| קו הראייה, משיק | the sight line, tangent | |
| פירוט, פרטים | detail, details | "detail ten times coarser" |
| אות חזק / חלש | strong / weak signal | |
| השהיה | delay | the chapter's glossary gives "Latency"; the narration says "delay", the plainer word |
| לקזז | offset | |
| פשרה | trade-off | |
| עסקה | deal | קונים / משלמים: "buy" / "cost"; מחיר: "price"; ויתרו: "gave up" |
| ארבע משפחות | four families | |
| מסלול נמוך, LEO | Low Earth orbit, LEO | the full name and the acronym only in t1 e2; elsewhere "low orbit" |
| מסלול בינוני, MEO | Medium Earth orbit, MEO | only in t1 e3; elsewhere "medium orbit" |
| מסלול גאוסטציונרי, GEO | geostationary orbit, GEO | the acronym only in t1 e4; where the Hebrew says ב-GEO (t6 d1, summary d1) the English says "in geostationary orbit" |
| מסלול אליפטי גבוה, HEO | highly elliptical orbit, HEO | the acronym only in t1 e5 |
| אזור, טווח | zone, range | |
| לעמוד במקום; נראה תלוי במקום | stand still; seems to hang in place (hang still) | |
| מקדים, מפגר, עוקף | pulls ahead, falls behind, overtakes | |
| גאוסינכרוני, גאוסטציונרי | geosynchronous, geostationary | |
| נטייה | inclination | "zero inclination" |
| הספרה 8 | figure eight | "the eight" in t2 b6 |
| מישור המסלול, המישור | the orbital plane, the plane | |
| קו רוחב, קו אורך | latitude, longitude | "latitude sixty", "above one longitude" |
| זווית מעל האופק | angle above the horizon | |
| צלחת | dish | |
| כיפות סביב הקטבים | caps around the poles | |
| חגורת GEO | the geostationary belt | |
| נקודת שמיים; עמדות | orbital slot; slots | "a position above one longitude, and frequencies to transmit on" |
| איגוד הטלקומוניקציה הבין-לאומי | the International Telecommunication Union | |
| להתעכב | linger | |
| שטחים שווים בזמנים שווים | equal areas in equal times | Kepler's second law, as in chapter 2 |
| נקודות (every half hour) | dots | "the far half", "the near one" |
| פריגיאה, אפוגיאה | perigee, apogee | |
| זמן שהייה | dwell time | |
| מסלול מולניה, מסלול טונדרה | Molniya orbit, Tundra orbit | |
| הנטייה הקריטית | the critical inclination | |
| פחוס, הפחיסות | flattened, the flattening (the Earth's flattening) | as in chapters 1 and 2; chapter 5 names it "oblateness" |
| מסובבת את האליפסה / את המישור | turns the ellipse within its plane / turns the plane | |
| חגורות הקרינה, מעברים | the radiation belts, crossings | |
| אנטנה שעוקבת | a tracking antenna | |
| הלולאה הצפונית | the northern loop | |
| רצועה (of latitudes, t4 a3) | band | |
| רצועה (on the ground, t4 a4; of coverage, t6 c2) | strip | |
| מסלול קוטבי, כמעט קוטבי | polar orbit; near-polar orbit, "almost polar" | |
| סורק | scans | |
| שעה מקומית | local time | also where the Hebrew says only שעה for the pass time (t4 c5, e4, e5); "the hour" for the chosen hour (t4 d1, e4) |
| נודדת | drifts | |
| מסלול הליוסינכרוני | sun-synchronous orbit | |
| מזרחה, מערבה | eastward (east), west | |
| מסלול נסוג | retrograde orbit | |
| מסלול דמדומים | dawn-dusk orbit | "the line between day and night" |
| לווייני מכ״ם | radar satellites | |
| צל כדור הארץ | the Earth's shadow | |
| עקבה, עקבת קרקע | ground track | also just "track" (the track, the tracks) where the row is already about it |
| מסלול נעול | repeat ground track orbit | the field's term. The lock stays in the verbs: "lock the ground track", "locked to", "the lock is delicate", "breaks the lock" |
| מחזור החזרה | repeat cycle | "cycle" where the Hebrew says מחזור |
| המרווח בין העקבות | track spacing, "the spacing" | |
| רוחב הפס, פס | swath | |
| חורים, רווחים | gaps | |
| רשת דלילה / צפופה | sparse / dense grid | |
| ביקור תכוף / נדיר | frequent / rare visits | |
| זמן הביקור החוזר | revisit time | |
| אקסצנטריות | eccentricity | "about one thousandth" |
| מסלול קפוא | frozen orbit | "the ellipse's shape and orientation" for הצורה והכיוון |
| תעודת זהות | identity card | as in chapter 2 |
| מסלול נטוי | inclined orbit | |
| חליפה, חליפות | pass, passes | as in chapter 3 |
| אתר | site | |
| נדנדה בקצה התנופה | a swing at the top of its arc | |
| קונסטלציה | constellation | "a group of satellites working as one system" |
| מישורים | planes | |
| טלפון לווייני | satellite phone | |
| עשרות, אלפים | dozens, thousands | |
| סולם של צרכים, שלב | a ladder of needs, rung | |
| הפרעות מסלול ותמרונים | orbital perturbations and maneuvers | the name of chapter 5 |
| תחנת החלל | the space station | |
| Sentinel-2, Landsat, Starlink, Iridium, GPS, QZSS | Sentinel two, Landsat, Starlink, Iridium, GPS, QZSS | "Sentinel two" is written so in `en`, so that the voice reads the digit; GPS and QZSS are read letter by letter |

Numbers are written as they are said, the same numbers as in the Hebrew: "almost thirty-six thousand kilometers",
"three point zero seven kilometers per second", "twenty-three hours and fifty-six minutes", "sixty-three point four
degrees", "ten thirty", "twenty twenty-six", "about two thousand eight hundred kilometers".

### Rows where the English needed a different emphasis

Where a cue word is named here, the picture change is the same one as in the Hebrew; only the word it rides on moved.

- **opening c4.** The cue is on "what", the first word of the first question (the Hebrew cue is on קונים, its second word).
- **opening d3.** "The chapter ends with an orbit proposal of your own": the cue word "proposal" is not the last word,
  so the proposal card has the same time on screen as in Hebrew.
- **t1 d2.** The second cue is on "one" ("is one pixel"), a word before "pixel", for the same reason.
- **t1 e2 to e5.** Each family is named in full before its acronym ("Low Earth orbit, LEO"); the Hebrew says the short
  Hebrew name and the acronym.
- **t2 c2.** "That's why dishes here face south" for אצלנו.
- **t3 d3.** "... after a year and a half, and after three years, the south": the order follows the Hebrew so that the
  cue word "three" leaves time for the apogee to arrive.
- **t3 e1.** The second cue is on "ever-changing" (the Hebrew cue is on מרחק; "distance" comes a word later).
- **t4 a2.** "Over Israel, it never passes": Israel comes first, as in the Hebrew, so the cue is early.
- **t4 d2.** "At six in the morning or evening" for 6:00 and 18:00.
- **t4 d4.** "Sun-synchronous doesn't mean always in sunlight" for הליוסינכרוני אינו תמיד באור.
- **t5 a5, c5, e2.** מסלול נעול is "a repeat ground track orbit"; in the identity card (c5) the three words are
  "sun-synchronous, repeat ground track, and frozen", with the cue on "repeat".
- **t5 b6.** "The twin Sentinel two satellites" for שני לווייני Sentinel-2 (the cue is on "twin").
- **t6 c3.** The first cue is on "add" ("add planes"; the Hebrew cue is on מישורים), so that it does not fall on the
  word just before "Six".
- **t6 c4.** The last cue is on "This" ("This is GPS"), as the Hebrew cue is on מערכת, before the name.
- **t6 d1 and summary d1.** "Three satellites in geostationary orbit" for ב-GEO.
- **summary f2.** Ends with "all the time" (כל הזמן), which also leaves room after the last cue.

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers in digits and symbols: 35,786; 20,200; 3.07; 63.4; 10:30; 2026; 42%; "km".
- "Sentinel two" → Sentinel-2.
- Hyphens: "sun-synchronous" / "sun synchronous", "dawn-dusk", "near-polar", "three-day", "ever-changing", and the
  compound numbers ("thirty-six", "ninety-eight"). Several of these are cue words, so add the pairs the check reports.
- Acronyms and names: LEO, MEO, GEO, HEO (may be heard as words), QZSS, GPS, TV, Molniya, Tundra, Iridium, Landsat.

### Doubts for the English

1. **How the voice reads LEO, MEO, GEO and HEO** (t1 e2 to e5, the only rows that say them). They are written as
   acronyms; if the voice spells them out or says them oddly, respell them in `en` only (the cue words do not include them).
2. **"Delay" or "latency".** The glossary's English name for השהיה is "Latency"; the narration says "delay". An
   on-screen label can say either, but one of them everywhere.
3. **"Repeat ground track orbit".** It is the standard name, but long; a label that says "locked orbit" would not match
   the narration.
4. **"Altitude" here, "height" in chapters 1 to 3.** Chosen on purpose (see the table); chapter 5 also says "altitude".
5. **Length.** The English estimates are 3:50 to 4:22, 11 to 18 % over the Hebrew ones. Nothing was cut to fit.
6. **QZSS** is read "Q, Z (zee), S, S" by a US voice; the Hebrew plan says "zed".

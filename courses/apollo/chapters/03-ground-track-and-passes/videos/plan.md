# Chapter 3 videos: storyboard for the producer

Chapter 3 of the Apollo course, "המסלול ביחס לקרקע: עקבת קרקע, כיסוי וחליפות". Seven narrated videos, Hebrew only: an opening, one summary for each of the five topics, and a chapter summary. Written on 2026-12-09.

Status: the narration and this plan are written. Nothing is recorded (the user is choosing the voice) and nothing is drawn. Durations are estimates.

Where things are:

- Narration, one row per change on screen: `tools/video/ch03_<id>_script.py` (`ROWS`, `TAKES`, `MARKED`). The caption is `he`; the text for the voice is `say` (numbers in words, niqqud on the words listed in section 6).
- Facts and scene notes for the script document: `tools/video/docs/ch03_<id>.py` (`SCENES`, `FACTS`, `POSTER_ROW`).
- Estimated timelines: `videos/<id>/timeline.he.json` (from `build_timeline.py --estimate`; the real ones replace them after the recording).
- This file: the visual language, the shared kit, a storyboard row by row, the pronunciation list and the open questions.

## 1. The seven videos

| Video | Slot | Rows (narrated) | `say` characters | Estimate | Likely real length | Takes | Poster row | Vocalized entries |
|---|---|---|---|---|---|---|---|---|
| Opening | `opening` | 35 (29) | 2,043 | 3:26 | about 2:59 | 6 | `b7` at 0.9 | 10 |
| Topic 1 summary | `t1` | 35 (29) | 2,431 | 3:54 | about 3:23 | 6 | `c3` at 0.95 | 42 |
| Topic 2 summary | `t2` | 33 (28) | 2,549 | 4:03 | about 3:31 | 6 | `a6` at 0.95 | 48 |
| Topic 3 summary | `t3` | 33 (27) | 2,592 | 4:05 | about 3:33 | 6 | `a4` at 0.95 | 27 |
| Topic 4 summary | `t4` | 32 (26) | 2,594 | 4:05 | about 3:33 | 6 | `d4` at 0.95 | 65 |
| Topic 5 summary | `t5` | 33 (27) | 2,588 | 4:01 | about 3:30 | 6 | `c3` at 0.95 | 35 |
| Chapter summary | `summary` | 30 (22) | 2,155 | 3:28 | about 3:01 | 5 | `f2` at 0.95 | 27 |
| All | | 231 | 16,952 | 27:02 | about 23:31 | | | 254 |

"Likely real length" is the estimate less 13 percent: the Hebrew takes of chapter 1 came out 12 to 15 percent shorter than their estimates (for example the chapter 1 opening: 3:36 estimated, 3:04 recorded). Character counts are of `say` without niqqud.

The poster rows above are the ones in the docs modules (`POSTER_ROW`). `tools/video/videos.json` still has `{"row": "s1", "frac": 0.9}` for every chapter 3 video; it has to be updated when the scenes exist (see Doubts).

## 2. The visual language of the chapter

The chapter figures already have a colour code, and the text of the chapter names the colours ("הקשת הירוקה", "הכיפה הצהובה", "הקשת הסגולה"). The videos keep it. Token names are those of `core.js` (`C`).

| What | Token | How |
|---|---|---|
| The satellite that is followed; the sub-satellite point | `C.you` | `sat()` (gold dot with halo); `saticon()` in close-ups; the sub-satellite point is a gold dot (r = 5) with a thin ring |
| The orbit ring in space | `C.you` | 2 px, the far side at 35% alpha |
| Ground track | `C.b` | 3 px; earlier laps at 45% to 70% alpha; the track of another day at 45% |
| Nadir arrow; latitude construction lines | `C.a` | arrow 3 px; also the land and the grid of map and globe, at low alpha (as `ApolloCh3.map`) |
| Zenith arrow, observer, ground station, the station's communication range, the pass | `C.c` | range: rim 2 px and fill at 14% alpha; pass: thick arc or chord, tick on a strip |
| Line of view off the nadir, lines of sight to the horizon, the elevation angle | `C.b` | thin lines; arc with `angleArc` |
| Footprint of the satellite (the dome) | `C.you` | fill at 22% alpha, rim 2 px |
| Horizon circle of a station, the unusable band near the horizon, silence, "no" | `C.d` | dashed rim; band or hatch at 25% alpha; `crossMark` |
| Imaging run; packets of pictures | `C.b` | thick arc; in topic 4 orange is used for nothing else |
| Packets of commands | `C.a` | small rounded squares moving along the line of sight |
| Earth's shadow, satellite night, dark period, night on a map | `C.e` | band or fill at 25% alpha; arc 4 px |
| Satellite day, peak light period | `C.b` | arc 4 px; light period: `C.b` at 35% alpha (as `kindColor` in topic-05.js) |
| Sun, rays of sunlight | `C.star`, `C.starHot` | glow at the left edge; thin parallel rays |
| Slant range | `C.text` | dashed line with `dim()` |
| Equator, reference latitudes, axes | `C.ink2`, `C.muted` | 1 px |
| Cities | `C.text` | dot (r = 4) and an `F.SMALL` label on the side away from the action |
| Titles, kickers, takeaways | as chapter 1 | `topicTitle`, `takeaways`, `nextUp` of `ch01_kit.js` |

Pictures that return through the chapter, each always drawn the same way:

- **World map**: equirectangular, the whole world in a 2:1 rectangle, the schematic coastline of the course. East is to the right. Never mirrored.
- **Globe**: orthographic, the same coastline. With the map beside it: globe on the left, map on the right (the layout of `ApolloCh3.duo`).
- **Lap from the side**: the Earth and the orbit to scale, the station at the top of the Earth. Arcs of the ring are coloured (pass, silence, imaging run, day, night).
- **Sky of the observer**: a panorama (opening and summary) or a disc with the zenith in the centre and the horizon on the rim (topic 4).
- **24-hour strip**: a horizontal bar, hours from left to right, a tick for every pass. A stack of strips, one per day, becomes the 60-day plot of topic 5.
- **Step list** (opening and summary): five numbered rows in reading order.

## 3. The shared kit: `ch03_kit.js`

### 3.1 Page and load order

Each video is `tools/video/ch03_<id>.html` + `ch03_<id>.js`, built like the chapter 1 pages. The page loads, in this order:

1. `../../campus/assets/fonts/fonts.css`
2. `core.js`
3. `ch01_kit.js` (cards, readouts, `angleArc`, `formulaCard`, props)
4. `../../courses/apollo/chapters/03-ground-track-and-passes/sims/00-shared.js` (the chapter's own geometry, coastline, map and globe; it only defines `window.ApolloCh3` and registers no simulation)
5. `ch03_kit.js`
6. `ch03_<id>.js`

The pages are opened with `file://`, so the relative path to the chapter folder works, as it does for `courses/apollo/shared/00-land.js`. In the kit, alias the chapter library as `const G3 = window.ApolloCh3;`. Do not call it `K`: `core.js` already has a global `K` (the render scale) and a global `R` (the rows).

The timeline has `lang: "he"`, so `HE` is true: `X()`, `RX()` and `AL()` mirror reading-order layouts as in chapter 1. Strings can be written in Hebrew directly (no `DICT` entries are needed for a Hebrew-only video, except the three that `ch01_kit.js` already has for the cards).

### 3.2 Reuse as is

- `core.js`: timing (`S`, `E`, `at`, `cue`), easing (`lin`, `eo3`, `eio3`, `spring`, `pop`, `fade`, `fadeOut`, `window01`), `grp`, `popAt`, `dot`, `circle`, `line`, `partLine`, `arrow`, `text`, `measure`, `rrect`, `chip`, `pad`, `dim`, `card`, `kicker`, `checkMark`, `crossMark`, `earth`, `sat`, `saticon`, `person`, `stick`, `tangents` (the lines of sight to the horizon), `TAGS` (the tags "בקנה מידה" and "לא בקנה מידה"), `captions`, `makeVideo`.
- `ch01_kit.js`: `topicTitle`, `takeaways`, `itemText`, `nextUp`, `readout`, `numChip`, `angleArc`, `rightAngle`, `arrowP`, `fitLines`, `checkLine`, `formula` and `formulaCard`, `issTop` (opening, row a3), `smooth`, `polar`, and the constants `RE`, `H_ISS`, `R_GEO`.
- `ApolloCh3` (`sims/00-shared.js`), all usable from a video page because they take the canvas context and a colour table, and `core.js`'s `C` has the keys they read (`a`, `line`, `muted`, `you`):
  - geometry: `G3.period(h)`, `G3.sub(o, t)` (sub-satellite point of an orbit `{T, inc, lon0, rot, node}`), `G3.lam(h, el)`, `G3.elev(h, g)`, `G3.range(h, g)`, `G3.central(…)`, `G3.capPts(lat, lon, lam)`, `G3.scan(o, lat, lon, lam, tEnd, dt)` (all the passes over a station), `G3.nodeRate(h, inc)`, `G3.eclipse(h, beta)`, and the example satellites `G3.SATS` (`iss`, `s2`, `gps`, `geo`);
  - drawing: `G3.map(ctx, x, y, w, h, C, {plain: true})`, which returns `M` with `M.X`, `M.Y`, `M.track(pts, color, width, dash)`, `M.cap(lat, lon, lam, fill, stroke, lw, dash)` and `M.dot`; `G3.globe(ctx, cx, cy, R, C, {lat0, lon0})`, which returns `G` with `G.P(lat, lon, rho)` and `G.path(pts, color, width, {rho, dash, back})`; `G3.LAND` (Natural Earth 1:110m, public domain, the same data as `courses/apollo/shared/00-land.js`).
  - Pass `{plain: true}` to `G3.map` and draw the latitude labels in the kit: the simulation's own labels are 11 px, too small for video.

### 3.3 Borrow from the chapter simulations (copy into the kit)

These live inside the closures of the topic files, so they cannot be called from outside; copy the function and keep its name. The simulation named beside each one is the figure of the chapter that the video scene should look like.

| File | Function | What it gives | Simulation to match | Used in |
|---|---|---|---|---|
| `sims/topic-01.js` | `stillTrack(inc)` | the track on an Earth that does not turn: one closed circle | `t1-circle-wave`, `t1-inclination` (also `t1-nadir`, `t1-latlon` for sections A and B) | t1; summary a2, a3 |
| `sims/topic-02.js` | `trackPts(o, t0, t1, dt)` | points of the real track between two times | `t2-rotate`, `t2-shift`, `t2-day` | opening b4; t2; t4 D; summary |
| `sims/topic-03.js` | `capShare(lam)` | share of the Earth's surface inside a cap | `t3-horizon`, `t3-elevation`, `t3-mask`, `t3-map-circle` | t3 |
| `sims/topic-04.js` | `passTime(T, lam, delta)` | duration of a pass from the distance of the track | `t4-pass-time` | t4 b2, b4 |
| `sims/topic-04.js` | `offNadirReach(h, eta)` | ground distance reached at an off-nadir angle | `t4-rev-ring` (the imaging run) | t1 a6; t4 C |
| `sims/topic-04.js` | `skyDisc(…)`, `skyPass(…)` | the observer's sky as a disc, and the path of a pass on it | `t4-pass-map` | t4 B |
| `sims/topic-04.js` | (the strip of `t4-series`) | the 24-hour strip of passes | `t4-series` | opening b6; t4 D; summary C, E |
| `sims/topic-05.js` | `nightHalf(…)`, `hemiView(…)` | the dark half of the Earth; the Earth from above the pole | `t5-shadow`, `t5-twilight` | t5 A, C; summary d3 |
| `sims/topic-05.js` | `lightDays(inc)`, `seriesRows(…)`, `kindColor(C, kind)` | the passes of 60 days with their local hour, and the period of each series | `t5-periods` | t5 D; summary D |
| `sims/topic-05.js` | (the ellipse of `t5-beta`) | the orbit as the Sun sees it | `t5-beta` | t5 b4, b5 |

### 3.4 New helpers

Names are suggestions. Everything is drawn in the 1280 x 720 frame of `core.js`; the caption box takes y = 614 to 702, so pictures stay above y = 600.

| Helper | What it draws | Used in |
|---|---|---|
| `worldMap(x, y, w, h, opts)` | wraps `G3.map` (plain); optional latitude labels in `F.SMALL`; `opts.window = {lon0, lon1, lat0, lat1}` for a regional map; `opts.night = {sunLon}` shades the night half in `C.e` | all seven |
| `trackOn(M, o, t0, t1, p, col, w)` | the fraction p of a track between two times, so that a lap can be drawn progressively; `lapBadge(M, o, n)` puts a numbered badge at an equator crossing | opening, t2, t4, summary |
| `latBand(M, lat, col)`, `latLine(M, lat, label)` | the band between +lat and −lat, and a dashed latitude line with its label | t1 D; summary a3 |
| `cityDot(M or G, name)` | a city dot with a Hebrew label. Table: Tel Aviv 32.08 N 34.78 E; Rome 41.90 N 12.50 E; Madrid 40.42 N 3.70 W; Milan 45.46 N 9.19 E; London 51.51 N 0.13 W; Oslo 59.91 N 10.75 E; Cyprus (Nicosia) 35.17 N 33.36 E | t1, t2, t3 |
| `globe3(cx, cy, r, view)`, `ringOn(G, inc, node, rho)` | wraps `G3.globe`; the orbit ring in space, far side dimmed. Turning the Earth under a fixed ring = changing `view.lon0` while the ring keeps its screen position | opening, t1, t2, summary |
| `unroll(p, …)` | the globe opening into the flat map: every point of coast, grid and track moves from its globe position to its map position as p goes from 0 to 1 (the far side fades in). The costliest new piece; a cross-fade is the fallback | t1 c3 |
| `lapRing(cx, cy, R, r)`, `ringArc(a0, a1, col, w)`, `satAt(ang)` | one lap from the side, to scale, with coloured arcs | opening c2 to c4; t4 A, C; t5 A, B |
| `limbView(Rpx)` | the top of the Earth as a wide arc to scale (centre far below the frame); converts a ground distance in km and an altitude to a screen point | t3 A |
| `horizonScene(y)`, `skyline(seed)` | the observer's close-up: flat local horizon, `stick()` observer, optional hills and buildings, a pink band up to a given elevation | t3 B, C; summary c2 |
| `skyPanorama(t, opts)`, `skyPath(pass, p)` | the evening sky looking north-west with compass ticks; maps azimuth and elevation to the screen so that a pass through the zenith goes over the top of the frame and a low pass hugs the skyline | opening; summary s2 |
| `skyDome(cx, cy, r, maskDeg)`, `domePath(…)` | the sky disc of topic 4 (from `skyDisc`, `skyPass`), with Hebrew compass letters | t4 B |
| `lapBar(x, y, w, parts)` | a bar as long as one lap, split in coloured parts with minute labels | t4 a3; t5 a4 |
| `dayStrip(x, y, w, passes, opts)`, `brace(x0, x1, y, label)` | the 24-hour strip with ticks from `G3.scan`, hour marks 0, 6, 12, 18, 24 | opening, t4, summary |
| `plotFrame(…)`, `curve(pts, p, col)` | small plots: elevation against ground distance; range against time | t3 b3, b4; t4 b5 |
| `driftPlot(x, y, w, h, inc, p)`, `seriesRow(…)` | the 60-day plot of pass hours and the row of periods under it | t5 D; summary D |
| `sunGlow()`, `sunRays(…)`, `shadowBand(cx, cy, R)` | the Sun at the left edge, parallel rays, the cylinder of shadow | t5; summary d3 |
| `betaView(cx, cy, R, r, beta)` | the orbit seen from the Sun: an ellipse whose hidden part is the eclipse | t5 b4, b5 |
| `poleView(cx, cy, R, sunLeft)` | the Earth from above the north pole, day half and night half, an observer on the equator at a given local hour | t2 a8, b1; t5 C, d1 |
| Props | `dish(x, y, s, tilt)` ground-station antenna; `packet(x, y, col)`; `coneOfView(…)`; `cameraFrame(x, y)`; `targetMark(x, y)`; `turntable(cx, cy, r, ang)` and `pen(x, y)`; `clockChip(label, x, y)` and `clockFace(…)`; `battery(x, y, level)`; `thermo(x, y, level)`; `lamp(x, y, on, label)`; `memoryIcon(x, y, level)`; `signalBars(x, y, n)` | as the storyboards say |
| `stepList(t, items, starts, on)` | five numbered rows in reading order (like `takeaways`, smaller), each with a state: waiting, on, done | opening D; summary |
| `softwareWindow(x, y, w, h, title)`, `passTable(x, y, rows, p)` | a plain window and a table that prints row by row | summary f2, f3; opening e3 (blurred) |

## 4. Rules for every scene

- **Hebrew screen.** Every word on screen is in Hebrew. Two exceptions stay in Latin letters, as in the chapter: "GPS" and "Sentinel-2". Numbers and units are written as the chapter writes them (`2,252 ק״מ`, `51.6°`, `92.8 דקות`).
- **Mirroring.** Mirror what follows reading order: title and takeaway cards, readouts and cards beside a picture (they sit on the right, the reading side), two-panel comparisons (the first panel is on the right), step lists and chains of chips (the first is on the right), arrows that mean "leads to" (they point left). Do not mirror diagrams: map and globe (east to the right, so the westward shift is a move to the left), the sky panorama and the sky disc, the side views (Sun on the left, as in the chapter figures) and every time axis (time runs from left to right, as in the chapter plots).
- **Scale.** Show the tag "בקנה מידה" whenever the Earth and a low orbit are drawn together at their true ratio (topic 3 A, topic 4 A and C, topic 5 A), and "לא בקנה מידה" on the others (topic 1 A, the observer close-ups, the Sun and Earth sketch of topic 2). Use `TAGS`.
- **Cue words.** A word in [brackets] in the storyboards is a cue word of that row (`cue(id, k)`, in the order given). The change should land on the word, not before it. Cue words are written without niqqud.
- **One change per row.** If a row has no cue, its change starts with the row. Things that the narration has not named yet stay unlabelled.
- **Numbers on screen** are the rounded numbers of the narration. The docs modules give the unrounded values and how they were computed.
- **Places.** Only the civil places that the chapter itself uses: Tel Aviv, Cyprus, Rome, Madrid, Milan, London, Oslo. The stations at latitudes 68 and 78 are shown by latitude only. No other place names, no flags, no borders.
- **Cards.** Topic videos start with `topicTitle` (kicker "פרק 3 · נושא N · סיכום") and end with `takeaways` and `nextUp`, as in chapter 1. The takeaway lines on screen are short forms of the narration; they are in the storyboards.

## 5. Storyboards

For each row: the caption (what the viewer reads), the cue words, and what is drawn and what moves. Sections follow the comments in the script module. Positions are for the 1280 x 720 frame, as they appear on the Hebrew screen.

### 5.1 Opening: סרטון פתיחה: מתי הלוויין עובר מעליי?

Script: `tools/video/ch03_opening_script.py`. Poster: row `b7` at 0.9 (the evening sky with the trace of the first pass and the guiding question of the chapter).

Mood: evening, quiet. The sky panorama is the home picture of this video and returns in the summary video. Nothing here may use a term that the chapter has not defined yet: on screen the line on the map is not called a track.

Takes: A: s1 to a3; B: a4 to b3; C: b4 to b7; D: c1 to c5; E: d0 to d5; F: e1 to e5.

**S · A point of light crosses the evening sky**

Layout: Sky panorama over the whole frame (not mirrored): the viewer faces north-west. Horizon at y ≈ 520 with a plain skyline silhouette (C.bg2 on C.sky, no landmarks). Compass ticks under the horizon: דרום-מערב (x ≈ 130), מערב, צפון-מערב (x = 640), צפון, צפון-מזרח (x ≈ 1150). Dusk glow low on the left (west), stars fading in. The point of light is `sat()` in gold with a soft halo; its trace is a dashed C.you line at 40% alpha.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.2 s) | Black to sky. Skyline and first stars fade in. No text. |
| `s1` | ערב. השמיים כבר חשוכים, ומעל האופק מופיעה נקודת אור בהירה.<br>cues: ומעל | The sky darkens a little more. [ומעל] the gold point appears just above the horizon in the south-west (left). |
| `a1` | היא לא ממהרת ולא מאטה. היא עוברת על פני כל השמיים, בשקט, בתוך דקות ספורות.<br>cues: עוברת, בתוך | The point moves at a constant speed along a high arc. [עוברת] it is at the top of the frame, straight overhead; the dashed trace follows it. [בתוך] a small timer chip near the point counts "דקה 1 … דקה 5". |
| `a2` | ואז היא שוקעת בצד השני, ונעלמת.<br>cues: ונעלמת | It comes down to the north-east horizon (right) and [ונעלמת] fades out behind the skyline. The whole dashed arc stays. |
| `a3` | זו תחנת החלל. היא טסה בגובה של כ-420 ק״מ, במהירות של כ-27,600 קמ״ש.<br>cues: תחנת, כארבע, כעשרים | [תחנת] a card slides in on the reading side with `issTop()` and the label "תחנת החלל". [כארבע] readout "גובה ≈ 420 ק״מ". [כעשרים] readout "≈ 27,600 קמ״ש". The sky stays behind, dimmed to 40%. |
| `a4` | הקפה אחת סביב כל כדור הארץ נמשכת אצלה בערך שעה וחצי.<br>cues: שעה | Under the card: a small Earth (`earth()`, r = 60) with a ring (not to scale) and a gold dot that goes once around while a clock hand sweeps; [שעה] the clock stops and the chip reads "≈ שעה וחצי". |
| `a5` | כלומר, בעוד שעה וחצי היא אמורה לעבור כאן שוב, באותו מקום בשמיים. נכון?<br>cues: נכון | The card leaves. On the sky: the dashed arc, a ghost point at its start and the clock chip "+1:30". [נכון] a large question mark (C.star, DISP 120) pops beside the arc; hold 0.6 s. |

**B · It does not come back the same way**

Layout: Same sky. A clock chip on the reading side (top right): "+1:30", "+3:00", then spinning. From b4 on: the flat world map (x 140 to 1140, y 60 to 560; east to the right), then a small globe, then a 24-hour strip.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | The question mark fades. |
| `b1` | מחכים שעה וחצי, והיא אכן חוזרת. אבל הפעם נמוך, קרוב לאופק, רחוק בצפון-מערב.<br>cues: חוזרת, נמוך | Clock chip "+1:30". [חוזרת] the point appears on the horizon west of north-west. [נמוך] it draws a low arc that tops out at 11° (az 330°, right of the centre tick); the first arc stays dashed far above it. Small label on the arc: "11° מעל האופק". |
| `b2` | מחכים עוד שעה וחצי, והיא בקושי מציצה מעל האופק.<br>cues: בקושי | Clock chip "+3:00". [בקושי] a tiny arc that just clears the skyline near the "צפון" tick (1.5°), in C.you at 70%; it is gone in a moment. |
| `b3` | ואחר כך עוברות שעות עד שהיא שוב עוברת גבוה בשמיים.<br>cues: שעות | The clock chip spins: "+4:00 … +8:00" while the sky stays empty and the stars drift. [שעות] the spinning is at its fastest. At the end of the row a new high arc begins on the left. |
| `b4` | בכל הזמן הזה היא לא נעלמה. היא עוברת מעל מקומות אחרים: מעל אוקיינוס, מעל יבשת רחוקה, מעל הצד השני של העולם.<br>cues: אוקיינוס, יבשת, הצד | Cross-fade to the flat world map. A green pin (C.c) at 32° N, 35° E with the label "כאן". The gold dot runs along its path (use `G3.sub` with the station orbit; draw the path behind it in C.b at 60%). [אוקיינוס] the dot is over the Pacific. [יבשת] over South America. [הצד] on the far side of the map from the pin. Do not label the line. |
| `b5` | התחנה לא נעצרה, ולא שינתה כיוון. היא ממשיכה לחוג על אותו מסלול בדיוק, יותר מ-15 פעמים ביממה.<br>cues: אותו, יותר | The map shrinks to the left half; on the right a globe (r = 150) with the gold ring fixed and the Earth turning under it. [אותו] the ring pulses, label "אותו מסלול". [יותר] a lap counter runs from 1 to "15.5 הקפות ביממה". |
| `b6` | ובכל זאת, ממקום אחד על הקרקע רואים אותה רק כמה פעמים ביום, ובכל פעם לכל היותר כעשר דקות.<br>cues: רק, כעשר | Under the map: a 24-hour strip (`dayStrip`) for the pin, from `G3.scan` above the horizon. [רק] the few ticks turn green one by one (two groups). [כעשר] a brace over the widest tick: "עד כ-10 דקות". |
| `b7` | מתי הלוויין עובר מעליי, ולכמה זמן? זו השאלה של הפרק.<br>cues: ולכמה | Poster. Everything clears to the sky panorama with the dashed arcs of the three passes. The question in large type, centred (DISP 84, C.text): "מתי הלוויין עובר מעליי," and on [ולכמה] the second line "ולכמה זמן?". Kicker above: "פרק 3 · המסלול ביחס לקרקע". Hold 1.2 s. Poster frame at 0.9 of the row. |

**C · For an operator this is the whole job**

Layout: c1: two panels in reading order, the right one first. c2 to c5: the curved ground as a wide arc across the bottom (not to scale, tag "לא בקנה מידה"), the dish in the middle, the satellite on an arc above.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | The question shrinks to a small line at the top and stays as a tag until the end of section C. |
| `c1` | למי שמביט בשמיים בערב, זו סקרנות. למי שמפעיל לוויין, זו כל העבודה.<br>cues: סקרנות, שמפעיל | Two panels. Right: a `stick()` figure looking up at the sky with the point of light; [סקרנות] the label "סקרנות". Left: [שמפעיל] a figure beside a ground-station dish (`dish()`, C.c) and the label "עבודה". |
| `c2` | כל פקודה שנשלחת אל הלוויין, וכל תמונה שיורדת ממנו, עוברות בקו ראייה ישיר בינו לבין תחנת קרקע.<br>cues: פקודה, תמונה, בקו | The curved ground with the dish in the middle and the satellite on its arc above. [פקודה] a blue packet (C.a) climbs the line, label "פקודות". [תמונה] an orange packet (C.b) comes down, label "תמונות". [בקו] the line itself glows in C.c, label "קו ראייה ישיר". |
| `c3` | וקו כזה קיים רק בדקות הספורות שבהן הלוויין נמצא מעל התחנה.<br>cues: רק | The satellite moves along the arc. The part of the arc from which the dish sees it turns green. [רק] the green part pulses and a chip says "דקות ספורות"; outside it the arc is C.muted. |
| `c4` | בכל שאר הזמן הוא נמצא מעבר לאופק, ואי אפשר לדבר איתו.<br>cues: מעבר | The satellite passes the green part and goes down behind the curve of the ground. [מעבר] the line of sight is cut where it meets the ground, turns dashed pink (C.d) and gets a small `crossMark`. |
| `c5` | מי שלא יודע מתי הדקות האלה מגיעות, לא יכול להפעיל לוויין. | The dish stands idle. Above it a 24-hour strip with question marks where the ticks would be. Hold 0.5 s. |

**D · Five steps: the chapter's topics, as questions**

Layout: A list of five numbered rows in reading order: numbers at X(250), text to their left, one small icon (120 x 70) at the end of each row. Rows at y = 150, 240, 330, 420, 510.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.7 s) | Clear. |
| `d0` | בפרק הקודם תיארנו את המסלול ביחס לכוכבים. בפרק הזה נוריד אותו אל הקרקע, בחמישה צעדים.<br>cues: לכוכבים, נוריד, בחמישה | [לכוכבים] the Earth with a tilted ring among the stars, small label "פרק 2: ביחס לכוכבים". [נוריד] the ring casts a thin orange line down onto the surface. [בחמישה] the picture shrinks to the left and five numbered empty rows appear on the right. |
| `d1` | הראשון: איזה קו הלוויין משרטט על פני כדור הארץ, ולמה על מפה הוא נראה כמו גל.<br>cues: קו, גל | Row 1: "איזה קו הלוויין משרטט על הקרקע?". [קו] in the icon a line starts to draw on a tiny map. [גל] it ends as a wave. |
| `d2` | השני: למה הקו הזה זז מהקפה להקפה, ותמיד לאותו כיוון.<br>cues: זז, ותמיד | Row 2: "למה הקו זז מהקפה להקפה?". [זז] a second wave appears beside the first. [ותמיד] a small arrow between them, pointing left (west on the map). |
| `d3` | השלישי: כמה רחוק הלוויין רואה, ומאיזה מרחק רואים אותו מהקרקע.<br>cues: רחוק, ומאיזה | Row 3: "כמה רחוק הוא רואה, ומאיפה רואים אותו?". [רחוק] a satellite with a cone of view to the ground. [ומאיזה] a dish with a line up to the satellite. |
| `d4` | הרביעי: מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום.<br>cues: קשר, וכמה | Row 4: "מתי יש קשר, לכמה זמן, וכמה פעמים ביום?". [קשר] a short strip with one green tick. [וכמה] more ticks in two groups. |
| `d5` | והחמישי: מתי הלוויין באור, מתי הקרקע שמתחתיו באור, ולמה שעת המעבר נודדת מיום ליום.<br>cues: באור, הקרקע, שעת | Row 5: "מתי יש אור, ולמה שעת המעבר נודדת?". [באור] a small Sun lights the satellite. [הקרקע] half of a small Earth is shaded. [שעת] a clock whose hand moves back a step. |

**E · What you need, what you will be able to do, and the first question**

Layout: e1 to e3: two or three cards in a row, in reading order (first on the right). e4: the sky panorama. e5: a globe in the centre and the next-topic line under it (`nextUp`).

| Row | Caption and cue words | On screen |
|---|---|---|
| `T4` | (silent, 0.6 s) | The list fades. |
| `e1` | מהפרקים הקודמים נצטרך בעיקר שני דברים: את זמן המחזור, ואת הנטייה של המסלול. שניהם יקבלו כאן תזכורת קצרה.<br>cues: זמן, הנטייה | Kicker "מהפרקים הקודמים". [זמן] card "זמן המחזור" with a ring, a dot going around and a clock. [הנטייה] card "הנטייה" with a tilted ring over an equator line and `angleArc`. |
| `e2` | מעבר לזה מספיק חשבון פשוט. הנוסחאות מחכות בתיבות ההעמקה, ואפשר להבין את הפרק גם בלעדיהן.<br>cues: הנוסחאות | A third, smaller card: a closed box "העמקה" with a hint of a formula inside. [הנוסחאות] the box opens a little and closes again. |
| `e3` | בסוף הפרק תוכלו לקחת מסלול ותחנת קרקע, ולהסביר כמה פעמים ביום הם ייפגשו, ולכמה זמן.<br>cues: מסלול, כמה | [מסלול] an orbit card and a dish card side by side, an arrow from both to [כמה] a small table of three pass times (blurred digits, no real numbers). |
| `e4` | ותדעו גם למה את נקודת האור ההיא רואים רק סמוך לשקיעה או לזריחה.<br>cues: רק | The sky panorama again with the point of light; the glow of the Sun just under the horizon is stronger. [רק] the glow pulses and a small question mark sits beside the point. |
| `e5` | מתחילים בשאלה הראשונה: מעל איזה מקום הלוויין נמצא עכשיו?<br>cues: מעל | A globe in the centre with the satellite above it and a dashed line straight down to a question mark on the ground. [מעל] the question mark pulses. `nextUp`: kicker "נושא 1", title "נדיר, זניט ועקבת הקרקע". Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

### 5.2 Topic 1 summary: סיכום נושא 1: נדיר, זניט ועקבת הקרקע

Script: `tools/video/ch03_t1_script.py`. Poster: row `c3` at 0.95 (the ground track on a stopped Earth: one tilted circle on the globe and the same circle as a wave on the flat map).

The picture of this topic is "globe on the left, flat map on the right" (the layout of `G3.duo` in the chapter simulations). It is a diagram, so it is not mirrored: east is to the right on both.

Takes: A: s1 to a4; B: a5 to b2; C: b3 to c2; D: c3 to d2; E: d3 to d7; F: e1 to e5.

**S · Title**

Layout: `topicTitle` card.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.0 s) | Stars only. |
| `s1` | סיכום קצר של הנושא הראשון: איפה הלוויין נמצא ביחס לקרקע, ואיזה קו הוא משרטט עליה? | `topicTitle(kick "פרק 3 · נושא 1 · סיכום", title "נדיר, זניט ועקבת הקרקע", sub "איפה הלוויין נמצא ביחס לקרקע, ואיזה קו הוא משרטט עליה?")`. |

**A · Nadir, sub-satellite point, zenith, off-nadir angle**

Layout: Side view, not to scale (tag "לא בקנה מידה" through TAGS): the Earth (`earth()`, r = 170) at (520, 430), the satellite at (520, 130). Labels on the reading side of each arrow. Inset map for Cyprus at the top left, 260 x 150.

| Row | Caption and cue words | On screen |
|---|---|---|
| `a1` | מכל לוויין יוצא כיוון אחד שלא משתנה: ישר למטה, אל מרכז כדור הארץ. זה הנדיר.<br>cues: ישר, הנדיר | Earth and satellite. [ישר] a blue arrow (C.a) grows from the satellite straight down through the surface to the centre dot. [הנדיר] label "נדיר" beside the arrow. |
| `a2` | המקום שבו הנדיר פוגש את הקרקע הוא נקודת תת-הלוויין. כשאומרים שלוויין נמצא מעל קפריסין, מתכוונים לנקודה הזאת.<br>cues: נקודת, קפריסין | [נקודת] a gold dot with a ring where the arrow crosses the surface, label "נקודת תת-הלוויין". [קפריסין] the inset map of the eastern Mediterranean pops in with the same gold dot on Cyprus. |
| `a3` | הכיוון השני שייך למי שעומד על הקרקע: ישר למעלה, הרחק ממרכז כדור הארץ. זה הזניט.<br>cues: למעלה, הזניט | A `stick()` observer on the surface 40° to the right of the sub-satellite point. [למעלה] a green arrow (C.c) grows from the observer straight up, on the line from the centre of the Earth. [הזניט] label "זניט". |
| `a4` | לכל צופה זניט משלו. רק כשהוא עומד בדיוק בנקודת תת-הלוויין, הזניט שלו עובר דרך הלוויין.<br>cues: משלו, רק | [משלו] two more observers appear (20° left, 70° right), each with its own green arrow; the arrows fan out. [רק] one observer slides along the surface to the sub-satellite point and its arrow runs through the satellite, on top of the blue one. |
| `a5` | ולוויין לא חייב להסתכל ישר למטה. הזווית בין כיוון ההסתכלות שלו לבין הנדיר נקראת זווית מהנדיר.<br>cues: הזווית | The extra observers fade. An orange line of view (C.b) leaves the satellite straight down and [הזווית] swings 25° to the right; `angleArc` between it and the blue arrow, label "זווית מהנדיר". |
| `a6` | מגובה 786 ק״מ, זווית של 25 מעלות מרחיקה את המבט 372 ק״מ מנקודת תת-הלוויין.<br>cues: זווית, מרחיקה | Readout chips on the reading side: "גובה 786 ק״מ", [זווית] "25°". [מרחיקה] a `dim()` along the surface from the sub-satellite point to the point the view hits: "372 ק״מ". (Angles are drawn larger than true; the tag says not to scale.) |
| `a7` | כך לוויין מצלם גם מקומות שהוא לא עובר בדיוק מעליהם. | A small camera frame (`cameraFrame`) flashes at the point the view hits; the gold dot stays where it was. |

**B · Latitude and longitude, and the flat map**

Layout: b1 to b3: one globe (r = 210) in the centre, view centred on 25° N, 30° E. b4: globe (r = 180) at (300, 320) and flat map 620 x 310 at (560, 165).

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | Cross-fade to the globe. |
| `b1` | כדי לומר איפה הנקודה הזאת נמצאת, צריך כתובת של שני מספרים.<br>cues: כתובת | The globe with the gold dot. [כתובת] a tag at the dot: "כתובת: ? , ?". |
| `b2` | קו רוחב: כמה צפונה או דרומה מקו המשווה. קו אורך: כמה מזרחה או מערבה מקו גריניץ׳.<br>cues: רוחב, אורך | [רוחב] the equator lights (C.ink2) and the parallel through the dot is drawn in C.a with an arc from the equator up to it: "קו רוחב". [אורך] the Greenwich meridian lights and the meridian through the dot is drawn in C.c with an arc along the equator: "קו אורך". |
| `b3` | תל אביב, למשל: 32 מעלות צפון, 35 מעלות מזרח.<br>cues: שלושים, שלושים | The dot moves to Tel Aviv (`cityDot`). [שלושים] the first "?" of the tag becomes "32° צפון". [שלושים, second] the other becomes "35° מזרח". |
| `b4` | על הכדור, קווי האורך מתכנסים ונפגשים בקטבים. המפה השטוחה מציירת אותם מקבילים, ולכן היא מותחת לרוחב כל מה שקרוב לקטבים.<br>cues: מתכנסים, המפה, מותחת | Globe moves left, flat map appears on the right, both with meridians every 30°. [מתכנסים] on the globe the meridians light and a marker runs up two of them to the pole, where they meet. [המפה] on the map the same two are parallel, with a measure of the constant gap. [מותחת] a small circle near latitude 70 on the globe (`G3.capPts`) is drawn on the map as a wide oval. |

**C · The ground track: a circle on the globe, a wave on the map**

Layout: Globe (r = 180) at (300, 320) and flat map 620 x 310 at (560, 165); the same track on both (station inclination 51.6°, `stillTrack`). In c3 the globe is drawn by `unroll()` and opens into the map.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | The meridians dim; the globe turns to the view centred on 20° N, 0°. |
| `c1` | הלוויין נע, ונקודת תת-הלוויין נעה איתו על הקרקע. הקו שהיא משרטטת הוא עקבת הקרקע.<br>cues: נעה, עקבת | The satellite moves over the globe (rho = 1.07) with the dashed blue nadir line down to the gold dot. [נעה] the dot leaves an orange line (C.b, 3 px). [עקבת] label "עקבת הקרקע". |
| `c2` | איך הוא נראה? נעצור לרגע את כדור הארץ. על הכדור, העקבה היא עיגול אחד, נטוי ביחס לקו המשווה.<br>cues: נעצור, עיגול | [נעצור] a pause chip "כדור הארץ נעצר" (two bars icon). [עיגול] the orange line closes into one tilted circle around the globe; the far side is drawn dim (`q.back`). |
| `c3` | עכשיו פורשים את הכדור למפה שטוחה. אותו עיגול בדיוק נראה עליה כמו גל.<br>cues: פורשים, גל | Poster. [פורשים] `unroll()` opens the globe into the flat map in 1.4 s (or: the map fades in on the right while the globe stays; choose what reads better). [גל] the same orange circle is now a wave on the map; a thin connector joins three matching points on the circle and on the wave. Poster frame at 0.95 of the row: globe with circle on the left, map with wave on the right. |
| `c4` | הלוויין לא מזגזג. החצי של העיגול שמצפון לקו המשווה הפך לגבעה, והחצי שמדרום לו הפך לעמק.<br>cues: החצי, והחצי | [החצי] the northern half of the circle and the hill of the wave both turn C.star for a moment, tag "צפונה מקו המשווה". [והחצי] the southern half and the valley, tag "דרומה מקו המשווה". The equator is a bright line on both. |
| `c5` | בשיא הגבעה הלוויין נמצא בנקודה הצפונית ביותר שלו, ושם הוא נע לרגע בדיוק מזרחה.<br>cues: בשיא, מזרחה | [בשיא] the gold dot runs along the wave and slows at the top of the hill; label "הנקודה הצפונית ביותר". [מזרחה] a short arrow from the dot pointing right, label "מזרחה". |

**D · The inclination sets the latitude band**

Layout: d1: side view of the two planes (centre). d2 to d7: the flat map, large (x 160 to 1120, y 70 to 550), with an inclination chip at the top on the reading side.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.6 s) | Clear to the side view. |
| `d1` | מה קובע כמה גבוה הגל מטפס? הנטייה: הזווית בין מישור המסלול למישור קו המשווה.<br>cues: הנטייה | The Earth seen from the side with the equator plane as a line and the orbit plane as a tilted line through the centre. [הנטייה] `angleArc` between them, label "נטייה". |
| `d2` | הנטייה היא גם קו הרוחב הגבוה ביותר שהעקבה מגיעה אליו, בצפון ובדרום. לא מעבר לו.<br>cues: קו, לא | The large map with the wave (51.6°). [קו] dashed lines at the top and at the bottom of the wave, label "קו הרוחב הגבוה ביותר = הנטייה". [לא] the two strips beyond the lines dim and get a pink hatch (C.d at 25%). |
| `d3` | תחנת החלל, בנטייה של 51.6 מעלות, עוברת רק מעל מה שבין 51.6 צפון ל-51.6 דרום.<br>cues: רק | Inclination chip "תחנת החלל · 51.6°". [רק] the band between the lines glows (C.b at 15%), labels "51.6° צפון" and "51.6° דרום" at the reading side of the map. |
| `d4` | לונדון נמצאת בדיוק על שפת הרצועה. אוסלו כבר מחוץ לה.<br>cues: לונדון, אוסלו | [לונדון] city dot London exactly on the upper line. [אוסלו] city dot Oslo above it, in the dimmed strip. |
| `d5` | בנטייה אפס העקבה היא קו ישר על קו המשווה. בנטייה 90, מסלול קוטבי, היא עוברת מעל כל קו רוחב, מקוטב לקוטב.<br>cues: אפס, תשעים | [אפס] the chip runs down to "0°": the wave flattens into a straight line on the equator. [תשעים] the chip runs up to "90°": the wave grows until the track is two vertical lines from pole to pole (`stillTrack(90)`); label "מסלול קוטבי". |
| `d6` | ומעל 90 הרצועה שוב מצטמצמת, והלוויין נע מערבה, נגד הסיבוב של כדור הארץ. זה מסלול נסוג.<br>cues: מצטמצמת, מערבה, נסוג | The chip passes 90°. [מצטמצמת] the band becomes narrower again. [מערבה] the arrowheads along the track flip to point left. [נסוג] label "מסלול נסוג". |
| `d7` | בנטייה 120 הוא מגיע רק עד קו רוחב 60: 180 פחות הנטייה.<br>cues: שישים | Chip "120°". [שישים] the dashed lines stop at 60° and a `formulaCard` shows "180° − 120° = 60°". Hold 0.5 s. |

**E · Three things to take away, and the next topic**

Layout: `takeaways` card, then the closing picture and `nextUp`.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T4` | (silent, 0.6 s) | Clear. |
| `e1` | שלושה דברים לקחת מהנושא. | `takeaways` kicker "שלושה דברים לקחת מהנושא". |
| `e2` | הנדיר יוצא מהלוויין ישר למטה, ופוגש את הקרקע בנקודת תת-הלוויין. הזניט יוצא מהצופה ישר למעלה. | Item 1 with a small icon (blue arrow down from a satellite, green arrow up from a figure): "נדיר: מהלוויין ישר למטה. זניט: מהצופה ישר למעלה". |
| `e3` | עקבת הקרקע היא הקו שנקודת תת-הלוויין משרטטת: עיגול נטוי על הכדור, וגל על מפה שטוחה. | Item 2 with a small icon (circle on a globe, wave on a map): "עקבת הקרקע: עיגול נטוי על הכדור, גל על המפה". |
| `e4` | והנטייה קובעת עד איזה קו רוחב העקבה מגיעה. במסלול נסוג: 180 מעלות פחות הנטייה. | Item 3 with a small icon (a band on a map): "הנטייה = קו הרוחב הגבוה ביותר. במסלול נסוג: 180° פחות הנטייה". |
| `e5` | אבל עצרנו את כדור הארץ, ולכן העקבה חזרה על עצמה בכל הקפה. מה קורה כשמשחררים אותו? זה הנושא הבא: סיבוב כדור הארץ והזזת העקבה.<br>cues: מה, הנושא | The globe with the tilted circle, stopped (pause chip). [מה] the pause chip turns into a play chip and the globe starts to turn under the ring; a question mark. [הנושא] `nextUp(kick "הנושא הבא", title "סיבוב כדור הארץ והזזת העקבה")`. Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

### 5.3 Topic 2 summary: סיכום נושא 2: סיבוב כדור הארץ והזזת העקבה

Script: `tools/video/ch03_t2_script.py`. Poster: row `a6` at 0.95 (three laps of the station on the flat map, each track west of the one before, with the arrow "הזזת העקבה מערבה").

Two points of view on the same event. In space: the ring stands, the ground moves east (to the right). On the map: the ground stands, the track moves west (to the left). Keep the gold ring and the gold dot identical in both so that the viewer sees it is the same satellite.

Takes: A: s1 to a5; B: a6 to b2; C: b3 to b6; D: b7 to c2; E: c3 to c6; F: d1 to d5.

**S · Title**

Layout: `topicTitle` card.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.0 s) | Stars only. |
| `s1` | סיכום קצר של הנושא השני: למה הלוויין לא חוזר מעל אותו מקום בהקפה הבאה? | `topicTitle(kick "פרק 3 · נושא 2 · סיכום", title "סיבוב כדור הארץ והזזת העקבה", sub "למה הלוויין לא חוזר מעל אותו מקום בהקפה הבאה?")`. If the title is too wide at DISP 108, set it smaller as ch01_t4.js does. |

**A · The orbit stands still, the ground runs east**

Layout: a1 to a4: a globe (r = 220) in the centre-left at (480, 320), view from a fixed point in space (the stars behind it do not move). a5, a6: the flat map, large (x 160 to 1120, y 70 to 550). a7: a turntable seen from above at (640, 320). a8: the Earth from above the north pole (r = 150) on the left and a small map on the right.

| Row | Caption and cue words | On screen |
|---|---|---|
| `a1` | מישור המסלול לא מחובר לקרקע. הוא קבוע, כמעט לגמרי, ביחס לכוכבים.<br>cues: קבוע | The globe with the gold orbit ring (51.6°), the satellite on it. [קבוע] three thin lines join the ring to three bright stars and a small lock appears: "קבוע ביחס לכוכבים". |
| `a2` | מנקודה קבועה בחלל רואים את זה היטב: טבעת המסלול עומדת במקום, והיבשות נעות מתחתיה, מזרחה.<br>cues: טבעת, והיבשות | [טבעת] the ring pulses and stays where it is. [והיבשות] the continents slide to the right under it (change `lon0` of the view, about 40° in the row) with a curved arrow on the surface: "מזרחה". |
| `a3` | אחרי הקפה אחת הלוויין חזר בדיוק לאותה נקודה בחלל. אבל הקרקע שהייתה שם קודם כבר התרחקה מזרחה.<br>cues: חזר, אבל | The satellite goes once around the ring (far side dimmed). A green pin marks the ground point under it at the start. [חזר] the satellite is back at a gold ring-mark "אותה נקודה בחלל". [אבל] the green pin has moved 23° to the right with the ground. |
| `a4` | מתחתיו נמצאת עכשיו קרקע אחרת, מערבית יותר.<br>cues: מערבית | The blue nadir line from the satellite now meets the ground west of the pin. [מערבית] the new ground point gets a gold dot and the label "מערבית יותר"; a small arc on the surface between dot and pin. |
| `a5` | המפה מחוברת לקרקע, ולכן עליה הכול נראה הפוך: היבשות עומדות, והעקבה היא שזזה.<br>cues: היבשות, והעקבה | Cross-fade to the flat map with lap 1 in orange. [היבשות] a pin icon on the continents: "המפה מחוברת לקרקע". [והעקבה] lap 2 is drawn to the left of lap 1. |
| `a6` | כל הקפה משרטטת עקבה מערבית לקודמת. זו הזזת העקבה מערבה.<br>cues: מערבית, הזזת | Poster. Laps 1, 2 and 3 with numbered badges at their equator crossings, each lap fainter than the next one (alpha 45%, 70%, 100%). [מערבית] the badges light in order, right to left. [הזזת] a gold arrow pointing left between the crossings and the label "הזזת העקבה מערבה". Poster frame at 0.95. |
| `a7` | זה כמו עט שנע הלוך וחזור, תמיד על אותו קו, מעל תקליט מסתובב. על התקליט מצטייר בכל פעם קו חדש.<br>cues: עט, תקליט, קו | A record turning counter-clockwise, seen from above. [עט] a pen above it moving back and forth along one straight radial line. [תקליט] the record keeps turning. [קו] the strokes that the pen leaves are separate lines on the record, each turned a little from the last. Small labels: "היד = המסלול", "התקליט = כדור הארץ". |
| `a8` | כדור הארץ מסתובב תמיד מזרחה, ולכן העקבה נופלת תמיד מערבה, בכל מסלול.<br>cues: מזרחה, מערבה | The Earth from above the north pole, turning counter-clockwise with an arrow [מזרחה] "מזרחה". Beside it the small map with three laps and [מערבה] an arrow pointing left: "תמיד מערבה". |

**B · How far: the period and the sidereal day**

Layout: Left half: the Earth from above the pole or the map; right half (reading side): readouts and the formula card, one under the other.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | Clear to the Earth from above the pole. |
| `b1` | כמה מערבה? בדיוק כמו הזווית שכדור הארץ הספיק להסתובב בזמן הקפה אחת.<br>cues: הזווית | From above the pole: the old ground point and the new one with a wedge between them at the centre. [הזווית] the wedge fills (C.star at 30%) and a label says "הזווית שכדור הארץ הסתובב בהקפה אחת". |
| `b2` | לכן צריך שני מספרים. הראשון הוא זמן המחזור של הלוויין: בתחנת החלל, 92.8 דקות.<br>cues: זמן, תשעים | Reading side: [זמן] `readout("זמן המחזור", …)` and [תשעים] its value "92.8 דקות". On the left a ring with the satellite going around once. |
| `b3` | השני הוא הזמן של סיבוב אחד של כדור הארץ ביחס לכוכבים: 23 שעות, 56 דקות ו-4 שניות. זו יממה כוכבית.<br>cues: עשרים, יממה | Second readout under the first: [עשרים] "23 שעות · 56 דקות · 4 שניות". [יממה] its label "יממה כוכבית". On the left the Earth turns once against a fixed star marker. |
| `b4` | 24 שעות הן הזמן עד שהשמש חוזרת לאותו מקום בשמיים. בזמן הזה כדור הארץ מסתובב קצת יותר מסיבוב אחד.<br>cues: שהשמש, קצת | A small Sun and Earth picture (tag "לא בקנה מידה"): the Earth at two places on its path around the Sun, one day apart. [שהשמש] a pin on the Earth faces the Sun at both places; label "24 שעות: ביחס לשמש". [קצת] the extra turn is marked with a thin arc: "≈ 1° יותר". |
| `b5` | ההזזה היא החלק של היממה הכוכבית שההקפה תופסת, כפול 360 מעלות.<br>cues: החלק, כפול | A `formulaCard` in words: "הזזה = 360° × זמן המחזור ÷ היממה הכוכבית". [החלק] a bar of the sidereal day with the slice of one lap marked (92.8 of 1,436 minutes). [כפול] "× 360°" joins the card. |
| `b6` | בתחנת החלל: 23.3 מעלות. על קו המשווה אלה כ-2,600 ק״מ, בערך המרחק מתל אביב למילאנו.<br>cues: עשרים, כאלפיים, מתל | [עשרים] the result, large: "23.3°". The flat map: [כאלפיים] a `dim()` along the equator between two laps, "≈ 2,600 ק״מ". [מתל] a line of the same length from Tel Aviv to Milan with two city dots. |
| `b7` | מסלול גבוה יותר, הקפה ארוכה יותר, הזזה גדולה יותר. בכל המסלולים הנמוכים היא בין 22 ל-32 מעלות.<br>cues: גבוה, בכל | Three orbit chips with a small side view: "200 ק״מ · 22.1°", "420 ק״מ · 23.3°", "2,000 ק״מ · 31.8°". [גבוה] they appear from low to high. [בכל] a brace over all three: "22° עד 32°". |
| `b8` | וגם מישור המסלול עצמו נודד לאט. בתחנת החלל זה מוסיף כשליש מעלה בכל הקפה. נחזור לזה בנושא 5.<br>cues: נודד, כשליש | The globe with the ring: [נודד] the ring itself turns slowly to the left (west), with a small arrow. [כשליש] chip "+⅓° בכל הקפה" and the tag "נושא 5". |

**C · Laps per day, and the shape of the track**

Layout: The flat map, large, with a chip for the satellite at the top on the reading side.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | Clear to the flat map. |
| `c1` | וכמה הקפות ביממה? 1,440 דקות חלקי 92.8: 15.5 הקפות. אחרי יממה, העקבה פרושה סביב כל כדור הארץ.<br>cues: אלף, חמש, העקבה | A card on the reading side: [אלף] "1,440 ÷ 92.8" [חמש] "= 15.5 הקפות ביממה". [העקבה] on the map the whole day is drawn fast, lap after lap from right to left, in C.b. |
| `c2` | למחרת היא נופלת בתוך הרווחים, כי 15.5 אינו מספר שלם. הרשת מצטופפת מיום ליום.<br>cues: בתוך, הרשת | The second day in a lighter orange (alpha 45%): [בתוך] its laps fall between the laps of the first day. [הרשת] a third and a fourth day make the net denser. |
| `c3` | לוויין GPS, בגובה 20,200 ק״מ, משלים בדיוק שתי הקפות ביממה כוכבית. ההזזה שלו היא חצי סיבוב, ולכן הוא חוזר על אותה עקבה בכל יום.<br>cues: לוויין, שתי, חצי, חוזר | The map clears. [לוויין] chip "GPS · 20,200 ק״מ" and the first lap of its track (inclination 55°). [שתי] the second lap, counter "2 הקפות ביממה כוכבית". [חצי] an arrow between the two laps: "180°". [חוזר] the next day is drawn exactly on top (the line pulses; no new line). |
| `c4` | לוויין גאוסטציונרי משלים הקפה אחת ביממה כוכבית, מעל קו המשווה. הוא נע בדיוק בקצב של הקרקע, והעקבה שלו היא נקודה אחת.<br>cues: לוויין, בקצב, נקודה | Split: on the left the Earth from the side with a satellite above the equator, turning together with the ground. [לוויין] chip "גאוסטציונרי · 35,786 ק״מ". [בקצב] the line from the satellite down to its ground point stays fixed to the continent. [נקודה] on the map on the right: a single gold dot on the equator. |
| `c5` | והכלל: כשמספר שלם של הקפות נכנס בדיוק במספר שלם של ימים, העקבה חוזרת על עצמה.<br>cues: הקפות, ימים, חוזרת | A rule card in the centre: [הקפות] "מספר שלם של הקפות" [ימים] "= מספר שלם של ימים" [חוזרת] "← העקבה חוזרת על עצמה". |
| `c6` | לוויין הצילום סנטינל 2, למשל, משלים 143 הקפות ב-10 ימים בדיוק.<br>cues: מאה | Under the card a chip: "Sentinel-2" and [מאה] "143 הקפות = 10 ימים". Hold 0.5 s. |

**D · Three things to take away, and the next topic**

Layout: `takeaways` card, then the closing picture and `nextUp`.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.6 s) | Clear. |
| `d1` | שלושה דברים לקחת מהנושא. | `takeaways` kicker. |
| `d2` | מישור המסלול כמעט קבוע ביחס לכוכבים, וכדור הארץ מסתובב מתחתיו מזרחה. לכן כל הקפה משרטטת עקבה מערבית לקודמת. | Item 1 with a small icon (ring fixed, arrow east under it): "המסלול קבוע, כדור הארץ מסתובב מזרחה: כל הקפה מערבית לקודמת". |
| `d3` | ההזזה היא 360 מעלות, כפול זמן המחזור, חלקי היממה הכוכבית. בתחנת החלל: 23.3 מעלות. | Item 2: "הזזה = 360° × זמן המחזור ÷ היממה הכוכבית. תחנת החלל: 23.3°". |
| `d4` | לוויין נמוך משלים 14 עד 16 הקפות ביממה. וכשמספר שלם של הקפות נכנס במספר שלם של ימים, העקבה חוזרת על עצמה. | Item 3: "14 עד 16 הקפות ביממה. הקפות שלמות בימים שלמים: העקבה חוזרת". |
| `d5` | עכשיו ידוע מעל מה הלוויין עובר. אבל כמה רחוק הוא רואה, ומאיזה מרחק רואים אותו? זה הנושא הבא: תחום הכיסוי וזווית ההגבהה.<br>cues: אבל, הנושא | The map with one lap and the satellite over it. [אבל] a cone of view opens from the satellite to the ground with a question mark on its width. [הנושא] `nextUp(kick "הנושא הבא", title "תחום הכיסוי וזווית ההגבהה")`. Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

### 5.4 Topic 3 summary: סיכום נושא 3: תחום הכיסוי וזווית ההגבהה

Script: `tools/video/ch03_t3_script.py`. Poster: row `a4` at 0.95 (the footprint of the station over Tel Aviv on a regional map: Rome on the horizon circle, Madrid beyond it).

This topic lives on drawings to scale. Wherever the Earth and the 420 km orbit are drawn together, keep the true ratio and show the tag "בקנה מידה"; the only pictures not to scale are the observer close-ups of section B and C (tag "לא בקנה מידה").

Takes: A: s1 to a4; B: a5 to b2; C: b3 to b6; D: c1 to c4; E: d1 to d4; F: e1 to e5.

**S · Title**

Layout: `topicTitle` card.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.0 s) | Stars only. |
| `s1` | סיכום קצר של הנושא השלישי: כמה רחוק הלוויין רואה, ומאיפה רואים אותו? | `topicTitle(kick "פרק 3 · נושא 3 · סיכום", title "תחום הכיסוי וזווית ההגבהה", sub "כמה רחוק הלוויין רואה, ומאיפה רואים אותו?")`. Set the title smaller if it is too wide. |

**A · The satellite's horizon and the footprint**

Layout: a1 to a3: `limbView`: the top of the Earth as a wide arc to scale, the centre of the Earth far below the frame (Earth radius ≈ 1,400 px, so 420 km ≈ 92 px and the horizon points are ≈ 485 px left and right of the middle). The satellite at (640, 150). A small globe (r = 80) at the top on the reading side. a4: a regional map, the area of `G3.map` between 15° W and 50° E, 20° N and 60° N, drawn large. a5 to a7: the whole Earth to scale in the centre (r = 150), the camera pulling back as the altitude grows.

| Row | Caption and cue words | On screen |
|---|---|---|
| `a1` | כדור הארץ עגול, ולכן הוא מסתיר את עצמו. קווי הראייה שיוצאים מהלוויין נוגעים בקרקע ונעצרים. זה האופק של הלוויין.<br>cues: קווי, נוגעים, האופק | The arc of the Earth and the satellite above it. Seven thin lines of sight fan down from the satellite. [קווי] they draw in from the middle outwards. [נוגעים] the two outer ones, tangent to the arc (`tangents()`), turn orange (C.b) and stop at their touching points, which get small dots and `rightAngle` marks to the radius. [האופק] label "האופק של הלוויין" at one touching point. |
| `a2` | כל מה שבתוך האופק הזה הוא תחום הכיסוי: כיפה עגולה סביב נקודת תת-הלוויין.<br>cues: תחום, כיפה | [תחום] the ground between the touching points gets a thick gold band (C.you) and a soft gold fill up towards the satellite (22% alpha); label "תחום הכיסוי". [כיפה] on the small globe the same region is a gold circle around the gold sub-satellite dot (`G3.capPts`). |
| `a3` | מגובה 420 ק״מ, הרדיוס של הכיפה הוא 2,252 ק״מ: רק 3 אחוזים מפני כדור הארץ.<br>cues: הרדיוס, רק | [הרדיוס] a `dim()` along the ground from the sub-satellite point to one horizon point: "2,252 ק״מ". [רק] chip "3% מפני כדור הארץ" beside the small globe. |
| `a4` | כשתחנת החלל נמצאת בדיוק מעל תל אביב, רומא נמצאת על קו האופק שלה, ומדריד כבר מעבר לו.<br>cues: תל, רומא, ומדריד | Poster. Regional map centred on the Mediterranean. The gold circle of radius 2,252 km around Tel Aviv (`M.cap` with fill and rim). [תל] city dot "תל אביב" at the centre with the gold sub-satellite dot on it. [רומא] city dot "רומא" on the rim, with a short tick. [ומדריד] city dot "מדריד" outside, in the undimmed map, with a small pink "מעבר לאופק". Poster frame at 0.95. |
| `a5` | הסיבה: הגובה הזה הוא פחות מ-7 אחוזים מרדיוס כדור הארץ. הלוויין כמעט מלטף את הקרקע.<br>cues: פחות, מלטף | The whole Earth to scale with the thin gold orbit just above it. [פחות] a bar: "420 ÷ 6,371 = 6.6%". [מלטף] the satellite runs a short way along the orbit, almost touching the surface; tag "בקנה מידה". |
| `a6` | ככל שהלוויין גבוה יותר, הכיפה מתרחבת. לוויין GPS רואה 38 אחוזים מפני כדור הארץ, ולוויין גאוסטציונרי 42.<br>cues: מתרחבת, שלושים, ארבעים | The altitude climbs and the camera pulls back so that the satellite stays in frame; the tangent lines open and the gold cap on the Earth grows. [מתרחבת] the cap is growing. [שלושים] stop at 20,200 km: chip "GPS · 38%". [ארבעים] stop at 35,786 km: chip "גאוסטציונרי · 42%". |
| `a7` | אבל אף פעם לא חצי. כדי לראות חצי כדור בדיוק, צריך להתרחק עד אינסוף.<br>cues: חצי | [חצי] a dashed line across the middle of the Earth, label "50%"; the cap stops short of it and an arrow from the satellite points away, "עד אינסוף". Hold 0.5 s. |

**B · Elevation angle and slant range**

Layout: Close-up at the observer (tag "לא בקנה מידה"): flat local horizon across the frame at y = 470, a `stick()` observer at (360, 470), the satellite moving on an arc in the sky. Readouts on the reading side. In b5 the same close-up with the line of sight as the main object.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | Cross-fade to the observer close-up. |
| `b1` | עכשיו נעמוד על הקרקע. הזווית בין האופק שלכם לבין קו הראייה אל הלוויין היא זווית ההגבהה.<br>cues: נעמוד, הזווית, זווית | [נעמוד] the observer stands on the horizon line, the satellite is in the sky to the right. [הזווית] the horizon line and the line of sight light up and an orange arc (`angleArc`, C.b) grows between them. [זווית] label "זווית ההגבהה". |
| `b2` | היא אפס כשהלוויין על האופק, ו-90 מעלות כשהוא בזניט. זו זווית בשמיים שלכם, לא הגובה של הלוויין.<br>cues: אפס, ותשעים, לא | The satellite slides down to the horizon: [אפס] the arc closes, readout "0°". It rises to straight overhead: [ותשעים] readout "90°", label "זניט". [לא] a chip "גובה הלוויין: 420 ק״מ" appears with a line through the word "גובה" pointing at the arc: the angle changes, the altitude does not. |
| `b3` | והיא יורדת מהר. כשנקודת תת-הלוויין במרחק 800 ק״מ מכם, הלוויין כבר רק 23 מעלות מעל האופק.<br>cues: שמונה, עשרים | The ground under the picture gets a distance scale. The gold sub-satellite dot moves away from the observer. [שמונה] a `dim()` on the ground "800 ק״מ". [עשרים] the arc reads "23°". At the side a small plot of elevation against ground distance starts to draw. |
| `b4` | במרחק 1,390 ק״מ נשארו 10 מעלות בלבד.<br>cues: עשר | The dot moves on to "1,390 ק״מ". [עשר] the arc reads "10°"; the plot curve reaches this point and continues, dashed, to zero at 2,250 km. |
| `b5` | יחד איתה משתנה הטווח: המרחק בקו ישר ביניכם לבין הלוויין. בזניט הוא 420 ק״מ, ועל האופק 2,351 ק״מ: פי 5.6.<br>cues: הטווח, בזניט, ועל, פי | [הטווח] the line of sight turns into a dashed C.text line with the label "טווח". [בזניט] satellite overhead: `dim()` "420 ק״מ". [ועל] satellite on the horizon: the line is long, "2,351 ק״מ". [פי] chip "פי 5.6" between the two. |
| `b6` | עוצמת האות נחלשת לפי ריבוע המרחק. לכן האות מלוויין שעל האופק חלש פי 31 מאשר בזניט.<br>cues: ריבוע, פי | Signal bars beside the dish icon: [ריבוע] a small card "5.6 × 5.6 ≈ 31". [פי] at the zenith five full bars; on the horizon one thin sliver, chip "חלש פי 31". Hold 0.5 s. |

**C · Minimum elevation**

Layout: c1, c2: the observer close-up with a skyline of hills and buildings. c3, c4: a view from above the station (the layout of the simulation t3-mask): the station in the centre at (520, 320), circles to scale, 1 px = 6 km.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | The signal bars fade; the observer close-up stays. |
| `c1` | ליד האופק הכול פועל נגד התחנה: הרים ומבנים מסתירים, האות עובר דרך הרבה אטמוספרה, והטווח ארוך.<br>cues: הרים, האות, והטווח | The horizon gets a skyline. [הרים] hills and buildings rise and hide the first degrees of sky. [האות] a low line of sight crosses a thick blue band of air (C.a at 25%), against a thin one for a high line. [והטווח] a long `dim()` on the low line. |
| `c2` | לכן לכל תחנת קרקע נקבעת זווית הגבהה מינימלית, בדרך כלל 5 עד 10 מעלות. התחנה עובדת מול הלוויין רק כשהוא גבוה ממנה.<br>cues: זווית, רק | [זווית] a pink band (C.d at 25%) from the horizon up to a dashed line, label "זווית הגבהה מינימלית: 5° עד 10°". [רק] the dish follows the satellite and its line of sight is green only above the band. |
| `c3` | זה לא ויתור קטן. הגבהה מינימלית של 5 מעלות מצמצמת את הרדיוס ל-1,761 ק״מ.<br>cues: לא, מצמצמת | View from above the station. The dashed pink horizon circle with its radius "2,252 ק״מ". [לא] a green circle (C.c) starts on top of it. [מצמצמת] it shrinks to "1,761 ק״מ" with the chip "הגבהה מינימלית 5°". |
| `c4` | ו-10 מעלות משאירות 1,390 ק״מ, ורק 38 אחוזים מהשטח. ליד האופק, כל מעלה היא מרחק גדול על הקרקע.<br>cues: משאירות, ורק, כל | [משאירות] the green circle shrinks again to "1,390 ק״מ", chip "10°". [ורק] the ring between green and pink gets a pink hatch and a chip says "38% מהשטח". [כל] a small inset from section B: one degree of elevation near the horizon spans a long piece of ground. Hold 0.5 s. |

**D · The station's communication range, on the globe and on the flat map**

Layout: d1, d2: two halves, satellite view on the left and station view on the right. d3, d4: globe (r = 180) at (300, 320) and flat map 620 x 310 at (560, 165), the same circle on both.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.6 s) | Clear. |
| `d1` | את אותו דבר אפשר לצייר גם סביב התחנה. אם מהלוויין רואים את התחנה, גם מהתחנה רואים את הלוויין.<br>cues: סביב, אם | Left half: the gold cap moving along with the satellite over a small Earth. [סביב] right half: a dish with a green circle standing around it. [אם] a two-way arrow between the satellite and the dish: "רואה ⇄ נראה". |
| `d2` | העיגול שסביב התחנה הוא תחום התקשורת שלה. והכלל: יש קשר עם הלוויין בדיוק כשנקודת תת-הלוויין נמצאת בתוך התחום.<br>cues: תחום, קשר | [תחום] the green circle gets the label "תחום התקשורת". The gold sub-satellite dot moves along a short orange track towards the circle. [קשר] it enters: the line of sight turns green, chip "יש קשר"; it leaves: the line goes out. |
| `d3` | על הכדור, התחום הוא תמיד עיגול. על המפה השטוחה הוא נמתח לרוחב, ככל שהתחנה רחוקה יותר מקו המשווה.<br>cues: עיגול, נמתח | Globe and flat map, a station on the equator. [עיגול] the green circle on the globe (`G3.capPts`, radius 15.84°) and almost the same circle on the map (`M.cap`). The station moves north in steps (0°, 32°, 50°). [נמתח] on the map the circle grows wider at each step; on the globe it does not change. |
| `d4` | בקו רוחב 68, הוא כבר רחב פי שלושה מהגובה שלו. ובקו רוחב 78 הוא נמרח לכל רוחב המפה, כי הקוטב נמצא בתוכו.<br>cues: פי, נמרח | Station at 68°: [פי] `dim()` for the width and for the height of the shape on the map, chip "רוחב ≈ 3 × גובה". Station at 78°: [נמרח] the shape becomes a band across the whole map; the pole on the globe is inside the green circle. Hold 0.5 s. |

**E · Three things to take away, and the next topic**

Layout: `takeaways` card, then the closing picture and `nextUp`.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T4` | (silent, 0.6 s) | Clear. |
| `e1` | שלושה דברים לקחת מהנושא. | `takeaways` kicker. |
| `e2` | לוויין רואה רק כיפה שהאופק שלו תוחם: מהגובה של תחנת החלל, 3 אחוזים מפני כדור הארץ. | Item 1 with a small icon (satellite, two tangent lines, gold cap): "הלוויין רואה כיפה: מגובה 420 ק״מ, 3% מפני כדור הארץ". |
| `e3` | זווית ההגבהה היא הגובה של הלוויין בשמיים של הצופה, מאפס באופק עד 90 בזניט. היא יורדת מהר עם המרחק. | Item 2 with a small icon (observer, orange arc): "זווית ההגבהה: 0° באופק, 90° בזניט. יורדת מהר עם המרחק". |
| `e4` | תחנה עובדת רק מעל הגבהה מינימלית, לרוב 5 עד 10 מעלות. מה שנשאר הוא תחום התקשורת: עיגול סביב התחנה. | Item 3 with a small icon (dish, green circle): "מעל הגבהה מינימלית (5° עד 10°): תחום התקשורת". |
| `e5` | העקבה נודדת מערבה, והתחום של התחנה עומד במקום. מה קורה כשהם נפגשים? זה הנושא הבא: חליפה, דממה ויעף.<br>cues: מה, הנושא | The flat map with the green circle around a station and the orange track laps to its right, stepping left towards it. [מה] the next lap touches the circle and a question mark appears. [הנושא] `nextUp(kick "הנושא הבא", title "חליפה, דממה ויעף")`. Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

### 5.5 Topic 4 summary: סיכום נושא 4: חליפה, דממה ויעף

Script: `tools/video/ch03_t4_script.py`. Poster: row `d4` at 0.95 (one day over a station at latitude 32: the laps that cross its circle on the map and, below, the 24-hour strip with two series of passes).

Three colours carry the topic, exactly as in the chapter figures: green for the pass, pink for the silence, orange for the imaging run. Use them for nothing else in this video.

Takes: A: s1 to a4; B: b1 to b4; C: b5 to c2; D: c3 to d3; E: d4 to d7; F: e1 to e5.

**S · Title**

Layout: `topicTitle` card.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.0 s) | Stars only. |
| `s1` | סיכום קצר של הנושא הרביעי: מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום? | `topicTitle(kick "פרק 3 · נושא 4 · סיכום", title "חליפה, דממה ויעף", sub "מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום?")`. |

**A · Pass and silence**

Layout: One lap seen from the side, to scale (the layout of the simulation t4-rev-ring): the Earth (r = 200) at (480, 320), the orbit at r = 213, the dish at the top of the Earth. A lap bar and readouts on the reading side.

| Row | Caption and cue words | On screen |
|---|---|---|
| `a1` | החלק בהקפה שבו הלוויין נמצא בתחום התקשורת של התחנה נקרא חליפה. רק בה אפשר לשלוח אליו פקודות, ולקבל ממנו מידע.<br>cues: בתחום, חליפה, פקודות, מידע | The satellite runs along the orbit towards the station. [בתחום] the arc above the station (15.84° each side) turns green as the satellite enters it and a green line of sight joins dish and satellite. [חליפה] label "חליפה" on the arc. [פקודות] a blue packet goes up the line. [מידע] an orange packet comes down. |
| `a2` | כל שאר הזמן הוא דממה: הלוויין נמצא מעבר לאופק, ואין איתו שום קשר.<br>cues: דממה, ואין | The satellite leaves the arc. [דממה] the rest of the ring turns pink (C.d), label "דממה". [ואין] the line of sight breaks at the horizon and disappears. |
| `a3` | שימו לב ליחס. בתחנת החלל, מעל הגבהה של 5 מעלות, החליפה הטובה ביותר נמשכת 8.2 דקות, מתוך הקפה של 92.8. פחות מ-9 אחוזים.<br>cues: שמונה, תשעים, פחות | A lap bar on the reading side, as long as "92.8 דקות". [שמונה] a green slice "8.2 דקות" at its start. [תשעים] the full length is labelled. [פחות] chip "פחות מ-9%"; small tag "מעל 5°". |
| `a4` | בזמן הדממה הלוויין פועל לבדו, לפי פקודות שנשלחו אליו מראש.<br>cues: לבדו | The satellite is on the far side of the Earth, in the pink part. [לבדו] a small list icon travels with it (three lines with check marks ticking), label "פקודות מראש". Hold 0.5 s. |

**B · One pass: maximum elevation, duration, range**

Layout: Two views (the layout of t4-pass-map): on the left a local map 420 x 420 with the station in its centre, its green circle and the track; on the right the sky disc (`skyDome`, r = 180): zenith in the centre, horizon on the rim, the letters צ, מז, ד, מע around it. Not mirrored: both are maps. b5: a plot 760 x 300 in the centre.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | Cross-fade to the two views. |
| `b1` | לא כל החליפות דומות. מה שמבדיל ביניהן הוא המרחק של העקבה מהתחנה.<br>cues: המרחק | The local map with the green circle and three parallel tracks at different distances from the station. [המרחק] a `dim()` from the station to the middle track. |
| `b2` | כשהעקבה עוברת בדיוק מעל התחנה, הלוויין חוצה את השמיים דרך הזניט. זו חליפת זניט: 10.4 דקות מאופק לאופק.<br>cues: הלוויין, חליפת, עשר | Only the track through the station stays. The gold dot runs along it and, on the sky disc, [הלוויין] the satellite crosses on a straight line through the centre. [חליפת] label "חליפת זניט". [עשר] a timer under the disc stops at "10.4 דקות", tag "מאופק לאופק". |
| `b3` | הזווית הגבוהה ביותר שהלוויין מגיע אליה בחליפה היא גובה השיא. כאן, 90 מעלות.<br>cues: גובה, תשעים | [גובה] a marker at the highest point of the path on the disc, label "גובה שיא". [תשעים] its value "90°". |
| `b4` | כשהעקבה עוברת 1,390 ק״מ מהתחנה, גובה השיא הוא 10 מעלות בלבד. ובכל זאת הוא נמצא מעל האופק 8.3 דקות.<br>cues: אלף, עשר, שמונה | The track moves away from the station: [אלף] `dim()` "1,390 ק״מ". On the disc the path is now a shallow arc near the rim. [עשר] marker "גובה שיא: 10°". [שמונה] the timer stops at "8.3 דקות". |
| `b5` | ההבדל האמיתי הוא בטווח. בחליפת זניט הלוויין מתקרב עד 420 ק״מ. בחליפה של 10 מעלות הוא נשאר במרחק של כ-1,500 ק״מ לפחות.<br>cues: בטווח, ארבע, כאלף | A plot of the range against time, zero at the closest moment (the lower graph of t4-pass-time). [בטווח] axis label "טווח". [ארבע] the curve of the zenith pass dips to "420 ק״מ". [כאלף] the curve of the 10° pass stays high, its lowest point labelled "≈ 1,500 ק״מ". |
| `b6` | חליפה נמוכה היא חליפה חלשה: מעט זמן שמיש, אות חלש, והרבה אטמוספרה בדרך.<br>cues: מעט, אות, והרבה | The low pass on the sky disc again with the 5° band in pink. Three chips appear in reading order: [מעט] "מעט זמן שמיש", [אות] "אות חלש", [והרבה] "הרבה אטמוספרה". Hold 0.5 s. |

**C · The imaging run**

Layout: The lap from the side again, the target at the lower left of the Earth (about 140° from the station along the orbit).

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | Cross-fade to the lap from the side. |
| `c1` | לוויין לא נמצא בחלל כדי לדבר עם התחנה, אלא כדי לבצע משימה. החלק בהקפה שבו הוא עובר ליד המטרה ומצלם אותה נקרא יעף.<br>cues: משימה, המטרה, יעף | [משימה] a cone of view opens from the satellite towards the ground. [המטרה] a `targetMark` on the surface at the lower left. [יעף] the short arc of the orbit above the target turns orange (C.b), label "יעף". |
| `c2` | היעף קצר מאוד: בגובה של תחנת החלל, קצת יותר מדקה אחת. והוא נמצא במקום אחר לגמרי בהקפה.<br>cues: קצת, במקום | The satellite runs through the orange arc with a timer. [קצת] the timer stops at "קצת יותר מדקה". [במקום] the green arc over the station lights up too; a thin dashed chord shows how far apart the two arcs are. |
| `c3` | לכן עובדים בשלושה שלבים: מעלים תוכנית בחליפה אחת, הלוויין מצלם ביעף ושומר בזיכרון, ומורידים את התמונות בחליפה אחרת.<br>cues: מעלים, מצלם, ומורידים | Three numbered badges on the ring in the order of the motion. [מעלים] "1 · מעלים תוכנית" at the green arc, a blue packet goes up. [מצלם] "2 · מצלם ושומר" at the orange arc, a small memory icon fills. [ומורידים] "3 · מורידים תמונות" at the green arc one lap later, an orange packet comes down. Hold 0.5 s. |

**D · Series of passes, and how many a day**

Layout: The flat world map, x 160 to 1120, y 50 to 530, and a 24-hour strip under it (y = 560 to 590, hours 0, 6, 12, 18, 24 from left to right). Station at 32° N, 35° E.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.6 s) | Cross-fade to the world map with the station and its green circle (radius 15.84°, `M.cap`). |
| `d1` | וכמה פעמים ביום? העקבה זזה מערבה כ-23 מעלות בכל הקפה, ותחום התקשורת הוא עיגול קבוע. בכל פעם שהעקבה חוצה אותו, יש חליפה.<br>cues: זזה, ותחום, חליפה | Lap n of the station in orange and then lap n + 1. [זזה] a gold arrow between them at the equator, "23°", pointing left. [ותחום] the green circle pulses. [חליפה] the piece of a lap inside the circle turns green and a green tick appears on the 24-hour strip. |
| `d2` | העיגול רחב מספיק לשתיים או שלוש הקפות רצופות. ההקפה שאחריהן כבר נופלת מערבה ממנו. זו סדרת חליפות.<br>cues: לשתיים, נופלת, סדרת | Three laps in a row. [לשתיים] two, then three green chords in the circle, three ticks on the strip. [נופלת] the fourth lap passes to the left of the circle, no tick. [סדרת] a brace over the three ticks: "סדרת חליפות". |
| `d3` | בתוך הסדרה מפרידה דממה קצרה, של הקפה אחת. בין סדרה לסדרה, דממה ארוכה של שעות רבות.<br>cues: קצרה, ארוכה | On the strip: [קצרה] the small gap between two ticks is labelled "דממה קצרה: הקפה אחת". [ארוכה] the long gap to the next group is labelled "דממה ארוכה: שעות". |
| `d4` | בדרך כלל יש שתי סדרות ביממה: אחת כשהלוויין עובר בדרכו צפונה, ואחת בדרכו דרומה. מעל תחנה בקו רוחב 32: כחמש חליפות ביממה, וכ-33 דקות של קשר.<br>cues: שתי, צפונה, דרומה, כחמש | Poster. The whole day of laps on the map, the chords in the circle green. [שתי] two groups of ticks on the strip, each with a brace. [צפונה] the chords that run up to the right get small arrowheads and the tag "בדרך צפונה". [דרומה] the others, "בדרך דרומה". [כחמש] readouts on the reading side: "≈ 5 חליפות ביממה", "≈ 33 דקות קשר". Poster frame at 0.95. |
| `d5` | שלושה דברים קובעים את המספר הזה: גובה המסלול, הנטייה, וקו הרוחב של התחנה.<br>cues: גובה, הנטייה, וקו | Three chips in reading order: [גובה] "גובה המסלול", [הנטייה] "הנטייה", [וקו] "קו הרוחב של התחנה". |
| `d6` | לוויין גבוה יותר משלים קצת פחות הקפות, אבל תחום התקשורת שלו רחב בהרבה. לכן יש לו יותר חליפות, וכל אחת ארוכה יותר.<br>cues: פחות, רחב, יותר | Two columns, "486 ק״מ" and "698 ק״מ", each with a small map of the station circle and a strip. [פחות] "15.3 הקפות ביממה" against "14.6". [רחב] the circle of the second column is visibly wider (+23%). [יותר] "5.5 חליפות ביממה" against "7.2"; the ticks of the second strip are also longer. |
| `d7` | ותחנה בצפון הרחוק, בקו רוחב 78, רואה את לוויין הצילום סנטינל 2 בכל הקפה: 14 או 15 חליפות ביממה.<br>cues: שבעים, בכל | The station moves up the map to latitude 78°; its range becomes a band across the top of the map. The satellite chip changes to "Sentinel-2" and the track to a near-polar one (98.6°). [שבעים] the station label "78° צפון". [בכל] every lap crosses the band; the strip fills with 14 evenly spaced ticks. Hold 0.5 s. |

**E · Three things to take away, and the next topic**

Layout: `takeaways` card, then the closing picture and `nextUp`.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T4` | (silent, 0.6 s) | Clear. |
| `e1` | שלושה דברים לקחת מהנושא. | `takeaways` kicker. |
| `e2` | חליפה היא החלק בהקפה שבו הלוויין בתחום התקשורת של התחנה, ודממה היא כל השאר. בלוויין נמוך, חליפה נמשכת עד כעשר דקות. | Item 1 with a small icon (ring with a green arc and a pink rest): "חליפה: בתוך תחום התקשורת. דממה: כל השאר". |
| `e3` | יעף הוא החלק בהקפה שבו הלוויין מצלם את המטרה. התמונות נשמרות בלוויין, ויורדות בחליפה מאוחרת יותר. | Item 2 with a small icon (ring with an orange arc and a target): "יעף: הלוויין מצלם את המטרה, ומוריד בחליפה מאוחרת". |
| `e4` | חליפות באות בסדרות של הקפות רצופות, עם דממה ארוכה ביניהן. ולוויין גבוה יותר נותן יותר חליפות. | Item 3 with a small icon (strip with two groups of ticks): "חליפות באות בסדרות. לוויין גבוה יותר: יותר חליפות". |
| `e5` | עכשיו ידוע מתי הלוויין עובר, ולכמה זמן. אבל האם באותו רגע יש שם אור? זה הנושא הבא: יום ולילה לווייני ותקופות אור.<br>cues: אבל, הנושא | The world map with the station and one green chord. [אבל] the shadow of night (C.e at 25%) sweeps across the map and covers the station; a question mark. [הנושא] `nextUp(kick "הנושא הבא", title "יום ולילה לווייני ותקופות אור")`. Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

### 5.6 Topic 5 summary: סיכום נושא 5: יום ולילה לווייני ותקופות אור

Script: `tools/video/ch03_t5_script.py`. Poster: row `c3` at 0.95 (an hour after sunset: the ground under the observer is dark, the edge of the Earth's shadow is 225 km up, and the satellite at 420 km is still in sunlight).

The Sun is always on the left, as in the chapter figures. Purple is the shadow and everything dark; orange is the satellite in sunlight. Keep the two questions apart on screen: "light on the satellite" (sections A and B) and "light on the ground" (section C).

Takes: A: s1 to a4; B: a5 to b4; C: b5 to c3; D: c4 to d1; E: d2 to d5; F: e1 to e5.

**S · Title**

Layout: `topicTitle` card.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.0 s) | Stars only. |
| `s1` | סיכום קצר של הנושא החמישי: מתי הלוויין באור, ומתי הקרקע שמתחתיו באור? | `topicTitle(kick "פרק 3 · נושא 5 · סיכום", title "יום ולילה לווייני ותקופות אור", sub "מתי הלוויין באור, ומתי הקרקע שמתחתיו באור?")`. Set the title smaller if it is too wide. |

**A · Satellite day, satellite night, eclipse**

Layout: Side view, to scale (the layout of t5-shadow): a Sun glow at the left edge with parallel rays, the Earth (r = 150) at (560, 320), the purple shadow band from the Earth to the right edge, the orbit at r = 160. a5: a close-up of `saticon` at (640, 300) with a battery and a thermometer beside it.

| Row | Caption and cue words | On screen |
|---|---|---|
| `a1` | כדור הארץ מטיל צל. השמש רחוקה מאוד, ולכן הצל הוא גליל ארוך, שרוחבו כרוחב כדור הארץ.<br>cues: צל, גליל | Sun rays come in from the left and light the left half of the Earth. [צל] the purple band (C.e at 25%) grows from the Earth to the right. [גליל] two thin edge lines make it a cylinder and a `dim()` across it says "רוחב הצל = רוחב כדור הארץ". |
| `a2` | והלוויין עובר דרך הגליל הזה שוב ושוב.<br>cues: עובר | The orbit of the station appears and the satellite runs around. [עובר] it goes through the band and dims while inside; two laps in the row. |
| `a3` | החלק בהקפה שבו הלוויין מואר הוא היום הלווייני. החלק שבו הוא בצל כדור הארץ הוא הלילה הלווייני, או ליקוי.<br>cues: מואר, היום, הלילה, ליקוי | [מואר] the arc outside the band turns orange (C.b). [היום] label "יום לווייני". [הלילה] the arc inside the band turns purple (C.e), label "לילה לווייני". [ליקוי] a second, smaller label under it: "ליקוי". |
| `a4` | בתחנת החלל: 36 דקות של חושך, ואחריהן 57 דקות של אור. וכך 15 או 16 פעמים ביממה.<br>cues: שלושים, חמישים, וכך | A lap bar on the reading side: [שלושים] a purple part "36 דקות", [חמישים] an orange part "57 דקות". [וכך] the bar repeats in a row of small copies and a counter says "15 או 16 פעמים ביממה". |
| `a5` | בלילה הלווייני הפאנלים לא מייצרים חשמל, והלוויין פועל מהסוללות. הוא גם מתקרר, ומתחמם שוב, בכל הקפה.<br>cues: הפאנלים, מהסוללות, מתקרר | Close-up of the satellite. In the light the panels glow and the battery fills. [הפאנלים] it enters the shadow: the panels go dark. [מהסוללות] the battery level starts to fall. [מתקרר] the thermometer falls, then rises again as the light returns. Hold 0.5 s. |

**B · The eclipse, the altitude and the direction of the Sun**

Layout: b1 to b3: the side view, the camera pulling back to show three orbits. b4, b5: the view from the Sun (the layout of t5-beta): the Earth as a disc in the centre and the orbit as a line or an ellipse. b6: a year bar across the frame.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | Back to the side view. |
| `b1` | רוחב הצל קבוע. מסלול גבוה הוא מעגל גדול יותר, ולכן הצל תופס ממנו חלק קטן יותר.<br>cues: מעגל, תופס | The camera pulls back; the band stays as wide as the Earth. [מעגל] a second, larger orbit and then a third appear (tag "בקנה מידה" while the true radii are kept). [תופס] on each orbit the arc inside the band is purple: a shorter and shorter share. |
| `b2` | בתחנת החלל, 39 אחוזים מההקפה. בלוויין GPS, פחות מ-8. ובמסלול גאוסטציונרי, פחות מ-5.<br>cues: שלושים, בלוויין, ובמסלול | Three chips in reading order, each tied to its orbit: [שלושים] "תחנת החלל · 39%", [בלוויין] "GPS · 7.7%", [ובמסלול] "גאוסטציונרי · 4.8%". |
| `b3` | בדקות התמונה אחרת. בכל המסלולים הנמוכים הלילה נמשך כ-35 דקות, ובמסלול גאוסטציונרי 69.<br>cues: כשלושים, שישים | A second row under the chips, in minutes: [כשלושים] "≈ 35 דקות" under the low orbit, with the tag "בכל המסלולים הנמוכים". [שישים] "69 דקות" under the geostationary one. |
| `b4` | וכל זה כשהשמש נמצאת בדיוק במישור המסלול. הזווית בין השמש למישור נקראת זווית בטא.<br>cues: במישור, זווית | Cross-fade to the view from the Sun. [במישור] the orbit is a straight horizontal line through the disc of the Earth; the part behind the disc is purple. [זווית] a small side sketch shows the direction of the Sun and the orbit plane with an arc between them: "זווית β". |
| `b5` | ככל שזווית בטא גדולה יותר, הלילה מתקצר. בתחנת החלל, מעל 70 מעלות בערך, הוא נעלם: המסלול כולו עוקף את הצל.<br>cues: מתקצר, נעלם | β grows from 0° to 75°: the line opens into an ellipse (semi-minor axis r · sin β). [מתקצר] the purple part behind the disc becomes shorter; a readout follows it ("36 … 20 … 0 דקות"). [נעלם] past 70° the ellipse clears the disc; chip "בלי לילה". |
| `b6` | ולוויין גאוסטציונרי נכנס לליקוי רק בשתי עונות בשנה, סביב ימי השוויון.<br>cues: רק | A year bar with the twelve months. [רק] two short purple seasons around the two equinoxes (late February to mid April, late August to mid October), label "גאוסטציונרי: עונות ליקוי". Hold 0.5 s. |

**C · Two lights: the satellite's and the ground's**

Layout: The Earth from above the north pole (the layout of t5-twilight), Sun on the left: the whole picture on the left half (r = 170 at (330, 320)) and an enlargement of the region around the observer on the right half.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | Cross-fade to the Earth from above the pole. |
| `c1` | ויש שאלה אחרת: האם הקרקע שמתחת ללוויין מוארת? אלה שתי תאורות שונות.<br>cues: הקרקע, שתי | The Earth half lit (left) and half dark (`nightHalf`), an observer on the equator, the satellite above it. Two small lamps on the reading side: [הקרקע] "אור על הקרקע", [שתי] "אור על הלוויין". |
| `c2` | בצהריים הקרקע מוארת, וגם הלוויין. בחצות שניהם בחושך.<br>cues: בצהריים, בחצות | [בצהריים] the observer is on the lit side facing the Sun: both lamps on, chip "צהריים". [בחצות] the Earth turns the observer to the far side: both lamps off, chip "חצות". |
| `c3` | אבל שעה אחרי השקיעה הקרקע כבר חשוכה, והלוויין עדיין מואר. הצל מגיע שם רק עד גובה 225 ק״מ, והלוויין בגובה 420.<br>cues: חשוכה, והלוויין, הצל, ארבע | Poster. The observer is 15° past the line between day and night, chip "שעה אחרי השקיעה". The enlargement on the right: [חשוכה] the ground under the observer is dark, lamp "אור על הקרקע" off. [והלוויין] a ray grazes the Earth and hits the satellite, lamp "אור על הלוויין" on. [הצל] a `dim()` from the ground up to the edge of the shadow: "225 ק״מ". [ארבע] a second `dim()` up to the satellite: "420 ק״מ". Poster frame at 0.95. |
| `c4` | זה חלון הדמדומים. בגובה של תחנת החלל הוא נמשך עד 81 דקות אחרי השקיעה, וכך גם לפני הזריחה. רק בו אפשר לראות לוויין בעין.<br>cues: חלון, שמונים, וכך, רק | [חלון] label "חלון הדמדומים" on the arc of positions where the ground is dark and the satellite is lit. [שמונים] the arc after sunset: "81 דקות". [וכך] the matching arc before sunrise, on the other side of the night. [רק] a thin line of view from the observer to the satellite, drawn as a bright point. |
| `c5` | למצלמה הכלל הפוך: צילום באור נראה צריך יום במטרה. לוויין מואר מעל קרקע חשוכה לא יעזור לה.<br>cues: צילום, לוויין | A cone of view from the satellite to the ground. [צילום] over lit ground: a small picture and a `checkMark`, tag "אור נראה". [לוויין] over dark ground, with the satellite itself lit: a black picture and a `crossMark`. Hold 0.5 s. |

**D · The pass time drifts: dark period, light period, peak light period**

Layout: d1, d2 (first half): the Earth from above the pole in the left half, readouts on the reading side. From the middle of d2: the 60-day plot (the layout of t5-periods), x 180 to 1100, y 80 to 470, day 0 to 60 from left to right, local hour 0 to 24 from bottom to top, and one series row under it at y = 500 to 530.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.6 s) | Clear. |
| `d1` | ובאיזו שעה הלוויין עובר? לא באותה שעה בכל יום. מישור המסלול של תחנת החלל נודד כ-5 מעלות ביום מערבה, וכיוון השמש זז כמעלה ביום מזרחה.<br>cues: לא, מישור, וכיוון | From above the pole. [לא] a clock chip whose hour changes. [מישור] the line of the orbit plane turns slowly clockwise, chip "5° ביום מערבה". [וכיוון] the direction of the Sun turns slowly the other way, chip "1° ביום מזרחה". |
| `d2` | ביחד, כ-6 מעלות ביום. כדור הארץ מסתובב מעלה אחת ב-4 דקות, ולכן החליפות מקדימות בכ-24 דקות בכל יום, וחוזרות לאותה שעה אחרי כ-60 יום.<br>cues: כשש, מקדימות, וחוזרות | [כשש] the two chips join: "≈ 6° ביום". A small card "1° = 4 דקות". [מקדימות] result "≈ 24 דקות מוקדם יותר בכל יום". Cross-fade to the 60-day plot: the dots of the passes appear day by day in two slanted bands that go down to the right. [וחוזרות] a bracket along the day axis: "≈ 60 יום". |
| `d3` | מכאן שלוש תקופות, לפי החליפות של סדרה אחת מעל המקום. תקופת חושך: כל החליפות בסדרה קורות בלילה.<br>cues: שלוש, תקופת | Light stripes for the day (06:00 to 18:00) and dark for the night behind the dots; dots in the day are orange, at night purple. [שלוש] the series row appears under the plot. [תקופת] the stretch where all the dots of the series are at night is purple, label "תקופת חושך". |
| `d4` | תקופת אור: לפחות חליפה אחת בסדרה קורית באור יום. ותקופת שיא אור: כולן קורות באור יום.<br>cues: תקופת, ותקופת | [תקופת] the stretch where at least one dot of the series is in the day is light orange (C.b at 35%), label "תקופת אור". [ותקופת] the stretch where all are in the day is full orange, label "תקופת שיא אור". Hold 0.4 s. |
| `d5` | ויש נטייה אחת, כ-97 מעלות, שבה מישור המסלול נודד בדיוק בקצב של השמש, והלוויין עובר מעל כל מקום באותה שעה מקומית. זה המסלול ההליוסינכרוני.<br>cues: כתשעים, באותה, המסלול | An inclination chip on the reading side runs from "51.6°" to [כתשעים] "97°": the two bands become level. [באותה] a clock chip that no longer moves: "אותה שעה מקומית". [המסלול] label "המסלול ההליוסינכרוני" and the tag "פרק 4". Hold 0.5 s. |

**E · Three things to take away, and the chapter summary**

Layout: `takeaways` card, then the closing picture and `nextUp`.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T4` | (silent, 0.6 s) | Clear. |
| `e1` | שלושה דברים לקחת מהנושא. | `takeaways` kicker. |
| `e2` | בכל הקפה יש ללוויין יום ולילה משלו. בתחנת החלל הלילה תופס עד 39 אחוזים ממנה, ופחות במסלול גבוה, או כשמישור המסלול נוטה אל מול השמש. | Item 1 with a small icon (ring with a purple and an orange arc): "יום ולילה בכל הקפה: בתחנת החלל, עד 39% לילה". |
| `e3` | תאורת הלוויין ותאורת הקרקע הן שני דברים שונים. צילום באור נראה צריך קרקע מוארת, ולוויין נראה בעין רק בחלון הדמדומים. | Item 2 with a small icon (two lamps): "אור על הלוויין ואור על הקרקע: שני דברים שונים". |
| `e4` | במסלול שאינו הליוסינכרוני, שעת החליפות נודדת מיום ליום. לכן מתחלפות תקופת חושך, תקופת אור ותקופת שיא אור. | Item 3 with a small icon (slanted band of dots): "שעת החליפות נודדת: תקופת חושך, תקופת אור, תקופת שיא אור". |
| `e5` | אלה היו כל החלקים. בסיכום הפרק נחבר אותם לתשובה אחת: מתי הלוויין עובר מעליי, ולכמה זמן.<br>cues: בסיכום, מתי | Five small pictures in a row in reading order, one from each topic (wave on a map; shifted laps; gold cap; strip with ticks; ring with a purple arc). [בסיכום] they move together. [מתי] the question of the chapter under them: "מתי הלוויין עובר מעליי, ולכמה זמן?" with the kicker "סיכום הפרק". Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

### 5.7 Chapter summary: סיכום הפרק: מהמסלול אל לוח החליפות

Script: `tools/video/ch03_summary_script.py`. Poster: row `f2` at 0.95 (prediction software printing a pass table (start, end, maximum elevation) for one station).

One picture grows through the video: a list of five steps on the reading side that fills up, and a main picture that changes with each step. Every picture is a small version of one that the topic videos showed, with the same colours, so that the viewer recognises it. Example throughout: the station (420 km, 51.6°) and an observer at 32° N, 35° E.

Takes: A: s1 to a2; B: a3 to b2; C: c1 to c5; D: d1 to e2; E: f1 to g2.

**S · The question of the chapter**

Layout: s1: the question card. s2: the sky panorama of the opening video.

| Row | Caption and cue words | On screen |
|---|---|---|
| `S0` | (silent, 1.2 s) | Stars only. |
| `s1` | כל הפרק השלישי בתשובה אחת: מתי הלוויין עובר מעליי, ולכמה זמן? | The question card of the opening video: kicker "פרק 3 · סיכום", the question in large type "מתי הלוויין עובר מעליי, ולכמה זמן?". |
| `s2` | פתחנו בנקודת אור שעברה בשמי הערב, ולא חזרה לאותו מקום אחרי שעה וחצי. עכשיו אפשר להסביר למה.<br>cues: ולא, עכשיו | The sky panorama with the dashed arc of the first pass and the clock chip "+1:30". [ולא] the low second arc is drawn under it. [עכשיו] the two arcs fold down into a small thumbnail at the top and a `checkMark` appears beside it. |

**A · Step 1: the track and the inclination**

Layout: Main picture in the left two thirds (x 60 to 860). Step list on the reading side (x 900 to 1240): five rows at y = 130, 215, 300, 385, 470, number first (rightmost), then a short name. A row is C.muted until its step starts, C.text with a C.star number while it is on, and keeps a small check mark after it.

| Row | Caption and cue words | On screen |
|---|---|---|
| `a1` | ניקח את תחנת החלל, וצופה בישראל, בקו רוחב 32. התשובה בנויה מחמישה צעדים, אחד מכל נושא.<br>cues: וצופה, מחמישה | A globe with the gold ring of the station. [וצופה] a green pin at 32° N, 35° E with the label "צופה · קו רוחב 32°". [מחמישה] the five rows of the step list appear, numbers only. |
| `a2` | צעד ראשון: האם היא עוברת מעליו בכלל? הלוויין משרטט על הקרקע עקבה: עיגול נטוי על הכדור, גל על המפה.<br>cues: האם, עקבה, גל | Step 1 lights: "1 · עקבה ונטייה". [האם] a chip with a question mark between the ring and the pin. [עקבה] the orange tilted circle on the globe. [גל] a small flat map beside the globe with the same line as a wave. |
| `a3` | הנטייה קובעת את הגבולות שלה. התחנה, בנטייה של 51.6 מעלות, לא מגיעה אף פעם לקו רוחב גבוה מזה, בצפון או בדרום. קו רוחב 32 נמצא עמוק בפנים.<br>cues: הגבולות, חמישים, עמוק | The map grows. [הגבולות] dashed lines at the top and bottom of the wave. [חמישים] labels "51.6° צפון", "51.6° דרום" and the band glows. [עמוק] the line of latitude 32 through the pin, well inside the band; `checkMark` on step 1. Hold 0.4 s. |

**B · Step 2: the Earth turns under the orbit**

Layout: Same layout; the main picture is the globe and then the flat map.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T1` | (silent, 0.6 s) | The map stays. |
| `b1` | צעד שני: כדור הארץ מסתובב מתחת למסלול. בכל הקפה העקבה זזה 23 מעלות מערבה.<br>cues: מסתובב, זזה | Step 2 lights: "2 · הזזה מערבה". [מסתובב] a small globe turning under the fixed ring. [זזה] on the map lap 2 is drawn to the left of lap 1 with the gold arrow "23°". |
| `b2` | ב-15.5 הקפות ביממה היא סורקת את כל קווי האורך. לכן פעמיים ביממה, פעם בדרך צפונה ופעם בדרך דרומה, היא מגיעה אל האזור של הצופה.<br>cues: סורקת, פעמיים, צפונה, דרומה | [סורקת] the whole day of laps is drawn fast across the map, counter "15.5 הקפות". [פעמיים] chip "פעמיים ביממה". [צפונה] one lap near the pin, running up to the right, lights. [דרומה] another near the pin, running down to the right, lights; `checkMark` on step 2. Hold 0.4 s. |

**C · Step 3: line of sight; step 4: passes and series**

Layout: Same layout; side view, then the map with the green circle, then a 24-hour strip across the bottom of the main picture.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T2` | (silent, 0.6 s) | Cross-fade to a side view at the pin. |
| `c1` | צעד שלישי: היא לא חייבת לעבור בדיוק מעליו. מספיק קו ראייה.<br>cues: מספיק | Step 3 lights: "3 · תחום". The track passes beside the pin, not through it. [מספיק] a green line of sight from the pin to the satellite, label "קו ראייה". |
| `c2` | מגובה 420 ק״מ, ומעל הגבהה מינימלית של 5 מעלות, רואים את הלוויין מכל מקום שנמצא עד 1,760 ק״מ מנקודת תת-הלוויין.<br>cues: חמש, אלף | Side view (not to scale): the observer, the horizon, the satellite. [חמש] an orange arc "5°" (`angleArc`). [אלף] a `dim()` on the ground from the observer to the sub-satellite point: "1,760 ק״מ". Then the map again with the green circle of that radius around the pin. |
| `c3` | העיגול הזה רחב מספיק כדי ששתיים או שלוש הקפות רצופות יעברו בתוכו.<br>cues: ששתיים | [ששתיים] three laps in a row cross the circle and their chords turn green; `checkMark` on step 3. |
| `c4` | צעד רביעי, התשובה עצמה: כחמש חליפות ביממה, בשתי סדרות. כל חליפה נמשכת לכל היותר כשמונה דקות, ובסך הכול כחצי שעה של קשר.<br>cues: כחמש, בשתי, כשמונה, כחצי | Step 4 lights: "4 · חליפות". The 24-hour strip of the pin under the map. [כחמש] five green ticks, readout "≈ 5 חליפות ביממה". [בשתי] two braces, "שתי סדרות". [כשמונה] a tag on the widest tick: "עד ≈ 8 דקות". [כחצי] readout "≈ חצי שעה של קשר". |
| `c5` | כל השאר, יותר מ-97 אחוזים מהיממה, הוא דממה.<br>cues: דממה | [דממה] the rest of the strip turns pink (C.d at 40%) with the label "דממה: יותר מ-97%"; `checkMark` on step 4. Hold 0.5 s. |

**D · Step 5: at what hour, and in what light**

Layout: Same layout; the 60-day plot, small, and the twilight picture.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T3` | (silent, 0.6 s) | The strip stays; the map fades. |
| `d1` | צעד חמישי: באיזו שעה? השעה לא קבועה. מישור המסלול נודד, והחליפות מקדימות בכ-24 דקות בכל יום.<br>cues: לא, מקדימות | Step 5 lights: "5 · אור". The strip is copied upwards, one copy per day, and [לא] the ticks of each copy sit a little to the left of the copy below. [מקדימות] the stack turns into the small 60-day plot with its two slanted bands; chip "24 דקות ביום". |
| `d2` | לכן כל סדרה עוברת לסירוגין שבועות של תקופת שיא אור, שבהם כל החליפות שלה באור יום, ושבועות של תקופת חושך, שבהם כולן בלילה.<br>cues: שיא, חושך | The series row under the plot. [שיא] the full orange stretch, label "תקופת שיא אור". [חושך] the purple stretch, label "תקופת חושך". |
| `d3` | ומי שרוצה לראות את התחנה בעיניים, נשאר לו רק חלון הדמדומים: הקרקע חשוכה, והלוויין עדיין מואר.<br>cues: חלון, הקרקע, והלוויין | The small twilight picture (from the topic 5 video, row c3). [חלון] label "חלון הדמדומים". [הקרקע] the ground under the observer is dark. [והלוויין] the ray reaches the satellite; `checkMark` on step 5. Hold 0.5 s. |

**E · The same five steps for every satellite**

Layout: The step list turns into a chain of five chips across the top (reading order: the first on the right). Under it three 24-hour strips.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T4` | (silent, 0.6 s) | The main picture clears; the step list moves to the top and becomes a chain. |
| `e1` | זו התשובה ללוויין אחד ולמקום אחד. אבל הדרך נכונה לכל לוויין: נטייה, הזזה, תחום, חליפות, אור.<br>cues: נטייה, הזזה, תחום, חליפות, אור | The chain of five chips in reading order with arrows between them; each lights on its word: [נטייה] "נטייה", [הזזה] "הזזה", [תחום] "תחום", [חליפות] "חליפות", [אור] "אור". |
| `e2` | מה שמשתנה הוא המספרים. בגובה של לוויין GPS חליפה אחת נמשכת שעות, ובמסלול גאוסטציונרי היא לא נגמרת אף פעם.<br>cues: שעות, לא | Three 24-hour strips one under the other, each with a satellite chip: "תחנת החלל" with five thin ticks; "GPS" [שעות] with two bars about five hours long; "גאוסטציונרי" [לא] with one unbroken green bar. Hold 0.5 s. |

**F · The assumptions, and the pass table**

Layout: f1: five chips in two rows in the centre. f2, f3: a software window (x 240 to 1040, y 90 to 560).

| Row | Caption and cue words | On screen |
|---|---|---|
| `T5` | (silent, 0.6 s) | Clear. |
| `f1` | לאורך הפרק הנחנו מסלול מעגלי, כדור ארץ חלק ועגול, אופק בלי הרים, וצל בצורת גליל. את נדידת מישור המסלול קיבלנו כעובדה.<br>cues: מעגלי, כדור, אופק, וצל, נדידת | Five chips with small icons, appearing on their words: [מעגלי] "מסלול מעגלי", [כדור] "כדור ארץ חלק ועגול", [אופק] "אופק בלי הרים", [וצל] "צל בצורת גליל", [נדידת] "נדידת המישור: כעובדה". Kicker above them: "מה הנחנו". |
| `f2` | במציאות אף אחד לא מחשב חליפות ביד. תוכנת חיזוי מקבלת את נתוני המסלול העדכניים, ומפיקה לכל תחנה לוח חליפות, מדויק לשנייה.<br>cues: תוכנת, לוח | Poster. A software window. [תוכנת] its title bar "תוכנת חיזוי" and an input line "נתוני מסלול עדכניים" going in. [לוח] a table prints row by row, title "לוח חליפות", columns in reading order "התחלה", "סיום", "גובה שיא", six example rows with times to the second and a small tag "דוגמה". Poster frame at 0.95. |
| `f3` | מה שהפרק נותן הוא היכולת להבין את הלוח הזה, ולדעת מראש מה סביר שיופיע בו.<br>cues: להבין | [להבין] the rows of the table light up in two groups with braces "סדרה", "סדרה", and the highest "גובה שיא" in each group gets a small star. Hold 0.5 s. |

**G · The bridge to chapter 4**

Layout: A closing picture in the centre and `nextUp` under it.

| Row | Caption and cue words | On screen |
|---|---|---|
| `T6` | (silent, 0.6 s) | Clear. |
| `g1` | עד עכשיו המסלול היה נתון, ושאלנו מה יוצא ממנו. עכשיו אפשר להפוך את השאלה.<br>cues: להפוך | A card with an arrow in reading order: "מסלול ← חליפות ואור". [להפוך] the arrow turns around: "חליפות ואור ← מסלול?". |
| `g2` | איזה מסלול ייתן את החליפות ואת התאורה שהמשימה צריכה? איך בוחרים מסלול למשימה? זה הפרק הבא.<br>cues: איך, הפרק | The Earth with three different rings around it (low and tilted, polar, high) and a question mark. [איך] the question in large type: "איך בוחרים מסלול למשימה?". [הפרק] `nextUp(kick "הפרק הבא · פרק 4", title "סוגי מסלולים והתאמתם למשימה")`. Hold 1.6 s. |
| `END` | (silent, 0.8 s) | Veil to sky. |

## 6. Pronunciation list of the chapter

The voice guesses the reading of unvocalized Hebrew, and the speech-to-text check cannot hear a wrong reading of a homograph. So in `say` (never in the caption) these words carry full niqqud: every term of the chapter, every loanword that can be misread, and every word with a common second reading. Only the word itself is vocalized. The letters of a vocalized word are the letters of the caption, so the transcript check and the cue words still match. Each script lists its vocalized words in `MARKED`.

Before recording seven videos, record the test below once with the chosen voice and listen for every word in the table. If the voice misreads a vocalized word, try the fallback in the last paragraph of this section before changing the narration.

### 6.1 Test recording: 56 sentences that hold all 98 vocalized forms

Each line is the `say` text of one row, exactly as it goes to the voice. Together they take about 8 minutes.

1. (t2 `a5`) הַמַּפָּה מחוברת לקרקע, ולכן עָלֶיהָ הכול נִרְאֶה הפוך: הַיַּבָּשׁוֹת עומדות, וְהָעִקְבָה היא שזזה.
2. (t4 `d3`) בתוך הַסִּדְרָה מפרידה דְּמָמָה קצרה, של הַקָּפָה אחת. בין סִדְרָה לְסִדְרָה, דְּמָמָה ארוכה של שעות רבות.
3. (t4 `b2`) כְּשֶׁהָעִקְבָה עוברת בדיוק מעל התחנה, הלוויין חוֹצֶה את השמיים דרך הַזֵּנִיט. זו חֲלִיפַת זֵנִיט: עשר נקודה ארבע דקות מאופק לאופק.
4. (t2 `c5`) והכלל: כְּשֶׁמִּסְפָּר שלם של הַקָּפוֹת נכנס בדיוק בְּמִסְפָּר שלם של ימים, הָעִקְבָה חוזרת על עצמה.
5. (t4 `e3`) יַעַף הוא הַחֵלֶק בַּהַקָּפָה שבו הלוויין מצלם את המטרה. התמונות נשמרות בלוויין, ויורדות בַּחֲלִיפָה מאוחרת יותר.
6. (t1 `e3`) עִקְבַת הקרקע היא הקו שנקודת תַּת-הלוויין משרטטת: עיגול נטוי על הכדור, וגל על מַפָּה שטוחה.
7. (t4 `d2`) העיגול רחב מספיק לשתיים או שלוש הַקָּפוֹת רצופות. הַהַקָּפָה שאחריהן כבר נופלת מערבה ממנו. זו סִדְרַת חֲלִיפוֹת.
8. (t3 `e5`) הָעִקְבָה נודדת מערבה, והתחום של התחנה עומד במקום. מה קוֹרֶה כשהם נפגשים? זה הנושא הבא: חֲלִיפָה, דְּמָמָה וְיַעַף.
9. (t3 `e3`) זווית הַהַגְבָּהָה היא הגובה של הלוויין בשמיים של הַצּוֹפֶה, מאפס באופק עד תשעים בַּזֵּנִיט. היא יורדת מהר עם המרחק.
10. (summary `f1`) לאורך הפרק הנחנו מסלול מעגלי, כדור ארץ חָלָק ועגול, אופק בלי הָרִים, וְצֵל בצורת גליל. את נדידת מישור המסלול קיבלנו כעובדה.
11. (opening `d2`) השני: למה הקו הזה זז מֵהַקָּפָה לְהַקָּפָה, ותמיד לאותו כיוון.
12. (t2 `a6`) כל הַקָּפָה משרטטת עִקְבָה מערבית לקודמת. זו הֲזָזַת הָעִקְבָה מערבה.
13. (t1 `c3`) עכשיו פּוֹרְשִׂים את הכדור לְמַפָּה שטוחה. אותו עיגול בדיוק נִרְאֶה עָלֶיהָ כמו גל.
14. (t5 `b1`) רוחב הַצֵּל קבוע. מסלול גבוה הוא מעגל גדול יותר, ולכן הַצֵּל תופס ממנו חֵלֶק קטן יותר.
15. (t1 `d2`) הנטייה היא גם קו הרוחב הגבוה ביותר שֶׁהָעִקְבָה מגיעה אליו, בצפון ובדרום. לא מֵעֵבֶר לו.
16. (t2 `b5`) הַהֲזָזָה היא הַחֵלֶק של היממה הכוכבית שֶׁהַהַקָּפָה תופסת, כפול שלוש מאות ושישים מעלות.
17. (t1 `a5`) ולוויין לא חייב להסתכל ישר למטה. הזווית בין כיוון ההסתכלות שלו לבין הַנָּדִיר נקראת זווית מֵהַנָּדִיר.
18. (t5 `d3`) מכאן שלוש תקופות, לפי הַחֲלִיפוֹת של סִדְרָה אחת מעל המקום. תקופת חושך: כל הַחֲלִיפוֹת בַּסִּדְרָה קורות בלילה.
19. (t5 `a5`) בלילה הַלַּוְויָינִי הַפָּאנֵלִים לא מייצרים חשמל, והלוויין פועל מהסוללות. הוא גם מתקרר, ומתחמם שוב, בכל הַקָּפָה.
20. (t4 `e5`) עכשיו ידוע מתי הלוויין עובר, ולכמה זמן. אבל האם באותו רגע יש שָׁם אור? זה הנושא הבא: יום ולילה לַוְויָינִי ותקופות אור.
21. (t5 `b2`) בתחנת החלל, שלושים ותשעה אחוזים מֵהַהַקָּפָה. בלוויין ג׳י פי אס, פחות משמונה. ובמסלול גֵּאוֹסְטַצְיוֹנָרִי, פחות מחמישה.
22. (t1 `b4`) על הכדור, קווי האורך מתכנסים ונפגשים בַּקְּטָבִים. הַמַּפָּה השטוחה מציירת אותם מקבילים, ולכן היא מותחת לרוחב כל מה שקרוב לַקְּטָבִים.
23. (t4 `d7`) ותחנה בצפון הרחוק, בקו רוחב שבעים ושמונה, רוֹאָה את לוויין הצילום סֶנְטִינֶל שתיים בכל הַקָּפָה: ארבע עשרה או חמש עשרה חֲלִיפוֹת ביממה.
24. (t4 `a3`) שימו לב ליחס. בתחנת החלל, מעל הַגְבָּהָה של חמש מעלות, הַחֲלִיפָה הטובה ביותר נמשכת שמונה נקודה שתיים דקות, מתוך הַקָּפָה של תשעים ושתיים נקודה שמונה. פחות מתשעה אחוזים.
25. (opening `b7`) מתי הלוויין עובר מֵעָלַיי, ולכמה זמן? זו השאלה של הפרק.
26. (t1 `d4`) לונדון נמצאת בדיוק על שְׂפַת הרצועה. אוסלו כבר מחוץ לה.
27. (opening `d3`) השלישי: כמה רחוק הלוויין רוֹאֶה, ומאיזה מרחק רואים אותו מהקרקע.
28. (t4 `a4`) בזמן הַדְּמָמָה הלוויין פועל לבדו, לפי פקודות שנשלחו אליו מראש.
29. (t1 `c5`) בשיא הגבעה הלוויין נמצא בנקודה הצפונית ביותר שלו, וְשָׁם הוא נע לרגע בדיוק מזרחה.
30. (t5 `b4`) וכל זה כשהשמש נמצאת בדיוק במישור המסלול. הזווית בין השמש למישור נקראת זווית בֵּטָא.
31. (opening `d5`) והחמישי: מתי הלוויין באור, מתי הקרקע שמתחתיו באור, ולמה שעת הַמַּעֲבָר נודדת מיום ליום.
32. (t2 `c2`) למחרת היא נופלת בתוך הרווחים, כי חמש עשרה וחצי אינו מִסְפָּר שלם. הרשת מצטופפת מיום ליום.
33. (t1 `d6`) ומעל תשעים הרצועה שוב מצטמצמת, והלוויין נע מערבה, נגד הסיבוב של כדור הארץ. זה מסלול נָסוֹג.
34. (t2 `a7`) זה כמו עֵט שנע הלוך וחזור, תמיד על אותו קו, מעל תקליט מסתובב. על התקליט מצטייר בכל פעם קו חדש.
35. (t1 `a4`) לכל צוֹפֶה זֵנִיט משלו. רק כשהוא עומד בדיוק בנקודת תַּת-הלוויין, הַזֵּנִיט שלו עובר דרך הלוויין.
36. (t2 `a2`) מנקודה קבועה בחלל רואים את זה היטב: טבעת המסלול עומדת במקום, וְהַיַּבָּשׁוֹת נעות מתחתיה, מזרחה.
37. (t4 `c2`) הַיַּעַף קצר מאוד: בגובה של תחנת החלל, קצת יותר מדקה אחת. והוא נמצא במקום אחר לגמרי בַּהַקָּפָה.
38. (summary `e1`) זו התשובה ללוויין אחד ולמקום אחד. אבל הדרך נכונה לכל לוויין: נטייה, הֲזָזָה, תחום, חֲלִיפוֹת, אור.
39. (t2 `b8`) וגם מישור המסלול עצמו נודד לאט. בתחנת החלל זה מוסיף כשליש מַעֲלָה בכל הַקָּפָה. נחזור לזה בנושא חמש.
40. (summary `a1`) ניקח את תחנת החלל, וְצוֹפֶה בישראל, בקו רוחב שלושים ושתיים. התשובה בנויה מחמישה צעדים, אחד מכל נושא.
41. (summary `d1`) צעד חמישי: באיזו שעה? השעה לא קבועה. מישור המסלול נודד, וְהַחֲלִיפוֹת מקדימות בכעשרים וארבע דקות בכל יום.
42. (t1 `e2`) הַנָּדִיר יוצא מהלוויין ישר למטה, ופוגש את הקרקע בנקודת תַּת-הלוויין. הַזֵּנִיט יוצא מֵהַצּוֹפֶה ישר למעלה.
43. (t4 `e4`) חֲלִיפוֹת באות בִּסְדָרוֹת של הַקָּפוֹת רצופות, עם דְּמָמָה ארוכה ביניהן. ולוויין גבוה יותר נותן יותר חֲלִיפוֹת.
44. (t5 `e4`) במסלול שאינו הֶלְיוֹסִינְכְרוֹנִי, שעת הַחֲלִיפוֹת נודדת מיום ליום. לכן מתחלפות תקופת חושך, תקופת אור ותקופת שיא אור.
45. (summary `c4`) צעד רביעי, התשובה עצמה: כחמש חֲלִיפוֹת ביממה, בשתי סְדָרוֹת. כל חֲלִיפָה נמשכת לכל היותר כשמונה דקות, ובסך הכול כחצי שעה של קשר.
46. (t4 `c3`) לכן עובדים בשלושה שלבים: מעלים תוכנית בַּחֲלִיפָה אחת, הלוויין מצלם בַּיַּעַף ושומר בזיכרון, ומורידים את התמונות בַּחֲלִיפָה אחרת.
47. (t5 `a3`) הַחֵלֶק בַּהַקָּפָה שבו הלוויין מואר הוא היום הַלַּוְויָינִי. הַחֵלֶק שבו הוא בְּצֵל כדור הארץ הוא הלילה הַלַּוְויָינִי, או ליקוי.
48. (t4 `e2`) חֲלִיפָה היא הַחֵלֶק בַּהַקָּפָה שבו הלוויין בתחום התקשורת של התחנה, וּדְמָמָה היא כל השאר. בלוויין נמוך, חֲלִיפָה נמשכת עד כעשר דקות.
49. (t5 `d1`) ובאיזו שעה הלוויין עובר? לא באותה שעה בכל יום. מישור המסלול של תחנת החלל נודד כחמש מעלות ביום מערבה, וכיוון השמש זז כְּמַעֲלָה ביום מזרחה.
50. (t1 `e5`) אבל עצרנו את כדור הארץ, ולכן הָעִקְבָה חזרה על עצמה בכל הַקָּפָה. מה קוֹרֶה כשמשחררים אותו? זה הנושא הבא: סיבוב כדור הארץ וַהֲזָזַת הָעִקְבָה.
51. (t2 `d4`) לוויין נמוך משלים ארבע עשרה עד שש עשרה הַקָּפוֹת ביממה. וּכְשֶׁמִּסְפָּר שלם של הַקָּפוֹת נכנס בְּמִסְפָּר שלם של ימים, הָעִקְבָה חוזרת על עצמה.
52. (t4 `d1`) וכמה פעמים ביום? הָעִקְבָה זזה מערבה כעשרים ושלוש מעלות בכל הַקָּפָה, ותחום התקשורת הוא עיגול קבוע. בכל פעם שֶׁהָעִקְבָה חוֹצָה אותו, יש חֲלִיפָה.
53. (t5 `e2`) בכל הַקָּפָה יש ללוויין יום ולילה משלו. בתחנת החלל הלילה תופס עד שלושים ותשעה אחוזים ממנה, ופחות במסלול גבוה, או כשמישור המסלול נוֹטֶה אל מול השמש.
54. (t5 `d5`) ויש נטייה אחת, כתשעים ושבע מעלות, שבה מישור המסלול נודד בדיוק בקצב של השמש, והלוויין עובר מעל כל מקום באותה שעה מקומית. זה המסלול הַהֶלְיוֹסִינְכְרוֹנִי.
55. (t2 `c1`) וכמה הַקָּפוֹת ביממה? אלף ארבע מאות וארבעים דקות חלקי תשעים ושתיים נקודה שמונה: חמש עשרה וחצי הַקָּפוֹת. אחרי יממה, הָעִקְבָה פְּרוּשָׂה סביב כל כדור הארץ.
56. (t4 `b5`) ההבדל האמיתי הוא בטווח. בַּחֲלִיפַת זֵנִיט הלוויין מתקרב עד ארבע מאות ועשרים קילומטר. בַּחֲלִיפָה של עשר מעלות הוא נשאר במרחק של כאלף וחמש מאות קילומטר לפחות.

### 6.2 Every vocalized form

98 different forms, 254 entries in the seven `MARKED` lists. "Test" is the number of the sentence in 6.1 that holds the form.

| Word in `say` | Meant reading | Why it is vocalized | Rows | Test |
|---|---|---|---|---|
| בַּיַּעַף | ba-ya'af | chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly) | t4: c3 | 46 |
| הַיַּעַף | ha-ya'af | chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly) | t4: c2 | 37 |
| וְיַעַף | ve-ya'af | chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly) | t3: e5 | 8 |
| יַעַף | ya'af | chapter term 'imaging run'; the bare letters are also read ya'ef (tired) or ya'uf (will fly) | t4: c1, e3 | 5 |
| בַּחֲלִיפָה | ba-halifa | chapter term 'pass' (spelled like 'suit'); fixes the reading | t4: b3, b5, c3, e3 | 5 |
| בַּחֲלִיפַת | ba-halifat | chapter term 'pass' (spelled like 'suit'); fixes the reading | t4: b5 | 56 |
| הַחֲלִיפָה | ha-halifa | chapter term 'pass' (spelled like 'suit'); fixes the reading | t4: a3 | 24 |
| הַחֲלִיפוֹת | ha-halifot | chapter term 'pass' (spelled like 'suit'); fixes the reading | t4: b1; t5: d2, d3, e4; summary: d2, g2 | 18 |
| וְהַחֲלִיפוֹת | ve-ha-halifot | chapter term 'pass' (spelled like 'suit'); fixes the reading | summary: d1 | 41 |
| חֲלִיפָה | halifa | chapter term 'pass' (spelled like 'suit'); fixes the reading | t3: e5; t4: a1, b6, d1, e2; t5: d4; summary: c4, e2 | 8 |
| חֲלִיפוֹת | halifot | chapter term 'pass' (spelled like 'suit'); fixes the reading | t4: d2, d4, d6, d7, e4; summary: c4, e1, f2 | 7 |
| חֲלִיפַת | halifat | chapter term 'pass' (spelled like 'suit'); fixes the reading | t4: b2 | 3 |
| דְּמָמָה | demama | chapter term 'silence' (out of contact); rare word | t3: e5; t4: a2, d3, e4; summary: c5 | 2 |
| הַדְּמָמָה | ha-demama | chapter term 'silence' (out of contact); rare word | t4: a4 | 28 |
| וּדְמָמָה | u-dmama | chapter term 'silence' (out of contact); rare word | t4: e2 | 48 |
| הַצּוֹפֶה | ha-tsofe | gender homograph (masculine -e / feminine -a) | t3: e3; summary: b2 | 9 |
| וְצוֹפֶה | ve-tsofe | gender homograph (masculine -e / feminine -a) | summary: a1 | 40 |
| חוֹצֶה | hotse | gender homograph (masculine -e / feminine -a) | t4: b2 | 3 |
| חוֹצָה | hotsa | gender homograph (masculine -e / feminine -a) | t4: d1 | 52 |
| מֵהַצּוֹפֶה | me-ha-tsofe | gender homograph (masculine -e / feminine -a) | t1: e2 | 42 |
| נוֹטֶה | note | gender homograph (masculine -e / feminine -a) | t5: e2 | 53 |
| צוֹפֶה | tsofe | gender homograph (masculine -e / feminine -a) | t1: a4 | 35 |
| רוֹאֶה | ro'e | gender homograph (masculine -e / feminine -a) | opening: d3; t2: d5; t3: s1, a6, e2 | 27 |
| רוֹאָה | ro'a | gender homograph (masculine -e / feminine -a) | t4: d7 | 23 |
| עָלֶיהָ | aleha | homograph: aleha (on it) vs aliya (a rise) | t1: s1, c3; t2: a5 | 1 |
| הַחֵלֶק | ha-helek | homograph: ha-helek (the part) vs he-halak (the smooth one) | t2: b5; t4: a1, c1, e2, e3; t5: a3 | 5 |
| הַצֵּל | ha-tsel | homograph: ha-tsel (the shadow) vs hatsel (rescue!) | t5: a1, b1, b5, c3 | 14 |
| בַּהַקָּפָה | ba-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | t2: s1; t4: a1, c1, c2, e2, e3; t5: a3 | 5 |
| הַהַקָּפָה | ha-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | t4: d2 | 7 |
| הַקָּפָה | hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | opening: a4; t1: e5; t2: a3, a6, b1, b7, b8, c4, d2; t4: a3, d1, d3, d7; t5: a5, e2; summary: b1 | 2 |
| הַקָּפוֹת | hakafot | homograph: hakafa (a lap) vs ha-kafe (the coffee) | t2: c1, c3, c5, c6, d4; t4: d2, d6, e4; summary: b2, c3 | 4 |
| לְהַקָּפָה | le-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | opening: d2 | 11 |
| מֵהַהַקָּפָה | me-ha-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | t5: b2 | 21 |
| מֵהַקָּפָה | me-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | opening: d2 | 11 |
| שֶׁהַהַקָּפָה | she-ha-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | t2: b5 | 16 |
| חָלָק | halak | homograph: halak (smooth) vs helek (a part) | summary: f1 | 10 |
| הָרִים | harim | homograph: harim (mountains) vs herim (lifted) | t3: c1; summary: f1 | 10 |
| חֵלֶק | helek | homograph: helek (a part) vs halak (smooth) | t5: b1 | 14 |
| הָעִקְבָה | ha-ikva | homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading | t1: c2, d5, e4, e5; t2: a6, a8, c1, c5, d4; t3: e5; t4: b1, d1; summary: b1 | 4 |
| וְהָעִקְבָה | ve-ha-ikva | homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading | t2: a5, c4 | 1 |
| כְּשֶׁהָעִקְבָה | kshe-ha-ikva | homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading | t4: b2, b4 | 3 |
| עִקְבָה | ikva | homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading | t2: a6, c3, d2; summary: a2 | 12 |
| עִקְבַת | ikvat | homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading | t1: c1, e3 | 6 |
| שֶׁהָעִקְבָה | she-ha-ikva | homograph: ikva (track) vs Aqaba (the city); the Academy form akeva is the alternative reading | t1: d2; t4: d1 | 15 |
| קוֹרֶה | kore | homograph: kore (happens) vs kora (a beam) | t1: e5; t3: e5 | 8 |
| הַלַּוְויָינִי | ha-lavyani | homograph: lavyani (adjective, of a satellite) vs lavyanei (satellites of) | t5: a3, a5 | 19 |
| לַוְויָינִי | lavyani | homograph: lavyani (adjective, of a satellite) vs lavyanei (satellites of) | t4: e5 | 20 |
| כְּמַעֲלָה | ke-ma'ala | homograph: ma'ala (degree) vs ma'ale (ascent) | t5: d1 | 49 |
| מַעֲלָה | ma'ala | homograph: ma'ala (degree) vs ma'ale (ascent) | t2: b8; t3: c4; t5: d2 | 39 |
| הַמַּעֲבָר | ha-ma'avar | homograph: ma'avar (a passage) vs me'ever (beyond) | opening: d5 | 31 |
| הַמַּפָּה | ha-mapa | homograph: mapa (map) vs mi-po (from here) | t1: b4; t2: a5; t3: d3, d4; summary: a2 | 1 |
| לְמַפָּה | le-mapa | homograph: mapa (map) vs mi-po (from here) | t1: c3 | 13 |
| מַפָּה | mapa | homograph: mapa (map) vs mi-po (from here) | opening: d1; t1: e3 | 6 |
| מֵעֵבֶר | me'ever | homograph: me'ever (beyond) vs ma'avar (a passage) | opening: c4, e2; t1: d2; t3: a4; t4: a2 | 15 |
| בְּמִסְפָּר | be-mispar | homograph: mispar (number) vs mesaper (tells) | t2: c5, d4 | 4 |
| וּכְשֶׁמִּסְפָּר | u-khshe-mispar | homograph: mispar (number) vs mesaper (tells) | t2: d4 | 51 |
| כְּשֶׁמִּסְפָּר | kshe-mispar | homograph: mispar (number) vs mesaper (tells) | t2: c5 | 4 |
| מִסְפָּר | mispar | homograph: mispar (number) vs mesaper (tells) | t2: c2 | 32 |
| נִרְאֶה | nir'e | homograph: nir'e (looks, is seen; visible) vs nir'a (was seen) | opening: d1; t1: c2, c3; t2: a5; t5: c5, e3 | 1 |
| פּוֹרְשִׂים | porsim | homograph: porsim (spread out, with sin) vs porshim (retire) | t1: c3 | 13 |
| פְּרוּשָׂה | prusa | homograph: prusa (spread out, with sin) vs prusha | t2: c1 | 55 |
| וְשָׁם | ve-sham | homograph: sham (there) vs shem (name) | t1: c5 | 29 |
| שָׁם | sham | homograph: sham (there) vs shem (name) | t2: a3; t4: e5; t5: c3 | 20 |
| תַּת-הלוויין | tat-ha-lavyan | homograph: tat (sub-) vs tet (to give) | t1: a2, a4, a6, c1, e2, e3; t3: a2, b3, d2; summary: c2 | 6 |
| בְּצֵל | be-tsel (in the shadow of) | homograph: tsel (shadow) with a prefix vs batsal (onion) | t5: a3 | 47 |
| הַיַּבָּשׁוֹת | ha-yabashot | homograph: yabashot (continents) vs yeveshot (dry) | t2: a5 | 1 |
| וְהַיַּבָּשׁוֹת | ve-ha-yabashot | homograph: yabashot (continents) vs yeveshot (dry) | t2: a2 | 36 |
| הַנָּדִיר | ha-nadir | loanword nadir; spelled like nadir (rare) | t1: a1, a2, a5, e2 | 17 |
| מֵהַנָּדִיר | me-ha-nadir | loanword nadir; spelled like nadir (rare) | t1: a5 | 17 |
| הַפָּאנֵלִים | ha-panelim | loanword panelim (panels) | t5: a5 | 19 |
| בַּזֵּנִיט | ba-zenit | loanword zenit | t3: b2, b5, b6, e3 | 9 |
| הַזֵּנִיט | ha-zenit | loanword zenit | t1: a3, a4, e2; t4: b2 | 3 |
| זֵנִיט | zenit | loanword zenit | t1: a4; t4: b2, b5 | 3 |
| גֵּאוֹסְטַצְיוֹנָרִי | geostatsyonari | long loanword | t2: c4; t3: a6; t5: b2, b3, b6; summary: e2 | 21 |
| הַהֶלְיוֹסִינְכְרוֹנִי | ha-helyosinkhroni | long loanword | t5: d5 | 54 |
| הֶלְיוֹסִינְכְרוֹנִי | helyosinkhroni | long loanword | t5: e4 | 44 |
| מֵעָלַיי | me'alay | me'alay (above me); two yods | opening: b7; t5: e5; summary: s1 | 25 |
| בֵּטָא | beta | name of the Greek letter β | t5: b4, b5 | 30 |
| בַּקְּטָבִים | ba-ktavim | plural ktavim (poles); may be misread | t1: b4 | 22 |
| לַקְּטָבִים | la-ktavim | plural ktavim (poles); may be misread | t1: b4 | 22 |
| סֶנְטִינֶל | sentinel | proper name Sentinel | t2: c6; t4: d7 | 23 |
| בִּסְדָרוֹת | bi-sdarot | sdarot (plural of sidra); often misread sidrot | t4: e4 | 43 |
| סְדָרוֹת | sdarot | sdarot (plural of sidra); often misread sidrot | t4: d4; summary: c4 | 45 |
| שְׂפַת | sfat | sfat (the edge of), with sin | t1: d4 | 26 |
| וְצֵל | ve-tsel | short word with a prefix: ve-tsel (and a shadow) | summary: f1 | 10 |
| עֵט | et | short word: et (pen) | t2: a7 | 34 |
| בַּסִּדְרָה | ba-sidra | sidra (series) | t5: d3, d4 | 18 |
| הַסִּדְרָה | ha-sidra | sidra (series) | t4: d3 | 2 |
| לְסִדְרָה | le-sidra | sidra (series) | t4: d3 | 2 |
| סִדְרָה | sidra | sidra (series) | t4: d3; t5: d3; summary: d2 | 2 |
| סִדְרַת | sidrat | sidra (series) | t4: d2 | 7 |
| הַגְבָּהָה | hagbaha | technical term hagbaha (elevation) | t3: c2, c3, e4; t4: a3; summary: c2 | 24 |
| הַהַגְבָּהָה | ha-hagbaha | technical term hagbaha (elevation) | t2: d5; t3: b1, e3 | 9 |
| הַהֲזָזָה | ha-hazaza | technical term hazaza (shift): similar letters in a row | t2: b5, c3, d3 | 16 |
| הֲזָזָה | hazaza | technical term hazaza (shift): similar letters in a row | t2: b7; summary: e1 | 38 |
| הֲזָזַת | hazazat | technical term hazaza (shift): similar letters in a row | t2: a6 | 12 |
| וַהֲזָזַת | va-hazazat | technical term hazaza (shift): similar letters in a row | t1: e5 | 50 |
| נָסוֹג | nasog | technical term nasog (retrograde) | t1: d6, e4 | 33 |

### 6.3 Words that were avoided instead of vocalized

Some homographs were written out of the narration, because a plainer wording exists: "גדל" and "קטן" as verbs (the narration says מתרחבת, מתארך, מתקצר, מצטמצם), "שווה" (the narration says "הוא"), "מטה" (the narration gives the angle from the nadir instead), the plural "עקבות" (the narration counts "הקפות"), and the adjective "שלמה". Numbers are written in words in `say`, with decimals read as "נקודה" (92.8 is "תשעים ושתיים נקודה שמונה"), except 15.5, which is "חמש עשרה וחצי".

### 6.4 Fallbacks if the voice stumbles

- Three vocalized forms keep the full spelling of the caption with niqqud on top, which is not the standard pointed spelling: `לַוְויָינִי` and `הַלַּוְויָינִי` (standard: לַוְיָנִי), `מֵעָלַיי` (standard: מֵעָלַי), and `תַּת-הלוויין` (only the prefix is vocalized). If the voice reads them badly, send the standard pointed spelling in `say` and add the pair to `STT_SAME` if the transcript check then complains.
- If a vocalized word is read worse than the bare word, remove its niqqud in `say` for that row only and note it beside `MARKED`.
- "ג׳י פי אס" is the spoken form of GPS; the caption keeps "GPS". "סנטינל שתיים" is the spoken form of Sentinel-2.

## 7. Doubts and choices for the user

1. **The reading of "עקבה".** The scripts vocalize it `עִקְבָה`, construct `עִקְבַת` (ikva, ikvat), the reading that is usual in speech. The other candidate is the dictionary form `עֲקֵבָה`, construct `עֲקֵבַת` (akeva, akevat). A web search on 2026-12-09 did not settle which one the Academy of the Hebrew Language lists for "ground track". The word is said more than any other term in the chapter (eight forms, see 6.2), so the user should choose before the recording. A change is one edit in the private lexicon or a search and replace of the eight forms in the seven scripts.
2. **Poster rows.** `videos.json` has `{"row": "s1", "frac": 0.9}` for all seven videos. The docs modules propose: opening `b7` at 0.9; t1 `c3`; t2 `a6`; t3 `a4`; t4 `d4`; t5 `c3`; summary `f2` (all at 0.95). This plan did not edit `videos.json`.
3. **Length.** All seven are inside 2,000 to 2,600 characters of `say`, but topics 2 to 5 are at the top of the range (2,549 to 2,594) and their estimates are just over four minutes; by the chapter 1 calibration the real takes should be about 3:30. If a video must be shorter, the rows that can go without breaking the thread are: opening `b4` or `e2`; t1 `a7`; t2 `b4` or `c6`; t3 `a5`; t4 `a4` or `d5`; t5 `b6`; summary `s2` or `c3`.
4. **The hook of the opening.** The three passes are a computed example with the chapter's model for an observer at 32° N, 35° E (a pass through the zenith; 98 minutes later a pass 11° high in the north-west; 100 minutes later 1.5° high), not the passes of a real date. The narration gives no numbers for them. A sentence that the station "looks like a fast plane without blinking lights" was planned and left out: it was not found on NASA's "Spot the Station" page on 2026-12-09.
5. **"Hours go by" in the opening.** In the computed example the next high pass comes almost five hours after the third pass, with two low passes in between, and after that there is no pass at all for 13 hours. Row `b3` therefore says "hours go by until it passes high in the sky again", not "until it returns".
6. **Contact time per day.** Topic 4 of the chapter says about 33 minutes a day over a station at latitude 32 (fact log f40). An independent run for this plan, without the drift of the orbit plane, gives 32.1 minutes and 4.98 passes a day. The narration says "כ-33 דקות", as the chapter does.
7. **Length of the light and dark periods.** The text of topic 5 says each series spends about three weeks in a dark period and about three weeks in a peak light period in every cycle of about two months. The chapter's fact log (f50) still gives about 6 and 7 days, apparently for an earlier definition. The summary video says only "weeks". The fact log entry should be brought in line with the text.
8. **First takeaway of topic 5.** The chapter's takeaway says the night "מתקצר כשהמסלול גבוה יותר". In minutes this is not so (36 minutes at 420 km, 69 in the geostationary orbit), as the chapter itself explains in its note on the course book. Row `e2` of the topic 5 video says instead that the night takes up to 39 percent of the lap, and less in a high orbit. The same change may be worth making in the chapter text.
9. **Form of address.** The narration speaks in the plural ("שימו לב", "נעמוד", "תוכלו"), as asked for the videos; the chapter text speaks in the singular ("שים לב", "הזז").
10. **"סנטינל 2" and "GPS" aloud.** The narration says "סנטינל שתיים" and "ג׳י פי אס". If the user prefers "סנטינל שניים" or "סנטינל טו", it is a change in two rows (t2 `c6`, t4 `d7`).
11. **Decimals aloud.** Decimals are read with "נקודה" (23.3 is "עשרים ושלוש נקודה שלוש"). If this sounds heavy in the test recording, the rows with the most decimals are t2 `b2`, `b6`, `c1`, `d3`, t4 `a3`, `b2`, `b4` and summary `a3`; rounding on the voice only ("כמעט תשעים ושלוש דקות") is possible but then caption and voice differ.
12. **The unrolling of the globe.** Row `c3` of topic 1 asks for the globe to open into the flat map. It is the picture that explains the wave, and also the costliest new animation. The fallback (globe and map side by side, with connectors between matching points) is described in the row.
13. **The 5° to 10° rule.** The chapter's fact log says no space-agency document with this number was found; it comes from a textbook. The narration says "בדרך כלל", as the chapter does.
14. **Simplified cases shown as pictures.** The twilight picture (225 km, 81 minutes) is for an observer on the equator at the equinox with the satellite overhead, and the eclipse numbers are for the Sun in the orbit plane. The narration says so for the eclipse (row `b4` of topic 5) and not for the twilight picture; a small tag on screen ("קו המשווה, יום השוויון") covers it.

## 8. English version

The English narration is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew narration is recorded later on the same pictures. Every narrated row of the seven modules has an `en` text next to `he`, and `cues.en` holds the same number of cue words as `cues.he`, in the same order: cue k is the same picture change in both languages. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. Nothing in the Hebrew (text, `say`, cues, `hold`, `dur`, `MARKED`) was changed. Sections 1 to 7 were written when the chapter was Hebrew only and were not edited; where they name a term differently from 8.3 (the "imaging run", the "communication range"), 8.3 holds for the English labels on screen.

### 8.1 Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English estimate | Hebrew estimate | Ratio |
|---|---|---|---|---|
| `ch03_opening` | 514 | 3:59 | 3:26 | 1.16 |
| `ch03_t1` | 582 | 4:26 | 3:54 | 1.14 |
| `ch03_t2` | 606 | 4:36 | 4:03 | 1.14 |
| `ch03_t3` | 607 | 4:36 | 4:05 | 1.13 |
| `ch03_t4` | 632 | 4:45 | 4:05 | 1.16 |
| `ch03_t5` | 636 | 4:48 | 4:01 | 1.19 |
| `ch03_summary` | 516 | 3:56 | 3:28 | 1.13 |

No row and no fact was dropped. The English is 1.29 to 1.38 times the Hebrew in words, as in chapters 1 and 2. Topic 5 is the longest against the Hebrew, because its rows are dense with numbers and with terms of two or three words ("satellite night", "peak light period").

### 8.2 Titles and fixed phrases

| Hebrew | English |
|---|---|
| סרטון פתיחה: מתי הלוויין עובר מעליי? | Opening video: when does the satellite pass over me? |
| סיכום נושא 1: נדיר, זניט ועקבת הקרקע | Topic 1 summary: nadir, zenith and the ground track |
| סיכום נושא 2: סיבוב כדור הארץ והזזת העקבה | Topic 2 summary: the Earth's rotation and the shift of the track |
| סיכום נושא 3: תחום הכיסוי וזווית ההגבהה | Topic 3 summary: the footprint and the elevation angle |
| סיכום נושא 4: חליפה, דממה ויעף | Topic 4 summary: pass, silence and imaging pass |
| סיכום נושא 5: יום ולילה לווייני ותקופות אור | Topic 5 summary: satellite day and night, and light periods |
| סיכום הפרק: מהמסלול אל לוח החליפות | Chapter summary: from the orbit to the pass table |
| מתי הלוויין עובר מעליי, ולכמה זמן? | When does the satellite pass over me, and for how long? |
| סיכום קצר של הנושא ה... | A short summary of the first (second, ...) topic: |
| שלושה דברים לקחת מהנושא. | Three things to take away from this topic. |
| זה הנושא הבא: ... | That's the next topic: ... |
| כל הפרק השלישי בתשובה אחת | All of chapter three, in one answer |
| צעד ראשון ... צעד חמישי | Step one ... step five |
| זה הפרק הבא. | That's the next chapter. |
| תיבות ההעמקה | the deep dive boxes |

### 8.3 Key terms, as the narration says them

On-screen English labels should use the same words. The English terms are those of the chapter glossary (`data/30-glossary.json` to `34-glossary-t5.json`), except where the note says otherwise.

| Hebrew | English in the narration | Note |
|---|---|---|
| מסלול | orbit | |
| הקפה | lap | the glossary gives "revolution"; the narration says "lap", as in chapters 1 and 2 |
| תחנת החלל | the space station | |
| תחנת קרקע, התחנה | ground station, the station | "the station" alone follows the Hebrew "התחנה": the space station in the opening (row b5) and the summary (rows a3, d3), a ground station everywhere else |
| צופה | observer | |
| קו ראייה (ישיר) | (direct) line of sight | |
| גובה (של לוויין) | height; "four hundred twenty kilometers up" | not "altitude" |
| זמן המחזור | orbital period; "the period" | |
| נטייה | inclination | |
| מישור המסלול, מישור המשווה | the orbital plane, the equatorial plane | |
| נדיר | nadir | |
| זניט | zenith | |
| נקודת תת-הלוויין | sub-satellite point | |
| זווית מהנדיר | off-nadir angle | |
| קו רוחב, קו אורך | latitude, longitude | "lines of longitude" for the meridians; "at latitude thirty-two" |
| קו המשווה, קו גריניץ׳, הקטבים | the equator, the Greenwich meridian, the poles | |
| עקבת הקרקע, העקבה | ground track, the track | |
| עיגול נטוי, גל | tilted circle, wave | its two halves on the map: "a hill" and "a valley" |
| הכדור, מפה שטוחה | the globe, flat map | "unroll the globe into a flat map" |
| הרצועה | the band | the latitudes the track can reach |
| מסלול קוטבי, מסלול נסוג | polar orbit, retrograde orbit | |
| הזזת העקבה מערבה, ההזזה | the track's westward shift, the shift | "each lap draws a track west of the last" |
| טבעת המסלול | the orbit ring | |
| יממה כוכבית | sidereal day | |
| נדידת מישור המסלול | "the orbital plane drifts"; "the orbital plane's drift" | the glossary gives "nodal precession"; the narration never says it |
| מסלולים נמוכים | low orbits | |
| לוויין GPS | a GPS satellite | letters: G, P, S |
| לוויין גאוסטציונרי, מסלול גאוסטציונרי | geostationary satellite, geostationary orbit | |
| לוויין הצילום סנטינל 2 | the imaging satellite Sentinel two | |
| העקבה חוזרת על עצמה | the track repeats itself | |
| האופק | horizon | "the horizon of the satellite", "your horizon" |
| תחום הכיסוי | footprint | |
| כיפה | cap | |
| זווית ההגבהה | elevation angle | |
| טווח | slant range; "the range" | defined once as "the distance in a straight line from you to the satellite" |
| עוצמת האות | signal strength | |
| זווית הגבהה מינימלית, הגבהה מינימלית | minimum elevation angle, minimum elevation | |
| תחום התקשורת | coverage circle | glossary: "station coverage circle". Sections 1 to 7 call it the "communication range" |
| חליפה | pass | |
| דממה | silence | "short silence", "long silence" |
| חליפת זניט | zenith pass | |
| גובה שיא | maximum elevation | |
| יעף | imaging pass | the glossary's term. Sections 1 to 7 call it the "imaging run" (see doubt 1 in 8.5) |
| סדרת חליפות | series of passes | |
| פקודות, מידע | commands, data | |
| משימה, מטרה | mission, target | |
| בדרכו צפונה, בדרכו דרומה | heading north, heading south | |
| היום הלווייני, הלילה הלווייני | satellite day, satellite night | |
| ליקוי | eclipse | |
| צל, גליל | shadow, cylinder | "a cylindrical shadow" in the summary |
| הפאנלים, הסוללות | the solar panels, batteries | |
| זווית בטא | beta angle | |
| ימי השוויון | the equinoxes | |
| חלון הדמדומים | twilight window | |
| צילום באור נראה | imaging in visible light | |
| תקופת חושך, תקופת אור, תקופת שיא אור | dark period, light period, peak light period | |
| שעת המעבר, שעת החליפות | the pass time | "the passes come about twenty-four minutes earlier each day" |
| שעה מקומית | local time | |
| המסלול ההליוסינכרוני | the sun-synchronous orbit | |
| תוכנת חיזוי | prediction software | |
| לוח חליפות | pass table | |
| נטייה, הזזה, תחום, חליפות, אור (summary, row e1) | inclination, shift, coverage, passes, light | the five chips, one word each |

### 8.4 Rows where the English differs in emphasis or timing

1. **Numbers.** They are written as the voice says them, in the style of chapters 1 and 2, without "and": "four hundred twenty", "thirteen hundred ninety", "seventeen hundred sixty-one", "twenty-six hundred", "fourteen hundred forty", "two thousand two hundred fifty-two", "twenty thousand two hundred". Decimals with "point" ("ninety-two point eight", "fifty-one point six"); 15.5 is "fifteen and a half".
2. **Opening, row b5.** The first cue is on "exactly" ("exactly the same orbit"), so the label lands as the phrase starts and the lap counter (cue "more") starts about 1.2 seconds later, as in the Hebrew.
3. **Opening, rows s1 and b7.** The cue is the word "and" in both: the point of light appears on "and a bright point of light", and the second half of the question on "and for how long".
4. **Opening, row e2.** "The deep dive boxes" for "תיבות ההעמקה"; the site has no English name for them.
5. **Topic 1, row c1.** The cues are "travels" (the point starts to move) and "ground" (the label "ground track").
6. **Topic 2, row a6.** The term is defined as "the track's westward shift"; later rows say "the shift".
7. **Topic 2, row c3.** The second cue is on "laps" ("exactly two laps"), because "two" also occurs inside "twenty thousand two hundred" earlier in the row.
8. **Topic 2, rows b8 and c1.** "More on that in topic five" for "נחזור לזה בנושא 5"; "fifteen and a half laps".
9. **Topic 3, row a1.** "That's the horizon of the satellite", so that the cue word "horizon" is not the last word of the row.
10. **Topic 3, rows d2 to d4.** "The circle around the station is its coverage circle"; from there the narration says "it" ("On the globe, it's always a circle"). In d4 the first cue is on "three" ("three times as wide as it is tall"), about a second earlier in the row than the Hebrew cue.
11. **Topic 4, row b2.** "That's a zenith pass, lasting ten point four minutes": the word "lasting" keeps the label (cue "pass") and the timer (cue "ten") 0.8 seconds apart.
12. **Topic 4, rows c1 to c3.** "The imaging pass". Row c3 names the three steps with three verbs, which are its cues: "upload a plan in one pass; the satellite captures and stores the pictures in its imaging pass; download them in another pass".
13. **Topic 4, row d5.** "The latitude of the station" (cue "latitude"), so the third item has time on screen before the row ends.
14. **Topic 5, row a3.** The first cue is on "lit" ("when the satellite is lit"); "the satellite night, or eclipse".
15. **Topic 5, row d5.** "The sun-synchronous orbit" for "המסלול ההליוסינכרוני".
16. **Summary, row e1.** The five chips are single words, 0.4 seconds apart, as in the Hebrew: "inclination, shift, coverage, passes, light".
17. **Summary, row s2.** The row that runs longest against the Hebrew (about 4 seconds by the estimate): "We opened with a point of light in the evening sky that didn't come back to the same place an hour and a half later. Now we can explain why." Its cues are "didn't" and "Now".
18. **Rows that run clearly longer in English** (2.5 seconds or more over the Hebrew estimate): opening b1, d5, e3; topic 1 e2; topic 2 b8, d2, d5; topic 3 s1, b5, c1, e3; topic 4 a1, b2, b6, c1, c3, e3; topic 5 s1, b4, d1, e2, e3; summary s2. A picture that is timed from the end of such a row lands later in English; the cues still mark the same changes.
19. **Cues that fall close together in English** (about 0.8 seconds apart by the estimate): topic 1 a4; topic 3 a4 (Tel Aviv, Rome); topic 4 b2 and d5; topic 5 a3 (night, eclipse); summary d3. The real times come from the recording; check these rows in the first render.

### 8.5 Doubts for the English recording

1. **"Imaging pass" or "imaging run".** The chapter glossary gives "imaging pass" for "יעף", and the narration follows it. Next to "pass" (the contact with the station) the two terms sound alike, most of all in topic 4, row c3. If "imaging run" is preferred, it is a change of one word in five rows (topic 3 e5; topic 4 c1, c2, c3, e3; the cue word "imaging" in c1 stays), and the glossary's English term should then change with it.
2. **"Lap" and "the orbital plane drifts".** The glossary gives "revolution" and "nodal precession"; the narration uses the plain words, as chapters 1 and 2 do.
3. **How the voice reads** "nadir", "sidereal", "geostationary", "Sentinel two", "GPS" and "sub-satellite point". Listen for them in the first take.
4. The docs modules (`tools/video/docs/ch03_*.py`) and sections 1 to 7 of this plan still describe the videos as Hebrew only; they were not edited here.

# Chapter 2 videos: storyboard for the producer

Status: script and plan only (2026-12-09). Nothing is recorded and nothing is drawn yet. The voice is not chosen: every narration module has `VOICE = {"he": "TBD (the user is choosing the voice)"}`.

This file is the storyboard of the seven narrated videos of chapter 2 of the Apollo course ("גאומטריית מסלולים: חוקי קפלר והאלמנטים המסלוליים"). The videos are in Hebrew only. They are drawn in code (1280 x 720, every frame a pure function of time), as the chapter 1 videos were, and the voice reads the `say` text of the narration modules.

Where things are:

- The narration, one row per change on screen: `tools/video/ch02_<id>_script.py` (`ROWS`, `TAKES`, `MARKED`). It is the single source of truth for the words, the cue words and the holds. This file copies the captions and the cue words from there; if the two ever differ, the module is right.
- The description, the scene list, the poster and the fact log of each video: `tools/video/docs/ch02_<id>.py`. `make_doc.py` builds `videos/<id>.script.md` from the two once the page of the video exists.
- An estimated timeline of each video (0.47 s a word, 0.55 s a row, plus holds) is already in `videos/<id>/timeline.he.json`; it is replaced when the takes are recorded.
- The chapter itself (`content/`, `sims/`, `plan/01-sources.md`) is the reference for every picture: the videos borrow the geometry and the colours of the chapter's simulations, so that a learner who has just used a simulation recognises it in the video.

## 1. The seven videos

| Video (`videos.json`) | Slot | Hebrew title | Rows | `say` characters | Estimate | At chapter 1's pace | Poster row |
|---|---|---|---|---|---|---|---|
| `ch02_opening` | `opening` | סרטון פתיחה: שישה מספרים | 37 (31 narrated) | 2,098 | 3:27 | about 3:11 | `a5` at 0.9: the line of six numbers above the question "How do you describe a whole orbit in six numbers?" |
| `ch02_t1` | `t1` | סיכום נושא 1: האליפסה | 35 (29 narrated) | 2,489 | 3:51 | about 3:44 | `c2` at 0.97: the ellipse with its two foci, the Earth at one of them, the semi-major axis a, the distance c and the card e = c/a |
| `ch02_t2` | `t2` | סיכום נושא 2: חוקי קפלר | 31 (25 narrated) | 2,055 | 3:19 | about 3:06 | `b2` at 0.97: the Molniya ellipse cut into twelve slices of equal time and equal area, short and wide near perigee, long and narrow near apogee |
| `ch02_t3` | `t3` | סיכום נושא 3: מישור המסלול | 30 (24 narrated) | 2,060 | 3:12 | about 3:06 | `d3` at 0.97: the Earth with its equatorial plane, a tilted orbit, the line of nodes, the vernal equinox arrow and the arc of Ω up to the ascending node |
| `ch02_t4` | `t4` | סיכום נושא 4: ששת האלמנטים | 30 (24 narrated) | 2,103 | 3:09 | about 3:10 | `c2` at 0.97: one orbit in 3D around the Earth with all six elements drawn on it (a, e, i, Ω, ω, ν) and the six chips lit |
| `ch02_t5` | `t5` | סיכום נושא 5: TLE ופרופגטורים | 32 (26 narrated) | 2,413 | 3:44 | about 3:37 | `b4` at 0.97: the two lines of a TLE on a card, with the six fields of the second line in six colours and their names under them |
| `ch02_summary` | `summary` | סיכום הפרק: מהמספרים אל המסלול | 35 (28 narrated) | 2,157 | 3:23 | about 3:15 | `d4` at 0.9: the finished orbit around the Earth under the line of six coloured numbers, with the words "Six groups of digits, and a whole orbit" |

Sizes: 2,055 to 2,489 `say` characters and 30 to 37 rows a video. The estimate of `build_timeline.py --estimate` was about 10% longer than the recorded length in chapter 1; the column "at chapter 1's pace" uses the measured 0.0865 s a character plus the silent rows and holds. `videos.json` still holds a placeholder poster (`{"row": "s1", "frac": 0.9}`) for all seven: copy `POSTER_ROW` of each docs module into it when the page is built.

## 2. The visual language of the chapter

**One idea, seven times.** The chapter answers one question, how six numbers describe a whole orbit, and the videos keep one device for it from the first frame to the last:

- **The line of digits** (`99.0090 272.6745 0008546 223.1686 136.8816 14.11711747`) opens the opening video, is read field by field in topic 5 and is turned into an orbit in the chapter summary. It is always set in the number font, left to right, never mirrored. A group that has not been read yet is `C.muted`; a group that has been read takes the colour of its element.
- **The six-slot strip**: six chips in reading order (from the right in Hebrew), in three pairs: size and shape (a, e), the plane (i, Ω), the ellipse in the plane and the satellite on it (ω, ν). A slot is empty, lit, locked ("constant") or running (the anomaly). In the opening the slots carry only short Hebrew captions; from topic 3 on they carry the letters. The strip is how each topic summary shows where the learner is in the chain.
- **The page**: the ellipse is first drawn on a sheet of paper (topic 1, pins and string), the sheet is lifted off the table (topic 3), and the drawing is turned on the sheet (topic 4). Keep the same sheet (a `C.panel` rounded rectangle, the same proportions) every time.

**Colours, by token** (the chapter's own colour language, as in `plan/02-design.md` and the simulations):

| Token | Used for |
|---|---|
| `C.a` (blue) | the Earth, the equatorial plane, the semi-major axis a, the reference circle of chapter 1, the mean motion n (it stands for a) |
| `C.b` (orange) | the distance c and the foci (the pins), the velocity arrow, the line of nodes, the ascending node, Ω, the vernal equinox arrow |
| `C.c` (green) | the inclination i (and the semi-minor axis b where it is drawn) |
| `C.d` (pink) | the perigee, the argument of perigee ω, the pull of gravity, the Greenwich line, a prediction, a wrong guess that is crossed out |
| `C.e` (purple) | the apogee, the mean anomaly M (the clock hand) |
| `C.you` (gold) | the satellite, the orbit it traces, the true anomaly ν, the epoch |
| `C.text` | words on screen; the eccentricity group of the line (as in sim `t5-tle`) |
| `C.muted`, `C.ink2` | what has not been read yet, ghosts, background orbits, the dim half of a 3D line |

The velocity arrow is orange here because green is taken by the inclination; the chapter 1 videos drew velocity in green (`COL_V = C.c` in `ch01_t4.js`). See the doubts.

**Scale.** Say on screen which pictures are to scale. To scale ("בקנה מידה"): the push orbits of topic 1, the Molniya ellipse of topics 1 and 2, the orbit of NOAA 14 in 2D. Not to scale ("לא בקנה מידה"): every 3D scene (the ring is drawn at 1.6 to 1.9 Earth radii), the nested orbits of the third law, the error picture of topic 5 (1 km in height against 1,000 km along the orbit). Use the `dim` helper for every length that is named.

**Motion is the point.** A satellite on an ellipse always moves with the true timing: equal steps of the mean anomaly, solved with `kepE`, never equal steps of the angle. The Earth turns eastward under a ring that stays still. The mean-anomaly hand turns at a steady rate. These three motions carry the three ideas that a still picture cannot (the second law, the inertial plane, M against ν), so do not replace them with fades. The one exception is row c1 of the opening, where the satellite moves at a neutral pace on purpose, because the answer is not given yet.

**Hebrew layout.** Everything that follows reading order is mirrored with `X()`, `RX()` and `AL()`: the picture is on the right and its readouts, formula cards and insets on the left; lists, takeaways, timelines and rows of cards run from right to left; the six-slot strip fills from the right. Diagrams are not mirrored: orbits run counter-clockwise, the push point of topic 1 is at the left of the Earth and the perigee of the Molniya ellipse at the right (as in the simulations), north is up, the Earth turns eastward, Ω and ω grow in the direction of motion, the digits of the line and of the TLE run left to right, and graph axes keep the origin at the bottom left.

**Words on screen.** All in Hebrew, short, and taken from the chapter (the terms of the glossary). Latin letters only for the symbols (a, b, c, e, i, Ω, ω, ν, M, n, T, r, v), for TLE, SGP4, GPS, RAAN and NOAA 14, and for the word epoch beside its Hebrew name "זמן הייחוס". The narration never says a symbol's letter: it says the name of the element, so every symbol on screen needs its Hebrew name next to it the first time it appears in a video.

**Cards shared with chapter 1.** The first card of every topic summary is `topicTitle` (kicker "פרק 2 · נושא N · סיכום", the topic's title, its guiding question). The takeaways are `takeaways` with the header "שלושה דברים לקחת מהנושא" and three numbered rows, each with a small picture. The last picture carries `nextUp`. Captions are the engine's (`captions`, two lines at most).

## 3. The shared kit: `ch02_kit.js`

Loaded after `core.js` and `ch01_kit.js`. It should hold what at least two of the seven videos need:

1. **Constants and Kepler maths**: `MU = 398600.4418`, `RE` (already in `ch01_kit.js`), `kepE(M, e)`, `nuOfE(E, e)`, `eOfNu(nu, e)`, `mOfNu(nu, e)`, `rOf(a, e, nu)`, `period(a)`, `speedAt(r, a)` (vis-viva), `orbitFromBurn(h, v)` giving a, e and the two apsis radii for a horizontal speed v at height h, `periodMin(n)` and `aOfN(n)` for a mean motion. Copy them from the simulations (section 4) so that the numbers on screen are the chapter's numbers.
2. **The 2D ellipse**: one function that draws an ellipse from (focus position, a in pixels, e, rotation), wholly or up to a given true anomaly (for tracing), and returns the screen position for a given M or ν; the labelled parts (centre, foci, a, b, c, the major axis) as in `ellipseParts`; equal-time slices as in `sector`.
3. **The 3D scene**: an orthographic view (yaw, pitch, scale, centre) with the projection of `api.project` in `engine/campus.js`; `pos(r, i, Om, u)`, `ringPts`, `orbPts(a, e, i, Om, w, n)`, `planeArc`, `arcPts`, `linePts`; `line3` that splits a line into the part in front of the Earth and the equatorial disc and the part behind (drawn first and dimmer); `disc3` for the equatorial plane; `earth3(R, rot, mark)` with meridians that turn and one marked meridian (Greenwich); `arrow3`, `dot3`; labelled angle arcs for i, Ω, ω and ν; a few fixed stars and the vernal equinox arrow; a sheet of paper as a quad in the same projection.
4. **The six-slot strip**: `sixSlots(t, y, states, captions)`, each slot empty, lit, locked or running, with a letter or a short Hebrew caption; it returns the box of each slot so that a picture can be linked to it.
5. **The line of digits**: `digitLine(t, x, y, w, colours, typed)`, which draws the six groups in the number font, types them in, colours each group, draws the counting brackets and returns the box of each group.
6. **The TLE card**: the two lines in a monospaced grid of 69 columns with a column ruler, highlight spans by field (the `FIELDS` table of `sims/topic-05.js`), a field name under a field, and a magnifier that enlarges one span and can insert a ghost "0." or split a field in two.
7. **Small props**: pin, string, pencil; the sheet and the table top; a clock face with one hand; a stopwatch; a 24-hour bar cut into n laps (`dayBar`); a period bar; a calendar leaf; a lock; a magnifier; a radar dish and a telescope; a re-entry capsule; a revolving-door icon; the prediction ring and the real dot on a stretch of orbit; small graph axes with a curve.

Everything else (readouts, chips, formula cards, arrows, dimension lines, the Earth, the satellite icon, the person, check and cross marks) is already in `core.js` and `ch01_kit.js`.

## 4. What to reuse

**From `core.js`**: the tokens `C` and the fonts `F`; `T()` with a `DICT` for the screen strings; `X()`, `RX()`, `AL()` for mirroring; the timing helpers `S`, `E`, `DD`, `at`, `cue`, `lin`, `eo3`, `eio3`, `pop`, `fade`, `fadeOut`, `window01`; drawing: `grp`, `popAt`, `dot`, `circle`, `line`, `partLine`, `arrow`, `text`, `measure`, `rrect`, `chip`, `pad`, `dim`, `earth`, `sat`, `saticon`, `person`, `card`, `kicker`, `checkMark`, `crossMark`, `flame`, `bg`, `stars`; `captions` and `makeVideo`.

**From `ch01_kit.js`**: `readout` and `numChip` for every number, `vlabel` for r and v, `angleArc` for the 2D angles, `formula` and `formulaCard` (e = c/a, T² ∝ a³), `topicTitle`, `takeaways`, `itemText`, `nextUp`, `arrowP`, `fitLines`, `checkLine`, `issTop` (the tiny station of topic 5), `smooth`, `polar`.

**Geometry from the chapter's simulations** (`courses/apollo/chapters/02-orbital-elements/sims/`):

| Video | Rows | Borrow from |
|---|---|---|
| opening, t1 | the push and the stretched orbit | `topic-01.js`: sim `t1-launch`, `orbit()` and `posAt(o, nu)`; `kepE`, `nuOfE` |
| t1 | pins, string and pencil | `topic-01.js`: sim `t1-string`, `geom()` |
| t1 | a, b, c and the eccentricity slider | `topic-01.js`: `ellipseParts(ctx, C, cx, cy, A, e, labels)`, sim `t1-ecc` |
| t1 | perigee, apogee and the two heights | `topic-01.js`: sim `t1-apsides`, `radiusOf` |
| t2, summary | equal-time slices | `topic-02.js`: `sector(ctx, P, fx, fy, e, M0, M1, fill, stroke)`, sim `t2-areas` |
| t2 | the speed along the Molniya orbit | `topic-02.js`: sim `t2-speed`, `speed(r, a)`, `period(a)` |
| t2 | the third law and the race | `topic-02.js`: sims `t2-third` and `t2-same-a` |
| opening, t3, t4, summary | the 3D Earth, planes, rings and arcs | `topic-03.js`: `pos`, `ringPts`, `linePts`, `arcPts`, `line3`, `disc3`, `arrow3`, `dot3`, `earth3`, `mkView`, `plane3`, `labels3`; sims `t3-incl`, `t3-raan`, `t3-planes`, `t3-inertial` |
| t4, summary | the ellipse in 3D, ω and ν | `topic-04.js`: `rOf`, `orbPts`, `planeArc`, `mOfNu`, `tag`; sims `t4-argp`, `t4-anomaly`, `t4-six` |
| t4 | one point, four velocities | `topic-04.js`: sim `t4-state`, `orbit()` |
| t5, summary, opening | the TLE lines and their fields | `topic-05.js`: `TLE`, `FIELDS` (spans and colours), `cell` and `rectOf` of sim `t5-tle` |
| t5, summary | the day bar, n to T to a | `topic-05.js`: `periodMin(n)`, `aOfN(n)`, sim `t5-mean-motion` |
| t5, summary | the clock-only propagator, the error | `topic-05.js`: sims `t5-advance` and `t5-error`, `errKm(days, withDrag)` |

The axes of the 3D scenes are the simulations' axes: the equator is the xy-plane, north is +z, and +x points to the vernal equinox.

## 5. Storyboards, row by row

How to read a row: the row id; the caption in «»; the cue words in spoken order, numbered (the picture changes when the voice reaches the word; `cue(id, k)` in the page code); the hold after the voice, when there is one; then what is drawn, where "(1)" means "at the first cue word". Anything not tied to a cue starts with the row. Silent rows are the title beat `S0`, the section breaks `T1`, `T2`... (0.6 s) and `END`.

### 5.1 `ch02_opening` · סרטון פתיחה: שישה מספרים

Stage: dark sky (`bg`, `stars`). The line of digits is the hero of sections A and E: `digitLine` in the number font, about 1,000 px wide, centred at y = 250 in A and at y = 150 when a picture is under it. Sections B to D use one picture on the right (centre x = 880, y = 330) and readouts on the left. The six-slot strip (`sixSlots`) sits at y = 600 above the captions from b7 on; its slots show only short Hebrew captions here (גודל, צורה, נטייה, כיוון, לאן האליפסה פונה, איפה הלוויין), not the letters. No prediction question is answered on screen.

Takes: A = s1 to a5; B = b1 to b7; C = c1 to c5; D = d1 to d5; E = e1 to e5. Poster: row `a5` at 0.9.

**A · A line of six numbers**

- `S0` (silent, 1.2 s). Empty sky; a cursor blinks at the left end of where the line will be.
- `s1` · «הנה שורה אחת, מתוך קובץ שמתאר לוויין מזג אוויר.» · cues: (1) שורה
  Small tag above: "לוויין מזג אוויר · NOAA 14" (`C.muted`). (1) the line types itself left to right, digit by digit, in `C.text`: 99.0090 272.6745 0008546 223.1686 136.8816 14.11711747.
- `a1` · «שישה מספרים, בלי מילה אחת של הסבר.» · hold 0.3 s
  Six thin brackets under the six groups pop one after another, right to left, with a small counter 1 to 6. Nothing else on screen.
- `a1b` · «בעין לא מאומנת, זו סתם שורה של ספרות.»
  The digits dim to `C.muted` for a moment and flicker like noise ("just digits"), then come back.
- `a2` · «מי שיודע לקרוא אותם רואה מסלול שלם: כמה הוא גדול, כמה הוא עגול, איך הוא נטוי, לאן הוא פונה בחלל, ואיפה היה הלוויין ברגע שהשורה נכתבה.» · cues: (1) גדול (2) עגול (3) נטוי (4) לאן (5) ואיפה · hold 0.3 s
  The line rises to y = 150. Under it, a small Earth (`earth`, r = 46, `C.a`) and a faint orbit in `C.ink2`. One change per cue: (1) the orbit swells and shrinks back (size); (2) it squeezes into an ellipse and rounds again (shape); (3) the picture turns to 3D and the ring tilts (`line3`); (4) the ring swings about the Earth's axis; (5) a gold dot (`C.you`) lands on the ring. Each cue also lights one or two brackets of the line for a moment, in the element colours (see the table of colours), without labels.
- `a3` · «שורות כאלה מתפרסמות כל יום, לעשרות אלפי עצמים שמקיפים את כדור הארץ: לוויינים פעילים, לוויינים שסיימו את חייהם, ושברים.» · cues: (1) לעשרות (2) פעילים (3) ושברים
  (1) the line shrinks into one row of a scrolling wall of similar monospaced lines (invented digits, `C.muted`, 14 rows, moving up slowly); counter chip "עשרות אלפי עצמים". (2) icon of an active satellite (`saticon`, `C.you`); a dimmed one for "ended its life"; (3) a few small fragments (`C.muted` dots).
- `a4` · «כל תוכנת מעקב מתחילה מהן, וזו השפה שבה מתארים מסלול בשיחה מקצועית.» · cues: (1) השפה
  The wall keeps scrolling. A small tracking-screen frame (a rounded panel with a ground map outline and a moving dot) draws on the left; (1) a speech-bubble outline around one line: "the language".
- `a5` · «אז איך מתארים מסלול שלם בשישה מספרים?» · hold 1.4 s
  The wall folds back into the single line, centred at y = 250, full size, `C.text`. Under it the question as a title (`F.DISP`, `C.text`): "איך מתארים מסלול שלם בשישה מספרים?". Kicker above: "פרק 2 · גאומטריית מסלולים". Hold: this is the poster (no caption on the poster).

**B · From the circle to the first question**

- `T1` (silent, 0.6 s). Cross-fade: the title card fades, the Earth of chapter 1 fades in on the right.
- `b1` · «בפרק הקודם הגענו למסלול הפשוט ביותר: מעגל.» · cues: (1) מעגל
  Earth on the right (r = 120, not to scale, label "לא בקנה מידה"), (1) a circular orbit draws around it (`C.a` dashed, as the "reference circle" of the whole chapter) with a gold satellite going around counter-clockwise.
- `b2` · «מספר אחד, הגובה, קבע בו הכול: את המהירות, ואת הזמן של הקפה אחת.» · cues: (1) הגובה (2) המהירות (3) הזמן
  Left column of readouts (`readout`): (1) "גובה" lights first, alone; then two arrows from it to (2) "מהירות" and (3) "זמן הקפה", still without numbers.
- `b3` · «בגובה 420 ק״מ, למשל: 7.66 ק״מ בשנייה, והקפה בכשעה וחצי.» · cues: (1) שבע (2) והקפה · hold 0.3 s
  Numbers roll into the three readouts: "420 ק״מ"; (1) "7.66 ק״מ/ש"; (2) "≈ שעה וחצי". The satellite completes a lap during the row.
- `b4` · «אבל מעגל דורש מהירות מדויקת, בכיוון מדויק. מסלול אמיתי אף פעם אינו מעגל מושלם.» · cues: (1) מדויקת (2) אמיתי
  (1) a tag on the satellite's orange velocity arrow (`C.b`): "בדיוק המהירות הזאת, בדיוק בכיוון הזה". (2) a second, slightly egg-shaped real orbit in `C.ink2` is drawn over the dashed circle (exaggerated, label "מוגזם").
- `b5` · «אז מה קורה ללוויין שנע קצת מהר מדי?» · cues: (1) מהר
  Back to the clean circle. (1) a short flame (`flame`) behind the satellite and the velocity arrow grows a little; chip "קצת מהר מדי?". The satellite freezes at the push point (the left of the Earth, as in sim t1-launch).
- `b6` · «הוא עובר למעגל גבוה יותר? מתרחק בספירלה? או משהו אחר?» · cues: (1) למעגל (2) בספירלה (3) משהו · hold 0.6 s
  Three dashed ghost sketches in `C.muted`, each with a "?" chip, one per cue: (1) a larger circle; (2) a spiral going out; (3) an empty dashed frame "משהו אחר?". They stay; none is confirmed or crossed out.
- `b7` · «זו השאלה הראשונה של הפרק. מהתשובה נקבל שני מספרים: אחד לגודל של המסלול, ואחד לצורה שלו.» · cues: (1) לגודל (2) לצורה · hold 0.4 s
  The ghosts fade. The six-slot strip rises at the bottom, all slots empty; (1) the first slot pulses "גודל", (2) the second "צורה" (reading order: from the right).

**C · How it moves: Kepler, and a riddle**

- `T2` (silent, 0.6 s). The Earth picture slides out; the strip stays, dimmed.
- `c1` · «אחר כך נשאל איך הלוויין נע לאורך המסלול: איפה הוא מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה.» · cues: (1) מהיר (2) איטי (3) וכמה
  A satellite on a faint closed curve (an ellipse in `C.ink2`, the Earth off-centre but unlabelled). Three question chips beside it: (1) "איפה מהיר?", (2) "איפה איטי?", (3) "כמה זמן נמשכת הקפה?". The satellite moves at a constant, neutral pace (do not show the real speed-up).
- `c2` · «את התשובות מצא יוהנס קפלר, לפני יותר מ-400 שנה.» · cues: (1) קפלר (2) מארבע
  (1) a date card on the left: "יוהנס קפלר"; (2) "1609 · 1619" and a thin 400-year ruler from 1609 to "היום".
- `c3` · «הוא חקר כוכבי לכת, לא לוויינים. אבל אותם חוקים בדיוק מתארים כל לוויין שמקיף את כדור הארץ.» · cues: (1) כוכבי (2) אבל · hold 0.4 s
  (1) a small Sun (`C.you` disc) with three planets on near-circles. (2) the Sun shrinks into the Earth and the planets merge into one satellite on the same curve: "אותם חוקים".
- `c4` · «ובדרך נפגוש חידה. שני מסלולים באותו אורך מקצה לקצה: אחד עגול, ואחד מוארך וצר.» · cues: (1) עגול (2) מוארך
  Two orbits one above the other around two small Earths: (1) a circle of diameter 300 px; (2) an ellipse with the same major axis, 300 px, e = 0.7. A double arrow under each: "אותו אורך". (Geometry: same a; the Earth at the focus of each.)
- `c5` · «שני לוויינים יוצאים יחד. מי מהם ישלים הקפה ראשון?» · cues: (1) יוצאים (2) מי · hold 0.6 s
  (1) a gold satellite on each, both on the same ray from the Earth, and a stopwatch at 0:00 between them. (2) "מי ראשון?" chip with "?". They do not start: the answer is topic 2.

**D · Off the page, into space**

- `T3` (silent, 0.6 s). The riddle fades. The curve of c1 comes back, flat, on a sheet of paper.
- `d1` · «ואז נצא מהדף. מסלול לא מצויר על נייר: הוא מונח במרחב, סביב כדור שמסתובב.» · cues: (1) מהדף (2) במרחב (3) שמסתובב
  (1) the sheet lifts off a table line and tilts in 3D (`sheet3`); (2) the sheet becomes a ring around a 3D Earth (`earth3`); (3) the Earth rotates, meridians moving, the ring still.
- `d2` · «שני מספרים נוספים יגידו איך המישור שלו נטוי, ולאן הוא פונה.» · cues: (1) נטוי (2) ולאן
  The strip returns. (1) third slot pulses "נטייה" while the ring tilts a little more and back; (2) fourth slot "כיוון" while the ring swings about the axis.
- `d3` · «ונגלה למה מודדים את הכיוון הזה ביחס לכוכבים, ולא ביחס לקרקע.» · cues: (1) לכוכבים (2) לקרקע
  (1) a few fixed stars behind and an orange arrow from the Earth toward them with "?"; (2) a ground marker on the turning Earth and a pink arrow (`C.d`) to it with "?". No answer.
- `d4` · «ושני מספרים אחרונים יגידו לאן המסלול פונה בתוך המישור, ואיפה עליו נמצא הלוויין.» · cues: (1) בתוך (2) ואיפה · hold 0.3 s
  (1) the ellipse turns inside its plane (fifth slot "לאן האליפסה פונה"); (2) a gold dot runs along it (sixth slot "איפה הלוויין").
- `d5` · «שניים לגודל ולצורה, שניים למישור, שניים למקום. יחד: שישה.» · cues: (1) שניים (2) שניים (3) שניים (4) שישה · hold 0.5 s
  The picture dims; the strip moves to the centre. (1) slots 1 and 2 light with a bracket "2", (2) slots 3 and 4, (3) slots 5 and 6, (4) the big number "6" over the strip.

**E · The file, the promise, the invitation**

- `T4` (silent, 0.6 s). The strip shrinks back to the bottom.
- `e1` · «בסוף נפתח קובץ אמיתי, כזה שמתפרסם כל יום, ונקרא אותו מספר אחרי מספר.» · cues: (1) קובץ (2) ונקרא
  (1) a file card opens (two monospaced lines, the first dimmed); (2) a highlight box walks along the second line group by group, left to right.
- `e2` · «נראה איך מחשבים ממנו איפה הלוויין יהיה מחר, ולמה התחזית הזאת מתיישנת.» · cues: (1) מחר (2) מתיישנת
  A calendar leaf "היום" flips to (1) "מחר"; on a small orbit arc a pink ring (prediction, `C.d`) sits on the gold satellite. (2) more leaves flip and the pink ring slides away from the gold dot along the arc.
- `e2b` · «ובתרגיל המסכם תקבלו שורה של לוויין אחר, ותכתבו לו תעודת זהות: המסלול שלו, מהמספרים בלבד.» · cues: (1) שורה (2) תעודת · hold 0.3 s
  A card on the left, in reading order: (1) another line of digits (the capstone line of the chapter summary, dimmed), (2) an empty card titled "תעודת זהות" with six blank rows.
- `e3` · «כל מה שצריך זה הפרק הקודם, חשבון של בית ספר, וזוויות במעלות.» · cues: (1) חשבון (2) וזוויות
  Three chips in a row, right to left: "פרק 1" (appears at the start), (1) "חשבון של בית ספר", (2) "זוויות במעלות".
- `e3b` · «יש בפרק מעט נוסחאות, ואפשר להבין את כולו גם בלעדיהן.»
  A small formula glyph "ƒ" chip with "מעט נוסחאות"; the three chips stay.
- `e4` · «בסוף הפרק תחזרו אל השורה הזאת, וכל מספר בה יהפוך לתמונה.» · cues: (1) השורה (2) לתמונה · hold 0.4 s
  Everything clears. (1) the opening line returns at y = 220; (2) under each group a small empty picture frame, connected by a thin line, each frame in its element colour. The frames stay empty (the summary video fills them).
- `e5` · «מתחילים מהשאלה הראשונה: מה קורה כשהמהירות אינה בדיוק המהירות המעגלית?» · hold 1.6 s
  Card: "נושא 1 · האליפסה: צורת המסלול" (`kicker` + title), and under it the circle around the Earth with the orange push arrow at the push point, pulsing. Question text on screen: "מה קורה כשהמהירות אינה בדיוק המהירות המעגלית?".
- `END` (silent, 0.8 s). Hold the last frame; fade the caption.

### 5.2 `ch02_t1` · סיכום נושא 1: האליפסה

Stage: one 2D picture on the right (the Earth at x = 900, y = 330), readouts and cards on the left third. Section A is to scale (the orbit at 420 km is a thin gap above the Earth: draw the Earth with r = 150 px and say "בקנה מידה"), and zooms out for the 10 km/s orbit. The push point is at the left of the Earth and the motion is counter-clockwise, as in sim t1-launch (`orbit()`, `posAt(o, nu)` give the geometry for any burn speed). Section B is a sheet of paper (no Earth until b4). Sections C and D use `ellipseParts` geometry.

Takes: A = s1 to a4; B = a4b to a6; C = b1 to b5; D = c1 to c6; E = d1 to d5; F = e1 to e5. Poster: row `c2` at 0.97.

**Title**

- `S0` (silent, 1.0 s). `topicTitle`: kicker "פרק 2 · נושא 1 · סיכום", title "האליפסה: צורת המסלול".
- `s1` · «סיכום קצר של הנושא הראשון: מה קורה למסלול כשהמהירות אינה בדיוק המהירות המעגלית?» · hold 0.3 s
  The question line of the title card appears: "מה קורה למסלול כשהמהירות אינה בדיוק המהירות המעגלית?".

**A · One push stretches the circle**

- `a1` · «לוויין מקיף את כדור הארץ במעגל, בגובה 420 ק״מ. המהירות שלו: 7.66 ק״מ בשנייה.» · cues: (1) במעגל (2) שבע
  Earth (`C.a`) with (1) the circular orbit at 420 km, dashed `C.a`, and a gold satellite going around. Readouts on the left: "גובה 420 ק״מ", (2) "מהירות 7.66 ק״מ/ש". Orange velocity arrow on the satellite (`C.b`).
- `a2` · «בנקודה אחת נותנים לו דחיפה קצרה, קדימה: 8.5 ק״מ בשנייה.» · cues: (1) דחיפה (2) שמונה
  The satellite reaches the push point (left of the Earth); a `C.text` ring marks it. (1) a short flame behind the satellite and the arrow grows; (2) the speed readout rolls 7.66 to 8.5.
- `a3` · «הוא לא עובר למעגל גבוה יותר, וגם לא מתרחק בספירלה. המסלול נמתח, ונסגר.» · cues: (1) למעגל (2) בספירלה (3) נמתח · hold 0.3 s
  (1) a dashed larger circle in `C.muted` appears and gets a `crossMark`; (2) a dashed spiral, also crossed. (3) the real orbit is traced by the satellite in `C.you` line: an ellipse through the ring, closing on itself (one full lap, speed following Kepler via `kepE`). The view zooms out to fit (scale label "בקנה מידה").
- `a4` · «נקודת הדחיפה נשארת במקומה, בגובה 420 ק״מ. מה שעולה הוא הצד הנגדי: עד כ-4,500 ק״מ.» · cues: (1) נשארת (2) הנגדי (3) כארבעת
  (1) the ring at the push point pulses, tag "420 ק״מ, כמו קודם". (2) the far side of the ellipse is marked with a dot; (3) a `dim` line from the dashed circle to it: "≈ 4,500 ק״מ".
- `a4b` · «דחיפה גדולה יותר, ל-10 ק״מ בשנייה, מרימה אותו ליותר מ-32,000 ק״מ.» · cues: (1) לעשרה (2) ליותר · hold 0.3 s
  (1) the speed readout rolls to 10; the ellipse grows (animate the burn speed from 8.5 to 10 and redraw `orbit()` each frame) while the view zooms out; (2) `dim` on the far side: "יותר מ-32,000 ק״מ". The push point never moves.
- `a5` · «למה הוא חוזר? כשהוא מתרחק הוא מטפס נגד הכבידה ומאבד מהירות, כמו כדור שנזרק למעלה. בצד הנגדי הוא כבר איטי מדי, ונופל חזרה.» · cues: (1) מטפס (2) כדור (3) איטי · hold 0.3 s
  Back to the 8.5 ellipse, the satellite running on it with its orange arrow. (1) on the way out the arrow shrinks, with a small "עולה" tag; (2) inset on the left: a ball thrown up, slowing, stopping, falling (`fallY`-like, a simple parabola in time); (3) at the far point the arrow is shortest (its length follows the true speed from vis-viva: 5.31 km/s there), then it grows on the way back.
- `a6` · «בלימה עושה את אותו דבר, בכיוון ההפוך: היא מורידה את הצד הנגדי. כך מחזירים חללית הביתה.» · cues: (1) בלימה (2) מורידה (3) חללית · hold 0.5 s
  Reset to the circle. (1) a flame in front of the satellite (braking, arrow shrinks), readout 7.6; (2) the far side sinks: `dim` "≈ 200 ק״מ" under the dashed circle. A thin pink band (`C.d`) around the Earth marks "אטמוספרה" (120 km, exaggerated label); readout 7.5 and the far side dips into the band. (3) a small capsule icon follows that path down to the ground.

**B · The ellipse and its foci**

- `T1` (silent, 0.6 s). The space picture fades to a sheet of paper (a `C.panel` rounded rectangle, 620 x 420, centre right).
- `b1` · «לצורה הזאת יש שם, אליפסה, ואפשר לצייר אותה: שני נעצים, חוט רפוי, ועיפרון שמותח אותו.» · cues: (1) אליפסה (2) נעצים (3) חוט (4) ועיפרון
  (1) the word "אליפסה" as a label above the sheet. (2) two pins (`pin`, `C.b`) drop on the sheet, 200 px apart; (3) a slack string hangs between them; (4) a pencil (`C.you`) hooks the string, pulls it tight and starts to draw (geometry of sim t1-string, `geom()`).
- `b2` · «החוט לא מתארך, ולכן סכום המרחקים משני הנעצים קבוע, בכל נקודה על הקו. הנעצים הם המוקדים של האליפסה.» · cues: (1) סכום (2) המוקדים · hold 0.3 s
  The pencil goes around; the string part to the first pin is `C.a`, to the second `C.c`, each with a live length; (1) a readout on the left: the two lengths and their sum, the sum not changing. (2) labels "מוקד" on both pins.
- `b3` · «מקרבים את המוקדים זה לזה, והאליפסה מתעגלת. כשהם מתלכדים, מתקבל מעגל.» · cues: (1) מקרבים (2) מעגל
  (1) the pins slide toward each other and the curve redraws rounder; (2) they meet: a circle, one pin, label "מעגל". Then they slide apart again to the earlier spacing.
- `b4` · «ואיפה כדור הארץ? לא במרכז. הוא נמצא באחד המוקדים. זה החוק הראשון של קפלר.» · cues: (1) במרכז (2) באחד (3) החוק · hold 0.3 s
  A small Earth appears beside the sheet. (1) it tries the centre of the ellipse: a pink `crossMark`. (2) it slides onto one focus: `checkMark`; the sheet fades into sky and the ellipse becomes an orbit. (3) card on the left: "החוק הראשון של קפלר".
- `b5` · «במוקד השני אין שום דבר. הוא נקודה ריקה בחלל, שנחוצה רק כדי להגדיר את הצורה.» · cues: (1) ריקה · hold 0.4 s
  (1) the other focus is an empty dashed ring, tag "כאן אין שום דבר". Satellite going around.

**C · Semi-major axis and eccentricity**

- `T2` (silent, 0.6 s). The satellite fades; the ellipse stays (e = 0.6, horizontal major axis), and its centre gets a small cross.
- `c1` · «כדי לתאר אליפסה צריך שני מספרים. הראשון הוא חצי הציר הראשי: חצי מהאורך שלה. הוא קובע את הגודל.» · cues: (1) הראשי (2) הגודל
  The major axis is drawn end to end; (1) half of it, from the centre to the right end, thick `C.a`, label a, tag "חצי הציר הראשי". (2) the ellipse scales up and down a little at a fixed shape: "גודל".
- `c2` · «השני הוא האקסצנטריות: המרחק מהמרכז אל המוקד, חלקי חצי הציר הראשי.» · cues: (1) האקסצנטריות (2) המרחק (3) חלקי · hold 0.4 s
  (1) the word chip "אקסצנטריות". (2) the segment from the centre to the focus, thick `C.b`, label c. (3) `formulaCard` on the left: e = c / a (c in `C.b`, a in `C.a`). Hold: the poster (ellipse, both foci, the Earth on one, a, c, the card).
- `c3` · «באקסצנטריות 0 מתקבל מעגל. כשהיא מתקרבת ל-1, האליפסה נעשית ארוכה וצרה.» · cues: (1) מעגל (2) ארוכה
  A horizontal slider e from 0 to 0.9 under the picture, a fixed (as sim t1-ecc). (1) e = 0: circle, the Earth at the centre; then e runs up to 0.9: (2) long and narrow, the Earth near one end.
- `c4` · «אבל שימו לב: באקסצנטריות 0.1 כדור הארץ כבר מוזז מהמרכז בעשירית, והרוחב קטן מהאורך בחצי אחוז בלבד.» · cues: (1) מוזז (2) והרוחב
  The slider returns to 0.1. (1) the Earth is visibly off the centre cross, `dim` "a/10"; (2) a faint true circle of radius a is drawn behind for comparison and a `dim` across the short axis: "קטן ב-0.5%". To the eye, a circle.
- `c5` · «האקסצנטריות לא מודדת כמה האליפסה מעוכה. היא מודדת כמה המוקד רחוק מהמרכז.» · cues: (1) מעוכה (2) המוקד · hold 0.3 s
  Two small sketches on the left, in reading order: (1) "מעוכה?" with a squashed outline, crossed; (2) "המוקד רחוק מהמרכז" with the c segment, ticked.
- `c6` · «אצל תחנת החלל היא קטנה מאלפית. אצל לווייני מולניה: 0.74.» · cues: (1) תחנת (2) לווייני · hold 0.4 s
  Two example rows: (1) a small circular orbit, tag "תחנת החלל · קטן מ-0.001"; (2) the Molniya ellipse to scale with the Earth, tag "מולניה · 0.74".

**D · Perigee and apogee**

- `T3` (silent, 0.6 s). The Molniya ellipse of c6 grows to fill the right side (major axis horizontal, the Earth at the right focus, to scale: the Earth is small).
- `d1` · «לשני הקצוות של הציר הראשי יש שמות. הנקודה הקרובה ביותר לכדור הארץ היא הפריגיאה, והרחוקה ביותר היא האפוגיאה.» · cues: (1) הפריגיאה (2) האפוגיאה
  (1) the near end of the major axis: pink dot (`C.d`), label "פריגיאה". (2) the far end: purple dot (`C.e`), label "אפוגיאה".
- `d2` · «חצי הציר הראשי הוא הממוצע של שני המרחקים האלה.» · cues: (1) הממוצע
  Two arrows from the Earth's centre to the two points; (1) between them, on the left: "a = הממוצע של השניים" with a small bar picture (the two lengths end to end, cut in half).
- `d3` · «שימו לב: אלה מרחקים ממרכז כדור הארץ, לא גבהים. כדי לקבל גובה מחסירים 6,371 ק״מ, הרדיוס של כדור הארץ.» · cues: (1) ממרכז (2) מחסירים · hold 0.3 s
  (1) both arrows are shown starting at the Earth's centre (a small centre dot, zoom inset on the Earth). (2) the part of each arrow inside the Earth turns `C.muted` and is labelled "6,371 ק״מ"; the parts outside are the heights.
- `d4` · «במסלול מולניה, למשל: הפריגיאה בגובה 500 ק״מ בלבד, והאפוגיאה בגובה 39,880 ק״מ.» · cues: (1) הפריגיאה (2) והאפוגיאה · hold 0.3 s
  Height labels on the outside parts: (1) "500 ק״מ" at the perigee (zoom inset, since it is tiny), (2) "39,880 ק״מ" at the apogee.
- `d5` · «מספר אחד של גובה כבר לא מתאר מסלול כזה. שני מספרים, כן: חצי הציר הראשי והאקסצנטריות.» · cues: (1) שני (2) הראשי · hold 0.5 s
  A chip "גובה = ?" appears and is crossed out. (1) two chips stay: (2) "a = 26,561 ק״מ" (`C.a`) and "e = 0.74".

**E · Three takeaways, next topic**

- `T4` (silent, 0.6 s). Clear to the takeaways layout.
- `e1` · «שלושה דברים לקחת מהנושא.»
  `takeaways` header: "שלושה דברים לקחת מהנושא".
- `e2` · «שינוי מהירות בנקודה אחת משנה את הצד הנגדי של המסלול, והמסלול נשאר סגור: אליפסה.»
  Item 1 with a mini picture: the circle, the push arrow and the stretched ellipse.
- `e3` · «כדור הארץ נמצא במוקד של האליפסה, לא במרכז שלה. זה החוק הראשון של קפלר.»
  Item 2 with a mini ellipse, the Earth on a focus, the centre crossed.
- `e4` · «חצי הציר הראשי קובע את הגודל, והאקסצנטריות קובעת את הצורה. הפריגיאה והאפוגיאה הן הנקודה הקרובה והנקודה הרחוקה.» · hold 0.4 s
  Item 3 with a mini ellipse showing a, the c segment, and the pink and purple dots.
- `e5` · «אליפסה היא רק קו. איפה הלוויין נע עליה מהר, ואיפה לאט? בנושא הבא: חוקי קפלר.» · cues: (1) מהר (2) בנושא · hold 1.6 s
  The takeaways fade. An ellipse with a gold satellite standing still on it; (1) "מהר?" near the perigee, "לאט?" near the apogee. (2) `nextUp`: "הנושא הבא · חוקי קפלר".
- `END` (silent, 0.8 s). Hold.

### 5.3 `ch02_t2` · סיכום נושא 2: חוקי קפלר

Stage: the Molniya ellipse to scale (a = 26,561 km, e = 0.74; at 0.0143 px per km the major axis is 760 px and the Earth's radius 91 px) is the picture of sections B and C; the Earth at the right focus, perigee to the right of the Earth, motion counter-clockwise, as in sims t2-areas and t2-speed (`sector`, `at(th)`, `speed(r, a)`). The satellite always moves with the true timing (equal steps of M through `kepE`). Readouts on the left.

Takes: A = s1 to a4; B = b1 to b5; C = c1 to c4; D = d1 to d6; E = e1 to e5. Poster: row `b2` at 0.97.

**Title**

- `S0` (silent, 1.0 s). `topicTitle`: kicker "פרק 2 · נושא 2 · סיכום", title "חוקי קפלר: התנועה לאורך המסלול".
- `s1` · «סיכום קצר של הנושא השני: איפה הלוויין מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה?» · hold 0.3 s
  The question line: "איפה הלוויין מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה?".

**A · Three laws**

- `a1` · «אליפסה היא קו. לוויין הוא דבר שזז.» · cues: (1) קו (2) שזז
  The bare ellipse of topic 1, `C.ink2`. (1) it is traced once as a plain line; (2) a gold satellite appears and starts to move on it.
- `a2` · «את החוקים של התנועה הזאת מצא יוהנס קפלר, ממדידות של כוכבי הלכת. שלושה חוקים, ב-1609 וב-1619.» · cues: (1) קפלר (2) שלושה
  A timeline on the left half, running right to left: (1) mark "קפלר · 1609" with chips "חוק 1", "חוק 2" and a tiny Sun with planets above; (2) mark "1619" with chip "חוק 3".
- `a3` · «ב-1687 הראה ניוטון שכל השלושה נובעים מחוק הכבידה. לכן הם נכונים גם ללוויין שמקיף את כדור הארץ.» · cues: (1) ניוטון (2) ללוויין · hold 0.3 s
  (1) a third mark "ניוטון · 1687 · חוק הכבידה", and arrows from it to the three chips. (2) an arrow from the chips to the satellite on the ellipse.
- `a4` · «את החוק הראשון כבר פגשנו: המסלול הוא אליפסה, וכדור הארץ באחד המוקדים שלה.» · cues: (1) אליפסה (2) באחד · hold 0.4 s
  Chip "חוק 1" opens into a small card: (1) the ellipse, (2) the Earth on one focus, with a `checkMark` "כבר פגשנו".

**B · The second law: equal areas**

- `T1` (silent, 0.6 s). The timeline fades. The Molniya ellipse takes the right two thirds.
- `b1` · «מחלקים הקפה אחת ל-12 פרקי זמן שווים, ובכל אחד מותחים קו מכדור הארץ אל הלוויין.» · cues: (1) לשנים (2) קו
  A clock face on the left with 12 ticks. (1) each tick, a line (`C.ink2`) is drawn (2) from the Earth to the satellite, which runs one full lap during the row; twelve lines at equal times.
- `b2` · «ליד הפריגיאה הפרוסות קצרות ורחבות. ליד האפוגיאה הן ארוכות וצרות. ובכל זאת, לכולן אותו שטח.» · cues: (1) קצרות (2) ארוכות (3) שטח · hold 0.4 s
  The twelve slices fill in two alternating tints (`C.a` and `C.e` at low alpha, `sector`). (1) the slices near the perigee glow: short and wide; (2) the ones near the apogee glow: long and narrow; (3) an "=" between one of each and the same area number on both. Hold: the poster.
- `b3` · «זה החוק השני של קפלר: הקו מכדור הארץ אל הלוויין מכסה שטחים שווים בזמנים שווים.» · cues: (1) השני (2) שטחים · hold 0.3 s
  (1) card on the left: "החוק השני של קפלר"; (2) "שטחים שווים בזמנים שווים".
- `b4` · «כשהקו קצר, צריך קשת ארוכה כדי לכסות אותו שטח. לכן הלוויין מהיר כשהוא קרוב, ואיטי כשהוא רחוק.» · cues: (1) קשת (2) מהיר (3) ואיטי
  One perigee slice and one apogee slice are lifted out, side by side on the left: (1) the perigee slice, its arc highlighted `C.you` and long; (2) tag "מהיר" on it; (3) the apogee slice with a short arc, tag "איטי".
- `b5` · «המהירות הגבוהה ביותר היא בפריגיאה, והנמוכה ביותר באפוגיאה. רק במעגל היא קבועה.» · cues: (1) בפריגיאה (2) באפוגיאה (3) במעגל · hold 0.4 s
  Back on the orbit: the orange velocity arrow on the satellite, (1) longest at the pink perigee dot, (2) shortest at the purple apogee dot. (3) inset on the left: a circular orbit with 12 identical slices and a constant arrow.

**C · The Molniya orbit in numbers**

- `T2` (silent, 0.6 s). Slices fade; the ellipse and the Earth stay; a speed readout attaches to the left.
- `c1` · «במסלול מולניה, הלוויין עובר בפריגיאה ב-10.05 ק״מ בשנייה. שש שעות אחר כך, באפוגיאה: 1.49 בלבד.» · cues: (1) בעשר (2) באפוגיאה
  The satellite at the perigee: (1) readout "10.05 ק״מ/ש" (pink edge). A clock runs six hours while the satellite goes to the apogee: (2) readout "1.49 ק״מ/ש" (purple edge).
- `c2` · «פי 6.7 פחות. בדיוק כמו היחס בין שני המרחקים ממרכז כדור הארץ.» · cues: (1) פי (2) היחס · hold 0.3 s
  Two pairs of bars on the left: speeds 10.05 and 1.49 with (1) "פי 6.7"; distances from the centre 6,871 and 46,251 ק״מ with (2) the same "פי 6.7", the long and short swapped.
- `c3` · «הוא חולף ליד כדור הארץ בתוך דקות, ומשתהה ליד האפוגיאה שעות.» · cues: (1) חולף (2) ומשתהה
  (1) the satellite whips past the Earth, a minutes counter running; (2) it crawls around the apogee, an hours counter running. Same real timing, the clock sped up equally.
- `c4` · «מתוך 12 שעות של הקפה, כמעט 9 שעות הוא נמצא מעל 20,000 ק״מ. בשביל זה בחרו במסלול הזה.» · cues: (1) כמעט (2) בשביל · hold 0.5 s
  A dashed ring 20,000 km above the ground (`C.muted`), label "20,000 ק״מ". The part of the orbit above it glows `C.e`. A 12-hour bar on the left; (1) almost 9 hours of it fill in `C.e`. (2) a small antenna on the northern ground looking up (no place name).

**D · The third law: the period**

- `T3` (silent, 0.6 s). The Molniya picture fades.
- `d1` · «וכמה זמן נמשכת הקפה? על זה עונה החוק השלישי.» · cues: (1) השלישי
  A stopwatch and the word "זמן המחזור". (1) chip "החוק השלישי".
- `d2` · «זמן המחזור בריבוע גדל כמו חצי הציר הראשי בשלישית: מסלול גדול פי 4 נמשך פי 8.» · cues: (1) בריבוע (2) בשלישית (3) ארבעה · hold 0.3 s
  `formulaCard`: T² ∝ a³, (1) T² lights, (2) a³ lights. Two nested circular orbits around one Earth, radii 1 and 4 (not to scale label): (3) stopwatches "1" and "8" on them.
- `d3` · «תחנת החלל: 93 דקות. לווייני GPS, במסלול גדול כמעט פי 4: כמעט 12 שעות. הירח: כ-27 ימים.» · cues: (1) תשעים (2) לווייני (3) הירח · hold 0.3 s
  Three cards in reading order (right to left): (1) "תחנת החלל · 93 דקות"; (2) "GPS · כמעט 12 שעות" with a note "מסלול גדול כמעט פי 4"; (3) "הירח · כ-27 ימים". Each with a small orbit sized by a log scale ("לא בקנה מידה").
- `d4` · «ועכשיו שני לוויינים עם אותו חצי ציר ראשי: אחד במעגל, ואחד באליפסה מוארכת. הם יוצאים יחד.» · cues: (1) במעגל (2) באליפסה (3) יוצאים
  The race (sim t2-same-a): two orbits around one Earth with the same a: (1) a circle (`C.a`), (2) an ellipse with e = 0.6 (`C.you`), a double arrow "אותו חצי ציר ראשי" under both. (3) two satellites start on the perigee ray, a shared stopwatch starts.
- `d5` · «הלוויין שבאליפסה מקדים ליד הפריגיאה, ומפגר ליד האפוגיאה. ושניהם חוזרים לנקודת ההתחלה באותו רגע.» · cues: (1) מקדים (2) ומפגר (3) באותו · hold 0.4 s
  They run one lap with true timing: (1) the one on the ellipse gets ahead near the perigee; (2) it falls behind near the apogee; (3) both cross their start marks on the same frame and the stopwatch freezes.
- `d6` · «זמן המחזור תלוי רק בחצי הציר הראשי. לא באקסצנטריות, ולא במסה של הלוויין.» · cues: (1) רק (2) באקסצנטריות (3) במסה · hold 0.5 s
  Three chips under the stopwatch: (1) "חצי הציר הראשי" ticked; (2) "אקסצנטריות" crossed; (3) "מסה" crossed.

**E · Three takeaways, next topic**

- `T4` (silent, 0.6 s). Clear to the takeaways layout.
- `e1` · «שלושה דברים לקחת מהנושא.»
  `takeaways` header.
- `e2` · «החוק השני: שטחים שווים בזמנים שווים. הלוויין מהיר בפריגיאה ואיטי באפוגיאה.»
  Item 1 with the mini slices picture.
- `e3` · «החוק השלישי: מסלול גדול יותר נמשך יותר זמן. זמן המחזור בריבוע גדל כמו חצי הציר הראשי בשלישית.»
  Item 2 with the mini card T² ∝ a³.
- `e4` · «וזמן המחזור תלוי רק בחצי הציר הראשי: אותו גודל, אותו זמן, בכל צורה.» · hold 0.4 s
  Item 3 with the mini race (circle and ellipse, one stopwatch).
- `e5` · «עד כאן ציירנו את המסלול על דף. אבל הדף הזה נמצא במרחב. בנושא הבא: מישור המסלול.» · cues: (1) דף (2) במרחב (3) בנושא · hold 1.6 s
  (1) the ellipse on a sheet of paper; (2) the sheet lifts and tilts in 3D around an Earth; (3) `nextUp`: "הנושא הבא · מישור המסלול".
- `END` (silent, 0.8 s). Hold.

### 5.4 `ch02_t3` · סיכום נושא 3: מישור המסלול

Stage: one 3D scene on the right (centre x = 860, y = 330), drawn with the orthographic projection of the chapter's sims (`mkView`, `api.project`: yaw, pitch; equator = xy-plane, north +z, +x = the vernal equinox). Default view: yaw 35 degrees, pitch 22 degrees. Everything behind the Earth or behind the equatorial disc is drawn dimmer and first (`line3` with its back flag). Circular orbits only (r = 1.9 Earth radii, "לא בקנה מידה"). Colours: equatorial disc `C.a` at low alpha; orbit ring `C.you` line; inclination arc `C.c`; node line, ascending node and Omega `C.b`; Greenwich line `C.d`. Readouts on the left.

Takes: A = s1 to a5; B = b1 to b5; C = c1 to c4; D = d1 to d4; E = e1 to e5. Poster: row `d3` at 0.97.

**Title**

- `S0` (silent, 1.0 s). `topicTitle`: kicker "פרק 2 · נושא 3 · סיכום", title "מישור המסלול במרחב".
- `s1` · «סיכום קצר של הנושא השלישי: על איזה דף מצוירת האליפסה, ולאן הדף הזה פונה?» · hold 0.3 s
  The question line: "על איזה דף מצוירת האליפסה, ולאן הדף הזה פונה?".

**A · The page and the table**

- `a1` · «מציירים אליפסה על דף, מניחים אותו על השולחן, ומרימים קצה אחד.» · cues: (1) דף (2) השולחן (3) ומרימים
  A table top in 3D (a `C.panel` quad). (1) a sheet of paper on it with an ellipse drawn in `C.you`; (2) the sheet settles flat on the table; (3) one edge lifts: the sheet tilts by about 50 degrees about a line through the ellipse's focus.
- `a2` · «האליפסה לא השתנתה. היא רק נמצאת במקום אחר במרחב. הדף הוא מישור המסלול.» · cues: (1) אחר (2) מישור · hold 0.3 s
  The ellipse on the tilted sheet is traced again, unchanged (a ghost of the flat one stays on the table). (1) tag "אותה אליפסה, מקום אחר". (2) the table becomes the equatorial disc of a 3D Earth that fades in at the focus, and the sheet gets the label "מישור המסלול".
- `a3` · «הכבידה מושכת את הלוויין אל מרכז כדור הארץ, בתוך המישור. שום דבר לא דוחף אותו הצידה. לכן המישור עובר תמיד דרך מרכז כדור הארץ.» · cues: (1) מושכת (2) הצידה (3) דרך
  A gold satellite on the orbit. (1) a pull arrow (`C.d`) from the satellite to the Earth's centre, lying in the sheet; (2) a sideways arrow out of the sheet appears and is crossed out; (3) the sheet is shown passing through the Earth's centre (centre dot, the cut line across the Earth).
- `a4` · «והמישור שומר על הכיוון שלו במרחב. כדור הארץ מסתובב בתוכו, כמו כדור בתוך חישוק.» · cues: (1) שומר (2) מסתובב (3) חישוק · hold 0.3 s
  The sheet fades to a ring. (1) the ring stays still, with a small "lock" tag "כיוון קבוע"; (2) the Earth rotates eastward (`earth3` rot, meridians and one marked meridian moving) for the rest of the row; (3) tag "כדור בתוך חישוק".
- `a5` · «כדי לומר איך דף נטוי צריך שני מספרים: כמה הוא נטוי, ולאיזה כיוון.» · cues: (1) כמה (2) ולאיזה · hold 0.4 s
  Two empty chips on the left, in reading order: (1) "כמה?", (2) "לאיזה כיוון?".

**B · The inclination**

- `T1` (silent, 0.6 s). The Earth stops turning; view as default.
- `b1` · «המספר הראשון הוא האינקלינציה: הזווית בין מישור המסלול למישור המשווה.» · cues: (1) האינקלינציה (2) הזווית
  The equatorial disc (`disc3`, `C.a`) and the ring. (1) chip "אינקלינציה · i". (2) the green arc (`C.c`) between the disc and the ring at the node, with a live readout; the ring tilts from 0 to 51.6 degrees.
- `b2` · «בין 0 ל-90 מעלות המסלול פרוגרדי: הלוויין נע עם כיוון הסיבוב של כדור הארץ. תחנת החלל: 51.6 מעלות.» · cues: (1) פרוגרדי (2) תחנת
  i = 51.6. (1) tag "פרוגרדי"; a curved arrow on the Earth shows its rotation and an arrow on the ring the motion, the same way. (2) chip "תחנת החלל · 51.6°".
- `b3` · «ב-90 מעלות המסלול קוטבי: הוא עובר מעל שני הקטבים.» · cues: (1) קוטבי (2) הקטבים
  The ring tilts to 90: (1) tag "קוטבי"; (2) two small flags on the poles, the satellite passing over them.
- `b4` · «מעל 90 מעלות הוא רטרוגרדי: נגד כיוון הסיבוב. סנטינל 2, למשל: 98.6 מעלות.» · cues: (1) רטרוגרדי (2) סנטינל · hold 0.3 s
  The ring tilts to 98.6: (1) tag "רטרוגרדי", the motion arrow now against the rotation arrow; (2) chip "סנטינל 2 · 98.6°".
- `b5` · «הזווית נמדדת עד 180 מעלות. מסלול ב-80 מעלות ומסלול ב-100 מעלות נטויים באותה מידה, ונעים בכיוונים הפוכים.» · cues: (1) מאה (2) בשמונים (3) הפוכים · hold 0.4 s
  A half-circle scale 0 to 180 on the left with three zones (prograde `C.c`, a tick at 90, retrograde `C.d`); (1) the pointer sweeps to 180. Then two small rings side by side: (2) 80 and 100 degrees, the same tilt from the equator, (3) opposite motion arrows.

**C · The line of nodes**

- `T2` (silent, 0.6 s). Back to one ring at i = 51.6.
- `c1` · «אבל האינקלינציה לבדה לא קובעת את המישור. מסובבים אותו סביב ציר כדור הארץ, כמו דלת מסתובבת, והזווית לא משתנה.» · cues: (1) לבדה (2) מסובבים (3) דלת
  (1) the green arc and its readout get a lock: 51.6. (2) the whole ring is swung about the Earth's axis through 360 degrees, leaving ghost rings every 60 degrees (`ringPts` with different Om); (3) a small revolving-door icon on the left. The readout does not change.
- `c2` · «מישור המסלול חותך את מישור המשווה לאורך קו ישר: קו הצמתים.» · cues: (1) חותך (2) הצמתים
  One ring again. (1) the line where it cuts the disc glows; (2) it is drawn as an orange line through the Earth's centre, label "קו הצמתים".
- `c3` · «בקצה אחד שלו הלוויין חוצה את המשווה מדרום לצפון. זה הצומת העולה.» · cues: (1) מדרום (2) הצומת · hold 0.3 s
  The satellite comes around from under the disc; (1) at the crossing a small arrow "דרום ← צפון" (drawn upward); (2) an orange dot there: "הצומת העולה". The opposite end of the line is dimmed (no label).
- `c4` · «למערכת GPS יש שישה מישורים, כולם באינקלינציה של 55 מעלות. הצמתים העולים שלהם מרוחקים 60 מעלות זה מזה.» · cues: (1) שישה (2) חמישים (3) שישים · hold 0.4 s
  View from higher up (pitch 55 degrees). (1) six rings (`C.you`, thin), (2) all at 55 degrees (the green arc on one of them), (3) six orange dots on the equator, 60 degrees apart, with one `angleArc` "60°". Chip "GPS".

**D · Ω: measured from the stars**

- `T3` (silent, 0.6 s). One ring (i = 51.6), view from above the north pole, slightly tilted (pitch 60 degrees).
- `d1` · «מאיפה מודדים את הכיוון של הצומת העולה? לא מקו גריניץ׳: כדור הארץ מסתובב כ-15 מעלות בשעה, והמישור נשאר במקומו.» · cues: (1) גריניץ׳ (2) מסתובב (3) נשאר
  (1) a pink line (`C.d`) from the centre along the marked meridian: "קו גריניץ׳"; (2) the Earth turns and the pink line with it, a clock on the left counting hours and "15° בשעה"; the pink angle to the node (pink arc and a running readout) keeps changing; (3) the ring and the orange node do not move.
- `d2` · «מספר שמשתנה כל הזמן לא יכול לתאר מישור שלא זז. צריך כיוון קבוע בין הכוכבים, והוא נקרא נקודת האביב.» · cues: (1) הכוכבים (2) האביב · hold 0.3 s
  The pink arc and readout get a `crossMark`. (1) a few fixed stars around the picture, one of them marked; (2) a fixed orange arrow in the equatorial plane from the centre toward it: "נקודת האביב".
- `d3` · «מנקודת האביב מודדים מזרחה, במישור המשווה, עד הצומת העולה. זו אומגה גדולה, ובקיצור RAAN.» · cues: (1) מזרחה (2) הצומת (3) אומגה · hold 0.5 s
  (1) an orange arc (`C.b`) grows eastward (counter-clockwise from above) in the equatorial plane, starting at the vernal equinox arrow, (2) ending at the ascending node; (3) label "Ω" and a tag "RAAN". The Earth keeps turning underneath, the arc does not change. Hold: the poster (default view, pitch 30 degrees, so that the tilt of the ring is visible).
- `d4` · «האינקלינציה אומרת כמה המישור נטוי. אומגה גדולה אומרת לאיזה כיוון. שתיהן יחד קובעות את המישור.» · cues: (1) כמה (2) לאיזה (3) יחד · hold 0.4 s
  Default view. (1) the green arc i with tag "כמה נטוי"; (2) the orange arc Ω with tag "לאיזה כיוון"; (3) the ring flashes: fixed.

**E · Three takeaways, next topic**

- `T4` (silent, 0.6 s). Clear to the takeaways layout.
- `e1` · «שלושה דברים לקחת מהנושא.»
  `takeaways` header.
- `e2` · «מישור המסלול עובר דרך מרכז כדור הארץ, ושומר על הכיוון שלו ביחס לכוכבים. כדור הארץ מסתובב בתוכו.»
  Item 1 with a mini Earth turning inside a still ring.
- `e3` · «האינקלינציה היא הזווית בין המישור למשווה: עד 90 מעלות המסלול פרוגרדי, ומעל 90 רטרוגרדי.»
  Item 2 with a mini green arc and the 0 to 180 scale.
- `e4` · «אומגה גדולה היא הכיוון של הצומת העולה, והיא נמדדת מנקודת האביב, לא מהקרקע.» · hold 0.4 s
  Item 3 with a mini orange arc from the vernal equinox arrow to the node.
- `e5` · «ארבעה מספרים כבר יש לנו. חסרים שניים: לאן האליפסה פונה בתוך המישור, ואיפה הלוויין. זה הנושא הבא.» · cues: (1) ארבעה (2) שניים (3) הנושא · hold 1.6 s
  The six-slot strip in the centre: (1) four slots lit (a, e, i, Ω); (2) two empty, pulsing; (3) `nextUp`: "הנושא הבא · ששת האלמנטים".
- `END` (silent, 0.8 s). Hold.

### 5.5 `ch02_t4` · סיכום נושא 4: ששת האלמנטים

Stage: section A and C use the 3D scene of topic 3 (same view and colours) with an elliptical orbit (`orbPts(a, e, i, Om, w, n)`, `planeArc`, `tag` of sims/topic-04.js); section B uses the ellipse seen face-on (2D), Molniya shape e = 0.74, perigee to the right. Colours: perigee and small omega `C.d`; apogee and M `C.e`; satellite and nu `C.you`; Omega and node `C.b`; i `C.c`; a `C.a`. The six-slot strip is on screen through the whole video at y = 600, here with the letters a, e, i, Ω, ω, ν.

Takes: A = s1 to a5; B = b1 to b4; C = b5 to c2; D = c3 to d4; E = e1 to e5. Poster: row `c2` at 0.97.

**Title**

- `S0` (silent, 1.0 s). `topicTitle`: kicker "פרק 2 · נושא 4 · סיכום", title "ששת האלמנטים המסלוליים".
- `s1` · «סיכום קצר של הנושא הרביעי: שני מספרים אחרונים, ואז כל השישה יחד.» · hold 0.3 s
  The line: "שני מספרים אחרונים, ואז כל השישה יחד". The strip appears with four slots lit.

**A · The argument of perigee**

- `a1` · «ארבעה מספרים כבר יש לנו: שניים לאליפסה, ושניים למישור שלה.» · cues: (1) שניים (2) ושניים
  The strip: (1) slots a, e pulse with a mini ellipse above them; (2) slots i, Ω pulse with a mini tilted ring.
- `a2` · «אבל על הדף עצמו עוד אפשר לסובב את האליפסה סביב המוקד שלה, כמו סביב נעץ. כל סיבוב נותן מסלול אחר.» · cues: (1) לסובב (2) אחר
  The tilted sheet of topic 3 in 3D with an ellipse (e = 0.6) on it and a pin at the focus, where the Earth is. (1) the ellipse turns on the sheet about the pin, leaving two ghost copies; (2) tag "מסלול אחר, באותו מישור".
- `a3` · «המספר החמישי הוא ארגומנט הפריגיאה, אומגה קטנה: הזווית במישור המסלול, בכיוון התנועה, מהצומת העולה אל הפריגיאה.» · cues: (1) ארגומנט (2) מהצומת (3) אל · hold 0.3 s
  One ellipse. The orange ascending node dot on it. (1) chip "ארגומנט הפריגיאה · ω". (2) a pink arc (`C.d`, `planeArc`) grows in the orbital plane from the node, in the direction of motion (a small motion arrow), (3) to the pink perigee dot.
- `a4` · «במסלול מולניה היא 270 מעלות, וכך האפוגיאה נמצאת בנקודה הצפונית ביותר של המסלול.» · cues: (1) מאתיים (2) הצפונית
  The orbit morphs to Molniya (i = 63.4, e = 0.74, shown at a smaller scale, "לא בקנה מידה" for the Earth). (1) the pink arc runs to 270 degrees, readout "ω = 270°"; (2) the purple apogee dot sits at the top of the picture, with a "צפון" arrow.
- `a5` · «שתי אומגות, וקל להתבלבל. הגדולה נמדדת במישור המשווה ומסובבת את הדף. הקטנה נמדדת במישור המסלול ומסובבת את הציור שעל הדף.» · cues: (1) הגדולה (2) הקטנה · hold 0.4 s
  Back to the generic orbit. (1) the orange arc Ω in the blue equatorial disc, tag "מסובבת את הדף" (the whole sheet swings a little and back); (2) the pink arc ω in the orbital plane, tag "מסובבת את הציור שעל הדף" (the ellipse turns a little on the sheet and back). The node dot where they meet pulses.

**B · The anomaly**

- `T1` (silent, 0.6 s). The 3D scene turns face-on and flattens into the 2D ellipse.
- `b1` · «חמישה מספרים מתארים מסילה קבועה בחלל. אבל מסילה היא לא רכבת: צריך מספר שישי, שאומר איפה הלוויין.» · cues: (1) מסילה (2) רכבת (3) שישי
  The ellipse drawn as a double line, like a rail (1); (2) a small train-like gold dot appears on it: the satellite; (3) the sixth slot of the strip pulses.
- `b2` · «זו האנומליה האמיתית: הזווית מהפריגיאה אל הלוויין. בפריגיאה היא 0 מעלות, ובצד השני, באפוגיאה, 180.» · cues: (1) האנומליה (2) אפס (3) מאה
  (1) chip "אנומליה אמיתית · ν"; a gold line from the Earth to the satellite and a gold arc from the perigee direction. The satellite is placed at the perigee, (2) readout "0°", then at the apogee, (3) "180°".
- `b3` · «אבל היא לא מתקדמת בקצב קבוע. במסלול מולניה, רבע מזמן המחזור אחרי הפריגיאה, הלוויין כבר ב-157 מעלות.» · cues: (1) קבוע (2) רבע (3) במאה · hold 0.3 s
  A period bar on the left. The satellite starts at the perigee with true timing; (1) the gold arc grows unevenly; (2) the bar reaches one quarter and the satellite freezes; (3) readout "157°".
- `b4` · «לכן יש זווית שנייה, האנומליה הממוצעת. היא שעון: מחוג שמסתובב בקצב קבוע, ומשלים סיבוב אחד בכל הקפה.» · cues: (1) הממוצעת (2) מחוג (3) סיבוב
  (1) chip "אנומליה ממוצעת · M". (2) a dashed purple clock hand (`C.e`) from the Earth, turning at a steady rate, and a small clock face on the left with the same hand; (3) one full turn of the hand while the satellite completes its lap.
- `b5` · «השעון והלוויין נפגשים רק פעמיים בהקפה: בפריגיאה, ואחר כך באפוגיאה. במסלול מעגלי הם צמודים כל הזמן.» · cues: (1) פעמיים (2) מעגלי · hold 0.3 s
  Both run for one more lap: the gold line ahead of the hand after the perigee, behind it after the apogee; (1) flashes when they coincide at the perigee and at the apogee. (2) inset on the left: a circular orbit where the hand and the satellite line stay together.
- `b6` · «חמישה מהמספרים קבועים, והשישי משתנה כל הזמן. לכן הוא נכון רק לרגע אחד: זמן הייחוס, ה-epoch.» · cues: (1) קבועים (2) והשישי (3) הייחוס · hold 0.5 s
  The strip: (1) five slots get a small lock; (2) the sixth shows a running number; (3) a time stamp chip under it: "זמן הייחוס · epoch".

**C · All six together**

- `T2` (silent, 0.6 s). Back to the 3D scene, empty Earth with its equatorial disc.
- `c1` · «אלה ששת האלמנטים המסלוליים. חצי הציר הראשי והאקסצנטריות: הגודל והצורה.» · cues: (1) ששת (2) הגודל
  (1) title chip "ששת האלמנטים המסלוליים". The ellipse appears with its major axis; a (`C.a`) and the focus offset (`C.b`) are marked, and (2) slots a, e light.
- `c2` · «האינקלינציה ואומגה גדולה: המישור. ארגומנט הפריגיאה: הכיוון של האליפסה במישור. והאנומליה: המקום של הלוויין.» · cues: (1) המישור (2) הכיוון (3) המקום · hold 0.5 s
  (1) the green arc i and the orange arc Ω: slots i, Ω light; (2) the pink arc ω: slot ω lights; (3) the gold arc ν and the satellite: slot ν lights. Hold: the poster, all six drawn on one orbit, six slots lit, small Hebrew captions under the slots (גודל, צורה, נטייה, כיוון המישור, כיוון האליפסה, מקום הלוויין).
- `c3` · «לוויין GPS ולוויין מולניה: כמעט אותו חצי ציר ראשי, ולכן כמעט אותו זמן מחזור, כחצי יממה. כל שאר המספרים שונים, והמסלולים שונים לגמרי.» · cues: (1) ראשי (2) יממה (3) שונים · hold 0.4 s
  Two orbits side by side around two small Earths, in reading order: GPS (a circle, i = 55) and Molniya (e = 0.74, i = 63.4, ω = 270). Under each, a column of six chips. (1) the a chips are equal and glow; (2) a shared stopwatch "כחצי יממה"; (3) the other five chips of each column glow in turn: all different.

**D · The state vector**

- `T3` (silent, 0.6 s). Clear. A plain 2D view: the Earth and one satellite.
- `d1` · «למה דווקא שישה? כי אפשר לתאר את אותו לוויין בדרך אחרת לגמרי.» · cues: (1) שישה
  A big "6?" on the left. (1) it stays while the picture changes.
- `d2` · «איפה הוא נמצא: שלושה מספרים. לאן הוא נע, ובאיזו מהירות: עוד שלושה. יחד, זה וקטור המצב.» · cues: (1) שלושה (2) עוד (3) וקטור
  (1) the position arrow r from the Earth's centre (`C.text`, `vlabel` r) with three small number boxes; (2) the orange velocity arrow v with three more boxes; (3) a brace over the six boxes: "וקטור המצב".
- `d3` · «המיקום לבדו לא מספיק: מאותה נקודה, מהירויות שונות נותנות מסלולים שונים.» · cues: (1) לבדו (2) מהירויות · hold 0.3 s
  The satellite fixed at r = 8,000 km (chip). (1) the velocity arrow is hidden: "?" paths fan out. (2) four arrows from the same point, each with its path: "7.06 ק״מ/ש" a circle, "8.5" an ellipse, "6" a path that meets the ground, "10" an open path leaving the picture (geometry of sim t4-state, `orbit()`).
- `d4` · «שישה אלמנטים, או מיקום ומהירות: שני תיאורים של אותו דבר, ואפשר לעבור מאחד לשני.» · cues: (1) אלמנטים (2) מיקום (3) לעבור · hold 0.5 s
  On the left, the six slots (1); on the right, the pair r, v with its six boxes (2); (3) a two-way arrow between them, tag "אותו מידע".

**E · Three takeaways, next topic**

- `T4` (silent, 0.6 s). Clear to the takeaways layout.
- `e1` · «שלושה דברים לקחת מהנושא.»
  `takeaways` header.
- `e2` · «ארגומנט הפריגיאה מסובב את האליפסה בתוך המישור, והאנומליה אומרת איפה הלוויין עליה.»
  Item 1 with a mini orbit showing the pink arc and the gold arc.
- `e3` · «חמישה אלמנטים קבועים, ואחד משתנה. לכן תמיד מצרפים אליהם את זמן הייחוס.»
  Item 2 with five locked slots, one running, and a clock.
- `e4` · «ששת האלמנטים ווקטור המצב מכילים אותו מידע: שישה מספרים, לא פחות ולא יותר.» · hold 0.4 s
  Item 3 with the two-way arrow between six slots and r, v.
- `e5` · «מסלולים של עשרות אלפי עצמים מתפרסמים כל יום, בקובצי טקסט קצרים. בנושא הבא פותחים אחד מהם.» · cues: (1) עשרות (2) בנושא · hold 1.6 s
  (1) a wall of short monospaced text lines scrolls (as in the opening); (2) one of them is picked out; `nextUp`: "הנושא הבא · TLE ופרופגטורים".
- `END` (silent, 0.8 s). Hold.

### 5.6 `ch02_t5` · סיכום נושא 5: TLE ופרופגטורים

Stage: the TLE card is the picture of section B: two monospaced lines, 69 characters each, as wide as the screen allows (about 1,160 px, so 16.8 px per character), on a `C.panel` card centred at y = 250; the text is never mirrored. Field spans and colours come from `FIELDS` in sims/topic-05.js (epoch `C.you`, inclination `C.c`, RAAN `C.b`, eccentricity `C.text`, argument of perigee `C.d`, mean anomaly `C.e`, mean motion `C.a`); fields that are not named stay `C.muted`. Hebrew field names sit under their fields, each centred on its own field. Sections C and D put a picture on the right and readouts on the left.

Takes: A = s1 to a3; B = b1 to b6; C = c1 to c4; D = d1 to d4; E = d5 to d7; F = e1 to e5. Poster: row `b4` at 0.97.

**Title**

- `S0` (silent, 1.0 s). `topicTitle`: kicker "פרק 2 · נושא 5 · סיכום", title "TLE ופרופגטורים".
- `s1` · «סיכום קצר של הנושא החמישי: איך נראים ששת המספרים בקובץ אמיתי, ואיך מקדמים אותם בזמן?» · hold 0.3 s
  The question line: "איך נראים ששת המספרים בקובץ אמיתי, ואיך מקדמים אותם בזמן?".

**A · The element set**

- `a1` · «רשתות של תחנות מעקב עוקבות אחרי עשרות אלפי עצמים שמקיפים את כדור הארץ.» · cues: (1) עוקבות (2) עשרות
  The Earth on the right with a cloud of small dots around it (a few hundred, fixed pseudo-random, `C.muted`). On the ground a radar dish and a telescope (labels "מכ״ם", "טלסקופ"), (1) each with a thin beam that hops from dot to dot; (2) counter chip "עשרות אלפי עצמים".
- `a2` · «לכל עצם מפרסמים רשומה קצרה: ששת האלמנטים, זמן הייחוס שלהם, ומספר קטלוגי שמזהה את העצם.» · cues: (1) ששת (2) הייחוס (3) קטלוגי
  One dot turns gold and a record card opens on the left, filled in reading order: (1) six small chips (a, e, i, Ω, ω, ν); (2) a clock chip "זמן הייחוס"; (3) a tag "מספר קטלוגי · 25544" with a tiny station icon (`issTop`).
- `a3` · «רשומה כזאת נקראת סט אלמנטים. בספר הקורס היא נקראת וקטור, אבל זה לא וקטור המצב מהנושא הקודם.» · cues: (1) סט (2) וקטור (3) המצב · hold 0.4 s
  (1) the card gets its title "סט אלמנטים". (2) a second, smaller name tag hangs from it: "בספר הקורס: וקטור". (3) apart from it, a satellite with r and v arrows labelled "וקטור מצב", and a "≠" between the two.

**B · The TLE, field by field**

- `T1` (silent, 0.6 s). The record card flips over and becomes the TLE card, which grows to full width.
- `b1` · «הצורה הנפוצה ביותר שלה היא ה-TLE: שתי שורות של טקסט, 69 תווים בכל אחת, ולכל תו עמודה קבועה.» · cues: (1) שתי (2) שישים (3) עמודה
  Kicker over the card: "TLE". (1) the two lines type in, with line numbers 1 and 2 glowing; (2) a faint column ruler above and the counter "69 תווים"; (3) one character cell is boxed with a tick on the ruler: "עמודה קבועה".
- `b2` · «השורה הראשונה עונה על שתי שאלות: מי, ומתי. המספר הקטלוגי, וזמן הייחוס.» · cues: (1) מי (2) ומתי
  Line 2 dims. On line 1: (1) the catalogue number 23455 lights (`C.text`) with "מי" under it; (2) the epoch 97320.90946019 lights (`C.you`) with "מתי" under it. Small names follow: "מספר קטלוגי", "זמן הייחוס".
- `b3` · «זמן הייחוס כתוב כשתי ספרות של שנה, ואחריהן היום בשנה. כאן: היום ה-320 של 1997.» · cues: (1) שנה (2) היום (3) השלוש · hold 0.3 s
  A magnifier on the epoch field: (1) "97" splits off, tag "שנה: 1997"; (2) "320.90946019" splits off, tag "היום בשנה"; (3) the readout "היום ה-320 של 1997".
- `b4` · «השורה השנייה היא המסלול: אינקלינציה, אומגה גדולה, אקסצנטריות, ארגומנט הפריגיאה, אנומליה ממוצעת, ותנועה ממוצעת.» · cues: (1) אינקלינציה (2) אומגה (3) אקסצנטריות (4) ארגומנט (5) אנומליה (6) ותנועה · hold 0.5 s
  Line 1 dims, line 2 lights field by field, left to right, one per cue, each in its colour with its Hebrew name under it: (1) 99.0090 "אינקלינציה"; (2) 272.6745 "Ω"; (3) 0008546 "אקסצנטריות"; (4) 223.1686 "ארגומנט הפריגיאה"; (5) 136.8816 "אנומליה ממוצעת"; (6) 14.11711747 "תנועה ממוצעת". Hold: the poster.
- `b5` · «האקסצנטריות כתובה בלי האפס והנקודה שבראשה. כאן היא קטנה מאלפית: המסלול כמעט מעגלי.» · cues: (1) בלי (2) מאלפית
  Magnifier on 0008546: (1) a ghost "0." slides in front of it, "0.0008546"; (2) a tiny near-circle orbit beside it, tag "קטן מאלפית".
- `b6` · «ושניים מהשישה באים בתחפושת: אנומליה ממוצעת במקום האמיתית, ותנועה ממוצעת במקום חצי הציר הראשי.» · cues: (1) בתחפושת (2) אנומליה (3) ותנועה · hold 0.4 s
  (1) a small mask icon over two fields; (2) under 136.8816: "M במקום ν"; (3) under 14.11711747: "n במקום a".

**C · The mean motion**

- `T2` (silent, 0.6 s). The card shrinks to the top; the mean-motion field stays lit.
- `c1` · «התנועה הממוצעת היא מספר ההקפות ביממה. כאן: 14.12.» · cues: (1) ההקפות (2) ארבע
  The field 14.11711747 drops out of the card and becomes a chip "n = 14.12". (1) a 24-hour bar (`dayBar`) under it, cut into (2) 14.12 equal pieces, a small satellite icon completing a lap in each.
- `c2` · «ביממה יש 1,440 דקות. מחלקים, ומקבלים הקפה אחת ב-102 דקות.» · cues: (1) אלף (2) מחלקים (3) במאה
  Over the bar: (1) "1,440 דקות"; (2) the sum "1,440 ÷ 14.12"; (3) "= 102 דקות" over one piece.
- `c3` · «מזמן המחזור, החוק השלישי של קפלר נותן את חצי הציר הראשי: 7,232 ק״מ. כלומר גובה של כ-860 ק״מ.» · cues: (1) השלישי (2) שבעת (3) כשמונה · hold 0.3 s
  (1) a third-law card (T² ∝ a³) takes "102 דקות" in; (2) out comes "a = 7,232 ק״מ" (`C.a`), and a to-scale Earth with the orbit is drawn on the right; (3) `dim` between the ground and the orbit: "≈ 860 ק״מ".
- `c4` · «אצל תחנת החלל התנועה הממוצעת היא כ-15.5. אצל לווייני GPS: 2. אצל לוויין גאוסטציונרי: 1.» · cues: (1) כחמש (2) לווייני (3) גאוסטציונרי · hold 0.4 s
  Three day bars under each other, in reading order: (1) "תחנת החלל" cut into 15.5; (2) "GPS" cut into 2; (3) "גאוסטציונרי" one piece.

**D · Propagators and the error**

- `T3` (silent, 0.6 s). Clear. A horizontal time axis across the screen, running right to left.
- `d1` · «סט אלמנטים נכון לרגע אחד. כדי לדעת איפה הלוויין ברגע אחר צריך פרופגטור: תוכנה שמקדמת את האלמנטים בזמן.» · cues: (1) אחד (2) פרופגטור
  On the axis: (1) a pin "זמן הייחוס" with the six chips over it; a second pin "עכשיו" further on; (2) a box "פרופגטור" slides along the axis, carrying the chips from the first pin to the second.
- `d2` · «הפרופגטור הפשוט ביותר מקדם רק את השעון: האנומליה הממוצעת גדלה בקצב קבוע, וכל השאר נשאר במקומו.» · cues: (1) השעון (2) השאר
  Inside the box: five chips with locks and (1) a purple clock hand M turning at a steady rate; on a small orbit beside it the satellite advances. (2) the five locked chips pulse: unchanged.
- `d3` · «ל-TLE יש פרופגטור משלו, SGP4, שכולל את הפחיסות של כדור הארץ ואת הגרר האטמוספרי. הם זוג: המספרים חושבו בשבילו.» · cues: (1) אס (2) הפחיסות (3) הגרר (4) זוג · hold 0.3 s
  A second box with the name (1) "SGP4" and two extra inputs: (2) a flattened Earth icon "פחיסות", (3) a drag arrow against the motion "גרר". (4) a link line between the box and a small TLE card: "זוג".
- `d4` · «ומה קורה אם לא מחשבים את הגרר? ניסוי צעצוע: תחנת החלל יורדת 70 מטר ביום, והתחזית לא יודעת על זה.» · cues: (1) צעצוע (2) יורדת (3) והתחזית
  A stretch of the station's orbit, almost a straight arc over a curved ground (not to scale). The prediction: a pink ring (`C.d`); the real satellite: a gold dot, both together. (1) tag "מודל צעצוע"; (2) the gold dot's arc sinks slowly, readout "70 מ׳ ביום" (exaggerated); (3) the pink ring keeps its height.
- `d5` · «אחרי שבועיים, הטעות בגובה היא קילומטר אחד בלבד. אבל לאורך המסלול: כ-1,000 ק״מ.» · cues: (1) קילומטר (2) לאורך · hold 0.4 s
  A day counter runs to 14. (1) `dim` between the two heights: "1 ק״מ"; (2) the gold dot is far ahead of the ring along the arc: `dim` "≈ 1,000 ק״מ". Label "לא בקנה מידה". On the left a graph (axes as sim t5-error): the along-track error against the age of the TLE, curving upward (`errKm(days, false)`).
- `d6` · «מסלול נמוך יותר הוא מסלול קצר יותר. כל הקפה נגמרת קצת מוקדם מהתחזית, והפער מצטבר מהקפה להקפה.» · cues: (1) קצר (2) מוקדם (3) מצטבר
  Two concentric arcs: the lower one (1) shorter, with a stopwatch that stops a little earlier each lap (2); (3) small gap marks pile up along the arc, lap after lap.
- `d7` · «TLE אמיתי של לוויין נמוך מדויק עד כדי קילומטר בערך בזמן הייחוס, והשגיאה גדלה בקילומטר עד שלושה בכל יום. לכן משתמשים תמיד בטרי ביותר.» · cues: (1) קילומטר (2) גדלה (3) בטרי · hold 0.5 s
  A card: (1) "בזמן הייחוס: כקילומטר"; (2) "בכל יום: עוד 1 עד 3 ק״מ". Two TLE cards with dates, (3) the newer one ticked, the older one dimmed.

**E · Three takeaways, back to the line**

- `T4` (silent, 0.6 s). Clear to the takeaways layout.
- `e1` · «שלושה דברים לקחת מהנושא.»
  `takeaways` header.
- `e2` · «סט אלמנטים הוא ששת האלמנטים, זמן הייחוס ומזהה. ב-TLE הם כתובים בשתי שורות.»
  Item 1 with the mini two-line card.
- `e3` · «התנועה הממוצעת היא מספר ההקפות ביממה. ממנה מחשבים את זמן המחזור, ואת חצי הציר הראשי.»
  Item 2 with the mini day bar and "1,440 ÷ n".
- `e4` · «פרופגטור מקדם את האלמנטים בזמן. השגיאה גדלה, בעיקר לאורך המסלול, ולכן משתמשים ב-TLE הטרי ביותר.» · hold 0.4 s
  Item 3 with the mini ring-and-dot picture and the rising curve.
- `e5` · «עכשיו אפשר לחזור אל השורה שפתחה את הפרק, ולקרוא אותה מספר אחרי מספר. זה סיכום הפרק.» · cues: (1) השורה (2) סיכום · hold 1.6 s
  (1) the opening line of the chapter returns alone, all `C.muted`; (2) `nextUp`: "סיכום הפרק".
- `END` (silent, 0.8 s). Hold.

### 5.7 `ch02_summary` · סיכום הפרק: מהמספרים אל המסלול

Stage: the line of digits stays across the top of the screen (y = 110) through sections A to D, with each group turning from `C.muted` to its colour when it is read: 99.0090 `C.c`, 272.6745 `C.b`, 0008546 `C.text`, 223.1686 `C.d`, 136.8816 `C.e`, 14.11711747 `C.a`. A thin line links the group being read to the part of the picture it builds. The orbit of NOAA 14 is built on the right, first in 2D (section B), then in 3D (C and D): i = 99.009, Omega = 272.6745, omega = 223.1686, M = 136.8816 degrees, a = 7,232 km (in 3D draw the ring at 1.6 Earth radii, "לא בקנה מידה"). The four question chips are a column on the far right; the active one is lit.

Takes: A = s1 to b1; B = b2 to b5; C = c1 to c3; D = d1 to d5; E = e1 to e4; F = f1 to f4. Poster: row `d4` at 0.9.

**Title and the question**

- `S0` (silent, 1.2 s). Kicker "פרק 2 · סיכום" and the title "מהמספרים אל המסלול".
- `s1` · «כל הפרק השני, בשורה אחת של מספרים.» · hold 0.3 s
  The line types in under the title, `C.muted`.
- `a1` · «זו השורה שפתחה את הפרק, והשאלה שלו: איך מתארים מסלול שלם בשישה מספרים?» · cues: (1) השורה (2) איך
  The title leaves; (1) the line moves to the top; (2) the guiding question under it: "איך מתארים מסלול שלם בשישה מספרים?".
- `a2` · «התשובה: שואלים ארבע שאלות, ועונים על כל אחת במספר אחד או בשניים.» · cues: (1) ארבע (2) במספר
  (1) the count "4" and four empty chips drop into a column on the right; (2) small slots "1 או 2 מספרים" beside each.
- `a2b` · «מה הגודל והצורה, באיזה מישור, לאן האליפסה פונה, ואיפה הלוויין.» · cues: (1) הגודל (2) מישור (3) לאן (4) ואיפה
  The four chips get their text, one per cue: (1) "גודל וצורה", (2) "המישור", (3) "לאן האליפסה פונה", (4) "איפה הלוויין".
- `a3` · «קוראים את השורה, ובונים ממנה את המסלול.» · cues: (1) ובונים · hold 0.4 s
  A small Earth alone on the stage; (1) a dotted placeholder orbit, to be built.

**B · First question: size and shape**

- `T1` (silent, 0.6 s). Chip 1 lights.
- `b1` · «שאלה ראשונה: מה הגודל והצורה? מסלול סגור הוא אליפסה, וכדור הארץ נמצא באחד המוקדים שלה.» · cues: (1) הגודל (2) אליפסה (3) באחד
  (1) chip 1 pulses. (2) a generic ellipse (exaggerated, e = 0.5) around the Earth, (3) the Earth on one focus, the other focus an empty ring.
- `b2` · «הגודל מסתתר במספר האחרון: 14.12 הקפות ביממה. כלומר הקפה אחת ב-102 דקות.» · cues: (1) האחרון (2) כלומר
  (1) the last group 14.11711747 turns `C.a` and a copy drops into a day bar cut into 14.12 laps; (2) "102 דקות" over one piece.
- `b3` · «לפי החוק השלישי של קפלר, זמן המחזור קובע את חצי הציר הראשי: 7,232 ק״מ.» · cues: (1) השלישי (2) שבעת · hold 0.3 s
  (1) third-law card: 102 דקות in, (2) "a = 7,232 ק״מ" out; the exaggerated ellipse rescales into the true orbit, to scale with the Earth (about 860 km up: a thin shell).
- `b4` · «הצורה: אקסצנטריות קטנה מאלפית. המוקד רחוק מהמרכז רק כ-6 ק״מ, והמסלול כמעט מעגל.» · cues: (1) אקסצנטריות (2) המוקד (3) מעגל
  (1) the third group 0008546 turns `C.text`, becomes "0.0008546". (2) a magnifier at the Earth's centre: two crosses, the centre of the orbit and the focus, `dim` "≈ 6 ק״מ"; (3) the whole orbit flashes: "כמעט מעגל".
- `b5` · «במסלול מוארך יותר היינו רואים את החוק השני: מהר ליד הפריגיאה, לאט ליד האפוגיאה.» · cues: (1) מוארך (2) מהר (3) לאט · hold 0.4 s
  Inset on the left: (1) an elongated orbit, (2) a satellite fast near the pink perigee, (3) slow near the purple apogee (true timing). Tag "החוק השני".

**C · Second question: the plane**

- `T2` (silent, 0.6 s). Chip 2 lights; the picture turns to 3D (the equatorial disc fades in).
- `c1` · «שאלה שנייה: באיזה מישור? האינקלינציה כאן 99 מעלות: מסלול כמעט קוטבי, ורטרוגרדי.» · cues: (1) מישור (2) תשעים (3) קוטבי
  (1) chip 2 pulses. (2) the first group 99.0090 turns `C.c`; the ring tilts from 0 to 99 degrees with the green arc and a live readout; (3) tags "כמעט קוטבי", "רטרוגרדי" and the motion arrow against the Earth's rotation arrow.
- `c2` · «אומגה גדולה: הצומת העולה נמצא 272.7 מעלות מזרחה מנקודת האביב.» · cues: (1) הצומת (2) מאתיים
  The second group 272.6745 turns `C.b`. The fixed vernal equinox arrow in the equatorial plane; (1) the orange ascending node dot; (2) an orange arc eastward from the arrow to the node, running up to 272.7 degrees (more than three quarters of a turn).
- `c2b` · «האינקלינציה אומרת כמה המישור נטוי, ואומגה גדולה אומרת לאיזה כיוון.» · cues: (1) כמה (2) לאיזה
  Two tags: (1) on the green arc "כמה נטוי"; (2) on the orange arc "לאיזה כיוון".
- `c3` · «המישור הזה קבוע ביחס לכוכבים, וכדור הארץ מסתובב בתוכו.» · cues: (1) קבוע (2) מסתובב · hold 0.4 s
  (1) a few fixed stars; the ring gets a lock tag; (2) the Earth turns inside it for the rest of the row.

**D · Third and fourth questions**

- `T3` (silent, 0.6 s). Chip 3 lights.
- `d1` · «שאלה שלישית: לאן האליפסה פונה בתוך המישור? ארגומנט הפריגיאה: 223.2 מעלות אחרי הצומת העולה.» · cues: (1) לאן (2) ארגומנט (3) מאתיים
  (1) chip 3 pulses. (2) the fourth group 223.1686 turns `C.d`; (3) a pink arc in the orbital plane from the ascending node, in the direction of motion, 223.2 degrees, to a pink tick on the ring: the perigee (only a tick, the orbit is nearly a circle).
- `d2` · «שאלה רביעית: איפה הלוויין? האנומליה הממוצעת, 136.9 מעלות: עברו 38 אחוזים מזמן המחזור מאז הפריגיאה.» · cues: (1) איפה (2) האנומליה (3) עברו
  Chip 4 lights. (1) the fifth group 136.8816 turns `C.e`; (2) a purple arc from the perigee tick, 136.9 degrees on, and the gold satellite set at its end; (3) a period bar on the left filled to 38%.
- `d2b` · «223 ועוד 137 הן 360 מעלות: בזמן הייחוס הלוויין היה כמעט בדיוק בצומת העולה, בדרכו צפונה.» · cues: (1) שלוש (2) בצומת · hold 0.3 s
  The pink arc and the purple arc together close the ring: (1) "223 + 137 = 360" on the left; (2) the satellite sits on the orange ascending node dot, with a small arrow pointing north along the ring.
- `d3` · «זה המספר היחיד שמשתנה תוך כדי ההקפה, ולכן יש לו ערך רק יחד עם זמן הייחוס.» · cues: (1) היחיד (2) הייחוס
  (1) five groups of the line get small locks, the fifth group (136.8816) a running-clock mark; (2) a time stamp chip beside the satellite: "זמן הייחוס · 16 בנובמבר 1997".
- `d4` · «שש קבוצות של ספרות, ומסלול שלם.» · hold 0.8 s
  Everything rests: the line with its six coloured groups on top, the finished orbit below, and the words "שש קבוצות של ספרות, ומסלול שלם". Hold: the poster.
- `d5` · «ואותו מידע אפשר לכתוב גם כמיקום ומהירות: וקטור מצב.» · cues: (1) כמיקום (2) וקטור · hold 0.3 s
  Beside the satellite: (1) the arrow r from the Earth's centre and the orange arrow v; (2) tag "וקטור מצב · אותו מידע".

**E · One moment only**

- `T4` (silent, 0.6 s). The question chips leave. The line slides down into a TLE card as its second line (the first line dimmed).
- `e1` · «השורה הזאת היא חלק מ-TLE, והיא נכונה לרגע אחד. כדי לדעת איפה הלוויין ברגע אחר, פרופגטור מקדם אותה בזמן.» · cues: (1) חלק (2) אחר (3) פרופגטור
  (1) the card pulses, tag "רגע אחד"; (2) a calendar leaf flips forward; (3) a box "פרופגטור" moves the gold satellite on along the ring.
- `e2` · «אבל השגיאה גדלה עם הזמן, בעיקר לאורך המסלול. לכל TLE יש תאריך תפוגה.» · cues: (1) השגיאה (2) תפוגה · hold 0.3 s
  A pink prediction ring separates from the gold dot along the orbit as the leaves flip: (1) `dim` along the orbit, growing; (2) a stamp on the card: "תאריך תפוגה".
- `e3` · «כל הפרק נשען על מודל אידאלי: כדור ארץ שהוא כדור מושלם, בלי אטמוספרה, בלי שמש ובלי ירח.» · cues: (1) מושלם (2) אטמוספרה (3) שמש (4) ירח
  A perfect ball "המודל האידאלי" in the centre and four icons around it, crossed out one per cue: (1) a flattened Earth; (2) an atmosphere shell; (3) the Sun; (4) the Moon.
- `e4` · «במודל הזה חמישה אלמנטים קבועים לנצח. במציאות הם זזים לאט. מה מזיז אותם, נראה בפרק 5.» · cues: (1) לנצח (2) זזים (3) בפרק · hold 0.4 s
  Five slots with locks: (1) "קבועים לנצח"; (2) the locks open and the five numbers start to drift very slowly; (3) chip "פרק 5".

**F · Your turn, and the next chapter**

- `T5` (silent, 0.6 s). Clear.
- `f1` · «ועכשיו תורכם. בתרגיל המסכם תקבלו שורה של לוויין אחר, ותכתבו לו תעודת זהות.» · cues: (1) תורכם (2) שורה (3) תעודת
  (1) "ועכשיו תורכם" as a kicker. (2) a new line of digits on a card (the capstone line: 63.4000 120.0000 7400000 270.0000 180.0000 2.00600000), (3) an empty "תעודת זהות" card with six blank rows beside it.
- `f2` · «ודבר אחד האלמנטים לא אומרים ישירות.»
  The cards shrink away; the six slots appear with a seventh, empty slot marked "?".
- `f3` · «המסלול קבוע בחלל, וכדור הארץ מסתובב מתחתיו. אז מעל איזה מקום הלוויין עובר, ומתי?» · cues: (1) קבוע (2) מסתובב (3) מעל
  The 3D scene: (1) the ring, locked; (2) the Earth turning under it, with a simple continent outline or a lit grid; (3) a gold point on the ground under the satellite, sliding, with "?".
- `f4` · «מתי הלוויין עובר מעליי, ולכמה זמן? זו השאלה של הפרק הבא.» · hold 1.8 s
  A small person on the ground (`person`) looks up as the satellite passes; the question as a title: "מתי הלוויין עובר מעליי, ולכמה זמן?"; `nextUp`: "הפרק הבא · המסלול ביחס לקרקע".
- `END` (silent, 0.8 s). Hold.

## 6. Pronunciation: the list for a test recording

The voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a wrong reading of a homograph. So every word of the narration that has a common second reading, every technical term or loanword that may be misread and every rare form carries full niqqud in `say` (never in the caption), and is listed in `MARKED` of its module with the intended reading. Only that word is vocalized; the vocalized word keeps the letters of the caption word, so the transcript check still passes.

256 marked words in the seven videos, 112 distinct forms.

### 6.1 Test recording

The 112 forms are 76 different words (the rest are the same words with a prefix, in the plural or in the other gender). These 49 rows hold each of the 76 words at least once (3,996 characters, about 5:45 of speech). Send the `say` text of each (copied here) to the candidate voice, in three or four takes, and listen with the table of 6.2 in hand. A word that is read well here can still fail with another prefix, so the real takes need the same listening.

1. `ch02_opening` `a4`: כל תּוֹכְנַת מעקב מתחילה מהן, וזו השפה שֶׁבָּהּ מתארים מסלול בשיחה מקצועית.
2. `ch02_opening` `b2`: מספר אחד, הגובה, קָבַע בו הכול: את המהירות, ואת הזמן של הַקָּפָה אחת.
3. `ch02_opening` `b5`: אז מה קורה ללוויין שנע קצת מהר מִדַּי?
4. `ch02_opening` `b6`: הוא עובר למעגל גבוה יותר? מתרחק בִּסְפִּירָלָה? או משהו אַחֵר?
5. `ch02_opening` `c2`: את התשובות מצא יוֹהָנֶס קֶפְּלֶר, לפני יותר מארבע מאות שנה.
6. `ch02_opening` `c3`: הוא חָקַר כוכבי לכת, לא לוויינים. אבל אותם חוקים בדיוק מתארים כל לוויין שמקיף את כדור הארץ.
7. `ch02_opening` `d2`: שני מספרים נוספים יגידו איך המישור שלו נטוי, ולאן הוא פּוֹנֶה.
8. `ch02_opening` `d3`: וּנְגַלֶּה למה מודדים את הכיוון הזה ביחס לכוכבים, ולא ביחס לקרקע.
9. `ch02_opening` `e2`: נִרְאֶה איך מְחַשְּׁבִים ממנו איפה הלוויין יהיה מחר, ולמה התחזית הזאת מתיישנת.
10. `ch02_t1` `b1`: לצורה הזאת יש שֵׁם, אליפסה, ואפשר לצייר אותה: שני נְעָצִים, חוט רפוי, ועיפרון שמותח אותו.
11. `ch02_t1` `b3`: מקרבים את הַמּוֹקְדִים זה לזה, והאליפסה מתעגלת. כשהם מתלכדים, מתקבל מעגל.
12. `ch02_t1` `c2`: השני הוא הָאֶקְסְצֶנְטְרִיּוּת: המרחק מהמרכז אל המוקד, חֶלְקֵי חצי הציר הראשי.
13. `ch02_t1` `c4`: אבל שימו לב: בְּאֶקְסְצֶנְטְרִיּוּת אפס נקודה אחת כדור הארץ כבר מוּזָז מהמרכז בעשירית, והרוחב קטן מהאורך בחצי אחוז בלבד.
14. `ch02_t1` `c6`: אצל תחנת החלל היא קטנה מֵאַלְפִּית. אצל לווייני מוֹלְנִיָה: אפס נקודה שבעים וארבע.
15. `ch02_t1` `d3`: שימו לב: אלה מרחקים ממרכז כדור הארץ, לא גְּבָהִים. כדי לקבל גובה מחסירים שישת אלפים שלוש מאות שבעים ואחד קילומטר, הרדיוס של כדור הארץ.
16. `ch02_t1` `e2`: שינוי מהירות בנקודה אחת מְשַׁנֶּה את הצד הנגדי של המסלול, והמסלול נשאר סגור: אליפסה.
17. `ch02_t1` `e5`: אליפסה היא רק קו. איפה הלוויין נע עָלֶיהָ מהר, ואיפה לאט? בנושא הבא: חוקי קֶפְּלֶר.
18. `ch02_t2` `a3`: באלף שש מאות שמונים ושבע הֶרְאָה ניוטון שכל השלושה נובעים מחוק הכבידה. לכן הם נכונים גם ללוויין שמקיף את כדור הארץ.
19. `ch02_t2` `b1`: מחלקים הַקָּפָה אחת לשנים עשר פִּרְקֵי זמן שווים, ובכל אחד מותחים קו מכדור הארץ אל הלוויין.
20. `ch02_t2` `b3`: זה החוק השני של קֶפְּלֶר: הקו מכדור הארץ אל הלוויין מְכַסֶּה שטחים שווים בזמנים שווים.
21. `ch02_t2` `c3`: הוא חולף ליד כדור הארץ בתוך דקות, וּמִשְׁתַּהֶה ליד הָאַפּוֹגֵיאָה שעות.
22. `ch02_t2` `d1`: וכמה זמן נמשכת הַקָּפָה? על זה עוֹנֶה החוק השלישי.
23. `ch02_t2` `d2`: זמן המחזור בריבוע גָּדֵל כמו חצי הציר הראשי בשלישית: מסלול גדול פי ארבעה נמשך פי שמונה.
24. `ch02_t3` `b3`: בתשעים מעלות המסלול קוֹטְבִּי: הוא עובר מעל שני הַקְּטָבִים.
25. `ch02_t3` `b4`: מעל תשעים מעלות הוא רֶטְרוֹגְרָדִי: נגד כיוון הסיבוב. סֶנְטִינֶל שתיים, למשל: תשעים ושמונה נקודה שש מעלות.
26. `ch02_t3` `c3`: בקצה אחד שלו הלוויין חוֹצֶה את המשווה מדרום לצפון. זה הַצּוֹמֶת הָעוֹלֶה.
27. `ch02_t3` `d1`: מאיפה מודדים את הכיוון של הַצּוֹמֶת הָעוֹלֶה? לא מִקַּו גריניץ׳: כדור הארץ מסתובב כחמש עשרה מעלות בשעה, והמישור נשאר במקומו.
28. `ch02_t3` `d3`: מנקודת האביב מודדים מזרחה, במישור המשווה, עד הַצּוֹמֶת הָעוֹלֶה. זו אוֹמֶגָה גדולה, ובקיצור רָאן.
29. `ch02_t3` `e3`: הָאִינְקְלִינַצְיָה היא הזווית בין המישור למשווה: עד תשעים מעלות המסלול פְּרוֹגְרָדִי, ומעל תשעים רֶטְרוֹגְרָדִי.
30. `ch02_t4` `b3`: אבל היא לא מתקדמת בקצב קבוע. במסלול מוֹלְנִיָה, רֶבַע מזמן המחזור אחרי הַפֶּרִיגֵיאָה, הלוויין כבר במאה חמישים ושבע מעלות.
31. `ch02_t4` `b4`: לכן יש זווית שנייה, הָאָנוֹמַלְיָה הממוצעת. היא שעון: מָחוֹג שמסתובב בקצב קבוע, ומשלים סיבוב אחד בכל הַקָּפָה.
32. `ch02_t4` `b6`: חמישה מהמספרים קבועים, והשישי מִשְׁתַּנֶּה כל הזמן. לכן הוא נכון רק לרגע אחד: זמן הייחוס, הָאֶפּוֹק.
33. `ch02_t4` `e5`: מסלולים של עשרות אלפי עֲצָמִים מתפרסמים כל יום, בְּקוֹבְצֵי טקסט קצרים. בנושא הבא פותחים אחד מהם.
34. `ch02_t5` `b1`: הצורה הנפוצה ביותר שלה היא הַטִּי אל אי: שתי שורות של טקסט, שישים ותשעה תווים בכל אחת, ולכל תָּו עמודה קבועה.
35. `ch02_t5` `b2`: השורה הראשונה עוֹנָה על שתי שאלות: מי, ומתי. המספר הַקָּטָלוֹגִי, וזמן הייחוס.
36. `ch02_t5` `b3`: זמן הייחוס כָּתוּב כשתי סְפָרוֹת של שנה, ואחריהן היום בשנה. כאן: היום השלוש מאות ועשרים של אלף תשע מאות תשעים ושבע.
37. `ch02_t5` `b4`: השורה השנייה היא המסלול: אִינְקְלִינַצְיָה, אוֹמֶגָה גדולה, אֶקְסְצֶנְטְרִיּוּת, אַרְגוּמֶנְט הַפֶּרִיגֵיאָה, אָנוֹמַלְיָה ממוצעת, ותנועה ממוצעת.
38. `ch02_t5` `b5`: הָאֶקְסְצֶנְטְרִיּוּת כתובה בלי האפס והנקודה שֶׁבְּרֹאשָׁהּ. כאן היא קטנה מֵאַלְפִּית: המסלול כמעט מעגלי.
39. `ch02_t5` `c4`: אצל תחנת החלל התנועה הממוצעת היא כחמש עשרה וחצי. אצל לווייני ג׳י פי אס: שתיים. אצל לוויין גֵּאוֹסְטַצְיוֹנָרִי: אחת.
40. `ch02_t5` `d3`: לטי אל אי יש פְּרוֹפָּגָטוֹר משלו, אס ג׳י פי ארבע, שכולל את הַפְּחִיסוּת של כדור הארץ ואת הַגְּרָר האטמוספרי. הם זוג: המספרים חוּשְּׁבוּ בשבילו.
41. `ch02_t5` `d5`: אחרי שבועיים, הטעות בגובה היא קילומטר אחד בלבד. אבל לאורך המסלול: כְּאֶלֶף קילומטר.
42. `ch02_t5` `e2`: סֶט אלמנטים הוא שֵׁשֶׁת האלמנטים, זמן הייחוס ומזהה. בַּטִּי אל אי הם כתובים בשתי שורות.
43. `ch02_t5` `e4`: פְּרוֹפָּגָטוֹר מְקַדֵּם את האלמנטים בזמן. השגיאה גְּדֵלָה, בעיקר לאורך המסלול, ולכן משתמשים בַּטִּי אל אי הַטָּרִי ביותר.
44. `ch02_summary` `d4`: שש קבוצות של סְפָרוֹת, ומסלול שָׁלֵם.
45. `ch02_summary` `e1`: השורה הזאת היא חֵלֶק מִטִּי אל אי, והיא נכונה לרגע אחד. כדי לדעת איפה הלוויין ברגע אַחֵר, פְּרוֹפָּגָטוֹר מְקַדֵּם אותה בזמן.
46. `ch02_summary` `e2`: אבל השגיאה גְּדֵלָה עם הזמן, בעיקר לאורך המסלול. לכל טי אל אי יש תאריך תְּפוּגָה.
47. `ch02_summary` `e3`: כל הפרק נשען על מודל אִידֵאָלִי: כדור ארץ שהוא כדור מושלם, בלי אטמוספרה, בלי שמש ובלי ירח.
48. `ch02_summary` `e4`: במודל הזה חמישה אלמנטים קבועים לָנֶצַח. במציאות הם זזים לאט. מה מזיז אותם, נִרְאֶה בפרק חמש.
49. `ch02_summary` `f1`: ועכשיו תּוֹרְכֶם. בתרגיל המסכם תקבלו שורה של לוויין אַחֵר, ותכתבו לו תעודת זהות.

### 6.2 Every marked form

| Word in `say` | Read as | Why it is vocalized | Times | Rows |
|---|---|---|---|---|
| אַחֵר | akher | homograph: akher (another) vs akhar (after) | 7 | opening: b6, e2b; t3: a2; t4: a2; t5: d1; summary: e1, f1 |
| עָלֶיהָ | aleha | homograph: aleha (on it) vs aliya (a rise) | 2 | t1: e5; t4: e2 |
| מֵאַלְפִּית | me-alpit | may be misread (me'alfit): than a thousandth | 3 | t1: c6; t5: b5; summary: b4 |
| אָנוֹמַלְיָה | anomalya | technical term (loanword): the bare spelling may be misread | 2 | t5: b4, b6 |
| הָאָנוֹמַלְיָה | ha-anomalya | technical term (loanword): the bare spelling may be misread | 4 | t4: b2, b4; t5: d2; summary: d2 |
| וְהָאָנוֹמַלְיָה | ve-ha-anomalya | technical term (loanword): the bare spelling may be misread | 2 | t4: c2, e2 |
| בָּאַפּוֹגֵיאָה | ba-apoge'a | technical term (loanword): the bare spelling may be misread | 5 | t2: b5, c1, e2; t4: b2, b5 |
| הָאַפּוֹגֵיאָה | ha-apoge'a | technical term (loanword): the bare spelling may be misread | 6 | t1: d1; t2: b2, c3, d5; t4: a4; summary: b5 |
| וְהָאַפּוֹגֵיאָה | ve-ha-apoge'a | technical term (loanword): the bare spelling may be misread | 2 | t1: d4, e4 |
| אַרְגוּמֶנְט | argument | technical term (loanword): the bare spelling may be misread | 5 | t4: a3, c2, e2; t5: b4; summary: d1 |
| עֲצָמִים | atsamim | uncommon plural: objects | 3 | opening: a3; t4: e5; t5: a1 |
| בִּסְפִּירָלָה | bi-spirala | loanword with a prefix: in a spiral | 2 | opening: b6; t1: a3 |
| בָּאֶקְסְצֶנְטְרִיּוּת | ba-ektsentriyut | technical term (loanword): the bare spelling may be misread | 1 | t2: d6 |
| בְּאֶקְסְצֶנְטְרִיּוּת | be-ektsentriyut | technical term (loanword): the bare spelling may be misread | 2 | t1: c3, c4 |
| אֶקְסְצֶנְטְרִיּוּת | ektsentriyut | technical term (loanword): the bare spelling may be misread | 2 | t5: b4; summary: b4 |
| הָאֶקְסְצֶנְטְרִיּוּת | ha-ektsentriyut | technical term (loanword): the bare spelling may be misread | 3 | t1: c2, c5; t5: b5 |
| וְהָאֶקְסְצֶנְטְרִיּוּת | ve-ha-ektsentriyut | technical term (loanword): the bare spelling may be misread | 3 | t1: d5, e4; t4: c1 |
| הָאֶפּוֹק | ha-epok | the English word epoch (the chapter's term), said in Hebrew | 1 | t4: b6 |
| גָּדֵל | gadel | homograph: gadel (grows) vs gadal (grew) | 2 | t2: d2, e3 |
| גְּדֵלָה | gdela | homograph: gdela (grows, present) vs gadla (grew) | 4 | t5: d2, d7, e4; summary: e2 |
| גֵּאוֹסְטַצְיוֹנָרִי | ge'ostatsyonari | technical term (loanword): the bare spelling may be misread | 1 | t5: c4 |
| הַגְּרָר | ha-grar | homograph: grar (drag, noun) vs garar (he dragged) | 2 | t5: d3, d4 |
| גְּבָהִים | gvahim | rare plural form: heights | 1 | t1: d3 |
| בְּהַקָּפָה | be-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | 1 | t4: b5 |
| הַהַקָּפָה | ha-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | 1 | summary: d3 |
| הַקָּפָה | hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | 11 | opening: b2, c1, c5; t2: s1, b1, c4, d1; t4: b4; t5: c2, d6; summary: b2 |
| לְהַקָּפָה | le-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | 1 | t5: d6 |
| מֵהַקָּפָה | me-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | 1 | t5: d6 |
| וְהַקָּפָה | ve-hakafa | homograph: hakafa (a lap) vs ha-kafe (the coffee) | 1 | opening: b3 |
| הַהַקָּפוֹת | ha-hakafot | plural of hakafa (a lap); kept vocalized like the singular | 2 | t5: c1, e3 |
| הַקָּפוֹת | hakafot | plural of hakafa (a lap); kept vocalized like the singular | 1 | summary: b2 |
| הֶרְאָה | her'a | homograph: her'a (showed) vs ha-re'a (the lung) | 1 | t2: a3 |
| אִידֵאָלִי | ide'ali | loanword: ideal | 1 | summary: e3 |
| בְּאִינְקְלִינַצְיָה | be-inklinatsya | technical term (loanword): the bare spelling may be misread | 1 | t3: c4 |
| הָאִינְקְלִינַצְיָה | ha-inklinatsya | technical term (loanword): the bare spelling may be misread | 7 | t3: b1, c1, d4, e3; t4: c2; summary: c1, c2b |
| אִינְקְלִינַצְיָה | inklinatsya | technical term (loanword): the bare spelling may be misread | 1 | t5: b4 |
| הַקָּטָלוֹגִי | ha-katalogi | technical term (loanword): the bare spelling may be misread | 1 | t5: b2 |
| קָטָלוֹגִי | katalogi | technical term (loanword): the bare spelling may be misread | 1 | t5: a2 |
| כָּתוּב | katuv | homograph: katuv (written) vs ktov (write!) | 1 | t5: b3 |
| קָבַע | kava | homograph: kava (determined) vs keva (permanence) | 1 | opening: b2 |
| כְּאֶלֶף | ke-elef | prefix on a number: about a thousand | 1 | t5: d5 |
| קֶפְּלֶר | kepler | name: Kepler | 8 | opening: c2; t1: b4, e3, e5; t2: a2, b3; t5: c3; summary: b3 |
| חָקַר | khakar | homograph: khakar (he studied) vs kheker (research) | 1 | opening: c3 |
| חֵלֶק | khelek | homograph: khelek (a part) vs khalak (smooth) and khilek (he divided) | 1 | summary: e1 |
| חֶלְקֵי | khelkei | homograph: khelkei (divided by) vs khelki (partial) | 1 | t1: c2 |
| חוֹצֶה | khotse | homograph: khotse (crosses) vs khutsa (outward) | 1 | t3: c3 |
| חוּשְּׁבוּ | khushvu | homograph: khushvu (were computed) vs khashvu (they thought) and khishvu (compute!) | 1 | t5: d3 |
| קוֹטְבִּי | kotbi | may be misread (kutvi, katbi); from kotev, a pole | 2 | t3: b3; summary: c1 |
| בְּקוֹבְצֵי | be-kovtsei | construct-state plural: in files of | 1 | t4: e5 |
| הַקְּטָבִים | ha-ktavim | rare plural form: the poles | 1 | t3: b3 |
| לָנֶצַח | la-netsakh | homograph: la-netsakh (forever) vs le-natse'akh (to win) | 1 | summary: e4 |
| מָחוֹג | makhog | uncommon word: a clock hand | 1 | t4: b4 |
| מְקַדֵּם | mekadem | homograph: mekadem (advances) vs mi-kedem, mukdam | 3 | t5: d2, e4; summary: e1 |
| מְקַדְּמִים | mekadmim | homograph: mekadmim (advance) vs mukdamim (early) | 1 | t5: s1 |
| מְכַסֶּה | mekhase | homograph: mekhase (covers) vs mikhse (a lid) | 1 | t2: b3 |
| מְחַשְּׁבִים | mekhashvim | homograph: mekhashvim (compute) vs makhshevim (computers) | 3 | opening: e2; t5: d4, e3 |
| מְשַׁנֶּה | meshane | homograph: meshane (changes) vs mishne (secondary) | 1 | t1: e2 |
| מִקַּו | mi-kav | short word with a prefix: from the line of | 1 | t3: d1 |
| מִטִּי | mi-ti | a prefix on the spelled acronym TLE (ti el i) | 1 | summary: e1 |
| מִדַּי | midai | homograph: midai (too much) vs madei (uniforms of) and midei (every) | 2 | opening: b5; t1: a5 |
| מִשְׁתַּנָּה | mishtana | homograph: feminine mishtana (changes) vs masculine mishtane | 1 | t3: c1 |
| מִשְׁתַּנֶּה | mishtane | homograph: masculine mishtane (changes) vs feminine mishtana | 2 | t4: b6, e3 |
| הַמּוֹקְדִים | ha-mokdim | may be misread (mukdam, mukadim): the foci | 5 | t1: b2, b3, b4; t2: a4; summary: b1 |
| מוֹלְנִיָה | molniya | name (Russian): Molniya | 6 | t1: c6, d4; t2: c1; t4: a4, b3, c3 |
| מוּזָז | muzaz | uncommon passive form: shifted | 1 | t1: c4 |
| הַנְּעָצִים | ha-ne'atsim | uncommon word: the thumbtacks | 2 | t1: b2, b2 |
| נְעָצִים | ne'atsim | uncommon word: thumbtacks | 1 | t1: b1 |
| נִרְאֶה | nir'e | homograph: nir'e (we will see) vs nir'a (she seems) | 2 | opening: e2; summary: e4 |
| הָעוֹלֶה | ha-ole | homograph: masculine ole (ascending) vs feminine ola | 8 | t3: c3, d1, d3, e4; t4: a3; summary: c2, d1, d2b |
| אוֹמֶגָה | omega | Greek letter name | 6 | t3: d3, d4, e4; t4: a3; t5: b4; summary: c2 |
| וְאוֹמֶגָה | ve-omega | Greek letter name | 2 | t4: c2; summary: c2b |
| אוֹמֶגוֹת | omegot | Greek letter name, plural | 1 | t4: a5 |
| עוֹנָה | ona | homograph: feminine ona (answers) vs masculine one, and ona (a season) | 1 | t5: b2 |
| עוֹנֶה | one | homograph: masculine one (answers) vs feminine ona | 1 | t2: d1 |
| בַּפֶּרִיגֵיאָה | ba-perige'a | technical term (loanword): the bare spelling may be misread | 5 | t2: b5, c1, e2; t4: b2, b5 |
| הַפֶּרִיגֵיאָה | ha-perige'a | technical term (loanword): the bare spelling may be misread | 14 | t1: d1, d4, e4; t2: b2, d5; t4: a3, a3, b3, c2, e2; t5: b4; summary: b5, d1, d2 |
| מֵהַפֶּרִיגֵיאָה | me-ha-perige'a | technical term (loanword): the bare spelling may be misread | 1 | t4: b2 |
| פִּרְקֵי | pirkei | construct-state plural: spans of (pirkei) | 1 | t2: b1 |
| הַפְּחִיסוּת | ha-pkhisut | uncommon word: the flattening (oblateness) | 1 | t5: d3 |
| פּוֹנָה | pona | homograph: feminine pona (faces) vs masculine pone | 3 | t3: e5; summary: a2b, d1 |
| פּוֹנֶה | pone | homograph: masculine pone (faces) vs feminine pona | 4 | opening: a2, d2, d4; t3: s1 |
| פְּרוֹגְרָדִי | progradi | technical term (loanword): the bare spelling may be misread | 2 | t3: b2, e3 |
| הַפְּרוֹפָּגָטוֹר | ha-propagator | technical term (loanword): the bare spelling may be misread | 1 | t5: d2 |
| פְּרוֹפָּגָטוֹר | propagator | technical term (loanword): the bare spelling may be misread | 4 | t5: d1, d3, e4; summary: e1 |
| רָאן | ran | the acronym RAAN said as one word | 1 | t3: d3 |
| רֶטְרוֹגְרָדִי | retrogradi | technical term (loanword): the bare spelling may be misread | 2 | t3: b4, e3 |
| וְרֶטְרוֹגְרָדִי | ve-retrogradi | technical term (loanword): the bare spelling may be misread | 1 | summary: c1 |
| רֶבַע | reva | homograph: reva (a quarter) vs rova (a district) | 1 | t4: b3 |
| סֶנְטִינֶל | sentinel | name: Sentinel | 1 | t3: b4 |
| סֶט | set | short loanword (set); the bare word may be read sat | 3 | t5: a3, d1, e2 |
| סְפָרוֹת | sfarot | homograph: sfarot (digits) vs sifrut (literature) | 3 | opening: a1b; t5: b3; summary: d4 |
| שָׁלֵם | shalem | homograph: shalem (whole) vs shilem (he paid) | 4 | opening: a2, a5; summary: a1, d4 |
| שֶׁבָּהּ | she-ba | homograph: she-ba (in which) vs shava (she returned) | 1 | opening: a4 |
| שֶׁמִּשְׁתַּנֶּה | she-mishtane | homograph: masculine mishtane (changes) vs feminine mishtana | 2 | t3: d2; summary: d3 |
| שֶׁבְּרֹאשָׁהּ | she-be-rosha | rare form with two prefixes: at its head | 1 | t5: b5 |
| שֵׁם | shem | homograph: shem (a name) vs sham (there) | 1 | t1: b1 |
| שֵׁשֶׁת | sheshet | construct state of six: sheshet (the six of) | 5 | t4: c1, e4; t5: s1, a2, e2 |
| בַּטָּרִי | ba-tari | short word with a prefix: the fresh one | 1 | t5: d7 |
| הַטָּרִי | ha-tari | short word with the article: the fresh one | 1 | t5: e4 |
| תָּו | tav | short word: a character (tav) | 1 | t5: b1 |
| תְּפוּגָה | tfuga | uncommon word: expiry | 1 | summary: e2 |
| בַּטִּי | ba-ti | a prefix on the spelled acronym TLE (ti el i) | 2 | t5: e2, e4 |
| הַטִּי | ha-ti | the article on the spelled acronym TLE (ti el i) | 1 | t5: b1 |
| תּוֹכְנַת | tokhnat | construct state: software of (tokhnat) | 1 | opening: a4 |
| תּוֹרְכֶם | torkhem | rare possessive form: your turn | 1 | summary: f1 |
| הַצְּמָתִים | ha-tsmatim | rare plural form: the nodes | 2 | t3: c2, c4 |
| בַּצּוֹמֶת | ba-tsomet | technical term: at the node | 1 | summary: d2b |
| הַצּוֹמֶת | ha-tsomet | technical term: the node (masculine) | 6 | t3: c3, d1, d3, e4; summary: c2, d1 |
| מֵהַצּוֹמֶת | me-ha-tsomet | technical term: from the node | 1 | t4: a3 |
| וּמִשְׁתַּהֶה | u-mishtahe | uncommon verb: and lingers | 1 | t2: c3 |
| וּנְגַלֶּה | u-negale | homograph: u-negale (and we will find out) vs ve-nigla (was revealed) | 1 | opening: d3 |
| יוֹהָנֶס | yohanes | name: Johannes | 2 | opening: c2; t2: a2 |

### 6.3 Words left without niqqud on purpose: listen for them

- **המשווה, לוויין, לווייני, תווים, ווקטור, מעליי**: vocalizing them would change the letters (a double vav or yod), and the transcript check would then fail. If the voice misreads one, send it in the short spelling with niqqud and add the pair to `STT_SAME`.
- **מספר** (mispar, never mesaper), **אל** (el), **עם** (im), **אלה** (ele), **דבר** (davar): very frequent and normally read correctly; not marked, to keep the text clean.
- **Acronyms and names said letter by letter**: TLE is sent as "טי אל אי" (with a prefix: "הַטִּי אל אי", "בַּטִּי אל אי", "מִטִּי אל אי", "לטי אל אי"), GPS as "ג׳י פי אס", SGP4 as "אס ג׳י פי ארבע". RAAN is sent as one word, "רָאן". The transcript will probably write these in Latin letters: add the pairs to `STT_SAME` after the first transcription, as chapter 1 did for GPS.
- **epoch**: the caption shows "ה-epoch" once (topic 4, row b6) and the voice says "הָאֶפּוֹק"; everywhere else the narration says "זמן הייחוס".
- **Numbers**: all numbers in `say` are written as Hebrew words that agree in gender (דקות, שעות, מעלות, הקפות feminine; קילומטר, מטר, אחוזים, ימים, תווים, מישורים masculine; decimals are read as in chapter 1, "שבע נקודה שישים ושש קילומטר בשנייה"). Listen for "שתים עשרה" and "מאה ושתיים דקות".

## 7. Doubts and choices for the user

**Choices**

1. **The voice.** Not chosen yet. Record the test of 6.1 with the candidate voice before any real take.
2. **epoch.** Spoken once as "האפוק" next to "זמן הייחוס" (topic 4, row b6), and "זמן הייחוס" alone everywhere else. The chapter text writes "ה-epoch" throughout. The other way is to say "אפוק" in topics 5 and the summary too.
3. **RAAN.** Spoken as one word, "ראן", once (topic 3, row d3); elsewhere "אומגה גדולה". The other way is to spell the letters.
4. **Symbols.** The narration never says a, e, i, ω, ν, M or n; it says the names ("חצי הציר הראשי", "האקסצנטריות", "אומגה קטנה"...). The letters are on screen only.
5. **The colour of velocity.** Orange here, as in the chapter 2 simulations, because green is the inclination. The chapter 1 videos used green for velocity. A learner who watches both chapters in a row will see the change.
6. **The eccentricity group of the line is white** (as in sim `t5-tle`), so the "six coloured groups" are five colours and white. Giving it its own colour would differ from the simulation.
7. **"ספר הקורס" in topic 5, row a3.** The video says that the course book calls an element set a "vector". It follows the chapter's own note; drop the sentence if the videos should not mention the book.
8. **Length.** All seven are inside the 2,000 to 2,600 character range. Topic 1 (2,489 characters, about 3:44 with the holds at chapter 1's pace) and topic 5 (2,413, about 3:37) come out a little over 3:30. To shorten: rows a4b (the 10 km/s push) and b5 (the empty focus) of topic 1, and row c4 (the three day bars) of topic 5.
9. **Posters.** Proposed rows are in the table of section 1; `videos.json` has placeholders and was not edited.

**Facts to be aware of**

10. **The remark in the chapter summary, row d2b** (223 + 137 = 360 degrees, so at the epoch the satellite was almost exactly at the ascending node) is computed from the line (chapter fact log f65) and is not in the chapter text. It is true to 0.1 degree. Drop the row if the summary should say only what the chapter says.
11. **"About 6 km" in the chapter summary, row b4** (the focus is 6 km from the centre) is computed as e times a, from mean elements. The chapter gives only the eccentricity.
12. **The vernal equinox** is named, not defined (topic 3, row d2), exactly as in the chapter, which leaves the definition to chapter 6. On screen it is an arrow to a marked star; do not draw the Sun.
13. **"More than 400 years ago"** (opening, row c2): the laws are from 1609 and 1619, so 417 and 407 years before 2026.
14. **Topic 5, row a1** says "רשתות של תחנות מעקב" where the chapter says "רשתות של מכ״מים וטלסקופים", to keep the abbreviation מכ״ם out of the voice's mouth; the radar and the telescope are drawn and labelled.
15. **Topic 5, row d7** says "מדויק עד כדי קילומטר בערך" for the chapter's "מדויק לכקילומטר", because the chain of prefixes is hard to read aloud.
16. **The toy model of topic 5** (70 m a day, 1,000 km after two weeks) is labelled "מודל צעצוע" on screen, as in the chapter.
17. **The opening poses the riddle of topic 2** (two orbits of the same length, who is first?) and the prediction question of topic 1, and answers neither. The two orbits on screen must have exactly the same major axis.
18. **The chapter speaks to one learner** ("שים לב", "מה תדע"); the videos speak to several ("שימו לב", "תחזרו"), as briefed.

**Not done here**

19. `make_doc.py` was not run: it needs the page of each video. `CHECKS`, `TAKES` and `COST` in the docs modules are empty until the takes are recorded.
20. `STT_SAME` is empty in all seven modules until the first transcription.

## 8. English version

The English narration is recorded first (Microsoft neural voice en-US-AndrewNeural, with Hebrew captions); the Hebrew narration is recorded later on the same pictures. Every narrated row of the seven modules has an `en` text next to `he`, and `cues.en` holds the same number of cue words as `cues.he`, in the same order: cue k is the same picture change in both languages. `TAKES["en"]` groups the rows exactly as `TAKES["he"]`. Nothing in the Hebrew (text, `say`, cues, `hold`, `dur`, `MARKED`) was changed. `spoken(rid, lang)` in the seven modules now returns the `en` text for English (it used to accept Hebrew only).

### 8.1 Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English estimate | Hebrew estimate | Ratio |
|---|---|---|---|---|
| `ch02_opening` | 500 | 3:56 | 3:27 | 1.14 |
| `ch02_t1` | 577 | 4:26 | 3:51 | 1.15 |
| `ch02_t2` | 475 | 3:41 | 3:19 | 1.11 |
| `ch02_t3` | 470 | 3:38 | 3:12 | 1.13 |
| `ch02_t4` | 478 | 3:41 | 3:09 | 1.17 |
| `ch02_t5` | 555 | 4:14 | 3:44 | 1.13 |
| `ch02_summary` | 492 | 3:50 | 3:23 | 1.13 |

No row and no fact was dropped. The English is 1.28 to 1.36 times the Hebrew in words, as in chapter 1.

### 8.2 Titles and fixed phrases

| Hebrew | English |
|---|---|
| סרטון פתיחה: שישה מספרים | Opening video: six numbers |
| סיכום נושא 1: האליפסה | Topic 1 summary: the ellipse |
| סיכום נושא 2: חוקי קפלר | Topic 2 summary: Kepler's laws |
| סיכום נושא 3: מישור המסלול | Topic 3 summary: the orbital plane |
| סיכום נושא 4: ששת האלמנטים | Topic 4 summary: the six elements |
| סיכום נושא 5: TLE ופרופגטורים | Topic 5 summary: TLE and propagators |
| סיכום הפרק: מהמספרים אל המסלול | Chapter summary: from the numbers to the orbit |
| סיכום קצר של הנושא ה... | A short summary of the first (second, ...) topic: |
| שלושה דברים לקחת מהנושא. | Three things to take away from this topic. |
| בנושא הבא: ... | That's the next topic: ... |
| התרגיל המסכם | the final exercise |
| תעודת זהות (של לוויין) | identity card |

### 8.3 Key terms, as the narration says them

On-screen English labels should use the same words.

| Hebrew | English in the narration | Note |
|---|---|---|
| מסלול | orbit | |
| הקפה | lap | "revolution" is the formal term; the narration says "lap", as in chapter 1 |
| זמן המחזור | period | "how long a lap takes" in questions |
| גובה | height; "four hundred twenty kilometers up" | not "altitude" |
| המהירות המעגלית | the circular speed | |
| דחיפה / בלימה | push / braking | |
| אליפסה | ellipse | |
| מוקד, מוקדים | focus, foci | "one of the foci", "the other focus" |
| נעצים, חוט, עיפרון | pins, string, pencil | |
| חצי הציר הראשי | semi-major axis | "the major axis" for the whole axis |
| אקסצנטריות | eccentricity | |
| פריגיאה, אפוגיאה | perigee, apogee | "the perigee", "the apogee" where they are defined (topic 1); afterwards "at perigee", "near apogee" |
| החוק הראשון, השני, השלישי של קפלר | Kepler's first, second, third law | |
| שטחים שווים בזמנים שווים | equal areas in equal times | the line "sweeps out" the areas |
| פרוסות | slices | |
| בריבוע, בשלישית | squared, cubed | |
| מישור המסלול | the orbital plane | |
| מישור המשווה | the equatorial plane | |
| אינקלינציה | inclination | |
| פרוגרדי, קוטבי, רטרוגרדי | prograde, polar, retrograde | |
| קו הצמתים | the line of nodes | |
| הצומת העולה | the ascending node | |
| קו גריניץ׳ | the Greenwich meridian | |
| נקודת האביב | the vernal equinox | |
| אומגה גדולה, RAAN | capital omega; "the right ascension of the ascending node: RAAN for short" | the full name is said once (topic 3, row d3); elsewhere "capital omega" |
| ארגומנט הפריגיאה, אומגה קטנה | the argument of perigee, small omega | |
| אנומליה אמיתית | the true anomaly | |
| אנומליה ממוצעת | the mean anomaly | "a clock: a hand turning at a steady rate" |
| זמן הייחוס, ה-epoch | epoch | "the reference time, or epoch" once (topic 4, row b6); "epoch" everywhere else |
| ששת האלמנטים המסלוליים | the six orbital elements | |
| וקטור המצב | the state vector | "position and velocity" |
| סט אלמנטים | element set | |
| רשומה | record | |
| מספר קטלוגי | catalog number | |
| TLE | TLE | read letter by letter; "a TLE", "the TLE" |
| תנועה ממוצעת | mean motion | "the number of laps per day" |
| פרופגטור | propagator | "software that moves the elements forward in time" |
| SGP4 | SGP four | written "SGP four" in the `en` text so the voice reads the digit |
| הפחיסות של כדור הארץ | the Earth's flattening | |
| הגרר האטמוספרי | atmospheric drag; "drag" | |
| ניסוי צעצוע | a toy experiment | |
| התחזית, השגיאה | the prediction, the error | "along the orbit" for לאורך המסלול |
| תאריך תפוגה | expiration date | |
| מודל אידאלי | an ideal model | |
| תחנות מעקב | tracking stations | |
| עצמים, שברים | objects, debris | |
| תחנת החלל | the space station | |
| לווייני מולניה, מסלול מולניה | Molniya satellites, a Molniya orbit | |
| סנטינל 2 | Sentinel two | |
| לווייני GPS | GPS satellites | |
| לוויין גאוסטציונרי | a geostationary satellite | |
| חישוק, דלת מסתובבת | hoop, revolving door | topic 3, rows a4 and c1 |
| מסילה, רכבת | track, train | topic 4, row b1 |
| בתחפושת | in disguise | topic 5, row b6 |
| לאן האליפסה פונה | where the ellipse points | "which way it faces" for the plane |

Numbers are written as words in `en` ("seven point six six kilometers per second", "one hundred two minutes"). Years are read as years: "sixteen oh nine", "sixteen nineteen", "sixteen eighty-seven", "nineteen ninety-seven". The symbols a, e, i, ω, ν, M and n are never spoken, as in the Hebrew.

### 8.4 Rows where the English differs in emphasis or timing

1. **Topic 3, row d3.** The English adds the full name: "That's capital omega, the right ascension of the ascending node: RAAN for short." The Hebrew says only "אומגה גדולה, ובקיצור RAAN". The row is about 5 seconds longer than the Hebrew one (the longest gap in the chapter). Its three cues are "eastward", "ascending" (the node) and "omega".
2. **Topic 4, row b6.** "The reference time, or epoch." From there on the English says only "epoch" (the Hebrew keeps "זמן הייחוס").
3. **Topic 1, rows d1 to d4, and later topics.** "The perigee" and "the apogee" with the article in topic 1, where the points are named; "at perigee", "near apogee" afterwards.
4. **Topic 1, row d3.** The radius is named before the number ("subtract the Earth's radius: six thousand three hundred seventy-one kilometers"); the Hebrew gives the number first. The second cue is on "subtract" ("מחסירים") in both, so in English the number is spoken about a second after that cue.
5. **Opening, row a3.** "Dead satellites" for "לוויינים שסיימו את חייהם".
6. **Topic 2, row c2.** "Six point seven times slower" for "פי 6.7 פחות".
7. **Topic 3, row b5.** The second cue is on "Orbits" (the two orbits at 80 and 100 degrees appear), because the word "eighty" also occurs inside "one hundred eighty" earlier in the row.
8. **Topic 4, rows c1 and c2.** The six elements are listed without articles ("Semi-major axis and eccentricity: size and shape."), so that each name is a clean cue word.
9. **Topic 5, row a3.** The sentence about the course book is kept, as in the Hebrew (see doubt 7 of section 7): "The course book calls it a vector, but it isn't the state vector of the previous topic."
10. **Topic 5, rows d7 and e4, and summary, row e2.** "The newest one" for "הטרי ביותר"; "Every TLE has an expiration date."
11. **Rows that run clearly longer in English** (3 seconds or more over the Hebrew estimate): topic 2 d5; topic 3 d3; topic 4 a3 and b2; topic 5 s1; summary b4. A picture that is timed from the end of such a row lands later in English; the cues still mark the same changes.
12. **Cues that fall close together in English** (0.4 to 0.9 seconds apart by the estimate): opening b6 and c4; topic 1 a2; topic 2 d3 and d4; topic 3 d4 and e5; topic 4 b1 and d4; topic 5 a1 and d3; summary e3. The real times come from the recording; check these rows in the first render.

### 8.5 Doubts for the English recording

1. How the voice reads "RAAN" (one word, as intended, or letters), "foci", "Molniya", "epoch" and "SGP four". Listen for them in the first take; if "RAAN" comes out badly, write "R A A N" or drop "RAAN for short" from the `en` text.
2. The docs modules (`tools/video/docs/ch02_*.py`) and sections 1 to 7 of this plan still describe the videos as Hebrew only; they were not edited here.

# Chapter 10 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/10-radar-and-sar` (מכ״ם ו-SAR). Eight videos, each in two versions on the same pictures: English narration and Hebrew narration (neither voice is chosen yet; `VOICE` in every script module says "TBD (recorded later)"). Captions are Hebrew in both versions; the words on screen follow the version's language. Written 2026-12-22. Nothing is drawn or recorded yet: this file, the script modules and the docs modules are the whole of it.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch10_opening` | `tools/video/ch10_opening_script.py` | `tools/video/docs/ch10_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch10_t1` | `tools/video/ch10_t1_script.py` | `tools/video/docs/ch10_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch10_t2` | `tools/video/ch10_t2_script.py` | `tools/video/docs/ch10_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch10_t3` | `tools/video/ch10_t3_script.py` | `tools/video/docs/ch10_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch10_t4` | `tools/video/ch10_t4_script.py` | `tools/video/docs/ch10_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch10_t5` | `tools/video/ch10_t5_script.py` | `tools/video/docs/ch10_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch10_t6` | `tools/video/ch10_t6_script.py` | `tools/video/docs/ch10_t6.py` | `videos/t6/timeline.en.json`, `videos/t6/timeline.he.json` |
| `ch10_summary` | `tools/video/ch10_summary_script.py` | `tools/video/docs/ch10_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the takes. This file says what is on screen in each row. The docs modules hold the fact log (every number with its source in the chapter) and `POSTER_ROW`, the row and fraction intended for the poster; `videos.json` still points every chapter 10 poster at `s1`/0.9 and should be updated when the video is drawn (the rows are in the table below). The chapter's own fact log is `plan/01-sources.md` (ids f1 to f55); the docs modules cite it as "fact log f..".

## At a glance

| Video | Rows (narrated) | Hebrew `say`: words / characters without niqqud / with | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|
| `ch10_opening` סרטון פתיחה: איך רואים בלילה ודרך עננים? | 20 (16) | 273 / 1,480 / 1,554 | 2:48 / 2:24 | A 52, B 53, C 60 | A 45, B 44, C 52 | `b1` at 0.9 |
| `ch10_t1` סיכום נושא 1: עקרון המכ"ם | 31 (25) | 505 / 2,734 / 2,913 | 4:40 / 4:20 | A 77, B 53, C 64, D 39, E 42 | A 71, B 48, C 60, D 36, E 40 | `b2` at 0.9 |
| `ch10_t2` סיכום נושא 2: פולסים, עמימות ומשוואת המכ"ם | 33 (26) | 526 / 2,797 / 3,046 | 4:43 / 4:32 | A 69, B 54, C 51, D 54, E 52 | A 63, B 50, C 53, D 52, E 50 | `d4` at 0.9 |
| `ch10_t3` סיכום נושא 3: רזולוציה | 30 (24) | 496 / 2,741 / 2,988 | 4:32 / 4:16 | A 63, B 61, C 61, D 46, E 37 | A 56, B 52, C 59, D 48, E 37 | `b3` at 0.9 |
| `ch10_t4` סיכום נושא 4: מכ"ם מפתח סינתטי | 32 (25) | 512 / 2,814 / 3,114 | 4:44 / 4:24 | A 59, B 61, C 61, D 55, E 44 | A 59, B 55, C 52, D 52, E 41 | `d2` at 0.9 |
| `ch10_t5` סיכום נושא 5: פענוח תמונת SAR | 31 (23) | 504 / 2,778 / 2,932 | 4:44 / 4:20 | A 61, B 56, C 48, D 56, E 58 | A 56, B 47, C 50, D 49, E 53 | `d1` at 0.9 |
| `ch10_t6` סיכום נושא 6: קיטוב ואינטרפרומטריה | 30 (23) | 508 / 2,785 / 2,969 | 4:34 / 4:21 | A 48, B 52, C 66, D 62, E 41 | A 46, B 49, C 64, D 61, E 36 | `c2` at 0.9 |
| `ch10_summary` סיכום הפרק: מזמן של הד לתמונה של העולם | 19 (15) | 335 / 1,874 / 1,960 | 3:22 / 2:54 | A 52, B 50, C 52, D 45 | A 45, B 41, C 49, D 36 | `b3` at 0.9 |

The length rule of 2026-12-21 is met by all eight: topic videos 420 to 540 Hebrew `say` words (here 496 to 526), the opening 230 to 330 (273), the summary 330 to 450 (335); every version is under 5:00 with its holds and silent beats. The estimates are the ones `build_timeline.py --estimate` gives (0.414 s a word in English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and silent beats); the topic videos come to 4:16 to 4:32 in Hebrew and 4:32 to 4:44 in English. Every topic video has five takes, the opening three and the summary four, the same grouping in both languages. With five takes in a video of about 4:20, a take averages about 50 s in Hebrew, so 33 of the 37 takes are under the 60 to 90 s of the rule; the shortest (opening B 44 s, t1 D 36 s, t1 E 40 s, t3 E 37 s, t4 E 41 s, t6 E 36 s, summary B 41 s, summary D 36 s) are mostly closing takes (the takeaways and the bridge) or takes of the short opening and summary. If the voice keeps its tone better in longer takes, a short take can be joined to the one before it (four takes for a topic video); the rows stay as they are.

## The chapter's visual language

One idea carries the chapter: **the radar measures time, and everything else is built from it**. Every video draws
the same two things the same way: the wave the radar sends (a short packet in `C.a`, the radar's own light) and the
echo that comes back (`C.b`). Range is always measured on a straight axis from the radar, and the chain of the six
topics (echo time, pulses, resolution, the synthetic antenna, reading the image, phase) comes back as a strip of six
chips in the opening, at the end of topic 6 and in the summary. Where a picture cannot be to scale (the wave against
the cloud droplet, a volcano rising 10 cm, the 30 million wavelengths to the ground) it carries the tag
'not to scale' / 'לא בקנה מידה' or 'heights exaggerated' / 'הגבהים מוגזמים'; invented scenes (the flooded valley, the
map tiles) carry 'illustration' / 'איור להמחשה' (core.js `TAGS`).

Colours, by token name (core.js `C`), the same in all eight videos:

| Meaning | Token |
|---|---|
| The transmitted wave: the pulse, the chirp, the beam and its main lobe, the radar's "own light" | `C.a` (blue) |
| The echo: the returning wave, received power, echo blips on the scope | `C.b` (orange) |
| What works: two dots seen as two, the compressed peak, the synthetic aperture, coherence kept, check marks | `C.c` (green) |
| What is lost or wrong: the blind zone, the ghost, merged echoes, the noise floor, the outline of a shadow, the swapped order of layover, a struck-through misconception | `C.d` (pink) |
| Doppler and phase: crowded or spread crests, the shift graph, phase dials (the fringes themselves use the full hue wheel, as on the chapter's pages) | `C.e` (violet) |
| Sunlight, the optical camera and visible light (passive sensing) | `C.flare` |
| Water, rain and the river | `C.ice`; clouds are `C.muted` fills at partial opacity |
| The satellite, the number to look at, a result | `C.star` / `C.you` (gold) |
| Footnotes, sources, tags, the course-book note | `C.muted` |
| Ground, terrain and the Earth's disc | `C.panel` fill with a `C.muted` edge |

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). The captions are Hebrew in
both versions. core.js draws a caption on at most two lines (it splits a caption wider than 1,040 px near the middle).
Chapter 5 kept every caption under 140 characters; here the brief allows about 190, and 15 captions are longer than
140 (opening b2; t3 a2; t4 b1; t5 b1, d1, e5, f1, f2; t6 c1, e1; summary a1, a3, b1, b3, b4; the longest is summary
b4, 183 characters). Measure them when the first scene is drawn: a half line of about 92 characters may be wider than
the frame at the caption font. If it is, the fix is in the drawing (a slightly smaller caption font for those rows, or
three caption lines with the drawing kept above y = 560), not in the words.

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js): the
scene file adds its strings with `Object.assign(DICT, {...})`; the code holds the English string and the dictionary its
Hebrew. In the notes below every label is written as `'English' / 'עברית'`. Symbols and units inside formulas (R, c, t,
τ, λ, D, B, θ, σ, G, A, P_t, P_r, f_D, dR/dt, R_max, µs, ns, ms, km, m, cm, Hz, MHz, GHz, kW, W) and the names SAR,
InSAR, PRF, PRI, RCS, Sentinel-1, NISAR, Biomass, Seasat, SRTM, Endeavour, Goodyear, Nature and the channels HH, HV, VH,
VV and the bands X, C, L, P stay in Latin letters in both versions, as in the chapter; outside a formula a unit is a
word ('km' / 'ק״מ', 'µs' / 'מיקרו-שניות'). Bidi: never put a lone degree sign, ≥, ≈ or an arrow character next to
Hebrew text. Angles beside Hebrew are written with the word ('40 degrees' / '40 מעלות'), "about" is 'כ-' and an arrow
is drawn (core.js `arrow`, ch01 kit `arrowP`), never typed.

Mirroring. Diagrams are not mirrored: the radar or the satellite stays where the notes put it in both versions, and
range grows away from it (to the right on the pulse-and-echo line and the scope; down and to the right in the side
view: the satellite at the upper left, looking right); graphs (time, range, frequency, wavelength grow to the right
or upward); maps (north up, east right); the round display of the scanning radar (north up); the lobe plot. Everything
that follows reading order is mirrored with `X()` / `RX()` in the Hebrew version: title cards, chips and readouts
beside a picture, lists, tables, two panels side by side, the chain strip, the takeaways, the next-up card, the task
card. "In reading order" in the notes means from the side where a line starts (left in English, right in Hebrew).

Numbers on screen are the chapter's own and match the caption. Where the chapter gives two roundings of one number
(Sentinel-1's wavelength is 5.55 cm in the fact log, f28, and in the simulations, and 5.5 cm in the text) the screen
uses the text's number, the one the caption shows; formulas filled with Sentinel-1's numbers show the result the text
gives (3.8 km, 6 m). The title question of topic 4 says "4 kilometers" (rounded); its rows show 3.8 km.

Recurring pictures, so that a viewer recognises them from video to video:

- the pulse-and-echo line: a dish on the left, a `C.a` packet out, a `C.b` echo back, a range axis and a stopwatch
  (opening b3 and c1, t1 a1 to b4, t2 a1 and b1, t3 a2, summary a1);
- the A-scope, strength against time, with the transmit spike, the blind band, echoes and ghosts (t2 A to C, t3 a2 to
  a4);
- the formula card that builds term by term, each symbol glossed under it (t1 b1 and c3, t2 b1, c3 and d3, t3 a3, b3
  and c2, t4 c3 and d1);
- the lobe plot, main lobe and sidelobes (t1 c2 to c6, t3 c1);
- the beam's footprint on the ground, 3.8 km for Sentinel-1 (t3 c2 to c4, t4 d1 and d2, summary a5);
- the side view: the satellite at the upper left looking right, range rings, slant and ground range, look and
  incidence angles; in topic 5 it becomes the terrain section with the image strip under it (t4 B, t5 A to D,
  summary a4 and b1);
- the Sentinel-1 card (693 km, C band 5.55 cm, 12.3 m antenna, 29 to 46 degrees of incidence, 12 days, up to 100 MHz)
  (t2 a3, t3 b4, c3 and d2, t4 b4, d1, d5 and e1, t5 d3, t6 b1 and c1);
- the band strip X, C, L, P (t1 a4, t6 b3 and e1, summary c4);
- the course-book note, a `C.muted` card with a book glyph, that states the book's form and then the chapter's (t2 b4
  and e4, t3 c5, t4 c5, t6 d4);
- the chain strip of six chips (opening c1 to c6, t6 f4, summary A and B);
- the flood scene: a river valley at night under cloud, black water on the radar map (opening a1 to b1, t4 e3, t5 e3,
  summary c4).

## The shared kit: `tools/video/ch10_kit.js`

Loaded after `core.js` and `ch01_kit.js`, as chapter 5's pages load `core.js`, `ch01_kit.js` and `ch05_kit.js`. The
videos are pure functions of time, so the kit must carry its own physics: copy the pure functions of the chapter's
`sims/00-shared.js` (`window.CH10`; they draw on a context passed to them and keep no state) instead of loading the
page's simulations. Nothing from chapters 6 to 9 is needed; their kits are not written yet.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing (`at`, `cue`,
  `fade`, `pop`, `spring`), and the primitives `dot`, `circle`, `line`, `partLine`, `arrow`, `text`, `chip`, `pad`,
  `dim`, `earth`, `sat`, `saticon`, `person`, `card`, `kicker`, `checkMark`, `crossMark`, `TAGS`, the captions.
- `ch01_kit.js`: `topicTitle`, `takeaways`, `nextUp`, `readout`, `numChip`, `angleArc`, `rightAngle`, `formula` /
  `formulaCard` (the symbol-by-symbol card), `arrowP`, `fitLines`, `planeIcon`, `mountain`.
- copied from `ch05_kit.js` into the new kit (as chapter 5 copied what it needed from chapter 4): `term`, `bigFormula`,
  `pow10`, `plotBox`, `countTo`, `lensInset`, `iconChip`, `curveArrow`, `glide`, `globe`, `worldMap`, `moonIcon`,
  `sunDisc`, `dishIcon`, `clockChip`, `calendarStrip`, `rocketIcon`, `bookIcon`, `strike`, `stopwatch`,
  `questionList` (the model for the chain strip).
- copied from `ch04_kit.js`: `cameraIcon`, `flatAntenna` (the radar satellite's panel), `hillIcon`, `pixelGlyph`.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| physics `K10` | the constants `C`, `US_M`, `BANDS` (X, C, S, L, P), `S1` (Sentinel-1: h 693 km, λ 0.05547 m, L 12.3 m, W 0.821 m, incidence 29.1 to 46.0, B 100 MHz), `NEX` (the US weather radar: 700 kW, gain 35,480, λ 0.105 m, dish 8.5 m, beam 0.925 degrees, τ 1.57 µs); `rangeOf`, `timeOf`, `runamb`, `sinc`, `pattern(th, D, lam)`, `db`, `radarEq`, `sideGeom(h, inc)`, `sideFromLook`, `vOrb`, `vGround`; the formatters `len`, `time`, `sci`, `times` | `sims/00-shared.js`, `window.CH10` |
| `radarSat(x, y, s, opts)` | a satellite with a long flat antenna panel that lights when it transmits; the imaging satellite of the opening is the same body with a lens | `CH10.dish`; ch04 `flatAntenna`, `cameraIcon` |
| `packet(x, y, dir, t, opts)` | a short wave packet (the pulse, `C.a`) or an echo (`C.b`), with an optional chirp (crests crowding along it) | `CH10.packet`; `sims/topic-03.js`: `wave()` |
| `echoLine(x0, x1, y, t, opts)` | the pulse-and-echo line: a dish (or a person) on the left, a target, the packet out and back, the 'there' / 'back' legs, a range axis and a stopwatch | `sims/topic-01.js`, `Campus.sim('t1-echo')`: `lay()`, `xOfR()`, `xOfT()` |
| `sizeLadder(x, y, w, items)` | a logarithmic ladder of lengths: a cloud droplet (0.01 mm), visible light (0.5 µm), radar waves (3 to 70 cm), with brackets 'thousands of times' | new; the numbers of `content/topic-01.html` |
| `rainBand(x, y, w, h, t, waves)` | slanted rain and waves of chosen lengths crossing it, the short ones shrinking | new; `content/topic-01.html` |
| `lobePlot(cx, cy, r, D, lam, opts)` | the polar antenna pattern: the main lobe, the sidelobes, the beamwidth arc; a strong target in a sidelobe drawn where the radar thinks it is | `sims/topic-01.js`, `Campus.sim('t1-lobes')`: `rOf()`, `pt()`, `hpbw()`; `CH10.pattern`, `CH10.db` |
| `ppiScan(cx, cy, r, t, targets, opts)` | the round display of a scanning radar: range rings, a turning beam, targets lighting as it passes, rings when the beam is off, the smear arc of a wide beam | `sims/topic-01.js`, `Campus.sim('t1-scan')`: `xy()` |
| `echoScope(x, y, w, h, t, opts)` | the A-scope: strength against time; the transmit spike, the blind band, the echoes, a ghost after the next pulse, the noise floor | `sims/topic-02.js`, `Campus.sim('t2-blind')`, `Campus.sim('t2-ambig')`: `xTrue()`, `scope()`; `CH10.runamb` |
| `priClock(x, y, r, t, echoT)` | the clock dial of one PRI, the echo's hand running past 12 | new (the clock picture of `content/topic-02.html`) |
| `dutyBar(x, y, w, frac, label)` | a transmit slice and the listening rest of one period, to scale | new |
| `spreadView(x, y, t)` and `r4Bars(x, y, k)` | the wave spreading as arcs out and back, a patch growing as R² twice; echo bars at R and 2R against a bulb's one-way 1/R² | `sims/topic-02.js`, `Campus.sim('t2-r4')`: `pr()`, `oneWay()`; `CH10.radarEq` |
| `rcsShapes(x, y, shape, tilt, t)` | a sphere, a flat plate and a corner reflector with traced rays, and an echo bar for each | `sims/topic-02.js`: `traceCorner()`; `Campus.sim('t2-rcs')`: `sigma()`, `rays()` |
| `echoOverlap(x, y, w, h, gap, tau)` | two targets one behind the other and their echoes on the scope, merging or separating at half a pulse | `sims/topic-03.js`, `Campus.sim('t3-range')` |
| `chirpView(x, y, w, h, t, opts)` | a chirp, its rising frequency line, the copy sliding past the echo, the output with the compressed peak; the bandwidth bracket | `sims/topic-03.js`, `Campus.sim('t3-chirp')`: `chi()`, `outAt()`, `cycles()`, `sweep()`; `wave()`, `niceUp()` |
| `footprint(x, y, R, lam, D, opts)` | the beam from above, its footprint widening with range, the bracket 'R · λ / D' | `sims/topic-03.js`, `Campus.sim('t3-azimuth')`: `foot()` |
| `phasedArray(x, y, n, steer, t)` | a row of elements with a phase dial each, the tilted wavefront and the steered beam | `sims/topic-03.js`, `Campus.sim('t3-phased')` |
| `sideView(x, y, w, h, opts)` | the side-looking cross-section: the nadir pair of points, range rings, the beam to one side, slant and ground range, look and incidence angles | `sims/topic-04.js`, `Campus.sim('t4-side')`: `gp()`; `CH10.sideGeom`, `CH10.sideFromLook` |
| `dopplerPass(x, y, w, h, t)` | the track from above with a ground point, the distance bar, crests crowding then spreading, and the shift graph (positive, zero, negative) | `sims/topic-04.js`, `Campus.sim('t4-doppler')`: `foot()`, `fd()`, `xx()`; `gAt()`, `sat()` |
| `synthView(x, y, w, t, opts)` | the footprint sliding along the track, the lit stretch L bracketed, pulse ticks, the copies of the antenna fusing into the synthetic aperture | `sims/topic-04.js`, `Campus.sim('t4-synth')`: `synL()` |
| `swathMap(x, y, w, h, opts)` | a north-up map strip with an ascending and a descending pass and their right-looking swaths | `sims/topic-04.js`, `Campus.sim('t4-swath')`: `sub()`, `edges()`; `dest()`, `bearing()` |
| `terrainSection(x, y, w, h, prof, inc, t)` | a mountain or a building under parallel rays at an incidence angle, the shadow, and under it the image strip in slant range (foreshortening, the top and the base swapping in layover) | `sims/topic-05.js`: `profile()`, `image()`; `Campus.sim('t5-relief')`: `sx()`, `sy()` |
| `surfaceTiles(x, y, kinds, t)` | water as a mirror, ripples, a ploughed field, a forest with rays bouncing inside, a wet field, a wall-and-ground corner; a brightness scale | `sims/topic-05.js`, `Campus.sim('t5-surfaces')`: `bright()`, `gray()` |
| `speckleField(x, y, w, h, looks, t)` | a mottled field, an inset cell with its phasor sum, the looks averaged | `sims/topic-05.js`, `Campus.sim('t5-speckle')`: `phases()`, `cellI()`, `tipOf()`; `rayleigh()` |
| `polWave(x, y, pol, t)` | the wave as a shaken rope, H or V; the 2 x 2 grid of channels; channel bars per surface; the false-colour composite | `sims/topic-06.js`, `Campus.sim('t6-pol')`: `chan()`, `rgbOf()`, `surfIcon()` |
| `phaseWheel(x, y, r, phi)` | the phase as a dial | `sims/topic-06.js`: `wheelBar()` |
| `fringeMap(x, y, w, h, defo, lam, t)` | a volcano's fringes for a chosen rise and band, with noise where coherence is lost | `sims/topic-06.js`, `Campus.sim('t6-fringes')`: `paintIfg()`, `hueRGB()`, `noiseField()`, `sigPhi()` |
| `demView(x, y, w, h, base, t)` | two antennas at the same time, the baseline, the height contours | `sims/topic-06.js`, `Campus.sim('t6-dem')`: `profile()`, `dblArrow()` |
| `bandStrip(x, y, w, lit)` | the bands X, C, L, P with their wavelengths and missions | `CH10.BANDS` |
| `s1Card(x, y, keys)` | the Sentinel-1 card, showing only the keys asked for | `CH10.S1` |
| `bookNote(t, t0, book, chapter)` | the course-book note: the book's form, struck through or qualified, then the chapter's form | new; `bookIcon`, `strike` |
| `chainStrip(t, lit, labels)` | the six chips of the chapter, lit one by one, with a picture area above | new; like ch05 `questionList` |
| `floodScene(x, y, w, h, t, opts)` | the river valley from above: the flood spreading, the cloud deck, the night; with `radar` the black-water map look | new |
| `tradeSlider(x, y, w, ends, v)` | a two-ended slider with what each end gives (PRF in t2, incidence in t5) | new |
| `taskCard(t, t0)` | the chapter task of the summary: two products with empty slots for a band and a polarization | new |
| glyphs | `flashlightEye`, `bellBarge`, `earGlyph`, `stormCell`, `sirenGlyph`, `villageOutline`, `cityBlock`, `treeGlyph`, `volcanoGlyph`, `shuttleMast`, `procChip`, `bulbGlyph` | new |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English one (the cue words are in the script module, in spoken order, searched in the Hebrew `say` text with its niqqud removed; cue k is the same picture change in both languages). «...» is the Hebrew caption (shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say` text of the module. Rows `S0`, `T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch10_opening` · סרטון פתיחה: איך רואים בלילה ודרך עננים?

20 rows (16 narrated), 273 words of Hebrew `say` (1,480 characters without niqqud); about 2:48 in English and 2:24 in Hebrew. 22 vocalized words (16 forms). Poster: row `b1` at 0.9 (a split frame over the flooded valley: on the left the optical view, nothing but the white top of the cloud; on the right the radar map of the same valley at night, the flood black against bright fields, with the radio wave crossing the cloud between them).

Takes (the same in both languages): A: s1, a1, a2, a3, b1; B: b2, b3, c1, c2; C: c3, c4, c5, c6, d1, d2, d3.

Outline in `data/00-meta.json`: The meta outline says the map is made "from 700 km" (מגובה 700 ק"מ); the chapter's opening page says "from hundreds of kilometers", and the video follows the page (c3). The meta outline also starts with a side-by-side optical and radar picture of the same flood; the video tells it as the opening page does, as a story (a1 to a3), and shows the side-by-side in a3. Suggested outline: "נהר עולה על גדותיו בלילה, מתחת לענן כבד. לוויין צילום רואה רק את ראש הענן, ובכל זאת בבוקר יש מפת הצפה ברזולוציה של מטרים: מלוויין מכ"ם, שמביא אור משלו ומודד זמן של הד. שישה נושאים, מזמן של הד לתמונה."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker in reading order: 'Chapter 10 · Radar and SAR' / 'פרק 10 · מכ״ם ו-SAR'.
- `s1` (hold 0.5 s) «פרק 10: מכ״ם ו-SAR. איך רואים בלילה, ודרך עננים?»
  - EN: "Chapter ten: radar and SAR. How do you see at night, and through clouds?"
  - Title card (ch01 kit: topicTitle), mirrored in Hebrew. **@מכם / radar:** the title 'Radar and SAR' / 'מכ״ם ו-SAR' lands. **@בלילה / night:** the frame darkens to night; a small Moon glyph (ch05 kit: moonIcon) at the upper reading-order end. **@עננים / clouds:** a grey cloud deck (C.muted, half transparent) drifts across the upper half; the question 'How do you see at night, and through clouds?' / 'איך רואים בלילה, ודרך עננים?' under the title.

**A · The hook**

- `a1` «נהר עולה על גדותיו בלילה, בסערה. ענן כבד מכסה את כל האזור, ויכסה אותו עוד כמה ימים.»
  - EN: "A river overflows at night, in a storm. Heavy cloud covers the whole area, and will for days."
  - The scene `floodScene` from above (a map, not mirrored): a river (C.ice) winding through fields (C.panel) and a small town (grey blocks); rain streaks; tag 'illustration' / 'איור להמחשה'. **@נהר / river:** the river swells past its banks; a C.ice flood patch spreads over the fields beside it. **@ענן / cloud:** the cloud deck slides over the whole scene and hides it (only a faint outline of the river under it). **@ימים / days:** a calendar strip (ch05 kit: calendarStrip) ticks 'Day 1', 'Day 2', 'Day 3' / 'יום 1', 'יום 2', 'יום 3'; the cloud stays.
- `a2` (hold 0.4 s) «לוויין צילום שחולף מעל רואה דבר אחד: את החלק העליון של הענן. ובלילה, אפילו לא את זה.»
  - EN: "An imaging satellite passing overhead sees one thing: the top of the cloud. And at night, not even that."
  - An imaging satellite (sat glyph with a C.flare lens, ch04: cameraIcon) enters along the top edge. **@צילום / imaging:** label 'imaging satellite' / 'לוויין צילום'; a view cone from it down to the cloud deck. **@העליון / top:** a lens inset (ch05 kit: lensInset) shows what it sees: white cloud tops only; tag 'the top of the cloud' / 'החלק העליון של הענן'. **@ובלילה / night:** the inset turns black; tag 'at night: nothing' / 'בלילה: כלום'.
- `a3` (hold 0.5 s) «ובכל זאת, למחרת בבוקר יש בידי צוותי ההצלה מפה של השטח המוצף, שצולמה בחושך ודרך הענן, ברזולוציה של מטרים בודדים.»
  - EN: "Yet by the next morning, rescue teams hold a map of the flooded area, taken in the dark and through the cloud, at a resolution of a few meters."
  - The cloud deck and the night stay. **@בבוקר / morning:** clock chip 'Next morning' / 'למחרת בבוקר'. **@מפה / map:** a map tile in the inset: the flood as a black patch on grey fields, the river a black line (the radar look; tag 'illustration' / 'איור להמחשה'). **@בחושך / dark:** two chips under the tile, each with a check mark: 'in the dark' / 'בחושך', 'through the cloud' / 'דרך הענן'. **@מטרים / meters:** a scale bar on the tile, 'a few meters' / 'מטרים בודדים'.
- `b1` «המפה הזאת הגיעה מלוויין מכ״ם. הוא לא מחכה לשמש: הוא מביא אור משלו, גל רדיו קצר שעובר דרך העננים כאילו אינם, פוגע בקרקע וחוזר.»
  - EN: "That map came from a radar satellite. It doesn't wait for sunlight: it brings its own light, a short radio wave that passes through clouds as if they weren't there, hits the ground and comes back."
  - The imaging satellite leaves; a radar satellite (sat glyph with a long flat antenna panel, C.you) takes its place, looking down and to one side. **@מכם / radar:** label 'radar satellite' / 'לוויין מכ״ם'. **@משלו / own:** the antenna panel lights; a short C.a pulse (a wave packet) leaves it, slanting down. **@העננים / clouds:** the pulse crosses the cloud deck without losing height (the cloud stays drawn; the packet keeps its size). **@וחוזר / back:** the pulse hits the fields; a C.b echo climbs back to the antenna. The frame splits into two panels in reading order (the poster frame): the optical view, nothing but the white top of the cloud, and the radar map of the same valley at night, the flood black against bright fields, the wave crossing the cloud between them.
- `b2` «בפרק 8 ראינו שמצלמה צריכה שמש ושמיים נקיים, ושבדרך כלל כשני שלישים מכדור הארץ מכוסים בעננים. חיישן שמביא אור משלו פותר את שתי הבעיות בבת אחת.»
  - EN: "In chapter eight we saw that a camera needs sunlight and clear skies, and that about two-thirds of the Earth is usually under cloud. A sensor that brings its own light solves both at once."
  - Two columns side by side, in reading order: 'Camera' / 'מצלמה' and 'Radar' / 'מכ״ם'. **@שמונה / eight:** chip 'Chapter 8' / 'פרק 8'; under 'Camera' two needs, each with a glyph: 'sunlight' / 'שמש' (sunDisc) and 'clear sky' / 'שמיים נקיים'. **@שלישים / two-thirds:** a small globe (ch05 kit: globe) with cloud painted over two thirds of it; readout 'about 2/3 under cloud' / 'כשני שלישים בעננים'. **@שתי / both:** under 'Radar' the two needs appear struck through (ch05 kit: strike), and one chip replaces them: 'its own light' / 'אור משלו'.
- `b3` (hold 0.5 s) «אבל מכ״ם לא מצלם. הוא מודד זמן: כמה זמן לקח להד לחזור. בפרק הזה נבנה, צעד אחרי צעד, את הדרך מזמן של הד לתמונה.»
  - EN: "But radar doesn't take pictures. It measures time: how long the echo took to return. This chapter builds, step by step, the road from an echo's time to an image."
  - The columns fade. **@מצלם / pictures:** a camera glyph, struck through. **@זמן / time:** a stopwatch (ch05 kit: stopwatch) beside a pulse and its echo; label 'how long did the echo take?' / 'כמה זמן לקח להד?'. **@צעד / step:** a staircase of six steps rises in reading order; the stopwatch sits on the first step. **@לתמונה / image:** the radar map tile of a3 appears on the top step; labels 'echo time' / 'זמן הד' at the bottom and 'image' / 'תמונה' at the top.

**C · The map of the chapter**

- `T1` (silent, 0.6 s). Cross-fade: the staircase becomes the chain strip (`chainStrip`), six numbered empty chips in reading order across the frame.
- `c1` «שישה נושאים. אחד: המכ״ם הפשוט ביותר, שאומר רק ״יש שם משהו, במרחק כזה״. טווח מזמן ההד, וכיוון מהאלומה.»
  - EN: "Six topics. One: the simplest radar, which says only: something is there, this far away. Range from the echo's time, and direction from the beam."
  - The chain strip; above it a work area for the picture of each chip. **@שישה / Six:** the six chips pop in, numbered 1 to 6. **@הפשוט / simplest:** chip 1 lights ('The radar principle' / 'עקרון המכ״ם'); above it a dish (ch04: dishIcon) sends a pulse to a target and the echo returns. **@טווח / Range:** label 'range from echo time' / 'טווח מזמן ההד' with a stopwatch. **@וכיוון / direction:** a narrow beam wedge sweeps from the dish; label 'direction from the beam' / 'כיוון מהאלומה'.
- `c2` «שניים: למה מכ״ם משדר בפולסים, ומה זה עולה: אזור עיוור מקרוב, ״רוחות״ מרחוק, והד שנחלש עם המרחק בחזקה רביעית.»
  - EN: "Two: why a radar transmits in pulses, and what that costs: a blind zone up close, ghosts from far away, and an echo that fades with distance to the fourth power."
  - Chip 2 lights ('Pulses' / 'פולסים'). **@שניים / Two:** the chip label appears. **@בפולסים / pulses:** a pulse train: short C.a bursts with long silences between them. **@עיוור / blind:** a C.d band near the dish: 'blind zone' / 'אזור עיוור'. **@רוחות / ghosts:** a far target's echo returns late and a pale copy of it shows up near the dish: 'ghost' / 'רוח'. **@רביעית / fourth:** the echo blip shrinks as the target moves out; chip 'R⁴' beside it.
- `c3` «שלושה: רזולוציה. כדי לצלם מטר אחד מגובה של מאות קילומטרים, צריך אנטנה באורך 15 קילומטרים.»
  - EN: "Three: resolution. To image one meter from hundreds of kilometers up, you'd need an antenna fifteen kilometers long."
  - Chip 3 lights ('Resolution' / 'רזולוציה'). **@שלושה / Three:** two targets drift together until their echoes merge into one blob. **@מטר / meter:** readout '1 m' / '1 מ׳' (the detail wanted). **@חמישה / fifteen:** an antenna bar grows along the frame to '15 km' / '15 ק״מ', with a tiny satellite beside it for scale.
- `c4` «ארבעה: איך לווייני SAR בונים אנטנה כזאת מהתנועה שלהם.»
  - EN: "Four: how SAR satellites build such an antenna from their own motion."
  - Chip 4 lights ('SAR' / 'SAR'). **@ארבעה / Four:** the satellite with its short antenna flies along the track, leaving faint copies of the antenna behind it. **@מהתנועה / motion:** the copies join into one long dashed antenna; label 'synthetic aperture' / 'מפתח סינתטי'.
- `c5` «חמישה: לקרוא את התמונה המוזרה שמתקבלת, שבה הרים נוטים אל הלוויין ומים שקטים נראים שחורים.»
  - EN: "Five: reading the strange image that results, where mountains lean toward the satellite and calm water looks black."
  - Chip 5 lights ('Reading the image' / 'פענוח התמונה'); a small radar-look tile. **@חמישה / Five:** the label appears. **@הרים / mountains:** a mountain outline in the tile leans its peak toward the satellite's side. **@שחורים / black:** a lake in the tile turns black.
- `c6` (hold 0.5 s) «ושישה: מה עוד מספר הגל שחוזר, עד תזוזות של מילימטרים בקרקע.»
  - EN: "And six: what more the returning wave can tell, down to ground movements of millimeters."
  - Chip 6 lights ('Polarization and phase' / 'קיטוב ופאזה'). **@ושישה / six:** colour fringes (rings) spread over a volcano tile. **@מילימטרים / millimeters:** readout 'millimeters' / 'מילימטרים' with a small ruler.

**D · What you will be able to do; what to bring**

- `T2` (silent, 0.6 s). The chain strip slides up to the top edge and dims.
- `d1` «בסוף הפרק תחשבו מרחק מזמן ההד ורזולוציה מהאלומה, ותפענחו תמונת SAR: צל, קיצור חזיתי, הטלה ובהירות.»
  - EN: "By the end, you'll calculate range from an echo's time and resolution from the beam, and read a SAR image: shadow, foreshortening, layover and brightness."
  - A list card in reading order: 'By the end of the chapter' / 'בסוף הפרק'. **@בסוף / end:** the heading appears. **@מרחק / range:** line 1 'range from an echo's time' / 'מרחק מזמן ההד' with the chip 'R = c·t / 2'; line 2 'resolution from the beam' / 'רזולוציה מהאלומה'. **@סאר / SAR:** line 3 'read a SAR image' / 'לפענח תמונת SAR'. **@ובהירות / brightness:** four small tags under it, each with a glyph: 'shadow' / 'צל', 'foreshortening' / 'קיצור חזיתי', 'layover' / 'הטלה', 'brightness' / 'בהירות'.
- `d2` «תצטרכו אורך גל וחיישן אקטיבי מפרק 8, ורוחב סרט, קורלציה ופאזה מפרק 9. כל מושג מהם יקבל כאן שורת תזכורת.»
  - EN: "You'll need wavelength and active sensors from chapter eight, and bandwidth, correlation and phase from chapter nine. Each gets a one-line reminder."
  - A second card: 'What to bring' / 'מה להביא'. **@שמונה / eight:** chip 'Chapter 8: wavelength, active sensor' / 'פרק 8: אורך גל, חיישן אקטיבי'. **@תשע / nine:** chip 'Chapter 9: bandwidth, correlation, phase' / 'פרק 9: רוחב סרט, קורלציה, פאזה'. **@תזכורת / reminder:** a note glyph: 'a one-line reminder for each' / 'שורת תזכורת לכל מושג'.
- `d3` (hold 1.6 s) «כשעתיים של טקסט והדגמות, ועוד מבחני תרגול. נתחיל במכ״ם הפשוט ביותר: הד.»
  - EN: "About two hours of reading and demos, plus practice tests. Let's start with the simplest radar of all: an echo."
  - The cards shrink. **@כשעתיים / two:** clock chip 'about 2 hours' / 'כשעתיים'. **@תרגול / practice:** chip 'practice tests' / 'מבחני תרגול' with a check mark. **@הד / echo:** next-up card (ch01 kit: nextUp): 'Topic 1 · The radar principle' / 'נושא 1 · עקרון המכ״ם'; a dish sends one pulse and its echo returns.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_t1` · סיכום נושא 1: עקרון המכ"ם

31 rows (25 narrated), 505 words of Hebrew `say` (2,734 characters without niqqud); about 4:40 in English and 4:20 in Hebrew. 47 vocalized words (28 forms). Poster: row `b2` at 0.9 (the range card: a dish on the left, a pulse travelling to a target and its echo travelling back, the formula R = c·t / 2 with its symbols, and the readout "1 µs = 150 m").

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: The meta outline fits the video. It leaves out the clouds-and-rain part and the 1904 history, which the topic page teaches first, and the airport radar and the smear of the beam, which close the page; the video has all of them. Suggested outline: "מכ"ם הוא חיישן אקטיבי שמביא גל משלו, וגלים של סנטימטרים עוברים בעננים. טווח = מהירות האור כפול זמן ההד, חלקי 2: כל מיקרו-שנייה היא 150 מטר. רוחב האלומה ≈ λ/D: אנטנה גדולה, אלומה צרה. סריקה הופכת טווח וכיוון למפה, והאלומה מורחת כל מטרה על רוחבה."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker in reading order: 'Chapter 10 · Topic 1 · Summary' / 'פרק 10 · נושא 1 · סיכום'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הראשון: איך מכ״ם יודע כמה רחוק ובאיזה כיוון?»
  - EN: "Topic one in short: how does a radar know how far, and in which direction?"
  - Title card (ch01 kit: topicTitle): 'The radar principle' / 'עקרון המכ״ם'. **@רחוק / far:** the question line appears: 'How far' / 'כמה רחוק'; a pulse runs from a dish to a target on a line under the title. **@כיוון / direction:** the second half: 'and in which direction?' / 'ובאיזה כיוון?'; a beam wedge opens from the dish.

**A · An echo, an active sensor, and clouds**

- `a1` «צועקים מול מצוק, ואחרי שתי שניות חוזר הד. הקול נע 340 מטר בשנייה, הלוך וחזור, ולכן המצוק במרחק 340 מטר.»
  - EN: "Shout at a cliff, and an echo returns two seconds later. Sound moves three hundred forty meters a second, there and back: the cliff is three hundred forty meters away."
  - The recurring pulse-and-echo line (`echoLine`, not mirrored: the source on the left, distance growing to the right): a person on the left, a cliff on the right, a distance axis in metres. **@צועקים / Shout:** a C.a arc of sound leaves the person. **@הד / echo:** the arc reaches the cliff; a C.b arc comes back; a stopwatch beside the person stops at '2 s' / '2 שניות'. **@הלוך / there:** the two legs are drawn as two arrows over the axis, 'there' / 'הלוך' and 'back' / 'חזור'; readout 'sound: 340 m/s' / 'קול: 340 מטר בשנייה'. **@המצוק / cliff:** the result readout '340 m' / '340 מטר' at the cliff (C.you): 340 × 2 / 2.
- `a2` «מכ״ם עושה אותו דבר עם גל רדיו, במהירות האור. הוא חיישן אקטיבי: גם הפנס וגם העין. לכן לילה לא מפריע לו.»
  - EN: "A radar does the same with a radio wave, at the speed of light. It's an active sensor, the flashlight and the eye at once, so night doesn't bother it."
  - The person and the cliff fade; a dish (ch04: dishIcon) takes the source's place, a target block on the right. **@רדיו / radio:** a C.a radio pulse leaves the dish; tag 'speed of light' / 'מהירות האור'. **@אקטיבי / active:** an icon of a flashlight and an eye merges into the dish; label 'active sensor' / 'חיישן אקטיבי'. **@לילה / night:** the background turns to night; the pulse and the echo still run (check mark).
- `a3` «ועננים? טיפת ענן היא כמאית מילימטר. אור נראה, באורך גל של כחצי מיקרון, מתפזר בה, ולכן הענן אטום.»
  - EN: "And clouds? A cloud droplet is about a hundredth of a millimeter. Visible light, half a micron long, scatters off it, so the cloud is opaque."
  - A size ladder (`sizeLadder`, a log scale of lengths growing to the right, not mirrored). **@טיפת / droplet:** a cloud droplet dot on the ladder: '0.01 mm' / '0.01 מ״מ'. **@נראה / Visible:** a C.flare wave of visible light at '0.5 µm' / '0.5 מיקרון', far left of the droplet; it hits a cloud and scatters in all directions. **@אטום / opaque:** the cloud fills white and solid: 'opaque' / 'אטום'.
- `a4` «מכ״מים של לוויינים משדרים בגלים של 3 עד 70 ס״מ, ארוכים פי אלפים מהטיפות. הם עוברים את הענן כאילו לא היה שם.»
  - EN: "Satellite radars use waves of three to seventy centimeters, thousands of times longer than the drops. They cross the cloud as if it weren't there."
  - The ladder stays. **@שלושה / three:** a C.a span from '3 cm' to '70 cm' / '3 ס״מ' to '70 ס״מ' on the ladder, labelled 'satellite radars' / 'מכ״מים של לוויינים'. **@אלפים / thousands:** a bracket between the droplet and the span: '× thousands' / 'פי אלפים'. **@עוברים / cross:** a long C.a wave crosses the cloud unchanged.
- `a5` (hold 0.4 s) «אבל לא דרך הכול: גשם כבד מאוד מחליש גלים של 3 עד 6 ס״מ. גל של 24 ס״מ עובר גם אותו.»
  - EN: "But not through everything: very heavy rain weakens waves of three to six centimeters. A twenty-four-centimeter wave gets through even that."
  - A band of heavy rain (slanted C.ice streaks) replaces the cloud. **@גשם / rain:** a 3 to 6 cm wave enters the rain and comes out weaker (its amplitude shrinks); tag 'very heavy rain' / 'גשם כבד מאוד'. **@עשרים / twenty-four-centimeter:** a 24 cm wave passes the rain at full size; check mark; tag '24 cm' / '24 ס״מ'.
- `a6` (hold 0.4 s) «הרעיון ותיק. ב-1904 צלצל על הריין מכשיר כשדוברה חלפה, כמה מאות מטרים ממנו. הוא נתן כיוון, אבל לא מרחק.»
  - EN: "The idea is old: in nineteen-oh-four, a device on the Rhine rang a bell when a barge passed a few hundred meters away. It gave direction, not distance."
  - A small river scene (not mirrored): a river, a barge (C.muted) sailing, a box with a bell on the bank. Tag '1904'. **@הריין / Rhine:** label 'the Rhine' / 'הריין'; the barge passes, the bell rings (short C.you rings), a chip 'a few hundred meters' / 'כמה מאות מטרים'. **@כיוון / direction:** a direction arrow from the box to the barge: 'direction' / 'כיוון' (check). **@מרחק / distance:** a distance bar with a question mark, struck through: 'distance' / 'מרחק'.

**B · Range from the echo time**

- `T1` (silent, 0.6 s). Cross-fade back to the pulse-and-echo line: a dish on the left, a target on the right, a range axis in kilometres.
- `b1` «הגל עובר את המרחק פעמיים, הלוך וחזור. לכן הטווח שווה למהירות האור כפול זמן ההד, חלקי 2.»
  - EN: "The wave covers the distance twice, there and back. So the range equals the speed of light times the echo time, divided by two."
  - The pulse-and-echo line. A C.a pulse goes out and a C.b echo returns, over and over. **@פעמיים / twice:** the path is drawn twice, as two arrows: 'there' / 'הלוך', 'back' / 'חזור'. **@הטווח / range:** the formula card (ch01 kit: formulaCard) builds: 'R' = ... with the gloss 'range' / 'טווח'. **@האור / light:** 'c' with the gloss 'speed of light' / 'מהירות האור'. **@זמן / time:** 't' with the gloss 'echo time' / 'זמן ההד'. **@שתיים / two:** '/ 2' lights C.you, with the gloss 'there and back' / 'הלוך וחזור'. The card reads R = c·t / 2.
- `b2` (hold 0.3 s) «האור עובר 300 מטר במיקרו-שנייה. חצי מזה הוא כלל האצבע של הפרק: כל מיקרו-שנייה של המתנה היא 150 מטר של טווח.»
  - EN: "Light covers three hundred meters in a microsecond. Half that is the chapter's rule of thumb: each microsecond of waiting is a hundred fifty meters of range."
  - The pulse-and-echo line and the formula card of b1 stay (the poster frame is the end of this row); a time axis in microseconds appears under the range axis, the two in step. **@שלוש / three:** a light ray runs 300 m in one tick: readout '1 µs: 300 m of light' / 'מיקרו-שנייה: 300 מטר של אור'. **@חצי / Half:** the 300 m is halved by a bracket. **@מאה / hundred:** the rule chip (C.you), kept on screen to the end of the section: '1 µs = 150 m' / 'מיקרו-שנייה = 150 מטר'.
- `b3` «הד אחרי 500 מיקרו-שניות: מטרה ב-75 ק״מ. מטרה ב-150 ק״מ: הד אחרי אלפית שנייה.»
  - EN: "An echo after five hundred microseconds: a target at seventy-five kilometers. A target at a hundred fifty kilometers: an echo after one millisecond."
  - Two worked examples as rows of a small table in reading order. **@חמש / five:** a stopwatch reads '500 µs'. **@בשבעים / seventy-five:** the result '75 km' / '75 ק״מ' (500 × 150 m). **@במאה / hundred:** the second row: a target at '150 km' / '150 ק״מ'. **@אלפית / millisecond:** its echo time '1 ms' / 'אלפית שנייה' (1,000 µs).
- `b4` (hold 0.3 s) «הטעות הנפוצה: לשכוח לחלק ב-2. ואז כל מטרה נראית רחוקה פי שניים ממה שהיא.»
  - EN: "The common mistake is forgetting to divide by two. Then every target looks twice as far as it is."
  - The misconception card. **@לחלק / divide:** the formula without '/ 2' in C.d; a target dot is drawn at twice its range. **@פי / twice:** a ghost of the target at '× 2' / 'פי 2' its distance, struck through; the correct dot stays.
- `b5` «ומהחלל: לוויין בגובה 700 ק״מ שמביט מעט הצידה נמצא כ-850 ק״מ מהקרקע. ההד חוזר אליו אחרי 5.7 אלפיות שנייה.»
  - EN: "From space: a satellite seven hundred kilometers up, looking slightly aside, is about eight hundred fifty kilometers from the ground. Its echo returns after five point seven milliseconds."
  - A cross-section (not mirrored): the Earth's curve at the bottom, a satellite at 700 km, its line of sight slanting down to the ground. **@שבע / seven:** altitude bar '700 km' / '700 ק״מ'. **@כשמונה / eight:** the slanted line labelled '≈ 850 km' / 'כ-850 ק״מ' (the slant distance). **@חמש / five:** a stopwatch at the satellite: '5.7 ms' / '5.7 אלפיות שנייה' (850 km / 150 m per µs).

**C · Direction: the beam**

- `T2` (silent, 0.6 s). Cross-fade: the dish alone in the middle of the frame, a few targets around it.
- `c1` «הד אחד אומר כמה רחוק, אבל לא מאיפה. בשביל כיוון צריך פנס, לא נורה חשופה: אנטנה שמקשיבה לכיוון אחד בכל פעם.»
  - EN: "One echo tells how far, not from where. For direction you need a flashlight, not a bare bulb: an antenna that listens one way at a time."
  - One target echoes back to the dish. **@מאיפה / where:** the echo returns as a full circle around the dish: the dish knows how far, not where; label 'where?' / 'מאיפה?'. **@פנס / flashlight:** a bare bulb glyph lights everything around it; then a flashlight glyph lights one wedge. **@אנטנה / antenna:** the dish becomes a directional antenna with a single narrow beam.
- `c2` «מול האנטנה, הגלים מכל חלקיה מגיעים יחד ומתחזקים. בכיוונים אחרים חלקם מתבטלים. כך נוצרת אונה ראשית, האלומה, ולצידה אונות צד חלשות.»
  - EN: "Straight ahead, the waves from all its parts add up; elsewhere, some cancel. The result is a main lobe, the beam, with weak sidelobes beside it."
  - The lobe plot (`lobePlot`, not mirrored): a row of small radiators across a dish face, little waves leaving each. **@יחד / add:** straight ahead the little waves line up crest to crest and add; one long C.a arrow. **@מתבטלים / cancel:** at an angle the waves arrive out of step and cancel; short arrows that sum to almost nothing. **@ראשית / main:** the polar pattern draws itself: the main lobe, labelled 'beam' / 'אלומה'. **@צד / sidelobes:** the small sidelobes beside it, labelled 'sidelobes' / 'אונות צד'.
- `c3` «רוחב האלומה הוא בערך אורך הגל חלקי גודל האנטנה, ברדיאנים. רדיאן אחד הוא כ-57 מעלות.»
  - EN: "The beamwidth is about the wavelength divided by the antenna's size, in radians. One radian is about fifty-seven degrees."
  - The formula card beside the lobe plot. **@רוחב / beamwidth:** an angle arc across the main lobe (ch01 kit: angleArc), labelled 'beamwidth' / 'רוחב אלומה': 'θ ≈ λ / D'. **@אורך / wavelength:** 'λ' glossed 'wavelength' / 'אורך גל'. **@גודל / size:** 'D' glossed 'antenna size' / 'גודל האנטנה'. **@רדיאן / radian:** a chip 'in radians; 1 rad ≈ 57°' / 'ברדיאנים; רדיאן אחד הוא כ-57 מעלות'.
- `c4` (hold 0.3 s) «מכ״ם מזג האוויר האמריקני: צלחת של 8.5 מטר בגל של 10.5 ס״מ, 81 אורכי גל. האלומה שלו קצת פחות ממעלה.»
  - EN: "The American weather radar: an eight-and-a-half-meter dish at ten and a half centimeters, eighty-one wavelengths. Its beam is a little under one degree."
  - A dish 8.5 m wide with a wavelength ruler of 10.5 cm laid along it. **@צלחת / dish:** labels '8.5 m dish' / 'צלחת של 8.5 מטר' and 'λ = 10.5 cm' / 'λ = 10.5 ס״מ'; tag 'US weather radar' / 'מכ״ם מזג האוויר האמריקני'. **@שמונים / eighty-one:** a counter runs '81 wavelengths' / '81 אורכי גל' across the dish. **@ממעלה / degree:** the beam shrinks to a thin wedge; readout 'under 1 degree' / 'פחות ממעלה'.
- `c5` «שימו לב לכיוון: אנטנה גדולה יותר נותנת אלומה צרה יותר, לא רחבה. ואותה צלחת בתדירות כפולה נותנת אלומה ברוחב חצי.»
  - EN: "Note: a bigger antenna gives a narrower beam, not a wider one. And the same dish at double the frequency gives a beam half as wide."
  - Two dishes and their lobes side by side (`lobePlot` twice). **@גדולה / bigger:** the right dish grows to twice the size. **@צרה / narrower:** its lobe narrows to half; C.d tag on the wrong intuition 'bigger, wider' / 'גדולה, רחבה', struck through. **@כפולה / double:** the first dish again, the wave drawn twice as dense: 'double frequency' / 'תדירות כפולה'. **@חצי / wide:** its lobe narrows to half as well: 'half the beamwidth' / 'חצי רוחב'.
- `c6` (hold 0.4 s) «המכ״ם מניח שכל הד הגיע מהאונה הראשית. לכן מטרה חזקה מאוד באונת צד יכולה להופיע בכיוון הלא נכון.»
  - EN: "The radar assumes every echo came from the main lobe. So a very strong target in a sidelobe can appear in the wrong direction."
  - The lobe plot with a strong target (a large reflector) placed in a sidelobe. **@הראשית / main:** the radar's display draws every echo on the main lobe's axis. **@צד / sidelobe:** the strong target's echo comes in through the sidelobe. **@הלא / wrong:** it is drawn on the display in the main lobe's direction, C.d, labelled 'wrong direction' / 'כיוון לא נכון'.

**D · Scanning: from range and direction to a map**

- `T3` (silent, 0.6 s). Cross-fade to a round display (`ppiScan`, not mirrored; north up): an antenna at the centre, range rings.
- `d1` «זמן ההד נותן טווח, והכיוון של האלומה באותו רגע נותן כיוון. יחד, נקודה אחת. כדי לראות הכול, מסובבים את האלומה.»
  - EN: "The echo time gives range, and where the beam pointed gives direction. Together, one point. To see everything, you turn the beam."
  - The round display. **@טווח / range:** an echo time marks a range ring. **@כיוון / direction:** the beam points one way: the ring is cut at one place. **@נקודה / point:** one dot (C.you) where the ring and the beam meet: 'one point' / 'נקודה אחת'. **@מסובבים / turn:** the beam starts turning; dots light up as it passes the targets.
- `d2` «מכ״ם של שדה תעופה מסובב את האלומה פעם ב-4.8 שניות, וממפה עד 110 ק״מ. בלי אנטנה כיוונית, כל מטרה הייתה טבעת, כמו בפרק 1.»
  - EN: "An airport radar turns its beam every four point eight seconds, mapping out to a hundred ten kilometers. With no directional antenna, each target would be a ring, as in chapter one."
  - The airport radar: the beam turning around the display. **@בארבע / four:** a clock chip 'one turn: 4.8 s' / 'סיבוב: 4.8 שניות'. **@מאה / hundred:** the outer ring labelled '110 km' / '110 ק״מ'. **@טבעת / ring:** the beam switches off: each target becomes a full ring (as in chapter 1); chip 'Chapter 1' / 'פרק 1'.
- `d3` (hold 0.5 s) «וגם אלומה צרה מורחת כל מטרה לקשת. ב-60 ק״מ, אלומה של מעלה וחצי מורחת אותה על כקילומטר וחצי. שתי מטרות במרחק כמה מאות מטרים ייראו כאחת.»
  - EN: "Even a narrow beam smears a target into an arc: at sixty kilometers, a one-and-a-half-degree beam spreads it over a kilometer and a half. Two targets a few hundred meters apart merge into one."
  - A close-up of one target on the display. **@לקשת / arc:** the target is drawn as an arc across the beam. **@בשישים / sixty:** range ring '60 km' / '60 ק״מ'; beam '1.5 degrees' / 'מעלה וחצי'. **@כקילומטר / kilometer:** the arc measured: '≈ 1.5 km' / 'כקילומטר וחצי' (60 km × 0.026 rad). **@כאחת / one:** two targets a few hundred metres apart merge into one arc: 'one' / 'אחת'.

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaway card.
- `e1` «שלושה דברים לקחת מהנושא. אחד: מכ״ם מביא את הגל שלו, ולכן רואה בלילה, וגלים של סנטימטרים עוברים בעננים.»
  - EN: "Three things to take away. One: radar brings its own wave, so it sees at night, and centimeter waves pass through clouds."
  - Takeaways (ch01 kit: takeaways), in reading order. **@אחד / One:** item 1 appears with a dish glyph. **@בלילה / night:** a Moon glyph: 'at night' / 'בלילה'. **@בעננים / clouds:** a cloud glyph with a wave through it: 'through clouds' / 'דרך עננים'.
- `e2` «שניים: הטווח הוא מהירות האור כפול זמן ההד, חלקי 2, כי הדרך הלוך וחזור. כל מיקרו-שנייה היא 150 מטר.»
  - EN: "Two: range is the speed of light times the echo time, over two, for the round trip. Each microsecond is a hundred fifty meters."
  - **@שניים / Two:** item 2: the formula 'R = c·t / 2'. **@מיקרו-שנייה / microsecond:** the chip '1 µs = 150 m' / 'מיקרו-שנייה = 150 מטר'.
- `e3` (hold 0.5 s) «שלושה: רוחב האלומה הוא אורך הגל חלקי גודל האנטנה. אלומה צרה שמסתובבת בונה מפה, וכל מטרה נמרחת על רוחבה.»
  - EN: "Three: beamwidth is wavelength over antenna size. A narrow, turning beam builds a map, and smears each target across its width."
  - **@שלושה / Three:** item 3: 'θ ≈ λ / D' with a small lobe. **@מפה / map:** a tiny round display with a turning beam and one smeared arc.
- `e4` (hold 1.6 s) «בנושא הבא: למה מכ״ם משדר בפולסים, ומה זה עולה לו. מטרות קרובות שהוא לא רואה, ורחוקות שמופיעות במקום הלא נכון.»
  - EN: "Next topic: why radars transmit in pulses, and what it costs them: close targets they can't see, and distant ones in the wrong place."
  - Next-up card (ch01 kit: nextUp): 'Topic 2 · Pulses, ambiguity and the radar equation' / 'נושא 2 · פולסים, עמימות ומשוואת המכ״ם'. **@בפולסים / pulses:** a pulse train leaves a dish. **@קרובות / close:** a C.d band near the dish (the blind zone). **@ורחוקות / distant:** a ghost blip in the wrong place.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_t2` · סיכום נושא 2: פולסים, עמימות ומשוואת המכ"ם

33 rows (26 narrated), 526 words of Hebrew `say` (2,797 characters without niqqud); about 4:43 in English and 4:32 in Hebrew. 82 vocalized words (42 forms). Poster: row `d4` at 0.9 (the radar equation card: P_r = P_t · G · A_e · σ / ((4π)² · R⁴) with every symbol labelled, a pulse leaving the dish and a faint echo returning, and the readout "4.9 · 10⁻¹¹ W from 700 kW").

Takes (the same in both languages): A: s1, a1, a2, a3, b1, b2; B: b3, b4, c1, c2, c3; C: c4, c5, d1, d2, d3; D: d4, d5, e1, e2, e3; E: e4, f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline fits. It ends on "why a small corner reflector shines brighter than a big sphere"; the video says it with the topic's numbers (30 cm sides at 3 cm: 500 times a sphere its size) and adds the two book differences the page teaches (the blind range is c·τ/2, not T/2; size matters only for the same shape and orientation). Suggested outline: "משדרים, שותקים ומקשיבים. בזמן השידור המקלט עיוור: הטווח העיוור הוא cτ/2. הד שחוזר אחרי הפולס הבא מופיע קרוב מדי, כרוח: הטווח החד-משמעי הוא c/2PRF. ההד נחלש עם המרחק בחזקה רביעית, וכמה שמטרה מחזירה תלוי בעיקר בצורה ובכיוון: מחזיר פינתי קטן בוהק פי 500 מכדור בגודלו."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker: 'Chapter 10 · Topic 2 · Summary' / 'פרק 10 · נושא 2 · סיכום'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השני: כמה מהר לשדר, ומה קורה למטרות קרובות ורחוקות מאוד?»
  - EN: "Topic two in short: how fast to transmit, and what about targets very close or very far?"
  - Title card: 'Pulses, ambiguity and the radar equation' / 'פולסים, עמימות ומשוואת המכ״ם'. **@מהר / fast:** a pulse train leaves a dish under the title: 'how fast?' / 'כמה מהר?'. **@קרובות / close:** two targets on the line, one very close and one very far, each with a question mark.

**A · Transmit, fall silent, listen**

- `a1` «ההד חלש מאוד: ממטרה קטנה ב-100 ק״מ חוזר חלק אחד מעשרה מיליון מיליארד. לכן מכ״ם פולסים עובד בתורות: משדר פולס קצר, שותק ומקשיב.»
  - EN: "The echo is faint: from a small target a hundred kilometers away, one part in ten million billion returns. So a pulse radar takes turns: send a short pulse, fall silent, listen."
  - The pulse-and-echo line (dish on the left, range to the right) with an A-scope under it (`echoScope`: received strength against time, not mirrored). **@חלש / faint:** the echo returns as a thin, faint C.b line. **@מיליארד / billion:** a readout of the share that returns: '1 / 10,000,000,000,000,000' (ch05 kit: pow10, as '10⁻¹⁶'), with the tag 'small target, 100 km' / 'מטרה קטנה, 100 ק״מ'. **@פולס / pulse:** the dish sends one short C.a pulse: a tall spike at time zero on the scope. **@ומקשיב / listen:** the dish falls silent; an ear glyph on it: 'listen' / 'מקשיבים'; a long quiet stretch on the scope with a tiny echo blip.
- `a2` «הזמן בין פולס לפולס נקרא PRI, ומספר הפולסים בשנייה נקרא PRF. PRF של אלף הוא פולס כל אלפית שנייה.»
  - EN: "The time between pulses is the PRI; the number of pulses per second is the PRF. A PRF of a thousand is a pulse every millisecond."
  - The scope shows a few periods: pulse, silence, pulse. **@אי / PRI:** a bracket between two pulses: 'PRI', glossed 'time between pulses' / 'זמן בין פולסים'. **@אף / PRF:** a counter 'PRF', glossed 'pulses per second' / 'פולסים בשנייה'. **@אלף / thousand:** the example chip: 'PRF 1,000: a pulse every 1 ms' / 'PRF של 1,000: פולס כל אלפית שנייה'.
- `a3` (hold 0.4 s) «במכ״ם מזג האוויר הפולס נמשך 1.57 מיקרו-שניות, ב-Sentinel-1 עד 100, ושניהם כמעט כל הזמן מקשיבים.»
  - EN: "The weather radar's pulse lasts one point five seven microseconds, Sentinel-1's up to a hundred, and both spend almost all their time listening."
  - Two duty-cycle bars to scale in time (`dutyBar`): a thin lit slice for transmit, the rest 'listening' / 'מקשיבים'. **@אחת / one:** bar 1: 'weather radar: 1.57 µs' / 'מכ״ם מזג האוויר: 1.57 מיקרו-שניות'. **@בסנטינל / Sentinel-1's:** bar 2: 'Sentinel-1: up to 100 µs' / 'Sentinel-1: עד 100 מיקרו-שניות' (the Sentinel-1 card glyph, `s1Card`). **@מקשיבים / listening:** both bars fill almost entirely with the listening colour: 'listening' / 'מקשיבים'.

**B · The blind range**

- `T1` (silent, 0.6 s). Cross-fade to the dish and the scope, zoomed on the first microseconds after a pulse.
- `b1` «בזמן השידור המקלט סגור, והד שחוזר לפני שהפולס נגמר הולך לאיבוד. לכן הטווח העיוור הוא מהירות האור כפול משך הפולס, חלקי 2.»
  - EN: "While it transmits, the receiver is shut, so an echo that returns before the pulse ends is lost. The blind range is the speed of light times the pulse duration, over two."
  - The dish transmits a long pulse; a receiver switch glyph on the dish. **@סגור / shut:** the switch opens while the pulse leaves: 'receiver shut' / 'המקלט סגור'. **@לאיבוד / lost:** a near target's echo arrives while the pulse is still going out; it hits the closed switch and vanishes, C.d. **@העיוור / blind:** a C.d band from the dish outward on the range axis: 'blind range' / 'טווח עיוור'. **@משך / duration:** the formula builds: 'R_blind = c · τ / 2'; 'τ' glossed 'pulse duration' / 'משך הפולס'. **@שתיים / two:** '/ 2' lights (there and back).
- `b2` «זו נוסחת הטווח, עם משך הפולס במקום זמן ההד. פולס של מיקרו-שנייה: 150 מטר עיוורים. במכ״ם מזג האוויר, כ-235.»
  - EN: "That's the range formula, with the pulse duration for the echo time. One microsecond: a hundred fifty blind meters. The weather radar: about two hundred thirty-five."
  - The formula beside the R = c·t/2 card of topic 1. **@נוסחת / range:** the two cards side by side; 't' and 'τ' highlighted: 'the same formula' / 'אותה נוסחה'. **@מיקרו-שנייה / One:** example 1: 'τ = 1 µs: 150 m' / 'τ של מיקרו-שנייה: 150 מטר'. **@שלושים / thirty-five:** example 2: 'weather radar: ≈ 235 m' / 'מכ״ם מזג האוויר: כ-235 מטר'.
- `b3` «ללוויין זה לא משנה: גם 15 ק״מ עיוורים נגמרים הרבה לפני שההד חוזר ממאות קילומטרים.»
  - EN: "For a satellite it doesn't matter: even fifteen blind kilometers end long before the echo returns from hundreds of kilometers away."
  - A satellite cross-section: the satellite at the top, the ground hundreds of kilometres below. **@ללוויין / satellite:** the blind band drawn from the satellite down. **@חמישה / fifteen:** the band labelled '15 km' / '15 ק״מ': a short stub under the satellite. **@ממאות / hundreds:** the echo leaves the ground hundreds of kilometres below, long after the band ended; check mark.
- `b4` (hold 0.4 s) «בספר הקורס הנוסחה כתובה T חלקי 2, בלי מהירות האור. אבל זמן חלקי 2 הוא עדיין זמן, לא מרחק.»
  - EN: "The course book writes T over two, without the speed of light. But time over two is still a time, not a distance."
  - The course-book note (`bookNote`: ch05 kit bookIcon, C.muted frame). **@בספר / book:** the book's form 'T / 2' / 'T חלקי 2' in the note. **@עדיין / still:** its unit is worked out beside it: 'seconds / 2 = seconds' / 'שניות חלקי 2 = שניות', struck through as a distance; 'c · τ / 2' in metres next to it, check mark.

**C · Range ambiguity**

- `T2` (silent, 0.6 s). Cross-fade to the scope over several periods, with the clock dial (`priClock`) beside it.
- `c1` «ובקצה השני: הד שחוזר אחרי שכבר יצא פולס חדש נמדד מהפולס הלא נכון. הוא מופיע קרוב מדי, כ״רוח״, כמו מחוג של שעון שעבר את ה-12.»
  - EN: "At the other end, an echo returning after the next pulse is timed from the wrong one. It appears too close, a ghost, like a clock hand past twelve."
  - The scope repeats every PRI; a far target beyond the first period. **@חדש / next:** a new pulse leaves before the far echo is back. **@הלא / wrong:** the late echo lands after the second pulse and is timed from it: a bracket from the wrong pulse, C.d. **@כרוח / ghost:** a pale blip appears close on the display: 'ghost' / 'רוח'. **@מחוג / clock:** the clock dial: one turn is one PRI; the echo's hand runs past 12 and reads a small time.
- `c2` (hold 0.3 s) «זו עמימות טווח. מטרה רחוקה מדי לא נעלמת: היא מופיעה, במקום הלא נכון.»
  - EN: "That's range ambiguity. A target that's too far doesn't vanish: it appears, in the wrong place."
  - The display (range axis) with the true target far right and the ghost near. **@עמימות / ambiguity:** label 'range ambiguity' / 'עמימות טווח'. **@נעלמת / vanish:** the true target fades out of the axis's end, but the ghost stays. **@הלא / wrong:** the ghost labelled 'wrong place' / 'מקום לא נכון'.
- `c3` «הטווח החד-משמעי הוא מהירות האור חלקי פעמיים ה-PRF. ב-PRF של אלף הוא 150 ק״מ, ומטרה ב-200 ק״מ מופיעה ב-50.»
  - EN: "The unambiguous range is the speed of light over twice the PRF. At a PRF of a thousand, that's a hundred fifty kilometers: a target at two hundred shows up at fifty."
  - Formula card. **@החד-משמעי / unambiguous:** 'R_max = c / (2 · PRF)', labelled 'unambiguous range' / 'טווח חד-משמעי'. **@פעמיים / twice:** '2' lit (twice the PRF: there and back). **@אלף / thousand:** example: 'PRF 1,000: 150 km' / 'PRF של 1,000: 150 ק״מ'; the range axis ends at 150. **@במאתיים / two:** a target at '200 km' / '200 ק״מ' shows up at '50 km' / '50 ק״מ' (200 − 150), C.d.
- `c4` «כדי לראות סופות עד 460 ק״מ, מכ״ם מזג האוויר יורד ל-PRF של 318: טווח של 471 ק״מ.»
  - EN: "To see storms out to four hundred sixty kilometers, the weather radar drops its PRF to three hundred eighteen: a range of four hundred seventy-one."
  - The weather radar's range axis (`rangeAxis`). **@סופות / storms:** a storm cell glyph at '460 km' / '460 ק״מ'. **@עשרה / eighteen:** the PRF readout drops to '318'. **@שבעים / seventy-one:** the axis grows to '471 km' / '471 ק״מ', past the storm; check mark.
- `c5` (hold 0.5 s) «אז אין PRF מושלם: גבוה מדי יוצר רוחות, ונמוך מדי משאיר מעט הדים על כל מטרה.»
  - EN: "No PRF is perfect: too high makes ghosts, too low leaves few echoes per target."
  - A slider with two ends (`tradeSlider`). **@גבוה / high:** the high end: many echoes per target, and ghosts (C.d). **@ונמוך / low:** the low end: no ghosts, but only a few echoes on each target (sparse ticks); no setting wins.

**D · How strong is the echo: the radar equation**

- `T3` (silent, 0.6 s). Cross-fade: the dish and spreading wave fronts (`spreadView`, not mirrored).
- `d1` «וכמה חזק ההד? הגל נחלש כמו R בריבוע בדרך הלוך, ושוב בדרך חזור: R בחזקה רביעית.»
  - EN: "And how strong is the echo? The wave weakens like R squared on the way out, and again on the way back: R to the fourth."
  - The wave leaves the dish as a growing sphere (drawn as arcs). **@נחלש / weakens:** a square patch on the sphere grows with distance; chip 'R²'. **@ושוב / again:** the echo leaves the target as a new sphere back to the dish; a second chip 'R²'. **@רביעית / fourth:** the chips combine: 'R² × R² = R⁴'.
- `d2` (hold 0.4 s) «מרחק כפול, הד חלש פי 16. לא פי 4, כמו אור של נורה, שעושה את הדרך פעם אחת.»
  - EN: "Double the distance, and the echo is sixteen times weaker. Not four, like a bulb, whose light makes the trip once."
  - Two bar charts of echo strength (`r4Bars`). **@שישה / sixteen:** the target at twice the distance: the bar shrinks to 1/16; readout '× 1/16' / 'חלש פי 16'. **@ארבעה / four:** beside it a bulb at twice the distance: 1/4, C.muted, labelled 'light, one way' / 'אור, כיוון אחד'.
- `d3` «משוואת המכ״ם: ההספק שחוזר שווה להספק המשודר, כפול שבח האנטנה, כפול השטח שלה, כפול שטח החתך של המטרה, חלקי 4 פאי בריבוע כפול R בחזקה רביעית.»
  - EN: "The radar equation: received power equals transmitted power, times antenna gain, times antenna area, times the target's cross-section, over four pi squared times R to the fourth."
  - The radar equation card (ch05 kit: bigFormula), term by term; each term glossed under it. **@המשודר / transmitted:** 'P_r = P_t ...' glossed 'received power' / 'הספק שחוזר' and 'transmitted power' / 'הספק משודר'. **@שבח / gain:** 'G' glossed 'antenna gain' / 'שבח האנטנה'. **@השטח / area:** 'A_e' glossed 'antenna area' / 'שטח האנטנה' (the effective area, as on the page). **@החתך / cross-section:** 'σ' glossed 'radar cross-section' / 'שטח חתך מכ״מי'. **@רביעית / fourth:** '(4π)² R⁴' under the line; 'R⁴' lit C.you.
- `d4` «מתוך 700 קילוואט ששודרו, מטרה של מטר רבוע ב-100 ק״מ מחזירה למכ״ם מזג האוויר פחות ממיליארדית וואט.»
  - EN: "From seven hundred kilowatts sent, a one-square-meter target a hundred kilometers away returns less than a billionth of a watt."
  - The card of d3 stays, its glosses dimmed; a pulse leaves the dish and a faint echo returns (the poster frame is the end of this row). The weather radar's numbers fill the formula. **@שבע / seven:** 'P_t = 700 kW' / 'P_t של 700 קילוואט'. **@במאה / hundred:** 'σ = 1 m², R = 100 km' / 'σ של מטר רבוע, R של 100 ק״מ'. **@ממיליארדית / billionth:** the result '4.9 · 10⁻¹¹ W' (C.you), with the words 'less than a billionth of a watt' / 'פחות ממיליארדית וואט'.
- `d5` (hold 0.4 s) «מכאן ארבע דרכים לחזק הד, לפי הסדר: להתקרב, להגדיל אנטנה, להגביר הספק, או מטרה שמחזירה יותר.»
  - EN: "So, four ways to a stronger echo, in order: get closer, a bigger antenna, more power, or a target that returns more."
  - Four levers in reading order, each lighting its term in the formula. **@להתקרב / closer:** 'closer' / 'להתקרב' (R⁴ lit). **@אנטנה / antenna:** 'bigger antenna' / 'אנטנה גדולה יותר' (G and A lit). **@הספק / power:** 'more power' / 'יותר הספק' (P_t lit). **@מטרה / target:** 'a target that returns more' / 'מטרה שמחזירה יותר' (σ lit).

**E · The radar cross-section**

- `T4` (silent, 0.6 s). Cross-fade to three shapes on a line facing the dish (`rcsShapes`, not mirrored).
- `e1` «כמה המטרה מחזירה? זה שטח החתך המכ״מי, שח״מ. לא השטח האמיתי שלה, אלא שטח של מחזיר דמיוני שהיה מחזיר הד באותה עוצמה.»
  - EN: "What a target returns is its radar cross-section, RCS: not its real area, but the area of an imaginary reflector that would echo as strongly."
  - The cross-section idea. **@החתך / cross-section:** label 'radar cross-section (RCS)' / 'שטח חתך מכ״מי (שח״מ)'. **@האמיתי / real:** the target's real outline, struck through. **@דמיוני / imaginary:** an imaginary disc of the same echo strength drawn in C.you dashes: 'imaginary reflector' / 'מחזיר דמיוני'.
- `e2` «כדור מחזיר אותו הד מכל כיוון. לוח שטוח בוהק כשהוא ניצב לגל, אבל מטים אותו בכמה מעלות, והשח״מ צונח פי מאות.»
  - EN: "A sphere echoes the same from every side. A flat plate blazes when it faces the wave, but tilted a few degrees, its echo falls hundreds of times."
  - The shapes, rays traced from the dish. **@כדור / sphere:** a sphere: rays scatter evenly; its echo bar stays the same as the sphere turns. **@לוח / plate:** a flat plate face-on: every ray straight back, a tall bar. **@מטים / tilted:** the plate tilts a few degrees: the rays leave sideways, the bar falls by hundreds of times.
- `e3` (hold 0.3 s) «ומחזיר פינתי, שלושה משטחים ניצבים, מחזיר כל קרן בדיוק אל המקור. בצלע של 30 ס״מ ובגל של 3 ס״מ, הוא חזק פי 500 מכדור בגודלו.»
  - EN: "A corner reflector, three perpendicular plates, sends every ray straight back. With thirty-centimeter sides at a three-centimeter wave, it's five hundred times a sphere its size."
  - A corner reflector, three perpendicular plates, in 3D. **@פינתי / corner:** rays enter from several directions, bounce three times, and leave back the way they came. **@המקור / straight:** all rays return to the dish. **@חמש / five:** bars: 'corner, 30 cm sides at 3 cm: × 500' / 'פינה, צלע 30 ס״מ בגל של 3 ס״מ: פי 500' beside a sphere of the same size.
- `e4` (hold 0.5 s) «בספר הקורס כתוב שמטרה גדולה יותר מחזירה יותר. זה נכון רק באותה צורה ובאותו כיוון: השח״מ תלוי בעיקר בצורה ובכיוון, לא בגודל.»
  - EN: "The course book says a bigger target returns more. That holds only for the same shape and orientation: RCS depends mostly on those, not on size."
  - The course-book note. **@גדולה / bigger:** the book's line 'bigger target, more echo' / 'מטרה גדולה, הד חזק'. **@בעיקר / mostly:** its condition added: 'same shape and orientation' / 'אותה צורה ואותו כיוון'. **@בגודל / size:** a small plate that faces the wave outshines a big tilted one; 'size' / 'גודל' dimmed.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Cross-fade to the takeaway card.
- `f1` «שלושה דברים לקחת מהנושא. אחד: מכ״ם פולסים משדר, שותק ומקשיב, ובזמן השידור הוא עיוור למטרות קרובות.»
  - EN: "Three things to take away. One: a pulse radar transmits, falls silent and listens, and while transmitting it's blind to close targets."
  - Takeaways, in reading order. **@אחד / One:** item 1: transmit, silence, listen (three glyphs). **@עיוור / blind:** the C.d blind band.
- `f2` «שניים: הד שחוזר אחרי הפולס הבא מופיע קרוב מדי, כרוח. ככל שה-PRF גבוה יותר, הטווח החד-משמעי קצר יותר.»
  - EN: "Two: an echo that returns after the next pulse appears too close. The higher the PRF, the shorter the unambiguous range."
  - **@שניים / Two:** item 2: the clock dial. **@כרוח / close:** a ghost blip near the dish. **@אף / PRF:** 'PRF' up, 'R_max' down (two bars that move in opposite ways).
- `f3` (hold 0.5 s) «שלושה: ההד נחלש כמו המרחק בחזקה רביעית, וכמה שהמטרה מחזירה תלוי בעיקר בצורה ובכיוון שלה.»
  - EN: "Three: the echo fades with distance to the fourth power, and what a target returns depends mostly on its shape and orientation."
  - **@שלושה / Three:** item 3: 'R⁴'. **@בצורה / shape:** the corner reflector glyph next to a tilted plate.
- `f4` (hold 1.6 s) «בנושא הבא: לגלות מטוס זה דבר אחד, ולצלם עיר זה דבר אחר. כמה קרובות יכולות להיות שתי מטרות, ועדיין להיראות שתיים?»
  - EN: "Next: detecting a plane is one thing, imaging a city another. How close can two targets be and still look like two?"
  - Next-up card: 'Topic 3 · Resolution' / 'נושא 3 · רזולוציה'. **@מטוס / plane:** a plane glyph (ch01 kit: planeIcon) as one dot. **@עיר / city:** a city block outline as many dots. **@קרובות / close:** two close dots, with a question mark: 'one or two?' / 'אחת או שתיים?'.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_t3` · סיכום נושא 3: רזולוציה

30 rows (24 narrated), 496 words of Hebrew `say` (2,741 characters without niqqud); about 4:32 in English and 4:16 in Hebrew. 68 vocalized words (38 forms). Poster: row `b3` at 0.9 (pulse compression: a long chirp whose frequency rises along it (a stretched wave, colour shifting from red to violet) and, after correlation, one narrow peak, with the formula ΔR = c / (2B)).

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4; E: e1, e2, e3, e4.

Outline in `data/00-meta.json`: The meta outline fits. The video adds the numbers the page works through (150 m for 1 µs, 6.7 ns for 1 m, Sentinel-1's 100 µs and 100 MHz for 1.5 m, its 3.8 km footprint), the phased array, and the name note (מפתח is the antenna size D; λ/D is רוחב אלומה). Suggested outline: "שתי מטרות נראות שתיים רק אם ההדים לא חופפים: פולס פשוט מפריד cτ/2. chirp וקורלציה דוחסים פולס ארוך וחזק לפסגה צרה: הרזולוציה c/2B, לפי רוחב הסרט. ברוחב, האלומה מפרידה R·λ/D: ב-Sentinel-1 כ-3.8 ק"מ, וממסלול פרטים של מטר דורשים אנטנה של 15 קילומטרים."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker: 'Chapter 10 · Topic 3 · Summary' / 'פרק 10 · נושא 3 · סיכום'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השלישי: כמה קרובות יכולות להיות שתי מטרות, ועדיין להיראות שתיים?»
  - EN: "Topic three in short: how close can two targets be, and still look like two?"
  - Title card: 'Resolution' / 'רזולוציה'. **@קרובות / close:** two dots drift toward each other under the title. **@שתיים / two:** they stop just apart: 'still two?' / 'עדיין שתיים?'.

**A · Range resolution**

- `a1` «רזולוציה היא המרחק הקטן ביותר שבו שתי נקודות עדיין נראות שתיים. לאורך הטווח ולרוחבו, כל אחת נתקלת בקיר משלה.»
  - EN: "Resolution is the smallest gap at which two points still look like two. Along the range and across it, each runs into its own wall."
  - Two dots on a ground plan (not mirrored), the radar off-frame to the left. **@הקטן / smallest:** a gap bracket between the dots shrinks: 'resolution' / 'רזולוציה'. **@שתיים / two:** the dots stay two at the smallest gap; check mark. **@בקיר / wall:** two axes: 'along the range' / 'לאורך הטווח' (left to right) and 'across' / 'לרוחב' (up and down), each ending in a small C.d wall.
- `a2` «שתי מטרות זו מאחורי זו. כל הד נמשך כמו הפולס, ואם ההדים חופפים הם מתמזגים לגוש אחד. הם נפרדים רק כשהמטרות רחוקות חצי מאורך הפולס: ההד השני עובר את המרחק הנוסף פעמיים.»
  - EN: "Two targets, one behind the other. Each echo lasts as long as the pulse, and if the echoes overlap they merge into one lump. They separate only when the targets are half a pulse length apart: the second echo covers the extra distance twice."
  - The pulse-and-echo line with two targets, one behind the other, and the A-scope under it (`echoOverlap`). **@מאחורי / behind:** two echoes on the scope, each as long as the pulse. **@מתמזגים / merge:** the targets move closer: the echoes overlap and merge into one C.d lump. **@חצי / half:** the targets move apart: the echoes separate exactly when the gap is half the pulse length; bracket 'half a pulse' / 'חצי פולס'. **@פעמיים / twice:** the second target's extra distance drawn twice (there and back), each leg a half.
- `a3` «לכן רזולוציית הטווח היא שוב cτ/2, כמו הטווח העיוור. פולס של מיקרו-שנייה מפריד מטרות במרחק 150 מטר: מספיק למטוסים, לא לבניינים.»
  - EN: "So range resolution is again the speed of light times the pulse duration, over two, like the blind range. A microsecond pulse separates targets a hundred fifty meters apart: enough for planes, not for buildings."
  - Formula card. **@שוב / again:** 'ΔR = c · τ / 2', labelled 'range resolution' / 'רזולוציית טווח'. **@העיוור / blind:** the blind-range card of topic 2 beside it: the same formula; chip 'like the blind range' / 'כמו הטווח העיוור'. **@מיקרו-שנייה / microsecond:** example: 'τ = 1 µs: 150 m' / 'τ של מיקרו-שנייה: 150 מטר'. **@למטוסים / planes:** two planes 150 m apart: two dots (check); a block of buildings: one lump (C.d).
- `a4` (hold 0.4 s) «למטר צריך פולס של 6.7 ננו-שניות, עם אנרגיה קטנה פי 150. ממסלול, ההד שלו ייבלע ברעש.»
  - EN: "One meter would need a pulse of six point seven nanoseconds, with a hundred fifty times less energy. From orbit, its echo would drown in noise."
  - The pulse shortens on the scope. **@למטר / meter:** readout '1 m needs τ = 6.7 ns' / 'למטר: τ של 6.7 ננו-שניות'. **@אנרגיה / energy:** the pulse's energy bar drops: '× 1/150' / 'אנרגיה קטנה פי 150'. **@ברעש / noise:** its echo sinks under a noise floor on the scope (grey jitter), C.d.

**B · Chirp and pulse compression**

- `T1` (silent, 0.6 s). Cross-fade to a long pulse drawn as a wave (`chirpView`), with a frequency-against-time graph under it (not mirrored).
- `b1` «הפתרון: פולס ארוך ומלא אנרגיה, עם חתימה. ב-chirp, על שם ציוץ של ציפור, התדירות עולה בקצב קבוע מתחילתו ועד סופו.»
  - EN: "The way out is a long pulse, full of energy, with a signature. In a chirp, named after a bird's call, the frequency rises steadily from start to end."
  - A long pulse, full height. **@ארוך / long:** label 'long pulse, lots of energy' / 'פולס ארוך, הרבה אנרגיה'. **@ציוץ / bird's:** a small bird glyph: 'chirp'. **@התדירות / frequency:** the wave's crests crowd from start to end and its colour runs from red to violet as the frequency rises (the one place where the pulse is not plain C.a); under it a rising straight line: 'frequency' / 'תדירות' against 'time' / 'זמן'.
- `b2` «במקלט עושים להד קורלציה עם עותק של הפולס, כמו בפרק 9. רק בהזזה המדויקת התדירויות מתאימות, והפולס הארוך נדחס לפסגה צרה.»
  - EN: "The receiver correlates the echo with a copy of the pulse, as in chapter nine. Only at the exact shift do the frequencies match, and the long pulse compresses into one narrow peak."
  - The correlation strip: a copy of the pulse slides past the echo (as in chapter 9). **@עותק / copy:** label 'copy' / 'עותק'; chip 'Chapter 9' / 'פרק 9'. **@המדויקת / exact:** at the exact shift the crests line up; the output graph jumps. **@צרה / narrow:** the output: one narrow peak (C.c), the long pulse squeezed into it.
- `b3` «רוחב הפסגה תלוי רק ברוחב הסרט B, טווח התדרים שנסרק: רזולוציית הטווח היא c חלקי 2B. משך הפולס יצא מהנוסחה, והוא חופשי לשאת אנרגיה.»
  - EN: "The peak's width depends only on the bandwidth B, the span of frequencies swept: range resolution is c over twice B. The pulse duration has left the formula, free to carry energy."
  - The chirp and its compressed peak stay above; the frequency graph with the swept span marked (the poster frame is the end of this row). **@הסרט / bandwidth:** a bracket on the frequency axis: 'B, bandwidth' / 'B, רוחב סרט'. **@התדרים / span:** the span from the lowest to the highest frequency glows. **@פעמיים / twice:** formula 'ΔR = c / 2B'. **@חופשי / free:** the old 'τ' falls out of the formula and joins an energy bar: 'free for energy' / 'חופשי לאנרגיה'.
- `b4` «ב-Sentinel-1 הפולסים נמשכים עד 100 מיקרו-שניות, 30 ק״מ של גל באוויר, ברוחב סרט של עד 100 מגה-הרץ: 1.5 מטר.»
  - EN: "Sentinel-1's pulses last up to a hundred microseconds, thirty kilometers of wave in the air, with up to a hundred megahertz of bandwidth: one and a half meters."
  - The Sentinel-1 card (`s1Card`) and its numbers. **@מאה / hundred:** 'τ up to 100 µs' / 'τ עד 100 מיקרו-שניות'. **@שלושים / thirty:** the pulse drawn in the air as a bar '30 km' / '30 ק״מ'. **@וחצי / one:** 'B up to 100 MHz' / 'B עד 100 מגה-הרץ', result '1.5 m' / '1.5 מטר' (C.you).
- `b5` (hold 0.5 s) «ו-chirp ארוך יותר לא חד יותר: הוא מוסיף אנרגיה מול הרעש. החדות באה רק מרוחב הסרט.»
  - EN: "And a longer chirp isn't sharper: it adds energy against the noise. Sharpness comes only from bandwidth."
  - Two chirps compressed side by side. **@ארוך / longer:** the second chirp is twice as long. **@אנרגיה / energy:** its peak is taller (more energy above the noise), not narrower. **@מרוחב / bandwidth:** only a wider B narrows the peak; label 'sharpness: bandwidth only' / 'חדות: רק רוחב סרט'.

**C · Azimuth resolution**

- `T2` (silent, 0.6 s). Cross-fade: the radar from above (not mirrored), its beam spreading toward two targets at the same range.
- `c1` «ועכשיו שתי מטרות באותו מרחק, זו לצד זו. ההדים מגיעים יחד, ורק הכיוון מפריד ביניהן. והאלומה רחבה כ-λ/D.»
  - EN: "Now two targets at the same range, side by side. Their echoes arrive together; only direction separates them, and the beam is about lambda over D wide."
  - Two targets side by side at the same range. **@מרחק / same:** the two echoes arrive at the same time on the scope: one blip. **@הכיוון / direction:** the beam wedge covers both; only its direction can separate them. **@למדה / lambda:** the wedge's angle labelled 'λ / D'.
- `c2` «רוחב הכתם של האלומה הוא רזולוציית האזימוט: המרחק, כפול אורך הגל, חלקי אורך האנטנה.»
  - EN: "So the beam's footprint is the azimuth resolution: the range, times the wavelength, over the antenna length."
  - The beam's footprint at the target (`footprint`). **@האזימוט / azimuth:** the footprint's width labelled 'azimuth resolution' / 'רזולוציית אזימוט'. **@המרחק / range:** 'R' glossed 'range' / 'טווח'. **@הגל / wavelength:** 'λ' glossed 'wavelength' / 'אורך גל'. **@אורך / length:** 'D' glossed 'antenna length' / 'אורך האנטנה'; formula 'R · λ / D'.
- `c3` «ב-Sentinel-1: אנטנה של 12.3 מטר, גל של 5.5 ס״מ, 850 ק״מ. הכתם: 3.8 ק״מ, כפר שלם.»
  - EN: "Sentinel-1: a twelve point three meter antenna, a five point five centimeter wave, eight hundred fifty kilometers. The footprint: three point eight kilometers, a whole village."
  - The Sentinel-1 card fills the formula. **@שתים / twelve:** 'D = 12.3 m' / 'D של 12.3 מטר'. **@חמש / five:** 'λ = 5.5 cm' / 'λ של 5.5 ס״מ'. **@שמונה / eight:** 'R = 850 km' / 'R של 850 ק״מ'. **@שלוש / three:** the footprint '3.8 km' / '3.8 ק״מ' (C.you). **@כפר / village:** a village outline fits inside the footprint: 'a whole village' / 'כפר שלם'.
- `c4` (hold 0.4 s) «ובניגוד לרזולוציית הטווח, זו תלויה במרחק: פי 2 רחוק יותר, פי 2 גרוע יותר.»
  - EN: "Unlike range resolution, this one depends on distance: twice as far, twice as coarse."
  - Two footprints along the beam. **@ובניגוד / Unlike:** the range-resolution bracket of a3 stays the same at both ranges. **@במרחק / distance:** the footprint at twice the range is twice as wide. **@שתיים / twice:** chip '× 2 range, × 2 coarser' / 'פי 2 רחוק, פי 2 גרוע'.
- `c5` (hold 0.4 s) «ועל השמות: לגודל האנטנה, D, קוראים מפתח. בספר הקורס כך נקראת הזווית λ/D. כאן הזווית היא רוחב האלומה.»
  - EN: "On names: the antenna's size, D, is its aperture. The course book gives that name to the angle lambda over D; here, that angle is the beamwidth."
  - A name card (`bookNote`). **@מפתח / aperture:** the antenna's size 'D' labelled 'aperture' / 'מפתח'. **@בספר / book:** the book's use: the angle 'λ / D' called 'מפתח' in the book (C.muted, book glyph). **@האלומה / beamwidth:** here: 'λ / D = beamwidth' / 'λ / D = רוחב אלומה'.
- `c6` «איך משפרים? גל קצר יותר, אבל קצר מדי כבר לא עובר בעננים. או אנטנה גדולה יותר, אבל היא צריכה להיכנס לטיל.»
  - EN: "To improve it: shorter waves, but too short and they stop passing through clouds. Or a bigger antenna, but it has to fit in a rocket."
  - Two levers on the footprint formula. **@קצר / shorter:** 'λ' shrinks; the footprint narrows. **@בעננים / clouds:** a cloud glyph: too short a wave is stopped (C.d). **@גדולה / bigger:** 'D' grows; the footprint narrows. **@לטיל / rocket:** a rocket fairing outline (ch05 kit: rocketIcon) caps the antenna size.

**D · Phased array; the 15-kilometer antenna**

- `T3` (silent, 0.6 s). Cross-fade to a row of small antenna elements (`phasedArray`, not mirrored).
- `d1` «מערך מופע הוא שורה של רכיבים קטנים שמשדרים אותו גל. מזיזים את הפאזה של כל רכיב קצת יותר מהשכן, והחזית נוטה: האלומה פונה, ושום דבר לא זז.»
  - EN: "A phased array is a row of small elements sending the same wave. Shift each one's phase a little more than its neighbor's, and the wavefront tilts: the beam turns, and nothing moves."
  - The array: eight elements in a row, each sending the same wave. **@מופע / phased:** label 'phased array' / 'מערך מופע'. **@הפאזה / phase:** a small phase dial over each element, each turned a little more than its neighbour. **@נוטה / tilts:** the wavefront tilts; the beam turns. **@זז / nothing:** a 'nothing moves' / 'שום דבר לא זז' chip: the array frame stays still.
- `d2` (hold 0.4 s) «גם האנטנה של Sentinel-1 היא מערך כזה, ומכוונת את האלומה בגובה, בטווח של כ-25 מעלות. אבל כיוון לא מצר את האלומה.»
  - EN: "Sentinel-1's antenna is such an array, steering its beam over about twenty-five degrees in elevation. But steering doesn't narrow the beam."
  - The Sentinel-1 antenna as a long panel of elements. **@מערך / array:** label 'Sentinel-1: a phased array' / 'Sentinel-1: מערך מופע'. **@וחמש / twenty-five:** the beam steers up and down over an arc labelled '≈ 25 degrees in elevation' / 'כ-25 מעלות בגובה'. **@מצר / narrow:** the beam's width stays the same as it steers; C.d tag 'steering does not narrow' / 'כיוון לא מצר'.
- `d3` «ועכשיו הקיר. מ-500 ק״מ, בגל של 3 ס״מ, פרטים של מטר דורשים אנטנה באורך המרחק כפול אורך הגל חלקי מטר: 15 קילומטרים.»
  - EN: "Now the wall. From five hundred kilometers, at three centimeters, one-meter detail needs an antenna the range times the wavelength over one meter: fifteen kilometers."
  - The wall: a satellite at 500 km and the antenna it would need. **@הקיר / wall:** a C.d wall glyph. **@מחמש / five:** 'R = 500 km' / 'R של 500 ק״מ'. **@שלושה / three:** 'λ = 3 cm' / 'λ של 3 ס״מ', 'detail: 1 m' / 'פרט: מטר'. **@חמישה / fifteen:** the formula line 'D = R · λ / 1 m' (Latin only, the same in both versions); the antenna grows across the frame to 'an antenna of 15 km' / 'אנטנה של 15 ק״מ'.
- `d4` (hold 0.5 s) «האנטנות הגדולות ביותר ב-SAR היום, של NISAR ושל Biomass, הן רפלקטורים של 12 מטר. אבל הלוויין טס 7.5 ק״מ בשנייה.»
  - EN: "The largest SAR antennas today, on NISAR and Biomass, are twelve-meter reflectors. But the satellite flies at seven and a half kilometers a second."
  - Real antennas against the 15 km bar (to scale where possible; the satellites as dots). **@הגדולות / largest:** a 12 m reflector dish, labelled 'NISAR, Biomass: 12 m' / 'NISAR, Biomass: 12 מטר', a speck beside the 15 km bar. **@שתים / twelve-meter:** the speck's size readout '12 m' / '12 מטר'. **@שבעה / seven:** the satellite starts moving along the bar: '7.5 km/s' / '7.5 ק״מ בשנייה' (a hint of topic 4).

**E · Three things to take away; the next topic**

- `T4` (silent, 0.6 s). Cross-fade to the takeaway card.
- `e1` «שלושה דברים לקחת מהנושא. אחד: פולס פשוט מפריד חצי מאורכו באוויר. קצר הוא חד, אבל חלש.»
  - EN: "Three things to take away. One: a simple pulse resolves half its length in the air. Short is sharp, but weak."
  - Takeaways, in reading order. **@אחד / One:** item 1: 'c · τ / 2'. **@קצר / Short:** a short pulse (sharp, small energy bar).
- `e2` «שניים: chirp דחוס מפריד c חלקי פעמיים רוחב הסרט, והאורך שלו חופשי לאנרגיה.»
  - EN: "Two: a compressed chirp resolves c over twice the bandwidth, and its length is free for energy."
  - **@שניים / Two:** item 2: a chirp squeezed into a peak. **@הסרט / bandwidth:** 'c / 2B'.
- `e3` (hold 0.5 s) «שלושה: באזימוט, אנטנה אמיתית מפרידה R·λ/D. ממסלול, לפרטים של מטר צריך קילומטרים של אנטנה.»
  - EN: "Three: in azimuth, a real antenna resolves the range times lambda over D. From orbit, one meter needs kilometers of antenna."
  - **@שלושה / Three:** item 3: 'R · λ / D' with a footprint. **@ממסלול / orbit:** a satellite and a long antenna bar.
- `e4` (hold 1.6 s) «בנושא הבא: איך אנטנה של 12 מטר מדמה אנטנה של קילומטרים, בעזרת התנועה של הלוויין ואפקט דופלר: מכ״ם מפתח סינתטי.»
  - EN: "Next topic: how a twelve-meter antenna mimics one kilometers long, using the satellite's motion and the Doppler effect. Synthetic aperture radar."
  - Next-up card: 'Topic 4 · Synthetic aperture radar' / 'נושא 4 · מכ״ם מפתח סינתטי'. **@שתים / twelve-meter:** the 12 m antenna on a satellite. **@דופלר / Doppler:** a siren-wave glyph (Doppler). **@סינתטי / Synthetic:** the antenna's copies along the track join into a long dashed one.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_t4` · סיכום נושא 4: מכ"ם מפתח סינתטי

32 rows (25 narrated), 512 words of Hebrew `say` (2,814 characters without niqqud); about 4:44 in English and 4:24 in Hebrew. 78 vocalized words (50 forms). Poster: row `d2` at 0.9 (the synthetic aperture: a satellite drawn at several places along a 3.8 km stretch of orbit, every beam aimed at the same ground point, and beneath them one long dashed antenna labelled "3.8 km" next to the real one, "12.3 m").

Takes (the same in both languages): A: s1, a1, a2, a3, b1, b2; B: b3, b4, c1, c2, c3; C: c4, c5, d1, d2, d3; D: d4, d5, e1, e2, e3; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline fits, but its length ("minutes": 6) is over the 5:00 rule; the video is 4:24 in Hebrew and 4:44 in English. The title question says "4 kilometers"; the page's number is 3.8 km (Sentinel-1), which the video shows in d1 and d2. The video also teaches the book difference the page states (the shift is geometry, the rate of change of range; not gravity, and not the 43 m the satellite moves while the pulse is out). Suggested outline: "למה כל לווייני SAR מביטים הצידה: במבט ישר למטה יש שתי נקודות בכל מרחק. אפקט דופלר כשהלוויין חולף על נקודה: היסט חיובי, אפס ושלילי, פעמיים קצב השינוי של המרחק חלקי אורך הגל. מאות הדים לאורך 3.8 ק"מ של מסלול מצטרפים לאנטנה מדומה, והרזולוציה כחצי אורך האנטנה, בלי תלות במרחק."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker: 'Chapter 10 · Topic 4 · Summary' / 'פרק 10 · נושא 4 · סיכום'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא הרביעי: איך אנטנה של 12 מטר מצלמת כמו אנטנה של 4 קילומטרים?»
  - EN: "Topic four in short: how does a twelve-meter antenna image like one four kilometers long?"
  - Title card: 'Synthetic aperture radar' / 'מכ״ם מפתח סינתטי'. **@שתים / twelve-meter:** a satellite with a short antenna under the title, labelled '12 m' / '12 מטר'. **@קילומטרים / kilometers:** a dashed antenna '≈ 4 km' / 'כ-4 ק״מ' unrolls behind it along the track.

**A · What SAR is**

- `a1` «ב-1951 הציע מהנדס ב-Goodyear דרך לעקוף את הקיר: במקום אנטנה ארוכה, אנטנה קצרה שזזה.»
  - EN: "In 1951, an engineer at Goodyear proposed a way around the wall: instead of a long antenna, a short one that moves."
  - A date chip '1951' and a drafting-paper card. **@בשנת / 1951:** the chip lands; label 'Goodyear' (C.muted). **@הקיר / wall:** the 15 km wall of topic 3 (C.d), with a door cut through it. **@שזזה / moves:** a short antenna slides along a track; its trail drawn dashed: 'a short antenna that moves' / 'אנטנה קצרה שזזה'.
- `a2` «זה מכ״ם מפתח סינתטי, SAR. המפתח הוא האנטנה, וסינתטי אומר שהאורך שלה מדומה, בנוי מהתנועה.»
  - EN: "That's synthetic aperture radar, SAR. The aperture is the antenna, and synthetic means its length is simulated, built from the motion."
  - The name, word by word, in reading order. **@סאר / SAR:** 'SAR' lands. **@המפתח / aperture:** 'aperture' / 'מפתח' over the antenna glyph: 'the antenna' / 'האנטנה'. **@וסינתטי / synthetic:** 'synthetic' / 'סינתטי' over the dashed trail: 'simulated length' / 'אורך מדומה'. **@מהתנועה / motion:** the trail fills in as the satellite moves: 'from the motion' / 'מהתנועה'.
- `a3` (hold 0.3 s) «ה-SAR האזרחי הראשון בחלל, Seasat, טס ב-1978, 105 ימים. היום יש עשרות, חלקם קלים מ-100 ק״ג.»
  - EN: "The first civilian SAR in space, Seasat, flew in 1978 for a hundred five days. Today there are dozens, some lighter than a hundred kilograms."
  - A timeline strip (reading order). **@סי-סאט / Seasat:** 'Seasat, 1978: 105 days' / 'Seasat, 1978: 105 ימים' with a satellite glyph. **@עשרות / dozens:** the strip fills with dozens of small satellite dots up to 'today' / 'היום'. **@ממאה / hundred:** a few small dots tagged 'under 100 kg' / 'פחות מ-100 ק״ג'.

**B · Looking sideways**

- `T1` (silent, 0.6 s). Cross-fade to the side-looking cross-section (`sideView`, not mirrored: the satellite at the upper left, the ground below, range growing to the right).
- `b1` «מצלמה מביטה ישר למטה. SAR כמעט אף פעם לא, כי מכ״ם ממיין לפי מרחק, ובמבט ישר למטה יש שתי נקודות בכל מרחק, אחת מכל צד של העקבה. ההדים שלהן מגיעים יחד.»
  - EN: "A camera looks straight down; SAR almost never does. Radar sorts by distance, and straight down there are two points at every distance, one each side of the track, echoing together."
  - The satellite straight above a flat ground strip; a camera glyph first. **@מצלמה / camera:** the camera looks straight down; check mark for the camera. **@ממיין / sorts:** range rings around the satellite cut the ground. **@שתי / two:** each ring cuts the ground twice, one point each side of the nadir; the two points flash together. **@יחד / together:** their echoes arrive as one blip on a small scope; C.d tag 'two points, one echo' / 'שתי נקודות, הד אחד'.
- `b2` «במבט לצד, כל טבעת טווח חותכת את האלומה פעם אחת, והקרקע מתמיינת לפי מרחק.»
  - EN: "Looking to one side, every range ring cuts the beam once, and the ground sorts itself by distance."
  - The beam tilts to one side. **@לצד / side:** the beam lights only the right-hand ground. **@אחת / once:** each ring now cuts the lit ground once. **@מתמיינת / sorts:** the lit ground breaks into a row of cells numbered by range: 'sorted by distance' / 'ממוין לפי מרחק'.
- `b3` «ארבעה מונחים: טווח משופע, הקו הישר שהמכ״ם מודד; טווח קרקע, על הקרקע מהעקבה; זווית המבט, בלוויין; וזווית הפגיעה, בקרקע.»
  - EN: "Four terms: slant range, the straight line the radar measures; ground range, along the ground from the track; the look angle, at the satellite; and the incidence angle, at the ground."
  - The four terms on the cross-section, each label appearing where it belongs. **@משופע / slant:** the straight line from the satellite to a ground point: 'slant range' / 'טווח משופע'. **@קרקע / ground:** along the ground from the track: 'ground range' / 'טווח קרקע'. **@המבט / look:** the angle at the satellite from the vertical: 'look angle' / 'זווית מבט'. **@הפגיעה / incidence:** the angle at the ground from the local vertical: 'incidence angle' / 'זווית פגיעה'.
- `b4` (hold 0.4 s) «ליד האנך תאי הקרקע נמתחים, ולכן SAR מביט הרחק ממנו: Sentinel-1 בזוויות פגיעה של 29 עד 46 מעלות.»
  - EN: "Near the vertical, ground cells stretch, so SAR looks well off it: Sentinel-1, at twenty-nine to forty-six degrees of incidence."
  - Cells under the beam with their slant-range slices. **@נמתחים / stretch:** near the nadir the slices spread into long ground cells, C.d. **@ותשע / twenty-nine:** the beam moves out; the Sentinel-1 card: 'incidence 29' / 'זווית פגיעה 29' ... **@ושש / forty-six:** ... 'to 46 degrees' / 'עד 46 מעלות'; the lit strip there.

**C · The Doppler effect**

- `T2` (silent, 0.6 s). Cross-fade to a top view (not mirrored: the track runs left to right) of the satellite passing a ground point, with a graph of the echo's frequency shift under it (`dopplerPass`).
- `c1` «בטווח SAR ממיין לפי זמן ההד, ולאורך המסלול לפי אפקט דופלר: כשהמרחק מתקצר התדר של ההד עולה מעט, וכשהוא מתארך הוא יורד, כמו צפירה חולפת.»
  - EN: "In range, SAR sorts by echo time; along the track, by the Doppler effect. As the distance shrinks, the echo's frequency rises slightly; as it grows, it falls, like a passing siren."
  - The satellite on its track; a ground point beside the track. **@המסלול / track:** the track labelled 'along the track' / 'לאורך המסלול'. **@דופלר / Doppler:** label 'Doppler' / 'דופלר'. **@עולה / rises:** while the distance shrinks, the echo's crests crowd (C.e): 'rises' / 'עולה'. **@יורד / falls:** while it grows, they spread: 'falls' / 'יורד'. **@צפירה / siren:** a siren glyph passing a listener, the same crowding and spreading.
- `c2` «נקודה לפני הלוויין מתקרבת, מולו נשארת רגע במרחק קבוע, ומאחוריו מתרחקת. ההיסט עובר מחיובי לאפס ולשלילי, בקו כמעט ישר.»
  - EN: "Ahead of the satellite a point approaches; abeam, its distance briefly holds; behind, it recedes. The shift goes positive, zero, negative, in a nearly straight line."
  - The pass, with the shift traced on the graph against the along-track position. **@לפני / Ahead:** the point ahead: the distance bar shrinks. **@ומאחוריו / behind:** abeam the bar holds for a moment; behind, it grows. **@מחיובי / positive:** the graph starts above zero: '+'. **@ולשלילי / negative:** it crosses zero abeam and goes below: '−'. **@ישר / straight:** the trace is a nearly straight sloping line.
- `c3` «ההיסט הוא פעמיים קצב השינוי של המרחק, חלקי אורך הגל. והוא זעיר: ב-Sentinel-1 עד כ-600 הרץ, מתוך תדר של 5.4 מיליארד הרץ.»
  - EN: "The shift is twice the rate at which the range changes, over the wavelength. It's tiny: for Sentinel-1, up to about six hundred hertz, out of five point four billion."
  - Formula card. **@פעמיים / twice:** 'f_D = 2 · (dR/dt) / λ'; '2' lit (there and back). **@הגל / wavelength:** 'λ' glossed 'wavelength' / 'אורך גל'; 'dR/dt' glossed 'rate of change of range' / 'קצב השינוי של המרחק'. **@כשש / six:** Sentinel-1: '≈ 600 Hz' / 'כ-600 הרץ'. **@מיליארד / billion:** 'out of 5.4 GHz' / 'מתוך 5.4 מיליארד הרץ': a tiny sliver on a long bar.
- `c4` (hold 0.4 s) «לכן כל נקודה לאורך המסלול חתומה בהיסט משלה, כמו כל רגע ב-chirp בתדירות משלו.»
  - EN: "So each point along the track is signed by its own shift, like each moment of a chirp by its frequency."
  - Points along the track, each with a small frequency tag. **@חתומה / signed:** each point gets its own shift, like a barcode. **@בתדירות / chirp:** beside it the chirp of topic 3 with its rising frequency: each moment, its own frequency.
- `c5` (hold 0.4 s) «בספר הקורס ההיסט מוסבר בכבידה קבועה, או בתנועת הלוויין בזמן שהפולס באוויר. אבל הוא זז רק כ-43 מטר: ההיסט הוא גיאומטריה, קצב השינוי של המרחק.»
  - EN: "The course book blames constant gravity, or the satellite moving while the pulse is out. But it moves only about forty-three meters: the shift is geometry, the rate at which the range changes."
  - The course-book note. **@בספר / book:** the book's two explanations in the note, C.muted. **@בכבידה / gravity:** 'gravity' / 'כבידה', struck through. **@כארבעים / forty-three:** 'the satellite moves while the pulse is out: ≈ 43 m' / 'הלוויין זז בזמן שהפולס באוויר: כ-43 מטר', drawn as a tiny step on the 3.8 km track, struck through. **@גיאומטריה / geometry:** chip 'geometry: dR/dt' / 'גיאומטריה: dR/dt', check mark.

**D · The synthetic aperture**

- `T3` (silent, 0.6 s). Cross-fade to the track from above with the beam footprint sliding along it (`synthView`).
- `d1` «עכשיו מחברים. נקודה נשארת באלומה כל עוד הלוויין עובר קטע באורך רוחב האלומה, λR/D. ב-Sentinel-1: 3.8 ק״מ, כחצי שנייה, ומאות פולסים.»
  - EN: "Put it together. A point stays in the beam while the satellite flies a stretch as long as the beam is wide, lambda R over D. For Sentinel-1, three point eight kilometers: about half a second, and hundreds of pulses."
  - A ground point; the beam's footprint moves along with the satellite, and the satellite is drawn again at several places along the stretch, every beam aimed at the same point. **@מחברים / together:** the point enters the footprint. **@למדה / lambda:** the stretch of track while the point is lit is bracketed: 'L = λ · R / D'. **@שלוש / three:** the Sentinel-1 card: '3.8 km' / '3.8 ק״מ'. **@כחצי / half:** a clock chip 'about half a second' / 'כחצי שנייה'. **@פולסים / hundreds:** pulse ticks along the stretch: 'hundreds of pulses' / 'מאות פולסים'.
- `d2` «המעבד מצרף את ההדים שלה, ומתקן לכל אחד היסט ופאזה, כאילו קלטה אותם אנטנה אחת באורך 3.8 ק״מ: מפתח סינתטי.»
  - EN: "The processor combines its echoes, correcting each one's shift and phase, as if one antenna three point eight kilometers long had caught them: a synthetic aperture."
  - The processor (a chip glyph) and the echoes of the point. **@מצרף / combines:** the echoes stack into the processor. **@ופאזה / phase:** each one gets a small shift-and-phase correction dial. **@אחת / one:** the copies of the antenna along the stretch fuse into one long antenna. **@סינתטי / synthetic:** label 'synthetic aperture: 3.8 km' / 'מפתח סינתטי: 3.8 ק״מ', next to the real antenna, 'real: 12.3 m' / 'אמיתית: 12.3 מטר' (the poster frame).
- `d3` «הפתעה ראשונה: הטווח לא משנה. רחוק יותר האלומה מתרחבת, והמפתח הסינתטי מתארך באותו יחס.»
  - EN: "First surprise: range doesn't matter. Farther away the beam widens, and the synthetic aperture grows by the same factor."
  - Two ranges compared (near and far, not mirrored). **@ראשונה / First:** label 'first surprise' / 'הפתעה ראשונה'. **@מתרחבת / widens:** the far footprint is wider. **@יחס / same:** its synthetic aperture is longer by the same factor; the resolution readout stays the same at both.
- `d4` «השנייה: אנטנה קטנה חדה יותר. האלומה הרחבה שלה מאירה כל נקודה זמן רב יותר, והמפתח הסינתטי גדל. הרזולוציה כחצי אורך האנטנה.»
  - EN: "Second: a smaller antenna is sharper. Its wider beam lights each point longer, and the synthetic aperture grows. Resolution is about half the antenna length."
  - Two antennas compared, a long one and a short one. **@השנייה / Second:** label 'second surprise' / 'הפתעה שנייה'. **@הרחבה / wider:** the short antenna's beam is wider and lights the point longer; its synthetic aperture is longer. **@כחצי / half:** formula 'resolution ≈ D / 2' / 'רזולוציה כ-D חלקי 2'.
- `d5` (hold 0.4 s) «ב-Sentinel-1 זה כ-6 מטרים, ואחרי עיבוד מצהירים על 5. ולמה לא אנטנה זעירה? כי היא אוספת מעט מדי מהד שגם ככה חלש.»
  - EN: "For Sentinel-1, that's about six meters; five are stated after processing. Why not a tiny antenna? It collects too little of an echo that's already faint."
  - The Sentinel-1 card. **@כשישה / six:** '12.3 m / 2 ≈ 6 m' / '12.3 מטר חלקי 2: כ-6 מטר'. **@חמישה / five:** 'stated: 5 m' / 'מוצהר: 5 מטר'. **@זעירה / tiny:** a tiny antenna glyph. **@חלש / faint:** its echo bar falls under the noise, C.d: 'too faint' / 'חלש מדי'.

**E · The swath from orbit**

- `T4` (silent, 0.6 s). Cross-fade to the globe (ch05 kit: globe) with a polar orbit ring.
- `e1` «Sentinel-1 טס בגובה 693 ק״מ, במסלול קוטבי שחוזר כל 12 ימים. ועם שני לוויינים, כל 6.»
  - EN: "Sentinel-1 flies at six hundred ninety-three kilometers, on a polar orbit that repeats every twelve days. With two satellites, every six."
  - The orbit. **@שש / six:** altitude '693 km' / '693 ק״מ' and an orbit ring. **@עשר / twelve:** a calendar chip 'repeats every 12 days' / 'חוזר כל 12 ימים'. **@שני / two:** a second satellite on the ring, opposite: 'two satellites: 6 days' / 'שני לוויינים: 6 ימים'.
- `e2` «האנטנה שלו מביטה ימינה. במעבר עולה, צפונה, הרצועה ממזרח לעקבה; במעבר יורד, דרומה, ממערב. כך כל מקום נראה פעמיים, ממערב וממזרח.»
  - EN: "Its antenna looks right. Heading north, the swath lies east of the track; heading south, west. So each place is seen twice, from the west and from the east."
  - A flat map strip (not mirrored, north up, east right) with the passes (`swathMap`). **@ימינה / right:** the antenna arrow points to the right of the satellite's motion. **@ממזרח / east:** a pass going north: the swath east of its track. **@ממערב / west:** a pass going south: the swath west of its track. **@פעמיים / twice:** one place covered twice, once from each side; two look arrows.
- `e3` (hold 0.5 s) «ו-SAR לא מחכה ליום בהיר: כשנהר עולה על גדותיו בלילה גשום, הלוויין הבא שעובר מעליו מצלם אותו.»
  - EN: "And SAR doesn't wait for a clear day: when a river floods on a rainy night, the next satellite overhead images it."
  - The flood scene of the opening, at night and under cloud. **@בהיר / clear:** clouds and rain; a sun glyph struck through. **@גדותיו / floods:** the river spills over its banks. **@הבא / next:** the next pass's swath sweeps over it; the flood map appears (black water).

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). Cross-fade to the takeaway card.
- `f1` «שלושה דברים לקחת מהנושא. אחד: SAR מביט לצד, כי במבט ישר למטה יש שתי נקודות בכל מרחק.»
  - EN: "Three things to take away. One: SAR looks sideways, because straight down there are two points at every distance."
  - Takeaways, in reading order. **@אחד / One:** item 1: the side-looking cross-section. **@לצד / sideways:** the nadir pair of points struck through.
- `f2` «שניים: כשהלוויין חולף, ההד של כל נקודה מוסט בדופלר, חיובי, אפס ואז שלילי, וההיסט מסמן את מקומה לאורך המסלול.»
  - EN: "Two: as the satellite passes, each point's echo is Doppler shifted, positive, zero, then negative, and the shift marks its place along the track."
  - **@שניים / Two:** item 2: a satellite passing a point. **@בדופלר / Doppler:** the Doppler line '+, 0, −'. **@מסמן / marks:** a point pinned on the track by its shift.
- `f3` (hold 0.5 s) «שלושה: צירוף ההדים בונה אנטנה מדומה באורך λR/D. הרזולוציה כחצי האנטנה האמיתית, בכל מרחק: אנטנה קטנה, תמונה חדה.»
  - EN: "Three: combining the echoes builds an antenna lambda R over D long. Resolution is about half the real antenna, at any range: small antenna, sharp image."
  - **@שלושה / Three:** item 3: 'L = λ · R / D' and the dashed antenna. **@כחצי / half:** '≈ D / 2'. **@חדה / sharp:** a small antenna beside a sharp pixel.
- `f4` (hold 1.6 s) «בנושא הבא: התמונה נראית כמו צילום בשחור-לבן, אבל היא לא. למה הרים נוטים אל המכ״ם, למה מים שקטים שחורים, ולמה עיר בוהקת.»
  - EN: "Next topic: the image looks like a black-and-white photo, but it isn't. Why mountains lean toward the radar, why calm water is black, and why cities shine."
  - Next-up card: 'Topic 5 · Reading a SAR image' / 'נושא 5 · פענוח תמונת SAR'. **@צילום / photo:** a grey SAR-look tile with a photo frame, struck through as a photo. **@הרים / mountains:** a mountain leaning toward the radar. **@מים / water:** a black lake. **@עיר / cities:** bright city blocks.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_t5` · סיכום נושא 5: פענוח תמונת SAR

31 rows (23 narrated), 504 words of Hebrew `say` (2,778 characters without niqqud); about 4:44 in English and 4:20 in Hebrew. 40 vocalized words (28 forms). Poster: row `d1` at 0.9 (a mountain cross-section to scale with the radar's rays coming from the left and equal-range arcs dropping every point onto the image strip below: the peak lands before the base (layover), the front slope is a short bright band and the back slope a black shadow).

Takes (the same in both languages): A: s1, a1, a2, b1, b2; B: b3, c1, c2, c3, d1; C: d2, d3, e1, e2; D: e3, e4, e5, f1; E: f2, g1, g2, g3, g4.

Outline in `data/00-meta.json`: The meta outline fits. The video uses the page's worked mountain (40 degrees of incidence, a back slope of 53 degrees, a front slope of 2.8 km that takes under 1 km in the image, 1.5 km of layover at 25 degrees) and its building (80 m, up to 114 m of layover, 56 m of shadow), and ends on speckle and looks. Suggested outline: "התמונה מסודרת לפי מרחק, לא לפי גובה. מכאן צל בלי מידע מאחורי מדרון תלול, מדרון קדמי שנדחס ובוהק, והטלה: פסגות ובניינים שנוטים אל המכ"ם. בהירות היא כמה מהגל חזר: מים שקטים שחורים, יער ועיר בוהקים, ולחות מבהירה. ושדה אחיד מנומר מגרעיניות, שמיצוע מבטים מחליק."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker: 'Chapter 10 · Topic 5 · Summary' / 'פרק 10 · נושא 5 · סיכום'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא החמישי: למה הר בתמונת מכ״ם נוטה אל המכ״ם, ומה עושה פיקסל לבהיר?»
  - EN: "Topic five in short: why does a mountain in a radar image lean toward the radar, and what makes a pixel bright?"
  - Title card: 'Reading a SAR image' / 'פענוח תמונת SAR'. **@נוטה / lean:** a mountain glyph under the title tilts its peak toward a small satellite: 'leans' / 'נוטה'. **@לבהיר / bright:** one pixel of a grey tile lights white: 'bright?' / 'בהיר?'.

**A · The image is ordered by distance**

- `a1` «תמונת SAR נראית כמו צילום, אבל כל פיקסל בה ממוקם לפי מרחק ולפי דופלר. המכ״ם לא יודע גובה, רק כמה רחוק.»
  - EN: "A SAR image looks like a photo, but each pixel is placed by distance and by Doppler. The radar doesn't know a point's height, only how far it is."
  - The terrain section (`terrainSection`, not mirrored: the satellite at the upper left, the ground below, the slant-range strip of the image under it). **@צילום / photo:** a SAR-look tile with a photo frame; the frame is struck through as a photo. **@דופלר / Doppler:** the tile's axes: 'distance' / 'מרחק' across, 'Doppler' / 'דופלר' down. **@גובה / height:** a height bar with a question mark, C.d: 'height: unknown' / 'גובה: לא ידוע'.
- `a2` (hold 0.4 s) «ראש של מגדל קרוב ללוויין יותר מהבסיס שלו, ולכן מופיע קודם. זה הכלל של כל הנושא: מה שקרוב יותר למכ״ם מופיע קודם.»
  - EN: "A tower's top is nearer the satellite than its base, so it appears first. That's the rule of this whole topic: what's nearer the radar appears first."
  - A tower on flat ground; range arcs from the satellite cross it. **@ראש / top:** the top of the tower is cut by a nearer arc than its base. **@קודם / first:** in the image strip below, the top lands first (nearer the satellite's side), the base after it. **@הכלל / rule:** the rule card, kept in the corner for the whole video: 'nearer appears first' / 'קרוב יותר מופיע קודם'.

**B · Shadow**

- `T1` (silent, 0.6 s). Cross-fade to a mountain on the section, waves arriving from the upper left.
- `b1` «קחו הר, והגלים מגיעים בזווית פגיעה של 40 מעלות: הקרן יורדת בשיפוע של 50 מעלות מהאופק. המדרון האחורי, 53 מעלות, תלול ממנה, והגל לא מגיע אליו: צל מכ״ם, שחור לגמרי.»
  - EN: "Take a mountain, with waves arriving at forty degrees of incidence: the ray descends at fifty from the horizon. The back slope, at fifty-three, is steeper, and the wave cannot reach it. Radar shadow, completely black."
  - The mountain and a bundle of parallel rays. **@ארבעים / forty:** the angle from the vertical at the ground: 'incidence 40 degrees' / 'זווית פגיעה 40 מעלות'. **@חמישים / fifty:** the ray's slope from the horizon: '50 degrees' / '50 מעלות'. **@ושלוש / fifty-three:** the back slope: '53 degrees' / '53 מעלות', steeper than the ray. **@צל / shadow:** the rays skim past the peak; behind it a C.d outline of a black patch: 'radar shadow' / 'צל מכ״ם'; in the image strip, black.
- `b2` «בניגוד לצל של שמש, שהשמיים ממלאים באור מפוזר, לצל של מכ״ם אין מקור אחר: אין הד, אין מידע, רק רעש של המקלט.»
  - EN: "Unlike a shadow in sunlight, which the sky fills with scattered light, a radar shadow has no other source: no echo, no information, only receiver noise."
  - Two shadows side by side (reading order): sunlight and radar. **@שמש / sunlight:** the sunlit shadow is grey: the sky fills it with scattered light. **@מקור / source:** the radar shadow has no other source: an empty box. **@רעש / noise:** it fills with faint grey jitter: 'receiver noise' / 'רעש של המקלט'.
- `b3` (hold 0.4 s) «בשלושים מעלות הקרן יורדת בשיפוע של 60, והצל נעלם. וצלע שבצל במעבר אחד מוארת במעבר השני.»
  - EN: "At thirty degrees the ray descends at sixty, and the shadow is gone. And a slope in shadow on one pass is lit on the other."
  - Back to the mountain. **@בשלושים / thirty:** incidence drops to '30 degrees' / '30 מעלות'. **@שישים / sixty:** the rays descend at '60 degrees' / '60 מעלות', steeper than the back slope; the shadow vanishes. **@השני / other:** a second satellite on the other side (the other pass) lights the slope that was dark.

**C · Foreshortening**

- `T2` (silent, 0.6 s). Cross-fade to the front slope, with the image strip under the section.
- `c1` «המדרון הקדמי, שפונה אל המכ״ם, נמשך 2.8 ק״מ על הקרקע, אבל בתמונה הוא תופס פחות מקילומטר, כי הראש שלו גבוה, ולכן קרוב למכ״ם יותר מהקרקע שמתחתיו. זה קיצור חזיתי.»
  - EN: "The front slope, facing the radar, runs two point eight kilometers on the ground, but under one in the image: its high top is nearer the radar than the ground below it. That's foreshortening."
  - The front slope faces the satellite. **@הקדמי / front:** the slope highlighted: 'front slope' / 'מדרון קדמי'. **@שתיים / two:** its ground length '2.8 km' / '2.8 ק״מ'. **@פחות / under:** in the image strip it takes '< 1 km' / 'פחות מקילומטר': range arcs to its foot and to its top are close together. **@חזיתי / foreshortening:** label 'foreshortening' / 'קיצור חזיתי'.
- `c2` «והרצועה גם בוהקת: כל האנרגיה של המדרון נאספת לפחות פיקסלים.»
  - EN: "The squeezed strip is also bright: all the slope's energy lands in fewer pixels."
  - The squeezed strip in the image. **@בוהקת / bright:** the strip brightens. **@האנרגיה / energy:** dots of energy from the whole slope pour into a few pixels.
- `c3` (hold 0.4 s) «וכשהשיפוע שווה בדיוק לזווית הפגיעה, המדרון כולו נופל לקו אחד.»
  - EN: "And when the slope equals the incidence angle, the whole slope falls into a single line."
  - The slope is turned steeper. **@שווה / equals:** the slope angle equals the incidence angle; an equals sign between the two arcs. **@לקו / line:** the whole slope maps to a single line in the strip.

**D · Layover and the look angle**

- `T3` (silent, 0.6 s). Cross-fade: the slope steepens further.
- `d1` «ואם המדרון תלול עוד יותר, הראש קרוב יותר מהבסיס, והסדר מתהפך: הפסגה מופיעה לפני הבסיס. זו הטלה. בזווית פגיעה של 25 מעלות הפסגה מופיעה כ-1.5 ק״מ לפני הבסיס.»
  - EN: "Steeper still, and the top is nearer than the base: the order flips, and the peak appears before the base. That's layover. At twenty-five degrees of incidence, the peak lands about one and a half kilometers before its base."
  - The section keeps the black shadow of B and the bright squeezed band of C; the front slope steepens (the poster frame is the end of this row). **@תלול / Steeper:** the slope steepens past the rays. **@מתהפך / flips:** the top's range arc is now nearer than the base's: the order of top and base swaps in the strip (two numbered dots swap places). **@הטלה / layover:** label 'layover' / 'הטלה'. **@וחמש / twenty-five:** incidence '25 degrees' / '25 מעלות'. **@כקילומטר / one:** the peak lands '1.5 km' / '1.5 ק״מ' before the base in the strip.
- `d2` «בניינים תמיד בהטלה, כי קיר הוא מדרון של 90 מעלות. בניין של 80 מטר ״שוכב״ עד 114 מטר אל המכ״ם, הפוך מצילום אלכסוני, ומאחוריו צל של 56 מטר.»
  - EN: "Buildings always lay over: a wall is a ninety-degree slope. An eighty-meter building lies up to a hundred fourteen meters toward the radar, unlike an oblique photo, with a fifty-six-meter shadow."
  - A building on the section. **@תשעים / ninety-degree:** a wall as a slope of '90 degrees' / '90 מעלות'. **@שמונים / eighty-meter:** height '80 m' / '80 מטר'. **@אל / toward:** in the strip the building lies toward the satellite, up to '114 m' / '114 מטר'; beside it an oblique photo where it leans away, struck through for radar. **@צל / shadow:** behind it a black strip '56 m' / '56 מטר': 'shadow' / 'צל'.
- `d3` (hold 0.4 s) «זו פשרה. זווית פגיעה קטנה: מעט צל, הרבה קיצור והטלה. זווית גדולה: להפך. ה-29 עד 46 מעלות של Sentinel-1 הן פשרה.»
  - EN: "It's a trade-off. Small incidence: little shadow, much foreshortening and layover. Large incidence: the reverse. Sentinel-1's twenty-nine to forty-six degrees is a compromise."
  - A two-ended slider of incidence (`tradeSlider`). **@פשרה / trade-off:** label 'trade-off' / 'פשרה'. **@קטנה / Small:** the small end: little shadow, much foreshortening and layover (two icons grow). **@גדולה / Large:** the large end: the reverse. **@פשרה / compromise:** the Sentinel-1 card's band '29 to 46 degrees' / '29 עד 46 מעלות' sits in the middle: 'compromise' / 'פשרה'.

**E · What makes a pixel bright**

- `T4` (silent, 0.6 s). Cross-fade to four ground tiles in a row (`surfaceTiles`), each with rays from the upper left.
- `e1` «ועכשיו בהירות: כמה מהגל חזר מהתא, פיזור לאחור. לא צבע ולא חום. שלושה דברים קובעים אותה: חספוס ביחס לאורך הגל, צורה ולחות.»
  - EN: "Now brightness: how much of the wave came back from the cell, called backscatter. Not color, not heat. Three things set it: roughness relative to the wavelength, shape, and moisture."
  - A brightness scale from black to white. **@בהירות / brightness:** label 'brightness' / 'בהירות'. **@לאחור / backscatter:** 'backscatter' / 'פיזור לאחור': the share of rays returning toward the satellite. **@צבע / color:** colour and heat glyphs, struck through. **@חספוס / roughness:** three keys: 'roughness vs wavelength' / 'חספוס ביחס לאורך הגל'. **@ולחות / moisture:** 'shape' / 'צורה', 'moisture' / 'לחות'.
- `e2` «מים שקטים הם מראה: הם מחזירים את הגל הלאה, הרחק מהמכ״ם, ונראים שחורים. רוח יוצרת גלים בגובה סנטימטר בערך, והם מחספסים את המשטח.»
  - EN: "Calm water is a mirror: it sends the wave onward, away from the radar, and looks black. Wind ripples about a centimeter high roughen it."
  - Tile 1: water. **@מראה / mirror:** calm water: the ray bounces away like off a mirror; label 'mirror' / 'מראה'. **@שחורים / black:** the tile turns black. **@רוח / Wind:** wind ripples, '≈ 1 cm' / 'כסנטימטר'. **@מחספסים / roughen:** some rays now come back; the tile greys.
- `e3` «לכן הצפה נראית כאזור שחור במקום שבו היה שדה בהיר, גם בלילה סוער. וכתם נפט מרסן את הגלים, ונראה כהה על ים מחוספס.»
  - EN: "So a flood is a black patch where a field was bright, even on a stormy night. And an oil slick calms the ripples: a dark patch on a rough sea."
  - A map tile of fields and a river. **@הצפה / flood:** a flood: black where the field was bright. **@סוער / stormy:** storm and night glyphs, the tile unchanged. **@נפט / oil:** a dark oil patch on a rough grey sea.
- `e4` «חלק ומחוספס נמדדים ביחס לאורך הגל: שדה חרוש כהה יותר בתחום L, בגל של 24 ס״מ, מאשר ב-C. וביער הגל מתפזר שוב ושוב: פיזור בנפח.»
  - EN: "Smooth and rough are relative to the wavelength: a plowed field is darker in L band, at twenty-four centimeters, than in C. In a forest, the wave scatters again and again: volume scattering."
  - Tile 2: a ploughed field, and tile 3: a forest. **@ביחס / relative:** a wavelength ruler beside the furrows. **@וארבעה / twenty-four:** the field in 'L, 24 cm' / 'L, 24 ס״מ' is darker than in 'C'. **@וביער / forest:** rays enter the canopy. **@בנפח / volume:** they bounce from branch to branch: 'volume scattering' / 'פיזור בנפח'.
- `e5` (hold 0.4 s) «קרקע רטובה מחזירה יותר, ולכן שדות מבהירים אחרי גשם. ובעיר, קיר והקרקע לידו יוצרים פינה, כמו המחזיר הפינתי: החזרה כפולה, ישר בחזרה. לכן ערים בוהקות.»
  - EN: "Wet ground returns more, so fields brighten after rain. And in a city, a wall and the ground form a corner, like the corner reflector: a double bounce, straight back. That's why cities shine."
  - Tile 4: a city block, and a wet field. **@רטובה / Wet:** the field after rain brightens: 'wet' / 'רטוב'. **@פינה / corner:** a wall and the ground form a corner (the corner reflector of topic 2). **@כפולה / double:** a ray bounces twice and returns: 'double bounce' / 'החזרה כפולה'. **@בוהקות / shine:** the city tile turns white.

**F · Speckle and multiple looks**

- `T5` (silent, 0.6 s). Cross-fade to a uniform field tile, zoomed in (`speckleField`).
- `f1` «מקרוב, שדה אחיד מנומר: זו גרעיניות. בכל תא מפזרים רבים, וההדים שלהם מגיעים בפאזות שונות, מחזקים או מבטלים. מפזר אחד זז מילימטר, והבהירות קופצת.»
  - EN: "Up close, an even field is mottled: speckle. Each cell holds many scatterers whose echoes arrive in different phases, adding or canceling. Move one by a millimeter, and the brightness jumps."
  - The field up close. **@מנומר / mottled:** it is mottled, light and dark grains. **@גרעיניות / speckle:** label 'speckle' / 'גרעיניות'. **@בפאזות / phases:** one cell opened as an inset: many scatterers, each a small arrow (phasor) of a different angle, summed tip to tail. **@קופצת / jumps:** one scatterer moves a millimetre; the sum arrow jumps, the pixel's brightness jumps.
- `f2` (hold 0.5 s) «הפתרון הוא מיצוע: מחלקים את המפתח הסינתטי לכמה מבטים וממצעים. 4 מבטים מקטינים את הקפיצות לחצי, ו-16 לרבע, אבל הפיקסל גדל פי 16. הכלל: לפי השורש של מספר המבטים.»
  - EN: "The fix is averaging: split the synthetic aperture into several looks and average. Four looks halve the jumps, sixteen quarter them, but the pixel grows sixteen times. The rule: the square root of the number of looks."
  - The synthetic aperture split into looks. **@מיצוע / averaging:** the aperture bar cut into pieces: 'looks' / 'מבטים'; their images averaged. **@ארבעה / Four:** '4 looks: half the jumps' / '4 מבטים: חצי מהקפיצות'. **@ושישה / sixteen:** '16 looks: a quarter' / '16 מבטים: רבע', the pixel drawn 16 times bigger. **@השורש / root:** the rule '1 / √N'.

**G · Three things to take away; the next topic**

- `T6` (silent, 0.6 s). Cross-fade to the takeaway card.
- `g1` «שלושה דברים לקחת מהנושא. אחד: התמונה מסודרת לפי מרחק. לכן פסגות נוטות אל המכ״ם, מדרונות קדמיים נדחסים ובוהקים, ומדרונות תלולים מאחור שחורים.»
  - EN: "Three things to take away. One: the image is ordered by distance, so peaks lean toward the radar, front slopes squeeze and shine, and steep back slopes are black."
  - Takeaways, in reading order. **@אחד / One:** item 1: the image strip ordered by distance. **@נוטות / lean:** a leaning peak. **@שחורים / black:** a black back slope.
- `g2` «שניים: בהירות היא כמה מהגל חזר. חלק הוא שחור; קרקע מחוספסת, יער ופינות בוהקים; לחות מבהירה.»
  - EN: "Two: brightness is how much wave came back. Smooth is black; rough ground, forest and corners shine; moisture brightens."
  - **@שניים / Two:** item 2: the brightness scale. **@חלק / Smooth:** black water. **@לחות / moisture:** a wet field brightening.
- `g3` (hold 0.5 s) «שלושה: גרעיניות נוצרת ממפזרים רבים בתא אחד. מיצוע מבטים מחליק אותה, במחיר פיקסל גדול יותר.»
  - EN: "Three: speckle comes from many scatterers in one cell. Averaging looks smooths it, at the cost of bigger pixels."
  - **@שלושה / Three:** item 3: the phasor sum. **@גרעיניות / speckle:** a mottled tile. **@גדול / bigger:** a bigger, smoother pixel.
- `g4` (hold 1.6 s) «בנושא הבא: עוד שתי תכונות של הגל החוזר. הכיוון שבו הוא מתנודד, והפאזה שלו, שמודדת מילימטרים ממסלול.»
  - EN: "Next topic: two more properties of the returning wave. The direction it vibrates in, and its phase, which measures millimeters from orbit."
  - Next-up card: 'Topic 6 · Polarization and interferometry' / 'נושא 6 · קיטוב ואינטרפרומטריה'. **@הבא / Next:** the returning wave. **@מתנודד / vibrates:** a shaken rope, up and down. **@והפאזה / phase:** a phase dial. **@מילימטרים / millimeters:** a ruler marked 'mm' / 'מ״מ'.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_t6` · סיכום נושא 6: קיטוב ואינטרפרומטריה

30 rows (23 narrated), 508 words of Hebrew `say` (2,785 characters without niqqud); about 4:34 in English and 4:21 in Hebrew. 69 vocalized words (41 forms). Poster: row `c2` at 0.9 (an interferogram over a swelling volcano: concentric rainbow fringes on a 40 by 40 km map, beside a cross-section with a dashed line at every half wavelength, and the readout "1 fringe = 2.8 cm (C)").

Takes (the same in both languages): A: s1, a1, a2, a3, a4; B: b1, b2, b3, b4; C: c1, c2, c3, c4, c5; D: d1, d2, d3, d4, e1; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The meta outline fits. The video adds the half-wavelength ruler in three bands (1.6, 2.8 and 12 cm), the volcano worked through the page's numbers (10 cm up, 8.2 cm along the line of sight at 35 degrees), Landers 1993 and Venice, coherence, SRTM, the choice of band, and the book difference the page states (interferometry is two methods: a time difference measures motion, a place difference measures height). Suggested outline: "HH, HV ו-VV מספרים אם הגל פגע במשטח, בצמחייה או בפינה, ותמונה צבעונית היא צבע מדומה. הפאזה היא סרגל של חצי אורך גל: שתי תמונות מאותו מקום בזמנים שונים מודדות תזוזה, פס של 2.8 ס"מ ב-Sentinel-1, עד ונציה ששוקעת מילימטר בשנה. ושתי אנטנות באותו זמן מודדות גובה: מפת הגובה של SRTM."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker: 'Chapter 10 · Topic 6 · Summary' / 'פרק 10 · נושא 6 · סיכום'.
- `s1` (hold 0.3 s) «סיכום קצר של הנושא השישי: מה עוד אפשר ללמוד מהגל שחוזר?»
  - EN: "Topic six in short: what else can we learn from the returning wave?"
  - Title card: 'Polarization and interferometry' / 'קיטוב ואינטרפרומטריה'. **@עוד / else:** a returning C.b wave under the title, with a question mark: 'what else?' / 'מה עוד?'. **@מהגל / wave:** two small tags hang from the wave: a double arrow (polarization) and a dial (phase).

**A · Polarization**

- `a1` «השדה החשמלי של גל רדיו מתנודד לרוחב כיוון ההתקדמות, כמו חבל שמנערים: למעלה ולמטה, או מצד לצד. זה הקיטוב: אופקי, H, או אנכי, V.»
  - EN: "A radio wave's electric field vibrates across its direction of travel, like a shaken rope: up and down, or side to side. That direction is the polarization: horizontal, H, or vertical, V."
  - A wave travelling to the right (`polWave`, not mirrored), its electric field as a rope. **@מתנודד / vibrates:** the rope vibrates across the direction of travel. **@חבל / rope:** a hand glyph shakes it. **@הקיטוב / polarization:** label 'polarization' / 'קיטוב'. **@אופקי / horizontal:** side to side: 'H, horizontal' / 'H, אופקי'. **@אנכי / vertical:** up and down: 'V, vertical' / 'V, אנכי'.
- `a2` «כל ערוץ נכתב בשתי אותיות, שידור ואז קליטה: HH, ‏HV, ‏VH ו-VV.»
  - EN: "Two letters name a channel, transmit then receive: HH, HV, VH and VV."
  - A 2 × 2 grid of channels (reading order). **@אותיות / letters:** 'HH', 'HV', 'VH', 'VV' in the grid. **@שידור / transmit:** the first letter glossed 'transmit' / 'שידור', the second 'receive' / 'קליטה'.
- `a3` «קרקע חשופה שומרת על הכיוון: חזקה ב-VV. צמרת של יער מפזרת את הגל ומסובבת אותו: הרבה HV. קיר וקרקע יוצרים החזרה כפולה: חזקה ב-HH.»
  - EN: "Bare ground keeps the direction: strong in VV. A forest canopy scatters the wave and turns it: lots of HV. A wall and the ground make a double bounce: strong in HH."
  - Three surface tiles (the topic 5 tiles) with their channel bars. **@חשופה / Bare:** bare ground: the wave comes back in the same direction; bar 'VV' tall. **@יער / forest:** a forest canopy: the wave scatters and turns. **@הרבה / lots:** bar 'HV' tall. **@כפולה / double:** a wall and the ground: the double bounce; bar 'HH' tall.
- `a4` (hold 0.4 s) «ותמונת SAR צבעונית היא צבע מדומה: ערוץ אחד באדום, אחד בירוק ואחד בכחול.»
  - EN: "And a color SAR image is false color: one channel in red, one in green, one in blue."
  - A colour composite tile. **@מדומה / false:** label 'false color' / 'צבע מדומה'. **@באדום / red:** one channel painted red. **@בכחול / blue:** one green and one blue; the tile composes (fields, forest, town in different hues).

**B · Phase as a ruler**

- `T1` (silent, 0.6 s). Cross-fade to the satellite and the ground with the wave drawn between them (`phaseRuler`, not mirrored).
- `b1` «המעבד שומר לכל פיקסל גם את הפאזה. מ-Sentinel-1 לקרקע וחזרה יש כ-30 מיליון אורכי גל, והפאזה אומרת רק איפה בתוך האחרון הגל הגיע.»
  - EN: "The processor also keeps each pixel's phase. From Sentinel-1 to the ground and back is about thirty million wavelengths; the phase tells only where in the last one the wave arrived."
  - The two-way path as a long wave. **@הפאזה / phase:** a phase dial (`phaseWheel`) on each pixel; label 'phase' / 'פאזה'. **@כשלושים / thirty:** a counter '≈ 30,000,000 wavelengths' / 'כ-30 מיליון אורכי גל' (the path compressed, tag 'not to scale' / 'לא בקנה מידה'). **@האחרון / last:** only the last wavelength is zoomed in; the dial shows where in it the wave arrived.
- `b2` «קרקע שזזה 14 מ״מ מסובבת את הפאזה בתחום C בחצי סיבוב, ו-28 מ״מ בסיבוב שלם. לא 55, כי הגל עובר את התזוזה פעמיים.»
  - EN: "Move the ground fourteen millimeters, and in C band the phase turns half a circle; at twenty-eight, a full turn. Not fifty-five, because the wave covers the move twice."
  - The ground moves toward the satellite; the dial turns. **@ארבעה / fourteen:** '14 mm' / '14 מ״מ'. **@בחצי / half:** the dial turns half a circle. **@ועשרים / twenty-eight:** '28 mm' / '28 מ״מ'. **@פעמיים / twice:** a full turn; the move drawn twice (there and back): not '55 mm' / 'לא 55 מ״מ' (struck through).
- `b3` «לכן כל סיבוב שלם הוא חצי אורך גל לאורך קו הראייה: 1.6 ס״מ ב-X, ‏2.8 ב-C ו-12 ב-L. וגם מילימטר אחד כבר נראה.»
  - EN: "So each full turn is half a wavelength along the line of sight: one point six centimeters in X, two point eight in C, twelve in L. And even a single millimeter shows."
  - The ruler card: one turn equals half a wavelength along the line of sight. **@חצי / half:** label 'one turn = λ / 2' / 'סיבוב = λ / 2'. **@אחת / one:** 'X: 1.6 cm' / 'X: 1.6 ס״מ'. **@שתיים / two:** 'C: 2.8 cm' / 'C: 2.8 ס״מ'. **@ושתים / twelve:** 'L: 12 cm' / 'L: 12 ס״מ'. **@מילימטר / millimeter:** a tiny step of '1 mm' / 'מילימטר' still turns the dial visibly.
- `b4` (hold 0.4 s) «שתי מגבלות: סיבוב שלם נראה כמו אפס, והפאזה בתמונה אחת אקראית, בגלל הגרעיניות. הפתרון: הפרש בין שתי תמונות, וספירת סיבובים.»
  - EN: "Two limits: a full turn looks like zero, and a single image's phase is random, from speckle. The fix: the difference between two images, and counting turns."
  - Two limits, each with a glyph. **@מגבלות / limits:** label 'two limits' / 'שתי מגבלות'. **@אפס / zero:** a full turn and zero look the same: two identical dials. **@אקראית / random:** a single image's dials point every which way (speckle): 'random' / 'אקראי'. **@הפרש / difference:** the fix: 'difference of two images' / 'הפרש בין שתי תמונות' and 'count turns' / 'לספור סיבובים'.

**C · Interferometry of motion**

- `T2` (silent, 0.6 s). Cross-fade to the same satellite on the same spot in orbit, twice.
- `c1` «מצלמים את אותו שטח פעמיים מאותו מקום במסלול, כמו Sentinel-1 כל 12 ימים, ומחסרים: החלק האקראי מתקזז, ונשאר רק השינוי במרחק. זו אינטרפרומטריה, InSAR, וכל פס הוא חצי אורך גל.»
  - EN: "Image the same area twice from the same spot in orbit, as Sentinel-1 does every twelve days, and subtract: the random part cancels, leaving only the change in distance. That's InSAR, and each fringe is half a wavelength."
  - Two passes from the same place, 12 days apart. **@פעמיים / twice:** the two images, labelled 'pass 1' / 'מעבר 1' and 'pass 2' / 'מעבר 2'. **@עשר / twelve:** calendar chip '12 days' / '12 ימים' (Sentinel-1). **@מתקזז / cancels:** the random dials of the two images subtract to nothing (C.c check). **@אינסאר / InSAR:** label 'InSAR' / 'אינטרפרומטריה (InSAR)'. **@חצי / half:** a colour fringe band, labelled 'one fringe = λ / 2' / 'פס = λ / 2'.
- `c2` «הר געש מתרומם ב-10 ס״מ. בזווית של 35 מעלות המכ״ם רואה לאורך קו הראייה 8.2 ס״מ: קצת פחות משלושה פסים ב-C, יותר מחמישה ב-X ופחות מאחד ב-L.»
  - EN: "A volcano rises ten centimeters. At thirty-five degrees, the radar sees eight point two along its line of sight: just under three fringes in C, over five in X, under one in L."
  - A volcano section and its fringe map (`fringeMap`, not mirrored). **@בעשרה / ten:** the volcano rises '10 cm' / '10 ס״מ' (exaggerated; tag 'heights exaggerated' / 'הגבהים מוגזמים'). **@שלושים / thirty-five:** the line of sight at '35 degrees' / '35 מעלות'. **@שמונה / eight:** along it: '8.2 cm' / '8.2 ס״מ'. **@משלושה / three:** the fringe maps: the C map large (40 by 40 km, concentric rainbow fringes, readout '1 fringe = 2.8 cm (C)' / 'פס = 2.8 ס״מ (C)'), beside the section with a dashed line at every half wavelength; 'C: just under 3' / 'C: קצת פחות מ-3'. **@מחמישה / five:** two small maps beside it: 'X: over 5' / 'X: יותר מ-5', 'L: under 1' / 'L: פחות מ-1' (the poster frame is the end of this row).
- `c3` «ב-1993 מפה כזאת של רעידת האדמה בלנדרס הופיעה על שער Nature. ומרכז ונציה ההיסטורי שוקע כמילימטר בשנה.»
  - EN: "In 1993, such a map of the Landers earthquake made the cover of Nature. And Venice's historic center sinks about a millimeter a year."
  - Two examples. **@בשנת / 1993:** a date chip '1993' and a fringe pattern of an earthquake. **@בלנדרס / Landers:** labels 'Landers' / 'לנדרס' and a magazine cover outline 'Nature'. **@ונציה / Venice's:** a map outline of Venice; readout '≈ 1 mm a year' / 'כמילימטר בשנה'.
- `c4` «הפסים מודדים רק תזוזה לאורך קו הראייה. לכן משלבים מעבר עולה ומעבר יורד, ממזרח וממערב, כדי להפריד תנועה אנכית מתנועה ממזרח למערב.»
  - EN: "The fringes measure only motion along the line of sight. So ascending and descending passes, from the east and the west, are combined to separate vertical from east-west motion."
  - The line of sight and a motion arrow. **@רק / only:** only the component along the line of sight is measured; the rest of the arrow dims. **@עולה / ascending:** two passes (the antenna looks right, as in topic 4): 'ascending, looking east' / 'מעבר עולה, מביט מזרחה' and 'descending, looking west' / 'מעבר יורד, מביט מערבה'. **@להפריד / separate:** the two lines of sight combine into 'vertical' / 'אנכי' and 'east-west' / 'מזרח-מערב'.
- `c5` (hold 0.4 s) «והתא צריך להישאר אותו תא בין הצילומים: קוהרנטיות. ביער הפסים נמחקים תוך 12 ימים; הגל הארוך של L מגיע לגזעים ושומר עליהם.»
  - EN: "And the cell must stay the same between the images: coherence. A forest loses its fringes within twelve days; long L waves reach the trunks and keep them."
  - Coherence: two tiles over 12 days. **@קוהרנטיות / coherence:** label 'coherence' / 'קוהרנטיות'. **@ביער / forest:** a forest tile: its fringes dissolve into noise in 12 days. **@לגזעים / trunks:** an L-band wave reaches the trunks; the fringes survive.

**D · Height maps from two antennas**

- `T3` (silent, 0.6 s). Cross-fade to two antennas at once (`demView`, not mirrored).
- `d1` «ועכשיו שתי אנטנות באותו רגע, קרובות זו לזו. שום דבר לא זז, אבל ההפרש במרחק של כל נקודה אליהן תלוי בגובה שלה. הפסים הם קווי גובה: מפת גובה.»
  - EN: "Now two antennas at the same moment, a little apart. Nothing moves, but the difference in each point's distance to them depends on its height. The fringes are height contours: an elevation map."
  - Two antennas a short distance apart, the same instant. **@שתי / two:** label 'two antennas, same time' / 'שתי אנטנות, אותו זמן'. **@זז / Nothing:** the ground is still; 'nothing moves' / 'שום דבר לא זז'. **@תלוי / height:** the two distances to a point differ by an amount that changes with its height. **@קווי / contours:** the fringes trace contour lines: 'elevation map' / 'מפת גובה'.
- `d2` «במרחק 200 מטר בין האנטנות כל פס הוא כ-55 מטר גובה, וב-300 מטר כ-37.»
  - EN: "Antennas two hundred meters apart give about fifty-five meters of height per fringe; three hundred meters, thirty-seven."
  - Baseline slider (`dblArrow` between the antennas). **@מאתיים / two:** '200 m' / '200 מטר' between the antennas. **@כחמישים / fifty-five:** '≈ 55 m of height per fringe' / 'כ-55 מטר גובה לפס'. **@כשלושים / thirty-seven:** '300 m: ≈ 37 m' / '300 מטר: כ-37 מטר'; the contours draw closer.
- `d3` «ב-2000 טסה המעבורת Endeavour במשימת SRTM, עם אנטנה שנייה על מוט של 60 מטר, ומיפתה כ-80% מהיבשה בסריג של 30 מטר.»
  - EN: "In 2000, the shuttle Endeavour flew SRTM, with a second antenna on a sixty-meter mast, and mapped about eighty percent of the land on a thirty-meter grid."
  - A shuttle glyph with a mast. **@אנדבר / Endeavour:** 'Endeavour, 2000: SRTM'. **@שישים / sixty-meter:** the mast labelled '60 m' / '60 מטר'. **@כשמונים / eighty:** a world map (ch05 kit: worldMap) fills: '≈ 80% of the land' / 'כ-80% מהיבשה'. **@שלושים / thirty-meter:** a grid inset: '30 m' / '30 מטר'.
- `d4` (hold 0.4 s) «בספר הקורס אינטרפרומטריה היא שיטה אחת. אלה שתיים: הפרש זמן מאותו מקום מודד תזוזה, והפרש מקום באותו זמן מודד גובה.»
  - EN: "The course book calls interferometry one method. It's two: a time difference from the same place measures motion; a place difference at the same time measures height."
  - The course-book note. **@בספר / book:** the book's line 'one method' / 'שיטה אחת' in the note. **@שתיים / two:** it splits into two cards: 'two' / 'שתיים'. **@תזוזה / motion:** card 1: 'time difference, same place: motion' / 'הפרש זמן, אותו מקום: תזוזה'. **@גובה / height:** card 2: 'place difference, same time: height' / 'הפרש מקום, אותו זמן: גובה'.

**E · Which wave to choose**

- `T4` (silent, 0.6 s). Cross-fade to the band strip (`bandStrip`), wavelength growing to the right (not mirrored).
- `e1` (hold 0.5 s) «איזה גל לבחור? כל תחום הוא פשרה. X, ‏3 ס״מ: פרטים קטנים. C, ‏5.5: סוס העבודה, Sentinel-1. L, ‏24: חודר ליער, NISAR. P, כ-70: כמה עץ יש ביער, Biomass.»
  - EN: "Which wave? Each band is a trade-off. X, three centimeters: fine detail. C, five and a half: the workhorse, Sentinel-1. L, twenty-four: into the forest, NISAR. P, about seventy: how much wood a forest holds, Biomass."
  - Four bands, each with a mission chip and a glyph. **@פשרה / trade-off:** label 'each band is a trade-off' / 'כל תחום הוא פשרה'. **@אקס / X:** 'X, 3 cm: fine detail' / 'X, 3 ס״מ: פרטים קטנים' (a city block). **@סי / C:** 'C, 5.5 cm: the workhorse, Sentinel-1' / 'C, 5.5 ס״מ: סוס העבודה, Sentinel-1'. **@אל / L:** 'L, 24 cm: into the forest, NISAR' / 'L, 24 ס״מ: חודר ליער, NISAR'. **@פי / P:** 'P, ≈ 70 cm: forest biomass, Biomass' / 'P, כ-70 ס״מ: כמה עץ ביער, Biomass'.

**F · Three things to take away; the next part**

- `T5` (silent, 0.6 s). Cross-fade to the takeaway card.
- `f1` «שלושה דברים לקחת מהנושא. אחד: הקיטוב מספר איך הגל התפזר, ותמונת SAR צבעונית היא צבע מדומה.»
  - EN: "Three things to take away. One: polarization tells how the wave scattered, and a color SAR image is false color."
  - Takeaways, in reading order. **@אחד / One:** item 1: the HH, HV, VV bars. **@הקיטוב / polarization:** a shaken rope. **@מדומה / false:** a false-colour tile.
- `f2` «שניים: הפאזה היא סרגל. כל פס הוא חצי אורך גל לאורך קו הראייה: 2.8 ס״מ ב-Sentinel-1.»
  - EN: "Two: phase is a ruler. Each fringe is half a wavelength along the line of sight: two point eight centimeters for Sentinel-1."
  - **@שניים / Two:** item 2: the phase dial on a ruler. **@סרגל / ruler:** a fringe band '2.8 cm' / '2.8 ס״מ'. **@שתיים / two:** 'Sentinel-1'.
- `f3` (hold 0.5 s) «שלושה: אינטרפרומטריה צריכה קוהרנטיות. שני זמנים מודדים תזוזה, ושני מקומות מודדים גובה.»
  - EN: "Three: interferometry needs coherence. Two times measure motion; two places measure height."
  - **@שלושה / Three:** item 3: 'coherence' / 'קוהרנטיות'. **@זמנים / times:** two clocks: motion. **@מקומות / places:** two antennas: height.
- `f4` (hold 1.6 s) «זה סוף הדרך, מזמן של הד לתמונה של העולם. בסיכום הפרק נעבור על כל השרשרת פעם אחת, ותתכננו משימת מכ״ם משלכם.»
  - EN: "That's the end of the road, from an echo's time to a picture of the world. In the chapter summary, we'll run the whole chain once, and plan a radar mission of your own."
  - Next-up card: 'Chapter summary' / 'סיכום הפרק'. **@סוף / end:** the six chain chips of the opening, all lit; a line from 'echo time' / 'זמן הד' to 'an image of the world' / 'תמונה של העולם'. **@בסיכום / summary:** the card 'Chapter summary' / 'סיכום הפרק'. **@משימת / mission:** a mission card with a satellite and a question mark: 'your radar mission' / 'משימת המכ״ם שלכם'.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

### `ch10_summary` · סיכום הפרק: מזמן של הד לתמונה של העולם

19 rows (15 narrated), 335 words of Hebrew `say` (1,874 characters without niqqud); about 3:22 in English and 2:54 in Hebrew. 22 vocalized words (19 forms). Poster: row `b3` at 0.9 (the chain of six topic icons joined by arrows (an echo with its stopwatch, a pulse train with a ghost, a chirp peak, a satellite building a long dashed antenna, a mountain leaning toward the radar, phase rings over a volcano) under the line "bring your own light").

Takes (the same in both languages): A: s1, a1, a2, a3; B: a4, a5, b1, b2; C: b3, b4, c1, c2; D: c3, c4, c5.

Outline in `data/00-meta.json`: The meta outline fits; the video adds the honest limits the summary page states (thousands of scatterers in a cell; water vapour and orbit errors add false fringes, so a good map needs many images), the chapter task and the bridge to chapter 11 (course-design.md: "ניווט לווייני ואיכון משדרים"). Suggested outline: "כל השרשרת פעם אחת: הד וזמן, פולסים ועמימות, chirp ואלומה, מבט לצד ודופלר, כללי הפענוח, והפאזה. רואים בלילה ודרך עננים כי מביאים את האור, וחדים כי הלוויין בונה אנטנה מהתנועה שלו. כל שלב פתר בעיה של השלב שלפניו."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame. Kicker: 'Chapter 10 · Summary' / 'פרק 10 · סיכום'.
- `s1` (hold 0.5 s) «סיכום פרק 10: איך רואים בלילה ודרך עננים? מביאים את האור איתנו.»
  - EN: "Chapter ten in short: how do you see at night, and through clouds? You bring your own light."
  - Title card: 'From an echo's time to an image of the world' / 'מזמן של הד לתמונה של העולם'. **@בלילה / night:** the night and the cloud deck of the opening behind the title; 'How do you see at night, and through clouds?' / 'איך רואים בלילה ודרך עננים?'. **@מביאים / own:** a radar satellite sends a C.a pulse through the cloud: 'bring your own light' / 'מביאים את האור איתנו'.

**A · The chain, topics 1 to 4**

- `a1` «בנושא הראשון בנינו את המכ״ם הפשוט ביותר: גל רדיו של סנטימטרים, שעובר דרך עננים ולא צריך שמש. זמן ההד נותן מרחק, 150 מטר לכל מיקרו-שנייה, והאלומה נותנת כיוון.»
  - EN: "Topic one built the simplest radar: a radio wave of centimeters that crosses clouds and needs no sun. The echo's time gives distance, a hundred fifty meters per microsecond, and the beam gives direction."
  - The chain strip of the opening (six chips) at the top; a work area under it. **@הראשון / one:** chip 1 lights; a dish sends a pulse and gets an echo. **@עננים / clouds:** a cloud glyph with a centimetre wave through it. **@מאה / hundred:** the chip '1 µs = 150 m' / 'מיקרו-שנייה = 150 מטר'. **@כיוון / direction:** a beam wedge: 'direction' / 'כיוון'.
- `a2` «בנושא השני ראינו מה עולה לשדר בפולסים: אזור עיוור קרוב, הדי ״רוח״ של מטרות רחוקות, והד שנחלש כמו R בחזקה רביעית.»
  - EN: "Topic two showed what transmitting in pulses costs: a blind zone up close, ghost echoes from far targets, and an echo that fades like R to the fourth."
  - **@השני / two:** chip 2 lights; a pulse train. **@עיוור / blind:** a C.d blind band near the dish. **@רוח / ghost:** a ghost blip on the clock dial. **@רביעית / fourth:** the chip 'R⁴'.
- `a3` «בנושא השלישי שאלנו כמה חדה התמונה. בטווח פתרנו ב-chirp ובקורלציה: הרזולוציה תלויה ברוחב הסרט, לא באורך הפולס. לרוחב האלומה זה לא עזר: מלוויין דרושה אנטנה של 15 ק״מ.»
  - EN: "Topic three asked how sharp the image is. In range, the chirp and correlation solved it: resolution depends on bandwidth, not on pulse length. Across the beam it didn't help: from orbit, the antenna would be fifteen kilometers long."
  - **@השלישי / three:** chip 3 lights; two echoes merging and separating. **@ובקורלציה / chirp:** a chirp squeezed into a peak. **@הסרט / bandwidth:** the chip 'c / 2B'. **@חמישה / fifteen:** the 15 km antenna bar beside a satellite, C.d.
- `a4` «בנושא הרביעי הלוויין בנה את האנטנה מהתנועה שלו. הוא מביט לצד, כדי שלכל מרחק תהיה נקודה אחת, ודופלר מסמן כל נקודה לאורך המסלול.»
  - EN: "In topic four, the satellite built that antenna from its own motion. It looks sideways, so each distance holds one point, and Doppler marks each point along the track."
  - **@הרביעי / four:** chip 4 lights; the satellite flies. **@מהתנועה / motion:** copies of the antenna along the track. **@לצד / sideways:** the side-looking cross-section: one point per range ring. **@ודופלר / Doppler:** the Doppler line '+, 0, −' pins a point on the track.
- `a5` (hold 0.4 s) «מאות הדים מצטרפים לאנטנה מדומה, והרזולוציה כחצי האנטנה האמיתית, בכל מרחק.»
  - EN: "Hundreds of echoes join into one simulated antenna, and the resolution is about half the real antenna, at any range."
  - **@מאות / Hundreds:** hundreds of pulse ticks fuse into one long dashed antenna. **@כחצי / half:** '≈ D / 2'. **@מרחק / range:** two ranges with the same resolution readout.

**B · Topics 5 and 6; how it connects; the honest limits**

- `T1` (silent, 0.6 s). The chain strip stays; the work area clears.
- `b1` «בנושא החמישי למדנו לקרוא את התמונה. הכול מסודר לפי מרחק, ולכן הרים נוטים אל הלוויין ומאחוריהם צל; מים שקטים שחורים, ערים בוהקות, ושדה אחיד מנומר.»
  - EN: "Topic five taught us to read the image. Everything is ordered by distance, so mountains lean toward the satellite with shadow behind them; calm water is black, cities shine, and even a uniform field is mottled."
  - **@החמישי / five:** chip 5 lights; the image strip of topic 5. **@מרחק / distance:** the rule card 'nearer appears first' / 'קרוב יותר מופיע קודם'. **@צל / shadow:** a leaning peak and its black shadow. **@שחורים / black:** a black lake and bright city blocks. **@מנומר / mottled:** a mottled field.
- `b2` (hold 0.4 s) «ובנושא השישי השתמשנו בשתי תכונות של ההד שזנחנו: הקיטוב, שמספר איך הגל התפזר, והפאזה, סרגל של חצי אורך גל שמודד מילימטרים.»
  - EN: "And topic six used two properties of the echo we had set aside: polarization, which tells how the wave scattered, and phase, a half-wavelength ruler that measures millimeters."
  - **@השישי / six:** chip 6 lights. **@הקיטוב / polarization:** a shaken rope with 'HH, HV, VV'. **@והפאזה / phase:** a phase dial on a ruler. **@מילימטרים / millimeters:** a fringe band '2.8 cm' / '2.8 ס״מ' and a ruler in millimetres.
- `b3` (hold 0.5 s) «כל שלב פתר בעיה של השלב שלפניו. לכן כדאי לזכור את השרשרת, לא רק את הנוסחאות: מי שזוכר למה SAR מביט לצד ולמה צריך דופלר, יבין גם למה הרים נוטים.»
  - EN: "Each step solved the problem of the one before. So remember the chain, not just the formulas: if you know why SAR looks sideways and needs Doppler, you'll also see why mountains lean."
  - The six chips, each with its icon (the stopwatch, the pulse train with a ghost, the chirp peak, the long dashed antenna, the leaning mountain, the fringe rings), are joined by drawn arrows; the line 'bring your own light' / 'מביאים את האור איתנו' stays above them (the poster frame). **@שלב / Each:** each link lights in turn: 'solves the problem of the step before' / 'פותר בעיה של השלב שלפניו'. **@השרשרת / chain:** the whole chain glows: 'remember the chain' / 'לזכור את השרשרת'; a formula card shrinks beside it. **@לצד / sideways:** the links from chip 4 ('looks sideways' / 'מביט לצד', 'Doppler' / 'דופלר') ... **@נוטים / lean:** ... to chip 5 ('mountains lean' / 'הרים נוטים') light together.
- `b4` (hold 0.5 s) «ובכנות, התמונה שבנינו פשוטה מהמציאות. בכל תא יש אלפי מפזרים, ובאינטרפרומטריה אמיתית אדי מים ושגיאות קטנות במיקום הלוויין מוסיפים פסים מדומים. לכן מפה טובה דורשת הרבה תמונות, לא שתיים.»
  - EN: "Honestly, our picture is simpler than reality. Every cell holds thousands of scatterers, and in real interferometry, water vapor and small errors in the satellite's position add false fringes. That's why a good map needs many images, not two."
  - An honest-limits card, C.muted frame. **@פשוטה / simpler:** label 'simpler than reality' / 'פשוט מהמציאות'. **@אלפי / thousands:** a cell with thousands of scatterer dots. **@אדי / vapor:** a fringe map with blotches: 'water vapour' / 'אדי מים' and 'orbit errors' / 'שגיאות במיקום הלוויין'. **@הרבה / many:** a stack of many images: 'many images, not two' / 'הרבה תמונות, לא שתיים'.

**C · Three things to take away; your task; the next chapter**

- `T2` (silent, 0.6 s). Cross-fade to the takeaway card.
- `c1` «שלושה דברים לקחת מהפרק. אחד: מכ״ם רואה בלילה ודרך עננים כי הוא מביא את האור שלו, בגלים של סנטימטרים.»
  - EN: "Three things to take away. One: radar sees at night and through clouds because it brings its own light, in waves of centimeters."
  - Takeaways, in reading order. **@אחד / One:** item 1: a Moon and a cloud. **@האור / own:** a pulse from the satellite: 'its own light' / 'אור משלו'.
- `c2` «שניים: הוא מודד זמן, לא תמונה. הזמן נותן טווח, ה-chirp מחדד אותו, והתנועה של הלוויין בונה אנטנה של קילומטרים.»
  - EN: "Two: it measures time, not a picture. Time gives range, the chirp sharpens it, and the satellite's motion builds an antenna kilometers long."
  - **@שניים / Two:** item 2: a stopwatch, a camera struck through. **@זמן / time:** 'time' / 'זמן' to 'range' / 'טווח'. **@מחדד / chirp:** a chirp peak. **@קילומטרים / kilometers:** the long dashed antenna, 'kilometers' / 'קילומטרים'.
- `c3` (hold 0.5 s) «שלושה: התמונה מסודרת לפי מרחק, ולכן קוראים אותה כמו המכ״ם: כמה רחוק, וכמה חזר. והפאזה שלה מודדת מילימטרים.»
  - EN: "Three: the image is ordered by distance, so read it the way the radar does: how far, and how much came back. And its phase measures millimeters."
  - **@שלושה / Three:** item 3: the image strip ordered by distance. **@רחוק / far:** 'how far' / 'כמה רחוק' and 'how much came back' / 'כמה חזר'. **@והפאזה / phase:** a phase dial and 'mm' / 'מ״מ'.
- `c4` (hold 0.5 s) «ועכשיו תורכם: תוכנית מכ״ם לרשות חירום, עם מפת הצפה בתוך יום ומעקב של שנים אחרי עיר חוף ששוקעת. בחרו תחום וקיטוב לכל מוצר.»
  - EN: "Now it's your turn: a radar plan for an emergency authority, with a flood map within a day and years of tracking a sinking coastal city. Choose a band and a polarization for each."
  - The chapter task card (`taskCard`), in reading order. **@תורכם / turn:** heading 'Your turn' / 'תורכם': 'a radar plan for an emergency authority' / 'תוכנית מכ״ם לרשות חירום'. **@הצפה / flood:** product 1: a flood tile, 'flood map within a day' / 'מפת הצפה בתוך יום'. **@ששוקעת / sinking:** product 2: a coastal city with a sinking arrow drawn as a line, 'years of tracking' / 'מעקב של שנים'. **@תחום / band:** two empty slots beside each product: 'band' / 'תחום' and 'polarization' / 'קיטוב'.
- `c5` (hold 1.6 s) «בפרק הבא: ניווט לווייני ואיכון משדרים. איך לוויין אומר לך איפה אתה, ואיך מגלים איפה מי שמשדר? כאן מדדנו זמן של הד, ושם הזמן מגיע מהלוויין.»
  - EN: "Next chapter: satellite navigation and locating transmitters. How does a satellite tell you where you are, and how do you find where a transmitter is? Here we timed an echo; there, the time comes from the satellite."
  - Next-up card: 'Chapter 11 · Satellite navigation and locating transmitters' / 'פרק 11 · ניווט לווייני ואיכון משדרים'. **@ניווט / navigation:** the card lands. **@איפה / where:** a receiver glyph with a 'where?' / 'איפה?' pin; a transmitter glyph with a question mark. **@מדדנו / timed:** the stopwatch of this chapter beside an echo. **@מהלוויין / satellite:** the stopwatch moves up to a satellite: 'the time comes from the satellite' / 'הזמן מגיע מהלוויין'.
- `END` (silent, 0.8 s). Hold the last frame (0.8 s), then fade.

## Pronunciation list for a test recording

Every vocalized word of the eight `say` texts is in the `MARKED` list of its module: 428 entries, 160 distinct forms. The table groups the forms by the word they are built on (a prefix such as ה, ב, ל, מ, ש or ו does not change the reading of the word). The niqqud keeps the caption's spelling: a vowel letter written in the caption (ו, י) stays in the pointed word, so that the cue search and the speech-to-text check, which drop the niqqud, still find the caption's word.

| Forms in `say` | Intended reading | Why it is pointed | Uses (first rows) |
|---|---|---|---|
| מַכָּם, הַמַּכָּם, בְּמַכָּם, לְמַכָּם, שֶׁהַמַּכָּם, לַמַּכָּם, מֵהַמַּכָּם | makam, ha-makam, be-makam, le-makam, she-ha-makam, la-makam, me-ha-makam | acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out | 42 times: `opening.s1`, `opening.b1`, `opening.b3`, `opening.c2` and 36 more rows |
| מֵהָאֲלוּמָּה, הָאֲלוּמָּה, אֲלוּמָּה, וְהָאֲלוּמָּה, בָּאֲלוּמָּה | me-ha-aluma, ha-aluma, aluma, ve-ha-aluma, ba-aluma | technical term: aluma (a beam); stress and vowels of a word the voice rarely meets | 27 times: `opening.c1`, `opening.d1`, `t1.c2`, `t1.c3` and 17 more rows |
| פּוּלְס, לְפּוּלְס, הַפּוּלְס, שֶׁהַפּוּלְס, מֵהַפּוּלְס, וְהַפּוּלְס | puls, le-puls, ha-puls, she-ha-puls, me-ha-puls, ve-ha-puls | loanword: puls (a pulse); unvocalized it can be read fuls or pals | 24 times: `t2.a1`, `t2.a2`, `t2.b2`, `t2.c1` and 12 more rows |
| חֶלְקֵי | chelkei | homograph: chelkei (divided by) vs chelki (partial) | 20 times: `t1.b1`, `t1.c3`, `t1.e2`, `t1.e3` and 15 more rows |
| אָר | ar | an English letter name inside an acronym read letter by letter (R): ar | 16 times: `t2.a2`, `t2.c3`, `t2.c4`, `t2.c5` and 8 more rows |
| וְסָאר, סָאר, בְּסָאר, הַסָּאר | ve-sar, sar, be-sar, ha-sar | acronym read as a word: sar (SAR, synthetic aperture radar) | 15 times: `opening.s1`, `t4.e3`, `opening.c4`, `opening.d1` and 11 more rows |
| בְּסֶנְטִינֶל, סֶנְטִינֶל, מִסֶּנְטִינֶל | be-sentinel, sentinel, mi-sentinel | foreign name: Sentinel | 14 times: `t2.a3`, `t3.b4`, `t3.c3`, `t4.c3` and 10 more rows |
| אֶל, בְּאֶל | el, be-el | homograph: el (to, toward; also the letter L, the band) vs al (do not) | 13 times: `opening.c5`, `t2.e3`, `t4.f4`, `t5.s1` and 9 more rows |
| קָצָר | katsar | homograph: katsar (short) vs ketser (a short circuit) | 12 times: `opening.b1`, `t1.s1`, `t2.s1`, `t2.a1` and 7 more rows |
| מִגּוֹבַהּ, בְּגוֹבַהּ, גּוֹבַהּ, בַּגּוֹבַהּ | mi-govah, be-govah, govah, ba-govah | homograph: govah (height, elevation) vs gaveha (tall, f.) / gavoha | 11 times: `opening.c3`, `t3.d2`, `t4.e1`, `t5.e2` and 5 more rows |
| וּפָאזָה, הַפָאזָה, וְהַפָאזָה | u-faza, ha-faza, ve-ha-faza | loanword: faza (phase), with f; unvocalized it can be read paza | 11 times: `opening.d2`, `t4.d2`, `t3.d1`, `t6.b1` and 6 more rows |
| פִּי, הַפִּי, בְּפִּי, לְפִּי, שֶׁהַפִּי | pi, ha-pi, be-pi, le-pi, she-ha-pi | an English letter name inside an acronym read letter by letter (P): pi; unvocalized also pi (mouth) or the multiplier pi (times) | 9 times: `t2.a2`, `t2.c5`, `t6.e1`, `t2.c3` and 2 more rows |
| עוֹלֶה | ole | gender homograph: ole (costs, rises; masculine) vs ola | 8 times: `opening.a1`, `opening.c2`, `t1.e4`, `t4.c1` and 4 more rows |
| מִפְתָּח, הַמִּפְתָּח, וְהַמִּפְתָּח | miftach, ha-miftach, ve-ha-miftach | technical term: miftach (aperture, the antenna's size); unvocalized it is read mafte'ach (a key) | 8 times: `t3.c5`, `t3.e4`, `t4.a2`, `t4.d2` and 3 more rows |
| אֵייץ׳, בְּאֵייץ׳ | eich, be-eich | an English letter name inside an acronym read letter by letter (H, horizontal polarization): eich | 8 times: `t6.a1`, `t6.a2`, `t6.a3` |
| וִי, וְוִי, בְּוִי | vi, ve-vi, be-vi | an English letter name inside an acronym read letter by letter (V, vertical polarization): vi; unvocalized also vav | 8 times: `t6.a1`, `t6.a2`, `t6.a3` |
| אֶף | ef | an English letter name inside an acronym read letter by letter (F): ef; unvocalized also af (nose, also) | 7 times: `t2.a2`, `t2.c3`, `t2.c4`, `t2.c5` and 1 more rows |
| סִינְתֶּטִי, וְסִינְתֶּטִי, הַסִּינְתֶּטִי | sinteti, ve-sinteti, ha-sinteti | loanword: sinteti (synthetic); pointed so the voice does not read sintati | 7 times: `t3.e4`, `t4.a2`, `t4.d2`, `t4.d3` and 2 more rows |
| הַהֶיסֵּט, בְּהֶיסֵּט, הֶיסֵּט, וְהַהֶיסֵּט | ha-heset, be-heset, heset, ve-ha-heset | technical term: heset (a shift, Doppler shift); the bare word can be read hisit (incited) | 7 times: `t4.c2`, `t4.c3`, `t4.c5`, `t4.c4` and 2 more rows |
| בְּצִ׳ירְפּ, וְצִ׳ירְפּ, צִ׳ירְפּ, הַצִּ׳ירְפּ | be-chirp, ve-chirp, chirp, ha-chirp | loanword: chirp (a pulse whose frequency rises along it) | 6 times: `t3.b1`, `t4.c4`, `summary.a3`, `t3.b5` and 2 more rows |
| דִּי | di | an English letter name inside an acronym read letter by letter (D): di; unvocalized also dai (enough) | 6 times: `t3.c1`, `t3.c5`, `t3.e3`, `t4.d1` and 1 more rows |
| דּוֹפְּלֶר, בְּדוֹפְּלֶר, וְדוֹפְּלֶר | dopler, be-dopler, ve-dopler | foreign name: Doppler | 6 times: `t3.e4`, `t4.c1`, `t5.a1`, `summary.b3` and 2 more rows |
| בְּמַעֲבָר, בַּמַּעֲבָר, מַעֲבָר, וּמַעֲבָר | be-ma'avar, ba-ma'avar, ma'avar, u-ma'avar | homograph: ma'avar (a pass) vs me'avar / ma'abar | 6 times: `t4.e2`, `t5.b3`, `t6.c4` |
| בְּחֶזְקָה | be-chezka | homograph: chezka (a power, an exponent) vs chazaka (possession, presumption) | 5 times: `opening.c2`, `t2.d1`, `t2.d3`, `t2.f3` and 1 more rows |
| נִרְאֶה, וְנִרְאֶה | nir'e, ve-nir'e | homograph: nir'e (visible, looks) vs nir'a (seemed) / nir'e (we shall see) | 5 times: `t1.a3`, `t4.e2`, `t6.b3`, `t6.b4` and 1 more rows |
| פּוּלְסִים, הַפּוּלְסִים | pulsim, ha-pulsim | loanword plural: pulsim (pulses) | 5 times: `t2.a1`, `t2.f1`, `t4.d1`, `t2.a2` and 1 more rows |
| בְּסֵפֶר | be-sefer | homograph: sefer (a book) vs sapar (a barber) / safar (counted) | 5 times: `t2.b4`, `t2.e4`, `t3.c5`, `t4.c5` and 1 more rows |
| לַמְדָה | lamda | the Greek letter lambda (wavelength): lamda | 5 times: `t3.c1`, `t3.c5`, `t3.e3`, `t4.d1` and 1 more rows |
| בְּסִי, סִי | be-si, si | an English letter name inside an acronym read letter by letter (C, the band): si; unvocalized also si (a peak, a record) | 5 times: `t5.e4`, `t6.b3`, `t6.c2`, `t6.b2` and 1 more rows |
| הֲטָלָה, בַּהֲטָלָה, וַהֲטָלָה | hatala, ba-hatala, va-hatala | technical term: hatala (layover); the bare word can be read hatla | 4 times: `opening.d1`, `t5.d1`, `t5.d2`, `t5.d3` |
| מֶשֶׁךְ | meshech | homograph: meshech (the duration of) vs moshech (pulls) / mashach | 4 times: `t2.b1`, `t2.b2`, `t3.a3`, `t3.b3` |
| שָׁם, וְשָׁם | sham, ve-sham | homograph: sham (there) vs shem (a name) | 3 times: `opening.c1`, `t1.a4`, `summary.c5` |
| בְּפּוּלְסִים | be-pulsim | loanword (pulses) | 3 times: `opening.c2`, `t1.e4`, `summary.a2` |
| בְּעֵרֶךְ | be-erech | homograph: erech (a value) vs arach (arranged) | 3 times: `t1.c3`, `t3.c1`, `t5.e2` |
| הַמַּקְלֵט, בַּמַּקְלֵט | ha-maklet, ba-maklet | homograph: maklet (a receiver) vs miklat (a shelter) | 3 times: `t2.b1`, `t5.b2`, `t3.b2` |
| הַהֶסְפֵּק, לַהֶסְפֵּק, הֶסְפֵּק | ha-hespek, la-hespek, hespek | homograph: hespek (power, output) vs hispik (managed, was enough) | 3 times: `t2.d3`, `t2.d5` |
| שַׁחַם, וְהַשַּׁחַם, הַשַּׁחַם | shacham, ve-ha-shacham, ha-shacham | acronym read as a word: shacham (radar cross-section, RCS); the bare letters can be spelled out | 3 times: `t2.e1`, `t2.e2`, `t2.e4` |
| מְדוּמֶּה | medume | homograph: medume (simulated) vs medame (mimics) | 3 times: `t4.a2`, `t6.a4`, `t6.f1` |
| הָעִקְבָה, מֵהָעִקְבָה, לָעִקְבָה | ha-ikva, me-ha-ikva, la-ikva | technical term: ikva (the ground track); the bare word can be read akeva | 3 times: `t4.b1`, `t4.b3`, `t4.e2` |
| יוֹרֵד | yored | homograph: yored (descending) vs yarad (went down) | 3 times: `t4.c1`, `t4.e2`, `t6.c4` |
| נִרְאֵית | nir'et | homograph: nir'et (looks, f.) vs nir'it | 3 times: `t4.f4`, `t5.a1`, `t5.e3` |
| פַּס | pas | homograph: pas (a stripe, a fringe) vs pes / pas (passed) | 3 times: `t6.c1`, `t6.d2`, `t6.f2` |
| אוּנָּה, מֵהָאוּנָּה | una, me-ha-una | technical term: una (a lobe); the bare word can be read ona (a season) | 2 times: `t1.c2`, `t1.c6` |
| צַלַּחַת | tsalachat | homograph: tsalachat (a dish) vs tsalachta (you succeeded, in some forms) | 2 times: `t1.c4`, `t1.c5` |
| וּמִסְפַּר, מִסְפַּר | u-mispar, mispar | homograph: mispar (the number of, construct) vs mesaper (tells) | 2 times: `t2.a2`, `t5.f2` |
| טִי | ti | an English letter name inside an acronym read letter by letter (T): ti | 2 times: `t2.b4`, `t6.d3` |
| בִּי | bi | an English letter name inside an acronym read letter by letter (B): bi; unvocalized also bi (in me) | 2 times: `t3.b3` |
| הָאַזִּימוּט, בָּאַזִּימוּט | ha-azimut, ba-azimut | technical term: azimut (azimuth: the direction across the beam, along the track for SAR) | 2 times: `t3.c2`, `t3.e3` |
| נִיסָאר | nisar | foreign name: NISAR | 2 times: `t3.d4`, `t6.e1` |
| בַּיוֹמָאס | bayomas | foreign name: Biomass (the ESA satellite) | 2 times: `t3.d4`, `t6.e1` |
| הַתֶּדֶר, תֶּדֶר | ha-teder, teder | homograph: teder (a frequency) vs tadir (frequent) | 2 times: `t4.c1`, `t4.c3` |
| הֶרְץ | herts | loanword unit: herts (hertz) | 2 times: `t4.c3` |
| הַמְּעַבֵּד | ha-me'abed | homograph: me'abed (a processor) vs ma'bada (a lab) | 2 times: `t4.d2`, `t6.b1` |
| מְדוּמָּה | meduma | homograph: meduma (simulated, f.) vs medama (mimics, f.) | 2 times: `t4.f3`, `summary.a5` |
| הַחְזָרָה | hachzara | homograph: hachzara (a return, a bounce) vs hechzira (she returned) | 2 times: `t5.e5`, `t6.a3` |
| כִּשְׁנֵי | ki-shnei | homograph: shnei (two of, construct) vs shani / shni | 1 times: `opening.b2` |
| נָע | na | homograph: na (moves) vs no'a / ne'a | 1 times: `t1.a1` |
| מַכָּמִים | makamim | acronym read as a word: makam (radar); the bare letters with gershayim can be spelled out; plural | 1 times: `t1.a4` |
| צִלְצֵל | tsiltsel | homograph: tsiltsel (rang) vs tsiltsal (a bell, a cymbal) | 1 times: `t1.a6` |
| הָרַיְין | ha-rayn | foreign name: the Rhine | 1 times: `t1.a6` |
| הַצִּידָּה | ha-tsida | homograph: ha-tsida (to the side) vs ha-tseida (the provisions) | 1 times: `t1.b5` |
| אוּנּוֹת | unot | technical term: unot (lobes); the bare word can be read onot (seasons) | 1 times: `t1.c2` |
| בְּרַדְיָאנִים | be-radyanim | loanword (radians) | 1 times: `t1.c3` |
| רַדְיָאן | radyan | loanword (radian) | 1 times: `t1.c3` |
| מִמַּעֲלָה | mi-ma'ala | homograph: mi-ma'ala (than a degree) vs mi-ma'al (from above) | 1 times: `t1.c4` |
| בְּאוּנַּת | be-unat | technical term: unat (the lobe of), construct; the bare word can be read be-onat | 1 times: `t1.c6` |
| מְסוֹבְבִים | mesovevim | homograph: mesovevim (turn, rotate) vs musavim | 1 times: `t1.d1` |
| מְסוֹבֵב | mesovev | homograph: mesovev (turns) vs musav (turned) | 1 times: `t1.d2` |
| וּמְמַפֶּה | u-memape | verb: u-memape (and maps); the bare word can be read u-mi-mapa (and from a map) | 1 times: `t1.d2` |
| מַעֲלָה | ma'ala | homograph: ma'ala (a degree) vs ma'ale (raises) / mal'e | 1 times: `t1.d3` |
| אַי | ai | an English letter name inside an acronym read letter by letter (I): ai; unvocalized also i (an island) | 1 times: `t2.a2` |
| שֶׁבַח | shevach | homograph: shevach (gain, praise) vs shibach (praised) | 1 times: `t2.d3` |
| פַּאי | pai | loanword: pai (the number pi); unvocalized it can be read fai | 1 times: `t2.d3` |
| וָואט | vat | loanword: vat (a watt) | 1 times: `t2.d4` |
| הַמַּכָּמִי | ha-makami | adjective from the acronym makam (radar) | 1 times: `t2.e1` |
| מַטִּים | matim | homograph: matim (tilt) vs metim (the dead) | 1 times: `t2.e2` |
| מִשְׁטָחִים | mishtachim | homograph: mishtachim (surfaces) vs meshatchim (flatten) | 1 times: `t2.e3` |
| קֶרֶן | keren | homograph: keren (a ray, a beam) vs karan (shone) / keren (a fund, a horn) | 1 times: `t2.e3` |
| נִרְאוֹת | nir'ot | homograph: nir'ot (look, appear) vs nir'ut (visibility) | 1 times: `t3.a1` |
| עוֹלָה | ola | homograph: ola (rises) vs ala (cost) / ole | 1 times: `t3.b1` |
| הַתְּדָרִים | ha-tdarim | technical term: tdarim (frequencies); pointed so the voice does not read tidrim or tadirim | 1 times: `t3.b3` |
| מֵגָה-הֶרְץ | mega-herts | loanword unit: mega-herts (megahertz) | 1 times: `t3.b4` |
| מֵצֵר | metser | homograph: metser (narrows) vs metsar (a strait) / meitsar (distress) | 1 times: `t3.d2` |
| מְדַמָּה | medama | homograph: medama (mimics, f.: the antenna) vs dima (imagined) | 1 times: `t3.e4` |
| בְּגוּדְיִיר | be-gudyir | foreign name: Goodyear | 1 times: `t4.a1` |
| סִי-סָאט | si-sat | foreign name: Seasat | 1 times: `t4.a3` |
| מַרְאָה | mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, looks) | 1 times: `t5.e2` |
| בְּפָאזוֹת | be-fazot | loanword plural: fazot (phases), with f | 1 times: `t5.f1` |
| אִינְסָאר | insar | acronym read as a word: insar (InSAR, interferometric SAR) | 1 times: `t6.c1` |
| בְּלַנְדֶרְס | be-landers | foreign name: Landers (California) | 1 times: `t6.c3` |
| נֵייצֶ׳ר | neicher | foreign name: the journal Nature | 1 times: `t6.c3` |
| אֶנְדֶבֶר | endever | foreign name: Endeavour (the space shuttle) | 1 times: `t6.d3` |
| אֶס | es | an English letter name inside an acronym read letter by letter (S): es | 1 times: `t6.d3` |
| אֶם | em | an English letter name inside an acronym read letter by letter (M): em; unvocalized also im (if) or em (a mother) | 1 times: `t6.d3` |
| מְדוּמִּים | medumim | homograph: medumim (false, simulated, pl.) vs medamim (mimic) | 1 times: `summary.b4` |

### Test text (23 sentences in one paragraph, 564 words, about 4.4 minutes; every one of the 160 forms, each exactly as it is pointed in `say`)

Record it once with the chosen Hebrew voice before the takes, and listen for the readings in the table. The sentences reuse the chapter's own lines where they could, packed so that every form appears; a few are list-like on purpose (the letter names of the channels and acronyms).

> מַכָּם וְסָאר: סָאר הוא מַכָּם מִפְתָּח סִינְתֶּטִי, וְסִינְתֶּטִי אומר שהאורך מְדוּמֶּה; אנטנה קצרה מְדַמָּה אנטנה מְדוּמָּה ארוכה, בלי פסים מְדוּמִּים. הַסָּאר האזרחי הראשון היה סִי-סָאט. בְּסָאר של היום טסים נִיסָאר, בַּיוֹמָאס וגם סֶנְטִינֶל אחת; בְּסֶנְטִינֶל אחת הַמִּפְתָּח הַסִּינְתֶּטִי מתארך עם הטווח, וְהַמִּפְתָּח האמיתי קצר. מִסֶּנְטִינֶל אחת מודדים אִינְסָאר. נתחיל בְּמַכָּם הפשוט: הקו שֶׁהַמַּכָּם מודד הוא טווח, לְמַכָּם מזג האוויר יש צַלַּחַת, מַכָּמִים של לוויינים משדרים בגלים של סנטימטרים, ושטח החתך הַמַּכָּמִי נקרא שַׁחַם. הַמַּכָּם שולח פּוּלְס קָצָר, וְהַפּוּלְס חוזר לַמַּכָּם; מֵהַמַּכָּם יוצאים פּוּלְסִים, וכל הד נמדד מֵהַפּוּלְס שלו. הזמן בין פּוּלְס לְפּוּלְס נקרא פִּי אָר אַי, וּמִסְפַּר הַפּוּלְסִים בשנייה נקרא פִּי אָר אֶף. ככל שֶׁהַפִּי אָר אֶף גבוה יותר, הטווח החד-משמעי קָצָר יותר: בְּפִּי אָר אֶף של אלף הוא מאה וחמישים קילומטר, ומי שיורד לְפִּי אָר אֶף נמוך רואה רחוק, כי הטווח הוא מהירות האור חֶלְקֵי פעמיים הַפִּי אָר אֶף. בזמן השידור הַמַּקְלֵט סגור עד שֶׁהַפּוּלְס נגמר, והטווח העיוור הוא מהירות האור כפול מֶשֶׁךְ הַפּוּלְס, חֶלְקֵי שתיים; בַּמַּקְלֵט עושים להד קורלציה עם צִ׳ירְפּ. בְּצִ׳ירְפּ התדירות עוֹלָה בקצב קבוע, וְצִ׳ירְפּ ארוך לא חד יותר: הַצִּ׳ירְפּ מחדד את הטווח לפי רוחב הסרט, בִּי, טווח הַתְּדָרִים שנסרק, עד מאה מֵגָה-הֶרְץ. הַהֶסְפֵּק שחוזר שווה לַהֶסְפֵּק המשודר כפול שֶׁבַח האנטנה, חֶלְקֵי ארבע פַּאי בריבוע כפול אָר בְּחֶזְקָה רביעית; אפשר להגביר הֶסְפֵּק, ועדיין חוזרת פחות ממיליארדית וָואט. רוחב הָאֲלוּמָּה הוא בְּעֵרֶךְ לַמְדָה חֶלְקֵי דִּי, בְּרַדְיָאנִים. רַדְיָאן אחד הוא כחמישים ושבע מעלות, ואלומה של מַעֲלָה היא אֲלוּמָּה צרה; זו של מכ״ם מזג האוויר קצת פחות מִמַּעֲלָה. נקודה נשארת בָּאֲלוּמָּה כל עוד הלוויין עובר, וְהָאֲלוּמָּה מתרחבת עם הטווח; כל הד נחשב כאילו בא מֵהָאֲלוּמָּה הראשית, מֵהָאוּנָּה הראשית, ולא בְּאוּנַּת צד: אוּנָּה אחת ראשית, ושתי אוּנּוֹת צד. מַכָּם של שדה תעופה מְסוֹבֵב את האנטנה וּמְמַפֶּה עד מאה ועשרה קילומטר; אנחנו מְסוֹבְבִים את האלומה, אבל כיוון לא מֵצֵר אותה; בָּאַזִּימוּט רוחב הכתם הוא רזולוציית הָאַזִּימוּט. בְּמַעֲבָר עוֹלֶה, צפונה, הרצועה ממזרח לָעִקְבָה; בְּמַעֲבָר יוֹרֵד, דרומה, ממערב; מַעֲבָר אחד וּמַעֲבָר שני, וצלע שבצל בַּמַּעֲבָר השני מוארת. טווח הקרקע נמדד מֵהָעִקְבָה, ויש נקודה אחת מכל צד של הָעִקְבָה. אפקט דּוֹפְּלֶר: ההד מוסט בְּדוֹפְּלֶר, וְדוֹפְּלֶר מסמן כל נקודה. הַתֶּדֶר של ההד משתנה בכמה מאות הֶרְץ, מתוך תֶּדֶר של מיליארדים; כל נקודה חתומה בְּהֶיסֵּט משלה, וְהַהֶיסֵּט מסמן את מקומה. הַהֶיסֵּט אינו כבידה: הַמְּעַבֵּד מתקן לכל הד הֶיסֵּט וּפָאזָה. הַפָאזָה היא סרגל, וְהַפָאזָה של תמונה אחת אקראית, כי ההדים מגיעים בְּפָאזוֹת שונות. כל פַּס הוא חצי אורך גל: שתיים נקודה שמונה סנטימטרים בְּסִי, שתים עשרה בְּאֶל; תחום סִי הוא סוס העבודה. הערוצים: אֵייץ׳ אֵייץ׳, אֵייץ׳ וִי, וִי אֵייץ׳ וְוִי וִי. קרקע חשופה חזקה בְּוִי וִי, וקיר וקרקע יוצרים הַחְזָרָה כפולה, חזקה בְּאֵייץ׳ אֵייץ׳. המעבורת אֶנְדֶבֶר טסה במשימת אֶס אָר טִי אֶם ומיפתה גּוֹבַהּ: ההפרש במרחק תלוי בַּגּוֹבַהּ, ורוח יוצרת גלים בְּגוֹבַהּ סנטימטר; וכדי לצלם מטר מִגּוֹבַהּ של מאות קילומטרים צריך אנטנה ארוכה. מפה של רעידת האדמה בְּלַנְדֶרְס הופיעה על שער נֵייצֶ׳ר, מהנדס בְּגוּדְיִיר הציע אנטנה שזזה, ועל הָרַיְין צִלְצֵל פעמון כשדוברה חלפה. מים שקטים הם מַרְאָה, והתמונה נִרְאֵית שחורה שם; שתי נקודות עדיין נִרְאוֹת שתיים, סיבוב שלם נִרְאֶה כמו אפס, וכתם נפט מרסן את הגלים וְנִרְאֶה כהה. מחזיר פינתי, שלושה מִשְׁטָחִים ניצבים, מחזיר כל קֶרֶן אֶל המקור; ואם מַטִּים לוח שטוח, וְהַשַּׁחַם שלו צונח: הַשַּׁחַם תלוי בעיקר בצורה ובכיוון. הקול נָע הלוך וחזור, וגל רדיו עובר בענן כאילו לא היה שָׁם, וְשָׁם, מעל, כִּשְׁנֵי שלישים מכדור הארץ מכוסים בעננים; לוויין שמביט הַצִּידָּה רואה בכל זאת. בְּסֵפֶר הקורס כתוב אחרת; הגרעיניות קטנה לפי השורש של מִסְפַּר המבטים; בניינים תמיד בַּהֲטָלָה, וזו הֲטָלָה: בזווית קטנה יש קיצור וַהֲטָלָה. ולמה מַכָּם משדר בְּפּוּלְסִים?

### Words left without niqqud on purpose

- **טווח**: tvach (range): the only reading in this context; it appears in almost every row.
- **עיוור, עיוורים**: iver, ivrim (blind): the only reading.
- **קיטוב**: kituv (polarization): the only reading.
- **אנטנה, לוויין, לוויינים**: common words the voice reads correctly.
- **רוח, רוחות**: ruach, ruchot: a radar ghost (in the caption in quotation marks) and the wind (t5 e2) are read the same; the quotation marks of the caption are left out of `say`.
- **קווי (in קווי גובה)**: kavei, the construct before גובה: pointing it as קַוֵּי breaks the plene spelling of the caption, so it is left bare.
- **אקס**: the letter X written out as a word; no other reading.
- **פסים**: pasim (fringes, stripes): the plural has no competing reading in context; the singular פַּס is pointed.
- **מעלות**: ma'alot (degrees): always after a number; the singular מַעֲלָה is pointed (ma'ala against ma'ale).

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in all eight modules: nothing is recorded yet. After the first recording, these are the differences to expect and accept as the same word (they are spellings, not misreadings):

- `מַכָּם and its forms`: מכ"ם, מכם, radar.
- `סָאר, אִינְסָאר, נִיסָאר`: SAR, InSAR, NISAR (in Latin letters).
- `פִּי אָר אֶף, פִּי אָר אַי, אֶס אָר טִי אֶם`: PRF, PRI, SRTM, or the letters with dots.
- `אֵייץ׳ אֵייץ׳, וִי וִי ...`: HH, HV, VH, VV.
- `שַׁחַם`: שח"ם, שחם, RCS.
- `סֶנְטִינֶל אחת`: Sentinel-1, Sentinel 1, סנטינל 1.
- `צִ׳ירְפּ`: צ'ירפ, chirp.
- `לַמְדָה, פַּאי, דִּי, בִּי, טִי, אָר`: λ, π, D, B, T, R, or למבדה.
- `סִי, אֶל, פִּי (the bands) and אקס`: C, L, P, X.
- `נֵייצֶ׳ר, בְּגוּדְיִיר, אֶנְדֶבֶר, בְּלַנְדֶרְס, סִי-סָאט, בַּיוֹמָאס`: Nature, Goodyear, Endeavour, Landers, Seasat, Biomass.
- `numbers said in words`: digits (340, 1904, 5.7, 10⁻¹¹ and so on).
- `מֵגָה-הֶרְץ, הֶרְץ, וָואט`: MHz, Hz, W, or מגהרץ.

## Doubts and choices for the user

- **How the acronyms are read.** The `say` texts read מכ״ם as one word, מַכָּם (makam), in all its forms; SAR as סָאר
  and InSAR as אִינְסָאר; שח״מ (the radar cross-section) as שַׁחַם; PRF, PRI and SRTM letter by letter (פִּי אָר אֶף);
  Sentinel-1 as סֶנְטִינֶל אחת. If the course says "SAR" letter by letter (אֶס אֵיי אָר) in class, the `say` texts and
  `MARKED` change in about 15 places; the test text will show how the voice handles both.
- **The course-book differences are said aloud.** Five rows tell the viewer what the course book says and what the
  chapter says instead (t2 b4 the blind range is c·τ/2, not T/2; t2 e4 size matters only for the same shape and
  orientation; t3 c5 the names מפתח and רוחב אלומה; t4 c5 the Doppler shift is geometry, not gravity and not the
  43 m; t6 d4 interferometry is two methods). They follow the chapter's own notes. If the user prefers the videos not to
  name the book, each can become a plain statement of the right form, about 10 words shorter.
- **The 1904 history** is told in t1 (a6, "a few hundred metres", as IEEE says, without the inventor's name, as the
  page does) and not in the opening, which keeps to the flood story of the opening page.
- **Left to the page** (each is in the docs module's FACTS notes): TerraSAR-X and TanDEM-X, the ICEYE and Capella
  constellations, the Rayleigh roughness numbers, the flooded forest of topic 6, the deeper PRF timing of topic 4, the
  2,000 m mountain variant of topic 5, and the European ground motion service. Adding any of them would push a topic
  video past 4:45.
- **The meta lengths.** `data/00-meta.json` gives topic 4 "minutes": 6, over the 5:00 rule; the video is 4:24 / 4:44.
  The opening's meta outline says "from 700 km" where the opening page says "from hundreds of kilometers"; the video
  follows the page.
- **Takes under 60 s** (see "At a glance"): kept short so that each take is one section of the video; they can be
  merged.
- **Nothing drawn and nothing recorded.** The pictures here are a plan for `ch10_kit.js` and the eight scene files;
  `make_doc.py` was not run (it needs the drawn page).

## English version

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English length | Hebrew length |
|---|---|---|---|
| `ch10_opening` | 367 | 2:48 | 2:24 |
| `ch10_t1` | 620 | 4:40 | 4:20 |
| `ch10_t2` | 625 | 4:43 | 4:32 |
| `ch10_t3` | 604 | 4:32 | 4:16 |
| `ch10_t4` | 629 | 4:44 | 4:24 |
| `ch10_t5` | 630 | 4:44 | 4:20 |
| `ch10_t6` | 608 | 4:34 | 4:21 |
| `ch10_summary` | 448 | 3:22 | 2:54 |

The English versions run 4 to 16 % longer than the Hebrew ones: English needs more words for the same line ("a hundred fifty meters" against מאה וחמישים מטר), and every English version is still under 4:45. The English narration follows American spelling (meter, color, plowed); the shuttle keeps its own name, Endeavour.

### Titles and fixed phrases

| Where | English (in code) | Hebrew (DICT) |
|---|---|---|
| Kicker of the opening | 'Chapter 10 · Radar and SAR' | 'פרק 10 · מכ״ם ו-SAR' |
| Kicker of a topic video | 'Chapter 10 · Topic N · Summary' | 'פרק 10 · נושא N · סיכום' |
| Kicker of the summary | 'Chapter 10 · Summary' | 'פרק 10 · סיכום' |
| t1 title | 'The radar principle' | 'עקרון המכ״ם' |
| t2 title | 'Pulses, ambiguity and the radar equation' | 'פולסים, עמימות ומשוואת המכ״ם' |
| t3 title | 'Resolution' | 'רזולוציה' |
| t4 title | 'Synthetic aperture radar' | 'מכ״ם מפתח סינתטי' |
| t5 title | 'Reading a SAR image' | 'פענוח תמונת SAR' |
| t6 title | 'Polarization and interferometry' | 'קיטוב ואינטרפרומטריה' |
| summary title | 'From an echo's time to an image of the world' | 'מזמן של הד לתמונה של העולם' |
| takeaways heading | 'Three things to take away' | 'שלושה דברים לקחת' |
| next-up kicker | 'Next' | 'בהמשך' |
| the course-book note | 'The course book' | 'בספר הקורס' |
| tags | 'illustration', 'not to scale', 'heights exaggerated' | core.js `DICT` |

The narration opens every topic video with "Topic N in short:" / "סיכום קצר של הנושא ה...", closes its takeaways with
"Next topic:" / "בנושא הבא:", and the summary with "Next chapter:" / "בפרק הבא:".

### Key terms, as the narration says them

| English | Hebrew (caption and screen) | First row |
|---|---|---|
| radar; active sensor | מכ״ם; חיישן אקטיבי | opening s1, t1 a2 |
| echo; range; echo time | הד; טווח; זמן ההד | t1 a1, b1 |
| beam; beamwidth; main lobe; sidelobe | אלומה; רוחב אלומה; אונה ראשית; אונת צד | t1 c2, c3 |
| aperture (the antenna's size D) | מפתח | t3 c5 |
| pulse; PRI; PRF | פולס; PRI; PRF | t2 a1, a2 |
| blind range; range ambiguity; unambiguous range; ghost | טווח עיוור; עמימות טווח; טווח חד-משמעי; ״רוח״ | t2 b1, c1, c2, c3 |
| radar equation; transmitted power; gain | משוואת המכ״ם; הספק משודר; שבח | t2 d3 |
| radar cross-section, RCS; corner reflector | שטח חתך מכ״מי, שח״מ; מחזיר פינתי | t2 e1, e3 |
| range resolution; azimuth resolution; footprint | רזולוציית טווח; רזולוציית אזימוט; כתם | t3 a3, c2 |
| chirp; correlation; bandwidth | chirp; קורלציה; רוחב סרט | t3 b1, b2, b3 |
| phased array | מערך מופע | t3 d1 |
| synthetic aperture radar, SAR | מכ״ם מפתח סינתטי, SAR | t4 a2 |
| ground track; slant range; ground range; look angle; incidence angle | עקבה; טווח משופע; טווח קרקע; זווית מבט; זווית פגיעה | t4 b1, b3 |
| Doppler effect; Doppler shift | אפקט דופלר; היסט | t4 c1, c2 |
| ascending pass; descending pass | מעבר עולה; מעבר יורד | t4 e2 |
| radar shadow; foreshortening; layover | צל מכ״ם; קיצור חזיתי; הטלה | t5 b1, c1, d1 |
| backscatter; volume scattering; double bounce | פיזור לאחור; פיזור בנפח; החזרה כפולה | t5 e1, e4, e5 |
| speckle; looks | גרעיניות; מבטים | t5 f1, f2 |
| polarization; HH, HV, VH, VV; false color | קיטוב; HH, HV, VH, VV; צבע מדומה | t6 a1, a2, a4 |
| phase; fringe; line of sight | פאזה; פס; קו הראייה | t6 b1, b3, c1 |
| interferometry, InSAR; coherence | אינטרפרומטריה, InSAR; קוהרנטיות | t6 c1, c5 |
| elevation map; height contours | מפת גובה; קווי גובה | t6 d1 |

### Rows where the English needed a different emphasis

- t1 a6: the year is said "nineteen-oh-four", the way an English speaker says it; the caption shows 1904.
- t1 b1, t3 a3, t2 b1: the formulas are said in words ("the speed of light times the echo time, divided by two"), as
  the Hebrew `say` does; the symbols appear only on screen.
- t3 c5 and t4 a2: "aperture" is the ordinary English word for the antenna's size, so the name note is short in
  English ("The course book gives that name to the angle lambda over D; here, that angle is the beamwidth").
- t4 c5: "The course book blames constant gravity, or the satellite moving while the pulse is out": the English names
  both of the book's explanations in one line, as the Hebrew does.
- t6 a2: "Two letters name a channel, transmit then receive": the channel names are said as letters in both languages.
- Hyphenated English words are cue words as a whole ("twenty-four-centimeter", "twelve-meter", "Venice's",
  "Sentinel-1's"), because the cue search splits the English text at spaces only.

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

Expect digits for numbers said in words ("340", "1904", "5.7"), "Sentinel 1" for "Sentinel-1", "In SAR" or "insar"
for "InSAR", "H H" for "HH", "Sea Sat" for "Seasat", "Endeavor" for "Endeavour", and "P.R.F." for "PRF". None of these
is a misreading.

### Doubts for the English

- No English voice is chosen for chapter 10 (`VOICE` says "TBD (recorded later)"); chapter 5 used the Microsoft neural
  voice en-US-AndrewNeural.
- The English runs longer than the Hebrew by 12 to 28 s per video; the longest, t4 and t5, are 4:44, a second under
  the 4:45 aim for topic videos. A slower voice would push them toward 5:00; any trimming should start with the
  takeaway rows.

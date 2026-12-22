# Chapter 8 videos: storyboard for the producer

Chapter: `courses/apollo/chapters/08-optics-and-eo-imaging` (אופטיקה וחישה אלקטרו-אופטית). Seven videos, each in two
versions on the same pictures: English narration and Hebrew narration (the voices are not set in the scripts: `VOICE`
is "TBD (recorded later)" in both languages). Captions are Hebrew in both versions; the words on screen follow the
version's language. Written 2026-12-22. Nothing is drawn or recorded yet: this file, the script modules and the docs
modules are the whole of the work so far, and no paid tool was used.

Where things are:

| Video (name in videos.json) | Script module | Facts and scenes | Estimate timelines |
|---|---|---|---|
| `ch08_opening` | `tools/video/ch08_opening_script.py` | `tools/video/docs/ch08_opening.py` | `videos/opening/timeline.en.json`, `videos/opening/timeline.he.json` |
| `ch08_t1` | `tools/video/ch08_t1_script.py` | `tools/video/docs/ch08_t1.py` | `videos/t1/timeline.en.json`, `videos/t1/timeline.he.json` |
| `ch08_t2` | `tools/video/ch08_t2_script.py` | `tools/video/docs/ch08_t2.py` | `videos/t2/timeline.en.json`, `videos/t2/timeline.he.json` |
| `ch08_t3` | `tools/video/ch08_t3_script.py` | `tools/video/docs/ch08_t3.py` | `videos/t3/timeline.en.json`, `videos/t3/timeline.he.json` |
| `ch08_t4` | `tools/video/ch08_t4_script.py` | `tools/video/docs/ch08_t4.py` | `videos/t4/timeline.en.json`, `videos/t4/timeline.he.json` |
| `ch08_t5` | `tools/video/ch08_t5_script.py` | `tools/video/docs/ch08_t5.py` | `videos/t5/timeline.en.json`, `videos/t5/timeline.he.json` |
| `ch08_summary` | `tools/video/ch08_summary_script.py` | `tools/video/docs/ch08_summary.py` | `videos/summary/timeline.en.json`, `videos/summary/timeline.he.json` |

The script modules are the single source of truth for the words in both languages, the row ids, the cue words and the
takes. This file says what is on screen in each row. The docs modules hold the fact log of each video (every number with
its place in the chapter or its computation) and `POSTER_ROW`, the row and fraction intended for the poster;
`videos.json` still points every chapter 8 poster at `s1`/0.9 and should be updated when the video is drawn (the rows are
in the table below). The chapter's own fact log is `plan/01-sources.md` (ids f1 to f56); the docs modules cite it as
"fact log f..". The pages `tools/video/ch08_<id>.html`, the scene files `ch08_<id>.js` and the kit `ch08_kit.js` do not exist
yet; `make_doc.py` needs the page, so the `<id>.script.md` documents are written when the video is drawn.

## At a glance

| Video | Rows (narrated) | Hebrew `say` words | `say` characters (without niqqud / with) | Estimated length, English / Hebrew | Takes in English (s) | Takes in Hebrew (s) | Poster row |
|---|---|---|---|---|---|---|---|
| `ch08_opening` סרטון פתיחה: מכונית מגובה 500 קילומטר | 26 (21) | 277 | 1,518 / 1,633 | 2:57 / 2:30 | A 34, B 33, C 47, D 59 | A 32, B 30, C 35, D 49 | `c6` at 0.95 |
| `ch08_t1` סיכום נושא 1: גלים, אור והספקטרום | 40 (33) | 493 | 2,746 / 2,992 | 4:43 / 4:20 | A 70, B 49, C 44, D 43, E 73 | A 63, B 43, C 42, D 42, E 65 | `c4` at 0.9 |
| `ch08_t2` סיכום נושא 2: מנקב בקופסה לטלסקופ | 37 (30) | 505 | 2,785 / 2,997 | 4:46 / 4:23 | A 51, B 70, C 59, D 52, E 50 | A 48, B 61, C 56, D 49, E 46 | `e5` at 0.9 |
| `ch08_t3` סיכום נושא 3: איזה אור מודדים | 36 (29) | 497 | 2,845 / 3,039 | 4:36 / 4:19 | A 56, B 62, C 46, D 45, E 65 | A 51, B 61, C 41, D 46, E 58 | `d3` at 0.9 |
| `ch08_t4` סיכום נושא 4: הפרט הקטן ביותר | 33 (26) | 503 | 2,753 / 2,939 | 4:40 / 4:20 | A 53, B 61, C 52, D 59, E 50 | A 48, B 55, C 49, D 57, E 47 | `e2` at 0.95 |
| `ch08_t5` סיכום נושא 5: מהפוטון לתמונה | 31 (24) | 496 | 2,751 / 2,921 | 4:45 / 4:16 | A 59, B 77, C 59, D 32, E 53 | A 49, B 71, C 57, D 28, E 47 | `e1` at 0.95 |
| `ch08_summary` סיכום הפרק: המצלמה שרואה מכונית | 31 (25) | 448 | 2,526 / 2,730 | 4:33 / 3:54 | A 73, B 73, C 69, D 55 | A 57, B 67, C 61, D 46 | `c3` at 0.9 |

The length rule of this round is a word count of the Hebrew `say` text and a hard cap of 5:00 in either language. All
seven meet it: the opening has 277 words (target 230 to 330), the five topic videos 493 to 505 (target 420 to 540) and
the summary 448 (target 330 to 450). The estimates are the ones `build_timeline.py --estimate` gives (0.414 s a word in
English, 0.47 s a word in Hebrew, 0.55 s a row, plus holds and silent beats): 2:57 to 4:46 in English and 2:30 to 4:23 in
Hebrew. English is the longer language in every video; the tightest is `ch08_t2` at 4:46, 14 s under the cap. The
chapter 1 videos that were measured came out about 9 % shorter than their estimate when recorded (chapter 4's plan),
so the real margins should be larger. The takes add up the rows of each take, the silent beats inside it included.
Every caption is at most 140 characters (the longest is t5 `f1`), so no caption wraps to three lines.

## The chapter's visual language

One picture carries the chapter: **a chain from the car to the pixel**. The opening draws it, each topic video is one
of its links, and the summary walks it again and shows how each link is paid for in another. Under the chain lies one
side view, the same in all seven videos: the ground (the street, the car) as a band at the bottom of the frame, the
satellite at the top flying from left to right, and the narrow wedge of an angle between them. Where a picture cannot
be to scale (the wedge, the atmosphere's thickness, the Cassegrain's mirrors) it carries the tag 'not to scale' /
'לא בקנה מידה'.

Colours, by token name (core.js `C`), the same in all seven videos:

| Meaning | Token |
|---|---|
| The camera and its optics: the satellite, lenses, mirrors, the telescope tube, detectors, the line of sight, the small triangle inside the camera; the electric field of the light wave | `C.a` (blue) |
| The ground and what is on it: the street, the car, sizes on the ground (a detail, a footprint, a swath strip), soil in the signature graphs | `C.b` (orange) |
| Vegetation, and what is enough or what a fix buys: a leaf's curve, a healthy field, the atmospheric windows, a full light gauge, TDI and scan compensation, check marks | `C.c` (green) |
| Limits and losses: the diffraction spot and blur, noise, absorbed bands, haze and clouds, too little light, a price tag, strike-throughs and crosses | `C.d` (pink) |
| What the eye does not see: the spectrum outside the visible slit, the infrared and the ground's own heat, the magnetic field of the light wave, the radio wave of the bridge to chapter 9 | `C.e` (violet) |
| The Sun, sunlight and reflected sunlight | `C.flare` |
| Photons and electrons as tokens, the number in a pixel, the result or the object to look at now | `C.star` / `C.you` (gold) |
| Footnotes, scale tags, the units under a formula | `C.muted` |
| Panels and the ground's fill | `C.panel` fill with a `C.muted` edge |

Real colours are used only where the colour is the content: the visible slit of the spectrum and its rainbow (`H.rainbow`,
`H.specColor`), coloured rays in the dispersion and aberration pictures, photon tokens, and the red, green and blue of a
screen in the true-colour and false-colour tiles. Everything else is drawn in the tokens.

Layout: the frame is 1280 x 720, captions in the bottom band (keep drawings above y = 600). The topic videos share one
skeleton: the title card (`topicTitle`, kicker 'Chapter 8 · Topic N · Summary' / 'פרק 8 · נושא N · סיכום') and the
topic's question in `s1`; each silent `T` row shows the next subsection's heading as a chip in the reading-order top
corner, in the words of the topic page's own heading; the last section is the three takeaways (`takeaways`) and the
next-topic card (`nextUp`).

Two languages on screen. The timeline's `lang` picks the language of every word on screen, through `DICT` (core.js): the
scene file adds its strings with `Object.assign(DICT, {...})`. In the notes below every label is written as `'English' /
'עברית'`: the first is the string drawn in the English version (and the `DICT` key), the second its Hebrew value. Symbols
and units inside formulas (λ, f, c, v, n, θ, E, h, D, p, H, N, μrad, μm, nm) and the names and acronyms GSD, GRD, NDVI,
NIR, TDI, RF, CO₂, Landsat, Sentinel-2, Hubble and James Webb stay in Latin letters in both versions, as in the chapter;
outside a formula a unit is a word ('km' / 'ק״מ', 'μm' / 'מיקרומטר', 'electron-volts' / 'אלקטרון-וולט'). A formula is
drawn the same in both versions, with the word labels under its symbols per language; a formula made of words ("size =
distance × angle", "line time = GSD ÷ scan speed") is set with `wordFormula` (chapter 3 kit), which orders the words and
the signs per language. A number with a unit is written through one helper (`uw`, as in the chapter 5 kit), so the number
sits in a left-to-right run inside Hebrew. No lone degree sign, comparison sign or arrow character is set next to Hebrew
text: inside a diagram an angle may read '30°' on its arc, but a Hebrew label says '30 מעלות', and an arrow is drawn as a
shape. Approximate values are written with a word ('about 0.8' / 'בערך 0.8'), not with ≈, except inside a formula.

Mirroring. Diagrams are not mirrored: the spectrum bar runs from radio on the left to gamma on the right (frequency and
photon energy grow to the right, as in the chapter's simulation `t1-spectrum`); wavelength grows to the right on every
reflectance, transmission and radiance graph; ray diagrams (pinhole, Snell, prism, lens, mirror, Cassegrain) are drawn as
in the chapter's simulations, light coming from the left; side views keep the ground at the bottom and the satellite
flying from left to right; maps and pictures of the ground (the street, the parking lot, a field, the landscape, a pixel
grid, the swath strips) are never flipped. Everything that follows reading order is mirrored with `X()` in the Hebrew
version: title cards, chips and readouts beside a picture, lists, tables, panels side by side, the chain of five links,
the takeaways, the next-topic card. "In reading order" in the notes means from the side where a line starts (left in
English, right in Hebrew); "the reading-order end" is the other side. The chain is a reading-order layout: the car is at
its reading-order start and the pixel at its end, so in Hebrew the car is on the right.

Numbers on screen are the exact ones of the chapter even where the narration rounds ("over twenty-three thousand lines"
is said while '23,500' is shown; "about a meter" while the worked example shows '1.1 m').

Recurring pictures, so that a viewer recognises them from video to video:

- the street from above with its parked cars and one car ringed (opening s1 and a1, t4 e2, summary S0 and e1);
- the side view with the narrow wedge (opening a2, a3 and b1, t1 b3 and f4, t3 A, t4 A and B, summary b3 and b5);
- the chain of five links (opening C, t5 f4, summary a2, B and C);
- the spectrum bar from radio to gamma with its visible slit (opening c4, t1 C, t3 s1 and f4, summary f1);
- the leaf's reflectance, as bars or as a curve with its step at 0.7 μm (t1 e2, t3 c2 and d6, summary b4);
- photon tokens, sized by energy (t1 D, t5 a1 and d5, summary b1);
- the Airy spot with its rings (opening c5, t2 a4, t4 B and D, summary b6 and d1);
- the Cassegrain cutaway, folded and unfolded (opening d1, t2 E, t5 e1, summary b2 and b7);
- the two similar triangles of the GSD (t4 C, summary b7);
- the well that fills with electrons and the rain buckets of noise (t5 A and D, summary b9);
- the light gauge (opening c6, t4 f4, t5 s1, summary a1, b10 and c1);
- the narrow strip against the wide strips (t3 e4, t5 e2, summary c2 and c3).

## The shared kit: `tools/video/ch08_kit.js`

Loaded after `core.js` and `ch01_kit.js` and before a video's scene file, as the chapter 5 kit is. The kits of chapters
2 to 5 are not loaded on chapter 8 pages: what this chapter needs from them is copied into `ch08_kit.js` (the chapter 5
kit did the same with chapter 4). The videos are pure functions of time, so the kit carries its own physics: copy the
pure functions of the chapter's `sims/00-shared.js` (`window.CH08`, the `H.*` functions; they draw only on the canvas
they are given, so they port as they are) instead of loading the page's simulations. Every random picture (grain, rain,
noise) uses the seeded `H.rng(seed)`, so a frame is the same on every render.

Reuse as they are:

- `core.js`: the tokens `C`, the fonts `F`, the language (`DICT`, `T`, `X()` / `RX()` / `AL()`), timing, and the
  primitives `dot`, `circle`, `line`, `arrow`, `text`, `chip`, `card`, `kicker`, `sat`, `saticon`, `checkMark`,
  `crossMark`, the captions.
- `ch01_kit.js`: `topicTitle`, `takeaways`, `nextUp`, `readout`, `numChip`, `angleArc`, `formula` / `formulaCard`,
  `arrowP`, `fitLines`, `rightAngle`, and the glyphs `soccerField`, `carIcon`, `featherIcon`.

Copy from the earlier kits:

- chapter 2: `clockFace`, `stopwatch`, `radarDish`, `doorIcon`, `paperSheet`, `pencil`.
- chapter 3: `wordFormula` / `wordFormulaCard`, `cameraFrame`, `coneOfView`, `sunGlow`, `brace`, `plotFrame`, `dish`.
- chapter 4 (as already copied into the chapter 5 kit): `sunDisc`, `dishIcon`, `zoomBar`, `lotCars`, `pixelGlyph`,
  `cameraIcon`, `globe`, `calendarStrip`, `qMark`, `countTo`, `lensInset`, `tagPad`, `curveArrow`, `iconChip`, `glide`.
- chapter 5: `ltr`, `uw`, `FG`, `plotBox`, `bigFormula`, `term`, `pow10`, `priceTag`, `strike`, `questionList`, and
  `fuelGauge`, restyled as the light gauge below.

New helpers, with the place in the chapter's simulations that already draws the same thing:

| Helper | What it draws | Port from (file, function) |
|---|---|---|
| physics `K8` | `photonEV`, `specColor`, `rainbow`, `planck`, `sunIrr`, `reflRad`, `emitRad`, `tauParts`, `trans`, `windowName`, `REFL` / `refl`, `MATTER` / `rta`, `J1`, `airy`, `diffGround`, `blurSigma`, `vg`, `electrons`, `rng`, `gauss`, `poisson`, and the picture functions `scene`, `image`, `drawGrey`, `drawRGB`; with the course constants (R = 6,371 km, μ = 398,600.4418) the chapter's `K` takes from the page | `sims/00-shared.js`, `window.CH08` (`H.*`) |
| `streetTop(x, y, w, h, o)`, `carTop(x, y, s, o)` | the street from above with parked cars; one car from above with its hood, windshield and shadow (the shadow toward the bottom-left in both versions) | `H.scene()` (the street of `t4-car` and `t5-design`), redrawn as vectors at large scale |
| `sideView(o)` | the ground band at the bottom, a satellite crossing the top from left to right, a height bracket, a speed chip | new; the look of `topic-04.js`, `Campus.sim('t4-angle')` |
| `wedge(x0, y0, x1, y1, o)` | the narrow angle wedge from an object up to a viewer, with its arc, a tag at its foot and an optional second wedge (the eye) for comparison | `Campus.sim('t4-angle')` |
| `chainLinks(x0, x1, y, n, lit, o)` | the chain of five numbered links in reading order, each with a slot for its glyph; `o.pull` tugs one link and tightens the rest | new |
| `rope(x0, x1, y, lam, amp, t, o)` | the rope with running crests, the painted point that only bobs, the brackets of amplitude and wavelength, the frequency counter; `o.mode` for transverse and for the slinky of a longitudinal wave | `topic-01.js`: `rope()`, `Campus.sim('t1-wave')` |
| `emWave(x0, x1, y, lam, t, o)` | the electric field (vertical, `C.a`) and the magnetic field (in perspective, `C.e`) moving together | new (t1 b2) |
| `spectrumBar(x, y, w, h, o)` | the bar from radio to gamma, the bands lit in order with a wave drawn over each, the visible slit opening into a rainbow 400 to 700 nm, ticks for 0.7 μm and 10 μm | `topic-01.js`: `region()`, `Campus.sim('t1-spectrum')` (`bar`, `X`, `XI`); `H.rainbow` |
| `photonToken(x, y, ev, o)`, `grainFill(x, y, w, h, n, seed)` | a photon token sized by its energy and coloured by its wavelength; a picture that fills grain by grain | `Campus.sim('t1-photons')`; `H.photonEV`, `H.specColor`, `H.rng` |
| `matterSlab(x, y, w, h, o)` | a beam on a slab: reflected, transmitted and absorbed parts, and a cloud of particles that scatters | `Campus.sim('t1-matter')`; `H.rta` |
| `pinholeBox(x, y, w, h, d, o)` | the dark box with its hole, straight rays crossing, the inverted image and its blur disc | `topic-02.js`: `pinholeDraw()`, `phBlur()`, `Campus.sim('t2-pinhole')` |
| `snellView(x, y, w, h, th1, n1, n2, o)` | a boundary with its dashed normal, the incoming, reflected and refracted rays, their arcs, the critical angle and total internal reflection | `snellGeo()`, `snellDraw()`, `refract()`, `reflect()`, `Campus.sim('t2-snell')` |
| `prismFan(x, y, s, o)` | white light through glass or a prism, fanned into colours by the indices of N-BK7 | `nBK7()`, `prismGeo()`, `trace()`, `Campus.sim('t2-prism')` |
| `lensView(x, y, w, h, f, o)` | a converging lens with parallel and tilted bundles, the focus, the focal length bracket, the focal plane; `o.sph` and `o.chrom` for the two aberrations | `lensGeo()`, `lensDraw()`, `Campus.sim('t2-lens')` |
| `mirrorView(x, y, w, h, o)` | a concave mirror bringing every colour to one focus; the mirror in cutaway (hollow, supported behind); reflectance bars by coating | new, on the geometry of `lensGeo()` |
| `cassegrain(x, y, s, o)` | the telescope in cutaway: primary, secondary, the hole, the detector; `o.unfold` lays the folded path out as a straight line beside the tube | `csGeo()`, `efl()`, `csDraw()`, `sag()`, `Campus.sim('t2-cassegrain')` |
| `airySpot(x, y, r, o)` | the spot with its rings and, beside it, the intensity profile; scaled by mirror diameter and wavelength | `Campus.sim('t4-airy')`; `H.airy`, `H.J1`, `H.diffGround` |
| `sourcesGraph(x, y, w, h, o)` | reflected sunlight and emitted heat against wavelength, log axes, with the regions below 3 μm and above 5 μm and the night switch | `topic-03.js`, `Campus.sim('t3-sources')`; `H.reflRad`, `H.emitRad` |
| `transGraph(x, y, w, h, o)` | transmission of the atmosphere against wavelength, the absorbed parts by gas, the windows, the band bars | `windowsDraw()`, `Campus.sim('t3-windows')`; `H.trans`, `H.tauParts`, `H.windowName` |
| `sigGraph(x, y, w, h, kinds, o)` | reflectance curves (vegetation, soil, water, snow, cloud) against wavelength, with dots and band bars | `sigDraw()`, `Campus.sim('t3-signature')`; `H.refl` |
| `landscapeTile(x, y, w, h, mode)` | the landscape in true colour, false colour or NDVI | `landscape()`, `band()`, `bandVal()`, `ndviCol()`, `Campus.sim('t3-falsecolor')`; `H.drawRGB` |
| `resTiles(x, y, w, lit)`, `grayRamp(x, y, w, h, bits)` | the four kinds of resolution as tiles; a grey ramp with 2ⁿ steps | new |
| `angleRuler(x, y, w, marks)` | a logarithmic ruler of angles with markers (the eye, a car, a 30 cm detail) | `topic-04.js`: `logView()`, `Campus.sim('t4-angle')` |
| `gsdTriangles(x, y, s, o)`, `tiltFootprint(x, y, s, deg)` | the two similar triangles (detector and focal length inside, ground pixel and altitude outside); the footprint stretched by a tilt, with its two factors | `Campus.sim('t4-gsd')` |
| `carAtRes(x, y, w, gsd, o)` | the parking lot rendered at a given pixel size and mirror, for the four panels and for the GSD against GRD grids | `Campus.sim('t4-car')`; `H.scene`, `H.image`, `H.blurSigma` |
| `detChip`, `detGrid`, `detRow` | a silicon chip cut into squares; a grid of detectors behind the telescope; a long row of detectors | new |
| `wellBucket(x, y, s, fill, o)` | the well under a pixel filling with electrons, the readout counter, the brim of saturation | `Campus.sim('t5-well')`; `H.electrons` |
| `pushbroomView(x, y, w, h, t, o)` | the row of detectors sweeping a map, the picture growing line by line, the line-time clock, squeeze and stretch | `topic-05.js`: `prep()`, `column()`, `Campus.sim('t5-pushbroom')`; `H.vg` |
| `slowScan(x, y, w, h, t, o)` | the satellite turning back while it images, the line slowing over the ground, the two strips of six seconds | `Campus.sim('t5-slowdown')` |
| `rainBuckets(x, y, w, n, seed)`, `tdiRows(x, y, n, t)` | random drops into buckets with the spread marked as noise; rows of detectors with a charge packet moving with the image | `Campus.sim('t5-snr')`; `H.poisson`, `H.rng` |
| `lightGauge(x, y, s, level, o)` | a gauge of light per pixel, green when enough and pink when short | the chapter 5 kit's `fuelGauge`, restyled |
| `swathStrips(x, y, w, h, strips)` | strips of different widths over the same map, each with its width (10 to 15 km, 185 km, 290 km) | new; fact log f25, f28, f31 |
| `cameraBuild(x, y, s, stage)` | the camera that sees a car, assembled part by part: mirror, folded focal length, detector row, TDI stages, low orbit | new (t5 e1, summary b7) |
| `balance(x, y, s, tilt, left, right)`, `skillTile(x, y, w, h, draw, label)` | a balance scale with a label on each pan; a tile with a small picture and a label (the opening skills) | new |
| `stadiumTop`, `cartIcon`, `eyeIcon`, `bitsStream`, `sandboxCard` | small glyphs: a stadium from above, a cart, an eye, a stream of bits, the summary sandbox in miniature | new; `sandboxCard` has the look of `Campus.sim('t5-design')` |

## The videos, row by row

In the notes, `@word / word:` is the cue of the row at which the change happens: the Hebrew cue word and the English
one (the cue words are in the script module, in spoken order; cue k is the same picture change in both languages; the
Hebrew cue is the word as the voice reads it in `say`, so a number shows as its first word). «...» is the Hebrew caption
(shown in both versions), and "EN" the English narration; the Hebrew voice reads the `say` text of the module. Rows `S0`,
`T1`... and `END` have no narration. A label is written `'English' / 'עברית'`.

### `ch08_opening` · סרטון פתיחה: מכונית מגובה 500 קילומטר

26 rows (21 narrated), 277 Hebrew `say` words (1,518 characters without niqqud, 1,633 with); about 2:57 in English and 2:30 in Hebrew. 29 vocalized words (28 forms). Poster: row `c6` at 0.95 (the chain of five links from the car on the street to the number in a pixel, each link with its glyph (a wave, a mirror, a band of the spectrum, a spot over a pixel grid, a row of detectors), under the question "How do you photograph from 500 km and see a car?").

Takes (the same in both languages): A: s1, a1, a2, a3; B: b1, b2, b3, b4; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5, d6, d7.

Outline in `data/00-meta.json`: The meta outline compares the 30 cm detail with "the height of Tel Aviv to Eilat"; the video uses the comparison the chapter opening itself makes (one millimeter seen from 1.7 km), and says "a stadium" for 150 m as the opening does (topic 4 says "a soccer field"). Suggested outline: "תמונה של לוויין מסחרי: צורת המכונית מגובה של יותר מ-500 ק״מ. העין הייתה רואה רק 150 מטר. כל דבר במצלמה כזאת הוא פשרה. חמש חוליות, מהמכונית אל התמונה."

**S · Title**

- `S0` (silent, 1.2 s). Dark frame. A city street seen from straight above fades in, too small to read (a grey grid of roofs and lanes, kit: streetTop at scale 0.2). Kicker in reading order: 'Chapter 8 · Optics and electro-optical sensing' / 'פרק 8 · אופטיקה וחישה אלקטרו-אופטית'.

**A · The hook: the shape of a car, from more than 500 km**

- `s1` (hold 0.3 s) «פתחו תמונה של לוויין צילום מסחרי, והגדילו אותה עד הסוף.»
  - EN: "Open a picture from a commercial imaging satellite, and zoom in all the way."
  - **@תמונה / picture:** the street grows into a framed satellite picture (cameraFrame from the chapter 3 kit, C.a corners). **@והגדילו / zoom:** a zoom bar at the reading-order end (zoomBar) climbs step by step, the picture zooming with it, four steps, each a little sharper.
- `a1` «ברחוב חונות מכוניות, ואפשר לראות את הצורה של כל אחת: מכסה המנוע, השמשה הקדמית, והצל שהיא מטילה.»
  - EN: "Cars are parked along the street, and you can see the shape of each one: the hood, the windshield, the shadow it casts."
  - The zoom stops on one block with a row of parked cars (C.b, kit: carTop; seen from above, pixel-drawn like the chapter's `H.scene`). **@הצורה / shape:** one car is ringed (C.star). Three callouts light on that car, one per cue: **@מכסה / hood:** 'the hood' / 'מכסה המנוע'; **@השמשה / windshield:** 'the windshield' / 'השמשה'; **@והצל / shadow:** 'the shadow' / 'הצל' (a dark offset of the car shape toward the bottom-left, the same in both versions).
- `a2` «הלוויין שצילם אותן חלף מעליהן בגובה של יותר מ-500 ק״מ, במהירות של 7.6 ק״מ בשנייה.»
  - EN: "The satellite that took the picture passed more than five hundred kilometers overhead, at seven point six kilometers a second."
  - The camera pulls back to a side view (kit: sideView; never mirrored): the street a thin C.b band at the bottom, a satellite icon crossing the top of the frame from left to right. **@מחמש / five:** a height bracket from the street to the satellite: 'more than 500 km' / 'יותר מ-500 ק״מ'. **@שבע / seven:** a speed chip on the satellite: '7.6 km/s' / '7.6 ק״מ בשנייה', and the satellite speeds up across the frame.
- `a3` (hold 0.8 s) «פרט של 30 ס״מ מגובה כזה הוא כמו מילימטר אחד, שרואים ממרחק של 1.7 ק״מ.»
  - EN: "A thirty-centimeter detail from that height is like one millimeter, seen from one point seven kilometers away."
  - **@שלושים / thirty-centimeter:** from the car a very narrow wedge (C.a) rises to the satellite; tag '30 cm' / '30 ס״מ' at its foot, 'not to scale' / 'לא בקנה מידה' in C.muted. **@מילימטר / millimeter:** a second panel beside it in reading order: a 1 mm bead (C.star) and an eye 1.7 km away, the same narrow wedge between them; label '1 mm from 1.7 km' / 'מילימטר מ-1.7 ק״מ'. The two wedges pulse together once.

**B · The eye, the zoom, and the trade-offs**

- `T1` (silent, 0.6 s). Cross-fade: the satellite icon is replaced by an eye glyph at the same height.
- `b1` «אילו הייתם שם למעלה בעצמכם, העין שלכם הייתה מבחינה רק בפרטים של כ-150 מטר.»
  - EN: "If you were up there yourself, your eye would only make out details of about a hundred fifty meters."
  - **@העין / eye:** the eye's wedge (C.d) opens down to the street, much wider than the camera's. **@כמאה / hundred:** where it lands, a square 150 m on a side is drawn over the street (C.d outline) and the readout 'the eye: 150 m' / 'העין: 150 מטר' appears at the reading-order end.
- `b2` «אצטדיון הייתם רואים. מכונית, לא.»
  - EN: "A stadium, yes. A car, no."
  - Inside the 150 m square: **@אצטדיון / stadium:** a stadium (kit: stadiumTop, an oval with a pitch) fits whole, with a check mark (checkMark, C.c); **@מכונית / car:** a car is a speck in one corner of the square, with a cross (crossMark, C.d).
- `b3` «אז מה יש במצלמה שאין בעין? ולמה אי אפשר פשוט להוסיף זום, עד שרואים לוחית רישוי?»
  - EN: "So what does the camera have that the eye doesn't? And why not just add zoom, until you can read a license plate?"
  - **@במצלמה / camera:** the eye fades; a camera glyph (cameraIcon) takes its place with a question mark (qMark) beside it. **@זום / zoom:** a zoom slider is pushed up: the picture grows, but grows blurrier (a growing Gaussian blur on the car, drawn with `H.blurSigma`). **@לוחית / plate:** a license-plate rectangle at the reading-order end stays a grey smear; tag 'zoom alone' / 'רק זום'.
- `b4` (hold 0.8 s) «מתברר שכל דבר במצלמה כזאת הוא פשרה: בין חדות לכמות האור, בין גודל המראה למשקל הלוויין, בין פרט קטן לשטח גדול.»
  - EN: "It turns out everything in such a camera is a trade-off: sharpness against light, mirror size against the satellite's weight, fine detail against wide area."
  - Three balance scales (kit: balance) in reading order, each tipping at its cue: **@חדות / sharpness:** 'sharpness' / 'חדות' against 'light' / 'אור'; **@המראה / mirror:** 'mirror size' / 'גודל המראה' against 'weight' / 'משקל'; **@פרט / detail:** 'fine detail' / 'פרט קטן' against 'wide area' / 'שטח גדול'. Over them: 'Everything is a trade-off' / 'הכול פשרה'.

**C · The chapter as a chain of five links**

- `T2` (silent, 0.6 s). The scales slide away; the car from row a1 parks at the reading-order start and a pixel grid with one number in it at the reading-order end.
- `c1` «הפרק בנוי כשרשרת, מהמכונית אל התמונה, ובה חמש חוליות.»
  - EN: "The chapter is built as a chain, from the car to the picture, with five links."
  - **@כשרשרת / chain:** a chain (kit: chainLinks) is drawn link by link between the car and the pixel grid, in reading order. **@חמש / five:** five links, numbered 1 to 5 (number chips), each still empty and dim.
- `c2` «הראשונה: מה יוצא מהמכונית? אור, שהוא גל, וגם זרם של מנות.»
  - EN: "First: what leaves the car? Light, which is a wave, and also a stream of small portions."
  - **@הראשונה / First:** link 1 lights (C.a) and grows: **@גל / wave:** a wave runs out of the car (kit: emWave); **@מנות / portions:** dots peel off the wave as small photon tokens (C.star). Label 'What leaves the car?' / 'מה יוצא מהמכונית?'.
- `c3` «השנייה: איך אוספים את האור לתמונה חדה? בנקב, בעדשה ובמראה.»
  - EN: "Second: how do you gather that light into a sharp image? With a pinhole, a lens and a mirror."
  - **@השנייה / Second:** link 2 lights: three small pictures appear in it at their cues: **@בנקב / pinhole:** a box with a pinhole, **@בעדשה / lens:** a lens, **@ובמראה / mirror:** a concave mirror (C.a). Label 'How is light gathered into a sharp image?' / 'איך אוספים את האור לתמונה חדה?'.
- `c4` «השלישית: איזה אור כדאי למדוד, ומה הוא מספר על מה שפגש בדרך?»
  - EN: "Third: which light is worth measuring, and what does it tell about what it met on the way?"
  - **@השלישית / Third:** link 3 lights: a spectrum bar (kit: spectrumBar, radio on the left and gamma on the right, never mirrored) with one band picked out. **@מספר / tell:** a small leaf curve beside it (C.c). Label 'Which light, and what does it tell?' / 'איזה אור, ומה הוא מספר?'.
- `c5` «הרביעית: מה קובע את הפרט הקטן ביותר שאפשר לראות מהחלל?»
  - EN: "Fourth: what sets the smallest detail you can see from space?"
  - **@הרביעית / Fourth:** link 4 lights: a point turning into a spot over a pixel grid (kit: airySpot over pixelGrid). **@הקטן / smallest:** the spot shrinks to one pixel, the smallest detail. Label 'What sets the smallest detail?' / 'מה קובע את הפרט הקטן ביותר?'.
- `c6` (hold 0.6 s) «והחמישית: איך שורה של גלאים הופכת אור למספרים, ולמה דווקא כמות האור מגבילה את הזום?»
  - EN: "And fifth: how does a row of detectors turn light into numbers, and why is it the amount of light that limits the zoom?"
  - **@והחמישית / fifth:** link 5 lights: a row of detectors (kit: detRow), C.a. **@למספרים / numbers:** a number pops out of one detector into the pixel grid (C.star). **@מגבילה / limits:** a light gauge beside it (kit: lightGauge) drops toward empty, C.d. Label 'How does light become numbers?' / 'איך אור הופך למספרים?'. Poster frame (0.95): the whole chain lit, under the question 'How do you photograph from 500 km and see a car?' / 'איך מצלמים מגובה 500 ק״מ ורואים מכונית?'.

**D · What you will be able to do; into topic 1**

- `T3` (silent, 0.6 s). The chain shrinks to a thin strip across the top of the frame.
- `d1` «בסוף הפרק תדעו למקם אורך גל על הספקטרום, ולהסביר למה טלסקופ של לוויין בנוי ממראות.»
  - EN: "By the end you'll place a wavelength on the spectrum, and explain why a satellite's telescope is built from mirrors."
  - Skill tiles in reading order under the strip (kit: skillTile, a picture and a short label): **@הספקטרום / spectrum:** a wavelength dot placed on a small spectrum bar, 'place a wavelength' / 'למקם אורך גל'; **@ממראות / mirrors:** a folded mirror telescope (kit: cassegrain, small), 'why mirrors' / 'למה מראות'.
- `d2` «תדעו לקרוא תמונה בצבע כוזב, ולחשב את גודל הפיקסל על הקרקע.»
  - EN: "You'll read a false-color image, and work out the size of a pixel on the ground."
  - Two more tiles: **@כוזב / false-color:** a field in false color (bright red on dark, kit: falseColorTile), 'read false color' / 'לקרוא צבע כוזב'; **@הפיקסל / pixel:** a pixel footprint on the ground with its triangle, 'a pixel on the ground' / 'פיקסל על הקרקע'.
- `d3` «ותדעו להסביר למה אי אפשר פשוט להקטין את הפיקסל עוד ועוד.»
  - EN: "And you'll explain why you can't just keep shrinking the pixel."
  - One more tile: **@להקטין / shrinking:** a pixel with an arrow trying to shrink it, struck through (strike, C.d), 'why it cannot shrink' / 'למה אי אפשר להקטין'.
- `d4` (hold 0.4 s) «הפרק הזה הוא גם הבסיס לפרקים הבאים: לאותות, למכ״ם ולעיבוד תמונה.»
  - EN: "This chapter is also the base for the ones that follow: signals, radar and image processing."
  - The tiles step back; three doors (kit: doorIcon from the chapter 2 kit) open in reading order, each with its chapter number: **@לאותות / signals:** 'Signals · chapter 9' / 'אותות · פרק 9', **@למכם / radar:** 'Radar · chapter 10' / 'מכ״ם · פרק 10', **@ולעיבוד / image:** 'Image processing · chapter 12' / 'עיבוד תמונה · פרק 12'.
- `d5` «הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עקבת קרקע, מסלול הליוסינכרוני, והעובדה שכל גוף קורן חום.»
  - EN: "It all rests on what you already know: speed in low orbit, the ground track, the sun-synchronous orbit, and the fact that every body radiates heat."
  - Four reminder tiles in reading order, each with a glyph: **@מהירות / speed:** a satellite with a speed chip, 'speed in low orbit' / 'מהירות במסלול נמוך'; **@עקבת / ground:** a ground track on a strip of map, 'the ground track' / 'עקבת קרקע'; **@הליוסינכרוני / sun-synchronous:** an orbit plane keeping its angle to the Sun, 'sun-synchronous orbit' / 'מסלול הליוסינכרוני'; **@חום / heat:** a body glowing in C.e, 'every body radiates heat' / 'כל גוף קורן חום'.
- `d6` (hold 0.4 s) «והמתמטיקה: כפל, חילוק וחזקות של 10. חישובים כבדים יותר מחכים בצד, למי שרוצה.»
  - EN: "The math is multiplying, dividing and powers of ten. Heavier calculations wait on the side, for those who want them."
  - A small math card: **@וחזקות / powers:** the three operations '×  ÷  10ⁿ' in F.NUM, one by one; **@כבדים / Heavier:** a side box (dashed card) slides in at the reading-order end: 'heavier calculations: on the side' / 'חישובים כבדים: בצד'.
- `d7` (hold 1.6 s) «מתחילים ממה שיוצא מהמכונית. וכדי להבין אור, נתחיל מדבר פשוט יותר: חבל.»
  - EN: "We start with what leaves the car. And to understand light, we begin with something simpler: a rope."
  - **@מהמכונית / car:** back to the car on the street; the first link of the chain glows. **@חבל / rope:** a rope (kit: rope) appears with a hand at its end and gives one shake; the next-topic card (nextUp): 'Next · Topic 1' / 'הבא · נושא 1', 'Waves, light and the spectrum' / 'גלים, אור והספקטרום'. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

### `ch08_t1` · סיכום נושא 1: גלים, אור והספקטרום

40 rows (33 narrated), 493 Hebrew `say` words (2,746 characters without niqqud, 2,992 with); about 4:43 in English and 4:20 in Hebrew. 64 vocalized words (49 forms). Poster: row `c4` at 0.9 (the spectrum bar from radio to gamma with the narrow visible slit opened out as a rainbow from 400 to 700 nm, the near and the thermal infrared marked beside it, and one wave drawn over the bar with its wavelength).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5, a6, a7, a8; B: b1, b2, b3, b4, b5; C: c1, c2, c3, c4, c5, c6; D: d1, d2, d3, d4, d5; E: e1, e2, e3, f1, f2, f3, f4, f5.

Outline in `data/00-meta.json`: The video follows the topic page's five subsections in order (גל: הפרעה שמתקדמת; האור: גל אלקטרומגנטי; הספקטרום האלקטרומגנטי; גל וגם חלקיקים: הפוטון; אור פוגש חומר). The green reflectance of a leaf is said as 12 %, as on this topic page (topic 3 says 11 %). Suggested outline: "גל מעביר אנרגיה בלי חומר, ומהירותו היא אורך הגל כפול התדירות. האור הוא גל אלקטרומגנטי שנע בריק כ-300,000 ק״מ בשנייה. כל הספקטרום, מרדיו ועד גמא, נע באותה מהירות. האור נבלע במנות, פוטונים, ואנרגיית הפוטון גדלה עם התדירות. אור שפוגש חומר מוחזר, עובר, נבלע או מתפזר."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the title card (topicTitle) builds in reading order: kicker 'Chapter 8 · Topic 1 · Summary' / 'פרק 8 · נושא 1 · סיכום', title 'Waves, light and the spectrum' / 'גלים, אור והספקטרום'.
- `s1` (hold 0.3 s) «סיכום הנושא הראשון: מה בעצם מגיע מהמכונית אל הלוויין?»
  - EN: "Topic one in brief: what actually travels from the car to the satellite?"
  - The question appears under the title: 'What actually travels from the car to the satellite?' / 'מה בעצם מגיע מהמכונית אל הלוויין?'. Under it, small, the side view of the opening (street at the bottom, satellite at the top, never mirrored).

**A · A wave: a disturbance that travels**

- `a1` «שום חומר לא עובר מהמכונית אל הלוויין. עובר אור. וכדי להבין אור, מתחילים מחבל.»
  - EN: "No matter passes from the car to the satellite. Light does. To understand light, start with a rope."
  - The title lifts away; the side view fills the frame. **@חומר / matter:** a small box of matter tries to rise from the car and is struck through (strike, C.d). **@אור / Light:** a thin beam (C.star) runs from the car up to the satellite. **@מחבל / rope:** the beam folds into a rope lying across the frame, fixed at the reading-order end (kit: rope, port of the chapter's `rope()`).
- `a2` «מנענעים את הקצה, ולאורך החבל רצות פסגות. אבל כל נקודה בו רק עולה ויורדת במקומה.»
  - EN: "Shake one end, and crests run along the rope. But each point only moves up and down in place."
  - **@פסגות / crests:** a hand shakes the free end; crests (C.a) run along the rope. **@נקודה / point:** one point on the rope is painted C.star and leaves a short vertical trail: it only bobs up and down in place, while the crests pass it.
- `a3` «זה גל: הפרעה שמתקדמת ומעבירה אנרגיה, בלי להעביר חומר.»
  - EN: "That is a wave: a disturbance that travels and carries energy, but no matter."
  - **@גל / wave:** the word 'wave' / 'גל' in F.DISP(64) over the rope. **@אנרגיה / energy:** a small energy token (C.star) rides along with a crest from end to end, while the painted point stays where it was; tag 'energy, not matter' / 'אנרגיה, לא חומר'.
- `a4` «משרעת היא גובה הפסגה. אורך גל, למדא, הוא המרחק בין שתי פסגות. תדירות היא מספר הפסגות שעוברות בשנייה.»
  - EN: "Amplitude is the height of a crest. Wavelength, lambda, is the distance between crests. Frequency is how many crests pass each second."
  - The rope freezes; three labels appear on it, one per cue: **@משרעת / Amplitude:** a vertical bracket from the middle line to a crest, 'amplitude' / 'משרעת'; **@אורך / Wavelength:** a horizontal bracket from crest to crest, 'wavelength λ' / 'אורך גל λ'; **@תדירות / Frequency:** a counter beside a fixed marker counts crests passing in one second, 'frequency f' / 'תדירות f'.
- `a5` «ומופע הוא השלב במחזור שבו נמצאת נקודה.»
  - EN: "And phase is where in its cycle a point is."
  - **@ומופע / phase:** the painted point gets a small circle beside it with a turning hand (a cycle dial): 'phase' / 'מופע'; two points half a wavelength apart show opposite hands.
- `a6` «בזמן מחזור אחד הגל מתקדם אורך גל אחד. לכן המהירות שלו היא אורך הגל כפול התדירות.»
  - EN: "In one period the wave advances one wavelength. So its speed is wavelength times frequency."
  - **@מחזור / period:** a clock glyph (clockFace, chapter 2 kit) ticks one period while one crest moves exactly one wavelength (a bracket follows it). **@המהירות / speed:** the formula builds symbol by symbol (formula): 'v = λ · f', each symbol with its label under it.
- `a7` (hold 0.4 s) «מקצרים את אורך הגל לחצי, והתדירות מוכפלת. מגדילים את המשרעת, והתדירות לא זזה: גל חזק יותר אינו גל מהיר יותר.»
  - EN: "Halve the wavelength, and the frequency doubles. Raise the amplitude, and nothing moves: a stronger wave is not a faster wave."
  - Two ropes, one above the other. **@מקצרים / Halve:** on the lower one the wavelength halves; the frequency counter doubles. **@המשרעת / amplitude:** on the upper one the crests grow taller; the frequency counter stays still. **@חזק / stronger:** tag 'stronger is not faster' / 'חזק יותר אינו מהיר יותר'.
- `a8` (hold 0.4 s) «בחבל ההפרעה ניצבת לכיוון ההתקדמות: זה גל רוחבי. בקול היא לאורך הכיוון: גל אורכי.»
  - EN: "On a rope the disturbance is across the direction of travel: a transverse wave. In sound it is along it: a longitudinal wave."
  - Two panels side by side in reading order: **@רוחבי / transverse:** the rope, a vertical arrow across the direction of travel, 'transverse' / 'רוחבי'; **@אורכי / longitudinal:** a slinky of air rings bunching and spreading along the direction of travel, 'longitudinal' / 'אורכי'.

**B · Light: an electromagnetic wave**

- `T1` (silent, 0.6 s). Section chip in reading order: 'Light: an electromagnetic wave' / 'האור: גל אלקטרומגנטי'.
- `b1` «גל בחבל צריך חבל, וקול צריך אוויר. אבל אור השמש חוצה 150 מיליון ק״מ של ריק. מה מתנודד בו?»
  - EN: "A rope wave needs a rope, and sound needs air. But sunlight crosses a hundred fifty million kilometers of vacuum. What is waving?"
  - Three small tiles in reading order: **@חבל / rope:** the rope; **@אוויר / air:** a loudspeaker with air rings; **@ריק / vacuum:** a wide black band between a Sun disc (sunDisc, C.flare) on the left and a small Earth on the right, '150 million km of vacuum' / '150 מיליון ק״מ של ריק', and a question mark over it (qMark).
- `b2` «שדה חשמלי ושדה מגנטי, שמזינים זה את זה ומתקדמים יחד. זה גל אלקטרומגנטי, וגם הוא גל רוחבי.»
  - EN: "An electric field and a magnetic field, feeding each other as they go. That is an electromagnetic wave, and it is transverse too."
  - The black band fills the frame. **@חשמלי / electric:** an electric field wave (C.a), oscillating up and down, label 'electric field E' / 'שדה חשמלי E'. **@מגנטי / magnetic:** a magnetic field wave (C.e), oscillating in and out at right angles, drawn in perspective, label 'magnetic field B' / 'שדה מגנטי B'. **@אלקטרומגנטי / electromagnetic:** both move together to the right; the word 'electromagnetic wave' / 'גל אלקטרומגנטי' over them, and a small tag 'transverse' / 'רוחבי'.
- `b3` «בריק הוא נע כ-300,000 ק״מ בשנייה. מהמכונית אל הלוויין: 1.7 אלפיות שנייה.»
  - EN: "In vacuum it covers about three hundred thousand kilometers a second. From the car to the satellite: one point seven thousandths of a second."
  - **@כשלוש / three:** a readout: the symbol 'c' and under it 'about 300,000 km/s' / 'כ-300,000 ק״מ בשנייה' (the number in an LTR run). **@מהמכונית / car:** back to the side view: a pulse leaves the car and reaches the satellite; a stopwatch (stopwatch) stops at '1.7 ms' / '1.7 אלפיות שנייה'.
- `b4` «והקשר מהחבל נכון גם כאן: מהירות האור שווה לאורך הגל כפול התדירות.»
  - EN: "The rope's rule holds here too: the speed of light equals wavelength times frequency."
  - The formula from a6 returns and changes letter by letter: **@מהירות / speed:** 'v' becomes 'c', label 'speed of light' / 'מהירות האור'; **@לאורך / wavelength:** 'λ' lights; **@התדירות / frequency:** 'f' lights: 'c = λ · f'.
- `b5` (hold 0.4 s) «דוגמה: תחנת רדיו משדרת 100 מיליון תנודות בשנייה. 300 מיליון מטר בשנייה חלקי 100 מיליון: אורך הגל 3 מטר.»
  - EN: "For example, a radio station sends a hundred million oscillations a second. Three hundred million meters a second, divided by a hundred million: a three-meter wave."
  - A radio mast glyph sending rings. **@מאה / hundred:** chip 'f: 100 million a second' / 'f: 100 מיליון בשנייה'. **@חלקי / divided:** the division builds in F.NUM (a formula, the same in both versions): 'λ = 300,000,000 ÷ 100,000,000'. **@שלושה / three-meter:** the result 'λ = 3 m', with the word label 'a 3 m wave' / 'גל של 3 מטר', and a 3 m wave drawn beside a person's silhouette for scale.

**C · The electromagnetic spectrum**

- `T2` (silent, 0.6 s). Section chip: 'The electromagnetic spectrum' / 'הספקטרום האלקטרומגנטי'. The spectrum bar (kit: spectrumBar, port of `Campus.sim('t1-spectrum')`) draws in across the frame, not mirrored: long wavelengths on the left, short on the right.
- `c1` «אור נראה הוא רק פס צר אחד ממשפחה רחבה: הספקטרום האלקטרומגנטי.»
  - EN: "Visible light is one narrow band of a wide family: the electromagnetic spectrum."
  - **@פס / band:** on the bar the narrow visible slit is the only colored part (a rainbow, `H.rainbow`); the rest is C.e. **@הספקטרום / spectrum:** the whole bar gets its title 'the electromagnetic spectrum' / 'הספקטרום האלקטרומגנטי'.
- `c2` «מהגל הארוך לקצר: רדיו, מיקרוגל, אינפרה-אדום, אור נראה, אולטרה-סגול, קרני X וקרני גמא.»
  - EN: "From long waves to short: radio, microwave, infrared, visible light, ultraviolet, X-rays and gamma rays."
  - The seven bands light in order, from left to right, each with a wave of the right look drawn over it (long and lazy on the left, tight on the right) and its name under it: **@רדיו / radio:** 'radio' / 'רדיו'; **@מיקרוגל / microwave:** 'microwave' / 'מיקרוגל'; **@אינפרה-אדום / infrared:** 'infrared' / 'אינפרה-אדום'; **@נראה / visible:** 'visible' / 'אור נראה'; **@אולטרה-סגול / ultraviolet:** 'ultraviolet' / 'אולטרה-סגול'; **@איקס / X-rays:** 'X-rays' / 'קרני X'; **@גמא / gamma:** 'gamma' / 'גמא'. Over the bar a thin axis: 'long wavelength' at the left, 'short wavelength' at the right (in Hebrew 'גל ארוך', 'גל קצר', at the same places).
- `c3` «גלי רדיו אינם איטיים מאור, וקרני X אינן מהירות ממנו. לכולם מהירות אחת בריק, והם נבדלים רק באורך הגל.»
  - EN: "Radio waves are not slower than light, and X-rays are not faster. All share one speed in vacuum, and differ only in wavelength."
  - **@איטיים / slower:** a snail glyph over radio and a rocket glyph over X-rays, both struck through. **@אחת / one:** one speed tag spans the whole bar: 'one speed: c' / 'מהירות אחת: c'. **@באורך / wavelength:** only the wave drawings differ: a bracket of one wavelength on radio and on X-rays.
- `c4` «העין רואה מכל זה רק בין 400 ל-700 ננומטר.»
  - EN: "The eye sees only four hundred to seven hundred nanometers."
  - **@העין / eye:** the visible slit opens out into a wide rainbow under the bar (zoom lines from the slit), with ticks '400 nm' and '700 nm' (the unit in Latin, as in the chapter's graph); an eye glyph beside it.
- `c5` «מיד אחרי האדום בא האינפרה-אדום. החלק הקרוב מתנהג כמו אור: השמש מאירה בו, והחומרים מחזירים אותו.»
  - EN: "Just past red comes the infrared. Its near part behaves like light: the Sun shines in it, and materials reflect it."
  - **@האינפרה-אדום / infrared:** just past red the near infrared lights (C.e, label 'near infrared' / 'אינפרה-אדום קרוב'). **@הקרוב / near:** two small pictures in it: the Sun shining (C.flare) and a leaf reflecting (C.c).
- `c6` (hold 0.4 s) «בחלק הרחוק, סביב 10 מיקרומטר, כל גוף בטמפרטורת החדר זורח בעצמו.»
  - EN: "In the far part, around ten micrometers, every body at room temperature glows on its own."
  - **@עשרה / ten:** further along the infrared, a tick at '10 μm' / '10 מיקרומטר' and the label 'thermal infrared' / 'אינפרה-אדום תרמי'. **@זורח / glows:** a cup of tea and a person, both drawn as if through a thermal camera, glow on their own (C.e to C.star). Poster frame for this video is c4 (the opened rainbow under the bar).

**D · A wave and also particles: the photon**

- `T3` (silent, 0.6 s). Section chip: 'A wave and also particles: the photon' / 'גל וגם חלקיקים: הפוטון'.
- `d1` «ועוד דבר: האור נבלע במנות, והן נקראות פוטונים. לכן תמונה באור חלש יוצאת גרעינית, וגלאי של מצלמה סופר מנות.»
  - EN: "One more thing: light is absorbed in portions, called photons. That is why a dim-light photo comes out grainy, and why a camera's detector counts portions."
  - **@במנות / portions:** a dim photo of the street fills grain by grain (seeded random dots, `H.rng`, port of `Campus.sim('t1-photons')`). **@פוטונים / photons:** label 'photons' / 'פוטונים' with one dot ringed (C.star). **@גרעינית / grainy:** the picture stays grainy; tag 'grainy' / 'גרעינית'. **@סופר / counts:** a detector square at the reading-order end counts the dots landing on it: '1, 2, 3...'.
- `d2` «אנרגיית הפוטון שווה לקבוע פלאנק כפול התדירות.»
  - EN: "A photon's energy equals Planck's constant times the frequency."
  - The formula builds symbol by symbol, each with its label: **@אנרגיית / energy:** 'E', 'photon energy' / 'אנרגיית הפוטון'; **@פלאנק / Planck's:** 'h', 'Planck's constant' / 'קבוע פלאנק'; **@התדירות / frequency:** 'f', 'frequency' / 'תדירות': 'E = h · f'.
- `d3` «תדירות גבוהה יותר, פוטון חזק יותר: כחול נושא יותר מאדום. ופוטון אינפרה-אדום תרמי נושא פי 18 פחות מפוטון ירוק.»
  - EN: "Higher frequency, stronger photon: blue carries more than red. And a thermal-infrared photon carries eighteen times less than a green one."
  - Photon tokens (kit: photonToken, size by energy, color by `H.specColor`) in a row in reading order, each with its energy from `H.photonEV` and one unit label for the row, 'electron-volts' / 'אלקטרון-וולט': **@כחול / blue:** blue '2.76' beside red '1.91', blue larger; **@אינפרה-אדום / thermal-infrared:** a thermal-infrared token '0.124', tiny, in C.e; **@שמונה / eighteen:** beside a green token '2.25': the bracket '18 times less' / 'פי 18 פחות'.
- `d4` «לכן אור חזק אינו אור אנרגטי. אור אדום חזק הוא הרבה פוטונים, וכל אחד מהם חלש. כוויית שמש נגרמת מפוטונים של אולטרה-סגול.»
  - EN: "So bright light is not energetic light. Bright red light is many photons, each one weak. Sunburn takes ultraviolet photons."
  - Two beams side by side: **@אדום / red:** a bright red beam made of many small red tokens, tag 'bright, but each one weak' / 'חזק, אבל כל אחד חלש'; **@כוויית / Sunburn:** a faint ultraviolet beam of a few large violet tokens hitting a patch of skin, which reddens; tag 'sunburn' / 'כוויית שמש'.
- `d5` (hold 0.4 s) «והפוטון אינו חלקיק שרוכב על הגל. הגל והפוטונים הם שני תיאורים של אותו אור.»
  - EN: "And a photon is not a particle riding the wave. Wave and photons are two descriptions of the same light."
  - **@שרוכב / riding:** a token riding on a wave is drawn and struck through. **@שני / two:** one beam drawn twice, as a wave and as a stream of tokens, joined by a brace: 'two descriptions of one light' / 'שני תיאורים של אותו אור'.

**E · Light meets matter**

- `T4` (silent, 0.6 s). Section chip: 'Light meets matter' / 'אור פוגש חומר'.
- `e1` «מה קורה לאור שפוגש חומר? הוא מוחזר, עובר דרכו או נבלע. וחלקיקים קטנים מפזרים אותו לכל הכיוונים.»
  - EN: "What happens when light meets matter? It is reflected, transmitted or absorbed. And small particles scatter it in all directions."
  - A beam (C.star) hits a slab (kit: matterSlab, port of `Campus.sim('t1-matter')`), the beam drawn from the left. **@מוחזר / reflected:** part bounces back, 'reflected' / 'מוחזר'; **@עובר / transmitted:** part goes through, 'transmitted' / 'עובר'; **@נבלע / absorbed:** part fades inside the slab, 'absorbed' / 'נבלע'. **@מפזרים / scatter:** a cloud of fine particles beside it sends short rays in all directions, 'scattered' / 'מתפזר'.
- `e2` «החלוקה תלויה בחומר, וגם באורך הגל. עלה מחזיר רק 12% מהאור הירוק, אבל כמחצית מהאינפרה-אדום הקרוב.»
  - EN: "The split depends on the material, and on the wavelength. A leaf reflects only twelve percent of green light, but about half of the near infrared."
  - Bars of a leaf's reflectance by band (C.c bars, the bands on an axis that grows to the right): **@באורך / wavelength:** the axis 'wavelength' / 'אורך גל' lights. **@שנים / twelve:** the green bar rises to '12%'. **@כמחצית / half:** the near-infrared bar rises to about half: 'about half' / 'כמחצית'.
- `e3` (hold 0.5 s) «הצבע של עצם הוא מה שהוא מחזיר מהאור שמאיר אותו. מכונית אדומה בחניון שמואר רק בנורות ירוקות נראית כמעט שחורה.»
  - EN: "An object's color is what it reflects of the light falling on it. A red car under green lamps looks almost black."
  - **@הצבע / color:** a car under white light: white rays in, only red rays back to the eye; label 'color: what it reflects' / 'צבע: מה שהוא מחזיר'. **@אדומה / red:** the lamps turn green (C.c); **@שחורה / black:** the car goes almost black, nothing returns; tag 'almost black' / 'כמעט שחורה'.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). 'Three things to take away' / 'שלושה דברים לקחת' (takeaways) builds in reading order.
- `f1` «שלושה דברים לקחת מהנושא. אחד: גל מתקדם בלי להעביר חומר, והמהירות שלו היא אורך הגל כפול התדירות.»
  - EN: "Three things to take away. One: a wave travels without carrying matter, and its speed is wavelength times frequency."
  - **@אחד / One:** item 1 with a mini rope; **@והמהירות / speed:** the formula 'v = λ · f' beside it.
- `f2` «שניים: אור הוא גל אלקטרומגנטי. כל הספקטרום נע בריק באותה מהירות, ואנרגיית הפוטון גדלה עם התדירות.»
  - EN: "Two: light is an electromagnetic wave. The whole spectrum shares one speed in vacuum, and a photon's energy grows with frequency."
  - **@שניים / Two:** item 2 with a mini spectrum bar and its one speed tag; **@הפוטון / photon's:** a photon token growing as it moves to the right of the bar, 'E = h · f'.
- `f3` (hold 0.5 s) «שלושה: אור שפוגש חומר מוחזר, עובר, נבלע או מתפזר, לפי החומר ולפי אורך הגל.»
  - EN: "Three: light meeting matter is reflected, transmitted, absorbed or scattered, depending on the material and the wavelength."
  - **@שלושה / Three:** item 3 with the mini slab and its four arrows (reflected, transmitted, absorbed, scattered).
- `f4` «האור מוחזר מהמכונית לכל הכיוונים, ורק חלק זעיר ממנו פוגע בלוויין. איך הופכים אותו לתמונה חדה?»
  - EN: "Light leaves the car in all directions, and only a tiny part reaches the satellite. How do you turn it into a sharp image?"
  - The takeaways fade; the side view returns. **@הכיוונים / directions:** light leaves the car as rays in all directions (C.star). **@זעיר / tiny:** only a tiny cone reaches the satellite; the rest fade. **@חדה / sharp:** a sharp-image frame with a question mark at the satellite.
- `f5` (hold 1.6 s) «בנושא הבא: נקב, עדשה ומראה.»
  - EN: "Next: a pinhole, a lens and a mirror."
  - The next-topic card (nextUp): 'Next · Topic 2' / 'הבא · נושא 2', 'From a pinhole in a box to a telescope' / 'מנקב בקופסה לטלסקופ', with three glyphs lighting in reading order: **@נקב / pinhole:** a pinhole box; **@עדשה / lens:** a lens; **@ומראה / mirror:** a concave mirror. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

### `ch08_t2` · סיכום נושא 2: מנקב בקופסה לטלסקופ

37 rows (30 narrated), 505 Hebrew `say` words (2,785 characters without niqqud, 2,997 with); about 4:46 in English and 4:23 in Hebrew. 59 vocalized words (40 forms). Poster: row `e5` at 0.9 (a Cassegrain telescope in cutaway: the light entering the tube, folded by the primary mirror to the small secondary and back through the hole, the unfolded focal length of 13 m drawn beside the 2 m tube, and the car spread over about 15 detectors at the focus).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, b6, b7; C: c1, c2, d1, d2, d3, d4, d5; D: e1, e2, e3, e4, e5; E: e6, f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the topic page's five subsections in order (לשכה אפלה; החזרה ושבירה: חוק סנל; נפיצה; עדשות: מוקד, אורך מוקד וסטיות; מראות, ולמה טלסקופ לווייני בנוי מהן). Suggested outline: "נקב קטן נותן תמונה חדה וחשוכה, ונקב זעיר מטשטש בגלל עקיפה. כדי לקבל גם חד וגם בהיר מכופפים קרניים: בהחזרה או בשבירה, לפי חוק סנל. נפיצה מפרידה צבעים. עדשה מרכזת קרניים למוקד, וגודל הדמות הוא אורך המוקד כפול הזווית. מראה אין לה סטייה כרומטית והיא קלה, ולכן טלסקופ של לוויין בנוי ממראות, מקופלות בתצורת קסגרן."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the title card builds in reading order: kicker 'Chapter 8 · Topic 2 · Summary' / 'פרק 8 · נושא 2 · סיכום', title 'From a pinhole in a box to a telescope' / 'מנקב בקופסה לטלסקופ'.
- `s1` (hold 0.3 s) «סיכום הנושא השני: איך אוספים את האור לתמונה חדה?»
  - EN: "Topic two in brief: how do you gather light into a sharp image?"
  - The question under the title: 'How do you gather light into a sharp image?' / 'איך אוספים את האור לתמונה חדה?'. A tiny cone of light from the previous video's last frame hangs over it.

**A · The camera obscura: sharp or bright**

- `a1` «כדי לקבל תמונה צריך לסדר את האור: שהאור מכל נקודה ברחוב ינחת בנקודה משלו.»
  - EN: "To make an image, light has to be sorted: each point of the street to a point of its own."
  - The title lifts. Three points of the street (a tree, a car, a lamp post; dots in C.b) on the left, a blank screen on the right (the ray direction is part of the diagram and is not mirrored). **@לסדר / sorted:** without anything between them, each point sprays rays over the whole screen: a grey wash, tag 'no image' / 'אין תמונה'. **@נקודה / point:** one ray per point is picked out and lands on a point of its own (the three landing points ringed).
- `a2` «הדרך הוותיקה ביותר היא לשכה אפלה: קופסה חשוכה ובה נקב קטן. האור נע בקווים ישרים, ועל הדופן שמול הנקב נוצרת דמות הפוכה.»
  - EN: "The oldest way is the camera obscura: a dark box with a small hole. Light travels straight, so an upside-down image forms on the back wall."
  - **@קופסה / box:** a dark box (kit: pinholeBox, port of `pinholeDraw()` in `Campus.sim('t2-pinhole')`) closes around the screen. **@נקב / hole:** a small hole in its front wall. **@ישרים / straight:** straight rays from the top and bottom of a tree cross at the hole. **@הפוכה / upside-down:** the tree appears upside down on the back wall; label 'upside-down image' / 'דמות הפוכה'.
- `a3` «מקטינים את הנקב מ-8 מילימטר לחצי מילימטר: הדמות מתחדדת, אבל נכנס פי 256 פחות אור.»
  - EN: "Shrink the hole from eight millimeters to half a millimeter: the image sharpens, but two hundred fifty-six times less light gets in."
  - Two boxes side by side in reading order with hole chips '8 mm' / '8 מ״מ' and '0.5 mm' / '0.5 מ״מ'. **@מקטינים / Shrink:** the hole of the second box shrinks to its size. **@מתחדדת / sharpens:** its image sharpens (the blur disc of each point shrinks, as `phBlur()` gives). **@פחות / less:** it darkens; a bracket between the two images: '256 times less light' / 'פי 256 פחות אור' (the area ratio (8 / 0.5)²).
- `a4` «ונקב קטן יותר אינו תמיד טוב יותר: בנקב זעיר באמת הדמות שוב מיטשטשת. זו עקיפה.»
  - EN: "And smaller is not always better: a truly tiny hole blurs the image again. That is diffraction."
  - **@זעיר / tiny:** a third box with a hole much smaller still: its image blurs again, the points spreading into soft rings (C.d). **@עקיפה / diffraction:** the word 'diffraction' / 'עקיפה' with a small Airy spot (kit: airySpot); a small graph of blur against hole size with its best point marked.
- `a5` (hold 0.4 s) «חד או בהיר, לא שניהם. כדי לקבל גם וגם צריך פתח גדול, וצריך לכופף את הקרניים.»
  - EN: "Sharp or bright, not both. For both you need a wide opening, and rays that bend."
  - **@חד / Sharp:** two chips facing each other, 'sharp' / 'חד' and 'bright' / 'בהיר', with an 'or' between them ('or' / 'או'). **@לכופף / bend:** the front wall opens wide and two rays bend toward one point (curved arrows, C.a); tag 'bend the rays' / 'לכופף את הקרניים'.

**B · Reflection and refraction: Snell's law**

- `T1` (silent, 0.6 s). Section chip: 'Reflection and refraction: Snell's law' / 'החזרה ושבירה: חוק סנל'.
- `b1` «דרך אחת לכופף קרן: להחזיר אותה. לפי חוק ההחזרה, זווית ההחזרה שווה לזווית הפגיעה, ושתיהן נמדדות מהאנך.»
  - EN: "One way to bend a ray: reflect it. By the law of reflection, the angle of reflection equals the angle of incidence, both measured from the normal."
  - A flat mirror line with a dashed normal (kit: snellView, port of `snellDraw()` in `Campus.sim('t2-snell')`). **@להחזיר / reflect:** a ray comes in and bounces off. **@שווה / equals:** its two angles from the normal light with arcs (angleArc) and a tag 'equal' / 'שוות'. **@מהאנך / normal:** the dashed normal flashes, 'the normal' / 'האנך'.
- `b2` «הדרך השנייה: שבירה. בתוך חומר האור איטי יותר, לפי מקדם השבירה שלו: 1.33 במים, 1.5 בזכוכית.»
  - EN: "The other way: refraction. Inside a material light is slower, by its refractive index: one point three three in water, one point five in glass."
  - The mirror becomes a boundary between air (above) and a material (below). **@שבירה / refraction:** a ray crosses and bends. **@איטי / slower:** inside the material wave crests crowd together and slow; a speed chip drops. Two index chips in reading order: **@במים / water:** 'water n = 1.33' / 'מים n = 1.33'; **@בזכוכית / glass:** 'glass n = 1.5' / 'זכוכית n = 1.5' (the 'n = ...' part in an LTR run).
- `b3` «קרן שחוצה את הגבול בזווית מסתובבת, כמו עגלה שגלגל אחד שלה עולה על חול.»
  - EN: "A ray crossing the boundary at an angle turns, like a cart with one wheel on sand."
  - **@מסתובבת / turns:** the ray turns at the boundary (its arc pulses). **@עגלה / cart:** a cart (kit: cartIcon) rolls toward the boundary at an angle; its first wheel reaches the sand band and slows, and the cart swings toward the normal.
- `b4` «חוק סנל: מקדם השבירה הראשון כפול סינוס זווית הפגיעה, שווה למקדם השני כפול סינוס זווית השבירה.»
  - EN: "Snell's law: the first index times the sine of the angle of incidence equals the second index times the sine of the angle of refraction."
  - Snell's law builds symbol by symbol in F.NUM, the same in both versions: **@הראשון / first:** 'n₁'; **@הפגיעה / incidence:** 'sin θ₁', the incidence arc lit; **@השני / second:** '= n₂'; **@השבירה / refraction:** 'sin θ₂', the refraction arc lit: 'n₁ sin θ₁ = n₂ sin θ₂'. Word labels under the symbols per language.
- `b5` «דוגמה: מאוויר למים ב-30 מעלות. סינוס 30 הוא חצי, חלקי 1.33: הקרן יוצאת ב-22 מעלות, קרוב יותר לאנך.»
  - EN: "Air into water at thirty degrees: sine thirty is one half, divided by one point three three. The ray leaves at twenty-two degrees, closer to the normal."
  - The worked example on the boundary, air above, water below: **@בשלושים / thirty:** the incoming ray at 30 degrees (arc label '30°' inside the diagram, which is not text next to Hebrew). **@חצי / half:** the line 'sin 30° = 0.5' and then '0.5 ÷ 1.33' builds beside it. **@בעשרים / twenty-two:** the refracted ray at 22 degrees, drawn closer to the normal; chip 'closer to the normal' / 'קרוב יותר לאנך'.
- `b6` «ביציאה מזכוכית הקרן מתרחקת מהאנך. ומעבר לזווית הקריטית, 41.8 מעלות, כל האור מוחזר פנימה.»
  - EN: "Leaving glass, the ray bends away from the normal. Past the critical angle, forty-one point eight degrees, all the light is reflected back in."
  - The diagram flips the media: glass below, air above, the ray going up. **@מתרחקת / away:** the ray leaving the glass bends away from the normal. **@הקריטית / critical:** the angle grows to the critical angle, '41.8°' on its arc; the outgoing ray lies along the boundary. **@מוחזר / reflected:** past it, all the light reflects back into the glass (the ray bright, C.star); tag 'total internal reflection' / 'החזרה פנימית מלאה'.
- `b7` (hold 0.4 s) «ומה עם הצבע? המהירות ואורך הגל קטנים, אבל התדירות נשמרת. ירוק נשאר ירוק.»
  - EN: "And the color? Speed and wavelength shrink, but the frequency stays. Green stays green."
  - A green ray crossing into glass, its crests drawn. **@קטנים / shrink:** the crests inside crowd closer: 'wavelength' / 'אורך גל' and 'speed' / 'מהירות' chips shrink. **@התדירות / frequency:** a frequency counter on each side keeps the same number. **@ירוק / Green:** the ray stays green on both sides; tag 'green stays green' / 'ירוק נשאר ירוק'.

**C · Dispersion**

- `T2` (silent, 0.6 s). Section chip: 'Dispersion' / 'נפיצה'.
- `c1` «מקדם השבירה תלוי מעט באורך הגל: כחול נשבר קצת יותר מאדום. זו נפיצה.»
  - EN: "The index depends slightly on wavelength: blue bends a little more than red. That is dispersion."
  - A white ray into a block of glass (kit: prismFan, the indices of N-BK7 from the chapter's `nBK7()`). **@כחול / blue:** it splits slightly: blue bends a little more than red (colors from `H.specColor`); index chips 'blue 1.5224', 'red 1.5143' with the words per language. **@נפיצה / dispersion:** the word 'dispersion' / 'נפיצה'.
- `c2` (hold 0.4 s) «לכן מנסרה פורשת אור לבן למניפה של צבעים. לתמונה חדה, זו בעיה.»
  - EN: "So a prism fans white light into colors. For a sharp image, that is a problem."
  - **@מנסרה / prism:** the block becomes a prism (port of `prismGeo()` and `trace()` in `Campus.sim('t2-prism')`); white light fans into a rainbow on a screen. **@בעיה / problem:** through a lens the same fan blurs a white point into a colored smear; tag 'a problem for a sharp image' / 'בעיה לתמונה חדה' (C.d).

**D · Lenses: focus, focal length and aberrations**

- `T3` (silent, 0.6 s). Section chip: 'Lenses: focus, focal length and aberrations' / 'עדשות: מוקד, אורך מוקד וסטיות'. A converging lens (kit: lensView, port of `lensDraw()` in `Campus.sim('t2-lens')`); light from the left, as in the simulation.
- `d1` «עדשה מרכזת שוברת קרניים מקבילות אל נקודה אחת, המוקד. המרחק מהעדשה אל המוקד הוא אורך המוקד.»
  - EN: "A converging lens bends parallel rays to one point, the focus. The distance from lens to focus is the focal length."
  - **@מקבילות / parallel:** five parallel rays (C.star) arrive from the left. **@המוקד / focus:** they bend through the lens and meet at one point, 'focus' / 'מוקד'. **@אורך / focal:** a bracket from lens to focus, 'focal length f' / 'אורך מוקד f'.
- `d2` «קרניים שמגיעות בזווית נפגשות בנקודה אחרת. כל כיוון מקבל נקודה משלו, וזו התמונה.»
  - EN: "Rays arriving at an angle meet at another point. Every direction gets its own point: that is the image."
  - **@בזווית / angle:** a second bundle arrives tilted; it meets at a point below the focus, in the same focal plane. **@כיוון / direction:** a third bundle at another angle meets at a third point. **@התמונה / image:** the three points join into a small image of three dots; label 'every direction, its own point' / 'לכל כיוון נקודה משלו'.
- `d3` «הכלל: גודל הדמות שווה לאורך המוקד כפול הזווית.»
  - EN: "The rule: image size equals focal length times angle."
  - The rule builds as a formula with word labels: **@גודל / size:** 'image size' / 'גודל הדמות'; **@לאורך / focal:** '= f' with 'focal length' / 'אורך מוקד'; **@הזווית / angle:** '× θ' with 'angle' / 'זווית'; the angle and the image size light on the diagram.
- `d4` «מכונית ברוחב 1.8 מטר, ממרחק 500 ק״מ, היא זווית של 3.6 מיליוניות. באורך מוקד של 20 ס״מ הדמות שלה היא עשירית מגלאי אחד. צריך מטרים רבים.»
  - EN: "A car one point eight meters wide, five hundred kilometers away, spans three point six millionths. With a twenty-centimeter focal length its image is a tenth of one detector. You need many meters."
  - **@שלוש / three:** chip 'a car: 3.6 millionths of a radian' / 'מכונית: 3.6 מיליוניות רדיאן'. **@עשרים / twenty-centimeter:** a lens with a 20 cm focal length (the bracket '20 cm' / '20 ס״מ'); at its focus a detector square is magnified (lensInset) and the car's image is a tiny dot a tenth of its width; tag 'a tenth of one detector' / 'עשירית מגלאי אחד'. **@רבים / many:** the focal length bracket stretches off the frame; tag 'many meters' / 'מטרים רבים'.
- `d5` (hold 0.4 s) «ולעדשה יש סטיות. סטייה כדורית: השוליים שוברים חזק מדי. סטייה כרומטית: כל צבע מתמקד במקום אחר.»
  - EN: "And lenses have aberrations. Spherical: the edges bend too strongly. Chromatic: each color focuses somewhere else."
  - Two small lens diagrams side by side in reading order: **@כדורית / Spherical:** rays near the edge focus short of the central rays, 'spherical aberration' / 'סטייה כדורית'; **@כרומטית / Chromatic:** blue, green and red each focus at a different distance, 'chromatic aberration' / 'סטייה כרומטית' (C.d tags).

**E · Mirrors, and why a satellite telescope is built from them**

- `T4` (silent, 0.6 s). Section chip: 'Mirrors, and why a satellite telescope is built from them' / 'מראות, ולמה טלסקופ לווייני בנוי מהן'.
- `e1` «מראה קעורה מרכזת אור כמו עדשה, ויש לה ארבעה יתרונות. אין לה סטייה כרומטית: ההחזרה זהה בכל אורך גל.»
  - EN: "A concave mirror focuses light like a lens, with four advantages. No chromatic aberration: reflection is the same at every wavelength."
  - **@מראה / mirror:** a concave mirror (kit: mirrorView) brings parallel rays to a focus in front of it. **@ארבעה / four:** a list of four advantages appears in reading order with number chips, the first one lit: **@כרומטית / chromatic:** blue, green and red rays meet at the same focus; item 1 'no chromatic aberration' / 'בלי סטייה כרומטית'.
- `e2` «מלטשים בה רק צד אחד. היא קלה: חלולה מבפנים ונתמכת מאחור. והיא מחזירה גם אורכי גל שזכוכית בולעת.»
  - EN: "Only one side is polished. It is light: hollow inside, supported from behind. And it reflects wavelengths that glass absorbs."
  - The list continues: **@צד / one:** item 2, a mirror blank with only its front face shining: 'one side polished' / 'מלטשים צד אחד'; **@קלה / light:** item 3, the mirror in cutaway, hollow with a honeycomb and supports behind: 'light' / 'קלה'; **@בולעת / absorbs:** item 4, an infrared ray (C.e) that a glass lens swallows but the mirror reflects: 'reflects what glass absorbs' / 'מחזירה גם מה שזכוכית בולעת'.
- `e3` «לכן הטלסקופים הגדולים בנויים ממראות: 2.4 מטר בהאבל, 6.5 בג׳יימס וב. וכמה אור מוחזר תלוי בציפוי.»
  - EN: "So big telescopes are mirrors: two point four meters in Hubble, six point five in James Webb. And how much they reflect depends on the coating."
  - Two mirror discs to scale side by side with a person for scale: **@בהאבל / Hubble:** 'Hubble 2.4 m' / 'Hubble, 2.4 מטר'; **@וב / Webb:** 'James Webb 6.5 m' / 'James Webb, 6.5 מטר' (segments, gold). **@בציפוי / coating:** a small bar of reflectance by coating (aluminium, silver, gold) against wavelength; tag 'it depends on the coating' / 'תלוי בציפוי'.
- `e4` «ואורך המוקד? בטלסקופ קסגרן המראה הראשית שולחת את האור אל מראה משנית קטנה, והיא מחזירה אותו דרך חור במראה הראשית.»
  - EN: "And the focal length? In a Cassegrain telescope the primary mirror sends the light to a small secondary, which returns it through a hole in the primary."
  - A Cassegrain telescope in cutaway (kit: cassegrain, port of `csGeo()` and `csDraw()` in `Campus.sim('t2-cassegrain')`). **@הראשית / primary:** light enters the tube and hits the large primary mirror, 'primary' / 'ראשית'. **@משנית / secondary:** it goes up to the small secondary, 'secondary' / 'משנית'. **@חור / hole:** it comes back down through a hole in the primary to the detector.
- `e5` «הדרך מקופלת: אורך מוקד של 13 מטר נכנס לטלסקופ של קצת יותר משני מטרים, והמכונית מתפרשת על כ-15 גלאים.»
  - EN: "The path is folded: thirteen meters of focal length fit in a telescope just over two meters long, and the car spreads over some fifteen detectors."
  - **@מקופלת / folded:** the folded path unfolds into a straight dashed line beside the tube: '13 m focal length' / 'אורך מוקד 13 מטר' against 'a tube just over 2 m' / 'צינור של קצת יותר מ-2 מטר'. **@שלושה / thirteen:** the bracket pulses. **@כחמישה / fifteen:** at the focus (lensInset) a row of detectors with the car's image spread over about 15 of them; tag 'about 15 detectors' / 'כ-15 גלאים'. Poster frame.
- `e6` (hold 0.5 s) «והטלסקופ אינו דוחס אור משטח של קילומטרים. הוא אוסף רק את מה שנכנס בפתח שלו.»
  - EN: "And a telescope does not squeeze light from kilometers of ground. It collects only what enters its opening."
  - **@דוחס / squeeze:** a wide funnel from kilometers of ground into the tube is drawn and struck through (strike, C.d). **@בפתח / opening:** only the beam the size of the opening enters the tube (C.star); tag 'only what enters the opening' / 'רק מה שנכנס בפתח'.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). 'Three things to take away' / 'שלושה דברים לקחת' builds in reading order.
- `f1` «שלושה דברים לקחת מהנושא. אחד: נקב כופה בחירה בין חד לבהיר. כדי לקבל גם וגם מכופפים קרניים, בהחזרה או בשבירה.»
  - EN: "Three things to take away. One: a pinhole forces a choice, sharp or bright. For both, bend the rays, by reflection or refraction."
  - **@אחד / One:** item 1 with the pinhole box and the chip 'sharp or bright' / 'חד או בהיר'; **@מכופפים / bend:** two bent rays beside it, one reflected and one refracted.
- `f2` «שניים: לפי חוק סנל, קרן שנכנסת לחומר צפוף יותר מתקרבת לאנך. ומקדם השבירה תלוי מעט באורך הגל: נפיצה.»
  - EN: "Two: by Snell's law, a ray entering a denser material bends toward the normal. And the index depends slightly on wavelength: dispersion."
  - **@שניים / Two:** item 2 with the Snell diagram, the ray bending toward the normal; **@נפיצה / dispersion:** a mini prism with its fan.
- `f3` (hold 0.5 s) «שלושה: גודל הדמות הוא אורך המוקד כפול הזווית. וטלסקופ של לוויין בנוי ממראות, מקופלות בתצורת קסגרן.»
  - EN: "Three: image size is focal length times angle. And a satellite's telescope is built from mirrors, folded as a Cassegrain."
  - **@שלושה / Three:** item 3 with 'image size = f × θ' (the formula in Latin; the words per language); **@ממראות / mirrors:** the mini Cassegrain.
- `f4` (hold 1.6 s) «יש לנו תמונה חדה. אבל איזה אור הטלסקופ אוסף, ומה האור הזה מספר? זה הנושא הבא.»
  - EN: "Now we have a sharp image. But which light does the telescope collect, and what does it tell? That is the next topic."
  - **@חדה / sharp:** the three-point image from d2, now sharp. **@איזה / which:** a question mark over the spectrum bar: which light? **@הבא / next:** the next-topic card (nextUp): 'Next · Topic 3' / 'הבא · נושא 3', 'Which light to measure' / 'איזה אור מודדים'. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

### `ch08_t3` · סיכום נושא 3: איזה אור מודדים

36 rows (29 narrated), 497 Hebrew `say` words (2,845 characters without niqqud, 3,039 with); about 4:36 in English and 4:19 in Hebrew. 45 vocalized words (32 forms). Poster: row `d3` at 0.9 (the same landscape twice, side by side: in true color (green fields, a dark river) and in false color (the healthy field bright red, the river almost black), with the band-to-color key between them (near infrared to red, red to green, green to blue)).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, c1, c2; C: c3, c4, d1, d2, d3; D: d4, d5, d6, e1, e2; E: e3, e4, f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the topic page's five subsections in order (חישה מרחוק ומקור האנרגיה; האטמוספרה: פיזור, בליעה וחלונות; חתימה ספקטרלית; ערוצים, צבע אמיתי וצבע כוזב; ארבעה סוגי רזולוציה). The green reflectance of vegetation is said as 11 %, as on this topic page (topic 1 says 12 %). Suggested outline: "מצלמה היא מטע״ד פסיבי: עד כ-3 מיקרומטר היא רואה אור שמש מוחזר, ומעל כ-5 את החום של הקרקע, גם בלילה. האטמוספרה מפזרת ובולעת, וערוצי הלוויין יושבים בחלונות. לכל חומר חתימה ספקטרלית, ובצבע כוזב צמחייה בריאה אדומה. ארבעה סוגי רזולוציה מתחרים על אותו אור."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the title card builds in reading order: kicker 'Chapter 8 · Topic 3 · Summary' / 'פרק 8 · נושא 3 · סיכום', title 'Which light to measure' / 'איזה אור מודדים'.
- `s1` (hold 0.3 s) «סיכום הנושא השלישי: איזה אור כדאי למדוד, ומה הוא מספר?»
  - EN: "Topic three in brief: which light is worth measuring, and what does it tell?"
  - The question under the title: 'Which light is worth measuring, and what does it tell?' / 'איזה אור כדאי למדוד, ומה הוא מספר?'. The spectrum bar from topic 1 lies faintly behind it.

**A · Remote sensing and where the energy comes from**

- `a1` «חישה מרחוק: להשיג מידע על עצם בלי לגעת בו. מלוויין עושים את זה בגלים אלקטרומגנטיים.»
  - EN: "Remote sensing: learning about something without touching it. From a satellite, with electromagnetic waves."
  - The title lifts; the side view (ground at the bottom, satellite at the top). **@לגעת / touching:** a hand reaching toward the ground is struck through; tag 'without touching' / 'בלי לגעת'. **@בגלים / waves:** waves (C.a) rise from the ground to the satellite; label 'remote sensing' / 'חישה מרחוק'.
- `a2` «לקרינה יש שני מקורות. הראשון: אור שמש שהקרקע מחזירה. השני: חום שהקרקע פולטת בעצמה.»
  - EN: "The radiation has two sources. One: sunlight that the ground reflects. Two: heat that the ground itself emits."
  - **@שמש / sunlight:** a Sun disc at the upper corner (C.flare) sends rays down; they bounce off the ground and up to the satellite: 'reflected sunlight' / 'אור שמש מוחזר'. **@חום / heat:** the ground itself glows faintly (C.e) and sends wavy lines up: 'heat the ground emits' / 'חום שהקרקע פולטת'.
- `a3` «הכלל: עד כ-3 מיקרומטר רואים אור שמש מוחזר. מעל כ-5 מיקרומטר רואים את החום של כדור הארץ.»
  - EN: "The rule: up to about three micrometers you see reflected sunlight. Above about five micrometers, the Earth's own heat."
  - A graph (kit: sourcesGraph, port of `Campus.sim('t3-sources')`; `H.reflRad` and `H.emitRad`, log axes, wavelength growing to the right, not mirrored): the reflected-sunlight curve in C.flare and the emitted-heat curve in C.e. **@כשלושה / three:** the region up to about 3 μm shades C.flare, 'reflected sunlight' / 'אור שמש מוחזר'. **@כחמישה / five:** the region above about 5 μm shades C.e, 'the Earth's heat' / 'החום של כדור הארץ'. The ticks are '3 μm' and '5 μm' in both versions, inside the graph.
- `a4` «ב-10 מיקרומטר החום חזק פי 500 בערך מהאור המוחזר. ובלילה האור המוחזר נעלם והחום נשאר: מצלמה תרמית מצלמת גם בחושך.»
  - EN: "At ten micrometers the heat is about five hundred times the reflected light. And at night the reflected light is gone but the heat stays: a thermal camera works in the dark."
  - **@חמש / five:** a marker at 10 μm on the graph; between the two curves a bracket 'about 500 times' / 'פי 500 בערך'. **@ובלילה / night:** night falls on the side view: the reflected rays fade, the C.flare curve drops away; the heat curve stays. **@תרמית / thermal:** a thermal picture of the street at night (cars and roads glowing, C.e to C.star); tag 'thermal camera, in the dark' / 'מצלמה תרמית, בחושך'.
- `a5` (hold 0.4 s) «המכשיר שבשבילו בנו את הלוויין הוא המטע״ד. מטע״ד פסיבי קולט קרינה שמקור אחר יצר. מטע״ד אקטיבי, כמו מכ״ם, משדר וקולט את ההחזר.»
  - EN: "The instrument a satellite is built for is its payload. A passive payload collects radiation another source made. An active one, like radar, transmits and collects the echo."
  - **@המטעד / payload:** the satellite opens: its instrument box lit, 'payload' / 'מטע״ד'. Two cards in reading order: **@פסיבי / passive:** a camera receiving sunlight from the ground, 'passive' / 'פסיבי'; **@אקטיבי / active:** a radar dish (radarDish, chapter 2 kit) sending a pulse down and catching the echo, 'active' / 'אקטיבי'.

**B · The atmosphere: scattering, absorption and windows**

- `T1` (silent, 0.6 s). Section chip: 'The atmosphere: scattering, absorption and windows' / 'האטמוספרה: פיזור, בליעה וחלונות'.
- `b1` «בדרך האור חוצה את האטמוספרה פעמיים, וקורים לו שני דברים.»
  - EN: "On its way the light crosses the atmosphere twice, and two things happen to it."
  - The side view with a thin atmosphere band (C.muted gradient, tag 'not to scale' / 'לא בקנה מידה'). **@פעמיים / twice:** a sun ray crosses it down to the ground and again up to the satellite; two small numbers '1' and '2' on the crossings.
- `b2` «פיזור: האור פוגע במולקולה ומשנה כיוון. אור כחול מתפזר פי 9 בערך מאור אדום. לכן השמיים כחולים, והערוץ הכחול הוא המעורפל ביותר.»
  - EN: "Scattering: light hits a molecule and changes direction. Blue scatters about nine times more than red, so the sky is blue and the blue band is the haziest."
  - **@פיזור / Scattering:** the ray hits a molecule (a small dot) and goes off in a new direction; label 'scattering' / 'פיזור'. **@תשעה / nine:** two bars: blue scattered against red, the blue one about nine times taller; tag 'about 9 times' / 'פי 9 בערך'. **@השמיים / sky:** the sky above the street turns blue; a small blue-band tile of the street looks hazy (C.muted veil).
- `b3` «בליעה: כל גז בולע אורכי גל מסוימים. אוזון בולע את האולטרה-סגול. אדי מים ופחמן דו-חמצני בולעים פסים שלמים באינפרה-אדום.»
  - EN: "Absorption: each gas swallows certain wavelengths. Ozone, the ultraviolet. Water vapor and carbon dioxide, whole bands of infrared."
  - **@בליעה / Absorption:** the label 'absorption' / 'בליעה'. The transmission graph (kit: transGraph, port of `windowsDraw()` in `Campus.sim('t3-windows')`; `H.trans` and `H.tauParts`, wavelength to the right) draws in; gaps are cut into it by gas: **@אוזון / Ozone:** 'ozone' / 'אוזון' takes the ultraviolet on the left; **@אדי / vapor:** 'water vapor' / 'אדי מים' and 'CO₂' take whole infrared bands (the absorbed parts shaded C.d).
- `b4` «מה שנשאר פתוח הם החלונות האטמוספריים, ואת ערוצי הלוויין בוחרים בתוכם.»
  - EN: "What stays open are the atmospheric windows, and a satellite's bands are chosen inside them."
  - **@החלונות / windows:** what stays high is shaded C.c and labelled 'atmospheric windows' / 'חלונות אטמוספריים' (the names of the windows from `H.windowName`). **@ערוצי / bands:** a satellite's bands drop in as narrow bars, each inside a window.
- `b5` (hold 0.4 s) «ועננים חוסמים את האור הנראה. בממוצע הם מכסים כשני שלישים מכדור הארץ, ולכן לוויין צילום אופטי מחכה לשמיים בהירים.»
  - EN: "And clouds block visible light. On average they cover about two thirds of the Earth, so an optical satellite waits for clear sky."
  - **@ועננים / clouds:** a cloud layer slides over the side view and blocks the visible rays (C.d). **@שלישים / thirds:** a globe with clouds over two thirds of it; chip 'about two thirds' / 'כשני שלישים'; a satellite waiting with a clock glyph for a clear patch.

**C · The spectral signature**

- `T2` (silent, 0.6 s). Section chip: 'The spectral signature' / 'חתימה ספקטרלית'.
- `c1` «כל חומר מחזיר כל אורך גל אחרת. העקומה הזאת היא החתימה הספקטרלית שלו, כמו טביעת אצבע.»
  - EN: "Every material reflects each wavelength differently. That curve is its spectral signature, like a fingerprint."
  - A reflectance graph (kit: sigGraph, port of `sigDraw()` in `Campus.sim('t3-signature')`; `H.refl`, wavelength 0.4 to 2.5 μm to the right). **@אחרת / differently:** three curves draw in, each a different shape: vegetation (C.c), soil (C.b), water (C.a). **@החתימה / signature:** a fingerprint glyph beside the vegetation curve; label 'spectral signature' / 'חתימה ספקטרלית'.
- `c2` «צמחייה מחזירה רק 5% באדום, 11% בירוק, ומעט אחרי 0.7 מיקרומטר היא מזנקת: כמעט חצי מהאינפרה-אדום הקרוב.»
  - EN: "Vegetation reflects only five percent in red, eleven in green, and just past zero point seven micrometers it jumps: almost half of the near-infrared."
  - The vegetation curve alone, with dots: **@חמישה / five:** red '5%'; **@אחד / eleven:** green '11%'; **@מזנקת / jumps:** just past 0.7 μm the curve leaps (the step pulses, C.c); **@חצי / half:** the near-infrared plateau 'almost half' / 'כמעט חצי'.
- `c3` «מים בולעים את האינפרה-אדום. שלג לבן בנראה, אבל כהה ב-1.6 מיקרומטר: כך מבדילים בין שלג לענן.»
  - EN: "Water absorbs the infrared. Snow is white in the visible but dark at one point six micrometers: that tells snow from cloud."
  - **@מים / Water:** the water curve falls to almost zero in the infrared (C.a); **@שלג / Snow:** the snow curve (white) is high in the visible and dips at 1.6 μm, where a cloud curve stays bright; **@לענן / cloud:** two tiles side by side in reading order at 1.6 μm: snow dark, cloud bright: 'snow' / 'שלג', 'cloud' / 'ענן'.
- `c4` (hold 0.4 s) «מצלמה מודדת את זה בכמה ערוצים ספקטרליים: 11 ב-Landsat, 13 ב-Sentinel-2. כל פיקסל מקבל ערך לכל ערוץ.»
  - EN: "A camera measures this in several spectral bands: eleven on Landsat, thirteen on Sentinel Two. Each pixel gets a value per band."
  - **@ערוצים / bands:** narrow band bars drop onto the graph, like the satellite's bands. Two band-count chips in reading order: **@אחד / eleven:** 'Landsat: 11'; **@שלושה / thirteen:** 'Sentinel-2: 13'. **@פיקסל / pixel:** one pixel of a field opens into a short column of numbers, one per band.

**D · Bands, true color and false color**

- `T3` (silent, 0.6 s). Section chip: 'Bands, true color and false color' / 'ערוצים, צבע אמיתי וצבע כוזב'.
- `d1` «למסך יש שלושה צבעים: אדום, ירוק וכחול. בצבע אמיתי כל ערוץ מוצג בצבע שלו.»
  - EN: "A screen has three colors: red, green and blue. In true color each band is shown in its own color."
  - **@שלושה / three:** a screen with three light guns: red, green, blue (pure display colors). **@אמיתי / true:** the landscape (kit: landscapeTile, port of `landscape()` in `Campus.sim('t3-falsecolor')`) in true color: the red band to red, green to green, blue to blue; label 'true color' / 'צבע אמיתי'.
- `d2` «בצבע כוזב מציגים ערוץ שהעין לא רואה: האינפרה-אדום הקרוב באדום, האדום בירוק, והירוק בכחול.»
  - EN: "In false color you show a band the eye cannot see: near-infrared in red, red in green, green in blue."
  - The key between bands and screen colors (three arrows drawn as shapes, not as characters): **@כוזב / false:** label 'false color' / 'צבע כוזב'; **@האינפרה-אדום / near-infrared:** near infrared to red; **@האדום / green:** red to green; **@בכחול / blue:** green to blue. The landscape re-colors.
- `d3` «לכן שדה בריא נדלק באדום בוהק, ונהר כמעט שחור: מים בולעים את האינפרה-אדום.»
  - EN: "So a healthy field lights up bright red, and a river is almost black: water absorbs the infrared."
  - The two landscapes side by side (the true-color one at the reading-order start; the pictures themselves are maps and are not flipped). **@שדה / field:** the healthy field turns bright red, ringed; **@ונהר / river:** the river turns almost black, ringed; tag 'water absorbs the infrared' / 'מים בולעים את האינפרה-אדום'. Poster frame.
- `d4` «אדום כאן פירושו צמחייה בריאה, לא אש. והנתונים אמיתיים ומדודים: רק הצבעים הוחלפו.»
  - EN: "Red here means healthy plants, not fire. And the data are real and measured: only the colors were swapped."
  - **@אש / fire:** a fire glyph next to the red field, struck through; tag 'healthy plants' / 'צמחייה בריאה'. **@אמיתיים / real:** a ruler and a check mark: 'real, measured data' / 'נתונים אמיתיים ומדודים'; **@הוחלפו / swapped:** only the color key swaps (the three arrows cross over).
- `d5` «מספר אחד לכל פיקסל מסכם את זה, מדד הצמחייה NDVI: אינפרה-אדום קרוב פחות אדום, חלקי אינפרה-אדום קרוב ועוד אדום.»
  - EN: "One number per pixel sums it up, the vegetation index NDVI: near-infrared minus red, divided by near-infrared plus red."
  - **@מדד / index:** the label 'vegetation index NDVI' / 'מדד הצמחייה NDVI'. The formula builds in F.NUM, the same in both versions: **@פחות / minus:** 'NIR − Red' over the line; **@ועוד / plus:** 'NIR + Red' under it.
- `d6` (hold 0.4 s) «עלה בריא: 48 פחות 5 הם 43, חלקי 53: בערך 0.8. אדמה חשופה: כ-0.1. מים: שלילי.»
  - EN: "A healthy leaf: forty-eight minus five is forty-three, divided by fifty-three: about zero point eight. Bare soil: about zero point one. Water: negative."
  - Three cards in reading order with the numbers: **@הם / forty-three:** a leaf: '(48 − 5) ÷ (48 + 5) = 43 ÷ 53'; **@שמונה / eight:** 'about 0.8' / 'בערך 0.8' (C.c); **@אדמה / soil:** bare soil 'about 0.1' / 'כ-0.1' (C.b); **@מים / Water:** water 'negative' / 'שלילי' (C.a). An NDVI color bar from negative to 1 under them, the three values marked.

**E · Four kinds of resolution**

- `T4` (silent, 0.6 s). Section chip: 'Four kinds of resolution' / 'ארבעה סוגי רזולוציה'.
- `e1` «רזולוציה היא היכולת להפריד בין דברים, ויש ארבעה סוגים. מרחבית: הפרט הקטן ביותר על הקרקע. ספקטרלית: כמה ערוצים, וכמה הם צרים.»
  - EN: "Resolution means telling things apart, and there are four kinds. Spatial: the smallest detail on the ground. Spectral: how many bands, and how narrow."
  - **@ארבעה / four:** four tiles in reading order (kit: resTiles), each with a small picture. **@מרחבית / Spatial:** 'spatial' / 'מרחבית': a car seen at two pixel sizes. **@ספקטרלית / Spectral:** 'spectral' / 'ספקטרלית': a few wide bands against many narrow ones.
- `e2` «רדיומטרית: כמה רמות בהירות. זמנית: כל כמה זמן חוזרים לאותו מקום.»
  - EN: "Radiometric: how many brightness levels. Temporal: how often you return to the same place."
  - **@רדיומטרית / Radiometric:** 'radiometric' / 'רדיומטרית': a grey ramp with few steps against many (kit: grayRamp). **@זמנית / Temporal:** 'temporal' / 'זמנית': a calendar strip (calendarStrip) with revisit days marked.
- `e3` «הן מתחרות על אותו אור. ערוץ צר אוסף פחות אור, ולכן צריך פיקסל גדול יותר: 34 ס״מ בערוץ הרחב, ופי 4 בערוצים הצרים.»
  - EN: "They compete for the same light. A narrow band collects less, so it needs a bigger pixel: thirty-four centimeters in the wide band, four times that in the narrow ones."
  - **@מתחרות / compete:** the four tiles share one light gauge at the top; pulling one tile drains the others. **@צר / narrow:** a narrow band bar collects a thin trickle of photons (C.star dots); **@ופי / four:** two pixel grids over the same car in reading order: '34 cm, wide band' / '34 ס״מ, ערוץ רחב' and '4 times that, narrow bands' / 'פי 4, ערוצים צרים'.
- `e4` (hold 0.5 s) «ופרטים קטנים פירושם רצועה צרה: כ-10 ק״מ, מול 290 ק״מ ב-Sentinel-2.»
  - EN: "And fine detail means a narrow strip: about ten kilometers, against two hundred ninety on Sentinel Two."
  - A map strip (not mirrored): **@רצועה / strip:** a narrow strip drawn over the ground; **@כעשרה / ten:** its width '10 km' / '10 ק״מ'; **@ותשעים / ninety:** a wide strip over the same ground '290 km, Sentinel-2' / '290 ק״מ, Sentinel-2'.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). 'Three things to take away' / 'שלושה דברים לקחת' builds in reading order.
- `f1` «שלושה דברים לקחת. אחד: מצלמה היא מטע״ד פסיבי. עד כ-3 מיקרומטר היא רואה אור שמש מוחזר, ומעל כ-5 את החום של הקרקע, גם בלילה.»
  - EN: "Three takeaways. One: a camera is a passive payload. Up to about three micrometers it sees reflected sunlight; above about five, the ground's heat, even at night."
  - **@אחד / One:** item 1: the passive camera with the sun ray and the ground's heat; **@החום / heat:** the mini sources graph with '3 μm' and '5 μm' and a moon for night.
- `f2` «שניים: האטמוספרה מפזרת גל קצר ובולעת פסים שלמים. ערוצי הלוויין יושבים בחלונות, ועננים חוסמים את האור הנראה.»
  - EN: "Two: the atmosphere scatters short waves and absorbs whole bands. Satellite bands sit in the windows, and clouds block visible light."
  - **@שניים / Two:** item 2: the mini transmission graph with C.d gaps; **@בחלונות / windows:** band bars sitting in the windows, and a small cloud.
- `f3` (hold 0.5 s) «שלושה: לכל חומר חתימה ספקטרלית. צמחייה בריאה אדומה בוהקת בצבע כוזב, והנתונים אמיתיים.»
  - EN: "Three: every material has a spectral signature. Healthy vegetation is bright red in false color, and the data are real."
  - **@שלושה / Three:** item 3: the mini vegetation curve with its step; **@כוזב / false:** the mini false-color field in bright red.
- `f4` (hold 1.6 s) «יודעים איזה אור לאסוף. עכשיו השאלה המנחה עצמה: כמה פרט אפשר לראות מגובה 500 ק״מ? זה הנושא הבא.»
  - EN: "We know which light to collect. Now the guiding question itself: how much detail can you see from five hundred kilometers? That is the next topic."
  - **@איזה / which:** the spectrum bar with the chosen bands lit. **@פרט / detail:** the side view with the car and the question 'How much detail from 500 km?' / 'כמה פרט רואים מגובה 500 ק״מ?'. **@הבא / next:** the next-topic card (nextUp): 'Next · Topic 4' / 'הבא · נושא 4', 'The smallest detail' / 'הפרט הקטן ביותר'. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

### `ch08_t4` · סיכום נושא 4: הפרט הקטן ביותר

33 rows (26 narrated), 503 Hebrew `say` words (2,753 characters without niqqud, 2,939 with); about 4:40 in English and 4:20 in Hebrew. 45 vocalized words (21 forms). Poster: row `e2` at 0.95 (one parked car seen at four resolutions in a row (30 m, 10 m, 1 m, 30 cm), from a single gray square to a car shape of 15 by 6 pixels, with the pixel size under each panel).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, b5, b6; C: c1, c2, c3, c4, c5; D: d1, d2, d3, e1, e2; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the topic page's five subsections in order (מזווית לגודל על הקרקע; עקיפה וגבול הדיפרקציה; GSD: היטל הגלאי על הקרקע; GSD מול GRD; מה רואים בכל רזולוציה). Suggested outline: "גודל על הקרקע הוא מרחק כפול זווית: מכונית מגובה 500 ק״מ היא 3.6 מיקרו-רדיאן, והעין מבחינה רק בכ-300. עקיפה הופכת כל נקודה לכתם של 1.22 λ/D, ולכן לפרט של 30 ס״מ צריך מראה של כ-1.1 מטר. ה-GSD הוא גודל הגלאי כפול הגובה חלקי אורך המוקד, ומה שבאמת מובחן נקבע לפי הגס מבין הפיקסל וגבול העקיפה."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the title card builds in reading order: kicker 'Chapter 8 · Topic 4 · Summary' / 'פרק 8 · נושא 4 · סיכום', title 'The smallest detail' / 'הפרט הקטן ביותר'.
- `s1` (hold 0.3 s) «סיכום הנושא הרביעי: מה קובע את הפרט הקטן ביותר שרואים מהחלל?»
  - EN: "Topic four in brief: what sets the smallest detail you can see from space?"
  - The question under the title: 'What sets the smallest detail you can see from space?' / 'מה קובע את הפרט הקטן ביותר שרואים מהחלל?'.

**A · From an angle to a size on the ground**

- `a1` «עצם רחוק נראה קטן כי הוא תופס זווית קטנה. הקשר פשוט: גודל שווה למרחק כפול זווית.»
  - EN: "A far object looks small because it spans a small angle. The link is simple: size equals distance times angle."
  - The side view (kit: sideView; ground at the bottom). **@זווית / angle:** a car on the ground and a wedge (C.a) from its two ends up to the satellite; the angle at the top marked with an arc. **@גודל / size:** label 'size' / 'גודל' at the car; **@למרחק / distance:** label 'distance' / 'מרחק' on the height bracket; the formula 'size = distance × angle' / 'גודל = מרחק × זווית' (chapter 3 kit: wordFormula, which sets the words and the signs in the right order for each language).
- `a2` «מודדים במיקרו-רדיאן. מיקרו-רדיאן אחד הוא מילימטר אחד ממרחק קילומטר, או חצי מטר מגובה 500 ק״מ.»
  - EN: "We count in microradians. One microradian is one millimeter seen from a kilometer away, or half a meter from five hundred kilometers."
  - A unit card: 'microradian' / 'מיקרו-רדיאן' (μrad). **@מילימטר / millimeter:** a 1 mm bead seen from 1 km, the narrow wedge between them. **@חצי / half:** the same wedge from 500 km lands on a half-meter bar on the ground; label '0.5 m from 500 km' / 'חצי מטר מ-500 ק״מ'.
- `a3` «העין מבחינה בכ-300 מיקרו-רדיאן. מגובה 500 ק״מ זה 150 מטר: מגרש כדורגל, לא מכונית.»
  - EN: "The eye resolves about three hundred microradians. From five hundred kilometers that is a hundred fifty meters: a soccer field, not a car."
  - **@בכשלוש / three:** the eye's wedge opens at '300 μrad' / '300 מיקרו-רדיאן' (C.d). **@וחמישים / fifty:** at the ground it spans 150 m: a soccer field (soccerField from the chapter 1 kit) fits under it; label '150 m' / '150 מטר'. **@מכונית / car:** a car under the same wedge is a speck, crossed (crossMark).
- `a4` «מכונית תופסת 3.6 מיקרו-רדיאן, פי 80 פחות ממה שהעין מבחינה. ופרט של 30 ס״מ דורש 0.6 מיקרו-רדיאן.»
  - EN: "A car spans three point six microradians, eighty times less than the eye resolves. And a thirty-centimeter detail needs zero point six."
  - A log ruler of angles (kit: angleRuler, port of `logView()` and `Campus.sim('t4-angle')`), small angles toward one end, not mirrored. **@שלוש / three:** a marker at '3.6 μrad', 'a car' / 'מכונית'. **@שמונים / eighty:** a bracket from it to the eye's marker: '80 times less' / 'פי 80 פחות'. **@אפס / zero:** a marker at '0.6 μrad', 'a 30 cm detail' / 'פרט של 30 ס״מ' (C.star).
- `a5` (hold 0.4 s) «מגובה 1,000 ק״מ אותה זווית מכסה 60 ס״מ. לכן לווייני צילום טסים נמוך.»
  - EN: "From a thousand kilometers the same angle covers sixty centimeters. That is why imaging satellites fly low."
  - Two side views side by side in reading order, the same wedge in both: **@שישים / sixty:** from 1,000 km the wedge covers 60 cm on the ground: '60 cm' / '60 ס״מ'. **@נמוך / low:** the satellite drops to the lower orbit and the patch shrinks back to 30 cm; tag 'imaging satellites fly low' / 'לווייני צילום טסים נמוך'.

**B · Diffraction and the diffraction limit**

- `T1` (silent, 0.6 s). Section chip: 'Diffraction and the diffraction limit' / 'עקיפה וגבול הדיפרקציה'.
- `b1` «מה מגביל את הזווית? עקיפה: אור שעובר דרך פתח מתפשט מעט לצדדים, כי הוא גל. וכל מראה היא פתח.»
  - EN: "What limits the angle? Diffraction: light passing through an opening spreads slightly, because it is a wave. And every mirror is an opening."
  - **@עקיפה / Diffraction:** a plane wave (crests as lines) passes through an opening in a wall; the word 'diffraction' / 'עקיפה'. **@מתפשט / spreads:** past the opening the crests curve and spread a little sideways (C.d). **@מראה / mirror:** the wall becomes the rim of a mirror; tag 'every mirror is an opening' / 'כל מראה היא פתח'.
- `b2` «לכן גם מראה מושלמת הופכת כל נקודה לכתם: דיסקה בהירה, ומסביבה טבעות חלשות.»
  - EN: "So even a perfect mirror turns each point into a spot: a bright disc with faint rings around it."
  - A point of light imaged by a perfect mirror (kit: airySpot, port of `Campus.sim('t4-airy')`; `H.airy` and `H.J1`). **@לכתם / spot:** the point becomes a bright disc; label 'spot' / 'כתם'. **@טבעות / rings:** faint rings appear around it; label 'rings' / 'טבעות'. Beside it the intensity profile, the central peak and the small side lobes.
- `b3` «גבול הדיפרקציה: הזווית הקטנה ביותר שמראה מפרידה היא בערך 1.22 כפול אורך הגל, חלקי קוטר המראה.»
  - EN: "The diffraction limit: the smallest angle a mirror separates is about one point two two times the wavelength, divided by the mirror's diameter."
  - The formula builds, symbol by symbol, in F.NUM: **@הזווית / angle:** 'θ' with the label 'smallest angle' / 'הזווית הקטנה ביותר'; **@אורך / wavelength:** '≈ 1.22 λ' with 'wavelength' / 'אורך הגל'; **@קוטר / diameter:** '/ D' with 'mirror diameter' / 'קוטר המראה'. The label words sit under the symbols, per language; the formula itself is the same in both versions.
- `b4` «מראה גדולה פי 2 נותנת כתם קטן פי 2. וזום לא עוזר: הגדלה של הדמות מגדילה גם את הכתם.»
  - EN: "A mirror twice as wide gives a spot half the size. And zoom does not help: enlarging the image enlarges the spot too."
  - Two mirrors side by side in reading order, one twice the diameter of the other, each with its Airy spot. **@גדולה / twice:** the bigger mirror's spot is half the size (a bracket 'twice the mirror, half the spot' / 'מראה פי 2, כתם קטן פי 2'). **@וזום / zoom:** a zoom slider pushed up on the small mirror's image: the image grows and the spot grows with it (lensInset); tag 'zoom does not help' / 'זום לא עוזר' (C.d).
- `b5` «דוגמה: כדי להפריד 30 ס״מ מגובה 500 ק״מ באור ירוק, הנוסחה דורשת מראה בקוטר של כ-1.1 מטר.»
  - EN: "An example. To separate thirty centimeters from five hundred kilometers in green light, the formula asks for a mirror about one point one meters wide."
  - A worked example (formulaCard): **@שלושים / thirty:** '30 cm from 500 km' / '30 ס״מ מ-500 ק״מ'; **@ירוק / green:** 'green light, 550 nm' / 'אור ירוק, 550 ננומטר'; **@כאחת / one:** the result 'D ≈ 1.1 m' (formula) and a mirror disc 1.1 m wide beside a person for scale (C.a); label 'about 1.1 m' / 'כ-1.1 מטר'.
- `b6` (hold 0.4 s) «והכתם גדל עם אורך הגל. באינפרה-אדום התרמי, ארוך פי 18 מירוק, אותה מראה מפרידה רק כ-5.5 מטר.»
  - EN: "And the spot grows with wavelength. In the thermal infrared, eighteen times longer than green, the same mirror separates only about five and a half meters."
  - **@גדל / grows:** the spot of the same mirror grows as the wavelength slider moves to the right. **@שמונה / eighteen:** a bracket 'thermal infrared, 18 times longer' / 'אינפרה-אדום תרמי, ארוך פי 18'. **@כחמישה / five:** on the ground the spot covers about 5.5 m (`H.diffGround`); a car is lost inside it; label 'about 5.5 m' / 'כ-5.5 מטר'.

**C · GSD: the detector's footprint on the ground**

- `T2` (silent, 0.6 s). Section chip: "GSD: the detector's footprint on the ground" / 'GSD: היטל הגלאי על הקרקע'.
- `c1` «מאחורי הטלסקופ יושב מערך גלאים, וכל גלאי רואה חלקת קרקע קטנה. הגודל שלה הוא ה-GSD: היטל הגלאי על הקרקע.»
  - EN: "Behind the telescope sits an array of detectors, and each one sees a small patch of ground. Its size is the GSD: the detector's footprint on the ground."
  - **@גלאים / detectors:** behind the telescope a grid of detectors (kit: detGrid, C.a). **@חלקת / patch:** one detector lights and its patch of ground lights below (C.b). **@היטל / footprint:** the patch gets the label 'GSD: the footprint on the ground' / 'GSD: היטל הגלאי על הקרקע'.
- `c2` «נותנים אותו שני משולשים דומים: בתוך המצלמה, הגלאי ואורך המוקד; ובחוץ, הפיקסל על הקרקע והגובה.»
  - EN: "Two similar triangles give it: inside the camera, the detector and the focal length; outside, the ground pixel and the altitude."
  - The two similar triangles (kit: gsdTriangles, port of `Campus.sim('t4-gsd')`; drawn upright, the satellite at the top, not to scale). **@משולשים / triangles:** both triangles draw in, sharing the apex at the lens. **@בתוך / inside:** the small one inside the camera lights: 'detector p' / 'גלאי p' and 'focal length f' / 'אורך מוקד f'. **@ובחוץ / outside:** the big one outside lights: 'ground pixel GSD' / 'פיקסל על הקרקע GSD' and 'altitude H' / 'גובה H'.
- `c3` «לכן ה-GSD שווה לגודל הגלאי כפול הגובה, חלקי אורך המוקד.»
  - EN: "So the GSD equals the detector size times the altitude, divided by the focal length."
  - The formula builds in F.NUM: 'GSD = p · H / f'; each symbol lights on the triangles at its cue: **@הגלאי / detector:** 'p'; **@הגובה / altitude:** 'H'; **@המוקד / focal:** 'f'.
- `c4` «במספרים: גלאי של 8 מיקרומטר, גובה של 500 ק״מ, אורך מוקד של 13.3 מטר. התוצאה: 30 ס״מ.»
  - EN: "With numbers: an eight-micrometer detector, five hundred kilometers of altitude, a focal length of thirteen point three meters. The result: thirty centimeters."
  - The numbers drop into the formula one at a time: **@שמונה / eight-micrometer:** 'p = 8 μm'; **@חמש / five:** 'H = 500 km'; **@שלוש / thirteen:** 'f = 13.3 m'; **@שלושים / thirty:** the result 'GSD = 30 cm' in C.star, and the footprint on the ground shows a 30 cm square beside the car. Word labels per language under each number.
- `c5` (hold 0.4 s) «גובה כפול, פיקסל כפול. וגם הטיה של המבט ב-30 מעלות הצידה מגדילה את הפיקסל: פי 1.15 בניצב להטיה, ופי 1.33 בכיוון ההטיה.»
  - EN: "Twice the altitude, twice the pixel. And tilting the view thirty degrees to the side stretches the pixel: by one point one five across the tilt, and one point three three along it."
  - **@כפול / Twice:** the satellite rises to twice the altitude and the footprint doubles (a bracket 'twice the altitude, twice the pixel' / 'גובה כפול, פיקסל כפול'). Back to 500 km; **@הטיה / tilting:** the line of sight tilts 30 degrees to the side (arc '30°' in the diagram) and the footprint stretches into a rectangle (kit: tiltFootprint). **@בניצב / across:** its short side gets '×1.15', 'across the tilt' / 'בניצב להטיה'; **@בכיוון / along:** its long side '×1.33', 'along the tilt' / 'בכיוון ההטיה'.

**D · GSD against GRD**

- `T3` (silent, 0.6 s). Section chip: 'GSD against GRD' / 'GSD מול GRD'.
- `d1` «בפרסומות מציינים את ה-GSD. אבל זה רק מרחק הדגימה. מה שבאמת מובחן בתמונה הוא ה-GRD, והוא אף פעם לא קטן מה-GSD.»
  - EN: "Ads quote the GSD. But that is only the sampling distance. What the image really separates is the GRD, and it is never smaller than the GSD."
  - An advert card with a big 'GSD 30 cm'. **@הדגימה / sampling:** under it the smaller line 'only the sampling distance' / 'רק מרחק הדגימה', with the pixel grid's centres marked. **@אר / GRD:** a second card 'GRD: what the image really separates' / 'GRD: מה שבאמת מובחן'. **@אף / never:** a check that 'GRD' is never smaller: two bars, the GRD bar at least as long as the GSD bar; tag 'never smaller than the GSD' / 'אף פעם לא קטן מה-GSD'.
- `d2` «מקטינים את הפיקסל ל-10 ס״מ מאחורי אותה מראה: פי 3 פיקסלים בכל כיוון, אבל התמונה לא נעשית חדה יותר. העקיפה קובעת.»
  - EN: "Shrink the pixel to ten centimeters behind the same mirror: three times more pixels each way, but the picture gets no sharper. Diffraction decides."
  - The same Airy spot over two pixel grids in reading order. **@לעשרה / ten:** the second grid's pixels shrink to 10 cm. **@שלושה / three:** a counter: 'three times more pixels each way' / 'פי 3 פיקסלים בכל כיוון'. **@העקיפה / Diffraction:** the car's image stays exactly as blurry (both images from `H.image`); tag 'diffraction decides' / 'העקיפה קובעת' (C.d).
- `d3` (hold 0.4 s) «ופיקסל של מטר מבזבז את המראה. הכלל: הגס מבין השניים, הפיקסל או גבול העקיפה, קובע. לכן מתכננים אותם קרובים זה לזה.»
  - EN: "And a one-meter pixel wastes the mirror. The rule: the coarser of the two, pixel or diffraction limit, decides. So designers keep them close."
  - **@מבזבז / wastes:** a third grid with 1 m pixels: the sharp spot is lost inside one pixel; tag 'wastes the mirror' / 'מבזבז את המראה'. **@הגס / coarser:** two bars, 'pixel' / 'פיקסל' and 'diffraction limit' / 'גבול העקיפה', the longer one ringed: 'the coarser decides' / 'הגס קובע'. **@קרובים / close:** the two bars slide to the same length; tag 'keep them close' / 'מתכננים אותם קרובים'.

**E · What you see at each resolution**

- `T4` (silent, 0.6 s). Section chip: 'What you see at each resolution' / 'מה רואים בכל רזולוציה'.
- `e1` «ומה רואים? כדי לגלות שעצם קיים מספיקים פיקסל או שניים. כדי לזהות את הצורה שלו צריך כמה פיקסלים לרוחבו.»
  - EN: "And what do you see? To detect that something exists, one or two pixels are enough. To recognize its shape you need several pixels across it."
  - **@לגלות / detect:** a single bright pixel on a dark field, 'detect: one or two pixels' / 'לגלות: פיקסל או שניים'. **@לזהות / recognize:** the same object over several pixels, its shape readable, 'recognize: several pixels across' / 'לזהות: כמה פיקסלים לרוחב'.
- `e2` (hold 0.5 s) «ב-30 מטר: שדות וכבישים ראשיים. ב-10 מטר: כבישים ובניינים גדולים. במטר אחד מכונית היא כתם. וב-30 ס״מ יש לה צורה: 15 פיקסלים על 6.»
  - EN: "At thirty meters: fields and main roads. At ten: roads and big buildings. At one meter a car is a blob. At thirty centimeters it has a shape: fifteen pixels by six."
  - Four panels in reading order (kit: carAtRes, port of `Campus.sim('t4-car')`; `H.scene` and `H.image`), the same parking lot at four pixel sizes, each with its size under it: **@בשלושים / thirty:** '30 m': fields and main roads, the car a grey nothing; **@בעשרה / ten:** '10 m': roads and big buildings; **@כתם / blob:** '1 m': the car a blob, ringed; **@צורה / shape:** '30 cm': the car has a shape, 'fifteen by six pixels' / '15 על 6 פיקסלים'. Poster frame (0.95): all four panels in a row.

**F · Three things to take away; the next topic**

- `T5` (silent, 0.6 s). 'Three things to take away' / 'שלושה דברים לקחת' builds in reading order.
- `f1` «שלושה דברים לקחת. אחד: גודל על הקרקע הוא מרחק כפול זווית. מכונית מגובה 500 ק״מ היא 3.6 מיקרו-רדיאן, והעין מבחינה רק בכ-300.»
  - EN: "Three takeaways. One: size on the ground is distance times angle. A car from five hundred kilometers spans three point six microradians, and the eye resolves about three hundred."
  - **@אחד / One:** item 1: the mini wedge and the word formula 'size = distance × angle' / 'גודל = מרחק × זווית' (wordFormula). **@מכונית / car:** the car's '3.6 μrad' against the eye's '300 μrad'.
- `f2` «שניים: עקיפה הופכת כל נקודה לכתם. מראה גדולה יותר נותנת כתם קטן יותר, וזום לא עוזר.»
  - EN: "Two: diffraction turns every point into a spot. A bigger mirror gives a smaller spot, and zoom does not help."
  - **@שניים / Two:** item 2: the mini Airy spot with '1.22 λ / D'. **@וזום / zoom:** a zoom slider, struck through.
- `f3` (hold 0.5 s) «שלושה: ה-GSD הוא גודל הגלאי כפול הגובה, חלקי אורך המוקד. ומה שבאמת מובחן, ה-GRD, נקבע לפי הגס מבין הפיקסל וגבול העקיפה.»
  - EN: "Three: the GSD is detector size times altitude, divided by focal length. And what you really separate, the GRD, is set by the coarser: the pixel or the diffraction limit."
  - **@שלושה / Three:** item 3: the mini triangles with 'GSD = p · H / f'. **@הגס / coarser:** the two bars 'pixel' and 'diffraction limit', the coarser ringed.
- `f4` (hold 1.6 s) «אז צריך מראה גדולה, אורך מוקד ארוך ומסלול נמוך. נשארה שאלה אחת: האם מגיע מספיק אור לכל פיקסל קטן כזה? זה הנושא הבא.»
  - EN: "So we need a big mirror, a long focal length and a low orbit. One question is left: does enough light reach each of these tiny pixels? That is the next topic."
  - **@מראה / mirror:** three tiles in reading order: a big mirror, a long folded focal length, a low orbit. **@אור / light:** a light gauge (kit: lightGauge) beside one tiny pixel, its needle wavering with a question mark. **@הבא / next:** the next-topic card (nextUp): 'Next · Topic 5' / 'הבא · נושא 5', 'From the photon to the picture' / 'מהפוטון לתמונה'. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

### `ch08_t5` · סיכום נושא 5: מהפוטון לתמונה

31 rows (24 narrated), 496 Hebrew `say` words (2,751 characters without niqqud, 2,921 with); about 4:45 in English and 4:16 in Hebrew. 43 vocalized words (28 forms). Poster: row `e1` at 0.95 (the camera that sees a car, assembled: a mirror of about 1 m, the folded 13 m focal length, a long row of detectors with TDI stages behind it, the satellite low over the ground, and the narrow 10.5 km strip it images beside a wide mapping strip).

Takes (the same in both languages): A: s1, a1, a2, a3, a4, a5; B: b1, b2, b3, b4, c1, c2, c3; C: d1, d2, d3, d4, d5; D: e1, e2; E: f1, f2, f3, f4.

Outline in `data/00-meta.json`: The video follows the topic page's five subsections in order (מהפוטון למספר; סריקת pushbroom וזמן שורה; מהירות סריקה וקיזוז; רעש, ולמה אי אפשר פשוט להקטין את הפיקסל; התמונה המלאה: מצלמה שרואה מכונית). Suggested outline: "פוטונים משחררים אלקטרונים בבאר של כל פיקסל, והספירה הופכת למספר. מצלמת pushbroom בונה את התמונה שורה אחרי שורה, ולפיקסל של 30 ס״מ יש 42.5 מיקרו-שניות לשורה. הרעש הוא שורש מספר הפוטונים, ופיקסל קטן פי 2 מקבל פי 8 פחות אור. TDI, קיזוז, מראה גדולה ומסלול נמוך מחזירים את האור, והמחיר הוא פס צר."

**S · Title**

- `S0` (silent, 1.0 s). Dark frame; the title card builds in reading order: kicker 'Chapter 8 · Topic 5 · Summary' / 'פרק 8 · נושא 5 · סיכום', title 'From the photon to the picture' / 'מהפוטון לתמונה'.
- `s1` (hold 0.3 s) «סיכום הנושא החמישי: מהפוטון לתמונה. האם יש מספיק אור?»
  - EN: "Topic five in brief: from the photon to the picture. Is there enough light?"
  - The question under the title: 'Is there enough light?' / 'האם יש מספיק אור?', with a light gauge (kit: lightGauge) whose needle wavers.

**A · From the photon to a number**

- `a1` «גלאי הוא משטח של סיליקון, מחולק לריבועים זעירים, אחד לכל פיקסל. פוטון שפוגע בריבוע יכול לשחרר בו אלקטרון.»
  - EN: "A detector is a silicon surface cut into tiny squares, one per pixel. A photon that hits a square can free an electron."
  - A silicon chip seen at an angle (kit: detChip, C.a). **@לריבועים / squares:** it is cut into a grid of tiny squares; one square is magnified (lensInset), 'one per pixel' / 'אחד לכל פיקסל'. **@פוטון / photon:** a photon token (C.star) falls into the square. **@אלקטרון / electron:** an electron dot (C.a, a small minus sign inside) jumps free.
- `a2` «לא כל פוטון מצליח: בגלאים טובים, יותר מחצי. ומעל כ-1.1 מיקרומטר הסיליקון עיוור, ולאינפרה-אדום צריך חומרים אחרים.»
  - EN: "Not every photon succeeds: in good detectors, more than half do. And above about one point one micrometers silicon is blind, so the infrared needs other materials."
  - **@מחצי / half:** ten photons fall; six free an electron and four pass without effect; chip 'good detectors: more than half' / 'בגלאים טובים: יותר מחצי'. **@עיוור / blind:** a wavelength bar under the chip: past 1.1 μm the photons (C.e) fall through untouched; tag 'silicon is blind here' / 'כאן הסיליקון עיוור', and a second chip in another color, 'other materials' / 'חומרים אחרים'.
- `a3` «האלקטרונים נאספים בבאר. בסוף החשיפה סופרים אותם, והספירה הופכת למספר.»
  - EN: "The electrons gather in a well. When the exposure ends they are counted, and the count becomes a number."
  - **@בבאר / well:** under the square, a well (kit: wellBucket, port of `Campus.sim('t5-well')`) fills with electron dots. **@סופרים / counted:** at the end of the exposure a counter reads them out: '1, 2, 3 ... 470'. **@למספר / number:** the count turns into a number in a pixel of the picture (C.star).
- `a4` «ב-n סיביות יש 2 בחזקת n רמות: 256 ב-8 סיביות, 2,048 ב-11 סיביות.»
  - EN: "With n bits there are two to the power n levels: two hundred fifty-six in eight bits, two thousand forty-eight in eleven."
  - A grey ramp (kit: grayRamp) under the formula '2ⁿ' (F.NUM). **@רמות / levels:** label 'levels' / 'רמות'. **@בשמונה / eight:** 'n = 8': 256 steps, the ramp visibly stepped. **@באחת / eleven:** 'n = 11': 2,048 steps, the ramp smooth.
- `a5` (hold 0.4 s) «סיביות קובעות כמה דרגות של אפור יש, לא כמה התמונה חדה. ובאר מלאה היא רוויה: אור נוסף כבר לא משנה את המספר.»
  - EN: "Bits set how many shades of gray there are, not how sharp the picture is. And a full well is saturation: more light no longer changes the number."
  - **@אפור / gray:** the ramp gets the tag 'shades of gray' / 'דרגות של אפור'. **@חדה / sharp:** beside it a car image that stays as blurry with 8 bits as with 11; tag 'not sharpness' / 'לא חדות' (C.d). **@רוויה / saturation:** the well fills to the brim; more photons fall in and the number stays stuck at the top; tag 'saturation' / 'רוויה'.

**B · Pushbroom scanning and line time**

- `T1` (silent, 0.6 s). Section chip: 'Pushbroom scanning and line time' / 'סריקת pushbroom וזמן שורה'.
- `b1` «ואיך נבנית התמונה? במצלמת pushbroom יש שורה ארוכה אחת של גלאים, לרוחב המסלול. תנועת הלוויין דוחפת אותה קדימה, והתמונה נבנית שורה אחרי שורה.»
  - EN: "How is the picture built? A pushbroom camera has one long row of detectors, across the track. The satellite's motion pushes it forward, and the picture grows line by line."
  - A map seen from above (not mirrored; the satellite flies up the frame). **@שורה / row:** one long row of detectors (kit: pushbroomView, port of `Campus.sim('t5-pushbroom')`) lies across the track; label 'one row of detectors' / 'שורה אחת של גלאים'. **@קדימה / forward:** the satellite's motion pushes the row forward along the track (an arrow drawn as a shape). **@אחרי / line:** behind it the picture builds line by line, each new line added as a strip.
- `b2` «כל שורה צריך לקרוא בדיוק כשהקרקע זזה פיקסל אחד. לכן זמן השורה שווה ל-GSD חלקי מהירות הסריקה.»
  - EN: "Each line must be read exactly when the ground has moved one pixel. So the line time equals the GSD divided by the scan speed."
  - **@אחד / one:** the ground under the row slides by exactly one pixel, and a line is read (a flash). **@זמן / time:** a clock glyph between two reads, 'line time' / 'זמן שורה'. **@מהירות / speed:** the formula 'line time = GSD ÷ scan speed' / 'זמן שורה = GSD חלקי מהירות סריקה' (wordFormula).
- `b3` «במספרים: 30 ס״מ חלקי 7,060 מטר בשנייה הם 42.5 מיקרו-שניות. יותר מ-23,000 שורות בכל שנייה.»
  - EN: "With numbers: thirty centimeters divided by seven thousand sixty meters per second gives forty-two and a half microseconds. Over twenty-three thousand lines every second."
  - The numbers drop in (formulaCard): **@שלושים / thirty:** '30 cm' / '30 ס״מ'; **@שבעת / seven:** '7,060 m/s' / '7,060 מטר בשנייה'; **@ארבעים / forty-two:** the result '42.5 μs' / '42.5 מיקרו-שניות' in C.star; **@שורות / lines:** a counter racing past '23,000 lines a second' / '23,000 שורות בשנייה'.
- `b4` (hold 0.4 s) «זמן שורה ארוך פי 2 דוחס את התמונה לאורך המסלול. זמן שורה קצר מדי מותח אותה.»
  - EN: "A line time twice too long squeezes the picture along the track. A line time too short stretches it."
  - Two strips of the same car in reading order: **@דוחס / squeezes:** the line time doubled: the car squeezed along the track (C.d); **@מותח / stretches:** the line time too short: the car stretched. A correct one between them with a check mark.

**C · Scan speed and slowing the scan**

- `T2` (silent, 0.6 s). Section chip: 'Scan speed and slowing the scan' / 'מהירות סריקה וקיזוז'.
- `c1` «ומה עושים בתאורה חלשה? אי אפשר פשוט להאריך את זמן השורה: התמונה תידחס. במקום זה הלוויין מסתובב בזמן הצילום, והשורה נעה על הקרקע לאט יותר.»
  - EN: "And in poor light? You cannot simply lengthen the line time: the picture would be squeezed. Instead the satellite rotates while imaging, and the line moves over the ground more slowly."
  - A dim, low-sun scene. **@להאריך / lengthen:** a slider lengthens the line time: the picture squeezes, struck through. **@מסתובב / rotates:** the satellite in side view rotates backward while it images (its line of sight sweeping back over the ground; kit: slowScan, port of `Campus.sim('t5-slowdown')`). **@לאט / slowly:** the line moves over the ground more slowly; tag 'slower over the ground' / 'לאט יותר על הקרקע'.
- `c2` «בחצי ממהירות הסריקה זמן השורה כפול: פי 2 אור בכל פיקסל. המחיר: בשש שניות מצלמים רצועה של 21 ק״מ במקום 42.»
  - EN: "At half the scan speed the line time doubles: twice the light in every pixel. The price: in six seconds, a strip of twenty-one kilometers instead of forty-two."
  - **@בחצי / half:** a speed chip 'half the scan speed' / 'חצי ממהירות הסריקה'. **@פי / twice:** the line-time clock doubles and the well fills twice as high: 'twice the light' / 'פי 2 אור'. **@עשרים / twenty-one:** two strips on the map in reading order, both from six seconds of imaging: '21 km' / '21 ק״מ' (C.c) against '42 km' / '42 ק״מ' (dimmed).
- `c3` (hold 0.4 s) «זה נקרא קיזוז: מאטים את הסריקה ומקבלים יותר אור, על חשבון השטח.»
  - EN: "This is called scan compensation: you slow the scan and gain light, at the cost of area."
  - **@קיזוז / compensation:** the label 'scan compensation' / 'קיזוז'. **@השטח / area:** a balance: 'more light' / 'יותר אור' up, 'less area' / 'פחות שטח' down.

**D · Noise, and why you cannot just shrink the pixel**

- `T3` (silent, 0.6 s). Section chip: 'Noise, and why you cannot just shrink the pixel' / 'רעש, ולמה אי אפשר פשוט להקטין את הפיקסל'.
- `d1` «ויש מספיק אור? פוטונים מגיעים באקראי, כמו טיפות גשם. לכן יש רעש, בערך השורש של מספר הפוטונים.»
  - EN: "And is there enough light? Photons arrive at random, like raindrops. So there is noise, about the square root of the count."
  - A row of buckets in the rain (kit: rainBuckets, seeded with `H.rng`, counts from `H.poisson`). **@באקראי / random:** drops land at random; the buckets fill unevenly. **@רעש / noise:** the spread of the levels is marked as a band (C.d): 'noise' / 'רעש'. **@השורש / root:** the formula 'noise ≈ √N' (F.NUM), 'N: the count' / 'N: מספר הפוטונים'.
- `d2` «100 אלקטרונים: רעש של 10, ויחס אות לרעש של 10. 10,000 אלקטרונים: יחס של 100. ככל שהבאר מלאה יותר, התמונה נקייה יותר.»
  - EN: "A hundred electrons: noise of ten, a signal-to-noise ratio of ten. Ten thousand electrons: a ratio of a hundred. The fuller the well, the cleaner the picture."
  - Two pixel tiles in reading order, the same grey scene: **@מאה / hundred:** '100 electrons' / '100 אלקטרונים', noise 10; **@ויחס / ratio:** 'signal-to-noise 10' / 'אות לרעש 10': the tile grainy. **@אלפים / thousand:** '10,000 electrons' / '10,000 אלקטרונים'; **@נקייה / cleaner:** 'signal-to-noise 100' / 'אות לרעש 100': the tile clean.
- `d3` «הפיקסל שלנו, 30 ס״מ, אוסף בזמן שורה אחד רק כ-470 אלקטרונים: יחס אות לרעש של כ-22.»
  - EN: "Our thirty-centimeter pixel collects only about four hundred seventy electrons in one line time: a ratio of about twenty-two."
  - Our pixel: **@כארבע / four:** the well fills to about '470 electrons' / 'כ-470 אלקטרונים' (`H.electrons`); **@כעשרים / twenty-two:** a gauge 'signal-to-noise about 22' / 'אות לרעש כ-22'.
- `d4` «אז למה לא פשוט להקטין את הפיקסל? חצי צלע היא רבע שטח וחצי זמן שורה: פי 8 פחות אור. כ-60 אלקטרונים, ויחס של כ-8.»
  - EN: "So why not just shrink the pixel? Half the side means a quarter of the area and half the line time: eight times less light. About sixty electrons, a ratio of about eight."
  - **@להקטין / shrink:** the pixel is halved on each side. **@רבע / quarter:** its area shows a quarter of the original (a 2 × 2 split, one quarter lit), and the line-time clock halves. **@שמונה / eight:** a bracket 'eight times less light' / 'פי 8 פחות אור' (C.d). **@כשישים / sixty:** the well drops to 'about 60' / 'כ-60' and the gauge to 'about 8' / 'כ-8'; the tile turns grainy.
- `d5` (hold 0.4 s) «הפתרון הוא TDI: כמה שורות גלאים זו אחרי זו, והמטען נע יחד עם הדמות. 16 שורות אוספות פי 16 אור, ויחס האות לרעש משתפר פי 4, לכ-86.»
  - EN: "The fix is TDI: several rows of detectors one after another, with the charge moving along with the image. Sixteen rows collect sixteen times the light, and the ratio improves fourfold, to about eighty-six."
  - **@שורות / rows:** behind the row, 16 rows of detectors (kit: tdiRows), 'TDI'. **@והמטען / charge:** a charge packet (C.star) slides from row to row in step with the moving image. **@שש / Sixteen:** 'sixteen rows, sixteen times the light' / '16 שורות, פי 16 אור': the well fills. **@ארבעה / fourfold:** the gauge rises 'four times' / 'פי 4' to 'about 86' / 'כ-86' (C.c).

**E · The full picture: a camera that sees a car**

- `T4` (silent, 0.6 s). Section chip: 'The full picture: a camera that sees a car' / 'התמונה המלאה: מצלמה שרואה מכונית'.
- `e1` «אז מה צריכה מצלמה שרואה מכונית? מראה של כמטר. אורך מוקד של כ-13 מטר, מקופל. שורה של עשרות אלפי גלאים. TDI. ומסלול נמוך.»
  - EN: "So what does a camera that sees a car need? A mirror about a meter wide. A focal length of about thirteen meters, folded. A row of tens of thousands of detectors. TDI. And a low orbit."
  - The camera assembles part by part (kit: cameraBuild), each part with its label in reading order: **@מראה / mirror:** a mirror disc 'about 1 m' / 'כמטר'; **@מוקד / focal:** the folded Cassegrain with '13 m' / '13 מטר'; **@שורה / row:** a long row of detectors 'tens of thousands' / 'עשרות אלפי גלאים'; **@טי / TDI:** the TDI stages behind it; **@ומסלול / orbit:** the satellite drops to a low orbit over the ground. Poster frame (0.95).
- `e2` (hold 0.5 s) «ויש מחיר. 35,000 גלאים של 30 ס״מ מכסים פס של 10.5 ק״מ בלבד. מצלמות מיפוי מוותרות על הפרט ומרוויחות שטח: 185 ק״מ, ואפילו 290.»
  - EN: "And there is a price. Thirty-five thousand detectors of thirty centimeters cover a strip only ten and a half kilometers wide. Mapping cameras give up detail and gain area: a hundred eighty-five kilometers, even two hundred ninety."
  - **@מחיר / price:** a price tag (priceTag, C.d) hangs on the camera. **@עשרה / ten:** the row's footprint on the map: '35,000 × 30 cm = 10.5 km' (formula) with 'a narrow strip' / 'פס צר'. **@מיפוי / Mapping:** two wide mapping strips appear beside it on the same map: '185 km' / '185 ק״מ' and **@ותשעים / ninety:** '290 km' / '290 ק״מ'.

**F · Three things to take away; what comes next**

- `T5` (silent, 0.6 s). 'Three things to take away' / 'שלושה דברים לקחת' builds in reading order.
- `f1` «שלושה דברים לקחת. אחד: פוטונים משחררים אלקטרונים בבאר של כל פיקסל, והספירה הופכת למספר. סיביות הן רמות בהירות, לא חדות, ובאר מלאה היא רוויה.»
  - EN: "Three takeaways. One: photons free electrons in each pixel's well, and the count becomes a number. Bits are brightness levels, not sharpness, and a full well is saturation."
  - **@אחד / One:** item 1: a photon into the well, a number out. **@סיביות / Bits:** the grey ramp, and a full well tagged 'saturation' / 'רוויה'.
- `f2` «שניים: מצלמת pushbroom בונה את התמונה שורה אחרי שורה. זמן השורה הוא ה-GSD חלקי מהירות הסריקה: 42.5 מיקרו-שניות בפיקסל שלנו.»
  - EN: "Two: a pushbroom camera builds the picture line by line. The line time is the GSD divided by the scan speed: forty-two and a half microseconds for our pixel."
  - **@שניים / Two:** item 2: the mini pushbroom row building a picture. **@זמן / time:** the line-time clock with '42.5 μs' / '42.5 מיקרו-שניות'.
- `f3` (hold 0.5 s) «שלושה: הרעש הוא שורש מספר הפוטונים. פיקסל קטן פי 2 מקבל פי 8 פחות אור. TDI ומראה גדולה מחזירים את האור, והמחיר של רזולוציה גבוהה הוא פס צר.»
  - EN: "Three: the noise is the square root of the photon count. A pixel half the size gets eight times less light. TDI and a big mirror bring the light back, and the price of fine detail is a narrow strip."
  - **@שלושה / Three:** item 3: the rain buckets with '√N' and the halved pixel with 'eight times less' / 'פי 8 פחות'. **@והמחיר / price:** the narrow strip with its price tag.
- `f4` (hold 1.6 s) «זה היה הנושא האחרון. בסיכום הפרק נחבר את הכול, ותתכננו מצלמה בעצמכם.»
  - EN: "That was the last topic. In the chapter summary we tie it all together, and you design a camera yourself."
  - **@האחרון / last:** the five topic glyphs in a row, the last one lit, with a check mark. **@בסיכום / summary:** they draw together into the chain of the chapter summary. **@ותתכננו / design:** a blank design card with a pencil (pencil, chapter 2 kit): 'Next · Chapter summary' / 'הבא · סיכום הפרק', 'design a camera yourself' / 'תתכננו מצלמה בעצמכם'. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

### `ch08_summary` · סיכום הפרק: המצלמה שרואה מכונית

31 rows (25 narrated), 448 Hebrew `say` words (2,526 characters without niqqud, 2,730 with); about 4:33 in English and 3:54 in Hebrew. 51 vocalized words (45 forms). Poster: row `c3` at 0.9 (the chain of five links laid out across the frame, from the car to the pixel, with two cameras under it side by side: a narrow strip of 10 to 15 km that sees a car and a strip of 185 to 290 km that maps a continent, under the line "Every link is paid for in another").

Takes (the same in both languages): A: s1, a1, a2, b1, b2, b3, b4; B: b5, b6, b7, b8, b9, b10; C: c1, c2, c3, c4, d1, d2; D: e1, e2, e3, e4, f1, f2.

Outline in `data/00-meta.json`: The video follows the chapter summary page (content/summary.html) in its order: the one-line answer, the five links, "every link is paid for in another", the honest box of assumptions, what is left outside the chapter, the product, and the bridge to chapter 9. It does not give the product's sample answer. Suggested outline: "אוספים מספיק אור, בזווית קטנה מספיק, ומהר מספיק. חמש חוליות: אור שהוא גל ופוטונים; מראות מקופלות; אור מוחזר וחום, חלונות וחתימות; 3.6 מיקרו-רדיאן ו-1.22 λ/D; 42.5 מיקרו-שניות ושורש מספר הפוטונים. על כל חוליה משלמים באחרת, והמחיר האחרון הוא 800 מיליון פיקסלים בשנייה. התוצר: מצלמה שסופרת מכוניות."

**S · Title**

- `S0` (silent, 1.0 s). The street of the opening video fades in from above with one parked car ringed (C.star). Kicker in reading order: 'Chapter 8 · Summary' / 'פרק 8 · סיכום', title 'The camera that sees a car' / 'המצלמה שרואה מכונית'.
- `s1` (hold 0.3 s) «כל הפרק השמיני כשרשרת אחת: איך מצלמים מגובה 500 ק״מ ורואים מכונית?»
  - EN: "All of chapter eight as one chain: how do you photograph from five hundred kilometers up, and see a car?"
  - The chapter's question is set over the street: 'How do you photograph from 500 km and see a car?' / 'איך מצלמים מגובה 500 ק״מ ורואים מכונית?'; a small chip 'Chapter 8 as one chain' / 'פרק 8 כשרשרת אחת'.

**A · The answer in one line**

- `a1` «התשובה בשורה אחת: אוספים מספיק אור, בזווית קטנה מספיק, ומהר מספיק.»
  - EN: "The answer in one line: collect enough light, at a small enough angle, and fast enough."
  - Three short phrases stack beside the street in reading order, each with its glyph: **@אור / light:** 'enough light' / 'מספיק אור' with a full light gauge (kit: lightGauge, C.c); **@בזווית / angle:** 'a small enough angle' / 'בזווית קטנה מספיק' with a narrow wedge (C.a); **@ומהר / fast:** 'fast enough' / 'מהר מספיק' with a stopwatch (stopwatch).
- `a2` (hold 0.4 s) «חמשת הנושאים הם החוליות של השרשרת: מהמכונית, דרך המראה, ועד המספר שנרשם בפיקסל.»
  - EN: "The five topics are its links: from the car, through the mirror, to the number written in the pixel."
  - The chain of the opening video (kit: chainLinks) draws again across the frame: **@מהמכונית / car:** the car at the reading-order start; **@המראה / mirror:** a mirror glyph on the middle link; **@המספר / number:** a pixel grid with a number at the reading-order end. The five links are numbered 1 to 5.

**B · The chain, link by link**

- `T1` (silent, 0.6 s). The chain lifts to a thin strip across the top of the frame; in the rows that follow, the link being told lights on the strip and its picture fills the frame under it.
- `b1` «הראשונה: מהמכונית יוצא אור, גל אלקטרומגנטי שנע כ-300,000 ק״מ בשנייה, גם בריק. והוא מגיע במנות, פוטונים, שאפשר לספור.»
  - EN: "Link one: what leaves the car is light, an electromagnetic wave at about three hundred thousand kilometers a second, even in vacuum. And it comes in portions, photons, that can be counted."
  - Link 1 lights. **@אור / light:** a wave (kit: emWave) runs out of the car. **@כשלוש / three:** a chip on it: 'about 300,000 km/s, even in vacuum' / 'כ-300,000 ק״מ בשנייה, גם בריק'. **@פוטונים / photons:** dots peel off the wave as photon tokens (C.star) and a counter beside them ticks '1, 2, 3'; label 'photons' / 'פוטונים'.
- `b2` (hold 0.3 s) «השנייה: נקב חד אבל חשוך, ועדשה מפרידה צבעים וכבדה. לכן טלסקופ של לוויין בנוי ממראות, מקופלות בתצורת קסגרן.»
  - EN: "Link two: a pinhole is sharp but dark, and a lens splits colors and is heavy. So a satellite's telescope is built from mirrors, folded as a Cassegrain."
  - Link 2 lights. Three mini pictures in reading order: **@נקב / pinhole:** the pinhole box, 'sharp but dark' / 'חד אבל חשוך'; **@ועדשה / lens:** a lens fanning white light into colors, 'splits colors, heavy' / 'מפרידה צבעים, כבדה' (C.d). **@ממראות / mirrors:** a mirror bringing all colors to one focus (C.a); **@קסגרן / Cassegrain:** it folds into the Cassegrain tube, 'Cassegrain' / 'קסגרן'.
- `b3` «השלישית: ביום המצלמה רואה אור שמש מוחזר. באינפרה-אדום התרמי, חום שהקרקע עצמה פולטת, גם בלילה.»
  - EN: "Link three: by day the camera sees reflected sunlight. In the thermal infrared, heat the ground itself emits, even at night."
  - Link 3 lights. The side view: **@מוחזר / reflected:** sun rays bounce off a field up to the satellite (C.flare), 'by day: reflected sunlight' / 'ביום: אור שמש מוחזר'. **@חום / heat:** the ground glows (C.e), 'thermal infrared: the ground's heat' / 'אינפרה-אדום תרמי: חום הקרקע'. **@בלילה / night:** night falls: the reflected rays vanish and the glow stays; tag 'even at night' / 'גם בלילה'.
- `b4` (hold 0.3 s) «האטמוספרה משאירה חלונות, ובתוכם לכל חומר חתימה משלו. צמחייה בריאה מחזירה חזק אינפרה-אדום קרוב, ולכן היא אדומה בצבע כוזב.»
  - EN: "The atmosphere leaves windows, and inside them every material has its own signature. Healthy vegetation reflects the near infrared strongly, so it's red in false color."
  - **@חלונות / windows:** the mini transmission graph with its windows shaded C.c. **@חתימה / signature:** the vegetation curve with its step at 0.7 μm, 'signature' / 'חתימה'. **@אדומה / red:** the field turns bright red in a false-color tile.
- `b5` «הרביעית, לב השאלה: מכונית ברוחב 1.8 מטר, מגובה 500 ק״מ, היא 3.6 מיליוניות רדיאן. פי 80 פחות ממה שהעין מבחינה.»
  - EN: "Link four, the heart of the question: a car one point eight meters wide, from five hundred kilometers, is three point six millionths of a radian. Eighty times less than the eye resolves."
  - Link 4 lights. The side view: **@מכונית / car:** a car 1.8 m wide on the ground, '1.8 m' / '1.8 מטר'; **@שלוש / three:** its wedge up to the satellite, '3.6 μrad' / '3.6 מיקרו-רדיאן'. **@שמונים / Eighty:** the eye's wedge beside it, much wider, with a bracket 'eighty times' / 'פי 80'.
- `b6` «העקיפה הופכת כל נקודה לכתם של 1.22 λ/D. לכן לפרט של 30 ס״מ צריך מראה של כמטר, וזום לא יעזור.»
  - EN: "Diffraction turns each point into a spot, one point two two lambda over D. So thirty centimeters needs a mirror about a meter wide, and zoom won't help."
  - **@לכתם / spot:** a point of light turns into an Airy spot (kit: airySpot) and the formula '1.22 λ / D' (F.NUM). **@כמטר / meter:** a mirror disc about a meter wide beside a person, 'about 1 m for 30 cm' / 'כמטר לפרט של 30 ס״מ'. **@וזום / zoom:** a zoom slider pushed up, the spot growing with it; struck through.
- `b7` (hold 0.3 s) «בשביל זה, גלאי של 8 מיקרומטר צריך אורך מוקד של כ-13 מטר. והגס מבין הפיקסל וגבול העקיפה קובע מה באמת רואים.»
  - EN: "For that, an eight-micrometer detector needs a focal length of about thirteen meters. And the coarser of the pixel and the diffraction limit decides what you really see."
  - The two similar triangles (kit: gsdTriangles): **@שמונה / eight-micrometer:** 'detector 8 μm' / 'גלאי 8 מיקרומטר' inside the camera; **@כשלושה / thirteen:** 'focal length about 13 m' / 'אורך מוקד כ-13 מטר' (the folded tube beside it). **@והגס / coarser:** two bars, 'pixel' / 'פיקסל' and 'diffraction limit' / 'גבול העקיפה', the longer one ringed: 'the coarser decides' / 'הגס קובע'.
- `b8` «החמישית: הופכים את האור למספרים. שורת גלאים סורקת תוך כדי טיסה, ולפיקסל של 30 ס״מ יש רק 42.5 מיקרו-שניות לשורה.»
  - EN: "Link five: turn the light into numbers. A row of detectors scans as the satellite flies, and a thirty-centimeter pixel has only forty-two and a half microseconds per line."
  - Link 5 lights. **@למספרים / numbers:** a pixel of the picture turns into a number (C.star). **@שורת / row:** the pushbroom row sweeps across the map as the satellite flies (kit: pushbroomView). **@ארבעים / forty-two:** the line-time clock: '42.5 μs per line' / '42.5 מיקרו-שניות לשורה'.
- `b9` «בזמן כזה הוא אוסף רק כמה מאות אלקטרונים, והרעש הוא שורש המספר. פיקסל קטן פי 2 מקבל פי 8 פחות אור.»
  - EN: "In that time it collects only a few hundred electrons, and the noise is the square root of the count. Half the pixel, eight times less light."
  - **@מאות / hundred:** a well fills with a few hundred electron dots, 'a few hundred electrons' / 'כמה מאות אלקטרונים'. **@שורש / root:** 'noise ≈ √N' beside the rain buckets. **@שמונה / eight:** the pixel halves on each side and its light gauge drops: 'eight times less light' / 'פי 8 פחות אור' (C.d).
- `b10` (hold 0.4 s) «לכן אי אפשר פשוט להקטין את הפיקסל. TDI, קיזוז, מראה גדולה ומסלול נמוך מחזירים את האור.»
  - EN: "So you can't just shrink the pixel. TDI, scan compensation, a big mirror and a low orbit bring the light back."
  - **@להקטין / shrink:** an arrow shrinking the pixel, struck through. **@טי / TDI:** four chips in reading order: 'TDI', 'scan compensation' / 'קיזוז', 'a big mirror' / 'מראה גדולה', 'a low orbit' / 'מסלול נמוך'. **@מחזירים / back:** the light gauge climbs back to full (C.c).

**C · Every link is paid for in another**

- `T2` (silent, 0.6 s). The five links come down from the strip and hang as one chain across the middle of the frame.
- `c1` «ועל כל חוליה משלמים בחוליה אחרת. פרט קטן יותר דורש מראה כבדה יותר או מסלול נמוך יותר, ומקבל פחות אור בכל פיקסל.»
  - EN: "And every link is paid for in another. Finer detail needs a heavier mirror or a lower orbit, and gets less light in every pixel."
  - **@משלמים / paid:** the chain tightens; the line 'Every link is paid for in another' / 'על כל חוליה משלמים בחוליה אחרת'. Link 4 is pulled ('finer detail' / 'פרט קטן יותר') and tugs on the others: **@מראה / mirror:** the mirror grows heavier (a weight tag) and the orbit drops; **@אור / light:** link 5's light gauge falls (C.d).
- `c2` «והמצלמה מכסה פס צר: 10 עד 15 ק״מ במצלמות שרואות מכוניות, מול 185 ק״מ ב-Landsat ו-290 ב-Sentinel-2.»
  - EN: "And the camera covers a narrow strip: ten to fifteen kilometers for cameras that see cars, against a hundred eighty-five on Landsat and two hundred ninety on Sentinel Two."
  - A map of the same ground, not mirrored. **@פס / strip:** a narrow strip draws over it (C.b). **@עשרה / ten:** its width '10 to 15 km' / '10 עד 15 ק״מ', 'cameras that see cars' / 'מצלמות שרואות מכוניות'. **@בלנדסט / Landsat:** two wide strips over the same ground: '185 km, Landsat' / '185 ק״מ, Landsat' and '290 km, Sentinel-2' / '290 ק״מ, Sentinel-2'.
- `c3` (hold 0.4 s) «לכן מצלמה שרואה מכונית ומצלמה שממפה יבשת הן שתי מצלמות שונות, שמשלימות זו את זו.»
  - EN: "So a camera that sees a car and a camera that maps a continent are two different cameras, and they complement each other."
  - Two camera cards side by side in reading order: **@מכונית / car:** 'sees a car' / 'רואה מכונית' with the narrow strip and a car close-up; **@יבשת / continent:** 'maps a continent' / 'ממפה יבשת' with the wide strip over a continent outline; **@שמשלימות / complement:** a plus between them and the tag 'they complement each other' / 'משלימות זו את זו' (C.c). Poster frame (0.9): the chain above, the two cards under it.
- `c4` (hold 0.4 s) «ויש מחיר שעוד לא שילמנו: כ-800 מיליון פיקסלים בכל שנייה של צילום. איך מקטינים אותם ומורידים לקרקע? בפרקים 12 ו-13.»
  - EN: "And one price is still unpaid: about eight hundred million pixels for every second of imaging. How to shrink them and send them down is for chapters twelve and thirteen."
  - **@מחיר / price:** a price tag (priceTag, C.d) on the chain's last link. **@כשמונה / eight:** a counter runs up to '800 million pixels a second' / '800 מיליון פיקסלים בשנייה'. **@שתים / twelve:** two doors (doorIcon) open in reading order: 'chapter 12' / 'פרק 12' (compression) and 'chapter 13' / 'פרק 13' (sending it down).

**D · What we assumed and what we left out**

- `d1` «בנינו את כל זה מחלקים פשוטים: רק רעש פוטונים, אופטיקה מושלמת, בלי רעידות ובלי טשטוש. במציאות הכתם גדול יותר.»
  - EN: "We built all this from simple parts: photon noise only, perfect optics, no jitter and no blur. In reality the spot is bigger."
  - An honest card (kit: card with a C.muted border): **@פשוטים / simple:** 'built from simple parts' / 'בנינו מחלקים פשוטים'; four small tiles light in reading order: 'photon noise only' / 'רק רעש פוטונים', **@אופטיקה / optics:** 'perfect optics' / 'אופטיקה מושלמת', 'no jitter' / 'בלי רעידות', 'no blur' / 'בלי טשטוש'. **@גדול / bigger:** beside it the Airy spot grows a little larger under 'in reality' / 'במציאות'.
- `d2` (hold 0.5 s) «ומחוץ לפרק נשארו עיבוד התמונה, בפרק 12, ועננים, שמכסים כשני שלישים מכדור הארץ. דרכם רואים במכ״ם, בפרק 10.»
  - EN: "Left outside the chapter: image processing, in chapter twelve, and clouds, which cover about two thirds of the Earth. Radar sees through them, in chapter ten."
  - What stays outside the chapter, in reading order: **@עיבוד / processing:** a door 'image processing · chapter 12' / 'עיבוד תמונה · פרק 12'; **@ועננים / clouds:** a globe with a cloud layer over two thirds of it, 'about two thirds' / 'כשני שלישים'; **@במכם / Radar:** a radar dish (radarDish) whose pulse goes through the clouds, 'radar · chapter 10' / 'מכ״ם · פרק 10'.

**E · Your turn: a camera that counts cars**

- `T3` (silent, 0.6 s). Section chip: 'Your turn' / 'תורכם'. A parking lot from above (kit: lotCars from the chapter 4 kit) fills the frame.
- `e1` «ועכשיו תורכם: חברה אזרחית רוצה לספור מכוניות בחניונים, ומבקשת מכם מצלמה של לוויין.»
  - EN: "Now it's your turn: a civilian company wants to count cars in parking lots, and asks you for a satellite camera."
  - **@תורכם / turn:** a request card slides in at the reading-order start: 'A civilian company' / 'חברה אזרחית'. **@לספור / count:** the cars in the lot get small count numbers one by one: 'count cars' / 'לספור מכוניות'. **@מצלמה / camera:** a camera glyph with a question mark: 'a satellite camera' / 'מצלמה של לוויין'.
- `e2` «שלוש דרישות: פרטים של 40 ס״מ לכל היותר, יחס אות לרעש של 50 לפחות, ולוויין קל ככל האפשר.»
  - EN: "Three requirements: details of forty centimeters at most, a signal-to-noise ratio of at least fifty, and a satellite as light as possible."
  - Three requirement chips in reading order, each lighting at its cue: **@ארבעים / forty:** 'details of 40 cm at most' / 'פרטים של 40 ס״מ לכל היותר'; **@חמישים / fifty:** 'signal-to-noise of at least 50' / 'יחס אות לרעש של 50 לפחות'; **@קל / light:** 'as light as possible' / 'קל ככל האפשר', with a feather glyph (featherIcon, chapter 1 kit).
- `e3` «כתבו הצעה קצרה: באיזה גובה, איזו מראה, איזה פיקסל ואורך מוקד, כמה שלבי TDI, ועל מה אתם מוותרים.»
  - EN: "Write a short proposal: what altitude, which mirror, which pixel and focal length, how many TDI stages, and what you give up."
  - A proposal sheet (paperSheet, chapter 2 kit) with blank lines that fill with labels in reading order: **@גובה / altitude:** 'altitude' / 'גובה'; **@מראה / mirror:** 'mirror' / 'מראה' (then 'pixel and focal length' / 'פיקסל ואורך מוקד'); **@טי / TDI:** 'TDI stages' / 'שלבי TDI'; **@מוותרים / give:** 'what you give up' / 'על מה מוותרים'.
- `e4` (hold 0.5 s) «ונסו אותה קודם בארגז החול שבדף הסיכום.»
  - EN: "And try it first in the sandbox on the summary page."
  - **@בארגז / sandbox:** the summary page's sandbox (the look of `Campus.sim('t5-design')`: four sliders for altitude, mirror, pixel and TDI, and the street as the camera would see it, with two status chips); the sliders move once and the chips turn from a cross to a check. Tag 'on the summary page' / 'בדף הסיכום'.

**F · From pixels to a radio wave: chapter 9**

- `T4` (silent, 0.6 s). The chain returns small, its last link glowing.
- `f1` «ועוד דבר. בסוף השרשרת האור הפך לסיביות, ואותן צריך להוריד לקרקע על גל רדיו.»
  - EN: "One more thing. At the end of the chain the light became bits, and they must reach the ground on a radio wave."
  - **@לסיביות / bits:** the number in the pixel breaks into a stream of bits ('0 1 1 0 ...', F.NUM) that run out of the link. **@רדיו / radio:** the bits ride down to a ground antenna (dishIcon) on a radio wave (C.e, long and lazy, the radio end of the spectrum bar lit faintly behind it).
- `f2` (hold 1.6 s) «אז איך הופכים מידע לגל רדיו, ובחזרה? זה הפרק הבא: אותות ותקשורת RF.»
  - EN: "So how do you turn information into a radio wave, and back? That's the next chapter: signals and RF communication."
  - **@מידע / information:** the question 'How do you turn information into a radio wave' / 'איך הופכים מידע לגל רדיו', **@ובחזרה / back:** 'and back?' / 'ובחזרה?', the wave turning back into bits at the dish. **@הבא / next:** the next-chapter card (nextUp): 'Next · Chapter 9' / 'הבא · פרק 9', 'Signals and RF communication' / 'אותות ותקשורת RF'. Hold to the end.
- `END` (silent, 0.8 s). Fade to the dark frame.

## Pronunciation list for a test recording

The seven scripts send 336 words to the Hebrew voice with niqqud (in `say` only, never in the caption): 164
different forms. Each is listed in the `MARKED` list of its script with the row, the reason and the intended reading.
Before the real takes, record the test text below once with the chosen voice and listen for every word of the table; a
word the voice still gets wrong needs a different spelling in `say` (the caption does not change). The readings of the
forms that earlier chapters already used (גּוֹבַהּ, מִגּוֹבַהּ, הֶלְיוֹסִינְכְרוֹנִי, עִקְבַת, אֶל, שְׁנֵי and others) are the same as there.

| Word in `say` | Intended reading | Why it is vocalized | Uses | A sentence that holds it |
|---|---|---|---|---|
| אֵדֵי | edei | homograph: edei (vapors of) vs adei (until, poetic) | 1: t3.b3 | אֵדֵי מים ופחמן דו-חמצני בולעים פַּסִּים שלמים בָּאִינְפְרָה-אָדוֹם. |
| אוּלְטְרָה-סָגוֹל | ultra-sagol | loanword compound (ultraviolet) | 2: t1.c2, t1.d4 | כְּוִויַּית שמש נגרמת מִפוֹטוֹנִים של אוּלְטְרָה-סָגוֹל. |
| אוֹרְכִּי | orki | technical term: orki (longitudinal); can be read orkhei | 1: t1.a8 | בקול היא לאורך הכיוון: גל אוֹרְכִּי. |
| אַחֵר | acher | homograph: acher (other) vs achar (after) | 2: t2.d5, t3.a5 | סטייה כרומטית: כל צבע מתמקד במקום אַחֵר. |
| אַחֶרֶת | acheret | homograph: acheret (another, feminine) vs acharet / achoret | 1: summary.c1 | ועל כל חוּלְיָה משלמים בְּחוּלְיָה אַחֶרֶת. |
| אִינְפְרָה-אָדוֹם | infra-adom | loanword compound (infrared) | 5: t1.c2, t1.d3, t3.d5, t3.d5 ... | וּפוֹטוֹן אִינְפְרָה-אָדוֹם תרמי נושא פי שמונה עשר פחות מִפוֹטוֹן ירוק. |
| אִיקְס | iks | the letter X as it is said | 2: t1.c2, t1.c3 | גלי רדיו אינם איטיים מאור, וקרני אִיקְס אינן מהירות ממנו. |
| אֶל | el | homograph: el (to) vs al (do not) | 7: opening.c1, t1.s1, t1.a1, t1.b3 ... | שום חומר לא עובר מהמכונית אֶל הלוויין. |
| אֶלֶקְטְרוֹמַגְנֶטִי | elektro-magneti | technical loanword (electromagnetic) | 3: t1.b2, t1.f2, summary.b1 | שניים: אור הוא גל אֶלֶקְטְרוֹמַגְנֶטִי. |
| אֶלֶקְטְרוֹמַגְנֶטִיִּים | elektro-magnetiyim | technical loanword (electromagnetic) | 1: t3.a1 | מלוויין עושים את זה בגלים אֶלֶקְטְרוֹמַגְנֶטִיִּים. |
| אֶן | en | the letter n, said en | 1: t5.a4 | בְּאֶן סיביות יש שתיים בחזקת אֶן רמות: מאתיים חמישים ושש בשמונה סיביות, אלפיים ארבעים ושמונה באחת עשרה סיביות. |
| אֶף | ef | the letter F as it is said (RF) | 1: summary.f2 | זה הפרק הבא: אותות ותקשורת אַר אֶף. |
| אֲפֵלָה | afela | technical term: lishka afela (camera obscura) | 1: t2.a2 | הדרך הוותיקה ביותר היא לִשְׁכָּה אֲפֵלָה: קופסה חשוכה ובה נֶקֶב קטן. |
| אַר | ar | the letter R as it is said (RF) | 1: summary.f2 | זה הפרק הבא: אותות ותקשורת אַר אֶף. |
| בָּאִינְפְרָה-אָדוֹם | ba-infra-adom | loanword compound (infrared) | 3: t3.b3, t4.b6, summary.b3 | בָּאִינְפְרָה-אָדוֹם התרמי, חוֹם שהקרקע עצמה פולטת, גם בלילה. |
| בְּאֶן | be-en | the letter n, said en | 1: t5.a4 | בְּאֶן סיביות יש שתיים בחזקת אֶן רמות: מאתיים חמישים ושש בשמונה סיביות, אלפיים ארבעים ושמונה באחת עשרה סיביות. |
| בַּבְּאֵר | ba-be'er | homograph: be'er (a well) vs bar (a bar) / be'er (explained) | 2: t5.a3, t5.f1 | האלקטרונים נאספים בַּבְּאֵר. |
| בְּגַלָּאִים | be-gala'im | technical term: galai (a detector); can be read gal'ei (waves of) | 1: t5.a2 | לא כל פוֹטוֹן מצליח: בְּגַלָּאִים טובים, יותר מחצי. |
| בְּהָאבְּל | be-habl | name (Hubble); the bare word reads ha-evel (the mourning) or aval (but) | 1: t2.e3 | לכן הטלסקופים הגדולים בנויים מִמַּרְאוֹת: שתיים נקודה ארבע מטר בְּהָאבְּל, שש נקודה חמש בג׳יימס וֶב. |
| בְּהַחְזָרָה | be-hachzara | homograph: hachzara (reflection) vs ha-chazara (the rehearsal, the return) | 1: t2.f1 | כדי לקבל גם וגם מכופפים קרניים, בְּהַחְזָרָה או בשבירה. |
| בַּחֶבֶל | ba-chevel | homograph: chevel (a rope) vs chaval (a pity) | 2: t1.a8, t1.b1 | גל בַּחֶבֶל צריך חֶבֶל, וקול צריך אוויר. |
| בְּחוּלְיָה | be-chulya | rare word: chulya (a link of a chain) | 1: summary.c1 | ועל כל חוּלְיָה משלמים בְּחוּלְיָה אַחֶרֶת. |
| בְּלַנְדְסַט | be-landsat | name (Landsat) | 2: t3.c4, summary.c2 | מצלמה מודדת את זה בכמה ערוצים ספקטרליים: אחד עשר בְּלַנְדְסַט, שלושה עשר בְּסֶנְטִינֶל שתיים. |
| בְּמַכָּם | be-makam | acronym read as a word: makam (radar) | 1: summary.d2 | דרכם רואים בְּמַכָּם, בפרק עשר. |
| בְּמָנוֹת | be-manot | homograph: manot (portions) vs minut / monot | 2: t1.d1, summary.b1 | והוא מגיע בְּמָנוֹת, פוֹטוֹנִים, שאפשר לספור. |
| בְּמִסְפָּרִים | be-misparim | homograph: mispar (a number) vs mesaper (tells) | 2: t4.c4, t5.b3 | בְּמִסְפָּרִים: שלושים סנטימטר חֶלְקֵי שבעת אלפים ושישים מטר בשנייה הם ארבעים ושתיים וחצי מיקרו-שניות. |
| בַּמַּרְאָה | ba-mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 1: t2.e4 | בטלסקופ קַסֶגְרֶן הַמַּרְאָה הראשית שולחת את האור אֶל מַרְאָה משנית קטנה, והיא מחזירה אותו דרך חור בַּמַּרְאָה הראשית. |
| בְּנֶקֶב | be-nekev | homograph: nekev (a pinhole) vs nakav (he pierced, he named) | 2: opening.c3, t2.a4 | בְּנֶקֶב, בעדשה וּבְמַרְאָה. |
| בַּנִּרְאֶה | ba-nir'e | homograph: nir'e (visible) vs nir'a (seemed) | 1: t3.c3 | שלג לבן בַּנִּרְאֶה, אבל כהה באחת נקודה שש מיקרומטר: כך מבדילים בין שלג לענן. |
| בְּסֶנְטִינֶל | be-sentinel | name (Sentinel) | 3: t3.c4, t3.e4, summary.c2 | ופרטים קטנים פירושם רצועה צרה: כעשרה קילומטר, מול מאתיים ותשעים קילומטר בְּסֶנְטִינֶל שתיים. |
| בַּפֶּתַח | ba-petach | homograph: petach (an opening) vs patach (opened) | 1: t2.e6 | הוא אוסף רק את מה שנכנס בַּפֶּתַח שלו. |
| בָּרִיק | ba-rik | homograph: ba-rik (in vacuum) vs barik / be-reik | 4: t1.b3, t1.c3, t1.f2, summary.b1 | בָּרִיק הוא נָע כשלוש מאות אלף קילומטר בשנייה. |
| גָּדֵל | gadel | homograph: gadel (grows) vs gadal (grew) | 1: t4.b6 | והכתם גָּדֵל עם אורך הגל. |
| גְּדֵלָה | gdela | homograph: gdela (grows, feminine) vs gadla (grew) | 1: t1.f2 | כל הַסְּפֶּקְטְרוּם נָע בָּרִיק באותה מהירות, ואנרגיית הַפוֹטוֹן גְּדֵלָה עם התדירות. |
| גּוֹבַהּ | gova | homograph: gova (altitude) vs gove (collects, collector) | 4: t1.a4, t4.c4, t4.c5, summary.e3 | גּוֹבַהּ כפול, פיקסל כפול. |
| גַּלַּאי | galai | technical term: galai (a detector); can be read as the construct plural gal'ei | 4: t4.c1, t4.c4, t5.a1, summary.b7 | גַּלַּאי הוא משטח של סיליקון, מחולק לריבועים זעירים, אחד לכל פיקסל. |
| גַּלָּאִים | gala'im | technical term: gala'im (detectors) | 8: opening.c6, t2.e5, t4.c1, t5.b1 ... | שורה של עשרות אלפי גַּלָּאִים. |
| גַּמָּא | gama | Greek letter gamma | 1: t1.c2 | מהגל הארוך לקצר: רדיו, מיקרוגל, אִינְפְרָה-אָדוֹם, אור נִרְאֶה, אוּלְטְרָה-סָגוֹל, קרני אִיקְס וקרני גַּמָּא. |
| דִּי | di | the letter D as it is said (the mirror's diameter); bare די is read dai (enough) | 1: summary.b6 | העקיפה הופכת כל נקודה לכתם של אחת נקודה עשרים ושתיים לַמְדָּא חֶלְקֵי דִּי. |
| הָאוּלְטְרָה-סָגוֹל | ha-ultra-sagol | loanword compound (ultraviolet) | 1: t3.b3 | אוזון בולע את הָאוּלְטְרָה-סָגוֹל. |
| הָאִינְפְרָה-אָדוֹם | ha-infra-adom | loanword compound (infrared) | 4: t1.c5, t3.c3, t3.d2, t3.d3 | מים בולעים את הָאִינְפְרָה-אָדוֹם. |
| הָאֶלֶקְטְרוֹמַגְנֶטִי | ha-elektro-magneti | technical loanword (electromagnetic) | 1: t1.c1 | אור נִרְאֶה הוא רק פַּס צר אחד ממשפחה רחבה: הַסְּפֶּקְטְרוּם הָאֶלֶקְטְרוֹמַגְנֶטִי. |
| הַגּוֹבַהּ | ha-gova | homograph: gova (altitude) vs gove (collects, collector) | 2: t4.c3, t4.f3 | לכן הג'י אס די שווה לגודל הַגַּלַּאי כפול הַגּוֹבַהּ, חֶלְקֵי אורך המוקד. |
| הַגַּלַּאי | ha-galai | technical term: galai (a detector); can be read as the construct plural gal'ei | 4: t4.c1, t4.c2, t4.c3, t4.f3 | הגודל שלה הוא הג'י אס די: היטל הַגַּלַּאי על הקרקע. |
| הַגַּס | ha-gas | homograph: ha-gas (the coarse one) | 2: t4.d3, t4.f3 | הכלל: הַגַּס מבין השניים, הפיקסל או גבול העקיפה, קובע. |
| הַהֶחְזֵר | ha-hechzer | homograph: hechzer (the echo, the return) vs hachzar | 1: t3.a5 | מִטְעָד אקטיבי, כמו מַכָּם, משדר וקולט את הַהֶחְזֵר. |
| הַהַחְזָרָה | ha-hachzara | homograph: hachzara (reflection) vs ha-chazara (the rehearsal, the return) | 3: t2.b1, t2.b1, t2.e1 | אין לה סטייה כרומטית: הַהַחְזָרָה זהה בכל אורך גל. |
| הַחֶבֶל | ha-chevel | homograph: chevel (a rope) vs chaval (a pity) | 1: t1.a2 | מנענעים את הקצה, ולאורך הַחֶבֶל רצות פסגות. |
| הַחוּלְיוֹת | ha-chulyot | rare word: chulyot (links of a chain) | 1: summary.a2 | חמשת הנושאים הם הַחוּלְיוֹת של השרשרת: מהמכונית, דרך הַמַּרְאָה, ועד הַמִּסְפָּר שנרשם בפיקסל. |
| הַחוֹם | ha-chom | homograph: chom (heat) vs chum (brown) | 3: t3.a3, t3.a4, t3.f1 | מעל כחמישה מיקרומטר רואים את הַחוֹם של כדור הארץ. |
| הֶלְיוֹסִינְכְרוֹנִי | helyo-sinkhroni | technical loanword (sun-synchronous) | 1: opening.d5 | הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עִקְבַת קרקע, מסלול הֶלְיוֹסִינְכְרוֹנִי, והעובדה שכל גוף קוֹרֵן חוֹם. |
| הַמִּטְעָד | ha-mit'ad | acronym read as a word: mit'ad (payload) | 1: t3.a5 | המכשיר שבשבילו בנו את הלוויין הוא הַמִּטְעָד. |
| הַמִּסְפָּר | ha-mispar | homograph: mispar (a number) vs mesaper (tells) | 3: t5.a5, summary.a2, summary.b9 | וּבְאֵר מלאה היא רְוָויָה: אור נוסף כבר לא משנה את הַמִּסְפָּר. |
| הַמַּרְאָה | ha-mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 5: opening.b4, t2.e4, t4.b3, t4.d3 ... | ופיקסל של מטר מבזבז את הַמַּרְאָה. |
| הַמִּשְׂרַעַת | ha-misra'at | rare technical term: misra'at (amplitude) | 1: t1.a7 | מגדילים את הַמִּשְׂרַעַת, והתדירות לא זזה: גל חזק יותר אינו גל מהיר יותר. |
| הַנֶּקֶב | ha-nekev | homograph: nekev (a pinhole) vs nakav (he pierced, he named) | 2: t2.a2, t2.a3 | האור נָע בקווים ישרים, ועל הדופן שמול הַנֶּקֶב נוצרת דמות הפוכה. |
| הַנִּרְאֶה | ha-nir'e | homograph: nir'e (visible) vs nir'a (seemed) | 2: t3.b5, t3.f2 | ועננים חוסמים את האור הַנִּרְאֶה. |
| הַסְּפֶּקְטְרוּם | ha-spektrum | loanword (the spectrum) | 3: opening.d1, t1.c1, t1.f2 | אור נִרְאֶה הוא רק פַּס צר אחד ממשפחה רחבה: הַסְּפֶּקְטְרוּם הָאֶלֶקְטְרוֹמַגְנֶטִי. |
| הַפוֹטוֹן | ha-foton | loanword (photon), with f | 2: t1.d2, t1.f2 | אנרגיית הַפוֹטוֹן שווה לקבוע פְּלַאנְק כפול התדירות. |
| הַפוֹטוֹנִים | ha-fotonim | loanword (photons), with f | 2: t5.d1, t5.f3 | שלושה: הרעש הוא שורש מִסְפַּר הַפוֹטוֹנִים. |
| הָפַךְ | hafakh | homograph: hafakh (became, turned) vs hefekh (the opposite) | 1: summary.f1 | בסוף השרשרת האור הָפַךְ לסיביות, ואותן צריך להוריד לקרקע על גל רדיו. |
| הַפְּרָט | ha-prat | homograph: prat (a detail) vs peret / parat | 4: opening.c5, t3.e1, t4.s1, t5.e2 | מרחבית: הַפְּרָט הקטן ביותר על הקרקע. |
| הַקֶּרֶן | ha-keren | homograph: keren (a ray) vs karan (radiated) | 2: t2.b5, t2.b6 | ביציאה מזכוכית הַקֶּרֶן מתרחקת מֵהָאֲנָךְ. |
| הַשִּׁמְשָׁה | ha-shimsha | rare word: shimsha (a windshield, a pane); can be read ha-shemesh with a suffix | 1: opening.a1 | ברחוב חונות מכוניות, ואפשר לראות את הצורה של כל אחת: מִכְסֵה המנוע, הַשִּׁמְשָׁה הקדמית, והצל שהיא מטילה. |
| וֶב | veb | name (Webb) | 1: t2.e3 | לכן הטלסקופים הגדולים בנויים מִמַּרְאוֹת: שתיים נקודה ארבע מטר בְּהָאבְּל, שש נקודה חמש בג׳יימס וֶב. |
| וּבְאֵר | u-ve'er | homograph: be'er (a well) vs bar (a bar) / be'er (explained) | 2: t5.a5, t5.f1 | סיביות הן רמות בהירות, לא חַדּוּת, וּבְאֵר מלאה היא רְוָויָה. |
| וּבְמַרְאָה | u-ve-mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 1: opening.c3 | בְּנֶקֶב, בעדשה וּבְמַרְאָה. |
| וְגַלַּאי | ve-galai | technical term: galai (a detector); can be read as the construct plural gal'ei | 1: t1.d1 | לכן תמונה באור חלש יוצאת גרעינית, וְגַלַּאי של מצלמה סוֹפֵר מָנוֹת. |
| וְהַגְדִּילוּ | ve-hagdilu | homograph: ve-hagdilu (and enlarge!, imperative) vs ve-higdilu (and they enlarged) | 1: opening.s1 | פִּתְחוּ תמונה של לוויין צילום מסחרי, וְהַגְדִּילוּ אותה עד הסוף. |
| וְהַגּוֹבַהּ | ve-ha-gova | homograph: gova (altitude) vs gavoha (tall) | 1: t4.c2 | נותנים אותו שְׁנֵי משולשים דומים: בתוך המצלמה, הַגַּלַּאי ואורך המוקד; ובחוץ, הפיקסל על הקרקע וְהַגּוֹבַהּ. |
| וְהַגַּס | ve-ha-gas | homograph: gas (coarse) vs gaz (gas) / gas as a verb | 1: summary.b7 | וְהַגַּס מבין הפיקסל וגבול העקיפה קובע מה באמת רואים. |
| וְהַחוֹם | ve-ha-chom | homograph: chom (heat) vs chum (brown) | 1: t3.a4 | ובלילה האור המוחזר נעלם וְהַחוֹם נשאר: מצלמה תרמית מצלמת גם בחושך. |
| וְהַפוֹטוֹן | ve-ha-foton | loanword (photon), with f | 1: t1.d5 | וְהַפוֹטוֹן אינו חלקיק שרוכב על הגל. |
| וְהַפוֹטוֹנִים | ve-ha-fotonim | loanword (photons), with f | 1: t1.d5 | הגל וְהַפוֹטוֹנִים הם שְׁנֵי תיאורים של אותו אור. |
| וּכְבֵדָה | u-khveda | homograph: kveda (heavy, feminine) vs kvada (her liver) / kvuda (honor) | 1: summary.b2 | השנייה: נֶקֶב חד אבל חשוך, ועדשה מפרידה צבעים וּכְבֵדָה. |
| וְלָאִינְפְרָה-אָדוֹם | ve-la-infra-adom | loanword: infra-adom (infrared) | 1: t5.a2 | ומעל כאחת נקודה אחת מיקרומטר הסיליקון עיוור, וְלָאִינְפְרָה-אָדוֹם צריך חומרים אחרים. |
| וּמְקַדֵּם | u-mekadem | homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem | 1: t2.f2 | וּמְקַדֵּם השבירה תלוי מעט באורך הגל: נְפִיצָה. |
| וּמַרְאָה | u-mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 2: t1.f5, t5.f3 | בנושא הבא: נֶקֶב, עדשה וּמַרְאָה. |
| וְנַסּוּ | ve-nasu | homograph: ve-nasu (and try!, imperative) vs ve-nasu (and they fled) | 1: summary.e4 | וְנַסּוּ אותה קודם בארגז החול שבדף הסיכום. |
| וְנֶקֶב | ve-nekev | homograph: nekev (a pinhole) vs nakav (he pierced, he named) | 1: t2.a4 | וְנֶקֶב קטן יותר אינו תמיד טוב יותר: בְּנֶקֶב זעיר באמת הדמות שוב מיטשטשת. |
| וּפוֹטוֹן | u-foton | loanword (photon), with f | 1: t1.d3 | וּפוֹטוֹן אִינְפְרָה-אָדוֹם תרמי נושא פי שמונה עשר פחות מִפוֹטוֹן ירוק. |
| וּפְרָט | u-frat | homograph: prat (a detail) vs parat (he itemized) | 1: t4.a4 | וּפְרָט של שלושים סנטימטר דורש אפס נקודה שש מיקרו-רדיאן. |
| חֶבֶל | chevel | homograph: chevel (a rope) vs chaval (a pity) | 2: opening.d7, t1.b1 | גל בַּחֶבֶל צריך חֶבֶל, וקול צריך אוויר. |
| חַדּוּת | chadut | homograph: chadut (sharpness) vs chadot (sharp, feminine plural) | 2: opening.b4, t5.f1 | סיביות הן רמות בהירות, לא חַדּוּת, וּבְאֵר מלאה היא רְוָויָה. |
| חוֹל | chol | homograph: chol (sand) vs chul (abroad) | 1: t2.b3 | קֶרֶן שֶׁחוֹצָה את הגבול בזווית מסתובבת, כמו עֲגָלָה שגלגל אחד שלה עוֹלֶה על חוֹל. |
| חוּלְיָה | chulya | rare word: chulya (a link of a chain) | 1: summary.c1 | ועל כל חוּלְיָה משלמים בְּחוּלְיָה אַחֶרֶת. |
| חוּלְיוֹת | chulyot | rare word: chulyot (links of a chain) | 1: opening.c1 | הפרק בנוי כשרשרת, מהמכונית אֶל התמונה, ובה חמש חוּלְיוֹת. |
| חוֹם | chom | homograph: chom (heat) vs chum (brown) | 3: opening.d5, t3.a2, summary.b3 | השני: חוֹם שהקרקע פולטת בעצמה. |
| חוֹצֶה | chotse | homograph: chotse (crosses) vs chutsa (outward) | 2: t1.b1, t3.b1 | אבל אור השמש חוֹצֶה מאה וחמישים מיליון קילומטר של רִיק. |
| חֶלְקֵי | chelkei | homograph: chelkei (divided by) vs chelki (partial) | 11: t1.b5, t2.b5, t3.d5, t3.d6 ... | לכן זמן השורה שווה לג'י אס די חֶלְקֵי מהירות הסריקה. |
| כְּבֵדָה | kveda | homograph: kveda (heavy, feminine) vs kvada (her liver) / kvuda (honor) | 1: summary.c1 | פְּרָט קטן יותר דורש מַרְאָה כְּבֵדָה יותר או מסלול נמוך יותר, ומקבל פחות אור בכל פיקסל. |
| כְּוִויַּית | kviyat | construct state: kviyat (a burn of) | 1: t1.d4 | כְּוִויַּית שמש נגרמת מִפוֹטוֹנִים של אוּלְטְרָה-סָגוֹל. |
| כּוֹזֵב | kozev | rare word: kozev (false) | 4: opening.d2, t3.d2, t3.f3, summary.b4 | צמחייה בריאה אדומה בוהקת בצבע כּוֹזֵב, והנתונים אמיתיים. |
| כִּשְׁנֵי | ki-shnei | homograph: shnei (two of) vs sheni (second) | 2: t3.b5, summary.d2 | בממוצע הם מכסים כִּשְׁנֵי שלישים מכדור הארץ, ולכן לוויין צילום אופטי מחכה לשמיים בהירים. |
| כִּתְבוּ | kitvu | homograph: kitvu (write!, imperative) vs katvu (they wrote) | 1: summary.e3 | כִּתְבוּ הצעה קצרה: באיזה גּוֹבַהּ, איזו מַרְאָה, איזה פיקסל ואורך מוקד, כמה שלבי טי די איי, ועל מה אתם מוותרים. |
| לָאֲנָךְ | la-anakh | technical term: anakh (the normal, a plumb line) | 2: t2.b5, t2.f2 | שניים: לפי חוק סְנֶל, קֶרֶן שנכנסת לחומר צפוף יותר מתקרבת לָאֲנָךְ. |
| לַמְדָּא | lamda | Greek letter lambda | 2: t1.a4, summary.b6 | אורך גל, לַמְדָּא, הוא המרחק בין שתי פסגות. |
| לְמַכָּם | le-makam | acronym read as a word: makam (radar) | 1: opening.d4 | הפרק הזה הוא גם הבסיס לפרקים הבאים: לאותות, לְמַכָּם ולעיבוד תמונה. |
| לְמִסְפָּר | le-mispar | homograph: mispar (a number) vs mesaper (tells) | 2: t5.a3, t5.f1 | בסוף החשיפה סוֹפְרִים אותם, והספירה הופכת לְמִסְפָּר. |
| לְמִסְפָּרִים | le-misparim | homograph: misparim (numbers) vs mesaprim (tell) | 2: opening.c6, summary.b8 | החמישית: הופכים את האור לְמִסְפָּרִים. |
| לַמְּקַדֵּם | la-mekadem | homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem | 1: t2.b4 | חוק סְנֶל: מְקַדֵּם השבירה הראשון כפול סינוס זווית הפגיעה, שווה לַמְּקַדֵּם השני כפול סינוס זווית השבירה. |
| לִפְרָט | li-prat | homograph: li-prat (for a detail) vs lifrot (to itemize, to change money) | 1: summary.b6 | לכן לִפְרָט של שלושים סנטימטר צריך מַרְאָה של כמטר, וזום לא יעזור. |
| לִשְׁכָּה | lishka | technical term: lishka afela (camera obscura) | 1: t2.a2 | הדרך הוותיקה ביותר היא לִשְׁכָּה אֲפֵלָה: קופסה חשוכה ובה נֶקֶב קטן. |
| מַבְחִינָה | mavchina | homograph: mavchina (discerns, feminine) vs mi-bchina (in terms of) | 5: opening.b1, t4.a3, t4.a4, t4.f1 ... | פי שמונים פחות ממה שהעין מַבְחִינָה. |
| מִגּוֹבַהּ | mi-gova | homograph: mi-gova (from an altitude of) vs megube (backed up) | 9: opening.a3, t3.f4, t4.a2, t4.a3 ... | מִגּוֹבַהּ אלף קילומטר אותה זווית מכסה שישים סנטימטר. |
| מִגַּלַּאי | mi-galai | technical term: galai (a detector); can be read as the construct plural gal'ei | 1: t2.d4 | באורך מוקד של עשרים סנטימטר הדמות שלה היא עשירית מִגַּלַּאי אחד. |
| מַדַּד | madad | homograph: madad (an index, construct) vs madad (he measured) | 1: t3.d5 | מִסְפָּר אחד לכל פיקסל מסכם את זה, מַדַּד הצמחייה אן די וי איי: אִינְפְרָה-אָדוֹם קרוב פחות אדום, חֶלְקֵי אִינְפְרָה-אָדוֹם קרוב ועוד אדום. |
| מֵהָאִינְפְרָה-אָדוֹם | me-ha-infra-adom | loanword compound (infrared) | 2: t1.e2, t3.c2 | עָלֶה מחזיר רק שנים עשר אחוזים מהאור הירוק, אבל כמחצית מֵהָאִינְפְרָה-אָדוֹם הקרוב. |
| מֵהָאֲנָךְ | me-ha-anakh | technical term: anakh (the normal, a plumb line) | 2: t2.b1, t2.b6 | ביציאה מזכוכית הַקֶּרֶן מתרחקת מֵהָאֲנָךְ. |
| מֵהַחֶבֶל | me-ha-chevel | homograph: chevel (a rope) vs chaval (a pity) | 1: t1.b4 | והקשר מֵהַחֶבֶל נכון גם כאן: מהירות האור שווה לאורך הגל כפול התדירות. |
| מֵהַפוֹטוֹן | me-ha-foton | technical term: photon (the letter pe is read f) | 1: t5.s1 | סיכום הנושא החמישי: מֵהַפוֹטוֹן לתמונה. |
| מֵחֶבֶל | me-chevel | homograph: me-chevel (from a rope) vs mechabel (a saboteur) | 1: t1.a1 | וכדי להבין אור, מתחילים מֵחֶבֶל. |
| מֵחֲלָקִים | me-chalakim | homograph: me-chalakim (from parts) vs mechalkim (divide) | 1: summary.d1 | בנינו את כל זה מֵחֲלָקִים פשוטים: רק רעש פוֹטוֹנִים, אופטיקה מושלמת, בלי רעידות ובלי טשטוש. |
| מִטְעָד | mit'ad | acronym read as a word: mit'ad (payload) | 3: t3.a5, t3.a5, t3.f1 | אחד: מצלמה היא מִטְעָד פסיבי. |
| מַכָּם | makam | acronym read as a word: makam (radar) | 1: t3.a5 | מִטְעָד אקטיבי, כמו מַכָּם, משדר וקולט את הַהֶחְזֵר. |
| מִכְסֵה | mikhse | homograph: mikhse (the cover of) vs mekhase (covers) / mikhsa (a quota) | 1: opening.a1 | ברחוב חונות מכוניות, ואפשר לראות את הצורה של כל אחת: מִכְסֵה המנוע, הַשִּׁמְשָׁה הקדמית, והצל שהיא מטילה. |
| מִמַּרְאוֹת | mi-mar'ot | homograph: mi-mar'ot (from mirrors) vs mer'ot | 4: opening.d1, t2.e3, t2.f3, summary.b2 | וטלסקופ של לוויין בנוי מִמַּרְאוֹת, מקופלות בתצורת קַסֶגְרֶן. |
| מָנוֹת | manot | homograph: manot (portions) vs minut / monot | 2: opening.c2, t1.d1 | אור, שהוא גל, וגם זרם של מָנוֹת. |
| מִנְסָרָה | minsara | technical term: minsara (a prism) | 1: t2.c2 | לכן מִנְסָרָה פורשת אור לבן למניפה של צבעים. |
| מְסַפֵּר | mesaper | homograph: mesaper (tells) vs mispar (a number) | 3: opening.c4, t2.f4, t3.s1 | אבל איזה אור הטלסקופ אוסף, ומה האור הזה מְסַפֵּר? |
| מִסְפַּר | mispar | homograph: mispar (the number of, construct) vs mesaper (tells) | 3: t1.a4, t5.d1, t5.f3 | תדירות היא מִסְפַּר הפסגות שעוברות בשנייה. |
| מִסְפָּר | mispar | homograph: mispar (a number) vs mesaper (tells) | 1: t3.d5 | מִסְפָּר אחד לכל פיקסל מסכם את זה, מַדַּד הצמחייה אן די וי איי: אִינְפְרָה-אָדוֹם קרוב פחות אדום, חֶלְקֵי אִינְפְרָה-אָדוֹם קרוב ועוד אדום. |
| מִפוֹטוֹן | mi-foton | loanword (photon), with f | 1: t1.d3 | וּפוֹטוֹן אִינְפְרָה-אָדוֹם תרמי נושא פי שמונה עשר פחות מִפוֹטוֹן ירוק. |
| מִפוֹטוֹנִים | mi-fotonim | loanword (photons), with f | 1: t1.d4 | כְּוִויַּית שמש נגרמת מִפוֹטוֹנִים של אוּלְטְרָה-סָגוֹל. |
| מְקַדֵּם | mekadem | homograph: mekadem (a coefficient, an index) vs mukdam (early) / mi-kedem | 3: t2.b2, t2.b4, t2.c1 | מְקַדֵּם השבירה תלוי מעט באורך הגל: כחול נשבר קצת יותר מאדום. |
| מַרְאָה | mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 15: t2.e1, t2.e4, t4.b1, t4.b2 ... | מַרְאָה של כמטר. |
| מְרַכֶּזֶת | merakezet | homograph: merakezet (converging, focuses) vs merkazit (central) | 2: t2.d1, t2.e1 | עדשה מְרַכֶּזֶת שוברת קרניים מקבילות אֶל נקודה אחת, המוקד. |
| מִשְׂרַעַת | misra'at | rare technical term: misra'at (amplitude) | 1: t1.a4 | מִשְׂרַעַת היא גּוֹבַהּ הפסגה. |
| נָע | na | homograph: na (moves) vs no'a / ne'a | 4: t1.b3, t1.f2, t2.a2, t5.d5 | בָּרִיק הוא נָע כשלוש מאות אלף קילומטר בשנייה. |
| נָעָה | na'a | homograph: na'a (moves, feminine) vs ne'a / no'a | 1: t5.c1 | במקום זה הלוויין מסתובב בזמן הצילום, והשורה נָעָה על הקרקע לאט יותר. |
| נְפִיצָה | nefitsa | rare technical term: nefitsa (dispersion) | 2: t2.c1, t2.f2 | זו נְפִיצָה. |
| נֶקֶב | nekev | homograph: nekev (a pinhole) vs nakav (he pierced, he named) | 4: t1.f5, t2.a2, t2.f1, summary.b2 | בנושא הבא: נֶקֶב, עדשה וּמַרְאָה. |
| נִרְאֶה | nir'e | homograph: nir'e (visible) vs nir'a (seemed) / nir'e (we shall see) | 3: t1.c1, t1.c2, t4.a1 | עצם רחוק נִרְאֶה קטן כי הוא תופס זווית קטנה. |
| סוֹפֵר | sofer | homograph: sofer (counts) vs super / safar (counted) | 1: t1.d1 | לכן תמונה באור חלש יוצאת גרעינית, וְגַלַּאי של מצלמה סוֹפֵר מָנוֹת. |
| סוֹפְרִים | sofrim | homograph: sofrim (count, plural) vs sfarim (books) | 1: t5.a3 | בסוף החשיפה סוֹפְרִים אותם, והספירה הופכת לְמִסְפָּר. |
| סְנֶל | snel | name (Snell) | 2: t2.b4, t2.f2 | שניים: לפי חוק סְנֶל, קֶרֶן שנכנסת לחומר צפוף יותר מתקרבת לָאֲנָךְ. |
| עֲגָלָה | agala | homograph: agala (a cart) vs egla (a calf) | 1: t2.b3 | קֶרֶן שֶׁחוֹצָה את הגבול בזווית מסתובבת, כמו עֲגָלָה שגלגל אחד שלה עוֹלֶה על חוֹל. |
| עוֹלָה | ola | gender homograph: ola (rises, feminine) vs ole | 1: t1.a2 | אבל כל נקודה בו רק עוֹלָה ויורדת במקומה. |
| עוֹלֶה | ole | gender homograph: ole (rises, costs; masculine) vs ola | 1: t2.b3 | קֶרֶן שֶׁחוֹצָה את הגבול בזווית מסתובבת, כמו עֲגָלָה שגלגל אחד שלה עוֹלֶה על חוֹל. |
| עָלֶה | ale | homograph: ale (a leaf) vs ala (went up) / ole | 2: t1.e2, t3.d6 | עָלֶה מחזיר רק שנים עשר אחוזים מהאור הירוק, אבל כמחצית מֵהָאִינְפְרָה-אָדוֹם הקרוב. |
| עִקְבַת | ikvat | construct state of ikva (ground track of) | 1: opening.d5 | הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עִקְבַת קרקע, מסלול הֶלְיוֹסִינְכְרוֹנִי, והעובדה שכל גוף קוֹרֵן חוֹם. |
| פוֹטוֹן | foton | loanword (photon), with f | 3: t1.d3, t5.a1, t5.a2 | פוֹטוֹן שפוגע בריבוע יכול לשחרר בו אלקטרון. |
| פוֹטוֹנִים | fotonim | loanword (photons), with f | 6: t1.d1, t1.d4, t5.d1, t5.f1 ... | פוֹטוֹנִים מגיעים באקראי, כמו טיפות גשם. |
| פּוּשְׁבְּרוּם | pushbrum | loanword: pushbroom | 2: t5.b1, t5.f2 | שניים: מצלמת פּוּשְׁבְּרוּם בונה את התמונה שורה אחרי שורה. |
| פְּלַאנְק | plank | name (Planck) | 1: t1.d2 | אנרגיית הַפוֹטוֹן שווה לקבוע פְּלַאנְק כפול התדירות. |
| פַּס | pas | homograph: pas (a band, a strip) vs pes | 4: t1.c1, t5.e2, t5.f3, summary.c2 | טי די איי וּמַרְאָה גדולה מחזירים את האור, והמחיר של רזולוציה גבוהה הוא פַּס צר. |
| פַּסִּים | pasim | homograph: pasim (bands, strips) | 2: t3.b3, t3.f2 | שניים: האטמוספרה מפזרת גל קצר ובולעת פַּסִּים שלמים. |
| פְּרָט | prat | homograph: prat (a detail) vs peret / parat | 4: opening.a3, opening.b4, t3.f4, summary.c1 | עכשיו השאלה המנחה עצמה: כמה פְּרָט אפשר לראות מִגּוֹבַהּ חמש מאות קילומטר? |
| פֶּתַח | petach | homograph: petach (an opening) vs patach (opened) | 3: t2.a5, t4.b1, t4.b1 | וכל מַרְאָה היא פֶּתַח. |
| פִּתְחוּ | pitchu | homograph: pitchu (open!, imperative) vs patchu (they opened) | 1: opening.s1 | פִּתְחוּ תמונה של לוויין צילום מסחרי, וְהַגְדִּילוּ אותה עד הסוף. |
| קוֹרֵן | koren | homograph: koren (radiates) vs karan (radiated) / keren (a ray) | 1: opening.d5 | הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עִקְבַת קרקע, מסלול הֶלְיוֹסִינְכְרוֹנִי, והעובדה שכל גוף קוֹרֵן חוֹם. |
| קַסֶגְרֶן | kasegren | name (Cassegrain) | 3: t2.e4, t2.f3, summary.b2 | וטלסקופ של לוויין בנוי מִמַּרְאוֹת, מקופלות בתצורת קַסֶגְרֶן. |
| קְעוּרָה | ke'ura | rare word: ke'ura (concave) | 1: t2.e1 | מַרְאָה קְעוּרָה מְרַכֶּזֶת אור כמו עדשה, ויש לה ארבעה יתרונות. |
| קֶרֶן | keren | homograph: keren (a ray) vs karan (radiated) | 3: t2.b1, t2.b3, t2.f2 | דרך אחת לכופף קֶרֶן: להחזיר אותה. |
| רְוָויָה | revaya | homograph: revaya (saturation) vs revuya (saturated) | 2: t5.a5, t5.f1 | סיביות הן רמות בהירות, לא חַדּוּת, וּבְאֵר מלאה היא רְוָויָה. |
| רוֹחְבִּי | rochbi | technical term: rochbi (transverse); can be read rechavi | 2: t1.a8, t1.b2 | זה גל אֶלֶקְטְרוֹמַגְנֶטִי, וגם הוא גל רוֹחְבִּי. |
| רִיק | rik | homograph: rik (vacuum) vs reik (empty) | 1: t1.b1 | אבל אור השמש חוֹצֶה מאה וחמישים מיליון קילומטר של רִיק. |
| שֶׁהַבְּאֵר | she-ha-be'er | homograph: be'er (a well) vs bar (a bar) / be'er (explained) | 1: t5.d2 | ככל שֶׁהַבְּאֵר מלאה יותר, התמונה נקייה יותר. |
| שֶׁחוֹצָה | she-chotsa | homograph: chotsa (crosses, feminine) vs chutsa (outward) | 1: t2.b3 | קֶרֶן שֶׁחוֹצָה את הגבול בזווית מסתובבת, כמו עֲגָלָה שגלגל אחד שלה עוֹלֶה על חוֹל. |
| שָׁם | sham | homograph: sham (there) vs shem (a name) | 1: opening.b1 | אילו הייתם שָׁם למעלה בעצמכם, העין שלכם הייתה מַבְחִינָה רק בפרטים של כמאה וחמישים מטר. |
| שֶׁמַּרְאָה | she-mar'a | homograph: mar'a (a mirror) vs mar'e (a sight, shows) | 1: t4.b3 | גבול הדיפרקציה: הזווית הקטנה ביותר שֶׁמַּרְאָה מפרידה היא בערך אחת נקודה עשרים ושתיים כפול אורך הגל, חֶלְקֵי קוטר הַמַּרְאָה. |
| שְׁנֵי | shnei | homograph: shnei (two of) vs sheni (second) | 4: t1.d5, t3.a2, t3.b1, t4.c2 | לקרינה יש שְׁנֵי מקורות. |
| שֶׁנָּע | she-na | homograph: na (moves) vs no'a / ne'a | 1: summary.b1 | הראשונה: מהמכונית יוצא אור, גל אֶלֶקְטְרוֹמַגְנֶטִי שֶׁנָּע כשלוש מאות אלף קילומטר בשנייה, גם בָּרִיק. |
| תּוֹרְכֶם | torkhem | rare form: torkhem (your turn) | 1: summary.e1 | ועכשיו תּוֹרְכֶם: חברה אזרחית רוצה לספור מכוניות בחניונים, ומבקשת מכם מצלמה של לוויין. |

### Test text (97 sentences that together hold every vocalized form, 994 words, about 6,356 characters, about 8 minutes at the estimate rate)

Send these sentences to the voice exactly as written (each is a sentence of the `say` text of the row named):

- `opening.s1` פִּתְחוּ תמונה של לוויין צילום מסחרי, וְהַגְדִּילוּ אותה עד הסוף.
- `opening.a1` ברחוב חונות מכוניות, ואפשר לראות את הצורה של כל אחת: מִכְסֵה המנוע, הַשִּׁמְשָׁה הקדמית, והצל שהיא מטילה.
- `opening.b1` אילו הייתם שָׁם למעלה בעצמכם, העין שלכם הייתה מַבְחִינָה רק בפרטים של כמאה וחמישים מטר.
- `opening.c1` הפרק בנוי כשרשרת, מהמכונית אֶל התמונה, ובה חמש חוּלְיוֹת.
- `opening.c3` בְּנֶקֶב, בעדשה וּבְמַרְאָה.
- `opening.d4` הפרק הזה הוא גם הבסיס לפרקים הבאים: לאותות, לְמַכָּם ולעיבוד תמונה.
- `opening.d5` הכול נשען על מה שכבר למדתם: מהירות במסלול נמוך, עִקְבַת קרקע, מסלול הֶלְיוֹסִינְכְרוֹנִי, והעובדה שכל גוף קוֹרֵן חוֹם.
- `t1.a1` וכדי להבין אור, מתחילים מֵחֶבֶל.
- `t1.a2` אבל כל נקודה בו רק עוֹלָה ויורדת במקומה.
- `t1.a2` מנענעים את הקצה, ולאורך הַחֶבֶל רצות פסגות.
- `t1.a4` מִשְׂרַעַת היא גּוֹבַהּ הפסגה.
- `t1.a7` מגדילים את הַמִּשְׂרַעַת, והתדירות לא זזה: גל חזק יותר אינו גל מהיר יותר.
- `t1.a8` בקול היא לאורך הכיוון: גל אוֹרְכִּי.
- `t1.b1` גל בַּחֶבֶל צריך חֶבֶל, וקול צריך אוויר.
- `t1.b1` אבל אור השמש חוֹצֶה מאה וחמישים מיליון קילומטר של רִיק.
- `t1.b2` זה גל אֶלֶקְטְרוֹמַגְנֶטִי, וגם הוא גל רוֹחְבִּי.
- `t1.b4` והקשר מֵהַחֶבֶל נכון גם כאן: מהירות האור שווה לאורך הגל כפול התדירות.
- `t1.c1` אור נִרְאֶה הוא רק פַּס צר אחד ממשפחה רחבה: הַסְּפֶּקְטְרוּם הָאֶלֶקְטְרוֹמַגְנֶטִי.
- `t1.c2` מהגל הארוך לקצר: רדיו, מיקרוגל, אִינְפְרָה-אָדוֹם, אור נִרְאֶה, אוּלְטְרָה-סָגוֹל, קרני אִיקְס וקרני גַּמָּא.
- `t1.d1` לכן תמונה באור חלש יוצאת גרעינית, וְגַלַּאי של מצלמה סוֹפֵר מָנוֹת.
- `t1.d2` אנרגיית הַפוֹטוֹן שווה לקבוע פְּלַאנְק כפול התדירות.
- `t1.d3` וּפוֹטוֹן אִינְפְרָה-אָדוֹם תרמי נושא פי שמונה עשר פחות מִפוֹטוֹן ירוק.
- `t1.d4` כְּוִויַּית שמש נגרמת מִפוֹטוֹנִים של אוּלְטְרָה-סָגוֹל.
- `t1.d5` הגל וְהַפוֹטוֹנִים הם שְׁנֵי תיאורים של אותו אור.
- `t1.d5` וְהַפוֹטוֹן אינו חלקיק שרוכב על הגל.
- `t1.e2` עָלֶה מחזיר רק שנים עשר אחוזים מהאור הירוק, אבל כמחצית מֵהָאִינְפְרָה-אָדוֹם הקרוב.
- `t1.f2` כל הַסְּפֶּקְטְרוּם נָע בָּרִיק באותה מהירות, ואנרגיית הַפוֹטוֹן גְּדֵלָה עם התדירות.
- `t1.f5` בנושא הבא: נֶקֶב, עדשה וּמַרְאָה.
- `t2.a2` הדרך הוותיקה ביותר היא לִשְׁכָּה אֲפֵלָה: קופסה חשוכה ובה נֶקֶב קטן.
- `t2.a2` האור נָע בקווים ישרים, ועל הדופן שמול הַנֶּקֶב נוצרת דמות הפוכה.
- `t2.a4` וְנֶקֶב קטן יותר אינו תמיד טוב יותר: בְּנֶקֶב זעיר באמת הדמות שוב מיטשטשת.
- `t2.b3` קֶרֶן שֶׁחוֹצָה את הגבול בזווית מסתובבת, כמו עֲגָלָה שגלגל אחד שלה עוֹלֶה על חוֹל.
- `t2.b4` חוק סְנֶל: מְקַדֵּם השבירה הראשון כפול סינוס זווית הפגיעה, שווה לַמְּקַדֵּם השני כפול סינוס זווית השבירה.
- `t2.b6` ביציאה מזכוכית הַקֶּרֶן מתרחקת מֵהָאֲנָךְ.
- `t2.c2` לכן מִנְסָרָה פורשת אור לבן למניפה של צבעים.
- `t2.d4` באורך מוקד של עשרים סנטימטר הדמות שלה היא עשירית מִגַּלַּאי אחד.
- `t2.d5` סטייה כרומטית: כל צבע מתמקד במקום אַחֵר.
- `t2.e1` מַרְאָה קְעוּרָה מְרַכֶּזֶת אור כמו עדשה, ויש לה ארבעה יתרונות.
- `t2.e1` אין לה סטייה כרומטית: הַהַחְזָרָה זהה בכל אורך גל.
- `t2.e3` לכן הטלסקופים הגדולים בנויים מִמַּרְאוֹת: שתיים נקודה ארבע מטר בְּהָאבְּל, שש נקודה חמש בג׳יימס וֶב.
- `t2.e4` בטלסקופ קַסֶגְרֶן הַמַּרְאָה הראשית שולחת את האור אֶל מַרְאָה משנית קטנה, והיא מחזירה אותו דרך חור בַּמַּרְאָה הראשית.
- `t2.e6` הוא אוסף רק את מה שנכנס בַּפֶּתַח שלו.
- `t2.f1` כדי לקבל גם וגם מכופפים קרניים, בְּהַחְזָרָה או בשבירה.
- `t2.f2` וּמְקַדֵּם השבירה תלוי מעט באורך הגל: נְפִיצָה.
- `t2.f2` שניים: לפי חוק סְנֶל, קֶרֶן שנכנסת לחומר צפוף יותר מתקרבת לָאֲנָךְ.
- `t2.f4` אבל איזה אור הטלסקופ אוסף, ומה האור הזה מְסַפֵּר?
- `t3.a1` מלוויין עושים את זה בגלים אֶלֶקְטְרוֹמַגְנֶטִיִּים.
- `t3.a3` מעל כחמישה מיקרומטר רואים את הַחוֹם של כדור הארץ.
- `t3.a4` ובלילה האור המוחזר נעלם וְהַחוֹם נשאר: מצלמה תרמית מצלמת גם בחושך.
- `t3.a5` מִטְעָד אקטיבי, כמו מַכָּם, משדר וקולט את הַהֶחְזֵר.
- `t3.a5` המכשיר שבשבילו בנו את הלוויין הוא הַמִּטְעָד.
- `t3.b3` אֵדֵי מים ופחמן דו-חמצני בולעים פַּסִּים שלמים בָּאִינְפְרָה-אָדוֹם.
- `t3.b3` אוזון בולע את הָאוּלְטְרָה-סָגוֹל.
- `t3.b5` ועננים חוסמים את האור הַנִּרְאֶה.
- `t3.b5` בממוצע הם מכסים כִּשְׁנֵי שלישים מכדור הארץ, ולכן לוויין צילום אופטי מחכה לשמיים בהירים.
- `t3.c3` שלג לבן בַּנִּרְאֶה, אבל כהה באחת נקודה שש מיקרומטר: כך מבדילים בין שלג לענן.
- `t3.d2` בצבע כּוֹזֵב מציגים ערוץ שהעין לא רואה: הָאִינְפְרָה-אָדוֹם הקרוב באדום, האדום בירוק, והירוק בכחול.
- `t3.d5` מִסְפָּר אחד לכל פיקסל מסכם את זה, מַדַּד הצמחייה אן די וי איי: אִינְפְרָה-אָדוֹם קרוב פחות אדום, חֶלְקֵי אִינְפְרָה-אָדוֹם קרוב ועוד אדום.
- `t3.e1` מרחבית: הַפְּרָט הקטן ביותר על הקרקע.
- `t3.f4` עכשיו השאלה המנחה עצמה: כמה פְּרָט אפשר לראות מִגּוֹבַהּ חמש מאות קילומטר?
- `t4.a4` וּפְרָט של שלושים סנטימטר דורש אפס נקודה שש מיקרו-רדיאן.
- `t4.b1` וכל מַרְאָה היא פֶּתַח.
- `t4.b3` גבול הדיפרקציה: הזווית הקטנה ביותר שֶׁמַּרְאָה מפרידה היא בערך אחת נקודה עשרים ושתיים כפול אורך הגל, חֶלְקֵי קוטר הַמַּרְאָה.
- `t4.b6` והכתם גָּדֵל עם אורך הגל.
- `t4.c2` נותנים אותו שְׁנֵי משולשים דומים: בתוך המצלמה, הַגַּלַּאי ואורך המוקד; ובחוץ, הפיקסל על הקרקע וְהַגּוֹבַהּ.
- `t4.c3` לכן הג'י אס די שווה לגודל הַגַּלַּאי כפול הַגּוֹבַהּ, חֶלְקֵי אורך המוקד.
- `t4.c4` בְּמִסְפָּרִים: גַּלַּאי של שמונה מיקרומטר, גּוֹבַהּ של חמש מאות קילומטר, אורך מוקד של שלוש עשרה נקודה שלוש מטר.
- `t4.d3` הכלל: הַגַּס מבין השניים, הפיקסל או גבול העקיפה, קובע.
- `t5.s1` סיכום הנושא החמישי: מֵהַפוֹטוֹן לתמונה.
- `t5.a2` לא כל פוֹטוֹן מצליח: בְּגַלָּאִים טובים, יותר מחצי.
- `t5.a2` ומעל כאחת נקודה אחת מיקרומטר הסיליקון עיוור, וְלָאִינְפְרָה-אָדוֹם צריך חומרים אחרים.
- `t5.a3` בסוף החשיפה סוֹפְרִים אותם, והספירה הופכת לְמִסְפָּר.
- `t5.a4` בְּאֶן סיביות יש שתיים בחזקת אֶן רמות: מאתיים חמישים ושש בשמונה סיביות, אלפיים ארבעים ושמונה באחת עשרה סיביות.
- `t5.b1` במצלמת פּוּשְׁבְּרוּם יש שורה ארוכה אחת של גַּלָּאִים, לרוחב המסלול.
- `t5.c1` במקום זה הלוויין מסתובב בזמן הצילום, והשורה נָעָה על הקרקע לאט יותר.
- `t5.d2` ככל שֶׁהַבְּאֵר מלאה יותר, התמונה נקייה יותר.
- `t5.f1` סיביות הן רמות בהירות, לא חַדּוּת, וּבְאֵר מלאה היא רְוָויָה.
- `t5.f1` אחד: פוֹטוֹנִים משחררים אלקטרונים בַּבְּאֵר של כל פיקסל, והספירה הופכת לְמִסְפָּר.
- `t5.f3` שלושה: הרעש הוא שורש מִסְפַּר הַפוֹטוֹנִים.
- `summary.a2` חמשת הנושאים הם הַחוּלְיוֹת של השרשרת: מהמכונית, דרך הַמַּרְאָה, ועד הַמִּסְפָּר שנרשם בפיקסל.
- `summary.b1` והוא מגיע בְּמָנוֹת, פוֹטוֹנִים, שאפשר לספור.
- `summary.b1` הראשונה: מהמכונית יוצא אור, גל אֶלֶקְטְרוֹמַגְנֶטִי שֶׁנָּע כשלוש מאות אלף קילומטר בשנייה, גם בָּרִיק.
- `summary.b2` השנייה: נֶקֶב חד אבל חשוך, ועדשה מפרידה צבעים וּכְבֵדָה.
- `summary.b6` העקיפה הופכת כל נקודה לכתם של אחת נקודה עשרים ושתיים לַמְדָּא חֶלְקֵי דִּי.
- `summary.b6` לכן לִפְרָט של שלושים סנטימטר צריך מַרְאָה של כמטר, וזום לא יעזור.
- `summary.b7` וְהַגַּס מבין הפיקסל וגבול העקיפה קובע מה באמת רואים.
- `summary.b8` החמישית: הופכים את האור לְמִסְפָּרִים.
- `summary.c1` ועל כל חוּלְיָה משלמים בְּחוּלְיָה אַחֶרֶת.
- `summary.c1` פְּרָט קטן יותר דורש מַרְאָה כְּבֵדָה יותר או מסלול נמוך יותר, ומקבל פחות אור בכל פיקסל.
- `summary.c2` והמצלמה מכסה פַּס צר: עשרה עד חמישה עשר קילומטר במצלמות שרואות מכוניות, מול מאה שמונים וחמישה קילומטר בְּלַנְדְסַט ומאתיים ותשעים בְּסֶנְטִינֶל שתיים.
- `summary.d1` בנינו את כל זה מֵחֲלָקִים פשוטים: רק רעש פוֹטוֹנִים, אופטיקה מושלמת, בלי רעידות ובלי טשטוש.
- `summary.d2` דרכם רואים בְּמַכָּם, בפרק עשר.
- `summary.e1` ועכשיו תּוֹרְכֶם: חברה אזרחית רוצה לספור מכוניות בחניונים, ומבקשת מכם מצלמה של לוויין.
- `summary.e3` כִּתְבוּ הצעה קצרה: באיזה גּוֹבַהּ, איזו מַרְאָה, איזה פיקסל ואורך מוקד, כמה שלבי טי די איי, ועל מה אתם מוותרים.
- `summary.e4` וְנַסּוּ אותה קודם בארגז החול שבדף הסיכום.
- `summary.f1` בסוף השרשרת האור הָפַךְ לסיביות, ואותן צריך להוריד לקרקע על גל רדיו.
- `summary.f2` זה הפרק הבא: אותות ותקשורת אַר אֶף.

### Words left without niqqud on purpose

`מסלול`, `לוויין`, `מוקד` and `המוקד`, `עקיפה` and `העקיפה`, `שבירה`, `כתם`, `זווית`, `ערוץ` and `ערוצים`, `סיביות`,
`שורש`, `אות` (in `יחס אות לרעש`), `חדה`, `צר`, `קוטר`, `מוחזר`, `צמחייה`, `קיזוז`, the colour words and the number
words have one common reading in these sentences and are written without marks, as in the scripts of chapters 1 to 7.
The prefixed `בגובה` (once, in the opening) is left bare; only the bare `גּוֹבַהּ` and `מִגּוֹבַהּ` are marked. Listen in
the test recording for `משדר` (t3 a5, meant as meshader, transmits, not mishdar) and `מתפזר` / `נבלע` (t1, t3), which
were left bare because their other readings are rare.

Words the narration avoids because no spelling makes them safe: `מראה` as "shows" (the narration says `מציג` or
`רואים`, so every `מראה` is the mirror and carries its niqqud), `ספר` as a verb (`סופר`, `סופרים` and `מספר` are vocalized),
and `גס` without its article (always `הַגַּס` / `וְהַגַּס`, "the coarser one").

Symbols are spoken as words in `say`: λ is `לַמְדָּא` (and `למדא` in the caption of t1 a4), D is `דִּי`, n is `אֶן`, the
acronyms letter by letter (`ג'י אס די` for GSD, `ג'י אר די` for GRD, `טי די איי` for TDI, `אן די וי איי` for NDVI,
`אַר אֶף` for RF), and X in X-rays as `אִיקְס`. Decimals are read digit by digit after `נקודה`; "1.22" is read `אחת
נקודה עשרים ושתיים`, as people say it. Note that t4 and t5 write the acronyms with an ASCII apostrophe (`ג'י`), where
chapter 5 used the geresh (`ג׳י`); the voice should read both alike, but listen for it in the test.

### What the speech-to-text check will write differently (for `STT_SAME`)

`STT_SAME` is empty in every script, in both languages, until the takes exist. For Hebrew expect these, and add the ones
that appear:

- Symbols and acronyms said as words: `למדא` → λ, `ג'י אס די` → GSD, `ג'י אר די` → GRD, `טי די איי` → TDI, `אר אף` → RF,
  `איקס` → X, `די` → D, `אן` → n.
- Numbers said in words and written in digits (`שבעת אלפים ושישים` → 7,060; `ארבעים ושתיים וחצי` → 42.5; `אחת נקודה
  עשרים ושתיים` → 1.22; `שלוש נקודה שש` → 3.6).
- Loanwords with more than one spelling: `אינפרה-אדום` / `אינפרה אדום`, `אולטרה-סגול` / `אולטרה סגול`,
  `אלקטרומגנטי` / `אלקטרו-מגנטי`, `ספקטרום`, `פושברום` / `pushbroom`, `קסגרן` / `קסגריין`, `לנדסט` / `Landsat`,
  `סנטינל` / `Sentinel`, `האבל` / `Hubble`, `מיקרו-רדיאן` / `מיקרורדיאן`, `מיקרו-שניות` / `מיקרושניות`.
- `מטע״ד` / `מטעד`, `מכ״ם` / `מכם`. Several of these are cue words (`המטעד`, `במכם`, `טי`, `אר`, `בלנדסט`, `איקס`), so add
  the pairs the check reports.

## Doubts and choices for the user

1. **Length.** All seven are under 5:00 in both languages (English 2:57 to 4:46, Hebrew 2:30 to 4:23) and inside the word targets. The five topic videos sit close to the English cap (4:36 to 4:46); if the English must come down, the rows to cut first are t1 a5 (phase), t2 b7 (the colour keeps its frequency), t3 a5 (payload), t4 c5 (the tilt factors) and t5 a2 (quantum efficiency and the 1.1 μm limit).
2. **Takes.** Five takes per topic video and four for the opening and the summary, the same grouping in both languages, each a run of consecutive rows. Most are 40 to 70 s. Outside the guideline of about 60 to 90 s: short ones (opening A and B, about 30 s; t5 D, 28 s in Hebrew and 32 s in English, which could be joined to C), and long English ones (t5 B 77 s, t1 E 73 s, t1 A 70 s, t2 B 70 s, the summary's A and B 73 s).
3. **The leaf's green reflectance.** The chapter gives 12 % in topic 1 (`content/topic-01.html`, line 72) and 11 % in topic 3 (`content/topic-03.html`, line 38); the fact log f34 says about 12 %. Each video follows its own topic page (t1 e2 says 12 %, t3 c2 says 11 %). One number would be better; if the chapter is unified, change one row's `en`, `he` and `say`.
4. **150 m: a stadium or a soccer field.** The opening says a stadium, as the chapter opening does (`content/opening.html`, line 6); topic 4 says a soccer field (`content/topic-04.html`, line 11), and so does t4 a3. Both are right; the pictures are different on purpose (opening b2 a stadium, t4 a3 the chapter 1 soccer field).
5. **The opening's meta outline** (`data/00-meta.json`, the opening video) compares the 30 cm detail with the distance from Tel Aviv to Eilat; the chapter text does not, and the video uses the text's comparison (one millimeter seen from 1.7 km). The suggested outline under the video's heading above can replace it.
6. **A word in the chapter summary.** `content/summary.html`, line 10, ends the topic 5 paragraph with "ולכן אי אפשר פשוט להגדיל." The topic 5 heading and the summary video say "אי אפשר פשוט להקטין את הפיקסל"; "להגדיל" looks like a slip (perhaps for "להגדיל את הרזולוציה").
7. **Form of address.** All seven videos speak to the viewers in the plural (`תדעו`, `כתבו`, `נסו`), as the videos of chapters 4 to 7 do, while the chapter pages speak to one learner in the masculine singular. One done script had a singular left over: t5 f4 said "ותתכנן מצלמה בעצמך"; it now says "ותתכננו מצלמה בעצמכם" (`he`, `say` and the Hebrew cue; the word count did not change).
8. **WorldView-3's swath.** The chapter's fact log notes an open clash (`plan/01-sources.md`, line 134): the published 35,000 detectors against a 13.1 km swath, which at 31 cm would need about 42,000. The videos avoid it: t5 e2 uses the chapter's 30 cm example (35,000 × 30 cm = 10.5 km) and the summary says "10 to 15 km" for cameras that see cars, as `content/summary.html` does. No commercial satellite is named in any narration or on screen (the chapter's table in `content/topic-05.html`, line 63, names WorldView-3; the videos do not need it); Landsat, Sentinel-2, Hubble and James Webb are named.
9. **Landsat's 11 bands** (t3 c4) are the chapter's count for Landsat 8 and 9 (nine bands of OLI and two of TIRS). If that is too compressed, the chip can read 'Landsat 8 and 9: 11' / 'Landsat 8 ו-9: 11'.
10. **The product's sample answer** (450 km, an 80 cm mirror, a 40 cm pixel, 9 m, TDI 8; fact log f55) is not in the summary video, so the video does not answer the exercise it sets; the sandbox and the page do.
11. **Posters.** `videos.json` is not edited. The intended rows: `ch08_opening` `c6` at 0.95, `ch08_t1` `c4` at 0.9, `ch08_t2` `e5` at 0.9, `ch08_t3` `d3` at 0.9, `ch08_t4` `e2` at 0.95, `ch08_t5` `e1` at 0.95, `ch08_summary` `c3` at 0.9.
12. **Voices.** `VOICE` is "TBD (recorded later)" in both languages of all seven scripts. Nothing was recorded, transcribed or generated.

## English version

The English narration is written to the same rows, the same cues (in the same order) and the same takes as the Hebrew.
The captions stay Hebrew; every word on screen follows the version's language through `DICT`.

### Length (estimates of `build_timeline.py --estimate`)

| Video | English words | English | Hebrew | Margin under 5:00 (English) |
|---|---|---|---|---|
| `ch08_opening` | 379 | 2:57 | 2:30 | 123 s |
| `ch08_t1` | 616 | 4:43 | 4:20 | 17 s |
| `ch08_t2` | 629 | 4:46 | 4:23 | 14 s |
| `ch08_t3` | 605 | 4:36 | 4:19 | 24 s |
| `ch08_t4` | 620 | 4:40 | 4:20 | 20 s |
| `ch08_t5` | 633 | 4:45 | 4:16 | 15 s |
| `ch08_summary` | 603 | 4:33 | 3:54 | 27 s |

### Titles and fixed phrases

| Where | English | Hebrew |
|---|---|---|
| `ch08_opening` title | Chapter 8 opening: a car from 500 km | סרטון פתיחה: מכונית מגובה 500 קילומטר |
| `ch08_t1` title | Topic 1: waves, light and the spectrum | סיכום נושא 1: גלים, אור והספקטרום |
| `ch08_t2` title | Topic 2: from a pinhole in a box to a telescope | סיכום נושא 2: מנקב בקופסה לטלסקופ |
| `ch08_t3` title | Topic 3: which light to measure | סיכום נושא 3: איזה אור מודדים |
| `ch08_t4` title | Topic 4: the smallest detail | סיכום נושא 4: הפרט הקטן ביותר |
| `ch08_t5` title | Topic 5: from the photon to the picture | סיכום נושא 5: מהפוטון לתמונה |
| `ch08_summary` title | Chapter 8 summary: the camera that sees a car | סיכום הפרק: המצלמה שרואה מכונית |
| Kicker of a topic video | Chapter 8 · Topic N · Summary | פרק 8 · נושא N · סיכום |
| Chapter name | Optics and electro-optical sensing | אופטיקה וחישה אלקטרו-אופטית |
| First line of a topic video | Topic N in brief: ... | סיכום הנושא ה...: ... |
| Takeaways | Three things to take away / Three takeaways | שלושה דברים לקחת |
| Next-topic card | Next · Topic N | הבא · נושא N |
| The next chapter | Signals and RF communication | אותות ותקשורת RF |

### Key terms, as the narration says them

| English | Hebrew | Note |
|---|---|---|
| wave; amplitude; wavelength, lambda; frequency; phase; period | גל; משרעת; אורך גל, למדא; תדירות; מופע; מחזור |  |
| transverse; longitudinal | רוחבי; אורכי |  |
| electromagnetic wave; electric field; magnetic field | גל אלקטרומגנטי; שדה חשמלי; שדה מגנטי |  |
| the electromagnetic spectrum; radio, microwave, infrared, visible light, ultraviolet, X-rays, gamma rays | הספקטרום האלקטרומגנטי; רדיו, מיקרוגל, אינפרה-אדום, אור נראה, אולטרה-סגול, קרני X, קרני גמא |  |
| near infrared; thermal infrared | אינפרה-אדום קרוב; אינפרה-אדום תרמי |  |
| photon; Planck's constant | פוטון; קבוע פלאנק |  |
| reflected, transmitted, absorbed, scattered | מוחזר, עובר, נבלע, מתפזר |  |
| camera obscura; pinhole | לשכה אפלה; נקב | the narration says "camera obscura" once and then "pinhole" |
| the normal; the law of reflection; refraction; refractive index | האנך; חוק ההחזרה; שבירה; מקדם שבירה |  |
| Snell's law; critical angle; total internal reflection | חוק סנל; זווית קריטית; החזרה פנימית מלאה |  |
| dispersion; prism | נפיצה; מנסרה |  |
| converging lens; focus; focal length; spherical and chromatic aberration | עדשה מרכזת; מוקד; אורך מוקד; סטייה כדורית וכרומטית |  |
| concave mirror; primary, secondary; coating; Cassegrain | מראה קעורה; ראשית, משנית; ציפוי; קסגרן |  |
| remote sensing; payload; passive, active | חישה מרחוק; מטע״ד; פסיבי, אקטיבי | "payload" for מטע״ד, the chapter's own gloss |
| scattering; absorption; atmospheric windows | פיזור; בליעה; חלונות אטמוספריים |  |
| spectral signature; spectral band; true color; false color; vegetation index NDVI | חתימה ספקטרלית; ערוץ ספקטרלי; צבע אמיתי; צבע כוזב; מדד הצמחייה NDVI |  |
| spatial, spectral, radiometric, temporal resolution | רזולוציה מרחבית, ספקטרלית, רדיומטרית, זמנית |  |
| microradian; diffraction; diffraction limit | מיקרו-רדיאן; עקיפה; גבול הדיפרקציה | the chapter uses both עקיפה and דיפרקציה, as here |
| detector; the detector's footprint on the ground (GSD); GRD; sampling distance | גלאי; היטל הגלאי על הקרקע (GSD); GRD; מרחק הדגימה |  |
| detect; recognize | לגלות; לזהות |  |
| well; exposure; saturation; bits; shades of gray | באר; חשיפה; רוויה; סיביות; דרגות של אפור |  |
| pushbroom; line time; scan speed; scan compensation | pushbroom; זמן שורה; מהירות סריקה; קיזוז | "scan compensation" for קיזוז; the simulation is called `t5-slowdown` |
| noise; signal-to-noise ratio; TDI | רעש; יחס אות לרעש; TDI |  |
| strip (swath) | פס, רצועה | the narration says "strip" |

### What the speech-to-text check will write differently (for `STT_SAME["en"]`)

- Numbers said in words: "forty-two and a half" → 42.5, "one point two two" → 1.22, "seven thousand sixty" → 7,060,
  "Sentinel Two" → Sentinel-2, "eight-micrometer" → 8-micrometer.
- Acronyms: GSD, GRD, NDVI, TDI and RF may come back with dots or lower case; "lambda" may come back as λ.
- Names: Cassegrain (Casagrain, Cassegrane), Snell (Snel), Planck (Plank), Webb (Web), Landsat (Land Sat).
- "pushbroom" may come back as "push broom"; "microradians" as "micro radians".

### Doubts for the English

1. "Payload" for מטע״ד and "scan compensation" for קיזוז are the narration's choices; the chapter has no English
   glossary for them.
2. "Eighty times less" and "eight times less light" follow the Hebrew "פי 80 פחות"; an editor may prefer "an eightieth".
3. The English is the longer language in every video (14 to 34 s more than the Hebrew estimate in the topic videos);
   the cuts suggested in doubt 1 above apply to both languages.

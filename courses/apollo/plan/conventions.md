# Apollo course: authoring conventions

Everything a chapter author needs that is not already in the skill. Read this file first, then the skill.

- Skill: `space-campus-chapter-builder`. Its folder is the directory that matches
  `/root/.claude/skills/synced/*/space-campus-chapter-builder/` (`SKILL.md`, `references/*.md`, `assets/example-mini/`).
  The skill is the method. Where this file and the skill differ, this file wins (it adapts the skill to this repo).
- Reference chapter: `courses/apollo/chapters/01-orbital-mechanics/`. Topic 1 of it was written as the style template:
  copy its level of depth, its voice, its markup, its simulation style and its question style.
- Course map: `courses/apollo/course.json` (13 chapters, titles, guiding questions, book sections and line ranges).
- The old course book (the base of the course): `/home/user/work/book.txt` (plain text extracted from the PDF, 1,900 lines).

## 1. The book is the base

The user's instruction: the course must stay mostly based on the book, because many people rely on it. Add, fix and update
on top of it, but nothing in the book's scope for your chapter may silently disappear.

- Read your chapter's `book_lines` in `book.txt` in full before designing. Also search the book's question chapters
  (from the line that says `פרק 6: שאלות`, about line 1691, to the end) for exercises on your topics and adapt them
  into your quizzes and exam (fix them where the book's answer is wrong).
- `plan/00-brief.md` must contain a **book coverage table**: one row per book subsection (and per notable concept, formula,
  figure or term inside it) with where the chapter covers it (topic and anchor), or the reason it moved to another chapter
  (name it) or was corrected. "Dropped" needs a real reason; the default is to cover.
- Keep the book's own terminology as the primary Hebrew term (for example חליפה, דממה, יעף, הקפה, זמן מחזור, מטע"ד),
  and add the English term in brackets on first use. Where the book uses a non-standard word, keep it and add the standard one.
- The book has errors and is dated. Verify every fact and number against at least two public, official or textbook-grade
  sources (see `references/research.md`), fix what is wrong, and list each correction in `plan/01-sources.md` under
  "תיקונים לספר". Known errors are listed per chapter in `plan/course-design.md`; expect more.
- Add what a 2026 reader needs and the book lacks (recent missions, current numbers, modern practice), clearly inside the
  book's structure rather than replacing it.

## 1a. Differences from the book, as the learner sees them

Learners study this course next to the printed book and a frontal course, so a number or definition that differs from the book
must not look like a mistake of ours. One uniform, neutral device: a short `<div class="callout book">` note, placed right after
the correct explanation: what the book says, what the accurate statement is, and why (one to three sentences, no judgement of the book).
Use it only where a learner comparing with the book would be confused: a different number, definition, formula or answer.
Do not use it for additions, re-ordering or wording. Do not quote the book critically inside running text. Typically 2 to 6 per chapter.
Every such note also appears in `plan/01-sources.md` under "תיקונים לספר".

## 2. Unclassified only (בלמ"ס)

Public, officially published sources only. No operational details, capabilities or performance figures of Israeli or
military systems beyond what was officially published. Civil and scientific examples (Landsat, Sentinel, ISS, GPS,
Starlink, Hubble, ICEYE, TerraSAR-X) teach the same physics. When in doubt, leave it out and note it in `qa-report.md`.

## 3. Names and tone

- Chapter, topic and sub-topic titles are **professional names** ("חוקי ניוטון", "תנועה מעגלית קצובה",
  "פרצסיה של קו הצמתים"). The curiosity question goes under the title: the chapter's guiding question in `.guiding-q`,
  a topic's question in `.topic-sub`.
- The text itself keeps the skill's voice: second person, short sentences, see-before-naming, honest about simplifications.
  Hebrew, RTL. No em-dashes. Professional terms in Hebrew with English in brackets on first use.
- Address the reader in masculine singular second person as the skill's examples do ("שים לב", "גרור"), consistently.
- Numbers: digits with thousands separators, metric units, a comparison to something familiar for every key number.
  Wrap left-to-right fragments that sit inside Hebrew text (formulas in text, `v = 7.8`, unit strings) in
  `<span class="ltr">…</span>` when the browser would otherwise reorder them.

## 4. Where things live, and the commands

```
courses/apollo/chapters/<slug>/
  plan/00-brief.md  01-sources.md  02-design.md
  data/*.json            fragments, merged in file-name order into chapter.json (see section 6)
  content/opening.html  topic-01.html ... summary.html
  sims/topic-01.js ...   simulations and glossary visuals
  videos/                scripts and media (later)
  chapter.json           generated by the build, do not edit by hand
  qa-report.md
```

Run from the repo root (`/home/user/space-campus`):

```
python3 tools/build.py --chapter <slug>       # merges data/, builds site/apollo/<slug>/index.html
python3 tools/validate_chapter.py courses/apollo/chapters/<slug>
node tools/smoke_test.js <slug>               # headless browser: sims, controls, checks, quizzes, exam; add --sims-only before the assessment exists
```

Screenshots from the smoke test land in `courses/apollo/chapters/<slug>/qa/shots/<sim-id>.png`. Look at them (Read tool):
a simulation that runs without errors can still be ugly, unreadable or wrong.

**Hard rules for parallel work**

- Write only inside your own chapter folder. Never edit `engine/`, `campus/`, `tools/`, `course.json`, another chapter, or `site/` by hand.
- No git commands. The coordinator commits.
- Build only with `--chapter <slug>`. Never run the whole-site build.
- If the engine lacks something you need, do not patch it: write the request in `<chapter>/engine-requests.md` and work around it.
- `/mnt/project-files/` is off limits.

## 5. Content markup

Exactly as in the skill's `references/chapter-format.md`. Additions available in this repo's theme:

| Markup | Use |
|---|---|
| `<div class="chapter-kicker">פרק 3 · אפולו</div>` | above `h1.chapter-title` in `opening.html` |
| `<h1 class="chapter-title" id="top">שם קצר <span class="chapter-sub">המשך הכותרת</span></h1>` | the professional title split at its colon: the part before it is the big title, the part after it the smaller second line. `meta.title` keeps the full title with the colon |
| `<div class="topic-kicker">נושא 2</div>` then `<h2>` (professional name) then `<p class="topic-sub">` (the topic's question) | topic head |
| `<div class="callout honest">…</div>` | a marked simplification ("יושר לגבי הפישוט" label is added by CSS) |
| `<div class="callout book">…</div>` | a difference from the course book ("הבדל מספר הקורס" label is added by CSS). See section 1a |
| `<pre class="mono">…</pre>` | fixed-column left-to-right text such as a TLE line; scrolls sideways on a phone |
| `<table class="data">` | small tables of real numbers |
| `<span class="ltr">…</span>` | left-to-right fragment inside Hebrew text |
| `<p class="next-up">…</p>` | the sentence that closes a topic and opens the next |
| `<ul class="sources">` in `summary.html` | "מקורות להעמקה": 4 to 8 public sources, title and publisher as text (no live links are needed) |
| `.c-a .c-b .c-c .c-d .c-e .c-you` | color-as-language spans; `.c-e` (purple) is an extra fifth role |

`opening.html` holds: kicker, `h1.chapter-title#top` (professional title), `p.guiding-q` (the guiding question),
two or three hook paragraphs, `div.video[data-video="opening"]`, and `div.brief#brief` (what you will be able to do,
what you need to know before, how long it takes, the list of topics).

Every `h3` sub-topic has an id `tN-sM`. Every topic ends with: `.recap` (exactly 3 points) → `.recall` (2 questions) →
`.video[data-video="tN"]` → `.quiz[data-quiz="tN"]` → `p.next-up`.
`summary.html` holds: the big picture (returning to the guiding question), `div.video[data-video="summary"]`,
`div.exam#exam`, `div.capstone` (prompt, rubric, model answer inside a `<details>`), and the sources list.

## 6. Data fragments (`data/*.json`)

The build merges all fragments (objects merge, arrays concatenate) into `chapter.json`. Suggested files:

| File | Holds |
|---|---|
| `00-meta.json` | `meta`, `objectives`, `sources`, `videos`, `exam` settings, `capstone` |
| `10-atoms.json` | `atoms`, `misconceptions` |
| `20-map.json` | `map` |
| `30-glossary.json` | `glossary` |
| `40-checks.json` | `questions`: inline checks and predictions |
| `50-quiz-t1.json` … | `questions` of each topic quiz |
| `60-exam.json` | `questions` of the final exam pool |
| `70-review-t1.json` … | `questions` of the spaced-review deck |

Schema: the skill's `references/chapter-format.md`, with these repo rules.

- `meta`: `{"id": "apollo-NN", "title": "<professional title, same as course.json>", "guiding_question": "…", "version": "1.0",
  "video_language": {"narration": "en", "labels": "en", "captions": "he"}}`.
- Question ids: `q-tN-cM` (check), `q-tN-pM` (prediction), `q-tN-zM` (quiz), `q-x-NN` (exam), `q-r-<atom>-S` (review, S = stage 1..4).
- **No id lists by hand.** Mark the use on the question and the build derives the lists:
  `"quiz": "t1"` puts it in that topic quiz; `"exam": true` puts it in the exam pool; `"review": {"stage": 2}` puts it in the review deck.
  Do not write `quizzes.*.questions`, `exam.pool` or `review.items`.
- Every question has `topic`, `anchor` (a `tN-sM` id that explains it), `atoms`, `level` (1 to 4), `layer` (1 to 3),
  `prompt`, and `explanation`. MCQ: exactly 4 options, one `correct`, every wrong option with `why` (and `misconception` id when it maps to one).
  Numeric: `answer`, `unit`, `tolerance`. Open: `model`. Quiz questions carry at least one entry in `variants`.
- **Ids are stable.** Once a chapter is delivered, question and atom ids are never renamed or reused, because learner progress
  is keyed by them. To drop an item, leave it out of new builds under a new id; do not recycle the old id.
- Every atom carries `"topic": "tN"` (the platform starts review clocks per topic). Atom ids: short kebab-case English (`fall-miss`, `v-circ`).
- Open questions (allowed for review stage 3, "explain in your own words") carry `model` plus `"selfCheck": ["key point", "key point", "key point"]`:
  2 to 3 key points phrased as content ("בעיקול יש תאוצה, והיא פונה אל מרכז העיקול"), not as "אמרתי ש…". If you cannot name the key points,
  write an MCQ misconception trap instead.
- Review deck formats by stage: stage 1 an MCQ that can be answered from memory before seeing the options (the stem is a complete question);
  stage 2 application in a new situation (MCQ or numeric); stage 3 an open explanation with `model` + `selfCheck`, or a misconception trap;
  stage 4 a transfer item that joins two atoms and lists both in `atoms`. Every option of every MCQ has a `why`.
- Glossary `short` and `long` are plain text (no HTML). Put Latin symbols at the end of a sentence or in the `formula` field.
- HTML inside JSON strings: use single quotes for attributes (`<span class='ltr'>`), so nothing needs escaping.
- `videos`: one entry per placeholder, **without `src`**: `{"title": "…", "minutes": 4, "outline": "one sentence on what the video will show"}`.
  Keys: `opening`, `t1`…`tN`, `summary`. Do not write video scripts and do not produce video now: the user decides later.
- Glossary entry: `id`, `he`, `en`, `type` (`term` or `formula`), `short` (25 words at most, fits a hover box), `long`,
  `formula` (MathML) and `symbols` for formulas, `viz` (id of a `Campus.gloss`) where a picture helps, `anchor`, `related`.
  Aim for 25 to 40 entries, with a visual on at least a third of them.

## 7. Simulations in this repo

API and rules: the skill's `references/simulations.md`. Extra rules here:

- Wrap each `sims/topic-NN.js` in an IIFE; put constants (with units, matching the fact log) at the top.
- `api.colors` values are `#rrggbb`, so `C.a + '55'` (alpha suffix) is allowed. Roles: `C.a` blue, `C.b` orange, `C.c` green,
  `C.d` pink (also "problem"), `C.e` purple (extra), `C.you` gold (the thing the learner follows), `C.text`, `C.muted`, `C.line`,
  `C.ok`, `C.bad`, `C.accent`. No other colors, except black/white with alpha for shading and star dots.
- The figure already has a near-black background. Start each draw with `ctx.clearRect(0, 0, cv.w, cv.h)`; do not paint a full background.
- Canvas text: use the shared fonts `api.fonts.label` (Hebrew words), `api.fonts.num` (digits) and `api.fonts.sym` (math symbols such as r, v, Δv:
  an italic serif that matches the formulas). Hebrew labels need `ctx.direction = 'rtl'`. Keep text inside the canvas minimal; the readout line carries the words.
- Hebrew and numbers in one line (bidi). In a readout, put every value with its unit inside `<b>…</b>` and every Latin symbol inside a
  `<span class='c-…'>…</span>`: the engine isolates each of these, so `<b>7.66 ק"מ/ש</b>`, `<b>-12°</b>` and `<span class='c-d'>Δv/Δt</span>`
  can never reorder the sentence. Never leave a bare `12°` or a bare Latin formula in a Hebrew readout. In article text use `<span class="ltr">`.
  Slider values are handled by the engine: pass `unit` (Hebrew or Latin) and `digits`; do not build the unit into `format`.
- Slider labels: three words at most (`'גובה המסלול'`). Longer explanations go to the figcaption or the note.
- More controls: `api.choice({ label, options: [{ value, label }], value, onChange })` for one-of-several (pressed state included; returns `{ value, set(v) }`),
  and `api.slider({ …, log: true })` for a range that spans orders of magnitude (`value`, `set()` and `onInput` still speak real units).
- Code shared by several topic files of one chapter goes in `sims/00-shared.js`: the build concatenates `sims/*.js` in file-name order.
  Expose it on one global object named after the chapter (`window.CH03 = {…}`) and keep every topic file an IIFE.
- **Course kit (chapters 5 and later): `courses/apollo/shared/10-kit.js`.** Read it before writing simulations and use it instead of
  rewriting the basics: `var K = window.ApolloKit;`. It holds the shared constants (`K.MU`, `K.RE`, `K.RE_EQ`, `K.T_SID`, `K.J2`, `K.R_GEO`…),
  orbit maths (`K.period(a)`, `K.rOf(h)` with the GEO rule, `K.vcirc(r)`, `K.vis(r, a)`, `K.kepler(M, e)`, `K.sub(orbit, t)` sub-satellite point,
  `K.track(...)`, `K.nodeRate(a, e, i)` and `K.apsRate(a, e, i)` in degrees per day, `K.ssoInc(h)`, `K.eclipse(h, beta)`), visibility geometry
  (`K.lam`, `K.capFrac`, `K.elev`, `K.range`, `K.central`), canvas helpers that handle Hebrew direction and stay readable (`K.text`, `K.tag`,
  `K.dot`, `K.ring`, `K.line`, `K.arrow`, `K.sat`, `K.earthDisc`, `K.legend`, fonts `K.LABEL`, `K.SMALL`, `K.NUM`, `K.NUMS`, `K.SYM`),
  number formatting (`K.fmt`, `K.dur`, `K.hm`), `K.narrow()` for a taller canvas on a phone, a logarithmic altitude slider (`K.altSlider`),
  a flat world map with coastlines (`K.map`, `K.region`) and a 3D globe (`K.globe`). The build adds the kit in front of your sims
  automatically when they mention `ApolloKit`. Do not edit the kit; a helper you miss goes in your own `sims/00-shared.js` and in `engine-requests.md`.
  Chapters 3 and 4 show the kit's functions in use (they hold older private copies of the same code).
- **Every world map gets the 2D / 3D switch (user's rule, 2026-12-09).** Any figure that shows the Earth as a flat map (ground track,
  footprint, coverage) must let the learner flip it to a globe they can turn. Use `courses/apollo/shared/20-view3d.js`:
  `var V = window.ApolloView.add(api, cv, { lat0, lon0 });` once, then in the draw function `var M = V.map(K, ctx, x, y, w, h, C, o)`
  (or `V.region(...)`) instead of `K.map`. Draw through `M.track`, `M.cap`, `M.dot`, `M.band`, `M.parallel`, `M.cell` (+ `M.flush()`),
  `M.sat(lat, lon, altKm, draw)` and `M.xy(lat, lon)` (check `.vis`); never `M.X`/`M.Y`, which do not exist in 3D. Figures that already
  pair a globe with a map (chapter 3 `K.duoV`) show only the big turnable globe in 3D. Chapters 3 and 4 show it in use.
- **Direct manipulation (user's rule, 2026-12-09): let the learner move things on the canvas, not only with sliders.** Wherever the
  slider's value is a thing the picture shows (a satellite's place on its orbit, an altitude, an angle, a focus, a station, a point on a
  graph), make that thing draggable and keep the slider in step. Use the engine, never per-sim pointer code:
  `var hand = api.grab(cv, [{ at() -> [x, y], set(x, y), r, color, hit(x, y), off(), start(), end() }], { hint: 'גררו את הלוויין' })`;
  `set` calls `slider.set(...)` (round to the slider's step), and the draw function ends with `hand.paint(ctx)` (a soft ring that shows
  what can be picked up). `api.scrub(cv, slider, { per, wrap, min, max, hint })` = drag on the empty canvas moves a slider (view angle, time).
  On a 3D picture, `api.nearest(p => screenPoint(p), lo, hi, n, x, y)` finds the value whose point lands under the finger, so a handle can
  follow the pointer without inverting the projection. Drags that turn the whole picture (`api.drag(cv, { low: true, … })`, `api.orbit`)
  only get presses that no handle took. Freeze the zoom while dragging when the scale depends on the value (see ch1 `t4-two-sats`).
  On world maps, hide 2D handles in 3D (`off: function () { return V.is3d; }`). Judgment: skip it where it adds nothing or competes with
  an animation the learner should watch (a falling object, a push), and never add a handle for a value the picture does not show.
- **Glossary drawings in the new screens (user, 2026-12-21: "smaller, and interactive like the old version").** A `Campus.gloss`
  drawing shown on a glossary card (`?gl=light|dark`) stands at most 230 px wide, and the engine gives every one that has an
  `api.loop` a pause button and a sideways drag that runs its time on or back (`timeHold` in `engine/campus.js`; nothing to write in
  the chapter). So a loop must stand being run backwards: keep its own time in `[0, P)` with a positive modulo,
  `t = ((t + dt) % P + P) % P`, never `t = (t + dt) % P`. Labels on a plate use the kit's `K.tag` (its plate turns light on a light card),
  not a hard-coded dark rectangle. A drawing with `api.orbit` or `api.scrub` keeps its own drag and gets the button only.
- Phones: the page must work at 360 px wide. Wide `table.data` and block formulas scroll inside their own box automatically; keep tables to
  four columns where you can, and never put a fixed pixel width on anything. Controls stack under each other on a phone.
  The phone layer is `engine/mobile.css` + `engine/feel.js` (section 13); a simulation gets it for free if it follows these rules:
  - **The canvas on a phone.** Under 520 px the engine makes a wide canvas taller by itself (aspect x1.25, up to 0.8). Draw from
    `cv.w` and `cv.h` every frame and the picture simply gets more room. Two pictures side by side do not fit a phone: stack them when
    the canvas is tall (chapter 3 `K.duo` returns `stack: true` when `h > 0.8 w`, and `K.duoAspect()` asks for the tall canvas).
    Keep a label inside the canvas: when the thing it names is near an edge, put the label on its other side.
  - **A finger on the canvas.** A swipe up or down over a canvas always scrolls the page. A handle (`api.grab`) takes the finger at
    once, in any direction. Every other drag (`api.drag`, `api.scrub`, `api.orbit`, the 3D globe) starts only after the finger has
    moved sideways. So never make "drag up or down on the empty canvas" the only way to change something: give it a handle or a
    slider. A plain `api.drag` handler still gets a tap as start + move + end.
  - Nothing may depend on hover. Controls are at least 40 px high on a touch screen (the engine sizes `sim-btn`, chips and sliders).
- Altitudes are measured above the mean radius 6,371 km. One exception: the geostationary altitude is always quoted as 35,786 km
  (the standard figure, orbit radius 42,164 km from Earth's centre). A simulation that reaches GEO must compute with r = 42,164 km
  when it shows 35,786 km, so the period comes out as one sidereal day.
- A `sim-set` link snaps to the slider's step: make sure every number the text quotes is a value the slider can actually take.
- Drawing Earth: a filled circle with a soft radial gradient from `C.a` (alpha) is the house style; a thin atmosphere ring is optional.
  State "לא בקנה מידה" in `api.note()` whenever it is not to scale.
- Every simulation needs at least one control, a readout line in words, and real physics computed from the constants.
  Compute heavy things once per control change, not per frame.
- Shared constants (use these exact values so chapters agree):
  `G = 6.674e-11 m³/(kg·s²)`, `M_EARTH = 5.972e24 kg`, `MU = 398600.4418 km³/s²`, `R_EARTH = 6371 km` (mean; equatorial 6378.137 km),
  `G0 = 9.80665 m/s²`, `J2 = 1.08263e-3`, sidereal day `86164.0905 s`, GEO altitude `35786 km`, `C_LIGHT = 299792.458 km/s`,
  `AU = 149597870.7 km`, Earth's obliquity `23.44°`.
- After building, run the smoke test and look at the screenshots. Try the extremes yourself.

## 8. Budgets (from the skill)

3 to 6 topics; per topic 1,200 to 2,000 words, 3 to 6 simulations, 2 to 4 inline checks, 1 to 2 predictions, 1 to 2 "עצור וחשוב".
12 to 20 core atoms per chapter (25 to 50 atoms in all). Topic quiz: 6 to 8 questions, each with a variant.
Exam pool: 40 or more (the exam samples 20; 30 minutes; pass 70%), of which 3 to 5 integrate two topics.
Review deck: 4 items per core atom (stages 1 to 4), not reused from quizzes or exam.

## 9. Two phases per chapter

**Phase A, author (design, text, simulations).** Deliver: `plan/00-brief.md` (with the book coverage table), `plan/01-sources.md`
(source log, fact log with two sources per number, corrections to the book), `plan/02-design.md` (topic tree, ladder per topic,
atoms, misconceptions, simulation list, glossary list); `data/00-meta.json`, `10-atoms.json`, `20-map.json`, `30-glossary.json`,
`40-checks.json`; all of `content/`; all of `sims/`. Done when the build runs and `node tools/smoke_test.js <slug> --sims-only`
reports 0 errors, and you have looked at the simulation screenshots. The validator will still report missing assessment coverage; that is phase B.
There is no approval stop after the design: proceed on the most reasonable reading and list your assumptions at the top of `qa-report.md`.

**Phase B, assessment and QA.** Read the whole chapter (plan, data, content) first. Deliver: topic quizzes, exam pool,
review deck, capstone (in `00-meta.json` or its own fragment), any missing glossary detail; then a fact and level review of the
text (as an 18-year-old with no background: any unexplained term or leap? as a math graduate: any false statement or unmarked
simplification?). Fix clear errors in the content directly and list them. Done when the validator reports 0 errors, the full smoke
test reports 0 errors, every numeric answer was recomputed, and `qa-report.md` is written (what was checked, what is open, assumptions,
validator warnings with a justification each).

## 10. When you finish

End with a short report: what was built (counts), what you could not verify, engine requests, and anything the coordinator
must decide. Do not paste file contents into the report.

## 11. Part exams

Every part of the course ends with a timed practice exam (first version; the course team will tune it later against the real course exams).

**Wording rule (user decision, 2026-12-14): every quiz and exam on the site is practice.** The result is computed in the learner's browser, so it is not a grade.
In any text a learner or staff member reads, write "מבחן תרגול" (topic quiz), "מבחן תרגול מסכם" (chapter and part exam) and "תוצאה"; never "ציון", "ציון עובר" or "לא עברת"
(use "עוברים מ-70" and "עוד לא"). Where a result is shown, the engine adds the line "לתרגול בלבד. התוצאה אינה ציון רשמי בקורס." In the in-person system (`#/sys`), where the staff see every result and use it in their assessment (user, 2026-12-20), the line is "התוצאה אינה ציון רשמי בקורס. הסגל רואה אותה ונעזר בה בהערכה." Exam titles in `00-meta.json` start with "מבחן תרגול מסכם: ".

- Declared in `course.json` on the part: `"exam": { "id": "apollo-p1", "title": "...", "count": 30, "minutes": 45, "pass": 0.7 }`. The ids `apollo-p1` to `apollo-p4` are stable forever.
- The whole-site build writes one page per part, `site/apollo/exam-<part id>/index.html` (template `campus/exam.html`, code `campus/exam.js`). Nothing is authored for it: it samples from the chapter exam pools (`"exam": true` questions, mcq and numeric), the same number from every built chapter of the part, spread over the chapter's topics.
- So the quality of a part exam is the quality of the chapter exam pools. Keep at least 40 questions per chapter pool, and keep the 3 to 5 integrative items.
- The result is stored in the browser under `campus:<exam id>:exam` as `{ score, best, passed, day }`, with `score` and `best` between 0 and 1: the same shape as the chapter exam under `campus:<chapter id>:exam`. The commander dashboard reads both.
- A part whose chapters are not all built yet shows as a partial version on the course page; a part with no built chapter shows as "soon".
- Test: `node tools/smoke_exam.js` (runs every open part exam end to end at desktop and phone width, and checks the course page).

## 12. Terms fixed across chapters

- Light periods follow the book (lines 789 to 791) and are defined per series of passes over a site: dark period = every pass of the series is in darkness; light period = at least one pass in daylight; peak light = every pass in daylight. Chapter 3 topic 5 teaches it; later chapters use the same words.
- Geostationary altitude is always 35,786 km with an orbit radius of 42,164 km (section 7).

## 13. The phone version (one site, same address)

There is no separate mobile site. Every page is built with `engine/mobile.css` (after the page's own CSS) and `engine/feel.js`
(in the head, after `theme.js`); `tools/build.py` adds both, the phone meta tags and `data-depth` on `<html>` in `fill()`.

- Breakpoint: 760 px. Finger sizing hangs on `(pointer:coarse)`, not on width, so a tablet gets it too.
- The navigation of the system is one list, `NAV` in build.py (`side_nav()` writes it, `engine/nav.js` shows each account its rows).
  It is the side bar on a computer (a slim rail of icons under 1240 px) and the bottom bar on a phone, where "עוד" opens the whole
  list as a sheet. A chapter page and an exam have no navigation: a chapter keeps its own bottom bar (contents, glossary, practice,
  back to the course). A new top-level page = one row in `NAV`, `"NAV": "<its id>"` in the page's `fill()` parts, `{{SIDENAV}}`
  right after `</header>` (not inside it) and the body classes `has-tabs has-side`. Test: `node tools/e2e_nav.mjs`.
- `data-depth` says how deep a page is (campus 0, course pages 1, a chapter or an exam 2). feel.js uses it to pick the page
  transition: deeper = the new page slides in over the old one, shallower = it slides back, same depth = a short cross-fade.
  A new kind of page passes `"DEPTH"` to `fill()` if the default (1 with the navigation, 2 without) is wrong.
- Panels that slide up from the bottom use `Feel.sheet(panel, { cls, scrim, medium, set })`: it follows the finger, can be thrown,
  and rests half open (`medium`) or fully open. Do not write per-page touch code for a panel.
- Motion: springs from `Feel.spring` for anything a finger moves; CSS for the rest. Feedback happens on the press, not on release.
  A right or wrong answer calls `Feel.answer(box, ok)`. `Feel.haptic()` is a short vibration where the browser has one
  (Android; Safari on iPhone gives web pages none), so it must never be the only signal.
- Everything has a calm version: `prefers-reduced-motion` (no slides, no springs), `prefers-reduced-transparency` (solid bars),
  `prefers-contrast: more`. Without feel.js the page still works: the sheets fall back to CSS.
- Check a change at 360, 390 and 430 px wide, on its side, in light and dark, and at desktop width (which must not change).

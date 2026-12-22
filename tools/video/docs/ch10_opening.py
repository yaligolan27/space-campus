TITLE = 'סרטון פתיחה: איך רואים בלילה ודרך עננים? (Chapter 10 opening video)'
DATE = '2026-12-22'
META_ID = 'opening'
POSTER = 'a split frame over the flooded valley: on the left the optical view, nothing but the white top of the cloud; on the right the radar map of the same valley at night, the flood black against bright fields, with the radio wave crossing the cloud between them'
POSTER_ROW = ('b1', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It opens with the chapter's story: a river floods at night in a storm under days of cloud; an imaging satellite sees only the cloud top (and at night not even that), yet by morning the rescue teams have a flood map taken in the dark, through the cloud, at a few metres.",
    'It names the answer the chapter builds: a radar satellite brings its own light, a short radio wave that crosses clouds; it recalls chapter 8 (a camera needs sun and clear skies; about two thirds of the Earth is usually under cloud), and states the twist: radar does not photograph, it measures time.',
    'It maps the six topics in order, one row each, says what the learner will be able to do (range from echo time, resolution from the beam, reading a SAR image), what to bring from chapters 8 and 9, and invites into topic 1.',
    'Every fact is the chapter\'s own (content/opening.html and the topic list). The meta outline speaks of "700 km"; the opening says "hundreds of kilometres", and the video follows the opening.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Opening", the title "Radar and SAR" and the question "How do you see at night, and through clouds?" over a dark night sky with a cloud deck.'),
    ('A · The hook: a flood at night under cloud', 'a1 to a3, b1 to b3', 'b1', 'A river valley in cross-section and from above: rain, the river spilling over its banks, a heavy cloud deck. An optical satellite passes: its view panel shows only the white cloud top, then goes dark (night). A clock moves to morning and a map of the flood appears, labelled "taken in the dark, through the cloud, a few metres". A radar satellite sends a short wave down through the cloud (the wave passes, the cloud is untouched), hits the ground and returns. A chapter-8 card: sun + clear sky, a globe with two thirds under cloud. The card "radar measures time": a stopwatch on the echo.'),
    ('C · The map of the chapter', 'T1, c1 to c6', 'c1', 'Six numbered tiles in reading order, each lit with its row: 1 an echo with range and direction; 2 a pulse train with a blind zone, a ghost and an R⁴ fall-off; 3 two dots merging, an antenna 15 km long; 4 a satellite moving along an orbit building a long dashed antenna; 5 a mountain leaning toward the satellite and black water; 6 phase rings over a volcano, "mm".'),
    ('D · What you will be able to do; into topic 1', 'T2, d1 to d3, END', 'd1', 'Skill tiles (range from time, resolution from the beam, a SAR image with shadow, foreshortening, layover and brightness), two prerequisite chips (chapter 8: wavelength, active sensor; chapter 9: bandwidth, correlation, phase), a time chip "about 2 hours", then a single echo returning to a dish: "Topic 1".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', 'A river floods at night in a storm; heavy cloud covers the area for days; an imaging satellite sees only the top of the cloud, and nothing at night (rows a1, a2)', "the chapter's scenario", 'Chapter 10, opening', '', 'No place, agency or product is named; the chapter does not name one either.'),
    ('f2', 'By the next morning the rescue teams have a flood map taken in the dark and through the cloud, at a resolution of a few metres (row a3)', 'a few metres', 'Chapter 10, opening', 'Sentinel-1 IW: 5 × 20 m (fact log f29)', ''),
    ('f3', 'A radar satellite brings its own light: a short radio wave that crosses clouds, hits the ground and returns (row b1)', 'centimetre waves', 'Chapter 10, opening; topic 1', 'Fact log f3', ''),
    ('f4', 'A camera needs sun and clear skies; about two thirds of the Earth is usually under cloud (row b2)', 'about two thirds', 'Chapter 10, opening (citing chapter 8)', '', ''),
    ('f5', 'Radar measures time, not a picture (row b3)', '', 'Chapter 10, opening', '', ''),
    ('f6', 'The six topics in order (rows c1 to c6): range and direction; pulses with blind zone, ghosts and R⁴; resolution and the 15 km antenna; SAR from motion; reading the image; polarization and phase (millimetres)', '15 km; R⁴; millimetres', 'Chapter 10, opening (topic list) and topics 1 to 6', 'Fact log f25 (15 km)', 'The opening says "from hundreds of kilometres"; the meta outline\'s "700 km" is not used.'),
    ('f7', "Skills and prerequisites (rows d1, d2): the brief's skills; chapter 8 wavelength and active sensor, chapter 9 bandwidth, correlation and phase, each with a one-line reminder", '', 'Chapter 10, opening ("מה תדע לעשות", "מה צריך לדעת לפני")', '', ''),
    ('f8', 'About two hours of text and demos, plus practice tests (row d3)', 'about 2 hours', 'Chapter 10, opening ("כמה זמן")', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 2:48, Hebrew 2:24 by word count; 273 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '3 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

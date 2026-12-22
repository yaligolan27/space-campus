TITLE = 'סיכום הפרק: מזמן של הד לתמונה של העולם (Chapter 10 summary video)'
DATE = '2026-12-22'
META_ID = 'summary'
POSTER = 'the chain of six topic icons joined by arrows (an echo with its stopwatch, a pulse train with a ghost, a chirp peak, a satellite building a long dashed antenna, a mountain leaning toward the radar, phase rings over a volcano) under the line "bring your own light"'
POSTER_ROW = ('b3', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'It runs the whole chapter once, one row per topic, each with its key number or rule: 150 m per microsecond; blind zone, ghosts and R⁴; bandwidth sets range resolution and the 15 km wall; side-looking, Doppler and the simulated antenna (half the real one, at any range); the image ordered by distance; polarization and the half-wavelength ruler.',
    "It says how the topics connect (each step solved the previous one's problem; remember the chain), and the chapter's honest limits (thousands of scatterers per cell; water vapour and orbit errors add false fringes; a good map needs many images).",
    'It ends with three takeaways, the capstone task (a radar plan for an emergency authority) and the bridge to chapter 11 (satellite navigation and locating transmitters).',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Summary", the title "From an echo\'s time to a picture of the world", the question "How do you see at night, and through clouds?" and its answer "Bring your own light".'),
    ('A · The chain, topics 1 to 4', 'a1 to a5', 'a4', 'Six topic tiles in a row; each lights in turn with a mini picture and its number: 1 a dish, a cloud and "150 m / µs"; 2 a pulse train with a blind zone, a ghost and R⁴; 3 a chirp peak "c / 2B" and a 15 km antenna; 4 a satellite looking aside, a Doppler line and a dashed antenna "≈ D / 2".'),
    ('B · Topics 5 and 6; how it connects; the honest limits', 'T1, b1 to b4', 'b3', '5 a mountain leaning with its shadow, black water and a bright city; 6 HH, HV, VV chips and a ruler of λ / 2. Arrows join the tiles: each solves the previous one\'s problem. An honest-limits card: a cell full of scatterers, a cloud of water vapour, a small orbit error, "many images, not two".'),
    ('C · Three things to take away; your task; the next chapter', 'T2, c1 to c5, END', 'c1', '"Three things to take away" with a mini dish under a cloud, a mini stopwatch with chirp and dashed antenna, and a mini image ordered by distance with phase rings. A task card: a flooded valley (within a day) and a coastal city (over years), band and polarization to choose. Then a GNSS satellite sending a time stamp to a receiver: "Chapter 11".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', 'Bring the light with us (row s1)', '', 'Chapter 10, summary', '', ''),
    ('f2', 'Topic 1: centimetre radio waves cross clouds and need no sun; 150 m per microsecond; the beam gives direction (row a1)', '', 'Chapter 10, summary; topic 1', 'Fact log f1', ''),
    ('f3', 'Topic 2: blind zone, ghost echoes, R⁴ (row a2)', '', 'Chapter 10, summary; topic 2', '', ''),
    ('f4', 'Topic 3: chirp and correlation, resolution from bandwidth not pulse length; 15 km of antenna from orbit (row a3)', '', 'Chapter 10, summary; topic 3', 'Fact log f25', ''),
    ('f5', 'Topic 4: side-looking, Doppler marks each point, hundreds of echoes make a simulated antenna, resolution about half the real one at any range (rows a4, a5)', '', 'Chapter 10, summary; topic 4', 'Fact log f34', ''),
    ('f6', 'Topic 5: ordered by distance; mountains lean with shadow behind; calm water black, cities bright, an even field mottled (row b1)', '', 'Chapter 10, summary; topic 5', '', ''),
    ('f7', 'Topic 6: polarization and phase, a half-wavelength ruler for millimetres (row b2)', '', 'Chapter 10, summary; topic 6', '', ''),
    ('f8', "Each step solved the previous step's problem; remember the chain (row b3)", '', 'Chapter 10, summary', '', ''),
    ('f9', 'Honest limits: thousands of scatterers per cell; water vapour and small orbit errors add false fringes; a good map needs many images (row b4)', '', 'Chapter 10, summary (callout)', '', ''),
    ('f10', 'Capstone: a radar plan for an emergency authority, a flood map within a day and years of tracking a sinking coastal city, choosing band and polarization (row c4)', '', 'Chapter 10, summary (capstone)', '', "The capstone's latitude and place are not named in the video."),
    ('f11', 'Next chapter: satellite navigation and locating transmitters; its question (row c5)', '', 'course-design.md, chapter 11', '', 'The line "there, the time comes from the satellite" is the video\'s own bridge.'),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 3:22, Hebrew 2:54 by word count; 335 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

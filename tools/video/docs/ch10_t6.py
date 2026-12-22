TITLE = 'סיכום נושא 6: קיטוב ואינטרפרומטריה (Chapter 10, topic 6 summary video)'
DATE = '2026-12-22'
META_ID = 't6'
POSTER = 'an interferogram over a swelling volcano: concentric rainbow fringes on a 40 by 40 km map, beside a cross-section with a dashed line at every half wavelength, and the readout "1 fringe = 2.8 cm (C)"'
POSTER_ROW = ('c2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 6 in the topic's order: polarization (H, V and the four channels; surface, volume and double bounce; false colour); phase as a ruler (half a wavelength per turn, the two limits); interferometry of motion (InSAR, the volcano example, Landers and Venice, line of sight only, coherence); height maps from two antennas (fringe height, SRTM); which band to choose.",
    'It names the misconceptions: colour SAR images are false colour; InSAR measures motion along the line of sight, not vertical motion; a fringe is half a wavelength, not a full one; not every pair of images can be compared (coherence).',
    'Where the chapter corrects the course book, the video follows the chapter: interferometry is two methods (a time difference measures motion, a place difference measures height).',
    'It ends with three takeaways and the bridge to the chapter summary and its capstone task.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Topic 6 · Summary", the title "Polarization and interferometry" and the question "What else can we learn from the returning wave?"'),
    ('A · Polarization', 'a1 to a4', 'a3', 'A shaken rope, up and down then side to side; the wave seen along the beam with its field arrow H or V. The four channel chips HH, HV, VH, VV (transmit, receive). Three surface tiles with their strong channel lit: bare ground VV, forest canopy HV, wall and ground HH. Three grey channel images combined into one false-colour image (HH red, HV green, VV blue).'),
    ('B · Phase as a ruler', 'T1, b1 to b4', 'b2', 'A phase dial at the receiver. "1,700 km, 30 million wavelengths": only the last one is read. The ground moves 14 mm: the dial turns half; 28 mm: a full turn; the path drawn twice. A ruler with marks at λ / 2: 1.6 cm (X), 2.8 cm (C), 12 cm (L); "1 mm visible". Two limit cards: a full turn looks like zero; one image\'s phase is random (speckle).'),
    ('C · Interferometry of motion', 'T2, c1 to c5', 'c2', 'Two passes 12 days apart over the same spot; phase images subtracted; the random part cancels into clean fringes. A 40 × 40 km map over a volcano with rings appearing; the cross-section with 10 cm up, 8.2 cm along the line of sight at 35°; band buttons C (just under 3), X (over 5), L (under 1). A Nature 1993 cover card for Landers and a Venice chip "about 1 mm a year". Two lines of sight from east and west combining into vertical and east-west. A forest patch losing its fringes; L keeps them.'),
    ('D · Height maps from two antennas', 'T3, d1 to d4', 'd1', 'Two antennas side by side at one moment; a hill whose fringes become height contours, an elevation map. Fringe height 55 m at 200 m apart, 37 m at 300 m. The shuttle with its 60 m mast: SRTM, 80% of the land, 30 m grid. A book-note card: one method becomes two (time: motion; place: height).'),
    ('E · Which wave to choose', 'T4, e1', 'e1', 'A band table appearing row by row: X 3 cm, detail; C 5.5 cm, the workhorse, Sentinel-1; L 24 cm, into the forest, NISAR; P about 70 cm, wood in forests, Biomass.'),
    ('F · Three things to take away; the chapter summary', 'T5, f1 to f4, END', 'f1', '"Three things to take away" with mini channel chips, a mini ruler and a mini pair of passes and antennas; then the chain of six topic icons: "Chapter summary".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', 'Polarization: the direction the electric field vibrates, H or V; channels HH, HV, VH, VV, transmit then receive (rows a1, a2)', '', 'Chapter 10, topic 6', 'Fact log f30', ''),
    ('f2', 'Surface strong in VV, canopy returns much HV, double bounce stands out in HH (row a3)', '', 'Chapter 10, topic 6', 'Fact log f44', 'The flooded forest bright in HH is left to the page.'),
    ('f3', 'Colour SAR images are false colour: one channel per colour (row a4)', '', 'Chapter 10, topic 6; misconception m-pol-color', '', ''),
    ('f4', 'Sentinel-1 to the ground and back about 1,700 km, about 30 million wavelengths (row b1)', '', 'Chapter 10, topic 6', 'Computed: 1,700 km / 5.55 cm = 3.1 · 10⁷', ''),
    ('f5', 'In C band 14 mm turns the phase half a circle, 28 mm a full turn; not 55 mm, because the wave covers the move twice (row b2)', '', 'Chapter 10, topic 6; misconception m-fringe-full-wavelength', '', ''),
    ('f6', 'A full turn is half a wavelength along the line of sight: 1.6 cm in X, 2.8 in C, 12 in L; a millimetre shows (row b3)', '', 'Chapter 10, topic 6', 'Fact log f46', 'One part in a billion of 850 km is left to the page.'),
    ('f7', "A full turn looks like zero; one image's phase is random (speckle); differences and counting turns solve both (row b4)", '', 'Chapter 10, topic 6', '', ''),
    ('f8', 'Repeat images from the same orbit spot, Sentinel-1 every 12 days; subtraction leaves the change in distance: InSAR; each fringe half a wavelength (row c1)', '', 'Chapter 10, topic 6', 'Fact log f27', ''),
    ('f9', 'A volcano rising 10 cm, seen at 35°: 8.2 cm along the line of sight; just under 3 fringes in C, over 5 in X, under 1 in L (row c2)', '8.19 cm', 'Chapter 10, topic 6 (simulation t6-fringes)', 'Computed: 10 × cos 35° = 8.19; 8.19 / 2.8 = 2.9; / 1.6 = 5.1; / 12 = 0.7', ''),
    ('f10', "The 1993 Nature cover: Landers earthquake; Venice's historic centre sinks about 1 mm a year (row c3)", 'M7.3, June 1992, ERS-1', 'Chapter 10, topic 6', 'Fact log f53, f54, f48', ''),
    ('f11', 'Fringes measure only motion along the line of sight; ascending and descending passes are combined (row c4)', '', 'Chapter 10, topic 6; misconception m-insar-vertical', 'Fact log f50', ''),
    ('f12', 'Coherence: a forest loses its fringes within 12 days; L keeps them (row c5)', '', 'Chapter 10, topic 6; misconception m-insar-any-time', '', ''),
    ('f13', 'Two antennas at once: the fringes are height contours, an elevation map (row d1)', '', 'Chapter 10, topic 6', '', ''),
    ('f14', '200 m apart: about 55 m per fringe; 300 m: about 37 m (row d2)', '', 'Chapter 10, topic 6', 'Computed with h_a = λ·R·sinθ / B⊥ (λ 3.1 cm, R 616 km, 35°)', ''),
    ('f15', 'SRTM, February 2000, Endeavour, a 60 m mast, about 80% of the land, a 30 m grid (row d3)', '', 'Chapter 10, topic 6', 'Fact log f47', 'TanDEM-X (12 m grid) is left to the page.'),
    ('f16', "The course book's single method is two: time difference gives motion, place difference gives height (row d4)", '', 'Chapter 10, topic 6 (הבדל מספר הקורס)', '', ''),
    ('f17', 'Bands: X about 3 cm, detail; C 5.5 cm, the workhorse (Sentinel-1); L 24 cm, into forests (NISAR); P about 70 cm, wood in forests (Biomass) (row e1)', '', 'Chapter 10, topic 6 (table)', 'Fact log f9, f45', 'X is 3.1 cm in the table; the narration rounds to 3.'),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:34, Hebrew 4:21 by word count; 508 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

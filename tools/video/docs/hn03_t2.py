TITLE = 'סיכום נושא 2: התא הסולרי (Chapter 3, topic 2 summary video)'
DATE = '2026-12-23'
META_ID = 't2'
POSTER = 'a silicon panel beside a triple-junction panel of half the area, 17 and 30 percent'
POSTER_ROW = ('b4', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Sums up the whole topic at the top of its page: whoever knows the material can watch it and go straight to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).',
    'It explains why most of the light is lost: one photon frees one electron, too weak passes through, the excess turns to heat.',
    'It shows the way out (three layers), the curve of the cell and its best point, what heat and cold do, and how a string of cells is sized and protected.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'The satellite; "why is most of the light lost?".'),
    ('A · A photon and an electron', 'a1 to a7', 'a1', 'A cell in a hand; photons landing one by one; the energy of blue, red and infrared as bars; the energy gap of silicon to scale, with photons of 1,000, 1,500 and 400 nm.'),
    ('B · The whole spectrum; three layers', 'b1 to b4', 'b1', 'The spectrum of sunlight with the part too weak and the part that turns to heat; 17 percent; three layers that each take their colors; two panels of equal power, one half the size.'),
    ('C · The curve', 'c1 to c4', 'c1', 'A cell with a bulb, with a plain wire and with nothing, beside its current-voltage curve; the best point and its rectangle; a little too far.'),
    ('D · Heat and cold', 'd1 to d3', 'd1', 'A panel with a thermometer at 75 degrees; the curve shrinks; out of the shadow a frozen panel gives more than 3 V.'),
    ('E · A string', 'e1 to e4', 'e1', 'Voltages add up to 34 V; 17 cells for the hot case; one shaded cell blocks all; bypass diodes.'),
    ('Three things to remember; the closing card', 'f1 to g1', 'f1', 'Three cards that open one after the other, each with its small drawing. Then two roads: the quiz at the bottom of the page, or going on to read and to try the simulations.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'Photon energy 1240 / wavelength; the gap of silicon 1.12 eV; 1,000 nm just enough, 1,500 too weak, 400 almost 3 times (rows a4 to a7)', '1.24; 0.83; 3.1 eV', 'Chapter 3, topic 2', 'Computed: 1240 / nm', ''),
    ('f2', 'Silicon: a quarter of the light too weak, a third to heat (row b1)', '1/4; 1/3', 'sims/topic-02.js', 'Computed over the solar spectrum of the simulation (a black body at the temperature of the Sun)', 'The whole limit of the simulation is 44 percent.'),
    ('f3', 'Real cells in space: silicon about 17 percent, triple junction about 30 (rows b2, b4)', '17%; 30%', 'Chapter 3, topic 2', 'Fact log s-azur, s-nasa-sst', ''),
    ('f4', 'Best point 2.41 V and 0.50 A, 1.2 W; almost half is lost at 2.65 V (rows c3, c4)', '1.2 W; 0.6 W', 'sims/topic-02.js', 'Fact log s-azur (AZUR SPACE 3G30C)', ''),
    ('f5', 'At 75 degrees 2.10 V and 11 percent less; at minus 80 more than 3 V (rows d2, d3)', '11%; 3 V', 'sims/topic-02.js', 'Fact log s-azur (minus 6.7 mV a degree)', ''),
    ('f6', '34 V needs 17 hot cells (row e2)', '34 / 2.1 = 16.2', 'Computed', 'Chapter 3, topic 2', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

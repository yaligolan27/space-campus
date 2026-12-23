TITLE = 'סיכום נושא 4: הסוללה (Chapter 3, topic 4 summary video)'
DATE = '2026-12-23'
META_ID = 't4'
POSTER = 'a battery at 20 percent depth of discharge beside the curve of cycles, at 37,000'
POSTER_ROW = ('c5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Sums up the whole topic at the top of its page: whoever knows the material can watch it and go straight to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).',
    'It asks why engineers install almost six times the battery that one night needs, and answers with the depth of discharge.',
    'It sizes the battery of our satellite, shows what happens when the energy balance is broken, and moves the same satellite to the geostationary orbit.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'The satellite over the night side; "how do you live through 37,000 nights?".'),
    ('A · The quick sum', 'a1, a2', 'a1', '240 W × 35 minutes = 140 Wh; two laptop batteries against 800 Wh, to scale.'),
    ('B · What a battery is', 'b1, b2', 'b1', 'Ions cross the middle, electrons are stopped and go round through a bulb; a panel pushes everything back.'),
    ('C · Cycles and depth', 'c1 to c5', 'c1', 'A phone that wears; fewer than 3,000 cycles against 37,000, to scale; the depth of discharge; the curve at 80, 50 and 20 percent with the time each lasts.'),
    ('D · The size', 'd1 to d3', 'd1', '140 Wh to the devices, a tenth lost, 156 out of the battery; five times that is 800 Wh and 6 kg; a scale against nickel-hydrogen, 13 kg.'),
    ('E · The energy balance', 'e1 to e4', 'e1', 'The charge of the battery over the orbits: healthy, 60 W too much (off after half a day), 10 W too much (three days), and the number the operators watch.'),
    ('F · The geostationary orbit', 'f1 to f3', 'f1', 'Two columns, 35 and 70 minutes, 37,000 and 1,350 shadows, 20 and 80 percent, a battery half the size; exactly 37,000 and 1,350 dots.'),
    ('Three things to remember; the closing card', 'g1 to h1', 'g1', 'Three cards that open one after the other, each with its small drawing. Then two roads: the quiz at the bottom of the page, or going on to read and to try the simulations.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'One night: 140 Wh; two laptop batteries of about 70 Wh (rows a1, a2)', '240 × 35 / 60 = 140', 'Computed', 'Chapter 3, topic 4', ''),
    ('f2', '80 percent: about 1,500 cycles; 50 percent: ten months; 20 percent: 37,000 (rows c4, c5)', '1,500; 37,000', 'sims/topic-04.js', 'Fact log (plan/01-sources.md)', '1,500 orbits of 98.6 minutes are 3.4 months.'),
    ('f3', '140 / 0.9 = 156, / 0.2 = 780, so 800 Wh; about 6 kg at 130 Wh/kg (rows d1, d2)', '156; 800; 6', 'Computed', 'Fact log s-nasa-sst', ''),
    ('f4', 'Nickel-hydrogen: 35 percent depth, 445 Wh, 12.7 kg (row d3)', '13 kg', 'sims/topic-04.js', 'Chapter 3, topic 4', ''),
    ('f5', '60 W too much: off after about half a day; 10 W: after three days (rows e2, e3)', '13 hours; 2.9 days', 'sims/topic-04.js', 'Computed by the same energy balance in the drawing code', ''),
    ('f6', 'Geostationary: about 1,350 shadows in 15 years, 80 percent, 390 Wh (row f2)', '1,350; 1/2', 'Chapter 3, topic 4', 'Computed: 90 × 15 = 1,350', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

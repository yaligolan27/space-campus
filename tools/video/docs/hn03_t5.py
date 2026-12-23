TITLE = 'סיכום נושא 5: בלי השמש (Chapter 3, topic 5 summary video)'
DATE = '2026-12-23'
META_ID = 't5'
POSTER = 'the heat of polonium, plutonium-238 and americium over 20 years, with 570 W and 88 years'
POSTER_ROW = ('c5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Sums up the whole topic at the top of its page: whoever knows the material can watch it and go straight to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).',
    'It maps what batteries and panels leave open, and fills it: fuel cells for days and weeks, radioactive heat for years, a reactor for kilowatts.',
    'It explains why heat is not electricity, what a thermocouple and a Stirling engine do, and when it is right to give up the Sun: near the Earth almost never.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'A probe far from the Sun; "what powers a spacecraft in the dark?".'),
    ('A · The empty places', 'a1, a2', 'a1', 'A map of time against distance from the Sun; batteries and panels fill their part; a crew, a rover in the Martian winter and a probe beyond Saturn are left.'),
    ('B · A fuel cell', 'b1 to b5', 'b1', 'Hydrogen and oxygen in, water and electrons out through a bulb; a week of the Space Shuttle, 870 kg against 18 tonnes; our satellite, 15 kg a week and 5.5 tonnes in 7 years; days, weeks, not years.'),
    ('C · Radioactive heat', 'c1 to c5', 'c1', 'Atoms that decay one by one; a lump that cannot be turned off or up; fast and slow half-lives; polonium, americium and plutonium-238 on one logarithmic graph.'),
    ('D · From heat to electricity', 'd1 to d4', 'd1', 'A flow from hot to cold that gives part of itself; a thermocouple; the rover on Mars, 2,000 W of heat to 110; a Stirling engine, 30 percent and no mission yet.'),
    ('E · A reactor', 'e1, e2', 'e1', 'A chain reaction with a rate that can be set; the reactor of 1965, 43 days, stopped by a voltage regulator.'),
    ('F · When to give up the Sun', 'f1, f2', 'f1', 'Too far, gone for weeks, a lot of power for a short time; near the Earth three generators would be a third of our satellite.'),
    ('Three things to remember; the closing card', 'g1 to h1', 'g1', 'Three cards that open one after the other, each with its small drawing. Then two roads: the quiz at the bottom of the page, or going on to read and to try the simulations.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'A week of the Space Shuttle: 870 kg of gases against 18 tonnes of batteries (row b3)', '870 kg; 18 t', 'Computed: 14 kW × 168 h × 0.37 kg/kWh = 870; 2,352 kWh / 0.13 = 18 t', 'Fact log s-sts', ''),
    ('f2', 'Our satellite: 15 kg a week, 5.5 tonnes in 7 years (row b4)', '15; 5.5 t', 'Computed: 0.24 kW × 168 × 0.37 = 14.9', 'Chapter 3, topic 5', ''),
    ('f3', 'Polonium-210 141 kW/kg, 138 days; plutonium-238 570 W/kg, 87.7 years; americium-241 a fifth of that (rows c4, c5)', '250 times; 3 years; 570; 88', 'sims/topic-05.js', 'Fact log s-voyager; computed: 141,000 / 570 = 247', ''),
    ('f4', 'Perseverance: 2,000 W of heat to about 110 W (row d3)', '5.5%', 'Fact log s-rtg (NASA MMRTG)', 'Chapter 3, topic 5', ''),
    ('f5', 'Stirling about 30 percent; no mission has been powered by one (row d4)', '30%; 0', 'Chapter 3, topic 5', 'Fact log (plan/01-sources.md)', ''),
    ('f6', 'SNAP-10A, 1965: 43 days, stopped by a voltage regulator (row e2)', '43 days', 'Fact log s-reactor (US Department of Energy)', 'Chapter 3, topic 5', ''),
    ('f7', 'Three units for our satellite: 135 kg of 400 (row f2)', '3 × 45 = 135', 'Computed; fact log s-rtg', 'Chapter 3, topic 5', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

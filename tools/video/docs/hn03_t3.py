TITLE = 'סיכום נושא 3: הלוחות הסולריים (Chapter 3, topic 3 summary video)'
DATE = '2026-12-23'
META_ID = 't3'
POSTER = 'our satellite with a turning wing beside the three ways: 20, 30 and 60 percent'
POSTER_ROW = ('c4', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Sums up the whole topic at the top of its page: whoever knows the material can watch it and go straight to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).',
    'It answers one question, how many square meters our satellite needs, by taking away one loss at a time: the angle, the heat and the assembly, the years.',
    'It compares three ways to hold a panel, explains why a panel is sized for its last day, and ends far from the Sun with Juno.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'The satellite; "how many square meters?".'),
    ('A · In the lab and in orbit', 'a1, a2', 'a1', 'A cell under a lamp, 30 percent; the satellite and three thieves: the angle, the heat, the years.'),
    ('B · The angle', 'b1 to b3', 'b1', 'A tilting panel among the rays, those it misses go dim; the point moves on the cosine curve.'),
    ('C · Three ways to hold a panel', 'c1 to c5', 'c1', 'The panels want the Sun and the camera wants the Earth; cells on the body, a fixed wing, a turning wing, with bars; the price of a motor against wings twice as large.'),
    ('D · The years', 'd1 to d4', 'd1', 'The radiation belts and a cell that collects hits; the line from 100 to 90 percent in 7 years; beginning and end of life; the surplus of the first day.'),
    ('E · Our satellite', 'e1 to e5', 'e1', '487 W to run and to charge; the chain 1,361, 408, 314, 289, 260 as bars; 487 / 260 = 1.9, so 2 m²; 3.9 m² of silicon.'),
    ('F · Far from the Sun', 'f1 to f3', 'f1', 'The same satellite at Mars and at Jupiter, areas to scale; Juno and its three wings.'),
    ('Three things to remember; the closing card', 'g1 to h1', 'g1', 'Three cards that open one after the other, each with its small drawing. Then two roads: the quiz at the bottom of the page, or going on to read and to try the simulations.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'Cosine: 10 degrees under 2 percent, 22.5 degrees 8, 60 degrees half (row b2)', '1.5%; 7.6%; 50%', 'Computed: 1 − cos', 'Chapter 3, topic 3', ''),
    ('f2', 'Over an orbit: on the body about 20 percent, a fixed wing about 30, a turning wing about 60 (rows c2 to c4)', '20; 30; 60', 'sims/topic-03.js', 'Chapter 3, topic 3', ''),
    ('f3', '1.5 percent a year, 10 percent in 7 years (row d2)', '0.985⁷ = 0.90', 'Computed', 'Fact log s-smad', ''),
    ('f4', '487 W in sunlight at the end of life (row e1)', '487 W', 'Computed: (240 × 35 / 0.65 + 240 × 63 / 0.85) / 63 = 487', 'Fact log s-smad (0.65 and 0.85)', ''),
    ('f5', '1,361 × 0.30 × 0.77 × 0.92 × 0.90 = 260 W from a square meter; 1.9 m² (rows e2 to e4)', '408; 314; 289; 260', 'Computed', 'Chapter 3, topic 3', ''),
    ('f6', 'Silicon would need 3.9 m² (row e5)', '3.9 m²', 'sims/topic-03.js', 'Chapter 3, topic 3', ''),
    ('f7', '2.3 times the area at Mars, 27 at Jupiter; Juno about 14 kW at the Earth and about 500 W at Jupiter (rows f1 to f3)', '2.3; 27; 14,000; 500', 'Computed from the distances', 'Fact log s-juno (NASA/JPL)', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

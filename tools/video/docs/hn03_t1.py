TITLE = 'סיכום נושא 1: כמה חשמל לוויין צריך, ומתי יש שמש (Chapter 3, topic 1 summary video)'
DATE = '2026-12-23'
META_ID = 't1'
POSTER = 'the bar of the average with its 20 percent margin and "240 W, the number to design for"'
POSTER_ROW = ('b6', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Sums up the whole topic at the top of its page: whoever knows the material can watch it and go straight to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).',
    'It separates power from energy with a tap and a bucket, then builds the power budget of our satellite, device by device, up to 240 W.',
    'It shows where the power comes from (the solar constant, the inverse square law) and when it does not: the shadow, the beta angle, the dawn-dusk orbit and the geostationary orbit.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'The satellite over the night side; "how much power?".'),
    ('A · Power and energy', 'a1 to a5', 'a1', 'Two cards, watts and watt-hours; a tap that fills a bucket; a 60 W bulb for an hour and for ten minutes; a panel and a battery; current times voltage.'),
    ('B · The power budget', 'b1 to b7', 'b1', 'A table of seven devices with their bars; the camera shrinks to its duty cycle, 200 × 0.15 = 30; the average 200 W, the margin, 240 W; a time line on which the camera and the transmitter take turns.'),
    ('C · The light of the Sun', 'c1 to c3', 'c1', '1,361 W on one square meter; the inverse square law as three frames, 1, 1/4 and 1/9; Earth, Mars, Jupiter and Neptune with squares in true proportion.'),
    ('D · The shadow', 'd1 to d5', 'd1', 'The orbit with its shadow; 99, 35 and 63 minutes; the beta angle and 16 minutes at 60 degrees; fields at 10:30 and at 6:20; the geostationary orbit to scale, 90 shadows a year, up to 70 minutes.'),
    ('E · Four parts', 'e1', 'e1', 'Source, storage, regulation, distribution, from left to right (mirrored in Hebrew).'),
    ('Three things to remember; the closing card', 'f1 to g1', 'f1', 'Three cards that open one after the other, each with its small drawing. Then two roads: the quiz at the bottom of the page, or going on to read and to try the simulations.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'The loads of our satellite: 40, 60, 10 and 15 W always on, heating 50 W at 60 percent, camera 200 W at 15 percent, transmitter 150 W at 10 percent (rows b1 to b5)', '125 W; 200 W', 'Chapter 3, topic 1', 'sims/topic-01.js', '125 + 30 + 30 + 15 = 200 W.'),
    ('f2', 'With a 20 percent margin 240 W; with everything on 525 W (rows b6, b7)', '240 W; 525 W', 'Computed from the table', 'Chapter 3, topic 1', ''),
    ('f3', 'The solar constant 1,361 W/m²; Mars 590, Jupiter 50, Neptune 1.5 (rows c1, c3)', '1,361; 590; 50; 1.5', 'Chapter 3, topic 1', 'Computed: 1,361 / 1.524², / 5.20², / 30.1²', ''),
    ('f4', 'Shadow of 35 minutes at beta 0 and 16 at beta 60, of 98.6 (rows d2, d3)', '35; 16', 'sims/topic-01.js', 'Computed: a cylinder shadow at 700 km', ''),
    ('f5', 'Geostationary: about 90 shadows a year, up to about 70 minutes (row d5)', '90; 70 min', 'Chapter 3, topic 1', 'Fact log (plan/01-sources.md)', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

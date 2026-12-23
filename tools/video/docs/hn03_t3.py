TITLE = 'נושא 3: לוחות השמש, וכמה מטרים רבועים צריך (Chapter 3, topic 3 video, second version)'
DATE = '2026-12-23'
META_ID = 't3'
POSTER = 'a tilted sheet of paper in front of a lamp, and a question mark in its shadow: "what happens to the shadow?"'
POSTER_ROW = ('a2', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Teaches the topic from zero at the top of its page: whoever watches only it should understand the topic; whoever knows it can go straight to the quiz (user rules, 2026-12-21 and 2026-12-23: at most 5 minutes, slow enough to follow, with thinking questions).',
    'Three questions, each on one concrete case, with seven quiet seconds before the answer: a tilted sheet of paper (the cosine), three ways to carry the cells (body, fixed wing, turning wing), and the day for which the size is chosen (ageing). Then the size itself: 487 W divided by 260.',
    'Ends with two recall questions, not with a summary. Neither is a question of the page itself.',
]
SCENES = [
    ('The question of the topic', 'S0 to s2', 's1', 'The satellite and its panels: "how many square meters?". Then the three things that take their share, as cards.'),
    ('1 · The angle', 'a1 to a6', 'a1', 'A lamp, a sheet of paper and its shadow on the wall; the paper tilts; the question; 7 quiet seconds. Ten degrees, under 2 percent; sixty degrees, half. The same with a panel: the cosine curve.'),
    ('2 · The orbit', 'b1 to b6', 'b1', 'The satellite faces the Earth and turns away from the Sun; three ways to carry the cells; the question; 7 quiet seconds. About 20, 30 and 60 percent of the best; the price of the motor.'),
    ('3 · The years, and the size', 'c1 to d6', 'c1', 'Particles hit the cells, 10 percent in seven years; first day or last; 7 quiet seconds. One square meter: 1,361, 408, 314, 289, 260 W. The need in sunlight, 487 W; the division; 7 quiet seconds; two square meters. Mars and Jupiter.'),
    ('Now you, from memory', 'e1 to f2', 'e1', 'Which of the three mountings gives the most. 780 W and 260 W a square meter.'),
    ('The closing card', 'g1', 'g1', 'Easy? The quiz is at the bottom of the page. If not, the text goes over every step.'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite, circuits and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', 'Power follows the cosine of the angle: under 2 percent less at 10 degrees, half at 60 (rows a3, a4)', '1.5%; 50%', 'Computed', 'Chapter 3, topic 3', ''),
    ('f2', 'Share of the best over an orbit: on the body about 20 percent, a fixed wing about 30, a turning wing about 60 (row b4)', '20; 30; 60%', 'sims/topic-03.js', 'The simulation of the page', ''),
    ('f3', 'Ageing of 1.5 percent a year, 10 percent in seven years (row c1)', '10%', 'Chapter 3, topic 3', 'Fact log (plan/01-sources.md)', ''),
    ('f4', 'One square meter: 1,361 W of light, 408 after the cell, 314 after heat, wires and gaps, 289 after the angle, 260 after seven years (rows d1, d2)', '260 W', 'sims/topic-03.js', 'Chapter 3, topic 3', '0.30, 0.77, 0.92 and 0.90.'),
    ('f5', 'The need in sunlight is 487 W, and 487 / 260 = 1.9 (rows d3 to d5)', '2 m²', 'sims/topic-03.js', 'Chapter 3, topic 3', '240 W all orbit, with the charge of the battery and the losses.'),
    ('f6', 'The same satellite needs 2.3 times the area near Mars and 27 times near Jupiter (row d6)', '2.3; 27', 'Computed', 'Chapter 3, topic 3', 'The square of 1.52 and of 5.2.'),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/topic-03.html, sims/topic-03.js and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace: 119 words a minute (the first version of the chapter: 171), the voice fills 68 percent of the time (was 91).',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

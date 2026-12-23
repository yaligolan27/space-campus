TITLE = 'נושא 1: כמה חשמל לוויין צריך, ומה קורה כשאין שמש (Chapter 3, topic 1 video, second version)'
DATE = '2026-12-23'
META_ID = 't1'
POSTER = 'the first question: a 10 W lamp for a whole day beside a 200 W heater for one hour, "which one uses more electricity?"'
POSTER_ROW = ('a2', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שלוש שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Teaches the topic from zero at the top of its page: whoever watches only it should understand the topic; whoever knows it can go straight to the quiz (user rules, 2026-12-21 and 2026-12-23: at most 5 minutes, slow enough to follow, with thinking questions).',
    'Three questions, each on one concrete case, with seven quiet seconds before the answer: a lamp and a heater (power against energy), a camera and the attitude control (duty cycle, average, budget), and plenty of sunlight that still needs a battery (the shadow, and how much energy must wait).',
    'Ends with two recall questions, not with a summary. Neither is a question of the page itself.',
]
SCENES = [
    ('The question of the topic', 'S0 to s2', 's1', 'The satellite flies into the night: "how much electricity?", "and what happens without the Sun?". Then the three questions as cards, and the thinking ring that will come before every answer.'),
    ('1 · Power and energy', 'a1 to a9', 'a1', 'A 10 W lamp with a ring of 24 lit hours beside a 200 W heater with one; the question; 7 quiet seconds. A tap opens over a bucket: the flow is power, what gathered is energy. Power times time as columns, a line for the lamp (240) and one for the heater (200); the column of time lights up.'),
    ('2 · The average and the budget', 'b1 to b9', 'b1', 'The camera, 200 W at 15 percent, and the attitude control, 60 W always; the question; 7 quiet seconds. The tall short block of the camera spreads over the whole orbit, same area, down to 30 W; the attitude control is twice as much. "Duty cycle". Seven devices shrink to their averages, 200 W; the margin, 240 W; the budget that sizes the panels, the battery and the distribution.'),
    ('3 · Light and shadow', 'c1 to d6', 'c1', 'One square meter gets 1,361 W of light, the satellite needs 240: so why a battery? 7 quiet seconds. The orbit with its shadow to scale, 35 dark minutes of 99, about a third. 240 W for 35 minutes: a clock, a bar of one hour, 7 quiet seconds, 140 watt-hours. The geostationary orbit to scale. A source for the light, storage for the dark.'),
    ('Now you, from memory', 'e1 to f2', 'e1', 'A battery with "800 ?": watts or watt-hours (4 quiet seconds). A 150 W transmitter, 10 percent of the time: how much does it add to the average (5 quiet seconds)?'),
    ('The closing card', 'g1', 'g1', 'Easy? The quiz is at the bottom of the page. If not, the text goes over every step.'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', 'A lamp of 10 W for 24 hours uses 240 Wh, a heater of 200 W for one hour 200 Wh (rows a7, a8)', '240; 200 Wh', 'Computed', 'Everyday example written for this video', ''),
    ('f2', 'The camera 200 W at 15 percent, 30 W on average; the attitude control 60 W always (rows b1 to b5)', '30; 60 W', 'Chapter 3, topic 1', 'sims/topic-01.js', ''),
    ('f3', 'The seven devices: 40 + 60 + 10 + 15 + 30 + 30 + 15 W on average; with a 20 percent margin 240 W (rows b7, b8)', '200; 240 W', 'Chapter 3, topic 1', 'sims/topic-01.js', 'Heating 50 W at 60 percent, transmitter 150 W at 10 percent.'),
    ('f4', 'The solar constant, 1,361 W on a square meter that faces the Sun; 5.7 times 240 (rows c1, c2)', '1,361 W/m²', 'Chapter 3, topic 1', 'Fact log (plan/01-sources.md)', 'This is light, not electricity; the screen says "של אור".'),
    ('f5', 'One orbit at 700 km takes 98.6 minutes, up to 35 of them in the shadow (row d2)', '99; 35 min', 'sims/topic-01.js', 'Computed: a cylinder shadow at 700 km', 'Rounded in the narration to 99.'),
    ('f6', '240 W for 35 minutes are 140 Wh (row d4)', '140 Wh', 'Computed', 'Chapter 3, topic 1', '240 × 35 / 60.'),
    ('f7', 'Geostationary: about 90 shadows a year, up to about 70 minutes (row d5)', '90; 70 min', 'Chapter 3, topic 1', 'Fact log (plan/01-sources.md)', ''),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/topic-01.html, sims/topic-01.js and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace, against the first version: 115 words a minute instead of 171, the voice fills 66 percent of the time instead of 91, and the longest quiet is 7 seconds instead of 1.1.',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

TITLE = 'נושא 4: סוללה ל-37,000 לילות (Chapter 3, topic 4 video, second version)'
DATE = '2026-12-23'
META_ID = 't4'
POSTER = 'one night of 140 Wh, two laptop batteries, and the 800 Wh that are installed: "why 800?"'
POSTER_ROW = ('a2', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Teaches the topic from zero at the top of its page: whoever watches only it should understand the topic; whoever knows it can go straight to the quiz (user rules, 2026-12-21 and 2026-12-23: at most 5 minutes, slow enough to follow, with thinking questions).',
    'Three questions, each on one concrete case, with seven quiet seconds before the answer: two laptop batteries should be enough, so why 800 Wh (cycles and depth); 156 Wh that may be only a fifth (the size); and a device of 10 W that stays on (the energy balance).',
    'Ends with two recall questions, not with a summary. Neither is a question of the page itself.',
]
SCENES = [
    ('The question of the topic', 'S0 to s2', 's1', 'The satellite in the night: 37,000 nights. Then how deep, how large and how to know, as cards.'),
    ('1 · How deep', 'a1 to a7', 'a1', 'A night, two laptop batteries and 800 Wh to one scale; the question; 7 quiet seconds. A phone once a day, the satellite almost fifteen times; ions and electrons that wear the cell; 80 percent and 1,500 cycles, 20 percent and 37,000.'),
    ('2 · How large', 'b1 to b5', 'b1', '140 Wh become 156; a battery of which only a fifth may be used; the question; 7 quiet seconds. Five parts of 156; 780, rounded to 800 Wh, 6 kg; the part that is there to protect the small one.'),
    ('3 · The balance', 'c1 to c6', 'c1', 'A device of 10 W stays on, the battery is almost full, everything works; the question; 7 quiet seconds. What the night takes and what the day returns; every night starts lower; dark after three days; the number that the team watches.'),
    ('Now you, from memory', 'e1 to f2', 'e1', 'Why the battery is five times larger than a night. 100 out and 95 back.'),
    ('The closing card', 'g1', 'g1', 'Easy? The quiz is at the bottom of the page. If not, the text goes over every step.'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite, circuits and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', '240 W for 35 minutes are 140 Wh; a good laptop battery holds about 70 (row a1)', '140; 70 Wh', 'Chapter 3, topic 4', 'Everyday comparison', ''),
    ('f2', 'Almost 15 shadows a day, 37,000 in seven years (rows s1, a3)', '14.6; 37,000', 'Computed', 'Chapter 3, topic 4', ''),
    ('f3', 'Lithium-ion: 80 percent depth about 1,500 cycles, 20 percent about 37,000 (rows a6, a7)', '1,500; 37,000', 'sims/topic-04.js', 'Fact log (plan/01-sources.md)', ''),
    ('f4', '140 / 0.9 = 156 Wh; times five 780, rounded to 800 Wh, about 6 kg (rows b1 to b4)', '800 Wh; 6 kg', 'Computed', 'Chapter 3, topic 4', '130 Wh a kilogram.'),
    ('f5', 'At 250 W the night takes 162 Wh and the panels return 146: dark after about three days (rows c3, c4)', '3 days', 'sims/topic-04.js', 'The model of the simulation, N3.soc in hn03_kit.js', ''),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/topic-04.html, sims/topic-04.js and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace: 118 words a minute (the first version of the chapter: 171), the voice fills 67 percent of the time (was 91).',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

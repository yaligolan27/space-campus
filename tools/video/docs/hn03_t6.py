TITLE = 'נושא 6: מערכת אחת (Chapter 3, topic 6 video, second version)'
DATE = '2026-12-23'
META_ID = 't6'
POSTER = 'two halves of a battery, one of them failed, and a night of 156 Wh: "can the satellite go on?"'
POSTER_ROW = ('c2', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Teaches the topic from zero at the top of its page: whoever watches only it should understand the topic; whoever knows it can go straight to the quiz (user rules, 2026-12-21 and 2026-12-23: at most 5 minutes, slow enough to follow, with thinking questions).',
    'Three questions, each on one concrete case, with seven quiet seconds before the answer: a full battery with 19 minutes of sunlight left (the regulator), 1,000 W through one cable at 28 and at 100 volts (the square of the current), and one half of the battery that fails (no single failure ends the mission).',
    'Ends with two recall questions, not with a summary. Neither is a question of the page itself.',
]
SCENES = [
    ('The question of the topic', 'S0 to s2', 's1', 'The satellite: "how do we connect it all?". Then too much power, carrying it and a failure, as cards.'),
    ('1 · Too much power', 'a1 to a6', 'a1', 'New panels, a battery that fills after 44 of 63 minutes; the question; 7 quiet seconds. A regulator opens a side path and turns the rest into heat; the smarter kind moves the panel away from its best point.'),
    ('2 · Carrying it', 'b1 to b5', 'b1', '1,000 W in the same cable, 36 and 10 amperes; the question; 7 quiet seconds. 64 W lost against 5; the squares of the current to scale; why 28 volts are enough for us.'),
    ('3 · A failure', 'c1 to d1', 'c1', 'Two halves of 400 Wh, one night of 156, one half fails; the question; 7 quiet seconds. The other half carries the night, 40 percent each time and not 20. No single failure ends the mission; safe mode. The whole system of the chapter on one line: 240 W, 2 square meters, 800 Wh, 28 V.'),
    ('Now you, from memory', 'e1 to f2', 'e1', 'Twice the voltage, what happens to the loss. What a satellite does first in safe mode.'),
    ('The closing card', 'g1', 'g1', 'Easy? The quiz is at the bottom of the page. If not, the text goes over every step.'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite, circuits and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', 'On the first day the battery is full after 44 of 63 minutes of sunlight (rows a1, a2)', '44; 19 min', 'sims/topic-06.js', 'The model of the simulation', ''),
    ('f2', '1,000 W: 36 A and 64 W lost at 28 V, 10 A and 5 W at 100 V, in the same cable (rows b1 to b4)', '64; 5 W', 'sims/topic-06.js', 'Chapter 3, topic 6', '(100 / 28) squared is 12.8.'),
    ('f3', 'Our satellite loses about 2 percent at 28 V (row b5)', '2%', 'sims/topic-06.js', 'Chapter 3, topic 6', ''),
    ('f4', 'One half of the battery gives 156 of 400 Wh, about 40 percent (rows c3, c4)', '39%', 'Computed', 'Chapter 3, topic 6', ''),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/topic-06.html, sims/topic-06.js and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace: 119 words a minute (the first version of the chapter: 171), the voice fills 69 percent of the time (was 91).',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

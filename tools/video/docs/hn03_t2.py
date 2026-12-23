TITLE = 'נושא 2: התא הסולרי, ולמה רוב האור הולך לאיבוד (Chapter 3, topic 2 video, second version)'
DATE = '2026-12-23'
META_ID = 't2'
POSTER = 'a machine that sells a drink for five shekels, and three coins of 2, 5 and 10: "how many drinks do you get?"'
POSTER_ROW = ('a2', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Teaches the topic from zero at the top of its page: whoever watches only it should understand the topic; whoever knows it can go straight to the quiz (user rules, 2026-12-21 and 2026-12-23: at most 5 minutes, slow enough to follow, with thinking questions).',
    'Three questions, each on one concrete case, with seven quiet seconds before the answer: coins in a machine (the band gap), the light that one cell cannot use (three layers), and a cell with nothing connected or with a bare wire (the best point). A fourth one is a small calculation: how many hot cells make 34 volts.',
    'Ends with two recall questions, not with a summary. Neither is a question of the page itself.',
]
SCENES = [
    ('The question of the topic', 'S0 to s2', 's1', 'The satellite and its panels: "why is most of the light lost?". Then the three questions as cards.'),
    ('1 · Coins and photons', 'a1 to a7', 'a1', 'A machine that takes one coin and gives no change; the question; 7 quiet seconds. Two drinks. The same picture with photons: the color is the value, the band gap is the price; too weak passes through, the rest of a strong one becomes heat.'),
    ('2 · Catching more', 'b1 to b7', 'b1', 'The sunlight by wavelength, a quarter too weak, a third to heat, 17 percent kept; the question; 7 quiet seconds. Three machines with three prices; three layers that each take their colors; 30 percent; a smaller panel.'),
    ('3 · The best point, and a row of cells', 'c1 to d5', 'c1', 'Power is voltage times current; nothing connected against a bare wire; 7 quiet seconds; zero twice; the curve and its best point. A hot panel, 2.1 V; 34 V from cells in a row; 7 quiet seconds; 17 cells. One shaded cell, and the bypass diode.'),
    ('Now you, from memory', 'e1 to f2', 'e1', 'Two photons with half of the gap each. Why the cells are counted for a hot panel.'),
    ('The closing card', 'g1', 'g1', 'Easy? The quiz is at the bottom of the page. If not, the text goes over every step.'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite, circuits and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', 'A drink for 5, coins of 2, 5 and 10 without change: two drinks (rows a1 to a3)', '2', 'Computed', 'Everyday example written for this video', 'A picture of the band gap; the page itself does not use it.'),
    ('f2', 'Silicon: a quarter of the light too weak, a third to heat (row b1)', '1/4; 1/3', 'sims/topic-02.js', 'Computed over the solar spectrum of the simulation', ''),
    ('f3', 'Real cells in space: silicon about 17 percent, triple junction about 30 (rows b2, b6)', '17%; 30%', 'Chapter 3, topic 2', 'Fact log s-azur, s-nasa-sst', ''),
    ('f4', 'Best point 2.41 V and 0.50 A, 1.2 W (row c5)', '1.2 W', 'sims/topic-02.js', 'Fact log s-azur (AZUR SPACE 3G30C)', ''),
    ('f5', 'At 75 degrees 2.10 V; 34 V needs 17 hot cells (rows d1 to d3)', '34 / 2.1 = 16.2', 'Computed', 'Chapter 3, topic 2', ''),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/topic-02.html, sims/topic-02.js and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace: 120 words a minute (the first version of the chapter: 171), the voice fills 69 percent of the time (was 91).',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

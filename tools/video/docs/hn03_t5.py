TITLE = 'נושא 5: חשמל בלי שמש (Chapter 3, topic 5 video, second version)'
DATE = '2026-12-23'
META_ID = 't5'
POSTER = 'a probe far beyond Jupiter, the Sun only a bright star: "what stays hot for 40 years, without burning?"'
POSTER_ROW = ('b2', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Teaches the topic from zero at the top of its page: whoever watches only it should understand the topic; whoever knows it can go straight to the quiz (user rules, 2026-12-21 and 2026-12-23: at most 5 minutes, slow enough to follow, with thinking questions).',
    'Three questions, each on one concrete case, with seven quiet seconds before the answer: a crew for one week (batteries against a fuel cell), a probe for forty years (the heat of a radioactive material), and our own satellite (why near the Earth the Sun almost always wins).',
    'Ends with two recall questions, not with a summary. Neither is a question of the page itself.',
]
SCENES = [
    ('The question of the topic', 'S0 to s2', 's1', 'A probe far from the Sun. Then one week, forty years and our satellite, as cards.'),
    ('1 · One week', 'a1 to a7', 'a1', '14,000 W as seven kettles; how much would the batteries weigh; 7 quiet seconds; 18 tons. A fuel cell: hydrogen and oxygen join, the electrons go through the wire; 870 kg of gas; good for days and weeks.'),
    ('2 · Forty years', 'b1 to b8', 'b1', 'A probe beyond Jupiter; the question; 7 quiet seconds. Atoms that break apart and warm the material; the half-life of plutonium on a curve; more than two thirds after 40 years. Heat to voltage with two materials; 2,000 W of heat, 110 of electricity on Perseverance.'),
    ('3 · Our satellite', 'c1 to c6', 'c1', '240 W against a generator of 110 W and 45 kg; the question; 7 quiet seconds. Three of them, 135 kg, a third of the satellite. The three cases in which the Sun is given up; a reactor for thousands of watts over years.'),
    ('Now you, from memory', 'e1 to f2', 'e1', 'A crew for ten days. 2,000 W of heat: 1,000 or about 100 of electricity.'),
    ('The closing card', 'g1', 'g1', 'Easy? The quiz is at the bottom of the page. If not, the text goes over every step.'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite, circuits and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', 'The Space Shuttle, 14 kW for a week: 870 kg of gases against 18 tons of batteries (rows a1 to a6)', '870 kg; 18 t', 'sims/topic-05.js', 'Fact log (plan/01-sources.md)', 'A kettle of 2,000 W is an everyday comparison.'),
    ('f2', 'Plutonium-238: half-life 87.7 years, 73 percent of the heat after 40 years (rows b4, b5)', '88 years; 73%', 'Computed', 'Chapter 3, topic 5', '0.5 to the power 40 / 87.7.'),
    ('f3', 'Perseverance: 2,000 W of heat, about 110 W of electricity, 45 kg (rows b7, c1)', '110 W; 45 kg', 'Chapter 3, topic 5', 'Fact log (plan/01-sources.md)', ''),
    ('f4', 'Three generators for our satellite: 135 of its 400 kg (row c3)', '135 kg', 'Computed', 'Chapter 3, topic 5', '240 / 110 = 2.2, so three.'),
    ('f5', 'The United States flew one reactor, in 1965 (row c6)', 'SNAP-10A', 'Chapter 3, topic 5', 'Fact log (plan/01-sources.md)', ''),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/topic-05.html, sims/topic-05.js and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace: 119 words a minute (the first version of the chapter: 171), the voice fills 70 percent of the time (was 91).',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

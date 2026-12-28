TITLE = 'פרק 3: מקורות חשמל של לוויינים (Chapter 3 opening video, second version)'
DATE = '2026-12-23'
META_ID = 'opening'
POSTER = 'Sputnik 1 cut open in front of the Earth, 51 of its 84 kg are batteries: "how long did it keep beeping?"'
POSTER_ROW = ('a3', 0.95)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה השנייה מוכנה (2026-12-23), לפי METHOD.md: קצב איטי יותר, שאלות עם זמן לחשוב, וכל הכיתוב במסך בעברית. הקריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך, בלי לשנות את הציור.'
DOES = [
    'Makes the viewer curious and shows the road: a story, one estimate, and the six questions of the chapter (user rule, 2026-12-23: slow enough to follow, with thinking questions).',
    'Two questions with quiet seconds before the answer: how long 51 kg of batteries lasted, and how many times our satellite will fly into the dark in seven years.',
    'Says what the viewer will be able to do at the end, and what is worth remembering from chapter 1.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Our satellite flies from the day into the night; "where does the electricity come from now?".'),
    ('A · Sputnik 1', 'a1 to a4', 'a1', 'Sputnik 1 in front of the Earth, rings of its beeps; 84 kg, 51 of them batteries; the question; 6 quiet seconds. The days run to 21 while the batteries empty; the rings stop.'),
    ('B · Vanguard 1', 'b1 to b4', 'b1', 'Sputnik, Vanguard and a grapefruit to one scale; two transmitters, one on a battery and one on six small groups of solar cells; the years on a line; "a battery runs out, the Sun keeps giving".'),
    ('C · Our satellite', 'c1 to c5', 'c1', 'Our satellite comes out of the dark; the orbit with its shadow to scale, 99 and 35 minutes, seven years; the question; 8 quiet seconds. Almost 15 orbits a day, times 365, times 7: 37,000 nights. Light and dark pass by, the need does not change: the electricity has to keep coming.'),
    ('D · Six questions', 'd1 to d6', 'd1', 'Six cards that open one after the other, each with its small drawing.'),
    ('E · What you will do; what to bring; the light', 'e1 to e3', 'e1', 'Sizing panels and a battery, choosing a source; three ideas from chapter 1; the Sun rises over the satellite: "topic 1".'),
]
SCREEN_NOTE = 'Every word on screen is Hebrew in every narration language (screen "he" in the timeline), so the change to the Hebrew voice is only a recording and a render. Layouts are built from the right; graphs, the Earth, the satellite, circuits and clocks are never mirrored. Units are words (ואט, ואט-שעה), and no lone degree sign or arrow character stands next to Hebrew text. During a thinking row nothing moves but the ring, and the numbers of the case stay on screen.'
FACTS = [
    ('f1', 'Sputnik 1, 4 October 1957: 83.6 kg, 51 of them batteries; silent after three weeks, three months in orbit (rows a1 to a4)', '84; 51 kg; 21 days', 'Chapter 3, opening', 'Fact log (plan/01-sources.md)', 'Rounded in the narration to 84.'),
    ('f2', 'Vanguard 1, March 1958: a ball of 16.5 cm, two transmitters; the one on a battery fell silent the same year, the one on six groups of solar cells worked until May 1964 (rows b1 to b3)', '6 years', 'Chapter 3, opening', 'Fact log (plan/01-sources.md)', ''),
    ('f3', 'One orbit at 700 km takes 98.6 minutes, up to 35 of them in the shadow (row c2)', '99; 35 min', 'sims/topic-01.js', 'Computed: a cylinder shadow at 700 km', 'Rounded in the narration to 99.'),
    ('f4', '14.6 orbits a day for seven years, about 37,000 shadows (row c4)', '37,000', 'Computed', 'Chapter 3, topic 4', '14.6 × 365 × 7 = 37,300.'),
]
CHECKS = [
    'Every number was checked against the chapter itself on 2026-12-23 (content/opening.html and the fact log plan/01-sources.md).',
    'check_frames.js: every second frame drawn, none empty, no repeated still; check_fit.js: every word fits its card.',
    'Stills of every row were looked at, and every recorded word was compared with the script by a local speech-to-text model.',
    'Pace: 121 words a minute (the first version of the chapter: 171), the voice fills 68 percent of the time (was 91).',
]
TAKES = 'One take per section; the English takes were recorded at rate -12% and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

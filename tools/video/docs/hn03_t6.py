TITLE = 'סיכום נושא 6: מערכת אחת, מקור אחד (Chapter 3, topic 6 summary video)'
DATE = '2026-12-23'
META_ID = 't6'
POSTER = 'the map of power against time far from the Sun, with the four sources'
POSTER_ROW = ('d2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Sums up the whole topic at the top of its page: whoever knows the material can watch it and go straight to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).',
    'It joins the parts into one system: where the surplus goes, which voltage, and what happens when something breaks.',
    'It answers the question of the chapter, which source, with three questions, and closes with the power system of our satellite and the electric thruster of chapter 2.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'The satellite; "who runs the power, and what if something breaks?".'),
    ('A · The surplus', 'a1 to a6', 'a1', 'Day one: the battery is full after 44 of 63 minutes; a full battery is damaged; a shunt regulator against peak power tracking; ours takes the simple one.'),
    ('B · The voltage', 'b1 to b5', 'b1', 'The power bus with sources and devices; the same power as a large or a small current; 1,000 W through one wire, 64 and 5 W lost; 28, 50 and 100 V; ours loses 2 percent.'),
    ('C · When something breaks', 'c1 to c4', 'c1', 'No single failure ends the mission; a short in the camera and a current limiter; everything in pairs; safe mode in three steps.'),
    ('D · Which source?', 'd1, d2', 'd1', 'How much power, for how long, how far from the Sun; the map of power against time near the Sun and far from it.'),
    ('E · Our satellite', 'e1 to e3', 'e1', '240 W, 2 m², 800 Wh, 28 V; the electric thruster would need 3.7 m²; every decision is tied to the others.'),
    ('Three things to remember; the closing card', 'f1 to g1', 'f1', 'Three cards that open one after the other. Then the quiz, and the change request of the customer in the chapter summary.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'Day one: the battery is full after 44 of 63 minutes (row a1)', '44; 19', 'sims/topic-06.js', 'Chapter 3, topic 6', ''),
    ('f2', 'Peak power tracking costs about 5 percent (row a5)', '5%', 'Chapter 3, topic 6', 'Fact log s-smad', ''),
    ('f3', '1,000 W: 36 A and 64 W lost at 28 V, 10 A and 5 W at 100 V (row b3)', '64; 5', 'Computed: (1000/28)² × 0.05 = 64; 10² × 0.05 = 5', 'sims/topic-06.js', 'One example cable of 0.05 ohm.'),
    ('f4', 'Our satellite: 525 W at 28 V, 10.5 W lost (row b5)', '2%', 'Computed', 'Chapter 3, topic 6', ''),
    ('f5', 'A current limiter cuts off within thousandths of a second (row c2)', 'milliseconds', 'Chapter 3, topic 6', 'Fact log (plan/01-sources.md)', ''),
    ('f6', 'A 400 W Hall thruster needs 3.7 m² (row e3)', '3.7 m²', 'Chapter 3, topic 6', 'Chapter 2 (the rejected thruster)', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

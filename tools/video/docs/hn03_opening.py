TITLE = 'פרק 3: מקורות חשמל של לוויינים (Chapter 3 opening video)'
DATE = '2026-12-23'
META_ID = 'opening'
POSTER = 'Sputnik 1 with empty batteries beside the Earth, "21 days" and "silent"'
POSTER_ROW = ('a3', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-23): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'Opens the chapter: a story, the question of the chapter, our satellite and the six topics on the way.',
    'It tells the story of two satellites: Sputnik 1, more than half batteries and silent after three weeks, and Vanguard 1, whose solar transmitter worked for six years.',
    'It turns the story into the question of the chapter: power has to arrive all the time, in the shadow, in the seventh year, and when something breaks.',
    'It shows our satellite, 240 W and 37,000 nights, then the six topics and what is worth remembering from chapter 1.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Our satellite over the night side of the Earth; the name of the chapter and "and in the shadow?".'),
    ('A · Sputnik 1', 'a1 to a3', 'a1', 'Sputnik 1 with its four antennas beside the Earth, rings of its beeps; its inside opens on the batteries, 51 of 84 kg; they run empty, "21 days", "silent".'),
    ('B · Vanguard 1', 'b1 to b3', 'b1', 'A grapefruit, Vanguard 1 and Sputnik 1 to one scale. Two transmitters: one on a battery that falls silent, one on six cells. A time axis from 1958 to 1964 with three bars.'),
    ('C · The question; our satellite', 'c1, c2', 'c1', 'Three cards: in the shadow, in the seventh year, when something breaks. Our satellite over the Earth: 700 km, fields.'),
    ('D · Its numbers', 'd1 to d3', 'd1', '240 W as four old bulbs of 60 W; the orbit with its shadow, 99 and 35 minutes; 37,000 nights.'),
    ('E · Six topics', 'e1 to e6', 'e1', 'Six cards that light up one after the other, each with its picture.'),
    ('F · What you will do; what to remember', 'f1 to f3', 'f1', 'Sizing panels and a battery, choosing a source; the period, the geostationary orbit and the inverse square law; then sunrise over the satellite and the name of topic 1.'),
]
SCREEN_NOTE = 'Two versions: every word on screen is written in both languages in the code, L2(en, he). Layouts that follow reading order are mirrored with X(): the title card, lists, cards, equations, the takeaways and the closing card. Graphs, the Earth, the satellite, clocks and circuits are never mirrored; words beside a graph keep its side in both languages (X is not used there). Units are words (watts / ואט), and no lone degree sign, comparison sign or arrow character stands next to Hebrew text.'
FACTS = [
    ('f1', 'Sputnik 1: 4 October 1957, 83.6 kg, 51 kg of them batteries, silent after three weeks (rows a1 to a3)', '84 kg; 51 kg; 21 days', 'Chapter 3, opening', 'Fact log s-vanguard (NASA NSSDCA)', 'It stayed in orbit for three months in all.'),
    ('f2', 'Vanguard 1: March 1958, six solar cells, a battery transmitter and a solar one that worked until May 1964 (rows b1 to b3)', '6 cells; 1964', 'Chapter 3, opening', 'Fact log s-vanguard (NASA NSSDCA, NRL)', ''),
    ('f3', 'Our satellite: 700 km, 7 years, 240 W, 98.6 minutes an orbit, up to 35 minutes of shadow (rows c2 to d2)', '240 W; 99 min; 35 min', 'Chapter 3, opening and topic 1', 'Chapters 1 and 2 (the same satellite)', ''),
    ('f4', 'About 37,000 shadows in 7 years (row d3)', '37,000', 'Computed: 7 years / 98.6 minutes = 37,300', 'Chapter 3, topic 4', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-23 (content/*.html, sims/*.js and the fact log plan/01-sources.md).',
    'check_frames.js: every frame of the English version drawn, none empty, no repeated still; check_fit.js: every word fits its card in both languages.',
    'Stills of every row were looked at in both languages, and every recorded word was compared with the script by a local speech-to-text model.',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

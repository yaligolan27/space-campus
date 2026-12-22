TITLE = 'סרטון פתיחה: מה השעה, איפה אני ולאן אני מסתכל? (Chapter 6 opening video)'
DATE = '2026-12-22'
META_ID = 'opening'
POSTER = 'the command card "10:30:00 · tilt the camera 20° right · shoot" over the satellite above the limb, with the three question cards under it: "By which clock?", "Right of what?", "How do you turn in a vacuum?"'
POSTER_ROW = ('b5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    'It opens the chapter with the command the whole chapter is built around: a ground station tells an imaging satellite at 500 km "at 10:30:00 tilt the camera 20 degrees right and shoot", and the satellite has to carry it out alone.',
    'It finds the three questions hidden in the command: by which clock (one second of clock error is 7 km on the ground), right relative to what (in space there is no floor, no north and no horizon), and how to turn in a vacuum with nothing to push against.',
    'It lays out the five topics as answers to those questions (clocks; the Earth\'s rotation and a fixed direction; four sets of axes; attitude; the Sun angles), the skills the viewer will have, and what the chapter rests on from chapters 1 to 4.',
    'It promises the product of the chapter, a command file for the same command (when exactly, in which axes, which rotation), and hands over to topic 1 with "What time is it?".',
]
SCENES = [
    ('Title and the command', 'S0, s1, a1, a2', 's1', 'The Earth\'s limb and the kicker "Chapter 6 · Time, frames and attitude". A ground station dish sends a command card to an imaging satellite: "10:30:00 · tilt the camera 20° right · shoot". The satellite at 500 km, a speed chip of almost 8 km/s, an empty cabin glyph ("nobody on board"). The command card splits to show three question marks.'),
    ('B · Three hidden questions', 'T1, b1 to b5', 'b2', 'Question 1: a clock face with "10:30:00" and a question mark; a one-second slip moves the camera footprint 7 km along the ground track and the target leaves the frame. Question 2: the satellite in black space with "right?" and struck-through floor, north arrow and horizon. Question 3: the satellite with no surface to push on, a hand glyph pushing at nothing.'),
    ('C · The map of the chapter', 'T2, c1 to c7', 'c2', 'The satellite as a dot on an orbit grows into a body with a camera and panels. Three glyphs: a clock, a set of axes, an attitude arrow. Five topic cards light in reading order, each with its question and a small picture: three clocks, the Earth with the four-minute arc, the four frames, the satellite turning, the Sun with its three angles.'),
    ('D · What you will be able to do; into topic 1', 'T3, d1 to d6, END', 'd5', 'Skill chips: a time converted between clocks and one MJD number; axes chosen for a job and the three angles roll, pitch, yaw; the Sun angles with power and light icons. A strip of what the chapter rests on (speed and period, the orbit plane, the ground track and the eclipse, the sun-synchronous orbit). The command card again, now with an empty command file under it: "When? · In which axes? · Which rotation?". Then the first question alone: "What time is it?".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); the names UT1, TAI, UTC, GPS, MJD, JD, ECI, ECEF, LVLH and the symbols of the formulas (β, α, γ, θ, φ, δ, X, Y, Z, L, I, ω, P) stay in Latin or Greek letters in both, as in the chapter; outside a formula a unit is a word ('km' / 'ק״מ', 's' / 'שניות'). Layouts that follow reading order are mirrored with X(): the title card, the command card, the question cards, chips and readouts, the five topic cards, the skill chips and the next-topic card. Diagrams are never mirrored: the Earth and its orbit (north up, the satellite flying left to right along the limb), the ground track, the clock face. No lone degree sign, comparison sign or arrow character is set next to Hebrew text: '20°' sits only inside a number chip written per language, and arrows are drawn."
FACTS = [
    ('f1', 'The command: at 10:30:00 tilt the camera 20 degrees right and shoot (rows s1, b1, d5)', 'statement', 'Chapter 6, opening (content/opening.html); the chapter summary returns to it', 'Fact log f65', 'The meta outline says "photograph this harbour, at this moment"; the video follows the chapter page, which uses this exact command.'),
    ('f2', 'The satellite flies at 500 km at almost 8 km/s with nobody on board (row a1)', '7.62 km/s', 'Computed: sqrt(398,600.4418 / 6,871) = 7.617 km/s', 'Chapter 6, opening; constants of the course (R = 6,371 km)', '"Almost eight" is said; 7.6 km/s may be shown.'),
    ('f3', 'A clock one second off moves the picture 7 km (row b2)', '7 km', 'Computed: ground-track speed at 500 km = 7.617 x 6,371 / 6,871 = 7.06 km/s', 'Chapter 6, opening and topic 1; fact log f60', ''),
    ('f4', 'In space there is no floor, no north and no horizon; "right" needs an agreed reference (rows b3, b4)', 'statement', 'Chapter 6, opening', '', ''),
    ('f5', 'Turning in a vacuum with nothing to push against (row b5)', 'statement', 'Chapter 6, opening; answered in topic 4 (reaction wheels)', '', ''),
    ('f6', 'The five topics and their questions (rows c3 to c7)', 'statement', 'Chapter 6, opening (the chapter map) and plan/02-design.md (topics and subtopics)', '', 'The questions are the ones each topic video repeats in its row s1.'),
    ('f7', 'The skills: convert between clocks and write a moment as one number; choose axes and describe attitude with roll, pitch and yaw; read the three Sun angles (rows d1 to d3)', 'statement', 'Chapter 6, opening (the learning goals) and data/00-meta.json', '', ''),
    ('f8', 'What the chapter rests on: speed and period, the orbit plane, the ground track and the eclipse, the sun-synchronous orbit (row d4)', 'statement', 'Chapter 6, opening (prerequisites: chapters 1 to 4)', '', ''),
    ('f9', 'The product: a command file for the same command (row d5)', 'statement', 'Chapter 6, summary (content/summary.html, "התוצר שלך: תיק פקודה")', 'Fact log f65', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 3:01, Hebrew 2:28 by word count); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '3 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

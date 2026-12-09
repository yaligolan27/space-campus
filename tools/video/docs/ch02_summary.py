TITLE = 'סיכום הפרק: מהמספרים אל המסלול (Chapter 2, chapter summary video)'
DATE = '2026-12-09'
META_ID = 'summary'
POSTER = 'the finished orbit around the Earth under the line of six coloured numbers, with the words "Six groups of digits, and a whole orbit"'
POSTER_ROW = ('d4', 0.9)
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'It closes chapter 2 with the whole chain in one pass: it goes back to the line of six numbers that opened the chapter and reads it with the four questions of the chapter summary (size and shape, the plane, where the ellipse points, where the satellite is), building the orbit of NOAA 14 on screen one number at a time.',
    'It then says what the line does not hold: it is true for one moment and a propagator moves it forward with a growing error; the whole chapter rests on an ideal model; and the elements do not say directly above which place the satellite passes. It hands the learner the capstone task and ends on the question of chapter 3: when does the satellite pass over me, and for how long?',
    'Every number is read from the line or computed from it with the course constants (R = 6,371 km, μ = 398,600.4418 km³/s²). The fact log below has the sources.',
]
SCENES = [
    ('Title and the question', 'S0, s1, a1 to a3', 's1',
     'Kicker "Chapter 2 · Summary" and the title "From the numbers to the orbit". The line 99.0090 272.6745 0008546 223.1686 136.8816 14.11711747 across the top of the screen, all grey, with the guiding question under it. Four question chips appear in a column: "size and shape?", "which plane?", "where does the ellipse point?", "where is the satellite?". An empty stage below the line: a small Earth and nothing else.'),
    ('B · First question: size and shape', 'T1, b1 to b5', 'b1',
     'An ellipse with the Earth at a focus (generic, exaggerated). The last number of the line, 14.11711747, turns blue and drops into a day bar cut into 14.12 laps: "102 min". A third-law card gives a = 7,232 km, and the orbit is drawn to scale around the Earth. The third number, 0008546, turns blue too and becomes 0.0008546: the centre of the orbit and the Earth\'s centre are shown under a magnifier, 6 km apart on a 7,232 km axis; to the eye, a circle. A small inset of an elongated orbit with a fast and a slow satellite recalls the second law.'),
    ('C · Second question: the plane', 'T2, c1 to c3', 'c1',
     'The scene turns to 3D: the Earth, its blue equatorial disc and the orbit ring. 99.0090 turns green and the ring tilts by a green arc of 99° until it is almost over the poles, moving against the Earth\'s rotation ("nearly polar, retrograde"). 272.6745 turns orange: the fixed vernal equinox arrow, and an orange arc eastward in the equatorial plane, 272.7°, to the ascending node. Two short tags: i "how much", Ω "which way". Then the Earth turns inside the still ring, with a few stars fixed behind.'),
    ('D · Third and fourth questions', 'T3, d1 to d5', 'd1',
     '223.1686 turns pink: a pink arc in the orbital plane from the ascending node, 223.2° in the direction of motion, to the perigee mark (the orbit is so round that the mark is only a tick on the ring). 136.8816 turns purple: a period bar filled to 38%, and the gold satellite set on the ring 136.9° after the perigee. The two arcs add up to a full turn: the satellite sits almost exactly on the ascending node, with a small arrow north. A time stamp "epoch: 16 Nov 1997" locks beside the satellite, the only chip that is not constant. Then the whole picture rests: the line on top with its six coloured groups, the orbit below (the poster). A small pair r, v appears beside the satellite: "state vector, the same information".'),
    ('E · One moment only', 'T4, e1 to e4', 'e1',
     'The line slides into its place as the second line of a TLE card. A box "propagator" moves the gold satellite forward along the ring, while a pink prediction ring slowly separates from it along the orbit and a small calendar counts days; the card gets a stamp "expiry date". Then the ideal model as four crossed-out icons beside a perfect ball: a flattened Earth, an atmosphere, the Sun, the Moon. Five chips with locks unlock and start to drift very slowly: "chapter 5".'),
    ('F · Your turn, and the next chapter', 'T5, f1 to f4, END', 'f1',
     'The capstone card: another line of digits and an empty "identity card" with six blank rows. Then the 3D scene again: the ring fixed, the Earth turning under it, and a gold point under the satellite sliding over the ground with a question mark. A small person on the ground looks up; the closing question on a card: "When does the satellite pass over me, and for how long?" and "Next chapter: the orbit relative to the ground".'),
]
SCREEN_NOTE = 'Hebrew only: every word on screen is in Hebrew, except the digits of the line, the letters of the elements, TLE and the name NOAA 14. Layouts that follow reading order are mirrored (the four question chips in a column on the right, readouts and cards on the left of the picture, the capstone card right-aligned). The line of digits, the 3D scene and the orbit are not mirrored: the digits run left to right, north is up and Ω is drawn eastward.'
FACTS = [
    ('f1', 'The line that opened the chapter (rows s1, a1)', '99.0090 272.6745 0008546 223.1686 136.8816 14.11711747: line 2 of the TLE of NOAA 14', 'CelesTrak, "NORAD Two-Line Element Set Format" (the example of the documentation)', 'Chapter 2, opening and summary; chapter fact log f38', ''),
    ('f2', 'Four questions, each answered with one number or two (rows a2, a2b)', 'size and shape; the plane; where the ellipse points; where the satellite is', 'Chapter 2, summary', '', ''),
    ('f3', 'The size hides in the last number: 14.12 laps a day, one lap in 102 minutes, and by the third law a = 7,232 km (rows b2, b3)', 'n = 14.11711747; T = 1,440 / n = 102.00 min; a = 7,231.7 km', 'Computed: a = (μ (T/2π)²)^(1/3)', 'Chapter 2, summary and topic 5; chapter fact log f42', ''),
    ('f4', 'Eccentricity below a thousandth; the focus is only about 6 km from the centre (row b4)', 'e = 0.0008546; c = e a = 0.0008546 x 7,231.7 = 6.2 km', 'Computed from the line', 'Chapter 2, summary ("מסלול כמעט מעגלי, עם אקסצנטריות של 0.0008546")', 'The 6 km is computed, not in the chapter text; the elements of a TLE are mean elements.'),
    ('f5', 'Inclination 99°: a nearly polar, retrograde orbit (row c1)', '99.0090°', 'Read from the line', 'Chapter 2, summary ("מישור כמעט קוטבי ורטרוגרדי")', ''),
    ('f6', 'The ascending node is 272.7° east of the vernal equinox (row c2)', '272.6745°', 'Read from the line', 'Chapter 2, summary', ''),
    ('f7', 'The plane is fixed against the stars and the Earth turns inside it (row c3)', 'True in the ideal model of the chapter', 'Chapter 2, summary and topic 3', '', ''),
    ('f8', 'Argument of perigee: 223.2° after the ascending node (row d1)', '223.1686°', 'Read from the line', 'Chapter 2, summary', ''),
    ('f9', 'Mean anomaly 136.9°: 38% of the period has passed since perigee (row d2)', '136.8816 / 360 = 0.380', 'Computed from the line', 'Chapter 2, summary', ''),
    ('f10', '223 plus 137 is 360 degrees: at the epoch the satellite was almost exactly at the ascending node, heading north (row d2b)', 'ω + M = 360.05°; with e this small the true anomaly is M + 0.07°, so ω + ν = 360.12°', 'Computed from the line', 'Chapter fact log f65 (computed, not in the chapter text)', 'A choice for the user: this remark is not in the chapter text.'),
    ('f11', 'The anomaly is the only number that changes during the lap, so it has a value only together with the epoch (row d3)', 'epoch of the line: 16 November 1997, 21:49:37 UTC (on screen, the date only)', 'Chapter 2, summary', 'Chapter fact log f40', ''),
    ('f12', 'The same information can be written as position and velocity, a state vector (row d5)', '', 'Chapter 2, topic 4', '', ''),
    ('f13', 'The line is part of a TLE and true for one moment; a propagator moves it forward, the error grows, mostly along the orbit, and every TLE has an expiry date (rows e1, e2)', '', 'Chapter 2, topic 5 and summary', 'Chapter fact log f49, f51', ''),
    ('f14', 'The chapter rests on an ideal model: a perfectly spherical Earth with no atmosphere, no Sun and no Moon; in it five elements are constant for ever, in reality they drift slowly: chapter 5 (rows e3, e4)', '', 'Chapter 2, summary', '', ''),
    ('f15', 'The capstone: a line of another satellite and an identity card for its orbit (row f1)', 'the invented line 2 90001 63.4000 120.0000 7400000 270.0000 180.0000 2.00600000', 'Chapter 2, summary (the capstone task)', 'Chapter fact log f67', 'On screen the line may be shown; its answer is not.'),
    ('f16', 'The elements do not say directly above which place the satellite passes, and when; the question of the next chapter (rows f2 to f4)', '', 'Chapter 2, summary ("זו השאלה של פרק 3")', 'The brief of the chapter 3 videos (the bridge question)', ''),
]
CHECKS = [
    'Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript\'s own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).',
    'Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.',
    'For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).',
]
TAKES = '6 English takes, one request each.'
COST = 'No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.'
TITLE = 'סיכום נושא 2: חוקי קפלר (Chapter 2, topic 2 summary video)'
DATE = '2026-12-09'
META_ID = 't2'
POSTER = 'the Molniya ellipse cut into twelve slices of equal time and equal area, short and wide near perigee, long and narrow near apogee'
POSTER_ROW = ('b2', 0.97)
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'It sums up topic 2 of chapter 2 after the learner has read it: where the satellite is fast, where it is slow and how long a lap takes. It follows the topic in order: where the three laws come from; the second law as twelve slices of equal time and equal area; the Molniya orbit in numbers; the third law, and two satellites with the same semi-major axis that return at the same moment.',
    'It ends on the three takeaways of the topic and on the step of topic 3: so far the orbit was drawn on a page, and the page lies in space.',
    'Every number is the topic\'s own example or computed from the course constants (R = 6,371 km, μ = 398,600.4418 km³/s²). The fact log below has the sources.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 2 · Topic 2 · Summary", the title "Kepler\'s laws: the motion along the orbit" and the question "Where is the satellite fast, where is it slow, and how long does a lap take?"'),
    ('A · Three laws', 'a1 to a4', 'a1',
     'The bare ellipse of topic 1 (a line), then a gold satellite starts to move on it. A timeline with three marks: "Kepler · 1609 · laws 1, 2", "1619 · law 3" (small Sun and planets above them) and "Newton · 1687 · gravity" with an arrow from gravity to the three laws and from there to a satellite around the Earth. The first law as a card already ticked: the ellipse with the Earth at a focus.'),
    ('B · The second law: equal areas', 'T1, b1 to b5', 'b1',
     'The Molniya ellipse to scale, the Earth at the focus. A clock face with twelve ticks; at each tick a line is drawn from the Earth to the satellite, cutting the ellipse into twelve slices, filled in two alternating tints. Near perigee the slices are short and wide, near apogee long and narrow; an "=" sign and the same area number on two of them. The card "equal areas in equal times". One short slice and one long slice are lifted out side by side: short line, long arc; long line, short arc. An orange velocity arrow on the satellite is long at perigee (pink label) and short at apogee (purple label); an inset circle with twelve identical slices.'),
    ('C · The Molniya orbit in numbers', 'T2, c1 to c4', 'c1',
     'The same ellipse with a speed readout that follows the satellite: 10.05 km/s at perigee, then a clock runs six hours and the readout is 1.49 km/s at apogee. Two bars: speeds 10.05 and 1.49 ("÷ 6.7"), distances from the centre 6,871 and 46,251 km ("× 6.7"). The satellite whips past the Earth while a minutes counter runs, then crawls around the apogee while an hours counter runs. A dashed ring at 20,000 km above the ground; the part of the orbit above it glows, with a 12-hour bar of which almost 9 are filled.'),
    ('D · The third law: the period', 'T3, d1 to d6', 'd1',
     'The card T² ∝ a³ and two nested circular orbits, one four times larger, with stopwatches "1" and "8". A row of three to-scale-by-number cards: the space station, 93 min; GPS, almost four times larger, almost 12 hours; the Moon, about 27 days. Then the race: a circle and an elongated ellipse with the same semi-major axis (a double arrow of the same length under each), two satellites start together on the same ray from the Earth (the perigee direction), each on its own orbit; the one on the ellipse leads near perigee and falls behind near apogee, and both cross the start line on the same frame of a shared stopwatch. Chips: "a only" ticked, "eccentricity" and "mass" crossed.'),
    ('E · Three takeaways, next topic', 'T4, e1 to e5, END', 'e1',
     '"Three things to take away": the second law, fast at perigee and slow at apogee; the third law, T² grows like a³; the period depends on a only. Then the ellipse on a sheet of paper that lifts and tilts in space, and "Next topic: the orbital plane".'),
]
SCREEN_NOTE = 'Hebrew only: every word on screen is in Hebrew, except the letters T, a and the digits. Layouts that follow reading order are mirrored (the timeline runs from right to left, readouts and cards are on the left of the picture, the three period cards are ordered from right to left, the takeaways are right-aligned). The orbits are not mirrored: perigee is at the right of the Earth and the motion is counter-clockwise, as in the chapter\'s sims.'
FACTS = [
    ('f1', 'Johannes Kepler found the laws from measurements of the planets: three laws, in 1609 and 1619 (row a2)', '1609 (first and second), 1619 (third)', 'NASA Science, "Orbits and Kepler\'s Laws"', 'Chapter 2, topic 2; chapter fact log f22, f56', ''),
    ('f2', 'In 1687 Newton showed that all three follow from the law of gravity, so they hold for a satellite around the Earth too (row a3)', '1687 (Principia)', 'Bate, Mueller, White, Fundamentals of Astrodynamics, chapter 1', 'Chapter 2, topic 2; chapter fact log f24', ''),
    ('f3', 'Second law: the line from the Earth to the satellite covers equal areas in equal times; twelve equal time spans give twelve slices of the same area (rows b1 to b3)', '', 'Chapter 2, topic 2 (sim t2-areas)', 'Chapter fact log f25 (conservation of angular momentum)', 'The slices on screen are computed with Kepler\'s equation, equal steps of the mean anomaly.'),
    ('f4', 'The satellite is fastest at perigee and slowest at apogee; only in a circle is the speed constant (rows b4, b5)', '', 'Chapter 2, topic 2', '', ''),
    ('f5', 'On the Molniya orbit: 10.05 km/s at perigee and, six hours later at apogee, 1.49 km/s (row c1)', '10.05 and 1.49 km/s; half the period is 5.98 h', 'Computed with vis-viva: v = √(μ(2/r − 1/a)), r_p = 6,871 km, r_a = 46,251 km, a = 26,561 km', 'Chapter 2, topic 2; chapter fact log f19', ''),
    ('f6', '6.7 times less, exactly like the ratio of the two distances from the Earth\'s centre (row c2)', '10.05 / 1.49 = 6.73; 46,251 / 6,871 = 6.73', 'Computed: v_p / v_a = r_a / r_p', 'Chapter fact log f25', ''),
    ('f7', 'Of the 12 hours of a lap it spends almost 9 above 20,000 km (row c4)', '8.84 h of 11.97 h (74%)', 'Computed with Kepler\'s equation', 'Chapter 2, topic 2; chapter fact log f20 (Wikipedia, Molniya orbit: about 8 hours of service around apogee)', ''),
    ('f8', 'Third law: the period squared grows like the semi-major axis cubed; an orbit 4 times larger lasts 8 times longer (row d2)', 'T = 2π√(a³/μ); 4^1.5 = 8', 'Chapter 2, topic 2', 'Chapter fact log f27, f28', ''),
    ('f9', 'The space station: 93 minutes. GPS, in an orbit almost 4 times larger: almost 12 hours. The Moon: about 27 days (row d3)', '92.8 min (a = 6,791 km); 718 min (a = 26,560 km, 3.91 times larger); 27.3 days (27.45 by the third law with the Earth\'s μ alone, a = 384,400 km)', 'Computed from the third law; chapter fact log f13, f15', 'Chapter 2, topic 2 ("הירח בכ-27 ימים"); NASA NSSDC, Moon Fact Sheet', ''),
    ('f10', 'Two satellites with the same semi-major axis, one on a circle and one on an elongated ellipse, return to the start at the same moment (rows d4, d5)', 'same a, same T', 'Chapter 2, topic 2 (sim t2-same-a)', 'Chapter fact log f27', ''),
    ('f11', 'The period depends only on the semi-major axis, not on the eccentricity and not on the satellite\'s mass (row d6)', '', 'Chapter 2, topic 2', 'Chapter fact log f27, f54', ''),
]
CHECKS = [
    'Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript\'s own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).',
    'Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.',
    'For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).',
]
TAKES = '5 English takes, one request each.'
COST = 'No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.'
TITLE = 'סיכום נושא 4: ששת האלמנטים (Chapter 2, topic 4 summary video)'
DATE = '2026-12-09'
META_ID = 't4'
POSTER = 'one orbit in 3D around the Earth with all six elements drawn on it (a, e, i, Ω, ω, ν) and the six chips lit'
POSTER_ROW = ('c2', 0.97)
STATUS = 'מצב: תסריט ותכנון בלבד (2026-12-09). הקריינות עוד לא הוקלטה (המשתמש בוחר קול) והסרטון עוד לא צויר. החמישי מבין שבעה סרטונים שתוכננו לפרק 2, בעברית בלבד.'
DOES = [
    'It sums up topic 4 of chapter 2 after the learner has read it: the last two numbers, and then all six together. It follows the topic in order: the argument of perigee, which turns the ellipse inside its plane; the true anomaly, which says where the satellite is, and the mean anomaly, a clock; the epoch; the six elements on one picture; and the state vector, the same information as position and velocity.',
    'It ends on the three takeaways of the topic and on the step of topic 5: orbits of tens of thousands of objects are published every day in short text files.',
    'Every number is the topic\'s own example or computed from the course constants (R = 6,371 km, μ = 398,600.4418 km³/s²). The fact log below has the sources.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 2 · Topic 4 · Summary", the title "The six orbital elements" and the line "Two last numbers, and then all six together". The six-slot strip shows four slots filled (a, e, i, Ω) and two empty.'),
    ('A · The argument of perigee', 'a1 to a5', 'a1',
     'The tilted sheet of topic 3 in 3D with the ellipse on it. A pin at the focus (the Earth); the ellipse is turned on the sheet around the pin, leaving ghost copies: each is a different orbit in the same plane. The orange ascending node is marked on the sheet, and a pink arc ω is drawn in the orbital plane, in the direction of motion, from the node to the pink perigee. The Molniya orbit: ω = 270° puts the purple apogee at the northernmost point (a "north" arrow). Then both omegas on one picture: the orange arc Ω in the blue equatorial plane ("turns the page") and the pink arc ω in the orbital plane ("turns the drawing on the page"), meeting at the ascending node.'),
    ('B · The anomaly', 'T1, b1 to b6', 'b1',
     'The Molniya ellipse seen face-on, drawn as a rail; a gold satellite appears on it. A gold line from the Earth to the satellite and the gold arc ν from the perigee: 0° at perigee, 180° at apogee. A period bar fills to one quarter while the satellite races to 157°. A dashed purple clock hand M turns at a steady rate around the Earth and completes exactly one turn per lap; the gold line runs ahead of it after perigee and falls behind before the next. They coincide at perigee and at apogee (two flashes). An inset circular orbit: the hand and the satellite stay together. Then the six-slot strip: five slots get a "constant" lock, the sixth a running readout and a time stamp labelled "epoch".'),
    ('C · All six together', 'T2, c1 to c3', 'c1',
     'One orbit in 3D around the Earth, built by lighting one group at a time: the ellipse with a (blue) and the focus offset (orange) for the size and shape; the green arc i and the orange arc Ω for the plane; the pink arc ω for the direction of the ellipse in the plane; the gold arc ν and the satellite. The six chips of the strip light as each is named (the poster). Then two orbits side by side with their six chips: a GPS orbit (a circle at 55°) and a Molniya orbit: the a chips and the period (about half a day) match, all the other chips differ.'),
    ('D · The state vector', 'T3, d1 to d4', 'd1',
     'A satellite at one point with its position arrow r from the Earth\'s centre (three numbers) and its orange velocity arrow v (three numbers): "state vector". The same point, r = 8,000 km, with four different velocity arrows and the four paths they give: 7.06 km/s a circle, 8.5 an ellipse, 6 a path that meets the ground, 10 an open path. Then a two-way arrow between the six chips and the pair r, v: "the same information".'),
    ('E · Three takeaways, next topic', 'T4, e1 to e5, END', 'e1',
     '"Three things to take away": ω turns the ellipse in the plane and the anomaly says where the satellite is; five elements are constant and one changes, so the epoch always comes with them; six elements or a state vector, six numbers either way. Then a wall of short text lines scrolling, one of them picked out, and "Next topic: TLE and propagators".'),
]
SCREEN_NOTE = 'Hebrew only: every word on screen is in Hebrew, except the letters a, e, i, Ω, ω, ν, M, r, v, the word epoch beside its Hebrew name, GPS and the digits. Layouts that follow reading order are mirrored (readouts on the left of the picture, the six-slot strip filled from right to left, the two orbits of scene C ordered from right to left, the takeaways right-aligned). The 3D scene and the face-on ellipse are not mirrored: angles grow counter-clockwise in the direction of motion, as in the chapter\'s sims.'
FACTS = [
    ('f1', 'The argument of perigee, small omega, is the angle in the orbital plane, in the direction of motion, from the ascending node to the perigee (row a3)', '0° to 360°', 'Chapter 2, topic 4', 'Bate, Mueller, White, chapter 2; chapter fact log f31', ''),
    ('f2', 'On a Molniya orbit it is 270°, which puts the apogee at the northernmost point of the orbit (row a4)', '270°', 'Chapter 2, topic 4', 'Wikipedia, Molniya orbit; chapter fact log f17', ''),
    ('f3', 'Ω is measured in the equatorial plane and turns the page; ω is measured in the orbital plane and turns the drawing on the page (row a5)', '', 'Chapter 2, topic 4', '', ''),
    ('f4', 'The true anomaly is the angle from the perigee to the satellite: 0° at perigee, 180° at apogee (row b2)', '', 'Chapter 2, topic 4', 'Chapter fact log f32', ''),
    ('f5', 'On the Molniya orbit, a quarter of the period after perigee the satellite is already at 157° (row b3)', '157.2° for e = 0.74', 'Computed with Kepler\'s equation: M = 90°, e = 0.74', 'Chapter 2, topic 4; chapter fact log f33', ''),
    ('f6', 'The mean anomaly is a clock hand that turns at a steady rate and completes one turn per lap; it meets the true anomaly only at perigee and apogee, and in a circular orbit they are always together (rows b4, b5)', 'M = 360° · t / T', 'Chapter 2, topic 4', 'Chapter fact log f32', ''),
    ('f7', 'Five numbers are constant and the sixth changes all the time, so it is true for one moment only: the reference time, the epoch (row b6)', '', 'Chapter 2, topic 4', '', 'Constant in the ideal model of the chapter; the chapter summary video says so.'),
    ('f8', 'The six: semi-major axis and eccentricity (size and shape), inclination and Ω (the plane), argument of perigee (the direction of the ellipse in the plane), anomaly (the place of the satellite) (rows c1, c2)', 'a, e, i, Ω, ω, ν', 'Chapter 2, topic 4', 'Vallado, Fundamentals of Astrodynamics and Applications, chapter 2', ''),
    ('f9', 'A GPS satellite and a Molniya satellite have almost the same semi-major axis and so almost the same period, about half a day; all the other numbers differ (row c3)', 'GPS: a = 26,560 km, 718 min, e ≈ 0, i = 55°. Molniya: a ≈ 26,560 km, 718 min, e = 0.74, i = 63.4°, ω = 270°', 'Chapter 2, topic 4; chapter fact log f15, f17', 'GPS.gov, Space Segment; Wikipedia, Molniya orbit', ''),
    ('f10', 'The state vector: three numbers for where the satellite is and three for where it is going and how fast (row d2)', 'r and v', 'Chapter 2, topic 4', 'Bate, Mueller, White, chapter 2', ''),
    ('f11', 'The position alone is not enough: from the same point different velocities give different orbits; on screen, from r = 8,000 km: 7.06 km/s a circle, 8.5 an ellipse, 6 a path that meets the ground, 10 an open path (row d3)', 'circular speed 7.06 km/s and escape speed 9.98 km/s at 8,000 km; 8.5 km/s: a = 14,547 km, e = 0.45; 6 km/s: perigee below the ground', 'Computed with vis-viva', 'Chapter 2, topic 4 (sim t4-state); chapter fact log f52, f62', 'The numbers are on screen only.'),
]
CHECKS = []
TAKES = ''
COST = ''

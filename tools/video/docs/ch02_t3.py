TITLE = 'סיכום נושא 3: מישור המסלול (Chapter 2, topic 3 summary video)'
DATE = '2026-12-09'
META_ID = 't3'
POSTER = 'the Earth with its equatorial plane, a tilted orbit, the line of nodes, the vernal equinox arrow and the arc of Ω up to the ascending node'
POSTER_ROW = ('d3', 0.97)
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'It sums up topic 3 of chapter 2 after the learner has read it: on which page the ellipse is drawn, and where that page faces. It follows the topic in order: the orbital plane passes through the Earth\'s centre and keeps its direction while the Earth turns inside it; the inclination, prograde, polar and retrograde; one inclination fits many planes, so the line of nodes and the ascending node; and the angle Ω, measured from the vernal equinox and not from Greenwich.',
    'It ends on the three takeaways of the topic and on the count: four numbers so far, two to go.',
    'Every number is the topic\'s own example. The fact log below has the sources.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 2 · Topic 3 · Summary", the title "The orbital plane in space" and the question "On which page is the ellipse drawn, and where does the page face?"'),
    ('A · The page and the table', 'a1 to a5', 'a1',
     'A table top seen in 3D with a sheet of paper on it and an ellipse drawn on the sheet; one edge of the sheet lifts and the sheet tilts, the ellipse unchanged. The table becomes the equatorial plane of a 3D Earth and the sheet the orbital plane (labelled). A pull arrow from the satellite to the Earth\'s centre lies inside the plane; a sideways arrow is crossed out; the plane is shown cutting through the centre. Then the Earth rotates (meridians and one marked meridian move) while the ring of the orbit stays still: "a ball inside a hoop". Two empty chips: "how much?" and "which way?".'),
    ('B · The inclination', 'T1, b1 to b5', 'b1',
     'The equatorial plane (blue disc) and the orbital plane (ring), with a green arc between them labelled i. The ring tilts through four stops with a readout: 51.6° "prograde, with the Earth\'s rotation" (the space station), 90° "polar" (over both poles), 98.6° "retrograde, against the rotation" (Sentinel-2); a small curved arrow shows the Earth\'s rotation and an arrow on the ring the motion. A half-circle scale from 0° to 180° with the three zones; then two rings at 80° and 100° side by side: the same tilt, opposite arrows.'),
    ('C · The line of nodes', 'T2, c1 to c4', 'c1',
     'One ring at a fixed inclination is swung around the Earth\'s axis like a revolving door: ghost copies stay behind, the green arc i does not change. The orange line where the ring cuts the equatorial disc: "line of nodes". The satellite crosses the disc from below to above at one end: an orange dot "ascending node" with a small up arrow (south to north); the other end is dimmed. Then six rings of GPS, all at 55°, seen from above the north pole with their ascending nodes 60° apart on the equator.'),
    ('D · Ω: measured from the stars', 'T3, d1 to d4', 'd1',
     'View from above the north pole and slightly tilted. The Earth turns, and a pink Greenwich line turns with it (15° per hour on a clock); the orbit ring and its ascending node do not move, so the pink angle from Greenwich to the node keeps changing (a readout that runs). A fixed orange arrow in the equatorial plane points to a mark among the stars: "vernal equinox". From it an orange arc is drawn eastward, in the equatorial plane, to the ascending node: Ω, with the tag RAAN. Last, both angles on one picture: the green arc i ("how much") and the orange arc Ω ("which way").'),
    ('E · Three takeaways, next topic', 'T4, e1 to e5, END', 'e1',
     '"Three things to take away": the plane passes through the Earth\'s centre and keeps its direction among the stars; the inclination is the angle to the equator, prograde up to 90° and retrograde above; Ω is the direction of the ascending node, measured from the vernal equinox. Then the six-slot strip with four slots filled (a, e, i, Ω) and two empty, and "Next topic: the six orbital elements".'),
]
SCREEN_NOTE = 'Hebrew only: every word on screen is in Hebrew, except the letters i, Ω, the tag RAAN, GPS and the digits. Layouts that follow reading order are mirrored (readouts and chips on the left of the 3D picture, the takeaways right-aligned, the six-slot strip filled from right to left). The 3D scene is not mirrored: north is up, the Earth turns eastward (counter-clockwise seen from above the north pole), and Ω is drawn eastward, as in the chapter\'s sims.'
FACTS = [
    ('f1', 'Gravity pulls the satellite toward the Earth\'s centre, inside the plane, and nothing pushes it sideways, so the orbital plane always passes through the Earth\'s centre (row a3)', '', 'Chapter 2, topic 3', 'Sellers, Understanding Space, chapter 5', ''),
    ('f2', 'The plane keeps its direction in space and the Earth turns inside it, like a ball inside a hoop (row a4)', 'True in the ideal model of the chapter (a spherical Earth)', 'Chapter 2, topic 3 (sim t3-inertial)', 'Chapter fact log f36: on the real Earth the station\'s plane drifts about 5° a day; chapter 5', 'The video does not mention the drift; the chapter summary video names the ideal model.'),
    ('f3', 'The inclination is the angle between the orbital plane and the equatorial plane; 0° to 90° prograde, 90° polar, above 90° retrograde, up to 180° (rows b1 to b5)', '0° to 180°', 'Chapter 2, topic 3', 'Chapter fact log f29', ''),
    ('f4', 'The space station: 51.6° (row b2)', '51.6°', 'NASA, International Space Station Frequently Asked Questions', 'Chapter fact log f12', ''),
    ('f5', 'Sentinel-2: 98.6° (row b4)', '98.62°', 'Copernicus SentiWiki (ESA), S2 Mission', 'Chapter fact log f14', ''),
    ('f6', 'Orbits at 80° and at 100° are tilted by the same amount and go in opposite directions (row b5)', '180° − 100° = 80°', 'Chapter 2, topic 3', 'Chapter fact log f34', ''),
    ('f7', 'The inclination alone does not fix the plane: turning it about the Earth\'s axis, like a revolving door, keeps the angle (row c1)', '', 'Chapter 2, topic 3 (sim t3-raan)', '', ''),
    ('f8', 'The orbital plane cuts the equatorial plane along the line of nodes; where the satellite crosses the equator from south to north is the ascending node (rows c2, c3)', '', 'Chapter 2, topic 3', 'Chapter fact log f30', ''),
    ('f9', 'GPS has six planes, all inclined 55°, with ascending nodes 60° apart (row c4)', '6 planes; 55°; 60°', 'GPS.gov, Space Segment', 'ESA Navipedia, GPS Space Segment; chapter fact log f15', ''),
    ('f10', 'The Earth turns about 15° an hour, so an angle measured from Greenwich changes all the time while the plane stays (row d1)', '360° in 23 h 56 min 4 s: 15.04° per hour', 'Computed from the sidereal day', 'Chapter 2, topic 3 (sim t3-inertial); chapter fact log f35', ''),
    ('f11', 'A fixed direction among the stars is used instead, called the vernal equinox (row d2)', '', 'Chapter 2, topic 3 (its definition is left to chapter 6)', '', 'The video says no more about it than the chapter does.'),
    ('f12', 'Ω, in short RAAN, is measured in the equatorial plane, eastward, from the vernal equinox to the ascending node (row d3)', '0° to 360°', 'Chapter 2, topic 3', 'Bate, Mueller, White, chapter 2; chapter fact log f30', 'Spoken as "אומגה גדולה" and "ראן".'),
]
CHECKS = [
    'Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript\'s own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).',
    'Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.',
    'For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).',
]
TAKES = '5 English takes, one request each.'
COST = 'No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.'
TITLE = 'סיכום נושא 1: האליפסה (Chapter 2, topic 1 summary video)'
DATE = '2026-12-09'
META_ID = 't1'
POSTER = 'the ellipse with its two foci, the Earth at one of them, the semi-major axis a, the distance c and the card e = c/a'
POSTER_ROW = ('c2', 0.97)
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'It sums up topic 1 of chapter 2 after the learner has read it: what happens to an orbit when the speed is not exactly the circular speed. It follows the topic in order: one push stretches the circle and the orbit stays closed; the ellipse, its foci and Kepler\'s first law; the semi-major axis and the eccentricity; perigee and apogee.',
    'It ends on the three takeaways of the topic and on the question of topic 2: the ellipse is only a line, so where does the satellite move fast on it, and where slowly?',
    'Every number is the topic\'s own example or computed from the course constants (R = 6,371 km, μ = 398,600.4418 km³/s², the circle at 420 km). The fact log below has the sources.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 2 · Topic 1 · Summary", the title "The ellipse: the shape of the orbit" and the question "What happens to the orbit when the speed is not exactly the circular speed?"'),
    ('A · One push stretches the circle', 'a1 to a6', 'a1',
     'The Earth to scale with the circular orbit at 420 km (dashed blue) and a gold satellite going around; readouts "420 km" and "7.66 km/s". A ring marks the push point; a short orange arrow along the motion and the readout jumps to 8.5 km/s. Two dashed wrong guesses flash and are crossed out (a higher circle, a spiral); the real orbit is traced: an ellipse through the ring. The ring stays; a dimension line on the far side grows to "≈ 4,500 km". A second, larger ellipse for 10 km/s with "more than 32,000 km" (the view zooms out). Then the satellite on the 8.5 ellipse with its orange velocity arrow shrinking on the way out and growing on the way back, beside a small ball thrown up and falling. Last, a braking arrow against the motion: 7.6 km/s, the far side sinks to "≈ 200 km"; a stronger one (7.5) dips into the atmosphere line and a capsule icon comes home.'),
    ('B · The ellipse and its foci', 'T1, b1 to b5', 'b1',
     'A sheet with two pins, a slack string and a pencil; the pencil pulls the string tight and draws the ellipse. The two parts of the string are coloured blue and green with their lengths, and the sum stays the same number while the pencil moves. Labels: "focus" on each pin. The pins slide together and the curve rounds into a circle, then apart again. A small Earth tries the centre (pink cross), then sits on one focus (check mark): "Kepler\'s first law". The other focus is an empty ring labelled "nothing here".'),
    ('C · Semi-major axis and eccentricity', 'T2, c1 to c6', 'c1',
     'The ellipse with its centre marked. The major axis is drawn end to end and half of it is labelled a (blue). The distance c from the centre to the focus (orange). The card e = c/a. A slider of e from 0 to 0.9 at a fixed a: at 0 a circle with the Earth at the centre; near 1 a long narrow shape. It stops at e = 0.1: the Earth is clearly off-centre ("a tenth of a") while the outline is still a circle to the eye ("width smaller by 0.5%"). Two rows of examples: the space station "< 0.001" (a circle), Molniya "0.74" (drawn to scale).'),
    ('D · Perigee and apogee', 'T3, d1 to d5', 'd1',
     'The Molniya ellipse to scale with the Earth at the focus. The near end of the major axis is marked "perigee" (pink), the far end "apogee" (purple). Two distance arrows from the Earth\'s centre, r_p and r_a, and between them "a = their average". Then the Earth\'s radius is cut off each arrow ("− 6,371 km") and the remaining parts are labelled as heights: 500 km and 39,880 km. A single "height = ?" chip is crossed out; two chips stay: a = 26,561 km, e = 0.74.'),
    ('E · Three takeaways, next topic', 'T4, e1 to e5, END', 'e1',
     '"Three things to take away": one push changes the far side and the orbit stays closed; the Earth is at a focus, not at the centre; a sets the size and e the shape, perigee and apogee are the near and far points. Then the ellipse with a gold satellite standing on it and a question mark over its speed, and "Next topic: Kepler\'s laws".'),
]
SCREEN_NOTE = 'Hebrew only: every word on screen is in Hebrew, except the letters a, b, c, e and the digits. Layouts that follow reading order are mirrored (readouts and formula cards on the left of the picture, the takeaways right-aligned, the two example rows). The orbit pictures are not mirrored: the push point is at the left of the Earth and the motion is counter-clockwise, as in the chapter\'s sims.'
FACTS = [
    ('f1', 'A satellite circles the Earth at 420 km at 7.66 km/s (row a1)', '7.661 km/s', 'Computed: v = √(μ/r), r = 6,371 + 420 = 6,791 km, μ = 398,600.4418 km³/s²', 'Chapter 2, topic 1; chapter fact log f1', ''),
    ('f2', 'A push to 8.5 km/s at one point: the push point stays at 420 km and the opposite side rises to about 4,500 km (rows a2 to a4)', 'a = 8,830 km; far side 4,498 km above the ground; lap about 138 min', 'Computed with vis-viva: a = 1 / (2/r − v²/μ), far side r = 2a − 6,791', 'Chapter 2, topic 1 (sim t1-launch); chapter fact log f3', ''),
    ('f3', 'A bigger push, to 10 km/s, lifts it to more than 32,000 km (row a4b)', '32,678 km above the ground', 'Computed with vis-viva (a = 22,920 km)', 'Chapter 2, topic 1 ("יותר מ-32,000 ק"מ")', 'Below the escape speed at that height, 10.83 km/s (chapter fact log f2).'),
    ('f4', 'It comes back because it climbs against gravity and loses speed, like a ball thrown up; on the far side it is too slow for a circle there and falls back (row a5)', '', 'Chapter 2, topic 1', '', ''),
    ('f5', 'Braking does the same in reverse and lowers the opposite side; on screen 7.6 km/s gives about 200 km and 7.5 km/s goes below 120 km (row a6)', '7.6 km/s: 207 km; below about 7.57 km/s the far side is under 120 km', 'Computed with vis-viva', 'Chapter 2, topic 1; chapter fact log f4', 'The 120 km line is the chapter\'s convention for "into the atmosphere".'),
    ('f6', 'An ellipse is the set of points whose distances from two fixed points, the foci, add up to the same number; when the foci meet it is a circle (rows b1 to b3)', '', 'Chapter 2, topic 1 (sim t1-string)', 'Chapter fact log f5', ''),
    ('f7', 'Kepler\'s first law: the orbit is an ellipse and the Earth\'s centre is at one focus; the other focus is empty (rows b4, b5)', '', 'Chapter 2, topic 1', 'NASA Science, "Orbits and Kepler\'s Laws"', ''),
    ('f8', 'The semi-major axis is half the length and sets the size; the eccentricity is the distance from the centre to the focus divided by the semi-major axis (rows c1, c2)', 'e = c/a', 'Chapter 2, topic 1', 'Chapter fact log f5', ''),
    ('f9', 'At eccentricity 0.1 the Earth is a tenth of a off the centre while the width is smaller than the length by half a percent (row c4)', 'c = 0.1 a; b/a = √(1 − 0.1²) = 0.995', 'Computed: b = a√(1 − e²)', 'Chapter 2, topic 1', ''),
    ('f10', 'The station\'s eccentricity is below a thousandth; Molniya satellites: 0.74 (row c6)', '< 0.001; 0.74', 'Chapter 2, topic 1; chapter fact log f12, f17', 'Computed from 500 x 39,880 km: e = (r_a − r_p)/(r_a + r_p) = 0.741', ''),
    ('f11', 'Perigee and apogee are the nearest and farthest points; the semi-major axis is the average of the two distances; heights are distances minus 6,371 km (rows d1 to d3)', 'a = (r_p + r_a)/2; R = 6,371 km', 'Chapter 2, topic 1', 'Chapter fact log f6', ''),
    ('f12', 'A Molniya orbit: perigee 500 km up, apogee 39,880 km up (row d4)', 'r_p = 6,871 km, r_a = 46,251 km, a = 26,561 km', 'Chapter 2, topic 1 (marked "typical"); chapter fact log f18', 'Computed: half a sidereal day gives a = 26,562 km; with a 500 km perigee the apogee is 39,880 km', ''),
]
CHECKS = [
    'Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript\'s own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).',
    'Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.',
    'For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).',
]
TAKES = '6 English takes, one request each.'
COST = 'No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.'
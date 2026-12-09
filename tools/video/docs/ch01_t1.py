TITLE = 'סיכום נושא 1: וקטורים וקינמטיקה (Chapter 1, topic 1 summary video)'
DATE = '2026-12-08'
META_ID = 't1'
POSTER = 'the sum of two velocities, tail to head'
STATUS = 'מצב: הסרטון השני מבין שישה שתוכננו לפרק 1 (פתיחה, סיכום לכל אחד מארבעת הנושאים וסיכום הפרק). המשתמש אישר להפיק את כל החמישה שנותרו.'
DOES = [
    'It sums up topic 1 of chapter 1 after the learner has read it: how to describe motion before asking what causes it. It follows the topic in order: scalar and vector, adding tail to head, subtracting by flipping, components, then velocity and acceleration as rates of change.',
    'It ends on the idea the rest of the chapter needs: a change of direction alone is an acceleration, so the space station, flying at a constant speed, accelerates toward the Earth all the time (8.64 m/s², almost like a falling stone). The closing question (what pulls it?) leads to topic 2.',
    'Every number is the topic\'s own example or computed from the course constants (R = 6,371 km, μ = 398,600.4418 km³/s², the station at 420 km). The fact log below has the sources.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 1 · Topic 1 · Summary", the title "Vectors and kinematics" and the question "How do we describe motion, before asking what causes it?"'),
    ('A · Scalars and vectors', 'a1 to a6', 'a1',
     '"You" and a dashed ring 400 km away with eight question-mark satellites; north and a 60° arc pick one of them. Two panels: SCALAR, a number alone (12 s, 80 kg, 20 °C) and VECTOR, a number with a direction (position, velocity, acceleration, force). A long arrow with "size = length" and "direction".'),
    ('B · Adding, subtracting, components', 'T1, b1 to b6', 'b1',
     'A plane flying north at 800 km/h and a 300 km/h crosswind blowing east; the wind arrow slides to the head of the plane\'s arrow and the sum appears: 854 km/h, 21° east of north, while the plane drifts along it. Two insets: wind behind (1,100 km/h) and wind ahead (500 km/h). The wind flips to −B and the dashed difference appears with the card A − B = A + (−B). An arrow on axes with components 87 and 50; the axes turn by 30° until they read 100 and 0, "same arrow".'),
    ('C · Position and velocity', 'T2, c1 to c6', 'c1',
     'The Earth and the station\'s orbit (not to scale). The position arrow r from the centre; a moment later a second r and the displacement Δr; the card v = Δr/Δt. The time window shrinks and v lies along the orbit, at a right angle to r. Readout "station speed 7.66 km/s, ≈ 27,600 km/h", then a Tel Aviv to Eilat line ("about 280 km in a straight line") with a timer that stops at 37 s.'),
    ('D · Acceleration', 'T3, d1 to d6', 'd1',
     'The card a = Δv/Δt. A car speeding up from 0 to 100 km/h in 10 s, with speed and time readouts and the chip "+2.8 m/s every second". Back on the orbit: two velocity arrows of the station a moment apart, "same length"; subtracting them gives Δv, which points at the centre and becomes the acceleration a. Readouts: station 8.64 m/s², a falling stone 9.8 m/s².'),
    ('E · Three takeaways, next topic', 'T4, e1 to e5, END', 'e1',
     '"Three things to take away": scalar and vector, added tail to head; v = Δr/Δt and a = Δv/Δt; turning is accelerating too, toward the centre of the circle. Then the station with its pink acceleration arrow and a question mark, and "Next topic: Forces and Newton\'s laws".'),
]
HEBREW_NOTE = 'Hebrew version: every word on screen is in Hebrew. Layouts that follow reading order (the two panels, the takeaways, the readouts and formula cards beside a picture, the insets) are mirrored; diagrams (the arrows, the compass, the orbit) are not mirrored, so east stays to the right.'
FACTS = [
    ('f1', 'A plane flies north at 800 km/h and a crosswind blows east at 300; the sum is 854 km/h, about 21 degrees east of north (rows b1 to b3)', '854.4 km/h; 20.6°', 'Computed: √(800² + 300²) = 854.4; atan(300 / 800) = 20.6°', 'Chapter 1, topic 1 uses the same example', 'Shown rounded: 854 km/h and 21°.'),
    ('f2', 'Not 1,100 and not 500: those only with the wind straight behind or straight ahead (row b4)', '1,100 and 500 km/h', 'Computed: 800 + 300 and 800 − 300', 'Chapter 1, topic 1', ''),
    ('f3', 'To subtract a vector, flip it and add it (row b5)', 'A − B = A + (−B)', 'Chapter 1, topic 1', '', ''),
    ('f4', 'Turning the axes changes the components, not the arrow; on screen 87 and 50 become 100 and 0 (row b6)', '100 cos 30° = 86.6; 100 sin 30° = 50', 'Computed for an arrow of length 100 at 30° to the x axis', 'Chapter 1, topic 1', 'Shown rounded: 87.'),
    ('f5', 'Velocity is the displacement divided by the time; for a very short time it lies along the path, tangent to it (rows c2 to c4)', 'v = Δr/Δt', 'Chapter 1, topic 1', '', ''),
    ('f6', 'The space station flies at 7.66 km/s, about 27,600 km/h (row c5)', '7.66 km/s; 27,580 km/h', 'Computed: v = √(μ/r), r = 6,371 + 420 = 6,791 km, μ = 398,600.4418 km³/s² (course constants); 7.661 x 3,600 = 27,580', 'NASA, Space Station Facts and Figures: "a speed of five miles per second" (8 km/s)', 'The opening video of the chapter uses the same 7.66 km/s.'),
    ('f7', 'From Tel Aviv to Eilat in less than 40 seconds; on screen "about 280 km in a straight line" and 37 s (row c6)', '281 km; 36.7 s', 'Computed: great-circle distance between Tel Aviv (32.09° N, 34.78° E) and Eilat (29.56° N, 34.95° E) = 281 km; 281 / 7.66 = 36.7 s', 'The road distance is longer (about 350 km); the video says "in a straight line"', ''),
    ('f8', 'A car that goes from 0 to 100 km/h in 10 seconds adds 2.8 m/s every second (row d2)', '2.78 m/s²', 'Computed: 100 / 3.6 / 10 = 2.78', 'Chapter 1, topic 1', 'Shown rounded: 2.8.'),
    ('f9', 'Two velocity arrows of the station a moment apart have the same length; their difference points at the centre of the Earth (rows d4, d5)', 'Δv toward the centre', 'Chapter 1, topic 1 (and topic 4, circular motion)', '', ''),
    ('f10', 'The station accelerates toward the Earth at 8.64 m/s², almost like a falling stone (9.8 m/s²) (row d6)', '8.64 m/s²; 9.81 m/s²', 'Computed: a = μ / r² = 398,600.4418 / 6,791² km/s² = 8.64 m/s² (the same as v²/r)', 'g at the surface: 9.81 m/s² (chapter 1, topic 3)', 'On screen 9.8 m/s² for the stone.'),
]
CHECKS = [
    'Every narration take was transcribed with speech-to-text (ElevenLabs Scribe) and compared word by word with this script; the timeline builder refuses a take that does not match. All 10 takes matched after two fixes: in row a6 the Hebrew voice said "מצביע על הכיוון" where the script had "מצביע לכיוון", so the script and the caption now say what the voice said; and the transcript wrote "חצי" for the spoken "חיצי" (row d4), which the script accepts (`STT_SAME`).',
    'Hebrew numbers are sent to the voice as words (the `say` field) so that they agree in gender.',
]
TAKES = 'Five takes per language, one generation each.'
COST = '4,680 ElevenLabs credits for the narration and about 1,900 for the transcription checks (about 6,600 in all).'

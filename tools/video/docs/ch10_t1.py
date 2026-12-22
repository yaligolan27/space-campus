TITLE = 'סיכום נושא 1: עקרון המכ"ם (Chapter 10, topic 1 summary video)'
DATE = '2026-12-22'
META_ID = 't1'
POSTER = 'one microsecond of light folded in two: a dish and a plane, the strip "there" over the strip "back" on a ruler from 0 to 300 m, a brace of 150 m, the formula R = c·t / 2, a stopwatch, and the line "1 µs = 150 m"'
POSTER_ROW = ('b2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 1 in the topic's order: the echo and the active sensor; why centimetre waves cross clouds (and what heavy rain does); the 1904 history; range from echo time, R = c·t/2, with worked examples from 1 µs to a satellite 850 km away; the beam, its width λ/D, main lobe and sidelobes; scanning, with the airport radar and the smear of a wide beam.",
    'It names the misconceptions of the topic: a radar is not passive (it brings its own wave), the division by two is not optional, a bigger antenna gives a narrower beam, and not every wave crosses heavy rain; a strong target in a sidelobe appears in the wrong direction.',
    'It ends with three takeaways and the bridge to topic 2: why radars transmit in pulses, and what it costs.',
    'The 1904 demonstration follows the chapter and IEEE (a barge a few hundred metres away; direction, not distance).',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'A radar dish at night sends pulses to a plane and gets the echoes back. The title "The radar principle"; a brace to the plane asks "How far?", the angle of the beam asks "In which direction?"'),
    ('A · An active sensor that crosses clouds', 'a1 to a6', 'a1', 'A person shouts across a canyon and the echo returns in real time: the stopwatch reaches 2.0 s, 340 m/s, there and back, 340 m. The same with a dish and a plane: flashlight + eye = active sensor, and night falls. A droplet of 0.01 mm and waves of 0.5 µm to one scale: the light scatters, the cloud is opaque. Waves of 3 and 70 cm to one scale, a droplet beside them; a radar satellite sees the ground through the cloud. Very heavy rain: a wave of 3 to 6 cm fades, 24 cm gets through. 1904: a box with a bell and a barge on the Rhine at dusk, direction yes, distance no.'),
    ('B · Range from the echo time', 'T1, b1 to b5', 'b1', 'A pulse there and back, and R = c·t / 2, each symbol named on its cue. A strip of light 300 m long (1 µs) folds in two at a plane: 150 m. Two planes over a range axis with the echo trace under it: 500 µs is 75 km, 150 km is 1 ms. The 2 crossed out: a ghost plane twice as far. A satellite over the edge of the Earth, to scale: 700 km up, about 850 km along the beam, a stopwatch to 5.7 ms.'),
    ('C · The beam', 'T2, c1 to c6', 'c1', 'A ring of possible places: "where?". A flashlight lights one plane, a bare bulb lights all; a dish listens to one plane at a time. The computed wave field of an antenna 3 wavelengths long: waves that add up straight ahead, waves that cancel aside, then the main lobe and the sidelobes. θ ≈ λ / D on the same picture, and 1 radian ≈ 57 degrees. The weather radar next to a person: 8.5 m, 10.5 cm, 81 wavelengths counted; its beam into a storm at its true angle. Three computed beams: an antenna, a bigger one, double frequency (half as wide). A strong target in a sidelobe drawn by mistake where the main lobe points.'),
    ('D · Scanning: range and direction make a map', 'T3, d1 to d3', 'd1', 'The echo trace gives a ring on a round display, the beam gives a line, and they meet at one point; then the beam turns and targets appear. The airport radar in real time: one turn in 4.8 s, 110 km; with no direction every target becomes a ring. A magnifier at 60 km, to scale: a beam of 1.5 degrees draws one target as an arc of 1.5 km; two targets 400 m apart look like one.'),
    ('E · Three things to take away; the next topic', 'T4, e1 to e4, END', 'e1', 'Three cards: its own wave (at night, through clouds); R = c·t / 2 and 150 m for each microsecond; the beam, θ ≈ λ / D, and a map smeared across the beam. Then "Pulses and ambiguity": a train of pulses, a plane too close to be seen and a distant one written in the wrong place.'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). The symbols R, c, t, θ, λ, D and the formulas stay in Latin and Greek letters, left to right, in both; units are written in Hebrew in the Hebrew version (ק״מ, ס״מ, מיקרו-שנייה), and angles with the word for degrees. The takeaway cards, headings and the pairs of a mark and a word follow the reading order; the radar is on the left and range grows to the right in both. Notes on screen: the canyon is not to scale, the droplet and the light are, the height of the satellite over the cloud is not, the weather radar's angle is, the angle of the 1.5 degree beam is exaggerated (the magnifier is to scale). The 400 m between the two targets is an example of \"a few hundred meters\"."
FACTS = [
    ('f1', 'Shout at a cliff: the echo returns after 2 s; sound at 340 m/s, there and back: 340 m (row a1)', '340 m', 'Chapter 10, topic 1', 'Computed: 340 × 2 / 2', ''),
    ('f2', 'Radar is an active sensor (row a2)', '', 'Chapter 10, topic 1; misconception m-radar-passive', '', ''),
    ('f3', 'A cloud droplet is about 0.01 mm; visible light about 0.5 µm; satellite radars 3 to 70 cm (rows a3, a4)', '0.01 mm; 0.5 µm; 3 to 70 cm', 'Chapter 10, topic 1', 'Fact log f3, f9', ''),
    ('f4', 'Very heavy rain weakens 3 to 6 cm waves (X, C); 24 cm (L) passes (row a5)', '', 'Chapter 10, topic 1; misconception m-sees-through-all', 'Fact log f3', ''),
    ('f5', '1904: a device on the Rhine at Cologne rang a bell when a barge passed a few hundred metres away; direction, not distance (row a6)', 'a few hundred metres', 'Chapter 10, topic 1', 'Fact log f4 (IEEE)', 'The chapter authors asked to follow IEEE ("a few hundred metres").'),
    ('f6', 'R = c·t / 2 (row b1); light covers 300 m in 1 µs, so 150 m per microsecond (row b2)', '150 m per µs', 'Chapter 10, topic 1', 'Fact log f1, f2', ''),
    ('f7', '500 µs gives 75 km; 150 km gives 1 ms (row b3)', '', 'Chapter 10, topic 1', 'Computed: 150 m × 500; 150,000 / 150 µs', ''),
    ('f8', 'Forgetting to divide by two doubles every range (row b4)', '', 'Chapter 10, topic 1; misconception m-range-one-way', '', ''),
    ('f9', 'A satellite 700 km up, looking slightly aside: about 850 km slant range; echo after 5.7 ms (row b5)', '850 km; 5.7 ms', 'Chapter 10, topic 1', 'Computed: 2 × 850 / 299,792 s = 5.67 ms', ''),
    ('f10', 'Beamwidth θ ≈ λ / D radians; 1 rad ≈ 57° (row c3)', '', 'Chapter 10, topic 1', 'Fact log f10', 'In the book this angle is called "מפתח"; the chapter calls it רוחב אלומה (topic 3 explains).'),
    ('f11', 'The US weather radar: 8.5 m dish, 10.5 cm, 81 wavelengths, beam just under 1° (row c4)', '0.925°', 'Chapter 10, topic 1', 'Fact log f11', ''),
    ('f12', 'A bigger antenna gives a narrower beam; the same dish at double frequency gives half the width (row c5)', '', 'Chapter 10, topic 1; misconception m-big-antenna-wide', '', ''),
    ('f13', 'A strong target in a sidelobe can appear in the wrong direction (row c6)', 'sidelobes 20 times weaker or more', 'Chapter 10, topic 1', '', ''),
    ('f14', 'The airport radar turns every 4.8 s and maps out to 110 km (row d2); without direction a target is a ring, as in chapter 1', '4.8 s; 110 km', 'Chapter 10, topic 1', 'Fact log f14', ''),
    ('f15', 'At 60 km a 1.5° beam smears a target over 1.5 km (row d3)', '1.57 km', 'Chapter 10, topic 1', 'Computed: 60 × 1.5 × π / 180', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:40, Hebrew 4:20 by word count; 505 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

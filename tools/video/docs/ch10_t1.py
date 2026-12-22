TITLE = 'סיכום נושא 1: עקרון המכ"ם (Chapter 10, topic 1 summary video)'
DATE = '2026-12-22'
META_ID = 't1'
POSTER = 'the range card: a dish on the left, a pulse travelling to a target and its echo travelling back, the formula R = c·t / 2 with its symbols, and the readout "1 µs = 150 m"'
POSTER_ROW = ('b2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It sums up topic 1 in the topic's order: the echo and the active sensor; why centimetre waves cross clouds (and what heavy rain does); the 1904 history; range from echo time, R = c·t/2, with worked examples from 1 µs to a satellite 850 km away; the beam, its width λ/D, main lobe and sidelobes; scanning, with the airport radar and the smear of a wide beam.",
    'It names the misconceptions of the topic: a radar is not passive (it brings its own wave), the division by two is not optional, a bigger antenna gives a narrower beam, and not every wave crosses heavy rain; a strong target in a sidelobe appears in the wrong direction.',
    'It ends with three takeaways and the bridge to topic 2: why radars transmit in pulses, and what it costs.',
    'The 1904 demonstration follows the chapter and IEEE (a barge a few hundred metres away; direction, not distance).',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Topic 1 · Summary", the title "The radar principle" and the question "How does a radar know how far, and in which direction?"'),
    ('A · An active sensor that crosses clouds', 'a1 to a6', 'a1', 'A cliff and a person shouting, the sound going and returning (2 s, 340 m/s, 340 m). A flashlight-and-eye icon merges into a dish. A size ladder: a cloud droplet 0.01 mm, visible light 0.5 µm (scattered), radar waves 3 to 70 cm (passing). A rain band: 3 to 6 cm weakened, 24 cm through. A small 1904 river scene: a barge, a bell, "direction, not distance".'),
    ('B · Range from the echo time', 'T1, b1 to b5', 'b1', 'The range card: a pulse out and back, R = c·t / 2 with each symbol lit on its cue. A ruler: 300 m in 1 µs, half is 150 m. Two readouts (500 µs gives 75 km; 150 km gives 1 ms). A red "× 2" error stamp. A satellite at 700 km looking aside: 850 km slant, 5.7 ms.'),
    ('C · The beam', 'T2, c1 to c6', 'c3', 'A bare bulb against a flashlight. A row of antenna elements whose wavelets add straight ahead: a polar pattern with the main lobe and sidelobes. The formula θ ≈ λ / D with "1 rad ≈ 57°". The weather radar dish: 8.5 m, 10.5 cm, 81 λ, a beam just under 1°. A slider-like comparison: a bigger dish gives a narrower beam; double frequency gives half the width. A bright target in a sidelobe drawn at the wrong bearing.'),
    ('D · Scanning: range and direction make a map', 'T3, d1 to d3', 'd1', 'A plan-position display: the beam sweeps, echoes become dots at (range, bearing). The airport radar: one turn per 4.8 s, out to 110 km; without direction each target is a ring. At 60 km a 1.5° beam smears a dot into a 1.5 km arc; two targets merge.'),
    ('E · Three things to take away; the next topic', 'T4, e1 to e4, END', 'e1', '"Three things to take away" with a mini dish and cloud, the mini range formula, and the mini beam; then a pulse train with a blank zone near the radar and a ghost dot: "Topic 2".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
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
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '5 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

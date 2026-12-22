TITLE = 'סיכום נושא 2: פולסים, עמימות ומשוואת המכ"ם (Chapter 10, topic 2 summary video)'
DATE = '2026-12-22'
META_ID = 't2'
POSTER = 'the radar equation card: P_r = P_t · G · A_e · σ / ((4π)² · R⁴) with every symbol labelled, a pulse leaving the dish and a faint echo returning, and the readout "4.9 · 10⁻¹¹ W from 700 kW"'
POSTER_ROW = ('d4', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It sums up topic 2 in the topic's order: why a pulse radar transmits, falls silent and listens (PRI, PRF, the weather radar and Sentinel-1 numbers); the blind range cτ/2; range ambiguity and the unambiguous range c/(2·PRF) with the ghost example and the weather radar's PRF of 318; the R⁴ fall-off and the full radar equation with every symbol; the radar cross-section, the plate and the corner reflector.",
    'It names the misconceptions: a higher PRF is not simply better; a target too far does not vanish, it appears in the wrong place; the echo falls as R⁴, not R²; RCS depends mostly on shape and orientation, not size.',
    'Where the chapter corrects the course book, the video follows the chapter: the blind range is cτ/2, not T/2 (a time over two is still a time), and "a bigger target returns more" holds only for the same shape and orientation.',
    'It ends with three takeaways and the bridge to topic 3 (resolution).',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Topic 2 · Summary", the title "Pulses, ambiguity and the radar equation" and the question "How fast to transmit, and what about targets very close or very far?"'),
    ('A · Transmit, fall silent, listen', 'a1 to a3', 'a1', 'A timeline strip: a short pulse (transmit), a long gap (listen), the next pulse; the faint echo readout "1 part in 10¹⁶". PRI marked between pulses, PRF = 1 / PRI with "1,000 / s = 1 ms". Two chips: weather radar 1.57 µs, PRF 318 to 1,304; Sentinel-1 up to 100 µs, PRF 1,000 to 3,000.'),
    ('B · The blind range', 'T1, b1 to b4', 'b1', 'The receiver switch shut during the pulse; an early echo bouncing off the shut gate. The formula R_min = c·τ / 2 with its symbols. Readouts: 1 µs gives 150 m; the weather radar about 235 m; 100 µs gives 15 km against a satellite range of hundreds of km. A book-note card: "T / 2" crossed, "c·τ / 2".'),
    ('C · Range ambiguity', 'T2, c1 to c5', 'c3', 'A clock dial whose hand passes twelve: an echo arriving after the next pulse is timed from it. A range line: a target at 200 km shown at 50 km as a ghost with PRF 1,000 (R_max = c / (2·PRF) = 150 km). The weather radar: PRF 318, 471 km, storms to 460 km. A balance: high PRF ghosts, low PRF few echoes.'),
    ('D · How strong is the echo', 'T3, d1 to d5', 'd3', 'A wavefront spreading as R² out and again back; a "× 16 at 2R, not × 4" badge against a bulb\'s one-way × 4. The radar equation card, each symbol lit with its cue (P_t, G, A_e, σ, R⁴). The weather radar example: 700 kW out, 4.9 · 10⁻¹¹ W back. Four arrows: closer, antenna, power, target.'),
    ('E · The radar cross-section', 'T4, e1 to e4', 'e3', 'An imaginary isotropic reflector beside a real target, both returning the same echo. A sphere (same from every side); a flat plate that blazes face-on and drops hundreds of times when tilted a few degrees. A corner reflector, three plates, returning every ray to the source: "× 500, like a 7 m sphere". A book-note card on size against shape and orientation.'),
    ('F · Three things to take away; the next topic', 'T5, f1 to f4, END', 'f1', '"Three things to take away" with a mini pulse train and blind zone, a mini ghost on the clock, and a mini R⁴ curve beside a corner reflector. Then a plane and a city side by side: "Topic 3".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', 'From a small target 100 km away about one part in ten million billion returns (row a1)', '7 · 10⁻¹⁷', 'Chapter 10, topic 2', 'Fact log f18', ''),
    ('f2', 'PRI is the time between pulses, PRF the pulses per second; PRF 1,000 = a pulse every millisecond (row a2)', '', 'Chapter 10, topic 2 and glossary', '', ''),
    ('f3', 'The weather radar: pulse 1.57 µs, PRF 318 to 1,304, peak power 700 kW (rows a3, d4)', '', 'Chapter 10, topic 2', 'Fact log f12', ''),
    ('f4', 'Sentinel-1: pulses up to 100 µs, PRF 1,000 to 3,000 (row a3)', '', 'Chapter 10, topic 2', 'Fact log f28', ''),
    ('f5', 'Blind range c·τ / 2: 1 µs gives 150 m; 1.57 µs about 235 m; 100 µs gives 15 km (rows b1 to b3)', '235.4 m', 'Chapter 10, topic 2', 'Fact log f16; computed 150 × 1.57', ''),
    ('f6', 'The course book writes T/2 without c; a time over two is still a time (row b4)', '', 'Chapter 10, topic 2 (הבדל מספר הקורס)', '', 'The video follows the chapter.'),
    ('f7', 'An echo after the next pulse is timed from the wrong pulse and appears too close: a ghost; the target does not vanish (rows c1, c2)', '', 'Chapter 10, topic 2; misconception m-far-invisible', '', ''),
    ('f8', 'R_max = c / (2·PRF): PRF 1,000 gives 150 km; a target at 200 km shows at 50 (row c3)', '150 km', 'Chapter 10, topic 2', 'Fact log f15', ''),
    ('f9', 'The weather radar sees storms to 460 km with PRF 318: 471 km (row c4)', '471 km; 460 km', 'Chapter 10, topic 2', 'Fact log f13, f15', ''),
    ('f10', 'No PRF is perfect: high makes ghosts, low leaves few echoes per target (row c5)', '', 'Chapter 10, topic 2; misconception m-higher-prf-better', '', ''),
    ('f11', 'The echo weakens as R² each way, R⁴ in all; double distance, 16 times weaker, not 4 (rows d1, d2)', '× 16', 'Chapter 10, topic 2; misconception m-r2', '', ''),
    ('f12', 'P_r = P_t·G·A_e·σ / ((4π)²·R⁴) (row d3)', '', 'Chapter 10, topic 2', 'Fact log f17', ''),
    ('f13', '700 kW out; a 1 m² target at 100 km returns less than a billionth of a watt to the weather radar (row d4)', '4.9 · 10⁻¹¹ W (G = 35,480, A_e = 31.2 m²)', 'Chapter 10, topic 2', 'Fact log f18', ''),
    ('f14', "Four ways to a stronger echo, in the chapter's order: closer, bigger antenna, more power, a target that returns more (row d5)", '', 'Chapter 10, topic 2', '', ''),
    ('f15', 'RCS: the area of an imaginary reflector echoing as strongly; a plate tilted a few degrees drops hundreds of times (rows e1, e2)', '', 'Chapter 10, topic 2', '', ''),
    ('f16', 'A corner reflector with 30 cm sides at 3 cm is 500 times a sphere its size (row e3)', '35 m² against 0.071 m²', 'Chapter 10, topic 2', 'Fact log f19, f20', 'On screen: "like a 7 m sphere".'),
    ('f17', '"A bigger target returns more" holds only for the same shape and orientation (row e4)', '', 'Chapter 10, topic 2 (הבדל מספר הקורס); misconception m-size-rcs', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:43, Hebrew 4:32 by word count; 526 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '5 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

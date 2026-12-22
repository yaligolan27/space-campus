TITLE = 'סיכום נושא 2: אנטנות (Chapter 13, topic 2 summary video)'
DATE = '2026-12-22'
META_ID = 't2'
POSTER = 'the dish cross-section with the feed at the focus and parallel rays meeting there, beside the formula G = η(πD/λ)² and the worked example "7.5 m · X · 200 λ · about 54 dBi"'
POSTER_ROW = ('c5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 2 in the topic's order: what an antenna does and why a dish; how a dish works (feed at the focus, rays in phase); gain and beamwidth; efficiency and the radiation pattern; polarization.",
    'Every formula is shown symbol by symbol: G = η(πD/λ)² with D the diameter, λ the wavelength and η the efficiency; beamwidth about 70λ/D degrees between the half-power points; the polarization loss cos². The worked example is the 7.5 m X-band dish: 200 wavelengths, about 54 dBi, a beam a third of a degree, about 6 km wide at 1,000 km; half the diameter, a quarter of the gain.',
    'It corrects the idea that gain is amplification, and says the two corrections of the course book the way the chapter does: most antennas have no dish and the dish concentrates rather than scatters; efficiency is the share that works, not the waste.',
    'It ends with the three takeaways and the bridge to topic 3: how a beam a third of a degree wide follows a satellite across the sky.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 13 · Topic 2 · Summary", the title "Antennas" and the question.'),
    ('A · From current to wave; why a dish', 'a1 to a4', 'a1', 'An LED bulb of a few watts at up to 3,000 km, its energy spreading every way. A current in a rod and a wave leaving it. A half-wave rod with its doughnut pattern; most antennas have no dish. A ruler: X-band wavelength 3.7 cm against a large aperture; a mirror.'),
    ('B · How a dish works', 'T1, b1 to b4', 'b1', 'The dish cross-section with the feed at the focus; parallel rays on axis reach the focus in phase and add up. The wave tilted by 4 degrees: the sum falls by more than half. The book card and the chapter card side by side ("most antennas have a dish and it scatters" / "most have none; the dish concentrates").'),
    ('C · Gain and beamwidth', 'T2, c1 to c8', 'c1', 'An isotropic sphere beside a beam of the same total power; "gain is not an amplifier". G = η(πD/λ)² symbol by symbol; dBi. The pattern with the half-power points and 70λ/D. The worked example: 7.5 m in X, 200 λ, about 54 dBi (a quarter of a million times); a third of a degree, a 6 km circle at 1,000 km. Half the diameter: a quarter of the gain, minus 6 dB, twice the beam; S band 43 dBi. A pointing arrow.'),
    ('D · Efficiency and the radiation pattern', 'T3, d1 to d5', 'd1', 'The dish aperture with uneven lighting and the arms\' shadow; efficiency 55 to 70 percent. The book card: "efficiency is the waste" against "at 60 percent, 40 percent is lost". The pattern in decibels: main lobe, side lobes; first side lobe minus 17.6 dB (still 38 dBi), then a weakened rim: minus 24.6 dB, efficiency 75 percent, a wider beam.'),
    ('E · Polarization', 'T4, e1 to e4', 'e1', 'A field arrow swinging along a line, then turning (circular). A linear antenna at an angle: cos², half at 45 degrees (3 dB), almost all at 90. The ionosphere turning the polarization: Faraday rotation, more than 1.5 turns at UHF, about 20 degrees in S, under 2 in X. A circular feed with both senses.'),
    ('F · Three things to take away; the next topic', 'T5, f1 to f4, END', 'f1', 'Three takeaway cards, then a beam a third of a degree wide and a satellite crossing the sky: "Next topic: tracking".'),
]
SCREEN_NOTE = 'Two versions: every word on screen comes from the video\'s dictionary (English strings in the code, Hebrew from DICT); symbols inside formulas (G, η, π, D, λ, L, d, e, θ, Eb/N0, G/T) and the names S, X, Ka, UHF, TT&C, CCSDS, TLE, EIRP, dBi, dBm, UTC, GPS, GNSS, L0, L1A, L1B, L1C, L2A, GCS, GRS, SOP, UCS, ESTRACK, DSN, EDRS, SatNOGS and UNOOSA stay in Latin letters in both, as in the chapter; outside a formula a unit is a word (\'dB\' / \'דציבל\', \'km\' / \'ק"מ\', \'Mbit/s\' / \'מגה-ביט בשנייה\'). Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, lists, tables, side-by-side panels, the takeaways and the next-topic card. Diagrams, maps and graphs are not mirrored: a map has north up and east to the right, the sky dome has north up with the zenith in the centre, time and distance grow to the right, power and decibels grow upward, and the mission chain runs from the request on the left to the product on the right in both versions. A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written (\'מעלות\') or the arrow is drawn.'
FACTS = [
    ('f1', 'A satellite sends a few watts, like an LED bulb, from up to about 3,000 km (row a1)', 'a few watts; 3,000 km', 'Chapter 13, topic 2 (opening section)', '', ''),
    ('f2', 'A half-wave rod sends almost every way; most antennas have no dish (rows a3, b4)', 'statement', 'Chapter 13, topic 2; the correction of course book section 5.4 in plan/01-sources.md', '', 'Said as the chapter says it.'),
    ('f3', 'X-band wavelength 3.7 cm (row a4)', '3.7 cm', 'Computed: 300,000 km/s / 8.1 GHz = 3.70 cm', 'Chapter 13, topic 2; sims/00-shared.js H.BANDS', ''),
    ('f4', 'Feed at the focus is the antenna, the dish is a reflector; on axis all rays arrive in phase (rows b1, b2)', 'statement', 'Chapter 13, topic 2, "איך צלחת עובדת"', '', ''),
    ('f5', 'Tilt the wave by 4 degrees and the sum falls by more than half (row b3)', 'more than half at 4 degrees', 'Chapter 13, topic 2 (simulation t2-dish)', '', ''),
    ('f6', 'Gain against an isotropic antenna; gain adds no energy (rows c1, c2)', 'statement', 'Chapter 13, topic 2; book correction (gain is concentration)', '', ''),
    ('f7', 'G = η(πD/λ)², in dBi (row c3)', 'formula', 'Chapter 13, topic 2', 'Fact log f25', ''),
    ('f8', 'Beamwidth between the half-power points, about 70λ/D degrees (row c4)', '70λ/D', 'Chapter 13, topic 2', 'Fact log f26', 'Sources give 58 to 70; the chapter uses 70.'),
    ('f9', '7.5 m X-band dish: 200 wavelengths, about 54 dBi, about a quarter of a million times (row c5)', '7.5 / 0.037 = 203; 54 dBi', 'Computed: 0.6 × (π × 7.5 / 0.037)² = 2.4·10⁵ = 53.9 dBi', 'Chapter 13, topic 2 (simulation t2-gain); fact log f27 (NRSC 54.5 dBi)', ''),
    ('f10', 'Its beam is a third of a degree, about 6 km across at 1,000 km (row c6)', '0.35 degrees; 6 km', 'Computed: 70 × 0.037 / 7.5 = 0.35 degrees; 1,000 km × 0.35 × π / 180 = 6.1 km', 'Chapter 13, topic 2; fact log f27 (NRSC 0.27 degrees)', ''),
    ('f11', 'Half the diameter: a quarter of the gain, minus 6 dB, twice the beam; the same dish in S band: 43 dBi (row c7)', '−6 dB; 43 dBi', 'Computed: 10·log(1/4) = −6.0 dB; 0.6 × (π × 7.5 / 0.136)² = 1.8·10⁴ = 42.6 dBi at 2.2 GHz', 'Chapter 13, topic 2', 'Fact log f27 gives the published NRSC value, 40 dBi in S; the chapter text computes 43.'),
    ('f12', 'Efficiency 55 to 70 percent; the book calls efficiency the waste, the chapter corrects it: at 60 percent, 40 percent is lost (rows d1, d2)', '55 to 70 percent', 'Chapter 13, topic 2, "נצילות ועקום קרינה"; book correction in plan/01-sources.md', 'Fact log f25', ''),
    ('f13', 'First side lobe minus 17.6 dB with even lighting, still about 38 dBi on the 7.5 m dish (row d4)', '−17.6 dB; 38 dBi', "Computed: with even lighting the peak is about 56 dBi (the chapter's figure), 56 − 17.6 = 38.4 dBi", 'Chapter 13, topic 2 (simulation t2-pattern)', 'Fact log f29'),
    ('f14', 'Weakened rim: side lobes minus 24.6 dB, efficiency 75 percent, a wider beam (row d5)', '−24.6 dB; 75 percent', 'Chapter 13, topic 2 (simulation t2-pattern, taper preset; sims/00-shared.js taperEff)', '', ''),
    ('f15', 'Linear against linear loses as cos²: half at 45 degrees (3 dB), almost all at 90 (row e2)', 'cos² 45 = 0.5', 'Computed: cos² 45 = 0.5 = −3 dB', 'Chapter 13, topic 2', 'Fact log f32'),
    ('f16', 'Faraday rotation: more than 1.5 turns at UHF, about 20 degrees in S, under 2 in X (row e3)', '1.5 turns; 20 degrees; 2 degrees', 'Chapter 13, topic 2 (scaled as 1/f² from the ITU value)', 'Fact log f31', ''),
    ('f17', 'Circular polarization has no angle to miss if the sense matches; stations build feeds for both senses (row e4)', 'statement', 'Chapter 13, topic 2', 'Fact log f27 (right and left circular)', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json, sims/*.js and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:45, Hebrew 4:30 by word count); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

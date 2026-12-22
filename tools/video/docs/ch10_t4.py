TITLE = 'סיכום נושא 4: מכ"ם מפתח סינתטי (Chapter 10, topic 4 summary video)'
DATE = '2026-12-22'
META_ID = 't4'
POSTER = 'the synthetic aperture: a satellite drawn at several places along a 3.8 km stretch of orbit, every beam aimed at the same ground point, and beneath them one long dashed antenna labelled "3.8 km" next to the real one, "12.3 m"'
POSTER_ROW = ('d2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It sums up topic 4 in the topic's order: what SAR is (1951, Goodyear; the name; Seasat; dozens of satellites today); why it looks sideways and the four geometry terms; the Doppler effect along the track with f_D = 2v_r/λ and Sentinel-1's numbers; the synthetic aperture λR/D, its two surprises and δ_az ≈ D/2; the swath from orbit (repeat cycle, right-looking, ascending and descending passes).",
    'It names the misconceptions: a SAR satellite has no kilometres-long antenna; the Doppler shift is not caused by the satellite moving while the pulse is out; a smaller antenna gives a sharper SAR image, not a blurrier one; SAR does not look straight down.',
    'Where the chapter corrects the course book, the video follows the chapter: the shift comes from the rate of change of range (geometry), not from constant gravity or the 43 m the satellite moves during the round trip.',
    'It stays under 5:00 although the chapter meta allows 6 minutes; the deepening on PRF and fast and slow time is left to the page.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Topic 4 · Summary", the title "Synthetic aperture radar" and the question "How does a 12 m antenna image like one 4 km long?"'),
    ('A · What SAR is', 'a1 to a3', 'a2', 'The 15 km wall from topic 3; a 1951 card "Goodyear: a short antenna that moves". The name built word by word: synthetic + aperture + radar = SAR. A timeline chip "Seasat, 1978, 105 days" and a row of satellite icons "dozens today", one small one "< 100 kg".'),
    ('B · Looking sideways', 'T1, b1 to b4', 'b1', 'A cross-section across the track: looking straight down, a range ring cuts the ground twice (two points, one echo). Turned aside, each ring cuts the beam once. Labels appear on cue: slant range, ground range, look angle (at the satellite), incidence angle (at the ground). Cells stretching near the vertical; the Sentinel-1 band 29° to 46°.'),
    ('C · The Doppler effect', 'T2, c1 to c5', 'c2', 'A satellite passing a ground point; a siren icon. A graph of the shift against position: positive ahead, zero abeam, negative behind, a nearly straight line. f_D = 2·v_r / λ with its symbols; "600 Hz of 5.4 GHz". Each point tagged by its own shift, beside a chirp tagged by frequency. A book-note card: gravity crossed out, "43 m" small, "rate of change of range".'),
    ('D · The synthetic aperture', 'T3, d1 to d5', 'd2', 'The satellite at several places along a 3.8 km stretch, all beams on one point; "about half a second, hundreds of pulses". The echoes combined, shift and phase corrected: one long dashed antenna. Two comparisons: farther away, beam and aperture grow together; a smaller antenna, a wider beam, a longer aperture. δ_az ≈ D / 2: Sentinel-1 about 6 m, 5 m after processing; a tiny antenna collecting little.'),
    ('E · The swath from orbit', 'T4, e1 to e3', 'e2', "A globe with Sentinel-1's polar track (693 km, 12 days, 6 with two satellites). The swath to the right of the track: east of it going north, west going south. A flooded river at night under cloud, imaged on the next pass."),
    ('F · Three things to take away; the next topic', 'T5, f1 to f4, END', 'f1', '"Three things to take away" with a mini side-looking cross-section, a mini Doppler line, and a mini synthetic aperture; then a SAR image strip with a mountain leaning, black water and a bright city: "Topic 5".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', '1951: an engineer at Goodyear proposed a short antenna that moves (row a1)', '1951', 'Chapter 10, topic 4', 'Fact log f7', ''),
    ('f2', 'SAR = synthetic aperture radar; aperture is the antenna, synthetic is its simulated length (row a2)', '', 'Chapter 10, topic 4', '', ''),
    ('f3', 'Seasat, June 1978, the first civilian SAR in space, 105 days; dozens of civilian SAR satellites today, some under 100 kg (row a3)', '', 'Chapter 10, topic 4 (table)', 'Fact log f8, f41', ''),
    ('f4', 'Straight down there are two points at every range; SAR looks sideways (rows b1, b2)', '', 'Chapter 10, topic 4; misconception m-sar-looks-down', '', ''),
    ('f5', 'Slant range, ground range, look angle at the satellite, incidence angle at the ground (row b3)', '', 'Chapter 10, topic 4', '', 'The incidence angle is a little larger than the look angle because the Earth curves (on screen only).'),
    ('f6', 'Sentinel-1 wide mode: incidence 29° to 46° (row b4)', '29.1° to 46.0°', 'Chapter 10, topic 4', 'Fact log f29', ''),
    ('f7', 'Doppler: higher frequency as the range shrinks, lower as it grows; positive, zero, negative, nearly linear (rows c1, c2)', '', 'Chapter 10, topic 4', '', ''),
    ('f8', 'f_D = 2·v_r / λ; Sentinel-1 up to about 600 Hz of 5.4 GHz (row c3)', '', 'Chapter 10, topic 4', 'Fact log f36, f28', ''),
    ('f9', "The course book's explanations are corrected: the satellite moves only about 43 m during the round trip; the shift is geometry (row c5)", '43 m', 'Chapter 10, topic 4 (הבדל מספר הקורס); misconception m-doppler-flight', 'Computed: 7,510 m/s × 5.67 ms', ''),
    ('f10', 'A point stays in the beam over λR/D of orbit: 3.8 km for Sentinel-1 at 850 km, about half a second, hundreds of pulses (row d1)', '', 'Chapter 10, topic 4', 'Fact log f35, f33', ''),
    ('f11', 'The processor corrects shift and phase: a synthetic aperture 3.8 km long (row d2)', '', 'Chapter 10, topic 4; misconception m-sar-big-antenna', '', ''),
    ('f12', 'Resolution does not depend on range; a smaller antenna is sharper; δ_az ≈ D / 2 (rows d3, d4)', '', 'Chapter 10, topic 4; misconception m-smaller-worse', 'Fact log f34', ''),
    ('f13', 'Sentinel-1: about 6 m, 5 m stated after processing; a tiny antenna collects too little echo (row d5)', '', 'Chapter 10, topic 4', '', ''),
    ('f14', 'Sentinel-1: 693 km, polar, repeat 12 days, 6 days with 1C and 1D (row e1)', '', 'Chapter 10, topic 4', 'Fact log f27, f31', ''),
    ('f15', 'Right-looking: ascending pass east of the track, descending west; each place seen from west and east (row e2)', '', 'Chapter 10, topic 4', 'Fact log f50', ''),
    ('f16', 'SAR does not wait for a clear day: a flood on a rainy night is imaged on the next pass (row e3)', '', 'Chapter 10, topic 4', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:44, Hebrew 4:24 by word count; 512 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '5 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

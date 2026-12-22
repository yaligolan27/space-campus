TITLE = 'סיכום נושא 3: רזולוציה (Chapter 10, topic 3 summary video)'
DATE = '2026-12-22'
META_ID = 't3'
POSTER = 'pulse compression: a long chirp whose frequency rises along it (a stretched wave, colour shifting from red to violet) and, after correlation, one narrow peak, with the formula ΔR = c / (2B)'
POSTER_ROW = ('b3', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It sums up topic 3 in the topic's order: range resolution of a simple pulse (half the pulse length, cτ/2) and its energy wall; the chirp and pulse compression, ΔR = c/(2B), with Sentinel-1's numbers; azimuth resolution of a real antenna, R·λ/D, and why it grows with distance; the phased array; the 15 km antenna.",
    'It names the misconceptions: a short pulse is not the only way to resolution; a longer chirp adds energy, not sharpness; azimuth resolution is not fixed like a camera pixel; a phased array does not turn mechanically, and steering does not narrow the beam.',
    "It uses the chapter's names (chapter authors' note): מפתח is the antenna's size D; the angle λ/D is רוחב אלומה. Row c5 says that the course book calls the angle מפתח האנטנה.",
    'It ends with three takeaways and the bridge to topic 4: a 12 m antenna that mimics one kilometres long.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Topic 3 · Summary", the title "Resolution" and the question "How close can two targets be, and still look like two?"'),
    ('A · Range resolution', 'a1 to a4', 'a2', 'Two walls labelled "range" and "azimuth". Two targets on one line from the radar; their echoes as green and orange blocks on a time strip, overlapping into one lump, then separating when the targets are half a pulse length apart (the second echo\'s extra path drawn twice). ΔR = c·τ / 2 "= the blind range". Readouts: 1 µs gives 150 m (a plane, not a building); 1 m needs 6.7 ns; an energy bar shrinking 150 times into noise.'),
    ('B · Chirp and pulse compression', 'T1, b1 to b5', 'b2', 'A long pulse whose frequency rises (a bird icon for the name). Correlation with a copy sliding past the echo: off-shift the sum stays near zero, at the exact shift one narrow peak. The formula ΔR = c / (2B) with B as the swept span. Sentinel-1 chips: 100 µs = 30 km of wave, 100 MHz gives 1.5 m. A longer chirp makes the peak taller, not narrower.'),
    ('C · Azimuth resolution', 'T2, c1 to c6', 'c2', 'Two targets side by side at one range; a beam of width λ / D spreading with distance into a footprint. δ_az = R · λ / D with each symbol lit. Sentinel-1: 12.3 m, 5.5 cm, 850 km: a 3.8 km footprint over a village. Two ranges side by side: range resolution the same, azimuth twice as coarse at twice the distance. A names card: D = מפתח (aperture), λ / D = רוחב אלומה. Two limits: short waves stop at the cloud; the antenna must fit the rocket fairing.'),
    ('D · Phased array; the 15 km antenna', 'T3, d1 to d4', 'd1', 'A row of small elements, each wavelet a little later than its neighbour: the wavefront tilts and the beam turns, nothing moves. Sentinel-1 steering about 25° in elevation; the beam width unchanged. The sum 500 km × 0.03 m / 1 m = 15 km, drawn as an antenna stretching off screen beside a 12 m reflector (NISAR, Biomass) and a satellite moving at 7.5 km/s.'),
    ('E · Three things to take away; the next topic', 'T4, e1 to e4, END', 'e1', '"Three things to take away" with a mini pulse and its half-length, a mini chirp peak, and a mini footprint; then a short antenna moving along an orbit tracing a long dashed one: "Topic 4".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', 'Resolution: the smallest gap at which two points still look like two; two walls, energy in range and size in azimuth (row a1)', '', 'Chapter 10, topic 3', '', ''),
    ('f2', 'Two echoes separate if the targets are at least half a pulse length apart: ΔR = c·τ / 2, the same formula as the blind range (rows a2, a3)', '', 'Chapter 10, topic 3', 'Fact log f21', ''),
    ('f3', '1 µs gives 150 m; one metre needs 6.7 ns; a pulse 150 times shorter carries 150 times less energy (rows a3, a4)', '6.67 ns', 'Chapter 10, topic 3', 'Fact log f21', ''),
    ('f4', 'A chirp (LFM): the frequency rises at a steady rate along the pulse; correlation with a copy compresses it to a narrow peak (rows b1, b2)', '', 'Chapter 10, topic 3 and chapter 9 (correlation)', '', 'LFM means the frequency changes linearly (chapter note), not the wavelength.'),
    ('f5', 'After compression ΔR = c / (2B); the pulse duration leaves the formula (row b3)', '', 'Chapter 10, topic 3', 'Fact log f21', ''),
    ('f6', 'Sentinel-1: pulses up to 100 µs (30 km of wave in the air), up to 100 MHz: 1.5 m (row b4)', '', 'Chapter 10, topic 3', 'Fact log f22, f28', ''),
    ('f7', 'A longer chirp adds energy (signal to noise), not sharpness (row b5)', '', 'Chapter 10, topic 3; misconception m-longer-chirp-better, m-short-pulse-only', '', ''),
    ('f8', 'Beamwidth about λ / D; azimuth resolution of a real antenna R · λ / D (rows c1, c2)', '', 'Chapter 10, topic 3', 'Fact log f10, f24', ''),
    ('f9', 'Sentinel-1: 12.3 m, 5.5 cm, at 850 km: a 3.8 km footprint (row c3)', '3.83 km', 'Chapter 10, topic 3', 'Fact log f33', ''),
    ('f10', 'Range resolution does not depend on distance; azimuth resolution does: twice as far, twice as coarse (row c4)', '', 'Chapter 10, topic 3; misconception m-azimuth-fixed', '', ''),
    ('f11', 'Names: the antenna size D is מפתח; the course book calls the angle λ / D מפתח האנטנה, the chapter calls it רוחב אלומה (row c5)', '', 'Chapter 10, topic 3 (הבדל מספר הקורס)', '', "Chapter authors' note."),
    ('f12', 'Improving: shorter waves stop passing clouds; the antenna must fit a rocket (row c6)', '', 'Chapter 10, topic 3', '', ''),
    ('f13', 'A phased array turns the beam by a phase difference between elements; nothing moves (row d1)', '', 'Chapter 10, topic 3; misconception m-phased-moves', 'Fact log f52', ''),
    ('f14', "Sentinel-1's antenna is a phased array steering about 25° in elevation; steering does not narrow the beam (row d2)", 'about 25°', 'Chapter 10, topic 3', 'Fact log f28', ''),
    ('f15', '500 km × 0.03 m / 1 m = 15 km of antenna (row d3)', '15 km', 'Chapter 10, topic 3', 'Fact log f25', ''),
    ('f16', 'The largest SAR antennas today are 12 m reflectors (NISAR, Biomass); the satellite flies at 7.5 km/s (row d4)', '', 'Chapter 10, topic 3', 'Fact log f37, f43, f33', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:32, Hebrew 4:16 by word count; 496 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '5 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

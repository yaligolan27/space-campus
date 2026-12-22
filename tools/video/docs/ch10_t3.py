TITLE = 'סיכום נושא 3: רזולוציה (Chapter 10, topic 3 summary video)'
DATE = '2026-12-22'
META_ID = 't3'
POSTER = 'pulse compression: a chirp whose wave goes from red (low) to violet (high), its sweep on a frequency graph with the bandwidth B marked, an arrow to one narrow green peak, and the formula ΔR = c / 2B'
POSTER_ROW = ('b3', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 3 in the topic's order: range resolution of a simple pulse (half the pulse length, cτ/2) and its energy wall; the chirp and pulse compression, ΔR = c/(2B), with Sentinel-1's numbers; azimuth resolution of a real antenna, R·λ/D, and why it grows with distance; the phased array; the 15 km antenna.",
    'It names the misconceptions: a short pulse is not the only way to resolution; a longer chirp adds energy, not sharpness; azimuth resolution is not fixed like a camera pixel; a phased array does not turn mechanically, and steering does not narrow the beam.',
    "It uses the chapter's names (chapter authors' note): מפתח is the antenna's size D; the angle λ/D is רוחב אלומה. Row c5 says that the course book calls the angle מפתח האנטנה.",
    'It ends with three takeaways and the bridge to topic 4: a 12 m antenna that mimics one kilometres long.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'A real radar picture of ships off a port (Sentinel-1), blurred, sharpens until two neighbouring ships stand apart, with a gap and "?". Kicker "Chapter 10 · Topic 3 · Summary", the title "Resolution" and the question "How close can two targets be, and still look like two?"'),
    ('A · Range resolution', 'a1 to a4', 'a2', 'Two blurred points move apart until their curve shows two peaks: "resolution", "still two". Then a radar seen from above and two arrows, "along the range" and "across", each stopped by a brick wall. Two planes on one line from a dish: a pulse goes out, two echoes return and draw a time strip, "one lump"; at half a pulse apart they separate, with the way "there" and "and back" laid on the pulse. ΔR = c·τ / 2 over two cards, range resolution and blind range. 1 microsecond over an aerial photo, to scale: 150 m, "two planes" yes, "buildings" no. The pulse shrinks to 6.7 nanoseconds, energy "150 times less", and the echo sinks into the noise.'),
    ('B · Chirp and pulse compression', 'T1, b1 to b5', 'b2', 'A long pulse turns into a chirp, red (low) to violet (high), with a small bird and the line of frequency against time. A copy slides past the echo and the computed correlation is drawn under it: near zero, then one narrow peak where the frequencies match. The bandwidth B grows and the peak narrows: ΔR = c / 2B; τ is "free for energy". Sentinel-1 over a real satellite picture of a port: up to 100 µs = 30 km of wave, to scale, up to 100 MHz, 1.5 m. Three cards: a chirp, twice as long (taller), twice the bandwidth (sharper).'),
    ('C · Azimuth resolution', 'T2, c1 to c6', 'c2', 'Two ships at the same range: the echoes return together, only the direction differs; the beam is λ / D wide. A satellite over real ground with its footprint, and R · λ / D built symbol by symbol. Sentinel-1: 850 km × 5.5 cm / 12.3 m = 3.8 km, the footprint to scale over a real village. R and 2R: in range the same, across twice as coarse. A names card: D = aperture; λ / D is "antenna aperture" in the course book and "beamwidth" here. Two cards: a shorter wave is stopped by the cloud, a bigger antenna must fit the rocket.'),
    ('D · Phased array; the 15 km antenna', 'T3, d1 to d4', 'd1', 'Twelve elements and the sum of their waves, computed: a phase dial under each one turns a little more than its neighbour, the wavefront tilts, "nothing moves". Sentinel-1 swings its beam over about 25 degrees in elevation; three beams, "the same width". "The wall": D = 500 km × 3 cm / 1 m = 15 km, an antenna to scale beside a real city. A 12 m mesh reflector (NISAR, Biomass), "the largest today"; then a satellite flies the same 15 km at its true speed, 7.5 km a second.'),
    ('E · Three things to take away; the next topic', 'T4, e1 to e4, END', 'e1', 'Three cards that open in turn: a simple pulse, c·τ / 2, "sharp, but weak"; a compressed chirp, c / 2B, "its length is free"; a real antenna, R · λ / D, "kilometers of antenna". Then "Topic 4": a satellite with a 12 m antenna leaves its places along the orbit, their lines to one point take the Doppler colours, and they join into one long antenna: "Synthetic aperture radar".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). The symbols ΔR, c, τ, B, R, λ, D and the names Sentinel-1, NISAR, Biomass and chirp stay in Latin letters in both; numbers with units are written in Hebrew in the Hebrew version, also inside the formulas, which always run left to right. Cards and text blocks follow the reading order; radars, ground, maps, waves and graphs are not mirrored, and the radar is always on the left. In a chirp the colour is the frequency, red (low) to violet (high). Computed, not sketched: the matched filter of the chirp, the field of the phased array, the blur of two points, the footprints. Drawings that are not to scale say so on screen."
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
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

TITLE = 'סיכום נושא 5: פענוח תמונת SAR (Chapter 10, topic 5 summary video)'
DATE = '2026-12-22'
META_ID = 't5'
POSTER = "a mountain cross-section to scale with the radar's rays coming from the left and equal-range arcs dropping every point onto the image strip below: the peak lands before the base (layover), the front slope is a short bright band and the back slope a black shadow"
POSTER_ROW = ('d1', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It sums up topic 5 in the topic's order: the image is ordered by distance (and Doppler), so what is nearer the radar appears first; radar shadow; foreshortening; layover and the trade-off of the incidence angle; what makes a pixel bright (roughness relative to the wavelength, shape, moisture, double bounce); speckle and multiple looks.",
    'It names the misconceptions: a SAR image is not a black-and-white photo; a mountain leans toward the radar, not away from it; a radar shadow holds no information; calm water is black, not bright.',
    'It ends with three takeaways and the bridge to topic 6 (polarization and phase).',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 10 · Topic 5 · Summary", the title "Reading a SAR image" and the question "Why does a mountain lean toward the radar, and what makes a pixel bright?"'),
    ('A · The image is ordered by distance', 'a1, a2', 'a2', 'A SAR image tile beside a photo-like frame, then its two axes labelled "Doppler" (along the track) and "distance" (across). A tower: its top nearer the satellite than its base, dropped by an equal-range arc onto the image before the base. The rule card "nearer appears first".'),
    ('B · Shadow', 'T1, b1 to b3', 'b1', 'The mountain cross-section to scale, rays from the left at 40° incidence (50° from the horizon); the back slope at 53° unlit, its strip in the image solid black. A sun-shadow card with sky light against a radar-shadow card with only noise. The rays steepen to 30° incidence (60°): the shadow strip shrinks to nothing; a second radar from the other side lights the back slope.'),
    ('C · Foreshortening', 'T2, c1 to c3', 'c1', 'The front slope 2.8 km on the ground squeezed into under 1 km on the strip; the strip brightens as the energy gathers. The slope tilted to equal the incidence angle: every point at one range, the strip collapses to a line.'),
    ('D · Layover and the look angle', 'T3, d1 to d3', 'd1', 'The slope steepens past the ray: the arcs cross, the peak lands before the base (about 1.5 km at 25°). A building 80 m tall lying 114 m toward the radar with a 56 m shadow behind and a bright line at its foot, beside an oblique photo leaning the other way. A slider of incidence from small (little shadow, much layover) to large (the reverse) with the Sentinel-1 band 29° to 46°.'),
    ('E · What makes a pixel bright', 'T4, e1 to e5', 'e2', 'Surface tiles with an incoming ray and the backscatter arrow: calm water (mirror, all forward, black); ripples about 1 cm (some back); a flood map, black over a once-bright field; an oil slick dark on rough sea; a ploughed field in C (bright) against L (darker); a forest with rays bouncing inside (volume); wet against dry soil; a wall and ground corner returning straight back (double bounce), and a city block glowing.'),
    ('F · Speckle and multiple looks', 'T5, f1, f2', 'f1', 'An even field up close, mottled. Inside one cell, many small arrows (one per scatterer) adding to a thick sum arrow; one moves a millimetre and the sum jumps. The aperture split into looks; averaged images smoother as N goes 1, 4, 16, with the pixel growing; the rule 1 / √N.'),
    ('G · Three things to take away; the next topic', 'T6, g1 to g4, END', 'g1', '"Three things to take away" with a mini layover cross-section, mini surface tiles, and a mini speckle patch; then a wave vibrating in one plane and a phase dial: "Topic 6".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT). Symbols and units in formulas (R, c, t, τ, λ, D, B, v, σ, G, PRF, µs, ns, km, m, cm, Hz, dB) and the names SAR, InSAR, NEXRAD, Sentinel-1, TerraSAR-X, NISAR, Biomass, ICEYE, SRTM and the channels HH, HV, VH, VV stay in Latin letters in both, as in the chapter. Reading-order layouts (title cards, lists, takeaways) mirror in Hebrew; diagrams, cross-sections, maps and graphs do not. No lone degree sign, ≥ or arrow character next to Hebrew text: angles are written with the word for degrees in Hebrew labels."
FACTS = [
    ('f1', 'Each pixel is placed by Doppler and slant range; the radar does not know height (row a1)', '', 'Chapter 10, topic 5; misconception m-sar-photo', '', ''),
    ('f2', "A tower's top is nearer than its base and appears first; nearer appears first (row a2)", '', 'Chapter 10, topic 5', '', ''),
    ('f3', 'At 40° incidence the ray descends 50° from the horizon; a 53° back slope is in shadow, black (row b1)', '', 'Chapter 10, topic 5 (simulation t5-relief)', 'Fact log f51', ''),
    ('f4', 'A radar shadow has no sky light: no echo, no information, only receiver noise (row b2)', '', 'Chapter 10, topic 5; misconception m-shadow-dim', '', ''),
    ('f5', 'At 30° incidence the ray descends at 60° and the shadow is gone; the other pass lights the slope (row b3)', '', 'Chapter 10, topic 5', 'Fact log f50', ''),
    ('f6', 'The front slope, 2.8 km on the ground, takes under 1 km of the image, and is bright (rows c1, c2)', '', 'Chapter 10, topic 5', '', "The chapter's 2,000 m variant (under 0.5 km) is left to the page."),
    ('f7', 'A slope equal to the incidence angle falls into a single line (row c3)', '', 'Chapter 10, topic 5', 'Fact log f51', ''),
    ('f8', 'Steeper: layover, the peak before the base, about 1.5 km at 25° incidence (row d1)', '1.5 km', 'Chapter 10, topic 5', '', ''),
    ('f9', 'An 80 m building lies up to 114 m toward the radar, with a 56 m shadow (row d2)', '114 m; 56 m (at 35°)', 'Chapter 10, topic 5 (simulation t5-relief, building)', 'Computed: 80 / tan 35° = 114; 80 × tan 35° = 56', 'Misconception m-layover-away.'),
    ('f10', 'Small incidence: little shadow, much foreshortening and layover; large: the reverse; Sentinel-1 29° to 46° (row d3)', '', 'Chapter 10, topic 5', 'Fact log f29', ''),
    ('f11', 'Brightness is backscatter, not colour or heat: roughness relative to the wavelength, shape, moisture (row e1)', '', 'Chapter 10, topic 5', '', ''),
    ('f12', 'Calm water is a mirror, black; wind ripples about 1 cm roughen it (row e2)', 'about 1 cm', 'Chapter 10, topic 5; misconception m-water-bright', '', ''),
    ('f13', 'A flood is black where a field was bright, also at night in a storm; oil calms the ripples, a dark patch (row e3)', '', 'Chapter 10, topic 5', '', ''),
    ('f14', 'A ploughed field is darker in L (24 cm) than in C; volume scattering in a forest (row e4)', '', 'Chapter 10, topic 5', 'Fact log f9, f45', 'The Rayleigh rule (0.47 cm in X, 0.85 in C, 3.7 in L at 35°) is left to the page.'),
    ('f15', 'Wet ground returns more; a wall and the ground make a double bounce, like the corner reflector; cities shine (row e5)', '', 'Chapter 10, topic 5', '', ''),
    ('f16', 'Speckle: many scatterers per cell in random phase; a millimetre move makes the brightness jump (row f1)', '', 'Chapter 10, topic 5', '', ''),
    ('f17', 'N looks reduce speckle by √N: 4 halve it, 16 quarter it, the pixel grows 16 times (row f2)', '', 'Chapter 10, topic 5', 'Fact log f49', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:44, Hebrew 4:20 by word count; 504 Hebrew words in say); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings, letter names in acronyms (פִּי אָר אֶף) and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '5 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

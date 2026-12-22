TITLE = 'סרטון פתיחה: מה קורה בין הבקשה לצילום לבין התמונה על המסך? (Chapter 13 opening video)'
DATE = '2026-12-22'
META_ID = 'opening'
POSTER = 'the mission chain drawn as a row of links from a flooded river to a map on a screen: request, plan, uplink over a station, the satellite imaging alone, a dish near the pole receiving the bits, computers, and the map with the water edges, blocked roads and cut-off villages'
POSTER_ROW = ('b5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It opens the last chapter with the chapter's own story: a river floods in the morning, by noon an emergency authority asks for a map, and by evening the map from satellite images is on the rescue teams' screens.",
    "It walks the chain between the request and the map, link by link, as the chapter's opening tells it, and says that every link is a topic of the course.",
    "It asks the chapter's six questions, one per topic and in the order of the topics, so the questions are the map of the chapter; then what the learner will be able to do, what the chapter rests on (chapters 3, 4, 9 and 10), and how long it takes.",
    'It ends with the bridge to topic 1: what does a station do in the few minutes a satellite is overhead?',
]
SCENES = [
    ('Title and hook', 'S0, s1, a1 to a3', 's1', 'Kicker "Chapter 13", the title "The ground station and the mission chain". A river over its banks in the morning; a clock to noon and a request card; evening, a map on a screen with the water edges, blocked roads and cut-off villages; a satellite far above, "hundreds of kilometres".'),
    ('A · The chain', 'T1, b1 to b5', 'b1', 'The chain builds link by link from left to right: a planner with passes over the area; commands going up in a few minutes of contact over a station; the satellite imaging alone and storing; a dish near the North Pole tracking it and catching the bits; computers turning bits into a corrected image on a map. Each link lights with the course chapters behind it.'),
    ('B · Six questions, six topics', 'T2, c1 to c7', 'c1', 'Six numbered question cards, each with a small picture of its topic: the station in a pass and survival first; a dish hearing a whisper; a dish following a satellite across the sky; a link budget that closes or not; stations near the poles and antennas around the world; the chain with a clock over its slowest link.'),
    ('C · What you will be able to do; the first topic', 'T3, d1 to d5, END', 'd1', 'Goal chips (two channels, gain and beamwidth, a link budget in decibels, station types, the chain and its slow link); the prerequisite chapters 3, 4, 9 and 10 with their concepts; every chapter of the course pointing into this one; "about two hours, and an hour for the practice tests"; then the card "Topic 1: the ground station".'),
]
SCREEN_NOTE = 'Two versions: every word on screen comes from the video\'s dictionary (English strings in the code, Hebrew from DICT); symbols inside formulas (G, η, π, D, λ, L, d, e, θ, Eb/N0, G/T) and the names S, X, Ka, UHF, TT&C, CCSDS, TLE, EIRP, dBi, dBm, UTC, GPS, GNSS, L0, L1A, L1B, L1C, L2A, GCS, GRS, SOP, UCS, ESTRACK, DSN, EDRS, SatNOGS and UNOOSA stay in Latin letters in both, as in the chapter; outside a formula a unit is a word (\'dB\' / \'דציבל\', \'km\' / \'ק"מ\', \'Mbit/s\' / \'מגה-ביט בשנייה\'). Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, lists, tables, side-by-side panels, the takeaways and the next-topic card. Diagrams, maps and graphs are not mirrored: a map has north up and east to the right, the sky dome has north up with the zenith in the centre, time and distance grow to the right, power and decibels grow upward, and the mission chain runs from the request on the left to the product on the right in both versions. A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written (\'מעלות\') or the arrow is drawn.'
FACTS = [
    ('f1', "A river in Europe floods in the morning; by noon the local emergency authority asks for a map; by evening it is on the rescue teams' screens (water edges, blocked roads, cut-off villages), built from satellite images taken that day from hundreds of kilometres up (s1 to a3)", 'statement', 'Chapter 13 opening (content/opening.html)', '', 'The opening names no satellite or station; the video does not either.'),
    ('f2', 'The chain: who passes when; commands uploaded in a few minutes of contact over a station; the satellite images alone and stores; over another station, perhaps near the North Pole, a dish tracks it and receives the bits; computers make, correct and map the image; every link is a topic of the course (b1 to b5)', 'statement', 'Chapter 13 opening', '', ''),
    ('f3', 'The six questions, one per topic, in topic order (c2 to c7)', 'statement', 'Chapter 13 opening, third paragraph; data/00-meta.json topics', '', ''),
    ('f4', 'What the learner will be able to do (d1, d2)', 'statement', 'Chapter 13 opening, "מה תדע לעשות בסוף הפרק"', '', ''),
    ('f5', 'Prerequisites: chapters 3, 4, 9 and 10, each concept with a reminder line; the chapter points back to every chapter before it (d3, d4)', 'statement', 'Chapter 13 opening, "מה צריך לדעת לפני"', '', ''),
    ('f6', 'About two hours of text and demos, about half an hour for the six topic practice tests and half an hour for the final practice test (d4)', '2 h; 1 h', 'Chapter 13 opening, "כמה זמן"', '', 'The video says "an hour more for the practice tests".'),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json, sims/*.js and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 2:59, Hebrew 2:22 by word count); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '4 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

TITLE = 'סרטון פתיחה: איך לוויין אומר לך איפה אתה? (Chapter 11 opening video)'
DATE = '2026-12-22'
META_ID = 'opening'
POSTER = "the two ways side by side: a phone that only listens to satellites broadcasting the time and their position, and the boat's beacon whose signal reaches three satellites at slightly different times"
POSTER_ROW = ('b5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It opens with the story the chapter's opening page tells: a fishing boat at night with a dead engine, a beacon the size of a phone, and a rescue center that within minutes knows there is distress and within a quarter of an hour knows where, to a few kilometers.",
    'It shows the two ways the position can arrive: the beacon (or any phone) has a navigation receiver that only listens to dozens of satellites broadcasting the time and their position; or the beacon only transmits and satellites that hear it at slightly different times find it from the differences.',
    'It states the one idea under both (a radio signal moves at the speed of light, so time is distance: a microsecond is 300 m, so meters need billionths of a second), then lists the five questions of the five topics.',
    'It ends with what the learner will be able to do, what the chapter rests on (medium orbits, GPS time, correlation and arrival time, Doppler), and the question that opens topic 1.',
]
SCENES = [
    ('Title and hook', 'S0, s1', 's1', 'A night sea, the coast far away, a small fishing boat whose engine dies while water comes in.'),
    ('A · A beacon, minutes, a point on the map', 'a1 to a4', 'a3', 'The beacon the size of a phone starts to flash; a stopwatch runs and a rescue center hundreds of km away gets the alert; before a quarter of an hour a pin drops with a ring of a few km; with a receiver in the beacon the ring shrinks.'),
    ('B · Two ways to the position', 'T1, b1 to b5', 'b5', "Two panels. Way 1: a receiver that sends nothing and listens to satellites about 20,000 km up broadcasting time and position; three circles cross at it; a phone's dot of a few meters. Way 2: the beacon only transmits; its ring reaches satellites A, B, C at different moments; the differences lead back to it."),
    ('C · Time is distance', 'T2, c1 to c3', 'c1', "A wavefront along a ruler, 'time is distance'; one microsecond and 300 m; a map dot of a few meters beside a clock readout glowing in its ninth decimal."),
    ('D · The five questions', 'T3, d1 to d6', 'd3', 'A staircase of five steps becomes a list of five questions, one glyph each: crossing circles, a wrong clock and four satellites, a wandering dot, a centimeter ruler and four system badges, a transmitter that does not say when.'),
    ('E · What you will be able to do; into topic 1', 'T4, e1 to e5, END', 'e5', "Four skill tiles, four reminder tiles of earlier chapters, the drawer 'for those who want', and the foggy map with one tower and the boat: where are you?"),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English and Hebrew); the names GPS, GLONASS, Galileo and BeiDou and the symbols of formulas stay in Latin letters in both, as in the chapter. Layouts that follow reading order are mirrored with X(): the kicker, chips and readouts beside a picture, the two panels of scene B (way 1 at the reading-order start), the list of questions, the tiles. The pictures themselves are not mirrored: the map keeps the coast where it is, the sky keeps the satellites above. Numbers on screen are the chapter's own; no lone degree sign, \"≥\" or arrow character stands beside Hebrew."
FACTS = [
    ('f1', 'A small fishing boat far from shore at night, engine dead, water coming in; the fisherman switches on a distress beacon the size of a phone (rows s1, a1)', 'the story of the chapter', 'Chapter 11, content/opening.html (first paragraph)', '', 'The story is the chapter\'s; the video adds no place or date.'),
    ('f2', 'Within minutes a rescue center hundreds of kilometers away knows there is distress; within less than a quarter of an hour it knows where, to within a few kilometers; with a navigation receiver in the beacon, more precisely (rows a2 to a4)', 'minutes; under 15 minutes; a few km', 'Chapter 11, content/opening.html', 'Fact log f38 (MEOSAR: detection within about 5 minutes, location within 10 minutes in 95% of cases), f50 (within 5 km)', ''),
    ('f3', 'Two ways: the beacon has a navigation receiver, like every phone; or it only transmits and satellites find it from the differences in arrival (rows b1, b4, b5)', 'two ways', 'Chapter 11, content/opening.html (second paragraph)', 'Topic 5 (content/topic-05.html)', ''),
    ('f4', 'A navigation receiver sends nothing; it listens to dozens of satellites about 20,000 km up that broadcast the time and their position (row b2)', 'about 20,000 km', 'Chapter 11, content/opening.html; data/00-meta.json (opening outline, "20 אלף ק״מ")', 'Fact log f3 (GPS at about 20,200 km)', 'The course book difference of topic 1 (the receiver does not transmit) is already in this sentence.'),
    ('f5', 'A phone knows where it is to within a few meters (row b3)', 'about 4.9 m in open sky', 'Fact log f12', 'Chapter 11, topic 3 (about five meters)', ''),
    ('f6', 'A radio signal travels at the speed of light, so time is distance; in one microsecond light covers 300 m; meters need billionths of a second (rows c1 to c3)', '299,792.458 km/s; 299.8 m per microsecond', 'Fact log f1, f2', 'Computed: 299,792.458 km/s × 10⁻⁶ s = 299.8 m', ''),
    ('f7', 'Five topics: distance from arrival time; the clock bias and four satellites; error sources and geometry; corrections and the systems; locating transmitters (rows d1 to d6)', 'the five topics', 'Chapter 11, content/opening.html (the topic list); data/00-meta.json', '', ''),
    ('f8', 'By the end: compute a distance from an arrival time, explain why a receiver only listens, judge a position from the layout of the satellites, say how many receivers locate a transmitter (rows e1, e2)', 'the objectives', 'Chapter 11, content/opening.html ("מה תדע לעשות בסוף הפרק")', '', ''),
    ('f9', 'It rests on chapters 2 and 4 (medium orbits), 6 (GPS time), 9 (correlation and arrival time) and 10 (the Doppler effect); simple arithmetic is enough and the algebra waits in the deepening boxes (rows e3, e4)', 'prerequisites', 'Chapter 11, content/opening.html ("מה צריך לדעת לפני")', '', 'The page also names chapter 1 (a distance leaves a ring); the video leaves it out for length.'),
    ('f10', 'Topic 1 starts from one tower: if you know how far you are from it, where are you? (row e5)', 'the opening question of topic 1', 'Chapter 11, content/topic-01.html (first section)', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/opening.html, data/00-meta.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 3:20, Hebrew 2:39 by word count); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '4 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

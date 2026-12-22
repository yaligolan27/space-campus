TITLE = 'סיכום נושא 1: סקאלות זמן ופורמטי זמן (Chapter 6, topic 1 summary video)'
DATE = '2026-12-22'
META_ID = 't1'
POSTER = 'three clock dials side by side (UT1 the Earth, TAI the atom, UTC the compromise) over the staircase of leap seconds climbing to the 37-second gap, with the flat end of the staircase at 20 May 2027'
POSTER_ROW = ('b5', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It sums up topic 1 in the topic's order: why a clock error is a position error, the difference between a time scale and a time format, the Earth's clock (UT1), atomic time (TAI), the compromise (UTC) with its leap seconds and the decision to stop them in 2027, GPS time, and the formats local time, JD and MJD.",
    'Every offset is built from its parts: 10 seconds at the start plus 27 leap seconds = 37 s between TAI and UTC; 37 minus 19 = GPS 18 s ahead of UTC; MJD = JD minus 2,400,000.5, with the worked example 10 January 2000 09:00 = MJD 51,553.375 (the course book\'s 8.875 is days since J2000).',
    'It corrects the misconceptions the topic targets: the Earth is not a clock that keeps slowing down, it is already slow; UTC is not London\'s clock but an atomic clock shifted by whole seconds; the GPS week rollover is a fault of the format, not of the scale.',
    'It ends with the three takeaways of the topic and the bridge to topic 2: the agreed clock leaves the question of what the Earth turns relative to, the Sun or the stars, four minutes apart.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 6 · Topic 1 · Summary", the title "Time scales and time formats" and the question "Which clock sets the time, when the Earth itself is not exact?"'),
    ("A · Scale and format; the Earth's clock (UT1)", 'a1 to a5', 'a3', 'The ground track with the satellite sweeping 7 km a second; a stopwatch at one millisecond and a 7 m bar. Two cards: "scale: how we measure" (a ruler and a start mark) and "format: how we display" (the same moment as a calendar date and as a number). The Earth as a clock face, one turn = 86,400 s; a day that is 1 to 2 ms too long, the surplus piling up to a whole second in under two years; a sloped line (already slow) beside a curve (slowing down), the curve struck through.'),
    ('B · The atomic clock (TAI) and the compromise (UTC)', 'T1, b1 to b7', 'b5', 'A cesium atom glyph and a wave with "9,192,631,770 cycles = 1 s". The TAI line pulls away from the Earth\'s line to 37 s. UTC as a staircase that follows the atomic slope and steps back by one second whenever the gap reaches 0.9 s: 10 s at the start, 27 steps, 37 s; the clock "23:59:60" with a crashing-software glyph; the staircase goes flat from 20 May 2027. A London clock struck through; "atomic, shifted by whole seconds".'),
    ('C · GPS time', 'T2, c1 to c6', 'c3', 'A fourth dial, GPS: atomic and continuous, started on 6 January 1980, a fixed 19 s behind TAI. The subtraction 37 - 19 = 18 on a bar. The ground track with the footprint 127 km from the target. A ten-bit counter of weeks rolling over at 1,024 (almost 20 years); the rollovers of 1999 and 2019 and the next one in 2038, a "scale: fine / format: fault" pair of chips.'),
    ('D · Time formats: local time, JD and MJD', 'T3, d1 to d6', 'd4', 'A world strip with UTC and the Israeli offset (+2 in winter, +3 in summer). A number line of days: JD counting days with a fraction; MJD = JD - 2,400,000.5 starting at midnight. The worked example 10 January 2000 09:00: midnight = 51,553; 9/24 = 0.375; 51,553.375. A note card: the course book\'s 8.875 is the days since J2000 (noon, 1 January 2000), not the MJD.'),
    ('E · Three things to take away; the next topic', 'T4, e1 to e5, END', 'e1', '"Three things to take away" with the three dials, the GPS +18 s chip, and a scale/format pair with an MJD number. Then the Earth turning once against a star and against the Sun, four minutes apart, and the card "Next topic: the Earth\'s rotation and a fixed direction".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); the names UT1, TAI, UTC, GPS, JD, MJD and J2000 stay in Latin letters in both, as in the chapter; dates and clock times are written per language through one helper ('10 January 2000' / '10 בינואר 2000'; clock times as 08:30:18 in both). Layouts that follow reading order are mirrored with X(): the title card, the clock dials in a row, the scale/format cards, chips and readouts, the takeaways and the next-topic card. Graphs are not mirrored: time grows to the right on the staircase and on the number line of days, and the offset grows upward. No lone degree sign, comparison sign or arrow character is set next to Hebrew text: '+2', '+3' and '-2,400,000.5' sit inside formula chips, and arrows are drawn."
FACTS = [
    ('f1', 'The satellite covers 7 km of ground a second; one millisecond is 7 m (row a1)', '7.06 km/s; 7 m', 'Computed: 7.617 km/s x 6,371 / 6,871 = 7.06 km/s; x 0.001 s = 7.1 m', 'Chapter 6, topic 1 (content/topic-01.html); fact log f60', ''),
    ('f2', 'A time scale sets how we measure (the length of a second, the start of the count); a format only how we display (row a2)', 'statement', 'Chapter 6, topic 1, first section; glossary', '', ''),
    ('f3', 'UT1 follows the Earth: one day of 86,400 s (row a3)', '86,400 s', 'Definition', 'Chapter 6, topic 1', ''),
    ('f4', 'In the 20th century the day was 1 to 2 ms too long; in under two years that adds up to a second (row a4)', '1.66 ms a day on average 1972 to 2016; 1 s in 600 days', 'Computed: 27 s / 44.5 years = 1.66 ms a day; 1 / 0.00166 = 602 days', 'Fact log f9, f11', 'The chapter says "a millisecond and a half to two".'),
    ('f5', 'The Earth is already slow, not slowing down from day to day (row a5)', 'statement', 'Chapter 6, topic 1; misconception in plan/02-design.md', 'Fact log f9, f10, f66', ''),
    ('f6', 'TAI: a second is 9,192,631,770 cycles of cesium radiation (row b1)', '9,192,631,770', 'SI definition', 'Fact log f1, f2', 'Said as "over nine billion"; the full number is on screen.'),
    ('f7', 'TAI and UTC are 37 s apart: 10 s at the start plus 27 leap seconds (rows b2, b5)', '37 s', '10 + 27 = 37', 'Fact log f3, f4', ''),
    ('f8', 'A leap second keeps UTC within 0.9 s of the Earth (row b4)', '0.9 s', 'Rule of the IERS', 'Fact log f5', ''),
    ('f9', 'From 20 May 2027 no more leap seconds (row b6)', '20 May 2027', 'CGPM 2026, resolution 5', 'Fact log f7, f8', ''),
    ('f10', 'UTC is not London\'s clock; it is atomic, shifted by whole seconds (row b7)', 'statement', 'Chapter 6, topic 1 (misconception box)', '', ''),
    ('f11', 'GPS time started in 1980 and is exactly 19 s behind TAI; so 18 s ahead of UTC (rows c1 to c3)', '19 s; 18 s', '37 - 19 = 18', 'Fact log f12, f13, f14', ''),
    ('f12', 'A satellite that forgets the 18 s shoots 127 km from the target (row c4)', '127 km', 'Computed: 18 s x 7.06 km/s = 127 km', 'Chapter 6, topic 1 and summary; fact log f65', ''),
    ('f13', 'The broadcast week number has 10 bits and rolls over every 1,024 weeks, almost 20 years; it happened in 1999 and 2019 and will again in 2038 (rows c5, c6)', '1,024 weeks = 19.6 years', '2^10 = 1,024; 7,168 days / 365.25 = 19.6 years', 'Fact log f15, f16', ''),
    ('f14', 'Local time in Israel is UTC + 2 in winter and + 3 in summer (row d1)', '+2 h; +3 h', 'Chapter 6, topic 1', '', ''),
    ('f15', 'JD counts days with a fraction; MJD = JD - 2,400,000.5, starting at midnight (rows d2, d3)', '2,400,000.5', 'Definition', 'Fact log f19, f20', ''),
    ('f16', '10 January 2000 09:00 = MJD 51,553.375 (rows d4, d5)', '51,553.375', 'Computed: MJD of 10 Jan 2000 00:00 = 51,553; 9 / 24 = 0.375', 'Fact log f22', ''),
    ('f17', "The course book's 8.875 is the days since J2000 (noon, 1 January 2000), not the MJD (row d6)", '8.875', '51,553.375 - 51,544.5 = 8.875', 'Fact log f21, f22; the chapter\'s note on the course book', ''),
    ('f18', 'MJD counts days since 1858 (row e3)', '17 November 1858', 'Definition', 'Fact log f20', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:33, Hebrew 4:28 by word count); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Row b4 was corrected on 2026-12-22: מֵאֶפֶס (than zero), not מְאַפֵּס (resets). Nothing is recorded or drawn yet.',
]
TAKES = '5 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

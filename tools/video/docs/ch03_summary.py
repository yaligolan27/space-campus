TITLE = 'סיכום הפרק: מהמסלול אל לוח החליפות (Chapter 3, summary video)'
DATE = '2026-12-09'
META_ID = 'summary'
POSTER = 'prediction software printing a pass table (start, end, maximum elevation) for one station'
POSTER_ROW = ('f2', 0.95)     # (row id, fraction of the row): the frame of the poster
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-09): קריינות באנגלית בקול חינמי של מיקרוסופט, כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    'It answers the question of the chapter in one pass through the five topics, with the example of the chapter summary: the space station and an observer in Israel at latitude 32. Step by step: the track and the inclination, the turn of the Earth, the line of sight, the passes, and the light.',
    'Then it widens the answer (the same five steps work for any satellite, with other numbers), lists what the chapter assumed, and says what really happens: nobody computes passes by hand, prediction software prints a pass table, and the chapter gives the ability to read it.',
    'It ends on the bridge to chapter 4: until now the orbit was given; now the question is turned around: how do you choose an orbit for a mission?',
]
SCENES = [
    ('S · The question of the chapter', 'S0, s1, s2', 's1',
     'The question of the chapter in large type with the kicker "פרק 3 · סיכום". Then the evening sky of the opening video: the dashed trace of the first pass, the clock chip "+1:30" and the low second pass, and a check mark.'),
    ('A · Step 1: the track and the inclination', 'a1 to a3', 'a1',
     'A globe with the ring of the station and a green pin for the observer at latitude 32; five numbered empty rows on the reading side. Row 1 lights: "1 · עקבה ונטייה". On the globe the tilted circle, on the map the wave. The band between 51.6° north and 51.6° south on the map, and the line of latitude 32 deep inside it.'),
    ('B · Step 2: the Earth turns under the orbit', 'T1, b1, b2', 'b1',
     'Row 2 lights: "2 · הזזה מערבה". The globe turns under the ring; on the map two laps in a row with the arrow "23°" pointing west. A whole day of 15.5 laps sweeps every longitude; two laps near the observer light up, one going north and one going south: "פעמיים ביממה".'),
    ('C · Step 3: line of sight; step 4: passes and series', 'T2, c1 to c5', 'c1',
     'Row 3 lights: "3 · תחום". The track passes beside the observer and a line of sight joins them. A side view with the 5° angle and the ground measure "1,760 ק״מ"; on the map the green circle around the observer and three laps in a row that cross it. Row 4 lights: "4 · חליפות". A 24-hour strip: "≈ 5 חליפות", two braces "שתי סדרות", "עד ≈ 8 דקות", "≈ חצי שעה של קשר"; the rest of the strip turns pink: "דממה: יותר מ-97%".'),
    ('D · Step 5: the hour and the light', 'T3, d1 to d3', 'd1',
     'Row 5 lights: "5 · אור". Day strips stack into the 60-day plot and the ticks slide earlier: "24 דקות ביום". The row of one series under the plot: orange "תקופת שיא אור", purple "תקופת חושך". A small twilight picture: dark ground, lit satellite, the observer\'s line of view.'),
    ('E · The same five steps for every satellite', 'T4, e1, e2', 'e1',
     'The five steps as a chain of chips in reading order: "נטייה", "הזזה", "תחום", "חליפות", "אור". Three 24-hour strips one under the other: the station with short ticks, GPS with bars hours long, geostationary one unbroken bar.'),
    ('F · The assumptions, and the pass table', 'T5, f1 to f3', 'f1',
     'Five small chips with icons: "מסלול מעגלי", "כדור ארץ חלק ועגול", "אופק בלי הרים", "צל בצורת גליל", "נדידת המישור: כעובדה". A window "תוכנת חיזוי" takes in "נתוני מסלול" and prints a table "לוח חליפות" with the columns "התחלה", "סיום", "גובה שיא" and a few example rows with times to the second (the poster). The rows of the table light up in two groups, the two series.'),
    ('G · The bridge to chapter 4', 'T6, g1, g2, END', 'g1',
     'The arrow "מסלול ← חליפות ואור" turns around: "חליפות ואור ← מסלול?". Three different orbit rings around the Earth with a question mark, the question "איך בוחרים מסלול למשימה?" and the line "הפרק הבא · פרק 4: סוגי מסלולים והתאמתם למשימה".'),
]
SCREEN_NOTE = 'Hebrew screen: every word on screen is in Hebrew (the acronym GPS and the name Sentinel-2 stay in Latin letters on screen, as in the chapter). Layouts that follow reading order are mirrored for right-to-left: the title card, the takeaways list, readout chips and formula cards beside a picture, two-panel comparisons and step lists (the first item is on the right). Diagrams are not mirrored: on the world map and on the globe east stays to the right, so "westward" is a move to the left; the sky panorama keeps its compass directions; side views keep the Sun on the left, as in the chapter simulations; time axes run from left to right, as in the chapter plots. Numbers and units stay left-to-right inside Hebrew text.'
FACTS = [
    ('f1', 'The opening: a point of light crossed the evening sky and did not come back to the same place after an hour and a half (row s2)', 'see the opening video', 'The opening video of the chapter, facts f4 to f7', '', ''),
    ('f2', 'The station and an observer in Israel at latitude 32; the answer has five steps, one from each topic (row a1)', 'latitude 32° N', 'Chapter 3 summary text (the same example)', '', ''),
    ('f3', 'The satellite draws a track on the ground, a tilted circle on the globe and a wave on the map; the station, at an inclination of 51.6°, never reaches a higher latitude, north or south, and latitude 32 is deep inside (rows a2, a3)', '51.6°', 'Chapter 3, topic 1 and the summary text', 'NASA, "Space Station Orbit Tutorial" (inclination 51.6°)', ''),
    ('f4', "On each lap the track moves 23 degrees west; in 15.5 laps a day it sweeps all the longitudes, so twice a day, once going north and once going south, it reaches the observer's region (rows b1, b2)", '23.3°; 15.5 laps', 'Computed: 360° x 5,569 / 86,164; 1,440 / 92.82', 'Chapter 3, topic 2 and the summary text', ''),
    ('f5', 'From 420 km, above a minimum elevation of 5 degrees, the satellite is seen from every place up to 1,760 km from the sub-satellite point; the circle is wide enough for two or three laps in a row (rows c2, c3)', '1,761 km', 'Computed: λ = acos(R/r · cos 5°) − 5° = 15.84°; x 111.19 km per degree', 'Chapter 3, topic 3 and the summary text', ''),
    ('f6', 'About five passes a day, in two series; each pass lasts about eight minutes at most, and about half an hour of contact in all (row c4)', '5.0 passes a day; 8.2 min at most; about 33 min a day', 'Chapter 3, topic 4 and fact log f40 (simulation)', 'Computed: the best pass above 5° lasts T · λ / 180° = 8.17 min', ''),
    ('f7', 'All the rest, more than 97 percent of the day, is silence (row c5)', '97.7%', 'Computed: 1 − 33 / 1,440', 'Chapter 3 summary text', ''),
    ('f8', 'The hour is not fixed: the orbit plane drifts and the passes come about 24 minutes earlier each day (row d1)', '23.8 min a day', 'Computed: (4.97° + 0.99°) a day x 4 minutes per degree', 'Chapter 3, topic 5; fact log f28', ''),
    ('f9', 'So each series goes in turn through weeks of peak light period, with all its passes in daylight, and weeks of dark period, with all of them at night (row d2)', 'about three weeks each in a cycle of about two months', "Chapter 3, topic 5 (the paragraph on the station's series) and the summary text", '', 'The chapter\'s fact log entry f50 gives shorter periods (about 6 and 7 days) for another definition of "day"; the narration gives no number, only "weeks", as the summary text does. See Doubts in plan.md.'),
    ('f10', 'To see the station by eye only the twilight window is left: the ground is dark and the satellite is still lit (row d3)', 'up to 81 minutes after sunset or before sunrise', 'Chapter 3, topic 5', 'NASA, "Spot the Station: Frequently Asked Questions" (read on 2026-12-09)', ''),
    ('f11', 'The way is the same for every satellite: inclination, shift, range, passes, light; at GPS altitude one pass lasts hours, and in the geostationary orbit it never ends (rows e1, e2)', 'GPS: above the horizon for about 5 hours when the track passes over the observer', 'Computed: T · λ0 / 180° = 718 min x 76.1° / 180° = 5.1 hours', 'Chapter 3 summary text; fact log f19', ''),
    ('f12', 'The chapter assumed a circular orbit, a smooth round Earth, a horizon without mountains and a shadow shaped like a cylinder, and took the drift of the orbit plane as a fact (row f1)', 'the simplifications of the chapter', 'Chapter 3 summary text', '', 'The summary text also lists a fixed minimum elevation; the narration leaves it out for length.'),
    ('f13', 'Nobody computes passes by hand: prediction software takes the current orbit data and prints a pass table for every station, accurate to the second; the chapter gives the ability to read it (rows f2, f3)', 'pass table', 'Chapter 3 summary text and topic 4', '', 'The table on screen is an example; its rows are the computed passes of the opening video, marked "דוגמה".'),
    ('f14', 'The bridge: which orbit gives the passes and the light that the mission needs; how do you choose an orbit for a mission (rows g1, g2)', 'chapter 4', 'Chapter 3 summary text (last paragraph); chapter 4 title: "סוגי מסלולים והתאמתם למשימה"', '', ''),
]
CHECKS = [
    'Every English take was transcribed on this machine with speech-to-text (faster-whisper, model small.en) and compared word by word with the script. The differences were the transcript\'s own spelling (numbers in digits, "in" for "and", names such as Molniya), not the voice. The word timing comes from the voice itself (word boundaries of the read-aloud service).',
    'Every frame was checked in both languages before rendering (stills at every row and every 2.5 s, contact sheets), and the rendered English MP4 was scanned every second for near-empty stretches.',
    'For the Hebrew recording later: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`).',
]
TAKES = '5 English takes, one request each.'
COST = 'No credits: a free voice (Microsoft en-US-AndrewNeural through Edge read-aloud) and speech-to-text run locally.'
TITLE = 'סרטון פתיחה: מה לוויין באמת שולח? (Chapter 12, opening video)'
DATE = '2026-12-22'
META_ID = 'opening'
POSTER = 'the landscape zoomed in until it breaks into squares, a number in every square, with the tags "water, about 50", "road, about 100" and "roof, above 230", and a stream of zeros and ones leaving the grid'
POSTER_ROW = ('a2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It opens the chapter with the picture of the opening page: a landscape seen from above (fields, a river, a road, a small village) that breaks into squares as we zoom in, and every square holds a number. What reaches the ground station is a stream of numbers, not a picture.",
    'It gives the problem in the numbers of a real satellite: Sentinel-2 images a 290 km strip in 13 bands, about 1.3 billion bits are born every second, the downlink carries less than half of that and only during contact, and yet more than 1.5 TB come down every day: someone decided what may be given up.',
    "It asks the chapter's guiding question, lists the five topic questions in order, and ends on the first one: what is actually written inside one pixel?",
    'Difference from the outline in data/00-meta.json: the outline says "more than a billion numbers a second"; the chapter (opening page, fact log f6) says about 1.3 billion bits a second, which is about 108 million 12-bit values, so the video says bits.',
]
SCENES = [
    ('Title', 'S0', 'S0', 'Kicker "Chapter 12 · Opening", the title "What does a satellite really send?"'),
    ('A · Zooming in', 's1 to a3', 's1', "The chapter's synthetic landscape (fields, the river, the road, the village) seen from above. A slow zoom: the edges turn into squares of one shade each, then a number appears in every square. Three tags light in turn on the water (about 50), the road (about 100) and a concrete roof (above 230). The grid dissolves into a stream of zeros and ones flowing to a ground-station dish."),
    ('B · The problem in numbers', 'T1, b1 to b6', 'b1', 'A satellite over a 290 km strip with 13 thin colour bands, some outside the visible range. A counter runs to 1.3 billion bits in one second. A pipe to the ground half as wide, open only while a contact arc is lit. The memory fills and overflows (images fade). Then the daily total, more than 1.5 TB from two satellites, reaches a farmer\'s field map and a climate graph; one number on a pixel changes slightly: "close enough".'),
    ('C · The question and the five steps', 'T2, c1 to c6', 'c1', 'The guiding question on its own card. Then five cards in a row, one per topic, each with its question: the table of numbers, the grey image, the noise, lossless compression, lossy compression and who decides.'),
    ('D · Where we are going', 'T3, d1 to d3, END', 'd1', 'The satellite again with a blank calculation card ("collected / compressed / downloaded"). Small reminders of chapters 8 and 9 (pixels, bands, bits, noise). Then one pixel isolated and enlarged, a question mark inside it.'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); pixel values and the names Sentinel-2 stay in Latin letters and digits in both, as in the chapter; outside a formula a unit is a word ('km' / 'ק״מ', 'TB' / 'טרה-בייט'). Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, the five topic cards (topic 1 first in reading order) and the calculation card. Pictures are not mirrored: the landscape is a map and is never flipped, the zoom keeps the river and the village where the chapter's simulations put them, the satellite's strip and the ground-station dish keep their places, and the bit stream flows from the grid to the dish in both versions. A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written ('above 230' / 'מעל 230') or the arrow is drawn."
FACTS = [
    ('f1', 'Zoomed in, the landscape breaks into squares of one shade, and every square holds a number (rows s1, a1)', 'statement', 'Chapter 12, opening page; topic 1 (simulation t1-zoom)', '', ''),
    ('f2', 'Water is dark, about 50; the road about 100; a concrete roof above 230 (row a2)', 'about 50, about 100, above 230', 'Chapter 12, opening page', 'sims/00-shared.js (H.scene, the synthetic landscape)', 'Values of the chapter\'s synthetic image, not of a real sensor.'),
    ('f3', 'What reaches the ground station is a stream of numbers written in zeros and ones (row a3)', 'statement', 'Chapter 12, opening page', '', ''),
    ('f4', 'Sentinel-2 images a 290 km strip in 13 bands, some outside the visible range (row b1)', '290 km; 13 bands', 'Chapter 12, opening page and topic 1; fact log f5', '', ''),
    ('f5', 'About 1.3 billion bits are made every second of imaging (row b2)', 'about 1.3 Gbit/s', 'Chapter 12, opening page; fact log f6', '', 'The outline in data/00-meta.json says "more than a billion numbers"; with 12 bits per value 1.3 Gbit/s is about 108 million values, so the video says bits.'),
    ('f6', 'The downlink carries less than half of that, and only during contact (row b3)', '560 Mbit/s (X band)', 'Chapter 12, opening page and topic 5; fact log f8', 'Computed: 560 / 1,300 = 0.43', 'The number 560 appears on screen only.'),
    ('f7', 'Sent as it is, most images would stay in memory and be erased (row b4)', 'memory 2.4 Tbit', 'Chapter 12, opening page; fact log f9', '', ''),
    ('f8', 'More than 1.5 TB of images come down every day from the two satellites (row b5)', 'about 1.6 TB a day, compressed', 'Chapter 12, opening page and topic 5; fact log f11', '', ''),
    ('f9', "The chapter's guiding question and the five topic questions (rows c1 to c6)", 'statement', 'Chapter 12, data/00-meta.json (question) and the first lines of content/topic-01.html to topic-05.html', '', 'Topic 5 says "להקטין פי עשרה"; the English says "tenfold".'),
    ('f10', 'At the end the learner works out how much the satellite must compress (row d1)', 'statement', 'Chapter 12, summary page (the product task and its sandbox)', '', ''),
    ('f11', 'Reminders from chapters 8 and 9: pixels, bands, bits and noise (row d2)', 'statement', 'Chapter 12, opening page', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 2:53, Hebrew 2:22 by word count; 261 Hebrew words); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md). Nothing is recorded or drawn yet.',
]
TAKES = '3 takes per language, the same grouping in both (planned; nothing is recorded yet).'
COST = 'No credits: script and storyboard only. No narration, no speech-to-text and no generation of any kind was run.'

TITLE = 'סרטון פתיחה: מה לוויין באמת שולח? (Chapter 12, opening video)'
DATE = '2026-12-22'
META_ID = 'opening'
POSTER = 'the landscape zoomed in until every pixel is a square with its number, on the edge of a white concrete roof (232 to 255) and its black shadow (22), the tag "concrete roof, above 230", and over it the scale of greys from 0 to 255 with the marks water, road and roof'
POSTER_ROW = ('a2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: תסריט מוכן (2026-12-22). ההקלטה והציור בהמשך.'
DOES = [
    "It opens the chapter with the picture of the opening page: a landscape seen from above (fields, a river, a road, a small village) that breaks into squares as we zoom in, and every square holds a number. What reaches the ground station is a stream of numbers, not a picture.",
    'It gives the problem in the numbers of a real satellite: Sentinel-2 images a 290 km strip in 13 bands, about 1.3 billion bits are born every second, the downlink carries less than half of that and only during contact, and yet more than 1.5 TB come down every day: someone decided what may be given up.',
    "It asks the chapter's guiding question, lists the five topic questions in order, and ends on the first one: what is actually written inside one pixel?",
    'Difference from the outline in data/00-meta.json: the outline says "more than a billion numbers a second"; the chapter (opening page, fact log f6) says about 1.3 billion bits a second, which is about 108 million 12-bit values, so the video says bits.',
]
SCENES = [
    ('Title', 'S0', 'S0', 'Over the landscape: kicker "Chapter 12 · Image processing and compression", the title "What does a satellite really send?"'),
    ('A · Zooming in', 's1 to a2', 's1', "The chapter's own synthetic landscape, drawn in fine detail (fields, river, road, village; note 'synthetic image'), seen from above with four tags. One unbroken zoom to the river bank: the picture breaks into squares, the colour turns to grey, a number appears in every square. The water is framed (about 50), the view glides to the road (about 100), then jumps to a concrete roof in the village (above 230). A scale of greys from 0 to 255 over the picture collects the three marks. All numbers are read from the picture shown."),
    ('A · Not a picture', 'a3', 'a3', "A satellite and a ground-station dish at night. The picture that leaves the satellite is crossed out; numbers of the same landscape run to the dish instead, then turn into zeros and ones, with one number written in 8 bits (52 = 00110100)."),
    ('B · The strip and its 13 colours', 'T1, b1', 'b1', 'Sentinel-2 over the real Earth, height (786 km) and strip (290 km) to scale, the satellite itself larger (said on screen). Then the 13 bands as 13 slices of one real field picture; nine of them are marked: the eye cannot see these.'),
    ('B · One second', 'b2', 'b2', "The imaging line crosses a real 40 km satellite picture (Landsat) at its true speed over the ground, 6.7 km a second; one second of it is framed while a counter runs to 1,300,000,000 bits. Note: 'part of the strip'."),
    ('B · The link', 'b3', 'b3', 'A pass over a ground station. The pipe of the link (560 million bits a second) stands inside the width of what is made (1.3 billion), both to scale: less than half. A green cone shows the part of the pass with contact; when the satellite leaves it, the link shuts.'),
    ('B · The memory', 'b4', 'b4', 'The memory of the satellite as 24 real pictures, one orbit sent as it is: 10 minutes of contact take down 6 of them (336 of 1,326 gigabits), the other 18 are struck out: erased.'),
    ('B · Every day', 'b5', 'b5', 'The globe with the two satellites on opposite sides of one orbit, pictures coming down: more than 1.5 TB every day. Then real fields in near infrared with numbers read from them, and a climate record (illustration).'),
    ('B · Close enough', 'b6', 'b6', 'The same 24 pixels of a real satellite picture (Landsat) before and after a real compression by 3: most numbers changed a little (framed). Both views pull back to the whole picture and look the same: close enough. Who decided?'),
    ('C · The question', 'T2, c1', 'c1', "The guiding question in two lines. A picture turns into numbers behind a moving line, then shrinks and is whole again."),
    ('C · The five steps', 'c2 to c6', 'c2', 'The chain of the five topics. Then each topic with its question and its own picture: a parked car as a table of numbers; a street in haze and its histogram, stretched together; lost pixels cleaned by a sliding 3 x 3 window; a row of pixels written as runs and rebuilt, the same bit for bit; a picture made 2.5, 5 and 10 times smaller for real, and "Who decides?".'),
    ('D · Where we are going', 'T3, d1 to d3, END', 'd1', 'The satellite again, with a card still to be worked out: collected, compressed, downloaded, a question mark on each. Squared paper with 1.3 x 60 = 78 billion bits in one minute. Reminders of chapter 8 (pixels, bands) and chapter 9 (bits, noise). Last, a zoom into the parked car down to one real pixel, framed, with a question mark inside.'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); pixel values and the name Sentinel-2 stay in Latin letters and digits in both, as in the chapter; a unit is a word in each language ('km' / 'ק״מ', 'TB' / 'טרה-בייט'). What follows reading order is mirrored: the chain of topics and its rail (topic 1 first in reading order), the words beside a picture, the cards of chapters 8 and 9 and the rows of the calculation card. Never mirrored: the landscape and all other pictures of the ground, the scale of greys, the histogram, rows of pixels, tables of numbers, bits and the way they run from the satellite to the dish; 'measured' stands left of 'received' in both. No lone degree sign, comparison sign or arrow character stands next to Hebrew text. The aerial photographs (30 cm pixels) are never called satellite pictures; the pictures in scenes b2, b4 and b6 are from a real satellite (Landsat); the landscape of scene A carries the note 'synthetic image'."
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

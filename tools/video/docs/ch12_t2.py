TITLE = 'סיכום נושא 2: היסטוגרמה וניגודיות (Chapter 12, topic 2 summary video)'
DATE = '2026-12-22'
META_ID = 't2'
POSTER = 'the hazy image before and after the linear stretch, its narrow histogram hill from 106 to 165 pulled across the whole 0 to 255 axis, with the limits a and b marked'
POSTER_ROW = ('c3', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 2 in the topic's order: the histogram (how many pixels at each value, not where); what it reveals (contrast, dark, bright and grey images, the hazy image with 46 shades, the warning bar at 0 or 255); the linear stretch with its formula and its clipping; histogram equalization through the cumulative histogram; display against measurement.",
    'Every formula is said symbol by symbol (v_new = 255 (v − a) / (b − a)), with worked numbers: limits 106 and 165 multiply every difference by 4.3; limits 110 and 145 clip 3 %; value 20 becomes 106 because 42 % of the pixels are that dark or darker.',
    'It corrects the misconceptions the topic targets: the histogram does not say where (shuffled pixels give the same histogram); a stretch adds no shade (36 instead of 46); equalization is not always best (it stretches the noise too); never measure on an enhanced image (the same field gets 104 and 180).',
    "It ends with the three takeaways and the bridge to topic 3. Where the chapter notes a difference from the course book (the book's term \"שוויון היסטוגרמה\"), the Hebrew names both terms once; the English says \"histogram equalization\".",
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 12 · Topic 2 · Summary", the title "Histogram and contrast" and the question "How do you see detail in an image where every pixel is nearly the same shade?"'),
    ('A · The histogram', 'T1, a1 to a5', 'a1', "The 19,200 numbers fall into 256 bins and grow into bars over a 0 to 255 axis. Tags on the hills: green fields near 74, dry fields, ploughed soil, roofs at the right end. A marker sweeps to 50 and the river and the woods light up on the image. The pixels shuffle like cards into noise; the histogram does not move."),
    ('B · What the histogram reveals', 'T2, b1 to b5', 'b1', 'A double arrow measures the spread of the hills: contrast. Three small images with their histograms: dark (piled left), bright (right), grey (one narrow hill). The hazy image: a hill from 106 to 165, the count "46 of 256". A veil of scattered light shifts every hill right and squeezes them. A lone tall bar at 255 flashes red: clipped.'),
    ('C · The linear stretch', 'T3, c1 to c6', 'c1', 'Two handles a and b on the axis; a straight line maps a to 0 and b to 255, values outside clamp flat. The formula with v, a, b labelled. Handles on 106 and 165: the hill spreads over the whole axis, two fields 10 apart move to 43 apart. Handles on 110 and 145: 3 % of the pixels pile at the ends. A 2 % chip. The shade counter: 46, then 36.'),
    ('D · Histogram equalization', 'T4, d1 to d5', 'd1', 'The dark image with a bright village: its range already 4 to 244, the stretch handles have nowhere to go. The cumulative histogram climbs from 0 to 100 %; a reader line from value 20 up to 42 % and across to 106. The curve is steep where the pixels crowd. The output histogram roughly flat; the counter 124 then 78; the river turns grainy.'),
    ('E · Display against measurement', 'T5, e1 to e3', 'e1', 'An eye icon (welcome) beside a ruler icon (forbidden). The same field in two images a week apart: 104 and 180 after equalization, a cloud in the second. A vegetation-index card (red against infrared) crossed out when the bands were stretched differently. A screen showing the stretch, a file icon keeping the originals.'),
    ('F · Three things to take away; the next topic', 'T6, f1 to f4, END', 'f1', '"Three things to take away" with a mini histogram, a mini stretch line beside a mini cumulative curve, and a mini screen against file. Then the grainy water enlarged and the next-topic card "Noise, filtering and sharpening".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); pixel values, percentages, symbols and formulas (0, 255, a, b, v, 106, 165, 4.3) stay in Latin letters and digits in both, as in the chapter. Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, the three small image-and-histogram panels, side-by-side before-and-after panels, the takeaways and the next-topic card. Pictures and graphs are not mirrored: the landscape is a map and is never flipped, every histogram axis runs from 0 on the left to 255 on the right in both versions, the stretch line and the cumulative curve rise from left to right, and the a handle stays left of the b handle. A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written or the arrow is drawn."
FACTS = [
    ('f1', 'A histogram counts how many pixels have each value, 0 to 255 along the axis (rows a1, a2)', '19,200 pixels, 256 values', 'Chapter 12, topic 2 (simulation t2-hist)', '', ''),
    ('f2', "In the chapter's landscape the hill near 74 is the green fields, then dry fields, ploughed soil, roofs at the bright end (row a3)", 'about 74; about 116; 150 to 160', 'Chapter 12, topic 2', 'sims/00-shared.js (H.scene, H.hist)', 'Only 74 is said; the others are on screen.'),
    ('f3', 'Pixels near 50 are the river and the woods (row a4)', 'about 50', 'Chapter 12, topic 2', '', ''),
    ('f4', 'The histogram says how many, not where; shuffled pixels give the same histogram (row a5)', 'statement', 'Chapter 12, topic 2; misconception in data', '', ''),
    ('f5', 'Contrast is the distance between dark and bright shades; dark, bright and grey images (rows b1, b2)', 'statement', 'Chapter 12, topic 2; the course book (three cases)', '', ''),
    ('f6', 'The hazy image lies between 106 and 165, 46 shades of 256 (row b3)', '106 to 165; 46', 'Chapter 12, topic 2 (H.variant haze, H.distinct)', '', ''),
    ('f7', 'Scattered light adds about the same to every pixel (row b4)', 'statement', 'Chapter 12, topic 2 (link to chapter 8)', '', ''),
    ('f8', 'A lone tall bar at 0 or 255 marks clipped pixels whose true value is lost (row b5)', 'statement', 'Chapter 12, topic 2', '', ''),
    ('f9', 'Linear stretch v_new = 255 (v − a) / (b − a), below a to 0, above b to 255 (rows c1, c2)', 'formula', 'Chapter 12, topic 2; fact log f29', '', ''),
    ('f10', 'Limits 106 and 165 multiply every difference by 4.3; 10 levels become 43 (row c3)', '4.3; 43', 'Computed: 255 / (165 − 106) = 4.32; 10 × 4.32 = 43', 'Chapter 12, topic 2', ''),
    ('f11', 'Limits 110 and 145 clip 3 % of the pixels (row c4)', '3 %', 'Chapter 12, topic 2 (simulation t2-stretch)', '', ''),
    ('f12', 'The usual compromise clips about 2 % at each end; programs do it by default (row c5)', '2 %', 'Chapter 12, topic 2; fact log f29 (QGIS 2 % to 98 %)', '', ''),
    ('f13', 'After the stretch: 36 shades instead of 46 (row c6)', '36; 46', 'Chapter 12, topic 2; misconception in data', '', ''),
    ('f14', 'A dark image with a bright village already spans 4 to 244 (row d1)', '4 to 244', 'Chapter 12, topic 2 (H.variant dark)', '', ''),
    ('f15', 'Equalization maps through the cumulative histogram; the book says "שוויון היסטוגרמה", the usual term "השוואת היסטוגרמה" (rows d2, d3)', 'statement', 'Chapter 12, topic 2 (note on the term); fact log f28', '', 'The Hebrew names both; the English has one term.'),
    ('f16', 'Value 20 becomes 106 because 42 % of the pixels are 20 or darker (row d4)', '42 %; 106', 'Computed: 0.42 × 255 = 107, the chapter gives 106 from its exact share', 'Chapter 12, topic 2 (simulation t2-equalize)', ''),
    ('f17', 'The result is roughly flat; shades drop from 124 to 78; the noise is stretched too (row d5)', '124; 78', 'Chapter 12, topic 2', '', ''),
    ('f18', 'The same field can get 104 in one image and 180 a week later (row e2)', '104; 180', 'Chapter 12, topic 2', '', ''),
    ('f19', 'A vegetation index from differently stretched bands means nothing; stretch on screen, measure on the original (row e3)', 'statement', 'Chapter 12, topic 2; misconception in data', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:46, Hebrew 4:36 by word count; 534 Hebrew words); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

TITLE = 'סיכום נושא 3: רעש, סינון וחידוד (Chapter 12, topic 3 summary video)'
DATE = '2026-12-22'
META_ID = 't3'
POSTER = 'the salt-and-pepper image beside its mean-filtered version (grey stains) and its median-filtered version (clean), with the error chips 43, 16 and under 6'
POSTER_ROW = ('c2', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 3 in the topic's order: noise in the image (Gaussian against salt and pepper, and where each comes from); neighbours and the window (kernel, mean filter, median filter); mean against median (which noise each cleans, edges, window size); sharpening by unsharp masking.",
    'Every formula is said symbol by symbol (g = f + k (f − f̄)), with a worked example: the window 93, 93, 93, 85, 0, 85, 77, 77, 77 has sum 680, mean 75.6 and median 85, the true value.',
    'It corrects the misconceptions the topic targets: the mean is not always the better filter (salt and pepper: 43 to 16 against under 6); a bigger window is not better (9 × 9 erases the houses); sharpening adds no detail (the licence plate in the movies).',
    "It ends with the three takeaways and the bridge to topic 4. The book's term \"פילטר חציוני\" is named once beside the chapter's \"מסנן חציוני\".",
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 12 · Topic 3 · Summary", the title "Noise, filtering and sharpening" and the question "How do you clean an image without erasing its details?"'),
    ('A · Noise in the image', 'T1, a1 to a4', 'a1', 'One pixel with an error bar around its number. Gaussian: every pixel jitters, a bell curve beside it, a sensor chip glowing (chapter 9). Salt and pepper: a few pixels jump to 0 or 255, a dead detector, a flipped top bit (+128). A yellow profile line along one row: trembling everywhere against exact with spikes to the floor and ceiling.'),
    ('B · Neighbours and the window', 'T2, b1 to b6', 'b1', 'A field of similar numbers with random noise sprinkled. A 3 × 3 window slides over the image writing into a second, new image. The nine values sorted: mean (pink line) and median (green, the fifth). The worked window: 93 ×3, 85 ×2, 77 ×3 and 0; sum 680, mean 75.6, median 85; the 0 stays at the end of the sorted list.'),
    ('C · Mean against median', 'T3, c1 to c5', 'c1', 'A guess card. Three panels: noisy, mean (grey stains), median (clean), with error chips 43, 16, under 6. With Gaussian noise the chips flip: 20, under 9, a little more. A border between a bright and a dark field: the mean smears it, the median keeps it sharp. A window-size slider: 3 × 3 best, at 9 × 9 the houses vanish.'),
    ('D · Sharpening', 'T4, d1, d2, d3, d5 to d7', 'd1', 'A sharp edge blurred by optics. Unsharp masking: image minus blurred copy leaves the edges. The formula with f, f̄, k and g labelled. A profile across the river bank: at k = 1 a bright and a dark band (halo); at k = 3 the halo around the roofs clips at 255. The green field\'s noise nearly doubles. A blurred licence plate stays blurred.'),
    ('E · Three things to take away; the next topic', 'T5, f1 to f4, END', 'f1', '"Three things to take away" with a mini bell curve beside mini spikes, a mini 3 × 3 window with its median, and a mini halo profile. Then the clean image and the next-topic card "Lossless compression".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); pixel values, window sizes, symbols and formulas (3 × 3, 9 × 9, f, f̄, k, g, 0, 255) stay in Latin letters and digits in both, as in the chapter. Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, the three filter panels (noisy, mean, median, in reading order), the takeaways and the next-topic card. Pictures and graphs are not mirrored: the landscape is a map and is never flipped, the window slides over it as the chapter's simulation does (left to right, top to bottom), the sorted values of a window run from small on the left to large on the right, profiles keep the position along the row on the horizontal axis and the value on the vertical one, and the formula g = f + k (f − f̄) reads left to right. A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written or the arrow is drawn."
FACTS = [
    ('f1', 'Every pixel is a measurement with a small error (row a1)', 'statement', 'Chapter 12, topic 3 (opening paragraph)', '', ''),
    ('f2', 'Gaussian noise: every pixel moves a little, small deviations common, large rare; the thermal noise of the sensor electronics (row a2)', 'bell curve', 'Chapter 12, topic 3 (link to chapter 9)', '', ''),
    ('f3', 'Salt and pepper: random pixels jump to 0 or 255, the rest exact; dead detectors, or a flipped high bit, 128 levels (row a3)', '0; 255; 128', 'Chapter 12, topic 3; the course book (salt and pepper)', '', ''),
    ('f4', 'Along a row: Gaussian trembles everywhere, salt and pepper has spikes (row a4)', 'statement', 'Chapter 12, topic 3 (simulation t3-noise)', '', ''),
    ('f5', 'Neighbouring pixels are usually alike, noise is random (row b1)', 'statement', 'Chapter 12, topic 3', '', ''),
    ('f6', 'A window (kernel), usually 3 × 3, slides over the image and writes one number per place into a new image (row b2)', '3 × 3', 'Chapter 12, topic 3', '', ''),
    ('f7', 'Mean filter; median filter, the book\'s "פילטר חציוני": sort the nine values and take the fifth (row b3)', 'fifth of nine', 'Chapter 12, topic 3; fact log f30, f31', '', ''),
    ('f8', 'Worked example 93, 93, 93, 85, 0, 85, 77, 77, 77: sum 680, mean 75.6, median 85, the true value 85 (rows b4 to b6)', '680; 75.6; 85', 'Computed: 3 × 93 + 2 × 85 + 3 × 77 + 0 = 680; 680 / 9 = 75.6', 'Chapter 12, topic 3', ''),
    ('f9', '10 % salt and pepper, 3 × 3: the mean takes the error from 43 levels to 16, the median below 6 (rows c1, c2)', '43; 16; under 6', 'Chapter 12, topic 3 (simulation t3-filters)', '', ''),
    ('f10', 'Gaussian noise: the mean takes it from 20 to below 9, the median a little worse (row c3)', '20; under 9', 'Chapter 12, topic 3', '', ''),
    ('f11', 'The median keeps edges; the mean smears a border (row c4)', 'statement', 'Chapter 12, topic 3; fact log f30', '', ''),
    ('f12', '3 × 3 gives the best result; at 9 × 9 the houses vanish; choose the smallest window that is enough (row c5)', '3 × 3; 9 × 9', 'Chapter 12, topic 3', '', 'The chapter adds that the mean on salt and pepper improves one more step at 5 × 5; left out for time.'),
    ('f13', 'Optics blur; unsharp masking subtracts a blurred copy and adds the difference back k times: g = f + k (f − f̄) (rows d1 to d3)', 'formula', 'Chapter 12, topic 3; fact log f32', '', ''),
    ('f14', 'At k = 1 halos appear; at k = 3 the halos around the roofs pass 255 and clip (row d5)', 'k = 1; k = 3', 'Chapter 12, topic 3 (simulation t3-sharpen)', '', ''),
    ('f15', 'On the green field the noise nearly doubles at k = 1 (row d6)', 'nearly × 2', 'Chapter 12, topic 3', '', ''),
    ('f16', 'Sharpening adds no detail: the licence plate from the movies (row d7)', 'statement', 'Chapter 12, topic 3; misconception in data', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:45, Hebrew 4:31 by word count; 527 Hebrew words); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

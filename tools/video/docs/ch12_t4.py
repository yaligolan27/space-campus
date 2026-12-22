TITLE = 'סיכום נושא 4: דחיסה משמרת (Chapter 12, topic 4 summary video)'
DATE = '2026-12-22'
META_ID = 't4'
POSTER = 'two histograms one above the other: the pixel values spread from about 30 to 250, and their differences from the left neighbour in a narrow peak around 0, with the chips "6.4 bits" and "4.8 bits"'
POSTER_ROW = ('d3', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 4 in the topic's order: why and how we compress (redundancy, the compression ratio, lossless against lossy, no method shrinks every file); run-length encoding; LZ77; prediction, differences and the limit of compression.",
    "Worked numbers throughout: the course book's A2B4C3D5E2 (96 bits to 70, 1.37 times); a satellite row in RLE grows 1.44 times while a drawn map shrinks 3 times; the LZ77 triple (14, 8, 173), 10 triples, 170 bits instead of 288; entropy 6.4 against 4.8 bits, 1.7 times.",
    'It corrects the misconceptions the topic targets: no lossless method shrinks every file (1,024 against 1,023); RLE can make a file bigger; zipping a zipped file saves almost nothing; noise, not cleverness, sets the limit of about 1.5 to 3 times (Landsat 8 and 9 about 1.5; CCSDS 123 2.7 on its test set).',
    'It ends with the three takeaways and the bridge to topic 5 (give up what the eye does not see; JPEG ten times). The book\'s misprint "77lz" is not said; the video says LZ77, as the chapter does.',
]
SCENES = [
    ('Title', 'S0, s1', 's1', 'Kicker "Chapter 12 · Topic 4 · Summary", the title "Lossless compression" and the question "How do you shrink a file and get it back exactly, bit for bit?"'),
    ('A · Why and how', 'T1, a1 to a5', 'a1', 'A satellite with a full bit bucket and a thin pipe. A field of nearly equal numbers with the word "order". A size bar 8 bits per pixel shrinking to 4: ratio 2. Two arrows back from a compressed box: lossless returns the same bits, lossy returns a blurred copy. 1,024 ten-bit files against 1,023 shorter boxes: one file has nowhere to go.'),
    ('B · Run-length encoding', 'T2, b1 to b4', 'b1', "The book's string AABBBBCCCDDDDDEE collapsing into A2B4C3D5E2; bit chips 16 × 6 = 96 against 10 × 7 = 70. A satellite row of 36 values (81, 83, 82, 84 ...) breaking into 26 runs: 416 bits against 288, a red ×1.44. The same row on a drawn map: 6 runs, 96 bits. The rule card: average run longer than 2; small icons of a map, a cloud mask and a run of zeros."),
    ('C · LZ77', 'T3, c1 to c5', 'c1', 'A village row: roof, shadow, yard, roof again. A green window behind the reading head; a curved pointer back. The triple (14, 8, 173) unpacks: back 14, copy 8, add 173. Counter 10 triples, 170 bits. The window shrinks to 4: the earlier houses fall out, 17 triples. On the measured image no match: 26 triples, red. DEFLATE inside ZIP and PNG icons; a zip of a zip barely shrinks.'),
    ('D · Prediction and the limit', 'T4, d1 to d5', 'd1', "Each pixel guessed from its left neighbour; only the small difference is written, the decoder adds it back. Two histograms: values 30 to 250 against a peak at 0 (81 % within 8). Entropy chips 6.4 and 4.8, ×1.7. A noise slider: 5 levels widens the peak (×1.4), 20 levels (×1.1). A band 1.5 to 3 on a ratio ruler with Landsat (×1.5) and CCSDS 123 (×2.7) marked."),
    ('E · Three things to take away; the next topic', 'T5, f1 to f4, END', 'f1', '"Three things to take away" with a mini lossless arrow, mini RLE and LZ77 tokens, and the mini difference peak with its noise. Then an eye icon and the next-topic card "Lossy compression, and on the satellite" with "JPEG ×10".'),
]
SCREEN_NOTE = "Two versions: every word on screen comes from the video's dictionary (English strings in the code, Hebrew from DICT); pixel values, bit counts, ratios and the names and acronyms RLE, LZ77, DEFLATE, ZIP, PNG, JPEG, CCSDS 123 and Landsat stay in Latin letters and digits in both, as in the chapter; the book's string AABBBBCCCDDDDDEE and A2B4C3D5E2 stay in Latin letters. Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, the rule card, the takeaways and the next-topic card. Pictures and graphs are not mirrored: the landscape is a map and is never flipped, a pixel row is read from left to right in both versions (the encoder's reading head, RLE runs, LZ77 pointers back to the left and the left-neighbour prediction all follow the chapter's simulations), histogram axes run from small on the left to large on the right, and an LZ77 triple keeps its order (back, length, next value). A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written or the arrow is drawn."
FACTS = [
    ('f1', 'A satellite makes more bits than it can send down (row a1)', 'statement', 'Chapter 12, topic 4 (opening paragraph); topic 5', '', ''),
    ('f2', 'Compression is possible because of redundancy, in the book\'s words "order" (row a2)', 'statement', 'Chapter 12, topic 4; the course book', '', ''),
    ('f3', 'Compression ratio = size before / size after; 8 bits per pixel to 4 is 2 (row a3)', '2', 'Chapter 12, topic 4', '', ''),
    ('f4', 'Lossless returns every bit; lossy loses something for good (row a4)', 'statement', 'Chapter 12, topic 4; the course book', '', ''),
    ('f5', 'No lossless method shrinks every file: 1,024 ten-bit files, only 1,023 shorter ones (row a5)', '1,024; 1,023', 'Computed: 2^10 = 1,024; 2^0 + ... + 2^9 = 1,023 (the empty file included)', 'Chapter 12, topic 4', ''),
    ('f6', "The book's example AABBBBCCCDDDDDEE as A2B4C3D5E2: 16 × 6 = 96 bits against 10 × 7 = 70 bits, 1.37 times (rows b1, b2)", '96; 70; 1.37', 'Computed: 96 / 70 = 1.37', 'Chapter 12, topic 4; fact log f27', ''),
    ('f7', 'A satellite row: 36 values make 26 runs, 416 bits against 288, 1.44 times larger (row b3)', '416; 288; 1.44', 'Computed: 26 × 16 = 416; 36 × 8 = 288; 416 / 288 = 1.44', 'Chapter 12, topic 4 (simulation t4-rle)', 'The bit counts are on screen; the narration says the ratio.'),
    ('f8', 'The drawn map of the same row: 6 runs, 96 bits, 3 times smaller (row b4)', '6 × 16 = 96; 288 / 96 = 3', 'Chapter 12, topic 4', '', ''),
    ('f9', 'RLE wins only if the average run is longer than 2 (row b4)', '2', 'Chapter 12, topic 4; fact log f26', '', ''),
    ('f10', 'LZ77, Lempel and Ziv, 1977 (row c1)', '1977', 'Chapter 12, topic 4; fact log f24', '', 'The book prints "77lz"; the chapter notes the misprint; the video says LZ77.'),
    ('f11', 'A triple: steps back, how many to copy, the next value; (14, 8, 173); 10 triples, 170 bits against 288 (rows c2, c3)', '170; 288', 'Chapter 12, topic 4 (simulation t4-lz77)', '', ''),
    ('f12', 'A window of 4 values: 17 triples; on the satellite image 26 triples, bigger than the original (row c4)', '17; 26', 'Chapter 12, topic 4', '', 'The 289 bits of the short window are on screen only.'),
    ('f13', 'DEFLATE (ZIP, gzip, PNG) is built on LZ77; zipping a zipped file saves almost nothing (row c5)', 'statement', 'Chapter 12, topic 4; fact log f25', '', 'The 32 KB window and 258-byte match are left out for time.'),
    ('f14', 'Prediction from the left neighbour; values about 30 to 250, differences around 0, 81 % within 8 levels (rows d1, d2)', '81 %; 8', 'Chapter 12, topic 4 (simulation t4-predict)', '', ''),
    ('f15', 'Entropy 6.4 bits per pixel for the values, 4.8 for the differences, 1.7 times (row d3)', '6.4; 4.8; 1.7', 'Computed: 8 / 4.8 = 1.67 (the chapter compares with 8 bits)', 'Chapter 12, topic 4; fact log f34', ''),
    ('f16', 'Noise of 5 levels: 1.4 times; 20 levels: 1.1 times (row d4)', '1.4; 1.1', 'Chapter 12, topic 4', '', ''),
    ('f17', 'Real satellite images: about 1.5 to 3 times; Landsat 8 and 9 about 1.5 on board; CCSDS 123 averaged 2.7 on its test set (row d5)', '1.5 to 3; 1.5; 2.7', 'Chapter 12, topic 4; fact log f14, f17', '', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json and the fact log plan/01-sources.md); the fact log above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:31, Hebrew 4:33 by word count; 534 Hebrew words); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

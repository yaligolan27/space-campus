TITLE = 'סיכום נושא 4: תקציב קישור (Chapter 13, topic 4 summary video)'
DATE = '2026-12-22'
META_ID = 't4'
POSTER = 'the decibel budget as columns left to right: 20 dBm, 23 after cable and antenna, the drop of 162.5 dB, the dish adding 32, the arrival at minus 107.4 dBm, and beside it the needed line with a green bracket "margin about 10 dB"'
POSTER_ROW = ('c4', 0.9)   # (row id, fraction into the row) for the poster entry in videos.json
STATUS = 'מצב: הגרסה באנגלית מוכנה (2026-12-22): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'
DOES = [
    "It sums up topic 4 in the topic's order: free-space path loss; the station's side (EIRP, dish gain, system temperature, G/T); the link margin; rate, bandwidth and data volume.",
    "Every formula is shown symbol by symbol: Lfs = (4πd/λ)², d the distance and λ the wavelength; an isotropic antenna's catching area λ²/4π; G/T; Volume = rate × time. The worked example is the chapter's UNOOSA link: 20 dBm, EIRP 23 dBm, 162.5 dB at 1,407 km in S band, a 2.4 m dish of 32 dBi, 135 K, G/T 10.7 dB/K, Eb/N0 of 9.6 dB for BPSK, minus 107.4 dBm arriving, about 10 dB of margin.",
    "It corrects two ideas: that twice the distance gives half the signal (it gives a quarter), and that high frequencies get lost in space (the wavelength enters through the receiving antenna's area; in X the extra loss and the extra dish gain cancel).",
    "It ends with three takeaways and the bridge to topic 5: one mid-latitude station brings down only a quarter of a day's images.",
]
SCENES = [
    ('Title', 'S0, s1, s2', 's1', 'Kicker "Chapter 13 · Topic 4 · Summary", the title "The link budget" and the question. A tenth of a watt leaving the satellite and a speck arriving at the dish: "less than a millionth of a millionth".'),
    ('A · Free-space path loss', 'T1, a1 to a5', 'a1', 'Energy on a growing sphere; twice as far, a quarter per square metre, minus 6 dB. The misconception card (intuition: a half; geometry: a quarter) with one square at 500 km, four at 1,000 and sixteen at 2,000. Lfs = (4πd/λ)² symbol by symbol; S band, 2.25 GHz, 1,407 km: 162.5 dB, one part in about 18 million billion. The catching area λ²/4π shrinking as frequency rises.'),
    ('B · The station: EIRP, gain, noise, G/T', 'T2, b1 to b5', 'b1', 'The UNOOSA scene: a satellite at 500 km and a 2.4 m S-band dish. A column chart starting at 20 dBm, minus 1 for the cable, plus 4: EIRP 23 dBm. The dish adding 32 dBi; a thermometer for the system temperature, 135 K, with warm ground leaking in through side lobes. G/T = 32 − 21.3 = 10.7 dB/K, with the published 31.5 dB/K of a 7.5 m X dish as a side note. In X: loss plus 11, gain plus 11, cancelled; a rain cloud as the real price.'),
    ('C · The margin', 'T3, c1, c3 to c6', 'c1', 'Eb/N0 explained; the BPSK curve with 9.6 dB at one error in 100,000. The sum of the columns down to minus 107.4 dBm, then the zoom: noise floor, the dashed needed line, the signal, and the margin of about 10 dB. Ten times the rate: the margin almost gone. Five degrees elevation: 2,100 km and about 3.4 dB more. Why a reserve: pointing, polarization, rain, aging; a negative margin is more errors, not silence.'),
    ('D · Rate, bandwidth and volume', 'T4, d1 to d5', 'd1', 'Rate against margin: double costs 3 dB, ten times costs 10; three ways to pay (bigger dish, stronger transmitter, better code). Bandwidth bars: S under 100 MHz, X 375. Volume = rate × time: 560 Mbit/s × 10 min = 336 Gbit (about 42 GB). A latitude map: Matera 41 degrees, about 50 min a day, 1.6 Tbit, a quarter; Svalbard 78 degrees, about 150 min. A pass with the minimum elevation raised, trimming both ends.'),
    ('E · Three things to take away; the next topic', 'T5, e1 to e4, END', 'e1', 'Three takeaway cards, then the quarter bar of one station and the card "Next topic: station networks".'),
]
SCREEN_NOTE = 'Two versions: every word on screen comes from the video\'s dictionary (English strings in the code, Hebrew from DICT); symbols inside formulas (G, η, π, D, λ, L, d, e, θ, Eb/N0, G/T) and the names S, X, Ka, UHF, TT&C, CCSDS, TLE, EIRP, dBi, dBm, UTC, GPS, GNSS, L0, L1A, L1B, L1C, L2A, GCS, GRS, SOP, UCS, ESTRACK, DSN, EDRS, SatNOGS and UNOOSA stay in Latin letters in both, as in the chapter; outside a formula a unit is a word (\'dB\' / \'דציבל\', \'km\' / \'ק"מ\', \'Mbit/s\' / \'מגה-ביט בשנייה\'). Layouts that follow reading order are mirrored with X(): the title card, chips and readouts beside a picture, lists, tables, side-by-side panels, the takeaways and the next-topic card. Diagrams, maps and graphs are not mirrored: a map has north up and east to the right, the sky dome has north up with the zenith in the centre, time and distance grow to the right, power and decibels grow upward, and the mission chain runs from the request on the left to the product on the right in both versions. A number with a unit is written per language through one helper, and no lone degree sign, comparison sign or arrow character is set next to Hebrew text: the word is written (\'מעלות\') or the arrow is drawn.'
FACTS = [
    ('f1', 'A small satellite sends a tenth of a watt; less than a millionth of a millionth reaches the dish (s2)', '0.1 W; under 10⁻¹² of it', 'Chapter 13, topic 4 (opening) and summary', '', ''),
    ('f2', 'Twice the distance: a quarter per square metre, minus 6 dB; squares at 500, 1,000 and 2,000 km: 1, 4, 16 (a1, a2)', '−6 dB', 'Computed: 10·log(1/4) = −6.0 dB', 'Chapter 13, topic 4, "הפסד המרחב החופשי" (content/topic-04.html)', ''),
    ('f3', 'Lfs = (4πd/λ)² (a3)', 'formula', 'Chapter 13, topic 4', 'Fact log f36', ''),
    ('f4', 'S band, 2.25 GHz, 1,407 km: 162.5 dB, one part in about 18 million billion (a4)', '162.5 dB; 1.8·10¹⁶', 'Computed: 20·log 1407 + 20·log 2250 + 32.45 = 162.45 dB; 10^16.25 = 1.8·10¹⁶', 'Chapter 13, topic 4', 'Fact log f36, f37 (UNOOSA rounds to 162.4)'),
    ('f5', 'The catching area of an isotropic antenna is λ²/4π (a5)', 'formula', 'Chapter 13, topic 4', '', ''),
    ('f6', 'UNOOSA example: 500 km, S band, 2.4 m dish; 20 dBm, cable minus 1, satellite antenna 4 dBi, EIRP 23 dBm (b1, b2)', '20 − 1 + 4 = 23 dBm', 'Chapter 13, topic 4', 'Fact log f37', ''),
    ('f7', 'Dish 32 dBi (2.4 m, 50 percent); system temperature 135 K; G/T = 32 − 21.3 = 10.7 dB/K (b3, b4)', '10·log 135 = 21.3', 'Computed: 0.5 × (π × 2.4 / 0.1333)² = 1,600 = 32.0 dBi; 10·log 135 = 21.30', 'Chapter 13, topic 4', 'Fact log f37'),
    ('f8', 'A published G/T of about 31.5 dB/K for a 7.5 m X-band dish (on screen only, b4)', '31.5 dB/K', 'Chapter 13, topic 4', 'Fact log f27', ''),
    ('f9', 'In X (8.1 GHz) the loss grows by 11 dB and the same dish gains 11 dB more; the real price is rain (b5)', '11 dB', 'Computed: 20·log(8.1/2.25) = 11.1 dB', 'Chapter 13, topic 4', ''),
    ('f10', 'Eb/N0; BPSK needs 9.6 dB for one error in 100,000 (c1)', '9.6 dB', 'Chapter 13, topic 4', 'Fact log f37', ''),
    ('f11', '23 − 162.5 + 32: about minus 107.4 dBm arrives (c3)', '−107.4 dBm', 'Computed: 23 − 162.45 + 32.0 = −107.45 dBm', 'Chapter 13, topic 4 (simulation t4-budget)', ''),
    ('f12', 'Link margin about 10 dB (c4)', 'about 10 dB', 'Chapter 13, topic 4 (the UNOOSA original, rounded down, gives about 9)', 'Fact log f37 (9.3 dB)', ''),
    ('f13', 'Ten times the rate: the margin almost gone; at 5 degrees elevation, about 2,100 km and about 3.4 dB more (c5)', '−10 dB; 3.4 dB', 'Computed: 20·log(2100/1407) = 3.5 dB', 'Chapter 13, topic 4; fact log f37 (minus 0.7 at 1,000 kbit/s)', '2,100 km is on screen only.'),
    ('f14', 'Double the rate costs 3 dB, ten times costs 10 (d1)', '10·log 2 = 3.0', 'Computed', 'Chapter 13, topic 4', ''),
    ('f15', 'Bandwidth: under 100 MHz in S, 375 in X (d2)', '100 MHz; 375 MHz', 'Chapter 13, topic 4; fact log f39 (X 8,025 to 8,400 MHz = 375)', '', ''),
    ('f16', 'Volume = rate × time: 560 Mbit/s × 10 min = 336 Gbit, about 42 GB (d3)', '336 Gbit', 'Computed: 560 × 600 = 336,000 Mbit; / 8 = 42 GB', 'Chapter 13, topic 4', 'Fact log f41; 42 GB on screen only.'),
    ('f17', "Matera, 41 degrees: about 5 passes, about 50 min a day, about 1.6 Tbit, a quarter of a day's images; Svalbard, 78 degrees: almost all 14 orbits, about 150 min (d4)", '50 min; 1.6 Tbit; 150 min', 'Computed: 560 Mbit/s × 3,000 s = 1.68 Tbit', 'Chapter 13, topic 4; fact log f12', ''),
    ('f18', 'A higher minimum elevation trims both ends of the pass: weaker link at low elevation, but longer (d5)', 'statement', 'Chapter 13, topic 4', 'Fact log f40', ''),
]
CHECKS = [
    'Every number and claim was checked against the chapter itself on 2026-12-22 (content/*.html, data/*.json, sims/*.js and the fact log plan/01-sources.md); the fact list above names the place of each.',
    'Both languages pass build_timeline.py --estimate under 5:00 (English 4:45, Hebrew 4:32 by word count); every row has the same number of cue words in both languages, in the same order.',
    'For the Hebrew recording: words with two readings and technical terms carry niqqud in `say` (listed in `MARKED`; the test text is in the chapter videos/plan.md).',
]
TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'
COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'

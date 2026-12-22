"""Apollo chapter 9, topic 6 summary video, "The electromagnetic wave and modulation" (2026-12-22): the narration, one row
per change on screen. The video opens the topic page and sums up the whole topic, so a learner who already knows the
material can watch it and go straight to the topic quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can
follow).

Single source of truth for build_timeline.py (run it with --video ch09_t6; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/t6.script.md). Row format as in ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words per language where the picture changes inside the row; the same number of cues in the same order in
           both languages; turned into indices below, counted in the text the voice reads (say for Hebrew), niqqud
           ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Numbers follow topic 6 of the chapter (content/topic-06.html; fact log plan/01-sources.md f37 to f53): a charge makes an
electric field (topic 1); when it moves, the change spreads at the speed of light; an alternating current in a wire,
electrons swinging hundreds of millions of times a second, sends the changes away like ripples: an electromagnetic wave,
and the wire is an antenna; the electric and magnetic fields are perpendicular to each other and to the direction of
travel and keep each other going with no medium; in a dipole (two rods in a line) the electric field is parallel to the
rods; at 100 MHz and at 1,000 MHz the wave moves at the same speed, about 300,000 km/s; the course book says waves are
"created by photons" that "carry the wave": a radio wave comes from accelerating charges, the photon is the wave's smallest
energy packet, about 7 x 10^-26 J at 100 MHz (on screen only); lambda = c / f: 100 MHz (FM radio) 3 m, GPS (1,575.42 MHz)
19 cm, 10 GHz 3 cm; a half-wave dipole is about 1.4 m for FM and about 9 cm for GPS; a dish of a given size makes a
narrower beam at a shorter wave (chapter 13, link budget); ITU names: VHF 30 to 300 MHz, UHF to 3,000 MHz, letters above
1 GHz (L, S, C, X, Ku, Ka); the ISS ham-radio relay at 145.8 MHz (VHF, f45), Earth observation downlinks in X band
(8,025 to 8,400 MHz, f44), satellite TV in Ku (f47); the ionosphere reflects and bends waves below a few tens of MHz,
high frequencies leave room for wide bands and small antennas, rain absorbs above about 10 GHz (f53); a carrier at a fixed
frequency, say 8,200 MHz, says nothing but "I'm here"; modulation changes one property of the wave with the data: AM the
amplitude (on for 1, off for 0), FM the frequency (one frequency for 1, another for 0), PSK the phase (0 inverted by half a
cycle); the receiver multiplies by the expected shapes and adds (topic 5); in PSK the two shapes are the same wave with
opposite signs, in FM two different waves, in AM one is silence; at the same peak power FM needs 3 dB more than PSK and AM
6 dB more; at 6 dB PSK errs on about 1 bit in 420, FM 1 in 43, AM 1 in 13 (checked: Q(2.83), Q(2.0), Q(1.41)); so digital
satellite links use mostly the PSK family; in on-off AM a run of zeros looks like a lost link, in PSK every bit has a wave;
a symbol is a stretch in which the wave stays in one state; with rectangular pulses the main lobe is twice the symbol rate
(f51); 10 Mb/s BPSK takes 20 MHz and fits a 36 MHz channel, a usual width on a communications satellite; double the rate
needs 40 MHz and does not fit; QPSK (four phases, two bits a symbol) halves the band; shaped pulses squeeze the spectrum to
about 1 to 1.35 times the symbol rate; QPSK errs like BPSK at the same power per bit; from 8PSK on each bit needs a higher
signal-to-noise ratio; an observation satellite sending 560 Mb/s in 375 MHz (f44, f46) needs several bits a symbol and
shaped pulses, and pays in power and antenna size; the full chain of ten links (measure, sample, code, modulate, antenna,
path, filter, correlation, decide and correct, rebuild); the trade-offs: bits per sample against data rate, a wide band
against noise, a high rate against power. Differential PSK, DVB-S2 and Shannon's limit stay on the page (deep dive), not in
the video.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.0),
    dict(id="s1", en="A short summary of topic six: how to put bits on a radio wave, and send them into space.",
         he="סיכום קצר של הנושא השישי: איך שמים ביטים על גל רדיו ושולחים אותם לחלל?",
         say="סיכום קָצָר של הנושא השישי: איך שמים ביטים על גל רדיו ושולחים אותם לחלל?",
         cues=dict(en=["bits"], he=["ביטים"]), hold=0.3),
    # ---- A · From a current in an antenna to an electromagnetic wave
    dict(id="a1", en="When a charge moves, the change in its field spreads outward at the speed of light.",
         he="כשמטען זז, השינוי בשדה שלו מתפשט החוצה במהירות האור.",
         say="כשמטען זָז, השינוי בַּשָּׂדֶה שלו מתפשט החוצה במהירות האור.",
         cues=dict(en=["moves", "light"], he=["זז", "האור"])),
    dict(id="a2", en="An alternating current in a wire, hundreds of millions of swings a second, sends the changes out like ripples. That's an electromagnetic wave, and the wire is an antenna.",
         he="זרם חילופין בתיל, מאות מיליוני תנודות בשנייה, שולח את השינויים החוצה כמו אדוות. זה גל אלקטרומגנטי, והתיל הוא אנטנה.",
         say="זֶרֶם חִילּוּפִין בְּתַיִל, מאות מיליוני תנודות בשנייה, שולח את השינויים החוצה כמו אַדְווֹת. זה גל אֶלֶקְטְרוֹמַגְנֶטִי, וְהַתַּיִל הוא אנטנה.",
         cues=dict(en=["alternating", "ripples", "antenna"], he=["חילופין", "אדוות", "אנטנה"])),
    dict(id="a3", en="An electric and a magnetic field, at right angles, keep each other going with no medium. In a dipole, the electric field is parallel to the rods.",
         he="שדה חשמלי ושדה מגנטי, מאונכים זה לזה, ממשיכים זה את זה בלי תווך. בדיפול, השדה החשמלי מקביל למוטות.",
         say="שָׂדֶה חשמלי וְשָׂדֶה מגנטי, מאונכים זה לזה, ממשיכים זה את זה בלי תָּוֶוךְ. בְּדִיפּוֹל, הַשָּׂדֶה החשמלי מקביל למוטות.",
         cues=dict(en=["magnetic", "medium", "dipole"], he=["מגנטי", "תווך", "בדיפול"])),
    dict(id="a4", en="And a correction to the course book: a radio wave isn't carried by photons. It comes from accelerating charges.",
         he="ותיקון לספר הקורס: גל רדיו לא נישא על פוטונים. הוא נוצר ממטענים שמאיצים.",
         say="ותיקון לְסֵפֶר הקורס: גל רדיו לא נישא על פוֹטוֹנִים. הוא נוצר ממטענים שמאיצים.",
         cues=dict(en=["correction", "photons", "accelerating"], he=["ותיקון", "פוטונים", "שמאיצים"]), hold=0.5),
    # ---- B · Wavelength and frequency bands
    dict(id="T1", dur=0.6),
    dict(id="b1", en="Every frequency moves at the speed of light, c. In one cycle the wave covers one wavelength, so lambda equals c over f, where f is the frequency.",
         he="כל תדר מתקדם במהירות האור, c. במחזור אחד הגל עובר אורך גל אחד, ולכן λ = c/f, כש-f הוא התדר.",
         say="כל תֶּדֶר מתקדם במהירות האור, סִי. במחזור אחד הגל עובר אורך גל אחד, ולכן לַמְדָּא שווה סִי חֶלְקֵי אֶף, כְּשֶׁאֶף הוא הַתֶּדֶר.",
         cues=dict(en=["speed", "wavelength", "lambda"], he=["במהירות", "גל", "למדא"])),
    dict(id="b2", en="A hundred megahertz, FM radio, gives three meters, and a dipole of half that, one point four meters. GPS: nineteen centimeters.",
         he="ב-100 מגה-הרץ, רדיו FM, אורך הגל 3 מטרים, ודיפול של חצי ממנו, 1.4 מטר. ב-GPS אורך הגל 19 ס״מ.",
         say="במאה מֶגָה-הֶרְץ, רדיו אֶף אֶם, אורך הגל שלושה מטרים, וְדִיפּוֹל של חצי ממנו, מטר וארבע עשיריות. בג׳י פי אס אורך הגל תשעה עשר סנטימטרים.",
         cues=dict(en=["hundred", "half", "nineteen"], he=["במאה", "חצי", "תשעה"])),
    dict(id="b3", en="The bands have names: VHF up to three hundred megahertz, UHF to three thousand, then letters from L to Ka.",
         he="לתחומים יש שמות: VHF עד 300 מגה-הרץ, UHF עד 3,000, ומעל גיגה-הרץ אותיות, מ-L ועד Ka.",
         say="לתחומים יש שמות: וִי אֵייץ׳ אֶף עד שלוש מאות מֶגָה-הֶרְץ, יוּ אֵייץ׳ אֶף עד שלושת אלפים, ומעל גִּיגָה-הֶרְץ אותיות, מֵאֶל ועד קֵיי אֵיי.",
         cues=dict(en=["VHF", "UHF", "letters"], he=["וי", "יו", "אותיות"])),
    dict(id="b4", en="The space station's ham-radio relay is in VHF. Observation satellites send their data in X band, and satellite TV comes in Ku.",
         he="ממסר החובבים של תחנת החלל נמצא ב-VHF. לווייני תצפית מורידים נתונים בתחום X, וטלוויזיה מלוויין מגיעה ב-Ku.",
         say="ממסר החובבים של תחנת החלל נמצא בְּוִי אֵייץ׳ אֶף. לווייני תצפית מורידים נתונים בתחום אֶקְס, וטלוויזיה מלוויין מגיעה בְּקֵיי יוּ.",
         cues=dict(en=["relay", "Observation", "TV"], he=["ממסר", "תצפית", "וטלוויזיה"])),
    dict(id="b5", en="It's a trade-off. Below a few tens of megahertz the ionosphere bends the wave back. Higher up there's room for wide bands, but above about ten gigahertz, rain absorbs.",
         he="זו פשרה. מתחת לכמה עשרות מגה-הרץ היונוספרה מחזירה את הגל. למעלה יש מקום לפסים רחבים, אבל מעל כ-10 גיגה-הרץ הגשם בולע.",
         say="זו פשרה. מתחת לכמה עשרות מֶגָה-הֶרְץ הַיּוֹנוֹסְפֵרָה מחזירה את הגל. למעלה יש מקום לפסים רחבים, אבל מעל כעשרה גִּיגָה-הֶרְץ הגשם בולע.",
         cues=dict(en=["ionosphere", "wide", "rain"], he=["היונוספרה", "רחבים", "הגשם"]), hold=0.5),
    # ---- C · Modulation: AM, FM and PSK
    dict(id="T2", dur=0.6),
    dict(id="c1", en="A carrier at a fixed frequency repeats forever, so it says only: I'm here. To send data, you change one of its properties: modulation.",
         he="גל נושא בתדר קבוע חוזר על עצמו, ולכן הוא אומר רק: אני כאן. כדי להעביר מידע משנים אחת מהתכונות שלו: אפנון.",
         say="גל נושא בְּתֶדֶר קבוע חוזר על עצמו, ולכן הוא אומר רק: אני כאן. כדי להעביר מידע משנים אחת מהתכונות שלו: אִפְנוּן.",
         cues=dict(en=["carrier", "here", "modulation"], he=["נושא", "כאן", "אפנון"])),
    dict(id="c2", en="AM changes the amplitude: on for one, off for zero. FM changes the frequency. And PSK changes the phase: for zero, the wave is flipped.",
         he="ב-AM משנים את האמפליטודה: דולק ל-1, כבוי ל-0. ב-FM משנים את התדר. וב-PSK משנים את הפאזה: ל-0 הגל הפוך.",
         say="בְּאֵיי אֶם משנים את הָאַמְפְּלִיטוּדָה: דולק לאחד, כבוי לאפס. בְּאֶף אֶם משנים את הַתֶּדֶר. וּבְפִּי אֶס קֵיי משנים את הַפָּאזָה: לאפס הגל הפוך.",
         cues=dict(en=["AM", "FM", "PSK"], he=["באיי", "באף", "ובפי"])),
    dict(id="c3", en="The receiver multiplies and adds, as in topic five. In PSK the two shapes are opposite; in AM one is silence, and noise alone can look like a wave.",
         he="המקלט כופל וסוכם, כמו בנושא החמישי. ב-PSK שתי הצורות הפוכות; ב-AM אחת מהן שקט, ורעש לבדו נראה כמו גל.",
         say="הַמַּקְלֵט כופל וסוכם, כמו בנושא החמישי. בְּפִּי אֶס קֵיי שתי הצורות הפוכות; בְּאֵיי אֶם אחת מהן שקט, ורעש לבדו נִרְאֶה כמו גל.",
         cues=dict(en=["multiplies", "opposite", "silence"], he=["כופל", "הפוכות", "שקט"])),
    dict(id="c4", en="So at the same peak power, FM needs three decibels more than PSK for the same errors, and AM needs six.",
         he="לכן באותו הספק שיא, FM צריך 3 דציבל יותר מ-PSK כדי לשגות באותה מידה, ו-AM צריך 6.",
         say="לכן באותו הֶסְפֵּק שיא, אֶף אֶם צריך שלושה דֶּצִיבֶּל יותר מִפִּי אֶס קֵיי כדי לשגות באותה מידה, וְאֵיי אֶם צריך שישה.",
         cues=dict(en=["three", "six"], he=["שלושה", "שישה"])),
    dict(id="c5", en="An example at six decibels: PSK errs on about one bit in four hundred twenty, FM on one in forty-three, and AM on one in thirteen.",
         he="דוגמה, ב-6 דציבל: PSK שוגה בביט אחד מכל 420 בערך, FM באחד מ-43, ו-AM באחד מ-13.",
         say="דוגמה, בשישה דֶּצִיבֶּל: פִּי אֶס קֵיי שוגה בביט אחד מכל ארבע מאות ועשרים בְּעֵרֶךְ, אֶף אֶם באחד מארבעים ושלושה, וְאֵיי אֶם באחד משלושה עשר.",
         cues=dict(en=["six", "four", "forty-three", "thirteen"], he=["בשישה", "ארבע", "מארבעים", "משלושה"])),
    dict(id="c6", en="That's why satellite links use mostly the PSK family. And in AM, a run of zeros looks just like a lost link.",
         he="לכן תקשורת לוויינית משתמשת בעיקר במשפחת PSK. וב-AM, רצף אפסים נראה בדיוק כמו קישור שנפל.",
         say="לכן תקשורת לוויינית משתמשת בעיקר במשפחת פִּי אֶס קֵיי. וּבְאֵיי אֶם, רצף אפסים נראה בדיוק כמו קישור שנפל.",
         cues=dict(en=["family", "zeros"], he=["במשפחת", "אפסים"]), hold=0.5),
    # ---- D · Bandwidth and data rate
    dict(id="T3", dur=0.6),
    dict(id="d1", en="How many bits a second? Each stretch in one state is a symbol, and with rectangular pulses the main lobe is twice the symbol rate.",
         he="כמה ביטים בשנייה? כל פרק זמן במצב אחד נקרא סמל, ובפולסים מלבניים האונה הראשית רחבה פי 2 מקצב הסמלים.",
         say="כמה ביטים בשנייה? כל פרק זמן במצב אחד נקרא סֵמֶל, וּבְפּוּלְסִים מלבניים הָאוּנָּה הראשית רחבה פי שניים מקצב הַסְּמָלִים.",
         cues=dict(en=["symbol", "lobe", "twice"], he=["סמל", "האונה", "שניים"])),
    dict(id="d2", en="An example: ten megabits a second in BPSK take twenty megahertz, and fit a thirty-six megahertz channel. Double the rate needs forty, and doesn't fit.",
         he="דוגמה: 10 מגה-ביט בשנייה באפנון BPSK תופסים 20 מגה-הרץ, ונכנסים לערוץ של 36 מגה-הרץ. קצב כפול דורש 40, ולא נכנס.",
         say="דוגמה: עשרה מֶגָה-ביט בשנייה באפנון בִּי פִּי אֶס קֵיי תופסים עשרים מֶגָה-הֶרְץ, ונכנסים לערוץ של שלושים ושישה מֶגָה-הֶרְץ. קצב כפול דורש ארבעים, ולא נכנס.",
         cues=dict(en=["ten", "twenty", "thirty-six", "forty"], he=["עשרה", "עשרים", "שלושים", "ארבעים"])),
    dict(id="d3", en="Two ways out. QPSK puts two bits in each symbol and halves the band, almost for free. And shaped pulses squeeze the spectrum.",
         he="שתי דרכים לצאת מזה. באפנון QPSK יש שני ביטים בכל סמל, והפס נחצה כמעט בחינם. ופולסים מעוצבים דוחסים את הספקטרום.",
         say="שתי דרכים לצאת מזה. באפנון קְיוּ פִּי אֶס קֵיי יש שני ביטים בכל סֵמֶל, והפס נחצה כמעט בחינם. וּפּוּלְסִים מעוצבים דוחסים את הַסְּפֶּקְטְרוּם.",
         cues=dict(en=["QPSK", "halves", "shaped"], he=["קיו", "נחצה", "ופולסים"])),
    dict(id="d4", en="From 8PSK on, every bit needs more signal-to-noise. So five hundred sixty megabits a second in three hundred seventy-five megahertz cost power and antennas.",
         he="מ-8PSK והלאה כל ביט דורש יחס אות לרעש גבוה יותר. כך 560 מגה-ביט בשנייה ב-375 מגה-הרץ עולים בהספק ובאנטנות.",
         say="מִשְּׁמוֹנֶה פִּי אֶס קֵיי והלאה כל ביט דורש יחס אות לרעש גבוה יותר. כך חמש מאות ושישים מֶגָה-ביט בשנייה בשלוש מאות שבעים וחמישה מֶגָה-הֶרְץ עולים בַּהֶסְפֵּק ובאנטנות.",
         cues=dict(en=["8PSK", "five", "cost"], he=["משמונה", "חמש", "עולים"]), hold=0.5),
    # ---- E · The full chain
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Now the chapter's question: information to a wave, and back. Light becomes voltage and bits, with error-correction and sync, on the phase of an X-band carrier.",
         he="ועכשיו לשאלת הפרק, ממידע לגל ובחזרה. אור הופך למתח ולביטים, עם תיקון שגיאות וסנכרון, על הפאזה של גל נושא בתחום X.",
         say="ועכשיו לשאלת הפרק, ממידע לגל ובחזרה. אור הופך לְמֶתַח ולביטים, עם תיקון שגיאות וְסִנְכְּרוּן, על הַפָּאזָה של גל נושא בתחום אֶקְס.",
         cues=dict(en=["back", "voltage", "sync", "phase"], he=["ובחזרה", "למתח", "וסנכרון", "הפאזה"])),
    dict(id="e2", en="On the way the wave weakens and picks up thermal noise. The receiver filters, finds the sync by correlation, decides, and the code fixes flips. Bits become numbers, and an image.",
         he="בדרך הגל נחלש, ורעש תרמי מצטרף. המקלט מסנן, מוצא את הסנכרון בקורלציה, מחליט, והקוד מתקן. הביטים חוזרים למספרים, ולתמונה.",
         say="בדרך הגל נחלש, ורעש תֶּרְמִי מצטרף. הַמַּקְלֵט מְסַנֵּן, מוצא את הַסִּנְכְּרוּן בְּקוֹרֶלַצְיָה, מחליט, וְהַקּוֹד מתקן. הביטים חוזרים לְמִסְפָּרִים, ולתמונה.",
         cues=dict(en=["weakens", "filters", "correlation", "numbers"], he=["נחלש", "מסנן", "בקורלציה", "למספרים"])),
    dict(id="e3", en="Each link has a trade-off: bits per sample against data rate, a wide band against noise, a high rate against power.",
         he="בכל חוליה יש פשרה: ביטים לדגימה מול קצב נתונים, פס רחב מול רעש, קצב גבוה מול הספק.",
         say="בכל חוליה יש פשרה: ביטים לדגימה מול קצב נתונים, פס רחב מול רעש, קצב גבוה מול הֶסְפֵּק.",
         cues=dict(en=["sample", "band", "power"], he=["לדגימה", "פס", "הספק"]), hold=0.5),
    # ---- F · Three things to take away; the chapter summary
    dict(id="T5", dur=0.6),
    dict(id="f1", en="Three things to take away. One: an oscillating current in an antenna makes an electromagnetic wave. Lambda is c over f, and a dipole is about half of it.",
         he="שלושה דברים לקחת מהנושא. אחד: זרם מתנודד באנטנה יוצר גל אלקטרומגנטי. λ = c/f, ודיפול ארוך כחצי ממנו.",
         say="שלושה דברים לקחת מהנושא. אחד: זֶרֶם מתנודד באנטנה יוצר גל אֶלֶקְטְרוֹמַגְנֶטִי. לַמְדָּא שווה סִי חֶלְקֵי אֶף, וְדִיפּוֹל ארוך כחצי ממנה.",
         cues=dict(en=["One", "Lambda"], he=["אחד", "למדא"])),
    dict(id="f2", en="Two: modulation changes amplitude, frequency or phase, and at the same peak power PSK errs least.",
         he="שניים: אפנון משנה אמפליטודה, תדר או פאזה, ובאותו הספק שיא PSK שוגה הכי מעט.",
         say="שניים: אִפְנוּן משנה אַמְפְּלִיטוּדָה, תֶּדֶר או פָּאזָה, ובאותו הֶסְפֵּק שיא פִּי אֶס קֵיי שוגה הכי מעט.",
         cues=dict(en=["Two", "least"], he=["שניים", "מעט"])),
    dict(id="f3", en="Three: a rate needs a band. QPSK halves it almost free; beyond it, every bit costs signal-to-noise.",
         he="שלושה: קצב דורש פס. QPSK חוצה אותו כמעט בחינם; מעבר לו, כל ביט עולה ביחס אות לרעש.",
         say="שלושה: קצב דורש פס. קְיוּ פִּי אֶס קֵיי חוצה אותו כמעט בחינם; מעבר לו, כל ביט עולה ביחס אות לרעש.",
         cues=dict(en=["Three", "free"], he=["שלושה", "בחינם"]), hold=0.5),
    dict(id="f4", en="That's the whole chain. In the chapter summary: planning it ourselves, to bring down an image from a small satellite.",
         he="זו השרשרת כולה. בסיכום הפרק: מתכננים אותה בעצמנו, להורדת תמונה מלוויין קטן.",
         cues=dict(en=["chain", "summary", "image"], he=["השרשרת", "בסיכום", "תמונה"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "b1"],
           "B": ["b2", "b3", "b4", "b5", "c1"],
           "C": ["c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "e1"],
           "E": ["e2", "e3", "f1", "f2", "f3", "f4"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "b1"],
           "B": ["b2", "b3", "b4", "b5", "c1"],
           "C": ["c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "e1"],
           "E": ["e2", "e3", "f1", "f2", "f3", "f4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "קָצָר", "homograph: katsar (short) vs ketser (a short circuit)", "katsar"),
    ("a1", "זָז", "short verb, read zaz (moves)", "zaz"),
    ("a1", "בַּשָּׂדֶה", "homograph: sade (a field), with ba-", "ba-sade"),
    ("a2", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("a2", "חִילּוּפִין", "technical term: zerem chilufin (alternating current)", "chilufin"),
    ("a2", "בְּתַיִל", "rare word: tayil (a wire)", "be-tayil"),
    ("a2", "אַדְווֹת", "rare word: advot (ripples)", "advot"),
    ("a2", "אֶלֶקְטְרוֹמַגְנֶטִי", "technical loanword (electromagnetic)", "elektromagneti"),
    ("a2", "וְהַתַּיִל", "rare word: tayil (a wire)", "ve-ha-tayil"),
    ("a3", "שָׂדֶה", "homograph: sade (a field) vs the construct sde", "sade"),
    ("a3", "וְשָׂדֶה", "homograph: sade (a field) vs sh- readings", "ve-sade"),
    ("a3", "תָּוֶוךְ", "rare word: tavekh (a medium)", "tavekh"),
    ("a3", "בְּדִיפּוֹל", "loanword (dipole), with be-", "be-dipol"),
    ("a3", "הַשָּׂדֶה", "homograph: sade (a field)", "ha-sade"),
    ("a4", "לְסֵפֶר", "homograph: sefer (a book) vs sapar (a barber)", "le-sefer"),
    ("a4", "פוֹטוֹנִים", "loanword (photon): f, not p", "fotonim"),
    ("b1", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("b1", "סִי", "Latin letter name (c)", "si"),
    ("b1", "לַמְדָּא", "Greek letter name (lambda)", "lamda"),
    ("b1", "סִי", "Latin letter name (c)", "si"),
    ("b1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("b1", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("b1", "כְּשֶׁאֶף", "Latin letter name (f), with ke-she-", "ke-she-ef"),
    ("b1", "הַתֶּדֶר", "homograph: teder (frequency) vs tadir (frequent)", "ha-teder"),
    ("b2", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("b2", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("b2", "אֶם", "letter names of an English acronym", "em"),
    ("b2", "וְדִיפּוֹל", "technical loanword (dipole)", "ve-dipol"),
    ("b3", "וִי", "letter names of an English acronym", "vi"),
    ("b3", "אֵייץ׳", "letter names of an English acronym", "eych"),
    ("b3", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("b3", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("b3", "יוּ", "letter names of an English acronym", "yu"),
    ("b3", "אֵייץ׳", "letter names of an English acronym", "eych"),
    ("b3", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("b3", "גִּיגָה-הֶרְץ", "loanword (gigahertz)", "giga-herts"),
    ("b3", "מֵאֶל", "letter names of an English acronym", "me-el"),
    ("b3", "קֵיי", "letter names of an English acronym", "key"),
    ("b3", "אֵיי", "letter names of an English acronym", "ey"),
    ("b4", "בְּוִי", "letter names of an English acronym", "be-vi"),
    ("b4", "אֵייץ׳", "letter names of an English acronym", "eych"),
    ("b4", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("b4", "אֶקְס", "letter name (X, the band)", "eks"),
    ("b4", "בְּקֵיי", "letter names of an English acronym", "be-key"),
    ("b4", "יוּ", "letter names of an English acronym", "yu"),
    ("b5", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("b5", "הַיּוֹנוֹסְפֵרָה", "technical loanword (ionosphere)", "ha-yonosfera"),
    ("b5", "גִּיגָה-הֶרְץ", "loanword (gigahertz)", "giga-herts"),
    ("c1", "בְּתֶדֶר", "technical term: teder (frequency)", "be-teder"),
    ("c1", "אִפְנוּן", "technical term: ipnun (modulation)", "ipnun"),
    ("c2", "בְּאֵיי", "letter names of an English acronym (AM)", "be-ey"),
    ("c2", "אֶם", "letter names of an English acronym", "em"),
    ("c2", "הָאַמְפְּלִיטוּדָה", "loanword (amplitude)", "ha-amplituda"),
    ("c2", "בְּאֶף", "letter names of an English acronym (FM)", "be-ef"),
    ("c2", "אֶם", "letter names of an English acronym", "em"),
    ("c2", "הַתֶּדֶר", "homograph: teder (frequency) vs tadir (frequent)", "ha-teder"),
    ("c2", "וּבְפִּי", "letter names of an English acronym (PSK): pi, not fi", "u-ve-pi"),
    ("c2", "אֶס", "letter names of an English acronym", "es"),
    ("c2", "קֵיי", "letter names of an English acronym", "key"),
    ("c2", "הַפָּאזָה", "loanword (phase)", "ha-faza"),
    ("c3", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("c3", "בְּפִּי", "letter names of an English acronym (PSK): pi, not fi", "be-pi"),
    ("c3", "אֶס", "letter names of an English acronym", "es"),
    ("c3", "קֵיי", "letter names of an English acronym", "key"),
    ("c3", "בְּאֵיי", "letter names of an English acronym (AM)", "be-ey"),
    ("c3", "אֶם", "letter names of an English acronym", "em"),
    ("c3", "נִרְאֶה", "homograph: nire (looks; we will see) vs nira (was seen)", "nire"),
    ("c4", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("c4", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("c4", "אֶם", "letter names of an English acronym", "em"),
    ("c4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c4", "מִפִּי", "letter names of an English acronym (PSK): pi, not fi", "mi-pi"),
    ("c4", "אֶס", "letter names of an English acronym", "es"),
    ("c4", "קֵיי", "letter names of an English acronym", "key"),
    ("c4", "וְאֵיי", "letter names of an English acronym (AM)", "ve-ey"),
    ("c4", "אֶם", "letter names of an English acronym", "em"),
    ("c5", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("c5", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("c5", "אֶס", "letter names of an English acronym", "es"),
    ("c5", "קֵיי", "letter names of an English acronym", "key"),
    ("c5", "בְּעֵרֶךְ", "homograph: erech (a value) vs arach (arranged)", "be-erech"),
    ("c5", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("c5", "אֶם", "letter names of an English acronym", "em"),
    ("c5", "וְאֵיי", "letter names of an English acronym (AM)", "ve-ey"),
    ("c5", "אֶם", "letter names of an English acronym", "em"),
    ("c6", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("c6", "אֶס", "letter names of an English acronym", "es"),
    ("c6", "קֵיי", "letter names of an English acronym", "key"),
    ("c6", "וּבְאֵיי", "letter names of an English acronym (AM)", "u-ve-ey"),
    ("c6", "אֶם", "letter names of an English acronym", "em"),
    ("d1", "סֵמֶל", "homograph: semel (a symbol) vs samal (a sergeant)", "semel"),
    ("d1", "וּבְפּוּלְסִים", "loanword (pulses), with u-be-", "u-ve-pulsim"),
    ("d1", "הָאוּנָּה", "technical term: una (a lobe of a spectrum)", "ha-una"),
    ("d1", "הַסְּמָלִים", "homograph: smalim (symbols) vs samalim (sergeants)", "ha-smalim"),
    ("d2", "מֶגָה-ביט", "loanword (megabit)", "mega-bit"),
    ("d2", "בִּי", "letter names of an English acronym", "bi"),
    ("d2", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("d2", "אֶס", "letter names of an English acronym", "es"),
    ("d2", "קֵיי", "letter names of an English acronym", "key"),
    ("d2", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("d2", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("d3", "קְיוּ", "letter names of an English acronym", "kyu"),
    ("d3", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("d3", "אֶס", "letter names of an English acronym", "es"),
    ("d3", "קֵיי", "letter names of an English acronym", "key"),
    ("d3", "סֵמֶל", "homograph: semel (a symbol) vs samal (a sergeant)", "semel"),
    ("d3", "וּפּוּלְסִים", "loanword (pulses), with u-", "u-pulsim"),
    ("d3", "הַסְּפֶּקְטְרוּם", "loanword (spectrum)", "ha-spektrum"),
    ("d4", "מִשְּׁמוֹנֶה", "number before a Latin name (8PSK), read mi-shmone", "mi-shmone"),
    ("d4", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("d4", "אֶס", "letter names of an English acronym", "es"),
    ("d4", "קֵיי", "letter names of an English acronym", "key"),
    ("d4", "מֶגָה-ביט", "loanword (megabit)", "mega-bit"),
    ("d4", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("d4", "בַּהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ba-hespek"),
    ("e1", "לְמֶתַח", "homograph: metach (voltage) vs matach (stretched)", "le-metach"),
    ("e1", "וְסִנְכְּרוּן", "loanword (synchronization), with ve-", "ve-sinkhron"),
    ("e1", "הַפָּאזָה", "loanword (phase)", "ha-faza"),
    ("e1", "אֶקְס", "letter name (X, the band)", "eks"),
    ("e2", "תֶּרְמִי", "loanword (thermal)", "termi"),
    ("e2", "הַמַּקְלֵט", "homograph: maklet (a receiver) vs miklat (a shelter)", "ha-maklet"),
    ("e2", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("e2", "הַסִּנְכְּרוּן", "loanword (synchronization)", "ha-sinkrun"),
    ("e2", "בְּקוֹרֶלַצְיָה", "technical loanword (correlation), with be-", "be-korelatsya"),
    ("e2", "וְהַקּוֹד", "short loanword: kod (a code)", "ve-ha-kod"),
    ("e2", "לְמִסְפָּרִים", "homograph: mispar (number) vs mesaper (tells)", "le-misparim"),
    ("e3", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("f1", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("f1", "אֶלֶקְטְרוֹמַגְנֶטִי", "technical loanword (electromagnetic)", "elektromagneti"),
    ("f1", "לַמְדָּא", "Greek letter name (lambda)", "lamda"),
    ("f1", "סִי", "Latin letter name (c)", "si"),
    ("f1", "חֶלְקֵי", "homograph: chelkei (divided by) vs chelki (partial)", "chelkei"),
    ("f1", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("f1", "וְדִיפּוֹל", "technical loanword (dipole)", "ve-dipol"),
    ("f2", "אִפְנוּן", "technical term: ipnun (modulation)", "ipnun"),
    ("f2", "אַמְפְּלִיטוּדָה", "loanword (amplitude)", "amplituda"),
    ("f2", "תֶּדֶר", "technical term: teder (frequency)", "teder"),
    ("f2", "פָּאזָה", "loanword (phase)", "faza"),
    ("f2", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("f2", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("f2", "אֶס", "letter names of an English acronym", "es"),
    ("f2", "קֵיי", "letter names of an English acronym", "key"),
    ("f3", "קְיוּ", "letter names of an English acronym", "kyu"),
    ("f3", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("f3", "אֶס", "letter names of an English acronym", "es"),
    ("f3", "קֵיי", "letter names of an English acronym", "key"),
]


def spoken(rid, lang):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    w = "".join(ch for ch in w if not "֑" <= ch <= "ׇ")     # niqqud in say (see NIQQUD above) is not part of the cue word
    return w.strip(".,:;?!\"'()").replace("־", "-")


def _cue_indices():
    """Cue words -> word indices in the spoken text (each searched after the previous cue)."""
    for r in ROWS:
        if "cues" not in r: continue
        for lang, cs in r["cues"].items():
            words = [_strip(w) for w in spoken(r["id"], lang).split()]
            out, k = [], 0
            for c in cs:
                if isinstance(c, int): i = c
                else:
                    try: i = words.index(c, k)
                    except ValueError: raise SystemExit(f"row {r['id']} ({lang}): cue word {c!r} not found after word {k} in {words}")
                out.append(i); k = i + 1
            r["cues"][lang] = out


_cue_indices()

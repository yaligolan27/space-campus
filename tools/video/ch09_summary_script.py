"""Apollo chapter 9 summary video, "From measurement to wave and back" (2026-12-22): the narration, one row per change on
screen. The video closes the chapter: the whole chain in one pass, how the six topics connect, the chapter's product
(without its answers), three takeaways, and the bridge to chapter 10 (user rule, 2026-12-21: at most 5 minutes, paced so
viewers can follow).

Single source of truth for build_timeline.py (run it with --video ch09_summary; paths in videos.json) and for the script
document (courses/apollo/chapters/09-signals-and-rf/videos/summary.script.md). Row format as in ch05_summary_script.py:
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
Numbers and claims follow the chapter's summary page (content/summary.html) and topics 1 to 6: the answer to the guiding
question is a chain of conversions, each giving something up, and the six topics are its links; charges push each other
through the field, a voltage pushes a current, a voltage that changes in time is a signal (topic 1); sample faster than
twice the highest frequency and round each value to one of 2^n levels (topic 2); noise joins on the way and the
signal-to-noise ratio decides how many bits flip: from 7 to 10 dB the errors drop about 200 times (topic 3); in the
spectrum a tone and noise look different, a filter throws away what is outside the signal's band (topic 4); when the
noise is in the band and stronger, correlation with a known shape builds the signal up: 1,023 chips are 30 dB, and the
peak's place is the arrival time (topic 5); an oscillating current in an antenna becomes a wave at the speed of light,
modulation puts the bits on it, PSK errs least at the same power, and every extra bit a second needs band (topic 6); the
trade-offs: precision against data rate, band against noise, rate against power; the engineer looks for a chain that
carries enough bits, correct enough, in the band and power available; the simplifications (white noise, ideal filters,
whole-sample delays, a slow carrier); how much power reaches the ground is worked out in chapter 13 (link budget); the
product: a CubeSat image of 1,024 x 1,024 pixels at 8 bits, a UHF transmitter at 435 MHz in a 25 kHz channel, about 8
minutes a pass; plan the bits, the modulation and rate, the signal-to-noise ratio, what a 3 dB loss does, and how the
station finds the start of the image; the demonstrations of topics 3, 5 and 6 help check the numbers. The sample answer
on the page (8.4 million bits, QPSK at 18,000 symbols a second, 10.5 dB ...) is not given in the video. Chapter 10:
radar, where the satellite sends its own signal and listens for the echo; range from the arrival time; correlation
returns as pulse compression (topic 5).
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    dict(id="s1", en="Chapter nine in one pass: how do you turn information into a radio wave, and back?",
         he="כל הפרק התשיעי במעבר אחד: איך הופכים מידע לגל רדיו, ובחזרה?",
         say="כל הפרק התשיעי בְּמַעֲבָר אחד: איך הופכים מידע לגל רדיו, ובחזרה?",
         cues=dict(en=["pass"], he=["במעבר"]), hold=0.3),
    dict(id="a1", en="The answer: a chain of conversions, and at each one you give something up. The chapter's six topics are its links.",
         he="התשובה: שרשרת של המרות, ובכל אחת מהן מוותרים על משהו. ששת הנושאים של הפרק הם החוליות שלה.",
         say="התשובה: שרשרת של הֲמָרוֹת, ובכל אחת מהן מוותרים על משהו. שֵׁשֶׁת הנושאים של הפרק הם החוליות שלה.",
         cues=dict(en=["chain", "give", "six"], he=["שרשרת", "מוותרים", "ששת"]), hold=0.5),
    # ---- A · The way out: from a measurement to a wave
    dict(id="T1", dur=0.6),
    dict(id="b1", en="It starts in a cable: charges push each other through the field, a voltage pushes a current, and a voltage that changes in time is a signal.",
         he="זה מתחיל בכבל: מטענים דוחפים זה את זה דרך השדה, מתח דוחף זרם, ומתח שמשתנה בזמן הוא אות.",
         say="זה מתחיל בְּכֶבֶל: מִטְעָנִים דוחפים זה את זה דרך הַשָּׂדֶה, מֶתַח דוחף זֶרֶם, וּמֶתַח שמשתנה בזמן הוא אות.",
         cues=dict(en=["cable", "voltage", "signal"], he=["בכבל", "מתח", "אות"])),
    dict(id="b2", en="To keep a signal in a computer, we sample it faster than twice its highest frequency, and round each value to one of two to the n levels.",
         he="כדי לשמור אות במחשב, דוגמים אותו מהר יותר מפעמיים התדר הגבוה שבו, ומעגלים כל ערך לאחת מ-2ⁿ רמות.",
         say="כדי לשמור אות במחשב, דוגמים אותו מהר יותר מפעמיים הַתֶּדֶר הגבוה שבו, ומעגלים כל ערך לאחת משתיים בחזקת אֶן רמות.",
         cues=dict(en=["sample", "twice", "round"], he=["דוגמים", "מפעמיים", "ומעגלים"])),
    dict(id="b3", en="Noise joins on the way, and the signal-to-noise ratio decides how many bits flip: from seven to ten decibels, the errors drop two hundred times.",
         he="בדרך מצטרף רעש, ויחס האות לרעש קובע כמה ביטים יתהפכו: מ-7 ל-10 דציבל, השגיאות יורדות פי 200.",
         say="בדרך מצטרף רעש, ויחס האות לרעש קובע כמה ביטים יתהפכו: משבעה לעשרה דֶּצִיבֶּל, השגיאות יורדות פי מאתיים.",
         cues=dict(en=["Noise", "seven", "hundred"], he=["רעש", "משבעה", "מאתיים"])),
    dict(id="b4", en="Then we learned to separate. In the spectrum, a tone and noise look different, and a filter throws away what's outside the signal's band.",
         he="אחר כך למדנו להפריד. בספקטרום, צליל ורעש נראים שונים, ומסנן זורק את מה שמחוץ לפס של האות.",
         say="אחר כך למדנו להפריד. בַּסְּפֶּקְטְרוּם, צליל ורעש נראים שונים, וּמְסַנֵּן זורק את מה שמחוץ לפס של האות.",
         cues=dict(en=["spectrum", "filter"], he=["בספקטרום", "ומסנן"])),
    dict(id="b5", en="When the noise is inside the band and stronger, correlation with a known shape builds the signal up: a thousand twenty-three chips give thirty decibels, and the peak's place is the arrival time.",
         he="כשהרעש בתוך הפס וחזק מהאות, קורלציה עם צורה מוכרת מצברת את האות: 1,023 שבבים הם 30 דציבל, ומקום השיא הוא זמן ההגעה.",
         say="כשהרעש בתוך הפס וחזק מהאות, קוֹרֶלַצְיָה עם צורה מוכרת מְצַבֶּרֶת את האות: אלף עשרים ושלושה שְׁבָבִים הם שלושים דֶּצִיבֶּל, ומקום השיא הוא זמן ההגעה.",
         cues=dict(en=["inside", "thousand", "arrival"], he=["בתוך", "אלף", "ההגעה"])),
    dict(id="b6", en="Finally, an oscillating current in an antenna became a wave at the speed of light, and modulation put the bits on it. PSK errs least at the same power, and every extra bit a second needs band.",
         he="ולבסוף, זרם מתנודד באנטנה הפך לגל במהירות האור, ואפנון שם עליו את הביטים. באפנון PSK השגיאות הכי מעטות באותו הספק, וכל ביט נוסף בשנייה דורש פס.",
         say="ולבסוף, זֶרֶם מתנודד באנטנה הפך לגל במהירות האור, וְאִפְנוּן שם עליו את הביטים. באפנון פִּי אֶס קֵיי השגיאות הכי מעטות באותו הֶסְפֵּק, וכל ביט נוסף בשנייה דורש פס.",
         cues=dict(en=["antenna", "modulation", "band"], he=["באנטנה", "ואפנון", "פס"]), hold=0.5),
    # ---- B · The trade-offs and what the chapter left out
    dict(id="T2", dur=0.6),
    dict(id="c1", en="At every link we got something and paid with something else: precision against data rate, band against noise, rate against power.",
         he="בכל חוליה קיבלנו משהו ושילמנו במשהו אחר: דיוק מול קצב נתונים, פס מול רעש, קצב מול הספק.",
         say="בכל חוליה קיבלנו משהו ושילמנו במשהו אַחֵר: דיוק מול קצב נתונים, פס מול רעש, קצב מול הֶסְפֵּק.",
         cues=dict(en=["precision", "band", "rate"], he=["דיוק", "פס", "קצב"])),
    dict(id="c2", en="A communications engineer doesn't look for the perfect chain, but for one that carries enough bits, correct enough, in the band and power at hand.",
         he="מהנדס תקשורת לא מחפש את השרשרת המושלמת, אלא שרשרת שמעבירה מספיק ביטים, נכונים מספיק, בפס ובהספק שיש לו.",
         cues=dict(en=["perfect", "enough"], he=["המושלמת", "מספיק"])),
    dict(id="c3", en="The chapter simplified almost every link: white noise, ideal filters, a slow carrier. How much power reaches the ground, we'll work out in chapter thirteen, in the link budget.",
         he="הפרק פישט כמעט כל חוליה: רעש לבן, מסננים אידאליים, גל נושא איטי. כמה הספק מגיע לקרקע, נחשב בפרק 13, בתקציב הקישור.",
         say="הפרק פישט כמעט כל חוליה: רעש לבן, מסננים אידאליים, גל נושא איטי. כמה הֶסְפֵּק מגיע לקרקע, נחשב בפרק שלוש עשרה, בתקציב הקישור.",
         cues=dict(en=["simplified", "thirteen"], he=["פישט", "עשרה"]), hold=0.5),
    # ---- C · The chapter's product, without the answers
    dict(id="T3", dur=0.6),
    dict(id="d1", en="Now, the chapter's product. A CubeSat took an image of a thousand twenty-four by a thousand twenty-four pixels, eight bits each.",
         he="ועכשיו, התוצר של הפרק. לוויין זעיר צילם תמונה של 1,024 על 1,024 פיקסלים, 8 ביטים לכל פיקסל.",
         say="ועכשיו, התוצר של הפרק. לוויין זעיר צילם תמונה של אלף עשרים וארבעה על אלף עשרים וארבעה פיקסלים, שמונה ביטים לכל פיקסל.",
         cues=dict(en=["product", "thousand", "eight"], he=["התוצר", "אלף", "שמונה"])),
    dict(id="d2", en="Its UHF transmitter is at four hundred thirty-five megahertz, in a twenty-five kilohertz channel, and the station sees it for about eight minutes a pass.",
         he="המשדר שלו ב-UHF, ב-435 מגה-הרץ, בערוץ ברוחב 25 קילו-הרץ, ותחנת הקרקע רואה אותו כשמונה דקות בכל מעבר.",
         say="הַמַּשְׁדֵּר שלו בְּיוּ אֵייץ׳ אֶף, בארבע מאות שלושים וחמישה מֶגָה-הֶרְץ, בערוץ ברוחב עשרים וחמישה קִילוֹ-הֶרְץ, ותחנת הקרקע רואה אותו כשמונה דקות בכל מַעֲבָר.",
         cues=dict(en=["UHF", "twenty-five", "eight"], he=["ביו", "עשרים", "כשמונה"])),
    dict(id="d3", en="Plan the download: how many bits, which modulation and what rate to fit the channel, and what signal-to-noise ratio for an image almost free of errors.",
         he="תכננו את ההורדה: כמה ביטים, איזה אפנון ובאיזה קצב כדי להיכנס לערוץ, ואיזה יחס אות לרעש לתמונה כמעט בלי שגיאות.",
         say="תַּכְנְנוּ את ההורדה: כמה ביטים, איזה אִפְנוּן ובאיזה קצב כדי להיכנס לערוץ, ואיזה יחס אות לרעש לתמונה כמעט בלי שגיאות.",
         cues=dict(en=["bits", "modulation", "signal-to-noise"], he=["ביטים", "אפנון", "יחס"])),
    dict(id="d4", en="What happens if the link loses three decibels, and how does the station find the start of the image? The demonstrations of topics three, five and six help check the numbers.",
         he="מה יקרה אם הקישור יאבד 3 דציבל, ואיך התחנה תמצא את תחילת התמונה? ההדגמות של נושאים 3, 5 ו-6 יעזרו לבדוק את המספרים.",
         say="מה יקרה אם הקישור יאבד שלושה דֶּצִיבֶּל, ואיך התחנה תמצא את תחילת התמונה? ההדגמות של נושאים שלוש, חמש ושש יעזרו לבדוק את הַמִּסְפָּרִים.",
         cues=dict(en=["three", "start", "demonstrations"], he=["שלושה", "תחילת", "ההדגמות"]), hold=0.5),
    # ---- D · Three things to take away; the next chapter
    dict(id="T4", dur=0.6),
    dict(id="e1", en="Three things to take away. One: information reaches a radio wave and back through a chain of conversions, and each one gives something up.",
         he="שלושה דברים לקחת מהפרק. אחד: מידע מגיע לגל רדיו ובחזרה דרך שרשרת של המרות, ובכל אחת מוותרים על משהו.",
         say="שלושה דברים לקחת מהפרק. אחד: מידע מגיע לגל רדיו ובחזרה דרך שרשרת של הֲמָרוֹת, ובכל אחת מוותרים על משהו.",
         cues=dict(en=["One", "chain"], he=["אחד", "שרשרת"])),
    dict(id="e2", en="Two: noise is always there. The signal-to-noise ratio sets the errors, a filter removes noise outside the band, and correlation pulls a known signal even out of noise inside the band.",
         he="שניים: רעש יש תמיד. יחס האות לרעש קובע את השגיאות, מסנן מסיר רעש שמחוץ לפס, וקורלציה מוציאה אות מוכר גם מרעש שבתוך הפס.",
         say="שניים: רעש יש תמיד. יחס האות לרעש קובע את השגיאות, מְסַנֵּן מסיר רעש שמחוץ לפס, וְקוֹרֶלַצְיָה מוציאה אות מוכר גם מרעש שבתוך הפס.",
         cues=dict(en=["Two", "filter", "correlation"], he=["שניים", "מסנן", "וקורלציה"])),
    dict(id="e3", en="Three: there's no perfect chain. Every extra bit a second costs band or power, and the engineer picks the trade-off.",
         he="שלושה: אין שרשרת מושלמת. כל ביט נוסף בשנייה עולה בפס או בהספק, והמהנדס בוחר את הפשרה.",
         say="שלושה: אין שרשרת מושלמת. כל ביט נוסף בשנייה עולה בפס או בַּהֶסְפֵּק, והמהנדס בוחר את הפשרה.",
         cues=dict(en=["Three", "trade-off"], he=["שלושה", "הפשרה"]), hold=0.5),
    dict(id="e4", en="From here on, the satellite sends a signal of its own and listens for the echo. The range comes from the arrival time, and correlation returns as pulse compression. Next chapter: radar.",
         he="מכאן והלאה, הלוויין ישלח אות משלו ויקשיב להד. המרחק יבוא מזמן ההגעה, והקורלציה תחזור בשם דחיסת פולס. בפרק הבא: מכ״ם.",
         say="מכאן והלאה, הלוויין ישלח אות משלו ויקשיב לַהֵד. המרחק יבוא מזמן ההגעה, וְהַקּוֹרֶלַצְיָה תחזור בשם דחיסת פּוּלְס. בפרק הבא: מַכָּ״ם.",
         cues=dict(en=["echo", "arrival", "compression", "radar"], he=["להד", "ההגעה", "דחיסת", "מכ״ם"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "b1", "b2", "b3", "b4"],
           "B": ["b5", "b6", "c1", "c2", "c3"],
           "C": ["d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4"]},
    "he": {"A": ["s1", "a1", "b1", "b2", "b3", "b4"],
           "B": ["b5", "b6", "c1", "c2", "c3"],
           "C": ["d1", "d2", "d3", "d4"],
           "D": ["e1", "e2", "e3", "e4"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("s1", "בְּמַעֲבָר", "homograph: ma'avar (a pass) vs me'ever (beyond)", "be-ma'avar"),
    ("a1", "הֲמָרוֹת", "homograph: hamarot (conversions) vs hamarat (the conversion of)", "hamarot"),
    ("a1", "שֵׁשֶׁת", "construct state of six: sheshet (the six of)", "sheshet"),
    ("b1", "בְּכֶבֶל", "homograph: kevel (a cable) vs kaval (chained), with be-", "be-khevel"),
    ("b1", "מִטְעָנִים", "homograph: mit'an (a charge) vs mat'en (a charger)", "mit'anim"),
    ("b1", "הַשָּׂדֶה", "homograph: sade (a field)", "ha-sade"),
    ("b1", "מֶתַח", "homograph: metach (voltage) vs matach (stretched)", "metach"),
    ("b1", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("b1", "וּמֶתַח", "homograph: metach (voltage) vs matach (stretched)", "u-metach"),
    ("b2", "הַתֶּדֶר", "homograph: teder (frequency) vs tadir (frequent)", "ha-teder"),
    ("b2", "אֶן", "letter name (N)", "en"),
    ("b3", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b4", "בַּסְּפֶּקְטְרוּם", "loanword (spectrum)", "ba-spektrum"),
    ("b4", "וּמְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "u-mesanen"),
    ("b5", "קוֹרֶלַצְיָה", "technical loanword (correlation)", "korelatsya"),
    ("b5", "מְצַבֶּרֶת", "verb: metsaberet (accumulates), not matsberet", "metsaberet"),
    ("b5", "שְׁבָבִים", "technical term: shvav (a chip of a code)", "shvavim"),
    ("b5", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b6", "זֶרֶם", "homograph: zerem (a current) vs zaram (flowed)", "zerem"),
    ("b6", "וְאִפְנוּן", "technical term: ipnun (modulation), with ve-", "ve-ipnun"),
    ("b6", "פִּי", "letter name (P): pi, not fi or pe (a mouth)", "pi"),
    ("b6", "אֶס", "letter names of an English acronym", "es"),
    ("b6", "קֵיי", "letter names of an English acronym", "key"),
    ("b6", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("c1", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("c1", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("c3", "הֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "hespek"),
    ("d2", "הַמַּשְׁדֵּר", "homograph: mashder (a transmitter) vs meshader (transmits)", "ha-mashder"),
    ("d2", "בְּיוּ", "Latin letter name (U) of UHF, with be-", "be-yu"),
    ("d2", "אֵייץ׳", "letter names of an English acronym", "eych"),
    ("d2", "אֶף", "letter name (F): ef, not af (also, a nose)", "ef"),
    ("d2", "מֶגָה-הֶרְץ", "loanword (megahertz)", "mega-herts"),
    ("d2", "קִילוֹ-הֶרְץ", "loanword (kilohertz)", "kilo-herts"),
    ("d2", "מַעֲבָר", "homograph: ma'avar (a pass) vs me'ever (beyond)", "ma'avar"),
    ("d3", "תַּכְנְנוּ", "homograph: tachnenu (plan!) vs tichnanu (we planned)", "tachnenu"),
    ("d3", "אִפְנוּן", "technical term: ipnun (modulation)", "ipnun"),
    ("d4", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("d4", "הַמִּסְפָּרִים", "homograph: mispar (a number) vs sapar (a barber)", "ha-misparim"),
    ("e1", "הֲמָרוֹת", "homograph: hamarot (conversions) vs hamarat (the conversion of)", "hamarot"),
    ("e2", "מְסַנֵּן", "homograph: mesanen (a filter, filters) vs the dictionary form masnen", "mesanen"),
    ("e2", "וְקוֹרֶלַצְיָה", "technical loanword (correlation)", "ve-korelatsya"),
    ("e3", "בַּהֶסְפֵּק", "homograph: hespek (power) vs ha-safek (the doubt) / ha-sapak (the supplier)", "ba-hespek"),
    ("e4", "לַהֵד", "short word: hed (an echo)", "la-hed"),
    ("e4", "וְהַקּוֹרֶלַצְיָה", "technical loanword (correlation)", "ve-ha-korelatsya"),
    ("e4", "פּוּלְס", "loanword (pulse): p, not f", "puls"),
    ("e4", "מַכָּ״ם", "acronym read as a word: makam (radar)", "makam"),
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

"""Apollo chapter 13 summary video, "Chapter and course summary: from the request to the image" (2026-12-22): the
narration, one row per change on screen.

The video closes the chapter and, in its last lines, the course. It answers the chapter's guiding question in one
sentence (a chain of links, and most of its time is waiting), walks the six topics in order the way the chapter's
summary links them (passes and survival, two channels; the dish concentrates; the price of a narrow beam is tracking;
everything joins in a link budget; place matters as much as the dish; the links join into one chain whose slow link is
waiting), names the chapter behind every link of the chain (the course closes here), says what the chapter simplified
and left out, gives three takeaways, and ends with the chapter's product task.

Single source of truth for build_timeline.py (run it with --video ch13_summary; paths in videos.json). Row format as in
ch05_t3_script.py:
  en / he  narration in English and Hebrew (the Hebrew line is also the caption in both versions)
  say      the Hebrew text sent to the voice when it differs from the caption: numbers in words (so that they agree in
           gender), acronyms and symbols as they are spoken, and niqqud on every word in MARKED (a homograph, a
           technical term, a loanword)
  dur      fixed duration of a row without narration
  hold     seconds of silence added after the row's voice, to let a picture land
  cues     words (or word indices) per language where the picture changes inside the row; the same number of cues in
           the same order in both languages; turned into indices below, counted in the text the voice reads (say for
           Hebrew), niqqud ignored, each cue searched after the previous one
TAKES lists, per language, which rows each narration take holds, in spoken order. MARKED lists every vocalized word and
its reading.
Everything follows the chapter's summary page (content/summary.html) and the topics it recalls: passes of minutes and
survival first (topic 1); a slow, reliable S-band control channel and a fast X-band data channel (topic 1); twice the
diameter, four times the gain, half the beam (topic 2); tracking, the keyhole near the zenith, Doppler (topic 3); a
tenth of a watt, less than a millionth of a millionth at the dish, about 10 dB of margin (topic 4); a polar station sees
a polar satellite on almost every orbit, shared networks, service stations and relays (topic 5); the chain demo, about
25.5 hours of which processing is 1.5 (topic 6, sims/topic-06.js); the links and their chapters (the table in
content/topic-06.html); the simplifications and what was left out; the product task (a river in northern Italy expected
to flood in about two days, civil protection turns to Copernicus emergency mapping, a plan of eight to twelve sentences).
"""

ROWS = [
    # ---- S · Title and the short answer
    dict(id="S0", dur=1.2),
    dict(id="s1", en="The chapter in brief: what happens between the request for an image and the image on the screen?",
         he="סיכום הפרק: מה קורה בין הבקשה לצילום לבין התמונה על המסך?",
         hold=0.3),
    dict(id="s2", en="The short answer: a chain of links, and most of its time is waiting. The six topics are the way there.",
         he="התשובה הקצרה: שרשרת של חוליות, ורוב הזמן בה הוא המתנה. ששת הנושאים הם הדרך אליה.",
         cues=dict(en=["chain", "waiting", "six"], he=["שרשרת", "המתנה", "ששת"]), hold=0.5),
    # ---- A · Topics 1 to 3
    dict(id="T1", dur=0.6),
    dict(id="a1", en="Topic one: a low satellite talks to a station only in passes of a few minutes, and in every pass survival comes first: telemetry, then time-tagged commands and images.",
         he="בנושא הראשון: לוויין נמוך בקשר עם תחנה רק בחליפות של דקות, ובכל חליפה השרידות קודמת: קודם טלמטריה, ורק אחר כך פקודות מתוזמנות ותמונות.",
         say="בנושא הראשון: לוויין נמוך בקשר עם תחנה רק בַּחֲלִיפוֹת של דקות, ובכל חֲלִיפָה הַשְּׂרִידוּת קודמת: קודם טֶלֶמֶטְרִיָּה, ורק אַחַר כך פקודות מְתוּזְמָנוֹת ותמונות.",
         cues=dict(en=["passes", "survival", "commands"], he=["בחליפות", "השרידות", "פקודות"])),
    dict(id="a2", en="Two needs, two channels: a slow, reliable control channel in S band, and a fast data channel in X band.",
         he="לשני הצרכים שני ערוצים: ערוץ שליטה איטי ואמין בתחום S, וערוץ נתונים מהיר בתחום X.",
         say="לִשְׁנֵי הצרכים שְׁנֵי ערוצים: ערוץ שליטה איטי ואמין בתחום אֶס, וערוץ נתונים מהיר בתחום אֶקְס.",
         cues=dict(en=["S", "X"], he=["אס", "אקס"])),
    dict(id="a3", en="Topic two: a dish does not amplify, it concentrates. Twice the diameter gives four times the gain and half the beam.",
         he="בנושא השני: הצלחת לא מגבירה את האות, אלא מרכזת אותו. קוטר כפול נותן פי ארבעה שבח, ואלומה צרה בחצי.",
         say="בנושא השני: הַצַּלַּחַת לא מגבירה את האות, אלא מרכזת אותו. קוטר כפול נותן פִּי ארבעה שֶׁבַח, וַאֲלוּמָּה צרה בחצי.",
         cues=dict(en=["amplify", "four", "half"], he=["מגבירה", "ארבעה", "בחצי"])),
    dict(id="a4", en="Topic three is the price of a narrow beam: follow a satellite across the sky in minutes, deal with the keyhole near the zenith, and correct for Doppler.",
         he="בנושא השלישי, המחיר של אלומה צרה: לעקוב בדיוק אחרי לוויין שחוצה את השמיים בדקות, להתמודד עם בור המנעול ליד הזניט, ולתקן את הדופלר.",
         say="בנושא השלישי, המחיר של אֲלוּמָּה צרה: לעקוב בדיוק אחרי לוויין שֶׁחוֹצֶה את השמיים בדקות, להתמודד עם בּוֹר המנעול ליד הַזֵּנִיט, ולתקן את הַדּוֹפְּלֶר.",
         cues=dict(en=["price", "keyhole", "Doppler"], he=["המחיר", "בור", "הדופלר"]), hold=0.4),
    # ---- B · Topics 4 to 6
    dict(id="T2", dur=0.6),
    dict(id="b1", en="Topic four put it all into a link budget: from a tenth of a watt on the satellite, less than a millionth of a millionth reaches the dish, and about ten decibels of margin still remain.",
         he="בנושא הרביעי חיברנו הכול לתקציב קישור: מעשירית וואט בלוויין מגיע לצלחת פחות ממיליונית של מיליונית, ועדיין נשארים כ-10 דציבל מרווח.",
         say="בנושא הרביעי חיברנו הכול לתקציב קישור: מעשירית וָואט בלוויין מגיע לַצַּלַּחַת פחות ממיליונית של מיליונית, ועדיין נשארים כעשרה דֶּצִיבֶּל מִרְווָח.",
         cues=dict(en=["tenth", "millionth", "margin"], he=["מעשירית", "ממיליונית", "מרווח"])),
    dict(id="b2", en="Topic five: place matters as much as the dish. A station near the pole sees a polar satellite on almost every orbit, and shared networks, service stations and relays shorten the gaps.",
         he="בנושא החמישי: המקום חשוב לא פחות מהצלחת. תחנה ליד הקוטב רואה לוויין קוטבי כמעט בכל הקפה, ורשתות משותפות, תחנות כשירות ולווייני ממסר מקצרים את הפערים.",
         say="בנושא החמישי: המקום חשוב לא פחות מֵהַצַּלַּחַת. תחנה ליד הקוטב רוֹאָה לוויין קוֹטְבִּי כמעט בכל הַקָּפָה, ורשתות משותפות, תחנות כשירות ולווייני מִמְסָר מקצרים את הפערים.",
         cues=dict(en=["place", "pole", "networks"], he=["המקום", "הקוטב", "ורשתות"])),
    dict(id="b3", en="Topic six joined the links into one chain. In the demo the image arrives after about twenty-five and a half hours, and processing is one and a half of them: the slow link is the wait for a pass.",
         he="ובנושא השישי חיברנו את החוליות לשרשרת אחת. בהדגמה התמונה מגיעה אחרי כ-25 וחצי שעות, ומתוכן העיבוד שעה וחצי: החוליה האיטית היא ההמתנה ליעף ולחליפה.",
         say="ובנושא השישי חיברנו את החוליות לשרשרת אחת. בהדגמה התמונה מגיעה אחרי כעשרים וחמש וחצי שעות, ומתוכן העיבוד שעה וחצי: החוליה האיטית היא ההמתנה לַיַּעַף וְלַחֲלִיפָה.",
         cues=dict(en=["chain", "twenty-five", "processing", "slow"], he=["לשרשרת", "כעשרים", "העיבוד", "האיטית"]), hold=0.5),
    # ---- C · The course: every link was a chapter; what we simplified
    dict(id="T3", dur=0.6),
    dict(id="c1", en="This is also the end of the course, and every link of the chain was a chapter.",
         he="זה גם סוף הקורס, וכל חוליה בשרשרת הייתה פרק.",
         cues=dict(en=["course", "chapter"], he=["הקורס", "פרק"])),
    dict(id="c2", en="The orbit and the ground track set when you can image. Pointing and the camera set what you see. The space environment sets what the satellite must survive.",
         he="המסלול והעקבה קבעו מתי אפשר לצלם. ההכוון והמצלמה קבעו מה רואים. סביבת החלל קבעה מה הלוויין צריך לשרוד.",
         say="המסלול וְהָעִקְבָה קבעו מתי אפשר לצלם. הַהֶכְוֶון והמצלמה קבעו מה רואים. סביבת החלל קבעה מה הלוויין צריך לשרוד.",
         cues=dict(en=["orbit", "Pointing", "environment"], he=["המסלול", "ההכוון", "סביבת"])),
    dict(id="c3", en="The link and compression set how much comes down, and processing and location turn bits into a map. Whoever understands the chain knows where to look when something in it is late.",
         he="הקישור והדחיסה קבעו כמה יורד, והעיבוד והמיקום הפכו ביטים למפה. מי שמבין את השרשרת יודע איפה לחפש כשמשהו בה מתעכב.",
         cues=dict(en=["link", "processing", "late"], he=["הקישור", "והעיבוד", "מתעכב"])),
    dict(id="c4", en="Our picture was simpler than reality: circular orbits, a spherical Earth, one example budget without rain, typical times. Frequency licensing, ground cyber security and scheduling software are each a world of their own.",
         he="התמונה שבנינו פשוטה מהמציאות: מסלולים מעגליים, כדור ארץ כדורי, תקציב קישור אחד בלי גשם, וזמנים טיפוסיים. רישוי תדרים, אבטחת סייבר של מערך הקרקע ותוכנת התזמון הם עולמות בפני עצמם.",
         cues=dict(en=["simpler", "Frequency"], he=["פשוטה", "רישוי"]), hold=0.5),
    # ---- D · Three things to take away; the product; the end of the course
    dict(id="T4", dur=0.6),
    dict(id="d1", en="Three things to take away. One: a low satellite talks to the ground only in passes of minutes: survival first, then the mission, over two channels.",
         he="שלושה דברים לקחת מהפרק. אחד: לוויין נמוך מדבר עם הקרקע רק בחליפות של דקות: קודם שרידות, אחר כך המשימה, בשני ערוצים.",
         say="שלושה דברים לקחת מהפרק. אחד: לוויין נמוך מדבר עם הקרקע רק בַּחֲלִיפוֹת של דקות: קודם שְׂרִידוּת, אַחַר כך המשימה, בִּשְׁנֵי ערוצים.",
         cues=dict(en=["One", "survival"], he=["אחד", "שרידות"])),
    dict(id="d2", en="Two: a dish concentrates and does not amplify, and the link budget adds gains, subtracts losses and checks the margin.",
         he="שניים: צלחת מרכזת ולא מגבירה, ותקציב הקישור מחבר שבחים, מחסיר הפסדים ובודק את המרווח.",
         say="שניים: צַלַּחַת מרכזת ולא מגבירה, ותקציב הקישור מחבר שְׁבָחִים, מחסיר הֶפְסֵדִים ובודק את הַמִּרְווָח.",
         cues=dict(en=["Two", "budget"], he=["שניים", "ותקציב"])),
    dict(id="d3", en="Three: the chain is as fast as its slowest link, and that is almost always waiting. Geography, networks, relays and ordering ahead shorten it.",
         he="שלושה: השרשרת מהירה כמו החוליה האיטית שלה, וזו כמעט תמיד ההמתנה. מקצרים אותה בגאוגרפיה, ברשתות, בממסרים ובהזמנה מראש.",
         say="שלושה: השרשרת מהירה כמו החוליה האיטית שלה, וזו כמעט תמיד ההמתנה. מקצרים אותה בגאוגרפיה, ברשתות, בְּמִמְסָרִים ובהזמנה מראש.",
         cues=dict(en=["Three", "waiting"], he=["שלושה", "ההמתנה"]), hold=0.5),
    dict(id="e1", en="Your product: a river in northern Italy is expected to flood in about two days, and civil protection turns to Copernicus emergency mapping.",
         he="התוצר שלך: נהר בצפון איטליה צפוי לעלות על גדותיו בעוד כיומיים, ורשות ההגנה האזרחית פונה לשירות מיפוי החירום של קופרניקוס.",
         cues=dict(en=["product", "river", "Copernicus"], he=["התוצר", "נהר", "קופרניקוס"])),
    dict(id="e2", en="In eight to twelve sentences, follow the request to the map: what happens in each link, what sets its time, where you learned it, and how you would shorten the longest one.",
         he="בשמונה עד שתים עשרה משפטים, עקוב אחרי הבקשה עד המפה: מה קורה בכל חוליה, מה קובע את הזמן שלה, איפה למדת עליה, ואיך תקצר את הארוכה.",
         cues=dict(en=["eight", "each", "longest"], he=["בשמונה", "בכל", "הארוכה"])),
    dict(id="e3", en="Here the course ends: from the first orbit to a map on a rescue team's screen, every link is now yours.",
         he="כאן הקורס נגמר: מהמסלול הראשון ועד המפה על המסך של צוות ההצלה, כל החוליות עכשיו אצלך.",
         hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet


TAKES = {
    "en": {"A": ["s1", "s2", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "e1", "e2", "e3"]},
    "he": {"A": ["s1", "s2", "a1", "a2", "a3", "a4"],
           "B": ["b1", "b2", "b3"],
           "C": ["c1", "c2", "c3", "c4"],
           "D": ["d1", "d2", "d3", "e1", "e2", "e3"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("a1", "בַּחֲלִיפוֹת", "technical term: chalifot (passes); with ba-", "ba-chalifot"),
    ("a1", "חֲלִיפָה", "technical term: chalifa (a pass over a station); the bare word can be read chalifa (a suit)", "chalifa"),
    ("a1", "הַשְּׂרִידוּת", "technical term: sridut (survivability)", "ha-sridut"),
    ("a1", "טֶלֶמֶטְרִיָּה", "loanword (telemetry)", "telemetriya"),
    ("a1", "אַחַר", "homograph: achar (after, in achar kach) vs acher (other)", "achar"),
    ("a1", "מְתוּזְמָנוֹת", "technical term: metuzmanot (time-tagged)", "metuzmanot"),
    ("a2", "לִשְׁנֵי", "homograph: li-shnei (to two of) vs le-sheni", "li-shnei"),
    ("a2", "שְׁנֵי", "homograph: shnei (two of, construct) vs sheni (second, Monday)", "shnei"),
    ("a2", "אֶס", "letter name (S): the S band", "es"),
    ("a2", "אֶקְס", "letter name (X): the X band", "eks"),
    ("a3", "הַצַּלַּחַת", "technical term: tsalachat (a dish antenna)", "ha-tsalachat"),
    ("a3", "פִּי", "homograph: pi (times, a factor; also the letter P) vs pe (a mouth)", "pi"),
    ("a3", "שֶׁבַח", "technical term: shevach (gain); the bare word can be read shibach (praised)", "shevach"),
    ("a3", "וַאֲלוּמָּה", "technical term: aluma (a beam), with va-", "va-aluma"),
    ("a4", "אֲלוּמָּה", "technical term: aluma (a beam)", "aluma"),
    ("a4", "שֶׁחוֹצֶה", "homograph: chotse (crosses) vs chutsa (outward)", "she-chotse"),
    ("a4", "בּוֹר", "homograph: bor (a pit, the keyhole) vs bur (uncultivated)", "bor"),
    ("a4", "הַזֵּנִיט", "loanword (zenith)", "ha-zenit"),
    ("a4", "הַדּוֹפְּלֶר", "name: Doppler, with ha-", "ha-dopler"),
    ("b1", "וָואט", "loanword: vat (watt)", "vat"),
    ("b1", "לַצַּלַּחַת", "technical term: la-tsalachat (to the dish antenna)", "la-tsalachat"),
    ("b1", "דֶּצִיבֶּל", "loanword (decibel)", "detsibel"),
    ("b1", "מִרְווָח", "technical term: mirvach (margin); the bare word can be read marvach (spacious)", "mirvach"),
    ("b2", "מֵהַצַּלַּחַת", "technical term: me-ha-tsalachat (than the dish antenna)", "me-ha-tsalachat"),
    ("b2", "רוֹאָה", "gender homograph: ro'a (sees; feminine) vs ro'e", "ro'a"),
    ("b2", "קוֹטְבִּי", "technical term: kotbi (polar); the bare word can be read kutbi", "kotbi"),
    ("b2", "הַקָּפָה", "homograph: hakafa (an orbit, a lap) vs ha-kafe (the coffee)", "hakafa"),
    ("b2", "מִמְסָר", "technical term: mimsar (a relay)", "mimsar"),
    ("b3", "לַיַּעַף", "course term: la-yaaf (for the pass over the target)", "la-yaaf"),
    ("b3", "וְלַחֲלִיפָה", "course term: ve-la-chalifa (and for the pass over a station); the bare word reads as a suit", "ve-la-chalifa"),
    ("c2", "וְהָעִקְבָה", "homograph: ve-ha-ikva (and the ground track) vs ve-ha-akva (and she tracked)", "ve-ha-ikva"),
    ("c2", "הַהֶכְוֶון", "technical term: ha-hechven (the pointing, attitude)", "ha-hechven"),
    ("d1", "בַּחֲלִיפוֹת", "technical term: chalifot (passes); with ba-", "ba-chalifot"),
    ("d1", "שְׂרִידוּת", "technical term: sridut (survivability)", "sridut"),
    ("d1", "אַחַר", "homograph: achar (after, in achar kach) vs acher (other)", "achar"),
    ("d1", "בִּשְׁנֵי", "homograph: bi-shnei (in two of) vs be-sheni (on Monday)", "bi-shnei"),
    ("d2", "צַלַּחַת", "technical term: tsalachat (a dish antenna)", "tsalachat"),
    ("d2", "שְׁבָחִים", "technical term: shvachim (antenna gains)", "shvachim"),
    ("d2", "הֶפְסֵדִים", "technical term: hefsedim (losses)", "hefsedim"),
    ("d2", "הַמִּרְווָח", "technical term: mirvach (margin)", "ha-mirvach"),
    ("d3", "בְּמִמְסָרִים", "technical term: be-mimsarim (with relays)", "be-mimsarim"),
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

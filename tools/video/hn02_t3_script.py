"""Space engineering course, chapter 2 "הנעה רקטית", topic 3 "המנוע מבפנים: תא שריפה ונחיר": the topic summary video
(2026-12-21). Hebrew only.

It opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and go straight
to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video hn02_t3; paths in videos.json). Row format as in
hn02_opening_script.py: `he` is the caption; `say`, where the voice needs it (numbers as words, niqqud on homographs).

Facts, all from the topic text and its sims (content/topic-03.html, sims/topic-03.js; sources in plan/01-sources.md):
  - A chemical engine = a chamber (hot gas at high pressure) and a shaped nozzle. Fuel + oxidizer (usually liquid oxygen) =
    propellant; a rocket carries its own oxygen. Molecules move at a few km/s in every direction; the engine orders them.
    Chain: chemical energy -> heat -> pressure -> ordered motion; a good engine keeps a half to two-thirds as jet energy.
  - v_e grows like sqrt(T / M). Kerosene/oxygen ~3,600 K, heavy products; hydrogen/oxygen: mean mass almost 40% lower,
    about a quarter faster exhaust. Cold nitrogen < 800 m/s; cold hydrogen x3.7. Fuel-rich hydrogen engines. Chamber
    pressure tens of atmospheres to over 200: a smaller engine for the same thrust.
  - De Laval nozzle: converging, throat at Mach 1, diverging part keeps accelerating supersonic gas (density falls faster than
    speed rises); pressure and temperature fall. Short nozzle: pressure /23, Mach 2.6; long: /1,500, almost Mach 5
    (gamma 1.2: area ratios ~4 and ~100).
  - Expansion ratio = exit area / throat area. Best thrust when exit pressure = outside pressure. Ratio 16 at the ground:
    ~0.5 atm, over-expanded, shock diamonds; equal at 6 km; under-expanded at 40 km. First stage 15-40, upper stage 100+;
    at the ground the flow separates. Two versions of one engine: 10%+ vacuum Isp. A long nozzle weighs more and must fit.
  - Divergence factor (1 + cos a) / 2: 15 deg loses 1.7%, 30 deg almost 7%, 8 deg negligible but almost twice as long.
    A bell ~80% of a 15 deg cone's length loses less. (The topic's cooling box stays on the page: the video keeps under 5 minutes.)
"""

ROWS = [
    # ---- S · title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="נושא 3: המנוע מבפנים, תא שריפה ונחיר.",
         say="נושא שלוש: המנוע מבפנים, תָּא שְׂרֵיפָה וּנְחִיר.", cues=dict(he=["המנוע", "תא"]), hold=0.4),
    dict(id="s2", he="מה קורה בתוך המנוע, ומה קובע כמה מהר הגז יוצא? הנה כל הנושא, בקיצור.",
         cues=dict(he=["מה", "ומה", "הנה"]), hold=0.4),
    # ---- A · from energy to motion
    dict(id="T1", dur=0.4),
    dict(id="a1", he="מנוע רקטי כימי בנוי משני חלקים: תא שריפה, שבו נוצר גז חם בלחץ גבוה, ונחיר מעוצב, שדרכו הגז יוצא.",
         say="מנוע רקטי כימי בנוי משני חלקים: תָּא שְׂרֵיפָה, שבו נוצר גז חם בלחץ גבוה, וּנְחִיר מעוצב, שדרכו הגז יוצא.",
         cues=dict(he=["מנוע", "תא", "ונחיר"]), hold=0.3),
    dict(id="a2", he="בתא נשרפים דלק ומחמצן, למשל חמצן נוזלי. לרקטה אין אוויר, ולכן היא נושאת גם אותו. יחד הם נקראים חומר הנעה.",
         say="בתא נשרפים דלק וּמְחַמְצֵן, למשל חַמְצָן נוזלי. לָרָקֶטָה אין אוויר, ולכן היא נושאת גם אותו. יחד הם נקראים חוֹמֶר הֲנָעָה.",
         cues=dict(he=["בתא", "לרקטה", "יחד"]), hold=0.3),
    dict(id="a3", he="בגז החם המולקולות נעות כמה קילומטרים בשנייה, אבל לכל הכיוונים, ותנועה כזו לא דוחפת שום דבר. המנוע צריך לסדר אותה בזרם אחד, לאחור.",
         say="בגז החם הַמּוֹלֵקוּלוֹת נעות כמה קילומטרים בשנייה, אבל לכל הכיוונים, ותנועה כזו לא דוחפת שום דבר. המנוע צריך לסדר אותה בזרם אחד, לְאָחוֹר.",
         cues=dict(he=["בגז", "אבל", "המנוע"]), hold=0.3),
    dict(id="a4", he="זו שרשרת של המרות: אנרגיה כימית הופכת לחום, החום ללחץ, והלחץ לתנועה מהירה ומסודרת. במנוע טוב, מחצית עד שני שלישים מהאנרגיה מגיעים לסילון.",
         cues=dict(he=["זו", "אנרגיה", "החום", "והלחץ", "במנוע"]), hold=0.4),
    # ---- B · the chamber: hot and light
    dict(id="T2", dur=0.4),
    dict(id="b1", he="מה קובע כמה מהר הגז יוצא? הטמפרטורה, וגם, באופן מפתיע, המסה של המולקולות.",
         say="מה קובע כמה מהר הגז יוצא? הטמפרטורה, וגם, באופן מפתיע, המסה של הַמּוֹלֵקוּלוֹת.",
         cues=dict(he=["מה", "הטמפרטורה", "וגם"]), hold=0.2),
    dict(id="b2", he="באותה טמפרטורה, לכל מולקולה יש בממוצע אותה אנרגיית תנועה, ולכן מולקולה קלה נעה מהר יותר. מהירות הפליטה גדלה כמו השורש של הטמפרטורה חלקי המסה המולקולרית.",
         say="באותה טמפרטורה, לכל מוֹלֵקוּלָה יש בממוצע אותה אנרגיית תנועה, ולכן מוֹלֵקוּלָה קלה נעה מהר יותר. מהירות הפליטה גדלה כמו הַשּׁוֹרֶשׁ של הטמפרטורה חלקי המסה המולקולרית.",
         cues=dict(he=["באותה", "ולכן", "מהירות"]), hold=0.3),
    dict(id="b3", he="נפט וחמצן נשרפים בכ-3,600 מעלות (קלווין), אבל התוצרים כבדים. במימן וחמצן התוצרים קלים בכמעט 40%, והפליטה מהירה בכרבע.",
         say="נֵפְט וְחַמְצָן נשרפים בכשלושת אלפים ושש מאות מעלות, אבל התוצרים כבדים. בְּמֵימָן וְחַמְצָן התוצרים קלים בכמעט ארבעים אחוז, והפליטה מהירה בכרבע.",
         cues=dict(he=["נפט", "במימן", "והפליטה"]), hold=0.3),
    dict(id="b4", he="ובקצה השני: חנקן קר, בלי שריפה, יוצא בפחות מ-800 מטר בשנייה. זה מנוע גז קר. מימן קר היה נותן פי 3.7.",
         say="ובקצה השני: חַנְקָן קר, בלי שְׂרֵיפָה, יוצא בפחות משמונה מאות מטר בשנייה. זה מנוע גז קר. מֵימָן קר היה נותן פי שלוש נקודה שבע.",
         cues=dict(he=["ובקצה", "זה", "מימן"]), hold=0.3),
    dict(id="b5", he="לכן מנועי מימן שורפים עם עודף מימן: מוותרים על קצת חום, ומקבלים סילון קל יותר, שיוצא מהר יותר.",
         say="לכן מנועי מֵימָן שורפים עם עודף מֵימָן: מוותרים על קצת חום, ומקבלים סילון קל יותר, שיוצא מהר יותר.",
         cues=dict(he=["לכן", "מוותרים", "ומקבלים"]), hold=0.4),
    # ---- C · the de Laval nozzle
    dict(id="T3", dur=0.4),
    dict(id="c1", he="את הסדר עושה הנחיר, בצורה מיוחדת שנקראת נחיר דה לבאל: חלק מתכנס, נקודה צרה שנקראת צוואר, וחלק מתרחב, בצורת פעמון.",
         say="את הסדר עושה הַנְּחִיר, בצורה מיוחדת שנקראת נְחִיר דֶּה לָבָאל: חלק מִתְכַּנֵּס, נקודה צרה שנקראת צוואר, וחלק מִתְרַחֵב, בצורת פַּעֲמוֹן.",
         cues=dict(he=["את", "חלק", "נקודה", "וחלק"]), hold=0.3),
    dict(id="c2", he="בחלק המתכנס הגז מאיץ, כמו מים בצינור שמצר. בצוואר הוא מגיע בדיוק למהירות הקול: מספר מאך 1.",
         say="בחלק הַמִּתְכַּנֵּס הגז מאיץ, כמו מים בצינור שמצר. בצוואר הוא מגיע בדיוק למהירות הקול: מספר מָאךְ אחת.",
         cues=dict(he=["בחלק", "בצוואר", "מספר"]), hold=0.3),
    dict(id="c3", he="ובחלק המתרחב, הפתעה: הגז ממשיך להאיץ. גז מהיר מהקול מתפשט, והצפיפות שלו יורדת מהר יותר ממה שהמהירות עולה. כדי שאותה כמות תעבור, המהירות חייבת לעלות.",
         say="ובחלק הַמִּתְרַחֵב, הפתעה: הגז ממשיך להאיץ. גז מהיר מהקול מתפשט, והצפיפות שלו יורדת מהר יותר ממה שהמהירות עולה. כדי שאותה כמות תעבור, המהירות חייבת לעלות.",
         cues=dict(he=["ובחלק", "גז", "כדי"]), hold=0.3),
    dict(id="c4", he="לאורך החלק המתרחב הלחץ והטמפרטורה צונחים, והמהירות עולה: החום והלחץ הופכים לתנועה.",
         say="לאורך החלק הַמִּתְרַחֵב הלחץ והטמפרטורה צונחים, והמהירות עולה: החום והלחץ הופכים לתנועה.",
         cues=dict(he=["לאורך", "והמהירות", "החום"]), hold=0.3),
    dict(id="c5", he="נחיר קצר מוריד את הלחץ פי 23, והגז יוצא בפי 2.6 ממהירות הקול. נחיר ארוך ורחב מוריד אותו פי 1,500, ומוציא את הגז בכמעט פי 5.",
         say="נְחִיר קצר מוריד את הלחץ פי עשרים ושלוש, והגז יוצא בפי שניים נקודה שש ממהירות הקול. נְחִיר ארוך ורחב מוריד אותו פי אלף וחמש מאות, ומוציא את הגז בכמעט פי חמש.",
         cues=dict(he=["נחיר", "נחיר"]), hold=0.4),
    # ---- D · the expansion ratio and the altitude
    dict(id="T4", dur=0.4),
    dict(id="d1", he="ההבדל ביניהם הוא יחס ההתפשטות: שטח פתח היציאה חלקי שטח הצוואר. ככל שהוא גדול יותר, הגז יוצא מהר יותר. אז למה לא תמיד נחיר ענק?",
         say="ההבדל ביניהם הוא יחס הַהִתְפַּשְּׁטוּת: שטח פֶּתַח היציאה חלקי שטח הצוואר. ככל שהוא גדול יותר, הגז יוצא מהר יותר. אז למה לא תמיד נְחִיר ענק?",
         cues=dict(he=["ההבדל", "שטח", "ככל", "אז"]), hold=0.3),
    dict(id="d2", he="בגלל הפרש הלחצים, מהנושא הקודם. הדחף הגבוה ביותר מתקבל כשהלחץ ביציאה שווה בדיוק ללחץ שבחוץ.",
         say="בגלל הפרש הלחצים, מהנושא הקודם. הַדַּחַף הגבוה ביותר מתקבל כשהלחץ ביציאה שווה בדיוק ללחץ שבחוץ.",
         cues=dict(he=["בגלל", "הדחף"]), hold=0.3),
    dict(id="d3", he="נחיר ביחס 16, ליד הקרקע: הגז יוצא בכחצי אטמוספרה. האוויר לוחץ את הפלומה פנימה, ונוצרים בה יהלומי הלם. זו התרחבות יתר.",
         say="נְחִיר ביחס שש עשרה, ליד הקרקע: הגז יוצא בכחצי אַטְמוֹסְפֵרָה. האוויר לוחץ את הַפְּלוּמָה פנימה, ונוצרים בה יַהֲלוֹמֵי הֶלֶם. זו הִתְרַחֲבוּת יֶתֶר.",
         cues=dict(he=["נחיר", "האוויר", "ונוצרים", "זו"]), hold=0.2),
    dict(id="d4", he="בגובה 6 קילומטרים הלחצים שווים, והפלומה ישרה. ובגובה 40 קילומטרים הגז יוצא בלחץ גבוה מהאוויר הדליל, והפלומה מתנפחת: התרחבות חסר.",
         say="בגובה שישה קילומטרים הלחצים שווים, וְהַפְּלוּמָה ישרה. ובגובה ארבעים קילומטרים הגז יוצא בלחץ גבוה מהאוויר הדליל, וְהַפְּלוּמָה מתנפחת: הִתְרַחֲבוּת חֶסֶר.",
         cues=dict(he=["בגובה", "ובגובה", "התרחבות"]), hold=0.3),
    dict(id="d5", he="לכן לשלב הראשון נחיר בינוני, ביחס 15 עד 40. לשלב העליון, שנדלק רק בריק, נחיר ענק, ביחס של מאה ויותר. ליד הקרקע, הזרם בו היה מתנתק מהדפנות.",
         say="לכן לשלב הראשון נְחִיר בינוני, ביחס חמש עשרה עד ארבעים. לשלב העליון, שנדלק רק בָּרִיק, נְחִיר ענק, ביחס של מאה ויותר. ליד הקרקע, הזרם בו היה מתנתק מהדפנות.",
         cues=dict(he=["לכן", "לשלב", "ליד"]), hold=0.4),
    # ---- E · the engineering view: one engine, two versions
    dict(id="T5", dur=0.4),
    dict(id="e1", he="לכן יצרני משגרים בונים לעיתים שתי גרסאות של אותו מנוע: אותו תא, ורק הנחיר שונה. בריק, הפער בדחף הסגולי יכול להגיע ל-10% ויותר.",
         say="לכן יַצְרָנֵי מְשַׁגְּרִים בונים לעיתים שתי גרסאות של אותו מנוע: אותו תא, ורק הַנְּחִיר שונה. בָּרִיק, הפער בַּדַּחַף הַסְּגוּלִּי יכול להגיע לעשרה אחוזים ויותר.",
         cues=dict(he=["לכן", "אותו", "בריק"]), hold=0.3),
    dict(id="e2", he="אבל נחיר ארוך שוקל יותר, וקשה יותר להכניס אותו לתוך המשגר.",
         say="אבל נְחִיר ארוך שוקל יותר, וקשה יותר להכניס אותו לתוך הַמְּשַׁגֵּר.",
         cues=dict(he=["אבל", "נחיר", "וקשה"]), hold=0.4),
    # ---- F · the shape of the nozzle and its losses
    dict(id="T6", dur=0.4),
    dict(id="f1", he="גם הצורה של הנחיר קובעת. ליד הדופן הגז יוצא באלכסון, ורק החלק מהתנע שלו שפונה לאחור דוחף.",
         say="גם הצורה של הַנְּחִיר קובעת. ליד הַדּוֹפֶן הגז יוצא באלכסון, ורק החלק מהתנע שלו שפונה לְאָחוֹר דוחף.",
         cues=dict(he=["גם", "ליד", "ורק"]), hold=0.2),
    dict(id="f2", he="בנחיר חרוטי של 15 מעלות מאבדים 1.7% מהדחף. ב-30 מעלות הנחיר קצר בהרבה, אבל ההפסד כמעט 7%.",
         say="בִּנְחִיר חֲרוּטִי של חמש עשרה מעלות מאבדים אחד נקודה שבעה אחוזים מהדחף. בשלושים מעלות הַנְּחִיר קצר בהרבה, אבל ההפסד כמעט שבעה אחוזים.",
         cues=dict(he=["בנחיר", "בשלושים", "אבל"]), hold=0.3),
    dict(id="f3", he="המנועים המודרניים משתמשים בפעמון: דופן שנפתחת מהר ליד הצוואר, ואז מתיישרת. הפעמון קצר מחרוט של 15 מעלות, ומאבד פחות.",
         say="המנועים המודרניים משתמשים בְּפַעֲמוֹן: דּוֹפֶן שנפתחת מהר ליד הצוואר, ואז מתיישרת. הַפַּעֲמוֹן קצר מֵחָרוּט של חמש עשרה מעלות, ומאבד פחות.",
         cues=dict(he=["המנועים", "דופן", "הפעמון"]), hold=0.4),
    # ---- G · takeaways
    dict(id="T7", dur=0.4),
    dict(id="g1", he="שלושה דברים לקחת מהנושא.", hold=0.2),
    dict(id="g2", he="אחד: מהירות הפליטה גדלה עם השורש של הטמפרטורה חלקי המסה המולקולרית.",
         say="אחד: מהירות הפליטה גדלה עם הַשּׁוֹרֶשׁ של הטמפרטורה חלקי המסה המולקולרית.",
         cues=dict(he=["אחד"]), hold=0.2),
    dict(id="g3", he="שתיים: נחיר דה לבאל מאיץ את הגז עד מהירות הקול בצוואר, ומעבר לה בחלק המתרחב.",
         say="שתיים: נְחִיר דֶּה לָבָאל מאיץ את הגז עד מהירות הקול בצוואר, ומעבר לה בחלק הַמִּתְרַחֵב.",
         cues=dict(he=["שתיים"]), hold=0.2),
    dict(id="g4", he="שלוש: הדחף הגבוה ביותר כשלחץ היציאה שווה ללחץ שבחוץ.",
         say="שלוש: הַדַּחַף הגבוה ביותר כשלחץ היציאה שווה ללחץ שבחוץ.",
         cues=dict(he=["שלוש"]), hold=0.5),
    dict(id="g5", he="מכירים כבר את כל זה? אפשר לגלול ישר לבוחן. ואם משהו היה מהיר מדי, הוא מחכה בטקסט ובסימולציות שלמטה.",
         cues=dict(he=["מכירים", "ואם"]), hold=1.6),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}

TAKES = {
    "he": {
        "A": ["s1", "s2", "a1", "a2", "a3", "a4"],
        "B": ["b1", "b2", "b3", "b4", "b5"],
        "C": ["c1", "c2", "c3", "c4", "c5"],
        "D": ["d1", "d2", "d3", "d4", "d5"],
        "E": ["e1", "e2", "f1", "f2", "f3"],
        "F": ["g1", "g2", "g3", "g4", "g5"],
    }
}

STT_SAME = {"he": [("לבל", "לָבָאל"), ("לאבל", "לָבָאל"), ("האפלומות", "הַפְּלוּמָה"), ("ואפלומות", "והפלומה"), ("והאפלומות", "והפלומה"), ("בכי חצי", "בכחצי"), ("מהתנה", "מהתנע")]}

VOICE = {"he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

MARKED = [("תָּא שְׂרֵיפָה", "ta srefa, combustion chamber"), ("נְחִיר", "nechir, a nozzle"), ("מְחַמְצֵן", "mechamtzen, oxidizer"),
          ("חוֹמֶר הֲנָעָה", "chomer hanaa, propellant"), ("לָרָקֶטָה", "la-raketa, to the rocket (not a missile)"),
          ("הַשּׁוֹרֶשׁ", "ha-shoresh, the square root"), ("מֵימָן", "mimen, hydrogen"), ("מָאךְ", "Mach"), ("דֶּה לָבָאל", "de Laval"),
          ("מִתְכַּנֵּס", "mitkanes, converging"), ("מִתְרַחֵב", "mitrachev, diverging"), ("פַּעֲמוֹן", "paamon, a bell"),
          ("הַפְּלוּמָה", "ha-pluma, the plume"), ("יַהֲלוֹמֵי הֶלֶם", "yahalomey helem, shock diamonds"), ("הִתְרַחֲבוּת חֶסֶר", "under-expansion"),
          ("הִתְרַחֲבוּת יֶתֶר", "over-expansion"), ("מְשַׁגְּרִים", "meshagrim, launchers"), ("בָּרִיק", "ba-rik, in a vacuum"),
          ("חֲרוּטִי", "charuti, conical")]


def spoken(rid, lang):
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r.get("say", r["he"])


def take_text(take, lang):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


def _strip(w):
    return w.strip(".,:;?!\"'()").replace("־", "-")


def _cue_indices():
    import re
    nq = lambda w: re.sub(r"[֑-ׇ]", "", w)
    for r in ROWS:
        if "cues" not in r: continue
        for lang, cs in r["cues"].items():
            words = [nq(_strip(w)) for w in spoken(r["id"], lang).split()]
            out, k = [], 0
            for c in cs:
                if isinstance(c, int): i = c
                else:
                    try: i = words.index(c, k)
                    except ValueError: raise SystemExit(f"row {r['id']} ({lang}): cue word {c!r} not found after word {k} in {words}")
                out.append(i); k = i + 1
            r["cues"][lang] = out


_cue_indices()

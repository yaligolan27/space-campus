"""Space engineering course, chapter 2 "הנעה רקטית", topic 4 "משוואת הרקטה: כמה דלק צריך": the topic summary video
(2026-12-21). Hebrew only.

It opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and go straight
to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video hn02_t4; paths in videos.json). Row format as in
hn02_opening_script.py: `he` is the caption; `say`, where the voice needs it (numbers as words, niqqud on homographs).

Facts, all from the topic text and its sims (content/topic-04.html, sims/topic-04.js; sources in plan/01-sources.md):
  - Every kilogram burned accelerates the structure, the payload and all the propellant not yet burned: early kilograms
    give little, late ones a lot. 80% propellant, c = 3,000 m/s: one chunk 2,400 m/s (dv = c dm / m), five chunks over
    4,000, a continuous stream ~4,830 (c ln 5). Doubling the propellant does not double the velocity change.
  - Tsiolkovsky, 1903, a Russian mathematics teacher: dv = c ln(m0 / mf). ln turns multiplication into addition: ratio 2
    gives 0.69 c, ratio 4 twice that. No thrust and no time in it; thrust sets only how fast. It assumes no other forces.
  - m0 / mf = e^(dv / c). dv = c: 63% propellant; 2c: 86%; 3c: 95%. GTO to GEO (1,500 m/s): hydrazine (220 s) half the
    satellite, bipropellant (320 s) 38% (chapter 1: ~40% of a communications satellite at launch is propellant).
    The tyranny of the rocket equation: more propellant, more tanks, more propellant to push the tanks.
  - Budget to propellant, backwards from the dry mass. Imaging satellite, low orbit, 400 kg dry, 7 years, under 200 m/s,
    hydrazine ~33 kg. GEO communications, 2 t dry, 15 years (1,500 + 50 per year + 11): bipropellant more than 2 t, over
    half the launch mass; electric (1,600 s) ~310 kg. Propellant is the life clock of a GEO satellite; electric engines
    took over the market.
  - Ground to low orbit ~9.4 km/s with losses; kerosene/oxygen (~3.3 km/s) almost 3 c: 94% propellant. Tanks and engines
    weigh 5-10% of the propellant; with a structure of 8% a single stage does not reach orbit even with no payload; no
    single-stage launcher has reached Earth orbit to date.
"""

ROWS = [
    # ---- S · title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="נושא 4: משוואת הרקטה, כמה דלק צריך.",
         say="נושא ארבע: משוואת הָרָקֶטָה, כמה דלק צריך.", cues=dict(he=["משוואת", "כמה"]), hold=0.4),
    dict(id="s2", he="איך הופכים Δv למסה של דלק, ולמה התשובה גדלה כל כך מהר? הנה כל הנושא, בקיצור.",
         say="איך הופכים דֶּלְתָּא וִי למסה של דלק, ולמה התשובה גדלה כל כך מהר? הנה כל הנושא, בקיצור.",
         cues=dict(he=["איך", "ולמה", "הנה"]), hold=0.4),
    # ---- A · a rocket that loses mass
    dict(id="T1", dur=0.4),
    dict(id="a1", he="כל קילוגרם דלק שנשרף צריך להאיץ לא רק את המבנה ואת המטען, אלא גם את כל הדלק שעוד לא נשרף.",
         say="כל קילוגרם דלק שנשרף צריך להאיץ לא רק את הַמִּבְנֶה ואת הַמִּטְעָן, אלא גם את כל הדלק שעוד לא נשרף.",
         cues=dict(he=["כל", "לא", "אלא"]), hold=0.3),
    dict(id="a2", he="בהתחלה הרקטה כבדה, וכל קילוגרם נותן מעט. בסוף היא קלה, וכל קילוגרם נותן הרבה.",
         say="בהתחלה הָרָקֶטָה כבדה, וכל קילוגרם נותן מעט. בסוף היא קלה, וכל קילוגרם נותן הרבה.",
         cues=dict(he=["בהתחלה", "בסוף"]), hold=0.4),
    dict(id="a3", he="נניח רקטה ש-80% ממנה דלק, ומהירות הפליטה 3,000 מטר בשנייה. אם היא זורקת את כל הדלק במנה אחת, היא מקבלת 2,400 מטר בשנייה.",
         say="נניח רָקֶטָה ששמונים אחוז ממנה דלק, ומהירות הפליטה שלושת אלפים מטר בשנייה. אם היא זורקת את כל הדלק בְּמָנָה אחת, היא מקבלת אלפיים וארבע מאות מטר בשנייה.",
         cues=dict(he=["נניח", "ומהירות", "אם", "היא"]), hold=0.3),
    dict(id="a4", he="בחמש מנות, יותר מ-4,000, כי המנות המאוחרות דוחפות רקטה קלה. ובזרם רציף, כמו במנוע אמיתי, כ-4,830.",
         say="בחמש מָנוֹת, יותר מארבעת אלפים, כי הַמָּנוֹת המאוחרות דוחפות רָקֶטָה קלה. ובזרם רציף, כמו במנוע אמיתי, כארבעת אלפים שמונה מאות ושלושים.",
         cues=dict(he=["בחמש", "כי", "ובזרם"]), hold=0.4),
    dict(id="a5", he="אז נכפיל את הדלק, ונקבל פי 2 שינוי מהירות? לא. הדלק הנוסף מצטרף כשהרקטה הכי כבדה, ושם כל קילוגרם נותן הכי מעט.",
         say="אז נכפיל את הדלק, ונקבל פי שניים שינוי מהירות? לא. הדלק הנוסף מצטרף כשהָרָקֶטָה הכי כבדה, ושם כל קילוגרם נותן הכי מעט.",
         cues=dict(he=["אז", "לא", "הדלק"]), hold=0.4),
    # ---- B · the Tsiolkovsky equation
    dict(id="T2", dur=0.4),
    dict(id="b1", he="ב-1903 כתב אותה קונסטנטין ציולקובסקי, מורה רוסי למתמטיקה: משוואת הרקטה.",
         say="באלף תשע מאות ושלוש כתב אותה קוֹנְסְטַנְטִין צִיּוֹלְקוֹבְסְקִי, מורה רוסי למתמטיקה: משוואת הָרָקֶטָה.",
         cues=dict(he=["באלף", "קונסטנטין", "משוואת"]), hold=0.3),
    dict(id="b2", he="Δv שווה למהירות הפליטה, כפול הלוגריתם הטבעי של יחס המסות: המסה בתחילת השריפה, עם כל הדלק, חלקי המסה בסופה.",
         say="דֶּלְתָּא וִי שווה למהירות הפליטה, כפול הַלּוֹגָרִיתְם הטבעי של יַחַס הַמַּסּוֹת: המסה בתחילת הַשְּׂרֵיפָה, עם כל הדלק, חלקי המסה בסופה.",
         cues=dict(he=["דלתא", "שווה", "כפול", "המסה", "חלקי"]), hold=0.3),
    dict(id="b3", he="הלוגריתם הופך כפל לחיבור. יחס מסות של 2 נותן כשבע עשיריות ממהירות הפליטה, ויחס של 4 נותן פי 2 מזה.",
         say="הַלּוֹגָרִיתְם הופך כפל לחיבור. יַחַס מַסּוֹת של שתיים נותן כשבע עשיריות ממהירות הפליטה, ויחס של ארבע נותן פי שניים מזה.",
         cues=dict(he=["הלוגריתם", "יחס", "ויחס"]), hold=0.2),
    dict(id="b4", he="כדי להוסיף עוד אותו שינוי מהירות, לא מוסיפים דלק: מכפילים את יחס המסות.",
         say="כדי להוסיף עוד אותו שינוי מהירות, לא מוסיפים דלק: מכפילים את יַחַס הַמַּסּוֹת.",
         cues=dict(he=["כדי", "מכפילים"]), hold=0.4),
    dict(id="b5", he="ושימו לב: אין במשוואה דחף ואין זמן. מנוע חזק ומנוע חלש, עם אותה מהירות פליטה ואותו יחס מסות, נותנים אותו Δv. החוזק קובע רק כמה מהר מגיעים אליו.",
         say="ושימו לב: אין במשוואה דַּחַף ואין זמן. מנוע חזק ומנוע חלש, עם אותה מהירות פליטה ואותו יַחַס מַסּוֹת, נותנים אותו דֶּלְתָּא וִי. החוזק קובע רק כמה מהר מגיעים אליו.",
         cues=dict(he=["ושימו", "ואין", "מנוע", "החוזק"]), hold=0.5),
    # ---- C · the exponential wall
    dict(id="T3", dur=0.4),
    dict(id="c1", he="מתכנן שואל הפוך: המשימה דורשת Δv מסוים, כמה דלק לשים? הופכים את המשוואה, ויחס המסות גדל מעריכית עם Δv חלקי מהירות הפליטה.",
         say="מְתַכְנֵן שואל הפוך: המשימה דורשת דֶּלְתָּא וִי מסוים, כמה דלק לשים? הופכים את המשוואה, וְיַחַס הַמַּסּוֹת גדל מַעֲרִיכִית עם דֶּלְתָּא וִי חלקי מהירות הפליטה.",
         cues=dict(he=["מתכנן", "הופכים", "ויחס"]), hold=0.3),
    dict(id="c2", he="שלושה כללי אצבע. Δv של מהירות פליטה אחת: 63% מהמסה הם דלק. שתיים: 86%. שלוש: 95%, ורק 5% נשארים לכל השאר.",
         say="שלושה כללי אצבע. דֶּלְתָּא וִי של מהירות פליטה אחת: שישים ושלושה אחוז מהמסה הם דלק. שתיים: שמונים ושישה אחוז. שלוש: תשעים וחמישה אחוז, ורק חמישה אחוזים נשארים לכל השאר.",
         cues=dict(he=["שלושה", "דלתא", "שתיים", "שלוש", "ורק"]), hold=0.3),
    dict(id="c3", he="המעבר למסלול הגאוסטציונרי דורש, עם מנוע הידרזין, שמחצית מהלוויין תהיה דלק. עם מנוע דו-רכיבי, 38%: זה המספר מפרק 1.",
         say="המעבר למסלול הַגֵּאוֹסְטַצְיוֹנָרִי דורש, עם מנוע הִידְרָזִין, שמחצית מהלוויין תהיה דלק. עם מנוע דוּ רְכִיבִי, שלושים ושמונה אחוז: זה המספר מפרק אחד.",
         cues=dict(he=["המעבר", "עם", "עם", "זה"]), hold=0.3),
    dict(id="c4", he="זו העריצות של משוואת הרקטה: מעבר לשתיים או שלוש מהירויות פליטה, כל תוספת קטנה דורשת המון דלק, ומכלים לדלק, ודלק למכלים.",
         say="זו הָעָרִיצוּת של משוואת הָרָקֶטָה: מעבר לשתיים או שלוש מהירויות פליטה, כל תוספת קטנה דורשת המון דלק, וּמְכָלִים לדלק, ודלק לַמְּכָלִים.",
         cues=dict(he=["זו", "מעבר", "כל", "ומכלים", "ודלק"]), hold=0.5),
    # ---- D · from a Δv budget to propellant
    dict(id="T4", dur=0.4),
    dict(id="d1", he="בפרק 1 בנינו תקציב Δv: כל התמרונים שהלוויין יבצע בחייו. עכשיו מתרגמים אותו לקילוגרמים, מהסוף להתחלה.",
         say="בפרק אחד בנינו תקציב דֶּלְתָּא וִי: כל הַתִּמְרוּנִים שהלוויין יבצע בחייו. עכשיו מתרגמים אותו לקילוגרמים, מהסוף להתחלה.",
         cues=dict(he=["בפרק", "עכשיו", "מהסוף"]), hold=0.3),
    dict(id="d2", he="בסוף החיים נשארת המסה היבשה. התמרון האחרון צריך דלק כדי להאיץ אותה. זה שלפניו צריך דלק גם בשביל הדלק של התמרון האחרון, וכך הלאה.",
         say="בסוף החיים נשארת המסה הַיְּבֵשָׁה. הַתִּמְרוּן האחרון צריך דלק כדי להאיץ אותה. זה שלפניו צריך דלק גם בשביל הדלק של הַתִּמְרוּן האחרון, וכך הלאה.",
         cues=dict(he=["בסוף", "התמרון", "זה", "וכך"]), hold=0.3),
    dict(id="d3", he="לוויין צילום של 400 ק\"ג צריך לשבע שנים כ-33 ק\"ג הידרזין. לוויין תקשורת של שני טונות צריך יותר משני טונות דלק, יותר ממחצית מסת השיגור.",
         say="לוויין צילום של ארבע מאות קילוגרם צריך לשבע שנים כשלושים ושלושה קילוגרם הִידְרָזִין. לוויין תקשורת של שני טונות צריך יותר משני טונות דלק, יותר ממחצית מסת הַשִּׁגּוּר.",
         cues=dict(he=["לוויין", "לוויין", "יותר"]), hold=0.4),
    dict(id="d4", he="מבט הנדסי: הדלק הוא שעון החיים של לוויין תקשורת. כשהוא נגמר, הלוויין נסחף מהעמדה שלו, גם אם כל השאר עובד. לכן מנועים חשמליים כבשו את השוק: איתם אותו לוויין צריך רק כ-310 ק\"ג.",
         say="מבט הנדסי: הדלק הוא שעון החיים של לוויין תקשורת. כשהוא נגמר, הלוויין נסחף מֵהָעֶמְדָּה שלו, גם אם כל השאר עובד. לכן מנועים חשמליים כבשו את השוק: איתם אותו לוויין צריך רק כשלוש מאות ועשרה קילוגרם.",
         cues=dict(he=["מבט", "כשהוא", "לכן", "איתם"]), hold=0.5),
    # ---- E · why reaching orbit is so hard
    dict(id="T5", dur=0.4),
    dict(id="e1", he="מהקרקע למסלול נמוך צריך כ-9.4 ק\"מ בשנייה, כולל ההפסדים לכוח המשיכה ולאוויר. עם נפט וחמצן זה כמעט שלוש מהירויות פליטה: 94% מהמשגר דלק.",
         say="מהקרקע למסלול נמוך צריך כתשעה נקודה ארבעה קילומטרים בשנייה, כולל ההפסדים לְכֹחַ הַמְּשִׁיכָה ולאוויר. עם נפט וְחַמְצָן זה כמעט שלוש מהירויות פליטה: תשעים וארבעה אחוז מֵהַמְּשַׁגֵּר דלק.",
         cues=dict(he=["מהקרקע", "עם"]), hold=0.3),
    dict(id="e2", he="בשישה האחוזים שנשארים צריך מכלים, מנועים, צנרת, מחשבים ומטען. והמכלים והמנועים לבדם שוקלים 5 עד 10 אחוזים מהדלק.",
         say="בשישה האחוזים שנשארים צריך מְכָלִים, מנועים, צַנֶּרֶת, מחשבים וּמִטְעָן. וְהַמְּכָלִים והמנועים לבדם שוקלים חמישה עד עשרה אחוזים מהדלק.",
         cues=dict(he=["בשישה", "והמכלים"]), hold=0.3),
    dict(id="e3", he="לכן משגר של שלב אחד, עם נפט וחמצן, לא מגיע למסלול בכלל, גם בלי מטען. ועד היום אף משגר של שלב אחד לא הגיע למסלול סביב כדור הארץ.",
         say="לכן מְשַׁגֵּר של שלב אחד, עם נפט וְחַמְצָן, לא מגיע למסלול בכלל, גם בלי מִטְעָן. ועד היום אף מְשַׁגֵּר של שלב אחד לא הגיע למסלול סביב כדור הארץ.",
         cues=dict(he=["לכן", "ועד"]), hold=0.5),
    # ---- G · takeaways
    dict(id="T6", dur=0.4),
    dict(id="g1", he="שלושה דברים לקחת מהנושא.", hold=0.2),
    dict(id="g2", he="אחד: Δv שווה למהירות הפליטה כפול הלוגריתם של יחס המסות. דחף וזמן לא מופיעים בה.",
         say="אחד: דֶּלְתָּא וִי שווה למהירות הפליטה כפול הַלּוֹגָרִיתְם של יַחַס הַמַּסּוֹת. דַּחַף וזמן לא מופיעים בה.",
         cues=dict(he=["אחד"]), hold=0.2),
    dict(id="g3", he="שתיים: יחס המסות גדל מעריכית. במהירות פליטה אחת, 63% דלק; בשלוש, 95%.",
         say="שתיים: יַחַס הַמַּסּוֹת גדל מַעֲרִיכִית. במהירות פליטה אחת, שישים ושלושה אחוז דלק. בשלוש, תשעים וחמישה.",
         cues=dict(he=["שתיים"]), hold=0.2),
    dict(id="g4", he="שלוש: תקציב Δv הופך לדלק מהסוף להתחלה, מהמסה היבשה אחורה.",
         say="שלוש: תקציב דֶּלְתָּא וִי הופך לדלק מהסוף להתחלה, מהמסה הַיְּבֵשָׁה אחורה.",
         cues=dict(he=["שלוש"]), hold=0.5),
    dict(id="g5", he="מכירים כבר את כל זה? אפשר לגלול ישר לבוחן. ואם משהו היה מהיר מדי, הוא מחכה בטקסט ובסימולציות שלמטה.",
         cues=dict(he=["מכירים", "ואם"]), hold=1.6),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}

TAKES = {
    "he": {
        "A": ["s1", "s2", "a1", "a2", "a3", "a4", "a5"],
        "B": ["b1", "b2", "b3", "b4", "b5"],
        "C": ["c1", "c2", "c3", "c4"],
        "D": ["d1", "d2", "d3", "d4"],
        "E": ["e1", "e2", "e3"],
        "F": ["g1", "g2", "g3", "g4", "g5"],
    }
}

STT_SAME = {"he": [("V", "וִי"), ("רק את הקלה", "רָקֶטָה קלה"), ("ב אלף", "באלף"), ("ציאולקובסקי", "צִיּוֹלְקוֹבְסְקִי"),
                   ("הדרזין", "הִידְרָזִין"), ("מיכלים", "מְכָלִים"), ("והמיכלים", "וְהַמְּכָלִים"),
                   ("השיגור", "הַשִּׁגּוּר"), ("השריפה", "הַשְּׂרֵיפָה"), ("לכוח", "לְכֹחַ")]}

VOICE = {"he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

MARKED = [("מִשְׁוָאַת הָרָקֶטָה", "mishva'at ha-raketa, the rocket equation (not a missile)"), ("דֶּלְתָּא וִי", "delta vi"),
          ("הַמִּבְנֶה", "ha-mivne, the structure"), ("הַמִּטְעָן", "ha-mit'an, the payload"), ("מָנָה / מָנוֹת", "mana / manot, a portion"),
          ("צִיּוֹלְקוֹבְסְקִי", "Tsiolkovsky"), ("הַלּוֹגָרִיתְם", "ha-logaritm"), ("יַחַס הַמַּסּוֹת", "yachas ha-masot, the mass ratio"),
          ("מַעֲרִיכִית", "ma'arichit, exponentially"), ("הַגֵּאוֹסְטַצְיוֹנָרִי", "geostationary"), ("הִידְרָזִין", "hydrazine"),
          ("דוּ רְכִיבִי", "du rechivi, bipropellant"), ("הָעָרִיצוּת", "ha-aritzut, the tyranny"), ("מְכָלִים", "mechalim, tanks"),
          ("הַתִּמְרוּנִים", "ha-timrunim, the maneuvers"), ("הַיְּבֵשָׁה", "ha-yevesha, dry"), ("מֵהָעֶמְדָּה", "me-ha-emda, from its slot"),
          ("מְשַׁגֵּר", "meshager, a launcher"), ("צַנֶּרֶת", "tzaneret, plumbing"), ("לְכֹחַ הַמְּשִׁיכָה", "le-koach ha-meshicha, to gravity ('la-kvida' came out as 'lachvida')")]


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

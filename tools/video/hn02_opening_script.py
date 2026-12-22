"""Space engineering course, chapter 2 "הנעה רקטית": the chapter opening video (2026-12-21). Hebrew only.

Single source of truth for build_timeline.py (run it with --video hn02_opening; paths in videos.json). Row format as in
streak_why_script.py: rows have `he` (the caption) and, where the voice needs it, `say` (numbers as words, niqqud on homographs).

Facts, all from the chapter text (sources in courses/spaceeng/chapters/02-propulsion/plan/01-sources.md):
  - The New York Times editorial of 13 January 1920 mocked Robert Goddard ("does not know the relation of action to
    reaction"); the correction "A Correction" ran on 17 July 1969, the day after Apollo 11 launched (16 July 1969).
  - Topic 1: a launcher engine throws about 300 kg of gas a second at about 3 km/s (close to a million newtons).
  - Topic 2: the same engine pushes harder in a vacuum (the pressure term).
  - Opening text: more than 90 % of a launcher's lift-off mass is propellant; in a communications satellite the propellant
    can be about half of its launch mass.
"""

ROWS = [
    # ---- S · title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="הנדסת חלל, פרק 2: הנעה רקטית.",
         say="הנדסת חלל, פרק שתיים: הֲנָעָה רָקֶטִית.", cues=dict(he=["הנעה"]), hold=0.6),
    # ---- A · 1920 and 1969
    dict(id="T1", dur=0.4),
    dict(id="a1", he="בינואר 1920, מאמר מערכת בעיתון הניו יורק טיימס לעג לפיזיקאי אמריקאי בשם רוברט גודארד.",
         say="בְּיָנוּאָר אלף תשע מאות ועשרים, מאמר מערכת בעיתון הניו יורק טיימס לָעַג לפיזיקאי אמריקאי בשם רוברט גּוֹדַארְד.",
         cues=dict(he=["מאמר", "לעג", "רוברט"])),
    dict(id="a2", he="גודארד הציע שיום אחד רקטה תגיע עד הירח.",
         say="גּוֹדַארְד הציע שיום אחד רקטה תגיע עד הירח.", cues=dict(he=["רקטה", "הירח"])),
    dict(id="a3", he="העיתון קבע שזה בלתי אפשרי: בחלל אין אוויר, ולרקטה אין במה להישען.",
         cues=dict(he=["בלתי", "אוויר", "במה"])),
    dict(id="a4", he="מי שחושב אחרת, כתבו שם, לא מכיר את היחס בין פעולה לתגובה.",
         cues=dict(he=["לא", "פעולה"]), hold=0.5),
    dict(id="a5", he="ארבעים ותשע שנים אחר כך, ביולי 1969, אפולו 11 יצאה לדרכה אל הירח.",
         say="ארבעים ותשע שנים אחר כך, בְּיוּלִי אלף תשע מאות שישים ותשע, אפולו אחת עשרה יצאה לדרכה אל הירח.",
         cues=dict(he=["ארבעים", "אפולו", "יצאה"])),
    dict(id="a6", he="למחרת פרסם העיתון תיקון קצר: עכשיו ברור שרקטה יכולה לפעול בריק. הטיימס מצטער על הטעות.",
         say="לְמָחֳרָת פרסם העיתון תיקון קצר: עכשיו ברור שרקטה יכולה לפעול בָּרִיק. הטיימס מצטער על הטעות.",
         cues=dict(he=["תיקון", "עכשיו", "הטיימס"]), hold=0.6),
    # ---- B · the astronaut and the balls
    dict(id="T2", dur=0.5),
    dict(id="b1", he="אז על מה רקטה נשענת בריק? דמיינו אסטרונאוטית שמרחפת בחלל, ובידיה שק של כדורים.",
         say="אז על מה רקטה נשענת בָּרִיק? דמיינו אסטרונאוטית שמרחפת בחלל, ובידיה שַׂק של כדורים.",
         cues=dict(he=["דמיינו", "שק"])),
    dict(id="b2", he="היא זורקת כדור אחד לאחור, ומתחילה לנוע קדימה.",
         cues=dict(he=["זורקת", "ומתחילה"]), hold=0.4),
    dict(id="b3", he="היא לא נשענה על אוויר, ולא על קיר. היא נשענה על הכדור עצמו: הכדור דחף אותה, בדיוק כמו שהיא דחפה אותו.",
         cues=dict(he=["אוויר", "קיר", "הכדור", "הכדור", "בדיוק"]), hold=0.3),
    dict(id="b4", he="עוד כדור, ועוד דחיפה. כל זריקה מוסיפה לה עוד קצת מהירות.",
         cues=dict(he=["עוד", "ועוד", "כל", "מהירות"]), hold=0.4),
    dict(id="b5", he="רקטה עושה את אותו הדבר, רק עם גז. מנוע של משגר זורק לאחור כ-300 קילוגרם של גז חם בכל שנייה, במהירות של כ-3 קילומטרים בשנייה.",
         say="רקטה עושה את אותו הדבר, רק עם גז. מנוע של מְשַׁגֵּר זורק לאחור כשלוש מאות קילוגרם של גז חם בכל שנייה, במהירות של כשלושה קילומטרים בשנייה.",
         cues=dict(he=["רקטה", "גז", "כשלוש", "כשלושה"])),
    dict(id="b6", he="והאוויר? הוא לא עוזר לה בכלל, רק מפריע. בריק, אותו מנוע דוחף אפילו חזק יותר.",
         say="והאוויר? הוא לא עוזר לה בכלל, רק מפריע. בָּרִיק, אותו מנוע דוחף אפילו חזק יותר.",
         cues=dict(he=["והאוויר", "מפריע", "בריק", "חזק"]), hold=0.5),
    # ---- C · the price: propellant
    dict(id="T3", dur=0.5),
    dict(id="c1", he="אבל לזרוק מסה לאחור עולה ביוקר. כל קילוגרם של גז היה קודם חלק מהרקטה, והיא הייתה צריכה לסחוב ולהאיץ גם אותו.",
         say="אבל לזרוק מסה לאחור עולה בְּיוֹקֶר. כל קילוגרם של גז היה קודם חלק מהרקטה, והיא הייתה צריכה לסחוב ולהאיץ גם אותו.",
         cues=dict(he=["אבל", "כל", "לסחוב"])),
    dict(id="c2", he="במשגר שמגיע למסלול, יותר מ-90 אחוזים מהמסה בהמראה הם דלק.",
         say="בִּמְשַׁגֵּר שמגיע למסלול, יותר מתשעים אחוזים מהמסה בהמראה הם דלק.",
         cues=dict(he=["יותר", "דלק"]), hold=0.4),
    dict(id="c3", he="וגם הלוויין עצמו נושא דלק. בלוויין תקשורת, הדלק יכול להיות כמחצית מהמסה שלו בשיגור.",
         cues=dict(he=["וגם", "בלוויין", "כמחצית"]), hold=0.3),
    dict(id="c4", he="כמות הדלק הזאת קובעת כמה זמן הלוויין יחיה, ומה הוא יוכל לעשות במסלול.",
         say="כמות הדלק הזאת קובעת כמה זמן הלוויין יִחְיֶה, ומה הוא יוכל לעשות במסלול.",
         cues=dict(he=["כמה", "ומה"]), hold=0.5),
    # ---- D · where does Δv come from
    dict(id="T4", dur=0.5),
    dict(id="d1", he="בפרק הקודם, כל שינוי מסלול קיבל מספר אחד: Δv, שינוי המהירות שהוא דורש.",
         say="בפרק הקודם, כל שינוי מסלול קיבל מספר אחד: דֶּלְתָּא וִי, שינוי המהירות שהוא דורש.",
         cues=dict(he=["כל", "דלתא", "שינוי"])),
    dict(id="d2", he="בפרק הזה נשאל מאיפה ה-Δv בא, ומה המחיר שלו בדלק.",
         say="בפרק הזה נשאל מאיפה הַדֶּלְתָּא וִי בא, ומה המחיר שלו בדלק.",
         cues=dict(he=["מאיפה", "ומה"]), hold=0.5),
    # ---- E · six steps
    dict(id="T5", dur=0.5),
    dict(id="e1", he="נעשה את זה בשישה צעדים.", cues=dict(he=["בשישה"])),
    dict(id="e2", he="קודם נבין איך מנוע דוחף. אחר כך נכיר את המספר שמשווה בין מנועים, הדחף הסגולי.",
         say="קודם נבין איך מנוע דוחף. אחר כך נכיר את המספר שמשווה בין מנועים, הַדַּחַף הַסְּגוּלִי.",
         cues=dict(he=["קודם", "אחר", "הדחף"])),
    dict(id="e3", he="נציץ לתוך תא השריפה והנחיר, ונגזור את משוואת הרקטה, שמסבירה למה הדלק גדל כל כך מהר.",
         say="נציץ לתוך תא הַשְּׂרֵיפָה וְהַנְּחִיר, ונגזור את משוואת הרקטה, שמסבירה למה הדלק גדל כל כך מהר.",
         cues=dict(he=["נציץ", "ונגזור", "גדל"])),
    dict(id="e4", he="נראה איך משגר מגיע למסלול בשלבים, ובסוף נבחר את המנוע המתאים לכל משימה.",
         say="נראה איך מְשַׁגֵּר מגיע למסלול בשלבים, ובסוף נבחר את המנוע המתאים לכל משימה.",
         cues=dict(he=["נראה", "ובסוף"])),
    dict(id="e5", he="ונתחיל בשאלה של 1920: על מה רקטה נשענת, כשאין סביבה כלום?",
         say="ונתחיל בשאלה של אלף תשע מאות ועשרים: על מה רקטה נשענת, כשאין סביבה כלום?",
         cues=dict(he=["ונתחיל", "על"]), hold=1.6),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}

TAKES = {
    "he": {
        "A": ["s1", "a1", "a2", "a3", "a4", "a5", "a6"],
        "B": ["b1", "b2", "b3", "b4", "b5", "b6"],
        "C": ["c1", "c2", "c3", "c4", "d1", "d2"],
        "D": ["e1", "e2", "e3", "e4", "e5"],
    }
}

STT_SAME = {"he": [("1920", "אלף תשע מאות ועשרים"), ("1969", "אלף תשע מאות שישים ותשע"), ("11", "אחת עשרה"),
                   ("גודרד", "גּוֹדַארְד"), ("דלת\"א ви", "דֶּלְתָּא וִי"), ("הדלת\"א ви", "הַדֶּלְתָּא וִי"), ("מה הרקטה", "מה רקטה")]}

VOICE = {"he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

MARKED = [("הֲנָעָה רָקֶטִית", "hana'a raketit"), ("בְּיָנוּאָר", "be-yanuar"), ("לָעַג", "la'ag, mocked"), ("גּוֹדַארְד", "Goddard"),
          ("בְּיוּלִי", "be-yuli"), ("לְמָחֳרָת", "le-mochorat"), ("בָּרִיק", "ba-rik, in a vacuum"), ("שַׂק", "sak, a sack"),
          ("מְשַׁגֵּר", "meshager, a launcher"), ("בְּיוֹקֶר", "be-yoker"), ("יִחְיֶה", "yichye, will live"),
          ("דֶּלְתָּא וִי", "delta vi"), ("הַדַּחַף הַסְּגוּלִי", "ha-dachaf ha-sguli"), ("הַשְּׂרֵיפָה", "ha-srefa"), ("הַנְּחִיר", "ha-nechir")]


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

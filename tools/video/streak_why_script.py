"""Campus video "למה חמש דקות ביום?" (2026-12-21): why the daily practice (the streak) works, shown to a learner the first
time the streak screen opens. Hebrew only (the user asked for Hebrew); no course material, the same for every course.

Single source of truth for build_timeline.py (run it with --video streak_why; paths in videos.json) and for the script
document (maslul/media/streak-why.script.md). Row format as in ch01_t1_script.py; rows have only `he` (and `say`).

Facts, each checked against a source (listed in the script document):
  - Ebbinghaus, "Über das Gedächtnis" (1885): nonsense syllables, savings 58 % after 20 minutes, 44 % after an hour,
    34 % after a day, 25 % after 6 days, 21 % after 31 days (the curve on screen uses these points).
  - Karpicke & Roediger, Science 2008 ("The critical importance of retrieval for learning"): Swahili-English word pairs;
    a week later about 80 % for those who kept retrieving, about 36 % for those who only kept restudying.
  - Cepeda, Pashler, Vul, Wixted & Rohrer, Psychological Bulletin 2006: 317 experiments, spaced study beats massed study.
  - Cepeda et al. 2008, Kang 2014: gaps that grow keep memory for longer; the campus ladder is 3, 7, 14 and 30 days.
"""

ROWS = [
    # ---- S · Title
    dict(id="S0", dur=1.2),
    dict(id="s1", he="חמש דקות ביום. למה דווקא ככה?", cues=dict(he=["למה"]), hold=0.4),
    # ---- A · The forgetting curve
    dict(id="T1", dur=0.5),
    dict(id="a1", he="ב-1885 פסיכולוג גרמני, הרמן אבינגהאוס, בדק על עצמו כמה מהר אנחנו שוכחים.",
         say="בְּאֶלֶף שמונה מאות שמונים וחמש, פסיכולוג גרמני, הֶרְמָן אֶבִּינְגְהָאוּס, בדק על עצמו כמה מהר אנחנו שוכחים.",
         cues=dict(he=["פסיכולוג", "בדק"])),
    dict(id="a2", he="הוא שינן רשימות של הברות חסרות משמעות, ומדד כמה מהן נשאר בזיכרון.",
         say="הוא שִׁינֵּן רשימות של הֲבָרוֹת חסרות משמעות, ומדד כמה מהן נשאר בזיכרון.",
         cues=dict(he=["רשימות", "ומדד"])),
    dict(id="a3", he="התוצאה מוכרת לכל מי שלמד פעם למבחן: אחרי יום אחד, רוב החומר כבר נשכח.",
         cues=dict(he=["התוצאה", "יום", "רוב"]), hold=0.3),
    dict(id="a4", he="לזה קוראים עקומת השכחה. זה לא קשור לכמה אתם חכמים. ככה הזיכרון עובד.",
         say="לזה קוראים עֲקוּמַּת הַשִּׁכְחָה. זה לא קשור לכמה אתם חכמים. ככה הזיכרון עובד.",
         cues=dict(he=["עקומת", "זה", "ככה"]), hold=0.4),
    # ---- B · Retrieval beats rereading
    dict(id="T2", dur=0.5),
    dict(id="b1", he="אז מה עוזר? לא עוד קריאה של אותו החומר.", cues=dict(he=["לא"])),
    dict(id="b2", he="מה שעוזר הוא לשלוף: לנסות להיזכר בתשובה, בלי להציץ.",
         cues=dict(he=["לשלוף", "בלי"])),
    dict(id="b3", he="בניסוי מפורסם משנת 2008, סטודנטים למדו מילים בסווהילית.",
         say="בניסוי מפורסם משנת אלפיים ושמונה, סטודנטים למדו מילים בְּסוָאחִילִית.",
         cues=dict(he=["סטודנטים", "מילים"])),
    dict(id="b4", he="שבוע אחר כך, מי שתרגל שליפה זכר כ-80 אחוז. מי שרק חזר וקרא, בערך שליש.",
         say="שבוע אחר כך, מי שתרגל שליפה זכר כשמונים אחוז. מי שרק חזר וקרא, בערך שליש.",
         cues=dict(he=["מי", "כשמונים", "שרק", "שליש"]), hold=0.4),
    dict(id="b5", he="כל פעם שאתם מתאמצים קצת כדי להיזכר, הזיכרון מתחזק.",
         cues=dict(he=["מתאמצים", "הזיכרון"]), hold=0.4),
    # ---- C · Spacing, gaps that grow
    dict(id="T3", dur=0.5),
    dict(id="c1", he="וגם העיתוי חשוב. מאות ניסויים הראו שמה שמשננים בבת אחת נשכח מהר,",
         say="וגם הָעִיתּוּי חשוב. מאות ניסויים הראו שמה שמשננים בבת אחת נשכח מהר,",
         cues=dict(he=["מאות", "שמה", "נשכח"])),
    dict(id="c2", he="ומה שחוזרים עליו לאורך כמה ימים, נשאר הרבה יותר זמן.",
         cues=dict(he=["שחוזרים", "נשאר"]), hold=0.3),
    dict(id="c3", he="הכי טוב לחזור בדיוק כשהחומר מתחיל להישכח. אחרי כל חזרה כזאת, השכחה איטית יותר,",
         cues=dict(he=["בדיוק", "אחרי", "השכחה"])),
    dict(id="c4", he="והחזרה הבאה יכולה לחכות יותר: שלושה ימים, שבוע, שבועיים, חודש.",
         cues=dict(he=["והחזרה", "שלושה", "שבוע", "שבועיים", "חודש"]), hold=0.3),
    dict(id="c5", he="לזה קוראים רענון זיכרון פרוגרסיבי, או בקיצור, חזרה מרווחת.",
         say="לזה קוראים רענון זיכרון פרוגרסיבי, או בקיצור, חזרה מְרוּוַּחַת.",
         cues=dict(he=["רענון", "חזרה"]), hold=0.5),
    # ---- D · What the daily practice does
    dict(id="T4", dur=0.5),
    dict(id="d1", he="ובדיוק את זה עושה התרגול היומי.", cues=dict(he=["התרגול"])),
    dict(id="d2", he="כל שיעור שמסיימים מוסיף לו כמה שאלות קצרות.", cues=dict(he=["מוסיף"])),
    dict(id="d3", he="המערכת זוכרת מתי כל שאלה עומדת להישכח, ומחזירה אותה בדיוק אז.",
         cues=dict(he=["מתי", "ומחזירה"])),
    dict(id="d4", he="תשובה נכונה מרחיקה את החזרה הבאה. טעות מקרבת אותה.",
         say="תשובה נכונה מַרְחִיקָה את החזרה הבאה. טעות מְקָרֶבֶת אותה.",
         cues=dict(he=["תשובה", "טעות"]), hold=0.3),
    dict(id="d5", he="זה לוקח כחמש דקות ביום, ויום עם חזרה שומר על הרצף.",
         say="זה לוקח כחמש דקות ביום, ויום עם חזרה שומר על הָרֶצֶף.",
         cues=dict(he=["כחמש", "ויום"]), hold=0.4),
    # ---- E · Close
    dict(id="e1", he="חמש דקות היום, כדי שמה שלמדתם יישאר איתכם גם בעוד חודש.",
         cues=dict(he=["כדי"]), hold=1.6),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}

TAKES = {
    "he": {
        "A": ["s1", "a1", "a2", "a3", "a4"],
        "B": ["b1", "b2", "b3", "b4", "b5"],
        "C": ["c1", "c2", "c3", "c4", "c5"],
        "D": ["d1", "d2", "d3", "d4", "d5", "e1"],
    }
}

STT_SAME = {"he": [("בסווהילית", "בְּסוָאחִילִית")]}

VOICE = {"he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

MARKED = [("בְּאֶלֶף", "be-elef"), ("הֶרְמָן אֶבִּינְגְהָאוּס", "Hermann Ebbinghaus"), ("שִׁינֵּן", "shinen, memorised"),
          ("הֲבָרוֹת", "havarot, syllables"), ("עֲקוּמַּת הַשִּׁכְחָה", "akumat ha-shikh'ha"), ("הָעִיתּוּי", "ha-ittui, the timing"),
          ("בְּסוָאחִילִית", "be-swahilit"), ("מְרוּוַּחַת", "meruvachat, spaced"), ("מַרְחִיקָה", "markhika"),
          ("מְקָרֶבֶת", "mekarevet"), ("הָרֶצֶף", "ha-retzef")]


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

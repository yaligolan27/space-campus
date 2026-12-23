"""Apollo chapter 7 opening video, "What awaits a satellite up there?" (2026-12-22): the narration, one row per change
on screen.

Single source of truth for build_timeline.py (run it with --video ch07_opening; paths in videos.json) and for the script
document (courses/apollo/chapters/07-space-environment/videos/opening.script.md). Row format as in ch05_t3_script.py:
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
Numbers and pictures follow the chapter's opening page (content/opening.html): the view from the space station's
window looks quiet, black and empty; the station's solar panels carry small holes and the station moves itself now and
then; the sunlit side of a satellite is hotter than boiling water while the shaded side is colder than any place on
Earth; in February 2022, 49 satellites were launched and 38 fell within days because of a storm that began on the Sun;
over the South Atlantic operators switch off sensitive instruments on every pass. What is in the "vacuum": leftover
air, unfiltered sunlight, grains ten times faster than a bullet (about 10 km/s), charged particles trapped in the
Earth's magnetic field. The five questions are the guiding questions of the five topics. Prerequisites: orbital
velocity and period (chapter 1), the orbit families LEO, MEO and GEO (chapter 4).
"""

ROWS = [
    # ---- S · The window
    dict(id="S0", dur=1.2),
    dict(id="s1", en="From the window of the space station, everything looks quiet. Black above, the blue Earth below, and nothing moves.",
         he="מהחלון של תחנת החלל הכול נראה שקט. שחור למעלה, כדור הארץ כחול למטה, ושום דבר לא זז.",
         say="מהחלון של תחנת החלל הכול נִרְאֶה שקט. שחור למעלה, כדור הארץ כחול למטה, ושום דבר לא זז.",
         cues=dict(en=["Black", "Earth", "moves"], he=["שחור", "כדור", "זז"]), hold=0.3),
    # ---- A · What the eye does not see
    dict(id="a1", en="It's easy to think that a satellite in orbit has reached an empty place, where nothing touches it any more.",
         he="קל לחשוב שלוויין שהגיע למסלול הגיע למקום ריק, שבו שום דבר כבר לא נוגע בו.",
         say="קל לחשוב שלוויין שהגיע למסלול הגיע למקום רֵיק, שבו שום דבר כבר לא נוגע בו.",
         cues=dict(en=["empty"], he=["ריק"])),
    dict(id="a2", en="But the station's solar panels have small holes in them. And now and then it moves itself, so that something won't hit it.",
         he="אבל בלוחות הסולריים של התחנה יש נקבים קטנים. ומדי פעם היא מזיזה את עצמה, כדי שמשהו לא יפגע בה.",
         say="אבל בלוחות הסולריים של התחנה יש נְקָבִים קטנים. ומדי פעם היא מזיזה את עצמה, כדי שמשהו לא יפגע בה.",
         cues=dict(en=["holes", "moves"], he=["נקבים", "מזיזה"])),
    dict(id="a3", en="The sunlit side of a satellite is hotter than boiling water. Its shaded side is colder than any place on Earth. At the same moment.",
         he="הצד המואר של לוויין חם ממים רותחים. הצד המוצל שלו קר מכל מקום על פני כדור הארץ. באותו רגע.",
         say="הצד הַמּוּאָר של לוויין חם ממים רותחים. הצד הַמּוּצָל שלו קר מכל מקום על פני כדור הארץ. באותו רגע.",
         cues=dict(en=["hotter", "colder", "moment"], he=["חם", "קר", "רגע"])),
    dict(id="a4", en="In February twenty twenty-two, forty-nine satellites were launched, and thirty-eight of them fell within days, because of a storm that began on the Sun.",
         he="בפברואר 2022 שוגרו 49 לוויינים, ו-38 מהם נפלו בתוך ימים, בגלל סערה שהתחילה על השמש.",
         say="בפברואר אלפיים עשרים ושתיים שׁוּגְּרוּ ארבעים ותשעה לוויינים, ושלושים ושמונה מהם נפלו בתוך ימים, בגלל סערה שהתחילה על השמש.",
         cues=dict(en=["forty-nine", "thirty-eight", "storm"], he=["ארבעים", "ושלושים", "סערה"])),
    dict(id="a5", en="And over the South Atlantic, operators switch off sensitive instruments, again and again, on every pass.",
         he="ומעל דרום האוקיינוס האטלנטי מכבים בלוויינים מכשירים רגישים, פעם אחר פעם, בכל מעבר.",
         say="ומעל דרום האוקיינוס האטלנטי מְכַבִּים בלוויינים מכשירים רגישים, פעם אַחַר פעם, בכל מַעֲבָר.",
         cues=dict(en=["South", "switch"], he=["דרום", "מכבים"]), hold=0.6),
    # ---- B · The vacuum is not empty
    dict(id="T1", dur=0.6),
    dict(id="b1", en="The vacuum is not empty. It holds leftover air, and sunlight with no filter at all.",
         he="הריק אינו ריק. יש בו שאריות של אוויר, ואור שמש בלי שום מסנן.",
         say="הָרִיק אינו רֵיק. יש בו שאריות של אוויר, ואור שמש בלי שום מַסְנֵן.",
         cues=dict(en=["not", "leftover", "sunlight"], he=["אינו", "שאריות", "ואור"])),
    dict(id="b2", en="It holds grains moving ten times faster than a bullet, and charged particles trapped in the Earth's magnetic field.",
         he="יש בו גרגרים שנעים מהר פי עשרה מקליע, וחלקיקים טעונים שכלואים בשדה המגנטי של כדור הארץ.",
         say="יש בו גַּרְגְּרִים שנעים מהר פי עשרה מִקָּלִיעַ, וחלקיקים טעונים שכלואים בשדה המגנטי של כדור הארץ.",
         cues=dict(en=["grains", "charged"], he=["גרגרים", "וחלקיקים"])),
    dict(id="b3", en="All of these together are called the space environment.",
         he="לכל אלה יחד קוראים סביבת החלל.",
         cues=dict(en=["space"], he=["סביבת"]), hold=0.4),
    dict(id="b4", en="In the earlier chapters the satellite was a point moving along an orbit. In this chapter we ask what happens to it on the way.",
         he="בפרקים הקודמים הלוויין היה נקודה שנעה במסלול. בפרק הזה נשאל מה קורה לה בדרך.",
         say="בפרקים הקודמים הלוויין היה נקודה שנעה במסלול. בפרק הזה נשאל מה קוֹרֶה לה בדרך.",
         cues=dict(en=["point", "happens"], he=["נקודה", "קורה"]), hold=0.5),
    # ---- C · The five questions
    dict(id="T2", dur=0.6),
    dict(id="c1", en="We'll climb from the ground to the altitude of satellites, in five topics. In each we'll find one more thing that's in the vacuum, and what engineers do about it.",
         he="נעלה מפני הקרקע אל גובה הלוויינים, בחמישה נושאים. בכל אחד נגלה עוד משהו שנמצא בריק, ומה מהנדסים עושים נגדו.",
         say="נַעֲלֶה מפני הקרקע אֶל גּוֹבַהּ הלוויינים, בחמישה נושאים. בכל אחד נְגַלֶּה עוד משהו שנמצא בָּרִיק, ומה מהנדסים עושים נגדו.",
         cues=dict(en=["climb", "five", "engineers"], he=["נעלה", "בחמישה", "מהנדסים"])),
    dict(id="c2", en="First: where does space begin, and what's left of the air up there?",
         he="הראשון: היכן מתחיל החלל, ומה נשאר שם מהאוויר?",
         say="הראשון: היכן מתחיל החלל, ומה נשאר שָׁם מהאוויר?"),
    dict(id="c3", en="Second: why is a satellite hot on one side and cold on the other?",
         he="השני: למה לוויין חם בצד אחד וקר בצד אחר?",
         say="השני: למה לוויין חם בצד אחד וקר בצד אַחֵר?"),
    dict(id="c4", en="Third: what else is moving up there, and how dangerous is it?",
         he="השלישי: מה עוד נע שם, וכמה זה מסוכן?",
         say="השלישי: מה עוד נָע שָׁם, וכמה זה מסוכן?"),
    dict(id="c5", en="Fourth: who sends the charged particles, and what stands in their way?",
         he="הרביעי: מי שולח את החלקיקים הטעונים, ומה עומד בדרכם?"),
    dict(id="c6", en="And fifth: where is radiation dangerous, and what does it do to a satellite?",
         he="והחמישי: איפה הקרינה מסוכנת, ומה היא עושה ללוויין?",
         say="והחמישי: איפה הקרינה מסוכנת, ומה היא עוֹשָׂה ללוויין?", hold=0.5),
    # ---- D · What you will be able to do; into topic 1
    dict(id="T3", dur=0.6),
    dict(id="d1", en="By the end you'll be able to explain what sets a satellite's temperature, and to judge how dangerous a fragment is from its size and its speed.",
         he="בסוף הפרק תדעו להסביר מה קובע את הטמפרטורה של לוויין, ולהעריך כמה מסוכן רסיס לפי הגודל והמהירות שלו.",
         cues=dict(en=["temperature", "fragment"], he=["הטמפרטורה", "רסיס"])),
    dict(id="d2", en="You'll connect a storm on the Sun to what happens to a satellite, and match each orbit with its main hazards.",
         he="תדעו לקשור סערה על השמש למה שקורה ללוויין, ולהתאים לכל מסלול את הסכנות העיקריות שלו.",
         say="תדעו לקשור סערה על השמש לְמָה שֶׁקּוֹרֶה ללוויין, ולהתאים לכל מסלול את הסכנות העיקריות שלו.",
         cues=dict(en=["storm", "orbit"], he=["סערה", "מסלול"])),
    dict(id="d3", en="It all rests on what you already know: orbital velocity and period, and the orbit families LEO, MEO and GEO.",
         he="הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים LEO, MEO ו-GEO.",
         say="הכול נשען על מה שכבר למדתם: מהירות מסלולית וזמן מחזור, ומשפחות המסלולים לִיאוֹ, מִיאוֹ וְגִ׳יאוֹ.",
         cues=dict(en=["velocity", "families"], he=["מהירות", "ומשפחות"])),
    dict(id="d4", en="The formulas wait on the side, for those who want them. You can follow the whole chapter without them.",
         he="הנוסחאות מחכות בצד, למי שרוצה. אפשר להבין את הפרק כולו גם בלעדיהן.",
         cues=dict(en=["formulas"], he=["הנוסחאות"])),
    dict(id="d5", en="We start with the simplest question: where does space begin at all?",
         he="מתחילים מהשאלה הפשוטה ביותר: איפה בכלל מתחיל החלל?",
         cues=dict(en=["where"], he=["איפה"]), hold=1.6),
    dict(id="END", dur=0.8),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}   # words in a recorded take that the video does not use (rows marked x... in TAKES); none yet

TAKES = {
    "en": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"]},
    "he": {"A": ["s1", "a1", "a2", "a3", "a4", "a5"],
           "B": ["b1", "b2", "b3", "b4"],
           "C": ["c1", "c2", "c3", "c4", "c5", "c6"],
           "D": ["d1", "d2", "d3", "d4", "d5"]},
}

# How the speech-to-text check writes a few spoken words (numbers in digits, an acronym in Latin letters, a spelling
# variant): the words it heard -> the script words they stand for. Empty until the takes are recorded and checked.
STT_SAME = {"en": [], "he": []}

VOICE = {"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)",
         "he": "TBD (recorded later)"}

# NIQQUD: the voice reads unvocalized Hebrew and guesses, and the speech-to-text check cannot hear a homograph. Every word
# below is sent with niqqud in say (never in he): (row id, the word exactly as in say, why, the intended reading).
MARKED = [
    ("d2", "לְמָה", "read right", "le-ma (to what), not lama"),
    ("c6", "עוֹשָׂה", "read right", "osa (feminine)"),
    ("c4", "נָע", "read right", "na (moves)"),
    ("a5", "מְכַבִּים", "read right", "mekhabim (switch off), not makabim"),
    ("a3", "הַמּוּצָל", "read right", "ha-mutsal (the shaded side)"),
    ("a3", "הַמּוּאָר", "read right", "ha-mu'ar (the lit side)"),
    ("a2", "נְקָבִים", "read right", "nekavim (small holes)"),
    ("s1", "נִרְאֶה", "homograph: nir'e (looks, is seen; we will see) vs nir'a", "nir'e"),
    ("a1", "רֵיק", "homograph: rek (empty) vs rik (a vacuum)", "rek"),
    ("a4", "שׁוּגְּרוּ", "passive form: shugru (were launched); the bare word can be read shigru (they launched)", "shugru"),
    ("a5", "אַחַר", "homograph: achar (after), in 'time after time', vs acher (other)", "achar"),
    ("a5", "מַעֲבָר", "homograph: ma'avar (a pass, a passage) vs me'ever (beyond)", "ma'avar"),
    ("b1", "הָרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ha-rik"),
    ("b1", "רֵיק", "homograph: rek (empty) vs rik (a vacuum)", "rek"),
    ("b1", "מַסְנֵן", "homograph: masnen (a filter, noun) vs mesanen (filters, verb)", "masnen"),
    ("b2", "גַּרְגְּרִים", "garger (a grain): the bare letters can be read gargar or girger", "gargerim"),
    ("b2", "מִקָּלִיעַ", "homograph: kali'a (a bullet) vs kli'a (weaving; a shot at a basket)", "mi-kali'a"),
    ("b4", "קוֹרֶה", "homograph: kore (happens) vs kora (a beam)", "kore"),
    ("c1", "נַעֲלֶה", "homograph: na'ale (we will go up) vs na'ala (lofty)", "na'ale"),
    ("c1", "אֶל", "homograph: el (to) vs al (do not)", "el"),
    ("c1", "גּוֹבַהּ", "homograph: gova (altitude) vs gove (collects, collector)", "gova"),
    ("c1", "נְגַלֶּה", "homograph: negale (we will find out) vs nigla (was revealed)", "negale"),
    ("c1", "בָּרִיק", "homograph: rik (a vacuum, noun) vs rek (empty)", "ba-rik"),
    ("c2", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("c3", "אַחֵר", "homograph: acher (other) vs achar (after)", "acher"),
    ("c4", "שָׁם", "homograph: sham (there) vs shem (a name)", "sham"),
    ("d2", "שֶׁקּוֹרֶה", "homograph: kore (happens) vs kora (a beam)", "she-kore"),
    ("d3", "לִיאוֹ", "LEO said as a word, as in the field", "li-o"),
    ("d3", "מִיאוֹ", "MEO said as a word", "mi-o"),
    ("d3", "וְגִ׳יאוֹ", "GEO said as a word", "ve-ji-o"),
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

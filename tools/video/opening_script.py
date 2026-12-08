"""Apollo opening video, version 2 (2026-12-08): the narration, one row per change on screen, in English and Hebrew.

Single source of truth for build_timeline.py and for the script document (courses/apollo/videos/opening.script.md).
Each row: id, English narration, Hebrew narration (also the Hebrew caption in both versions), and optional fields:
  say    Hebrew text sent to the voice when it differs from the caption (numbers in words, so that they agree in gender)
  dur    fixed duration of a row without narration
  hold   seconds of silence added after the row's voice, to let a picture land
  cues   word indices (per language) where the picture changes inside the row; the timeline turns them into seconds
TAKES lists, per language, which rows each narration take holds, in spoken order. Rows marked x... are words in an old take
that the new video does not use (they are cut out). English rows 1-8, 10-14, 16, 18-22, 24-51 and e2 reuse the takes
recorded on 2026-12-08 for version 1, word for word.
"""

ROWS = [
    # ---- M · The course
    dict(id="M0", dur=1.4),
    dict(id="m1", en="Welcome to Apollo.", he="ברוכים הבאים לאפולו."),
    dict(id="m2", en="This is our branch course: an introduction to space engineering.", he="זה קורס הענף שלנו: מבוא להנדסת חלל."),
    dict(id="m3", en="It was built for new soldiers, starting from zero.", he="הוא מיועד לחיילים חדשים, שמתחילים מאפס."),
    dict(id="m4", en="No physics degree. No space background. Just curiosity.", he="לא צריך תואר בפיזיקה, ולא רקע בחלל. רק סקרנות.",
         cues=dict(en=[0, 3, 6], he=[0, 4, 7])),
    dict(id="m5", en="For the coming weeks, a closed base is our home.", he="בשבועות הקרובים, בסיס סגור הוא הבית שלנו."),
    dict(id="m6", en="Days of fascinating lectures, and activities that turn a group into a team.",
         he="ימים של הרצאות מרתקות, ופעילויות שהופכות קבוצה לצוות.", cues=dict(en=[0, 4], he=[0, 4])),
    dict(id="m7", en="And yes, the food here really is excellent.", he="ואגב, האוכל כאן באמת מעולה.", hold=0.5),
    dict(id="m8", en="The course has three goals: to learn about space, to become a team, and to enjoy the ride.",
         he="לקורס יש שלוש מטרות: ללמוד על חלל, להפוך לצוות, וליהנות מהדרך.", cues=dict(en=[5, 9, 13], he=[4, 7, 9]), hold=0.6),
    # ---- P · Two parts, and the course's digital system (a system of its own for Apollo, not a campus)
    dict(id="P0", dur=0.8),
    dict(id="p1", en="Apollo has two parts.", he="לאפולו יש שני חלקים."),
    dict(id="p2", en="A classified part, taught only in the classroom.", he="חלק מסווג, שנלמד רק בכיתה."),
    dict(id="p3", en="And an unclassified part: the engineering foundations of space.", he="וחלק לא מסווג: היסודות ההנדסיים של החלל."),
    dict(id="p4", en="For this part, we built a digital system, made just for this course.",
         he="בשביל החלק הזה בנינו מערכת דיגיטלית, במיוחד לקורס הזה."),
    dict(id="p5", en="It doesn't replace the classroom. It orbits around it.", he="היא לא מחליפה את הכיתה. היא מקיפה אותה, כמו לוויין.",
         cues=dict(en=[0, 5], he=[0, 5])),
    dict(id="p6", en="It helps you close gaps, sharpen your understanding, and study at your own pace.",
         he="היא עוזרת להשלים פערים, לחדד את ההבנה וללמוד בקצב שלכם.", cues=dict(en=[3, 5, 8], he=[2, 4, 7]), hold=0.4),
    # ---- S1 · Three questions (rows 1-8 as in version 1)
    dict(id="Q0", en="So, what will we learn?", he="אז מה לומדים?"),
    dict(id="1", en="Look up just after sunset.", he="הרימו את הראש קצת אחרי השקיעה."),
    dict(id="2", en="Sometimes a bright point glides across the sky.", he="לפעמים נקודת אור בהירה חוצה את השמיים."),
    dict(id="3", en="It is a space station, as big as a football field.", he="זאת תחנת חלל, בגודל של מגרש כדורגל.",
         say="זו תחנת חלל, בגודל של מגרש כדורגל."),   # the voice read "זו" as "זאת" (real transcript); the caption follows the voice
    dict(id="4", en="It flies four hundred kilometers above the ground.", he="היא טסה בגובה 400 קילומטר מעל הקרקע.",
         say="היא טסה בגובה ארבע מאות קילומטר מעל הקרקע."),
    dict(id="5", en="No engine is holding it up.", he="שום מנוע לא מחזיק אותה למעלה."),
    dict(id="6", en="So how does it stay up?", he="אז איך היא נשארת שם?"),
    dict(id="7", en="What can it see from there?", he="מה אפשר לראות משם?"),
    dict(id="8", en="And how does what it sees get back to us?", he="ואיך מה שהיא רואה מגיע אלינו למטה?"),
    dict(id="T1", dur=0.6),
    dict(id="9", en="These three questions are the heart of the course.", he="שלוש השאלות האלה הן הלב של הקורס.", hold=0.3),
    # ---- S2 · Satellites around you
    dict(id="T2", dur=1.0),
    dict(id="10", en="The station circles the whole planet every ninety minutes.", he="התחנה מקיפה את כל כדור הארץ בכל 90 דקות.",
         say="התחנה מקיפה את כל כדור הארץ בכל תשעים דקות."),
    dict(id="11", en="And it is not alone up there.", he="והיא לא לבד שם למעלה."),
    dict(id="12", en="More than fifteen thousand working satellites circle the Earth right now.",
         he="יותר מ-15,000 לוויינים פעילים מקיפים עכשיו את כדור הארץ.", say="יותר מחמישה עשר אלף לוויינים פעילים מקיפים עכשיו את כדור הארץ."),
    dict(id="13", en="You have probably used several of them today.", he="כנראה השתמשתם היום בכמה מהם."),
    dict(id="14", en="The blue dot on your map comes from navigation satellites.", he="הנקודה הכחולה במפה שלכם מגיעה מלווייני ניווט."),
    dict(id="16", en="Tomorrow's weather forecast depends on satellites that never stop watching the clouds.",
         he="תחזית מזג האוויר של מחר נשענת על לוויינים שצופים בעננים בלי הפסקה."),
    dict(id="18", en="And far from any cable, ships and planes stay connected through space.",
         he="ורחוק מכל כבל, אוניות ומטוסים נשארים מחוברים דרך החלל."),
    dict(id="19", en="Behind every one of these satellites, people are at work.", he="מאחורי כל לוויין כזה עובדים אנשים."),
    dict(id="20", en="Someone chose its orbit.", he="מישהו בחר לו מסלול."),
    dict(id="21", en="Someone decides where its camera points.", he="מישהו מחליט לאן המצלמה שלו תביט."),
    dict(id="22", en="Someone waits for its signal on the ground.", he="מישהו מחכה לאות שלו על הקרקע."),
    dict(id="23", en="In this course, you begin to learn what they know.", he="בקורס הזה תתחילו ללמוד את מה שהם יודעים."),
    # ---- S3 · Two questions to think about
    dict(id="T3", dur=1.0),
    dict(id="24", en="None of this is obvious.", he="שום דבר מזה לא מובן מאליו."),
    dict(id="25", en="In low orbit, everything moves at about twenty-eight thousand kilometers an hour.",
         he="במסלול נמוך הכול נע במהירות של בערך 28,000 קילומטר בשעה.", say="במסלול נמוך הכול נע במהירות של בערך עשרים ושמונה אלף קילומטר בשעה."),
    dict(id="26", en="Yet cameras take sharp pictures, and ground antennas keep track.", he="ובכל זאת המצלמות מצלמות חד, והאנטנות בקרקע עוקבות."),
    dict(id="27", en="Try two questions before we start.", he="לפני שמתחילים, נסו לענות על שתי שאלות."),
    dict(id="28", en="One. At the station's height, how strong is Earth's gravity?", he="אחת. בגובה של התחנה, כמה חזקה הכבידה של כדור הארץ?"),
    dict(id="29", en="Zero, half, or almost like on the ground?", he="אפס, חצי, או כמעט כמו על הקרקע?"),
    dict(id="B1", dur=4.0, cap="עצרו וחשבו."),
    dict(id="30", en="Two. It is night, and clouds cover the ground.", he="שתיים. לילה, ועננים מכסים את הקרקע."),
    dict(id="31", en="Can a satellite still take a picture?", he="האם לוויין עדיין יכול לצלם?"),
    dict(id="B2", dur=4.0, cap="עצרו וחשבו."),
    dict(id="32", en="Keep your answers. You will test them yourself.", he="שמרו את התשובות. אתם תבדקו אותן בעצמכם."),
    # ---- S4 · The road ahead
    dict(id="T4", dur=1.0),
    dict(id="33", en="Here is the road ahead: thirteen chapters, four parts.", he="זו הדרך שלפנינו: 13 פרקים, בארבעה חלקים.",
         say="זו הדרך שלפנינו: שלושה עשר פרקים, בארבעה חלקים."),
    dict(id="34", en="Part one: the orbit.", he="חלק ראשון: המסלול."),
    dict(id="35", en="Why doesn't a satellite fall?", he="למה לוויין לא נופל?"),
    dict(id="36", en="Where will it be in an hour, and when will it pass over you?", he="איפה הוא יהיה בעוד שעה, ומתי הוא יעבור מעליכם?"),
    dict(id="37", en="Which orbit fits which mission, and why do orbits drift?", he="איזה מסלול מתאים לאיזו משימה, ולמה מסלול לא נשאר במקומו?"),
    dict(id="38", en="Part two: the satellite in its surroundings.", he="חלק שני: הלוויין בסביבתו."),
    dict(id="39", en="How does it know the time, and where it is pointing?", he="איך הוא יודע מה השעה, ולאן הוא מסתכל?"),
    dict(id="40", en="And what is waiting for it up there?", he="ומה מחכה לו שם למעלה?"),
    dict(id="41", en="Part three: what a satellite can sense.", he="חלק שלישי: מה הלוויין מסוגל לחוש."),
    dict(id="42", en="How do you photograph a car from five hundred kilometers?", he="איך מצלמים מכונית מגובה 500 קילומטר?",
         say="איך מצלמים מכונית מגובה חמש מאות קילומטר?"),
    dict(id="43", en="How do you see at night, through clouds?", he="איך רואים בלילה, ודרך עננים?"),
    dict(id="44", en="And how does a satellite tell you where you are?", he="ואיך לוויין אומר לכם איפה אתם?"),
    dict(id="45", en="Part four: back to the ground.", he="חלק רביעי: בחזרה אל הקרקע."),
    dict(id="46", en="How does a picture become numbers?", he="איך תמונה הופכת למספרים?"),
    dict(id="47", en="And what happens between a request and the image on a screen?", he="ומה קורה בין הבקשה לצילום, לבין התמונה על המסך?"),
    dict(id="48", en="Every chapter answers one question, and builds on the one before.", he="כל פרק עונה על שאלה אחת, וממשיך מהפרק שלפניו."),
    # ---- S5 · Follow one image
    dict(id="T5", dur=1.0),
    dict(id="49", en="By the end, you will follow one image all the way.", he="בסוף הקורס תדעו לעקוב אחרי תמונה אחת לאורך כל הדרך."),
    dict(id="50", en="From the orbit, through the satellite and its sensors, down to the ground.", he="מהמסלול, דרך הלוויין והחיישנים שלו, ועד הקרקע."),
    dict(id="51", en="And you will be able to explain every step.", he="ותדעו להסביר כל שלב בדרך."),
    # ---- F · The digital system, feature by feature
    dict(id="F0", dur=0.8),
    dict(id="f1", en="And all along the way, our digital system is with you.", he="ולאורך כל הדרך, המערכת הדיגיטלית שלנו איתכם."),
    dict(id="f2", en="Every chapter is written to be read: clear, lively, and full of examples.",
         he="כל פרק כתוב כך שבאמת נעים לקרוא אותו: ברור, חי ומלא דוגמאות."),
    dict(id="f3", en="Simulations let you see it happen: raise the orbit, and watch the satellite slow down.",
         he="סימולציות מראות לכם את זה קורה: מגביהים את המסלול, ורואים את הלוויין מאט.", cues=dict(en=[6, 9], he=[6, 9]), hold=0.4),
    dict(id="f4", en="Videos along the way explain the hardest ideas.", he="סרטונים לאורך הדרך מסבירים את הרעיונות הקשים."),
    dict(id="f5", en="A glossary stays by your side, from the first term to the last.", he="מילון מושגים מלווה אתכם, מהמושג הראשון ועד האחרון."),
    dict(id="f6", en="And Riki, your personal study assistant, is there whenever you get stuck.",
         he="וריקי, העוזרת האישית שלכם ללמידה, זמינה בכל פעם שנתקעים.", hold=0.6),
    dict(id="f7", en="Every day, a five-minute review brings back what you learned, just before you would forget it.",
         he="בכל יום, חזרה של חמש דקות מרעננת את מה שלמדתם, רגע לפני שהוא נשכח."),
    dict(id="f8", en="The timing is based on memory research, and a daily streak keeps you going.",
         he="התזמון מבוסס על מחקרי זיכרון, ורצף יומי שומר אתכם בכושר.", cues=dict(en=[0, 7], he=[0, 5])),
    dict(id="f9", en="A quiz after every topic, and an exam after every part, show you exactly where you stand.",
         he="בוחן קצר אחרי כל נושא, ומבחן בסוף כל חלק, מראים לכם בדיוק איפה אתם עומדים.", cues=dict(en=[0, 5], he=[0, 5])),
    dict(id="f10", en="And there's more: a course map, progress tracking, and it all works on your phone, too.",
         he="ויש עוד: מפת קורס, מעקב התקדמות, והכול עובד גם בטלפון.", cues=dict(en=[0, 3, 6, 8], he=[0, 2, 4, 6])),
    dict(id="f11", en="Some of it is ready, and some is still being built, together with you.", he="חלק מזה כבר מוכן, וחלק עדיין בבנייה, יחד איתכם."),
    dict(id="f12", en="Everything here has one purpose: to support what happens in class.", he="ולכל זה מטרה אחת: לתמוך במה שקורה בכיתה.", hold=0.8),
    # ---- E · The end card
    dict(id="e2", en="It all starts with one question: why doesn't a satellite fall?", he="הכול מתחיל בשאלה אחת: למה לוויין לא נופל?"),
    dict(id="e3", en="Welcome to Apollo. Let's begin.", he="ברוכים הבאים לאפולו. בואו נתחיל."),
    dict(id="END", dur=2.5),
]

# words of version 1 takes that are not used any more (needed to count words inside those takes)
OLD = {
    "x9": "This is Apollo: a course about satellites and space.",
    "x15": "They fly about twenty thousand kilometers above you.",
    "x17": "Since nineteen seventy-two, one satellite family has kept photographing all of Earth's land.",
    "x23": "This course is about what those people know.",
    "x53": "Let's begin.",
    # first takes of 2026-12-08 v2, recorded before the system stopped being called Space Campus (same day)
    "xp4": {"en": "For this part, we built Space Campus: the course's digital companion.",
            "he": "בשביל החלק הזה בנינו את קמפוס חלל: המערכת הדיגיטלית שמלווה את הקורס."},
    "xp5": {"he": "הוא לא מחליף את הכיתה. הוא מקיף אותה, כמו לוויין."},
    "xp6": {"he": "הוא עוזר להשלים פערים, לחדד את ההבנה וללמוד בקצב שלכם."},
    "xf1": {"en": "And all along the way, Space Campus is with you.", "he": "ולאורך כל הדרך, קמפוס חלל איתכם."},
}

TAKES = {
    "en": {
        "S1": ["1", "2", "3", "4", "5", "6", "7", "8", "x9"],                       # version 1 takes (work dir of 2026-12-08)
        "S2": ["10", "11", "12", "13", "14", "x15", "16", "x17", "18", "19", "20", "21", "22", "x23"],
        "S3": ["24", "25", "26", "27", "28", "29", "30", "31", "32"],
        "S4": [str(i) for i in range(33, 49)],
        "S5": ["49", "50", "51", "e2", "x53"],
        "EM": ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"],                       # new takes
        "EP": ["p1", "p2", "p3", "xp4", "p5", "p6"],
        "EF": ["xf1"] + ["f%d" % i for i in range(2, 13)],
        "EU": ["Q0", "9", "23", "e3"],
        "EX": ["p4", "f1"],
    },
    "he": {
        "HM": ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"],
        "HP": ["p1", "p2", "p3", "xp4", "xp5", "xp6"],
        "HS1": ["Q0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
        "HS2": ["10", "11", "12", "13", "14", "16", "18", "19", "20", "21", "22", "23"],
        "HS3": ["24", "25", "26", "27", "28", "29", "30", "31", "32"],
        "HS4": [str(i) for i in range(33, 49)],
        "HS5": ["49", "50", "51"],
        "HF": ["xf1"] + ["f%d" % i for i in range(2, 13)],
        "HE": ["e2", "e3"],
        "HX": ["p4", "p5", "p6", "f1"],
    },
}

VOICE = {
    "en": "ElevenLabs eleven_v4, voice Magellan, Deep Documentary Narrator (CJlEMfhTiz6ruIfdcWB8)",
    "he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)",
}

BY_ID = {r["id"]: r for r in ROWS}


def spoken(rid, lang):
    """The exact text the voice reads for a row (or an unused old row) in a language."""
    if rid in OLD:
        o = OLD[rid]
        return o if isinstance(o, str) else o[lang]
    r = BY_ID[rid]
    return r[lang] if lang == "en" else r.get("say", r["he"])


def take_text(take, lang):
    return " ".join(spoken(rid, lang) for rid in TAKES[lang][take])


if __name__ == "__main__":
    import sys
    lang = sys.argv[1] if len(sys.argv) > 1 else "he"
    for t in TAKES[lang]:
        txt = take_text(t, lang)
        print(f"== {t} ({len(txt)} chars, {len(txt.split())} words)\n{txt}\n")

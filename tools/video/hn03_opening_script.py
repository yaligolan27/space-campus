"""Space engineering course, chapter 3 "מקורות חשמל של לוויינים": the chapter opening video, second version (2026-12-23).
Built by METHOD.md: slower, two questions with time to think, every word on screen in Hebrew. An opening makes the viewer
curious and shows the road; the topics teach.

Facts, all from the chapter text (content/opening.html; sources in plan/01-sources.md): Sputnik 1, 4 October 1957, 83.6 kg of
which 51 kg were batteries, silent after three weeks, in orbit three months in all; Vanguard 1, March 1958, 1.5 kg, six small
groups of solar cells (48 in all), the battery transmitter fell silent the same year, the solar one worked until May 1964. Our satellite: 700 km,
7 years, 240 W, 98.6 minutes an orbit (14.6 orbits a day), up to 35 minutes of shadow, about 37,000 shadows.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "A satellite flies into the shadow of the Earth. Where does its electricity come from |now?",
    "לוויין נכנס לצל של כדור הארץ. מאיפה מגיע החשמל שלו |עכשיו?", hold=1.2)

row(R, "a1", "October, nineteen fifty-seven. |Sputnik One, the first satellite, |beeps over the whole world.",
    "אוקטובר 1957. |ספוטניק 1, הלוויין הראשון, |מצפצף מעל כל העולם.",
    say="אוקטובר אלף תשע מאות חמישים ושבע. |ספוטניק אחת, הלוויין הראשון, |מצפצף מעל כל העולם.", hold=1.1)
row(R, "a2", "It weighs |eighty-four kilograms. |Fifty-one of them are batteries.",
    "הוא שוקל |84 ק״ג. |51 מהם הם סוללות.",
    say="הוא שוקל |שמונים וארבעה קילוגרם. |חמישים ואחד מהם הם סוללות.", hold=0.9)
row(R, "a3", "With so many batteries, how long did it keep |beeping?",
    "עם כל כך הרבה סוללות, כמה זמן הוא המשיך |לצפצף?", hold=0.2)
think(R, "AQ", 6)
row(R, "a4", "Only |three weeks. The batteries were empty, and nothing could fill them again. For two more months it circled the Earth in |silence.",
    "רק |שלושה שבועות. הסוללות התרוקנו, ולא היה מה שימלא אותן שוב. עוד חודשיים הוא הקיף את כדור הארץ |בשתיקה.", hold=1.8)

row(R, "b1", "Five months after Sputnik came |Vanguard One. It is the size of a |grapefruit, and it carries two transmitters.",
    "חמישה חודשים אחריו מגיע |Vanguard 1, בגודל |אשכולית. יש בו שני משדרים.",
    say="חמישה חודשים אחריו מגיע |ואנגארד אחת, בגודל |אשכולית. יש בו שני משדרים.", hold=0.9)
row(R, "b2", "One runs on a |battery, and falls silent the same year. The other runs on |six small groups of solar cells.",
    "אחד עובד על |סוללה, ונדם עוד באותה שנה. השני עובד על |שש קבוצות קטנות של תאים סולריים.", hold=1.0)
row(R, "b3", "That one kept transmitting for more than |six years.",
    "הוא המשיך לשדר יותר |משש שנים.", hold=1.6)
row(R, "b4", "A battery |runs out. The Sun |keeps giving.", "סוללה |נגמרת. השמש |ממשיכה לתת.", hold=2.2)

row(R, "c1", "But the Sun is not always there. This is |our satellite, the one we design in this course.",
    "אבל השמש לא תמיד שם. זה |הלוויין שלנו, זה שמתכננים בקורס הזה.", hold=0.9)
row(R, "c2", "One orbit takes |ninety-nine minutes. Up to |thirty-five of them are dark.",
    "הקפה אחת נמשכת |99 דקות. עד |35 מהן בחושך.",
    say="הקפה אחת נמשכת |תשעים ותשע דקות. עד |שלושים וחמש מהן בחושך.", hold=1.1)
row(R, "c3", "The mission lasts seven years. How many times will the satellite fly into the |dark? Try to estimate.",
    "המשימה נמשכת שבע שנים. כמה פעמים הלוויין ייכנס |לחושך? נסו להעריך.", hold=0.2)
think(R, "CQ", 8)
row(R, "c4", "Almost |fifteen times a day. In seven years, that makes about |thirty-seven thousand nights.",
    "כמעט |15 פעמים ביום. בשבע שנים אלה בערך |37,000 לילות.",
    say="כמעט |חמש עשרה פעמים ביום. בשבע שנים אלה בערך |שלושים ושבעה אלף לילות.", hold=1.8)
row(R, "c5", "So it is not enough to have electricity. It has to |keep coming.",
    "אז לא מספיק שיש חשמל. הוא צריך |להגיע כל הזמן.", hold=2.2)

row(R, "d1", "Six questions will take us there. |How much power does the satellite need?",
    "שש שאלות יובילו אותנו לשם. |כמה חשמל הלוויין צריך?", hold=0.8)
row(R, "d2", "How does a |solar cell turn light into electricity?",
    "איך |תא סולרי הופך אור לחשמל?", hold=0.8)
row(R, "d3", "How big should the |panels be, so that they are enough on the last day too?",
    "באיזה גודל צריכים להיות |הלוחות, כדי שיספיקו גם ביום האחרון?", hold=0.8)
row(R, "d4", "Which |battery survives all those nights?",
    "איזו |סוללה שורדת את כל הלילות האלה?", hold=0.8)
row(R, "d5", "What do we do where there is |no Sun at all?",
    "מה עושים במקום |שאין בו שמש בכלל?", hold=0.8)
row(R, "d6", "And how do we connect everything, so that |one failure does not end the mission?",
    "ואיך מחברים הכול, כך |שתקלה אחת לא תסיים את המשימה?", hold=1.6)

row(R, "e1", "By the end of the chapter, you will |size the panels and the battery of a satellite yourselves, and |choose a power source for any mission.",
    "בסוף הפרק |תחשבו בעצמכם לוחות וסוללה ללוויין, |ותבחרו מקור חשמל לכל משימה.", hold=1.6)
row(R, "e2", "Three things from chapter one will help you: the |period, the |geostationary orbit, and the |inverse square law. Not sure about one of them? Take a quick look back.",
    "שלושה דברים מפרק 1 יעזרו לכם: |זמן המחזור, |המסלול הגאוסטציונרי, |וחוק הריבוע ההפוך. לא בטוחים באחד מהם? כדאי להציץ בו שוב.",
    say="שלושה דברים מפרק אחד יעזרו לכם: |זמן המחזור, |המסלול הגאוסטציונרי, |וחוק הריבוע ההפוך. לא בטוחים באחד מהם? כדאי להציץ בו שוב.", hold=1.4)
row(R, "e3", "Now, let's turn on the |light.", "ועכשיו, בואו נדליק את |האור.", hold=2.0)
globals().update(finish(R, screen="he", rate="-12%"))

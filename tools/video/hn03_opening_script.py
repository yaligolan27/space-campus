"""Space engineering course, chapter 3 "מקורות חשמל של לוויינים": the chapter opening video (2026-12-23), English narration
with Hebrew captions; the Hebrew narration follows (free credits from 2027-01-18).

Facts, all from the chapter text (content/opening.html; sources in plan/01-sources.md): Sputnik 1, 4 October 1957, 83.6 kg of
which 51 kg were batteries, silent after three weeks, in orbit three months in all; Vanguard 1, March 1958, 1.5 kg, six small
solar cells, the battery transmitter fell silent the same year, the solar one worked until May 1964. Our satellite: 700 km,
7 years, 240 W, 98.6 minutes an orbit, up to 35 minutes of shadow, about 37,000 shadows. Four old 60 W bulbs are 240 W.
"""
from script_base import row, pause, finish
R = []
pause(R, "S0", 1.0)
row(R, "s1", "Chapter three: electrical power. Where does a satellite get its electricity, and what happens when it enters the |shadow?",
    "פרק 3: מקורות חשמל. מאיפה לוויין מקבל חשמל, ומה קורה כשהוא נכנס |לצל?", hold=0.4)
row(R, "a1", "October, nineteen fifty-seven. |Sputnik One, the first satellite, |beeps over the whole world.",
    "אוקטובר 1957. |ספוטניק 1, הלוויין הראשון, |מצפצף מעל כל העולם.")
row(R, "a2", "It weighs |eighty-four kilograms. |Fifty-one of them are batteries.",
    "הוא שוקל |84 ק״ג. |51 מהם הם סוללות.", hold=0.3)
row(R, "a3", "After |three weeks the batteries are empty, and Sputnik falls |silent. It circles the Earth for two more months, without a word.",
    "אחרי |שלושה שבועות הסוללות ריקות, וספוטניק |נדם. עוד חודשיים הוא מקיף את כדור הארץ בשתיקה.", hold=0.4)
row(R, "b1", "Five months later comes |Vanguard One, the size of a |grapefruit. It carries two radio transmitters.",
    "חמישה חודשים אחריו מגיע |Vanguard 1, בגודל |אשכולית. יש בו שני משדרים.")
row(R, "b2", "One runs on a |battery, and dies the same year. The other runs on |six small solar cells.",
    "אחד עובד על |סוללה, ונדם עוד באותה שנה. השני עובד על |שישה תאים סולריים קטנים.")
row(R, "b3", "That one keeps transmitting until |nineteen sixty-four. More than |six years.",
    "הוא ממשיך לשדר עד |1964. יותר |משש שנים.", hold=0.5)
row(R, "c1", "So it is not enough to have electricity. It has to keep coming: in the |shadow, in the |seventh year, and when something |breaks.",
    "אז לא מספיק שיש חשמל. הוא צריך להגיע כל הזמן: |בצל, |בשנה השביעית, וגם כשמשהו |נשבר.")
row(R, "c2", "In this course we design |one satellite. It flies at |seven hundred kilometers, and photographs |farm fields for seven years.",
    "בקורס הזה מתכננים |לוויין אחד. הוא טס בגובה |700 ק״מ, ומצלם |שדות חקלאיים במשך שבע שנים.")
row(R, "d1", "It needs |two hundred and forty watts. Like |four old light bulbs.",
    "הוא צריך |240 ואט. כמו |ארבע נורות ישנות.")
row(R, "d2", "But in every orbit of |ninety-nine minutes, it spends up to |thirty-five in the shadow of the Earth.",
    "אבל בכל הקפה של |99 דקות הוא נמצא עד |35 דקות בצל של כדור הארץ.")
row(R, "d3", "In seven years, that makes |thirty-seven thousand nights.",
    "בשבע שנים אלה |37,000 לילות.", hold=0.6)
row(R, "e1", "Six topics take us there. First, |how much power the satellite needs, and when there is Sun.",
    "שישה נושאים בדרך. קודם, |כמה חשמל הלוויין צריך, ומתי יש שמש.")
row(R, "e2", "Then the |solar cell, and why it uses only about a third of the light.",
    "אחר כך |התא הסולרי, ולמה הוא מנצל רק כשליש מהאור.")
row(R, "e3", "The |panels: how many square meters are enough on the last day of the mission.",
    "|הלוחות: כמה מטרים רבועים יספיקו גם ביום האחרון של המשימה.")
row(R, "e4", "The |battery that survives all those nights.",
    "|הסוללה שתשרוד את כל הלילות האלה.")
row(R, "e5", "What to do with |no Sun at all: fuel cells, and nuclear heat.",
    "מה עושים |בלי שמש בכלל: תאי דלק וחום גרעיני.")
row(R, "e6", "And one |system, that a single failure cannot bring down.",
    "ולבסוף |מערכת אחת, שתקלה אחת לא תפיל אותה.", hold=0.3)
row(R, "f1", "By the end, you will |size the panels and the battery of a satellite yourselves, and |choose a power source for any mission.",
    "בסוף הפרק |תחשבו בעצמכם לוחות וסוללה ללוויין, |ותבחרו מקור חשמל לכל משימה.")
row(R, "f2", "From chapter one, remember the |period, the |geostationary orbit, and the |inverse square law. Everything else starts from zero.",
    "מפרק 1 כדאי לזכור את |זמן המחזור, |המסלול הגאוסטציונרי |וחוק הריבוע ההפוך. כל השאר מתחיל מאפס.")
row(R, "f3", "Let's turn on the |light.", "בואו נדליק את |האור.", hold=1.6)
globals().update(finish(R))

"""Space engineering course, chapter 2 "הנעה רקטית", topic 6 "מקורות אנרגיה להנעה: איזה מנוע לאיזו משימה": the topic
summary video (2026-12-21). Hebrew only.

It opens the topic page and sums up the whole topic, so a learner who already knows the material can watch it and go straight
to the quiz (user rule, 2026-12-21: at most 5 minutes, paced so viewers can follow).

Single source of truth for build_timeline.py (run it with --video hn02_t6; paths in videos.json). Row format as in
hn02_opening_script.py: `he` is the caption; `say`, where the voice needs it (numbers as words, niqqud on homographs).
"הכבידה" with a prefix is not said (the voice read "לַכְּבִידָה" as "lachvida", topic 4). Proper names are spelled the way the
voice reads them right (topic 5: "קָנָוֶורָל" came out "kanovrol", "קָנָבֶרָל" came out right).

Facts, all from the topic text and its sims (content/topic-06.html, sims/topic-06.js; sources in plan/01-sources.md):
  - Every engine answers two questions: where the energy that speeds up the exhaust comes from, and what is thrown back.
    In a chemical rocket both are the propellant, so the exhaust speed is limited by the chemical energy per kilogram:
    hydrogen and oxygen are close to the best, the ceiling is about 465 s of specific impulse. Separating the two: electric
    (solar panels, the gas is only reaction mass), nuclear (a reactor), solar sail (light, nothing thrown).
  - The map: chemical engines up to millions of newtons, Isp at most 465 s; electric engines save 5 to 10 times but push
    with a fraction of a newton (at a given power, more thrust only with lower Isp); nuclear-thermal alone in the middle.
  - Solid motor: fuel and oxidizer premixed in a grain cast in the case, a bore along it; no pumps, ready for years; cannot
    be shut down, thrust hardly changes in flight. Thrust is designed by the bore shape (burning area): round bore grows,
    thrust rises; a star keeps it nearly constant. The Shuttle boosters: an 11-point star at the top, thrust fell by about a
    third some 50 s after liftoff, just before max Q. Liquid: separate tanks, turbopumps push into the chamber; throttle,
    shut down, restart; higher Isp; the price is complexity (thousands of parts, cryogenic propellants). Hybrid: solid fuel
    and a liquid or gas oxidizer; shut the oxidizer and it stops (SpaceShipOne, 2004).
  - Satellites: propellant kept 15 years, thousands of firings, small precise pulses. Monopropellant hydrazine on a catalyst,
    no ignition, 220-235 s, simple and reliable, toxic (green propellants flown since 2010). Storable bipropellant,
    hypergolic (ignites on contact), 300-325 s, a few-hundred-newton engine takes a comsat from transfer orbit to GEO. Cold
    gas (nitrogen), 50-75 s, tiny precise pushes. Engineering view: in space the propellant floats in the tank; a flexible
    diaphragm with pressurant gas, or vanes and screens that pull the liquid to the outlet by surface tension.
  - Electric: heating (resistojet, arcjet) meets the same heat ceiling; instead ionize the gas and accelerate the ions in an
    electric field: between grids (ion engine) or with a magnetic field trapping electrons (Hall). Exhaust 15-40 km/s, Isp
    1,500-4,000 s. Power limits: jet power = half thrust x exhaust speed; a 1.35 kW Hall thruster gives ~0.08 N, about the
    weight of 8 grams. A 2 t satellite with 10 kW reaches GEO from the same low orbit with ~450 kg of propellant instead of
    more than 1,400, after ~5 months instead of 5 hours (half the power, twice the time; the spiral needs more delta-v than a
    Hohmann transfer). 2015: the first two all-electric comsats, ~half a year to GEO, so light both flew on one launcher.
  - Nuclear-thermal: a reactor heats hydrogen, 850-1,000 s with launcher-class thrust; US ground tests 1955-1973, never flown.
    Solar sail: no propellant; ~9 micronewtons per square metre at Earth's distance (100 m2 < 1 mN), never ends; IKAROS 2010,
    LightSail 2 2019.
  - Choosing: delta-v, thrust and time, power, restarts, storage, cost, safety, heritage. Low observation satellite: almost
    any engine, tens of kg difference; comsat: tonnes, electric costs months; Moon landing: electric thrust is tens of
    thousands of times smaller than the lander's weight; asteroid-belt probe: no chemical engine can carry the propellant.
    Many spacecraft carry two systems (storable engine for the fast transfer + Hall thrusters for 15 years of upkeep; an
    electric engine for raising and keeping the orbit + small hydrazine thrusters for pointing).
"""

ROWS = [
    # ---- S · title
    dict(id="S0", dur=1.0),
    dict(id="s1", he="נושא 6: מקורות אנרגיה להנעה, איזה מנוע לאיזו משימה.",
         say="נושא שש: מקורות אנרגיה להנעה. איזה מנוע לאיזו משימה.", cues=dict(he=["מקורות", "איזה"]), hold=0.4),
    dict(id="s2", he="יש מנועים שחוסכים פי 10 בדלק. אז למה לא כולם משתמשים בהם? כי כל מנוע הוא פשרה.",
         say="יש מנועים שחוסכים פי עשרה בדלק. אז למה לא כולם משתמשים בהם? כי כל מנוע הוא פְּשָׁרָה.",
         cues=dict(he=["יש", "אז", "כי"]), hold=0.6),
    # ---- A · the chemical ceiling, and the map
    dict(id="T1", dur=0.4),
    dict(id="a1", he="כל מנוע עונה על שתי שאלות: מאיפה האנרגיה שמאיצה את הפליטה, ומה החומר שנזרק לאחור. ברקטה כימית התשובה לשתיהן היא הדלק.",
         say="כל מנוע עונה על שתי שאלות: מאיפה האנרגיה שמאיצה את הפליטה, ומה החומר שנזרק לאחור. בְּרָקֶטָה כימית, התשובה לשתיהן היא הדלק.",
         cues=dict(he=["כל", "מאיפה", "ומה", "כימית"]), hold=0.4),
    dict(id="a2", he="לכן מהירות הפליטה מוגבלת באנרגיה שהכימיה נותנת לכל קילוגרם. גם מימן וחמצן, הצירוף המעשי הטוב ביותר, נעצרים בסביבות 465 שניות של דחף סגולי.",
         say="לכן מהירות הפליטה מוגבלת באנרגיה שהכימיה נותנת לכל קילוגרם. גם מימן וְחַמְצָן, הצירוף המעשי הטוב ביותר, נעצרים בסביבות ארבע מאות שישים וחמש שניות של דַּחַף סְגוּלִי.",
         cues=dict(he=["לכן", "גם", "נעצרים"]), hold=0.4),
    dict(id="a3", he="כדי לעבור את התקרה מפרידים בין השניים: מנוע חשמלי לוקח אנרגיה מלוחות השמש, מנוע גרעיני מכור, ומפרש שמש מהאור.",
         say="כדי לעבור את התקרה מפרידים בין השניים: מנוע חשמלי לוקח אנרגיה מלוחות השמש, מנוע גַּרְעִינִי מִכּוּר, וּמִפְרַשׂ שֶׁמֶשׁ מֵהָאוֹר.",
         cues=dict(he=["כדי", "חשמלי", "מנוע", "ומפרש"]), hold=0.4),
    dict(id="a4", he="על המפה רואים את הפשרה: מנועים כימיים נותנים עד מיליוני ניוטונים, ומנועים חשמליים חוסכים פי 5 עד 10, אבל דוחפים בשבריר של ניוטון.",
         say="על המפה רואים את הַפְּשָׁרָה: מנועים כימיים נותנים עד מיליוני נְיוּטוֹנִים, ומנועים חשמליים חוסכים פי חמישה עד עשרה, אבל דוחפים בִּשְׁבָרִיר של נְיוּטוֹן.",
         cues=dict(he=["על", "כימיים", "חשמליים", "אבל"]), hold=0.6),
    # ---- B · launcher engines: solid and liquid
    dict(id="T2", dur=0.4),
    dict(id="b1", he="בתוך הכימיה יש שתי דרכים. במנוע מוצק הדלק והמחמצן מעורבבים מראש בגוש, ובמרכזו חור לכל האורך. אין משאבות, והוא מוכן לשנים. אבל אחרי שנדלק, אי אפשר לכבות אותו.",
         say="בתוך הכימיה יש שתי דרכים. במנוע מוּצָק הדלק וְהַמְּחַמְצֵן מעורבבים מראש בְּגוּשׁ, ובמרכזו חור לכל האורך. אין מַשְׁאֵבוֹת, והוא מוכן לשנים. אבל אחרי שנדלק, אי אפשר לכבות אותו.",
         cues=dict(he=["בתוך", "במנוע", "ובמרכזו", "אין", "אבל"]), hold=0.4),
    dict(id="b2", he="את הדחף מתכננים מראש, בצורת החור: חור עגול מתרחב, והדחף עולה. כוכב שומר על דחף כמעט קבוע. במאיצים של מעבורת החלל הדחף ירד בערך בשליש, לקראת הלחץ הדינמי המרבי.",
         say="את הַדַּחַף מתכננים מראש, בצורת החור: חור עגול מתרחב, וְהַדַּחַף עולה. כוכב שומר על דַּחַף כמעט קבוע. במאיצים של מעבורת החלל, הַדַּחַף ירד בערך בִּשְׁלִישׁ, לקראת הַלַּחַץ הַדִּינָמִי הַמְּרַבִּי.",
         cues=dict(he=["את", "חור", "כוכב", "במאיצים"]), hold=0.4),
    dict(id="b3", he="במנוע נוזלי הדלק והמחמצן במכלים נפרדים, ומשאבות דוחסות אותם לתא השריפה. אפשר לווסת, לכבות ולהדליק שוב, והדחף הסגולי גבוה יותר. המחיר הוא מורכבות.",
         say="במנוע נוזלי הדלק וְהַמְּחַמְצֵן בִּמְכָלִים נפרדים, וּמַשְׁאֵבוֹת דוחסות אותם לְתָא הַשְּׂרֵיפָה. אפשר לְוַסֵּת, לכבות ולהדליק שוב, וְהַדַּחַף הַסְּגוּלִי גבוה יותר. המחיר הוא מורכבות.",
         cues=dict(he=["במנוע", "ומשאבות", "אפשר", "המחיר"]), hold=0.5),
    # ---- C · satellite propulsion
    dict(id="T3", dur=0.4),
    dict(id="c1", he="מנוע של לוויין עובד אחרת: הדלק נשמר שנים בחלל, והמנוע נדלק אלפי פעמים, בפעימות קטנות.",
         say="מנוע של לוויין עובד אחרת: הדלק נשמר שנים בחלל, והמנוע נדלק אלפי פעמים, בִּפְעִימוֹת קטנות.",
         cues=dict(he=["מנוע", "הדלק", "והמנוע"]), hold=0.3),
    dict(id="c2", he="הנעה חד-רכיבית: הידרזין שזורם על זרז ומתפרק לגזים חמים, בלי הצתה. 220 עד 235 שניות, פשוט ואמין, אבל רעיל.",
         say="הנעה חַד רְכִיבִית: הִידְרָזִין שזורם על זָרָז ומתפרק לגזים חמים, בלי הַצָּתָה. מאתיים עשרים עד מאתיים שלושים וחמש שניות, פשוט ואמין, אבל רעיל.",
         cues=dict(he=["הנעה", "מאתיים", "אבל"]), hold=0.3),
    dict(id="c3", he="דלק אגיר: זוג שנדלק מעצמו במגע, כ-300 שניות. בעזרתו לוויין תקשורת עובר למסלול הגאוסטציונרי. וגז קר, חנקן דחוס בלי שריפה, נותן דחיפות זעירות.",
         say="דלק אָגִיר: זוג שנדלק מעצמו בְּמַגָּע, כשלוש מאות שניות. בעזרתו לוויין תקשורת עובר למסלול הַגֵּאוֹסְטַצְיוֹנָרִי. וְגַז קַר, חַנְקָן דָּחוּס בלי שריפה, נותן דחיפות זעירות.",
         cues=dict(he=["דלק", "בעזרתו", "וגז"]), hold=0.4),
    dict(id="c4", he="מבט הנדסי: בחלל הדלק מרחף בתוך המכל. לכן קרום גמיש דוחף אותו אל היציאה, או רשתות מושכות אותו בכוח מתח הפנים.",
         say="מבט הנדסי: בחלל הדלק מְרַחֵף בתוך הַמְּכָל. לכן קְרוּם גָּמִישׁ דוחף אותו אל היציאה, או רְשָׁתוֹת מושכות אותו בכוח מֶתַח הַפָּנִים.",
         cues=dict(he=["מבט", "בחלל", "לכן", "או"]), hold=0.5),
    # ---- D · electric propulsion
    dict(id="T4", dur=0.4),
    dict(id="d1", he="בהנעה חשמלית לא מחממים את הגז. הופכים אותו ליונים ומאיצים אותם בשדה חשמלי: בין רשתות במנוע יוני, או בעזרת שדה מגנטי במנוע הול.",
         say="בהנעה חשמלית לא מחממים את הגז. הוֹפְכִים אותו לְיוֹנִים, ומאיצים אותם בשדה חשמלי: בין רְשָׁתוֹת בְּמָנוֹעַ יוֹנִי, או בעזרת שדה מַגְנֵטִי בְּמָנוֹעַ הוֹל.",
         cues=dict(he=["בהנעה", "ומאיצים", "בין", "או"]), hold=0.4),
    dict(id="d2", he="הפליטה מגיעה ל-15 עד 40 ק\"מ בשנייה: דחף סגולי של 1,500 עד 4,000 שניות. אבל ההספק מגביל: מנוע הול של 1.35 קילוואט דוחף כמו משקל של 8 גרם.",
         say="הפליטה מגיעה לחמישה עשר עד ארבעים קילומטרים בשנייה: דַּחַף סְגוּלִי של אלף וחמש מאות עד ארבעת אלפים שניות. אבל הַהֶסְפֵּק מגביל: מנוע הוֹל של אחד נקודה שלוש חמש קִילוֹוָט דוחף כמו משקל של שמונה גרם.",
         cues=dict(he=["הפליטה", "דחף", "אבל", "מנוע"]), hold=0.5),
    dict(id="d3", he="לוויין של 2 טון עם 10 קילוואט עובר ממסלול נמוך לגאוסטציונרי עם כ-450 ק\"ג דלק, במקום יותר מ-1,400. אבל אחרי כחמישה חודשים, ולא חמש שעות.",
         say="לוויין של שני טון עם עשרה קִילוֹוָט עובר ממסלול נמוך לַגֵּאוֹסְטַצְיוֹנָרִי עם כארבע מאות וחמישים קילוגרם דלק, במקום יותר מאלף וארבע מאות. אבל אחרי כחמישה חודשים, ולא חמש שעות.",
         cues=dict(he=["לוויין", "עובר", "במקום", "אבל"]), hold=0.4),
    dict(id="d4", he="ב-2015 שוגרו לווייני התקשורת החשמליים לגמרי הראשונים. הם היו קלים כל כך, ששניהם עלו על משגר אחד.",
         say="באלפיים וחמש עשרה שוגרו לווייני התקשורת החשמליים לגמרי הראשונים. הם היו קלים כל כך, ששניהם עלו על מְשַׁגֵּר אחד.",
         cues=dict(he=["באלפיים", "הם"]), hold=0.6),
    # ---- E · beyond, and choosing
    dict(id="T5", dur=0.4),
    dict(id="e1", he="במנוע גרעיני-תרמי כור מחמם מימן, ומגיע ל-850 עד 1,000 שניות, אבל עוד לא טס. ומפרש שמש לא צריך דלק בכלל: רק אור, ודחיפה זעירה שלא נגמרת.",
         say="בְּמָנוֹעַ גַּרְעִינִי תֶּרְמִי כּוּר מחמם מימן, ומגיע לשמונה מאות חמישים עד אלף שניות, אבל עוד לא טס. וּמִפְרַשׂ שֶׁמֶשׁ לא צריך דלק בכלל: רק אור, ודחיפה זעירה שלא נגמרת.",
         cues=dict(he=["ומגיע", "אבל", "ומפרש", "רק"]), hold=0.5),
    dict(id="e2", he="אז איך בוחרים? ללוויין נמוך כמעט כל מנוע מתאים. בלוויין תקשורת ההבדל הוא טונות של דלק.",
         say="אז איך בוחרים? ללוויין נמוך כמעט כל מנוע מתאים. בלוויין תקשורת ההבדל הוא טונות של דלק.",
         cues=dict(he=["אז", "ללוויין", "בלוויין"]), hold=0.3),
    dict(id="e2b", he="לנחיתה על הירח מנוע חשמלי חלש מדי. ולגשושית לחגורת האסטרואידים, מנוע כימי לא יכול לשאת מספיק דלק.",
         say="לנחיתה על הירח מנוע חשמלי חלש מדי. וְלִגְשׁוּשִׁית לַחֲגוֹרַת הָאַסְטֵרוֹאִידִים, מנוע כימי לא יכול לשאת מספיק דלק.",
         cues=dict(he=["לנחיתה", "ולגשושית"]), hold=0.4),
    dict(id="e3", he="ולכן חלליות רבות נושאות שתי מערכות: מנוע אגיר למעבר מהיר ומנועי הול לתחזוקה, או מנוע חשמלי ומנועי הידרזין קטנים.",
         say="ולכן חלליות רבות נושאות שתי מערכות: מנוע אָגִיר למעבר מהיר ומנועי הוֹל לתחזוקה, או מנוע חשמלי ומנועי הִידְרָזִין קטנים.",
         cues=dict(he=["ולכן", "מנוע", "או"]), hold=0.5),
    # ---- G · takeaways
    dict(id="T6", dur=0.4),
    dict(id="g1", he="שלושה דברים לקחת מהנושא.", hold=0.3),
    dict(id="g2", he="אחד: ברקטה כימית האנרגיה והחומר הם אותו דלק, ולכן הדחף הסגולי נעצר בסביבות 465 שניות.",
         say="אחד: בְּרָקֶטָה כימית האנרגיה והחומר הם אותו דלק, ולכן הַדַּחַף הַסְּגוּלִי נעצר בסביבות ארבע מאות שישים וחמש שניות.",
         cues=dict(he=["אחד"]), hold=0.2),
    dict(id="g3", he="שתיים: מוצק פשוט ולא נכבה, נוזלי מורכב ונדלק מחדש. ולוויינים משתמשים בהידרזין, בזוג אגיר ובגז קר.",
         say="שתיים: מוּצָק פשוט ולא נכבה, נוזלי מורכב ונדלק מחדש. ולוויינים משתמשים בְּהִידְרָזִין, בזוג אָגִיר וּבְגַז קַר.",
         cues=dict(he=["שתיים"]), hold=0.2),
    dict(id="g4", he="שלוש: מנוע חשמלי חוסך פי 5 עד 10 בדלק, אבל הדחף שלו מוגבל בהספק. בחירת ההנעה היא תמיד פשרה.",
         say="שלוש: מנוע חשמלי חוסך פי חמישה עד עשרה בדלק, אבל הַדַּחַף שלו מוגבל בַּהֶסְפֵּק. בחירת ההנעה היא תמיד פְּשָׁרָה.",
         cues=dict(he=["שלוש"]), hold=0.3),
    dict(id="g5", he="מכירים כבר את כל זה? אפשר לגלול ישר לבוחן. ואם משהו היה מהיר מדי, הוא מחכה בטקסט ובסימולציות שלמטה.",
         cues=dict(he=["מכירים", "ואם"]), hold=1.6),
]

BY_ID = {r["id"]: r for r in ROWS}
OLD = {}

TAKES = {
    "he": {
        "A": ["s1", "s2", "a1", "a2", "a3"],
        "B": ["a4", "b1", "b2"],
        "C": ["b3", "c1", "c2", "c3"],
        "D": ["c4", "d1", "d2", "d3"],
        "E": ["d4", "e1", "e2", "e2b", "e3"],
        "F": ["g1", "g2", "g3", "g4", "g5"],
    }
}

STT_SAME = {"he": [
        ("בהן", "בהם"),
        ("ברקט הכימית", "בְּרָקֶטָה כימית"),
        ("לווסת", "לְוַסֵּת"),
        ("הדרזין", "הִידְרָזִין"),
        ("220", "מאתיים עשרים"),
        ("235", "מאתיים שלושים וחמש"),
        ("כ300", "כשלוש מאות"),
        ("הגאו סטציונרי", "הַגֵּאוֹסְטַצְיוֹנָרִי"),
        ("זהירות", "זעירות"),
        ("המיכל", "הַמְּכָל"),
        ("קילו וואט", "קִילוֹוָט"),
        ("לגיאו סטציונרי", "לַגֵּאוֹסְטַצְיוֹנָרִי"),
        ("ב2015", "באלפיים וחמש עשרה"),
        ("תרמי-כור", "תֶּרְמִי כּוּר"),
        ("ל-850", "לשמונה מאות חמישים"),
        ("1000", "אלף"),
        ("נוסעות", "נושאות"),
        ("לוויינים", "ולוויינים"),
    ]}

VOICE = {"he": "ElevenLabs eleven_v4, voice Itamar, Israeli Hebrew Narrator (l7Q9rbdCC6j3J5dNlOOg)"}

MARKED = [("פְּשָׁרָה", "pshara, a compromise"), ("רָקֶטָה", "raketa (not a missile)"), ("וְחַמְצָן", "ve-chamtzan, and oxygen"),
          ("דַּחַף סְגוּלִי", "dachaf sguli, specific impulse"), ("גַּרְעִינִי", "gar'ini, nuclear"), ("מִכּוּר", "mi-kur, from a reactor"),
          ("מִפְרַשׂ שֶׁמֶשׁ", "mifras shemesh, solar sail"), ("נְיוּטוֹנִים", "newtonim"), ("בִּשְׁבָרִיר", "bi-shvarir, with a fraction"),
          ("מוּצָק", "mutzak, solid"), ("הַמְּחַמְצֵן", "ha-mechamtzen, the oxidizer"), ("גּוּשׁ", "gush, a grain"),
          ("מַשְׁאֵבוֹת", "mash'evot, pumps"), ("בִּשְׁלִישׁ", "bi-shlish, by a third"), ("הַלַּחַץ הַדִּינָמִי הַמְּרַבִּי", "max Q"),
          ("לְתָא הַשְּׂרֵיפָה", "le-ta ha-srefa, into the combustion chamber"), ("לְוַסֵּת", "le-vaset, to throttle"),
          ("בִּפְעִימוֹת", "bi-f'imot, in pulses"), ("חַד רְכִיבִית", "chad rechivit, monopropellant"), ("הִידְרָזִין", "hydrazine"),
          ("זָרָז", "zaraz, a catalyst"), ("הַצָּתָה", "hatzata, ignition"), ("אָגִיר", "agir, storable"), ("בְּמַגָּע", "be-maga, on contact"),
          ("הַגֵּאוֹסְטַצְיוֹנָרִי", "geostationary"), ("גַז קַר", "gaz kar, cold gas"), ("חַנְקָן דָּחוּס", "chankan dachus, compressed nitrogen"),
          ("מְרַחֵף", "merachef, floats"), ("הַמְּכָל", "ha-mechal, the tank"), ("קְרוּם גָּמִישׁ", "krum gamish, a flexible diaphragm"),
          ("רְשָׁתוֹת", "reshatot, grids / screens"), ("מֶתַח הַפָּנִים", "metach ha-panim, surface tension"),
          ("הַיּוֹנִים", "ha-yonim, the ions"), ("מָנוֹעַ יוֹנִי", "ion engine"), ("מַגְנֵטִי", "magneti"), ("מָנוֹעַ הוֹל", "Hall thruster"),
          ("הַהֶסְפֵּק", "ha-hespek, the power"), ("קִילוֹוָט", "kilowatt"), ("מְשַׁגֵּר", "meshager, a launcher"),
          ("תֶּרְמִי", "termi, thermal"), ("לִגְשׁוּשִׁית", "li-gshushit, for a probe"), ("לַחֲגוֹרַת הָאַסְטֵרוֹאִידִים", "the asteroid belt")]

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

"""Space engineering course, chapter 3, topic 5 video, "without the Sun", second version (2026-12-23). Built by METHOD.md.

Numbers follow content/topic-05.html and sims/topic-05.js: the Space Shuttle, 14 kW for a week: 870 kg of gases against 18
tonnes of batteries; fuel cell for our satellite 15 kg a week, 5.5 tonnes in 7 years. Plutonium-238: 570 W of heat per kilogram,
half-life 87.7 years, so 73% of the heat after 40 years. Curiosity and Perseverance: 2,000 W of heat to about 110 W (under 6%),
45 kg. Three units for our satellite: 135 kg of its 400. Voyager: launched in 1977 on such generators. SNAP-10A (USA, 1965).
An electric kettle of 2,000 W is an everyday comparison: 14,000 W are seven kettles.
Left to the text: polonium and americium, the Stirling engine, how the reactor is controlled, what is left of the gases.
"""
from script_base import row, pause, think, finish
R = []
pause(R, "S0", 0.8)
row(R, "s1", "A battery lasts for hours. Solar panels last for years, but they need the Sun. What do we take to a place that has |neither?",
    "סוללה מספיקה לשעות. לוחות מספיקים לשנים, אבל הם צריכים שמש. מה לוקחים למקום |בלי זה ובלי זה?", hold=0.9)
row(R, "s2", "Three questions: one |week, |forty years, and our own |satellite.",
    "שלוש שאלות: |שבוע אחד, |ארבעים שנה, |והלוויין שלנו.", hold=0.9)

row(R, "a1", "First question. A crew flies for one week, and needs fourteen thousand watts. That is like |seven kettles that boil day and night.",
    "שאלה ראשונה. צוות טס לשבוע, וצריך 14,000 ואט. זה כמו |שבעה קומקומים שרותחים יומם ולילה.",
    say="שאלה ראשונה. צוות טס לשבוע, וצריך ארבעה עשר אלף ואט. זה כמו |שבעה קומקומים שרותחים יומם ולילה.", hold=0.7)
row(R, "a2", "If we use only batteries, how much will they |weigh? About |one ton, |five tons, or |eighteen?",
    "אם משתמשים רק בסוללות, כמה הן |ישקלו? בערך |טון, |חמישה טון, או |18?",
    say="אם משתמשים רק בסוללות, כמה הן |ישקלו? בערך |טון, |חמישה טון, או |שמונה עשר?", hold=0.2)
think(R, "AQ", 7)
row(R, "a3", "About |eighteen tons. A battery is heavy, because it carries all of its energy |inside.",
    "|כ-18 טון. סוללה היא כבדה, כי היא נושאת את כל האנרגיה שלה |בפנים.",
    say="|כשמונה עשר טון. סוללה היא כבדה, כי היא נושאת את כל האנרגיה שלה |בפנים.", hold=1.2)
row(R, "a4", "So the Space Shuttle carried two gases, |hydrogen and oxygen, and a |fuel cell.",
    "לכן מעבורת החלל נשאה שני גזים, |מימן וחמצן, |ותא דלק.", hold=1.1)
row(R, "a5", "In the cell, the gases join |without a flame. On the way, the electrons must go |through the wire. That is the electricity.",
    "בתא הגזים מתחברים |בלי להבה. בדרך, האלקטרונים חייבים לעבור |דרך החוט. זה החשמל.", hold=1.3)
row(R, "a6", "The whole week took only |eight hundred and seventy kilograms of gas.",
    "השבוע כולו דרש רק |870 ק״ג של גזים.", say="השבוע כולו דרש רק |שמונה מאות ושבעים קילוגרם של גזים.", hold=1.2)
row(R, "a7", "But when the gas ends, the electricity ends. So a fuel cell is good for |days and weeks, and not for |years.",
    "אבל כשהגז נגמר, גם החשמל נגמר. לכן תא דלק טוב |לימים ולשבועות, ולא |לשנים.", hold=2.3)

row(R, "b1", "Second question. A probe flies far beyond Jupiter, for |forty years. The Sun there is only a bright |star.",
    "שאלה שנייה. גשושית טסה הרחק מעבר לצדק, |ארבעים שנה. השמש שם היא רק |כוכב בהיר.", hold=0.8)
row(R, "b2", "What can stay |hot for forty years, without burning anything?",
    "מה יכול להישאר |חם ארבעים שנה, בלי לשרוף כלום?", hold=0.2)
think(R, "BQ", 7)
row(R, "b3", "A |radioactive material. Its atoms break apart by themselves, one after the other, and each one |warms the material a little.",
    "|חומר רדיואקטיבי. האטומים שלו מתפרקים מעצמם, אחד אחרי השני, וכל אחד |מחמם מעט את החומר.", hold=1.2)
row(R, "b4", "Most probes use |plutonium. Half of its atoms remain after |eighty-eight years. This is its |half-life.",
    "ברוב הגשושיות זה |פלוטוניום. אחרי |88 שנים נשארת חצי מהכמות. זה |זמן מחצית החיים.",
    say="ברוב הגשושיות זה |פלוטוניום. אחרי |שמונים ושמונה שנים נשארת חצי מהכמות. זה |זמן מחצית החיים.", hold=1.4)
row(R, "b5", "So after forty years, it still gives |more than two thirds of its heat.",
    "לכן אחרי ארבעים שנה הוא עדיין נותן |יותר משני שלישים מהחום.", hold=1.3)
row(R, "b6", "But heat is not electricity. We join two materials, |hot on one side and |cold on the other, and a small |voltage appears. Nothing moves.",
    "אבל חום הוא לא חשמל. מחברים שני חומרים, צד |חם וצד |קר, ונוצר |מתח קטן. שום דבר לא זז.", hold=1.3)
row(R, "b7", "It is simple, but it wastes a lot. On the Mars rover Perseverance, two thousand watts of heat become |one hundred and ten watts of electricity.",
    "זה פשוט, אבל בזבזני. ברכב Perseverance על מאדים, 2,000 ואט של חום הופכים |ל-110 ואט של חשמל.",
    say="זה פשוט, אבל בזבזני. ברכב פרסווירנס על מאדים, אלפיים ואט של חום הופכים |למאה ועשרה ואט של חשמל.", hold=1.4)
row(R, "b8", "So this generator is weak and expensive, but it works for |decades, with no Sun and |no repair.",
    "הגנרטור הזה חלש ויקר, אבל הוא עובד |עשרות שנים, בלי שמש |ובלי תיקונים.", hold=2.3)

row(R, "c1", "Third question. Our satellite flies near the Earth, and needs |two hundred and forty watts. One generator gives one hundred and ten, and weighs |forty-five kilograms.",
    "שאלה שלישית. הלוויין שלנו טס ליד כדור הארץ, וצריך |240 ואט. גנרטור אחד נותן 110, ושוקל |45 ק״ג.",
    say="שאלה שלישית. הלוויין שלנו טס ליד כדור הארץ, וצריך |מאתיים וארבעים ואט. גנרטור אחד נותן מאה ועשרה, ושוקל |ארבעים וחמישה קילוגרמים.", hold=0.8)
row(R, "c2", "Should we use generators |instead of the panels and the battery?",
    "כדאי להחליף בגנרטורים |את הלוחות ואת הסוללה?", hold=0.2)
think(R, "CQ", 7)
row(R, "c3", "No. We would need three of them: |one hundred and thirty-five kilograms. That is a |third of the whole satellite.",
    "לא. היינו צריכים שלושה: |135 ק״ג. זה |שליש מהלוויין כולו.",
    say="לא. היינו צריכים שלושה: |מאה שלושים וחמישה קילוגרמים. זה |שליש מהלוויין כולו.", hold=1.4)
row(R, "c4", "Near the Earth, the |Sun almost always wins.", "ליד כדור הארץ |השמש כמעט תמיד מנצחת.", hold=1.8)
row(R, "c5", "We give it up in three cases. When it is |too far. When it |disappears for weeks. And when a crew needs |a lot of power, for a short time.",
    "מוותרים עליה בשלושה מקרים. כשהיא |רחוקה מדי. כשהיא |נעלמת לשבועות. וכשצוות צריך |הרבה הספק, לזמן קצר.", hold=1.8)
row(R, "c6", "And for thousands of watts over years, without the Sun, there is one more way: a |nuclear reactor. The United States flew one, in |nineteen sixty-five.",
    "ולאלפי ואטים במשך שנים, בלי שמש, יש עוד דרך אחת: |כור גרעיני. ארצות הברית הטיסה אחד, |ב-1965.",
    say="ולאלפי ואטים במשך שנים, בלי שמש, יש עוד דרך אחת: |כור גרעיני. ארצות הברית הטיסה אחד, |באלף תשע מאות שישים וחמש.", hold=1.9)

row(R, "e1", "Now you, without looking back. A crew flies for |ten days. A battery, a fuel cell, or plutonium?",
    "עכשיו תורכם, בלי להסתכל אחורה. צוות טס |לעשרה ימים. סוללה, תא דלק או פלוטוניום?", hold=0.1)
think(R, "EQ", 4)
row(R, "e2", "A |fuel cell. A lot of power, for a short time.", "|תא דלק. הרבה הספק, לזמן קצר.", hold=1.6)
row(R, "f1", "A generator holds two thousand watts of heat. Does it give |one thousand watts of electricity, or |about one hundred?",
    "בגנרטור יש 2,000 ואט של חום. הוא נותן |1,000 ואט של חשמל, או |כ-100?",
    say="בגנרטור יש אלפיים ואט של חום. הוא נותן |אלף ואט של חשמל, או |כמאה?", hold=0.1)
think(R, "FQ", 4)
row(R, "f2", "|About one hundred. The rest stays heat.", "|כ-100. השאר נשאר חום.", say="|כמאה. השאר נשאר חום.", hold=1.7)
row(R, "g1", "Was that easy? The |quiz is at the bottom of the page. If not, the text goes |slowly through every step.",
    "היה קל? |הבוחן מחכה בתחתית העמוד. ואם לא, הטקסט עובר |לאט על כל שלב.", hold=1.6)
globals().update(finish(R, screen="he", rate="-12%"))

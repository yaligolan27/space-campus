/* Chapter 5, topic 5: the heat balance of our satellite. Four parts, by the steps of the topic: the balance, the hot day and the cold day, one orbit, and a heater with a switch. */
FILM({
  name: 'מאזן החום של הלוויין שלנו',
  about: 'מה שנכנס, יוצא: איפה נעצרת הטמפרטורה של הלוויין, ואיזה מקרן מתאים לו. היום החם והיום הקר, הקפה אחת בין שמש לצל, ומחמם עם מתג פשוט. הדוגמאות: הדלתות של מעבורת החלל, והמתג שנתקע לפני אפולו 13.',
  sources: ['NASA: Space Shuttle Mission STS-1 Press Kit, April 1981', 'NASA: 40 Years Ago: STS-1, the First Flight of the Space Shuttle', 'Report of the Apollo 13 Review Board, NASA, June 1970', 'NASA, Earth in 4K'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 5 · חלק 1 מתוך 4', 'מה שנכנס, יוצא'], ['a3-0.4', 'נושא 5 · חלק 1 מתוך 4 · דוגמה', 'הדלתות של מעבורת החלל'], ['b1-0.4', 'נושא 5 · חלק 2 מתוך 4', 'היום החם והיום הקר'],
    ['c1-0.4', 'נושא 5 · חלק 3 מתוך 4', 'הקפה אחת, שמש וצל'], ['d1-0.4', 'נושא 5 · חלק 4 מתוך 4', 'מחמם, תרמוסטט וסוללה'], ['d3-0.4', 'נושא 5 · חלק 4 מתוך 4 · דוגמה', 'המתג שנתקע לפני אפולו 13'], ['r1-0.4', 'נושא 5 · מאזן החום', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', "Topic five: the heat balance of our satellite. We already know what comes |in| in, what goes |out| out, and how to choose a coating. Now we'll join it all into one |sum| sum, and make a real engineering decision: how large should the |rad| radiator be?",
      'נושא חמש: מאזן החום של הלוויין שלנו. כבר ראינו איזה חום |in| נכנס, איזה חום |out| יוצא, ואיך בוחרים ציפוי. עכשיו נחבר את הכול |sum| לחשבון אחד, ונקבל החלטה הנדסית אמיתית: כמה גדול |rad| צריך להיות המקרן?', 1.0,
      'נושא 5: מאזן החום של הלוויין שלנו. כבר ראינו איזה חום נכנס, איזה חום יוצא, ואיך בוחרים ציפוי. עכשיו נחבר את הכול לחשבון אחד, ונקבל החלטה הנדסית אמיתית: כמה גדול צריך להיות המקרן?'],
    ['s1', 'There are four parts. |one| First, what comes in, goes out. |two| Then, the hot day and the cold day. |three| After that, one orbit, between sunlight and shadow. |four| And finally, a heater with a simple switch.',
      'בסרטון יש ארבעה חלקים. |one| קודם, מה שנכנס, יוצא. |two| אחר כך, היום החם והיום הקר. |three| אחרי זה, הקפה אחת, בין שמש לצל. |four| ולבסוף, מחמם עם מתג פשוט.', 1.2],
    ['a1', 'Inside our satellite, everything that works makes heat: two |two| hundred watts. Another |thirty| thirty come from the Earth. So the tap gives two hundred and |sum| thirty watts. The hole is mostly the |rad| radiator, and a little heat leaks through the |blanket| blanket. The water rises, until the same amount goes |out| out. In our satellite this happens at |deg| twenty-one degrees.',
      'בתוך הלוויין שלנו, כל מה שעובד מייצר חום: |two| מאתיים ואט. עוד |thirty| שלושים מגיעים מכדור הארץ. כלומר, הברז נותן |sum| מאתיים ושלושים ואט. החור הוא בעיקר |rad| המקרן, וקצת חום דולף דרך |blanket| השמיכה. המים עולים, עד שיוצאת |out| אותה כמות. בלוויין שלנו זה קורה |deg| בעשרים ואחת מעלות.', 1.2,
      'בתוך הלוויין שלנו, כל מה שעובד מייצר חום: 200 ואט. עוד 30 מגיעים מכדור הארץ. כלומר, הברז נותן 230 ואט. החור הוא בעיקר המקרן, וקצת חום דולף דרך השמיכה. המים עולים, עד שיוצאת אותה כמות. בלוויין שלנו זה קורה ב-21 מעלות.'],
    ['a2', 'This is called the |name| heat balance. Two things move it. With a hundred |more| more watts inside, the satellite climbs to |f47| forty-seven degrees. With |half| half the radiator, to |f56| fifty-six. With a radiator twice as |large| large, it drops to minus |m12| twelve. The battery needs |ten| ten to thirty degrees, so the battery decides how large the |size| radiator is.',
      'לזה קוראים |name| מאזן חום. שני דברים מזיזים אותו. עם עוד מאה |more| ואט בפנים, הלוויין עולה |f47| לארבעים ושבע מעלות. עם חצי |half| מקרן, הוא עולה |f56| לחמישים ושש. ועם מקרן גדול |large| פי שניים, הוא יורד למינוס |m12| שתים עשרה. הסוללה צריכה |ten| עשר עד שלושים מעלות, ולכן היא זאת שקובעת כמה גדול |size| יהיה המקרן.', 1.6,
      'לזה קוראים מאזן חום. שני דברים מזיזים אותו. עם עוד 100 ואט בפנים, הלוויין עולה ל-47 מעלות. עם חצי מקרן, הוא עולה ל-56. ועם מקרן גדול פי שניים, הוא יורד למינוס 12. הסוללה צריכה 10 עד 30 מעלות, ולכן היא זאת שקובעת כמה גדול יהיה המקרן.'],
    ['a3', 'Here is an example. The Space |shuttle| Shuttle made thousands of watts of heat, and it was covered with |tiles| tiles that kept the heat inside. Its radiators were on the |inner| inner side of the cargo bay doors. So one of the first jobs in orbit was to |open| open them. If the doors did not open, the crew came |home| home the same day.',
      'הנה דוגמה. מעבורת |shuttle| החלל ייצרה אלפי ואטים של חום, והיא הייתה מכוסה |tiles| באריחים שהשאירו את החום בפנים. המקרנים שלה היו בצד |inner| הפנימי של דלתות תא המטען. לכן אחת המשימות הראשונות במסלול הייתה |open| לפתוח אותן. אם הדלתות לא נפתחות, הצוות חוזר |home| הביתה באותו יום.', 3.6],
    ['b1', 'We chose a radiator for two hundred watts, and it works well. Then one day, something |breaks| breaks. The computer turns off almost everything, and waits for help. This is called |safe| safe mode. Only a hundred and |left| twenty-five watts are left. But the hole is as large as |same| before. So the water goes down, and the satellite cools to minus |three| three.',
      'בחרנו מקרן שמתאים למאתיים ואט, והוא עובד טוב. ואז, יום אחד, משהו |breaks| מתקלקל. המחשב מכבה כמעט הכול, ומחכה לעזרה. לזה קוראים |safe| מצב בטוח. נשארים רק מאה עשרים |left| וחמישה ואט. אבל החור נשאר |same| גדול כמו קודם. לכן המים יורדים, והלוויין מתקרר למינוס |three| שלוש.', 1.2,
      'בחרנו מקרן שמתאים ל-200 ואט, והוא עובד טוב. ואז, יום אחד, משהו מתקלקל. המחשב מכבה כמעט הכול, ומחכה לעזרה. לזה קוראים מצב בטוח. נשארים רק 125 ואט. אבל החור נשאר גדול כמו קודם. לכן המים יורדים, והלוויין מתקרר למינוס 3.'],
    ['b2', "That is dangerous: a battery this cold cannot be charged, and the |fuel| fuel already freezes at plus two. So engineers plan for two |days| days. The |hot| hot day: everything works, and the coating is old. The |cold| cold day: safe mode, and the coating is new. If the satellite is fine on both of them, it's fine on |every| every day between them.",
      'זה מסוכן: סוללה קרה כזאת אי אפשר לטעון, והדלק |fuel| קופא כבר בשתי מעלות. לכן מתכננים לפי שני |days| ימים. היום |hot| החם: הכול עובד, והציפוי זקן. היום |cold| הקר: מצב בטוח, והציפוי חדש. אם הלוויין מסתדר בשניהם, הוא יסתדר |every| בכל יום שביניהם.', 1.2,
      'זה מסוכן: סוללה קרה כזאת אי אפשר לטעון, והדלק קופא כבר ב-2 מעלות. לכן מתכננים לפי שני ימים. היום החם: הכול עובד, והציפוי זקן. היום הקר: מצב בטוח, והציפוי חדש. אם הלוויין מסתדר בשניהם, הוא יסתדר בכל יום שביניהם.'],
    ['b3', 'But no single radiator fits |none| both. A |small| small one saves the cold day, and overheats the battery on the hot day. A |big| large one does the opposite. So we take a radiator for the hot day, and |heaters| heaters for the cold day. |watts| Thirty-seven watts of heating are enough to keep the battery at ten degrees.',
      'אבל אין מקרן אחד |none| שמתאים לשניהם. מקרן |small| קטן מציל את היום הקר, ומחמם מדי את הסוללה ביום החם. מקרן |big| גדול עושה בדיוק את ההפך. לכן בוחרים מקרן ליום החם, |heaters| ומחממים ליום הקר. מספיקים שלושים |watts| ושבעה ואט של חימום כדי לשמור על הסוללה בעשר מעלות.', 3.6,
      'אבל אין מקרן אחד שמתאים לשניהם. מקרן קטן מציל את היום הקר, ומחמם מדי את הסוללה ביום החם. מקרן גדול עושה בדיוק את ההפך. לכן בוחרים מקרן ליום החם, ומחממים ליום הקר. מספיקים 37 ואט של חימום כדי לשמור על הסוללה ב-10 מעלות.'],
    ['c1', "Now let's follow one |orbit| orbit. For about an hour, the satellite is in the |sun| sunlight. Then, for thirty-five minutes, it is in the Earth's |shadow| shadow. The wings are as thin as |thin| cardboard. In the shadow they drop from forty-nine |down| degrees to minus |low| ninety-seven. Then the Sun |rise| rises, and it all repeats, almost fifteen times a day.",
      'עכשיו נעקוב אחרי |orbit| הקפה אחת. בערך שעה הלוויין נמצא |sun| באור השמש. ואז, במשך שלושים וחמש דקות, הוא |shadow| בצל של כדור הארץ. הכנפיים דקות |thin| כמו קרטון. בצל הן צונחות מארבעים ותשע |down| מעלות למינוס תשעים |low| ושבע. ואז השמש |rise| זורחת, והכול חוזר על עצמו, כמעט חמש עשרה פעמים ביממה.', 1.0,
      'עכשיו נעקוב אחרי הקפה אחת. בערך שעה הלוויין נמצא באור השמש. ואז, במשך 35 דקות, הוא בצל של כדור הארץ. הכנפיים דקות כמו קרטון. בצל הן צונחות מ-49 מעלות למינוס 97. ואז השמש זורחת, והכול חוזר על עצמו, כמעט 15 פעמים ביממה.'],
    ['c2', "And the |body| body? It changes by about half a degree. In topic three we saw why: a heavy body stores a lot of heat. Its bath is very |wide| wide, so in thirty-five minutes the water hardly drops. And that gives us |time| time. If the heaters don't turn on, it takes almost a |day| day until the battery is too cold. That is enough to find the problem, and |fix| fix it.",
      'ומה עם |body| הגוף? הוא משתנה בערך בחצי מעלה. בנושא שלוש ראינו למה: גוף כבד אוגר הרבה חום. האמבטיה שלו |wide| רחבה מאוד, ולכן בשלושים וחמש דקות המים כמעט לא יורדים. וזה נותן לנו |time| זמן. אם המחממים לא נדלקים, עוברת כמעט |day| יממה עד שהסוללה קרה מדי. זה מספיק כדי למצוא את התקלה, |fix| ולתקן אותה.', 4.3,
      'ומה עם הגוף? הוא משתנה בערך בחצי מעלה. בנושא 3 ראינו למה: גוף כבד אוגר הרבה חום. האמבטיה שלו רחבה מאוד, ולכן ב-35 דקות המים כמעט לא יורדים. וזה נותן לנו זמן. אם המחממים לא נדלקים, עוברת כמעט יממה עד שהסוללה קרה מדי. זה מספיק כדי למצוא את התקלה, ולתקן אותה.'],
    ['d1', "A |heater| heater is the simplest part of the satellite: a thin wire, glued to the battery. Next to it there is a |thermo| thermostat, a switch that feels the temperature. At |ten| ten degrees it closes, and the wire gets hot. At |fourteen| fourteen it opens, and the wire cools. No computer, and no software.",
      '|heater| מחמם הוא החלק הפשוט ביותר בלוויין: חוט דק, שמודבק על הסוללה. לידו יש |thermo| תרמוסטט, מתג שמרגיש את הטמפרטורה. בעשר |ten| מעלות הוא נסגר, והחוט מתחמם. בארבע עשרה |fourteen| הוא נפתח, והחוט מתקרר. בלי מחשב, ובלי תוכנה.', 1.2,
      'מחמם הוא החלק הפשוט ביותר בלוויין: חוט דק, שמודבק על הסוללה. לידו יש תרמוסטט, מתג שמרגיש את הטמפרטורה. ב-10 מעלות הוא נסגר, והחוט מתחמם. ב-14 הוא נפתח, והחוט מתקרר. בלי מחשב, ובלי תוכנה.'],
    ['d2', 'The |gap| gap between the two temperatures is a decision too. With a gap of one degree, the switch works |forty| forty times a day, and wears out. With ten degrees, only |four| four times, but the battery is warmer than it needs, and that |waste| wastes electricity. So we chose four |mid| degrees: about ten times a day.',
      'גם |gap| ההפרש בין שתי הטמפרטורות הוא החלטה. בהפרש של מעלה אחת, המתג עובד ארבעים |forty| פעם ביממה, ונשחק. בהפרש של עשר מעלות, רק ארבע |four| פעמים, אבל הסוללה חמה יותר ממה שהיא צריכה, וזה |waste| מבזבז חשמל. לכן בחרנו ארבע |mid| מעלות: בערך עשר פעמים ביממה.', 1.2,
      'גם ההפרש בין שתי הטמפרטורות הוא החלטה. בהפרש של מעלה אחת, המתג עובד 40 פעם ביממה, ונשחק. בהפרש של 10 מעלות, רק 4 פעמים, אבל הסוללה חמה יותר ממה שהיא צריכה, וזה מבזבז חשמל. לכן בחרנו 4 מעלות: בערך 10 פעמים ביממה.'],
    ['d3', 'And what if the switch gets |stuck| stuck? It happened before the flight of |apollo| Apollo thirteen. The heater of an oxygen tank got a voltage that was too |volts| high for its switch, and the switch got stuck, |closed| closed. The heater worked for eight |hours| hours, and the insulation of the wires |burned| burned. On the way to the Moon, that tank |boom| exploded. So today we connect two |pair| switches, one after the other. If one gets stuck, the other one still turns the heater |off| off.',
      'ומה אם המתג |stuck| נתקע? זה קרה לפני הטיסה של |apollo| אפולו שלוש עשרה. המחמם של מכל חמצן קיבל מתח |volts| גבוה מדי בשביל המתג שלו, והמתג נתקע |closed| סגור. המחמם פעל שמונה |hours| שעות, והבידוד של החוטים |burned| נשרף. בדרך לירח, המכל הזה |boom| התפוצץ. לכן היום מחברים שני |pair| מתגים, אחד אחרי השני. אם אחד נתקע, השני עדיין מכבה |off| את המחמם.', 3.6,
      'ומה אם המתג נתקע? זה קרה לפני הטיסה של אפולו 13. המחמם של מכל חמצן קיבל מתח גבוה מדי בשביל המתג שלו, והמתג נתקע סגור. המחמם פעל 8 שעות, והבידוד של החוטים נשרף. בדרך לירח, המכל הזה התפוצץ. לכן היום מחברים שני מתגים, אחד אחרי השני. אם אחד נתקע, השני עדיין מכבה את המחמם.'],
    ['r1', "Let's go over it once more. |one| The temperature stops where what goes out equals what comes in. |two| We plan for two days: a radiator for the hot one, heaters for the cold one. |three| Thin parts feel every orbit, and a heavy body gives us time. |four| And two switches, so that one can always turn the heater off.",
      'נסכם. |one| הטמפרטורה נעצרת במקום שבו יוצא בדיוק מה שנכנס. |two| מתכננים לפי שני ימים: מקרן ליום החם, ומחממים ליום הקר. |three| חלקים דקים מרגישים כל הקפה, וגוף כבד נותן לנו זמן. |four| ושני מתגים, כדי שתמיד יהיה מי שיכבה את המחמם.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you change the radiator of our satellite, and see where the temperature stops. Before you start, try to guess: |guess| with a hundred more watts it climbed to forty-seven degrees. Which radiator will bring it |back| back to twenty-one: a little larger, one and a half times as large, or three times?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| משנים את המקרן של הלוויין שלנו, ורואים איפה הטמפרטורה נעצרת. לפני שמתחילים, נסו לנחש: |guess| עם עוד מאה ואט הוא עלה לארבעים ושבע מעלות. איזה מקרן יחזיר |back| אותו לעשרים ואחת: קצת יותר גדול, גדול פי אחת וחצי, או גדול פי שלושה?', 1.4,
      'ועכשיו תורכם. בהדגמה הראשונה משנים את המקרן של הלוויין שלנו, ורואים איפה הטמפרטורה נעצרת. לפני שמתחילים, נסו לנחש: עם עוד 100 ואט הוא עלה ל-47 מעלות. איזה מקרן יחזיר אותו ל-21: קצת יותר גדול, גדול פי אחת וחצי, או גדול פי שלושה?']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, H = window.Heat, P = window.Parts, X = F.x, HOT = '#ff8a4c', RED = '#ff9447', SUN = '#ffd36b';
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069'; }
    function mix(a, b, u) { return '#' + a.map(function (v, j) { var x = Math.round(v + (b[j] - v) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
    function tc(v) { return mix(H.rgb(v), [255, 255, 255], F.clamp((-20 - v) / 100) * 0.45 + F.clamp((8 - v) / 30) * 0.25); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }

    /* our satellite as glass: the color is its temperature. T: degrees; o.a: the radiator in square metres; o.on: how much of it works; o.x: where on the screen (-0.5..0.5) */
    function mine(T, o) {
      var a = o.a == null ? 0.6 : o.a, col = H.col(T), z = Math.min(1.2, a / 0.8), on = o.on == null ? 1 : o.on, rad = o.rad == null ? 1 : o.rad;
      F.sat({ sat: null, items: S.sat({ open: 1, wing: 0, rad: a, heat: function (id) { return /^(wing|star|gps|suns|mag|sband|earth|motor|fx|fy|fz|frame|dish|thr)/.test(id) ? null : col; }, glow: on > 0.5 ? { computer: HOT, camera: HOT, tx: HOT } : null }).concat([{ id: 'rad', m: 'box', M: S.mat([0, -0.515, 0], null, [0.8, 0.02, z]), c: col, e: col, ek: 0.4, r: 0.6 }]),
        cam: { yaw: o.yaw || -52, pitch: 14, dist: o.d || 5.4, fov: 34, at: [0, -0.15, 0], shift: [o.x == null ? -0.24 : o.x, o.y || 0] }, sun: [0.3, 0.8, -0.6], shine: 0.1 + 0.25 * on, amb: 0.18 + 0.14 * on, stars: o.stars == null ? 0.8 : o.stars,
        over: function (c, cam) {
          var i, j, k = Math.pow((T + 273) / 294, 4), r = Math.min(1.1, z); if (rad > 0) { c.save(); c.globalAlpha *= rad; for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) H.ray3(c, cam, [i * 0.27, -0.56, j * 0.36 * r], [i * 0.36, -0.7 - 0.8 * k, j * 0.46 * r], RED, 3.1 * k, F.t * 1.4 + i * 0.4 + j * 0.2, { amp: 4.5, len: 15 }); c.restore(); }
          if (o.earth > 0) { c.save(); c.globalAlpha *= o.earth; for (i = -1; i <= 1; i++) H.ray3(c, cam, [i * 0.34, -0.1, 1.75], [i * 0.34, -0.1, 0.72], C.coral, 3, F.t * 1.4 + i * 0.3, { amp: 4, len: 15 }); c.restore(); }
          if (o.leak > 0) { c.save(); c.globalAlpha *= o.leak; [[-0.52, -0.2, -0.2, -0.95, -0.2, -0.3], [-0.52, 0.2, 0.2, -0.95, 0.24, 0.24], [-0.2, 0.1, -0.52, -0.3, 0.1, -0.88], [0.24, -0.2, -0.52, 0.3, -0.26, -0.88]].forEach(function (p, n) { H.ray3(c, cam, p.slice(0, 3), p.slice(3), RED, 1.6, F.t * 1.3 + n * 0.3, { amp: 3, len: 11 }); }); c.restore(); }
        } });
    }
    /* what goes out and what comes in, in watts */
    function out(T, a) { return H.w(T, 0.8) * a + 0.02 * 6.1 * (H.w(T) - H.w(-23.15)); }
    /* the bath of the opening film on the right half. Its height is the temperature, here from -20 to 60 degrees. W: watts from inside, a: the radiator; band: how clearly the range of the battery is seen */
    function U(T) { return 0.2 + (T + 20) / 80 * 1.1; }
    function tub(T, W, a, al, band) {
      if (al <= 0) return; X.save(); X.globalAlpha *= al; X.save(); X.translate(900, 150); X.scale(0.86, 0.86); P.bath(F, U(T), a / 0.6, (W + 50 * a) / 230, out(T, a) / 230);
      if (band > 0) { X.globalAlpha *= band; var y = function (v) { return 732 - 262 * U(v); }; X.fillStyle = 'rgba(124,227,175,.26)'; X.fillRect(236, y(30), 768, y(10) - y(30)); X.strokeStyle = C.mint; X.lineWidth = 5; X.setLineDash([16, 12]); [10, 30].forEach(function (v) { X.beginPath(); X.moveTo(236, y(v)); X.lineTo(1004, y(v)); X.stroke(); }); X.setLineDash([]); }
      X.restore(); if (band > 0) [10, 30].forEach(function (v) { F.text(deg(v), 1800, 150 + 0.86 * (732 - 262 * U(v)) + 16, { s: 46, w: 800, a: 'left', c: C.mint, al: band }); }); X.restore();
    }
    function tap(a, b, s, c) { F.text(s, 1262, 372, { s: 54, w: 800, a: 'left', c: c || SUN, al: F.io(a, b, 0.5, 0.4) }); }
    function hole(a, b, s, c) { F.text(s, 1536, 892, { s: 54, w: 800, c: c || RED, al: F.io(a, b, 0.5, 0.4) }); }
    function water(a, b, l1, l2) { var al = F.io(a, b, 0.6, 0.4); F.text(l1, 1434, l2 ? 690 : 740, { s: 72, w: 800, a: 'center', al: al }); if (l2) F.text(l2, 1434, 756, { s: 46, w: 600, a: 'center', al: al }); }
    function read(T, al, x, y, s) { F.text(deg(T), x || 236, y || 910, { s: s || 104, w: 800, a: 'center', c: tc(T), al: al }); }

    /* the hot day on the right, the cold day on the left */
    function duo(a, h, o) {
      var A = H.body(200, a), B = H.body(125 + h, a), ok = function (v) { return v >= 9.5 && v <= 30.5; }; o = o || {}; mine(A, { a: a, x: 0.235, y: -0.04, d: 7 }); mine(B, { a: a, x: -0.255, y: -0.04, d: 7, on: 0, stars: 0 });
      F.text('היום החם', 1410, 250, { s: 66, w: 800, a: 'center', c: SUN }); F.text('היום הקר', 470, 250, { s: 66, w: 800, a: 'center', c: C.ice });
      [[A, 1410], [B, 470]].forEach(function (k) { F.text(deg(k[0]), k[1], 850, { s: 104, w: 800, a: 'center', c: tc(k[0]), al: o.num }); F.text(ok(k[0]) ? 'טוב לסוללה' : k[0] > 30 ? 'חם מדי' : 'קר מדי', k[1], 916, { s: 46, w: 700, a: 'center', c: ok(k[0]) ? C.mint : C.coral, al: o.num }); });
      return [A, B];
    }

    /* the Shuttle over the Earth. o: the doors (open 0..1, glass 0..1), trap: how much heat runs about inside, out: how much leaves the radiators */
    function ship(o) {
      F.sat({ sat: null, items: P.shuttle({ open: o.open, glass: o.glass, heat: o.heat, rad: o.out ? S.mixHex('#cfd9e6', HOT, 0.6 * o.out) : null, glow: o.out || 0 }), under: [-40, 16, 62, 476], clouds: 0.7, cam: { yaw: o.yaw, pitch: o.pitch, dist: o.dist, fov: 30, at: [0, 0, -0.1], shift: [-0.17, -0.02] }, sun: S.unit([0.5, -0.62, -0.6]), shine: 0.5, amb: 0.14, shadow: 6,
        over: function (c, cam) {
          var i, k; if (o.trap > 0) for (i = 0; i < 7; i++) { k = F.clamp(o.trap * 7 - i); if (k <= 0) continue; c.globalAlpha = k; var x = 1.95 - 0.62 * i, s = i % 2 ? 1 : -1, f = [x, -0.3 * s, 0.42], g = [x - 0.16, 0.26 * s, -0.6], e = [x - 0.32, 0.58 * s, 0.12]; H.ray3(c, cam, f, g, HOT, 2.6, F.t * 1.5 + i * 0.3, { amp: 3.4, len: 13 }); H.ray3(c, cam, g, e, HOT, 2.6, F.t * 1.5 + i * 0.3, { amp: 3.4, len: 13 }); c.globalAlpha = 1; }
          if (o.out > 0) { c.globalAlpha = o.out; for (i = 0; i < 6; i++) [1, -1].forEach(function (s) { var x = 1.9 - 0.74 * i, L = 0.5 + 0.75 * o.out; H.ray3(c, cam, [x, 0.93 * s, 0.42], [x, (0.93 + L * 0.72) * s, 0.42 - L * 0.72], HOT, 3, F.t * 1.5 + i * 0.2, { amp: 4, len: 15 }); }); c.globalAlpha = 1; }
        } });
    }

    /* the satellite as glass on its way around the Earth. w: degrees from the point nearest the Sun; T: the wings; the inside hardly changes */
    function lap(w, T) {
      var lit = H.sunAt(w).lit; F.sat({ sat: null, stars: 0.8, items: H.sat({ body: 21, rad: 21, wing: T }, { open: 1, wing: -50 }), cam: { yaw: 34, pitch: 18, dist: 7.9, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.05] }, sun: [0.4, 0.5, -0.8], shine: lit ? 0.7 : 0.06, amb: lit ? 0.4 : 0.3 });
      X.save(); X.scale(2.5, 2.5); H.orbit(X, { x: 300, y: 242, w: 134, h: 134 }, w, { k: 0.2, T: { body: 24, wing: T, foil: 10, rad: 24 }, wing: 0, sun: 0 }, C); X.restore();
    }

    /* two pools with the same tap closed and the same hole: a narrow one empties, a wide one hardly drops. u: how much of the shadow has passed */
    function pool(x, w, lev, name, c, al) {
      var T = 400, B = 800, h = 360, y = B - h * lev, k; X.save(); X.globalAlpha *= al; var g = X.createLinearGradient(0, y, 0, B); g.addColorStop(0, 'rgba(120,200,255,.9)'); g.addColorStop(1, 'rgba(36,92,190,.8)'); X.fillStyle = g; X.beginPath(); X.moveTo(x - w / 2, B); for (k = 0; k <= 40; k++) X.lineTo(x - w / 2 + w * k / 40, y + 3.4 * Math.sin(k * 0.8 + F.t * 2.6)); X.lineTo(x + w / 2, B); X.closePath(); X.fill();
      X.strokeStyle = 'rgba(255,255,255,.3)'; X.lineWidth = 4; X.setLineDash([14, 12]); X.beginPath(); X.moveTo(x - w / 2, B - h); X.lineTo(x + w / 2, B - h); X.stroke(); X.setLineDash([]); if (lev > 0.03) { g = X.createLinearGradient(0, B, 0, B + 100); g.addColorStop(0, 'rgba(120,190,255,.85)'); g.addColorStop(1, 'rgba(120,195,255,0)'); X.fillStyle = g; X.fillRect(x - 9, B, 18, 100); }
      X.strokeStyle = 'rgba(255,255,255,.94)'; X.lineWidth = 10; X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); X.moveTo(x - w / 2, T); X.lineTo(x - w / 2, B); X.lineTo(x - 16, B); X.stroke(); X.beginPath(); X.moveTo(x + 16, B); X.lineTo(x + w / 2, B); X.lineTo(x + w / 2, T); X.stroke(); F.text(name, x, T - 50, { s: 62, w: 800, a: 'center', c: c }); X.restore();
    }

    /* a heater with its switches: a wire around a battery or a tank. sw: how open each switch is (0 closed, 1 open), bad: which one is stuck, T: degrees, on: 0..1, burn: how much the wire is burned, name: what stands inside */
    function loop(o) {
      var L = 230, R = 1010, T = 270, B = 790, n = o.sw.length, i, wire = o.burn ? mix([255, 255, 255], [91, 74, 68], o.burn) : 'rgba(255,255,255,.9)', at = n === 1 ? [620] : [440, 800];
      X.save(); X.globalAlpha *= o.al == null ? 1 : o.al; X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 9; X.strokeStyle = wire;
      X.beginPath(); X.moveTo(at[0] - 80, T); X.lineTo(L, T); X.lineTo(L, B); X.lineTo(330, B); X.stroke(); X.beginPath(); X.moveTo(at[n - 1] + 80, T); X.lineTo(R, T); X.lineTo(R, B); X.lineTo(910, B); X.stroke(); if (n > 1) { X.beginPath(); X.moveTo(at[0] + 80, T); X.lineTo(at[1] - 80, T); X.stroke(); }
      X.beginPath(); X.moveTo(330, B); for (i = 0; i < 12; i++) X.lineTo(330 + 48.3 * (i + 0.5), B + (i % 2 ? 26 : -26)); X.lineTo(910, B); X.strokeStyle = o.on > 0.02 ? 'rgba(255,' + Math.round(200 - 70 * o.on) + ',' + Math.round(150 - 90 * o.on) + ',1)' : 'rgba(255,255,255,.5)'; if (o.on > 0.02) { X.shadowColor = HOT; X.shadowBlur = 46 * o.on; } X.lineWidth = 11; X.stroke(); X.shadowBlur = 0;
      var g = X.createLinearGradient(330, 0, 910, 0), a = H.css(o.T, 0.95), b = H.css(o.T, 0.5), q = o.tank ? 110 : 26; g.addColorStop(0, b); g.addColorStop(0.35, a); g.addColorStop(1, b); X.fillStyle = g; X.beginPath(); X.roundRect(320, 410, 600, 300, q); X.fill(); X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.65)'; X.stroke(); if (!o.tank) { X.fillStyle = 'rgba(255,255,255,.75)'; X.fillRect(400, 390, 60, 20); X.fillRect(780, 390, 60, 20); }
      if (o.on > 0.02) for (i = 0; i < 5; i++) H.ray(X, 400 + i * 110, B - 34, 400 + i * 110, 664, HOT, 6 * o.on, F.t * 1.4 + i * 0.3, { amp: 9, len: 34 });
      at.forEach(function (x, k) { var bad = o.bad === k, an = -0.62 * o.sw[k], c = bad ? C.coral : C.mint; X.lineWidth = 13; X.strokeStyle = c; X.beginPath(); X.moveTo(x - 80, T); X.lineTo(x - 80 + 160 * Math.cos(an), T + 160 * Math.sin(an)); X.stroke(); F.dot(x - 80, T, 17, '#ffffff'); F.dot(x + 80, T, 17, bad ? C.coral : '#ffffff', { glow: bad ? 30 : 0 }); });
      X.restore(); F.text(o.name, 620, o.num === false ? 580 : 500, { s: 56, w: 800, a: 'center', al: o.al }); if (o.num !== false) F.text(deg(o.T), 620, 610, { s: 96, w: 800, a: 'center', al: o.al });
    }
    /* the temperature between two switch points: up while the wire is hot, down while it is not. w: seconds of one round */
    function saw(from, w, lo, hi) { var v = (((F.t - F.at(from)) / w) % 1 + 1) % 1, up = v < 0.5; return { T: up ? F.lerp(lo, hi, v / 0.5) : F.lerp(hi, lo, (v - 0.5) / 0.5), on: up }; }

    /* one day of the battery with a switch: n rounds between lo and hi */
    function day(lo, hi, n, al, u, col) {
      if (al <= 0) return; var x0 = 170, x1 = 1130, y = function (v) { return 800 - (v - 8) / 14 * 520; }, k, N = 600, v, t; X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(255,255,255,.06)'; X.fillRect(x0, 250, x1 - x0, 560); X.fillStyle = 'rgba(124,227,175,.16)'; X.fillRect(x0, y(hi), x1 - x0, y(lo) - y(hi)); X.strokeStyle = 'rgba(124,227,175,.8)'; X.lineWidth = 4; X.setLineDash([14, 12]); [lo, hi].forEach(function (z) { X.beginPath(); X.moveTo(x0, y(z)); X.lineTo(x1, y(z)); X.stroke(); }); X.setLineDash([]);
      X.strokeStyle = col; X.lineWidth = n > 20 ? 5 : 8; X.lineJoin = 'round'; X.lineCap = 'round'; X.beginPath(); for (k = 0; k <= N * u; k++) { v = k / N * n % 1; t = v < 0.45 ? F.lerp(lo, hi, v / 0.45) : F.lerp(hi, lo, (v - 0.45) / 0.55); X[k ? 'lineTo' : 'moveTo'](x0 + (x1 - x0) * k / N, y(t)); } X.stroke(); X.restore(); F.text(deg(lo), x0 - 24, y(lo) + 16 + (hi - lo < 2 ? 18 : 0), { s: 44, w: 700, c: C.mint, al: al }); F.text(deg(hi), x0 - 24, y(hi) + 16 - (hi - lo < 2 ? 18 : 0), { s: 44, w: 700, c: C.mint, al: al }); F.text('יממה אחת', (x0 + x1) / 2, 872, { s: 46, w: 600, a: 'center', c: C.dim, al: al });
    }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['מה שנכנס,', 'יוצא'], ['היום החם', 'והיום הקר'], ['בין שמש', 'לצל'], ['מחמם', 'ושני מתגים']];
    function parts(i, px, py, r, sh) {
      if (i === 0) { X.save(); X.translate(px, py); X.scale(r / 470, r / 470); X.translate(-615, -470); P.bath(F, 0.8, 1, 1, 1); X.restore(); }
      else if (i === 1) { mine(21, { d: 17, x: sh[0] + r * 0.42 / 1920, y: sh[1], stars: 0 }); mine(-12, { d: 17, x: sh[0] - r * 0.46 / 1920, y: sh[1], stars: 0, on: 0 }); }
      else if (i === 2) { X.save(); X.scale(2.5, 2.5); var q = r * 0.92 / 2.5; H.orbit(X, { x: px / 2.5 - q, y: py / 2.5 - q, w: 2 * q, h: 2 * q }, 100 + (F.t * 14) % 160, { k: 0.15, T: { body: 24, wing: 20, foil: 10, rad: 24 }, wing: 0, sun: 0 }, C); X.restore(); }
      else { X.save(); X.translate(px, py); X.scale(r / 560, r / 560); X.translate(-620, -430); loop({ sw: [0, 0.5 - 0.5 * Math.cos(F.t * 1.4)], bad: 0, T: 14, on: 0.5 + 0.5 * Math.cos(F.t * 1.4), name: '', num: false }); X.restore(); }
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.clip('ocean', { speed: 0.4 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 5 · נושא 5', ['מאזן החום', 'של הלוויין שלנו'], { y: 470, s: 104 });
      } },
      { a: 's0.in-1.2', fi: 0.9, draw: function () {
        var r = F.io('s0.out-0.4', null, 0.6); F.space(); mine(21, { x: -0.2, d: 4.9, earth: F.io('s0.in-0.4', null, 0.6), rad: r, a: 0.6 + 0.28 * Math.sin(Math.max(0, F.t - F.at('s0.rad-1.2')) * 1.7) * F.io('s0.rad-1.2', null, 0.6) });
        F.say('s0.in-0.9', 's0.out-0.3', ['מה נכנס'], { y: 470, s: 108, cs: [SUN] }); F.say('s0.out-0.1', 's0.sum-0.9', ['מה נכנס', 'מה יוצא'], { y: 470, s: 108, cs: [SUN, RED] }); F.say('s0.sum-0.5', 's0.rad-1.4', ['חשבון', 'אחד'], { y: 450, s: 120 }); F.say('s0.rad-1.0', 999, ['כמה גדול', 'המקרן?'], { y: 450, s: 108, cs: [null, C.sun] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('מאזן החום: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: the balance ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var T = key([['a1.sum-0.4', -14], ['a1.out+0.6', 14], ['a1.deg', 21]]), b = F.io('a1.sum-1.0', null, 0.8); F.space(); mine(b > 0 ? T : 21, { yaw: -54 + 5 * F.lin('a1-0.4', 'a3'), earth: F.io('a1.thirty-0.4', null, 0.6), rad: F.io('a1.rad-0.5', null, 0.6), leak: F.io('a1.blanket-0.4', null, 0.6) });
        F.say('a1+0.6', 'a1.two-0.9', ['כל מה שעובד', 'מייצר חום'], { y: 450, s: 88 }); F.num('a1.two-0.7', 'a1.thirty-0.4', '200', 'ואט מבפנים', { y: 540, s: 220, c: SUN }); F.say('a1.thirty-0.2', 'a1.sum-1.1', ['200 מבפנים', 'ועוד 30', 'מכדור הארץ'], { y: 410, s: 92, cs: [SUN, SUN] });
        tub(T, 200, 0.6, b, 0); tap('a1.sum-0.4', null, 'נכנסים 230 ואט'); hole('a1.rad-0.3', 'a1.out-0.6', 'החור: המקרן'); hole('a1.out-0.3', null, 'יוצאים 230 ואט'); read(T, F.io('a1.out', null, 0.6)); water('a1.sum+1.2', null, 'הטמפרטורה');
      } },
      { a: 'a2-0.4', fi: 0.5, draw: function () {
        var W = key([['a2.more-0.3', 200], ['a2.more+0.7', 300], ['a2.half-0.7', 300], ['a2.half+0.3', 200]]), a = key([['a2.half-0.6', 0.6], ['a2.half+0.5', 0.3], ['a2.large-1.0', 0.3], ['a2.large+0.2', 1.2], ['a2.ten-0.8', 1.2], ['a2.ten+0.5', 0.6]]), T = key([['a2.more-0.1', 21], ['a2.f47+0.5', 47], ['a2.half-0.3', 47], ['a2.f56+0.4', 56], ['a2.large-0.6', 56], ['a2.m12+0.4', -12], ['a2.ten-0.4', -12], ['a2.ten+1.8', 21]]);
        F.space(); mine(T, { yaw: -54 + 5 * F.lin('a1-0.4', 'a3'), a: a, earth: 1, leak: 1 }); tub(T, W, a, 1, F.io('a2.ten-0.4', null, 0.6)); read(T, 1); water('a2.name-0.5', 'a2.more-0.4', 'מאזן חום', 'יוצא בדיוק מה שנכנס');
        tap('a2-0.4', 'a2.more-0.4', 'נכנסים 230 ואט'); tap('a2.more-0.1', 'a2.half-0.8', 'עוד 100 ואט'); hole('a2-0.4', 'a2.more-0.4', 'יוצאים 230 ואט'); hole('a2.half-0.3', 'a2.large-1.1', 'חצי מקרן'); hole('a2.large-0.7', 'a2.ten-0.9', 'מקרן כפול'); water('a2.ten+0.2', null, 'טוב לסוללה');
      } },
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var u = F.lin('a3-0.4', 'b1'), op = F.go('a3.open-0.8', 'a3.open+1.8'), o = F.go('a3.open+0.8', 'a3.open+2.6'), g = F.go('a3.shuttle+1.2', 'a3.shuttle+2.4') * (1 - F.go('a3.inner-0.9', 'a3.inner')), peek = F.go('a3.inner-0.7', 'a3.inner+0.7');
        ship({ open: Math.max(op, 0.55 * peek), glass: g, heat: 0.75 * (1 - 0.85 * o), trap: F.go('a3.shuttle+1.8', 'a3.tiles-0.4') * (1 - F.go('a3.inner-0.9', 'a3.inner')), out: o, yaw: -56 + 22 * u, pitch: 34 + 12 * peek, dist: 14.8 }); F.shade('r', 0.45);
        F.say('a3.shuttle-0.6', 'a3.tiles-0.7', ['אלפי ואטים', 'של חום'], { y: 330, s: 88, cs: [HOT] }); F.say('a3.tiles-0.4', 'a3.inner-0.8', ['האריחים', 'משאירים אותו', 'בפנים'], { y: 330, s: 84 }); F.say('a3.inner-0.5', 'a3.open-1.4', ['המקרנים', 'בצד הפנימי', 'של הדלתות'], { y: 330, s: 84, cs: [C.sun] }); F.say('a3.open-1.0', 'a3.home-2.9', ['פותחים,', 'והחום יוצא'], { y: 330, s: 88, cs: [null, C.mint] }); F.say('a3.home-2.6', 'a3.end+0.8', ['לא נפתחו?', 'הביתה,', 'באותו יום'], { y: 330, s: 84, cs: [C.coral] });
        F.rule('a3.end+0.6', 999, ['הטמפרטורה נעצרת במקום', 'שבו יוצא בדיוק מה שנכנס.'], { s: 88, cs: [null, C.sun] });
      } },

      /* ---- part 2: the hot day and the cold day ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var W = key([['b1.left-0.7', 200], ['b1.left+0.5', 125]]), T = key([['b1.left+0.6', 21], ['b1.three+0.2', -3]]), b = F.io('b1.left-1.4', null, 0.8), on = 1 - F.go('b1.breaks+0.6', 'b1.breaks+1.6'); F.space(); mine(T, { yaw: -52 + 5 * F.lin('b1-0.4', 'b2'), on: on, earth: 0.7, leak: 0.7 });
        F.say('b1+0.2', 'b1.breaks-1.2', ['מקרן', 'ל-200 ואט'], { y: 450, s: 100, cs: [null, C.mint] }); F.say('b1.breaks-0.9', 'b1.breaks+1.2', ['תקלה.'], { y: 450, s: 120, c: C.coral }); F.say('b1.safe-0.7', 'b1.left-0.8', ['מצב בטוח'], { y: 400, s: 116, c: C.sun }); F.say('b1.breaks+1.4', 'b1.left-0.8', ['המחשב מכבה', 'כמעט הכול,', 'ומחכה לעזרה.'], { y: 540, s: 72 });
        tub(T, W, 0.6, b, F.io('b1.same+0.6', null, 0.6)); tap('b1.left-0.6', null, 'נשארו 125 ואט'); hole('b1.same-0.5', null, 'אותו חור'); read(T, b);
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () { F.space(); mine(-3, { on: 0, x: -0.2, d: 4.9 }); P.thermo(F, 1330, 250, 560, -3, { lo: -20, hi: 40, ok: [10, 30], s: 100 }); F.say('b2', 'b2.fuel-0.5', ['אי אפשר', 'לטעון', 'את הסוללה'], { y: 350, s: 72, cs: [C.coral, C.coral] }); F.say('b2.fuel-0.2', 999, ['והדלק קופא', 'כבר ב-2°'], { y: 390, s: 72, cs: [null, C.ice] }); } },
      { a: 'b2.days-0.8', fi: 0.9, draw: function () {
        F.space(); var h = F.io('b2.hot-0.3', null, 0.6), c = F.io('b2.cold-0.3', null, 0.6), e = F.io('b2.every-3.6', null, 0.7); duo(0.6, 0, { num: 0 });
        F.text('הכול עובד,', 1410, 850, { s: 60, w: 700, a: 'center', al: h }); F.text('והציפוי זקן', 1410, 922, { s: 60, w: 700, a: 'center', al: h }); F.text('מצב בטוח,', 470, 850, { s: 60, w: 700, a: 'center', al: c }); F.text('והציפוי חדש', 470, 922, { s: 60, w: 700, a: 'center', al: c });
        if (e > 0) { X.save(); X.globalAlpha *= e; F.arrow([990, 830], [1110, 830], C.mint, 9); F.arrow([890, 830], [770, 830], C.mint, 9); X.restore(); F.text('וכל יום שביניהם', 940, 920, { s: 54, w: 700, a: 'center', c: C.mint, al: e }); }
      } },
      { a: 'b3-0.4', fi: 0.6, draw: function () {
        var a = key([['b3.small-0.4', 0.6], ['b3.small+1.0', 0.4], ['b3.big-0.6', 0.4], ['b3.big+0.8', 1.0], ['b3.heaters-3.6', 1.0], ['b3.heaters-2.4', 0.6]]), h = key([['b3.heaters-0.1', 0], ['b3.watts+0.8', 37]]); F.space(); duo(a, h, { num: 1 });
        [['b3.small-0.3', 'b3.big-0.7', 'מקרן קטן'], ['b3.big-0.4', 'b3.heaters-3.7', 'מקרן גדול'], ['b3.heaters-3.3', 'b3.heaters-0.6', 'מקרן ליום החם']].forEach(function (k) { F.text(k[2], 940, 880, { s: 64, w: 800, a: 'center', c: C.sun, al: F.io(k[0], k[1], 0.4, 0.3) }); }); F.text('ומחממים:', 940, 840, { s: 60, w: 800, a: 'center', c: HOT, al: F.io('b3.heaters-0.2', 'b3.end+0.8', 0.4, 0.4) }); F.text('37 ואט', 940, 916, { s: 72, w: 800, a: 'center', c: HOT, al: F.io('b3.watts-0.2', 'b3.end+0.8', 0.4, 0.4) });
        F.rule('b3.end+0.6', 999, ['מקרן ליום החם,', 'מחממים ליום הקר.'], { s: 96, cs: [SUN, C.ice] });
      } },

      /* ---- part 3: one orbit ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        var p = key([['c1-0.4', 20], ['c1.sun+1', 60], ['c1.shadow-0.4', 112], ['c1.thin-0.4', 170]]), sh = p > 116; F.space(); X.save(); X.scale(2.5, 2.5); H.orbit(X, { x: 24, y: 36, w: 350, h: 350 }, p, { k: 0.15, T: { body: 24, wing: sh ? -20 : 49, foil: 10, rad: 24 }, wing: 0, sun: 0 }, C); X.restore();
        F.say('c1.orbit-0.4', 'c1.sun-0.8', ['הקפה', 'אחת'], { y: 450, s: 110 }); F.say('c1.sun-0.5', 'c1.shadow-0.8', ['בערך שעה', 'באור השמש'], { y: 450, s: 96, cs: [null, SUN] }); F.say('c1.shadow-0.5', 999, ['35 דקות', 'בצל'], { y: 450, s: 96, cs: [null, C.ice] });
      } },
      { a: 'c1.thin-0.9', fi: 0.9, draw: function () {
        var w = key([['c1.thin-0.9', 70], ['c1.down-0.2', 117], ['c1.low+0.7', 238], ['c1.rise-0.2', 244], ['c1.end+0.8', 300]]), T = key([['c1.down-0.1', 49], ['c1.low+0.6', -97], ['c1.rise', -97], ['c1.end', 49]]); F.space(); lap(w, T);
        F.say('c1.thin-0.3', 'c1.down-0.6', ['הכנפיים דקות', 'כמו קרטון'], { y: 450, s: 84 }); F.num('c1.down-0.4', 'c1.rise+0.6', function () { return deg(T); }, 'הכנפיים', { y: 560, s: 230, c: tc(T) }); F.say('c1.rise+0.9', 999, ['ושוב,', 'כמעט 15 פעמים', 'ביממה'], { y: 410, s: 84, cs: [null, C.sun] });
      } },
      { a: 'c2-0.4', fi: 0.8, draw: function () {
        var w = (300 + 15 * (F.t - F.at('c2-0.4'))) % 360, q = F.clamp((w > 180 ? w - 244 : w + 116) / 40) - F.clamp((w > 180 ? 0 : w - 117) / 60); F.space(); lap(w, F.lerp(-97, 49, F.clamp(w > 117 && w < 244 ? 1 - (w - 117) / 60 : q))); F.num('c2.body-0.4', 999, '0.5°', 'כל השינוי בגוף', { y: 560, s: 230, c: C.mint });
      } },
      { a: 'c2.wide-3.2', fi: 0.9, draw: function () {
        var u = F.lin('c2.wide+0.2', 'c2.time-1.2'); F.space(); pool(1500, 150, 0.94 * Math.pow(1 - u, 1.5) + 0.02, 'הכנפיים', C.ice, F.io('c2.wide-2.6', null, 0.6)); pool(670, 1060, 1 - 0.035 * u, 'הגוף', C.mint, F.io('c2.wide-2.9', null, 0.6)); F.text('35 דקות בצל', 960, 220, { s: 60, w: 700, a: 'center', al: F.io('c2.wide+0.2', null, 0.5) });
      } },
      { a: 'c2.time-0.8', fi: 0.9, draw: function () { F.photo('ch6/night-dish', { z: [1.04, 1.12], dim: 0.15 }); F.shade('r', 0.66); F.say('c2.time-0.4', 'c2.day-1.4', ['והכובד', 'נותן זמן'], { y: 450, s: 96, cs: [null, C.sun] }); F.say('c2.day-1.0', 'c2.fix-1.3', ['כמעט', 'יממה'], { y: 460, s: 140, cs: [null, C.sun] }); F.say('c2.fix-1.0', 'c2.end+0.8', ['מוצאים', 'את התקלה,', 'ומתקנים'], { y: 410, s: 92, cs: [null, null, C.mint] }); F.rule('c2.end+0.6', 999, ['חלק דק מרגיש כל הקפה.', 'גוף כבד נותן זמן לתקן.'], { s: 88, cs: [null, C.sun] }); } },

      /* ---- part 4: a heater and its switch ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () {
        var T = key([['d1.thermo', 12], ['d1.ten-0.2', 10], ['d1.ten+0.8', 10], ['d1.fourteen', 14], ['d1.fourteen+0.8', 14], ['d1.end+1.6', 11]]), on = F.t < F.at('d1.thermo-1') ? F.io('d1.heater+0.8', 'd1.thermo-1.2', 0.6, 0.6) : F.io('d1.ten+0.3', 'd1.fourteen+0.5', 0.5, 0.5), sw = F.t < F.at('d1.thermo-1') ? 1 - F.go('d1.heater+0.4', 'd1.heater+0.9') + F.go('d1.thermo-1.6', 'd1.thermo-1.1') : 1 - F.go('d1.ten-0.1', 'd1.ten+0.4') + F.go('d1.fourteen+0.1', 'd1.fourteen+0.6'); F.space(); loop({ sw: [F.clamp(sw)], bad: -1, T: T, on: on, name: 'הסוללה' });
        F.say('d1.heater-0.2', 'd1.thermo-0.9', ['מחמם:', 'חוט דק'], { y: 450, s: 100, cs: [HOT] }); F.term('d1.thermo-0.6', 'd1.ten-0.4', 'תרמוסטט', ['מתג שמרגיש', 'את הטמפרטורה.'], { y: 430, s: 108 }); F.say('d1.ten-0.1', 'd1.fourteen-0.5', [deg(10) + ' נסגר,', 'והחוט מתחמם'], { y: 450, s: 80, cs: [C.ice, HOT] }); F.say('d1.fourteen-0.2', 'd1.end-1.9', [deg(14) + ' נפתח,', 'והחוט מתקרר'], { y: 450, s: 80, cs: [C.mint] }); F.say('d1.end-1.6', 999, ['בלי מחשב,', 'בלי תוכנה'], { y: 450, s: 88 });
      } },
      { a: 'd2-0.4', fi: 0.9, draw: function () {
        F.space(); var a = F.io('d2-0.3', 'd2.four-1.8', 0.6, 0.4), b = F.io('d2.four-1.4', 'd2.mid-0.9', 0.6, 0.4), c = F.io('d2.mid-0.5', null, 0.6); day(10, 11, 40, a, F.lin('d2.gap+0.6', 'd2.forty+0.6'), C.coral); day(10, 20, 4, b, F.lin('d2.four-1.2', 'd2.four+1.0'), C.sun); day(10, 14, 10, c, F.lin('d2.mid-0.3', 'd2.mid+1.4'), C.mint);
        F.say('d2.gap-0.1', 'd2.forty-1.0', ['הפרש של', 'מעלה אחת'], { y: 450, s: 88 }); F.num('d2.forty-0.6', 'd2.four-1.4', '40', 'פעם ביממה', { y: 540, s: 230, c: C.coral }); F.say('d2.forty+1.1', 'd2.four-1.4', ['והמתג נשחק'], { y: 760, s: 60, c: C.dim }); F.num('d2.four-0.8', 'd2.mid-1.0', '4', 'פעמים ביממה', { y: 540, s: 230, c: C.sun }); F.say('d2.waste-0.4', 'd2.mid-1.0', ['אבל מבזבז חשמל'], { y: 760, s: 60, c: C.dim }); F.num('d2.mid+0.2', 999, '10', 'פעמים ביממה', { y: 540, s: 230, c: C.mint });
      } },
      { a: 'd3-0.4', fi: 0.9, draw: function () {
        var st = F.t > F.at('d3.stuck-0.3'), tk = F.go('d3.apollo-0.6', 'd3.apollo'), hot = F.go('d3.closed', 'd3.burned'), burn = F.go('d3.hours+0.8', 'd3.burned+0.5'); F.space(); if (tk < 1) loop({ sw: [0], bad: st ? 0 : -1, T: 14, on: 1, name: 'הסוללה', num: false, al: 1 - tk }); if (tk > 0) loop({ sw: [F.t < F.at('d3.volts') ? 0.0 : 0], bad: F.t > F.at('d3.closed-0.4') ? 0 : -1, T: 14 + 110 * hot, on: F.go('d3.volts-0.6', 'd3.volts'), burn: burn, name: 'מכל חמצן', num: false, tank: true, al: tk });
        F.say('d3.stuck-0.5', 'd3.apollo-0.8', ['ואם המתג', 'נתקע?'], { y: 450, s: 100, cs: [null, C.coral] }); F.say('d3.apollo-0.4', 'd3.volts-1.9', ['לפני הטיסה', 'של אפולו 13'], { y: 450, s: 84, cs: [null, C.sun] }); F.say('d3.volts-1.5', 'd3.closed-1.2', ['מתח', 'גבוה מדי'], { y: 450, s: 96, cs: [null, C.coral] }); F.say('d3.closed-0.8', 'd3.hours-0.8', ['המתג נתקע', 'סגור'], { y: 450, s: 92, cs: [null, C.coral] }); F.say('d3.hours-0.4', 999, ['8 שעות חימום,', 'והבידוד נשרף'], { y: 450, s: 80, cs: [HOT] });
      } },
      { a: 'd3.boom-1.7', fi: 0.8, draw: function () { F.photo('film/apollo13-sm.jpg', { z: [1.02, 1.12], flat: true }); F.shade('r', 0.4); F.say('d3.boom-0.6', 999, ['המכל', 'התפוצץ'], { y: 450, s: 100, cs: [null, C.coral] }); } },
      { a: 'd3.pair-0.9', fi: 0.8, draw: function () { F.space(); var o = F.go('d3.off-0.6', 'd3.off+0.1'), s = F.t > F.at('d3.off-2.6'); loop({ sw: [0, o], bad: s ? 0 : -1, T: 14, on: 1 - o, name: 'הסוללה', num: false }); F.say('d3.pair-0.4', 'd3.off-2.8', ['שני מתגים,', 'אחד אחרי השני'], { y: 450, s: 80, cs: [C.mint] }); F.say('d3.off-2.4', 'd3.end+0.8', ['אחד נתקע?', 'השני מכבה'], { y: 450, s: 88, cs: [C.coral, C.mint] }); F.rule('d3.end+0.6', 999, ['מתג אחד יכול להיתקע.', 'השני עדיין מכבה.'], { s: 92, cs: [null, C.sun] }); } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var on = lamps('r1'), lit = -1; on.forEach(function (v, i) { if (v > 0.2) lit = i; }); F.space(); F.windows(on, { wait: F.io('r1', null, 0.8), names: NAMES, lit: lit, y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        F.space(); var u = F.io('r2.sim-0.8', 'r2.guess-0.6', 0.7, 0.5), g = F.io('r2.guess-0.3', null, 0.7), T = key([['r2.guess+0.4', 21], ['r2.guess+4', 47]]); if (u > 0) { X.save(); X.globalAlpha *= u; F.sim('t5-balance', { box: [200, 90, 1504, 846], st: [['r2.sim-0.8', { q: 200, a: 0.6, now: 1 }], ['r2.sim+2.2', { q: 200, a: 0.6 }], ['r2.sim+4.2', { q: 200, a: 0.3 }], ['r2.sim+6.4', { q: 200, a: 0.3 }], ['r2.sim+8', { q: 200, a: 0.8 }]] }); X.restore(); }
        F.title('r2.turn-0.4', 'r2.sim-0.9', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        if (g > 0) { X.save(); X.globalAlpha *= g; mine(T, { x: -0.21, d: 4.9 }); read(T, 1, 290, 900); X.restore(); } F.say('r2.guess-0.1', 'r2.back-2.2', ['עוד 100 ואט:', '47 מעלות'], { y: 450, s: 88, cs: [SUN, HOT] }); F.say('r2.back-1.8', 999, ['איזה מקרן', 'יחזיר ל-21°?'], { y: 330, s: 80, cs: [null, C.mint] }); F.say('r2.back+1.0', 999, ['קצת יותר גדול?', 'גדול פי 1.5?', 'גדול פי 3?'], { y: 620, s: 66, w: 600 });
      } }
    ];
  }
});

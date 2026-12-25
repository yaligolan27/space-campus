/* Chapter 5, topic 3: how much heat goes out of a body, and at what temperature it stops. Four parts, each with the name of the step that follows it in the
   topic: everything shines, a little hotter is much more radiation, where the temperature stops, and heavy or thin. The idea always comes first; the shield
   of Parker near the Sun and the first wings of Hubble are examples. Voice alone: no music and no effects under words. */
FILM({
  name: 'גוף שחור, והטמפרטורה שבה הוא נעצר',
  about: 'גוף שחור, והטמפרטורה שבה הוא נעצר: למה הכול זוהר, למה קצת יותר חם הוא הרבה יותר קרינה, איפה הטמפרטורה נעצרת, ולמה דבר דק מתחמם מהר ודבר כבד לאט',
  sources: ['NASA MSFC: Electrostatic Levitator (0004411)', 'Johns Hopkins APL: Parker Solar Probe Makes History With Closest Pass to the Sun, 27.12.2024', 'NASA SVS 14865: תמונות מתוך האטמוספרה של השמש', 'NASA: Hubble Servicing Mission 1', 'NASA NTRS 19970004940: Solar-Array-Induced Disturbance of the Hubble Space Telescope Pointing System', 'NASA/Johns Hopkins APL/Carnegie Institution of Washington: Mercury (PIA15162)'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    wispr: { url: 'https://svs.gsfc.nasa.gov/vis/a010000/a014800/a014865/14865_WISPR_12252025.mp4', a: 0, d: 5.6, crop: '960:540:0:330', credit: 'NASA/Johns Hopkins APL/Naval Research Lab' },
    way: { url: 'https://images-assets.nasa.gov/video/GSFC_20180720_Parker_m12911_trailer.en_US/GSFC_20180720_Parker_m12911_trailer.en_US~orig.mp4', a: 21.6, d: 5.6, credit: 'NASA Goddard' },
    face: { url: 'https://images-assets.nasa.gov/video/GSFC_20180720_Parker_m12911_trailer.en_US/GSFC_20180720_Parker_m12911_trailer.en_US~orig.mp4', a: 28.2, d: 4.4, credit: 'NASA Goddard' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 3 · חלק 1 מתוך 4', 'הכול זוהר'], ['b1-0.4', 'נושא 3 · חלק 2 מתוך 4', 'קצת יותר חם, הרבה יותר קרינה'], ['c1-0.4', 'נושא 3 · חלק 3 מתוך 4', 'איפה הטמפרטורה נעצרת'], ['c4-0.4', 'נושא 3 · חלק 3 מתוך 4 · דוגמה', 'החללית פארקר, ליד השמש'],
    ['d1-0.4', 'נושא 3 · חלק 4 מתוך 4', 'כבד או דק'], ['d3-0.4', 'נושא 3 · חלק 4 מתוך 4 · דוגמה', 'הכנפיים הראשונות של האבל'], ['r1-0.4', 'נושא 3 · גוף שחור, והטמפרטורה שבה הוא נעצר', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', "Topic three: a black body, and the temperature where it stops. In topic two we saw where heat |in| comes in. Now we'll see how much |out| goes out, and where the temperature |stop| stops. To keep it simple, we start with a |black| black body: a body that takes in all the light that hits it.",
      'נושא שלוש: גוף שחור, והטמפרטורה שבה הוא נעצר. בנושא שתיים ראינו מאיפה |in| נכנס חום. עכשיו נראה כמה חום |out| יוצא, ואיפה הטמפרטורה |stop| נעצרת. כדי שיהיה פשוט, נתחיל |black| מגוף שחור: גוף שקולט את כל האור שפוגע בו.', 1.0,
      'נושא 3: גוף שחור, והטמפרטורה שבה הוא נעצר. בנושא 2 ראינו מאיפה נכנס חום. עכשיו נראה כמה חום יוצא, ואיפה הטמפרטורה נעצרת. כדי שיהיה פשוט, נתחיל מגוף שחור: גוף שקולט את כל האור שפוגע בו.'],
    ['s1', 'There are four parts. |one| First, everything that is warm shines. |two| Then, a little hotter means much more radiation. |three| After that, where the temperature stops. |four| And finally, why a heavy body changes slowly.',
      'בסרטון יש ארבעה חלקים. |one| קודם, למה כל דבר חם זוהר. |two| אחר כך, למה גוף קצת יותר חם שולח הרבה יותר חום. |three| אחרי זה, איפה הטמפרטורה נעצרת. |four| ולבסוף, למה גוף כבד משתנה לאט.', 1.2],
    ['a1', 'In this NASA |lab| laboratory, a tiny metal ball floats in a chamber without air. A laser heats it until it glows: first dark |red| red, then orange, then yellow. The rule is simple: the |hotter| hotter a body is, the |shorter| shorter the waves of its light. On the |sun| Sun, at five and a half thousand degrees, the strongest waves are exactly the light that our eyes can see.',
      'במעבדה הזאת |lab| של נאסא, כדור מתכת זעיר מרחף בתא בלי אוויר. לייזר מחמם אותו עד שהוא זוהר: קודם |red| באדום כהה, אחר כך בכתום, ואז בצהוב. הכלל פשוט: |hotter| ככל שגוף חם יותר, הגלים של האור שלו |shorter| קצרים יותר. בשמש, |sun| בחמשת אלפים וחמש מאות מעלות, הגלים החזקים ביותר הם בדיוק האור שהעין שלנו רואה.', 1.0,
      'במעבדה הזאת של נאס"א, כדור מתכת זעיר מרחף בתא בלי אוויר. לייזר מחמם אותו עד שהוא זוהר: קודם באדום כהה, אחר כך בכתום, ואז בצהוב. הכלל פשוט: ככל שגוף חם יותר, הגלים של האור שלו קצרים יותר. בשמש, ב-5,500 מעלות, הגלים החזקים ביותר הם בדיוק האור שהעין שלנו רואה.'],
    ['a2', "But a body doesn't have to be red-hot to shine. |you| You are shining right now. At thirty-seven degrees, your waves are about |twenty| twenty times longer than the eye can see. This light is called |infrared| infrared, and everything around us shines in it: the wall, the table, and also the |sat| satellite.",
      'אבל גוף לא צריך להיות לוהט כדי לזהור. |you| גם אתם זוהרים, ממש עכשיו. בשלושים ושבע מעלות, הגלים שלכם ארוכים |twenty| פי עשרים בערך ממה שהעין רואה. לאור הזה קוראים |infrared| תת-אדום, וכל מה שסביבנו זוהר בו: הקיר, השולחן, |sat| וגם הלוויין.', 4.0,
      'אבל גוף לא צריך להיות לוהט כדי לזהור. גם אתם זוהרים, ממש עכשיו. ב-37 מעלות, הגלים שלכם ארוכים פי 20 בערך ממה שהעין רואה. לאור הזה קוראים תת-אדום, וכל מה שסביבנו זוהר בו: הקיר, השולחן, וגם הלוויין.'],
    ['b1', "Now, how much heat goes out? Let's warm the |rad| radiator of our satellite from twenty degrees to sixty. That |sounds| sounds three times as hot. But zero degrees is not the real zero. The |zero| real zero is minus two hundred and seventy-three, and nothing can be colder. When we count from there, the radiator is only fourteen |percent| percent hotter. This way of counting is called |kelvin| Kelvin.",
      'ועכשיו, כמה חום יוצא? נחמם את המקרן |rad| של הלוויין שלנו מעשרים מעלות לשישים. זה |sounds| נשמע פי שלושה יותר חם. אבל אפס מעלות הוא לא האפס האמיתי. |zero| האפס האמיתי הוא מינוס מאתיים שבעים ושלוש, ושום דבר לא יכול להיות קר יותר. כשסופרים משם, המקרן חם יותר |percent| רק בארבעה עשר אחוז. לספירה הזאת קוראים |kelvin| קלווין.', 1.2,
      'ועכשיו, כמה חום יוצא? נחמם את המקרן של הלוויין שלנו מ-20 מעלות ל-60. זה נשמע פי שלושה יותר חם. אבל אפס מעלות הוא לא האפס האמיתי. האפס האמיתי הוא מינוס 273, ושום דבר לא יכול להיות קר יותר. כשסופרים משם, המקרן חם יותר רק ב-14 אחוז. לספירה הזאת קוראים קלווין.'],
    ['b2', "And here's the surprise. Only fourteen percent hotter, but the radiator sends out sixty-seven percent |more| more heat. That's because the radiation grows with the |fourth| fourth power of the temperature. This is the Stefan-Boltzmann |law| law. You don't have to calculate it by hand, only to remember: a little hotter, much more radiation.",
      'וכאן מגיעה ההפתעה. המקרן חם יותר רק בארבעה עשר אחוז, אבל הוא שולח |more| שישים ושבעה אחוז יותר חום. זה קורה כי הקרינה גדלה לפי הטמפרטורה |fourth| בחזקת ארבע. זה |law| חוק סטפן בולצמן. לא צריך לחשב אותו ביד, רק לזכור: קצת יותר חם, והרבה יותר קרינה.', 1.0,
      'וכאן מגיעה ההפתעה. המקרן חם יותר רק ב-14 אחוז, אבל הוא שולח 67 אחוז יותר חום. זה קורה כי הקרינה גדלה לפי הטמפרטורה בחזקת ארבע. זה חוק סטפן-בולצמן. לא צריך לחשב אותו ביד, רק לזכור: קצת יותר חם, והרבה יותר קרינה.'],
    ['b3', "That's why a hot radiator can be |small| small. The |tx| transmitter is allowed to reach sixty degrees, so a small panel is enough. The |battery| battery has to stay at about twenty, so it needs a larger panel for about the same heat.",
      'לכן מקרן חם יכול להיות |small| קטן. למשדר מותר |tx| להגיע לשישים מעלות, ולכן מספיק לו לוח קטן. הסוללה |battery| חייבת להישאר סביב עשרים, ולכן היא צריכה לוח גדול יותר, בשביל בערך אותו חום.', 5.0,
      'לכן מקרן חם יכול להיות קטן. למשדר מותר להגיע ל-60 מעלות, ולכן מספיק לו לוח קטן. הסוללה חייבת להישאר סביב 20, ולכן היא צריכה לוח גדול יותר, בשביל בערך אותו חום.'],
    ['c1', "Now let's put the two together. The black ball floats in the |sun| sunlight. Light comes in all the time, so it warms up. But the warmer it gets, the |more| more it sends out. It's like the |bath| bath from the opening film: the water rises, until as much goes out as comes in. And there the temperature |stops| stops, by itself. This is the |eq| equilibrium temperature.",
      'עכשיו נחבר את השניים. הכדור השחור מרחף |sun| באור השמש. אור נכנס כל הזמן, ולכן הכדור מתחמם. אבל ככל שהוא מתחמם, |more| הוא שולח החוצה יותר. זה כמו |bath| באמבטיה מסרטון הפתיחה: המים עולים, עד שיוצא בדיוק מה שנכנס. ושם |stops| הטמפרטורה נעצרת, מעצמה. זאת |eq| טמפרטורת שיווי המשקל.', 1.4],
    ['c2', "Where does it stop? At our distance from the Sun, a black ball stops at |five| five degrees. Near |mercury| Mercury, where the light is much stronger, at a hundred and seventy-three. Near |jupiter| Jupiter, at minus a hundred and fifty-one.",
      'איפה היא נעצרת? במרחק שלנו מהשמש, כדור שחור נעצר |five| על חמש מעלות. ליד |mercury| כוכב חמה, ששם האור חזק בהרבה, על מאה שבעים ושלוש. ליד |jupiter| צדק, על מינוס מאה חמישים ואחת.', 1.0,
      'איפה היא נעצרת? במרחק שלנו מהשמש, כדור שחור נעצר על 5 מעלות. ליד כוכב חמה, ששם האור חזק בהרבה, על 173. ליד צדק, על מינוס 151.'],
    ['c3', 'The |shape| shape matters too. A flat wall that faces the Sun, with insulation behind it, sends heat out to |side| one side only. So it stops much higher, at a hundred and |flat| twenty. This is how the bare wall of |sky| Skylab got so hot.',
      'גם |shape| הצורה משנה. דופן שטוחה שפונה{ponah} אל השמש, עם בידוד מאחור, פולטת חום רק |side| לצד אחד. לכן היא נעצרת הרבה יותר גבוה, |flat| על מאה ועשרים. כך התחממה |sky| הדופן החשופה של סקיילאב.', 1.0,
      'גם הצורה משנה. דופן שטוחה שפונה אל השמש, עם בידוד מאחור, פולטת חום רק לצד אחד. לכן היא נעצרת הרבה יותר גבוה, על 120. כך התחממה הדופן החשופה של Skylab.'],
    ['c4', "Here is an |parker| example. In December twenty twenty-four, the Parker spacecraft passed six million kilometers from the Sun. The |light| light there is almost five hundred times stronger than here. And still, its shield stopped at about a |thousand| thousand degrees. That's the |fourth| fourth power at work: at a thousand degrees the shield glows so strongly, that everything that comes in goes out again.",
      'הנה דוגמה. |parker| בדצמבר אלפיים עשרים וארבע עברה החללית פארקר במרחק שישה מיליון קילומטרים מהשמש. |light| האור שם חזק כמעט פי חמש מאות מאשר אצלנו. ובכל זאת, המגן שלה נעצר |thousand| על אלף מעלות בערך. זאת |fourth| החזקה הרביעית: באלף מעלות המגן זוהר כל כך חזק, שכל מה שנכנס יוצא בחזרה.', 3.6,
      'הנה דוגמה. בדצמבר 2024 עברה החללית פארקר במרחק 6 מיליון ק"מ מהשמש. האור שם חזק כמעט פי 500 מאשר אצלנו. ובכל זאת, המגן שלה נעצר על 1,000 מעלות בערך. זאת החזקה הרביעית: ב-1,000 מעלות המגן זוהר כל כך חזק, שכל מה שנכנס יוצא בחזרה.'],
    ['d1', 'We know where the temperature stops. How |fast| fast it gets there depends on the mass. A |thin| thin plate, one millimeter, can hardly store any heat. On every orbit it climbs to sixty-nine degrees in the sunlight, and falls to minus |eighty| eighty in the shadow. A |thick| thick plate, five centimeters, gets the same light and the same shadow, and changes by only |fourteen| fourteen degrees. This is called heat |cap| capacity.',
      'אנחנו יודעים איפה הטמפרטורה נעצרת. |fast| כמה מהר היא מגיעה לשם, תלוי במסה. לוח |thin| דק, של מילימטר אחד, כמעט לא יכול לאגור חום. בכל הקפה{hakafa} הוא מגיע בשמש לשישים ותשע מעלות, ובצל הוא יורד |eighty| למינוס שמונים. לוח |thick| עבה, של חמישה סנטימטרים, מקבל אותו אור ואותו צל, ומשתנה |fourteen| רק בארבע עשרה מעלות. לזה קוראים |cap| קיבול חום.', 1.2,
      'אנחנו יודעים איפה הטמפרטורה נעצרת. כמה מהר היא מגיעה לשם, תלוי במסה. לוח דק, של מילימטר אחד, כמעט לא יכול לאגור חום. בכל הקפה הוא מגיע בשמש ל-69 מעלות, ובצל הוא יורד למינוס 80. לוח עבה, של 5 סנטימטרים, מקבל אותו אור ואותו צל, ומשתנה רק ב-14 מעלות. לזה קוראים קיבול חום.'],
    ['d2', 'Our satellite has both. The |wings| wings are thin, so on every orbit they go from forty-nine degrees to |seven| minus ninety-seven. The |body| body weighs four hundred kilograms, and hardly notices that the Sun has set. But every time, the thin parts |stretch| stretch and shrink, and after |many| thousands of orbits, a weak joint breaks.',
      'בלוויין שלנו יש גם וגם. |wings| הכנפיים דקות, ולכן בכל הקפה{hakafa} הן עוברות מארבעים ותשע מעלות |seven| למינוס תשעים ושבע. הגוף |body| שוקל ארבע מאות קילוגרם, והוא כמעט לא מרגיש שהשמש שקעה. אבל בכל פעם החלקים הדקים |stretch| מתרחבים ומתכווצים, ואחרי |many| אלפי הקפות, חיבור חלש נשבר.', 1.0,
      'בלוויין שלנו יש גם וגם. הכנפיים דקות, ולכן בכל הקפה הן עוברות מ-49 מעלות למינוס 97. הגוף שוקל 400 ק"ג, והוא כמעט לא מרגיש שהשמש שקעה. אבל בכל פעם החלקים הדקים מתרחבים ומתכווצים, ואחרי אלפי הקפות, חיבור חלש נשבר.'],
    ['d3', 'Here is an |hubble| example. The first wings of the Hubble telescope were thin and light. Every time it came out of the |shadow| shadow, the wings warmed up quickly, bent, and |shook| shook. The telescope shook with them, and sometimes it lost its target. In |three| nineteen ninety-three, astronauts gave it new wings.',
      'הנה דוגמה. |hubble| הכנפיים הראשונות של טלסקופ האבל היו דקות וקלות. בכל פעם שהטלסקופ יצא |shadow| מהצל, הכנפיים התחממו מהר, התכופפו |shook| ורעדו. הטלסקופ רעד איתן, ולפעמים איבד את המטרה שלו. |three| בשנת אלף תשע מאות תשעים ושלוש האסטרונאוטים החליפו לו כנפיים.', 3.6,
      'הנה דוגמה. הכנפיים הראשונות של טלסקופ האבל היו דקות וקלות. בכל פעם שהטלסקופ יצא מהצל, הכנפיים התחממו מהר, התכופפו ורעדו. הטלסקופ רעד איתן, ולפעמים איבד את המטרה שלו. בשנת 1993 האסטרונאוטים החליפו לו כנפיים.'],
    ['r1', "Let's go over it once more. |one| Everything warm shines, and the hotter it is, the shorter its waves. |two| A little hotter, and much more heat goes out. |three| A body in sunlight warms up, until what goes out is what comes in. |four| And the heavier it is, the slower it changes.",
      'נסכם. |one| כל דבר חם זוהר, וככל שהוא חם יותר, הגלים שלו קצרים יותר. |two| קצת יותר חם, והרבה יותר חום יוצא. |three| גוף באור השמש מתחמם, עד שיוצא ממנו מה שנכנס. |four| וככל שהוא כבד יותר, הוא משתנה לאט יותר.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you choose the temperature of a ball, and see which light it sends out. Before you start, try to guess: |guess| the wire in an old light bulb is at about two and a half thousand degrees. Is most of its light visible, or infrared?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| בוחרים טמפרטורה לכדור, ורואים איזה אור הוא שולח. לפני שמתחילים, נסו לנחש: |guess| החוט בתוך נורת להט ישנה חם בערך אלפיים וחמש מאות מעלות. האם רוב האור שלו נראה לעין, או תת-אדום?', 1.4,
      'ועכשיו תורכם. בהדגמה הראשונה בוחרים טמפרטורה לכדור, ורואים איזה אור הוא שולח. לפני שמתחילים, נסו לנחש: החוט בתוך נורת להט ישנה חם בערך 2,500 מעלות. האם רוב האור שלו נראה לעין, או תת-אדום?']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, H = window.Heat, P = window.Parts, X = F.x, D = Math.PI / 180, RED = '#ff9447', SUN = '#ffd36b', IR = '#e0648a';
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + th(Math.abs(v)) + '°\u2069'; }
    function th(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, ','); }
    function cover(name, x, y, r, z, ax, ay) { var im = F.img(name); if (!im) return; var k = 2 * r / Math.min(im.naturalWidth, im.naturalHeight) * (z || 1.04), w = im.naturalWidth * k, h = im.naturalHeight * k; X.imageSmoothingQuality = 'high'; X.drawImage(im, x - r - (w - 2 * r) * (ax == null ? 0.5 : ax), y - r - (h - 2 * r) * (ay == null ? 0.5 : ay), w, h); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }
    function mix(a, b, u) { return '#' + a.map(function (v, j) { var x = Math.round(v + (b[j] - v) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }

    /* ---- light of a hot body: the law of Planck ---- */
    function planck(um, T) { return 1 / (Math.pow(um, 5) * (Math.exp(Math.min(700, 14387.8 / (um * T))) - 1)); }
    var BAND = ['#6a3df0', '#2f6bff', '#19c3d8', '#33d06a', '#ffe14a', '#ff8a2a', '#e8302a'];
    function wave(um) { return 990 + 800 * Math.log(um / 0.2) / Math.log(200); }
    /* the light of a body at T kelvin, sorted by the length of its waves: short on the left. The coloured band is what the eye sees */
    function spectrum(T, al) {
      if (al <= 0) return; var y0 = 350, y1 = 770, pk = 2898 / T, m = planck(pk, T), k, x, q0 = F.clamp((T - 760) / 260), c = mix([224, 100, 138], tint(T), q0); X.save(); X.globalAlpha *= al;
      BAND.forEach(function (q, i) { var a = wave(0.38), b = wave(0.75); X.save(); X.globalAlpha *= 0.6; X.fillStyle = q; X.fillRect(a + (b - a) * i / 7, y0, (b - a) / 7 + 0.6, y1 - y0); X.restore(); });
      X.beginPath(); X.moveTo(990, y1); for (k = 0; k <= 200; k++) { x = 0.2 * Math.pow(200, k / 200); X.lineTo(wave(x), y1 - (y1 - y0 - 26) * planck(x, T) / m); } X.lineTo(1790, y1); X.closePath(); X.save(); X.globalAlpha *= 0.2; X.fillStyle = c; X.fill(); X.restore();
      X.beginPath(); for (k = 0; k <= 200; k++) { x = 0.2 * Math.pow(200, k / 200); X[k ? 'lineTo' : 'moveTo'](wave(x), y1 - (y1 - y0 - 26) * planck(x, T) / m); } X.lineWidth = 8; X.lineJoin = 'round'; X.strokeStyle = c; X.shadowColor = c; X.shadowBlur = 18; X.stroke(); X.shadowBlur = 0;
      X.fillStyle = 'rgba(255,255,255,.5)'; X.fillRect(990, y1, 800, 3); X.restore();
      F.text('האור שהעין רואה', (wave(0.38) + wave(0.75)) / 2, y0 - 26, { s: 44, w: 700, a: 'center', al: al }); F.text('גלים קצרים', 990, y1 + 62, { s: 44, w: 600, a: 'left', c: C.dim, al: al }); F.text('גלים ארוכים', 1790, y1 + 62, { s: 44, w: 600, c: C.dim, al: al });
    }
    /* a hot body: the colour that a glowing metal really has, and waves that are drawn shorter when it is hotter. T: kelvin */
    var TINT = [[780, [40, 12, 12]], [950, [128, 22, 14]], [1150, [196, 40, 20]], [1500, [242, 98, 30]], [1900, [255, 150, 48]], [2700, [255, 214, 112]], [3600, [255, 234, 176]], [5772, [255, 250, 238]]];
    function tint(T) { var i = 0, a, b, u; if (T <= TINT[0][0]) return TINT[0][1]; while (i < TINT.length - 2 && T > TINT[i + 1][0]) i++; a = TINT[i]; b = TINT[i + 1]; u = F.clamp((T - a[0]) / (b[0] - a[0])); return a[1].map(function (v, j) { return Math.round(v + (b[1][j] - v) * u); }); }
    function shine(cx, cy, r, T, k) { var c = tint(T), u = F.clamp((T - 800) / 500), g; if (u <= 0) return; g = X.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * k); g.addColorStop(0, 'rgba(' + c.join(',') + ',' + 0.5 * u + ')'); g.addColorStop(1, 'rgba(' + c.join(',') + ',0)'); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, r * k, 0, 7); X.fill(); }
    function glow(T) {
      var cx = 470, cy = 545, r = 160, c = tint(T), u = F.clamp((T - 760) / 260), pk = 2898 / T, len = F.clamp(13 * Math.pow(pk / 0.5, 0.6), 13, 80), col = u > 0 ? mix([224, 100, 138], c, u) : IR, k, a, g, d = T - 273; shine(cx, cy, r, T, 2.3);
      for (k = 0; k < 16; k++) { a = 2 * Math.PI * (k + 0.5) / 16; H.ray(X, cx + (r + 16) * Math.cos(a), cy + (r + 16) * Math.sin(a), cx + (r + 146) * Math.cos(a), cy + (r + 146) * Math.sin(a), col, 5, F.t * 1.3 * Math.sqrt(30 / len), { amp: 6 + len * 0.09, len: len }); }
      g = X.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r); g.addColorStop(0, mix([64, 68, 78], c.map(function (v) { return Math.min(255, Math.round(v * 1.12 + 14)); }), u)); g.addColorStop(1, mix([14, 16, 22], c.map(function (v) { return Math.round(v * 0.82); }), u)); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fill();
      F.text(deg(d > 600 ? Math.round(d / 100) * 100 : d), cx, 932, { s: 92, w: 800, a: 'center' });
    }
    /* an old light bulb, with the glowing wire inside */
    function bulb(cx, cy) {
      var c = tint(2773), k, g; shine(cx, cy - 20, 90, 2773, 4.6); g = X.createRadialGradient(cx - 60, cy - 100, 20, cx, cy, 230); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,240,200,.06)'); X.beginPath(); X.moveTo(cx - 74, cy + 268); X.bezierCurveTo(cx - 74, cy + 180, cx - 204, cy + 130, cx - 204, cy - 20); X.arc(cx, cy - 20, 204, Math.PI, 0); X.bezierCurveTo(cx + 204, cy + 130, cx + 74, cy + 180, cx + 74, cy + 268); X.fillStyle = g; X.fill(); X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke();
      X.lineWidth = 5; X.strokeStyle = '#a9b2c0'; X.beginPath(); X.moveTo(cx - 26, cy + 262); X.lineTo(cx - 92, cy + 6); X.moveTo(cx + 26, cy + 262); X.lineTo(cx + 92, cy + 6); X.stroke(); X.save(); X.lineWidth = 9; X.lineJoin = X.lineCap = 'round'; X.strokeStyle = 'rgb(' + c.join(',') + ')'; X.shadowColor = 'rgb(' + c.join(',') + ')'; X.shadowBlur = 34; X.beginPath(); for (k = 0; k <= 96; k++) { var u = k / 96, x = cx - 92 + 184 * u + 9 * Math.sin(u * 28 * Math.PI), y = cy + 6 - 34 * Math.sin(u * Math.PI) + 16 * Math.cos(u * 28 * Math.PI) - 16; X[k ? 'lineTo' : 'moveTo'](x, y); } X.stroke(); X.stroke(); X.restore();
      for (k = 0; k < 4; k++) { X.fillStyle = k % 2 ? '#7d8796' : '#b8c0cc'; X.beginPath(); X.roundRect(cx - 78 + k * 3, cy + 270 + k * 22, 156 - k * 6, 20, 8); X.fill(); }
    }

    /* ---- our satellite from its dark side: only the radiator shows its temperature, and the waves carry the watts ---- */
    function radi(T, o) {
      o = o || {}; var w = H.w(T, 0.8) * 0.6, n = 9 * w / 201, k;
      F.sat({ stars: 0.8, sat: { wing: 0, rad: 0.6, dim: 0.35, hide: { wingR: 1 }, heat: function (id) { return id === 'rad' ? H.col(T) : null; } }, cam: { yaw: -52 + (o.yaw || 0), pitch: 14, dist: 5.6, fov: 34, at: [0, -0.1, 0], shift: [-0.19, 0.02] }, sun: [0.3, 0.8, -0.6], shine: 0.35, amb: 0.32,
        over: function (c, cam) { for (k = 0; k < 16; k++) { var al = F.clamp(n - k), x = (((k * 7) % 16) / 15 - 0.5) * 0.66, z = (((k * 5) % 16) / 15 - 0.5) * 0.6, l = 0.62 + 0.3 * F.rnd(k, 6); if (al <= 0) break; c.save(); c.globalAlpha *= al; H.ray3(c, cam, [x, -0.56, z], [x * 1.25, -0.56 - l, z * 1.25], H.css(T, 0.95), 2.4, F.t * 1.5 + F.rnd(k, 7)); c.restore(); } } });
    }
    /* two temperatures as bars that start at the zero of the drawing. u: 0 = zero is 0 degrees, 1 = it is the real zero */
    function bars(u, kel) {
      var z = F.lerp(520, 1270, u), s = F.lerp(12.5, 3.3, u), left = z - 273.15 * s * u; [[20, 400], [60, 590]].forEach(function (b, i) {
        var y = b[1], r = z + b[0] * s, c = H.col(b[0]); X.fillStyle = c; X.beginPath(); X.roundRect(left, y, r - left, 118, 12); X.fill(); F.text(b[0] + '°', r + 34, y + 84, { s: 84, w: 800, a: 'left', ltr: 1, al: 1 - kel }); F.text('\u2066' + (b[0] + 273) + '\u2069', r + 34, y + 84, { s: 84, w: 800, a: 'left', al: kel });
      });
      X.save(); X.globalAlpha *= 1 - kel; X.setLineDash([12, 12]); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.75)'; X.beginPath(); X.moveTo(z, 372); X.lineTo(z, 736); X.stroke(); X.restore(); F.text('0°', z, 800, { s: 56, w: 700, a: 'center', c: C.dim, ltr: 1, al: 1 - kel });
      var a = F.io('b1.zero+0.5', null, 0.6); if (a > 0) { X.save(); X.globalAlpha *= a; X.fillStyle = C.ice; X.fillRect(left - 5, 372, 10, 364); X.restore(); F.text('\u2066\u2212273°\u2069', left, 800, { s: 64, w: 800, a: 'center', c: C.ice, al: a }); }
    }

    /* ---- a black body in sunlight ---- */
    function sun(x, y, r) { var g = X.createRadialGradient(x, y, r * 0.3, x, y, r * 2.4); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.36, '#ffe08a'); g.addColorStop(0.43, 'rgba(255,190,70,.5)'); g.addColorStop(1, 'rgba(255,160,40,0)'); X.fillStyle = g; X.beginPath(); X.arc(x, y, r * 2.4, 0, 7); X.fill(); }
    /* rows of sunlight that move from x0 to the body; end(dy) is where the body begins at that height; n: how many rows */
    function light(x0, cy, half, end, n) { for (var k = 0; k < 9; k++) { var al = F.clamp(n - k), j = [4, 2, 6, 0, 8, 1, 7, 3, 5][k], dy = (j / 8 - 0.5) * 2 * half, e = end(dy), u = (F.t * 0.62 + 0.37 * j) % 1, L = 120, x = x0 + u * (e - x0 - L); if (al > 0) F.arrow([x, cy + dy], [x + L, cy + dy], SUN, 5, { al: al * Math.min(1, u * 5, (1 - u) * 6) }); } }
    /* the black ball. T: degrees; out: how much goes out, 1 = as much as comes in here at the Earth */
    function ball(cx, cy, r, T, out) {
      var c = H.rgb(T), hot = H.col(T), k, a, g = X.createRadialGradient(cx, cy, 0, cx, cy, r), l = 34 + 96 * Math.pow(F.clamp(out), 0.6);
      for (k = 0; k < 14; k++) { a = 2 * Math.PI * (k + 0.5) / 14; if (Math.cos(a) < -0.8) continue; H.ray(X, cx + (r + 14) * Math.cos(a), cy + (r + 14) * Math.sin(a), cx + (r + 14 + l) * Math.cos(a), cy + (r + 14 + l) * Math.sin(a), hot, 2.5 + 4 * F.clamp(out), F.t * 1.4, { amp: 3 + 6 * F.clamp(out), len: 34 }); }
      g.addColorStop(0, hot); g.addColorStop(0.55, mix(c, [12, 15, 22], 0.45)); g.addColorStop(1, '#0c0f16'); X.fillStyle = g; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.4)'; X.stroke();
    }
    /* how a body warms up until it stops: y is its temperature, as a part of the one where it stops */
    function warm(t) { var y = 0.55, a = F.at('c1.sun-0.3'), b = F.at('c1.stops'), q = 1.33 / Math.max(4, b - a), s, h = 0.05; for (s = a; s < t; s += h) y += q * (1 - Math.pow(y, 4)) * h; return Math.min(1, y); }
    var AU = 278.6; function stopAt(d) { return AU / Math.sqrt(d) - 273.15; }

    /* the bath of the opening film, on the right half. y: the temperature as above; the water follows it, so that both stop together */
    function tub(y) { X.save(); X.translate(900, 150); X.scale(0.86, 0.86); P.bath(F, Math.pow(y, 8), 1, 1); X.restore(); }

    /* a wall that faces the Sun, with insulation behind it */
    function wall(T) {
      var x = 800, cy = 560, h = 250, c = H.col(T), k; light(250, cy, 200, function () { return x - 30; }, 9 * F.io('c3.shape', null, 1)); for (k = 0; k < 5; k++) { var yy = cy + (k - 2) * 100 + 25, o = Math.pow((T + 273) / 393, 4); if (Math.abs(yy - cy) < h - 20) H.ray(X, x - 20, yy, x - 60 - 150 * o, yy, c, 3 + 3 * o, F.t * 1.4, { amp: 4 + 6 * o, len: 34 }); }
      X.save(); X.shadowColor = c; X.shadowBlur = 30; X.fillStyle = c; X.beginPath(); X.roundRect(x - 14, cy - h, 30, 2 * h, 8); X.fill(); X.restore(); for (k = 0; k < 4; k++) { X.fillStyle = k % 2 ? '#4d5666' : '#6b7587'; X.beginPath(); X.roundRect(x + 22 + k * 17, cy - h, 13, 2 * h, 6); X.fill(); }
      F.text('בידוד', x + 116, cy + 18, { s: 52, w: 700, a: 'left', c: C.dim, al: F.io('c3.shape+2.6', null, 0.6) });
    }

    /* two plates: a thin one and a heavy one, one square metre each */
    function plates() { var it = [], u = F.io('d1.fast+0.2', null, 0.9); [[-0.62, 0.008], [0.66, 0.4]].forEach(function (p) { it.push({ m: 'box', M: S.mat([0, p[0], 0], S.turn([0, 0, 1], -32), [p[1], 1.02, 1.02]), sz: [p[1], 1.02, 1.02], c: '#aab4c2', metal: 0.55, r: 0.42 }); }); F.sat({ sat: null, items: it, stars: 0.8, cam: { yaw: 32, pitch: 16, dist: 5.4, fov: 34, at: [0, 0, 0], shift: [-0.17, 0.0] }, sun: [0.7, 0.2, -0.6], shine: 0.5, amb: 0.4, marks: { a: [0, -0.62, 0.62], b: [0, 0.66, 0.62] } }); if (F.spot.a) { F.text('דק: 1 מ"מ', F.spot.a[0], F.spot.a[1] + 100, { s: 52, w: 800, a: 'center', al: u }); F.text('עבה: 5 ס"מ', F.spot.b[0], F.spot.b[1] + 112, { s: 52, w: 800, a: 'center', al: u }); } }
    /* one plate on its way around the Earth, and its temperature along the way */
    function orbit(d, l, k) { function st(t) { return { d: d, w: F.key(l.map(function (q) { return [q[0], { v: q[1], ease: q[2] ? undefined : 'lin' }]; }), t).v % 360 }; } F.sim('t3-mass', { k: k, crop: [0, 4, 246, 290], box: [0, 170, 690, 813], fade: [0, 40, 40, 60], st: st }); F.sim('t3-mass', { k: k, crop: [298, 24, 264, 197], box: [690, 300, 640, 477.5], st: st }); }

    /* two panels that send out the same heat: small and hot, large and cool */
    function pair(u, v) {
      var it = [], q = [[-0.95, 0.63, 60, 224, u], [0.85, 0.8, 20, 201, v]]; q.forEach(function (p) { if (p[4] <= 0) return; it.push({ m: 'box', M: S.mat([0.4 * (1 - p[4]), p[0], 0], null, [0.05, p[1], p[1]]), sz: [0.05, p[1], p[1]], c: H.col(p[2]), e: H.col(p[2]), ek: 0.45, r: 0.7, a: p[4] }); });
      F.sat({ sat: null, items: it, stars: 0.8, cam: { yaw: 28, pitch: 14, dist: 5.2, fov: 34, at: [0, 0, 0], shift: [-0.19, 0.0] }, sun: [0.6, -0.3, -0.7], shine: 0.2, amb: 0.45, marks: { a: [0, -0.95, 0.52], b: [0, 0.85, 0.52] },
        over: function (c, cam) { q.forEach(function (p) { for (var k = 0; k < 8; k++) { var y = ((k % 4) / 3 - 0.5) * p[1] * 0.74, z = (k < 4 ? -0.25 : 0.25) * p[1]; c.save(); c.globalAlpha *= p[4]; H.ray3(c, cam, [0.05, p[0] + y, z], [0.95 + 0.2 * F.rnd(k, 3), p[0] + y * 1.15, z * 1.1 - 0.16], H.css(p[2], 0.95), 2.4, F.t * 1.5 + F.rnd(k, 4)); c.restore(); } }); } });
      if (F.spot.a) { F.text('המשדר: 60°', F.spot.a[0], F.spot.a[1] + 96, { s: 56, w: 800, a: 'center', al: u }); F.text('הסוללה: 20°', F.spot.b[0], F.spot.b[1] + 96, { s: 56, w: 800, a: 'center', al: v }); }
    }

    /* our satellite, painted by its temperatures */
    function sat(T, cam, o) { F.sat(Object.assign({ sat: null, stars: 0.8, items: H.sat(T, { wing: 20 }), cam: Object.assign({ yaw: 36, pitch: 18, dist: 9.4, fov: 32, at: [0, 0, 0], shift: [-0.18, 0] }, cam), sun: [0.4, 0.5, -0.8], shine: 0.35, amb: 0.42 }, o)); }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['הכול', 'זוהר'], ['קצת יותר חם,', 'הרבה יותר קרינה'], ['איפה', 'היא נעצרת'], ['כבד', 'או דק']];
    function parts(i, px, py, r, sh) {
      if (i === 0) cover('film/glow-ball.jpg', px, py, r, 1.9, 0.42, 0.56);
      else if (i === 1) F.sat({ stars: 0, sat: { wing: 0, rad: 0.6, dim: 0.35, hide: { wingR: 1 }, heat: function (id) { return id === 'rad' ? H.col(60) : null; } }, cam: { yaw: -52, pitch: 14, dist: 7.6, fov: 34, at: [0, -0.3, 0], shift: sh }, sun: [0.3, 0.8, -0.6], shine: 0.35, amb: 0.36, over: function (c, cam) { for (var k = 0; k < 5; k++) H.ray3(c, cam, [(k - 2) * 0.16, -0.56, (k % 2 - 0.5) * 0.3], [(k - 2) * 0.2, -1.2, (k % 2 - 0.5) * 0.36], H.css(60, 0.95), 2, F.t * 1.5 + k * 0.3); } });
      else if (i === 2) { var k; X.save(); X.beginPath(); X.arc(px, py, r, 0, 7); X.clip(); sun(px - r * 1.02, py, r * 0.4); for (k = -1; k <= 1; k++) { var u = (F.t * 0.6 + k * 0.3 + 1) % 1; F.arrow([px - r * 0.62 + u * 26, py + k * r * 0.2], [px - r * 0.3 + u * 26, py + k * r * 0.2], SUN, 4, { al: Math.min(1, u * 5, (1 - u) * 5) }); } ball(px + r * 0.22, py, r * 0.32, 5, 0.4); X.restore(); }
      else F.sim('t3-mass', { k: 'w', crop: [20, 44, 212, 212], box: [px - r, py - r, 2 * r, 2 * r], st: [[0, { d: 1, w: 60 }]] });
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.clip('ocean', { speed: 0.4 }); F.shade('r', 0.6); var inn = F.io('s0.in-0.3', null, 0.8), out = F.io('s0.out-0.3', null, 0.8);
        F.sat({ stars: 0, sat: { wing: 40 }, q: S.mul(S.turn([0, 0, 1], 12 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22, over: function (c, cam) { var k; c.save(); c.globalAlpha *= inn; for (k = -1; k <= 1; k++) { var u = (F.t * 0.5 + k * 0.33 + 1) % 1; c.save(); c.globalAlpha *= Math.min(1, u * 5, (1 - u) * 5); S.arrow(c, cam, [0.9 + k * 0.3 - u * 0.2, 2.4 - u, -2.1 + u * 0.9], [0.65 + k * 0.3 - u * 0.2, 1.6 - u, -1.4 + u * 0.9], SUN, 4); c.restore(); } c.restore(); c.save(); c.globalAlpha *= out; for (k = -1; k <= 1; k++) H.ray3(c, cam, [k * 0.3, -0.62, 0.1 + k * 0.1], [k * 0.4, -1.6, 0.3 + k * 0.12], RED, 3.4, F.t * 1.5); c.restore(); } });
        F.title(0.3, 's0.in-0.8', 'פרק 5 · נושא 3', ['גוף שחור,', 'והטמפרטורה שבה', 'הוא נעצר'], { y: 420, s: 100 }); F.say('s0.in-0.3', 's0.out-0.4', ['ראינו:', 'מה נכנס'], { y: 450, s: 96, cs: [null, C.sun] }); F.say('s0.out-0.1', 's0.black-1.4', ['עכשיו: מה יוצא,', 'ואיפה זה נעצר'], { y: 450, s: 84, cs: [null, RED] }); F.term('s0.black-0.9', 999, 'גוף שחור', ['קולט את כל האור', 'שפוגע בו.'], { y: 430, s: 112 });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('הטמפרטורה של גוף בחלל: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: everything shines ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () { F.photo('film/glow-ball.jpg', { flat: true, z: [1.12, 1.24], x: 1 }); F.shade('r', 0.72); F.say('a1.lab-0.1', 999, ['צילום אמיתי:', 'כדור של 3 מ"מ', 'מרחף בתא ריק'], { y: 420, s: 76, cs: [C.sun] }); } },
      { a: 'a1.red-0.9', fi: 0.8, draw: function () {
        var K = [['a1.red-0.9', 780], ['a1.red+0.2', 980], ['a1.red+0.8', 1080], ['a1.red+1.5', 1750], ['a1.red+2.7', 2700], ['a1.hotter-0.5', 2700], ['a1.hotter+0.1', 1300], ['a1.shorter+1.4', 3300], ['a1.sun-0.2', 3300], ['a1.sun+1.4', 5772]], T = key(K); F.space(); glow(T);
        [['אדום כהה', 0.0, '#e2452c'], ['כתום', 1.0, '#ff8f35'], ['צהוב', 2.0, '#ffdf6a']].forEach(function (w, i) { F.text(w[0], 1780, 420 + i * 132, { s: 100, w: 800, c: w[2], al: F.io('a1.red+' + w[1], 'a1.hotter-0.5', 0.4, 0.4) }); });
        spectrum(T, F.io('a1.hotter-0.4', null, 0.6));
      } },
      { a: 'a2-0.4', fi: 0.6, draw: function () {
        var K = [['a2-0.4', 5772], ['a2.you-1.0', 5772], ['a2.you+0.9', 310]], T = key(K), u = F.io('a2.twenty-0.2', null, 0.6), x = wave(0.55), e = F.lerp(x + 40, wave(9.3) - 12, F.go('a2.twenty-0.2', 'a2.twenty+0.8')); F.space(); glow(T); spectrum(T, 1);
        if (u > 0) { F.arrow([x, 470], [e, 470], '#ffffff', 7, { al: u }); F.text('ארוכים פי 20', (x + wave(9.3)) / 2 + 14, 440, { s: 52, w: 800, a: 'center', al: u }); }
      } },
      { a: 'a2.infrared-0.8', fi: 0.8, draw: function () {
        F.space(); sat({ body: 21, rad: 20, wing: 45 }, { yaw: 36 + (F.t - F.at('a2.infrared')) * 0.8 }, { over: function (c, cam) { var u = F.io('a2.sat-0.3', null, 0.7), k; if (u <= 0) return; c.save(); c.globalAlpha *= u; [[[0.55, 0, -0.1], [1.5, 0, -0.35], 21], [[0, 0, -0.66], [0, 0, -1.55], 21], [[0, 0, 0.66], [0, 0, 1.5], 21], [[0.05, 1.7, -0.05], [0.3, 1.9, -0.9], 45], [[0.05, -1.7, -0.05], [0.3, -1.9, -0.9], 45], [[0.05, 2.1, 0.2], [0.3, 2.3, 1.0], 45], [[0.05, -2.1, 0.2], [0.3, -2.3, 1.0], 45]].forEach(function (r) { H.ray3(c, cam, r[0], r[1], H.css(r[2], 0.95), 3, F.t * 1.4); }); c.restore(); } });
        F.term('a2.infrared-0.3', 'a2.end+0.7', 'תת-אדום', ['האור של דברים', 'שלא לוהטים.', 'העין לא רואה אותו.'], { y: 400, s: 120 }); F.rule('a2.end+0.5', 999, ['כל דבר חם זוהר.', 'חם יותר: הגלים קצרים יותר.'], { s: 88, cs: [null, C.sun] });
      } },

      /* ---- part 2: a little hotter, much more radiation ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () { var T = key([['b1.rad+1.4', 20], ['b1.sounds-0.7', 60]]); F.space(); radi(T, { yaw: (F.t - F.at('b1')) * 0.5 }); F.say('b1+0.2', 'b1.rad-0.3', ['כמה חום', 'יוצא?'], { y: 450, s: 96, cs: [null, RED] }); F.num('b1.rad', 999, function () { return deg(T); }, 'המקרן של הלוויין שלנו', { y: 540, s: 220, us: 50, c: H.col(T) }); } },
      { a: 'b1.sounds-0.5', fi: 0.8, draw: function () {
        var u = F.go('b1.zero-0.7', 'b1.zero+1.5'), k = F.io('b1.kelvin-0.3', null, 0.6); F.space(); bars(u, k); F.text('נשמע: פי 3', 960, 262, { s: 84, w: 800, a: 'center', al: F.io('b1.sounds-0.1', 'b1.zero-0.8', 0.5, 0.4) }); F.text('האפס האמיתי: שום דבר לא קר יותר', 960, 262, { s: 72, w: 700, a: 'center', c: C.ice, al: F.io('b1.zero+0.4', 'b1.percent-1.6', 0.5, 0.4) }); F.text('בפועל: רק \u206614%\u2069 יותר', 960, 262, { s: 84, w: 800, a: 'center', c: C.sun, al: F.io('b1.percent-0.9', 'b1.kelvin-0.5', 0.5, 0.4) });
        F.text('קלווין: סופרים מהאפס האמיתי', 960, 262, { s: 80, w: 800, a: 'center', c: C.ice, al: F.io('b1.kelvin-0.2', null, 0.5) });
      } },
      { a: 'b2.more-2.0', fi: 0.8, draw: function () { F.space(); radi(60, { yaw: 9 }); F.num('b2.more-1.5', 999, '\u206667%\u2069', 'יותר חום יוצא', { y: 540, s: 230, c: RED }); } },
      { a: 'b2.fourth-0.9', fi: 0.8, draw: function () {
        var a = F.go('b2.fourth-0.7', 'b2.fourth+0.7'), b = F.go('b2.fourth+0.1', 'b2.fourth+1.7'), W = 470; F.space();
        [['הטמפרטורה', 300, W, W * (1 + 0.1365 * a), '14%', a], ['החום שיוצא', 590, W, W * (1 + 0.67 * b), '67%', b]].forEach(function (g, i) { var y = g[1], c = i ? RED : C.sun; F.text(g[0], 130, y, { s: 56, w: 700, a: 'left' }); X.fillStyle = 'rgba(255,255,255,.34)'; X.beginPath(); X.roundRect(130, y + 26, g[2], 66, 8); X.fill(); X.fillStyle = c; X.beginPath(); X.roundRect(130, y + 104, g[3], 66, 8); X.fill(); F.text('\u2066+' + g[4] + '\u2069', 130 + g[3] + 26, y + 160, { s: 68, w: 800, a: 'left', c: c, al: F.clamp(g[5] * 2 - 1) }); F.text('20°', 130 + g[2] + 26, y + 80, { s: 48, w: 600, a: 'left', c: C.dim, ltr: 1 }); });
        F.term('b2.law-0.4', 999, 'חוק סטפן-בולצמן', ['החום שיוצא גדל לפי', 'הטמפרטורה בקלווין,', 'בחזקת 4.'], { y: 400, s: 80 }); F.say('b2.fourth', 'b2.law-0.7', ['הטמפרטורה', 'בחזקת 4'], { y: 450, s: 92, cs: [null, C.sun] });
      } },
      { a: 'b3-0.4', fi: 0.9, draw: function () { F.space(); pair(F.io('b3.small-1.2', null, 1), F.io('b3.battery-0.6', null, 1)); F.say('b3-0.1', 'b3.tx-0.4', ['מקרן חם', 'יכול להיות קטן'], { y: 450, s: 84, cs: [H.col(60)] }); F.say('b3.tx-0.1', 'b3.battery-0.5', ['60 מעלות:', 'לוח קטן מספיק'], { y: 450, s: 84, cs: [H.col(60)] }); F.say('b3.battery-0.2', 'b3.end+0.7', ['אותו חום,', 'לוח גדול יותר'], { y: 450, s: 84, cs: [null, H.col(20)] }); F.rule('b3.end+0.5', 999, ['קצת יותר חם, הרבה יותר קרינה.', 'לכן מקרן חם יכול להיות קטן.'], { s: 88, cs: [RED] }); } },

      /* ---- part 3: where the temperature stops ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        var y = warm(F.t), T = AU * y - 273.15, r = 150, cx = 660, cy = 560; F.space(); sun(20, cy, 120 * F.io('c1.sun-0.9', null, 0.9)); light(300, cy, r * 0.8, function (d) { return cx - Math.sqrt(r * r - d * d) - 16; }, 7 * F.io('c1.sun-0.5', null, 1.2)); ball(cx, cy, r, T, Math.pow(y, 4));
        F.say('c1+0.2', 'c1.sun+0.9', ['כדור שחור', 'מרחף בחלל'], { y: 450, s: 88 }); F.say('c1.sun+1.3', 'c1.more-1.4', ['אור נכנס', 'כל הזמן'], { y: 450, s: 92, cs: [C.sun] }); F.say('c1.more-1.1', 'c1.bath-0.7', ['חם יותר:', 'יוצא יותר'], { y: 450, s: 92, cs: [null, RED] });
        var b = F.io('c1.bath-0.5', 'c1.eq-0.5', 0.7, 0.5); if (b > 0) { X.save(); X.globalAlpha *= b; tub(y); X.restore(); F.text('אור שנכנס', 1262, 372, { s: 48, w: 700, a: 'left', c: C.sun, al: b }); F.text('חום שיוצא', 1536, 892, { s: 48, w: 700, c: RED, al: b }); F.text('הטמפרטורה', 1434, 756, { s: 52, w: 800, a: 'center', al: b }); }
        F.term('c1.eq-0.2', 999, 'טמפרטורת שיווי המשקל', ['יוצא בדיוק', 'מה שנכנס.'], { y: 430, s: 66 });
      } },
      { a: 'c2-0.4', fi: 0.6, draw: function () {
        var d = Math.exp(key([['c2.mercury-0.1', 0], ['c2.mercury+1.6', Math.log(0.39)], ['c2.jupiter-0.4', Math.log(0.39)], ['c2.jupiter+1.7', Math.log(5.2)]])), T = stopAt(d), r = 150, cx = 660, cy = 560, out = Math.pow((T + 273) / AU, 4); F.space(); sun(20, cy, F.clamp(120 / Math.pow(d, 0.7), 26, 232)); light(d < 0.8 ? 470 : 300, cy, r * 0.8, function (q) { return cx - Math.sqrt(r * r - q * q) - 16; }, F.clamp(7 / Math.pow(d, 0.7), 1, 9)); ball(cx, cy, r, T, Math.min(1.3, out)); F.text(deg(T), cx, cy + 32, { s: 92, w: 800, a: 'center', al: F.io('c2.five-0.5', null, 0.5) });
        [['c2+0.9', 'c2.mercury-0.3', 'ליד כדור הארץ', null], ['c2.mercury', 'c2.jupiter-0.5', 'ליד כוכב חמה', 'film/planet-mercury.jpg'], ['c2.jupiter-0.2', null, 'ליד צדק', 'film/planet-jupiter.jpg']].forEach(function (p, i) {
          var al = F.io(p[0], p[1], 0.5, 0.4), px = 1500, py = 480, R = 190; if (al <= 0) return; X.save(); X.globalAlpha *= al; if (p[3]) { X.save(); X.beginPath(); X.arc(px, py, R, 0, 7); X.clip(); cover(p[3], px, py, R, i === 1 ? 1.02 : 1.0); X.restore(); } else F.scene3(function (c) { var cam = S.orbitCam({ x: 500, y: 92, w: 200, h: 200, yaw: 60, pitch: 18, dist: 5, fov: 30.2, at: [0, 0, 0], upz: 1 }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, S.turn([0, 0, 1], 20))], sun: [0.2, 0.9, 0.3], shadow: 0, amb: 0.06 }); }); X.restore(); F.text(p[2], px, 782, { s: 68, w: 800, a: 'center', al: al });
        });
        F.text('האור חזק פי 6.6', 1500, 862, { s: 52, w: 600, a: 'center', c: C.sun, al: F.io('c2.mercury+1', 'c2.jupiter-0.5', 0.5, 0.4) }); F.text('האור חלש פי 27', 1500, 862, { s: 52, w: 600, a: 'center', c: C.ice, al: F.io('c2.jupiter+0.8', null, 0.5) });
      } },
      { a: 'c3-0.4', fi: 0.8, draw: function () { var T = key([['c3.shape+0.6', -40], ['c3.side', 40], ['c3.flat+0.2', 120]]); F.space(); sun(20, 560, 120); wall(T); F.say('c3.shape', 'c3.side-0.6', ['דופן שטוחה', 'מול השמש'], { y: 450, s: 88, cs: [null, C.sun] }); F.say('c3.side-0.3', 'c3.flat-1.0', ['החום יוצא', 'רק לצד אחד'], { y: 450, s: 88, cs: [null, RED] }); F.num('c3.flat-0.7', 999, '120°', 'ולא 5°, כמו הכדור', { y: 540, s: 230, us: 56, c: RED }); } },
      { a: 'c3.sky-1.7', fi: 0.9, draw: function () { F.sat({ stars: 0.8, sat: null, items: P.skylab({ shade: 0, heat: 0.8 }), cam: { yaw: 130 + (F.t - F.at('c3.sky')) * 0.6, pitch: 24, dist: 15.2, fov: 30, at: [0.5, 0, -0.35], shift: [-0.235, 0.03] }, sun: S.unit([-0.25, 0.55, -0.8]), amb: 0.22 }); F.say('c3.sky-0.9', 999, ['הדופן החשופה', 'של Skylab'], { y: 450, s: 88, cs: [RED] }); } },
      { a: 'c4-0.4', fi: 1, draw: function () { F.clip('wispr', { speed: 0.36, z: 1.02 }); F.shade('r', 0.6); F.say('c4.parker', 'c4.light-3.4', ['צילום אמיתי, 2024:', 'ליד השמש'], { y: 430, s: 80, cs: [null, C.sun] }); F.num('c4.light-3.0', 'c4.light-0.5', '6', 'מיליון ק"מ מהשמש', { y: 540, s: 230, c: C.sun }); } },
      { a: 'c4.light-0.4', fi: 0.9, draw: function () { F.clip('way', { speed: 0.62 }); F.shade('r', 0.6); F.say('c4.light+0.3', 999, ['האור חזק', 'כמעט פי 500'], { y: 450, s: 96, cs: [null, C.sun] }); } },
      { a: 'c4.thousand-1.9', fi: 0.9, draw: function () { F.clip('face', { speed: 0.34 }); F.shade('r', 0.68); F.num('c4.thousand-0.5', 'c4.fourth-0.5', '1,000°', 'בערך, על המגן', { y: 540, s: 200, c: RED }); F.say('c4.fourth-0.1', 'c4.end+0.7', ['המגן זוהר,', 'והחום יוצא בחזרה'], { y: 450, s: 80, cs: [null, C.sun] }); F.rule('c4.end+0.5', 999, ['הטמפרטורה עולה, ונעצרת מעצמה:', 'כשיוצא בדיוק מה שנכנס.'], { s: 84, cs: [null, C.sun] }); } },

      /* ---- part 4: heavy or thin ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.space(); plates(); F.say('d1+0.3', 'd1.fast-0.5', ['איפה היא נעצרת?', 'לפי מה שנכנס'], { y: 450, s: 80, cs: [null, C.sun] }); F.say('d1.fast-0.2', 999, ['כמה מהר?', 'לפי המסה'], { y: 450, s: 92, cs: [null, C.mint] }); } },
      { a: 'd1.thin-0.5', fi: 0.8, draw: function () { F.space(); orbit(1, [['d1.thin-0.5', 250], ['d1.eighty-2.0', 474], ['d1.eighty+0.2', 600], ['d1.thick-0.4', 606]], 'o'); F.say('d1.thin-0.1', 'd1.eighty-3.4', ['לוח דק:', '1 מ"מ'], { y: 470, s: 92, cs: [null, C.mint] }); F.num('d1.eighty-3.0', 'd1.eighty-0.9', '69°', 'בשמש', { y: 540, s: 210, c: H.col(69) }); F.num('d1.eighty-0.6', 999, '\u2066\u221280°\u2069', 'בצל', { y: 540, s: 210, c: H.col(-80) }); } },
      { a: 'd1.thick-0.4', fi: 0.8, draw: function () { F.space(); orbit(50, [['d1.thick-0.4', 250], ['d2-0.4', 650]], 'o2'); F.say('d1.thick', 'd1.fourteen-1.2', ['לוח עבה:', '5 ס"מ'], { y: 470, s: 92, cs: [null, C.mint] }); F.num('d1.fourteen-0.8', 'd1.cap-1.0', '14°', 'בלבד, בין שמש לצל', { y: 540, s: 210, us: 50, c: C.mint }); F.term('d1.cap-0.7', 999, 'קיבול חום', ['כמה חום הגוף אוגר', 'בכל מעלה.'], { y: 420, s: 84 }); } },
      { a: 'd2-0.4', fi: 0.9, draw: function () {
        var W = key([['d2.wings+1.4', 49], ['d2.seven+1.2', -97]]), B = key([['d2.body', 21], ['d2.body+3', 20.4]]), dark = F.go('d2.wings+1.4', 'd2.seven+1'), w = F.io('d2.wings-0.2', 'd2.stretch-0.6', 0.5), b = F.io('d2.body-0.3', 'd2.stretch-0.6', 0.5);
        F.space(); if (F.t > F.at('d2.stretch-0.4')) W = -24 + 73 * Math.sin((F.t - F.at('d2.stretch')) * 1.5); sat({ body: B, rad: B, wing: W }, { yaw: 36 + (F.t - F.at('d2')) * 0.5 }, { shine: 0.35 * (1 - dark), amb: 0.42 - 0.08 * dark, marks: { w: [0, -2.0, -0.42], b: [0, 0, -0.98] } });
        if (F.spot.w) { F.text(deg(W), F.spot.w[0], F.spot.w[1] - 40, { s: 76, w: 800, a: 'center', c: H.col(W), al: w }); F.text(deg(B), F.spot.b[0], F.spot.b[1] - 40, { s: 76, w: 800, a: 'center', c: H.col(B), al: b }); }
        F.say('d2.wings-0.1', 'd2.body-0.5', ['הכנפיים דקות:', 'הטמפרטורה קופצת'], { y: 450, s: 76, cs: [null, C.sun] }); F.say('d2.body-0.2', 'd2.stretch-0.5', ['הגוף כבד:', 'כמעט לא מרגיש'], { y: 450, s: 80, cs: [null, C.mint] }); F.say('d2.stretch-0.2', 'd2.many-1.0', ['מתרחבות', 'ומתכווצות'], { y: 450, s: 92, cs: [C.sun, C.ice] }); F.num('d2.many-0.7', 999, '37,000', 'הקפות בשבע שנים', { y: 540, s: 190, us: 54 });
      } },
      { a: 'd3-0.4', fi: 0.9, draw: function () {
        var im = F.img('film/hubble-first.jpg'), z = 0.9 * (1 + 0.05 * F.go('d3-0.4', 'd3.end+3')), g; F.fill('#04070d', 1); if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 640 - 754 * z, 540 - 700 * z, im.naturalWidth * z, im.naturalHeight * z); } g = X.createLinearGradient(1010, 0, 1230, 0); g.addColorStop(0, 'rgba(4,7,13,0)'); g.addColorStop(1, '#04070d'); X.fillStyle = g; X.fillRect(1000, 0, 920, 1080); F.shade('t', 0.7);
        F.say('d3.hubble', 'd3.shadow-0.8', ['טלסקופ האבל,', 'הכנפיים הראשונות'], { y: 450, s: 68, cs: [null, C.sun] }); F.say('d3.shadow-0.4', 'd3.shook-0.4', ['יוצאים מהצל:', 'מתחממות מהר'], { y: 450, s: 80, cs: [null, C.sun] }); F.say('d3.shook-0.1', 'd3.three-0.7', ['מתכופפות,', 'והטלסקופ רועד'], { y: 450, s: 80, cs: [null, RED] }); F.num('d3.three-0.3', 'd3.end+0.7', '1993', 'האסטרונאוטים מחליפים כנפיים', { y: 540, s: 200, us: 46 }); F.rule('d3.end+0.5', 999, ['דק: מתחמם ומתקרר מהר.', 'כבד: כמעט לא מרגיש.'], { s: 92, cs: [C.sun, C.mint] });
      } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var t = F.t, lit = 0; ['one', 'two', 'three', 'four'].forEach(function (n, i) { if (t > F.at('r1.' + n + '-0.2')) lit = i; }); F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.3', null, 0.6), lit: lit, names: [['חם יותר:', 'גלים קצרים יותר'], ['קצת יותר חם,', 'הרבה יותר חום'], ['נעצרת כשיוצא', 'מה שנכנס'], ['כבד יותר:', 'לאט יותר']] }, parts); } },
      { a: 'r2-0.4', fi: 0.8, draw: function () { F.space(); bulb(560, 470); F.title('r2.turn-0.3', 'r2.guess-0.5', '', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.guess-0.2', 999, ['נורת להט, 2,500 מעלות:', 'האור נראה לעין,', 'או תת-אדום?'], { y: 420, s: 72, cs: [null, C.sun, IR] }); } }
    ];
  }
});

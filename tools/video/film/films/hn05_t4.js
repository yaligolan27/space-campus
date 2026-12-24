/* Chapter 5, topic 4: how the coating alone sets the temperature. Four parts, each with the name of the step that follows it in the topic: the two numbers of
   every coating, white for sunlight and black for heat, the white that turns yellow, and turning like a roast. The bath of the opening film comes back: what a
   coating takes in is the tap, what it gives out is the hole. Examples: the mirrors of the car on the Moon, the solar water heater, and Apollo on its way to
   the Moon. Voice alone: no music and no effects under words. */
FILM({
  name: 'hn05_t4',
  about: 'צבע שעושה קור: לכל ציפוי שני מספרים, למה צבע לבן הוא כמעט שחור בשביל החום, מה קורה לציפוי עם השנים, ולמה חללית מסתובבת כמו צלי',
  sources: ['Ronald A. Creel: Coping with Dust for Extraterrestrial Exploration, 2017 (המראות שקיררו את הסוללות של הרכב הירחי)', 'NASA Johnson: Lunar Dust is Difficult', 'NASA: AS17-145-22254 (החללית של אפולו 17)', 'Universe Today: Even More Things That Saved Apollo 13, The Barbecue Roll', 'Wikipedia: Solar power in Israel (המשטח הבררן של צבי תבור)'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    drive: { url: 'https://images-assets.nasa.gov/video/jsc2023m000179_Lunar_Dust_is_Difficult_230928/jsc2023m000179_Lunar_Dust_is_Difficult_230928~orig.mp4', a: 45.95, d: 3.55, credit: 'NASA Johnson' },
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 4 · חלק 1 מתוך 4', 'שני מספרים לכל ציפוי'], ['a4-0.4', 'נושא 4 · חלק 1 מתוך 4 · דוגמה', 'הרכב של האסטרונאוטים על הירח'], ['b1-0.4', 'נושא 4 · חלק 2 מתוך 4', 'לבן ביום, שחור בחום'], ['b3-0.4', 'נושא 4 · חלק 2 מתוך 4 · דוגמה', 'דוד השמש'],
    ['c1-0.4', 'נושא 4 · חלק 3 מתוך 4', 'הלבן שמצהיב'], ['d1-0.4', 'נושא 4 · חלק 4 מתוך 4', 'להסתובב כמו צלי'], ['r1-0.4', 'נושא 4 · צבע שעושה קור', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', "Topic four: a color that cools. In topic three, a |black| black ball took in all the sunlight, and stopped at five degrees. What if we paint it |white| white, or cover it with |gold| gold? In the same sunlight, its temperature changes by |hundreds| hundreds of degrees. Now we'll see why.",
      'נושא ארבע: צבע שעושה קור. בנושא שלוש, כדור |black| שחור קלט את כל אור השמש, ונעצר על חמש מעלות. ומה יקרה אם נצבע אותו |white| בלבן, או נצפה אותו |gold| בזהב? מול אותה שמש, הטמפרטורה שלו תשתנה |hundreds| במאות מעלות. עכשיו נראה למה.', 1.0,
      'נושא 4: צבע שעושה קור. בנושא 3, כדור שחור קלט את כל אור השמש, ונעצר על 5 מעלות. ומה יקרה אם נצבע אותו בלבן, או נצפה אותו בזהב? מול אותה שמש, הטמפרטורה שלו תשתנה במאות מעלות. עכשיו נראה למה.'],
    ['s1', 'There are four parts. |one| First, the two numbers of every coating. |two| Then, why white paint cools so well. |three| After that, what happens to a coating over the years. |four| And finally, why a spacecraft turns like a roast.',
      'בסרטון יש ארבעה חלקים. |one| קודם, שני המספרים של כל ציפוי. |two| אחר כך, למה צבע לבן מקרר כל כך טוב. |three| אחרי זה, מה קורה לציפוי עם השנים. |four| ולבסוף, למה חללית מסתובבת כמו צלי.', 1.2],
    ['a1', 'Every coating has two numbers. The |first| first one: how much of the sunlight it takes in. This is its |alpha| absorptivity. The |second| second one: how much heat it gives out, compared with a black body. This is its |eps| emissivity. In our bath, the first number is the |tap| tap, and the second one is the |hole| hole.',
      'לכל ציפוי יש שני מספרים. |first| הראשון: כמה מאור השמש הוא קולט. לזה קוראים |alpha| מקדם בליעה. |second| השני: כמה חום הוא פולט, לעומת גוף שחור. לזה קוראים |eps| מקדם פליטה. ובאמבטיה שלנו, המספר הראשון הוא |tap| הברז, והשני הוא |hole| החור.', 1.4],
    ['a2', "Let's start with a surprise. This ball is covered with shiny |gold| gold. It sends back three |quarters| quarters of the sunlight, so it seems it should stay cool. But gold gives out only |three| three percent of the heat. The tap is open a little, but the hole is almost |closed| closed. So the water keeps |rises| rising, and the ball stops only at |hundred| two hundred degrees.",
      'נתחיל בהפתעה. הכדור הזה מצופה |gold| בזהב מבריק. הוא מחזיר |quarters| שלושה רבעים מאור השמש, ולכן נדמה שהוא יישאר קריר. אבל זהב פולט רק |three| שלושה אחוז מהחום. הברז פתוח מעט, אבל החור |closed| כמעט סגור. לכן המים עולים |rises| ועולים, והכדור נעצר רק |hundred| במאתיים מעלות.', 1.2,
      'נתחיל בהפתעה. הכדור הזה מצופה בזהב מבריק. הוא מחזיר שלושה רבעים מאור השמש, ולכן נדמה שהוא יישאר קריר. אבל זהב פולט רק 3 אחוז מהחום. הברז פתוח מעט, אבל החור כמעט סגור. לכן המים עולים ועולים, והכדור נעצר רק ב-200 מעלות.'],
    ['a3', "With |white| white paint it's the opposite. Only a fifth of the light comes in, and the hole is wide |open| open: ninety percent. The same ball stops at minus |eighty| eighty-two. |black| Black paint takes in almost everything, and gives out almost everything, so it stops in between, at eleven degrees. What decides is the |ratio| ratio between the two numbers.",
      'בצבע |white| לבן זה הפוך. רק חמישית מהאור נכנסת, והחור |open| פתוח כמעט לגמרי: תשעים אחוז. אותו כדור נעצר על מינוס |eighty| שמונים ושתיים. |black| צבע שחור קולט כמעט הכול, ופולט כמעט הכול, ולכן הוא נעצר באמצע, על אחת עשרה מעלות. מה שקובע הוא |ratio| היחס בין שני המספרים.', 1.6,
      'בצבע לבן זה הפוך. רק חמישית מהאור נכנסת, והחור פתוח כמעט לגמרי: 90 אחוז. אותו כדור נעצר על מינוס 82. צבע שחור קולט כמעט הכול, ופולט כמעט הכול, ולכן הוא נעצר באמצע, על 11 מעלות. מה שקובע הוא היחס בין שני המספרים.'],
    ['a4', "Here is an |rover| example. On the Moon, small |mirrors| mirrors cooled the batteries of the astronauts' car. A clean mirror takes in less than a tenth of the light. Then dark |dust| dust settled on them, and they took in almost |half| half. The astronauts |brush| brushed them, but the batteries did |not| not cool down.",
      'הנה דוגמה. |rover| על הירח, מראות |mirrors| קטנות קיררו את הסוללות של הרכב שבו נסעו האסטרונאוטים. מראה נקייה קולטת פחות מעשירית מהאור. ואז התיישב עליהן |dust| אבק כהה, והן קלטו |half| כמעט חצי. האסטרונאוטים |brush| הברישו אותן, אבל הסוללות |not| לא התקררו.', 3.6],
    ['b1', 'But how can white paint take in so |little| little, and still give out so much? Because sunlight and heat are two |kinds| different kinds of light. The Sun is very hot, so its waves are |short| short. A panel at twenty degrees is much colder, so its waves are |twenty| twenty times longer.',
      'אבל איך צבע לבן קולט |little| כל כך מעט, ובכל זאת פולט כל כך הרבה? כי אור השמש והחום הם |kinds| שני סוגים שונים של אור. השמש חמה מאוד, ולכן הגלים שלה |short| קצרים. לוח של עשרים מעלות קר ממנה בהרבה, ולכן הגלים שלו ארוכים יותר, |twenty| פי עשרים.', 1.0,
      'אבל איך צבע לבן קולט כל כך מעט, ובכל זאת פולט כל כך הרבה? כי אור השמש והחום הם שני סוגים שונים של אור. השמש חמה מאוד, ולכן הגלים שלה קצרים. לוח של 20 מעלות קר ממנה בהרבה, ולכן הגלים שלו ארוכים יותר, פי 20.'],
    ['b2', "And the same material can treat each of them differently. For the short waves of the Sun, white paint is really |white| white: it sends them back. But for the long waves of heat it's almost |black| black, so it gives heat out well, and cools. Shiny |metal| metal sends back both kinds. So it's a good |blanket| blanket, but a bad radiator.",
      'ואותו חומר יכול להתנהג אחרת מול כל אחד מהם. מול הגלים הקצרים של השמש, צבע לבן הוא באמת |white| לבן: הוא מחזיר אותם. אבל מול הגלים הארוכים של החום הוא |black| כמעט שחור, ולכן הוא פולט חום היטב, ומתקרר. מתכת |metal| מבריקה מחזירה את שני הסוגים. לכן היא |blanket| שמיכה טובה, אבל מקרן גרוע.', 1.2],
    ['b3', "Here is an example from the |roof| roofs of Israel. A solar water heater has to get hot, so it needs exactly the opposite. The Israeli physicist Zvi |tabor| Tabor developed a |sel| selective coating for it. For |sun| sunlight it is black, and for |heat| heat it is like shiny metal. So it takes in almost all the light, and gives out very little.",
      'הנה דוגמה מהגגות |roof| של ישראל. דוד שמש צריך להתחמם, ולכן הוא צריך בדיוק את ההפך. הפיזיקאי הישראלי צבי |tabor| תבור פיתח בשבילו |sel| ציפוי בררן. מול אור |sun| השמש הוא שחור, ומול |heat| החום הוא כמו מתכת מבריקה. כך הוא קולט כמעט את כל האור, ופולט מעט מאוד.', 3.6],
    ['c1', "White paint has one problem: it doesn't stay |stay| white. This is called coating |age| degradation. In space, |uv| ultraviolet light and charged particles slowly break the paint down. And |vapor| vapors from the satellite itself settle on it, and turn brown in the sunlight.",
      'לצבע הלבן יש בעיה אחת: הוא לא נשאר |stay| לבן. לזה קוראים |age| הזדקנות הציפוי. בחלל, |uv| אור על-סגול וחלקיקים טעונים מפרקים את הצבע לאט. וגם |vapor| אדים שיוצאים מהלוויין עצמו מתיישבים עליו, ומשחימים בשמש.', 1.2],
    ['c2', 'Take a satellite whose radiator gets some |some| sunlight. On the first day, the white paint takes in a |fifth| fifth of the light. After |seven| seven years, almost half. The tap is a little more |open| open, and the temperature climbs from nine degrees to |thirty| thirty-one. For the |battery| battery, that is already too hot.',
      'ניקח לוויין שהמקרן שלו מקבל |some| קצת שמש. ביום הראשון, הצבע הלבן קולט |fifth| חמישית מהאור. אחרי |seven| שבע שנים, כמעט חצי. הברז פתוח |open| קצת יותר, והטמפרטורה עולה מתשע מעלות |thirty| לשלושים ואחת. בשביל |battery| הסוללה זה כבר חם מדי.', 1.0,
      'ניקח לוויין שהמקרן שלו מקבל קצת שמש. ביום הראשון, הצבע הלבן קולט חמישית מהאור. אחרי 7 שנים, כמעט חצי. הברז פתוח קצת יותר, והטמפרטורה עולה מ-9 מעלות ל-31. בשביל הסוללה זה כבר חם מדי.'],
    ['c3', "So engineers plan for the |last| last day, and not for the first. For long missions they choose mirror |tiles| tiles, which hardly age: a thin sheet of |glass| glass, with |silver| silver behind it. The silver sends the sunlight back, and the glass gives out the heat. The tiles are laid one by one, by |hand| hand.",
      'לכן מתכננים לפי |last| היום האחרון, ולא לפי הראשון. למשימות ארוכות בוחרים |tiles| אריחי מראה, שכמעט לא מזדקנים: |glass| זכוכית דקה, ומאחוריה |silver| כסף. הכסף מחזיר את אור השמש, והזכוכית פולטת את החום. את האריחים מדביקים אחד אחרי השני, |hand| ביד.', 3.6],
    ['d1', "There's also a way that needs no coating at all. If the Sun always shines from the |same| same side, that side gets hot, and the other one |freezes| freezes. The difference can pass |hundred| two hundred degrees. The solution doesn't weigh a gram: turn |slowly| slowly. Each side warms up a little, and then rests in the shade.",
      'יש גם דרך שלא צריך בשבילה שום ציפוי. אם השמש מאירה תמיד מאותו |same| צד, הצד הזה מתחמם, והצד השני |freezes| קופא. ההפרש ביניהם יכול לעבור |hundred| מאתיים מעלות. הפתרון לא שוקל אפילו גרם: להסתובב |slowly| לאט. כל צד מתחמם קצת, ואז נח בצל.', 1.0,
      'יש גם דרך שלא צריך בשבילה שום ציפוי. אם השמש מאירה תמיד מאותו צד, הצד הזה מתחמם, והצד השני קופא. ההפרש ביניהם יכול לעבור 200 מעלות. הפתרון לא שוקל אפילו גרם: להסתובב לאט. כל צד מתחמם קצת, ואז נח בצל.'],
    ['d2', "That's what the |apollo| Apollo spacecraft did on the way to the Moon, for three |days| days. They turned slowly, one to three times an |hour| hour. The astronauts called it the |bbq| barbecue roll.",
      'כך עשו חלליות |apollo| אפולו בדרך לירח, במשך שלושה |days| ימים. הן הסתובבו לאט, פעם אחת עד שלוש פעמים |hour| בשעה. האסטרונאוטים קראו לזה |bbq| גלגול ברביקיו.', 2.4,
      'כך עשו חלליות אפולו בדרך לירח, במשך 3 ימים. הן הסתובבו לאט, פעם אחת עד 3 פעמים בשעה. האסטרונאוטים קראו לזה גלגול ברביקיו.'],
    ['d3', "Our |sat| satellite can't turn like that, because its camera has to look at the Earth. So its coatings share the work: a shiny |blanket| blanket on most sides, and mirror |tiles| tiles on the side that the Sun never reaches.",
      'הלוויין |sat| שלנו לא יכול להסתובב ככה, כי המצלמה שלו חייבת להביט אל כדור הארץ. אצלו הציפויים מתחלקים בעבודה: שמיכה |blanket| מבריקה על רוב הדפנות, ואריחי |tiles| מראה על הדופן שהשמש אף פעם לא מגיעה אליה.', 3.6],
    ['r1', "Let's go over it once more. |one| Every coating has two numbers, and the ratio between them sets the temperature. |two| The same surface can be white for sunlight, and black for heat. |three| Coatings age, so we plan for the last day. |four| And when the Sun always shines from one side, we turn slowly.",
      'נסכם. |one| לכל ציפוי יש שני מספרים, והיחס ביניהם קובע את הטמפרטורה. |two| אותו משטח יכול להיות לבן מול השמש, ושחור מול החום. |three| ציפויים מזדקנים, ולכן מתכננים לפי היום האחרון. |four| וכשהשמש תמיד באותו צד, מסתובבים לאט.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you drag a point on a map of coatings, and see where a ball in the sunlight stops. Before you start, try to guess: |guess| a gray ball takes in forty percent, and gives out forty percent. Will it be hotter than the black ball, colder, or almost the same?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| גוררים נקודה על מפה של ציפויים, ורואים על איזו טמפרטורה נעצר כדור בשמש. לפני שמתחילים, נסו לנחש: |guess| כדור אפור קולט ארבעים אחוז, ופולט ארבעים אחוז. האם הוא יהיה חם יותר מהכדור השחור, קר יותר, או כמעט אותו דבר?', 1.4,
      'ועכשיו תורכם. בהדגמה הראשונה גוררים נקודה על מפה של ציפויים, ורואים על איזו טמפרטורה נעצר כדור בשמש. לפני שמתחילים, נסו לנחש: כדור אפור קולט 40 אחוז, ופולט 40 אחוז. האם הוא יהיה חם יותר מהכדור השחור, קר יותר, או כמעט אותו דבר?']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, H = window.Heat, P = window.Parts, L = window.Lab, X = F.x, D = Math.PI / 180, RED = '#ff9447', SUN = '#ffd36b', TAN = '#c9954f', UV = '#b48cff', IR = '#ff8fb0';
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069'; }
    function pc(v) { return '\u2066' + Math.round(v) + '%\u2069'; }
    function mix(a, b, u) { return '#' + a.map(function (v, j) { var x = Math.round(v + (b[j] - v) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
    function tc(v) { return mix(H.rgb(v), [255, 255, 255], F.clamp((-20 - v) / 100) * 0.45); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }

    /* ---- a ball in the sunlight, with one coating or another ---- */
    var COAT = { gray: ['#8b93a0', 0.1, 0.6], black: ['#15171b', 0.05, 0.8], white: ['#f2f4f7', 0, 0.75], gold: ['#f0ae38', 0.95, 0.2] }, LEFT = S.unit([-0.6, 0.98, -0.3]);
    function orb(name, o) { o = o || {}; var b = COAT[name]; F.sat({ stars: o.stars == null ? 0.8 : o.stars, sat: null, items: [{ m: 'ball', M: S.mat([0, 0, 0], null, [0.72, 0.72, 0.72]), c: b[0], metal: b[1], r: b[2] }], cam: Object.assign({ yaw: 60, pitch: 10, dist: o.d || 5.6, fov: 34, at: [0, 0, 0], shift: o.shift || [-0.245, 0.035] }, o.cam), sun: LEFT, shine: 0, amb: 0.3, shadow: 0, marks: { c: [0, 0, 0], e: [0, 0, -0.72] } }); return F.spot.c ? [F.spot.c[0], F.spot.c[1], F.spot.c[1] - F.spot.e[1]] : [470, 578, 150]; }
    /* a new coat spreads over the ball from the left. l: [[moment, coat], ...] */
    function coats(l, o) { var i, u, c = orb(l[0][1], o); for (i = 1; i < l.length; i++) { u = F.at(l[i][0]); u = F.go(u, u + 1.1); if (u <= 0) break; X.save(); X.beginPath(); X.rect(c[0] - c[2] - 6, c[1] - c[2] - 6, (2 * c[2] + 12) * u, 2 * c[2] + 12); X.clip(); orb(l[i][1], o); X.restore(); } return c; }
    /* rows of sunlight: inn of n go in, the others bounce back */
    function rain(c, n, inn, al) {
      if (al <= 0) return; var k, m = (n - 1) / 2; for (k = 0; k < n; k++) {
        var rank = Math.abs(k - m) * 2 - (k > m ? 0.5 : 0), take = 0, j; for (j = 0; j < n; j++) if (Math.abs(j - m) * 2 - (j > m ? 0.5 : 0) < rank) take++; take = take < inn;
        var dy = (k / (n - 1) - 0.5) * 2 * c[2] * 0.86, q = Math.sqrt(1 - dy * dy / c[2] / c[2]), s = dy / c[2], hx = c[0] - c[2] * q, hy = c[1] + dy, u = (F.t * 0.45 + 0.382 * k) % 1, Z = 92, x0 = Math.max(20, c[0] - c[2] - 330), v, x;
        if (u < 0.6) { v = u / 0.6; x = F.lerp(x0 + Z, hx - 8, v); F.arrow([x - Z, hy], [x, hy], SUN, 5.5, { al: al * Math.min(1, v * 4) }); }
        else { v = (u - 0.6) / 0.4; if (take) { X.save(); X.globalAlpha *= al * (1 - v); var g = X.createRadialGradient(hx + 8, hy, 1, hx + 8, hy, 34); g.addColorStop(0, 'rgba(255,214,110,1)'); g.addColorStop(1, 'rgba(255,190,70,0)'); X.fillStyle = g; X.beginPath(); X.arc(hx + 8, hy, 34, 0, 7); X.fill(); X.restore(); } else { var a = [1 - 2 * q * q, 2 * q * s], p = 12 + 190 * v; F.arrow([hx + a[0] * p, hy + a[1] * p], [hx + a[0] * (p + Z), hy + a[1] * (p + Z)], SUN, 5, { al: al * Math.min(1, v * 6) * (1 - v) }); } }
      }
    }
    /* the heat that goes out: more waves, and longer ones, when the coating gives out more */
    function heat(c, T, eps, al) { if (al <= 0) return; var n = Math.max(1, Math.round(13 * eps)), k, a, l = 60 + 62 * eps, col = H.col(T); X.save(); X.globalAlpha *= al; for (k = 0; k < n; k++) { a = n < 2 ? -0.6 : F.lerp(-2.2, 1.0, k / (n - 1)); H.ray(X, c[0] + (c[2] + 14) * Math.cos(a), c[1] + (c[2] + 14) * Math.sin(a), c[0] + (c[2] + 14 + l) * Math.cos(a), c[1] + (c[2] + 14 + l) * Math.sin(a), col, 3 + 2.4 * eps, F.t * 1.4, { amp: 4 + 5 * eps, len: 34 }); } X.restore(); }
    /* the bath of the opening film, on the right half. T: degrees, the height of the water */
    function tub(T, inn, eps, al) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.save(); X.translate(900, 150); X.scale(0.86, 0.86); P.bath(F, 0.92 * (T + 273) / 284, eps < 0.1 ? -0.34 : 0.1 + eps, inn, inn); X.restore(); F.text('הטמפרטורה', 1434, 752, { s: 50, w: 800, a: 'center' }); X.restore(); }

    /* three coatings side by side: what comes in, what goes out, and where the ball stops */
    function three() {
      var A = [['gold', 'זהב מבריק', 25, 3, 200, 1], ['black', 'צבע שחור', 95, 87, 11, F.io('a3.black-0.1', null, 0.7)], ['white', 'צבע לבן', 20, 90, -82, 1]], w = F.io('a3.ratio-0.6', null, 0.6), W = 400;
      A.forEach(function (k, i) {
        var x = [1590, 960, 330][i], al = k[5], u, c = tc(k[4]); if (al <= 0) return; X.save(); X.globalAlpha *= al; F.window([x, 318, 116], function () { X.fillStyle = '#0a1430'; X.fillRect(x - 120, 190, 240, 250); orb(k[0], { d: 4.9, stars: 0, shift: [(x - 960) / 1920, (318 - 540) / 1080] }); }, { c: 'rgba(255,255,255,.35)' });
        F.text(k[1], x, 510, { s: 56, w: 800, a: 'center' });
        u = i === 1 ? F.go('a3.black+0.4', 'a3.black+1.6') : 1; [['נכנס', k[2] * u, SUN, 556], ['יוצא', k[3] * (i === 1 ? F.go('a3.black+2.4', 'a3.black+3.6') : 1), RED, 626]].forEach(function (b) { X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x + W / 2 - W, b[3], W, 44); X.fillStyle = b[2]; X.fillRect(x + W / 2 - W * b[1] / 100, b[3], W * b[1] / 100, 44); F.text(b[0], x + W / 2 + 96, b[3] + 38, { s: 42, w: 600, c: b[2] }); });
        F.text(deg(k[4]), x, 806, { s: 118, w: 800, a: 'center', c: c, al: i === 1 ? F.io('a3.black+5.6', null, 0.6) : 1 }); F.text(['נכנס יותר ממה שיוצא', 'כמעט אותו דבר', 'יוצא יותר ממה שנכנס'][i], x, 884, { s: 44, w: 700, a: 'center', c: C.w, al: w }); X.restore();
      });
    }

    /* ---- a mirror on the Moon, from its side ---- */
    function band(a, b, w, col, al, head) {
      if (w < 0.5 || al <= 0) return; var d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], n = [-u[1] * w / 2, u[0] * w / 2], h = head ? Math.max(30, w * 0.62) : 0, e = [b[0] - u[0] * h, b[1] - u[1] * h], m;
      X.save(); X.globalAlpha *= al; var g = X.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, head ? col : 'rgba(0,0,0,0)'); g.addColorStop(0.35, col); g.addColorStop(1, col); X.fillStyle = g; X.beginPath(); X.moveTo(a[0] + n[0], a[1] + n[1]); X.lineTo(e[0] + n[0], e[1] + n[1]); X.lineTo(e[0] - n[0], e[1] - n[1]); X.lineTo(a[0] - n[0], a[1] - n[1]); X.fill();
      if (head) { m = Math.max(1.5, (w + 36) / w); X.beginPath(); X.moveTo(e[0] + n[0] * m, e[1] + n[1] * m); X.lineTo(b[0], b[1]); X.lineTo(e[0] - n[0] * m, e[1] - n[1] * m); X.fill(); } X.restore();
    }
    /* sun, back, out: how clearly each is seen; a: the share of the light that goes in; dust: 0 to 1; hot: the batteries, 0 to 1; br: a brush that goes over the mirror, 0 to 1 */
    function bench(o) {
      var Y = 640, x0 = 130, x1 = 890, i, g, W = 170, bx = 590 + 200 * Math.sin((F.t - F.at('a4.brush')) * 2.6), hot = o.hot || 0; band([452, 176], [640, Y], W, SUN, 0.92 * o.sun); if (o.back > 0) band([640, Y], [640 + 170 * o.back, Y - 420 * o.back], W * (1 - o.a), SUN, 0.5 * o.back, true); if (o.out > 0) band([262, Y - 6], [262, Y - 6 - 300 * o.out], 46, RED, o.out, true);
      band([640, Y + 34], [640, Y + 128], W * o.a, SUN, 0.95 * o.back, true);
      X.save(); g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#b9c8da'); g.addColorStop(0.3, '#f4f9ff'); g.addColorStop(0.62, '#a9bace'); g.addColorStop(1, '#dfe9f4'); X.fillStyle = g; X.fillRect(x0, Y, x1 - x0, 34); X.fillStyle = 'rgba(8,16,32,.55)'; for (i = 1; i < 10; i++) X.fillRect(x0 + i * 76 - 1.5, Y, 3, 34); X.restore();
      if (o.dust > 0) for (i = 0; i < 520; i++) { var r = F.rnd(i, 3), r2 = F.rnd(i, 5), u = F.clamp(o.dust * 1.5 - r2 * 0.5), px = x0 + 6 + r * (x1 - x0 - 12), near = o.br > 0 ? o.br * Math.exp(-Math.pow((px - bx) / 70, 2)) : 0, py = Y - 3 - r2 * 13 - (1 - u) * (1 - u) * 460 - near * 34 * F.rnd(i, 7); if (u > 0) F.dot(px, py, 4 + 5 * r2, i % 3 ? '#6b645d' : '#4d4843', { al: Math.min(1, u * 3) }); }
      if (o.br > 0) { X.save(); X.globalAlpha *= o.br; X.translate(bx, Y - 8); X.rotate(-0.16 * Math.cos((F.t - F.at('a4.brush')) * 2.6)); X.strokeStyle = '#d9c9a3'; X.lineWidth = 4; for (i = 0; i < 30; i++) { X.beginPath(); X.moveTo(-70 + i * 4.8, -84); X.lineTo(-82 + i * 5.7, 0); X.stroke(); } X.fillStyle = '#8b96a5'; X.beginPath(); X.roundRect(-78, -124, 156, 46, 8); X.fill(); X.fillStyle = '#dfe5ec'; X.beginPath(); X.roundRect(-20, -350, 40, 230, 18); X.fill(); X.restore(); }
      X.save(); X.fillStyle = mix([38, 50, 76], [176, 72, 34], hot); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 4; X.beginPath(); X.roundRect(420, 772, 330, 96, 14); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.7)'; X.fillRect(750, 802, 14, 36); F.text('הסוללות', 585, 838, { s: 48, w: 700, a: 'center' }); X.restore(); F.text('מראה', 250, Y + 100, { s: 48, w: 700, a: 'center' });
    }

    /* ---- two kinds of light ---- */
    function wave(x0, x1, y, len, amp, col, w, v, al) { if (al <= 0) return; var g = X.createLinearGradient(x0, 0, x1, 0), c = [1, 3, 5].map(function (i) { return parseInt(col.substr(i, 2), 16); }).join(','); g.addColorStop(0, 'rgba(' + c + ',1)'); g.addColorStop(0.82, 'rgba(' + c + ',1)'); g.addColorStop(1, 'rgba(' + c + ',0)'); X.save(); X.globalAlpha *= al; X.strokeStyle = g; X.lineWidth = w; X.lineJoin = 'round'; X.shadowColor = col; X.shadowBlur = 22; X.beginPath(); for (var x = x0; x <= x1; x += 1.5) X[x > x0 ? 'lineTo' : 'moveTo'](x, y + amp * Math.sin(2 * Math.PI * (x / len - F.t * v))); X.stroke(); X.restore(); }
    function sun(x, y, r) { var g = X.createRadialGradient(x, y, r * 0.3, x, y, r * 2.4); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.36, '#ffe08a'); g.addColorStop(0.43, 'rgba(255,190,70,.5)'); g.addColorStop(1, 'rgba(255,160,40,0)'); X.fillStyle = g; X.beginPath(); X.arc(x, y, r * 2.4, 0, 7); X.fill(); }

    /* one panel, seen twice: on the right in sunlight, on the left in the light of heat. u: 0 = white paint, 1 = shiny metal; a, b: how clearly the arrows are seen */
    var FACE = { white: { c: '#f4f6f9', metal: 0, r: 0.7 }, black: { c: '#1b1e24', metal: 0, r: 0.8 }, metal: { c: '#96a3b4', metal: 1, r: 0.2 } }, GAP = 1.42;
    function twice(u, a, b) {
      var q = [], add = function (y, f, al, k) { q.push(Object.assign({ m: 'box', M: S.mat([0.004 * k, y, 0], null, [0.08, 1.2 + 0.01 * k, 1.2 + 0.01 * k]), sz: [0.08, 1.2, 1.2], a: al }, FACE[f])); }; if (u < 1) { add(-GAP, 'white', 1, 0); add(GAP, 'black', 1, 0); } if (u > 0) { add(-GAP, 'metal', u, 1); add(GAP, 'metal', u, 1); }
      F.sat({ sat: null, items: q, stars: 0.8, cam: { yaw: 46, pitch: 9, dist: 14, fov: 13, at: [0.25, 0, 0], shift: [0, 0.03] }, sun: S.unit([0.9, -0.5, -0.5]), shine: 0.3, amb: 0.5, marks: { a: [0, -GAP, -0.6], b: [0, GAP, -0.6], a2: [0, -GAP, 0.6], b2: [0, GAP, 0.6] },
        over: function (c, cam) {
          var k, v, p, s, d = S.unit([0.62, -0.42, -0.66]), e, Z = 0.42; for (k = 0; k < 5; k++) { p = [0.05, -GAP + [-0.34, 0.3, 0.0, -0.2, 0.36][k], -0.46 + k * 0.1]; v = (F.t * 0.42 + 0.31 * k) % 1; e = S.unit(u > 0.5 ? [0.62, 0.42, 0.66] : [[0.7, -0.6, -0.4], [0.6, -0.75, 0.2], [0.7, -0.3, 0.6], [0.75, -0.65, 0.05], [0.6, 0.2, -0.75]][k]); c.save(); c.globalAlpha *= a; if (v < 0.5) { s = 1 - v / 0.5; c.globalAlpha *= Math.min(1, v * 8); S.arrow(c, cam, S.add(p, d, s * 0.7 + Z), S.add(p, d, s * 0.7), SUN, 3.4); } else { s = (v - 0.5) / 0.5; c.globalAlpha *= 1 - s; S.arrow(c, cam, S.add(p, e, 0.06 + s * 0.6), S.add(p, e, 0.06 + s * 0.6 + Z), SUN, 3.4); } c.restore(); }
          for (k = 0; k < 9; k++) { v = k === 4 ? 1 - 0.4 * u : 1 - u; if (v <= 0) continue; p = [0.05, GAP + ((k % 3) - 1) * 0.36, (Math.floor(k / 3) - 1) * 0.36]; c.save(); c.globalAlpha *= v * b; H.ray3(c, cam, p, [0.05 + (u > 0.5 ? 0.5 : 1.0), p[1] + ((k % 3) - 1) * 0.1, p[2] * 1.35], IR, 3.2, F.t * 1.3 + F.rnd(k, 4), { len: 26, amp: 5 }); c.restore(); }
        } });
    }

    /* ---- a water heater on a roof ---- */
    function roof(o) {
      var g = X.createLinearGradient(0, 0, 0, 800), it = [], i, tilt = S.turn([0, 1, 0], -42), at = [0, 0, -0.92]; g.addColorStop(0, '#2d6fb4'); g.addColorStop(0.7, '#8fc3ea'); g.addColorStop(1, '#d5ebf8'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
      function put(m, p, turn, size, c, x) { it.push(Object.assign({ m: m, M: S.mat(p, turn, size), sz: m === 'box' ? size : [1, 1, 1], c: c, r: 0.7 }, x)); }
      function on(p) { return S.add(at, S.apply(tilt, p)); }
      put('box', [0, 0, 0.06], null, [16, 16, 0.12], '#e6e3da'); put('box', [-7, 0, -0.35], null, [0.3, 16, 0.75], '#efece4'); put('box', [0, 7.4, -0.35], null, [16, 0.3, 0.75], '#e2ded4');
      put('box', at, tilt, [2.0, 1.12, 0.1], '#aab2bd', { metal: 0.6, r: 0.4 }); put('box', on([0, 0, -0.052]), tilt, [1.88, 1.0, 0.02], '#0d1118', { r: 0.32 }); for (i = 0; i < 9; i++) put('box', on([0, -0.44 + i * 0.11, -0.066]), tilt, [1.86, 0.014, 0.012], '#29313e', { r: 0.4 });
      put('rod', [-1.12, 0, -2.02], S.turn([1, 0, 0], 90), [0.31, 0.31, 1.35], '#f3f4f5', { r: 0.45 }); [-0.42, 0.42].forEach(function (y) { put('box', [-1.12, y, -0.9], null, [0.05, 0.05, 1.8], '#8f98a4', { metal: 0.6 }); put('box', [-0.86, y, -0.62], S.turn([0, 1, 0], -14), [0.04, 0.04, 1.3], '#8f98a4', { metal: 0.6 }); });
      put('rod', [-0.98, 0.5, -1.72], S.turn([0, 1, 0], -20), [0.03, 0.03, 0.5], '#5c6470');
      F.sat({ sat: null, items: it, stars: 0, cam: Object.assign({ yaw: 34, pitch: 13, dist: 7.6, fov: 34, at: [-0.2, 0, -1.15], shift: [-0.2, 0.05] }, o.cam), sun: S.unit([0.75, 0.35, -0.8]), shine: 0.4, amb: 0.5, over: function (c, cam) {
        var k, v, p, n = S.apply(tilt, [0, 0, -1]); for (k = 0; k < 5; k++) { p = on([[-0.6, -0.2, 0.2, 0.6, 0][k], [-0.3, 0.25, -0.1, 0.3, 0.05][k], -0.07]); v = (F.t * 0.5 + 0.23 * k) % 1; c.save(); c.globalAlpha *= o.sun * Math.min(1, v * 6, (1 - v) * 8); S.arrow(c, cam, S.add(p, S.unit([0.62, 0.5, -0.9]), 1.6 * (1 - v) + 0.42), S.add(p, S.unit([0.62, 0.5, -0.9]), 1.6 * (1 - v)), '#ffe27a', 3.4); c.restore(); }
        if (o.heat > 0) { p = on([0.45, -0.2, -0.07]); c.save(); c.globalAlpha *= o.heat; H.ray3(c, cam, p, S.add(p, n, 0.75), '#ff6d4a', 3, F.t * 1.3, { len: 20, amp: 4 }); c.restore(); }
      } });
    }

    /* ---- a satellite whose radiator gets some sunlight: the white turns yellow ---- */
    var DOWN = S.unit([0.25, -Math.sin(20 * D), -Math.cos(20 * D)]);
    function alpha(y) { return 0.2 + 0.35 * (1 - Math.exp(-y / 4)); }
    function panel(y, o) {
      o = o || {}; var u = F.clamp((alpha(y) - 0.2) / 0.35), rc = S.mixHex('#f6f8fb', '#a5762f', u), t = o.tiles; if (t != null) rc = '#8d8f92';
      F.sat(Object.assign({ stars: 0.8, sat: { wing: 0, rad: 0.8 }, map: function (it) { it = it.map(function (i) { return i.id === 'rad' ? Object.assign(i, { c: rc, k: 0, metal: 0, r: 0.8, e: rc, ek: t != null ? 0.05 : 0.12 }) : i; }); if (t != null) for (var k = 0; k < 36; k++) { var v = F.clamp(t * 36 - k), q; if (v <= 0) continue; q = [((k % 6) - 2.5) * 0.146, -0.545 - (1 - v) * 0.5, (Math.floor(k / 6) - 2.5) * 0.146]; it.push({ m: 'box', M: S.mat(q, null, [0.134, 0.012, 0.134]), sz: [0.134, 0.012, 0.134], c: '#e2ebf5', metal: 0.55, r: 0.12, a: Math.min(1, v * 2) }); } return it; },
        cam: Object.assign({ yaw: -52, pitch: 14, dist: 4.6, fov: 34, at: [0, -0.1, 0], shift: [-0.2, 0.02] }, o.cam), sun: DOWN, shine: 0.3, amb: 0.3 }, o.over ? { over: o.over } : {}));
    }
    /* what falls on the paint: violet light, charged particles, and vapors that come out of the body and stay there */
    function attack(c, cam) {
      var k, v, p, a = F.io('c1.uv-0.3', null, 0.7), b = F.io('c1.vapor-0.3', null, 0.7), z; for (k = 0; k < 6; k++) { p = [-0.33 + (k % 3) * 0.33, -0.55, -0.22 + Math.floor(k / 3) * 0.42]; c.save(); c.globalAlpha *= a; if (k % 2) { v = (F.t * 0.9 + k * 0.21) % 1; z = cam.at(S.add(p, DOWN, 1.7 * (1 - v))); if (z) { c.globalAlpha *= Math.min(1, v * 6); c.fillStyle = C.ice; c.shadowColor = C.ice; c.shadowBlur = 14; c.beginPath(); c.arc(z[0], z[1], 4, 0, 7); c.fill(); } } else H.ray3(c, cam, S.add(p, DOWN, 1.6), S.add(p, DOWN, 0.05), UV, 2.8, F.t * 2.2, { len: 9, amp: 4 }); c.restore(); }
      for (k = 0; k < 46; k++) { v = F.clamp((F.t - F.at('c1.vapor') - F.rnd(k, 1) * 4) / 2.6); if (v <= 0) continue; p = [-0.4 + 0.8 * F.rnd(k, 2), -0.55, -0.4 + 0.8 * F.rnd(k, 3)]; var s = [0.54, -0.42, -0.5 + F.rnd(k, 4)], w = F.eio(v); z = cam.at([F.lerp(s[0], p[0], w), F.lerp(s[1], p[1], w) - 0.34 * Math.sin(Math.PI * w), F.lerp(s[2], p[2], w)]); if (!z) continue; c.save(); c.globalAlpha *= b * Math.min(1, v * 3) * (v < 1 ? 0.95 : 0.7); c.fillStyle = v < 1 ? '#d9a566' : '#94652c'; c.beginPath(); c.arc(z[0], z[1], v < 1 ? 3 : 4.6, 0, 7); c.fill(); c.restore(); }
    }

    /* a mirror tile from its side: glass, and silver behind it */
    function tile() {
      var gl = F.io('c3.glass-0.5', null, 0.6), si = F.io('c3.silver-0.3', null, 0.6), su = F.io('c3.silver+0.7', null, 0.7), b = F.go('c3.silver+1.2', 'c3.silver+2.2'), h = F.io('c3.silver+3.6', null, 0.8), i, n, g, x, yy;
      band([330, 170], [620, 640], 130, SUN, 0.9 * su); band([620, 640], [620 + 250 * b, 640 - 420 * b], 120, SUN, 0.55 * b, true);
      X.save(); X.globalAlpha *= gl; g = X.createLinearGradient(0, 480, 0, 640); g.addColorStop(0, 'rgba(190,226,255,.46)'); g.addColorStop(1, 'rgba(120,180,240,.20)'); X.fillStyle = g; X.fillRect(140, 480, 940, 160); X.fillStyle = 'rgba(255,255,255,.8)'; X.fillRect(140, 480, 940, 4); X.restore();
      X.save(); X.globalAlpha *= si; g = X.createLinearGradient(140, 0, 1080, 0); g.addColorStop(0, '#8f9bab'); g.addColorStop(0.3, '#f7fbff'); g.addColorStop(0.55, '#aab6c6'); g.addColorStop(0.8, '#ffffff'); g.addColorStop(1, '#98a5b6'); X.fillStyle = g; X.fillRect(140, 640, 940, 52); X.restore();
      for (i = 0; i < 5; i++) { x = [170, 244, 944, 1010, 1060][i]; if (h > 0) { X.save(); X.globalAlpha *= h; H.ray(X, x, 470, x, 470 - 230 * h, RED, 8, F.t * 1.3, { amp: 12, len: 62 }); X.restore(); } }
      F.text('זכוכית', 1130, 580, { s: 58, w: 700, a: 'left', c: C.ice, al: gl }); F.text('כסף', 1130, 690, { s: 58, w: 700, a: 'left', al: si });
    }

    /* ---- the wall of a spacecraft that the Sun heats from one side: the numbers of the topic's own demonstration ---- */
    /* turn(t): turns an hour; the clock runs 600 times faster. Returns the temperature of 36 strips, and how far the wall has turned */
    function strips(a, turn) {
      var N = 36, T = [], k, s, ang = 0, h = 1 / 60, dt = 600 * h, sg = 5.670374e-8; for (k = 0; k < N; k++) T.push(20); a = F.at(a); for (s = a; s < F.t; s += h) { ang = (ang + turn(s) * 360 / 3600 * dt) % 360; for (k = 0; k < N; k++) { var q = Math.max(0, Math.cos((k * 360 / N + ang) * D)) * 0.4 * 1361, tk = T[k] + 273.15; T[k] += (q + 14 - 0.6 * sg * tk * tk * tk * tk + 0.9 * (T[(k + N - 1) % N] + T[(k + 1) % N] - 2 * T[k])) * dt / 5400; } } return { T: T, ang: ang };
    }
    function ship(w, cam, o) {
      o = o || {}; var N = 36, it = [], i, a, q, c; for (i = 0; i < N; i++) { a = (i + 0.5) * 360 / N + w.ang; q = S.turn([1, 0, 0], a); c = H.col(w.T[i]); it.push({ m: 'box', M: S.mat(S.scale(S.apply(q, [0, 1, 0]), 0.98), q, [2.6, 0.04, 0.174]), sz: [2.6, 0.04, 0.174], c: c, r: 0.7, metal: 0.1, e: c, ek: 0.32 }); }
      it.push({ m: 'cone', M: S.mat([1.95, 0, 0], S.turn([0, 1, 0], -90), [0.98, 0.98, 1.2]), c: '#aeb6c2', metal: 0.6, r: 0.35 }, { m: 'bell', M: S.mat([-1.75, 0, 0], S.turn([0, 1, 0], -90), [0.62, 0.62, 0.9]), c: '#8d7f74', metal: 0.8, r: 0.35 }, { m: 'rod', M: S.mat([-1.32, 0, 0], S.turn([0, 1, 0], 90), [0.96, 0.96, 0.05]), c: '#39414d', r: 0.6 });
      F.sat({ sat: null, items: it, stars: o.stars == null ? 0.8 : o.stars, cam: Object.assign({ yaw: 14, pitch: 46, dist: 9.0, fov: 34, at: [0.2, 0, 0], shift: [-0.2, 0.03] }, cam), sun: [0, 1, 0], shine: 0, amb: 0.55, shadow: 0, marks: { hot: [0, 1.0, -0.3], cold: [0, -1.0, -0.3] }, over: function (c2, cam2) { var k, v; for (k = -1; k <= 1; k++) { v = (F.t * 0.55 + k * 0.31 + 1) % 1; c2.save(); c2.globalAlpha *= (o.sun == null ? 1 : o.sun) * Math.min(1, v * 5, (1 - v) * 6); S.arrow(c2, cam2, [k * 0.8, 3.0 - v * 1.3, 0], [k * 0.8, 2.45 - v * 1.3, 0], SUN, 3.6); c2.restore(); } if (o.turn > 0) { c2.save(); c2.globalAlpha *= o.turn; L.ring3(c2, cam2, [1.35, 0, 0], [1, 0, 0], 1.32, 200, 330, C.mint, 4, true); c2.restore(); } } });
    }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['שני מספרים', 'לכל ציפוי'], ['לבן לשמש,', 'שחור לחום'], ['ציפויים', 'מזדקנים'], ['מסתובבים', 'לאט']];
    function parts(i, px, py, r, sh) {
      if (i === 0) { orb('gold', { d: 9.4, stars: 0, shift: [sh[0] + r * 0.4 / 1920, sh[1] - r * 0.02 / 1080] }); orb('white', { d: 9.4, stars: 0, shift: [sh[0] - r * 0.46 / 1920, sh[1] + r * 0.02 / 1080] }); }
      else if (i === 1) F.sat({ stars: 0, sat: null, items: [-1, 1].map(function (k) { return Object.assign({ m: 'box', M: S.mat([0, k * 0.5, 0], null, [0.07, 1, 1.5]), sz: [0.07, 1, 1.5] }, FACE[k < 0 ? 'white' : 'black']); }), cam: { yaw: 24, pitch: 12, dist: 11, fov: 34, at: [0, 0, 0], shift: sh }, sun: S.unit([0.9, -0.5, -0.7]), shine: 0.3, amb: 0.5 });
      else if (i === 2) F.sat({ stars: 0, sat: null, items: [0, 1, 2, 3].map(function (k) { var c = S.mixHex('#f6f8fb', '#a5762f', k / 3); return { m: 'box', M: S.mat([0, 0.75 - k * 0.5, 0], null, [0.07, 0.48, 1.5]), sz: [0.07, 0.48, 1.5], c: c, e: c, ek: 0.1, r: 0.8 }; }), cam: { yaw: 24, pitch: 12, dist: 11, fov: 34, at: [0, 0, 0], shift: sh }, sun: S.unit([0.9, -0.5, -0.7]), shine: 0.3, amb: 0.5 });
      else ship(strips(F.t < F.at('r1') ? 's1-0.4' : 'r1-0.4', function () { return 2; }), { dist: 16.5, shift: sh }, { stars: 0, sun: 0, turn: 1 });
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.clip('ocean', { speed: 0.4 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 5 · נושא 4', ['צבע', 'שעושה קור'], { y: 470, s: 120 });
      } },
      { a: 's0.black-0.8', fi: 0.9, draw: function () {
        F.space(); var c = coats([['s0', 'black'], ['s0.white-0.4', 'white'], ['s0.gold-0.3', 'gold']], { d: 4.6, shift: [-0.21, 0.02] }), n = F.t < F.at('s0.white') ? 'black' : F.t < F.at('s0.gold') ? 'white' : 'gold'; rain(c, 8, n === 'black' ? 8 : n === 'white' ? 2 : 2, 1);
        F.say('s0.black-0.3', 's0.white-0.7', ['כדור שחור:', deg(5)], { y: 450, s: 100, cs: [null, H.col(5)] }); F.say('s0.white-0.2', 's0.gold-0.5', ['ואם נצבע', 'אותו בלבן?'], { y: 450, s: 92 }); F.say('s0.gold-0.2', 's0.hundreds-1.6', ['או נצפה', 'בזהב?'], { y: 450, s: 92, cs: [null, C.sun] }); F.say('s0.hundreds-1.3', 999, ['אותה שמש,', 'הפרש של', 'מאות מעלות'], { y: 410, s: 92, cs: [null, null, RED] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('הציפוי של הלוויין: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: two numbers ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var b = F.io('a1.tap-1.6', null, 0.8), e = F.io('a1.second-0.4', null, 0.8), T = key([['a2.closed-1.0', 5], ['a2.hundred+0.2', 200], ['a3.white+1.6', 200], ['a3.eighty', -82]]), inn = key([['a2.gold+0.6', 0.5], ['a2.quarters+1.2', 0.26], ['a3.white+0.8', 0.26], ['a3.white+2.6', 0.21]]), eps = key([['a2.three-0.8', 0.5], ['a2.three+1.0', 0.03], ['a3.open-1.0', 0.03], ['a3.open+0.6', 0.9]]), g = F.at('a2.gold+0.4'), w = F.at('a3.white+0.6'), gray = F.t < g;
        F.space(); var c = coats([['a1-0.4', 'gray'], ['a2.gold-0.4', 'gold'], ['a3.white-0.2', 'white']]); rain(c, gray || F.t < w ? 8 : 10, gray ? 4 : 2, F.io('a1.first-0.8', null, 0.7) * (1 - 0.65 * e * (1 - b))); heat(c, T, eps, e);
        F.say('a1+0.1', 'a1.first-0.4', ['לכל ציפוי', 'שני מספרים'], { y: 450, s: 100, cs: [null, C.sun] });
        F.text('1', 1790, 330, { s: 76, w: 800, c: C.sun, al: F.io('a1.first-0.1', 'a1.tap-1.7', 0.5, 0.4) }); F.text('כמה מאור השמש נקלט', 1724, 330, { s: 62, w: 700, al: F.io('a1.first-0.1', 'a1.tap-1.7', 0.5, 0.4) }); F.text('מקדם בליעה', 1724, 414, { s: 62, w: 800, c: SUN, al: F.io('a1.alpha-0.2', 'a1.tap-1.7', 0.5, 0.4) });
        F.text('2', 1790, 610, { s: 76, w: 800, c: C.sun, al: F.io('a1.second-0.1', 'a1.tap-1.7', 0.5, 0.4) }); F.text('כמה חום נפלט', 1724, 610, { s: 62, w: 700, al: F.io('a1.second-0.1', 'a1.tap-1.7', 0.5, 0.4) }); F.text('מקדם פליטה', 1724, 694, { s: 62, w: 800, c: RED, al: F.io('a1.eps-0.6', 'a1.tap-1.7', 0.5, 0.4) });
        tub(T, inn, eps, b); F.text('הברז: מקדם בליעה', 1262, 372, { s: 50, w: 700, a: 'left', c: SUN, al: F.io('a1.tap-0.6', 'a2.quarters-0.4', 0.5, 0.4) }); F.text('החור: מקדם פליטה', 1536, 892, { s: 50, w: 700, c: RED, al: F.io('a1.hole-0.8', 'a2.three-0.5', 0.5, 0.4) });
        F.text('קולט ' + pc(25), 1262, 372, { s: 62, w: 800, a: 'left', c: SUN, al: F.io('a2.quarters-0.1', 'a3.white+0.8', 0.5, 0.4) }); F.text('פולט ' + pc(3), 1536, 892, { s: 62, w: 800, c: RED, al: F.io('a2.three-0.2', 'a3.open-1.2', 0.5, 0.4) }); F.text('קולט ' + pc(20), 1262, 372, { s: 62, w: 800, a: 'left', c: SUN, al: F.io('a3.white+1.4', null, 0.5) }); F.text('פולט ' + pc(90), 1536, 892, { s: 62, w: 800, c: RED, al: F.io('a3.open-0.6', null, 0.5) });
        F.text(deg(T), c[0], c[1] + c[2] + 150, { s: 100, w: 800, a: 'center', c: tc(T), al: F.io('a2.closed-1.4', null, 0.6) });
      } },
      { a: 'a3.black-0.6', fi: 0.9, draw: function () { F.space(); three(); } },
      { a: 'a4-0.4', fi: 0.9, draw: function () { F.photo('ch5/rover', { z: [1.04, 1.16], y: 0.3 }); F.shade('r', 0.66); F.say('a4.rover-0.6', 'a4.mirrors-0.4', ['הרכב', 'על הירח'], { y: 450, s: 100 }); F.say('a4.mirrors-0.1', 999, ['מראות', 'מקררות', 'את הסוללות'], { y: 420, s: 88, cs: [C.ice] }); } },
      { a: 'a4.mirrors+3.6', fi: 0.8, draw: function () { F.space(); bench({ sun: F.io('a4.mirrors+3.8', null, 0.6), back: F.go('a4.mirrors+4.4', 'a4.mirrors+5.4'), out: F.go('a4.mirrors+5.6', 'a4.mirrors+6.6'), a: 0.09, dust: 0 }); F.say('a4.mirrors+4.6', 999, ['מראה נקייה:', 'פחות מעשירית', 'נכנסת'], { y: 420, s: 80, cs: [C.ice] }); } },
      { a: 'a4.dust-0.9', fi: 0.7, draw: function () { F.clip('drive', { speed: 0.6, z: 1.5, x: 0.75, y: 0.62 }); F.shade('r', 0.62); F.say('a4.dust-0.3', 999, ['אבק כהה', 'מתיישב', 'על המראות'], { y: 410, s: 80, cs: [TAN] }); } },
      { a: 'a4.half-1.4', fi: 0.7, draw: function () { F.space(); bench({ sun: 1, back: 1, out: 1, a: key([['a4.half-0.9', 0.09], ['a4.half+0.3', 0.45]]), dust: F.go('a4.half-1.9', 'a4.half'), br: F.io('a4.brush-0.4', 'a4.not-0.7', 0.5, 0.5), hot: F.go('a4.half', 'a4.not+0.4') }); F.say('a4.half-0.2', 'a4.brush-0.5', ['מראה מאובקת:', 'כמעט חצי נכנס'], { y: 450, s: 76, cs: [TAN] }); F.say('a4.brush-0.2', 'a4.not-0.9', ['הברישו אותן,', 'וזה לא עזר'], { y: 450, s: 84 }); F.say('a4.not-0.6', 'a4.end+0.8', ['הסוללות', 'לא התקררו'], { y: 450, s: 88, cs: [null, RED] }); F.rule('a4.end+0.6', 999, ['מה שקובע הוא היחס:', 'כמה אור נקלט, וכמה חום נפלט.'], { s: 88, cs: [C.sun] }); } },

      /* ---- part 2: white for sunlight, black for heat ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        F.space(); F.say('b1+0.3', 'b1.kinds-1.0', ['קולט מעט,', 'ופולט הרבה.', 'איך?'], { y: 410, s: 100, cs: [SUN, RED] }); var o = orb('white', { d: 4.6, shift: [-0.21, 0.02] }), z = 1 - F.io('b1.kinds-1.0', null, 0.6); rain(o, 10, 2, z); heat(o, -82, 0.9, z);
      } },
      { a: 'b1.kinds-0.9', fi: 0.9, draw: function () {
        F.space(); var a = F.io('b1.kinds-0.2', null, 0.7), b = F.io('b1.short-0.4', null, 0.6), h = F.io('b1.short+1.4', null, 0.7), q = F.io('b1.twenty-0.4', null, 0.6); wave(130, 1190, 380, 44, 52, SUN, 8, 1.1, a); sun(60, 380, 66 * a);
        X.save(); X.globalAlpha *= F.io('b1.kinds+0.5', null, 0.7); X.fillStyle = '#c3ccd8'; X.beginPath(); X.roundRect(70, 610, 52, 220, 8); X.fill(); X.restore(); wave(122, 1190, 720, 880, 92, IR, 8, 0.16, F.io('b1.kinds+0.5', null, 0.7));
        F.text('אור השמש', 1790, 360, { s: 80, w: 800, c: SUN, al: a }); F.text('גלים קצרים', 1790, 432, { s: 54, w: 600, al: b }); F.text('חום של לוח ב-20°', 1790, 700, { s: 72, w: 800, c: IR, al: F.io('b1.kinds+0.5', null, 0.7) }); F.text('גלים ארוכים פי 20', 1790, 772, { s: 54, w: 600, al: q });
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        var u = F.go('b2.metal-0.3', 'b2.metal+0.9'), w = 1 - F.io('b2.metal-0.4', null, 0.5), m = F.io('b2.metal+0.6', null, 0.6), wa = F.io('b2.white-0.3', null, 0.6), wb = F.io('b2.black-0.3', null, 0.6); F.space(); twice(u, F.io('b2+0.6', null, 0.6), F.io('b2+1.1', null, 0.6)); var A = F.spot.a, B = F.spot.b, A2 = F.spot.a2, B2 = F.spot.b2; if (!A) return;
        F.text('באור השמש', A[0] - 30, A[1] - 60, { s: 60, w: 800, a: 'center', c: SUN, al: F.io('b2+0.4', null, 0.6) }); F.text('באור של החום', B[0], B[1] - 60, { s: 60, w: 800, a: 'center', c: IR, al: F.io('b2+0.9', null, 0.6) });
        F.text('לבן: מחזיר', A2[0], A2[1] + 98, { s: 58, w: 800, a: 'center', al: wa * w }); F.text('כמעט שחור: פולט', B2[0], B2[1] + 98, { s: 58, w: 800, a: 'center', al: wb * w }); F.text('מבריק: מחזיר', A2[0], A2[1] + 98, { s: 58, w: 800, a: 'center', al: m }); F.text('מבריק: כמעט לא פולט', B2[0], B2[1] + 98, { s: 58, w: 800, a: 'center', al: m });
      } },
      { a: 'b3-0.4', fi: 0.9, draw: function () {
        roof({ sun: F.io('b3.sun-0.4', null, 0.7), heat: F.io('b3.heat-0.3', null, 0.7), cam: { yaw: 34 + (F.t - F.at('b3')) * 0.4 } }); F.shade('r', 0.74); F.say('b3.roof-0.4', 'b3.tabor-3.2', ['דוד שמש', 'צריך להתחמם'], { y: 450, s: 84, cs: [null, SUN] }); F.say('b3.tabor-2.8', 'b3.sel-0.6', ['צבי תבור,', 'פיזיקאי ישראלי'], { y: 450, s: 80 });
        F.term('b3.sel-0.3', 'b3.end+0.8', 'ציפוי בררן', ['שחור לאור השמש,', 'ומבריק לחום.'], { y: 420, s: 104, ss: 54 }); F.rule('b3.end+0.6', 999, ['אותו משטח יכול להיות', 'לבן לשמש, ושחור לחום.'], { s: 88, cs: [null, C.sun] });
      } },

      /* ---- part 3: the white that turns yellow ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { var y = key([['c1.stay-0.4', 0], ['c1.stay+2.4', 0.9], ['c1.uv', 0.9], ['c1.end+1.0', 3.4]]); F.space(); panel(y, { cam: { yaw: -52 + (F.t - F.at('c1')) * 0.3 }, over: attack }); F.say('c1+0.2', 'c1.age-0.5', ['הלבן', 'לא נשאר לבן'], { y: 450, s: 88, cs: [null, TAN] }); F.term('c1.age-0.2', 'c1.uv+1.0', 'הזדקנות הציפוי', ['עם השנים הוא משחים,', 'וקולט יותר אור.'], { y: 430, s: 84, ss: 50 }); F.say('c1.uv+1.4', 'c1.vapor-0.5', ['אור על-סגול', 'וחלקיקים', 'מפרקים את הצבע'], { y: 410, s: 76, cs: [UV, C.ice] }); F.say('c1.vapor-0.1', 999, ['אדים מהלוויין', 'מתיישבים ומשחימים'], { y: 450, s: 72, cs: [TAN] }); } },
      { a: 'c2-0.4', fi: 0.8, draw: function () {
        var y = key([['c2.fifth+1.6', 0], ['c2.seven+1.0', 7]]), T = key([['c2.open+0.6', 9], ['c2.thirty+0.4', 31]]); F.space(); panel(y, { cam: { yaw: -48 }, over: function (c, cam) { for (var k = -1; k <= 1; k++) { var v = (F.t * 0.5 + k * 0.33 + 1) % 1, p = [k * 0.3, -0.56, 0.1 * k]; c.save(); c.globalAlpha *= F.io('c2.some-0.5', null, 0.6) * Math.min(1, v * 6, (1 - v) * 6); S.arrow(c, cam, S.add(p, DOWN, 1.5 * (1 - v) + 0.4), S.add(p, DOWN, 1.5 * (1 - v)), SUN, 3.2); c.restore(); } } });
        F.say('c2.some-0.6', 'c2.fifth-1.6', ['מקרן שמקבל', 'קצת שמש'], { y: 450, s: 84, cs: [null, SUN] }); F.text(y < 0.5 ? 'היום הראשון' : 'שנה ' + Math.round(y), 1790, 320, { s: 66, w: 700, al: F.io('c2.fifth-1.2', 'c2.open-0.8', 0.5, 0.4) }); F.num('c2.fifth-0.8', 'c2.open-0.8', function () { return pc(alpha(y) * 100); }, 'מאור השמש נקלט', { y: 540, s: 220, c: y < 1 ? C.w : TAN });
        var z = F.io('c2.open-0.4', null, 0.6); if (z > 0) { P.thermo(F, 1400, 300, 420, T, { lo: -10, hi: 45, ok: [10, 30], al: z, s: 120 }); F.text('הטמפרטורה של הסוללה', 1790, 236, { s: 50, w: 700, al: z }); F.text('חם מדי', 1790, 560, { s: 72, w: 800, c: H.col(75), al: F.io('c2.battery-0.2', null, 0.5) }); }
      } },
      { a: 'c3-0.4', fi: 0.8, draw: function () { F.space(); panel(7, { cam: { yaw: -48 } }); F.say('c3+0.2', 999, ['מתכננים לפי', 'היום האחרון'], { y: 450, s: 92, cs: [null, C.sun] }); } },
      { a: 'c3.tiles-0.8', fi: 0.9, draw: function () { F.space(); tile(); F.term('c3.tiles-0.2', 'c3.hand-3.2', 'אריחי מראה', ['כמעט לא מזדקנים.'], { y: 330, s: 92, ss: 52 }); } },
      { a: 'c3.hand-2.9', fi: 0.9, draw: function () { F.space(); panel(0, { tiles: F.lin('c3.hand-3.2', 'c3.end+0.6'), cam: { yaw: -46, dist: 4.2 } }); F.say('c3.hand-1.6', 'c3.end+0.8', ['אריח אחרי אריח,', 'ביד'], { y: 450, s: 84, cs: [C.ice] }); F.rule('c3.end+0.6', 999, ['ציפוי מזדקן וקולט יותר אור.', 'מתכננים לפי היום האחרון.'], { s: 88, cs: [null, C.sun] }); } },

      /* ---- part 4: like a roast ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () {
        var w = strips('d1-24', function (t) { return t < F.at('d1.slowly') ? 0 : 2; }), hi = Math.max.apply(null, w.T), lo = Math.min.apply(null, w.T), p = F.io('d1.same-0.2', null, 0.6), q = F.io('d1.freezes-0.5', null, 0.6), n = F.go('d1.slowly', 'd1.slowly+2'); F.space(); ship(w, {}, { turn: F.io('d1.slowly-0.2', null, 0.6) });
        if (F.spot.hot) { F.text(deg(hi), F.spot.hot[0] - 190, F.spot.hot[1] - 60, { s: 78, w: 800, a: 'center', c: H.col(hi), al: p * (1 - n) }); F.text(deg(lo), F.spot.cold[0] + 60, F.spot.cold[1] - 120, { s: 78, w: 800, a: 'center', c: tc(lo), al: q * (1 - n) }); }
        F.say('d1.same-1.6', 'd1.hundred-1.4', ['השמש תמיד', 'מאותו צד'], { y: 450, s: 88, cs: [SUN] }); F.num('d1.hundred-1.0', 'd1.slowly-1.0', '200°', 'ויותר, בין צד לצד', { y: 540, s: 220, us: 56, c: RED }); F.say('d1.slowly-0.6', 'd1.slowly+2.6', ['מסתובבים', 'לאט'], { y: 450, s: 100, cs: [null, C.mint] }); F.say('d1.slowly+3.0', 999, ['קצת שמש,', 'ואז קצת צל'], { y: 450, s: 92, cs: [SUN, C.ice] });
      } },
      { a: 'd2-0.4', fi: 0.9, draw: function () { F.photo('film/apollo17-csm.jpg', { flat: true, z: [1.16, 1.22], y: [0.36, 0.42], x: 1 }); F.shade('r', 0.6); F.say('d2.apollo-0.6', 'd2.hour-2.6', ['אפולו,', 'בדרך לירח'], { y: 450, s: 92 }); F.num('d2.hour-2.2', 'd2.bbq-1.6', '\u20661\u20133\u2069', 'סיבובים בשעה', { y: 540, s: 220, c: C.mint }); F.term('d2.bbq-1.2', 999, 'גלגול ברביקיו', ['כך קראו לזה', 'האסטרונאוטים.'], { y: 430, s: 96, ss: 52 }); } },
      { a: 'd3-0.4', fi: 0.9, draw: function () {
        var y = key([['d3.sat', 24], ['d3.blanket+0.6', 12], ['d3.tiles+0.6', -50]]); F.space(); F.sat({ stars: 0.8, sat: { wing: 30, rad: 0.6 }, cam: { yaw: y, pitch: 12, dist: 6.7, fov: 34, at: [0, 0, 0.1], shift: [-0.175, 0.0] }, sun: S.unit([0.5, 0.35, -0.7]), shine: 0.5, amb: 0.34, over: function (c, cam) { c.save(); c.globalAlpha *= F.io('d3.sat+1.0', 'd3.blanket-2.6', 0.6, 0.5); S.arrow(c, cam, [0, 0, 0.86], [0, 0, 1.36], C.mint, 5); c.restore(); }, marks: { b: [0.5, 0.1, -0.1], r: [0.1, -0.52, -0.05] } });
        F.say('d3.sat', 'd3.blanket-2.6', ['הלוויין שלנו', 'חייב להביט', 'למטה'], { y: 410, s: 84 }); F.say('d3.blanket-0.4', 'd3.tiles-0.5', ['שמיכה', 'על רוב הדפנות'], { y: 450, s: 84, cs: [C.sun] }); F.say('d3.tiles-0.2', 'd3.end+0.8', ['אריחי מראה', 'בצד בלי השמש'], { y: 450, s: 84, cs: [C.ice] }); F.rule('d3.end+0.6', 999, ['שמש רק מצד אחד? מסתובבים לאט,', 'או נותנים לכל צד ציפוי משלו.'], { s: 80, cs: [null, C.sun] });
      } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var on = lamps('r1'), lit = -1; on.forEach(function (v, i) { if (v > 0.2) lit = i; }); F.space(); F.windows(on, { wait: F.io('r1', null, 0.8), names: NAMES, lit: lit, y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        F.space(); var u = F.io('r2.sim-0.8', 'r2.guess-0.4', 0.7, 0.5), g = F.io('r2.guess-0.2', null, 0.7); if (u > 0) { X.save(); X.globalAlpha *= u; F.sim('t4-map', { box: [200, 90, 1504, 855], crop: [0, 0, 570, 324], st: [['r2.sim-0.8', { a: 0.9, e: 0.85 }], ['r2.sim+2.0', { a: 0.9, e: 0.85 }], ['r2.sim+5.0', { a: 0.2, e: 0.9 }], ['r2.sim+8.0', { a: 0.25, e: 0.05 }]] }); X.restore(); }
        F.title('r2.turn-0.4', 'r2.sim-0.9', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        if (g > 0) { X.save(); X.globalAlpha *= g; var c = orb('gray', { d: 4.6, shift: [-0.21, 0.02] }); rain(c, 10, 4, 1); heat(c, 5, 0.4, 1); X.restore(); } F.say('r2.guess-0.1', 999, ['כדור אפור:', 'קולט ' + pc(40), 'פולט ' + pc(40)], { y: 330, s: 84, cs: [null, SUN, RED] }); F.say('r2.guess+5.2', 999, ['חם יותר מהשחור?', 'קר יותר?', 'כמעט אותו דבר?'], { y: 690, s: 64, w: 600 });
      } }
    ];
  }
});

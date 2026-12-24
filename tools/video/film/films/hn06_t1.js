/* Chapter 6, topic 1: how a wave carries information. Four parts, by the steps of the topic: a wave that passes the air, bits on a wave, the room a broadcast takes, and time for all the pictures. */
FILM({
  name: 'איך גל נושא מידע',
  about: 'איזה גל עובר את האוויר, איך כותבים עליו אפסים ואחדות, כמה מקום השידור תופס, ואיך כל התמונות מגיעות בזמן. הדוגמה: הצילום הראשון של מאדים מקרוב, שהגיע ב-1965 כמספרים ונצבע ביד.',
  sources: ['NASA: 55 Years Ago: Mariner 4 First to Explore Mars, 2020', 'NASA/JPL-Caltech: Mariner 4 Media Reel, 2025', 'NASA/JPL-Caltech/Dan Goods: First TV Image of Mars (Hand Colored), PIA14033', 'ITU Radio Regulations: 8,025-8,400 MHz', 'ITU-R P.676: Attenuation by atmospheric gases', 'USDA NAIP: צילום של חווה בקנזס', 'NASA, Earth in 4K'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    fly: { url: 'https://images-assets.nasa.gov/video/JPL-20250710-MARINRs-0001-Mariner_4_Media_Reel/JPL-20250710-MARINRs-0001-Mariner_4_Media_Reel~large.mp4', a: 60.4, d: 19.2, crop: '1280:720:320:180', credit: 'NASA/JPL-Caltech (הדמיה)' },
    print: { url: 'https://images-assets.nasa.gov/video/JPL-20250710-MARINRs-0001-Mariner_4_Media_Reel/JPL-20250710-MARINRs-0001-Mariner_4_Media_Reel~large.mp4', a: 225.6, d: 10.2, crop: '1052:592:434:250', credit: 'NASA/JPL-Caltech' },
    chalk: { url: 'https://images-assets.nasa.gov/video/JPL-20250710-MARINRs-0001-Mariner_4_Media_Reel/JPL-20250710-MARINRs-0001-Mariner_4_Media_Reel~large.mp4', a: 269.6, d: 9.8, crop: '1052:592:434:250', credit: 'NASA/JPL-Caltech' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 1 · חלק 1 מתוך 4', 'איזה גל עובר את האוויר'], ['b1-0.4', 'נושא 1 · חלק 2 מתוך 4', 'איך כותבים ביטים על גל'], ['b4-0.4', 'נושא 1 · חלק 2 מתוך 4 · דוגמה', 'הצילום הראשון של מאדים מקרוב'],
    ['c1-0.4', 'נושא 1 · חלק 3 מתוך 4', 'כמה מקום השידור תופס'], ['d1-0.4', 'נושא 1 · חלק 4 מתוך 4', 'יש מספיק זמן לכל התמונות?'], ['r1-0.4', 'נושא 1 · איך גל נושא מידע', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic one: how a wave carries information. The pictures of our satellite are already a long |row| row of zeros and ones. But there is no |wire| wire between the satellite and the ground. There is only a radio |wave| wave. In this film we will see how to |write| write zeros and ones on a wave, and what limits how |much| much one wave can carry.',
      'נושא אחד: איך גל נושא מידע. התמונות של הלוויין שלנו כבר שמורות כשורה ארוכה |row| של אפסים ואחדות. אבל אין |wire| חוט בין הלוויין לקרקע. יש רק גל |wave| רדיו. בסרטון הזה נראה איך כותבים |write| אפסים ואחדות על גל, ומה קובע כמה |much| מידע גל אחד יכול לשאת.', 1.0,
      'נושא 1: איך גל נושא מידע. התמונות של הלוויין שלנו כבר שמורות כשורה ארוכה של אפסים ואחדות. אבל אין חוט בין הלוויין לקרקע. יש רק גל רדיו. בסרטון הזה נראה איך כותבים אפסים ואחדות על גל, ומה קובע כמה מידע גל אחד יכול לשאת.'],
    ['s1', 'There are four parts. |one| First, we choose a wave that passes through the air. |two| Then we write bits on it. |three| After that, we see how much room the broadcast takes. |four| And finally, we check that there is time for all the pictures.',
      'בסרטון יש ארבעה חלקים. |one| קודם בוחרים גל שעובר את האוויר. |two| אחר כך כותבים עליו ביטים. |three| אחרי זה רואים כמה מקום השידור תופס. |four| ולבסוף בודקים אם יש זמן לכל התמונות.', 1.2],
    ['a1', 'Radio and light are the |same| same thing: waves that move at the speed of light. The |diff| difference is how many of them pass in one second. This number is called the |freq| frequency. When it goes |up| up, each wave is shorter: from |metre| metres, in radio, to less than a thousandth of a |mm| millimetre, in light.',
      'רדיו ואור הם |same| אותו דבר: גלים שנעים במהירות האור. ההבדל |diff| הוא כמה גלים חולפים בכל שנייה. למספר הזה קוראים |freq| תדר. כשהתדר |up| עולה, כל גל מתקצר: ממטרים |metre| ברדיו, ועד פחות מאלפית |mm| המילימטר באור.', 1.2],
    ['a2', 'But not every wave can |reach| reach the ground. On its way there is air. Very long waves hit a |layer| layer with an electric charge, high above us, and go back to space. At sixty gigahertz, the |oxygen| oxygen swallows almost the whole wave. At higher frequencies, water |vapor| vapor does the same. So only two |windows| windows stay open: a |wide| wide one for radio, and a |narrow| narrow one for light.',
      'אבל לא כל גל |reach| מגיע לקרקע. בדרך יש אוויר. גלים ארוכים מאוד פוגעים בשכבה |layer| טעונה בחשמל, גבוה מעלינו, וחוזרים לחלל. בתדר של שישים ג\'יגה הרץ החמצן |oxygen| בולע כמעט את כל הגל. בתדרים גבוהים יותר אדי המים |vapor| עושים אותו דבר. נשארים רק שני חלונות |windows| פתוחים: חלון רחב |wide| לרדיו, וחלון צר |narrow| לאור.', 1.4,
      'אבל לא כל גל מגיע לקרקע. בדרך יש אוויר. גלים ארוכים מאוד פוגעים בשכבה טעונה בחשמל, גבוה מעלינו, וחוזרים לחלל. בתדר של 60 ג\'יגה-הרץ החמצן בולע כמעט את כל הגל. בתדרים גבוהים יותר אדי המים עושים אותו דבר. נשארים רק שני חלונות פתוחים: חלון רחב לרדיו, וחלון צר לאור.'],
    ['a3', 'Light could carry a |lot| lot of information. But one |cloud| cloud is enough to stop it. Radio |through| goes through the clouds. So our satellite sends |ours| radio: eight point two billion waves in a second, each of them three point seven |cm| centimetres long.',
      'אור יכול לשאת |lot| המון מידע. אבל ענן |cloud| אחד מספיק כדי לעצור אותו. רדיו עובר |through| דרך העננים. לכן הלוויין שלנו משדר |ours| ברדיו: שמונה נקודה שניים מיליארד גלים בשנייה, וכל אחד מהם באורך שלוש נקודה שבע |cm| סנטימטרים.', 3.6,
      'אור יכול לשאת המון מידע. אבל ענן אחד מספיק כדי לעצור אותו. רדיו עובר דרך העננים. לכן הלוויין שלנו משדר ברדיו: 8.2 מיליארד גלים בשנייה, וכל אחד מהם באורך 3.7 ס"מ.'],
    ['b1', 'Now we have a wave. But a wave that never changes says only |here| one thing: I am here. It is like a person who says |aah| ah, and never stops. We hear a voice, but there are no |words| words. To say something, the voice must |change| change. And so must the wave.',
      'עכשיו יש לנו גל. אבל גל שלא משתנה אומר רק |here| דבר אחד: אני כאן. זה כמו אדם שאומר |aah| אה, ולא מפסיק. שומעים קול, אבל אין |words| מילים. כדי לומר משהו, הקול חייב |change| להשתנות. וגם הגל.', 1.2,
      'עכשיו יש לנו גל. אבל גל שלא משתנה אומר רק דבר אחד: אני כאן. זה כמו אדם שאומר "אההה", ולא מפסיק. שומעים קול, אבל אין מילים. כדי לומר משהו, הקול חייב להשתנות. וגם הגל.'],
    ['b2', 'So we agree with the station on two |shapes| shapes. An |zero| ordinary wave means zero. A |flip| flipped wave means one. The receiver knows what an ordinary wave looks like, so it only |compare| compares. The same? Zero. Flipped? One. Each piece of the wave like this is called a |symbol| symbol. And now the wave can |speak| speak.',
      'לכן מסכימים עם התחנה על שתי |shapes| צורות. גל |zero| רגיל אומר אפס. גל |flip| הפוך אומר אחת. המקלט יודע איך נראה גל רגיל, ורק |compare| משווה. אותו דבר? אפס. הפוך? אחת. לכל קטע כזה של הגל קוראים |symbol| סמל. ועכשיו הגל |speak| מדבר.', 1.4,
      'לכן מסכימים עם התחנה על שתי צורות. גל רגיל אומר 0. גל הפוך אומר 1. המקלט יודע איך נראה גל רגיל, ורק משווה. אותו דבר? 0. הפוך? 1. לכל קטע כזה של הגל קוראים סמל. ועכשיו הגל מדבר.'],
    ['b3', 'With two shapes, this |word| word takes twenty-four symbols. But we can agree on |four| four shapes. Then every symbol says two bits, and |half| half of the symbols are enough. With |eight| eight shapes, a third. So why not a |thousand| thousand shapes? Because they look almost |alike| the same, and a little noise would confuse the receiver. Our satellite uses |ours| four.',
      'בשתי צורות, המילה |word| הזו דורשת עשרים וארבעה סמלים. אבל אפשר להסכים על ארבע |four| צורות. אז כל סמל אומר שני ביטים, ומספיקים |half| חצי מהסמלים. בשמונה |eight| צורות, שליש. אז למה לא אלף |thousand| צורות? כי הן נראות כמעט |alike| אותו דבר, ורעש קטן היה מבלבל את המקלט. הלוויין שלנו משתמש |ours| בארבע.', 3.6,
      'בשתי צורות, המילה הזו דורשת 24 סמלים. אבל אפשר להסכים על ארבע צורות. אז כל סמל אומר שני ביטים, ומספיקים חצי מהסמלים. בשמונה צורות, שליש. אז למה לא אלף צורות? כי הן נראות כמעט אותו דבר, ורעש קטן היה מבלבל את המקלט. הלוויין שלנו משתמש בארבע.'],
    ['b4', 'This is how the first close picture of |mars| Mars came home. In nineteen sixty-five, the spacecraft Mariner |mariner| Four sent only |numbers| numbers. The engineers could not wait for the computer. So they |colour| coloured the numbers by hand, one by one. And the edge of a |planet| planet appeared on the wall.',
      'כך הגיע לכדור הארץ הצילום הראשון של |mars| מאדים מקרוב. בשנת אלף תשע מאות שישים וחמש, החללית מרינר |mariner| ארבע שלחה רק |numbers| מספרים. המהנדסים לא יכלו לחכות למחשב. לכן הם |colour| צבעו את המספרים ביד, אחד אחד. ועל הקיר הופיע הקצה של |planet| כוכב לכת.', 1.6,
      'כך הגיע לכדור הארץ הצילום הראשון של מאדים מקרוב. ב-1965 החללית Mariner 4 שלחה רק מספרים. המהנדסים לא יכלו לחכות למחשב. לכן הם צבעו את המספרים ביד, אחד אחד. ועל הקיר הופיע הקצה של כוכב לכת.'],
    ['c1', 'So can we change the wave |faster| faster, and send more? Yes, but it has a |price| price. A wave that never changes takes one |single| exact frequency. When it starts to change, it |spreads| spreads to the frequencies around it. The faster it changes, the |wider| wider it gets. The room it takes is called |bw| bandwidth.',
      'אז אפשר לשנות את הגל מהר |faster| יותר, ולשלוח יותר? כן, אבל יש לזה |price| מחיר. גל שלא משתנה תופס תדר |single| אחד מדויק. כשהוא מתחיל להשתנות, הוא |spreads| נפרש גם על התדרים שלידו. ככל שהוא משתנה מהר יותר, הוא |wider| תופס יותר מקום. למקום הזה קוראים |bw| רוחב פס.', 1.4],
    ['c2', 'This is |ours| our satellite: two hundred and twenty-nine million symbols in a second. The |green| green area is the room for observation satellites, and we fit inside it. Now let\'s go |twice| twice as fast. We enter the room of our |neighbours| neighbours. Here, giant |dishes| dishes listen to spacecraft far away in the solar system, and our broadcast would |drown| drown them out.',
      'זה |ours| הלוויין שלנו: מאתיים עשרים ותשעה מיליון סמלים בשנייה. השטח |green| הירוק הוא המקום של לווייני התצפית, ואנחנו נכנסים בו. עכשיו נשדר מהר |twice| פי שניים. נכנסנו למקום של |neighbours| השכנים. כאן, צלחות |dishes| ענק מקשיבות לחלליות רחוקות במערכת השמש, והשידור שלנו היה |drown| מחריש אותן.', 3.6,
      'זה הלוויין שלנו: 229 מיליון סמלים בשנייה. השטח הירוק הוא המקום של לווייני התצפית, ואנחנו נכנסים בו. עכשיו נשדר מהר פי שניים. נכנסנו למקום של השכנים. כאן, צלחות ענק מקשיבות לחלליות רחוקות במערכת השמש, והשידור שלנו היה מחריש אותן.'],
    ['d1', 'So is there enough time for all the |pics| pictures? In one orbit, the camera makes almost seven hundred |billion| billion bits. We send four hundred |million| million in a second. So it takes twenty-nine |long| minutes. But the satellite passes over our station in less than |ten| ten.',
      'אז יש מספיק זמן לכל |pics| התמונות? בהקפה אחת המצלמה מייצרת כמעט שבע מאות |billion| מיליארד ביטים. אנחנו משדרים ארבע מאות |million| מיליון בשנייה. לכן השידור נמשך עשרים ותשע |long| דקות. אבל הלוויין חולף מעל התחנה שלנו בפחות |ten| מעשר.', 1.4,
      'אז יש מספיק זמן לכל התמונות? בהקפה אחת המצלמה מייצרת כמעט 700 מיליארד ביטים. אנחנו משדרים 400 מיליון בשנייה. לכן השידור נמשך 29 דקות. אבל הלוויין חולף מעל התחנה שלנו בפחות מעשר.'],
    ['d2', 'We cannot send faster, so we send |less| less. Look at the |fields| fields. One pixel is almost the same as the pixel |beside| beside it. So we send the |first| first one, and then only how much the next one is |diff| different. This is called |comp| compression. With a third of the bits, the picture looks almost the |same| same, and everything fits into less than ten |fits| minutes.',
      'אי אפשר לשדר מהר יותר, אז שולחים |less| פחות. הסתכלו על |fields| השדות. פיקסל אחד כמעט זהה לפיקסל |beside| שלידו. לכן שולחים את |first| הראשון, ואחריו רק כמה הבא |diff| שונה ממנו. לזה קוראים |comp| דחיסה. עם שליש מהביטים, התמונה נראית כמעט |same| אותו דבר, והכול נכנס בפחות מעשר |fits| דקות.', 1.2],
    ['d3', 'And if we |press| press harder? The thin irrigation |lines| lines disappear. But we launched a camera to see exactly such |small| small things. So we stop |here| here, at a third.',
      'ואם דוחסים |press| עוד? קווי ההשקיה הדקים |lines| נעלמים. אבל את המצלמה שיגרנו בדיוק כדי לראות פרטים |small| קטנים כאלה. לכן עוצרים |here| כאן, בשליש.', 3.6],
    ['r1', "Let's go over it once more. |one| Radio reaches the ground, even through clouds. |two| We agree on shapes of the wave, and each shape says bits. |three| A faster broadcast takes more room, and the room is limited. |four| So first we compress the pictures, and all of them arrive in time.",
      'נסכם. |one| רדיו מגיע לקרקע גם דרך עננים. |two| מסכימים על צורות של הגל, וכל צורה אומרת ביטים. |three| שידור מהיר תופס יותר מקום, והמקום מוגבל. |four| לכן קודם דוחסים את התמונות, וכולן מגיעות בזמן.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you change the frequency of the wave, and see how much of it reaches the ground. Before you start, try to guess: |guess| the wireless network at home works at two point four gigahertz. If a satellite sent this wave, how much of it would reach the |ground| ground: almost nothing, about half, or almost everything?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| משנים את התדר של הגל, ורואים כמה ממנו מגיע לקרקע. לפני שמתחילים, נסו לנחש: |guess| הרשת האלחוטית בבית עובדת בתדר של שתיים נקודה ארבע ג\'יגה הרץ. אם לוויין היה משדר גל כזה, כמה ממנו היה מגיע |ground| לקרקע: כמעט כלום, בערך חצי, או כמעט הכול?', 1.4,
      'ועכשיו תורכם. בהדגמה הראשונה משנים את התדר של הגל, ורואים כמה ממנו מגיע לקרקע. לפני שמתחילים, נסו לנחש: הרשת האלחוטית בבית עובדת בתדר של 2.4 ג\'יגה-הרץ. אם לוויין היה משדר גל כזה, כמה ממנו היה מגיע לקרקע: כמעט כלום, בערך חצי, או כמעט הכול?']
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, N = window.Link, X = F.x, SUN = '#ffd36b', ICE = '#8fd0ff', GREY = '#a9b7cf', TAU = 2 * Math.PI;
    function mix(a, b, u) { return '#' + a.map(function (v, j) { var x = Math.round(v + (b[j] - v) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }
    function soft(u) { u = F.clamp(u); return u * u * (3 - 2 * u); }
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= al; fn(); X.restore(); }

    /* our satellite at a place of the screen */
    function sat(x, y, dist, more, o) { F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * F.t) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }
    /* the station at dusk, with the satellite above it: the picture of the opening film */
    var DISH = [500, 360], SAT = [1240, 330];
    function station() { F.photo('ch6/dusk-dish', { z: [1.03, 1.03], x: 0.3, y: 0.72, move: 0 }); F.shade('r', 0.5); X.save(); X.fillStyle = 'rgba(6,10,26,.28)'; X.fillRect(0, 0, 1920, 1080); X.restore(); }
    /* a radio wave from p toward q: arcs inside an angle of 2 x open degrees; to: how far it gets, 0..1 */
    function rays(p, q, open, al, c, w, to) { if (al <= 0) return; var D = Math.PI / 180, a = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]) * (to == null ? 1 : to), i, r; X.save(); X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = w || 6; for (i = 0; i < L / 84 + 1; i++) { r = 70 + (i + (F.t * 1.3) % 1) * 84; if (r > L - 30) continue; X.globalAlpha = al * Math.min(1, (r - 60) / 60, (L - 20 - r) / 80); X.beginPath(); X.arc(p[0], p[1], r, a - open * D, a + open * D); X.stroke(); } X.restore(); }
    var BIT = [0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1];

    /* a wave between x0 and x1 around y. ph: how many waves have passed at x0; shape: the wave is multiplied by it (−1 = flipped) */
    function wave(x0, x1, y, amp, len, ph, c, w, o) {
      o = o || {}; if (o.al != null && o.al <= 0) return; var n = Math.max(8, Math.ceil((x1 - x0) / Math.max(1.5, Math.min(5, len / 18)))), i, x; X.save(); if (o.al != null) X.globalAlpha *= o.al; X.lineJoin = 'round'; X.lineCap = 'round'; X.strokeStyle = c; X.lineWidth = w; if (o.dash) X.setLineDash(o.dash); if (o.glow) { X.shadowColor = c; X.shadowBlur = o.glow; } X.beginPath();
      for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; X[i ? 'lineTo' : 'moveTo'](x, y - amp * (o.shape == null ? 1 : o.shape) * Math.sin(TAU * ((x - x0) / len + ph))); } X.stroke(); X.restore();
    }
    /* pieces of a wave one after the other, two waves in each; flip(i): 0 = ordinary, 1 = flipped. The pieces move to the left by off pixels */
    function talk(x0, x1, y, amp, s, off, flip, o) {
      o = o || {}; X.save(); X.globalAlpha *= o.al == null ? 1 : o.al; X.beginPath(); X.rect(x0, 0, x1 - x0, 1080); X.clip(); var i = Math.floor(off / s), x; for (; (x = x0 + i * s - off) < x1; i++) {
        var f = flip(i), c = mix([143, 208, 255], [255, 211, 107], f); wave(x, x + s, y, amp, s / 2, 0, c, o.w || 8, { shape: 1 - 2 * f }); if (o.cut) { X.save(); X.globalAlpha *= o.cut; X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 3; X.setLineDash([8, 12]); X.beginPath(); X.moveTo(x, y - amp - 40); X.lineTo(x, y + amp + 40); X.stroke(); X.restore(); }
        if (o.bits) F.text(f > 0.5 ? '1' : '0', x + s / 2, y - amp - 62, { s: o.bs || 92, w: 800, a: 'center', c: c, al: o.bits, ltr: true });
      } X.restore();
    }

    /* the frequencies as a street: our place in green, the neighbours on both sides. x of a frequency in megahertz */
    function fx(f) { return 640 + (f - 8212) * 1.42; }
    var BASE = 800;
    function street(al, nb) {
      if (al <= 0) return; X.save(); X.globalAlpha *= al; var a = fx(8025), b = fx(8400), L = 96, R = 1184;
      if (nb > 0) { X.save(); X.globalAlpha *= nb; X.fillStyle = 'rgba(169,183,207,.13)'; X.fillRect(L, 300, a - L, BASE - 300); X.fillStyle = 'rgba(178,155,255,.2)'; X.fillRect(b, 300, R - b, BASE - 300); X.restore(); }
      if (street.own > 0) { X.save(); X.globalAlpha *= street.own; X.fillStyle = 'rgba(124,227,175,.15)'; X.fillRect(a, 300, b - a, BASE - 300); X.strokeStyle = C.mint; X.lineWidth = 5; X.setLineDash([16, 12]); [a, b].forEach(function (x) { X.beginPath(); X.moveTo(x, 300); X.lineTo(x, BASE); X.stroke(); }); X.restore(); }
      X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(L, BASE); X.lineTo(R, BASE); X.stroke(); F.arrow([L + 60, BASE + 74], [R - 40, BASE + 74], 'rgba(255,255,255,.5)', 5); F.text('תדר גבוה יותר', R - 60, BASE + 56 + 74, { s: 44, w: 600, c: C.dim }); X.restore();
    }
    /* our broadcast on the street. w: how wide it is, in megahertz; 0 = one exact frequency */
    function hump(w, al) {
      if (al <= 0) return; var half = Math.max(4, w * 0.71), h = Math.min(440, 330 * Math.pow(286 / Math.max(w, 60), 0.3)), flat = half * 0.6, k = Math.floor(F.t * 8), u = F.t * 8 - k, n = Math.max(12, Math.round(half / 3)), pts = [], i, x, d, v, a = fx(8025), b = fx(8400), cx = fx(8212); X.save(); X.globalAlpha *= al;
      for (i = -n; i <= n; i++) { x = half * i / n; d = Math.abs(x); v = d < flat ? 1 : Math.pow(Math.cos((d - flat) / (half - flat) * Math.PI / 2), 2); if (w > 30) v *= 0.93 + 0.07 * F.lerp(F.rnd(i + 50, k), F.rnd(i + 50, k + 1), u); pts.push([cx + x, BASE - h * v]); }
      function body(x0, x1, c0, c1, line) { X.save(); X.beginPath(); X.rect(x0, 0, x1 - x0, BASE); X.clip(); X.beginPath(); pts.forEach(function (p, j) { X[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); var g = X.createLinearGradient(0, BASE - h, 0, BASE); g.addColorStop(0, c0); g.addColorStop(1, c1); X.fillStyle = g; X.fill(); X.strokeStyle = line; X.lineWidth = 6; X.lineJoin = 'round'; X.stroke(); X.restore(); }
      body(a - 1, b + 1, 'rgba(255,211,107,.8)', 'rgba(255,211,107,.24)', SUN); if (cx - half < a) { body(0, a, 'rgba(255,107,94,.9)', 'rgba(255,107,94,.4)', C.coral); body(b, 1920, 'rgba(255,107,94,.9)', 'rgba(255,107,94,.4)', C.coral); } X.restore(); return h;
    }
    street.own = 0;

    /* a real piece of a field: eight pixels that lie side by side in the photograph, as they were measured (0 = black, 255 = white) */
    var ROW = [152, 150, 147, 147, 143, 147, 150, 147], TAN = [168, 152, 112];
    function farm(name, al, z, ax, ay) { var im = F.img('film/' + name + '.jpg'); if (!im || al <= 0) return; var k = 6 * (z || 1), w = 320 * k, h = 184 * k, x = -(w - 1920) * (ax == null ? 0.5 : ax), y = -(h - 1080) * (ay == null ? 0.5 : ay); X.save(); X.globalAlpha *= al; X.imageSmoothingEnabled = true; X.imageSmoothingQuality = 'high'; X.drawImage(im, x, y, w, h); X.restore(); return { x: x, y: y, k: k }; }
    function pixels(open, num, dif, first) {
      if (open <= 0) return; var u = soft(open), i, s = F.lerp(6, 134, u), x0 = F.lerp(204, 92, u), y0 = F.lerp(660, 420, u); X.save(); X.globalAlpha *= Math.min(1, open * 3);
      X.strokeStyle = 'rgba(255,255,255,' + 0.55 * u + ')'; X.lineWidth = 3; [[204, 660, x0, y0 + s], [252, 660, x0 + 8 * s, y0 + s]].forEach(function (l) { X.beginPath(); X.moveTo(l[0], l[1]); X.lineTo(l[2], l[3]); X.stroke(); }); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.strokeRect(202, 658, 52, 10);
      for (i = 0; i < 8; i++) { var v = ROW[i] / 148; X.fillStyle = mix([0, 0, 0], TAN, 1).length ? 'rgb(' + TAN.map(function (c) { return Math.round(c * v); }).join(',') + ')' : ''; X.fillRect(x0 + i * s, y0, s + 1, s); } X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 3; for (i = 0; i < 8; i++) X.strokeRect(x0 + i * s, y0, s, s);
      if (first > 0) { X.save(); X.globalAlpha *= first; X.strokeStyle = SUN; X.lineWidth = 12; X.strokeRect(x0, y0, s, s); X.restore(); }
      for (i = 0; i < 8; i++) { var x = x0 + (i + 0.5) * s, a = num, d = i ? ROW[i] - ROW[i - 1] : 0, t = i ? (d > 0 ? '+' : d < 0 ? '\u2212' : '') + Math.abs(d) : String(ROW[0]), e = i ? dif : 0; if (a > 0) F.text(String(ROW[i]), x, y0 + 86, { s: 58, w: 800, a: 'center', al: a * (1 - e), ltr: true }); if (e > 0) F.text(t, x, y0 + 86, { s: 58, w: 800, a: 'center', c: C.mint, al: a * e, ltr: true }); }
      X.restore();
    }
    /* a stretch of time as a bar that grows from the right. 30 minutes = 1080 pixels */
    function bar(y, min, c, name, val, al) { if (al <= 0) return; X.save(); X.globalAlpha *= al; var x1 = 1180, w = Math.max(18, min * 36); X.fillStyle = 'rgba(255,255,255,.1)'; X.beginPath(); X.roundRect(100, y, 1080, 74, 37); X.fill(); X.fillStyle = c; X.beginPath(); X.roundRect(x1 - w, y, w, 74, 37); X.fill(); X.restore(); F.text(name, x1, y - 34, { s: 56, w: 700, al: al }); F.text(val, 100, y - 34, { s: 64, w: 800, a: 'left', c: c, al: al }); }

    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['גל שעובר', 'את האוויר'], ['ביטים', 'על גל'], ['כמה מקום', 'זה תופס'], ['זמן לכל', 'התמונות']];
    function cover(name, x, y, r, z, ax, ay) { var im = F.img(name); if (!im) return; var k = 2 * r / Math.min(im.width, im.height) * z, w = im.width * k, h = im.height * k; X.drawImage(im, x - r - (w - 2 * r) * ax, y - r - (h - 2 * r) * ay, w, h); }
    function parts(i, px, py, r) {
      if (i === 0) { cover('ch6/anvil', px, py, r, 1.3, 0.6, 0.6); N.ripple(X, px + r * 0.5, py - r, px - r * 0.45, py + r, SUN, { len: r * 0.27, amp: r * 0.09, w: 7, ph: F.t * 1.2 }); }
      else if (i === 1) { F.fill('#0b1330'); var s = r * 0.86; talk(px - r, px + r, py + r * 0.12, r * 0.28, s, (F.t * 46) % (24 * s), function (k) { return BIT[k % 24]; }, { w: 6, cut: 0.7, bits: 1, bs: r * 0.34 }); }
      else if (i === 2) { F.fill('#0b1330'); X.save(); X.translate(px, py + r * 0.52); X.scale(r / 330, r / 330); X.translate(-640, -BASE); street.own = 1; street(1, 1); hump(286, 1); street.own = 0; X.restore(); }
      else { ['ground/fields-12km', 'ground/fields-3km', 'ground/delta', 'ground/fields-12km'].forEach(function (n, k) { var h = 1.5 * r, y = py - r - h + k * h + (F.t * 34) % (3 * h) - 1.2 * h, im = F.img(n); if (!im || y > py + r || y + h < py - r) return; var w = 2 * r; X.drawImage(im, 0, (im.height - im.width * h / w) / 2, im.width, im.width * h / w, px - r, y, w, h - 10); }); }
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    /* a word on a wave, from the second demonstration: the wave with its bits, the letters that have arrived, and how many symbols it took */
    function word(st, l1, l2, c, al) { F.sim('t1-bits', { k: 'w', st: st, box: [60, 199, 1800, 450], crop: [14, 23, 548, 137] }); F.sim('t1-bits', { k: 'l', st: st, box: [1003, 645, 826, 269], crop: [176, 176, 344, 112], fade: [34, 0, 0, 0] }); F.text(l1, 800, 750, { s: 84, w: 800 }); F.text(l2, 800, 860, { s: 104, w: 800, c: c, al: al }); }
    /* the air between a satellite and the ground, from the first demonstration: the wave on the left, how much of it arrives on the right */
    function air(st) { F.sim('t1-window', { k: 'w', st: st, box: [40, 165, 575, 810], crop: [3, 0, 230, 324], fade: [40, 60, 0, 60] }); F.sim('t1-window', { k: 'g', st: st, box: [690, 180, 1120, 667], crop: [240, 20, 336, 200] }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.clip('ocean', { speed: 0.4 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 6 · נושא 1', ['איך גל', 'נושא מידע'], { y: 470, s: 116 });
      } },
      { a: 's0.row-1.6', fi: 0.9, draw: function () {
        var row = F.io('s0.row-0.6', 's0.wave-0.6', 0.6, 0.5), wire = F.io('s0.wire-0.3', 's0.wire+0.9', 0.4, 0.6), wv = F.io('s0.wave-0.2', null, 0.7), wr = F.io('s0.write-0.4', null, 0.6), i; station();
        if (wire > 0) F.poly([[SAT[0] - 70, SAT[1] + 10], [DISH[0] + 10, DISH[1] - 10]], '#ffffff', 5, { al: wire, dash: [22, 16] }); rays(SAT, DISH, 13, wv, SUN, 7);
        if (wr > 0) for (i = 0; i < 6; i++) { var u = (F.t * 0.2 + i / 6) % 1; F.text(String(BIT[(i * 5 + Math.floor(F.t * 0.2 + i / 6) * 7) % 24]), F.lerp(SAT[0] - 110, DISH[0] + 60, u), F.lerp(SAT[1], DISH[1], u) - 34, { s: 76, w: 800, a: 'center', al: wr * Math.min(1, 6 * u, 6 * (1 - u)), ltr: true }); }
        sat(SAT[0], SAT[1], 14); for (i = 0; i < 11; i++) F.text(String(BIT[i]), 1040 + i * 70, 590, { s: 84, w: 800, a: 'center', c: BIT[i] ? SUN : ICE, al: row * F.clamp((F.t - F.at('s0.row-0.6')) * 5 - i * 0.35), ltr: true });
        F.say('s0.row', 's0.wire-0.5', ['כך נראות התמונות', 'בזיכרון'], { y: 730, s: 68, w: 700 }); F.say('s0.wire-0.1', 's0.wave-0.6', ['אין חוט'], { y: 760, s: 100 }); F.say('s0.wave-0.1', 's0.write-1.2', ['יש רק גל'], { y: 760, s: 100, cs: [SUN] }); F.say('s0.write-0.8', 's0.much-1.6', ['איך כותבים', 'אותם על גל?'], { y: 640, s: 88 }); F.say('s0.much-1.2', 999, ['וכמה מידע', 'גל אחד נושא?'], { y: 640, s: 88, cs: [null, C.sun] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('איך גל נושא מידע: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: which wave passes the air ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        F.space(); var V = 190, G = 640, T0 = F.at('a1-0.4'), len = function (t) { return F.lerp(150, 34, soft((t - F.at('a1.up-0.2')) / 3)); }, ph = 0, t, dt = 1 / 30, on = F.io('a1.diff-0.3', null, 0.6), r = F.io('a1.metre-0.3', null, 0.6), m = F.io('a1.mm-0.9', null, 0.6), RL = 620; for (t = T0; t < F.t; t += dt) ph += V * dt / len(t); var pr = V * (F.t - T0) / RL, L = len(F.t);
        [[380, 100, RL, pr, C.mint, 'רדיו'], [700, 100, L, ph, SUN, 'אור']].forEach(function (w, i) { wave(G, 1160, w[0], w[1], w[2], -w[3], w[4], 8, { al: F.io('a1', null, 0.7) }); X.save(); X.translate(2 * G, 0); X.scale(-1, 1); wave(G, 2 * G - 96, w[0], -w[1], w[2], w[3], w[4], 8, { al: F.io('a1', null, 0.7) }); X.restore(); F.text(w[5], 1160, w[0] - w[1] - 26, { s: 60, w: 800, c: w[4], al: F.io('a1+0.3', null, 0.6) });
          if (on > 0) { var q = ((w[3] + 0.25) % 1 + 1) % 1, z = Math.max(0, 1 - q * w[2] / 60); F.dot(G, w[0] + w[1] * Math.sin(TAU * w[3]) * 1, 13, '#ffffff', { al: on, glow: 24 * z }); } });
        if (on > 0) F.poly([[G, 260], [G, 850]], '#ffffff', 4, { al: 0.6 * on, dash: [12, 12] }); F.text('סופרים כאן', G, 912, { s: 50, w: 700, a: 'center', c: C.ink, al: on });
        F.say('a1.same-0.3', 'a1.diff-0.6', ['אותו דבר:', 'גלים במהירות', 'האור'], { y: 420, s: 84, cs: [C.sun] }); F.say('a1.diff-0.2', 'a1.freq-0.7', ['ההבדל:', 'כמה גלים', 'חולפים בשנייה'], { y: 420, s: 78, cs: [C.sun] }); F.term('a1.freq-0.4', 'a1.up-0.4', 'תדר', ['כמה גלים חולפים', 'בכל שנייה'], { y: 440, s: 130 }); F.say('a1.up-0.1', 'a1.metre-1.2', ['תדר גבוה,', 'גל קצר'], { y: 450, s: 100, cs: [C.sun] });
        F.say('a1.metre-0.8', 999, ['ברדיו:', 'גל של מטרים'], { y: 360, s: 72, cs: [C.mint] }); F.say('a1.mm-0.9', 999, ['באור:', 'פחות מאלפית', 'המילימטר'], { y: 650, s: 72, cs: [SUN] });
      } },
      { a: 'a2-0.4', fi: 0.8, draw: function () {
        F.space(); air([['a2.reach', { g: 9.914 }], ['a2.layer-1.4', { g: 7 }], ['a2.oxygen-2.6', { g: 7 }], ['a2.oxygen-1.2', { g: 10.778 }], ['a2.vapor-1.3', { g: 10.778 }], ['a2.vapor-0.1', { g: 12.4 }], ['a2.windows-1.0', { g: 12.4 }], ['a2.windows+0.4', { g: 9.914 }], ['a2.narrow-0.9', { g: 9.914 }], ['a2.narrow+0.1', { g: 14.7 }]]);
        [['a2.reach-0.3', 'a2.layer-1.5', 'לא כל גל מגיע לקרקע', null], ['a2.layer-1.1', 'a2.oxygen-2.5', 'גלים ארוכים מאוד חוזרים לחלל', C.coral], ['a2.oxygen-2.1', 'a2.vapor-1.4', 'החמצן בולע כמעט הכול', C.coral], ['a2.vapor-1.0', 'a2.windows-0.9', 'אדי המים בולעים', C.coral], ['a2.windows-0.5', 'a2.wide-0.6', 'שני חלונות פתוחים', C.mint], ['a2.wide-0.3', 'a2.narrow-0.8', 'חלון רחב לרדיו', ICE], ['a2.narrow-0.5', 999, 'וחלון צר לאור', SUN]].forEach(function (l) { F.text(l[2], 1790, 912, { s: 72, w: 800, c: l[3] || C.w, al: F.io(l[0], l[1], 0.4, 0.3) }); });
      } },
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var lt = F.io('a3-0.1', 'a3.through-0.9', 0.6, 0.5), cl = F.go('a3.cloud-1.0', 'a3.cloud+0.2'), rd = F.io('a3.through-0.4', 'a3.end+1', 0.7, 0.5), Q = [830, 346], im = F.img('film/cloud.webp'), to = F.lerp(1, 0.46, cl); station();
        if (lt > 0) { X.save(); X.globalAlpha *= lt; X.lineCap = 'round'; var e = [F.lerp(SAT[0], DISH[0], to), F.lerp(SAT[1], DISH[1], to)]; X.shadowColor = SUN; X.shadowBlur = 40; X.strokeStyle = '#fff3c4'; X.lineWidth = 9; X.beginPath(); X.moveTo(SAT[0] - 60, SAT[1]); X.lineTo(e[0], e[1]); X.stroke(); X.restore(); F.dot(e[0], e[1], 16, '#fff3c4', { al: lt, glow: 50 }); }
        rays(SAT, DISH, 13, rd, C.mint, 8);
        /* a real cloud, cut out of a photograph */
        if (cl > 0 && im) { X.save(); X.globalAlpha *= Math.min(1, cl * 1.6); X.drawImage(im, Q[0] - 330 - 300 * (1 - cl), Q[1] - 150, 600, 300); X.restore(); F.text('ענן', Q[0] - 10, Q[1] + 180, { s: 56, w: 800, a: 'center', al: cl }); }
        sat(SAT[0], SAT[1], 14); F.say('a3.lot-0.6', 'a3.cloud-0.7', ['אור נושא', 'המון מידע'], { y: 640, s: 92, cs: [SUN] }); F.say('a3.cloud-0.3', 'a3.through-0.9', ['ענן אחד', 'עוצר אותו'], { y: 640, s: 92, cs: [null, C.coral] }); F.say('a3.through-0.5', 'a3.ours-0.9', ['רדיו עובר', 'דרך העננים'], { y: 640, s: 92, cs: [C.mint] });
        F.num('a3.ours-0.2', 'a3.end+0.6', '8.2', 'מיליארד גלים בשנייה', { y: 690, s: 170, us: 60, c: C.mint }); F.text('כל גל: 3.7 ס"מ', 1790, 890, { s: 64, w: 700, al: F.io('a3.cm-1.4', 'a3.end+0.6', 0.5, 0.4) });
        F.rule('a3.end+0.6', 999, ['גל רדיו מגיע לקרקע', 'גם כשיש עננים.'], { s: 96, cs: [C.mint] });
      } },

      /* ---- part 2: bits on a wave ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        F.space(); var y = 660, on = F.io('b1.aah-0.6', 'b1.change-0.7', 0.5, 0.4), ch = F.go('b1.change-0.5', 'b1.change+0.4'), k, s = 190, off = ((F.t - F.at('b1-0.4')) * 95), st = 'א' + new Array(2 + Math.max(0, Math.min(11, Math.floor((F.t - F.at('b1.aah-0.2')) * 4)))).join('ה');
        talk(90, 1440, y, 120, s, off, function (i) { return ch * BIT[i % 24]; }, { w: 9 }); sat(1640, y, 15);
        F.text('"אני כאן"', 760, 420, { s: 120, w: 800, a: 'center', al: F.io('b1.here-0.3', 'b1.aah-0.9', 0.5, 0.4) }); F.text(st, 1290, 420, { s: 120, w: 800, al: on }); F.text('קול, בלי מילים', 760, 900, { s: 64, w: 700, a: 'center', c: C.coral, al: F.io('b1.words-0.9', 'b1.change-0.7', 0.5, 0.4) });
        F.text('"שלום"', 760, 420, { s: 130, w: 800, a: 'center', c: SUN, al: F.io('b1.change-0.1', null, 0.5) }); F.text('כדי לומר משהו, צריך להשתנות', 760, 900, { s: 64, w: 700, a: 'center', al: F.io('b1.change+0.3', null, 0.5) });
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        F.space(); var z = F.io('b2.zero-0.3', null, 0.6), f = F.io('b2.flip-0.3', null, 0.6), fl = F.go('b2.flip+0.1', 'b2.flip+1.1'), g = F.io('b2.compare-0.4', null, 0.7), ok = F.io('b2.compare+0.9', null, 0.5), no = F.io('b2.compare+2.6', null, 0.5), amp = 120, w = 700, y = 600; F.text('מסכימים על שתי צורות', 960, 560, { s: 96, w: 800, a: 'center', al: F.io('b2+0.2', 'b2.zero-0.3', 0.5, 0.25) });
        [[1050, z, 0, '0', 'גל רגיל', ok, 'אותו דבר', C.mint], [170, f, fl, '1', 'גל הפוך', no, 'הפוך', SUN]].forEach(function (p) { alpha(p[1], function () { X.strokeStyle = 'rgba(255,255,255,.22)'; X.lineWidth = 3; X.beginPath(); X.moveTo(p[0], y); X.lineTo(p[0] + w, y); X.stroke(); if (g > 0) wave(p[0], p[0] + w, y, amp, w / 2, 0, '#ffffff', 6, { al: 0.75 * g, dash: [6, 16] }); wave(p[0], p[0] + w, y, amp, w / 2, 0, mix([143, 208, 255], [255, 211, 107], p[2]), 12, { shape: 1 - 2 * p[2] }); F.text(p[3], p[0] + w / 2, 420, { s: 190, w: 800, a: 'center', c: p[2] > 0.5 ? SUN : ICE, ltr: true }); F.text(p[4], p[0] + w / 2, 820, { s: 68, w: 700, a: 'center', al: 1 - F.io('b2.compare+0.5', null, 0.4) }); F.text(p[6] + (p[3] === '0' ? ': 0' : ': 1'), p[0] + w / 2, 820, { s: 72, w: 800, a: 'center', c: p[7], al: p[5] }); }); });
      } },
      { a: 'b2.symbol-1.6', fi: 0.9, draw: function () {
        F.space(); var y = 700, s = 190, off = (F.t - F.at('b2.symbol-1.6')) * 60, i = 3, x = 90 + i * s - off, m = F.io('b2.symbol-0.4', 'b2.speak-0.5', 0.5, 0.4); talk(90, 1440, y, 105, s, off, function (k) { return BIT[k % 24]; }, { w: 9, cut: 0.8, bits: 1 }); sat(1640, y, 15);
        if (m > 0) { X.save(); X.globalAlpha *= m; X.strokeStyle = C.mint; X.lineWidth = 8; X.beginPath(); X.roundRect(x + 5, y - 260, s - 10, 410, 24); X.stroke(); X.restore(); } F.term('b2.symbol-0.3', 'b2.speak-0.5', 'סמל', ['קטע אחד של הגל'], { y: 330, s: 120 }); F.say('b2.speak-0.1', 999, ['הגל מדבר'], { y: 370, s: 120, cs: [SUN] });
      } },
      { a: 'b3-0.4', fi: 0.9, draw: function () { F.space(); word([['b3-3.6', { n: 2, w: 'אור' }]], '2 צורות', '24 סמלים', C.coral, F.io('b3.word+0.4', null, 0.4)); } },
      { a: 'b3.four-0.9', fi: 0.7, draw: function () {
        F.space(); F.text('ארבע צורות: לכל אחת התחלה אחרת', 960, 250, { s: 64, w: 700, a: 'center', al: F.io('b3.four-0.6', null, 0.5) }); shapes(4, 0, F.t - F.at('b3.four-0.5'), F.io('b3.half-3.9', null, 0.5));
      } },
      { a: 'b3.half-2.2', fi: 0.6, draw: function () { F.space(); var e = F.t < F.at('b3.eight-0.6'); word([['b3.half-2.2', { n: 4, w: 'אור' }], ['b3.eight-0.5', { n: 4, w: 'אור' }], ['b3.eight-0.45', { n: 8, w: 'אור' }]], e ? '4 צורות' : '8 צורות', e ? '12 סמלים' : '8 סמלים', e ? SUN : C.mint, 1); } },
      { a: 'b3.thousand-1.0', fi: 0.7, draw: function () {
        F.space(); var n = Math.round(F.lerp(8, 26, F.lin('b3.thousand-0.8', 'b3.thousand+0.8'))), al = F.io('b3.alike-0.9', null, 0.5), i, nz = F.io('b3.alike+0.9', null, 0.6), x0 = 130, x1 = 1130, y = 590, pts = []; F.text('אלף צורות?', 1790, 460, { s: 104, w: 800, al: F.io('b3.thousand-0.8', 'b3.alike-1.0', 0.4, 0.3) });
        alpha(1 - 0.94 * al, function () { for (i = 0; i < n; i++) wave(x0, x1, y, 170, 500, i / n, mix([143, 208, 255], [255, 211, 107], i / n), 4, { al: Math.min(1, 14 / n) }); }); if (al > 0) { wave(x0, x1, y, 170, 500, 0.03, ICE, 8, { al: al }); wave(x0, x1, y, 170, 500, 0, SUN, 8, { al: al }); }
        if (nz > 0) { X.save(); X.globalAlpha *= nz; X.beginPath(); for (i = 0; i <= 150; i++) { var x = x0 + (x1 - x0) * i / 150, k = Math.floor(F.t * 9), u = F.t * 9 - k; X[i ? 'lineTo' : 'moveTo'](x, y - 170 * Math.sin(TAU * ((x - x0) / 500 + 0.01)) + 58 * (F.lerp(F.rnd(i, k), F.rnd(i, k + 1), u) - 0.5)); } X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 4; X.stroke(); X.restore(); }
        F.say('b3.alike-0.7', 'b3.alike+0.5', ['כמעט', 'אותו דבר'], { y: 440, s: 104, cs: [null, C.coral] }); F.say('b3.alike+0.9', 999, ['קצת רעש,', 'והמקלט', 'מתבלבל'], { y: 400, s: 96, cs: [null, null, C.coral] });
      } },
      { a: 'b3.ours-1.0', fi: 0.7, draw: function () {
        F.space(); F.text('הלוויין שלנו: ארבע צורות', 960, 250, { s: 72, w: 800, a: 'center', c: C.sun, al: F.io('b3.ours-0.8', 'b3.end+0.8', 0.5, 0.4) }); shapes(4, 0, 9, 1); F.rule('b3.end+0.6', 999, ['מסכימים על צורות של הגל,', 'וכל צורה אומרת ביטים.'], { s: 92, cs: [null, C.sun] });
      } },
      { a: 'b4-0.4', fi: 0.9, draw: function () { F.clip('fly', { speed: 0.8, z: 1.04 }); F.shade('r', 0.62); F.say('b4.mars-0.4', 'b4.mariner-2.6', ['הצילום הראשון', 'של מאדים', 'מקרוב'], { y: 400, s: 84, cs: [null, C.sun] }); F.say('b4.mariner-2.2', 999, ['1965'], { y: 450, s: 150, cs: [C.sun] }); F.text('Mariner 4', 1790, 560, { s: 72, w: 700, al: F.io('b4.mariner-0.4', null, 0.5) }); } },
      { a: 'b4.numbers-0.7', fi: 0.7, draw: function () { F.clip('print', { speed: 0.9, z: 1.04 }); F.shade('r', 0.7); F.say('b4.numbers-0.2', 999, ['הגיעו רק', 'מספרים'], { y: 450, s: 104, cs: [null, C.sun] }); } },
      { a: 'b4.colour-0.7', fi: 0.7, draw: function () { F.clip('chalk', { speed: 0.9, z: 1.04 }); F.shade('r', 0.7); F.say('b4.colour-0.2', 999, ['צבע לכל מספר,', 'ביד'], { y: 450, s: 84, cs: [null, C.sun] }); } },
      { a: 'b4.planet-1.4', fi: 0.9, draw: function () { F.photo('film/mars-chalk.jpg', { z: [1.26, 1.32], x: 0.9, flat: true }); F.shade('r', 0.92); F.say('b4.planet-0.4', 999, ['מאדים,', 'מתוך מספרים'], { y: 450, s: 92, cs: [C.sun] }); } },

      /* ---- part 3: how much room it takes ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        F.space(); var w = key([['c1.spreads-0.3', 0], ['c1.spreads+1.4', 110], ['c1.wider-0.4', 110], ['c1.wider+1.6', 286]]), ax = F.io('c1.price+0.2', null, 0.8), sp = key([['c1.faster-0.4', 1], ['c1.faster+1.0', 2.6]]), wv = F.io('c1-0.2', 'c1.price+0.1', 0.6, 0.5), s = 200 / sp;
        if (wv > 0) talk(96, 1184, 560, 130, s, (F.t - F.at('c1-0.4')) * 70, function (i) { return BIT[i % 24]; }, { al: wv, w: 8 }); F.say('c1.faster-0.6', 'c1.price-0.8', ['לשנות', 'מהר יותר?'], { y: 450, s: 100, cs: [null, C.sun] }); F.say('c1.price-0.4', 'c1.single-1.6', ['יש לזה', 'מחיר'], { y: 450, s: 110, cs: [null, C.coral] });
        street.own = 0; street(ax, 0); hump(w, ax); F.say('c1.single-1.2', 'c1.spreads-1.0', ['לא משתנה:', 'תדר אחד', 'מדויק'], { y: 420, s: 84, cs: [C.dim, SUN, SUN] }); F.say('c1.spreads-0.6', 'c1.wider-1.8', ['משתנה:', 'נפרש גם על', 'תדרים סמוכים'], { y: 420, s: 78, cs: [C.dim, SUN, SUN] }); F.say('c1.wider-1.4', 'c1.bw-1.3', ['מהר יותר:', 'תופס', 'יותר מקום'], { y: 420, s: 84, cs: [C.dim, SUN, SUN] });
        F.term('c1.bw-1.0', 999, 'רוחב פס', ['כמה תדרים', 'השידור תופס'], { y: 440, s: 116 }); var a = F.io('c1.bw-0.8', null, 0.6), hw = w * 0.71; if (a > 0) { F.arrow([640, 640], [640 - hw + 8, 640], '#ffffff', 7, { al: a }); F.arrow([640, 640], [640 + hw - 8, 640], '#ffffff', 7, { al: a }); }
      } },
      { a: 'c2-0.4', fi: 0.6, draw: function () {
        F.space(); var w = key([['c2.twice-0.3', 286], ['c2.twice+1.6', 572]]), nb = F.io('c2.neighbours-0.6', null, 0.7), d = F.io('c2.dishes-0.8', null, 0.8), dr = F.io('c2.drown-0.4', null, 0.5); street.own = F.io('c2.green-0.5', null, 0.6); street(1, nb); hump(w, 1);
        F.text('המקום של לווייני תצפית', fx(8212), 270, { s: 46, w: 700, a: 'center', c: C.mint, al: F.io('c2.green-0.3', 'c2.neighbours-0.8', 0.5, 0.4) }); F.text('קישורים', (96 + fx(8025)) / 2, 366, { s: 44, w: 700, a: 'center', c: GREY, al: nb }); F.text('על הקרקע', (96 + fx(8025)) / 2, 420, { s: 44, w: 700, a: 'center', c: GREY, al: nb }); F.text('חלליות', (1184 + fx(8400)) / 2, 366, { s: 44, w: 700, a: 'center', c: '#c9b8ff', al: nb }); F.text('רחוקות', (1184 + fx(8400)) / 2, 420, { s: 44, w: 700, a: 'center', c: '#c9b8ff', al: nb });
        F.num('c2.ours-0.2', 'c2.green-0.7', '229', 'מיליון סמלים בשנייה', { y: 520, s: 200, us: 58, c: SUN }); F.say('c2.green-0.3', 'c2.twice-1.0', ['נכנסים', 'במקום שלנו'], { y: 450, s: 92, cs: [null, C.mint] }); F.say('c2.twice-0.7', 'c2.neighbours-0.9', ['מהר', 'פי שניים'], { y: 450, s: 108, cs: [null, SUN] }); F.say('c2.neighbours-0.5', 'c2.dishes-1.0', ['נכנסנו', 'למקום של', 'השכנים'], { y: 420, s: 92, cs: [null, null, C.coral] });
        if (d > 0) { alpha(d * F.io('c2.dishes-0.8', 'c2.end+0.8', 0.6, 0.4), function () { F.port('ch6/big-dish', [1530, 520, 270], { c: dr > 0.5 ? C.coral : '#c9b8ff', z: 1.25, x: 0.5, y: 0.3 }); rays([1530, 160], [1530, 420], 12, 1 - dr, '#c9b8ff', 5); if (dr > 0) rays([1010, 640], [1360, 560], 22, dr, C.coral, 9); }); F.text(dr > 0.5 ? 'השידור שלנו מחריש אותה' : 'מקשיבה לחללית רחוקה', 1530, 872, { s: 52, w: 700, a: 'center', c: dr > 0.5 ? C.coral : C.w, al: d * F.io('c2.dishes-0.6', 'c2.end+0.8', 0.5, 0.4) }); }
        F.rule('c2.end+0.6', 999, ['שידור מהיר תופס יותר מקום,', 'והמקום מוגבל.'], { s: 90, cs: [null, C.sun] });
      } },

      /* ---- part 4: time for all the pictures ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.photo('ground/fields-60km', { z: [1.02, 1.16], flat: true }); F.shade('r', 0.78); F.say('d1.pics-0.8', 'd1.billion-1.7', ['כל התמונות', 'של הקפה אחת'], { y: 450, s: 88 }); F.num('d1.billion-1.3', 'd1.million-1.7', '700', 'מיליארד ביטים', { y: 540, s: 230, c: C.coral }); F.num('d1.million-1.3', 999, '400', 'מיליון ביטים בשנייה', { y: 540, s: 230, us: 58, c: SUN }); } },
      { a: 'd1.long-1.5', fi: 0.8, draw: function () { F.space(); var u = F.go('d1.long-1.2', 'd1.long+0.7'), v = F.go('d1.ten-0.9', 'd1.ten+0.3'); bar(420, 29 * u, C.coral, 'זמן השידור', Math.round(29 * u) + ' דקות', F.io('d1.long-1.3', null, 0.5)); bar(680, 9.4 * v, C.mint, 'זמן מעל התחנה', 'פחות מ-10 דקות', F.io('d1.ten-2.4', null, 0.5)); F.say('d1.ten+0.5', 999, ['לא מספיק', 'זמן'], { y: 520, s: 104, cs: [C.coral, C.coral] }); } },
      { a: 'd2-0.4', fi: 0.9, draw: function () {
        var o = F.go('d2.beside-1.7', 'd2.beside-0.5'), n = F.io('d2.first-0.9', null, 0.5), d = F.go('d2.diff-0.9', 'd2.diff+0.3'), f = F.io('d2.first-0.4', null, 0.4); farm('squeeze-1', 1, 1.0, 0.5, 0.5); F.shade('r', 0.86); alpha(o, function () { X.fillStyle = 'rgba(6,10,26,.35)'; X.fillRect(0, 0, 1920, 1080); }); pixels(o, n, d, f);
        F.say('d2.less-0.4', 'd2.fields-1.0', ['שולחים', 'פחות'], { y: 450, s: 120, cs: [null, C.sun] }); F.say('d2.beside-1.6', 'd2.first-1.1', ['פיקסלים', 'שכנים,', 'כמעט זהים'], { y: 420, s: 88, cs: [null, null, C.sun] }); F.say('d2.first-0.7', 'd2.diff-1.4', ['את הראשון', 'שולחים מלא'], { y: 450, s: 84, cs: [SUN] }); F.say('d2.diff-1.0', 'd2.comp-0.8', ['ואחריו', 'רק את ההפרש'], { y: 450, s: 80, cs: [null, C.mint] }); F.term('d2.comp-0.5', 999, 'דחיסה', ['פחות ביטים,', 'אותה תמונה'], { y: 440, s: 120 });
      } },
      { a: 'd2.same-2.4', fi: 0.9, draw: function () {
        var x = F.lerp(1920, 900, F.go('d2.same-2.2', 'd2.same-0.6')); farm('squeeze-1', 1); X.save(); X.beginPath(); X.rect(0, 0, x, 1080); X.clip(); farm('squeeze-3', 1); X.restore(); F.shade('t', 0.4); X.save(); X.globalAlpha *= F.clamp((1900 - x) / 60) * (1 - F.io('d2.fits-1.8', null, 0.6)); X.fillStyle = '#ffffff'; X.fillRect(x - 3, 0, 6, 1080); X.restore();
        var l = F.io('d2.same-1.0', 'd2.fits-2.2', 0.5, 0.4), b = F.io('d2.fits-1.8', null, 0.6); [['המקור', 1410, C.w], ['שליש מהביטים', 450, C.sun]].forEach(function (p) { alpha(l, function () { X.fillStyle = 'rgba(6,10,26,.62)'; X.beginPath(); X.roundRect(p[1] - 270, 800, 540, 110, 55); X.fill(); }); F.text(p[0], p[1], 876, { s: 64, w: 800, a: 'center', c: p[2], al: l }); });
        if (b > 0) { alpha(b, function () { X.fillStyle = 'rgba(6,10,26,.86)'; X.fillRect(0, 0, 1920, 1080); }); var u = key([['d2.fits-1.6', 29], ['d2.fits', 9.6]]); bar(420, u, u > 10 ? C.coral : C.mint, 'זמן השידור', (u > 9.7 ? Math.round(u) : '9.6') + ' דקות', b); bar(680, 9.9, 'rgba(124,227,175,.55)', 'זמן מעל התחנה', 'כ-10 דקות', b); F.say('d2.fits', 999, ['עכשיו', 'זה מספיק'], { y: 520, s: 104, cs: [null, C.mint] }); }
      } },
      { a: 'd3-0.4', fi: 0.9, draw: function () {
        var z = F.lerp(1, 3.1, F.go('d3-0.2', 'd3.press+0.9')), p = F.go('d3.lines-1.0', 'd3.lines+0.4') * (1 - F.go('d3.here-1.0', 'd3.here')), g = farm('squeeze-3', 1, z, 0.94, 0.5), k = g ? g.k : 1; farm('squeeze-12', p, z, 0.94, 0.5); F.shade('r', 0.5);
        if (g) { var q = F.io('d3.press+0.9', 'd3.small-1.5', 0.5, 0.4); F.arrow([g.x + 272 * k, g.y + 85 * k], [g.x + 272 * k, g.y + 96 * k], C.sun, 8, { al: q }); F.text('קו השקיה', g.x + 272 * k, g.y + 82.5 * k, { s: 60, w: 800, a: 'center', c: C.sun, al: q }); }
        F.say('d3.press-0.4', 'd3.lines-1.0', ['דוחסים עוד'], { y: 880, s: 84 }); F.say('d3.lines-0.4', 'd3.small-1.4', ['הקו נעלם'], { y: 880, s: 84, cs: [C.coral] }); F.say('d3.small-1.0', 'd3.here-1.3', ['ובשביל זה יש מצלמה'], { y: 880, s: 76 }); F.say('d3.here-0.8', 'd3.end+0.8', ['עוצרים בשליש'], { y: 880, s: 84, cs: [C.mint] });
        F.rule('d3.end+0.6', 999, ['קודם דוחסים,', 'וכל התמונות מגיעות בזמן.'], { s: 92, cs: [C.sun] });
      } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var on = lamps('r1'), lit = -1; on.forEach(function (v, i) { if (v > 0.2) lit = i; }); F.space(); F.windows(on, { wait: F.io('r1', null, 0.8), names: NAMES, lit: lit, y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        F.space(); var u = F.io('r2.sim-0.8', 'r2.guess-0.6', 0.7, 0.5), g = F.io('r2.guess-0.3', null, 0.7); if (u > 0) alpha(u, function () { F.sim('t1-window', { k: 'r', box: [200, 90, 1504, 846], st: [['r2.sim-0.8', { g: 9.914 }], ['r2.sim+2.2', { g: 7 }], ['r2.sim+4.0', { g: 12.4 }], ['r2.sim+5.8', { g: 14.7 }]] }); });
        F.title('r2.turn-0.4', 'r2.sim-0.9', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        alpha(g, function () { sat(560, 330, 11, { stars: 1 }); rays([560, 400], [560, 1010], 24, F.io('r2.ground-3.4', null, 0.7), SUN, 8); }); F.say('r2.guess-0.1', 'r2.ground-3.2', ['הרשת האלחוטית', 'בבית:', '2.4 ג\'יגה-הרץ'], { y: 420, s: 80, cs: [null, null, C.sun] }); F.say('r2.ground-2.8', 999, ['כמה מהגל הזה', 'מגיע לקרקע?'], { y: 340, s: 80, cs: [null, C.mint] }); F.say('r2.ground+0.3', 999, ['כמעט כלום?', 'בערך חצי?', 'כמעט הכול?'], { y: 620, s: 66, w: 600 });
      } }
    ];

    /* n shapes of the wave side by side, each with its bits. t: how long they have been here; bits: how clearly the bits are seen */
    function shapes(n, _, t, bits) {
      var B = ['00', '01', '11', '10'], CO = [ICE, SUN, '#c9b8ff', C.mint], w = 360, g = 60, x0 = 960 - (n * w + (n - 1) * g) / 2, i; for (i = 0; i < n; i++) { var x = x0 + i * (w + g), al = F.clamp(t * 2.4 - i * 0.55); wave(x, x + w, 560, 120, w / 1.5, i / n, CO[i], 11, { al: al }); F.dot(x, 560 - 120 * Math.sin(TAU * i / n), 15, '#ffffff', { al: al, glow: 18 }); F.text(B[i], x + w / 2, 850, { s: 120, w: 800, a: 'center', c: CO[i], al: al * bits, ltr: true }); }
    }
  }
});

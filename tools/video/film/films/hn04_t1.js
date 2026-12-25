/* Chapter 4, topic 1: which way the satellite faces, and how precisely. Four parts, each with the name of the step that follows it in the topic:
   to move is not to turn, three turns say every direction, a long line makes a tiny angle large, and one body has to face two ways.
   The idea always comes first; Apollo 8 is an example of it. Voice alone: no music and no effects under words. */
FILM({
  name: 'לאן הלוויין פונה, וכמה מדויק',
  about: 'לאן הלוויין פונה, וכמה מדויק: ההבדל בין לזוז לבין להסתובב, שלושת הסיבובים שמתארים כל כיוון, למה זווית זעירה היא טעות גדולה מגובה 700 ק"מ, ואיך פונים לשני כיוונים בבת אחת',
  sources: ['NASA Earth Observatory: Earthrise Revisited', 'NASA Apollo Flight Journal: Apollo 8, Day 4', 'NASA: צילומים AS08-14-2383 ו-AS08-12-2193'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 1 · חלק 1 מתוך 4', 'להזיז או לסובב'], ['a4-0.4', 'נושא 1 · חלק 1 מתוך 4 · דוגמה', 'אפולו 8, דצמבר 1968'], ['b1-0.4', 'נושא 1 · חלק 2 מתוך 4', 'שלושה צירים'], ['c1-0.4', 'נושא 1 · חלק 3 מתוך 4', 'זווית קטנה, טעות גדולה'],
    ['c4-0.4', 'נושא 1 · חלק 3 מתוך 4', 'לא לזוז בזמן הצילום'], ['d1-0.4', 'נושא 1 · חלק 4 מתוך 4', 'שני כיוונים בבת אחת'], ['r1-0.4', 'נושא 1 · לאן הלוויין פונה, וכמה מדויק', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'Topic one: which way the satellite is facing, and how precise that has to be. A satellite can be |wrong| in exactly the right place, and still photograph the wrong thing. In this film we will see |know| how to describe its direction, and why even a tiny mistake is too big.',
     'נושא אחד: לאן הלוויין פונה{poneh}, וכמה מדויק. לוויין יכול להיות |wrong| בדיוק במקום הנכון, ובכל זאת לצלם את הדבר הלא נכון. בסרטון הזה נראה |know| איך מתארים את הכיוון שלו, ולמה אפילו טעות זעירה היא גדולה מדי.', 0.9,
     'נושא 1: לאן הלוויין פונה, וכמה מדויק. לוויין יכול להיות בדיוק במקום הנכון, ובכל זאת לצלם את הדבר הלא נכון. בסרטון הזה נראה איך מתארים את הכיוון שלו, ולמה אפילו טעות זעירה היא גדולה מדי.'],
    ['s1', 'There are four parts. |one| First, the difference between moving and turning. |two| Then, three turns that describe every direction. |three| After that, how precise the direction has to be. |four| And finally, what to do when the satellite has to face two ways at once.',
     'בסרטון יש ארבעה חלקים. |one| קודם, מה ההבדל בין לזוז לבין להסתובב. |two| אחר כך, שלושה סיבובים שמתארים כל כיוון. |three| אחריהם, כמה מדויק הכיוון צריך להיות. |four| ולבסוף, מה עושים{osim} כשהלוויין צריך לפנות{lifnot} לשני כיוונים בבת אחת.', 1.3],
    ['a1', "Let's start with the difference between moving and turning. Our satellite is floating. |mid| We push it through its center of mass, the point where all of its mass is balanced. It moves, |straight| and it doesn't turn. Now we push it |side| on its side, with the same force. The center moves |same| exactly as far as before. But this time the satellite |turns| also turns.",
     'נתחיל בהבדל בין לזוז לבין להסתובב. הלוויין שלנו מרחף. |mid| דוחפים אותו דרך מרכז המסה, הנקודה שכל המסה שלו מאוזנת סביבה. הוא זז, |straight| ולא מסתובב. עכשיו דוחפים אותו |side| מהצד, באותו כוח. המרכז זז |same| בדיוק אותו מרחק. אבל הפעם הלוויין |turns| גם מסתובב.', 1.1],
    ['a2', "And now two pushes, |pair| one on each side, in opposite directions. They cancel each other, so the center |stay| stays where it is. The satellite |only| only turns.",
     'ועכשיו שתי דחיפות, |pair| אחת מכל צד, בכיוונים הפוכים. הן מבטלות זו את זו, ולכן המרכז |stay| נשאר במקום. הלוויין |only| רק מסתובב.', 1.0],
    ['a3', 'So |where| where a satellite is, and |face| which way it faces, are two separate things. We can change one without touching the other. And the direction |att| has a name of its own: attitude.',
     'אז |where| המקום של הלוויין, |face| והכיוון שאליו הוא פונה{poneh}, הם שני דברים נפרדים. אפשר לשנות אחד מהם בלי לגעת בשני. ולכיוון |att| יש שם משלו: מצב הלוויין.', 3.6],
    ['a4', 'Here is how that looks in real life. In December nineteen sixty-eight, Apollo Eight was flying |moon| around the Moon. |three| Three times the Earth came up over the horizon, and nobody on board saw it, |no| because no window was facing that way. On the fourth time around, the commander |rolled| rolled the ship over. |earth| The orbit was the same orbit. Only the direction |only| had changed.',
     'ככה זה נראה במציאות. בדצמבר אלף תשע מאות שישים ושמונה, החללית אפולו שמונה הקיפה |moon| את הירח. |three| שלוש פעמים זרח כדור הארץ מעל האופק, ואף אחד בחללית לא ראה אותו, |no| כי אף חלון לא פנה לשם. בהקפה הרביעית המפקד |rolled| סובב את החללית. |earth| המסלול היה אותו מסלול. רק הכיוון |only| השתנה.', 1.6,
     'ככה זה נראה במציאות. בדצמבר 1968, החללית אפולו 8 הקיפה את הירח. שלוש פעמים זרח כדור הארץ מעל האופק, ואף אחד בחללית לא ראה אותו, כי אף חלון לא פנה לשם. בהקפה הרביעית המפקד סובב את החללית. המסלול היה אותו מסלול. רק הכיוון השתנה.'],
    ['b1', 'So how do we describe a direction? With three turns. The first is |roll| around the direction of flight. It is called roll. One wing goes up, the other goes down, and the camera looks |aside| to the side.',
     'אז איך מתארים כיוון? בשלושה סיבובים. הראשון הוא סביב |roll| כיוון הטיסה, והוא נקרא גלגול. כנף אחת עולה, השנייה יורדת, והמצלמה מביטה |aside| הצידה.', 0.9],
    ['b2', 'The second is |pitch| around the line of the wings. It is called pitch, and the camera looks |ahead| ahead, or behind. The third is |yaw| around the line that goes straight down. It is called yaw. The camera keeps looking at the same spot, and only |frame| the picture turns.',
     'השני הוא סביב |pitch| קו הכנפיים, והוא נקרא עלרוד{ilrod}. המצלמה מביטה |ahead| קדימה, או אחורה. השלישי הוא סביב |yaw| הקו שיורד ישר אל הקרקע, והוא נקרא סבסוב{sivsuv}. המצלמה ממשיכה להביט לאותה נקודה, ורק |frame| התמונה מסתובבת.', 3.4],
    ['c1', "Now, how precise does it have to be? Say we are off by |five| five hundredths of a degree. There are |lines| two lines here: |want| where we wanted to look, and |real| where the camera is really looking. From here, you can't even see that there are two.",
     'עכשיו, כמה מדויק הכיוון צריך להיות? נניח שטעינו |five| בחמש מאיות המעלה. יש כאן |lines| שני קווים: |want| לאן רצינו להביט, |real| ולאן המצלמה מביטה באמת. מכאן אי אפשר אפילו לראות שהם שניים.', 0.8],
    ['c2', 'But the ground is |long| seven hundred kilometers away, and all the way down, the two lines keep drifting apart. When they arrive, |six| there are about six hundred meters between them. A tiny angle became a big mistake, because the line |because| is so long.',
     'אבל הקרקע נמצאת במרחק |long| שבע מאות קילומטרים, ולאורך כל הדרך שני הקווים מתרחקים זה מזה. כשהם מגיעים לקרקע, |six| יש ביניהם כבר כשש מאות מטרים. זווית זעירה הפכה לטעות גדולה, כי הקו |because| ארוך כל כך.', 1.2,
     'אבל הקרקע נמצאת במרחק 700 ק"מ, ולאורך כל הדרך שני הקווים מתרחקים זה מזה. כשהם מגיעים לקרקע, יש ביניהם כבר כ-600 מטר. זווית זעירה הפכה לטעות גדולה, כי הקו ארוך כל כך.'],
    ['c3', 'Is that good enough? It depends on what we need. To get a field into the picture, |point| it is. The picture is sixty kilometers wide, so the field is still inside. But to draw an accurate map, we have to |know| know where the camera was really looking, and there the demand is fifty times stricter: |twelve| twelve meters.',
     'האם זה מספיק טוב? תלוי בשביל מה. כדי שהשדה ייכנס לתמונה, |point| זה מספיק. רוחב התמונה הוא שישים קילומטרים, והשדה עדיין בתוכה. אבל כדי לצייר מפה מדויקת, צריך |know| לדעת לאן המצלמה הביטה באמת, ואז צריך לדייק פי חמישים: |twelve| עד קצת יותר מעשרה מטרים.', 1.4,
     'האם זה מספיק טוב? תלוי בשביל מה. כדי שהשדה ייכנס לתמונה, זה מספיק. רוחב התמונה הוא 60 ק"מ, והשדה עדיין בתוכה. אבל כדי לצייר מפה מדויקת, צריך לדעת לאן המצלמה הביטה באמת, ואז צריך לדייק פי חמישים: 12 מטר.'],
    ['c4', 'And there is one more demand: |still| to hold still while the picture is taken. If the satellite turns during the photo, even as slowly as one full turn in an hour, |blur| the picture comes out smeared. It has to turn ten times slower than that, and then the picture |sharp| is sharp.',
     'ויש עוד דרישה: |still| לא לזוז בזמן הצילום. אם הלוויין מסתובב בזמן הצילום, אפילו לאט מאוד, רק סיבוב אחד בשעה, |blur| התמונה יוצאת מרוחה. הוא צריך להסתובב פי עשרה יותר לאט, ואז התמונה |sharp| חדה.', 3.4],
    ['d1', "One problem is left. A satellite that nobody touches keeps facing |stars| the same stars. But it is also going |around| around the Earth. So a quarter of an orbit later, |quarter| the camera isn't looking at the ground any more. It is looking |dark| out into space.",
     'נשארה בעיה אחת. לוויין שאף אחד לא נוגע בו ממשיך לפנות{lifnot} |stars| אל אותם כוכבים. אבל הוא גם מקיף |around| את כדור הארץ. לכן, אחרי עשרים וחמש דקות, |quarter| המצלמה כבר לא מביטה אל הקרקע. היא מביטה |dark| אל החלל.', 1.2,
     'נשארה בעיה אחת. לוויין שאף אחד לא נוגע בו ממשיך לפנות אל אותם כוכבים. אבל הוא גם מקיף את כדור הארץ. לכן, אחרי רבע הקפה, המצלמה כבר לא מביטה אל הקרקע. היא מביטה אל החלל.'],
    ['d2', "So the body has to turn all the time, |once| exactly once in every orbit, and then the camera stays on the ground. But the wings |wings| are attached to the body, and they would turn |away| their backs to the Sun. So we put them |hinge| on a hinge. The wings turn |back| back at the same pace, and keep facing the Sun.",
     'לכן הגוף צריך להסתובב כל הזמן, |once| סיבוב אחד בדיוק בכל הקפה{hakafa}, ואז המצלמה נשארת על הקרקע. אבל הכנפיים |wings| מחוברות לגוף, וכשהוא מסתובב הן מפנות |away| את הגב לשמש. לכן מחברים אותן |hinge| על ציר. הכנפיים מסתובבות |back| בחזרה באותו קצב, וממשיכות לפנות{lifnot} אל השמש.', 3.6],
    ['r1', "Let's go over it once more. |one| Place and direction are two separate things. |two| Three turns describe every direction. |three| From seven hundred kilometers away, even a tiny angle is a big mistake. |four| And wings on a hinge let the satellite face two ways at once.",
     'נסכם. |one| המקום והכיוון הם שני דברים נפרדים. |two| שלושה סיבובים מתארים כל כיוון. |three| ממרחק של שבע מאות קילומטרים, גם זווית זעירה היא טעות גדולה. |four| וכנפיים על ציר מאפשרות ללוויין לפנות{lifnot} לשני כיוונים בבת אחת.', 1.6,
     'נסכם. המקום והכיוון הם שני דברים נפרדים. שלושה סיבובים מתארים כל כיוון. ממרחק של 700 ק"מ, גם זווית זעירה היא טעות גדולה. וכנפיים על ציר מאפשרות ללוויין לפנות לשני כיוונים בבת אחת.'],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you push the satellite yourselves: |mid| once through the center, and |side| once from the side. Before you push, try to guess |guess| what will change, and what will stay the same.",
     'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| אתם דוחפים את הלוויין בעצמכם: |mid| פעם דרך המרכז, |side| ופעם מהצד. לפני שאתם דוחפים, נסו לנחש |guess| מה ישתנה, ומה יישאר אותו דבר.', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, D = Math.PI / 180, BIG = 611 / 700;                        /* metres on the ground for every km of the way, at 0.05 degrees */
    function line(a, b, s, c) { F.say(a, b, [s], { y: 270, s: 62, c: c }); }

    /* ---- part 1: a push through the middle, on the side, and a pair (the demonstration t1-push: 1 N for 10 s at 38 cm) ---- */
    function pos(kind, T) { var u = Math.min(Math.max(T, 0), 10), w = Math.max(0, T - 10), a = kind === 'pair' ? 0 : 1 / 400, al = kind === 'mid' ? 0 : 0.38 / 120 / D; return { x: a * u * u / 2 + a * 10 * w, q: al * u * u / 2 + al * 10 * w }; }
    /* o: { bare, dist, shift, al of the marks } ; the grid is one metre, the dashed shape is where it began */
    function drift(kind, T, o) {
      o = o || {}; var p = pos(kind, T), on = T > 0 && T < 10, q = S.turn([0, 0, 1], -p.q), ex = [], at = function (v) { v = S.apply(q, v); return [v[0] + p.x, v[1], v[2]]; };
      if (kind === 'pair') [1, -1].forEach(function (z) { ex.push({ id: 'thr', m: 'bell', M: S.mat([0.53, -0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.045, 0.045, 0.1]), c: '#8d7f74', metal: 0.85, r: 0.35 }); if (on) ex.push({ id: 'plume', m: 'cone', M: S.mat([0.62, -0.38, z * 0.42], S.turn([0, 1, 0], 90), [0.16, 0.16, 0.9]), k: 7, c: '#7fb6ff', a: 0.55 }); });
      F.sat({ cam: { yaw: 104, pitch: 46, dist: o.dist || 10.4, fov: 34, at: [0, 0, 0], shift: o.shift || [-0.27, 0.05] }, sat: { wing: 28, fire: !on ? {} : kind === 'mid' ? { t1: 0.7, t2: 0.7, t3: 0.7, t4: 0.7 } : { t1: 1, t2: 1 } }, map: function (it) { return it.concat(ex); }, p: [p.x, 0, 0], q: q, stars: 0.5, sun: [0.2, 0.62, -0.75], shine: 0.7, amb: 0.24,
        marks: { mid: [p.x, 0, 0], push: at([-1.5, kind === 'mid' ? 0 : 0.38, 0]), pull: at([1.5, -0.38, 0]) },
        before: function (c, cam) {
          if (o.bare) return; var k; for (k = -2; k <= 3; k++) S.path(c, cam, [[k, -2, 0.75], [k, 2, 0.75]], 'rgba(140,170,215,.2)', 1); for (k = -2; k <= 2; k++) S.path(c, cam, [[-2, k, 0.75], [3, k, 0.75]], 'rgba(140,170,215,.2)', 1);
          [[[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], [[-0.4, 0.74], [-0.4, 2], [0.4, 2], [0.4, 0.74]], [[-0.4, -0.74], [-0.4, -2], [0.4, -2], [0.4, -0.74]]].forEach(function (g) { S.path(c, cam, g.concat([g[0]]).map(function (v) { return [v[0], v[1], 0]; }), 'rgba(200,218,245,.5)', 1.3, [4, 4]); });
        },
        over: function (c, cam) {
          if (o.bare) return; if (p.x > 0.03) S.arrow(c, cam, [0, 0, 0], [p.x, 0, 0], C.mint, 3); var m = cam.at([p.x, 0, 0]), hot = o.push == null ? on || T <= 0 : o.push; if (m) { c.save(); c.fillStyle = C.mint; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(m[0], m[1], 5, 0, 7); c.fill(); c.stroke(); c.restore(); }
          if (hot) { S.arrow(c, cam, at([-1.5, kind === 'mid' ? 0 : 0.38, 0]), at([-0.62, kind === 'mid' ? 0 : 0.38, 0]), C.coral, 4.5); if (kind === 'pair') S.arrow(c, cam, at([1.5, -0.38, 0]), at([0.62, -0.38, 0]), C.coral, 4.5); }
        } });
    }
    /* what every push does: [name, when the row comes, moves?, when, turns?, when] */
    function table(rows, al) {
      if (al <= 0) return; X.save(); X.globalAlpha *= al; var y0 = 400, st = 150, cm = 1330, ct = 1090; F.text('זז', cm, y0 - 60, { s: 46, w: 600, a: 'center', c: C.dim }); F.text('מסתובב', ct, y0 - 60, { s: 46, w: 600, a: 'center', c: C.dim });
      rows.forEach(function (r, i) {
        var y = y0 + 40 + i * st, p = F.io(r[1], null, 0.5); if (p <= 0) return; F.text(r[0], 1790, y + 18, { s: 56, w: 700, al: p });
        [[cm, r[2], r[3]], [ct, r[4], r[5]]].forEach(function (c) { var u = F.io(c[2], null, 0.5); if (u <= 0) return; if (c[1]) F.poly([[c[0] - 30, y], [c[0] - 8, y + 24], [c[0] + 34, y - 28]].slice(0, u > 0.5 ? 3 : 2), C.mint, 10, { al: u }); else F.poly([[c[0] - 24, y], [c[0] + 24, y]], 'rgba(255,255,255,.5)', 8, { al: u }); });
        if (i) F.poly([[1010, y - st / 2], [1790, y - st / 2]], 'rgba(255,255,255,.16)', 2, { al: p });
      }); X.restore();
    }
    var ROWS = [['דרך המרכז', 'a1.mid-0.2', 1, 'a1.straight-0.9', 0, 'a1.straight+0.2'], ['מהצד', 'a1.side-0.3', 1, 'a1.same', 1, 'a1.turns'], ['אחת מכל צד', 'a2.pair-0.3', 0, 'a2.stay', 1, 'a2.only']];

    /* ---- Apollo 8 ---- */
    function pane(x0, y0, R, p) {
      F.window([x0, y0, R], function () {
        var moon = F.img('film/moon.jpg'), er = F.img('film/earthrise.jpg'); if (!moon || !er) return; X.save(); X.translate(x0, y0); X.imageSmoothingQuality = 'high';
        X.save(); X.rotate(-Math.PI * 0.55 * p); var s = R * 3.1, d = (F.t * 9) % 200; X.drawImage(moon, -s / 2 - d * 0.6, -s / 2 - d * 0.2, s, s); X.restore();
        if (p > 0.25) { var q = F.eio((p - 0.25) / 0.45); X.save(); X.globalAlpha *= q; X.rotate(Math.PI * 0.5 * (1 - p)); s = R * 3.6; X.drawImage(er, -s * 0.565, -s * 0.565, s, s); X.restore(); } X.restore();
      });
    }

    /* ---- part 2: the three turns, over the delta of the Nile ---- */
    var AX = [['גלגול', 'המצלמה מביטה הצידה', C.ice], ['עלרוד', 'המצלמה מביטה קדימה או אחורה', C.mint], ['סבסוב', 'רק התמונה מסתובבת', C.coral]];
    function turns(on, lit) {
      AX.forEach(function (a, i) { var p = on[i], y = 330 + i * 185; if (p <= 0) return; X.save(); X.globalAlpha *= p * (lit === i ? 1 : 0.55); F.text(a[0], 1790, y, { s: 76, w: 800, c: a[2] }); F.text(a[1], 1790, y + 62, { s: 42, w: 500 }); X.restore(); });
    }

    /* ---- part 3: two lines, 700 km long ---- */
    var PX = 0.928, XA = 640;                                                                            /* pixels to a metre across, and where the wished line stands */
    function ride(d, speed) {
      var air = F.clamp((d - 590) / 110), g = X.createLinearGradient(0, 0, 0, 1080), k, gap = d * BIG * PX, ink = 'rgba(255,255,255,'; F.space(); g.addColorStop(0, 'rgba(70,130,210,0)'); g.addColorStop(1, 'rgba(120,180,245,.75)'); X.save(); X.globalAlpha *= air; X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); X.restore();
      for (k = 0; k < 46; k++) { var r = F.rnd(k * 3 + 1), x = 1920 * F.rnd(k * 7 + 2), len = (60 + 240 * r) * Math.min(1, speed), y = 1200 - (F.t * (700 + 1500 * r) * Math.max(0.1, speed) + 1500 * F.rnd(k * 11 + 5)) % 1500; F.poly([[x, y], [x, y + len + 4]], ink + (0.08 + 0.16 * r) + ')', 2 + 2 * r); }
      F.poly([[XA, -10], [XA, 1090]], C.mint, 6, { glow: 8 }); F.poly([[XA + gap, -10], [XA + gap, 1090]], C.sun, 6, { glow: 8 });
      /* how far along the way */
      F.poly([[170, 250], [170, 880]], ink + '.35)', 4); F.text('הלוויין', 170, 215, { s: 38, w: 600, a: 'center', c: C.ink }); F.text('הקרקע', 170, 940, { s: 38, w: 600, a: 'center', c: C.ink }); var yy = 250 + 630 * d / 700; F.dot(170, yy, 14, C.w, { glow: 18 }); F.text(Math.round(d / 10) * 10 + ' ק"מ', 205, yy + 14, { s: 44, w: 700, a: 'left' });
      return gap;
    }
    /* the two places on the ground, seen from above; the picture is 3 km wide */
    function landed(o) {
      var gap = 611 * PX, y = 560, xb = XA + gap; F.photo('ground/fields-3km', { z: [1.45, 1.45], x: 0.991, y: 0.415, flat: true, dim: 0.3 }); F.shade('t', 0.5);
      X.save(); X.lineWidth = 6; [[XA, C.mint], [xb, C.sun]].forEach(function (m) { X.strokeStyle = m[1]; X.beginPath(); X.arc(m[0], y, 26, 0, 7); X.stroke(); F.dot(m[0], y, 7, m[1]); }); X.restore();
      F.text('לשם רצינו להביט', XA, y + 96, { s: 46, w: 700, a: 'center', c: C.mint, sh: 1 }); F.text('לשם המצלמה מביטה', xb, y + 96, { s: 46, w: 700, a: 'center', c: C.sun, sh: 1 });
      F.arrow([XA + gap / 2, y], [XA + 44, y], '#fff', 6); F.arrow([XA + gap / 2, y], [xb - 44, y], '#fff', 6); F.text('611 מטר', XA + gap / 2, y - 34, { s: 60, w: 800, a: 'center', sh: 1 });
    }

    /* ---- part 4: once around the Earth. u: degrees from the top, body and wing: how far each has turned ---- */
    var SUN = S.unit([-Math.cos(22.5 * D), Math.sin(22.5 * D), 0]), RE = 2.15, RO = 3.35;
    function orbit(o) {
      var u = o.u, at = function (a) { return [RO * Math.sin(a * D), 0, -RO * Math.cos(a * D)]; }, p = at(u), q = S.turn([0, 1, 0], o.body), away = S.scale(SUN, -1), shade = function (v) { var l = S.dot(v, away); return l > 0 && S.len(S.add(v, S.scale(away, l), -1)) < RE; }, dark = shade(p);
      F.scene3(function (c, w, h) {
        var cam = S.orbitCam({ x: 0, y: 0, w: w, h: h, yaw: 112, pitch: 25, dist: o.dist || 15.8, fov: 35, at: [0, 0, 0], shift: o.shift || [-0.14, 0.0] }), lit = [], drk = [], a; if (!o.bare) S.stars(c, cam, { a: 0.7 });
        for (a = 0; a <= 360; a += 3) { var v = at(a), s = shade(v); lit.push(s ? null : v); drk.push(s ? v : null); } S.path(c, cam, lit, 'rgba(255,214,120,.55)', 1.6); S.path(c, cam, drk, 'rgba(140,160,200,.6)', 1.6, [4, 5]);
        S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], RE, S.mul(S.turn([1, 0, 0], 172), S.turn([0, 0, 1], 60)))].concat(S.move(S.sat({ wing: o.wing }), p, q, o.k || 0.95)), sun: SUN, earth: S.scale(p, -1), shine: dark ? 0.2 : 0.55, amb: dark ? 0.1 : 0.2, shadow: dark ? 0 : 1.7, around: p });
        var z = S.apply(q, [0, 0, 1]), off = Math.acos(F.clamp(S.dot(z, S.scale(S.unit(p), -1)), -1, 1)) / D, gone = off > Math.asin(RE / RO) / D, end = gone ? 1.9 : RO * Math.cos(off * D) - Math.sqrt(Math.max(0, RE * RE - Math.pow(RO * Math.sin(off * D), 2)));
        if (o.look > 0) { c.save(); c.globalAlpha *= o.look; S.arrow(c, cam, S.add(p, z, 0.8), S.add(p, z, end), gone ? C.coral : C.mint, 3.6); c.restore(); }
        if (o.sun > 0 && !dark) { c.save(); c.globalAlpha *= o.sun; for (a = -1; a <= 1; a++) S.arrow(c, cam, S.add(S.add(p, SUN, 2.7), [0, 0, a * 0.5]), S.add(S.add(p, SUN, 1.6), [0, 0, a * 0.5]), 'rgba(255,214,120,.95)', 2.2); c.restore(); }
      });
    }

    /* the four parts as round windows: a list at the start, the same list at the end */
    function parts(i, px, py, r, sh) {
      if (i === 0) drift('side', 30 + 5 * Math.sin(F.t * 0.6), { bare: true, dist: 17, shift: [sh[0] - 0.02, sh[1]] });
      else if (i === 1) axes(sh);
      else if (i === 2) { var im = F.img('ground/fields-3km'); if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 720, 215, 520, 520, px - r, py - r, 2 * r, 2 * r); F.dot(px - 70, py, 11, C.mint, { glow: 14 }); F.dot(px + 70, py, 11, C.sun, { glow: 14 }); } }
      else orbit({ u: 300 + 12 * Math.sin(F.t * 0.5), body: -300 - 12 * Math.sin(F.t * 0.5), wing: 390 + 12 * Math.sin(F.t * 0.5), bare: true, dist: 41, shift: sh, look: 1, k: 1.15 });
    }
    /* our satellite with its three lines, for the second window */
    function axes(sh) {
      var u = F.t * 1.1, q = S.mul(S.turn([1, 0, 0], 14 * Math.sin(u)), S.turn([0, 0, 1], 12 * Math.sin(u * 0.7)));
      F.sat({ stars: 0, sat: { wing: 20 }, q: q, cam: { yaw: 150, pitch: 27, dist: 15, fov: 34, at: [0, 0, 0], shift: sh }, sun: [0.1, 0.6, -0.75], shine: 0.7, amb: 0.24, over: function (c, cam) { [[[1, 0, 0], C.ice, 1.9], [[0, 1, 0], C.mint, 2.3], [[0, 0, -1], C.coral, 1.7]].forEach(function (a) { var n = S.apply(q, a[0]); S.path(c, cam, [S.scale(n, 0.5), S.scale(n, a[2])], a[1], 2.4); window.Lab.ring3(c, cam, S.scale(n, a[2] * 0.86), n, 0.34, 20, 310, a[1], 2.4, true); }); } });
    }

    /* how long a push has been going, from a word of the text to another */
    function run(a, b, T) { return T * F.lin(a, b); }
    return [
      /* ---- where we are, and the way to the answer ---- */
      { a: 0, fi: 0.9, draw: function () {
        var u = F.t; F.clip('ocean', { speed: 0.5, y: 0.05 }); F.sat({ stars: 0, sat: { wing: 48 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 0.8), S.turn([1, 0, 0], 4)), cam: { yaw: 130 - u, pitch: 14, dist: 8.2, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.shade('r', 0.72);
        F.title(0.3, 's0.wrong-0.5', 'פרק 4 · נושא 1', ['לאן הלוויין פונה,', 'וכמה מדויק'], { y: 470, s: 104 });
      } },
      { a: 's0.wrong-0.6', fi: 0.9, draw: function () {
        F.space(); F.sim('t1-axes', { box: [20, 100, 1440, 810], st: [['s0.wrong-0.6', { r: 9, p: 4, y: 0 }], ['s0.know+0.2', { r: 9, p: 4 }], ['s0.know+2.6', { r: 4.9, p: 10.35 }]] });
        F.say('s0.wrong-0.1', 's0.know-0.2', ['המקום נכון,', 'התמונה לא'], { y: 430, s: 80, cs: [null, C.coral] }); F.say('s0.know', 999, ['איך מתארים', 'את הכיוון,', 'וכמה מדויק'], { y: 400, s: 80, cs: [null, null, C.sun] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () {
        F.space(); F.text('לאן הלוויין פונה: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) });
        F.windows(['one', 'two', 'three', 'four'].map(function (n) { return F.io('s1.' + n + '-0.2', null, 0.6); }), { wait: F.io('s1', null, 0.8), names: [['לזוז', 'או להסתובב'], ['שלושה', 'סיבובים'], ['כמה', 'מדויק'], ['שני כיוונים', 'בבת אחת']] }, parts);
      } },
      /* ---- 1. to move is not to turn ---- */
      { a: 'a1-0.4', fi: 0.9, open: [1590, 460, 156], draw: function () {
        var t = F.t, side = t > F.at('a1.side-0.5'), pair = t > F.at('a2-0.1'), mid = !side, k = mid ? 'mid' : pair ? 'pair' : 'side', T = mid ? run('a1.mid+0.9', 'a1.side-0.9', 60) : pair ? run('a2.pair+0.5', 'a2.end+0.6', 60) : run('a1.side+0.6', 'a1.turns+0.9', 60);
        F.space(); drift(k, T, { push: t > F.at('a1.mid-0.3') && T < 10 && (mid || !pair || t > F.at('a2.pair-0.3')) }); if (F.spot.mid) F.tag('a1.mid+1.6', 'a1.straight-0.2', 'מרכז המסה', F.spot.mid, [F.spot.mid[0] + 60, F.spot.mid[1] - 250], { s: 50, c: C.mint, a: 'left' });
        table(ROWS, F.io('a1.mid-0.4', null, 0.6));
      } },
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        /* first the place changes and not the way it faces, then the other way round */
        var u = F.t - F.at('a3'), go = F.go('a3.where-0.3', 'a3.face+0.3'), a = 40 * F.go('a3.face+0.1', 'a3.face+3.2') - 40 * F.go('a3.att-1.5', 'a3.att+1.5'); F.clip('ocean', { speed: 0.5, y: 0.05 });
        F.sat({ stars: 0, sat: { wing: -20 }, q: S.mul(S.turn([0, 0, 1], 160 + a), S.turn([1, 0, 0], 4)), cam: { yaw: 112, pitch: 16, dist: 9.4, fov: 32, at: [0, 0, 0], shift: [-0.3 + 0.12 * go, -0.05] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.shade('r', 0.72);
        F.say('a3.where-0.1', 'a3.att-0.3', ['איפה הלוויין'], { y: 430, s: 80, c: C.ice }); F.say('a3.face-0.1', 'a3.att-0.3', ['לאן הוא פונה'], { y: 550, s: 80, c: C.sun }); F.term('a3.att-0.1', 'a3.end+0.6', 'מצב הלוויין', ['לאן הוא פונה,', 'ולא איפה הוא'], { y: 440, s: 100 });
        F.rule('a3.end+0.7', 999, ['המקום והכיוון', 'הם שני דברים נפרדים.'], { cs: [null, C.sun] });
      } },
      { a: 'a4-0.5', fi: 1, draw: function () { F.photo('film/moon.jpg', { z: [1.05, 1.2], x: [0.3, 0.6], y: [0.75, 0.45], flat: true, dim: 0.12, b: 'a4.no' }); F.shade('r', 0.62); F.say('a4.moon-2.4', 'a4.three-0.3', ['סביב הירח'], { y: 460, s: 84 }); F.say('a4.three-0.1', 999, ['שלוש זריחות,', 'ואיש לא ראה'], { y: 440, s: 84, cs: [null, C.sun] }); } },
      { a: 'a4.no-0.4', fi: 0.9, draw: function () {
        F.photo('film/moon.jpg', { z: [1.4, 1.5], x: 0.6, y: 0.4, flat: true, dim: 0.72 }); pane(640, 520, 360, F.go('a4.rolled-0.1', 'a4.earth-0.2')); F.say('a4.no', 'a4.rolled-0.4', ['אף חלון', 'לא פנה לשם'], { y: 440, s: 84 }); F.say('a4.rolled', 999, ['החללית', 'מתגלגלת'], { y: 440, s: 84, c: C.sun });
      } },
      { a: 'a4.earth-0.5', fi: 1.2, open: [640, 520, 360], draw: function () { F.photo('film/earthrise.jpg', { z: [1.2, 1.12], x: 1, y: 0.735, flat: true }); F.shade('r', 0.55); F.say('a4.earth', 999, ['אותו מסלול,'], { y: 440, s: 84 }); F.say('a4.only-0.2', 999, ['כיוון אחר'], { y: 545, s: 84, c: C.sun }); } },
      /* ---- 2. three turns ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var t = F.t, lit = t < F.at('b2') ? 0 : t < F.at('b2.yaw-0.2') ? 1 : 2; F.space();
        F.sim('t1-axes', { box: [20, 130, 1380, 776], st: [['b1-0.4', { r: 0, p: 0, y: 0 }], ['b1.roll', { r: 0, p: 0, y: 0, hot: 'x' }], ['b1.aside-0.8', { r: 0 }], ['b1.aside+0.8', { r: 15 }], ['b1.end+0.2', { r: 15 }], ['b2.pitch', { r: 0, p: 0, hot: 'y' }], ['b2.ahead-0.5', { p: 0 }], ['b2.ahead+0.8', { p: 15 }], ['b2.ahead+2.4', { p: -13 }], ['b2.yaw-0.3', { p: 0 }], ['b2.yaw', { y: 0, hot: 'z' }], ['b2.frame-3.2', { y: 0 }], ['b2.end+0.4', { y: 80 }]] });
        turns([F.io('b1.roll-0.2', null, 0.5), F.io('b2.pitch-0.2', null, 0.5), F.io('b2.yaw-0.2', null, 0.5)], F.after('b2.end+0.3') ? -1 : lit); F.rule('b2.end+0.6', 999, ['שלושה סיבובים', 'מתארים כל כיוון.'], { cs: [C.sun] });
      } },
      /* ---- 3. a long line ---- */
      { a: 'c1-0.4', fi: 0.9, open: [750, 460, 156], draw: function () {
        F.space(); F.sat({ stars: 0.6, sat: { wing: 20 }, cam: { yaw: 104, pitch: 8, dist: 9.2, fov: 32, at: [0, 0, 0], shift: [(XA - 960) / 1920, -0.23] }, sun: [0.3, 0.5, -0.7], shine: 0.7, amb: 0.24, before: function () { X.save(); X.scale(0.4, 0.4); var p = F.eo(F.io('c1.lines-0.2', null, 1.2)); if (p > 0) { F.poly([[XA, 330], [XA, 330 + 760 * p]], C.mint, 7); F.poly([[XA, 330], [XA + 0.55 * p, 330 + 760 * p]], C.sun, 5, { glow: 8 }); } X.restore(); } });
        F.say('c1.five-0.2', 'c1.lines-0.3', ['טעות של'], { y: 400, s: 64, c: C.ink }); F.say('c1.five-0.2', 'c1.lines-0.3', ['0.05 מעלות'], { y: 510, s: 110, c: C.sun });
        F.tag('c1.want-0.1', 999, 'לאן רצינו להביט', [XA - 8, 640], [XA - 190, 560], { c: C.mint, s: 52, a: 'right' }); F.tag('c1.real-0.1', 999, 'לאן המצלמה מביטה', [XA + 8, 760], [XA + 190, 680], { c: C.sun, s: 52, a: 'left' });
        F.say('c1.real+2.2', 999, ['שני קווים,', 'ורואים רק אחד'], { y: 400, s: 72 });
      } },
      { a: 'c2.long-0.6', fi: 0.8, draw: function () {
        var u = F.key([['c2.long-0.6', { d: 0 }], ['c2.long+0.4', { d: 6 }], ['c2.six-0.9', { d: 690, ease: 'lin' }], ['c2.six-0.3', { d: 700 }]]).d, gap = ride(u, F.after('c2.six-0.9') ? 0.3 : 1), al = F.io('c2.long+1.4', null, 0.6);
        if (gap > 90) { F.arrow([XA + gap / 2, 560], [XA + 14, 560], '#fff', 5, { al: al }); F.arrow([XA + gap / 2, 560], [XA + gap - 14, 560], '#fff', 5, { al: al }); } F.text(Math.round(u * BIG / 10) * 10 + ' מטר', F.lerp(XA + gap + 150, XA + gap / 2, F.eio((gap - 300) / 90)), 526, { s: 60, w: 800, a: 'center', al: al });
        line('c2.long+0.3', 999, 'הקווים מתרחקים');
      } },
      { a: 'c2.six-0.3', fi: 1, draw: function () { landed(); F.say('c2.because-1.4', 999, ['קו ארוך, טעות גדולה'], { y: 270, s: 62, c: C.sun }); } },
      { a: 'c3-0.4', fi: 0.9, draw: function () {
        F.photo('ground/fields-60km', { z: [1, 1], flat: true, dim: 0.6 }); var k = 32, x0 = 700, y0 = 560, q = F.io('c3.point+0.9', 'c3.know-0.8', 0.6); X.save(); X.lineWidth = 5; X.strokeStyle = C.mint; X.beginPath(); X.arc(x0, y0, 44, 0, 7); X.globalAlpha *= F.io('c3.point-1.6', null, 0.6); X.stroke(); X.restore(); F.dot(x0, y0, 8, C.mint, { al: F.io('c3.point-1.6', null, 0.5) }); F.dot(x0 + 0.611 * k, y0, 8, C.sun, { al: F.io('c3.point-1.1', null, 0.5), glow: 18 });
        F.tag('c3.point-1.6', 999, 'השדה', [x0 - 30, y0 - 32], [x0 - 130, y0 - 150], { c: C.mint, s: 52, a: 'right' }); F.tag('c3.point-1.1', 999, 'לשם המצלמה מביטה', [x0 + 0.611 * k, y0 + 10], [x0 + 150, y0 + 170], { c: C.sun, s: 52, a: 'left' });
        F.arrow([830, 890], [40, 890], '#fff', 5, { al: q }); F.arrow([1090, 890], [1880, 890], '#fff', 5, { al: q }); F.text('60 ק"מ', 960, 912, { s: 64, w: 700, a: 'center', al: q }); F.shade('r', 0.62);
        F.say('c3.point-0.2', 999, ['כדי שהשדה ייכנס לתמונה,', 'טעות של 600 מטר לא מפריעה'], { y: 330, s: 58, cs: [C.ink, C.mint] });
      } },
      { a: 'c3.know-0.6', fi: 0.9, draw: function () {
        F.photo('ground/farm-1km', { z: [1.03, 1.03], flat: true, dim: 0.06 }); var x0 = 640, y0 = 560, k = 1977, p = F.io('c3.twelve-0.2', null, 0.7), a = F.io('c3.know', null, 0.8), R = 0.611 * k, arc = [], i; for (i = 0; i < 60; i++) { var t = -0.62 + i * 0.021; arc.push([x0 + R * Math.cos(t), y0 + R * Math.sin(t)]); } F.poly(arc, C.sun, 5, { al: a * 0.9, dash: [18, 14] });
        X.save(); X.globalAlpha *= p; X.lineWidth = 7; X.strokeStyle = C.mint; X.beginPath(); X.arc(x0, y0, 0.012 * k, 0, 7); X.stroke(); X.restore(); F.dot(x0, y0, 5, C.mint, { al: p }); F.shade('r', 0.66); F.tag('c3.twelve', 999, '12 מטר', [x0 - 18, y0 - 18], [x0 - 120, y0 - 140], { c: C.mint, s: 64, a: 'right' });
        F.say('c3.know', 999, ['כדי לצייר מפה מדויקת,', 'צריך לדעת לאן הביטה'], { y: 330, s: 58, cs: [C.ink, C.mint] });
      } },
      { a: 'c4-0.4', fi: 0.8, draw: function () {
        F.space(); F.sim('t1-smear', { crop: [0, 40, 434, 244], box: [0, 0, 1920, 1080], st: [['c4-0.4', { w: 0.01, ms: 24 }], ['c4.blur-1.6', { w: 0.01 }], ['c4.blur+0.5', { w: 0.1 }], ['c4.sharp-0.9', { w: 0.1 }], ['c4.sharp+0.4', { w: 0.01 }]] }); F.shade('r', 0.72);
        F.say('c4.blur-2.2', 'c4.sharp-1.2', ['סיבוב שלם בשעה:'], { y: 340, s: 62, c: C.ink }); F.say('c4.blur-0.1', 'c4.sharp-1.2', ['מרוחה'], { y: 460, s: 104, c: C.coral }); F.say('c4.sharp-1.0', 'c4.end+0.5', ['פי עשרה לאט יותר:'], { y: 340, s: 62, c: C.ink }); F.say('c4.sharp-0.1', 'c4.end+0.5', ['חדה'], { y: 460, s: 104, c: C.mint });
        F.rule('c4.end+0.6', 999, ['מ-700 ק"מ, גם זווית זעירה', 'היא טעות גדולה.'], { cs: [null, C.sun] });
      } },
      /* ---- 4. two ways at once ---- */
      { a: 'd1-0.4', fi: 0.9, open: [330, 460, 156], draw: function () {
        /* from the side of the Sun to a quarter of an orbit later; nothing turns the body */
        var u = F.key([['d1-0.4', { u: 270 }], ['d1.around-0.3', { u: 270 }], ['d1.quarter', { u: 360 }], ['d1.end+1.2', { u: 372 }]]).u; F.space(); orbit({ u: u, body: -270, wing: 360, look: F.io('d1+0.8', null, 0.6), sun: 0 });
        line('d1.stars-0.8', 'd1.around-0.3', 'פונה תמיד לאותם כוכבים'); line('d1.around-0.1', 'd1.dark-0.4', 'אחרי רבע הקפה'); line('d1.dark-0.2', 999, 'המצלמה מביטה אל החלל', C.coral);
      } },
      { a: 'd2-0.4', fi: 0.8, draw: function () {
        /* the wings fixed to the body once around, then once more slowly until their backs are to the Sun, then the hinge */
        var u = F.key([['d2-0.4', { u: -90 }], ['d2.once-1.0', { u: -90 }], ['d2.wings-0.5', { u: 270 }], ['d2.wings+0.2', { u: 270 }], ['d2.away+0.6', { u: 402 }], ['d2.back-0.4', { u: 408 }], ['d2.end+1.6', { u: 640 }]]).u, h = F.go('d2.hinge-0.1', 'd2.hinge+1.3'), fixed = F.t < F.at('d2.wings-0.3') ? 90 + u : 360;
        F.space(); orbit({ u: u, body: -u, wing: fixed + (90 + u - fixed) * h, look: 1, sun: F.io('d2.wings-0.2', null, 0.6) });
        line('d2.once-0.2', 'd2.wings-0.5', 'סיבוב אחד בכל הקפה', C.mint); line('d2.wings-0.1', 'd2.hinge-0.4', 'הכנפיים מחוברות לגוף'); line('d2.hinge-0.1', 'd2.end+0.5', 'ציר מחזיר אותן אל השמש', C.sun); F.rule('d2.end+0.6', 999, ['המצלמה אל הקרקע,', 'הכנפיים אל השמש.'], { cs: [C.mint, C.sun] });
      } },
      /* ---- the four together, and over to the learner ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () {
        var t = F.t, N = ['one', 'two', 'three', 'four'], lit = 0; N.forEach(function (n, i) { if (t > F.at('r1.' + n + '-0.2')) lit = i; }); F.space();
        F.windows(N.map(function (n) { return F.io('r1.' + n + '-0.3', null, 0.6); }), { wait: F.io('r1-0.3', null, 0.6), lit: lit, names: [['המקום והכיוון', 'נפרדים'], ['שלושה סיבובים', 'לכל כיוון'], ['זווית זעירה,', 'טעות גדולה'], ['כנפיים על ציר,', 'שני כיוונים']] }, parts);
      } },
      { a: 'r2-0.4', fi: 0.9, open: [1590, 460, 156], draw: function () {
        var side = F.after('r2.side-0.2'), T = side ? run('r2.side+0.2', 'r2.end+1.2', 60) : F.after('r2.mid-0.2') ? run('r2.mid+0.2', 'r2.side-0.3', 40) : 0; F.space(); drift(side ? 'side' : 'mid', T, { shift: [-0.22, 0.03], dist: 9.6, push: F.after('r2.sim-0.2') && T < 10 });
        F.say('r2.turn-0.2', 999, ['עכשיו תורכם'], { y: 330, s: 112 }); F.say('r2.mid-0.1', 999, ['פעם דרך המרכז,'], { y: 490, s: 66 }); F.say('r2.side-0.1', 999, ['פעם מהצד.'], { y: 580, s: 66 }); F.say('r2.guess-0.3', 999, ['מה ישתנה,', 'ומה יישאר?'], { y: 710, s: 66, c: C.mint });
      } }
    ];
  }
});

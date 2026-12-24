/* Chapter 5, topic 6: the Webb telescope. One side at 110 degrees, the other almost at absolute zero, and nothing between them but five sheets and the gaps. */
FILM({
  name: 'איך קופאים ליד השמש, בלי מקרר?',
  about: 'דצמבר 2021. טלסקופ ווב עוזב את כדור הארץ, ועשרה ימים אחר כך נמתחות חמש יריעות דקות מנייר. צד אחד לוהט, והצד השני קר כמעט עד האפס המוחלט. בדרך לתשובה: יריעה אחת שהופכת לתנור, רווח שנפתח כמו ספר, צינור שמעביר חום לבד, וחדר בלי אוויר שהמשיך לעבוד בתוך סופת הוריקן.',
  sources: ['NASA: Webb Telescope, About the Sunshield', 'NASA: Sunshield Successfully Deploys on NASA\'s Next Flagship Telescope, January 4, 2022', 'NASA: NASA\'s James Webb Space Telescope Completes Final Cryogenic Testing, November 2017', 'NASA: James Webb Space Telescope Team Members Volunteer Following Historic Texas Hurricane, 2017', 'D. G. Gilmore, Spacecraft Thermal Control Handbook, 2002'],
  rate: '-7%',
  clips: {
    unfold: { url: 'https://images-assets.nasa.gov/video/Webb_Beauty_Last%20Sunshield%20Deploy%20on%20Earth/Webb_Beauty_Last%20Sunshield%20Deploy%20on%20Earth~orig.mp4', a: 16, d: 9, credit: 'NASA' },
    side: { url: 'https://images-assets.nasa.gov/video/1511201_JWST_L-D_Apvd_Final/1511201_JWST_L-D_Apvd_Final~orig.mp4', a: 622.5, d: 14, credit: 'NASA (הדמיה)' },
    gold: { url: 'https://images-assets.nasa.gov/video/1511201_JWST_L-D_Apvd_Final/1511201_JWST_L-D_Apvd_Final~orig.mp4', a: 663, d: 7, credit: 'NASA (הדמיה)' }
  },
  music: [[0, 'drive'], ['o2-0.4', 'float'], ['o3-0.4', 'title'], ['a1-0.4', 'dark'], ['b1-0.4', 'tense'], ['b2-0.4', 'walk'], ['c1-0.4', 'tense'], ['c2-0.4', 'float'], ['n1-0.4', 'walk'], ['d1-0.4', 'walk'], ['e1-0.4', 'dark'], ['e2-0.4', 'walk'], ['f1-0.4', 'float'], ['f2-0.4', 'wonder'], ['f3-0.4', 'title'], ['t1-0.4', 'end']],
  fx: [['rumble', 0.2, 'o1.moon-1.4'], ['tick', 'o1.moon'], ['tick', 'o1.four'], ['whoosh', 'o2.sheets-0.8', 2.4], ['thud', 'o2.tight'], ['thud', 'o2.hot'], ['thud', 'o2.cold'], ['thud', 'o3.how+0.2'], ['hiss', 'a1.itself-1.2', 'a1.twenty-0.4'], ['whoosh', 'a1.twenty-0.6', 2.2], ['tick', 'b1.one'], ['hiss', 'b1.degrees-1.4', 'b1.heater+0.4'], ['tick', 'b1.shines'], ['thud', 'b1.heater'],
    ['tick', 'b2.second'], ['tick', 'b2.three-1.2'], ['tick', 'b2.five-0.6'], ['tick', 'b2.five'], ['whoosh', 'c1.flat-0.6', 1.8], ['thud', 'c1.flat+0.4'], ['tick', 'c1.climbs'], ['whoosh', 'c2.gap-0.4', 2], ['tick', 'c2.edge'], ['whoosh', 'c2.space-0.6', 2],
    ['tick', 'n1.first'], ['tick', 'n1.sixth'], ['tick', 'n1.third'], ['tick', 'n1.fourth'], ['tick', 'n1.fifth'], ['thud', 'n1.gaps'], ['tick', 'd1.far'], ['thud', 'd1.fifty'], ['tick', 'd1.two'], ['hiss', 'd2.boils-0.2', 'd2.liquid-0.4'], ['tick', 'd2.liquid'], ['tick', 'd2.watt'],
    ['thud', 'e1.here-0.2'], ['room', 'e1.air-1', 'e1.hurricane-1'], ['rumble', 'e1.hurricane-0.8', 'e1.mattresses-0.6'], ['tick', 'e1.stopped'], ['tick', 'e2.connected'], ['thud', 'e2.shows'], ['whoosh', 'f1.out-0.6', 2.2], ['tick', 'f1.cooler'], ['whoosh', 'f2.picture-0.6', 2.6], ['thud', 'f3.when'], ['tick', 't1.one'], ['tick', 't2.two'], ['tick', 't3.three']],
  rows: [
    ['o1', 'Christmas Day, twenty twenty-one. A telescope |leaves| leaves the Earth, folded inside its launcher like an umbrella. It is going far beyond the |moon| Moon, |four| four times farther. Nobody will ever come there to |fix| fix it.',
      'חג המולד, 2021. טלסקופ עוזב את כדור הארץ, מקופל בתוך המשגר כמו מטרייה. הוא טס הרבה מעבר לירח, פי ארבעה רחוק יותר. אף אחד לא יגיע לשם כדי לתקן אותו.', 1.6],
    ['o2', 'On the way it opens, piece by piece. Ten days later, five |sheets| sheets, thinner than paper, are pulled |tight| tight. From that day, one side of the shield stands in the Sun, at a hundred and ten |hot| degrees. And the other side falls to minus two hundred and thirty-|cold| seven.',
      'בדרך הוא נפתח, חלק אחרי חלק. עשרה ימים אחר כך נמתחות חמש יריעות, דקות יותר מנייר. מאותו יום צד אחד של המגן עומד בשמש, ב-110 מעלות. והצד השני יורד למינוס 237.', 1.6],
    ['o3', 'So |how| how do you freeze next to the Sun, without a refrigerator?',
      'אז איך קופאים ליד השמש, בלי מקרר?', 2.6],
    ['a1', 'First, why so cold. This telescope looks for light that our eyes cannot see: the faint |heat| heat of the first galaxies. But a warm telescope shines too. It sees mostly |itself| itself, like a lamp in front of your eyes. So it must be colder than minus two hundred and |twenty| twenty. With the Sun right behind its |back| back.',
      'קודם כול, למה כל כך קר. הטלסקופ הזה מחפש אור שהעין לא רואה: החום החלש של הגלקסיות הראשונות. אבל גם טלסקופ חם זורח. הוא רואה בעיקר את עצמו, כמו פנס מול העיניים. לכן הוא חייב להיות קר ממינוס 220 מעלות. כשהשמש ממש מאחורי הגב שלו.', 2.0],
    ['b1', 'The simple idea is |one| one sheet. Hold it up to the Sun, and sit in its |shade| shade. But the sheet itself has no shade. It stands in the Sun and warms up, to eighty-three |degrees| degrees. And whatever is warm |shines| shines heat, to both sides. Also to the side of the |mirror| telescope. Our shade became a |heater| heater.',
      'הרעיון הפשוט הוא יריעה אחת. מרימים אותה מול השמש, ויושבים בצל שלה. אבל ליריעה עצמה אין צל. היא עומדת בשמש ומתחממת, עד 83 מעלות. ומה שחם שולח חום, לשני הצדדים. גם לצד של הטלסקופ. הצל שלנו הפך לתנור.', 2.0],
    ['b2', 'So we add a |second| second sheet. It does not see the Sun at all. It sees only the |first| first sheet, and gets only what that one shines. Then a third: minus a hundred and twenty-|three| nine. And with |five| five, minus two hundred and fourteen.',
      'אז מוסיפים יריעה שנייה. היא לא רואה את השמש בכלל. היא רואה רק את היריעה הראשונה, ומקבלת רק מה שזאת שולחת. ואז שלישית: מינוס 129. ועם חמש, מינוס 214.', 2.0],
    ['c1', 'But the sheets are not the |secret| secret. Take the same five, and press them |flat| together. They stop at minus |thirteen| thirteen. The heat simply |climbs| climbs, from sheet to sheet.',
      'אבל הסוד הוא לא היריעות. קחו את אותן חמש, והצמידו אותן זו לזו. הן נעצרות במינוס 13. החום פשוט מטפס, מיריעה ליריעה.', 1.6],
    ['c2', 'The secret is the |gap| gap. The sheets of Webb open outward, like a |book| book. So the heat jumps between them, and every |jump| jump takes it closer to the |edge| edge. Until it leaves, into black |space| space.',
      'הסוד הוא הרווח. היריעות של ווב נפתחות החוצה, כמו ספר. לכן החום קופץ ביניהן, וכל קפיצה מקרבת אותו לקצה. עד שהוא יוצא, אל החלל השחור.', 2.2],
    ['n1', 'Let us count. The |first| first sheet takes the full heat of the Sun. The second passes on only a |sixth| sixth of it. The third, a sixth of a |third| sixth: one part in thirty-six. The |fourth| fourth, one in two hundred. The |fifth| fifth, one in thirteen hundred. And that is the whole refrigerator. Four empty |gaps| gaps.',
      'בואו נספור. היריעה הראשונה סופגת את מלוא החום של השמש. השנייה מעבירה הלאה רק שישית ממנו. השלישית, שישית של שישית: אחד חלקי 36. הרביעית, אחד חלקי 200. החמישית, אחד חלקי 1,300. וזה כל המקרר. ארבעה רווחים ריקים.', 2.2],
    ['d1', 'This is how to keep heat |away| away. But sometimes we have to |carry| carry it, from a hot part to a radiator, a metre |far| away. To move fifty watts, a bar of aluminium needs a difference of seven hundred and |fifty| fifty degrees. A |pipe| heat pipe needs |two| two.',
      'כך מרחיקים חום. אבל לפעמים צריך להעביר אותו, מחלק חם אל מקרן, למרחק של מטר. כדי להעביר 50 ואט, מוט אלומיניום צריך הפרש של 750 מעלות. צינור חום צריך 2.', 1.6],
    ['d2', 'Inside it there is a little ammonia. At the hot end it |boils| boils, and the vapour takes the heat along. At the cold end it turns back to |liquid| liquid, and lets the heat go. And the liquid returns by |itself| itself, through thin grooves, like coffee climbing into a cube of |sugar| sugar. No pump. Not one |watt| watt.',
      'בפנים יש מעט אמוניה. בקצה החם היא רותחת, והאדים לוקחים איתם את החום. בקצה הקר היא חוזרת להיות נוזל, ומשחררת אותו. והנוזל חוזר לבד, בחריצים דקים, כמו קפה שמטפס בקוביית סוכר. בלי משאבה. בלי ואט אחד.', 2.0],
    ['e1', 'Nobody can come to fix it out there. So everything is tried |here| here first. In the summer of twenty seventeen, the mirror of Webb stood in a room without |air| air, in Houston, at minus two hundred and thirty-|three| three. Then a |hurricane| hurricane came, and the city was under |water| water. The team slept on air |mattresses| mattresses. And the test never |stopped| stopped.',
      'אף אחד לא יכול לבוא לתקן שם. לכן מנסים הכול קודם כאן. בקיץ 2017 עמדה המראה של ווב בחדר בלי אוויר, ביוסטון, במינוס 233 מעלות. ואז הגיעה סופת הוריקן, והעיר הוצפה. הצוות ישן על מזרנים מתנפחים. והניסוי לא נעצר.', 2.0],
    ['e2', 'Our satellite goes into such a room |too| too. Hot days and cold days, again and again. Because a heater that nobody |connected| connected looks perfect on the hot day. Only the cold day |shows| shows it.',
      'גם הלוויין שלנו נכנס לחדר כזה. ימים חמים וימים קרים, שוב ושוב. כי מחמם שאף אחד לא חיבר נראה מצוין ביום החם. רק היום הקר מגלה אותו.', 2.0],
    ['f1', 'And now, back to |webb| Webb. The heat of the Sun climbs toward it, and in every gap it finds an open way |out| out. Almost nothing is |left| left. Only one instrument needs even more cold, and it has a real |cooler| refrigerator.',
      'ועכשיו, בחזרה לווב. החום של השמש מטפס לכיוונו, ובכל רווח מוצא דרך פתוחה החוצה. כמעט לא נשאר ממנו כלום. רק מכשיר אחד צריך קור גדול עוד יותר, ויש לו מקרר אמיתי.', 1.6],
    ['f2', 'Half a year after launch, the first |picture| picture came home. Thousands of |galaxies| galaxies. A warm telescope would have seen only its own |glow| glow.',
      'חצי שנה אחרי השיגור הגיעה התמונה הראשונה. אלפי גלקסיות. טלסקופ חם היה רואה רק את הזוהר של עצמו.', 1.8],
    ['f3', 'You freeze next to the Sun, |when| when the heat has an open way out, before it reaches |you| you.',
      'קופאים ליד השמש כשלחום יש דרך פתוחה החוצה, לפני שהוא מגיע אליכם.', 2.4],
    ['t1', 'Three things to take with you. |one| Sheets with an open gap send the heat sideways, to space.',
      'שלושה דברים לקחת. יריעות עם רווח פתוח שולחות את החום הצידה, לחלל.', 0.8],
    ['t2', '|two| A heat pipe carries it with almost no difference. It boils here, condenses there, and comes back.',
      'צינור חום מעביר אותו כמעט בלי הפרש. הנוזל רותח כאן, מתעבה שם, וחוזר.', 0.8],
    ['t3', '|three| And the model is a good guess. The room without air tells the |truth| truth.',
      'והמודל הוא ניחוש טוב. החדר בלי האוויר מגלה את האמת.', 1.2],
    ['t4', 'Now give the pipe more heat, and a longer way, and find where it |stops| stops working.',
      'עכשיו תנו לצינור יותר חום ודרך ארוכה יותר, ומצאו מתי הוא מפסיק לעבוד.', 0]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, H = window.Heat, X = F.x, HOT = '#ff8a4c', OPEN = [83, -46, -129, -181, -214], FLAT = [83, 66, 46, 21, -13];

    /* the telescope in deep space, the Sun under it. m: what P.webb takes; x.sun: arrows of sunlight, x.up: heat that the sheet sends to both sides, x.out: heat that leaves through the gaps, each 0 to 1 */
    function webb(m, cam, x) {
      F.sat({ sat: null, items: P.webb(m), cam: Object.assign({ fov: 30, at: [0, 0, -0.75], shift: [-0.17, -0.02] }, cam), sun: S.unit([0.15, 0.25, 1]), shine: 0.2, amb: 0.3, stars: 1, shadow: 0, over: function (c, q) {
        var i, k, s; c.save();
        if (x.sun > 0) { c.globalAlpha = x.sun; for (i = -2; i <= 2; i++) S.arrow(c, q, [i * 0.95, 0, 2.5], [i * 0.95, 0, 0.9], C.sun, 3.4); }
        if (x.up > 0) { c.globalAlpha = x.up; for (i = -2; i <= 2; i++) if (i) { H.ray3(c, q, [i * 0.8, 0, -0.12], [i * 0.5, 0, -0.12 - 1.15 * x.up], HOT, 3, F.t * 1.5 + i * 0.3, { amp: 4.5, len: 15 }); H.ray3(c, q, [i * 0.62, 0, 0.12], [i * 0.72, 0, 0.12 + 1.05 * x.up], HOT, 3, F.t * 1.5 + i * 0.3, { amp: 4.5, len: 15 }); } }
        if (x.out > 0) { c.globalAlpha = x.out; for (k = 0; k < 4; k++) for (s = -1; s <= 1; s += 2) { var z = -0.2 - 0.27 - 0.19 * k; H.ray3(c, q, [s * 2.72, 0, z + 0.1], [s * (2.72 + 0.95 * x.out), 0, z + 0.1 - 0.13 * k * x.out], HOT, 4 - 0.75 * k, F.t * 1.5 + k * 0.27, { amp: 5 - k, len: 15 }); } }
        c.restore();
      } });
    }

    /* the five sheets from the side. g: 0 pressed together, 1 open like a book; T: their temperatures; o.climb, o.out: heat going up through them, heat leaving through the gaps */
    var CX = 690, HL = 560, WAY = {};
    function lift(g, k, x) { var r = Math.min(1.25, Math.abs(x - CX) / HL); return 706 - 50 * r * r - k * (25 + g * (6 + 72 * Math.pow(r, 1.4))); }
    /* one ray between two sheets: it goes straight, and turns back from a sheet as light does from a mirror */
    function way(k, s) {
      var id = k + ':' + s; if (WAY[id]) return WAY[id]; var p = [CX + s * 60, lift(1, k, CX + s * 60) - 8], a = 64 * Math.PI / 180, v = [s * Math.cos(a), -Math.sin(a)], out = [p.slice()], n, w;
      for (n = 0; n < 2400; n++) { p = [p[0] + v[0], p[1] + v[1]]; if (Math.abs(p[0] - CX) > HL) { for (w = 0; w < 150; w++) p = [p[0] + v[0], p[1] + v[1]]; break; } var hi = v[1] < 0 ? k + 1 : k, e = v[1] < 0 ? 8 : -8, y = lift(1, hi, p[0]) + e; if (v[1] < 0 ? p[1] <= y : p[1] >= y) { var d = (lift(1, hi, p[0] + 2) - lift(1, hi, p[0] - 2)) / 4, l = Math.hypot(1, d), N = [-d / l, 1 / l], q = v[0] * N[0] + v[1] * N[1]; v = [v[0] - 2 * q * N[0], v[1] - 2 * q * N[1]]; out.push([p[0], y]); p = [p[0], y]; } }
      out.push(p.slice()); return (WAY[id] = out);
    }
    function trail(pts, u, w, al) {
      var L = [0], i, all; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); all = L[L.length - 1]; function pt(d) { for (i = 1; i < pts.length - 1 && L[i] < d; i++); var f = (d - L[i - 1]) / (L[i] - L[i - 1]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; }
      var end = all * u, tip = pt(end), n; X.save(); X.globalAlpha *= al; X.strokeStyle = HOT; X.lineWidth = w; X.lineJoin = 'round'; X.lineCap = 'round'; X.shadowColor = HOT; X.shadowBlur = 18; X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (n = 1; n < pts.length && L[n] < end; n++) X.lineTo(pts[n][0], pts[n][1]); X.lineTo(tip[0], tip[1]); X.stroke(); X.shadowBlur = 0;
      if (u >= 1) { var b = pts[pts.length - 2], d = [tip[0] - b[0], tip[1] - b[1]], l = Math.hypot(d[0], d[1]), h = 6 + 3.4 * w; d = [d[0] / l, d[1] / l]; X.beginPath(); X.moveTo(tip[0] - d[0] * h - d[1] * h * 0.62, tip[1] - d[1] * h + d[0] * h * 0.62); X.lineTo(tip[0] + d[0] * 4, tip[1] + d[1] * 4); X.lineTo(tip[0] - d[0] * h + d[1] * h * 0.62, tip[1] - d[1] * h - d[0] * h * 0.62); X.stroke(); for (n = 0; n < 3; n++) { var z = pt(all * ((F.t * 0.16 + n / 3) % 1)); F.dot(z[0], z[1], w * 1.25, '#fff1e4', { glow: 16 }); } } X.restore();
    }
    function stack(g, T, o) {
      var i, k, x, gr; F.space(); gr = X.createRadialGradient(CX, 1130, 60, CX, 1130, 560); gr.addColorStop(0, 'rgba(255,214,120,.95)'); gr.addColorStop(0.45, 'rgba(255,190,90,.32)'); gr.addColorStop(1, 'rgba(255,190,90,0)'); X.fillStyle = gr; X.fillRect(0, 520, 1920, 560);
      for (i = -2; i <= 2; i++) F.arrow([CX + i * 200, 868], [CX + i * 200, 742 - 12 * i * i], C.sun, 7, { al: 0.9 });
      /* the telescope from the side: a mirror, the small mirror in front of it and what holds them */
      var ty = lift(g, 4, CX) - 206; X.save(); X.lineCap = 'round'; X.strokeStyle = 'rgba(210,220,235,.75)'; X.lineWidth = 6; X.beginPath(); X.moveTo(CX - 6, lift(g, 4, CX) - 6); X.lineTo(CX - 6, ty + 110); X.stroke(); X.lineWidth = 4; X.beginPath(); X.moveTo(CX - 2, ty - 100); X.lineTo(CX + 208, ty); X.lineTo(CX - 2, ty + 100); X.stroke(); X.fillStyle = '#39414e'; X.beginPath(); X.rect(CX - 62, ty - 76, 44, 152); X.fill();
      X.strokeStyle = '#f6bd45'; X.lineWidth = 17; X.shadowColor = o.warm > 0 ? HOT : '#f6bd45'; X.shadowBlur = 14 + 60 * (o.warm || 0); X.beginPath(); X.moveTo(CX + 4, ty - 112); X.quadraticCurveTo(CX - 26, ty, CX + 4, ty + 112); X.stroke(); X.lineWidth = 11; X.beginPath(); X.moveTo(CX + 208, ty - 17); X.lineTo(CX + 208, ty + 17); X.stroke(); X.restore();
      /* heat that climbs from sheet to sheet, and on to the telescope */
      if (o.climb > 0) for (i = -2; i <= 2; i++) if (i) { x = CX + i * 172; var y0 = lift(g, 4, x) - 12; H.ray(X, x, y0, x - i * 34, y0 - 170 * o.climb, HOT, 7, F.t * 1.5 + i * 0.3, { amp: 9, len: 34 }); }
      for (k = 0; k < 5; k++) { X.save(); X.strokeStyle = H.css(T[k], 1); X.lineWidth = 13; X.lineCap = 'round'; X.shadowColor = H.css(T[k], 0.9); X.shadowBlur = 16; X.beginPath(); for (i = 0; i <= 60; i++) { x = CX - HL + 2 * HL * i / 60; X.lineTo(x, lift(g, k, x)); } X.stroke(); X.restore(); }
      if (o.climb > 0) for (i = 0; i < 16; i++) { var u = (F.t * 0.42 + i / 16) % 1, j = (i * 7) % 16; x = CX - 470 + 940 * (j + 0.5) / 16; F.dot(x, lift(g, 0, x) + (lift(g, 4, x) - lift(g, 0, x)) * u, 6, '#fff1e4', { al: o.climb * Math.min(1, 5 * u, 5 * (1 - u)), glow: 14 }); }
      if (o.out > 0) for (k = 0; k < 4; k++) [1, -1].forEach(function (s) { trail(way(k, s), F.clamp(o.out * 1.6 - 0.2 * k), 8 - 1.6 * k, 1 - 0.14 * k); });
    }

    /* how far: the Earth on the right, the Moon, and the telescope four times farther */
    function far(u, v) {
      F.space(); var E = 1610, M = 1330, W = E - 4 * (E - M), y = 560, i, g, x = E + (M - E) * u + (W - M) * v; X.save(); X.lineWidth = 5; X.lineCap = 'round'; X.strokeStyle = 'rgba(255,255,255,.5)'; X.setLineDash([2, 17]); X.beginPath(); X.moveTo(E - 70, y); X.lineTo(Math.min(E - 70, x), y); X.stroke(); X.setLineDash([]);
      g = X.createRadialGradient(E - 18, y - 20, 6, E, y, 62); g.addColorStop(0, '#bfe4ff'); g.addColorStop(0.45, '#3f8be0'); g.addColorStop(1, '#12345f'); X.fillStyle = g; X.shadowColor = '#5aa9ff'; X.shadowBlur = 40; X.beginPath(); X.arc(E, y, 60, 0, 7); X.fill(); X.shadowBlur = 0;
      X.globalAlpha = u; g = X.createRadialGradient(M - 5, y - 6, 2, M, y, 19); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8c94a2'); X.fillStyle = g; X.beginPath(); X.arc(M, y, 17, 0, 7); X.fill(); X.globalAlpha = 1; X.restore();
      F.text('כדור הארץ', E, y + 140, { s: 50, w: 600, a: 'center' }); F.text('הירח', M, y + 140, { s: 50, w: 600, a: 'center', al: u }); var k = F.clamp(v * 3 - 2);
      if (k > 0) { X.save(); X.globalAlpha *= k; X.fillStyle = '#f6bd45'; X.shadowColor = '#f6bd45'; X.shadowBlur = 34; for (i = 0; i < 7; i++) { var a = i * Math.PI / 3, r = i < 6 ? 31 : 0, hx = W + r * Math.cos(a + Math.PI / 6), hy = y + r * Math.sin(a + Math.PI / 6), j; X.beginPath(); for (j = 0; j < 6; j++) X.lineTo(hx + 16.4 * Math.cos(j * Math.PI / 3), hy + 16.4 * Math.sin(j * Math.PI / 3)); X.closePath(); X.fill(); } X.restore(); F.text('ווב', W, y + 140, { s: 62, w: 800, a: 'center', c: C.sun, al: k }); }
      for (i = 1; i <= 4; i++) { var q = E - i * (E - M), al = F.clamp((x - q) < 6 ? 1 : 0); if (i > 1 && i < 4 && al) { X.save(); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 5; X.beginPath(); X.moveTo(q, y - 20); X.lineTo(q, y + 20); X.stroke(); X.restore(); } }
    }

    /* a hot part on the left, a radiator on the right, and a metre between them; each 0 to 1 */
    function apart(hot, cold, m) {
      var y = 560, i, g; F.space(); X.save(); X.shadowColor = HOT; X.shadowBlur = 70 * hot * (0.85 + 0.15 * Math.sin(F.t * 4)); g = X.createLinearGradient(300, y - 130, 560, y + 130); g.addColorStop(0, '#ffb27a'); g.addColorStop(1, '#e0552e'); X.globalAlpha = 0.25 + 0.75 * hot; X.fillStyle = g; X.beginPath(); X.roundRect(300, y - 130, 260, 260, 26); X.fill(); X.shadowBlur = 0; X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 4; for (i = 0; i < 5; i++) { X.beginPath(); X.moveTo(336, y - 84 + 42 * i); X.lineTo(524, y - 84 + 42 * i); X.stroke(); } X.restore();
      X.save(); X.globalAlpha = cold; X.shadowColor = '#9fd4ff'; X.shadowBlur = 40; g = X.createLinearGradient(1380, 0, 1430, 0); g.addColorStop(0, '#cfe8ff'); g.addColorStop(1, '#6fb2ee'); X.fillStyle = g; X.beginPath(); X.roundRect(1380, y - 200, 46, 400, 12); X.fill(); X.restore(); if (cold > 0) for (i = -2; i <= 2; i++) { X.save(); X.globalAlpha *= cold; H.ray(X, 1446, y + i * 74, 1446 + 200 * cold, y + i * 92, HOT, 6, F.t * 1.5 + i * 0.3, { amp: 9, len: 34 }); X.restore(); }
      F.text('חלק חם', 430, y + 222, { s: 56, w: 600, a: 'center', al: hot }); F.text('מקרן', 1403, y + 282, { s: 56, w: 600, a: 'center', al: cold });
      if (m > 0) { X.save(); X.strokeStyle = C.sun; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); X.moveTo(590, y - 24); X.lineTo(590, y + 24); X.moveTo(590, y); X.lineTo(590 + 760 * m, y); X.moveTo(590 + 760 * m, y - 24); X.lineTo(590 + 760 * m, y + 24); X.stroke(); X.restore(); F.text('מטר', 970, y - 40, { s: 92, w: 800, a: 'center', c: C.sun, al: F.clamp(m * 2 - 1) }); }
    }

    /* a cube of sugar in a saucer of coffee. u: how high the coffee has climbed */
    function sugar(u) {
      var x = 620, y = 470, w = 210, d = 105, h = 250, B = [[x - w, y - d], [x, y - 2 * d], [x + w, y - d], [x, y]], top = 0; F.space(); X.save(); var g = X.createRadialGradient(x, y + h - 30, 60, x, y + h - 30, 520); g.addColorStop(0, 'rgba(120,72,38,.95)'); g.addColorStop(0.82, 'rgba(66,38,20,.95)'); g.addColorStop(0.86, 'rgba(236,232,224,.96)'); g.addColorStop(1, 'rgba(180,176,170,.9)'); X.save(); X.translate(x, y + h - 30); X.scale(1, 0.36); X.translate(-x, -(y + h - 30)); X.fillStyle = g; X.beginPath(); X.arc(x, y + h - 30, 500, 0, 7); X.fill(); X.restore();
      function face(p, q, c1, c2, seed) { var i; X.save(); X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(q[0], q[1]); X.lineTo(q[0], q[1] + h); X.lineTo(p[0], p[1] + h); X.closePath(); X.clip(); X.fillStyle = c1; X.fillRect(p[0] - 5, y - 2 * d, q[0] - p[0] + 10, h + 2 * d + 10);
        X.fillStyle = c2; X.beginPath(); X.moveTo(p[0] - 5, p[1] + h + 9); for (i = 0; i <= 24; i++) { var f = i / 24, bx = p[0] + (q[0] - p[0]) * f, by = p[1] + (q[1] - p[1]) * f; X.lineTo(bx, by + h * (1 - u) + 9 * Math.sin(f * 9 + seed) + 5 * Math.sin(f * 23 + seed * 2)); } X.lineTo(q[0] + 5, q[1] + h + 9); X.closePath(); X.fill();
        for (i = 0; i < 260; i++) { var r = Math.sin(i * 12.9898 + seed) * 43758.5453, r2 = Math.sin(i * 78.233 + seed) * 24634.6345; r -= Math.floor(r); r2 -= Math.floor(r2); X.fillStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(60,40,25,.12)'; X.fillRect(p[0] + (q[0] - p[0]) * r, p[1] + (q[1] - p[1]) * r + h * r2, 5, 5); } X.restore(); }
      face(B[0], B[3], '#dcd8d1', '#6d4122', 1); face(B[3], B[2], '#f4f1ec', '#87522c', 4); X.fillStyle = '#ffffff'; X.beginPath(); B.forEach(function (p, i) { X[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); X.closePath(); X.fill(); X.restore();
      for (var i = 0; i < 4; i++) { var ax = x - 130 + 87 * i, a = 0.9 * F.clamp(u * 3); if (a > 0) F.arrow([ax, y + h - 26 - (i === 0 || i === 3 ? 40 : 0)], [ax, y + h - 60 - 118 * u - (i === 0 || i === 3 ? 40 : 0)], '#ffffff', 5, { al: a * 0.8 }); }
    }

    return [
      /* ---- the event ---- */
      { a: 0, fi: 1, draw: function () { F.photo('film/webb-launch.jpg', { z: [1.02, 1.16], y: 0.34, flat: true, b: 'o1.leaves-0.6' }); F.shade('r', 0.45); F.say(0.9, 'o1.leaves-0.6', ['25 בדצמבר 2021'], { y: 470, s: 96, cs: [C.sun] }); } },
      { a: 'o1.leaves-0.6', fi: 0.8, draw: function () { F.photo('film/webb-lake.jpg', { z: [1.12, 1.02], y: 0.3, flat: true, b: 'o1.moon-1.6' }); F.shade('r', 0.5); F.say('o1.leaves', 'o1.moon-1.6', ['טלסקופ', 'מקופל כמו מטרייה'], { y: 440, s: 88, cs: [C.sun] }); } },
      { a: 'o1.moon-1.6', fi: 0.9, draw: function () { far(F.go('o1.moon-1', 'o1.moon'), F.go('o1.four-0.2', 'o1.four+1.5')); F.text('פי 4 מהמרחק לירח', 960, 250, { s: 104, w: 800, a: 'center', al: F.io('o1.four+0.2', 'o2-0.4', 0.5) }); F.text('אף אחד לא יבוא לתקן', 960, 368, { s: 66, w: 600, a: 'center', c: C.dim, al: F.io('o1.fix-1.4', 'o2-0.4', 0.5) }); } },
      { a: 'o2-0.4', fi: 0.9, draw: function () { F.clip('unfold', { speed: 1.05, z: 1.02 }); F.shade('r', 0.45); F.say('o2+0.4', 'o2.sheets-1.6', ['נפתח', 'חלק אחרי חלק'], { y: 440, s: 88 }); F.say('o2.sheets-0.6', 'o2.tight+0.9', ['חמש יריעות', 'דקות מנייר'], { y: 440, s: 96, cs: [C.sun] }); F.text('ניסוי על הקרקע', 130, 130, { s: 38, w: 500, a: 'left', c: C.dim, al: F.io('o2+0.2', 'o2.tight+0.9', 0.5) }); } },
      { a: 'o2.tight+0.8', fi: 0.9, draw: function () { F.clip('side', { speed: 1.02 }); F.shade('r', 0.5); F.text('\u2066110°\u2069', 1790, 690, { s: 190, w: 800, a: 'right', c: C.coral, al: F.io('o2.hot-1', 'o3-0.4', 0.5) }); F.text('הצד של השמש', 1790, 790, { s: 56, w: 600, a: 'right', al: F.io('o2.hot-0.8', 'o3-0.4', 0.5) }); F.text('\u2066\u2212237°\u2069', 1790, 270, { s: 190, w: 800, a: 'right', c: C.ice, al: F.io('o2.cold-1.6', 'o3-0.4', 0.5) }); F.text('הצד של הטלסקופ', 1790, 370, { s: 56, w: 600, a: 'right', al: F.io('o2.cold-1.4', 'o3-0.4', 0.5) }); } },
      { a: 'o3-0.4', fi: 0.9, draw: function () { F.clip('gold', { speed: 1.15, z: 1.2, x: 1, y: 0.3 }); F.shade('r', 0.5); F.title('o3.how-0.3', 'a1-0.4', 'החידה', ['איך קופאים', 'ליד השמש, בלי מקרר?'], { y: 300, s: 96 }); } },
      /* ---- why so cold ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () {
        var warm = F.go('a1.heat+1.2', 'a1.itself-0.2') * (1 - F.go('a1.twenty-2.4', 'a1.twenty+0.4')), T = 20 - 243 * F.go('a1.twenty-2.4', 'a1.twenty+0.4'), g; F.photo('film/webb-deep.jpg', { z: [1.04, 1.2], y: 0.42, flat: true, b: 'a1.back+0.4' });
        if (warm > 0) { g = X.createRadialGradient(760, 520, 60, 760, 520, 1250); g.addColorStop(0, 'rgba(255,206,150,' + 0.99 * warm + ')'); g.addColorStop(0.5, 'rgba(255,140,70,' + 0.96 * warm + ')'); g.addColorStop(1, 'rgba(190,60,30,' + 0.93 * warm + ')'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); } F.shade('r', 0.55);
        F.say('a1.heat-1.6', 'a1.heat+2.4', ['החום החלש של', 'הגלקסיות הראשונות'], { y: 240, s: 76, cs: [null, C.sun] }); F.say('a1.itself-1.4', 'a1.twenty-3', ['טלסקופ חם', 'רואה את עצמו'], { y: 240, s: 88 }); F.say('a1.twenty-1.8', 'a1.back-0.5', ['קר ממינוס 220°'], { y: 240, s: 88, cs: [C.ice] }); P.thermo(F, 1450, 420, 320, T, { lo: -240, hi: 60, al: F.io('a1.heat+1', 'a1.back-0.5', 0.6), s: 76 });
      } },
      { a: 'a1.back-0.8', fi: 0.8, draw: function () { webb({}, { yaw: -48 + 8 * F.lin('a1.back-0.8', 'b1'), pitch: 14, dist: 12.4 }, { sun: F.go('a1.back-0.6', 'a1.back+0.2') }); F.shade('r', 0.4); F.say('a1.back-0.4', 'b1-0.4', ['והשמש', 'ממש מאחוריו'], { y: 430, s: 96, cs: [C.sun] }); } },
      /* ---- the simple idea: one sheet ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        var u = F.lin('b1-0.4', 'b2'), T = -90 + 173 * F.go('b1.shade+1.4', 'b1.degrees-0.2'), r = F.go('b1.shines-0.7', 'b1.mirror'); webb({ n: 1, col: [H.col(T)], glow: 0.15 + 0.4 * F.go('b1.shade+1.4', 'b1.degrees'), lit: 0.16 + 0.5 * F.go('b1.mirror-0.6', 'b1.heater') }, { yaw: -62 + 12 * u, pitch: 9, dist: 11.4, at: [0, 0, -0.45] }, { sun: F.go('b1.one', 'b1.one+1'), up: r }); F.shade('r', 0.4);
        F.say('b1.one-0.3', 'b1.shade+0.6', ['יריעה אחת', 'ויושבים בצל'], { y: 230, s: 88, cs: [C.sun] }); F.say('b1.shade+1', 'b1.shines-0.8', ['אבל היריעה', 'עומדת בשמש'], { y: 230, s: 88 }); F.say('b1.shines-0.4', 'b1.heater-1.2', ['מה שחם', 'שולח חום'], { y: 230, s: 92, cs: [null, C.coral] }); F.say('b1.heater-0.8', 'b2-0.4', ['הצל שלנו', 'הפך לתנור'], { y: 230, s: 92, cs: [null, C.coral] }); P.thermo(F, 1450, 430, 320, T, { lo: -100, hi: 120, al: F.io('b1.shade+0.8', 'b2-0.4', 0.6), s: 76 });
      } },
      /* ---- one more sheet, and one more ---- */
      { a: 'b2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t6-webb', { st: function (t) { var n = 1; [['b2.second-0.1', 2], ['b2.three-1.7', 3], ['b2.five-0.5', 4], ['b2.five+0.1', 5]].forEach(function (q) { if (t >= F.at(q[0])) n = q[1]; }); return { n: n, open: 1 }; }, a: 'b2-0.4', box: [215, 6, 1490, 838] }); } },
      /* ---- the secret is the gap ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () {
        var g = 1 - F.go('c1.flat-0.5', 'c1.flat+0.7'), T = OPEN.map(function (v, i) { return FLAT[i] + (v - FLAT[i]) * (1 - F.go('c1.flat+0.3', 'c1.thirteen')); }); stack(g, T, { climb: F.go('c1.flat+0.8', 'c1.climbs+0.4'), warm: F.go('c1.flat+0.8', 'c1.climbs+0.4') }); F.say('c1.secret-0.9', 'c1.flat-0.7', ['אותן', 'חמש יריעות'], { y: 220, s: 84, px: 1800 }); F.say('c1.flat-0.4', 'c2-0.4', ['צמודות'], { y: 220, s: 100, px: 1800, cs: [C.coral] }); F.text(H.deg(T[4]), 1800, 350, { s: 104, w: 800, a: 'right', c: C.coral, ltr: 1, al: F.io('c1.flat+0.2', 'c2-0.4', 0.5) });
      } },
      { a: 'c2-0.4', fi: 0.9, draw: function () { var g = F.go('c2.gap-0.4', 'c2.gap+1.2'); stack(g, FLAT.map(function (v, i) { return v + (OPEN[i] - v) * F.go('c2.gap', 'c2.gap+1.8'); }), { climb: 1 - F.go('c2-0.2', 'c2.gap+0.4'), warm: 1 - F.go('c2.gap', 'c2.gap+1.4') }); F.say('c2.gap-0.5', 'c2.book-1', ['הרווח'], { y: 230, s: 130, px: 1800, cs: [C.mint] }); } },
      { a: 'c2.book-1.1', fi: 0.8, draw: function () { F.photo('film/webb-book.jpg', { z: [1.02, 1.12], y: 0.5, flat: true, b: 'c2.jump-0.9' }); F.shade('r', 0.3); F.say('c2.book-0.6', 'c2.jump-0.9', ['נפתחות החוצה', 'כמו ספר'], { y: 720, s: 84, cs: [null, C.sun] }); } },
      { a: 'c2.jump-0.9', fi: 0.8, draw: function () { stack(1, OPEN, { out: F.lin('c2.jump-0.6', 'c2.space+0.2') }); F.say('c2.space-0.8', 'n1-0.4', ['החום יוצא', 'מהצד'], { y: 220, s: 84, px: 1800, cs: [C.mint] }); } },
      /* ---- one number, step by step: a sixth of a sixth of a sixth ---- */
      { a: 'n1-0.4', fi: 0.9, draw: function () {
        F.space(); var V = [1, 1 / 6, 1 / 36, 1 / 216, 1 / 1296], N = ['1', '1/6', '1/36', '1/200', '1/1,300'], A = ['n1.first', 'n1.sixth-0.5', 'n1.third-0.2', 'n1.fourth', 'n1.fifth'], W = ['הראשונה', 'השנייה', 'השלישית', 'הרביעית', 'החמישית'], done = F.io('n1.fifth+2.4', 'd1-0.4', 0.6);
        F.say('n1-0.1', 'n1.first-0.5', ['כמה חום עובר הלאה'], { y: 460, s: 96 });
        V.forEach(function (v, i) { var a = A[i], al = F.io(F.at(a) - 0.4, 'd1-0.4', 0.5), y = 190 + 122 * i, g = F.go(F.at(a) - 0.3, F.at(a) + 0.8); if (al <= 0) return; F.text('היריעה ' + W[i], 1790, y + 22, { s: 56, w: 600, a: 'right', al: al }); F.text(N[i], 1310, y + 28, { s: 80, w: 800, a: 'right', ltr: 1, al: al, c: i ? C.ink : C.sun }); X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(255,255,255,.09)'; X.fillRect(130, y - 26, 840, 58); X.fillStyle = HOT; X.shadowColor = HOT; X.shadowBlur = 22; var w = Math.max(2, 840 * v) * g; X.fillRect(970 - w, y - 26, w, 58); X.restore(); });
        F.text('ארבעה רווחים ריקים. זה כל המקרר', 960, 842, { s: 70, w: 800, a: 'center', c: C.mint, al: done });
      } },
      /* ---- to carry heat ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { webb({ col: OPEN.map(H.col), glow: 0.42 }, { yaw: -70, pitch: 6, dist: 12.2 }, { sun: 1, out: 1 }); F.shade('r', 0.4); F.say('d1.away-0.6', 'd1.carry-0.5', ['כך', 'מרחיקים חום'], { y: 430, s: 96, cs: [null, C.mint] }); } },
      { a: 'd1.carry-0.6', fi: 0.8, draw: function () { apart(F.go('d1.carry-0.2', 'd1.carry+0.7'), F.go('d1.far-2.2', 'd1.far-1.2'), F.go('d1.far-0.6', 'd1.far+0.1')); F.text('ולפעמים צריך להעביר אותו', 960, 200, { s: 84, w: 700, a: 'center', al: F.go('d1.carry-0.3', 'd1.carry+0.3') }); } },
      { a: 'd1.far+0.5', fi: 0.9, draw: function () { F.space(); F.sim('t6-pipe', { st: { q: 50, l: 1 }, a: 'd1.far+0.5', box: [215, 6, 1490, 838] }); } },
      { a: 'd2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t6-pipe', { k: 'big', st: { q: 50, l: 1 }, a: 'd2-0.4', crop: [30, 158, 516, 150], box: [110, 190, 1700, 494] }); var b = F.io('d2.boils-0.3', 'd2.itself-0.8', 0.5), l = F.io('d2.liquid-0.5', 'd2.itself-0.8', 0.5); F.text('רותחת ובולעת חום', 130, 800, { s: 62, w: 700, a: 'left', c: C.coral, al: b }); F.text('נוזל, והחום משתחרר', 1790, 800, { s: 62, w: 700, a: 'right', c: C.ice, al: l }); F.text('והנוזל חוזר לבד', 960, 800, { s: 72, w: 800, a: 'center', c: C.mint, al: F.io('d2.itself-0.4', 'd2.sugar-1.5', 0.5) }); } },
      { a: 'd2.sugar-1.6', fi: 0.9, draw: function () { sugar(0.12 + 0.78 * F.lin('d2.sugar-1.4', 'e1')); F.say('d2.sugar-1', 'd2.watt-1.6', ['כמו קפה', 'בקוביית סוכר'], { y: 420, s: 92, cs: [null, C.sun] }); F.say('d2.watt-1.2', 'e1-0.4', ['בלי משאבה', 'בלי ואט אחד'], { y: 420, s: 92, cs: [null, C.mint] }); } },
      /* ---- the room without air ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () { F.photo('film/webb-chamber.jpg', { z: [1.2, 1.32], x: 0.96, y: 0.58, flat: true, b: 'e1.hurricane-0.4' }); F.shade('r', 0.6); F.say('e1.here-0.8', 'e1.air-3.4', ['מנסים הכול', 'קודם כאן'], { y: 400, s: 80, cs: [null, C.sun] }); F.say('e1.air-1.4', 'e1.three-2.2', ['חדר', 'בלי אוויר'], { y: 400, s: 100 }); F.text('\u2066\u2212233°\u2069', 1790, 520, { s: 150, w: 800, a: 'right', c: C.ice, al: F.io('e1.three-1.7', 'e1.hurricane-0.3', 0.4) }); } },
      { a: 'e1.hurricane-0.4', fi: 0.8, draw: function () { F.photo('film/webb-harvey.jpg', { z: [1.02, 1.14], x: 0.4, flat: true, b: 'e1.mattresses-1' }); F.shade('r', 0.4); F.say('e1.hurricane+0.1', 'e1.mattresses-1', ['אוגוסט 2017', 'סופת הוריקן'], { y: 250, s: 88, cs: [null, C.coral] }); } },
      { a: 'e1.mattresses-1', fi: 0.9, draw: function () { F.photo('film/webb-chamber.jpg', { z: [1.36, 1.28], y: 0.94, x: 0.5, flat: true, b: 'e2-0.4' }); F.shade('r', 0.6); F.say('e1.mattresses-0.6', 'e1.stopped-0.9', ['ישנו על מזרנים', 'ליד הניסוי'], { y: 420, s: 84 }); F.say('e1.stopped-0.6', 'e2-0.4', ['והניסוי', 'לא נעצר'], { y: 420, s: 104, cs: [null, C.mint] }); } },
      { a: 'e2-0.4', fi: 0.9, draw: function () { F.space(); F.sim('t6-test', { st: function (t) { var a = F.at; return t < a('e2.too+0.9') ? { day: 'hot', bug: 'ok', show: 0 } : t < a('e2.too+2.3') ? { day: 'cold', bug: 'ok', show: 0 } : t < a('e2.shows-1.4') ? { day: 'hot', bug: 'heater', show: 0 } : { day: 'cold', bug: 'heater', show: t > a('e2.shows') ? 1 : 0 }; }, a: 'e2-0.4', box: [215, 6, 1490, 838] }); } },
      /* ---- back to Webb ---- */
      { a: 'f1-0.4', fi: 0.9, draw: function () { var u = F.lin('f1-0.4', 'f2'); webb({ col: OPEN.map(H.col), glow: 0.42 }, { yaw: -80 + 22 * u, pitch: 4 + 5 * u, dist: 12.2 }, { sun: 1, out: F.go('f1.out-1', 'f1.out+0.8') }); F.shade('r', 0.4); F.say('f1.out-1.6', 'f1.left-0.8', ['בכל רווח', 'דרך החוצה'], { y: 230, s: 88, cs: [null, C.mint] }); F.say('f1.left-0.4', 'f1.cooler-3.6', ['כמעט לא נשאר', 'חום'], { y: 230, s: 84, cs: [C.ice, C.ice] }); F.say('f1.cooler-3', 'f2-0.4', ['מכשיר אחד: \u2066\u2212266°\u2069', 'ורק לו יש מקרר'], { y: 230, s: 72, cs: [C.ice] }); } },
      { a: 'f2-0.4', fi: 0.9, open: [760, 330, 40], draw: function () { F.photo('film/webb-deep.jpg', { z: [1.5, 1.04], y: 0.42, flat: true, b: 'f3-0.4' }); F.shade('r', 0.4); F.say('f2.picture-0.8', 'f2.galaxies-0.5', ['התמונה הראשונה', 'יולי 2022'], { y: 430, s: 84, cs: [C.sun] }); F.say('f2.galaxies-0.1', 'f3-0.4', ['אלפי גלקסיות'], { y: 470, s: 104 }); } },
      /* ---- the answer ---- */
      { a: 'f3-0.4', fi: 0.9, draw: function () { F.photo('film/webb-carina.jpg', { z: [1.02, 1.12], y: 0.4, flat: true, b: 't1-0.4' }); F.shade('r', 0.6); F.title('f3-0.1', 't1-0.4', 'איך קופאים ליד השמש', ['נותנים לחום', 'דרך החוצה'], { y: 400, s: 124 }); } },
      /* ---- to take ---- */
      { a: 't1-0.3', fi: 0.8, draw: function () { F.photo('film/webb-shield.jpg', { z: [1.02, 1.08], flat: true, dim: 0.74 }); F.take('t4-0.2', [['t1.one', 'רווח פתוח בין היריעות', 'החום יוצא מהצד, אל החלל.'], ['t2.two', 'צינור חום', 'רותח כאן, מתעבה שם, וחוזר לבד.'], ['t3.three', 'חדר בלי אוויר', 'המודל הוא ניחוש טוב. כאן מגלים את האמת.']], { y: 280, step: 200 }); } },
      { a: 't4-0.3', fi: 0.8, open: [560, 420, 60], draw: function () { F.space(); F.sim('t6-pipe', { k: 'z', st: [['t4-0.3', { q: 50, l: 1 }], ['t4+1', { q: 50, l: 1 }], ['t4+2.4', { q: 90, l: 1 }], ['t4+3.8', { q: 90, l: 1.5 }]], a: 't4-0.3', box: [215, 6, 1490, 838] }); } }
    ];
  }
});

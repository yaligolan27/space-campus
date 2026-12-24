/* Chapter 7, topic 1: colours that the eye does not see. Four parts, by the steps of the topic: what comes back from every point, what happens inside a leaf, painting what nobody sees, one number for a field. */
FILM({
  name: 'צבע שהעין לא רואה',
  about: 'שדה ובריכה נראים מהחלל באותו ירוק. איך לוויין מבדיל ביניהם: איזה חלק מהאור חוזר בכל צבע, מה קורה לאור בתוך העלה, איך מציגים צבע שאף אחד לא רואה, ואיך מגיעים למספר אחד לשדה שלם. הדוגמאות: חסה שגדלה בתחנת החלל, והדפסה מקורית של Landsat 1 מ-1972.',
  sources: ['Copernicus Sentinel-2, 28.7.2023 (California)', 'NASA: Water droplet on a leaf, International Space Station, ISS006-E-44985, 2003', 'NASA: Veggie, red romaine lettuce, ISS050-E-013231, 2016', 'NASA: San Francisco Bay, ERTS 1 (Landsat 1), 6.10.1972, ARC-1972-AC78-1116', 'J. W. Rouse et al.: Monitoring vegetation systems in the Great Plains with ERTS, 1973'],
  clips: { coast71: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1424, d: 8, credit: 'NASA' } },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 1 · חלק 1 מתוך 4', 'שישה מספרים לכל נקודה'], ['b1-0.4', 'נושא 1 · חלק 2 מתוך 4', 'מה קורה בתוך העלה'], ['b2-0.4', 'נושא 1 · חלק 2 מתוך 4 · דוגמה', 'חסה בתחנת החלל'], ['b3-0.4', 'נושא 1 · חלק 2 מתוך 4', 'מה קורה בתוך העלה'],
    ['c1-0.4', 'נושא 1 · חלק 3 מתוך 4', 'לצבוע את מה שלא רואים'], ['c3-0.4', 'נושא 1 · חלק 3 מתוך 4 · דוגמה', 'הדפסה של Landsat 1'], ['d1-0.4', 'נושא 1 · חלק 4 מתוך 4', 'מספר אחד לשדה שלם'], ['d4-0.4', 'נושא 1 · חלק 4 מתוך 4 · דוגמה', 'שדה חיטה ביוני'], ['r1-0.4', 'נושא 1 · צבע שהעין לא רואה', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic one: a colour the eye cannot see. This is a |field| field, and this is a |pond| pond. From space, both are the |same| same dark green. The eye cannot tell them apart, but a satellite |can| can. In this film we will see |number| how.',
      'נושא 1: צבע שהעין לא רואה. זה |field| שדה, וזאת |pond| בריכה. מהחלל שניהם נראים |same| באותו ירוק כהה. העין לא מבדילה ביניהם, אבל לוויין |can| כן. בסרטון הזה נראה |number| איך.', 1.0],
    ['s1', 'There are four parts. |one| One: six numbers for every point. |two| Two: what happens inside a leaf. |three| Three: how to paint what nobody can see. |four| Four: one number for a whole field.',
      'יש ארבעה חלקים. |one| הראשון: שישה מספרים לכל נקודה. |two| השני: מה קורה בתוך העלה. |three| השלישי: איך צובעים את מה שלא רואים. |four| הרביעי: מספר אחד לשדה שלם.', 1.2],
    ['a1', 'What does it mean that a leaf is |green| green? Sunlight has all the colours in it. When it hits the leaf, some of it is |swallowed| swallowed, and some comes |back| back. More green comes back than red or blue, and this is what we see. And we can |measure| measure it. The part that comes back is called reflectance.',
      'מה זה אומר, שעלה הוא |green| ירוק? באור השמש יש את כל הצבעים. כשהוא פוגע בעלה, חלק ממנו |swallowed| נבלע, וחלק |back| חוזר. חוזר יותר ירוק מאשר אדום או כחול, וזה מה שאנחנו רואים. ואפשר |measure| למדוד את זה. לחלק שחוזר קוראים אחוז ההחזרה.', 2.4],
    ['a2', 'Our field sends back |six| six percent of the green light, and the pond almost eight. Nearly the same. But the camera of a satellite measures more: narrow |bands| bands of light, one after the other. And right after red, there is a band that our eyes do not |see| see at all: near infrared.',
      'השדה שלנו מחזיר |six| 6% מהאור הירוק, והבריכה כמעט 8%. כמעט אותו דבר. אבל המצלמה של הלוויין מודדת יותר: |bands| פסי צבע צרים, אחד אחרי השני. ומיד אחרי האדום יש פס שהעין לא |see| קולטת בכלל: תת-אדום קרוב.', 1.6],
    ['a3', 'And there, everything changes. The |field| field sends back sixty-four percent. The |pond| pond, only nineteen. Connect the |points| points, and every material has a curve of its own, like a |signature| signature. So two things that look the same in one colour can be very |different| different in another.',
      'ושם הכול משתנה. |field| השדה מחזיר 64%. |pond| הבריכה, רק 19%. מחברים |points| את הנקודות, ולכל חומר יש עקומה משלו, כמו |signature| חתימה. לכן שני דברים שנראים אותו דבר בצבע אחד יכולים להיות |different| שונים מאוד בצבע אחר.', 5.0],
    ['b1', 'Why does a plant do that? Let us go |into| into the leaf, and send in one hundred photons, tiny bits of red light. The green material in the leaf, |chlorophyll| chlorophyll, swallows them, and uses their energy to make |sugar| sugar. Only |five| five come back.',
      'למה צמח עושה את זה? ניכנס |into| לתוך העלה, ונשלח אליו 100 פוטונים, חלקיקים זעירים של אור אדום. החומר הירוק שבעלה, |chlorophyll| הכלורופיל, בולע אותם, ובעזרת האנרגיה שלהם בונה |sugar| סוכר. רק |five| 5 מהם חוזרים.', 1.6],
    ['b2', 'You can see it on the space station. The |lamps| lamps above the lettuce shine mostly in red and blue, the colours that the plant |uses| uses. That is why everything around it looks |pink| pink.',
      'אפשר לראות את זה בתחנת החלל. |lamps| המנורות שמעל החסה מאירות בעיקר באדום ובכחול, הצבעים שהצמח |uses| משתמש בהם. לכן הכול סביבה נראה |pink| ורוד.', 1.4],
    ['b3', 'Now one hundred photons of near |infrared| infrared. They do not have enough energy to make sugar, so the chlorophyll leaves them alone. They |bounce| bounce from cell to cell, and almost |half| half come back. If our eyes could see this colour, a green field would look |white| white.',
      'עכשיו 100 פוטונים של |infrared| תת-אדום קרוב. אין להם מספיק אנרגיה כדי לבנות סוכר, ולכן הכלורופיל לא בולע אותם. הם |bounce| קופצים מתא לתא, וכמעט |half| חצי מהם חוזרים. לו העין הייתה קולטת את הצבע הזה, שדה ירוק היה נראה |white| לבן.', 2.1],
    ['b4', 'And if the leaf |dries| dries out? The chlorophyll breaks down, and the red is not swallowed any more. Now |thirty| thirty photons come back, not five. But in near infrared, almost |nothing| nothing has changed. So it is the |gap| gap between the two that tells us how the plant is doing.',
      'ואם העלה |dries| מתייבש? הכלורופיל מתפרק, והאדום כבר לא נבלע. עכשיו חוזרים |thirty| 30 פוטונים, ולא 5. אבל בתת-אדום הקרוב כמעט |nothing| שום דבר לא השתנה. לכן מה שמגלה לנו מה שלום הצמח הוא |gap| הפער בין השניים.', 4.4],
    ['c1', 'But how do you |show| show a colour that nobody can see? A screen has only three colours: red, green and blue. So somebody has to |decide| decide which band gets which colour. Put every band in its |natural| natural place, and you get what the eye sees: a green field, and a green pond.',
      'אבל איך |show| מציגים צבע שאף אחד לא רואה? למסך יש רק שלושה צבעים: אדום, ירוק וכחול. אז מישהו צריך |decide| להחליט איזה פס ייצבע באיזה צבע. שמים כל פס |natural| במקום הטבעי שלו, ומקבלים את מה שהעין רואה: שדה ירוק, ובריכה ירוקה.', 1.4],
    ['c2', 'Now let us |choose| choose differently. Near infrared will be red on the screen, red will be green, and green will be blue. The field |shines| shines in red, and the pond stays dark. This is called a |false| false colour picture. But nothing in it is fake. Every point was really measured. Only the colours are our choice.',
      'עכשיו |choose| נבחר אחרת. תת-אדום קרוב ייצבע באדום, האדום בירוק, והירוק בכחול. השדה |shines| בוהק באדום, והבריכה נשארת כהה. קוראים לזה תמונה |false| בצבעים מדומים. אבל שום דבר בה לא מזויף. כל נקודה נמדדה באמת. רק הצבעים הם בחירה שלנו.', 1.8],
    ['c3', 'This is how the pictures of Landsat one were |printed| printed, in nineteen seventy-two. The mountains near San Francisco are covered with |forest| forest, so they are bright red. And in the |margin| margin there is the recipe: which bands were used.',
      'כך |printed| הדפיסו את התמונות של Landsat 1, ב-1972. ההרים ליד סן פרנסיסקו מכוסים |forest| יער, ולכן הם באדום בוהק. ובשוליים |margin| כתוב המתכון: באילו פסים השתמשו.', 1.6],
    ['d1', 'A satellite sees millions of fields, so we want one |number| number for each. But there is a |problem| problem. Here are two fields, exactly the same. One is in the sun, and one in the |shadow| shadow of a cloud, so only half the light comes back from it. If we look only at near infrared, it seems |sick| sick.',
      'לוויין רואה מיליוני שדות, ולכן אנחנו רוצים |number| מספר אחד לכל שדה. אבל יש |problem| בעיה. הנה שני שדות זהים לגמרי. אחד עומד בשמש, ואחד |shadow| בצל של ענן, ולכן חוזר ממנו רק חצי מהאור. אם נסתכל רק על התת-אדום הקרוב, הוא ייראה |sick| חולה.', 1.3],
    ['d2', 'So we |divide| divide. We take the gap between the two bands, and divide it by their |sum| sum. The amount of light |cancels| cancels out, and only the plant is left. This is the vegetation |index| index. A healthy field gets more than |high| 0.8. Bare soil, about |low| 0.1.',
      'לכן |divide| מחלקים. לוקחים את הפער בין שני הפסים, ומחלקים אותו |sum| בסכום שלהם. כמות האור |cancels| מצטמצמת, ונשאר רק הצמח. זה |index| מדד הצמחייה. שדה בריא מקבל יותר |high| מ-0.8. אדמה חשופה, בערך |low| 0.1.', 1.6],
    ['d3', 'But this number can also be |wrong| wrong. There are algae in these ponds, and they swallow red, like any plant. So the index marks the |ponds| ponds as fields. We need one more check: is the point also |bright| bright in near infrared? Water is not. And the ponds are |gone| gone.',
      'אבל גם המספר הזה יכול |wrong| לטעות. בבריכות האלה יש אצות, והן בולעות אדום, כמו כל צמח. לכן המדד מסמן |ponds| את הבריכות כאילו הן שדות. צריך עוד בדיקה אחת: האם הנקודה גם |bright| בהירה בתת-אדום הקרוב? מים לא. והבריכות |gone| נעלמו.', 1.5],
    ['d4', 'Now look at one field of wheat. On the first of |june| June, its index is 0.8. Ten days |later| later, 0.6. A disease? Thirst? Or was it simply |harvested| harvested? The satellite does not know. But out of a thousand fields, it tells us which one to |visit| visit first.',
      'עכשיו נסתכל על שדה חיטה אחד. |june| ב-1 ביוני המדד שלו הוא 0.8. עשרה ימים |later| אחר כך, 0.6. מחלה? צמא? או שפשוט |harvested| קצרו אותו? הלוויין לא יודע. אבל מתוך אלף שדות, הוא אומר לנו לאיזה מהם |visit| לנסוע קודם.', 4.2],
    ['r1', 'Let us go over it once more. |one| One: every material sends back light in its own way, also in colours that we do not see. |two| Two: a healthy plant swallows red, and sends back near infrared. |three| Three: false colours show us the difference. |four| Four: one number tells us where to look first.',
      'נסכם. |one| הראשון: כל חומר מחזיר אור בדרך משלו, גם בצבעים שאנחנו לא רואים. |two| השני: צמח בריא בולע אדום, ומחזיר תת-אדום קרוב. |three| השלישי: צבעים מדומים מראים לנו את ההבדל. |four| הרביעי: מספר אחד אומר לנו איפה להסתכל קודם.', 1.2],
    ['r2', 'And now it is your |turn| turn. In the first |sim| demonstration, you move two points over the fields and the ponds, and see what comes back in every colour. But first, |guess| guess: what will the curve of a |town| town look like? Will it jump, like a plant? Stay low, like water? Or |climb| climb slowly?',
      'ועכשיו |turn| תורכם. בהדגמה |sim| הראשונה אתם מזיזים שתי נקודות מעל השדות והבריכות, ורואים מה חוזר בכל צבע. אבל קודם |guess| נחשו: איך תיראה העקומה |town| של שכונת מגורים? היא תקפוץ, כמו של צמח? תישאר נמוכה, כמו של מים? או |climb| תטפס לאט?', 2.6]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, E = window.Eye, GREY = '#b9c9e2', RED = '#ff6f66', GREEN = '#5fd584', BLUE = '#6ea0ff', NIR = '#c39bff', FIELD = C.mint, POND = C.ice, made = {};
    var AT = { field: [345, 183], pond: [440, 170], soil: [400, 225], town: [100, 200] };      /* places in the picture of the farms, in its pixels: the same as in the first demonstration */
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }

    /* ---- the farms, 5.6 by 3.5 km, as Sentinel-2 measured them: one picture for each way of painting the same numbers ---- */
    var HI = { red: 0.28, green: 0.28, blue: 0.28, nir: 0.7 };
    function grey(k) { return function (o, i, q) { q[0] = q[1] = q[2] = E.tone(o[k][i], HI[k], k === 'nir' ? 0.85 : 0.6); }; }
    function mix(a, b, c) { return function (o, i, q) { [a, b, c].forEach(function (k, j) { q[j] = k ? E.tone(o[k][i], HI[k]) : 0; }); }; }
    var LOOK = { eye: mix('red', 'green', 'blue'), fake: mix('nir', 'red', 'green'), red: grey('red'), green: grey('green'), blue: grey('blue'), nir: grey('nir'),
      r0: mix('red'), g0: mix(0, 'green'), b0: mix(0, 0, 'blue'), r1: mix('nir'), g1: mix(0, 'red'), b1: mix(0, 0, 'green') };
    function pic(k) { if (made[k]) return made[k]; var o = E.farm(); if (!o) return null; return made[k] = E.fill(E.sheet(o.w, o.h), function (i, q) { LOOK[k](o, i, q); }).c; }
    /* what the index marks: 'field' where the point is also bright in near infrared, 'pond' where it is not */
    function mask(k) {
      if (made['m' + k]) return made['m' + k]; var o = E.farm(), c, g, im, i, v; if (!o) return null; c = document.createElement('canvas'); c.width = o.w; c.height = o.h; g = c.getContext('2d'); im = g.createImageData(o.w, o.h);
      for (i = 0; i < o.w * o.h; i++) { v = (o.nir[i] - o.red[i]) / (o.nir[i] + o.red[i] + 1e-6); if (v > 0.5 && (o.nir[i] > 0.3) === (k === 'field')) im.data.set([90, 230, 130, 235], 4 * i); } g.putImageData(im, 0, 0); return made['m' + k] = c;
    }
    function val(k, p) { var o = E.farm(); return o ? 100 * E.at(o, k, AT[p][0], AT[p][1], 2) : 0; }
    /* a view on the farms: the middle of the frame in the pixels of the picture, and how close (1 = it just fills the frame) */
    function view(cx, cy, z) { var k = 1920 / 560 * z; return { k: k, at: function (p) { return [960 + (p[0] - cx) * k, 540 + (p[1] - cy) * k]; }, lay: function (c, al) { if (!c) return; alpha(al == null ? 1 : al, function () { X.imageSmoothingQuality = 'high'; X.drawImage(c, 960 - cx * k, 540 - cy * k, c.width * k, c.height * k); }); } }; }
    /* a piece of the farms in a round window: p its middle, half: how many pixels from the middle to the edge */
    function lens(k, p, half, w, al, dim) { var c = pic(k), z = w[2] / half; if (!c) return; alpha(al == null ? 1 : al, function () { X.beginPath(); X.arc(w[0], w[1], w[2], 0, 7); X.clip(); X.imageSmoothingQuality = 'high'; X.drawImage(c, w[0] - p[0] * z, w[1] - p[1] * z, c.width * z, c.height * z); if (dim) { X.fillStyle = 'rgba(0,0,8,' + dim + ')'; X.fillRect(w[0] - w[2], w[1] - w[2], 2 * w[2], 2 * w[2]); } }); }

    /* ---- the graph: how much of the light comes back in each of the six bands ---- */
    var BANDS = [['blue', ['כחול'], BLUE], ['green', ['ירוק'], GREEN], ['red', ['אדום'], RED], ['edge', ['סף', 'האדום'], '#d0587c'], ['nir', ['תת-אדום', 'קרוב'], NIR], ['swir', ['תת-אדום', 'קצר'], '#e8b06a']], G = { x: 200, st: 160, y: 800, k: 7.1 };
    function gx(i) { return G.x + G.st * (i + 0.5); } function gy(v) { return G.y - G.k * v; }
    /* on[i]: how clearly the band i stands, dots[place]: how far its points have come in each band, 0 to 1; line[place]: how much of its curve is drawn */
    function graph(on, dots, line) {
      [0, 20, 40, 60].forEach(function (v) { F.poly([[G.x, gy(v)], [G.x + 6 * G.st, gy(v)]], '#ffffff', 2, { al: v ? 0.13 : 0.4 }); F.text(v + '%', G.x - 20, gy(v) + 12, { s: 34, w: 500, a: 'right', c: C.dim, ltr: true }); });
      BANDS.forEach(function (b, i) { alpha(on[i], function () { var g = X.createLinearGradient(0, G.y - 500, 0, G.y); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, b[2]); X.globalAlpha *= 0.3; X.fillStyle = g; X.fillRect(gx(i) - 69, G.y - 500, 138, 500); }); b[1].forEach(function (l, j) { F.text(l, gx(i), G.y + 48 + 40 * j, { s: 36, w: 600, a: 'center', c: b[2], al: on[i] }); }); });
      [['pond', POND, 16], ['field', FIELD, -16]].forEach(function (q) {
        var P = BANDS.map(function (b, i) { return [gx(i) + (line[q[0]] > 0 ? q[2] * (1 - Math.min(1, 3 * line[q[0]])) : q[2]), gy(val(b[0], q[0]) * dots[q[0]][i])]; }), n = line[q[0]] * 5, L = [], i;
        if (n > 0) { for (i = 0; i <= Math.floor(n) && i < 6; i++) L.push(P[i]); if (n < 5) L.push([F.lerp(P[Math.floor(n)][0], P[Math.floor(n) + 1][0], n % 1), F.lerp(P[Math.floor(n)][1], P[Math.floor(n) + 1][1], n % 1)]); F.poly(L, q[1], 8, { glow: 12 }); }
        P.forEach(function (p, i) { F.dot(p[0], p[1], 15, q[1], { al: Math.min(1, dots[q[0]][i] * 4), glow: 14 }); });
      });
    }
    /* the farms beside the graph, with the two places */
    function places(al, k, w) { alpha(al, function () { var z = w[2] / 96, m = [392, 176]; F.window(w, function () { lens('eye', m, 96, w); if (k > 0) lens('nir', m, 96, w, k); }); [['field', FIELD, 'שדה', -1], ['pond', POND, 'בריכה', 1]].forEach(function (q) { var p = [w[0] + (AT[q[0]][0] - m[0]) * z, w[1] + (AT[q[0]][1] - m[1]) * z]; ring(p, 24, 1, q[1], 7); var wd = F.wide(q[2], 44, 700); box([p[0] - wd / 2 - 14, p[1] - 92, wd + 28, 56], 16, 'rgba(4,8,20,.66)'); F.text(q[2], p[0], p[1] - 49, { s: 44, w: 700, a: 'center', c: q[1] }); }); }); }

    var NAMES = [['שישה מספרים', 'לכל נקודה'], ['בתוך', 'העלה'], ['לצבוע את', 'מה שלא רואים'], ['מספר אחד', 'לשדה שלם']];
    function parts(n, px, py, r) {
      if (n === 0) { lens('eye', AT.field, 60, [px, py, r]); BANDS.forEach(function (b, i) { var h = 0.9 * r * val(b[0], 'field') / 64 + 6, x = px - r * 0.62 + i * r * 0.235; box([x, py + r * 0.5 - h, r * 0.17, h], 5, b[2]); }); }
      if (n === 1) { var im = F.img('film/leaf.jpg'); if (im) { var z = 2.1 * r / im.naturalHeight * 1.3; X.drawImage(im, px - 0.4 * im.naturalWidth * z, py - 0.57 * im.naturalHeight * z, im.naturalWidth * z, im.naturalHeight * z); } }
      if (n === 2) lens('fake', [392, 176], 90, [px, py, r]);
      if (n === 3) { lens('eye', AT.field, 40, [px, py, r], 1, 0.35); F.text('0.93', px, py + r * 0.2, { s: r * 0.62, w: 800, a: 'center', ltr: true }); }
    }

    /* a cut through a leaf: the demonstration of the topic, on the left. st: its state at a moment; n: which hundred of photons */
    function leaf(a, st) { F.sim('t1-leaf', { a: a, st: st, crop: [8, 34, 342, 250], box: [96, 200, 1040, 760], fade: [30, 30, 60, 20] }); }

    return [
      { a: 0, draw: function () { F.clip('coast71', { z: 1.05, dim: 0.12 }); F.shade('r', 0.72); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.title(0.3, 999, 'פרק 7 · נושא 1', ['צבע שהעין', 'לא רואה'], { y: 470, s: 116 }); } },
      /* a field and a pond: the same green, for the eye */
      { a: 's0.field-0.9', draw: function () {
        var V = view(312, 180, F.lerp(1.17, 1.24, F.lin('s0.field-0.9', 's1'))), f = V.at(AT.field), p = V.at(AT.pond), two = F.io('s0.same-0.9', null, 0.8), can = F.io('s0.can-0.35', null, 0.7), w1 = [1290, 440, 250], w2 = [630, 440, 250];
        V.lay(pic('eye')); F.shade('b', 0.5); ring(f, 64, F.io('s0.field-0.5', 's0.same-0.9', 0.4, 0.4), FIELD, 9); ring(p, 64, F.io('s0.pond-0.4', 's0.same-0.9', 0.4, 0.4), POND, 9);
        F.text('שדה', f[0], f[1] - 92, { s: 66, w: 800, a: 'center', c: FIELD, al: F.io('s0.field-0.4', 's0.same-0.9', 0.4, 0.4) }); F.text('בריכה', p[0], p[1] - 92, { s: 66, w: 800, a: 'center', c: POND, al: F.io('s0.pond-0.3', 's0.same-0.9', 0.4, 0.4) });
        F.fill('#040814', 0.72 * two); alpha(two, function () {
          [[w1, 'field', FIELD, 'שדה'], [w2, 'pond', POND, 'בריכה']].forEach(function (q) { F.window(q[0], function () { lens('eye', AT[q[1]], 34, q[0], 1, 0.24); if (can > 0) lens('nir', AT[q[1]], 34, q[0], can); }, { c: q[2] }); F.text(q[3], q[0][0], q[0][1] + 330, { s: 72, w: 800, a: 'center', c: q[2] }); });
          [418, 462].forEach(function (y) { F.poly([[916, y], [1004, y]], can > 0.5 ? C.sun : '#ffffff', 13); }); if (can > 0) F.poly([[996, 380], [F.lerp(996, 924, can), F.lerp(380, 500, can)]], C.sun, 13); });
        F.text('לעין: אותו ירוק', 960, 900, { s: 60, w: 700, a: 'center', al: F.io('s0.same-0.2', 's0.can-0.7', 0.5, 0.35) }); F.text('ללוויין: שני דברים שונים', 960, 900, { s: 60, w: 700, a: 'center', c: C.sun, al: F.io('s0.can-0.2', null, 0.5) });
      } },
      { a: 's1-0.3', draw: function () { F.space(); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); F.text('צבע שהעין לא רואה: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); } },

      /* one: what 'green' means */
      { a: 'a1-0.4', draw: function () {
        F.photo('film/leaf.jpg', { flat: true, z: [1.0, 1.05], x: 0, y: 0.62 }); F.shade('r', 0.55);
        var hit = [640, 470], from = [150, -60], to = [1130, 40], inn = F.lin('a1.green+0.7', 'a1.green+2.1'), go = F.lin('a1.swallowed-0.1', 'a1.swallowed+0.9'), out = F.lin('a1.back-0.3', 'a1.back+0.9'), d = Math.hypot(hit[0] - from[0], hit[1] - from[1]), n = [-(hit[1] - from[1]) / d, (hit[0] - from[0]) / d];
        [[RED, 1, 3], [GREEN, 0, 15], [BLUE, -1, 3]].forEach(function (c) {
          var o = 30 * c[1], a = [from[0] + n[0] * o, from[1] + n[1] * o], b = [hit[0] + n[0] * o, hit[1] + n[1] * o]; F.poly([a, [F.lerp(a[0], b[0], inn), F.lerp(a[1], b[1], inn)]], c[0], 13, { al: inn > 0 ? 0.92 : 0, glow: 18 });
          if (c[1]) for (var i = 0; i < 9; i++) { var u = F.clamp(go * 1.6 - i * 0.07), l = u * (30 + 95 * F.rnd(i, 3 + c[1])), w = Math.PI * (0.18 + 0.64 * F.rnd(i, 5 + c[1])); if (u > 0) F.dot(b[0] + l * Math.cos(w), b[1] + l * Math.sin(w), 9, c[0], { al: 0.9 * (1 - 0.75 * F.lin('a1.swallowed+0.6', 'a1.swallowed+2.6')), glow: 10 }); }
          if (out > 0) F.poly([b, [F.lerp(b[0], to[0] + n[1] * o * 1.2, out), F.lerp(b[1], to[1] + Math.abs(n[0]) * o * 1.2, out)]], c[0], c[2], { al: 0.92, glow: 14 });
        });
        F.text('אור השמש', 330, 214, { s: 46, w: 700, a: 'right', al: F.io('a1.green+1.4', 'a1.measure-0.5', 0.5, 0.4) });
        F.say('a1+0.3', 'a1.swallowed-0.5', ['למה עלה', 'הוא ירוק?'], { y: 520, s: 108, cs: [null, FIELD] }); F.say('a1.swallowed-0.2', 'a1.measure-0.6', ['חלק מהאור נבלע,', 'וחלק חוזר'], { y: 520, s: 88, cs: [null, FIELD] });
        F.term('a1.measure-0.1', 999, 'אחוז ההחזרה', ['כמה מהאור שפגע', 'חזר בחזרה'], { y: 500, s: 104, ss: 54 });
      } },
      /* the same graph through the two rows: first only green, then all that the camera measures, and there the two part */
      { a: 'a2-0.4', draw: function () {
        F.space(); var up = function (a, d) { return F.eio(F.lin(a, F.at(a) + (d || 0.8))); }, on = [F.io('a2.bands-0.3', null, 0.5), F.io('a2-0.2', null, 0.6), F.io('a2.bands+0.2', null, 0.5), 0, F.io('a2.see-1.2', null, 0.6), 0], late = F.io('a3.points-0.3', null, 0.6); on[3] = on[5] = late;
        var first = up('a2.six-1.4'), dots = { field: [up('a2.bands'), first, up('a2.bands+0.5'), late, up('a3.field-0.2', 1.3), late], pond: [up('a2.bands'), up('a2.six+1.2'), up('a2.bands+0.5'), late, up('a3.pond-0.2', 1), late] };
        graph(on, dots, { field: F.lin('a3.points', 'a3.points+2.0'), pond: F.lin('a3.points+0.4', 'a3.points+2.4') });
        F.text('כמה מהאור חוזר', G.x - 90, 236, { s: 42, w: 600, a: 'left', c: C.ink, al: F.io('a2-0.2', null, 0.6) });
        F.text('6%', gx(1) - 38, gy(6.2) - 34, { s: 60, w: 800, a: 'right', c: FIELD, ltr: true, al: F.io('a2.six-0.3', 'a2.bands-0.4', 0.4, 0.4) }); F.text('8%', gx(1) + 38, gy(7.5) - 34, { s: 60, w: 800, a: 'left', c: POND, ltr: true, al: F.io('a2.six+1.5', 'a2.bands-0.4', 0.4, 0.4) });
        F.text('העין לא קולטת', gx(4), 330, { s: 44, w: 700, a: 'center', c: NIR, al: F.io('a2.see-0.4', 'a3.field-0.4', 0.5, 0.4) });
        F.text('64%', gx(4) - 44, gy(60), { s: 84, w: 800, a: 'right', c: FIELD, ltr: true, al: F.io('a3.field+0.7', 'a3.signature+3.4', 0.4, 0.5) }); F.text('19%', gx(4) - 40, gy(20.5), { s: 72, w: 800, a: 'right', c: POND, ltr: true, al: F.io('a3.pond+0.4', 'a3.points+0.8', 0.4, 0.4) });
        places(F.io('a2-0.2', 'a3.signature-0.9', 0.6, 0.5), F.io('a3.field-0.3', null, 0.9), [1540, 560, 262]);
        F.text('כמעט אותו דבר', 1540, 900, { s: 54, w: 700, a: 'center', al: F.io('a2.six+2.4', 'a2.bands-0.3', 0.5, 0.4) }); F.text('כך זה נראה בתת-אדום קרוב', 1540, 900, { s: 44, w: 600, a: 'center', c: NIR, al: F.io('a3.field+0.2', 'a3.signature-0.9', 0.5, 0.4) });
        F.term('a3.signature-0.6', 'a3.end+0.5', 'חתימה ספקטרלית', ['לכל חומר עקומה משלו:', 'כמה אור הוא מחזיר', 'בכל צבע'], { y: 470, s: 76, ss: 50 });
        F.rule('a3.end+0.7', 999, ['מה שנראה זהה בצבע אחד', 'יכול להיות שונה מאוד בצבע אחר'], { s: 88, cs: [null, C.sun] });
      } },
      /* two: a cut through the leaf. The photons of the demonstration, a hundred at a time */
      { a: 'b1-0.4', draw: function () { var u = F.eio(F.lin('b1.into-0.6', 'b1.into+2.0')); F.photo('film/leaf.jpg', { flat: true, z: 1.05 + 5 * u, x: F.lerp(0, 0.31, u), y: F.lerp(0.62, 0.56, u) }); F.shade('r', 0.55 * (1 - u)); F.say('b1+0.2', 'b1.into+0.2', ['למה צמח', 'עושה את זה?'], { y: 520, s: 100 }); } },
      { a: 'b1.into+1.2', fi: 1.1, draw: function () {
        F.space(); leaf('b1.into+1.2', function (t) { return { m: 'leaf', c: 'red', n: t < F.at('b1.into+4.2') ? 0 : t < F.at('b1.chlorophyll-0.6') ? 1 : 2 }; });
        F.say('b1.into+2.2', 'b1.chlorophyll-0.8', ['100 פוטונים', 'של אור אדום'], { y: 500, s: 84, cs: [null, RED] });
        F.term('b1.chlorophyll-0.5', 'b1.five-0.5', 'כלורופיל', ['החומר הירוק בעלה.', 'הוא בולע אור אדום,', 'ובונה ממנו סוכר'], { y: 440, s: 116, ss: 54 });
        F.num('b1.five-0.3', 999, '5', ['פוטונים חוזרים,', 'מתוך 100'], { y: 600, s: 300, us: 60, c: RED });
      } },
      { a: 'b2-0.4', draw: function () {
        F.photo('film/lettuce.jpg', { flat: true, z: [1.0, 1.06], x: 0, y: 0.35 }); F.shade('b', 0.55); F.shade('t', 0.8);
        F.tag('b2.lamps-0.2', 'b2.pink-0.4', 'המנורות', [450, 300], [676, 300], { s: 52, c: '#ffc3ef' }); F.tag('b2.lamps+1.0', 'b2.pink-0.4', 'חסה', [255, 420], [470, 700], { s: 52 });
        F.text('אדום וכחול: הצבעים שהצמח משתמש בהם', 1792, 900, { s: 64, w: 700, al: F.io('b2.uses-2.0', null, 0.6) });
      } },
      { a: 'b3-0.4', draw: function () {
        F.space(); leaf('b3-0.4', function (t) { return { m: 'leaf', c: 'nir', n: t < F.at('b3.infrared-0.4') ? 0 : t < F.at('b3.bounce-0.5') ? 1 : 2 }; });
        F.say('b3.infrared-0.6', 'b3.bounce-0.6', ['100 פוטונים', 'בתת-אדום קרוב'], { y: 500, s: 84, cs: [null, NIR] }); F.say('b3.bounce-0.3', 'b3.half-0.8', ['קופצים', 'מתא לתא'], { y: 500, s: 96, cs: [NIR] });
        F.num('b3.half-0.5', 999, '48', ['פוטונים חוזרים,', 'מתוך 100'], { y: 600, s: 300, us: 60, c: NIR });
      } },
      /* the farms as we would see them if near infrared were a colour for us */
      { a: 'b3.half+2.0', draw: function () {
        var V = view(300, 180, F.lerp(1.12, 1.18, F.lin('b3.half+2.0', 'b4'))), u = F.eio(F.lin('b3.white-1.5', 'b3.white+0.5')), x = 1920 * (1 - u); V.lay(pic('eye'));
        if (u > 0) { X.save(); X.beginPath(); X.rect(x, 0, 1920 - x, 1080); X.clip(); V.lay(pic('nir')); X.restore(); if (u < 1) F.poly([[x, 0], [x, 1080]], '#ffffff', 6, { glow: 20 }); } F.shade('l', 0.85);
        F.say('b3.half+2.1', 'b3.white-0.5', ['מה שאנחנו', 'רואים'], { side: 'l', y: 500, s: 84 }); F.say('b3.white-0.2', 999, ['שדה ירוק', 'נראה לבן'], { side: 'l', y: 500, s: 108 }); ring(V.at(AT.field), 78, F.io('b3.white', null, 0.5), C.sun, 9);
      } },
      { a: 'b4-0.4', draw: function () {
        var dry = F.at('b4.dries-0.5'), nir = F.at('b4.nothing-3.0'); F.space(); leaf('b4-0.4', function (t) { return t < dry ? { m: 'leaf', c: 'red', n: 1 } : t < nir ? { m: 'dry', c: 'red', n: t < F.at('b4.thirty-2.2') ? 1 : 2 } : { m: 'dry', c: 'nir', n: 1 }; });
        F.say('b4.dries-0.2', 'b4.thirty-0.5', ['העלה מתייבש:', 'פחות כלורופיל'], { y: 500, s: 84, cs: ['#d9b56a'] });
        F.num('b4.thirty-0.3', 'b4.nothing-1.5', '30', ['פוטונים אדומים חוזרים,', 'ולא 5'], { y: 600, s: 300, us: 60, c: RED }); F.num('b4.nothing-1.1', 999, '52', ['בתת-אדום קרוב,', 'במקום 48'], { y: 600, s: 300, us: 60, c: NIR });
      } },
      /* the gap: what comes back from a healthy leaf and from a dry one */
      { a: 'b4.gap-2.0', draw: function () {
        F.space(); var u = F.eio(F.lin('b4.gap-1.8', 'b4.gap-0.8')), g = F.io('b4.gap-0.3', null, 0.6), base = 820, k = 9; F.poly([[200, base], [1720, base]], '#ffffff', 3, { al: 0.4 });
        [[1360, 5, 48, 'עלה בריא', FIELD], [560, 30, 52, 'עלה יבש', '#d9b56a']].forEach(function (q) {
          var a = q[0] - 170, b = q[0] + 170, r = base - k * q[1] * u, n = base - k * q[2] * u; box([b - 75, r, 150, base - r], 12, RED); box([a - 75, n, 150, base - n], 12, NIR);
          F.text(String(q[1]), b, r - 24, { s: 64, w: 800, a: 'center', c: RED, al: u }); F.text(String(q[2]), a, n - 24, { s: 64, w: 800, a: 'center', c: NIR, al: u }); F.text(q[3], q[0], base + 90, { s: 62, w: 800, a: 'center', c: q[4], al: F.io('b4.gap-1.9', null, 0.6) });
          if (g > 0) { F.poly([[a + 90, n], [b + 110, n]], C.sun, 4, { al: g, dash: [14, 12] }); F.arrow([b, r - 100], [b, F.lerp(r - 100, n + 4, g)], C.sun, 8, { al: g }); F.arrow([b, F.lerp(r - 100, n + 4, 0.5)], [b, r - 92], C.sun, 8, { al: g }); F.text('הפער', b + 40, (r - 90 + n) / 2 + 18, { s: 58, w: 800, a: 'left', c: C.sun, al: g }); }
        });
        [['אדום', RED, 1792], ['תת-אדום קרוב', NIR, 1590]].forEach(function (q) { F.dot(q[2] - 12, 266, 14, q[1], { al: u }); F.text(q[0], q[2] - 40, 282, { s: 44, w: 600, c: q[1], al: u }); });
        F.rule('b4.end+0.4', 999, ['הפער בין אדום לתת-אדום קרוב', 'מגלה אם הצמח בריא'], { s: 88, cs: [null, C.sun] });
      } },

      /* three: four bands, and only three colours on a screen. Cables between them */
      { a: 'c1-0.4', draw: function () {
        F.space(); var W = [['nir', 'תת-אדום קרוב', NIR, 330], ['red', 'אדום', RED, 505], ['green', 'ירוק', GREEN, 680], ['blue', 'כחול', BLUE, 855]], K = [[RED, 430], [GREEN, 592], [BLUE, 754]], b = [96, 300, 800, 584], w0 = F.io('c1-0.1', null, 0.6), sock = ['c1.show+3.4', 'c1.show+3.9', 'c1.show+4.4'].map(function (a) { return F.io(a, null, 0.5); }),
          one = ['c1.natural-1.2', 'c1.natural-0.5', 'c1.natural+0.2'].map(function (a) { return F.eio(F.lin(a, F.at(a) + 0.7)); }), un = F.eio(F.lin('c2.choose-0.5', 'c2.choose+0.4')), gone = F.eio(F.lin('c2.choose+0.7', 'c2.choose+2.0')), two = ['c2.choose+1.1', 'c2.choose+3.2', 'c2.choose+4.6'].map(function (a) { return F.eio(F.lin(a, F.at(a) + 0.8)); });
        W.forEach(function (q, i) { var p = [1376, q[3], 78]; F.window(p, function () { lens(q[0], [392, 176], 92, p); }, { c: q[2], al: w0 }); F.text(q[1], 1792, q[3] + 16, { s: 46, w: 700, c: q[2], al: w0 }); });
        ring([1376, 330], 78 + 10 + 4 * Math.sin(F.t * 4), F.io('c1-0.1', 'c1.show+3.2', 0.5, 0.5), C.sun, 6);
        K.forEach(function (s, i) { F.dot(1010, s[1], 24, s[0], { al: sock[i], glow: 22 }); ring([1010, s[1]], 38, sock[i], 'rgba(255,255,255,.8)', 4); }); ['שלושת הצבעים', 'של המסך'].forEach(function (l, i) { F.text(l, 1052, 300 + 48 * i, { s: 40, w: 600, a: 'center', c: C.ink, al: F.io('c1.show+3.4', 'c1.natural-1.4', 0.5, 0.4) }); });
        function cable(from, i, p, col) { if (p <= 0) return; var a = [1298, from], z = [1050, K[i][1]], L = [], j, u; for (j = 0; j <= 40 * p; j++) { u = j / 40; L.push([F.lerp(a[0], z[0], u), F.lerp(a[1], z[1], u * u * (3 - 2 * u)) + 26 * Math.sin(Math.PI * u)]); } F.poly(L, col, 9, { glow: 10 }); }
        var maybe = F.io('c1.decide-0.3', 'c1.natural-1.3', 0.5, 0.4); if (maybe > 0) K.forEach(function (s, i) { var t = Math.floor(F.t * 1.6 + i * 1.3) % 4; alpha(0.4 * maybe, function () { F.poly([[1298, W[t][3]], [1050, s[1]]], '#ffffff', 5, { dash: [16, 14] }); }); });
        [505, 680, 855].forEach(function (y, i) { cable(y, i, one[i] * (1 - un), K[i][0]); }); [330, 505, 680].forEach(function (y, i) { cable(y, i, two[i], K[i][0]); });
        /* the screen: its three colours are added one to the other */
        F.poly([[b[0] + b[2] + 26, 592], [972, 592]], 'rgba(255,255,255,.3)', 6, { al: sock[2] }); box([b[0] - 14, b[1] - 14, b[2] + 28, b[3] + 28], 26, '#1b2744', w0); alpha(w0, function () {
          X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 14); X.clip(); X.fillStyle = '#04060c'; X.fillRect(b[0], b[1], b[2], b[3]); X.globalCompositeOperation = 'lighter'; X.imageSmoothingQuality = 'high'; var z = 1.62, pw = 560 * z, ph = 350 * z, ox = b[0] + b[2] / 2 - 312 * z, oy = b[1] + b[3] / 2 - 175 * z;
          ['r0', 'g0', 'b0'].forEach(function (k, i) { var c = pic(k); if (c) alpha(one[i] * (1 - gone), function () { X.drawImage(c, ox, oy, pw, ph); }); }); ['r1', 'g1', 'b1'].forEach(function (k, i) { var c = pic(k); if (c) alpha(two[i], function () { X.drawImage(c, ox, oy, pw, ph); }); });
        });
        F.text('?', b[0] + b[2] / 2, 690, { s: 260, w: 800, a: 'center', c: 'rgba(255,255,255,.5)', al: F.io('c1.show-0.4', 'c1.natural-1.5', 0.5, 0.4) });
        F.text('כך העין רואה', b[0] + b[2] / 2, 945, { s: 48, w: 700, a: 'center', al: F.io('c1.natural+1.2', 'c2.choose-0.5', 0.5, 0.4) });
        [['field', FIELD, 'שדה'], ['pond', POND, 'בריכה']].forEach(function (q) { var p = [b[0] + b[2] / 2 + (AT[q[0]][0] - 312) * 1.62, b[1] + b[3] / 2 + (AT[q[0]][1] - 175) * 1.62], al = Math.max(F.io('c1.natural+2.0', 'c2.choose-0.5', 0.5, 0.4), F.io('c2.shines-0.4', null, 0.5)); ring(p, 30, al, '#ffffff', 6); F.text(q[2], p[0], p[1] - 46, { s: 44, w: 800, a: 'center', al: al }); });
      } },
      { a: 'c2.false-0.9', fi: 1.0, open: [496, 592, 300], draw: function () { var V = view(300, 180, F.lerp(1.12, 1.2, F.lin('c2.false-0.9', 'c3'))); V.lay(pic('fake')); F.shade('l', 0.93); F.term('c2.false-0.3', 999, 'צבעים מדומים', ['המדידה אמיתית.', 'רק הצבעים הם בחירה.'], { side: 'l', y: 490, s: 108, ss: 58 }); } },
      /* the real print of 1972 */
      { a: 'c3-0.4', draw: function () {
        F.fill('#0d1220'); var g = X.createRadialGradient(700, 420, 100, 700, 500, 1300); g.addColorStop(0, '#2a3148'); g.addColorStop(1, '#070a14'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
        var im = F.img('film/landsat-bay.jpg'); if (!im) return; var u = F.eio(F.lin('c3.forest-1.2', 'c3.forest+0.6')), z = F.lerp(0.5, 0.86, u), cx = F.lerp(850, 820, u), cy = F.lerp(928, 1130, u), sx = F.lerp(640, 720, u), sy = F.lerp(520, 520, u);
        X.save(); X.translate(sx, sy); X.rotate(F.lerp(-0.05, 0, u)); X.shadowColor = 'rgba(0,0,0,.7)'; X.shadowBlur = 40; X.shadowOffsetY = 16; X.fillStyle = '#f6e6df'; X.fillRect(-cx * z, -cy * z, 1700 * z, 1855 * z); X.shadowColor = 'transparent'; X.imageSmoothingQuality = 'high'; X.drawImage(im, -cx * z, -cy * z, 1700 * z, 1855 * z); X.restore();
        var at = function (p) { return [sx + (p[0] - cx) * z, sy + (p[1] - cy) * z]; }, f = at([640, 1190]); F.shade('r', 0.95);
        F.num('c3.printed-0.3', 'c3.forest-0.9', '1972', ['הדפסה של צילום', 'מ-Landsat 1'], { y: 560, s: 190, us: 56 });
        ring(f, 150, F.io('c3.forest-0.2', 'c3.margin-0.6', 0.5, 0.4), '#ffffff', 8); F.say('c3.forest-0.3', 'c3.margin-0.6', ['יער:', 'אדום בוהק'], { y: 520, s: 100, cs: [null, RED] });
        var m = F.io('c3.margin-0.4', null, 0.7), w = [1450, 500, 270]; if (m > 0) { F.fill('#040814', 0.5 * m); alpha(m, function () { F.window(w, function () { X.fillStyle = '#fbe9e4'; X.fillRect(1100, 200, 700, 700); X.imageSmoothingQuality = 'high'; var q = 3.1, k = [690, 36]; X.drawImage(im, w[0] - k[0] * q, w[1] - k[1] * q, 1700 * q, 1855 * q); }, { c: C.sun }); }); }
        F.text('המתכון: פסים 4, 5 ו-7', 1450, 850, { s: 56, w: 800, a: 'center', al: F.io('c3.margin', null, 0.5) }); F.text('ירוק, אדום ותת-אדום קרוב', 1450, 920, { s: 48, w: 500, a: 'center', c: C.ink, al: F.io('c3.margin+0.4', null, 0.5) });
      } },
      /* four: one number for every field, computed from the picture itself */
      { a: 'd1-0.4', draw: function () {
        var V = view(290, 178, F.lerp(1.06, 1.12, F.lin('d1-0.4', 'd1.problem'))), o = E.farm(); V.lay(pic('eye')); F.fill('#040814', 0.35 * F.io('d1.number-1.2', null, 0.6)); if (!o) return;
        [[345, 183], [372, 215], [330, 150], [220, 30], [45, 95], [400, 225], [285, 70], [150, 40], [80, 300], [410, 60], [180, 300], [500, 290], [330, 310]].forEach(function (p, i) { var n = E.at(o, 'nir', p[0], p[1], 3), r = E.at(o, 'red', p[0], p[1], 3), v = (n - r) / (n + r), q = V.at(p); F.text(v.toFixed(1), q[0], q[1] + 22, { s: 70, w: 800, a: 'center', c: v > 0.6 ? FIELD : v > 0.3 ? C.sun : '#e8b48a', ltr: true, al: F.io(F.at('d1.number-0.9') + i * 0.11, null, 0.35) }); });
        F.text('מספר אחד לכל שדה', 1792, 900, { s: 72, w: 800, al: F.io('d1.number-0.5', null, 0.5) });
      } },
      /* the same field twice: in the sun, and in the shadow of a cloud */
      { a: 'd1.problem-0.4', draw: function () {
        F.space(); var w1 = [1400, 410, 172], w2 = [560, 410, 172], sh = F.eio(F.lin('d1.shadow-0.8', 'd1.shadow+0.6')), in1 = F.io('d1.problem-0.3', null, 0.6), base = 860, only = F.io('d1.sick-3.2', null, 0.6);
        var div = F.io('d2.divide-0.4', null, 0.6), res = F.io('d2.cancels-0.2', null, 0.6), low = 1 - F.io('d2.divide-0.6', null, 0.5);
        [[w1, 0, 'בשמש'], [w2, sh, 'בצל של ענן']].forEach(function (q, i) {
          var w = q[0], k = 1 - 0.5 * q[1], n = 64 * k, r = 2.5 * k; alpha(in1, function () { F.window(w, function () { lens('eye', AT.field, 30, w); if (i && sh > 0) { X.save(); X.fillStyle = 'rgba(0,0,8,.55)'; X.shadowColor = 'rgba(0,0,8,.55)'; X.shadowBlur = 40; X.beginPath(); X.arc(w[0] - 470 * (1 - sh), w[1], 240, 0, 7); X.fill(); X.restore(); } }); });
          F.text(q[2], w[0], w[1] + 238, { s: 56, w: 800, a: 'center', al: i ? F.io('d1.shadow-0.3', null, 0.5) : F.io('d1.problem+2.2', null, 0.5) });
          alpha(F.io('d1.shadow+1.4', null, 0.6), function () { var y = 736, L = 5.6; F.text('תת-אדום קרוב', w[0] + 330, y, { s: 40, w: 600, c: NIR }); box([w[0] + 40 - L * n, y - 34, L * n, 42], 8, NIR); F.text(n.toFixed(0) + '%', w[0] + 24 - L * n, y + 2, { s: 50, w: 800, a: 'right', ltr: true }); F.text('אדום', w[0] + 330, y + 68, { s: 40, w: 600, c: RED }); box([w[0] + 40 - L * r - 4, y + 34, L * r + 4, 42], 8, RED); F.text((i ? '1.25' : '2.5') + '%', w[0] + 24 - L * r - 4, y + 70, { s: 50, w: 800, a: 'right', ltr: true }); });
          if (i) F.text('נראה חולה', w[0], 906, { s: 66, w: 800, a: 'center', c: C.coral, al: F.io('d1.sick-0.3', 'd2.divide-0.6', 0.4, 0.4) });
          F.text('0.93', w[0], w[1] + 52, { s: 150, w: 800, a: 'center', c: C.sun, ltr: true, al: res });
        });
        F.text('הפער ביניהם', 980, 330, { s: 52, w: 700, a: 'center', c: C.sun, al: F.io('d2.divide+0.3', null, 0.5) }); F.poly([[830, 366], [1130, 366]], C.sun, 6, { al: F.io('d2.sum-0.4', null, 0.5) }); F.text('הסכום שלהם', 980, 432, { s: 52, w: 700, a: 'center', c: C.sun, al: F.io('d2.sum-0.3', null, 0.5) });
        F.text('חצי מהאור, אותו מספר', 980, 912, { s: 62, w: 800, a: 'center', al: F.io('d2.cancels+0.3', 'd2.index-0.9', 0.5, 0.3) });
      } },
      { a: 'd2.index-0.7', draw: function () {
        F.space(); var x0 = 250, x1 = 1670, y = 760, u = F.lin('d2.index-0.2', 'd2.index+1.2'), px = function (v) { return x0 + (x1 - x0) * v; }, g = X.createLinearGradient(x0, 0, x1, 0); [[0, '#8a6238'], [0.25, '#b99a55'], [0.5, '#a9c25c'], [0.75, '#4fb457'], [1, '#0f7a3a']].forEach(function (q) { g.addColorStop(q[0], q[1]); });
        F.term('d2.index-0.5', 999, 'מדד הצמחייה', ['בלועזית: NDVI'], { side: 'c', y: 400, s: 128, ss: 54 }); X.save(); X.fillStyle = g; X.beginPath(); X.roundRect(x0, y, (x1 - x0) * F.eio(u), 46, 23); X.fill(); X.restore(); F.text('0', x0, y + 110, { s: 48, w: 700, a: 'center', c: C.dim, ltr: true, al: u }); F.text('1', x1, y + 110, { s: 48, w: 700, a: 'center', c: C.dim, ltr: true, al: u });
        [['d2.high', 0.93, 'שדה בריא', FIELD, 'יותר מ-0.8'], ['d2.low', 0.1, 'אדמה חשופה', '#e8b48a', '0.1']].forEach(function (q) { var p = F.io(q[0] + '-0.5', null, 0.5), m = px(q[1]); alpha(p, function () { F.dot(m, y + 23, 24, '#ffffff', { glow: 16 }); F.poly([[m, y - 10], [m, y - 46]], '#ffffff', 4); F.text(q[2], m, y - 64, { s: 58, w: 800, a: 'center', c: q[3] }); F.text(q[4], m, y + 116, { s: 58, w: 800, a: 'center' }); }); });
      } },
      /* where the number is wrong: ponds with algae */
      { a: 'd3-0.4', draw: function () {
        var V = view(312, 180, 1.17), orange = F.io('d3.ponds-0.4', null, 0.6), gone = F.io('d3.gone-0.5', null, 0.8), a = F.io('d3-0.1', null, 0.7), c = mask('pond'), t; V.lay(pic('eye')); F.fill('#060a16', 0.62); V.lay(mask('field'), 0.8 * a); V.lay(c, 0.8 * a * (1 - orange));
        if (c) { t = made.tint || (made.tint = (function () { var q = document.createElement('canvas'), h; q.width = c.width; q.height = c.height; h = q.getContext('2d'); h.drawImage(c, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#ff9a3c'; h.fillRect(0, 0, q.width, q.height); return q; })()); V.lay(t, 0.95 * orange * (1 - gone)); }
        F.shade('l', 0.8); F.say('d3-0.1', 'd3.wrong+1.8', ['המדד מסמן:', 'כאן יש צמח'], { side: 'l', y: 480, s: 84, cs: [null, FIELD] }); F.say('d3.ponds-1.8', 'd3.bright-1.6', ['אלה בריכות,', 'עם אצות'], { side: 'l', y: 480, s: 92, cs: ['#ff9a3c'] });
        F.say('d3.gone-0.1', 999, ['נשארו', 'רק שדות'], { side: 'l', y: 480, s: 104, cs: [null, FIELD] }); F.say('d3.bright-1.3', 'd3.gone-0.4', ['בדיקה נוספת:', 'בהיר גם', 'בתת-אדום קרוב?'], { side: 'l', y: 450, s: 80, cs: [null, NIR, NIR] }); ring(V.at([448, 172]), 190, F.io('d3.ponds-0.3', 'd3.gone-0.3', 0.5, 0.5), '#ffffff', 7);
      } },
      { a: 'd4-0.4', draw: function () {
        F.photo('ground/farm-1km', { z: [1.05, 1.16], x: 0.4, y: 0.5 }); F.shade('r', 0.94);
        [['d4.june-0.2', '1 ביוני', '0.8', FIELD, 400], ['d4.later-0.2', '11 ביוני', '0.6', C.sun, 590]].forEach(function (q) { var p = F.io(q[0], null, 0.5); F.text(q[1], 1792, q[4], { s: 62, w: 600, c: C.ink, al: p }); F.text(q[2], 1440, q[4] + 14, { s: 170, w: 800, a: 'right', c: q[3], ltr: true, al: p }); });
        F.say('d4.harvested-2.6', 999, ['מחלה? צמא? קציר?'], { y: 800, s: 88 });
      } },
      { a: 'd4.visit-3.4', draw: function () {
        F.photo('ground/fields-12km', { flat: true, z: [1.7, 1.02], x: 0.5, y: 0.5 }); F.shade('r', 0.8); var p = F.io('d4.visit-0.4', 'd4.end+0.4', 0.5, 0.3), z = F.lerp(1.7, 1.02, F.lin('d4.visit-3.4', 'r1-0.4')), cw = 1 / z, ch = 0.84375 / z, q = [(0.3475 - (1 - cw) / 2) / cw * 1920, (0.5116 - (1 - ch) / 2) / ch * 1080]; ring(q, 66 * z + 7 * Math.sin(F.t * 5), p, C.sun, 11); F.text('קודם לכאן', q[0], q[1] + 66 * z + 76, { s: 60, w: 800, a: 'center', c: C.sun, al: p }); F.say('d4.visit-3.1', 'd4.end+0.4', ['מתוך', 'אלף שדות'], { y: 500, s: 104 });
        F.rule('d4.end+0.4', 999, ['המדד אומר איפה לבדוק,', 'ולא מה קרה שם'], { s: 96, cs: [C.sun, null] });
      } },
      { a: 'r1-0.4', draw: function () { F.space(); F.windows(lamps('r1'), { lit: F.t < F.at('r1.two-0.3') ? 0 : F.t < F.at('r1.three-0.3') ? 1 : F.t < F.at('r1.four-0.3') ? 2 : 3, names: [['כל חומר', 'מחזיר אחרת'], ['בולע אדום,', 'מחזיר תת-אדום'], ['צבעים', 'מדומים'], ['איפה', 'להסתכל קודם']], y: 500 }, parts); } },
      { a: 'r2-0.4', draw: function () {
        F.space(); F.title('r2-0.2', 'r2.sim-0.2', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t1-point', { w: 690, h: 388, a: 'r2.sim-0.1', st: [[0, { a: 'field', b: 'pond' }], ['r2.guess-0.8', { a: 'field', b: 'pond' }], ['r2.guess-0.75', { a: 'field', b: 'soil' }]], box: [200, 90, 1504, 846], al: F.io('r2.sim', 'r2.guess-0.7', 0.6, 0.5) });
        F.say('r2.guess-0.3', 999, ['איך תיראה העקומה', 'של שכונת מגורים?'], { side: 'c', y: 260, s: 92, cs: [null, C.sun] });
        [1500, 960, 420].forEach(function (m) { F.poly([[m - 190, 780], [m + 190, 780]], '#ffffff', 3, { al: 0.4 * F.io('r2.guess', null, 0.6) }); });
        [['r2.town+1.6', 'קופצת, כמו צמח', FIELD, 1500, function (u) { return u < 0.5 ? 0.08 : u < 0.62 ? 0.08 + 0.8 * (u - 0.5) / 0.12 : 0.88 - 0.5 * (u - 0.62) / 0.38; }], ['r2.climb-1.9', 'נמוכה, כמו מים', POND, 960, function (u) { return 0.16 - 0.1 * u + 0.03 * Math.sin(9 * u); }], ['r2.climb-0.4', 'מטפסת לאט', '#e8b06a', 420, function (u) { return 0.12 + 0.5 * u; }]].forEach(function (q) {
          var p = F.io(q[0], null, 0.5), u = F.lin(F.at(q[0]) + 0.1, F.at(q[0]) + 1.2), L = [], i; alpha(p, function () { for (i = 0; i <= 50 * u; i++) L.push([q[3] - 180 + 360 * i / 50, 775 - 300 * q[4](i / 50)]); F.poly(L, q[2], 10, { glow: 14 }); F.text(q[1], q[3], 870, { s: 54, w: 700, a: 'center', c: q[2] }); });
        });
      } }
    ];
  }
});

/* Chapter 7, topic 5: to cover the whole world. Four parts, by the steps of the topic: a camera of one line that the flight turns into a picture, one strip in every orbit, a look to the side, many satellites instead of one. */
FILM({
  name: 'לכסות את כל העולם',
  about: 'למה לעבור מעל מקום זה עוד לא לצלם אותו. איך מצלמה שרואה רק קו בונה תמונה שלמה, כמה ימים צריך כדי לצלם את כל העולם, מה מרוויחים ומה מפסידים במבט הצידה, ולמה חברות שולחות צי של לוויינים. הדוגמאות: לווייני Landsat הראשונים, צילום מהצד של וושינגטון, WorldView-3, לווייני מזג אוויר והצי של Planet.',
  sources: ['NASA Goddard: Landsat 7, Landsat 8 (הדמיות)', 'Copernicus Sentinel-2', 'USDA NAIP', 'NASA GIBS: Blue Marble, ו-GOES-East של NOAA', 'NASA: צילומים מתחנת החלל, גם של לווייני Planet'],
  clips: {
    over75: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 905, d: 10, credit: 'NASA' },
    swath75: { url: 'https://images-assets.nasa.gov/video/GSFC_20140211_LDCM_m11481_Orbit/GSFC_20140211_LDCM_m11481_Orbit~orig.mp4', a: 5.5, d: 14, crop: 'iw*0.8:ih*0.8:iw*0.1:ih*0.2', credit: 'NASA Goddard (הדמיה)' },
    push75: { url: 'https://images-assets.nasa.gov/video/GSFC_20171031_Landsat_m12754_pushbroom/GSFC_20171031_Landsat_m12754_pushbroom~orig.mp4', a: 21.9, d: 12, credit: 'NASA Goddard (הדמיה)' },
    whisk75: { url: 'https://images-assets.nasa.gov/video/GSFC_20171031_Landsat_m12754_whiskbroom/GSFC_20171031_Landsat_m12754_whiskbroom~orig.mp4', a: 19.6, d: 14, credit: 'NASA Goddard (הדמיה)' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 5 · חלק 1 מתוך 4', 'מצלמה של שורה אחת'], ['a3-0.4', 'נושא 5 · חלק 1 מתוך 4 · דוגמה', 'לווייני Landsat הראשונים'],
    ['b1-0.4', 'נושא 5 · חלק 2 מתוך 4', 'פס אחד בכל הקפה'],
    ['c1-0.4', 'נושא 5 · חלק 3 מתוך 4', 'להסתכל הצידה'], ['c2.tower-1.6', 'נושא 5 · חלק 3 מתוך 4 · דוגמה', 'וושינגטון, בצילום מהצד'], ['c3-0.4', 'נושא 5 · חלק 3 מתוך 4', 'להסתכל הצידה'],
    ['d1-0.4', 'נושא 5 · חלק 4 מתוך 4', 'צי לוויינים במקום לוויין אחד'], ['d3-0.4', 'נושא 5 · חלק 4 מתוך 4 · דוגמה', 'הצי של Planet'],
    ['r1-0.4', 'נושא 5 · לכסות את כל העולם', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', "Topic five: to cover the whole |world| world. Our satellite passes over almost every place on Earth. But passing over a place is not yet |photo| photographing it. The camera sees a strip only sixty kilometers |wide| wide, and the Earth keeps turning below it. So how long does a field |wait| wait for its picture?",
      'נושא 5: לכסות |world| את כל העולם. הלוויין שלנו עובר מעל כמעט כל מקום בכדור הארץ. אבל לעבור מעל מקום זה עוד לא |photo| לצלם אותו. המצלמה רואה פס ברוחב |wide| 60 קילומטרים בלבד, וכדור הארץ ממשיך להסתובב מתחתיה. אז כמה זמן |wait| שדה מחכה לתמונה שלו?', 1],
    ['s1', "There are four parts. |one| One: a camera with a single line. |two| Two: one strip in every orbit. |three| Three: looking sideways. |four| Four: a fleet, instead of one satellite.",
      'יש ארבעה חלקים. |one| הראשון: מצלמה של שורה אחת. |two| השני: פס אחד בכל הקפה. |three| השלישי: להסתכל הצידה. |four| הרביעי: צי לוויינים במקום לוויין אחד.', 1.2],
    ['a1', "The detector of a |phone| phone is a rectangle, so it takes the whole picture at once. Ours is a single |line| line: twelve thousand detectors, side by side. So at any moment, our camera sees only a thin line on the |ground| ground, sixty kilometers long and five meters wide.",
      'הגלאי של |phone| טלפון הוא מלבן, ולכן כל התמונה מצולמת בבת אחת. אצלנו הוא |line| שורה אחת: 12,000 גלאים זה ליד זה. לכן בכל רגע המצלמה שלנו רואה רק קו דק |ground| על הקרקע, באורך 60 קילומטרים וברוחב 5 מטרים.', 1],
    ['a2', "So how do we get a whole |whole| picture? From the flight. The satellite moves |forward| forward, the line moves over the fields, and row after row, the picture is built. This is called |name| pushbroom scanning, because it is like pushing a wide broom. Nothing inside the camera |moves| moves. Only the satellite does.",
      'אז איך מקבלים תמונה |whole| שלמה? מהטיסה. הלוויין |forward| מתקדם, הקו עובר על פני השדות, ושורה אחרי שורה התמונה נבנית. לזה קוראים |name| סריקת מטאטא, כי זה כמו לדחוף מטאטא רחב. בתוך המצלמה |moves| שום דבר לא זז. רק הלוויין.', 1.2],
    ['a3', "The first |landsat| Landsat satellites did it in another way. They had only a few detectors, and a |mirror| mirror that swung from side to side showed them one place after another. So there was very little |time| time for every place. In a long line, every detector looks only at its own place, so it collects much more |light| light.",
      'לווייני Landsat |landsat| הראשונים עשו את זה אחרת. היו להם רק גלאים מעטים, |mirror| ומראה שהתנדנדה מצד לצד הראתה להם מקום אחרי מקום. לכן נשאר מעט מאוד |time| זמן לכל מקום. בשורה ארוכה כל גלאי מסתכל רק על המקום שלו, ולכן הוא אוסף הרבה יותר |light| אור.', 4.2],
    ['b1', "In every orbit, we photograph one |strip| strip. Its width is called the |swath| swath: sixty kilometers. But by the time the satellite has gone around once, the Earth has |turned| turned. So the next strip is far away: at the equator, almost two thousand eight hundred |far| kilometers. The gap between the two is forty-five times |wider| wider than the strip.",
      'בכל הקפה אנחנו מצלמים |strip| פס אחד. הרוחב שלו נקרא |swath| רוחב הפס המצולם: 60 קילומטרים. אבל עד שהלוויין משלים הקפה, כדור הארץ |turned| כבר הסתובב. לכן הפס הבא רחוק: בקו המשווה, כמעט 2,800 |far| קילומטרים. הרווח בין השניים רחב |wider| פי 45 מהפס.', 1.2],
    ['b2', "Day after day, new |new| strips fill the gaps. In one day, we add almost nine hundred kilometers of the |day| equator. The whole equator is forty |all| thousand. So only after forty-six |days| days have we photographed every place once. This is called the |name| repeat cycle.",
      'יום אחרי יום, פסים |new| חדשים ממלאים את הרווחים. ביום אחד אנחנו מוסיפים כמעט 900 קילומטרים |day| מקו המשווה. כל קו המשווה הוא |all| 40 אלף. לכן רק אחרי |days| 46 ימים צילמנו כל מקום פעם אחת. לזה קוראים |name| מחזור הכיסוי.', 2.6],
    ['b3', "Could we make the strip |wider| wider? Yes, but the line still has the same twelve |same| thousand detectors. So a wider strip means bigger |pixels| pixels. If a pixel is two hundred and fifty meters, we cover the world in about one |one| day. But then a whole field is only one |field| pixel.",
      'אפשר להרחיב |wider| את הפס? כן, אבל בשורה נשארים אותם |same| 12,000 גלאים. לכן פס רחב יותר פירושו |pixels| פיקסלים גדולים יותר. אם הפיקסל הוא 250 מטרים, מכסים את העולם |one| בערך ביום אחד. אבל אז שדה שלם הוא רק |field| פיקסל אחד.', 5.2],
    ['c1', "There is a way to wait |less| less. In chapter four, we taught the satellite to |turn| turn. So it doesn't have to wait until the field is right below it. When it looks thirty degrees |side| sideways, it reaches more than four hundred |reach| kilometers to each side. So we get a chance to photograph the field about every |three| three days. This is called the |name| revisit time.",
      'יש דרך לחכות |less| פחות. בפרק 4 לימדנו את הלוויין |turn| להסתובב. לכן הוא לא חייב לחכות עד שהשדה יהיה בדיוק מתחתיו. כשהוא מסתכל 30 מעלות |side| הצידה, הוא מגיע ליותר מ-400 |reach| קילומטרים לכל צד. כך יש הזדמנות לצלם את השדה |three| בערך כל שלושה ימים. לזה קוראים |name| זמן הביקור החוזר.', 2.8],
    ['c2', "This has a |price| price. The field is farther away, and we see it at an angle, so every pixel covers more |bigger| ground. And tall things seem to fall over. Here is |tower| Washington, photographed from the side. The monument looks as if it is |lying| lying on the grass.",
      'יש לזה |price| מחיר. השדה רחוק יותר, ורואים אותו באלכסון, ולכן כל פיקסל מכסה יותר |bigger| קרקע. וגם דברים גבוהים נראים נוטים. הנה |tower| וושינגטון, בצילום מהצד. האנדרטה נראית |lying| כאילו היא שוכבת על הדשא.', 1.2],
    ['c3', "And there is one more |more| price. When we turn toward one field, we |miss| miss the fields on the other side. We can reach any |any| field within three days, but not all of them. So our satellite works from a |list| list: forty places a day.",
      'ויש עוד |more| מחיר. כשפונים אל שדה אחד, |miss| מפספסים את השדות שבצד השני. אפשר להגיע לכל שדה |any| תוך שלושה ימים, אבל לא לכולם. לכן הלוויין שלנו עובד |list| לפי רשימה: 40 מקומות ביום.', 5.2],
    ['d1', "So one satellite can't have small pixels, the whole world, and a quick |all| return. Every satellite gives up |gives| something. WorldView |wv| three sees details of thirty-one centimeters, but only where customers ask it to look. Weather |weather| satellites photograph half of the Earth every ten minutes, but their smallest pixel is half a |half| kilometer.",
      'אז לוויין אחד לא מקבל גם פיקסל קטן, גם את כל העולם וגם |all| חזרה מהירה. כל לוויין מוותר |gives| על משהו. WorldView-3 |wv| רואה פרטים של 31 סנטימטרים, אבל רק במקומות שהלקוחות מבקשים. לווייני |weather| מזג אוויר מצלמים חצי מכדור הארץ כל עשר דקות, אבל הפיקסל הקטן שלהם הוא |half| חצי קילומטר.', 1.2],
    ['d2', "But we can send |many| many satellites. A group that shares the work is called a |name| constellation. Ten satellites like ours would photograph every place in less than five |ten| days, looking straight down, without missing any field.",
      'אבל אפשר לשלוח |many| הרבה לוויינים. קבוצה שמחלקת ביניהם את העבודה נקראת |name| קונסטלציה. עשרה לוויינים כמו שלנו היו מצלמים כל מקום בפחות |ten| מחמישה ימים, ישר למטה, בלי לפספס אף שדה.', 1],
    ['d3', "The company |planet| Planet did exactly this. More than a hundred satellites, each about the size of a |shoe| shoebox, photograph almost all the land on Earth, almost every |every| day. Their pixel is three to four meters. And if one satellite |fails| fails, there are a hundred others.",
      'חברת |planet| Planet עשתה בדיוק את זה. יותר ממאה לוויינים, כל אחד בערך בגודל של |shoe| קופסת נעליים, מצלמים כמעט את כל היבשה, כמעט |every| בכל יום. הפיקסל שלהם הוא 3 עד 4 מטרים. ואם לוויין אחד |fails| מתקלקל, יש עוד מאה.', 4.6],
    ['r1', "Let us go over it once more. |one| One: the flight turns a line into a picture. |two| Two: a small pixel means a narrow strip, and a long wait. |three| Three: looking sideways, we reach any field in days, but not all of them. |four| Four: a fleet can do both.",
      'נסכם. |one| הראשון: הטיסה הופכת קו לתמונה. |two| השני: פיקסל קטן פירושו פס צר, והמתנה ארוכה. |three| השלישי: במבט הצידה מגיעים לכל שדה תוך ימים, אבל לא לכולם. |four| הרביעי: צי יכול לעשות את שניהם.', 1.2],
    ['r2', "And now it is your |turn| turn. In the first |sim| demonstration, you photograph a strip of fields, forty kilometers long, in real time. But first, |guess| guess: how long will it take? One second, |six| six seconds, or a full minute?",
      'ועכשיו |turn| תורכם. בהדגמה |sim| הראשונה מצלמים פס של שדות, באורך 40 קילומטרים, בזמן אמת. אבל קודם |guess| נחשו: כמה זמן זה ייקח? שנייה אחת, |six| שש שניות או דקה שלמה?', 2.8]
  ],
  scenes: function (F) {
    var S = window.Sat3, E = window.Eye, C = F.C, X = F.x, D = Math.PI / 180, GOLD = '#ffd166', INC = 98.2 * D, LEFT = [96, 190, 1110, 740];
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }
    function frame(b, col, w, al, dash) { alpha(al == null ? 1 : al, function () { X.lineWidth = w; X.strokeStyle = col; X.setLineDash(dash || []); X.strokeRect(b[0], b[1], b[2], b[3]); }); }
    function plate(text, x, y, s, col, al, a) { var w = F.wide(text, s, 700); a = a || 'center'; box([a === 'center' ? x - w / 2 - 18 : a === 'left' ? x - 18 : x - w - 18, y - s * 0.92, w + 36, s * 1.3], 16, 'rgba(4,8,20,.7)', al); F.text(text, x, y, { s: s, w: 700, a: a, c: col, al: al == null ? 1 : al }); }
    function sat(x, y, dist, al) { alpha(al == null ? 1 : al, function () { F.sat({ stars: 0, sat: { wing: 44 }, q: S.turn([1, 0.3, 0], 4), cam: { yaw: 130, pitch: 12, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }); }); }
    /* a picture, or a part of it [x, y, w, h] in shares, inside the box b */
    function put(name, b, al, part, round) { var im = F.img(name); if (!im || al <= 0) return; alpha(al == null ? 1 : al, function () { var w = im.naturalWidth, h = im.naturalHeight, p = part || [0, 0, 1, 1]; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], round || 0); X.clip(); X.imageSmoothingQuality = 'high'; X.drawImage(im, p[0] * w, p[1] * h, p[2] * w, p[3] * h, b[0], b[1], b[2], b[3]); }); }
    /* the same part of a picture in nx by ny squares, as nx by ny detectors measure it */
    var SMALL = {};
    function squares(name, part, nx, ny) { var key = [name, part, nx, ny].join('/'), im = F.img(name), c; if (SMALL[key]) return SMALL[key]; if (!im) return null; c = document.createElement('canvas'); c.width = nx; c.height = ny; var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; var a = document.createElement('canvas'), q = a.getContext('2d'); a.width = nx * 4; a.height = ny * 4; q.imageSmoothingQuality = 'high'; q.drawImage(im, part[0] * im.naturalWidth, part[1] * im.naturalHeight, part[2] * im.naturalWidth, part[3] * im.naturalHeight, 0, 0, nx * 4, ny * 4); g.drawImage(a, 0, 0, nx, ny); return SMALL[key] = c; }
    function mosaic(c, b, al, row) { if (!c) return; alpha(al, function () { X.imageSmoothingEnabled = false; if (row == null) X.drawImage(c, b[0], b[1], b[2], b[3]); else X.drawImage(c, 0, row, c.width, 1, b[0], b[1], b[2], b[3]); X.imageSmoothingEnabled = true; }); }
    /* the thin dark lines between the detectors */
    function grid(b, nx, ny, al, w) { alpha(al, function () { X.strokeStyle = '#050914'; X.lineWidth = w || 3; X.beginPath(); for (var i = 0; i <= nx; i++) { X.moveTo(b[0] + b[2] * i / nx, b[1]); X.lineTo(b[0] + b[2] * i / nx, b[1] + b[3]); } for (i = 0; i <= ny; i++) { X.moveTo(b[0], b[1] + b[3] * i / ny); X.lineTo(b[0] + b[2], b[1] + b[3] * i / ny); } X.stroke(); }); }

    /* ---- the satellite over the fields: a line of light on the ground, and behind it the picture that was already taken. u: how much of the 40 km has passed ---- */
    function broom(u, view) {
      var H = 3.5, k = 3.6 / 60, x = (u - 0.5) * 40 * k, hw = 30 * k, e = 20 * k; S.shot('fields-60km', function () { }); F.scene3(function (c) {
        var cam = S.orbitCam(Object.assign({ x: 0, y: 0, w: 768, h: 432, yaw: 128, pitch: 24, dist: 9.4, fov: 34, at: [0, 0, 1.75] }, view)), body = S.move(S.sat({ wing: 20 }), [x, 0, 0], [1, 0, 0, 0], 0.62), sun = [0.1, -0.6, -0.75];
        function area(p, col) { c.beginPath(); p.forEach(function (q, i) { var a = cam.at(q); if (i) c.lineTo(a[0], a[1]); else c.moveTo(a[0], a[1]); }); c.closePath(); c.fillStyle = col; c.fill(); }
        S.stars(c, cam, { a: 0.6 }); S.draw(c, { cam: cam, items: [{ id: 'ground', m: 'plate', k: 8, pic: 'fields-60km', M: S.mat([0, 0, H], null, [40 * k, 60 * k, 1]), pu: [0, -1, 1], pv: [1, 0, 0], c: '#ffffff', r: 1, noShadow: true }], sun: sun, shine: 0.7, amb: 0.75, shadow: 0 });
        area([[x, -hw, H], [x, hw, H], [e, hw, H], [e, -hw, H]], 'rgba(5,9,22,.8)'); area([[x, 0, 0.55], [x, -hw, H], [x, hw, H]], 'rgba(255,214,110,.26)');
        var a = cam.at([x, -hw, H]), b = cam.at([x, hw, H]); c.save(); c.shadowColor = GOLD; c.shadowBlur = 14; c.strokeStyle = '#ffe08a'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore();
        S.draw(c, { cam: cam, items: body, sun: sun, shine: 0.7, amb: 0.25, shadow: 1.6, around: [x, 0, 0] });
      });
    }

    /* ---- the light that every place gives: bars that grow. n detectors serve 24 places, one after the other ---- */
    function gather(y, h, n, t, al) {
      alpha(al, function () {
        var i, w = 46, x0 = 118, lap = 1.3, f = Math.abs((t / lap) % 2 - 1), on = Math.floor(f * 23.99);
        for (i = 0; i < 24; i++) {
          var x = x0 + i * w, full = n === 24, v = full ? F.clamp(t / 6.5, 0, 1) : F.clamp(t / 6.5, 0, 1) / 24 * 1.6, lit = full || i === on; F.poly([[x + 6, y + h], [x + w - 6, y + h]], '#ffffff', 3, { al: 0.5 });
          box([x + 7, y + h - Math.max(3, h * v), w - 14, Math.max(3, h * v)], 5, full ? C.mint : GOLD); if (lit) { alpha(full ? 0.5 : 0.95, function () { var g = X.createLinearGradient(0, y - 46, 0, y + h); g.addColorStop(0, full ? 'rgba(127,240,207,.75)' : 'rgba(255,214,110,.95)'); g.addColorStop(1, 'rgba(255,214,110,0)'); X.fillStyle = g; X.fillRect(x + 12, y - 46, w - 24, h + 46); }); }
          alpha(lit ? 1 : 0.35, function () { X.fillStyle = full ? C.mint : GOLD; X.fillRect(x + 8, y - 70, w - 16, 22); });
        }
      });
    }

    /* ---- the globe. c: [x, y, radius] in the frame; lon, lat: the place in its middle ---- */
    var N = 420, sheet = null, tables = {}, PER = 14 + 27 / 46;
    function eyeOn(c, lon, lat) { var h = 2 * c[2] / 0.884 / 2.5; return S.orbitCam({ x: c[0] / 2.5 - h / 2, y: c[1] / 2.5 - h / 2, w: h, h: h, yaw: lon, pitch: lat, dist: 5.2, fov: 25, at: [0, 0, 0], upz: 1 }); }
    function globe(cam, sun, amb) { F.scene3(function (g) { var o = cam.o; g.beginPath(); g.rect(o.x + 2, o.y + 2, o.w - 4, o.h - 4); g.clip(); E.globe(g, cam, sun, amb == null ? 0.4 : amb); }); }
    function px(cam, lon, lat, r) { var q = S.ll(lon, lat, r || 1), a = E.seen(cam, q) && cam.at(q); return a ? [a[0] * 2.5, a[1] * 2.5] : null; }
    /* a line over the globe that hides behind it */
    function over(cam, pts, r, col, w, o) { var run = []; pts.concat([null]).forEach(function (p) { var a = p && px(cam, p[0], p[1], r); if (a) run.push(a); else { if (run.length > 1) F.poly(run, col, w, o); run = []; } }); }
    /* the ground track from u0 to u1 degrees along the orbit; w: the longitude where it crosses the equator going north */
    function track(w, u0, u1) { var o = [], u; for (u = u0; u < u1; u += 2) o.push(E.track(u, w)); if (u1 > u0) o.push(E.track(u1, w)); return o; }
    /* for every tenth of a degree at the equator: how far is the nearest strip, before the last ones and among the last ones */
    function table(key, nodes, fresh) {
      if (tables[key]) return tables[key]; var n = 3600, o = [new Float32Array(n).fill(999), new Float32Array(n).fill(999)]; nodes.forEach(function (w, k) { var a = (w % 360 + 360) % 360, s = Math.floor(a * 10), t = o[k < nodes.length - fresh ? 0 : 1], i, j; for (i = -180; i <= 180; i++) { j = (s + i + n) % n; t[j] = Math.min(t[j], Math.abs((s + i + 0.5) / 10 - a)); } }); return tables[key] = o;
    }
    /* the strips as light on the globe: what was photographed stays bright, all the rest is dimmed. km: their width */
    function strips(cam, T, km, o) {
      if (!sheet) { sheet = document.createElement('canvas'); sheet.width = sheet.height = N; } o = o || {}; var g = sheet.getContext('2d'), im = g.createImageData(N, N), d = im.data, e = cam.eye, mid = cam.at([0, 0, 0]), rad = cam.px([0, 0, 0], 1) * 1.03, ee = S.dot(e, e), half = Math.max(km / 2 / 6371, o.min || 0), step = 2.06 / N, veil = (o.veil == null ? 0.5 : o.veil) * 255, i, j, si0 = Math.sin(INC), co0 = Math.cos(INC), tint = o.tint == null ? 0.42 : o.tint;
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var r = cam.ray(mid[0] + (2 * (i + 0.5) / N - 1) * rad, mid[1] + (2 * (j + 0.5) / N - 1) * rad), b = S.dot(e, r), q = b * b - ee + 1; if (q < 0) continue; var t = -b - Math.sqrt(q), x = e[0] + r[0] * t, y = e[1] + r[1] * t, z = e[2] + r[2] * t, si = z / si0, k = 4 * (j * N + i), on = 0, last = 0; d[k + 3] = veil; if (Math.abs(si) > 1) continue;
        var u = Math.PI - Math.asin(si), node = ((Math.atan2(y, x) / D - Math.atan2(co0 * Math.sin(u), Math.cos(u)) / D + 24.65 * u / 2 / Math.PI) % 360 + 360) % 360, v = Math.floor(node * 10) % 3600, f = Math.sqrt(Math.max(1e-4, 1 - z * z - co0 * co0)) * D, soft = step / Math.max(0.2, Math.sqrt(q)); on = F.clamp((half - T[0][v] * f) / soft + 0.5, 0, 1); last = F.clamp((half - T[1][v] * f) / soft + 0.5, 0, 1); if (!on && !last) continue;
        var a = Math.max(on * tint, last * 0.92), hot = last * 0.92 >= on * tint; d[k] = 255; d[k + 1] = hot ? 226 : 214; d[k + 2] = hot ? 140 : 130; d[k + 3] = 255 * a + veil * (1 - Math.max(on, last)); if (Math.max(on, last) < 0.5) { d[k] *= a; d[k + 1] *= a; d[k + 2] *= a; }
      }
      g.putImageData(im, 0, 0); alpha(o.al == null ? 1 : o.al, function () { X.imageSmoothingQuality = 'high'; X.drawImage(sheet, (mid[0] - rad) * 2.5, (mid[1] - rad) * 2.5, 5 * rad, 5 * rad); });
    }
    /* the first n strips of one satellite; the first of them crosses the equator, on the side of the day, at the longitude first */
    function nodes(n, first) { var o = [], k; for (k = 0; k < n; k++) o.push((first == null ? 30 : first) - 167.68 - k * 360 / PER); return o; }
    function parts(n, x, y, r) {
      if (n === 0) { var b = [x - r * 1.2, y - r, r * 2.4, r * 2]; put('ground/fields-12km', b, 1, [0.1, 0.1, 0.8, 0.8]); X.fillStyle = 'rgba(5,9,22,.8)'; X.fillRect(x - r, y + r * 0.12, 2 * r, r); alpha(1, function () { X.shadowColor = GOLD; X.shadowBlur = 24; X.fillStyle = '#ffe08a'; X.fillRect(x - r, y + r * 0.09, 2 * r, 9); }); }
      if (n === 1) { var c = eyeOn([x, y, r * 1.06], 18, 6); globe(c, [10, 5], 0.5); strips(c, table('icon', nodes(2), 2), 60, { min: 0.02, veil: 0.2 }); }
      if (n === 2) put('ground/see-tower', [x - r, y - r, 2 * r, 2 * r], 1, [0.28, 0.32, 0.4, 0.6]);
      if (n === 3) { var q = eyeOn([x, y, r * 0.78], 18, 14), i; globe(q, [-10, 10], 0.35); for (i = 0; i < 40; i++) { var p = E.track(i * 9.1 + F.t * 9, 20 + (i % 4) * 46), a = px(q, p[0], p[1], 1.12); if (a) F.dot(a[0], a[1], 6, C.sun, { glow: 10 }); } }
    }

    var NAMES = [['מצלמה של', 'שורה אחת'], ['פס אחד', 'בכל הקפה'], ['להסתכל', 'הצידה'], ['צי', 'לוויינים']];

    return [
      { a: 0, draw: function () {
        F.clip('over75', { from: 0, speed: 0.8, z: 1.04 }); F.shade('r', 0.72); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 7 · נושא 5', ['לכסות את', 'כל העולם'], { y: 470, s: 116 });
      } },
      { a: 's0.photo-3.2', draw: function () {
        F.clip('swath75', { from: 0.2, speed: 0.85, z: 1.02 }); F.shade('r', 0.8); F.say('s0.photo-2.7', 's0.wide-1.5', ['לעבור מעל מקום', 'זה עוד לא', 'לצלם אותו'], { y: 360, s: 84, cs: [null, null, C.sun] }); F.num('s0.wide-0.8', 's0.wait-2.1', '60', ['קילומטרים:', 'רוחב הפס שלנו'], { y: 540, s: 210, us: 56 });
        F.text('הדמיה: Landsat 8', 90, 930, { s: 36, w: 500, a: 'left', c: C.dim, al: F.io('s0.photo-2.6', 's0.wait-2.1', 0.6) });
      } },
      { a: 's0.wait-1.6', draw: function () { F.photo('ground/fields-12km', { z: [1.05, 1.16], x: 0.2 }); F.shade('r', 0.86); F.say('s0.wait-1.3', 999, ['כמה זמן', 'שדה מחכה', 'לתמונה שלו?'], { y: 400, s: 96, cs: [C.sun] }); } },
      { a: 's1-0.4', draw: function () { F.space(); F.text('לכסות את כל העולם: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* one: a line that the flight turns into a picture */
      { a: 'a1-0.4', draw: function () {
        var go = F.go('a1.line-1.5', 'a1.line-0.6'), P = [F.lerp(530, 1080, go), F.lerp(270, 330, go), F.lerp(860, 690, go), F.lerp(573, 460, go)], Q = [150, 330, 690, 460], nx = 30, ny = 20, shot = F.at('a1.phone+1.7'), on = F.io(shot, null, 0.12), full = F.io(shot + 1.1, null, 0.8), mine = F.io('a1.line-0.7', null, 0.6), h = 460 / ny, row = 10; F.fill('#070c1a', 1);
        box(P, 0, '#1b2a52', F.io('a1-0.3', null, 0.5)); mosaic(squares('film/cows.jpg', [0.08, 0.1, 0.75, 0.84], nx, ny), P, on); grid(P, nx, ny, F.io('a1-0.3', null, 0.5) * (1 - full)); put('film/cows.jpg', P, full, [0.08, 0.1, 0.75, 0.84]); frame(P, 'rgba(255,255,255,.8)', 5, F.io('a1-0.3', null, 0.5)); box(P, 0, '#ffffff', on * (1 - F.io(shot + 0.05, null, 0.6)) * 0.85);
        F.text('טלפון: מלבן של גלאים', P[0] + P[2] / 2, F.lerp(915, 868, go), { s: 54, w: 700, a: 'center', al: F.io('a1', null, 0.6) }); F.text('כל התמונה בבת אחת', P[0] + P[2] / 2, F.lerp(970, 930, go), { s: 46, a: 'center', c: C.ink, al: F.io(shot, null, 0.5) });
        frame(Q, 'rgba(255,255,255,.55)', 3, mine * 0.7, [14, 14]); var b = [Q[0], Q[1] + row * h - h / 2, Q[2], h * 1.35]; alpha(mine, function () { X.shadowColor = GOLD; X.shadowBlur = 30; X.fillStyle = '#1b2a52'; X.fillRect(b[0], b[1], b[2], b[3]); X.shadowBlur = 0; }); mosaic(squares('ground/fields-60km', [0, 0, 1, 1], nx, ny), b, mine, row); grid(b, nx, 1, mine); frame(b, GOLD, 4, mine);
        F.text('12,000 גלאים בשורה', 495, 690, { s: 56, w: 800, a: 'center', c: C.sun, al: F.io('a1.line+1.0', null, 0.6) }); F.text('הלוויין שלנו: שורה אחת', 495, 868, { s: 54, w: 700, a: 'center', al: mine }); F.text('רק קו אחד בכל רגע', 495, 930, { s: 46, a: 'center', c: C.ink, al: F.io('a1.line+2.4', null, 0.6) });
      } },
      { a: 'a1.ground-1.0', draw: function () {
        var y = LEFT[1] + LEFT[3] * 0.5, im = F.img('ground/fields-60km'); F.fill('#050914', 1); alpha(1, function () { X.filter = 'grayscale(.75) brightness(.38)'; put('ground/fields-60km', LEFT, 1); X.filter = 'none'; });
        alpha(F.io('a1.ground-0.8', null, 0.6), function () { X.shadowColor = GOLD; X.shadowBlur = 40; X.fillStyle = '#ffe08a'; X.fillRect(LEFT[0], y - 4, LEFT[2], 8); }); F.arrow([LEFT[0] + 560, y - 60], [LEFT[0] + 6, y - 60], C.sun, 4, { al: F.io('a1.ground+0.5', null, 0.6) }); F.arrow([LEFT[0] + 560, y - 60], [LEFT[0] + LEFT[2] - 6, y - 60], C.sun, 4, { al: F.io('a1.ground+0.5', null, 0.6) }); plate('60 ק"מ', LEFT[0] + 555, y - 80, 60, C.sun, F.io('a1.ground+0.5', null, 0.6));
        F.say('a1.ground-0.6', 999, ['מה שהמצלמה', 'רואה ברגע אחד'], { y: 380, s: 76 }); F.sum(999, [['a1.ground+0.7', 'אורך הקו', '60', 'ק"מ'], ['a1.ground+2.4', 'רוחב הקו', '5', 'מטרים']], { y: 610, step: 130, wide: 540, keep: true, last: false }); F.text('הקו מצויר עבה מהמציאות', 1790, 880, { s: 38, w: 400, a: 'right', c: C.dim, al: F.io('a1.ground+2.9', null, 0.6) });
      } },
      { a: 'a2-0.4', draw: function () {
        var u = F.lerp(0.03, 0.72, F.lin('a2.whole-0.6', 'a2.name-0.6')); broom(u, { yaw: F.lerp(134, 126, F.lin('a2-0.4', 'a2.name-0.6')), pitch: 33, at: [0, 0, 2.0], shift: [-0.17, 0.015], dist: 10.0 }); F.shade('r', 0.55); F.say('a2-0.1', 'a2.whole+0.5', ['איך מקבלים', 'תמונה שלמה?'], { y: 430, s: 88 }); F.say('a2.whole+0.7', 'a2.name-1.3', ['מהטיסה:', 'שורה אחרי שורה', 'התמונה נבנית'], { y: 400, s: 84, cs: [C.sun] });
      } },
      { a: 'a2.name-1.0', draw: function () { X.filter = 'brightness(1.75) saturate(1.15)'; F.clip('push75', { from: 0.6, speed: 0.9, z: 1.5, x: 1, y: 0.35 }); X.filter = 'none'; F.shade('r', 0.72); F.term('a2.name-0.3', 'a2.moves-1.5', 'סריקת מטאטא', ['כמו לדחוף', 'מטאטא רחב'], { y: 450, s: 108, ss: 56 }); F.text('הדמיה', 90, 930, { s: 36, w: 500, a: 'left', c: C.dim, al: F.io('a2.name-0.8', null, 0.6) }); } },
      { a: 'a2.moves-1.1', draw: function () { broom(F.lerp(0.5, 0.85, F.lin('a2.moves-1.1', 'a3-0.4')), { yaw: 118, pitch: 27, dist: 8.2, at: [0, 0, 1.6], shift: [-0.17, 0.03] }); F.shade('r', 0.6); F.say('a2.moves-0.8', 999, ['אפס חלקים', 'נעים', 'במצלמה עצמה'], { y: 420, s: 88, cs: [C.sun, C.sun] }); } },

      { a: 'a3-0.4', draw: function () { F.photo('film/landsat-bay.jpg', { z: [1.02, 1.12], x: 0.4 }); F.shade('r', 0.8); F.say('a3-0.1', 'a3.mirror-1.4', ['כך צילם', 'Landsat 1'], { y: 430, s: 88, cs: [null, C.sun] }); F.text('מ-1972, עם גלאים מעטים', 1790, 640, { s: 50, w: 500, a: 'right', c: C.ink, al: F.io('a3.landsat+1.6', 'a3.mirror-1.4', 0.6) }); } },
      { a: 'a3.mirror-1.0', draw: function () {
        X.filter = 'brightness(1.75) saturate(1.15)'; F.clip('whisk75', { from: 4.2, speed: 0.8, z: 1.5, x: 1, y: 0.35 }); X.filter = 'none'; F.shade('r', 0.75); F.say('a3.mirror-0.6', 999, ['המראה מתנדנדת', 'מצד לצד', 'ומראה לגלאים', 'מקום אחרי מקום'], { y: 340, s: 72, cs: [C.sun, C.sun] }); F.text('הדמיה: Landsat 7, באותה שיטה', 90, 930, { s: 36, w: 500, a: 'left', c: C.dim, al: F.io('a3.mirror-0.8', null, 0.6) });
      } },
      { a: 'a3.time-1.3', draw: function () {
        var t = Math.max(0, F.t - F.at('a3.time-0.9')), two = Math.max(0, F.t - F.at('a3.light-6.2')); F.fill('#070c1a', 1);
        gather(330, 190, 1, t, F.io('a3.time-1.2', 'a3.end+0.5', 0.5)); gather(690, 190, 24, two, F.io('a3.light-6.4', 'a3.end+0.5', 0.6));
        [[400, 'מראה ומעט גלאים:', 'מעט זמן לכל מקום', C.sun, 'a3.time-0.9'], [760, 'גלאי לכל מקום:', 'הרבה זמן, הרבה אור', C.mint, 'a3.light-6.0']].forEach(function (l) { var al = F.io(l[4], 'a3.end+0.4', 0.6); F.text(l[1], 1790, l[0], { s: 56, w: 800, a: 'right', c: l[3], al: al }); F.text(l[2], 1790, l[0] + 72, { s: 50, w: 500, a: 'right', c: C.ink, al: al }); });
        F.rule('a3.end+0.6', 999, ['המצלמה רואה קו.', 'הטיסה הופכת אותו לתמונה.'], { s: 92, cs: [null, C.sun] });
      } },

      /* two: one strip in every orbit. The camera stands still in space, and the Earth turns under it */
      { a: 'b1-0.4', draw: function () {
        var o = F.key([['b1-0.4', { q: 0.24, x: 760 }], ['b1.swath-0.2', { q: 0.62 }], ['b1.swath+0.8', { q: 0.76 }], ['b1.turned-0.6', { q: 1.0 }], ['b1.turned+0.6', { q: 1.24 }], ['b1.far-0.4', { q: 1.76 }], ['b1.far+9', { q: 2.02 }]], F.t).q, c = [640, 570, 372], lon = 30 - 24.65 * (o - 0.5), cam = eyeOn(c, lon, 5), w = 30 - 167.68, wide = 60 / 6371 * c[2] * 1.15, u, orbit = [];
        F.space(0.9); for (u = 0; u <= 360; u += 4) { var p = E.track(u, 0, 1e-9); orbit.push([p[0] + w + 12.33 - 24.65 * (o - 0.5), p[1]]); } globe(cam, [lon - 28, 8], 0.38); over(cam, orbit, 1.1, '#ffffff', 2.5, { al: 0.45, dash: [10, 12] });
        over(cam, track(w, 90, Math.min(270, o * 360)), 1.002, GOLD, wide, { al: 1 }); if (o > 1.25) over(cam, track(w - 24.65, 90, Math.min(270, o * 360 - 360)), 1.002, GOLD, wide, { al: 1 });
        var s = E.track(o * 360, w), d = px(cam, s[0], s[1], 1.1); if (d) F.dot(d[0], d[1], 13, '#ffffff', { glow: 26 });
        var far = F.io('b1.far-0.5', 'b1.wider-0.9', 0.6), a = px(cam, 30, 0), b = px(cam, 5.35, 0); if (a && b) { var arc = [], i; for (i = 0; i <= 12; i++) arc.push([5.9 + 23.6 * i / 12, 0]); over(cam, arc, 1.01, C.mint, 7, { al: far }); }
        F.num('b1-0.1', 'b1.swath-1.5', '99', ['דקות', 'להקפה אחת'], { y: 540, s: 210, us: 58 }); F.term('b1.swath-0.8', 'b1.turned-1.0', 'רוחב הפס המצולם', ['אצלנו: 60 קילומטרים'], { y: 470, s: 88, ss: 54 }); F.say('b1.turned-0.7', 'b1.far-0.8', ['כדור הארץ', 'מסתובב מתחת', 'ללוויין'], { y: 410, s: 88, cs: [C.sun] }); F.num('b1.far-0.6', 'b1.wider-1.0', '2,752', ['קילומטרים', 'בין פס לפס'], { y: 540, s: 190, us: 58, c: C.mint });
      } },
      { a: 'b1.wider-1.0', draw: function () {
        var im = F.img('film/equator.jpg'), n = Math.round(45 * F.lin('b1.wider-0.3', 'b1.wider+2.2')), k = 1920 / 28.02, tilt = 0.205, x1 = (9.2 - 7.7) * k, x2 = (33.92 - 7.7) * k, w = 60 / 111.32 * k, i; if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 0, 0, 1920, 1080); } F.fill('#050914', 0.4);
        function band(x, w, col, al) { alpha(al, function () { X.beginPath(); X.moveTo(x - w / 2 + 540 * tilt, 0); X.lineTo(x + w / 2 + 540 * tilt, 0); X.lineTo(x + w / 2 - 540 * tilt, 1080); X.lineTo(x - w / 2 - 540 * tilt, 1080); X.closePath(); X.fillStyle = col; X.fill(); }); }
        [x1, x2].forEach(function (x) { X.save(); X.beginPath(); X.moveTo(x - w / 2 + 540 * tilt, 0); X.lineTo(x + w / 2 + 540 * tilt, 0); X.lineTo(x + w / 2 - 540 * tilt, 1080); X.lineTo(x - w / 2 - 540 * tilt, 1080); X.closePath(); X.clip(); if (im) X.drawImage(im, 0, 0, 1920, 1080); X.restore(); band(x, w, GOLD, 0.55); });
        for (i = 1; i <= n; i++) band(x2 - i * w * 1.0055, w - 7, '#ffffff', 0.2); F.shade('b', 0.6);
        plate('הפס הבא', x1 + 210, 330, 48, GOLD, F.io('b1.wider-0.8', null, 0.5)); plate('הפס הראשון', x2 - 210, 800, 48, GOLD, F.io('b1.wider-0.8', null, 0.5)); var al = F.io('b1.wider-0.3', null, 0.5); box([700, 415, 520, 270], 30, 'rgba(4,8,20,.72)', al); F.text('פי ' + Math.max(1, n), 960, 570, { s: 150, w: 800, a: 'center', c: C.sun, al: al }); F.text('מרוחב הפס', 960, 650, { s: 54, w: 600, a: 'center', al: al });
      } },
      { a: 'b2-0.4', draw: function () {
        var day = F.key([['b2-0.4', { d: 0.15 }], ['b2.new+0.6', { d: 0.15 }], ['b2.day-0.4', { d: 1 }], ['b2.all-0.8', { d: 1 }], ['b2.days-0.4', { d: 46 }]], F.t).d, n = Math.max(2, Math.floor(day * PER + 1e-6)), whole = Math.floor(day + 0.02), c = [690, 560, 372], cam = eyeOn(c, F.lerp(17.7, -28, F.lin('b2-0.4', 'b3-0.4')), 8), fresh = whole >= 46 ? 0 : Math.min(n, Math.ceil(PER));
        F.space(0.9); globe(cam, [cam.o.yaw - 10, 8], 0.62); strips(cam, table('one' + n, nodes(n), fresh), 60, { min: 0.0052, veil: 0.52, tint: F.lerp(0.62, 0.06, F.io('b2.days-1.2', null, 1.2)) });
        plate(whole >= 1 ? 'יום ' + whole : 'שתי הקפות', 196, 300, 64, C.sun, F.io('b2', null, 0.5)); F.say('b2-0.1', 'b2.day-1.6', ['יום אחרי יום', 'הרווחים', 'מתמלאים'], { y: 420, s: 88, cs: [C.sun] });
        F.sum('b2.name-0.9', [['b2.day-1.3', 'ביום אחד', '900', 'ק"מ'], ['b2.all-0.9', 'כל קו המשווה', '40,000', 'ק"מ'], ['b2.days-0.7', 'כל העולם', '46', 'ימים']], { y: 430, step: 150, wide: 640 }); F.term('b2.name-0.5', 999, 'מחזור הכיסוי', ['כמה זמן עד שכל מקום', 'צולם פעם אחת'], { y: 460, s: 104, ss: 54 });
      } },
      { a: 'b3-0.4', draw: function () {
        var g = F.go('b3.wider-0.3', 'b3.wider+2.6'), nx = 24, w = F.lerp(300, 1080, g), x = 651 - w / 2, cell = w / nx, y = 700, ny = Math.max(1, Math.round(190 / cell)), h = ny * cell, im = F.img('ground/fields-60km'), D0 = [411, 330, 480, 34], i, step = Math.round(g * 24) / 24; F.fill('#070c1a', 1);
        alpha(1, function () { X.fillStyle = 'rgba(255,214,110,.17)'; X.beginPath(); X.moveTo(D0[0], D0[1] + 34); X.lineTo(D0[0] + D0[2], D0[1] + 34); X.lineTo(x + w, y); X.lineTo(x, y); X.closePath(); X.fill(); }); for (i = 0; i <= nx; i += 1) F.poly([[D0[0] + i * 20, D0[1] + 34], [x + i * cell, y]], GOLD, 1.5, { al: 0.32 });
        box(D0, 4, C.sun, 1); grid(D0, nx, 1, 1, 4); var pw = 0.13 + 0.62 * step, rows = Math.max(1, Math.round(190 / (F.lerp(300, 1080, step) / nx))), pic = squares('ground/fields-60km', [0.2, 0.2, pw, pw * rows / nx * 1.5], nx, rows); mosaic(pic, [x, y, w, h], 1); grid([x, y, w, h], nx, ny, 0.5, 2); frame([x, y, w, h], GOLD, 5, 1);
        F.text('הגלאים', 651, 300, { s: 48, w: 600, a: 'center', c: C.sun, al: F.io('b3', null, 0.5) }); F.say('b3-0.1', 'b3.same-1.1', ['אפשר להרחיב', 'את הפס?'], { y: 440, s: 88, cs: [null, C.sun] }); F.sum(999, [['b3.same-0.7', 'גלאים בשורה', '12,000', ''], ['b3.pixels-1.6', 'רוחב הפס', 'גדל', ''], ['b3.pixels-0.3', 'כל פיקסל', 'גדל', '']], { y: 460, step: 140, wide: 500, keep: true });
      } },
      { a: 'b3.one-3.6', draw: function () {
        var p = [[950, '5', 60, 'one14', C.mint], [360, '250', 3000, 'big14', C.sun]], al = F.io('b3.one-3.4', null, 0.6); F.space(0.9); F.text('אחרי יום אחד', 1790, 440, { s: 84, w: 800, a: 'right', al: al }); F.text('של צילום', 1790, 530, { s: 60, w: 500, a: 'right', c: C.ink, al: al });
        p.forEach(function (o, i) { var c = [o[0], 560, 232], cam = eyeOn(c, 17.7, 8), on = i ? F.io('b3.one-1.2', null, 0.8) : 1; globe(cam, [8, 8], 0.62); strips(cam, table(o[3], nodes(14), i ? 0 : 14), o[2], { min: 0.0085, veil: 0.62, al: on, tint: 0.14 }); F.text('פיקסל של ' + o[1] + ' מטרים', o[0], 880, { s: 50, w: 700, a: 'center', c: o[4], al: i ? F.io('b3.one-3.0', null, 0.6) : al }); });
        F.text('2% צולמו', 1790, 690, { s: 64, w: 700, a: 'right', c: C.mint, al: al }); F.text('כמעט הכול צולם', 1790, 790, { s: 64, w: 700, a: 'right', c: C.sun, al: F.io('b3.one-0.6', null, 0.6) });
      } },
      { a: 'b3.field-2.6', draw: function () {
        var A = [710, 270, 520, 520], B = [110, 270, 520, 520], part = [0.36, 0.41, 0.1, 0.15], one = squares('ground/fields-3km', part, 1, 1), al = F.io('b3.field-0.9', 'b3.end+0.5', 0.6), be = F.io('b3.field-2.4', 'b3.end+0.5', 0.5); F.fill('#070c1a', 1); put('ground/fields-3km', A, be, part); frame(A, C.mint, 6, be); mosaic(one, B, al); frame(B, C.sun, 6, al);
        F.text('השדה ב-3,600 פיקסלים', 970, 860, { s: 50, w: 700, a: 'center', c: C.mint, al: be }); F.text('השדה בפיקסל אחד', 370, 860, { s: 50, w: 700, a: 'center', c: C.sun, al: al }); F.text('אותו שדה', 1790, 480, { s: 84, w: 800, a: 'right', al: be }); F.text('300 על 300 מטרים', 1790, 570, { s: 54, w: 500, a: 'right', c: C.ink, al: be });
        F.rule('b3.end+0.6', 999, ['פיקסל קטן: פס צר, והמתנה ארוכה.', 'פיקסל גדול: פס רחב, והמתנה קצרה.'], { s: 84, cs: [C.mint, C.sun] });
      } },

      /* three: a look to the side */
      { a: 'c1-0.4', draw: function () {
        var r = 30 * F.go('c1.turn-0.4', 'c1.turn+2.6'), q = S.turn([1, 0, 0], r); F.sat({ stars: 0.8, under: [-100, 41, 195, 700], sat: { wing: 0 }, q: q, cam: { yaw: 172, pitch: F.lerp(20, 24, F.lin('c1-0.4', 'c1.side-1.4')), dist: 9.6, fov: 34, at: [0, 0, 0.9], shift: [-0.18, -0.03] }, sun: [0.35, -0.5, -0.8], shine: 1, amb: 0.3, clouds: 0.25,
          before: null, over: function (c, cam) { var w = Math.tan(2.6 * D) * 40, p = [[0, 0, 0.95], [0, -w, 40], [0, w, 40]].map(function (v) { return cam.at(S.apply ? S.move([{ M: S.mat(v) }], [0, 0, 0], q)[0].M.slice(12, 15) : v); }); if (!p[1] || !p[2]) return; c.save(); c.globalCompositeOperation = 'lighter'; c.beginPath(); p.forEach(function (a, i) { if (i) c.lineTo(a[0], a[1]); else c.moveTo(a[0], a[1]); }); c.closePath(); c.fillStyle = 'rgba(255,214,110,.4)'; c.fill(); c.restore(); } });
        F.shade('r', 0.75); F.say('c1.less-1.2', 'c1.turn-1.6', ['אפשר', 'לחכות פחות'], { y: 450, s: 96, cs: [null, C.sun] }); F.say('c1.turn-1.2', 'c1.side-1.6', ['לא מחכים', 'שהשדה יהיה', 'בדיוק מתחת'], { y: 400, s: 88, cs: [C.sun] });
      } },
      { a: 'c1.side-1.2', draw: function () {
        /* to scale: the height, the look to both sides and the curve of the Earth */
        var up = S.ll(-100, 38), n = S.unit(S.cross(up, [0.2, -0.5, 1])), side = S.unit(S.cross(n, up)), at = S.scale(up, 1.052), cam = S.camera({ x: 0, y: 0, w: 768, h: 432, eye: S.add(at, n, 1.6), at: at, up: up, fov: 7.7, shift: [-0.195, 0.02] }), r = 30 * F.go('c1.side-1.0', 'c1.side+0.8'), k = 412 / 30;
        function p(s, h) { var a = s / 6371, v = S.add(S.scale(up, Math.cos(a) * (1 + (h || 0) / 6371)), side, Math.sin(a) * (1 + (h || 0) / 6371)), z = cam.at(v); return [z[0] * 2.5, z[1] * 2.5]; }
        F.scene3(function (c) { S.stars(c, cam, { a: 0.7 }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1)], sun: S.add(up, n, 0.9), shadow: 0, amb: 0.35, clouds: 0.3 }); });
        var top = p(0, 700), L = p(-r * k - 30), R = p(r * k + 30), i, arc = []; F.poly([top, L, R], GOLD, 1, { al: 0.22, close: true, fill: 'rgba(255,214,110,.5)' }); for (i = 0; i <= 20; i++) arc.push(p(F.lerp(-r * k - 30, r * k + 30, i / 20))); F.poly(arc, C.sun, 10, { glow: 18 }); F.poly([top, p(0)], '#ffffff', 4, { al: 0.8, dash: [14, 12] }); F.poly([top, p(-r * k)], C.sun, 5, { al: 0.95 }); F.poly([top, p(r * k)], C.sun, 5, { al: 0.95 });
        F.sat({ stars: 0, sat: { wing: 0 }, q: S.turn([1, 0, 0], r), cam: { yaw: 180, pitch: 8, dist: 27, fov: 32, at: [0, 0, 0], shift: [(top[0] - 960) / 1920, (top[1] - 540) / 1080] }, sun: [-0.5, -0.4, -0.6], shine: 1, amb: 0.4 });
        plate('700 ק"מ', p(0, 330)[0], p(0, 300)[1], 44, C.w, F.io('c1.side-0.8', null, 0.5)); plate('\u206630°\u2069', top[0] + 92, top[1] + 128, 48, C.sun, F.io('c1.side+0.2', null, 0.5)); [[-1, 'c1.reach-0.4'], [1, 'c1.reach-0.1']].forEach(function (q) { var a = p(q[0] * 412); plate('412 ק"מ', a[0] - q[0] * 20, a[1] + 92, 52, C.sun, F.io(q[1], null, 0.5)); });
        var f = p(-300); F.dot(f[0], f[1], 15, C.mint, { glow: 18, al: F.io('c1.side+0.6', null, 0.5) }); plate('השדה', f[0] + 96, f[1] - 42, 42, C.mint, F.io('c1.side+0.7', null, 0.5)); F.shade('r', 0.4); F.say('c1.side-0.9', 'c1.three-1.3', ['במבט הצידה', 'רואים גם', 'שדות רחוקים'], { y: 410, s: 84, cs: [C.sun] }); F.num('c1.three-1.2', 'c1.name-0.9', '3', ['ימים, ויש', 'עוד הזדמנות'], { y: 540, s: 220, us: 58, c: C.mint }); F.term('c1.name-0.7', 999, 'זמן הביקור החוזר', ['כמה זמן עד שאפשר', 'לצלם שוב אותו מקום'], { y: 460, s: 88, ss: 52 });
      } },
      { a: 'c2-0.4', draw: function () {
        /* the village through the camera, from straight above to 30 degrees to the side; the pixels are to scale */
        var t = 30 * F.go('c2.price-0.2', 'c2.bigger+0.4'), o = E.side(t), el = o.near * D, cam = null, unit = 1 / 7.7; F.space(0.95); X.save(); X.beginPath(); X.roundRect(LEFT[0], LEFT[1], LEFT[2], LEFT[3], 20); X.clip(); F.scene3(function (c) {
          cam = S.camera({ x: 0, y: 0, w: 768, h: 432, eye: [1.2 + 60 * Math.cos(el) + 1e-3, -1.1, 60 * Math.sin(el)], at: [1.2, -1.1, 0.6], up: el > 1.5 ? [-1, 0, 0] : [0, 0, 1], fov: 9.4, far: 400, shift: [-0.161, 0.0185] });
          S.draw(c, { cam: cam, items: E.town().slice(1).concat([{ id: 'g', m: 'rod', M: S.mat([0, 0, -0.06], null, [60, 60, 0.12]), sz: [60, 60, 0.12], c: '#6d7f49', r: 1 }, { id: 'v', m: 'box', M: S.mat([2.1, -2.6, 2.6], null, [1.7, 1.5, 5.2]), sz: [1.7, 1.5, 5.2], c: '#cfd9e6', r: 0.8 }]), sun: S.unit([0.28, -0.34, 1]), shine: 0.12, amb: 0.3, shadow: 9.5, around: [0, 0, 0] });
        });
        function pixel(cx, cy, down, wide, col, al) { var a = wide * unit / 2, b = down * unit / 2, q = [[-a, -b], [a, -b], [a, b], [-a, b]].map(function (v) { var z = cam.at([cx + v[0], cy + v[1], 0.03]); return [z[0] * 2.5, z[1] * 2.5]; }); F.poly(q, col, 6, { close: true, al: al, fill: col === C.sun ? 'rgba(255,200,87,.5)' : 'rgba(127,240,207,.5)', glow: 12 }); }
        pixel(3.3, 0.55, 5, 5, C.mint, F.io('c2', null, 0.5)); pixel(3.3, -0.65, o.down, o.side, C.sun, F.io('c2.price', null, 0.5)); X.restore(); F.text('פיקסל על הקרקע', 1790, 360, { s: 60, w: 700, a: 'right', al: F.io('c2-0.1', null, 0.5) });
        F.sum(999, [['c2', 'ישר למטה', '5 × 5', 'מטרים'], ['c2.bigger-1.6', 'ב-30 מעלות', '6 × 7', 'מטרים']], { y: 480, step: 150, wide: 540, keep: true }); F.text('ורואים גם קירות', 1790, 790, { s: 54, w: 600, a: 'right', c: C.ink, al: F.io('c2.bigger+1.0', null, 0.6) });
      } },
      { a: 'c2.tower-1.6', draw: function () {
        var z = F.go('c2.tower-0.4', 'c2.tower+3.4'), h = F.lerp(0.62, 1, z), part = [F.clamp(0.482 - h / 2, 0, 1 - h), F.clamp(0.63 - h / 2, 0, 1 - h), h, h], im = F.img('ground/see-tower'); F.fill('#070c1a', 1); put('ground/see-tower', LEFT, 1, part, 20);
        function at(x, y) { return [LEFT[0] + (x / 720 - part[0]) / h * LEFT[2], LEFT[1] + (y / 480 - part[1]) / h * LEFT[3]]; }
        var a = at(372, 236), b = at(372, 389), al = F.io('c2.lying-1.4', null, 0.6); F.poly([a, b], C.sun, 7, { al: al }); [a, b].forEach(function (p) { F.poly([[p[0] - 22, p[1]], [p[0] + 22, p[1]]], C.sun, 7, { al: al }); }); plate('79 מטרים', a[0] + 30, (a[1] + b[1]) / 2 + 16, 52, C.sun, al, 'left'); plate('הצל', at(205, 120)[0], at(205, 120)[1], 46, C.ink, F.io('c2.tower+2.6', null, 0.5));
        F.say('c2.tower-1.1', 999, ['אנדרטת', 'וושינגטון'], { y: 390, s: 84 }); F.sum(999, [['c2.lying-2.4', 'הגובה שלה', '169', 'מטרים'], ['c2.lying-1.0', 'בתמונה', '79', 'מטרים']], { y: 620, step: 130, wide: 560, keep: true });
      } },
      { a: 'c3-0.4', draw: function () {
        /* the fields of the plains from above, to scale: the way of the satellite, and how far it can look to both sides */
        var im = F.img('film/plains.jpg'), go = F.lin('c3-0.4', 'c3.list+0.6'), y = F.lerp(150, 965, go), way = function (v) { return 700 - 0.13 * (v - 540); }, reach = 442 / 0.929, i, done = 0, lost = 0, now = null;
        if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 0, 200, 1600, 900, 0, 0, 1920, 1080); } F.fill('#050914', 0.42); alpha(0.2, function () { X.fillStyle = GOLD; X.beginPath(); X.moveTo(way(0) - reach, 0); X.lineTo(way(0) + reach, 0); X.lineTo(way(1080) + reach, 1080); X.lineTo(way(1080) - reach, 1080); X.closePath(); X.fill(); });
        F.shade('r', 0.75); F.poly([[way(0), 0], [way(1080), 1080]], '#ffffff', 3, { al: 0.55, dash: [14, 14] }); var side = [1, -1, -1, 1, -1, 1, 1, -1];
        for (i = 0; i < 8; i++) {
          var Y = 215 + i * 96, L = [way(Y) - 150 - 290 * F.rnd(i, 81), Y], R = [way(Y) + 130 + 290 * F.rnd(i, 82), Y + 14], yes = side[i] > 0 ? R : L, no = side[i] > 0 ? L : R, p = F.clamp((y - Y + 26) / 40, 0, 1), here = Math.abs(y - Y) < 46;
          if (p >= 1) { done++; lost++; } if (here) now = yes; [[yes, 1], [no, 0]].forEach(function (q) { var a = q[0], hit = p >= 1, col = !hit ? '#ffffff' : q[1] ? C.mint : C.coral, s = 17; frame([a[0] - s, a[1] - s, 2 * s, 2 * s], col, 5, hit ? 1 : 0.85); if (hit) box([a[0] - s, a[1] - s, 2 * s, 2 * s], 0, q[1] ? 'rgba(127,240,207,.75)' : 'rgba(255,138,115,.25)', 1); });
        }
        var me = [way(y), y]; if (now) F.poly([me, [now[0], now[1] - 20], [now[0], now[1] + 20]], GOLD, 2, { al: 0.7, close: true, fill: 'rgba(255,214,110,.55)' }); F.dot(me[0], me[1], 15, '#ffffff', { glow: 26 }); var al = F.io('c3.miss-1.0', 'c3.end+0.4', 0.5);
        F.say('c3-0.1', 'c3.miss-1.2', ['ומה', 'מפספסים?'], { y: 450, s: 96, cs: [null, C.sun] }); [[430, 'צולמו', done, C.mint], [580, 'פספסנו', lost, C.coral]].forEach(function (l) { alpha(al, function () { box([1744, l[0] - 38, 40, 40], 4, l[3]); F.text(l[1], 1715, l[0], { s: 62, w: 700, a: 'right' }); F.text(String(l[2]), 1290, l[0] + 10, { s: 110, w: 800, a: 'left', c: l[3], ltr: true }); }); });
        F.text('40 מקומות ביום, לפי רשימה', 1790, 760, { s: 50, w: 600, a: 'right', c: C.sun, al: F.io('c3.list-0.6', 'c3.end+0.4', 0.5) }); F.rule('c3.end+0.6', 999, ['להגיע לכל שדה: תוך 3 ימים.', 'להגיע לכל השדות: רק אחרי 46.'], { s: 88, cs: [C.mint, C.sun] });
      } },

      /* four: many satellites */
      { a: 'd1-0.4', draw: function () {
        F.space(0.95); var on = ['d1-0.1', 'd1-0.1+1.2', 'd1-0.1+2.6'].map(function (m, i) { return F.io(F.at('d1') + 0.9 + i * 1.35, null, 0.6); }), n = Math.floor(F.t * 7) % 24, im = F.img('film/goes-day.jpg'); F.text('כל לוויין מוותר על משהו', 960, 900, { s: 64, w: 700, a: 'center', c: C.sun, al: F.io('d1.all+0.4', null, 0.5) });
        F.windows(on, { names: [['פיקסל', 'קטן'], ['כל', 'העולם'], ['חזרה', 'מהירה']], y: 480, wait: 0 }, function (i, x, y, r) {
          if (i === 0) put('ground/see-harbor', [x - r * 1.5, y - r, 3 * r, 2 * r], 1, [0.42, 0.32, 0.34, 0.34]); if (i === 1) { var g = eyeOn([x, y, r * 0.9], 18, 8); globe(g, [8, 8], 0.6); strips(g, table('all', nodes(60), 0), 60, { min: 0.011, veil: 0.3, tint: 0.75 }); } if (i === 2 && im) { X.fillStyle = '#000'; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.drawImage(im, n % 6 * 440, Math.floor(n / 6) * 440, 440, 440, x - r * 0.98, y - r * 0.98, 1.96 * r, 1.96 * r); }
        });
      } },
      { a: 'd1.wv-0.6', draw: function () { F.photo('ground/see-harbor', { z: [1.25, 1.12], x: 0.35, y: 0.5 }); F.shade('r', 0.85); F.text('WorldView-3', 1790, 330, { s: 66, w: 700, a: 'right', c: C.sun, al: F.io('d1.wv-0.4', null, 0.5) }); F.num('d1.wv+0.5', 999, '31', ['סנטימטרים לפיקסל,', 'רק במקומות שהוזמנו'], { y: 560, s: 210, us: 56 }); F.text('צילום אוויר, לדוגמה', 90, 930, { s: 36, w: 500, a: 'left', c: C.ink, al: F.io('d1.wv-0.4', null, 0.5) }); } },
      { a: 'd1.weather-1.0', draw: function () {
        var im = F.img('film/goes-day.jpg'), n = Math.min(23, Math.max(0, Math.floor((F.t - F.at('d1.weather-0.6')) * 3))), m = 15 * 60 + n * 10; F.fill('#000', 1); if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, n % 6 * 440, Math.floor(n / 6) * 440, 440, 440, 210, 195, 760, 760); }
        F.text('לוויין מזג אוויר', 1790, 330, { s: 66, w: 700, a: 'right', c: C.sun, al: F.io('d1.weather-0.8', null, 0.5) }); F.sum(999, [['d1.weather+1.4', 'תמונה חדשה כל', '10', 'דקות'], ['d1.half-0.8', 'הפיקסל הקטן ביותר', '500', 'מטרים']], { y: 480, step: 150, wide: 660, keep: true }); plate(Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2), 190, 880, 62, C.w, F.io('d1.weather-0.6', null, 0.5)); F.text('20.12.2026', 1790, 800, { s: 40, w: 400, a: 'right', c: C.dim, ltr: true, al: F.io('d1.weather', null, 0.5) });
      } },
      { a: 'd2-0.4', draw: function () {
        var day = F.key([['d2-0.4', { d: 0.02 }], ['d2.name-0.6', { d: 0.07 }], ['d2.ten-0.4', { d: 4.6 }]], F.t).d, n = Math.max(1, Math.floor(day * 146.22)), c = [640, 560, 358], yaw = 17.7 - 10 * F.lin('d2-0.4', 'd3-0.4'), cam = eyeOn(c, yaw, 8), N10 = [], k, turn = (F.t - F.at('d2')) * 24, ringOf = [], u; for (k = 0; k < n; k++) N10.push(30 - 167.68 - k * 2.46209);
        F.space(0.95); globe(cam, [yaw - 10, 8], 0.62); strips(cam, table('ten' + n, N10, n < 60 ? n : Math.min(n, 146)), 60, { min: 0.0052, veil: 0.5, tint: F.lerp(0.75, 0.07, F.clamp((day - 0.4) / 1.6, 0, 1)) }); for (u = 0; u <= 360; u += 4) { var p = E.track(u, 0, 1e-9); ringOf.push([p[0] + yaw - 172, p[1]]); } over(cam, ringOf, 1.13, '#ffffff', 2.5, { al: 0.5, dash: [10, 12] });
        var many = Math.max(1, Math.round(1 + 9 * F.go('d2.many-0.6', 'd2.many+1.6'))); for (k = 0; k < many; k++) { var v = E.track(turn + k * 36 + 150, 0, 1e-9), a = px(cam, v[0] + yaw - 172, v[1], 1.13); if (a) F.dot(a[0], a[1], 14, C.sun, { glow: 24 }); }
        F.say('d2-0.1', 'd2.name-1.3', ['אפשר לשלוח', 'הרבה לוויינים'], { y: 450, s: 88, cs: [null, C.sun] }); F.term('d2.name-0.9', 'd2.name+4.4', 'קונסטלציה', ['קבוצת לוויינים', 'שמחלקת ביניהם את העבודה'], { y: 450, s: 116, ss: 50 }); F.sum(999, [['d2.name+4.8', 'לוויין אחד', '46', 'ימים'], ['d2.ten-1.2', 'עשרה לוויינים', '4.6', 'ימים']], { y: 460, step: 150, wide: 620, keep: true });
      } },
      { a: 'd3-0.4', draw: function () { F.photo('film/doves-earth.jpg', { z: [1.5, 1.7], x: 0.42, y: 0.78 }); F.shade('r', 0.8); F.say('d3-0.1', 'd3.shoe-1.7', ['יותר ממאה', 'לוויינים קטנים'], { y: 430, s: 88, cs: [C.sun] }); F.text('שני לוויינים של Planet יוצאים מתחנת החלל, 2014', 90, 930, { s: 38, w: 500, a: 'left', c: C.ink, al: F.io('d3.planet', null, 0.6) }); } },
      { a: 'd3.shoe-1.4', draw: function () { F.photo('film/doves-near.jpg', { z: [2.0, 2.2], x: 0.74, y: 0.86, move: [0, 0] }); F.shade('r', 0.8); F.say('d3.shoe-1.0', 999, ['כל אחד בגודל של', 'קופסת נעליים'], { y: 430, s: 80, cs: [null, C.sun] }); } },
      { a: 'd3.every-1.8', draw: function () {
        /* one long row of satellites; the Earth turns under it, and each satellite takes the strip beside the one before it */
        var c = [640, 560, 345], T = F.t - F.at('d3.every-1.8'), v0 = 9, yaw = 40 - v0 * T, cam = eyeOn(c, yaw, 10), n = Math.max(1, Math.ceil(v0 * T / 0.5)), W0 = [], i, w = yaw + 8 - 167.68, sick = Math.round((172 - 6 * (F.at('d3.fails') - F.at('d3.every-1.8'))) / 4), off = F.io('d3.fails-0.2', null, 0.4), gone = F.io('d3.end+0.3', null, 0.4), bad = null;
        for (i = 0; i < n; i++) W0.push(48 - 167.68 - i * 0.5); F.space(0.95); globe(cam, [yaw - 10, 8], 0.62); strips(cam, table('planet' + n, W0, 0), 62, { veil: 0.55, tint: 0.08 });
        for (i = 0; i < 90; i++) { var v = E.track((i * 4 + T * 6) % 360, w), a = px(cam, v[0], v[1], 1.05); if (!a) continue; if (i === sick) bad = a; F.dot(a[0], a[1], i === sick ? 7 + 6 * off : 7, i === sick && off > 0.5 ? C.coral : C.sun, { glow: 8 }); }
        if (bad) { ring(bad, 34, off * (1 - gone), C.coral, 6); F.tag('d3.fails', 'd3.end+0.4', 'התקלקל', [bad[0] - 34, bad[1] + 8], [bad[0] - 130, bad[1] + 70], { c: C.coral, s: 54 }); }
        F.sum('d3.end+0.4', [['d3.every-1.3', 'כל היבשה', 'כמעט כל יום', ''], ['d3.every+1.4', 'פיקסל', '3–4', 'מטרים'], ['d3.fails+0.2', 'נשארו', '100+', 'לוויינים']], { y: 430, step: 150, wide: 680, keep: true }); F.rule('d3.end+0.6', 999, ['לוויין אחד צריך לבחור.', 'צי יכול גם וגם.'], { s: 96, cs: [null, C.sun] });
      } },

      /* the four parts together, and the first demonstration */
      { a: 'r1-0.4', draw: function () { F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.2', null, 0.5), y: 480, lit: F.t < F.at('r1.two-0.3') ? 0 : F.t < F.at('r1.three-0.3') ? 1 : F.t < F.at('r1.four-0.3') ? 2 : 3, names: [['הטיסה הופכת', 'קו לתמונה'], ['פיקסל קטן:', 'המתנה ארוכה'], ['הצידה: כל שדה,', 'לא כל השדות'], ['צי:', 'גם וגם']] }, parts); } },
      { a: 'r2-0.4', draw: function () { F.space(); F.title('r2-0.2', 'r2.sim-0.2', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t5-broom', { w: 690, h: 388, a: 'r2.sim-0.1', st: function (t) { return { m: 'line', u: F.clamp((t - F.at('r2.sim+0.4')) / 5.92, 0, 0.62) }; }, box: [200, 90, 1504, 846], al: F.io('r2.sim', 'r2.guess-0.4', 0.6, 0.4) });
        F.text('כמה זמן לצלם 40 ק"מ של שדות?', 960, 420, { s: 78, w: 700, a: 'center', al: F.io('r2.guess-0.7', null, 0.5) }); [['r2.six-1.6', 'שנייה', 1480], ['r2.six-0.3', '6 שניות', 960], ['r2.six+1.0', 'דקה', 440]].forEach(function (q) { F.text(q[1], q[2], 660, { s: 120, w: 800, a: 'center', c: C.sun, al: F.io(q[0], null, 0.5) }); });
      } }
    ];
  }
});

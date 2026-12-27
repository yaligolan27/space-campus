/* Chapter 7, the opening: what the chapter is about, why it matters, why it is hard (far, fast, through the air), the one picture that answers it (a photo of cows from the window
   of a moving train in the evening: small lens, little light, a train that does not stop, a dusty window, and only what passes in front of it), the same five things with a satellite,
   where each topic stands in it, and only then a real riddle: an island that is smaller than a pixel. Voice alone: no music and no effects under words. */
FILM({
  name: 'למה קשה לצלם את כדור הארץ מהחלל',
  about: 'פתיחת פרק 7: למה חשוב לראות את כדור הארץ מהחלל, למה זה קשה, והתמונה שכל נושאי הפרק הם חלק ממנה: לצלם פרות בשדה מחלון של רכבת נוסעת, בערב',
  sources: ['Fleming, Lelievre: The Use of Landsat Imagery to Locate Uncharted Coastal Features on the Labrador Coast (1977)', 'NASA Landsat Science: Landsat Island', 'NASA, Earth in 4K (jsc2023m000111)', 'NASA jsc2000-04815 (Longhorn cattle, Rocket Park, Johnson Space Center)', 'NASA/Kim Shiflett, KSC-2014-1046 (a car on the runway of the Shuttle Landing Facility)', 'Contains modified Copernicus Sentinel data 2021 to 2024', 'USDA NAIP / USGS'],
  clips: {
    over: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1228.2, d: 14, credit: 'NASA' },
    erts: { url: 'https://images-assets.nasa.gov/video/GSFC_20120723_Landsat_m11051_ERTS_1973/GSFC_20120723_Landsat_m11051_ERTS_1973~orig.mp4', a: 141.6, d: 11, crop: '940:528:168:90', credit: 'NASA, 1973' },
    lsat: { url: 'https://images-assets.nasa.gov/video/LandsatLegacy-Ep1_H264/LandsatLegacy-Ep1_H264~orig.mp4', a: 65.9, d: 6.4, crop: '1476:830:230:130', credit: 'NASA' },
    cloudy: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1216.6, d: 9, credit: 'NASA' }
  },
  parts: [[0, '', ''], ['w1-0.4', 'פרק 7 · לווייני תצפית', 'למה זה חשוב'], ['h1-0.4', 'פרק 7 · לווייני תצפית', 'למה זה קשה'], ['h3-0.4', '', ''], ['b1-0.4', 'פרק 7 · לווייני תצפית', 'התשובה בתמונה אחת'],
    ['t1-0.3', 'פרק 7 · לווייני תצפית', 'מה נלמד בכל נושא'], ['e1-0.4', 'פרק 7 · לווייני תצפית', 'חידה: אי שקטן מפיקסל'], ['f1.first-0.5', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew, quiet seconds after] */
  rows: [
    ['o1', 'In six chapters we built a whole |satellite| satellite. It has an orbit, engines and electricity. It knows where it is facing, it does not get too hot, and it can talk to the ground. All of this was for one |moment| moment: the moment when light from the ground enters its |telescope| telescope.',
      'בשישה פרקים בנינו |satellite| לוויין שלם. יש לו מסלול, מנועים וחשמל. הוא יודע לאן הוא פונה, לא מתחמם מדי, ומדבר עם הקרקע. כל זה נועד |moment| לרגע אחד: הרגע שבו אור מהקרקע נכנס |telescope| אל הטלסקופ שלו.', 1.3],
    ['o2', 'This is |title| chapter seven: satellites that look at the Earth. We will find out what a satellite |sees| sees from space, what |decides| decides how small a thing it can see, and how it sees through |clouds| clouds, and even at night.',
      'זה |title| פרק 7: לווייני תצפית וחישה מרחוק. נגלה |sees| מה לוויין רואה מהחלל, |decides| מה קובע כמה קטנים הדברים שהוא יכול לראות, ואיך הוא רואה |clouds| דרך עננים, ואפילו בלילה.', 1.5],
    ['w1', 'Why does it matter? Because from up there you can see what nobody on the ground has seen |yet| yet. Which field is starting to |dry| dry out. Where the |fire| fire is, behind its own smoke. Which streets are under |water| water, while the clouds are still over the city. And all of it in one |picture| picture, without sending anybody there.',
      'למה זה חשוב? כי מלמעלה אפשר לראות דברים |yet| שאף אחד על הקרקע עוד לא ראה. איזה שדה |dry| מתחיל להתייבש. איפה |fire| האש, מאחורי העשן שלה. אילו רחובות |water| מוצפים, כשהעננים עדיין מעל העיר. והכול |picture| בתמונה אחת, בלי לשלוח לשם אף אחד.', 1.4],
    ['h1', 'And it is not easy. The satellite is seven hundred |kilometres| kilometres above the ground. From there, a whole |car| car is as small as a grain of |rice| rice that lies one kilometre away from you.',
      'וזה לא קל. הלוויין נמצא |kilometres| 700 קילומטרים מעל הקרקע. משם, |car| מכונית שלמה נראית קטנה כמו |rice| גרגר אורז שמונח במרחק קילומטר מכם.', 1.6],
    ['h2', 'And the satellite never stands |still| still. The ground runs under it at almost seven |kilometres| kilometres every second. So every point on the ground is in front of the camera for less than a |thousandth| thousandth of a second. And on the way up, its light has to cross the |air| air. And often, there is a |cloud| cloud in the way.',
      'והלוויין אף פעם לא |still| עומד במקום. הקרקע רצה מתחתיו, כמעט |kilometres| 7 קילומטרים בכל שנייה. לכן כל נקודה על הקרקע נמצאת מול המצלמה |thousandth| פחות מאלפית שנייה. ובדרך למעלה, האור שלה חייב לעבור |air| דרך האוויר. ולא פעם, |cloud| ענן עומד בדרך.', 1.5],
    ['h3', 'So the chapter has two questions. |q1| What does a satellite see from space? |q2| And what decides how small a thing it can see?',
      'אלה שתי השאלות של הפרק. |q1| מה לוויין רואה מהחלל? |q2| ומה קובע כמה פרטים הוא יכול לראות?', 1.9],
    ['b1', 'One picture answers both. It is evening, and you are on a |train| train. In a field outside there are some |cows| cows, and you want to take a photo of them with your |phone| phone. What can go wrong? The lens of the phone is |small| small, so a cow that stands far away becomes a brown |spot| spot. There is little |light| light, and the train is moving, so the photo is dark, or |smeared| smeared. The window is |dusty| dusty, so everything looks grey. And you can only take a photo of what passes in front of your |window| window.',
      'תמונה אחת עונה על שתיהן. ערב, ואתם נוסעים |train| ברכבת. בשדה שבחוץ עומדות |cows| כמה פרות, ואתם רוצים לצלם אותן |phone| בטלפון. מה יכול להשתבש? העדשה של הטלפון |small| קטנה, ולכן פרה שעומדת רחוק הופכת |spot| לכתם חום. יש |light| מעט אור, והרכבת נוסעת, ולכן התמונה חשוכה, |smeared| או מרוחה. החלון |dusty| מאובק, ולכן הכול נראה אפור. ואפשר לצלם רק מה שעובר |window| מול החלון שלכם.', 1.6],
    ['b2', 'And when it is completely |dark| dark outside, you see nothing at all, unless you bring your own |light| light. Now notice one more thing. A better lens will not help, if the |dirty| window is dirty. A clean window will not help, if the photo is |smeared| smeared. The |weakest| weakest part decides what you see in the picture.',
      'וכשבחוץ |dark| חושך מוחלט, לא רואים כלום, אלא אם מביאים |light| אור משלכם. ועכשיו שימו לב לעוד דבר. עדשה טובה יותר לא תעזור, |dirty| אם החלון מלוכלך. חלון נקי לא יעזור, |smeared| אם התמונה מרוחה. החלק |weakest| החלש ביותר קובע מה רואים בתמונה.', 2.6],
    ['b3', 'A satellite has exactly the |same| same problems. Its lens is a |mirror| mirror, only twenty centimetres wide. The train is its |orbit| orbit. The dusty window is the |air| air, and the clouds. What passes in front of the window is one |strip| strip of ground, sixty kilometres wide. And in the dark, another kind of satellite brings its own light. It is called |radar| radar.',
      'ללוויין יש |same| בדיוק אותן בעיות. העדשה שלו היא |mirror| מראה ברוחב 20 סנטימטרים בלבד. הרכבת היא |orbit| המסלול שלו. החלון המאובק הוא |air| האוויר, והעננים. מה שעובר מול החלון הוא |strip| פס אחד של קרקע, ברוחב 60 קילומטרים. ובחושך, לוויין מסוג אחר מביא איתו אור משלו. קוראים לזה |radar| מכ"ם.', 1.8],
    ['t1', 'Every topic in this chapter is a |part| part of this picture. |n1| First, the light itself, and what its colours tell us about a field. |n2| Second, the lens: how small a thing we can see. |n3| Third, the train that never stops, and how to get a clean picture in such a short moment. |n4| Fourth, the window: what the air does to the picture. |n5| Fifth, the tracks: how to cover the whole world, strip after strip. |n6| And sixth, the light we bring with us, to see at night and through clouds.',
      'כל נושא בפרק הוא |part| חלק מהתמונה הזאת. |n1| הנושא הראשון הוא האור עצמו, ומה הצבעים שלו מספרים על השדה. |n2| השני הוא העדשה: כמה קטנים הדברים שאפשר לראות. |n3| השלישי הוא הרכבת שלא עוצרת, ואיך מקבלים תמונה נקייה ברגע כל כך קצר. |n4| הרביעי הוא החלון: מה האוויר עושה לתמונה. |n5| החמישי הוא המסילה: איך מכסים את כל העולם, פס אחרי פס. |n6| והשישי הוא האור שמביאים איתנו, כדי לראות בלילה ודרך עננים.', 1.4],
    ['e1', 'And now, a riddle. In the nineteen |seventies| seventies, Betty |fleming| Fleming, a researcher in Canada, was looking for things that are not on any |map| map. She did not go out to sea. She looked at pictures from |landsat| Landsat one, the first satellite that was built to photograph the continents. And there, in the open sea, twenty kilometres from the coast, a few points were too |bright| bright.',
      'ועכשיו, חידה. בשנות |seventies| ה-70 חיפשה Betty |fleming| Fleming, חוקרת מקנדה, דברים |map| שלא מופיעים באף מפה. היא לא יצאה לים. היא עברה על תמונות |landsat| של Landsat 1, הלוויין הראשון שנבנה כדי לצלם את היבשות. ושם, בלב הים, 20 קילומטרים מהחוף, היו כמה נקודות |bright| בהירות מדי.', 1.5],
    ['e2', 'In nineteen seventy-six, a team went there to |check| check, and found a |rock| rock, forty-five metres long. They named it after the satellite: Landsat |island| Island. But here is the strange part. Every pixel in those pictures was |eighty| eighty metres wide. The island is |smaller| smaller than one pixel. So |how| how did the satellite find it?',
      'ב-1976 הגיע לשם צוות |check| כדי לבדוק, ומצא |rock| סלע שאורכו 45 מטרים. קראו לו על שם הלוויין: |island| האי לנדסאט. אבל יש כאן משהו מוזר. רוחבו של כל פיקסל בתמונות האלה היה |eighty| 80 מטרים. האי |smaller| קטן מפיקסל אחד. אז |how| איך הלוויין מצא אותו?', 2.6],
    ['f1', 'At the end of the chapter |back| we will come back to this island, and you will have the |answer| answer. And now, |first| to the first topic. The light that comes back from a field has more in it than our eyes can see. So what does a field look like, in a colour that |nobody| nobody has ever seen?',
      'בסוף הפרק |back| נחזור אל האי הזה, ותהיה לכם |answer| תשובה. ועכשיו |first| לנושא הראשון. באור שחוזר מהשדה יש יותר ממה שהעיניים שלנו רואות. אז איך נראה שדה, בצבע |nobody| שאף אחד מעולם לא ראה?', 1.2]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, D = Math.PI / 180, GREY = '#b9c9e2', made = {};
    function ring(p, r, al, c, w) { if (al <= 0) return; X.save(); X.globalAlpha *= al; X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); X.restore(); }
    function sat(x, y, dist, more, o) { var u = F.t; F.sat(Object.assign({ stars: 0, sat: Object.assign({ wing: 44 }, o), q: S.mul(S.turn([0, 0, 1], -20 + (0.12 * u) % 360), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.3 }, more)); }

    /* ---- one photograph, and what can spoil it. c: [x, y, w, h] in the pixels of the picture; o: { spot: details across, smear: pixels, dark, grey: 0 to 1, eve: evening light } ---- */
    var ALL = [0, 0, 2400, 1355], HALF = [1960, 520, 440, 248], HARBOUR = [120, 20, 480, 271], FARM = [240, 120, 900, 508];
    function shot(name, c, o) {
      var key = name + JSON.stringify([c, o]), im, a, g, W = 1600, H = Math.round(W * c[3] / c[2]), i, l, r; if (made[key]) return made[key]; im = F.img(name); if (!im) return null; o = o || {};
      function sheet(w, h) { var q = document.createElement('canvas'); q.width = w; q.height = h; q.g = q.getContext('2d'); q.g.imageSmoothingQuality = 'high'; return q; }
      a = sheet(W, H); g = a.g;
      if (o.spot) { l = im; r = c; for (i = 620; i > o.spot; i /= 2) { var s = sheet(Math.round(i), Math.round(i * H / W)); s.g.drawImage(l, r[0], r[1], r[2], r[3], 0, 0, s.width, s.height); l = s; r = [0, 0, s.width, s.height]; } g.drawImage(l, r[0], r[1], r[2], r[3], 0, 0, W, H); }
      else if (o.smear) for (i = 0; i < 30; i++) { g.globalAlpha = 1 / (i + 1); g.drawImage(im, c[0] + (i / 29 - 0.5) * o.smear, c[1], c[2], c[3], 0, 0, W, H); }
      else g.drawImage(im, c[0], c[1], c[2], c[3], 0, 0, W, H); g.globalAlpha = 1;
      if (o.eve) { g.globalCompositeOperation = 'multiply'; l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#8d92c6'); l.addColorStop(0.42, '#f4b98a'); l.addColorStop(0.62, '#d9a684'); l.addColorStop(1, '#8a7c88'); g.fillStyle = l; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
      if (o.dark) { g.fillStyle = 'rgba(5,8,22,' + o.dark + ')'; g.fillRect(0, 0, W, H); l = sheet(310, Math.round(310 * H / W)); r = l.g.createImageData(l.width, l.height); for (i = 0; i < l.width * l.height; i++) { var v = F.rnd(i % 997, Math.floor(i / 997)), n = v < 0.5 ? 0 : 255; r.data[4 * i] = n; r.data[4 * i + 1] = n * 0.9; r.data[4 * i + 2] = n; r.data[4 * i + 3] = 90 * Math.abs(v - 0.5); } l.g.putImageData(r, 0, 0); g.drawImage(l, 0, 0, W, H); }
      if (o.lamp) { l = g.createRadialGradient(W * 0.4, H * 0.62, H * 0.1, W * 0.4, H * 0.62, H * 0.6); l.addColorStop(0, 'rgba(3,5,14,0)'); l.addColorStop(1, 'rgba(3,5,14,.97)'); g.fillStyle = l; g.fillRect(0, 0, W, H); }
      if (o.grey) { g.fillStyle = 'rgba(196,192,186,' + o.grey + ')'; g.fillRect(0, 0, W, H); for (i = 0; i < 90; i++) { g.fillStyle = 'rgba(' + (F.rnd(i, 9) < 0.5 ? '92,84,74' : '236,232,224') + ',' + (0.08 + 0.2 * F.rnd(i, 3)) + ')'; g.beginPath(); g.ellipse(F.rnd(i, 1) * W, F.rnd(i, 2) * H, 4 + 26 * F.rnd(i, 4), 3 + 12 * F.rnd(i, 5), 3 * F.rnd(i, 6), 0, 7); g.fill(); } }
      return made[key] = a;
    }
    /* a finished picture, filling a box */
    function put(a, b, al, k, ox, oy) { if (!a || al <= 0) return; k = k || 1; var z = Math.max(b[2] / a.width, b[3] / a.height) * k, w = a.width * z, h = a.height * z; X.save(); X.globalAlpha *= al == null ? 1 : al; X.imageSmoothingQuality = 'high'; X.drawImage(a, b[0] - (w - b[2]) * (ox == null ? 0.5 : ox), b[1] - (h - b[3]) * (oy == null ? 0.5 : oy), w, h); X.restore(); }
    function cut(b, r, fn) { X.save(); X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.clip(); fn(); X.restore(); }
    var EVE = { eve: 1 }, SPOT = { eve: 1, spot: 30 }, DARK = { eve: 1, dark: 0.66 }, SMEAR = { eve: 1, smear: 150 }, DUSTY = { eve: 1, grey: 0.62 };
    /* the field outside, seen from a train that moves: poles run past, near the window */
    function field(b, pan, o) {
      o = o || {}; var z = o.z || 1.8; put(shot('film/cows.jpg', [0, 0, 2400, 1431], EVE), b, 1, z, pan, 0.72); if (o.dust > 0) put(shot('film/cows.jpg', [0, 0, 2400, 1431], DUSTY), b, o.dust, z, pan, 0.72);
      var T = 3.1, u = (F.t % T) / T, x = b[0] + b[2] * (1.5 - 9 * u), g; if (!o.still && x > b[0] - 200 && x < b[0] + b[2] + 200) { g = X.createLinearGradient(x - 80, 0, x + 80, 0); g.addColorStop(0, 'rgba(12,12,26,0)'); g.addColorStop(0.5, 'rgba(12,12,26,.72)'); g.addColorStop(1, 'rgba(12,12,26,0)'); X.fillStyle = g; X.fillRect(x - 80, b[1], 160, b[3]); }
      /* night outside, and a light of your own */
      if (o.night > 0) { var q = [b[0] + b[2] * 0.42, b[1] + b[3] * 0.66], R = b[2] * 1.1; g = X.createRadialGradient(q[0], q[1], b[2] * 0.09, q[0], q[1], R); var h = 1 - 0.96 * (o.lamp || 0); g.addColorStop(0, 'rgba(3,5,14,' + 0.97 * h + ')'); g.addColorStop(0.09, 'rgba(3,5,14,' + (0.97 - 0.7 * (o.lamp || 0)) + ')'); g.addColorStop(0.2, 'rgba(3,5,14,.97)'); g.addColorStop(1, 'rgba(3,5,14,.99)'); X.save(); X.globalAlpha *= o.night; X.fillStyle = g; X.fillRect(b[0], b[1], b[2], b[3]); X.restore(); }
    }
    var WIN = [96, 196, 1010, 700], PHONE = [1172, 530, 620, 350];
    function carriage(pan, o) {
      var shake = 1.6 * Math.sin(F.t * 15) * Math.sin(F.t * 2.3), b = [WIN[0], WIN[1] + shake, WIN[2], WIN[3]], g; F.fill('#0b0f1d'); g = X.createRadialGradient(600, 560, 300, 600, 560, 1200); g.addColorStop(0, 'rgba(214,150,110,' + 0.3 * (1 - (o.night || 0)) + ')'); g.addColorStop(1, 'rgba(214,150,110,0)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
      cut(b, 54, function () { field(b, pan, o); g = X.createLinearGradient(b[0], b[1], b[0] + b[2], b[1] + b[3]); g.addColorStop(0.2, 'rgba(255,255,255,0)'); g.addColorStop(0.3, 'rgba(255,255,255,.07)'); g.addColorStop(0.42, 'rgba(255,255,255,.07)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(b[0], b[1], b[2], b[3]); });
      X.save(); X.lineWidth = 26; X.strokeStyle = '#1c2236'; X.beginPath(); X.roundRect(b[0] - 12, b[1] - 12, b[2] + 24, b[3] + 24, 64); X.stroke(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.2)'; X.beginPath(); X.roundRect(b[0] - 25, b[1] - 25, b[2] + 50, b[3] + 50, 76); X.stroke(); X.restore();
    }
    /* the phone, and the photo it took. list: [[from, until, picture], ...] */
    function phone(al, list) {
      if (al <= 0) return; var b = PHONE.slice(), i = 18; b[1] += 60 * (1 - al); X.save(); X.globalAlpha *= al; X.fillStyle = '#05070f'; X.beginPath(); X.roundRect(b[0] - i, b[1] - i, b[2] + 2 * i, b[3] + 2 * i, 54); X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.55)'; X.stroke();
      cut(b, 36, function () { X.fillStyle = '#000'; X.fillRect(b[0], b[1], b[2], b[3]); list.forEach(function (l) { put(l[2], b, F.io(l[0], l[1], 0.35, 0.35)); }); }); X.restore();
    }
    /* ---- the island: Sentinel-2 at ten metres a point, seen again in points of another size ---- */
    var isle = {};
    function sea(p, al, box, more) {
      if (al <= 0) return; var im = F.img('ground/see-island'), k = 'p' + p, a, g, i, n = Math.round(132 * 10 / p), m = Math.round(96 * 10 / p), d, s, z; if (!im) return;
      if (!isle[k]) { a = document.createElement('canvas'); a.width = 132; a.height = 96; g = a.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 132, 96, 0, 0, 132, 96); s = g.getImageData(0, 0, 132, 96).data; a = document.createElement('canvas'); a.width = n; a.height = m; g = a.getContext('2d'); d = g.createImageData(n, m);
        for (i = 0; i < n * m; i++) { var x0 = (i % n) * p / 10, y0 = Math.floor(i / n) * p / 10, q = 0, c = 0, x, y; for (y = Math.floor(y0); y < Math.min(96, y0 + p / 10); y++) for (x = Math.floor(x0); x < Math.min(132, x0 + p / 10); x++) { q += s[4 * (y * 132 + x)]; c++; } q = q / Math.max(1, c); z = F.clamp((q - 62) / (p > 40 ? 26 : 150)); d.data[4 * i] = 10 + 245 * z; d.data[4 * i + 1] = 22 + 228 * z; d.data[4 * i + 2] = 44 + 186 * z; d.data[4 * i + 3] = 255; } g.putImageData(d, 0, 0); isle[k] = a; }
      X.save(); X.globalAlpha *= al; X.imageSmoothingEnabled = false; X.drawImage(isle[k], box[0], box[1], box[2], box[3]); X.restore();
    }
    var TOPICS = [[['צבע שהעין', 'לא רואה'], 't1.n1'], [['כמה קטן', 'אפשר לראות'], 't1.n2'], [['תמונה טובה,', 'לא רק חדה'], 't1.n3'], [['האוויר', 'שבדרך'], 't1.n4'], [['לכסות את', 'כל העולם'], 't1.n5'], [['לראות', 'בלי שמש'], 't1.n6']];

    return [
      /* ---- where we are in the course: a whole satellite, and what it was built for ---- */
      { a: 0, fi: 0.9, draw: function () { F.clip('over', { speed: 0.5 }); F.shade('r', 0.6); sat(620, 520, 8.4); F.say(0.6, 'o1.moment-0.5', ['הלוויין שלנו:', 'שלם'], { y: 440, s: 96, cs: [null, C.sun] }); } },
      { a: 'o1.moment-0.7', fi: 0.9, draw: function () {
        var u = F.t - F.at('o1.moment'), li = F.go('o1.moment', 'o1.telescope+0.2');
        F.sat({ under: [-100, 38, 200, 700], stars: 0.8, clouds: 0.35, sat: { open: 1, wing: 0, glow: { camera: li > 0.95 ? '#ffd98a' : null } }, cam: { yaw: 24 + u * 0.5, pitch: 17, dist: 9.6, fov: 34, at: [0, 0, 0.7], shift: [-0.2, -0.05] }, sun: [0.2, 0.55, -0.75], shine: 0.9, amb: 0.3,
          over: function (c, cam) { [-0.3, -0.1, 0.1, 0.3].forEach(function (k, i) { var p = F.clamp(li * 1.3 - i * 0.08), a = [k * 1.6, 0.1, 6.4], b = [k * 0.4, 0, 1.15]; if (p > 0) S.path(c, cam, [a, S.add(a, S.add(b, a, -1), p)], '#ffd98a', 2.4); }); } });
        F.say('o1.moment-0.1', 999, ['הרגע שבו אור', 'מהקרקע', 'נכנס לטלסקופ'], { y: 400, s: 84, cs: [null, null, C.sun] });
      } },
      { a: 'o2-0.4', fi: 1, draw: function () {
        F.photo('ch7/river-plume', { z: [1.04, 1.12], x: 0.4, dim: 0.16, shade: 'r', deep: 0.78 }); F.title('o2-0.1', 999, 'פרק 7', ['לווייני תצפית', 'וחישה מרחוק'], { y: 330, s: 118 });
        F.say('o2.sees-0.4', 999, ['מה לוויין רואה מהחלל,'], { y: 640, s: 56, w: 500 }); F.say('o2.decides-0.2', 999, ['כמה קטנים הדברים שהוא רואה,'], { y: 720, s: 56, w: 500 }); F.say('o2.clouds-1.6', 999, ['ואיך רואים דרך עננים ובלילה'], { y: 800, s: 56, w: 600, c: C.sun });
      } },
      /* ---- why it matters: three things that were seen first from above ---- */
      { a: 'w1-0.5', fi: 1, draw: function () { F.clip('over', { from: 7, speed: 0.5 }); F.shade('r', 0.66); F.say('w1.yet-3.2', 999, ['מלמעלה רואים', 'מה שעוד לא רואים', 'מהקרקע'], { y: 400, s: 80, cs: [null, C.sun] }); } },
      { a: 'w1.dry-1.9', fi: 0.9, draw: function () { F.photo('ch7/red-fields', { z: [1.05, 1.12], x: 0.4 }); F.shade('r', 0.93); F.say('w1.dry-1.7', 999, ['איזה שדה', 'מתחיל להתייבש'], { y: 460, s: 92, cs: [null, C.sun] }); } },
      { a: 'w1.fire-1.0', fi: 0.9, draw: function () {
        /* the same minute: what the eye sees, and what a wave that passes smoke sees */
        var im = F.img('ground/see-fire'), g = F.go('w1.fire+0.4', 'w1.fire+1.9', 'io'), k = 1.02 + 0.03 * F.lin('w1.fire-1', 'w1.water'), w = 1920 * k, h = 1200 * k, x0 = 960 - w / 2, y0 = 540 - h * 0.46, e = 1920 * (1 - g);
        if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, 0, 0, 640, 400, x0, y0, w, h); if (g > 0) { X.save(); X.beginPath(); X.rect(e, 0, 1920 - e, 1080); X.clip(); X.drawImage(im, 0, 400, 640, 400, x0, y0, w, h); X.restore(); if (g < 1) { X.fillStyle = '#fff'; X.fillRect(e - 3, 0, 6, 1080); } } } F.shade('r', 0.8);
        F.say('w1.fire-0.8', 'w1.water-1.4', ['איפה האש,', 'מאחורי העשן'], { y: 460, s: 92, cs: [null, C.coral] });
      } },
      { a: 'w1.water-1.3', fi: 0.9, draw: function () {
        var on = F.at('w1.water+1.0'), g = F.go('w1.water+1.0', 'w1.water+2.4'), c = [600, 560, 390];
        F.space(); F.window(c, function () { F.sim('t6-flood', { st: function (t) { return { t: -15, show: t < on ? 'eye' : 'new' }; }, crop: [22, 14, 298, 298], box: [c[0] - 395, c[1] - 395, 790, 790] }); put(shot('ground/see-flood', [67, 346, 346, 346]), [c[0] - 395, c[1] - 395, 790, 790], 1 - g); }, {});
        F.say('w1.water-1.1', 999, ['אילו רחובות', 'מוצפים'], { y: 440, s: 92, cs: [null, C.ice] }); F.say('w1.water+1.2', 999, ['גם מתחת לעננים'], { y: 680, s: 64, w: 600 });
      } },
      { a: 'w1.picture-1.0', fi: 0.9, draw: function () { F.clip('over', { from: 9, speed: 0.4 }); F.shade('r', 0.6); sat(620, 520, 8.4); F.say('w1.picture-0.8', 999, ['הכול', 'בתמונה אחת'], { y: 460, s: 100, cs: [null, C.sun] }); } }
,
      /* ---- why it is hard: small and far, fast, and through the air ---- */
      { a: 'h1-0.5', fi: 1, draw: function () {
        var u = F.t - F.at('h1'), l = F.go('h1.kilometres-0.6', 'h1.kilometres+0.8');
        F.sat({ under: [-100, 38, 200, 700], stars: 0.8, clouds: 0.4, sat: { wing: 0 }, cam: { yaw: 24 + u * 0.6, pitch: 12, dist: 15, fov: 34, at: [0, 0, 2.2], shift: [-0.2, -0.02] }, sun: [0.2, 0.55, -0.75], shine: 0.9, amb: 0.26,
          over: function (c, cam) { S.path(c, cam, [[0, 0, 1.1], [0, 0, 1.1 + 9 * l]], C.sun, 2.4, [7, 6]); } });
        F.num('h1.kilometres-0.3', 999, '700', 'קילומטרים', { y: 540, s: 220, us: 64 });
      } },
      { a: 'h1.car-1.2', fi: 0.9, draw: function () {
        var A = [1380, 470, 268], B = [560, 470, 268], r = F.io('h1.rice-1.4', null, 0.7), u = F.t - F.at('h1.car'); F.space(); F.port('film/car.jpg', A, { z: 1.04 + 0.01 * u, x: 0.52, y: 0.62 });
        F.text('מכונית', A[0], A[1] + 350, { s: 70, w: 800, a: 'center' }); F.text('ממרחק 700 ק"מ', A[0], A[1] + 424, { s: 54, w: 600, a: 'center', c: C.sun });
        if (r > 0) { X.save(); X.globalAlpha *= r; F.window(B, function () { var g = X.createRadialGradient(B[0] - 80, B[1] - 120, 30, B[0], B[1], 380); g.addColorStop(0, '#33415f'); g.addColorStop(1, '#0a1226'); X.fillStyle = g; X.fillRect(B[0] - 270, B[1] - 270, 540, 540);
          F.scene3(function (c) { var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 20 + 2 * u, pitch: 26, dist: 9, fov: 26, at: [0, 0, 0], shift: [(B[0] - 960) / 1920, (B[1] - 540) / 1080] }), q = S.mul(S.turn([0, 0, 1], 38), S.turn([0, 1, 0], 90)); S.draw(c, { cam: cam, items: [{ m: 'ball', M: S.mat([0, 0, 0], q, [0.34, 0.31, 1.12]), sz: [1, 1, 1], c: '#f4ecd6', r: 0.5 }], sun: [0.5, 0.4, -0.8], shine: 0.35, amb: 0.42, shadow: 0 }); }); }, {});
          F.text('גרגר אורז', B[0], B[1] + 350, { s: 70, w: 800, a: 'center' }); F.text('ממרחק קילומטר', B[0], B[1] + 424, { s: 54, w: 600, a: 'center', c: C.sun }); F.text('=', 970, B[1] + 50, { s: 170, w: 800, a: 'center', c: C.sun }); X.restore(); }
      } },
      { a: 'h2-0.4', fi: 0.9, draw: function () {
        /* the ground runs, and one point of it is in front of the camera for a moment */
        var p = F.io('h2.thousandth-3.4', null, 0.6), x = 620, T = 1.5, k = (F.t % T) / T, on = k > 0.46 && k < 0.54; F.clip('over', { speed: 0.9 }); F.shade('r', 0.72);
        F.say('h2-0.1', 'h2.kilometres-1.7', ['הלוויין אף פעם', 'לא עומד'], { y: 460, s: 92, cs: [null, C.sun] }); F.num('h2.kilometres-1.4', 'h2.thousandth-3.7', '7', ['קילומטרים', 'בכל שנייה'], { y: 540, s: 250, us: 68 });
        if (p > 0) { X.save(); X.globalAlpha *= p; X.fillStyle = 'rgba(255,217,138,' + (on ? 0.95 : 0.5) + ')'; X.fillRect(130, 536, 880, on ? 9 : 5); X.restore(); ring([x, 300 + 480 * k], 30, p * Math.min(1, 6 * k, 6 * (1 - k)), on ? C.sun : C.w, on ? 9 : 5); F.dot(x, 300 + 480 * k, on ? 13 : 7, on ? C.sun : C.w, { al: p * Math.min(1, 6 * k, 6 * (1 - k)), glow: on ? 60 : 0 }); }
        F.say('h2.thousandth-3.3', 999, ['כל נקודה מול המצלמה', 'פחות מאלפית שנייה'], { y: 460, s: 72, cs: [null, C.sun] });
      } },
      { a: 'h2.air-2.6', fi: 0.9, draw: function () { F.photo('ch7/blue-air', { z: [1.06, 1.12], x: 0.4, y: 0.7, b: 'h2.cloud' }); F.shade('r', 0.55); F.say('h2.air-2.0', 999, ['האור צריך לעבור', 'דרך האוויר'], { y: 420, s: 84, cs: [null, C.ice] }); } },
      { a: 'h2.cloud-1.0', fi: 0.8, draw: function () { F.clip('cloudy', { speed: 0.6 }); F.shade('r', 0.86); F.say('h2.cloud-0.8', 999, ['ולא פעם', 'ענן עומד בדרך'], { y: 460, s: 88 }); } },
      { a: 'h3-0.4', fi: 0.9, draw: function () {
        F.photo('ch7/atoll', { z: [1.32, 1.42], x: 1, y: 0.5, dim: 0.34, shade: 'r', deep: 0.7 }); F.text('שתי השאלות של הפרק', 1790, 250, { s: 52, w: 600, c: C.sun, al: F.io('h3', null, 0.6) });
        [['h3.q1', '1', 'מה לוויין רואה', 'מהחלל?'], ['h3.q2', '2', 'ומה קובע כמה', 'פרטים הוא רואה?']].forEach(function (g, i) { var p = F.io(g[0] + '-0.15', null, 0.7), y = 440 + i * 280; F.text(g[1], 1790, y + 36, { s: 150, w: 800, c: C.sun, al: p }); F.text(g[2], 1650, y - 14, { s: 84, w: 800, al: p }); F.text(g[3], 1650, y + 86, { s: 84, w: 800, al: p }); });
      } },
      /* ---- a photo of cows, from a train, in the evening ---- */
      { a: 'b1-0.5', fi: 1, draw: function () {
        var pan = F.lin('b1', 'b2.end'), dust = F.io('b1.dusty-0.3', 'b2.dark-0.4', 0.7, 0.4) + F.io('b2.dirty-2.2', 'b2.smeared-2.7', 0.6, 0.4), night = F.io('b2.dark-1.0', 'b2.dirty-2.6', 1.0, 0.8), lamp = F.io('b2.light-0.5', null, 0.5), W = { y: 350, s: 74 }, cow = 'film/cows.jpg';
        carriage(pan, { dust: dust, night: night, lamp: lamp });
        phone(F.eo(F.io('b1.phone-1.6', null, 0.7)), [['b1.phone-1.6', 'b2.dirty', shot(cow, ALL, EVE)], ['b1.small+0.3', 'b1.light-0.5', shot(cow, ALL, SPOT)], ['b1.light-0.4', 'b1.smeared-1.0', shot(cow, ALL, DARK)], ['b1.smeared-1.2', 'b1.dusty-0.5', shot(cow, ALL, SMEAR)], ['b1.dusty-0.3', 'b1.window-1.4', shot(cow, ALL, DUSTY)], ['b1.window-1.4', 'b2.dark-0.3', shot(cow, HALF, EVE)], ['b2.dark-0.9', 'b2.light-0.2', shot(cow, ALL, { eve: 1, dark: 0.97 })], ['b2.light-0.4', 'b2.dirty-2.2', shot(cow, ALL, { eve: 1, lamp: 1 })], ['b2.dirty-2.4', 'b2.smeared-2.3', shot(cow, ALL, DUSTY)], ['b2.smeared-2.5', null, shot(cow, ALL, SMEAR)]]);
        F.say('b1', 'b1.train-1.0', ['תמונה אחת'], { y: 440, s: 100 }); F.say('b1.train-0.6', 'b1.cows-0.6', ['ערב,', 'ואתם ברכבת'], W); F.say('b1.cows-0.3', 'b1.phone-1.6', ['פרות בשדה'], { y: 380, s: 92 }); F.say('b1.phone-1.3', 'b1.small-0.5', ['מצלמים בטלפון.', 'מה ישתבש?'], Object.assign({ cs: [null, C.sun] }, W));
        [['small', 'light-0.6', 'עדשה קטנה:', 'פרה היא כתם חום'], ['light', 'smeared-1.9', 'מעט אור:', 'התמונה חשוכה'], ['smeared', 'dusty-0.5', 'הרכבת נוסעת:', 'התמונה מרוחה', 1.6], ['dusty', 'window-3.6', 'חלון מאובק:', 'הכול אפור'], ['window', null, 'רואים רק מה', 'שעובר מול החלון', 3.3]].forEach(function (w) { F.say('b1.' + w[0] + '-' + (w[4] || 0.3), w[1] ? 'b1.' + w[1] : 'b2.dark-1.2', [w[2], w[3]], Object.assign({ cs: [null, C.sun] }, W)); });
        F.say('b2.dark-0.9', 'b2.light-0.7', ['חושך:', 'לא רואים כלום'], Object.assign({ cs: [null, C.sun] }, W)); F.say('b2.light-0.4', 'b2.dirty-2.8', ['אלא אם מביאים', 'אור משלכם'], Object.assign({ cs: [null, C.sun] }, W)); F.say('b2.dirty-2.4', 'b2.smeared-2.9', ['עדשה טובה,', 'אבל חלון מלוכלך'], Object.assign({ cs: [null, C.coral] }, W)); F.say('b2.smeared-2.6', 'b2.weakest-0.7', ['חלון נקי,', 'אבל תמונה מרוחה'], Object.assign({ cs: [null, C.coral] }, W));
        F.rule('b2.weakest-0.4', 'b3-0.7', ['החלק החלש ביותר', 'קובע מה רואים בתמונה'], { s: 104, cs: [C.sun] });
      } }
,
      /* ---- the same five things with a satellite: the train on the right, the satellite on the left ---- */
      { a: 'b3-0.6', fi: 1, draw: function () {
        var A = [1370, 480, 286], B = [550, 480, 286], cow = 'film/cows.jpg', box = function (c) { return [c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2]]; }, u = F.t - F.at('b3'), mid = [440, 0, 1431, 1431];
        var L = [['b3', 'הרכבת', 'הלוויין'], ['b3.mirror-0.9', 'עדשה קטנה', 'מראה של 20 ס"מ'], ['b3.orbit-0.9', 'הרכבת נוסעת', 'המסלול'], ['b3.air-1.4', 'חלון מאובק', 'אוויר ועננים'], ['b3.strip-2.4', 'מה שעובר בחלון', 'פס של 60 ק"מ'], ['b3.radar-4.4', 'פנס בחושך', 'מכ"ם']];
        F.space(); function al(i) { return F.io(L[i][0] + (i ? '' : '-0.6'), i < 5 ? L[i + 1][0] : null, 0.45, 0.45); }
        F.window(A, function () { var b = box(A), wide = [A[0] - 420, A[1] - 290, 840, 580];
          field(wide, 0.2 + 0.03 * u, {}); put(shot(cow, mid, { eve: 1, spot: 17 }), b, al(1)); put(shot(cow, mid, { eve: 1, smear: 170 }), b, al(2)); put(shot(cow, mid, DUSTY), b, al(3)); if (al(4) > 0) { X.save(); X.globalAlpha *= al(4); field(wide, F.lin('b3.strip-2.4', 'b3.radar-4.0'), {}); X.restore(); } if (al(5) > 0) { X.save(); X.globalAlpha *= al(5); field(wide, 0.2, { night: 1, lamp: 1, still: true }); X.restore(); }
        }, { c: C.w });
        F.window(B, function () { var b = box(B), h = 'ground/see-harbor', f = 'ground/farm-1km', m;
          F.clip('over', { speed: 0.5 }); if (al(0) > 0) { X.save(); X.globalAlpha *= al(0); sat(B[0], B[1], 12.5); X.restore(); }
          put(shot(h, [180, 20, 440, 440], { spot: 24 }), b, al(1)); put(shot(f, [380, 0, 1000, 1000], { smear: 90 }), b, al(2)); put(shot(f, [380, 0, 1000, 1000], { grey: 0.66 }), b, al(3)); m = al(4); if (m > 0) { X.save(); X.globalAlpha *= m; F.sim('t5-broom', { st: function (t) { return { m: 'line', u: F.clamp(F.lin ? (t - F.at('b3.strip-2.4')) / 5 : 0) }; }, crop: [6, 20, 246, 246], box: b }); X.restore(); } put(shot('ground/see-radar', [0, 346, 346, 346], {}), b, al(5));
        }, { c: C.sun });
        L.forEach(function (l, i) { var p = al(i); F.text(l[1], A[0], A[1] + 376, { s: 64, w: 800, a: 'center', al: p }); F.text(l[2], B[0], B[1] + 376, { s: 64, w: 800, a: 'center', c: C.sun, al: p }); }); F.text('=', 960, B[1] + 50, { s: 170, w: 800, a: 'center', c: C.sun, al: F.io('b3.same-0.4', null, 0.5) });
      } },
      /* ---- the six topics ---- */
      { a: 't1-0.4', fi: 1, draw: function () {
        var i = -1; TOPICS.forEach(function (n, j) { if (F.t >= F.at(n[1]) - 0.25) i = j; }); F.space(); F.text('שישה נושאים, תמונה אחת', 960, 560 + 270, { s: 72, w: 700, a: 'center', al: F.io('t1-0.2', 't1.n1-0.4', 0.6, 0.4) });
        F.windows(TOPICS.map(function (n) { return F.io(n[1] + '-0.3', null, 0.6); }), { wait: F.io('t1-0.2', null, 0.8), lit: i < 0 ? null : i, y: 480 }, function (k, x, y, r) {
          var b = [x - r, y - r, 2 * r, 2 * r], half = [x, y - r, r, 2 * r], h = 'ground/see-harbor', f = 'ground/farm-1km', sq = [380, 0, 1000, 1000], hb = [180, 20, 440, 440], m = k, im; X.imageSmoothingQuality = 'high';
          if (k === 0) { im = F.img('ch7/red-fields'); if (im) X.drawImage(im, 500, 100, 800, 800, b[0], b[1], b[2], b[3]); }
          if (k === 1) { put(shot(h, hb, {}), b, 1); cut(half, 0, function () { put(shot(h, hb, { spot: 24 }), b, 1); }); }
          if (k === 2) { put(shot(f, sq, {}), b, 1); cut(half, 0, function () { put(shot(f, sq, { smear: 110 }), b, 1); }); }
          if (k === 3) { put(shot(f, sq, {}), b, 1); cut(half, 0, function () { put(shot(f, sq, { grey: 0.66 }), b, 1); }); }
          if (k === 4) F.sim('t5-swath', { k: 'w', st: { p: '5', d: 8 }, crop: [14, 6, 262, 262], box: b });
          if (k === 5) put(shot('ground/see-radar', [0, 346, 346, 346], {}), b, 1);
          if (k > 0 && k < 4) { X.fillStyle = 'rgba(255,255,255,.85)'; X.fillRect(x - 1.5, y - r, 3, 2 * r); }
        });
        if (i >= 0) { var p = F.io(TOPICS[i][1] + '-0.2', i < 5 ? TOPICS[i + 1][1] + '-0.3' : null, 0.3, 0.3); F.text(['האור והצבעים שלו', 'העדשה', 'הרכבת שלא עוצרת', 'החלון', 'המסילה', 'האור שמביאים איתנו'][i], 960, 760, { s: 84, w: 800, a: 'center', c: C.sun, al: p }); F.text(TOPICS[i][0].join(' '), 960, 870, { s: 66, w: 700, a: 'center', al: p }); }
      } },
      /* ---- a riddle ---- */
      { a: 'e1-0.4', fi: 1, draw: function () { F.clip('erts', { speed: 0.6, a: 'e1' }); F.shade('r', 0.9); F.say('e1.seventies-0.3', 'e1.map-2.4', ['Betty Fleming', 'חוקרת מקנדה'], { y: 460, s: 84, cs: [null, C.sun] }); F.say('e1.map-2.0', 999, ['מחפשת דברים', 'שלא מופיעים באף מפה'], { y: 460, s: 84, cs: [null, C.sun] }); } },
      { a: 'e1.landsat-1.8', fi: 0.9, draw: function () { F.clip('lsat', { speed: 0.55 }); F.shade('r', 0.8); F.say('e1.landsat-1.0', 999, ['Landsat 1', 'צילם את היבשות'], { y: 460, s: 88, cs: [C.sun] }); } },
      { a: 'e1.bright-5.4', fi: 0.9, draw: function () {
        /* the northern coast of Labrador, and one point in the sea beside it: 60.18 N, 64.04 W */
        var u = F.go('e1.bright-5.4', 'e1.bright-0.6', 'io'), g; F.space();
        F.scene3(function (c) { var z = S.unit(S.ll(-64.04, 60.18)), cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: -64 + 180 - 180, pitch: 48, dist: F.lerp(4.8, 3.3, u), fov: 34, at: [0, 0, 0], upz: 1, shift: [-0.2, 0.02] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1)], sun: S.add(z, [0.4, 0.3, 0.2]), shadow: 0 }); g = cam.at(S.ll(-64.04, 60.18, 1.001)); });
        if (g) { g = [g[0] * 2.5, g[1] * 2.5]; ring(g, 26 + 4 * Math.sin(F.t * 4), 1, C.sun); F.tag('e1.bright-4.6', 999, 'לברדור, קנדה', g, [g[0] - 60, g[1] + 190], { c: C.w, s: 56 }); } F.say('e1.bright-4.4', 999, ['בלב הים,', '20 ק"מ מהחוף'], { y: 460, s: 88, cs: [null, C.sun] });
      } },
      { a: 'e1.bright-0.7', fi: 0.8, draw: function () {
        /* the sea in points of 80 metres, as Landsat 1 saw it; then finer; then what is inside one of those points, to scale */
        var B = [-60, -120, 2040, 1484], fine = F.go('e2.check+0.4', 'e2.rock+0.2'), k = F.go('e2.eighty-2.6', 'e2.eighty-1.0'), w = F.lerp(123.6, 560, k), P = [F.lerp(991, 560, k), F.lerp(560, 520, k)], in_ = F.io('e2.smaller-1.6', null, 0.7), m = w / 80; F.fill('#081a30'); sea(80, 1, B); sea(10, fine * (1 - k), B); F.shade('r', 0.72); F.fill('#070c18', 0.62 * k);
        ring([991, 622], 150, F.io('e1.bright-0.9', 'e2-0.2', 0.5, 0.5)); F.say('e1.bright-1.2', 'e2-0.4', ['נקודות בהירות מדי'], { y: 460, s: 84, c: C.sun });
        F.say('e2-0.1', 'e2.rock-0.6', ['1976: צוות', 'יוצא לבדוק'], { y: 460, s: 84, cs: [C.sun] }); F.say('e2.rock-0.3', 'e2.island-2.0', ['סלע באורך', '45 מטרים'], { y: 460, s: 88, cs: [null, C.sun] }); F.say('e2.island-1.7', 'e2.eighty-2.8', ['האי לנדסאט'], { y: 480, s: 104, c: C.sun });
        if (k > 0) { X.save(); X.globalAlpha *= Math.min(1, 3 * k); X.fillStyle = '#cfc9b8'; X.fillRect(P[0] - w / 2, P[1] - w / 2, w, w); X.globalAlpha *= in_; X.fillStyle = '#0d2743'; X.fillRect(P[0] - w / 2, P[1] - w / 2, w, w); X.translate(P[0], P[1]); X.rotate(-0.5); X.beginPath(); [[-1, 0.1], [-0.72, -0.62], [-0.2, -0.9], [0.34, -1], [0.8, -0.5], [1, 0.12], [0.62, 0.72], [0.1, 1], [-0.5, 0.8]].forEach(function (q, i) { X[i ? 'lineTo' : 'moveTo'](q[0] * 22.5 * m, q[1] * 12.5 * m); }); X.closePath(); X.fillStyle = '#e9e1cd'; X.fill(); X.restore();
          X.save(); X.globalAlpha *= Math.min(1, 3 * k); X.strokeStyle = C.sun; X.lineWidth = 6; X.strokeRect(P[0] - w / 2, P[1] - w / 2, w, w); X.restore(); }
        F.text('פיקסל אחד: 80 מטרים', 560, 886, { s: 62, w: 700, a: 'center', c: C.sun, al: F.io('e2.eighty-0.9', null, 0.5) }); F.text('האי: 45 מטרים', 560, 730, { s: 54, w: 700, a: 'center', al: F.io('e2.smaller-0.9', null, 0.5) });
        F.say('e2.eighty-2.1', 'e2.smaller-1.7', ['התמונות של אז:', 'נקודות גדולות'], { y: 460, s: 76, cs: [null, C.sun] }); F.say('e2.smaller-1.4', 'e2.how+0.2', ['האי קטן', 'מפיקסל אחד'], { y: 460, s: 92, cs: [null, C.sun] }); F.say('e2.how+0.5', 999, ['אז איך הלוויין', 'מצא אותו?'], { y: 460, s: 92, cs: [null, C.sun] });
      } },
      /* ---- and now the first topic ---- */
      { a: 'f1-0.4', fi: 1, draw: function () { F.photo('ch7/bloom', { z: [1.04, 1.1], x: 0.2, dim: 0.2, shade: 'r', deep: 0.8 }); F.say('f1-0.1', 999, ['בסוף הפרק:', 'התשובה על האי'], { y: 440, s: 88, cs: [C.sun] }); } },
      { a: 'f1.first-0.5', fi: 1.1, open: [960, 500, 40], draw: function () { F.photo('ground/fields-12km', { z: [1.04, 1.14], x: 0.3, y: 0.5, dim: 0.2, shade: 'r', deep: 0.88, flat: true }); F.title('f1.first-0.1', 999, 'נושא 1', ['צבע שהעין', 'לא רואה'], { y: 430, s: 118 }); F.say('f1.nobody-3.0', 999, ['איך נראה שדה', 'בצבע שאף אחד לא ראה?'], { y: 720, s: 58, w: 600, c: C.sun }); } }
    ];
  }
});

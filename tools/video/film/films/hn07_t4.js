/* Chapter 7, topic 4: the air on the way. Four parts, by the steps of the topic: light that the air adds, a real month of clouds, a height measured by a shadow, the same field in June and in December. */
FILM({
  name: 'האוויר שבדרך',
  about: 'מה קורה לאור בדרך מהשדה אל המצלמה. למה האוויר מוסיף אור כחול ואיך מחסירים אותו, בכמה ימים בחודש אין עננים, איך מודדים גובה של מגדל לפי הצל שלו, ולמה אותו שדה נראה כהה יותר בדצמבר. הדוגמאות: הנילוס, פריז, דלהי וקנזס ביולי 2023, ואנדרטת סן חסינטו ליד יוסטון.',
  sources: ['Copernicus Sentinel-2A (28.7.2023)', 'NASA GIBS: MODIS / Terra (July 2023)', 'NASA GIBS: HLS / Sentinel-2 (Kansas, 29.7.2023, 3.8.2023)', 'USDA NAIP (San Jacinto Monument, 14.9.2022)', 'NASA: צילומי אסטרונאוטים מתחנת החלל'],
  clips: {
    land74: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1448, d: 8, credit: 'NASA' },
    cover74: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 3044, d: 10, crop: 'iw*0.7:ih*0.7:iw*0.15:0', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 4 · חלק 1 מתוך 4', 'אור שלא היה בשדה'],
    ['b1-0.4', 'נושא 4 · חלק 2 מתוך 4', 'כמה ימים בחודש אין עננים'], ['b2-0.4', 'נושא 4 · חלק 2 מתוך 4 · דוגמה', 'הנילוס, פריז ודלהי, יולי 2023'], ['b3-0.4', 'נושא 4 · חלק 2 מתוך 4', 'כמה ימים בחודש אין עננים'],
    ['c1-0.4', 'נושא 4 · חלק 3 מתוך 4', 'למדוד גובה בעזרת הצל'], ['c3-0.4', 'נושא 4 · חלק 3 מתוך 4 · דוגמה', 'האנדרטה ליד יוסטון'],
    ['d1-0.4', 'נושא 4 · חלק 4 מתוך 4', 'אותו שדה, אור אחר'], ['r1-0.4', 'נושא 4 · האוויר שבדרך', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', "Topic four: the |air| air on the way. Our camera passes right above the field. But there is air |between| between them. It adds light of its own, and some days it |hides| hides the field. So on how many days in a |month| month does the satellite really see the field?",
      'נושא 4: האוויר |air| שבדרך. המצלמה שלנו עוברת בדיוק מעל השדה. אבל ביניהם |between| יש אוויר. הוא מוסיף אור משלו, ויש ימים שבהם הוא |hides| מסתיר את השדה. אז בכמה ימים |month| בחודש הלוויין באמת רואה את השדה?', 1],
    ['s1', "There are four parts. |one| One: light that never touched the field. |two| Two: how many days in a month have no clouds. |three| Three: measuring height with a shadow. |four| Four: the same field, in a different light.",
      'יש ארבעה חלקים. |one| הראשון: אור שלא היה בשדה. |two| השני: כמה ימים בחודש אין עננים. |three| השלישי: למדוד גובה בעזרת הצל. |four| הרביעי: אותו שדה, אור אחר.', 1.2],
    ['a1', "Light goes through the air |twice| twice: down from the Sun to the field, and up from the field to the camera. On the way, the molecules of the air |scatter| scatter part of it in all directions. |blue| Blue light is scattered nine times more than near infrared. That is why the |sky| sky is blue. This is called |name| Rayleigh scattering.",
      'האור עובר דרך האוויר |twice| פעמיים: למטה, מהשמש אל השדה, ולמעלה, מהשדה אל המצלמה. המולקולות של האוויר |scatter| מפזרות חלק ממנו בדרך, לכל הכיוונים. |blue| אור כחול מתפזר פי 9 יותר מתת-אדום קרוב. לכן השמיים |sky| כחולים. לזה קוראים |name| פיזור ריילי.', 2.6],
    ['a2', "The camera sees the field through that same |same| blue sky. So part of the scattered light goes straight |up| up into the camera, without ever touching the |ground| ground. Even with a little haze, |most| eighty-three percent of the blue light in this pixel is not from the field. It is from the |air| air.",
      'המצלמה רואה את השדה |same| דרך אותם שמיים כחולים. לכן חלק מהאור שהתפזר עולה |up| ישר אליה, בלי שנגע אי פעם |ground| בקרקע. אפילו כשיש רק מעט אובך, |most| 83 אחוזים מהאור הכחול בפיקסל הזה לא באים מהשדה. הם באים |air| מהאוויר.', 1.2],
    ['a3', "This light changes from |day| day to day, because the air also carries |dust| dust, smoke and sea salt. This field is healthy: its vegetation index is |high| zero point nine two. But through this air, the camera measures zero point |low| eight three. So on a hazy day, a healthy field seems |sick| sick.",
      'האור הזה משתנה |day| מיום ליום, כי באוויר יש גם |dust| אבק, עשן ומלח מהים. השדה הזה בריא: מדד הצמחייה שלו הוא |high| 0.92. אבל דרך האוויר הזה, המצלמה מודדת |low| 0.83. לכן ביום מאובך, שדה בריא נראה |sick| חולה.', 1],
    ['a4', "So before we calculate anything, we take the air |away| away. To know how much, we look for the |dark| darkest place in the picture, like a deep lake. It should be almost black, so the light that we measure |there| there belongs to the air. We subtract it from every pixel. This is called |name| atmospheric correction, and it brings the index |back| back close to the truth.",
      'לכן, לפני שמחשבים משהו, |away| מורידים את האוויר. כדי לדעת כמה, מחפשים בתמונה את המקום |dark| הכי כהה, למשל אגם עמוק. הוא אמור להיות כמעט שחור, ולכן האור שנמדד |there| שם הוא של האוויר. מחסירים אותו מכל הפיקסלים. לזה קוראים |name| תיקון אטמוספרי, והוא מחזיר |back| את המדד קרוב לאמת.', 5.4],
    ['b1', "Haze can be corrected. A |cloud| cloud can't. The light of the field never |reached| reached the camera, so there is nothing to calculate from. And there are |many| many clouds: at any moment, they cover two thirds of the |earth| Earth.",
      'אובך אפשר לתקן. |cloud| ענן אי אפשר. האור של השדה לא |reached| הגיע אל המצלמה, ולכן אין ממה לחשב. ויש |many| הרבה עננים: בכל רגע הם מכסים שני שלישים |earth| מכדור הארץ.', 1.4],
    ['b2', "Here is one real month, |july| July 2023, a picture for every day. Over the |nile| Nile delta, twenty-nine days were clear. Near |paris| Paris, only four. A satellite that passed on July first, and then every |three| three days, missed them all. In |delhi| Delhi, in the rainy season, there wasn't a single clear |none| day.",
      'הנה חודש אמיתי אחד, |july| יולי 2023, תמונה לכל יום. מעל הדלתא |nile| של הנילוס, 29 ימים היו נקיים. ליד |paris| פריז, רק ארבעה. לוויין שעבר שם ב-1 ביולי, ואז |three| כל שלושה ימים, פספס את כולם. בדלהי, |delhi| בעונת הגשמים, לא היה אפילו |none| יום נקי אחד.', 1.2],
    ['b3', "So there is a simple |rule| rule: divide the time between passes by the share of clear days. In |kansas| Kansas, sixty-three percent of the days were clear. So a pass every |five| five days gives a good picture about every |eight| eight days. To get more, you have to pass more |often| often.",
      'מכאן כלל |rule| פשוט: מחלקים את הזמן בין שני מעברים בחלק של הימים הנקיים. |kansas| בקנזס 63 אחוזים מהימים היו נקיים. לכן מעבר |five| כל חמישה ימים נותן תמונה טובה |eight| בערך כל שמונה ימים. מי שרוצה יותר, צריך לעבור |often| יותר פעמים.', 4.4],
    ['c1', "Light that comes from the side also |helps| helps us, because it makes |shadow| shadows. Seen straight from above, a tower is just a small |square| square. We see how wide it is, but not how |tall| tall. The shadow tells us the |rest| rest.",
      'אור שמגיע מהצד גם |helps| עוזר לנו, כי הוא עושה |shadow| צללים. כשמסתכלים על מגדל ישר מלמעלה, רואים רק |square| ריבוע קטן. רואים את הרוחב שלו, אבל לא |tall| את הגובה. את הגובה |rest| מגלה הצל.', 1],
    ['c2', "The top of the tower, its |base| base, and the tip of the shadow make a |triangle| triangle. The angle at the tip is the Sun's |elevation| elevation: how high the Sun is above the horizon. We |know| calculate it from the date, the time and the place. At |same| forty-five degrees, the shadow is as long as the tower is tall. A lower Sun makes a |longer| longer shadow.",
      'ראש המגדל, |base| הבסיס שלו וקצה הצל יוצרים |triangle| משולש. הזווית שבקצה הצל היא |elevation| גובה השמש: כמה מעלות השמש נמצאת מעל האופק. |know| מחשבים אותה לפי התאריך, השעה והמקום. כשהשמש בגובה |same| 45 מעלות, אורך הצל שווה לגובה המגדל. שמש נמוכה יותר עושה צל |longer| ארוך יותר.', 1.2],
    ['c3', "Here is a real one: a monument near |houston| Houston, photographed from an airplane. The shadow is |long| one hundred and sixty-eight meters long, and the Sun was at forty-five and a half degrees. So the monument should be |height| one hundred and seventy-one meters tall. Its official height is |official| one hundred and seventy-two point nine: a difference of one |percent| percent.",
      'הנה מגדל אמיתי: אנדרטה ליד |houston| יוסטון, בצילום ממטוס. הצל באורך |long| 168 מטרים, והשמש הייתה בגובה 45.5 מעלות. לכן האנדרטה אמורה להיות בגובה |height| 171 מטרים. הגובה הרשמי שלה הוא |official| 172.9: הבדל של |percent| אחוז אחד.', 4],
    ['d1', "The Sun's elevation also changes with the |season| seasons. When the Sun is low, the same beam of light |spreads| spreads over more ground, so every meter gets less. When we pass over Tel |aviv| Aviv, the Sun is at sixty-eight degrees in June, but only at thirty-one in |december| December. So every meter gets a little more than |half| half of June's light.",
      'גובה השמש משתנה גם |season| עם העונות. כשהשמש נמוכה, אותה אלומה של אור |spreads| מתפרסת על שטח גדול יותר, וכל מטר מקבל פחות. כשאנחנו עוברים מעל |aviv| תל אביב, השמש נמצאת ביוני בגובה 68 מעלות, ובדצמבר |december| רק ב-31. לכן כל מטר מקבל קצת יותר |half| מחצי מהאור של יוני.', 1],
    ['d2', "So the same field, with nothing changed in it, looks |dark| darker in December. To compare, we divide the light that came |back| back by the light that |arrived| arrived. This is the reflectance from topic |one| one, and it is the |share| same in June and in December.",
      'לכן אותו שדה, בלי ששום דבר השתנה בו, נראה בדצמבר |dark| כהה יותר. כדי להשוות, מחלקים את האור שחזר |back| באור |arrived| שהגיע. זה אחוז ההחזרה |one| מנושא 1, והוא |share| שווה ביוני ובדצמבר.', 1.4],
    ['d3', "Computers on the |raw| ground do all this before anyone sees the picture. They put every pixel in its |place| place on the map, take away the |air| air, and mark every cloud and its |shadow| shadow. Otherwise, a cloud looks like a dead |field| field.",
      'את כל זה עושים מחשבים |raw| על הקרקע, לפני שמישהו רואה את התמונה. הם שמים כל פיקסל |place| במקום שלו על המפה, מורידים |air| את האוויר, ומסמנים כל ענן וכל |shadow| צל של ענן. אחרת, ענן נראה כמו |field| שדה מת.', 4.8],
    ['r1', "Let us go over it once more. |one| One: the air adds light, mostly blue, and we subtract it. |two| Two: a cloud can't be corrected, so we pass more often. |three| Three: the shadow tells us the height. |four| Four: the light changes with the seasons, so we compare the share that came back.",
      'נסכם. |one| הראשון: האוויר מוסיף אור, בעיקר כחול, ומחסירים אותו. |two| השני: ענן אי אפשר לתקן, ולכן עוברים יותר פעמים. |three| השלישי: הצל מגלה את הגובה. |four| הרביעי: האור משתנה עם העונות, ולכן משווים איזה חלק ממנו חזר.', 1.2],
    ['r2', "And now it is your |turn| turn. In the first |sim| demonstration, you add haze above the field. But first, |guess| guess: in the thickest haze, how low will the index of this healthy field go? To zero point nine, zero point |seven| seven, or zero point five?",
      'ועכשיו |turn| תורכם. בהדגמה |sim| הראשונה מוסיפים אובך מעל השדה. אבל קודם |guess| נחשו: באובך הכי כבד, לכמה יירד המדד של השדה הבריא הזה? |seven| ל-0.9, ל-0.7 או ל-0.5?', 2.8]
  ],
  scenes: function (F) {
    var S = window.Sat3, E = window.Eye, C = F.C, X = F.x, D = Math.PI / 180, RED = '#ff7a6a', GOLD = '#ffd166', BLUE = '#6ea8ff', NIR = '#c39bff', AIR = '#dbe8ff', W = 560, H = 350, FIELD = [345, 183], DARK = [162, 21];      /* the field and the darkest place of the picture: the same as in the first demonstration */
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function ring(p, r, al, c, w) { alpha(al, function () { X.beginPath(); X.arc(p[0], p[1], r, 0, 7); X.lineWidth = w || 7; X.strokeStyle = c || C.sun; X.stroke(); }); }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }
    function box(b, r, col, al) { alpha(al == null ? 1 : al, function () { X.fillStyle = col; X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], r); X.fill(); }); }
    function frame(b, col, w, al) { alpha(al == null ? 1 : al, function () { X.lineWidth = w; X.strokeStyle = col; X.strokeRect(b[0], b[1], b[2], b[3]); }); }
    function plate(text, x, y, s, col, al, a) { var w = F.wide(text, s, 700); a = a || 'center'; box([a === 'center' ? x - w / 2 - 18 : a === 'left' ? x - 18 : x - w - 18, y - s * 0.92, w + 36, s * 1.3], 16, 'rgba(4,8,20,.7)', al); F.text(text, x, y, { s: s, w: 700, a: a, c: col, al: al }); }
    function sat(x, y, dist, al) { alpha(al == null ? 1 : al, function () { F.sat({ stars: 0, sat: { wing: 44 }, q: S.turn([1, 0.3, 0], 4), cam: { yaw: 130, pitch: 12, dist: dist, fov: 32, at: [0, 0, 0], shift: [(x - 960) / 1920, (y - 540) / 1080] }, sun: [-0.5, 0.5, -0.6], shine: 0.9, amb: 0.34 }); }); }

    /* ---- the farms of Sentinel-2 as the camera gets them through the air: the model of the first demonstration ---- */
    var RAY = { blue: 0.155, green: 0.09, red: 0.045, nir: 0.017 }, veil = {};
    function air(k, t) { if (t < 0) return { add: 0, pass: 1 }; var m = E.band(k)[1] / 550, ta = t * Math.pow(m, -1.2), tr = RAY[k]; return { add: 0.381 * tr + 0.065 * ta, pass: Math.exp(-(0.5 * tr + 0.16 * ta) * 2.22) }; }
    function cut(o, k, q) { return q.add + (E.at(o, k, DARK[0], DARK[1], 2) - 0.01) * q.pass; }
    /* t: dust and haze (-1: the ground itself, with no air), u: how much of the light of the air is subtracted, 0 to 1, l: how much sunlight arrives */
    function farm(t, u, l) {
      t = Math.round(t * 20) / 20; u = Math.round((u || 0) * 16) / 16; l = l || 1; var key = [t, u, l].join('/'), o = E.farm(), a; if (!o) return null; if (veil[key]) return veil[key];
      a = ['red', 'green', 'blue'].map(function (k) { var q = air(k, t); return [o[k], l * q.pass, l * q.add - u * cut(o, k, q)]; });
      return veil[key] = E.fill(E.sheet(W, H), function (i, q) { a.forEach(function (b, j) { q[j] = E.tone(b[0][i] * b[1] + b[2], 0.28); }); }).c;
    }
    function index(t, u) { var o = E.farm(), v; if (!o) return 0; v = ['nir', 'red'].map(function (k) { var q = air(k, t); return E.at(o, k, FIELD[0], FIELD[1], 3) * q.pass + q.add - (u || 0) * cut(o, k, q); }); return (v[0] - v[1]) / (v[0] + v[1]); }
    /* a piece of a picture in the box b. part: [x, y, w, h] in its own pixels */
    function put(c, b, al, part, round) { if (!c) return; alpha(al == null ? 1 : al, function () { part = part || [0, 0, c.width, c.height]; if (round) { X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], round); X.clip(); } X.imageSmoothingQuality = 'high'; X.drawImage(c, part[0], part[1], part[2], part[3], b[0], b[1], b[2], b[3]); }); }
    var LEFT = [96, 190, 1110, 740], PART = [8, 0, 525, 350];
    function spot(p) { return [LEFT[0] + (p[0] - PART[0]) / PART[2] * LEFT[2], LEFT[1] + (p[1] - PART[1]) / PART[3] * LEFT[3]]; }
    /* a round window w on the farms: p its middle, half: how many pixels from the middle to the edge */
    function lens(c, p, half, w, al) { if (!c) return; var z = w[2] / half; alpha(al == null ? 1 : al, function () { X.beginPath(); X.arc(w[0], w[1], w[2], 0, 7); X.clip(); X.imageSmoothingQuality = 'high'; X.drawImage(c, w[0] - p[0] * z, w[1] - p[1] * z, c.width * z, c.height * z); }); }

    /* ---- the edge of the air, photographed from the space station: a beam from the Sun to the field, and up to our camera ---- */
    var PT = [900, 830], SUN = [1400, -60], EYE = [356, 312];
    function at(p, q, u) { return [F.lerp(p[0], q[0], u), F.lerp(p[1], q[1], u)]; }
    function edge(down, up, dim) {
      F.photo('ch7/blue-air', { z: 1.06, y: 1, move: [0, 0] }); var a = at(SUN, PT, down), b = at(PT, [EYE[0] + 26, EYE[1] + 40], up); F.poly([SUN, a], GOLD, 11, { al: 0.95 * dim, glow: 26 }); if (up > 0) F.poly([PT, b], C.mint, 9, { al: 0.95 * dim, glow: 22 });
      if (down >= 1) { F.dot(PT[0], PT[1], 15, C.mint, { glow: 18 }); F.text('השדה', PT[0], PT[1] + 66, { s: 50, w: 700, a: 'center', c: C.mint }); } sat(EYE[0], EYE[1] - 30, 17);
    }
    function mark(n, p, al) { alpha(al, function () { F.dot(p[0], p[1], 44, 'rgba(6,14,40,.82)'); ring(p, 44, 1, C.sun, 6); F.text(n, p[0], p[1] + 21, { s: 58, w: 800, a: 'center', c: C.sun, ltr: true, sh: 0 }); }); }

    /* ---- light that falls through a box of air. n of its 27 rays are turned aside, q: how far they have come, 0 to 1 ---- */
    function shower(b, col, n, q, al) {
      alpha(al, function () {
        X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 26); X.clip(); var g = X.createLinearGradient(0, b[1], 0, b[1] + b[3]), i; g.addColorStop(0, 'rgba(60,110,210,.1)'); g.addColorStop(1, 'rgba(90,150,240,.3)'); X.fillStyle = g; X.fillRect(b[0], b[1], b[2], b[3]);
        for (i = 0; i < 90; i++) F.dot(b[0] + b[2] * F.rnd(i, 71), b[1] + b[3] * F.rnd(i, 72), 4, '#cfe0ff', { al: 0.4 });
        for (i = 0; i < 27; i++) {
          var x = b[0] + (i + 0.5) / 27 * b[2], turned = (i * 10 + 4) % 27 < n, d = 0.2 + 0.6 * F.rnd(i, 73), p = F.clamp((q * 1.5 - 0.5 * F.rnd(i, 74)) * 1.25, 0, 1.25), y = b[1] + Math.min(p, turned ? d : 1.05) * b[3], a = 6.283 * F.rnd(i, 75), l;
          F.poly([[x, b[1] - 10], [x, y]], col, 5, { al: turned ? 0.5 : 0.8 }); if (turned && p > d) { l = (p - d) * 1.5 * b[3]; F.poly([[x, y], [x + l * Math.cos(a), y + l * Math.sin(a)]], col, 5, { al: 0.95, glow: 10 }); F.dot(x, y, 8, '#ffffff'); }
        }
      });
    }

    /* ---- a real month, July 2023: one picture a day from Terra, and the share of cloud over its middle. The first day is at the top right ---- */
    var MONTH = { nile: [0, [2, 1, 3, 11, 76, 16, 18, 11, 17, 4, 5, 0, 1, 1, 3, 1, 20, 1, 1, 20, 1, 2, 1, 0, 3, 1, 3, 1, 2, 1]], kansas: [1, [0, 1, 0, 1, 99, 100, 100, 88, 2, 40, 3, 1, 99, 7, 0, 1, 1, 6, 44, 58, 100, 0, 0, 1, 39, 13, 1, 56, 1, 0]],
      paris: [2, [95, 90, 60, 94, 90, 67, 72, 0, 99, 68, 2, 89, 100, 20, 90, 90, 68, 13, 92, 96, 46, 88, 100, 90, 100, 63, 100, 100, 100, 91]], delhi: [3, [100, 100, 100, 87, 100, 100, 100, 100, 100, 96, 90, 100, 100, 100, 100, 99, 100, 100, 98, 57, 84, 100, 88, 66, 100, 100, 100, 97, 100, 100]] };
    /* q: how much of the month has come, 0 to 1. o.pass: how clearly the passes of the satellite stand out, one every o.every days from the first */
    function days(k, q, o) {
      var im = F.img('ground/see-days'), M = MONTH[k], w = 185, h = 146, i; if (!im) return; X.imageSmoothingQuality = 'high';
      for (i = 0; i < 30; i++) {
        var al = F.clamp(q * 34 - i, 0, 1), x = LEFT[0] + LEFT[2] - (i % 6 + 1) * w, y = 190 + Math.floor(i / 6) * h, clean = M[1][i] <= 20, on = i % o.every === 0, b = [x + 4, y + 4, w - 8, h - 8]; if (al <= 0) continue;
        alpha(al * (on ? 1 : 1 - 0.72 * o.pass), function () { X.save(); X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 12); X.clip(); X.drawImage(im, i % 10 * 80 + 1, M[0] * 180 + Math.floor(i / 10) * 60 + 1, 78, 58, b[0], b[1], b[2], b[3]); X.restore(); if (clean && !(on && o.pass > 0.5)) edgeOf(b, C.mint, 6); });
        if (on) alpha(o.pass, function () { edgeOf(b, clean ? C.mint : RED, 10); }); F.text(String(i + 1), x + w - 16, y + 42, { s: 32, w: 800, a: 'right', al: al * (on ? 1 : 1 - 0.6 * o.pass), ltr: true, sh: 1 });
      }
    }
    function edgeOf(b, c, w) { X.beginPath(); X.roundRect(b[0], b[1], b[2], b[3], 12); X.lineWidth = w; X.strokeStyle = c; X.stroke(); }

    /* ---- the monument near Houston from straight above. g: 0 close to the tower, 1 with its whole shadow. Gives the place of a point of the picture in the frame ---- */
    function above(g) { var im = F.img('ground/see-shadow'), k = 9 * Math.pow(2.75 / 9, g), x = F.lerp(640, 1127, g) - 410 * k, y = F.lerp(560, 690, g) - 282 * k; if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, x, y, 720 * k, 480 * k); } return { at: function (p) { return [x + p[0] * k, y + p[1] * k]; } }; }

    /* ---- a tower of five units in a village, with the shadow that the Sun gives it, el degrees above the horizon ---- */
    function houses(test) { return E.town().filter(function (q, i) { return i > 2 && test(q.M[12], q.M[13]); }); }
    function tower(el, o) {
      var h = 5, L = h / Math.tan(el * D), dir = [Math.cos(el * D), 0, Math.sin(el * D)], cam = null, i, u = [], P;
      F.scene3(function (c) {
        cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: -90, pitch: 13, dist: 26, fov: 26, at: [0, 0, 2.1], upz: 1, shift: [0.055, 0.03] });
        S.draw(c, { cam: cam, items: [{ id: 'g', m: 'rod', M: S.mat([-2, 0, -0.06], null, [22, 22, 0.12]), sz: [22, 22, 0.12], c: '#72864f', r: 1 }, { id: 't', m: 'box', M: S.mat([0, 0, h / 2], null, [0.62, 0.62, h]), sz: [0.62, 0.62, h], c: '#f1eadb', r: 0.8 }, { id: 'b', m: 'box', M: S.mat([0, 0, 0.12], null, [1.5, 1.5, 0.24]), sz: [1.5, 1.5, 0.24], c: '#d8cfbd', r: 0.9 }].concat(houses(function (x, y) { return y > 1.5; })), sun: dir, shine: 0.15, amb: 0.3, shadow: 13, around: [-3, 0, 1] });
      });
      F.shade('r', 0.8); function pt(x, z) { var q = cam.at([x, 0, z]); return [q[0] * 2.5, q[1] * 2.5]; } P = [pt(0, h), pt(0, 0), pt(-L, 0)];
      if (o.tri > 0) F.poly(P, C.sun, 6, { al: o.tri, close: true, fill: 'rgba(255,200,90,.24)' }); var sun = pt(2.1 * dir[0], h + 2.1 * dir[2]), k = Math.max(o.tri, o.dots[0]); F.poly([sun, P[0]], GOLD, 6, { al: 0.9 * k, dash: [16, 12] }); F.dot(sun[0], sun[1], 34, '#ffe9a8', { al: k, glow: 60 });
      for (i = 0; i <= 14; i++) u.push(pt(-L + 1.5 * Math.cos(el * D * i / 14), 1.5 * Math.sin(el * D * i / 14))); F.poly(u, '#ffffff', 8, { al: o.angle }); F.text('\u2066' + Math.round(el) + '°\u2069', P[2][0] - 34, P[2][1] - 26, { s: 60, w: 800, a: 'right', al: o.angle }); if (o.same > 0) { F.poly([P[0], P[1]], C.mint, 13, { al: o.same, glow: 16 }); F.poly([P[1], P[2]], C.mint, 13, { al: o.same, glow: 16 }); }
      P.forEach(function (p, j) { F.dot(p[0], p[1], 15, C.sun, { al: o.dots[j], glow: 14 }); });
    }
    /* ---- the same village under two Suns. x: the middle of its picture, beam: a beam of light of a fixed width that lands in the middle ---- */
    function village(x, el, al, beam) {
      if (al <= 0) return; var dir = [Math.cos(el * D), 0, Math.sin(el * D)], w = 1.9, q = S.turn([0, 1, 0], 90 - el), T = E.town().slice(0, 3).concat(houses(function (a, b) { return Math.abs(b) > 1.2 && !(b < -1 && Math.abs(a) < 3.4); }));
      alpha(al, function () { F.scene3(function (c) {
        var cam = S.orbitCam({ x: (x - 420) / 2.5, y: 285 / 2.5, w: 840 / 2.5, h: 500 / 2.5, yaw: -90, pitch: 30, dist: 21, fov: 27, at: [0, 0, 0.9], upz: 1 }); S.draw(c, { cam: cam, items: T, sun: dir, shine: 0.1, amb: 0.3 - 0.06 * (el < 45), shadow: 10, around: [0, 0, 0] });
        if (beam > 0) S.draw(c, { cam: cam, items: [{ id: 'p', m: 'box', M: S.mat([0, 0, 0.05], null, [w / Math.sin(el * D), w, 0.02]), sz: [1, 1, 1], c: '#ffe08a', e: '#ffd25e', ek: 1, noShadow: true, a: beam }, { id: 'l', m: 'box', M: S.mat(S.scale(dir, 4.2), q, [w, w, 8.4]), sz: [1, 1, 1], c: '#ffd98a', e: '#ffcf66', ek: 1, noShadow: true, a: 0.34 * beam }], sun: dir, shadow: 0, amb: 0.5 });
      }); });
    }

    /* ---- a real picture of fields with small clouds, from its raw state to a picture one can compare. r: 0 raw and turned, 1 in its place on the map; t: the light of the air; m: clouds and shadows marked ---- */
    function scene(r, t, m, al) {
      var map = F.img('film/kansas-clear.jpg'), day = F.img('film/kansas-cloudy.jpg'), mk = F.img('film/kansas-marks.webp'), x = LEFT[0], y = LEFT[1], w = LEFT[2], h = LEFT[3], i; if (!map || !day || !mk || al <= 0) return;
      alpha(al, function () {
        X.save(); X.beginPath(); X.roundRect(x, y, w, h, 20); X.clip(); X.filter = 'grayscale(1) brightness(.5)'; X.drawImage(map, x, y, w, h); X.filter = 'none';
        for (i = 1; i < 6; i++) { F.poly([[x + w * i / 6, y], [x + w * i / 6, y + h]], '#ffffff', 2, { al: 0.28 }); if (i < 4) F.poly([[x, y + h * i / 4], [x + w, y + h * i / 4]], '#ffffff', 2, { al: 0.28 }); }
        var k = F.lerp(0.7, 1, r); X.translate(x + w / 2 + 60 * (1 - r), y + h / 2 - 20 * (1 - r)); X.rotate(-14 * D * (1 - r)); X.scale(k, k); X.drawImage(day, -w / 2, -h / 2, w, h);
        if (t > 0) { X.save(); X.globalCompositeOperation = 'screen'; X.globalAlpha *= t; X.fillStyle = '#8fb2ee'; X.fillRect(-w / 2, -h / 2, w, h); X.restore(); }
        if (m > 0) { X.save(); X.globalAlpha *= m; X.drawImage(mk, -w / 2, -h / 2, w, h); X.restore(); }
        if (r < 1) { X.globalAlpha *= 1 - r; X.strokeStyle = '#ffffff'; X.lineWidth = 6; X.strokeRect(-w / 2, -h / 2, w, h); }
        X.restore(); plate('ענן', x + w * 0.61, y + h * 0.42, 52, C.coral, m); plate('הצל שלו', x + w * 0.47, y + h * 0.1, 52, C.vio, m);
      });
    }
    var NAMES = [['אור שלא', 'היה בשדה'], ['כמה ימים', 'אין עננים'], ['גובה', 'בעזרת הצל'], ['אותו שדה,', 'אור אחר']];
    function parts(n, px, py, r) {
      if (n === 0) { lens(farm(-1), [330, 176], 70, [px, py, r]); X.save(); X.beginPath(); X.rect(px - r, py - r, r, 2 * r); X.clip(); lens(farm(0.7), [330, 176], 70, [px, py, r]); X.restore(); F.poly([[px, py - r], [px, py + r]], '#ffffff', 4); }
      if (n === 1) { var im = F.img('ground/see-days'), k; if (im) for (k = 0; k < 9; k++) X.drawImage(im, 80 * [0, 2, 3, 7, 13, 6, 10, 8, 14][k] % 800, 360 + 60 * Math.floor([0, 2, 3, 7, 13, 6, 10, 8, 14][k] / 10), 80, 60, px - r + (k % 3) * r * 0.68 - r * 0.02, py - r + Math.floor(k / 3) * r * 0.68, r * 0.66, r * 0.66); }
      if (n === 2) { var m = F.img('ground/see-shadow'), z = r / 150; if (m) X.drawImage(m, px - 285 * z, py - 195 * z, 720 * z, 480 * z); }
      if (n === 3) { lens(farm(-1), FIELD, 26, [px, py, r]); X.save(); X.beginPath(); X.rect(px - r, py - r, r, 2 * r); X.clip(); lens(farm(-1, 0, 0.4), FIELD, 26, [px, py, r]); X.restore(); F.poly([[px, py - r], [px, py + r]], '#ffffff', 4); }
    }

    return [
      { a: 0, draw: function () {
        F.clip('land74', { from: 0, speed: 0.8, z: 1.04 }); F.shade('r', 0.68); F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 999, 'פרק 7 · נושא 4', ['האוויר', 'שבדרך'], { y: 470, s: 120 });
      } },
      { a: 's0.between-1.5', draw: function () { F.photo('ch7/blue-air', { z: [1.02, 1.12], y: 0.7 }); F.say('s0.between-1.1', 's0.hides-1.2', ['האוויר', 'של כדור הארץ'], { y: 210, s: 84, cs: [C.sun, null] }); } },
      { a: 's0.hides-0.9', draw: function () { F.clip('cover74', { from: 0, speed: 0.8, z: 1.04 }); F.shade('r', 0.86); F.say('s0.hides+0.8', 999, ['בכמה ימים בחודש', 'הלוויין באמת', 'רואה את השדה?'], { y: 440, s: 92, cs: [C.sun] }); } },
      { a: 's1-0.4', draw: function () { F.space(); F.text('האוויר שבדרך: ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* one: the light of the air */
      { a: 'a1-0.4', draw: function () {
        var d = F.go('a1.twice-0.6', 'a1.twice+1.9'), u = F.go('a1.twice+2.6', 'a1.twice+4.4'); edge(d, u, 1); mark('1', at(SUN, PT, 0.74), F.io('a1.twice+1.6', null, 0.4)); mark('2', at(PT, EYE, 0.45), F.io('a1.twice+3.8', null, 0.4)); F.say('a1.twice+0.2', 999, ['פעמיים', 'דרך האוויר'], { y: 330, s: 84, cs: [C.sun] });
      } },
      { a: 'a1.scatter-1.7', draw: function () {
        F.space(0.6); var q = F.lin('a1.scatter-1.2', 'a1.scatter+3.4'), p = F.io('a1.scatter-1.6', null, 0.5), n = F.io('a1.blue+1.3', null, 0.5); shower([1010, 270, 780, 520], BLUE, 18, q, p); shower([130, 270, 780, 520], NIR, 2, q, p);
        F.text('אור כחול', 1400, 226, { s: 64, w: 800, a: 'center', c: BLUE, al: p }); F.text('תת-אדום קרוב', 520, 226, { s: 64, w: 800, a: 'center', c: NIR, al: p }); F.text('מתפזר פי 9', 1400, 888, { s: 72, w: 800, a: 'center', c: C.sun, al: n }); F.text('כמעט הכול עובר', 520, 888, { s: 64, w: 700, a: 'center', al: n });
      } },
      { a: 'a1.sky-0.9', draw: function () { F.photo('ch7/blue-air', { z: [1.2, 1.1], y: 0.9 }); F.shade('t', 0.5); F.term('a1.name-0.3', 999, 'פיזור ריילי', ['המולקולות של האוויר', 'מפזרות בעיקר אור כחול'], { y: 330, s: 116, ss: 54 }); } },
      { a: 'a2-0.4', draw: function () {
        edge(1, 1, 0.4); var p = F.go('a2.up-1.5', 'a2.up+0.6'), w = F.lin('a2.up-0.4', 'a2.up+20') * 20.4; [[1080, 530], [1000, 630], [820, 570], [700, 670], [900, 710]].forEach(function (q, i) {
          var g = F.clamp(p * 1.6 - i * 0.14, 0, 1), s = [q[0] + (SUN[0] - PT[0]) / (SUN[1] - PT[1]) * (-60 - q[1]), -60], e = [EYE[0] + 40 + 7 * i, EYE[1] + 30]; if (g <= 0) return; F.poly([s, at(s, q, Math.min(1, g * 2))], GOLD, 4, { al: 0.55 }); if (g > 0.5) { F.poly([q, at(q, e, 2 * g - 1)], BLUE, 8, { al: 0.95, glow: 20 }); F.dot(q[0], q[1], 9, '#ffffff', { glow: 14 }); } if (g >= 1) for (var k = 0; k < 2; k++) { var m = at(q, e, (w * 0.32 + i * 0.21 + k * 0.5) % 1); F.dot(m[0], m[1], 8, '#ffffff', { al: 0.9, glow: 12 }); }
        });
        F.say('a2.up-0.3', 999, ['אור שלא', 'היה בשדה'], { y: 330, s: 88, cs: [null, BLUE] });
      } },
      { a: 'a2.ground+0.9', draw: function () {
        F.space(0.5); var p = F.io('a2.ground+1.0', null, 0.6), f = spot(FIELD), b = [1250, 0, 540, 84], g = F.go('a2.most-0.3', 'a2.most+1.2'), y = 560; put(farm(0.3), LEFT, p, PART, 20); ring(f, 34, p, C.sun, 7); plate('השדה', f[0], f[1] - 54, 50, C.sun, p);
        F.text('האור הכחול', 1792, 380, { s: 62, w: 700, al: p }); F.text('בפיקסל הזה:', 1792, 456, { s: 62, w: 700, al: p }); box([b[0], y - 40, b[2], b[3]], 14, 'rgba(255,255,255,.08)', p); box([b[0], y - 40, b[2] * 0.17 - 6, b[3]], 14, C.mint, p * F.io('a2.most-1.2', null, 0.5)); box([b[0] + b[2] * (1 - 0.83 * g), y - 40, b[2] * 0.83 * g, b[3]], 14, AIR, p);
        F.num('a2.most-0.1', 999, '83%', 'מהאוויר', { y: 780, s: 190, us: 64, c: AIR }); F.text('17%', b[0], 706, { s: 64, w: 800, a: 'left', c: C.mint, ltr: true, al: F.io('a2.air-1.0', null, 0.5) }); F.text('מהשדה', b[0], 764, { s: 50, w: 600, a: 'left', c: C.mint, al: F.io('a2.air-1.0', null, 0.5) });
      } },
      { a: 'a3-0.4', draw: function () { F.photo('ch7/dust', { z: [1.04, 1.12], y: 0.6 }); F.shade('r', 0.84); F.say('a3.day-0.4', 999, ['כל יום', 'אוויר אחר'], { y: 500, s: 104, cs: [null, C.sun] }); F.tag('a3.dust-0.2', 999, 'אבק מעל הים', [900, 560], [600, 800], { s: 54 }); } },
      { a: 'a3.high-2.6', draw: function () {
        F.space(0.6); var a = [1390, 500, 300], b = [530, 500, 300], p = F.io('a3.high-2.3', null, 0.6), q = F.io('a3.low-2.6', null, 0.6); F.window(a, function () { lens(farm(-1), FIELD, 62, a, p); }, { al: p }); F.window(b, function () { lens(farm(0.3), FIELD, 62, b, q); }, { al: q });
        F.text('השדה עצמו', a[0], 158, { s: 58, w: 700, a: 'center', al: 0 }); plate('0.92', a[0], a[1] + 38, 110, C.mint, F.io('a3.high-0.2', null, 0.5)); plate('0.83', b[0], b[1] + 38, 110, C.sun, F.io('a3.low-0.8', null, 0.5)); F.text('השדה עצמו', a[0], 884, { s: 62, w: 700, a: 'center', c: C.mint, al: p }); F.text('דרך האוויר', b[0], 884, { s: 62, w: 700, a: 'center', c: C.sun, al: q });
      } },
      /* the darkest place of the picture shows how much light the air has added */
      { a: 'a4-0.4', draw: function () {
        F.space(0.5); var u = F.go('a4.name-2.7', 'a4.name-0.9'), k = spot(DARK), f = spot(FIELD), p = F.io('a4.dark-0.5', null, 0.5), w = [1540, 470, 176], n; put(farm(0.3, u), LEFT, 1, PART, 20); ring(k, 30, p, C.sun, 7); F.poly([[k[0] + 31, k[1] + 6], [w[0] - 172, w[1] - 34]], C.sun, 3, { al: p * 0.8 });
        F.window(w, function () { lens(farm(0.3, u), DARK, 7, w); }, { al: p, c: C.sun }); if (p < 1) box([w[0] - 190, w[1] - 190, 380, 380], 0, '#0a1226', 1 - p);
        F.text('המקום הכי כהה', w[0], w[1] + 250, { s: 54, w: 700, a: 'center', c: C.sun, al: F.io('a4.dark+0.1', 'a4.there-0.5', 0.5, 0.3) }); F.text('זה האור של האוויר', w[0], w[1] + 250, { s: 54, w: 700, a: 'center', c: AIR, al: F.io('a4.there-0.1', 'a4.name-2.9', 0.5, 0.3) }); F.text('מחסירים אותו', w[0], w[1] + 250, { s: 54, w: 700, a: 'center', c: C.mint, al: F.io('a4.name-2.6', 'a4.name-0.6', 0.5, 0.3) });
        /* the index of the field on a scale from 0.7 to 1 */
        n = F.io('a4.back-0.5', null, 0.5); var x0 = 1290, x1 = 1790, y = 800, gx = function (v) { return F.lerp(x0, x1, (v - 0.75) / 0.25); }, v = F.lerp(index(0.3, 0), index(0.3, 1), F.go('a4.back-0.1', 'a4.back+1.0')); F.text('מדד הצמחייה', w[0], 728, { s: 50, w: 600, a: 'center', al: n }); box([x0, y, x1 - x0, 16], 8, 'rgba(255,255,255,.22)', n); box([gx(0.92) - 4, y - 24, 8, 64], 4, C.mint, n); F.text('האמת', gx(0.92), y + 94, { s: 46, w: 700, a: 'center', c: C.mint, al: n }); F.dot(gx(v), y + 8, 22, C.sun, { al: n, glow: 16 });
        F.fill('#040814', 0.8 * F.io('a4.name-1.0', 'a4.back-0.4', 0.6, 0.5)); F.term('a4.name-0.6', 'a4.back-0.6', 'תיקון אטמוספרי', ['מחסירים את האור של האוויר'], { side: 'c', y: 480, s: 124, ss: 60 }); F.rule('a4.end+0.6', 999, ['האוויר מוסיף אור, בעיקר כחול.', 'מחסירים אותו לפני שמחשבים.'], { s: 88, cs: [null, C.sun] });
      } },

      /* two: clouds */
      { a: 'b1-0.4', draw: function () { F.clip('cover74', { from: 0.5, speed: 0.75, z: 1.1 }); F.shade('r', 0.86); F.say('b1.cloud-0.3', 'b1.many-1.6', ['ענן:', 'אין ממה לחשב'], { y: 480, s: 96, cs: [RED] }); } },
      { a: 'b1.many-1.3', draw: function () {
        F.space(0.8); F.scene3(function (c) { var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 20 - 3.2 * (F.t - F.at('b1.many-1.3')), pitch: 14, dist: 5.4, fov: 30, at: [0, 0, 0], upz: 1, shift: [-0.17, 0.02] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1)], sun: S.unit(S.add(cam.eye, [0.6, -0.5, 0.4], 2)), shadow: 0, amb: 0.3, clouds: 1 }); });
        F.num('b1.earth-1.7', 999, '2/3', ['מכדור הארץ', 'מתחת לעננים'], { y: 560, s: 250, us: 70, c: C.sun });
      } },
      { a: 'b2-0.4', draw: function () {
        F.space(0.5); var sky = [['b2-0.1', 'nile'], ['b2.paris-0.9', 'paris'], ['b2.delhi-0.9', 'delhi']], n = 0; sky.forEach(function (q, i) { if (F.t >= F.at(q[0])) n = i; }); var pass = n === 1 ? F.io('b2.three-1.6', null, 0.6) : 0;
        var t0 = F.at(sky[n][0]); days(sky[n][1], F.lin(t0, t0 + 1.7), { pass: pass, every: 3 });
        F.say('b2.july-1.3', 'b2.nile-1.2', ['יולי 2023,', 'תמונה לכל יום'], { y: 420, s: 78, cs: [C.sun] }); [['b2.nile-0.8', 'b2.paris-0.8', 'הנילוס', '29'], ['b2.paris-0.5', 'b2.three-2.1', 'פריז', '4'], ['b2.delhi-0.5', 999, 'דלהי', '0']].forEach(function (q) { F.text(q[2], 1792, 330, { s: 84, w: 800, c: C.sun, al: F.io(q[0], q[1], 0.5, 0.4) }); F.num(F.at(q[0]) + 0.3, q[1], q[3], ['ימים נקיים', 'מתוך 30'], { y: 580, s: 230, us: 66, c: q[3] === '0' ? RED : C.mint }); });
        F.text('פריז', 1792, 330, { s: 84, w: 800, c: C.sun, al: F.io('b2.three-1.8', 'b2.delhi-0.9', 0.5, 0.4) }); F.num('b2.three-1.5', 'b2.delhi-0.9', '0', ['תמונות נקיות', 'ב-10 מעברים'], { y: 580, s: 230, us: 66, c: RED });
      } },
      { a: 'b3-0.4', draw: function () {
        F.space(); var p = F.io('b3.rule+0.2', null, 0.6), q = F.io('b3.rule+2.4', null, 0.6); F.text('כל כמה ימים תהיה תמונה נקייה?', 960, 300, { s: 74, w: 700, a: 'center', c: C.sun, al: F.io('b3-0.2', null, 0.6) }); F.text('הזמן בין שני מעברים', 960, 500, { s: 92, w: 800, a: 'center', al: p }); box([960 - 470 * F.eo(q), 548, 940 * F.eo(q), 9], 4, C.w, q); F.text('החלק של הימים הנקיים', 960, 672, { s: 92, w: 800, a: 'center', c: C.mint, al: q });
      } },
      { a: 'b3.kansas-0.7', draw: function () {
        F.space(0.5); var p = F.io('b3.five-0.6', null, 0.6), z = F.at('b3.end+0.4'); days('kansas', F.lin('b3.kansas-0.5', 'b3.kansas+1.2'), { pass: p, every: 5 }); F.text('קנזס', 1792, 330, { s: 84, w: 800, c: C.sun, al: F.io('b3.kansas-0.3', 'b3.eight-0.9', 0.5, 0.3) }); F.num('b3.kansas+0.6', 'b3.five-0.8', '63%', 'ימים נקיים', { y: 580, s: 210, us: 66, c: C.mint }); F.say('b3.five-0.3', 'b3.eight-0.9', ['מעבר כל', '5 ימים'], { y: 520, s: 96, cs: [null, C.ice] });
        F.text('תמונה נקייה', 1792, 330, { s: 76, w: 700, al: F.io('b3.eight-0.6', z, 0.5, 0.3) }); F.num('b3.eight-0.3', z, '8', ['ימים בין תמונה', 'לתמונה, בממוצע'], { y: 600, s: 260, us: 60, c: C.mint }); F.rule('b3.end+0.6', 999, ['ענן אי אפשר לתקן.', 'אפשר רק לעבור יותר פעמים.'], { s: 92, cs: [null, C.sun] });
      } },

      /* three: a height from a shadow */
      { a: 'c1-0.4', draw: function () { X.save(); X.translate(1920, 0); X.scale(-1, 1); F.photo('ch7/long-shadows', { z: [1.03, 1.1], x: 0.9, y: 0.45, move: [0, 0] }); X.restore(); F.shade('t', 0.55); F.tag('c1.helps+0.5', 999, 'ענן', [400, 330], [640, 330], { s: 60 }); F.tag('c1.shadow-0.3', 999, 'הצל שלו', [330, 610], [640, 640], { s: 60, c: C.sun }); } },
      { a: 'c1.square-2.4', draw: function () {
        var g = F.go('c1.rest-2.6', 'c1.rest-0.4'), v = above(g), p = F.io('c1.square-0.4', 'c1.rest-2.6', 0.5, 0.4), a = v.at([384, 268]), b = v.at([436, 268]), w = F.io('c1.tall-1.9', 'c1.rest-2.6', 0.5, 0.4); F.shade('r', 0.88);
        frame([a[0] - 6, a[1] - 20, b[0] - a[0] + 12, (b[0] - a[0]) * 0.62], C.sun, 8, p); F.arrow([(a[0] + b[0]) / 2, a[1] - 60], [a[0], a[1] - 60], C.mint, 7, { al: w }); F.arrow([(a[0] + b[0]) / 2, a[1] - 60], [b[0], a[1] - 60], C.mint, 7, { al: w }); plate('רוחב', (a[0] + b[0]) / 2, a[1] - 92, 56, C.mint, w);
        F.say('c1.square-0.3', 'c1.tall-0.5', ['מגדל,', 'מלמעלה'], { y: 480, s: 96, cs: [C.sun] }); F.say('c1.rest-0.9', 999, ['הגובה', 'נמצא בצל'], { y: 480, s: 100, cs: [null, C.sun] });
      } },
      { a: 'c2-0.4', draw: function () {
        var el = F.key([['c2-0.4', { e: 62 }], ['c2.same-2.4', { e: 62 }], ['c2.same-0.6', { e: 45 }], ['c2.longer-2.6', { e: 45 }], ['c2.longer-0.2', { e: 27 }]]).e, T = tower(el, { dots: [F.io('c2-0.1', null, 0.4), F.io('c2.base-0.2', null, 0.4), F.io('c2.base+1.0', null, 0.4)], tri: F.io('c2.triangle-0.2', null, 0.6), angle: F.io('c2.elevation-1.9', null, 0.6), same: F.io('c2.same+0.2', 'c2.longer-2.6', 0.5, 0.4) });
        F.term('c2.elevation-0.4', 'c2.know-0.4', 'גובה השמש', ['כמה מעלות השמש', 'נמצאת מעל האופק'], { y: 400, s: 104, ss: 54 }); F.say('c2.know', 'c2.same-1.7', ['לפי התאריך,', 'השעה והמקום'], { y: 430, s: 82, cs: [C.sun, C.sun] }); F.num('c2.same-0.3', 'c2.longer-2.5', '45°', ['הצל שווה', 'לגובה המגדל'], { y: 500, s: 220, us: 66, c: C.sun }); F.say('c2.longer-1.7', 999, ['שמש נמוכה,', 'צל ארוך'], { y: 430, s: 92, cs: [null, C.sun] });
      } },
      { a: 'c3-0.4', draw: function () {
        F.space(0.5); var im = F.img('ground/see-shadow'), k = LEFT[2] / 720, pt = function (p) { return [LEFT[0] + p[0] * k, LEFT[1] + p[1] * k]; }, b = pt([420, 270]), t = pt([128, 108]), g = F.go('c3.long-0.9', 'c3.long+0.8'), e = at(b, t, g), z = 'c3.end+0.3'; if (im) put(im, LEFT, F.io('c3-0.3', null, 0.6), [0, 0, 720, 480], 20);
        if (g > 0) { F.poly([b, e], 'rgba(0,0,0,.6)', 16); F.poly([b, e], C.sun, 8, { glow: 12 }); F.dot(b[0], b[1], 14, C.sun); F.dot(e[0], e[1], 14, C.sun); } plate('168 מטרים', (b[0] + t[0]) / 2 + 40, (b[1] + t[1]) / 2 - 96, 56, C.sun, F.io('c3.long+0.6', null, 0.5));
        F.say('c3.houston-0.4', 'c3.long-1.0', ['אנדרטת', 'סן חסינטו'], { y: 470, s: 84, cs: [null, C.sun] }); F.sum(z, [['c3.long-0.3', 'הצל', '168', 'מטרים'], ['c3.long+3.2', 'גובה השמש', '45.5°', ''], ['c3.height-0.4', 'המגדל', '171', 'מטרים'], ['c3.official-0.4', 'בפועל', '172.9', 'מטרים']], { y: 330, step: 128, wide: 540 }); F.text('הבדל של 1%', 1792, 868, { s: 72, w: 800, c: C.mint, al: F.io('c3.percent-1.8', z, 0.5, 0.3) });
        F.rule('c3.end+0.5', 999, ['תמונה מלמעלה לא מראה גובה.', 'הצל מראה אותו.'], { s: 92, cs: [null, C.sun] });
      } },

      /* four: the same field under another Sun */
      { a: 'd1-0.4', draw: function () { F.photo('ch7/low-sun', { z: [1.03, 1.1], x: 0.3, y: 0.4 }); F.shade('r', 0.75); F.say('d1.season-0.2', 999, ['שמש של חורף:', 'נמוכה'], { y: 480, s: 92, cs: [null, C.sun] }); } },
      { a: 'd1.spreads-1.4', draw: function () {
        F.space(0.6); var p = F.io('d1.spreads-1.2', null, 0.6), b = F.go('d1.spreads-0.6', 'd1.spreads+0.6'), n = F.io('d1.half-0.6', null, 0.6); village(1390, 68, p, b); village(530, 31, p, b);
        [[1390, 'שמש גבוהה', 'יוני', '68°', '100%', 'd1.aviv+1.3'], [530, 'שמש נמוכה', 'דצמבר', '31°', '55%', 'd1.december-1.0']].forEach(function (q, i) {
          var c = i ? C.sun : C.w; F.text(q[1], q[0], 262, { s: 66, w: 800, a: 'center', c: c, al: F.io('d1.spreads-1.0', 'd1.aviv-0.6', 0.5, 0.4) }); F.text(q[2], q[0], 262, { s: 70, w: 800, a: 'center', c: c, al: F.io('d1.aviv-0.2', null, 0.5) });
          F.text('השמש בגובה \u2066' + q[3] + '\u2069', q[0], 846, { s: 58, w: 700, a: 'center', al: F.io(q[5], null, 0.5) }); F.text('\u2066' + q[4] + '\u2069 מהאור לכל מטר', q[0], 926, { s: 60, w: 800, a: 'center', c: i ? C.sun : C.mint, al: n });
        }); F.text('אותה אלומה, על שטח גדול פי 1.8', 960, 878, { s: 64, w: 700, a: 'center', c: GOLD, al: F.io('d1.spreads+1.0', 'd1.aviv-0.6', 0.6, 0.4) });
      } },
      { a: 'd2-0.4', draw: function () {
        F.space(0.6); var p = F.io('d2-0.2', null, 0.6), a = F.go('d2.arrived-0.7', 'd2.arrived+0.5'), b = F.go('d2.back-0.6', 'd2.back+0.6'), n = F.io('d2.share-1.0', null, 0.6); [[1400, 'יוני', 1, 100, 64], [540, 'דצמבר', 0.555, 55, 35]].forEach(function (q, i) {
          var w = [q[0], 470, 190], x1 = q[0] + 260, L = 520; F.window(w, function () { lens(farm(-1, 0, q[2]), FIELD, 30, w); }, { al: p }); F.text(q[1], q[0], 254, { s: 60, w: 800, a: 'center', c: i ? C.sun : C.w, al: p });
          box([x1 - L, 690, L, 44], 10, 'rgba(255,255,255,.07)', a); box([x1 - L * q[3] / 100 * a, 690, L * q[3] / 100 * a, 44], 10, GOLD, 1); F.text('הגיע ' + q[3], x1 - L - 26, 728, { s: 46, w: 700, a: 'right', c: GOLD, al: a }); box([x1 - L * q[4] / 100 * b, 748, L * q[4] / 100 * b, 44], 10, C.mint, 1); F.text('חזר ' + q[4], x1 - L - 26, 786, { s: 46, w: 700, a: 'right', c: C.mint, al: b });
          F.text('64%', q[0], 926, { s: 110, w: 800, a: 'center', al: n, ltr: true });
        }); F.text('=', 970, 916, { s: 110, w: 800, a: 'center', c: C.sun, al: n });
      } },
      { a: 'd3-0.4', draw: function () {
        F.space(0.5); var r = F.go('d3.place-0.7', 'd3.place+0.9'), t = 0.45 * (1 - F.go('d3.air-0.5', 'd3.air+0.9')), m = F.go('d3.air+1.6', 'd3.shadow+0.4'), z = 'd3.end+0.3'; scene(r, t, m, F.io('d3-0.2', null, 0.6));
        F.say('d3-0.1', 'd3.place-0.9', ['תמונה', 'גולמית'], { y: 480, s: 96, cs: [null, C.sun] }); F.take(z, [['d3.place-0.4', 'במקום הנכון', 'על המפה'], ['d3.air-0.3', 'בלי האור', 'של האוויר'], ['d3.air+1.7', 'עננים וצללים', 'מסומנים']], { plain: true, y: 360, step: 190 });
        F.rule('d3.end+0.5', 999, ['לא משווים כמה התמונה בהירה.', 'משווים איזה חלק מהאור חזר.'], { s: 92, cs: [null, C.sun] });
      } },
      { a: 'r1-0.4', draw: function () {
        F.space(); var n = F.t < F.at('r1.two-0.3') ? 0 : F.t < F.at('r1.three-0.3') ? 1 : F.t < F.at('r1.four-0.3') ? 2 : 3; F.windows(lamps('r1'), { wait: F.io('r1', null, 0.8), lit: n, y: 480, names: [['מחסירים', 'את האוויר'], ['עוברים', 'יותר פעמים'], ['הצל מגלה', 'את הגובה'], ['משווים איזה', 'חלק חזר']] }, parts);
      } },
      { a: 'r2-0.4', draw: function () {
        F.space(); F.title('r2-0.2', 'r2.sim-0.2', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 }); F.sim('t4-haze', { w: 690, h: 388, a: 'r2.sim-0.1', st: [[0, { t: 0, fix: false }], ['r2.sim+0.6', { t: 0 }], ['r2.guess-1.0', { t: 0.25 }]], box: [200, 90, 1504, 846], al: F.io('r2.sim', 'r2.guess-0.5', 0.6, 0.4) });
        var w = [470, 500, 300], on = F.io('r2.guess-0.8', null, 0.5), t = F.lerp(0.3, 1, F.go('r2.guess+0.4', 'r2.guess+3.4')); F.window(w, function () { lens(farm(t), FIELD, 62, w, on); }, { al: on }); plate('?', w[0], w[1] + 46, 130, C.sun, on);
        F.text('באובך הכי כבד,', 1792, 360, { s: 88, w: 800, al: on }); F.text('לכמה יירד המדד?', 1792, 468, { s: 88, w: 800, al: on }); [['0.9', 1690], ['0.7', 1370], ['0.5', 1050]].forEach(function (q, i) { F.text(q[0], q[1], 730, { s: 150, w: 800, a: 'center', c: C.sun, ltr: true, al: F.io(i === 0 ? 'r2.seven-1.4' : i === 1 ? 'r2.seven-0.2' : 'r2.seven+0.9', null, 0.5) }); });
      } }
    ];
  }
});

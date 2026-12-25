/* Chapter 5, topic 2: where the heat comes from. Four parts, each with the name of the step that follows it in the topic: the Sun that moves from wall to wall,
   the Earth that warms twice, the summer of a satellite, and the heat of its own devices. The idea always comes first; the night picture of a hurricane and
   the cold cabin of Apollo 13 are examples. Voice alone: no music and no effects under words. */
FILM({
  name: 'מאיפה בא החום',
  about: 'מאיפה בא החום: השמש שעוברת מדופן לדופן, כדור הארץ שמחמם גם ביום וגם בלילה, הקיץ של לוויין שהוא בינואר, והחום של המכשירים עצמם',
  sources: ['NASA CERES: החום והאור שכדור הארץ מחזיר, מרץ 2018', 'NASA Earth Observatory: The Legacy of Nimbus', 'צילום הסופה: NSIDC/CIRES, Nimbus Data Rescue Project, 18.9.1964', 'NASA: Apollo 13 Mission Report'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    blue: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 362, d: 8, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 2 · חלק 1 מתוך 4', 'שש דפנות, שש עונות'], ['b1-0.4', 'נושא 2 · חלק 2 מתוך 4', 'כדור הארץ מחמם פעמיים'], ['b3-0.4', 'נושא 2 · חלק 2 מתוך 4 · דוגמה', 'סופה שצולמה בחושך'], ['c1-0.4', 'נושא 2 · חלק 3 מתוך 4', 'הקיץ של הלוויין'],
    ['d1-0.4', 'נושא 2 · חלק 4 מתוך 4', 'כל ואט הופך בסוף לחום'], ['d3-0.4', 'נושא 2 · חלק 4 מתוך 4 · דוגמה', 'אפולו 13'], ['r1-0.4', 'נושא 2 · מאיפה בא החום', 'ארבעת המקורות יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'Topic two: where the heat comes from. In topic one we saw how heat gets out of a satellite. But what |in| warms it up in the first place? There are |four| four sources of heat. One is easy to guess, and |most| one surprises almost everybody. We need to know them all, because whatever comes in has to get out again.',
      'נושא שתיים: מאיפה בא החום. בנושא אחד ראינו איך חום יוצא מלוויין. אבל |in| מה מחמם אותו מלכתחילה? יש |four| ארבעה מקורות של חום. אחד מהם קל לנחש, |most| ואחד מפתיע כמעט תמיד. צריך להכיר את ארבעתם, כי כל חום שנכנס חייב גם לצאת.', 1.0,
      'נושא 2: מאיפה בא החום. בנושא 1 ראינו איך חום יוצא מלוויין. אבל מה מחמם אותו מלכתחילה? יש ארבעה מקורות של חום. אחד מהם קל לנחש, ואחד מפתיע כמעט תמיד. צריך להכיר את ארבעתם, כי כל חום שנכנס חייב גם לצאת.'],
    ['s1', 'There are four parts. |one| First, the Sun, which lights a different wall at every moment. |two| Then, the Earth, which warms the satellite twice. |three| After that, the time of year when the Sun is strongest. |four| And finally, the heat that the satellite makes inside.',
      'בסרטון יש ארבעה חלקים. |one| קודם, השמש, שמאירה בכל רגע דופן אחרת. |two| אחר כך, כדור הארץ, שמחמם את הלוויין פעמיים. |three| אחרי זה, מתי בשנה השמש הכי חזקה. |four| ולבסוף, החום שהלוויין מייצר בפנים.', 1.2],
    ['a1', 'The first source is the |sun| Sun. When its light hits a wall |straight| straight on, every square meter gets thirteen hundred and sixty-one watts, like a small electric heater. This number is called heat |flux| flux. When the wall is tilted, the same light |tilt| spreads over a larger area, so every meter gets less.',
      'המקור הראשון הוא |sun| השמש. כשהאור שלה פוגע |straight| ישר בדופן, כל מטר רבוע מקבל אלף שלוש מאות שישים ואחד ואט, כמו תנור חשמלי קטן. לכמות הזאת קוראים |flux| שטף חום. כשהדופן נוטה, אותו אור |tilt| מתפרס על שטח גדול יותר, ולכן כל מטר מקבל פחות.', 1.1,
      'המקור הראשון הוא השמש. כשהאור שלה פוגע ישר בדופן, כל מטר רבוע מקבל 1,361 ואט, כמו תנור חשמלי קטן. לכמות הזאת קוראים שטף חום. כשהדופן נוטה, אותו אור מתפרס על שטח גדול יותר, ולכן כל מטר מקבל פחות.'],
    ['a2', 'Our camera always looks |down| down at the Earth, so the satellite turns around once in every |turn| orbit, and the Sun moves from wall to wall. First the |top| top wall is lit, then the |rear| rear wall. And then the satellite enters the |shadow| shadow of the Earth, and no wall gets any sunlight.',
      'המצלמה שלנו פונה{ponah} |down| תמיד למטה, אל כדור הארץ. לכן הלוויין מסתובב פעם אחת |turn| בכל הקפה{hakafa}, והשמש עוברת מדופן לדופן. קודם מוארת |top| הדופן העליונה, אחר כך |rear| הדופן האחורית. ואז הלוויין נכנס |shadow| לצל של כדור הארץ, ואף דופן לא מקבלת אור שמש.', 1.0],
    ['a3', 'But there is one wall that the Sun |never| never reaches. Our orbit always keeps the same local time, so the Sun always stays on the |side| same side of the satellite. The wall on the |other| other side stays at zero. That is the best place for the |rad| radiator, the panel that sends the heat out.',
      'אבל יש דופן אחת שהשמש |never| אף פעם לא מגיעה אליה. המסלול שלנו שומר תמיד על אותה שעה מקומית, ולכן השמש נמצאת |side| תמיד באותו צד של הלוויין. הדופן |other| שבצד השני נשארת על אפס. זה המקום הכי טוב |rad| למקרן, הלוח ששולח את החום החוצה.', 4.1],
    ['b1', 'The second source is right |below| below us. By day, clouds, snow and sand send part of the sunlight |back| back up. On average it is about thirty percent, and this share is called |albedo| albedo. Over the day side, this light brings more than |light| two hundred watts to every square meter that faces down.',
      'המקור השני נמצא |below| ממש מתחתינו. ביום, עננים, שלג וחול מחזירים למעלה |back| חלק מאור השמש. בממוצע חוזרים בערך שלושים אחוז, ולחלק הזה קוראים |albedo| אלבדו. מעל הצד המואר, האור הזה מביא |light| יותר ממאתיים ואט לכל מטר רבוע שפונה{poneh} למטה.', 1.0,
      'המקור השני נמצא ממש מתחתינו. ביום, עננים, שלג וחול מחזירים למעלה חלק מאור השמש. בממוצע חוזרים בערך 30 אחוז, ולחלק הזה קוראים אלבדו. מעל הצד המואר, האור הזה מביא יותר מ-200 ואט לכל מטר רבוע שפונה למטה.'],
    ['b2', 'Now we fly into the |night| night side. There is no sunlight here, so the light that comes back drops to |zero| zero. But the heat from below does not stop. On average, a hundred and |left| eighty-nine watts keep coming, all night long. That is because the Earth itself is warm, and like every warm thing, it sends out |infra| heat radiation.',
      'עכשיו נכנסים |night| לצד החשוך. אין כאן שמש, ולכן האור שחוזר יורד |zero| לאפס. אבל החום מלמטה לא נפסק. בממוצע, מאה שמונים |left| ותשעה ואט ממשיכים להגיע, כל הלילה. זה קורה כי כדור הארץ עצמו חם, וכמו כל דבר חם, הוא שולח |infra| קרינת חום.', 2.2,
      'עכשיו נכנסים לצד החשוך. אין כאן שמש, ולכן האור שחוזר יורד לאפס. אבל החום מלמטה לא נפסק. בממוצע, 189 ואט ממשיכים להגיע, כל הלילה. זה קורה כי כדור הארץ עצמו חם, וכמו כל דבר חם, הוא שולח קרינת חום.'],
    ['b3', 'Here is an |storm| example. This hurricane was photographed in nineteen sixty-four, in the middle of the night, without any light at all. The satellite saw only the |heat| heat that comes up from below. The |sea| sea is warm, so it is bright. The tops of the clouds are frozen, |dark| so they are dark.',
      'הנה דוגמה. |storm| סופת ההוריקן הזאת צולמה בשנת אלף תשע מאות שישים וארבע, באמצע הלילה, בלי שום אור. הלוויין ראה |heat| רק את החום שעולה מלמטה. |sea| הים חם, ולכן הוא בהיר. ראשי העננים קפואים, |dark| ולכן הם כהים.', 4.1,
      'הנה דוגמה. סופת ההוריקן הזאת צולמה בשנת 1964, באמצע הלילה, בלי שום אור. הלוויין ראה רק את החום שעולה מלמטה. הים חם, ולכן הוא בהיר. ראשי העננים קפואים, ולכן הם כהים.'],
    ['c1', 'Now back to the Sun. Its light is not the same all |year| year. The path of the Earth around it is not a perfect circle. At the beginning of January we are five million kilometers |near| closer to the Sun than in July. So in January, a satellite gets about seven |percent| percent more sunlight.',
      'נחזור לשמש. האור שלה לא שווה |year| לאורך כל השנה. המסלול של כדור הארץ סביבה הוא לא עיגול מושלם. בתחילת ינואר אנחנו קרובים אליה |near| בחמישה מיליון קילומטרים יותר מאשר ביולי. לכן בינואר לוויין מקבל |percent| בערך שבעה אחוזים יותר אור.', 1.0,
      'נחזור לשמש. האור שלה לא שווה לאורך כל השנה. המסלול של כדור הארץ סביבה הוא לא עיגול מושלם. בתחילת ינואר אנחנו קרובים אליה ב-5 מיליון ק"מ יותר מאשר ביולי. לכן בינואר לוויין מקבל בערך 7 אחוזים יותר אור.'],
    ['c2', "So for a satellite, |summer| summer is in January. Then why is January so cold for us? Because on the ground, what matters is the |tilt| tilt of the Earth. In winter the Sun is low, and the day is short. A satellite doesn't feel the tilt. It feels only the |dist| distance. That is why engineers check |hot| the hottest day of the year, and also the coldest one.",
      'לכן הקיץ של לוויין |summer| הוא בינואר. אז למה בינואר קר אצלנו? כי על הקרקע מה שקובע הוא |tilt| הנטייה של כדור הארץ. בחורף השמש נמוכה, והיום קצר. לוויין לא מרגיש את הנטייה. הוא מרגיש |dist| רק את המרחק. לכן מהנדסים בודקים |hot| את היום הכי חם בשנה, וגם את היום הכי קר.', 3.6],
    ['d1', 'The last source is |inside| inside the satellite. When the camera works, it uses |cam| two hundred watts. Where do they go? Not into the picture. Almost all the electricity that goes into a device turns into |heat| heat. This is called heat |diss| dissipation. While we take pictures, three hundred and |three| twenty-five watts go in, and all of them stay inside as heat.',
      'המקור האחרון נמצא |inside| בתוך הלוויין. כשהמצלמה עובדת, היא צורכת |cam| מאתיים ואט. לאן הם הולכים? לא לתמונה. כמעט כל החשמל שנכנס למכשיר הופך |heat| לחום. לזה קוראים |diss| פיזור חום. בזמן צילום נכנסים שלוש מאות |three| עשרים וחמישה ואט, וכולם נשארים בפנים כחום.', 1.0,
      'המקור האחרון נמצא בתוך הלוויין. כשהמצלמה עובדת, היא צורכת 200 ואט. לאן הם הולכים? לא לתמונה. כמעט כל החשמל שנכנס למכשיר הופך לחום. לזה קוראים פיזור חום. בזמן צילום נכנסים 325 ואט, וכולם נשארים בפנים כחום.'],
    ['d2', 'There is one exception, the |tx| transmitter. Part of its electricity leaves as |radio| radio waves. And when most of the devices are |off| off, only a hundred and twenty-five watts are left. Then the danger is the opposite one: the satellite can get too |cold| cold.',
      'יש יוצא מן הכלל אחד, |tx| המשדר. חלק מהחשמל שלו יוצא |radio| בגלי רדיו. וכשרוב המכשירים |off| כבויים, נשארים רק מאה עשרים וחמישה ואט. אז הסכנה הפוכה: הלוויין עלול |cold| להתקרר מדי.', 1.0,
      'יש יוצא מן הכלל אחד, המשדר. חלק מהחשמל שלו יוצא בגלי רדיו. וכשרוב המכשירים כבויים, נשארים רק 125 ואט. אז הסכנה הפוכה: הלוויין עלול להתקרר מדי.'],
    ['d3', 'This is what happened on |apollo| Apollo thirteen. After an explosion on the way to the Moon, the crew switched off almost |dark| everything, to save the batteries. The heat disappeared together with the electricity, and the cabin cooled down to |six| six degrees.',
      'זה מה שקרה |apollo| באפולו שלוש עשרה. אחרי פיצוץ בדרך לירח, האסטרונאוטים כיבו |dark| כמעט הכול, כדי לחסוך בסוללות. יחד עם החשמל נעלם גם החום, והתא התקרר |six| לשש מעלות.', 5.2,
      'זה מה שקרה באפולו 13. אחרי פיצוץ בדרך לירח, האסטרונאוטים כיבו כמעט הכול, כדי לחסוך בסוללות. יחד עם החשמל נעלם גם החום, והתא התקרר ל-6 מעלות.'],
    ['r1', "Let's go over it once more. |one| The Sun lights one wall after another, but one wall never. |two| The Earth warms us twice: by day with light, and day and night with its own heat. |three| The summer of a satellite is in January. |four| And almost every watt of electricity turns into heat inside.",
      'נסכם. |one| השמש מאירה דופן אחרי דופן, ואחת היא לא מאירה אף פעם. |two| כדור הארץ מחמם פעמיים: ביום באור, וביום ובלילה בחום שלו. |three| הקיץ של לוויין הוא בינואר. |four| וכמעט כל ואט של חשמל הופך בפנים לחום.', 1.5],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you fly our satellite once around the Earth, and see how much sunlight reaches every wall. Before you start, try to guess: |guess| if the orbit always stays above the line between day and night, which wall will get the most sunlight?",
      'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| אתם מטיסים את הלוויין שלנו סביב כדור הארץ, ורואים כמה אור שמש מגיע לכל דופן. לפני שמתחילים, נסו לנחש: |guess| אם המסלול נמצא תמיד מעל הגבול בין יום ללילה, איזו דופן תקבל הכי הרבה אור?', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, H = window.Heat, X = F.x, D = Math.PI / 180, RED = '#ff9447', SUN = '#ffd36b';
    function deg(v) { return '\u2066' + (v < -0.5 ? '\u2212' : '') + Math.abs(Math.round(v)) + '°\u2069'; }
    function th(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, ','); }
    function cover(name, x, y, r, z, ax, ay) { var im = F.img(name); if (!im) return; var k = 2 * r / Math.min(im.naturalWidth, im.naturalHeight) * (z || 1.04), w = im.naturalWidth * k, h = im.naturalHeight * k; X.imageSmoothingQuality = 'high'; X.drawImage(im, x - r - (w - 2 * r) * (ax == null ? 0.5 : ax), y - r - (h - 2 * r) * (ay == null ? 0.5 : ay), w, h); }
    function key(l) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), F.t).v; }

    /* light that hits a wall: straight on, and then the wall leans and the same light covers more of it. th: degrees of lean */
    function beam(lean) {
      var cx = 800, cy = 560, h = 118, k, t, g, c = Math.cos(lean * D), s = Math.sin(lean * D), L = 380; function on(v) { return [cx + v * s, cy + v * c]; } var a = on(-h / c), b = on(h / c);
      g = X.createLinearGradient(0, 0, cx, 0); g.addColorStop(0, 'rgba(255,211,107,0)'); g.addColorStop(0.4, 'rgba(255,211,107,.2)'); g.addColorStop(1, 'rgba(255,211,107,.34)'); X.fillStyle = g; X.beginPath(); X.moveTo(0, cy - h); X.lineTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.lineTo(0, cy + h); X.fill();
      for (k = -2; k <= 2; k++) { t = k * h * 0.42; var end = cx + t / c * s - 26, u = (F.t * 0.55 + 0.17 * (k + 2)) % 1, x0 = 70 + u * (end - 300); F.arrow([x0, cy + t], [x0 + 200, cy + t], SUN, 5, { al: Math.min(1, u * 5, (1 - u) * 5) }); }
      F.poly([on(-L), on(L)], '#566274', 34); F.poly([a, b], mix([86, 98, 116], [255, 224, 138], 0.2 + 0.8 * Math.pow(c, 1.4)), 34, { glow: 24 * c }); return 1361 * c;
    }

    /* our satellite from the back, painted by the sunlight on every wall. o: { p: place on the orbit, yaw, nums: 0..1, only: names of walls whose number is shown } */
    function mix(a, b, u) { return '#' + a.map(function (v, j) { var x = Math.round(v + (b[j] - v) * u); return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
    function hue(v) { return mix([30, 38, 54], [255, 214, 104], Math.pow(v / 1361, 0.7)); }
    function walls(o) {
      var q = H.sunAt(o.p, 22.5), id = {}; H.FACES.forEach(function (f) { id[f[0]] = H.onFace(f[1], o.p, 22.5); });
      F.sat({ stars: 0.8, sat: { wing: q.lit ? Math.atan2(-q.s[0], -q.s[2]) / D : 0, heat: function (i) { return i === 'rad' ? (o.rad ? '#8ff5d6' : hue(id['fy-'])) : id[i] == null ? null : hue(id[i]); } }, cam: { yaw: o.yaw, pitch: 26, dist: o.dist || 6.4, fov: 34, at: [0, 0, 0.05], shift: [-0.2, 0.03] }, sun: q.lit ? q.s : [0.2, -0.4, -0.7], shine: 0.1, amb: q.lit ? 0.42 : 0.24, shadow: 0,
        over: function (c, cam) {
          if (q.lit) S.arrow(c, cam, S.scale(q.s, 2.7), S.scale(q.s, 1.3), SUN, 5); if (o.rad) { c.save(); c.globalAlpha *= o.rad; for (var k = -1; k <= 1; k++) H.ray3(c, cam, [k * 0.26, -0.6, 0.05], [k * 0.34, -1.55, 0.05], RED, 3.2, F.t * 1.5); c.restore(); }
        }, marks: { 'fz-': [0, 0, -0.62], 'fx-': [-0.54, 0, 0], 'fy+': [0, 0.54, 0], 'fy-': [0, -0.54, -0.32] } });
      if (o.map > 0) { X.save(); X.globalAlpha *= o.map; X.scale(2.5, 2.5); H.orbit(X, { x: 532, y: 236, w: 184, h: 150 }, (o.p + 360) % 360, { b: 22.5, k: 0.14, wing: q.lit ? Math.atan2(-q.s[0], -q.s[2]) / D : 0 }, C); X.restore(); }
      Object.keys(o.nums || {}).forEach(function (f) { var m = F.spot[f], al = o.nums[f]; if (!m || al <= 0) return; var s = th(id[f]); X.save(); X.globalAlpha *= al; X.fillStyle = 'rgba(6,11,20,.78)'; X.beginPath(); X.roundRect(m[0] - 74, m[1] - 34, 148, 68, 34); X.fill(); X.restore(); F.text(s, m[0], m[1] + 16, { s: 46, w: 800, a: 'center', al: al }); });
    }

    /* ---- pieces of the topic's simulations ---- */
    function globe(c, st, k) { F.window(c, function () { F.sim('t2-earth', { k: k, crop: [2, 8, 296, 296], box: [c[0] - c[2], c[1] - c[2], 2 * c[2], 2 * c[2]], st: st }); }); }
    function year(st, k) { F.sim('t2-year', { k: k || 'y', crop: [0, 40, 320, 236], box: [20, 205, 1000, 737.5], st: st }); }
    function inside(st, k) { F.sim('t2-watts', { k: k || 'i', crop: [0, 44, 300, 250], box: [0, 165, 960, 800], st: st }); }
    /* the night picture of the storm, 1200 by 1685 points; the storm stands at its bottom */
    function storm(z, cx) { var im = F.img('film/gladys.jpg'); if (!im) return; var w = im.naturalWidth / z, h = w * 1080 / 1920, x0 = Math.max(0, Math.min(im.naturalWidth - w, cx * im.naturalWidth - w / 2)); X.imageSmoothingQuality = 'high'; X.drawImage(im, x0, im.naturalHeight - h, w, h, 0, 0, 1920, 1080); }
    /* winter in the north: the Sun on the left, the axis of the Earth leans away from it */
    function winter() {
      F.scene3(function (c, w, h) {
        var cam = S.orbitCam({ x: 0, y: 0, w: w, h: h, yaw: 90, pitch: 6, dist: 5.6, fov: 32, at: [0, 0, 0], upz: 1, shift: [-0.17, 0.04] }), tilt = S.turn([0, 1, 0], -23.4), q = S.mul(tilt, S.turn([0, 0, 1], 12)), ax = S.apply(tilt, [0, 0, 1]), k;
        S.stars(c, cam, { a: 0.7 }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1, q)], sun: [1, 0, 0], shadow: 0, amb: 0.05 }); S.path(c, cam, [S.scale(ax, 1.02), S.scale(ax, 1.42)], '#ffffff', 3.5); S.path(c, cam, [S.scale(ax, -1.02), S.scale(ax, -1.42)], '#ffffff', 3.5);
        for (k = -2; k <= 2; k++) S.arrow(c, cam, [2.5, 0, k * 0.36], [1.5, 0, k * 0.36], SUN, 3); var p = cam.at(S.scale(S.apply(q, S.ll(35, 31.5)), 1.01)); c.fillStyle = '#fff'; c.beginPath(); c.arc(p[0], p[1], 5, 0, 7); c.fill(); c.fillStyle = C.coral; c.beginPath(); c.arc(p[0], p[1], 3.4, 0, 7); c.fill(); F.spot.us = [p[0] * 2.5, p[1] * 2.5];
      });
    }

    /* the four sources as round windows: a list at the start, the same list at the end */
    var NAMES = [['השמש:', 'דופן אחרי דופן'], ['כדור הארץ', 'מחמם פעמיים'], ['הקיץ', 'של הלוויין'], ['החום', 'מבפנים']];
    function parts(i, px, py, r, sh) {
      if (i === 0) cover('ch5/sun-star', px, py, r, 1.5, 0.5, 0.5);
      else if (i === 1) F.sim('t2-earth', { k: 'w', crop: [2, 8, 296, 296], box: [px - r * 1.06, py - r * 1.06, 2.12 * r, 2.12 * r], st: [[0, { what: 'heat', u: 190 }]] });
      else if (i === 2) F.sim('t2-year', { k: 'w', crop: [112, 62, 200, 200], box: [px - r, py - r, 2 * r, 2 * r], st: [[0, { d: 3 }]] });
      else F.sat({ sat: { open: 1, dim: 1, wing: 20, dish: [40, 20], glow: { camera: RED, tube: RED, computer: '#ffc06a' } }, stars: 0, cam: { yaw: 52, pitch: 20, dist: 7.4, fov: 32, at: [0, 0, 0.1], shift: sh }, sun: [0.4, 0.5, -0.7], shine: 0.4, amb: 0.32 });
    }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        F.clip('ocean', { speed: 0.4 }); F.shade('r', 0.6); F.sat({ stars: 0, sat: { wing: 48 }, q: S.mul(S.turn([0, 0, 1], -20 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 16, dist: 9.0, fov: 32, at: [0, 0, 0], shift: [-0.19, -0.03] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 });
        F.title(0.3, 's0.in-0.8', 'פרק 5 · נושא 2', ['מאיפה', 'בא החום'], { y: 470, s: 118 }); F.say('s0.in-0.3', 's0.four-0.4', ['מה מחמם', 'את הלוויין?'], { y: 450, s: 96 }); F.say('s0.four-0.1', 's0.most-0.4', ['ארבעה', 'מקורות של חום'], { y: 450, s: 92, cs: [C.sun] }); F.say('s0.most-0.1', 999, ['כל מה שנכנס,', 'חייב גם לצאת'], { y: 450, s: 84, cs: [null, C.sun] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('מאיפה בא החום: ארבעה מקורות', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES }, parts); } },

      /* ---- part 1: the Sun ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () { F.photo('ch5/sun-star', { z: [1.04, 1.12], x: 0.9 }); F.shade('r', 0.5); F.say('a1.sun-0.2', 999, ['מקור ראשון:', 'השמש'], { y: 450, s: 96, cs: [null, C.sun] }); } },
      { a: 'a1.straight-0.9', fi: 0.8, draw: function () {
        var lean = 60 * F.go('a1.tilt-1.5', 'a1.tilt+1.2'); F.space(); var w = beam(lean); F.num('a1.straight+0.6', 'a1.flux-1.7', '1,361', 'ואט לכל מטר רבוע', { y: 540, s: 200, c: C.sun }); F.term('a1.flux-1.4', 'a1.tilt-1.6', 'שטף חום', ['כמה ואט מגיעים', 'לכל מטר רבוע.'], { y: 420, s: 108 });
        F.num('a1.tilt-1.3', 999, th(w), 'ואט לכל מטר רבוע', { y: 540, s: 200, c: C.sun }); F.say('a1.tilt+0.6', 999, ['אותו אור, שטח גדול יותר'], { y: 760, s: 52 });
      } },
      { a: 'a2-0.4', fi: 0.9, draw: function () {
        var p = key([['a2-0.4', -8], ['a2.turn', -8], ['a2.top+0.6', 8], ['a2.rear-0.8', 20], ['a2.rear+0.8', 88], ['a2.shadow-0.6', 100], ['a2.shadow+1.4', 150], ['a3-0.4', 178]]), n = {}; n['fz-'] = F.io('a2.top-0.2', 'a2.rear-0.3', 0.5); n['fx-'] = F.io('a2.rear+0.3', 'a2.shadow-0.2', 0.5); F.space(); walls({ p: p, yaw: 142, nums: n, map: F.io('a2.down-0.2', null, 0.7) });
        F.say('a2.down-0.2', 'a2.turn-0.4', ['המצלמה', 'תמיד למטה'], { y: 350, s: 88 }); F.say('a2.turn-0.1', 'a2.top-0.9', ['סיבוב אחד', 'בכל הקפה'], { y: 350, s: 88, cs: [C.sun] }); F.say('a2.top-0.6', 'a2.rear-0.5', ['מוארת הדופן', 'העליונה'], { y: 350, s: 88, cs: [null, C.sun] }); F.say('a2.rear-0.1', 'a2.shadow-0.5', ['עכשיו', 'הדופן האחורית'], { y: 350, s: 88, cs: [null, C.sun] }); F.say('a2.shadow-0.1', 999, ['ובצל:', 'אף דופן'], { y: 350, s: 92, cs: [C.ice] });
      } },
      { a: 'a3-0.4', fi: 0.9, draw: function () {
        var yaw = 142 + 84 * F.go('a3.side+0.8', 'a3.other+0.8'), o = F.io('a3.rad-0.5', null, 0.8); F.space(); walls({ p: key([['a3-0.4', 20], ['a3.other+1', 70], ['a3.end+3', 96]]), yaw: yaw, nums: { 'fy+': F.io('a3.side-0.2', 'a3.side+1.6', 0.5), 'fy-': F.io('a3.other+0.6', 'a3.rad-0.6', 0.5) }, rad: o });
        F.say('a3.never-0.4', 'a3.side-0.5', ['דופן אחת', 'לא רואה שמש'], { y: 450, s: 88, cs: [C.mint] }); F.say('a3.side-0.2', 'a3.other-0.4', ['השמש תמיד', 'באותו צד'], { y: 450, s: 88, cs: [C.sun] }); F.say('a3.other-0.1', 'a3.rad-0.5', ['בצד השני:', 'אפס'], { y: 450, s: 92, cs: [null, C.mint] }); F.say('a3.rad-0.2', 'a3.end+0.7', ['כאן שמים', 'את המקרן'], { y: 450, s: 92, cs: [null, C.mint] }); F.rule('a3.end+0.5', 999, ['השמש עוברת מדופן לדופן.', 'דופן אחת נשארת תמיד בצל.'], { s: 88, cs: [C.sun, C.mint] });
      } },

      /* ---- part 2: the Earth, twice ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () { F.clip('blue', { speed: 0.55 }); F.shade('r', 0.72); F.say('b1.below-0.2', 'b1.back-0.6', ['מקור שני:', 'כדור הארץ'], { y: 450, s: 96, cs: [null, C.ice] }); F.say('b1.back-0.3', 999, ['חלק מאור השמש', 'חוזר למעלה'], { y: 450, s: 84, cs: [null, C.sun] }); } },
      { a: 'b1.albedo-0.9', fi: 0.8, draw: function () { F.space(); globe([560, 560, 370], [['b1.albedo-0.9', { what: 'light', u: 128 }], ['b2-0.4', { u: 176, ease: 'lin' }]], 'l'); F.term('b1.albedo-0.2', 'b1.light-0.9', 'אלבדו', ['החלק מאור השמש', 'שכדור הארץ מחזיר.'], { y: 420, s: 120 }); F.num('b1.light-0.5', 999, '200', 'ואט ויותר לכל מטר רבוע, מלמטה', { y: 540, s: 210, us: 46, c: '#dfe9ff' }); } },
      { a: 'b2-0.4', fi: 0.8, draw: function () {
        F.space(); F.sim('t2-earth', { k: 'g', crop: [304, 34, 270, 172], box: [60, 200, 1010, 643], st: [['b2-0.4', { what: 'light', u: 200 }], ['b2.night-0.2', { u: 226, ease: 'lin' }], ['b2.zero+0.3', { u: 280 }], ['b2.infra', { u: 344, ease: 'lin' }]] });
        F.text('חום', 1032, 400, { s: 50, w: 800, c: RED, al: F.io('b2+0.4', null, 0.5) }); F.text('אור שחוזר', 445, 420, { s: 50, w: 800, c: '#dfe9ff', al: F.io('b2+0.4', null, 0.5) }); [['לילה', 268, C.ice], ['יום', 590, C.sun], ['לילה', 930, C.ice]].forEach(function (q) { F.text(q[0], q[1], 896, { s: 44, w: 700, a: 'center', c: q[2], al: F.io('b2+0.4', null, 0.5) }); }); F.say('b2.night-0.3', 'b2.zero-0.4', ['בצד החשוך'], { y: 470, s: 88, cs: [C.ice] }); F.num('b2.zero-0.2', 'b2.left-1.4', '0', 'ואט של אור שחוזר', { y: 540, s: 210, c: '#dfe9ff' }); F.num('b2.left-0.9', 999, '189', 'ואט של חום, כל הלילה', { y: 540, s: 210, c: RED });
      } },
      { a: 'b2.infra-1.6', fi: 0.8, draw: function () { F.space(); globe([560, 560, 370], [['b2.infra-1.6', { what: 'heat', u: 330 }], ['b3-0.4', { u: 372, ease: 'lin' }]], 'h'); F.term('b2.infra-0.3', 999, 'קרינת כדור הארץ', ['החום שהוא שולח בעצמו,', 'ביום ובלילה.'], { y: 420, s: 84 }); } },
      { a: 'b3-0.4', fi: 0.9, draw: function () {
        var z = 1.2 + 0.06 * F.go('b3-0.4', 'b3.end+3'), g = X.createLinearGradient(820, 0, 1500, 0); storm(z, 0.62); g.addColorStop(0, 'rgba(4,8,18,0)'); g.addColorStop(1, 'rgba(4,8,18,.9)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); F.shade('t', 0.7);
        F.say('b3.storm', 'b3.heat-0.5', ['1964,', 'באמצע הלילה'], { y: 450, s: 84, cs: [C.sun] }); F.say('b3.heat-0.2', 'b3.sea-0.5', ['הלוויין ראה', 'רק חום'], { y: 450, s: 88, cs: [null, C.sun] }); F.say('b3.sea-0.2', 'b3.end+0.7', ['ים חם: בהיר'], { y: 440, s: 72, cs: [C.sun] }); F.say('b3.dark-0.8', 'b3.end+0.7', ['ענן קפוא: כהה'], { y: 560, s: 72, cs: [C.ice] }); F.rule('b3.end+0.5', 999, ['ביום: אור שחוזר, וגם חום.', 'בלילה: נשאר רק החום.'], { s: 88, cs: [null, C.sun] });
      } },

      /* ---- part 3: the summer of a satellite ---- */
      { a: 'c1-0.4', fi: 0.9, draw: function () { F.space(); year([['c1-0.4', { d: 60 }], ['c1.near-2.6', { d: 184, ease: 'lin' }], ['c1.near-2.0', { d: 184 }], ['c1.near+1.0', { d: 364 }]]); F.say('c1.year-0.2', 'c1.near-0.5', ['המסלול הוא', 'לא עיגול מושלם'], { y: 450, s: 80 }); F.say('c1.near-0.2', 'c1.percent-0.6', ['בינואר: קרוב', 'ב-5 מיליון ק"מ'], { y: 450, s: 80, cs: [null, C.sun] }); F.num('c1.percent-0.3', 999, '\u20667%\u2069', 'יותר אור שמש בינואר', { y: 540, s: 220, c: C.sun }); } },
      { a: 'c2-0.4', fi: 0.6, draw: function () { F.space(); year([['c2-0.4', { d: 364 }]], 'z'); F.say('c2.summer-0.3', 999, ['הקיץ של לוויין:', 'ינואר'], { y: 450, s: 84, cs: [null, C.sun] }); } },
      { a: 'c2.tilt-1.2', fi: 0.8, draw: function () { F.space(); winter(); var u = F.spot.us; if (u) F.text('ישראל', u[0] + 26, u[1] + 14, { s: 44, w: 800, a: 'left', al: F.io('c2.tilt', null, 0.5) }); F.say('c2.tilt-0.6', 'c2.dist-3.6', ['אצלנו קובעת', 'הנטייה'], { y: 420, s: 88, cs: [null, C.ice] }); F.say('c2.tilt+1.8', 'c2.dist-3.6', ['שמש נמוכה, יום קצר'], { y: 620, s: 56 }); F.say('c2.dist-3.2', 999, ['לוויין לא מרגיש', 'את הנטייה'], { y: 420, s: 80 }); } },
      { a: 'c2.dist-0.7', fi: 0.8, draw: function () {
        F.space(); year([['c2.dist-0.7', { d: 364 }], ['c2.hot+0.8', { d: 364 }], ['c2.end-0.2', { d: 184 }]], 'q'); F.say('c2.dist-0.3', 'c2.hot-0.5', ['הוא מרגיש', 'רק את המרחק'], { y: 450, s: 88, cs: [null, C.sun] }); F.num('c2.hot-0.2', 'c2.end+0.7', '1,408', 'ואט: היום החם, בינואר', { y: 450, s: 150, us: 50, c: C.sun }); F.num('c2.end-2.1', 'c2.end+0.7', '1,317', 'ואט: היום הקר, ביולי', { y: 760, s: 150, us: 50, c: C.ice });
        F.rule('c2.end+0.5', 999, ['על הקרקע קובעת הנטייה.', 'בחלל קובע רק המרחק.'], { s: 88, cs: [null, C.sun] });
      } },

      /* ---- part 4: the heat inside ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () { F.space(); inside([['d1-0.4', { at: 'idle' }], ['d1.cam-0.3', { at: 'cam' }]]); F.say('d1.inside-0.2', 'd1.cam-0.5', ['מקור רביעי:', 'הלוויין עצמו'], { y: 450, s: 88, cs: [null, C.sun] }); F.num('d1.cam-0.2', 'd1.heat-1.8', '200', 'ואט צורכת המצלמה', { y: 540, s: 210 }); F.say('d1.heat-1.4', 'd1.diss-0.5', ['החשמל', 'הופך לחום'], { y: 450, s: 92, cs: [null, RED] }); F.term('d1.diss-0.2', 'd1.three-1.4', 'פיזור חום', ['החום שמכשירים', 'מייצרים כשהם עובדים.'], { y: 420, s: 108 }); F.num('d1.three-0.9', 999, '325', 'ואט נשארים בפנים כחום', { y: 540, s: 210, c: RED }); } },
      { a: 'd2-0.4', fi: 0.8, draw: function () { F.space(); inside([['d2-0.4', { at: 'tx', ef: 20 }], ['d2.off-0.4', { at: 'idle' }]], 'x'); F.say('d2.tx-0.4', 'd2.radio-0.5', ['יוצא מן הכלל:', 'המשדר'], { y: 450, s: 88, cs: [null, C.ice] }); F.num('d2.radio-0.2', 'd2.off-0.6', '30', 'ואט יוצאים כגלי רדיו', { y: 540, s: 210, c: C.ice }); F.num('d2.off-0.2', 'd2.cold-0.8', '125', 'ואט, כשרוב המכשירים כבויים', { y: 540, s: 210, us: 48, c: C.sun }); F.say('d2.cold-0.5', 999, ['הסכנה ההפוכה:', 'קר מדי'], { y: 450, s: 88, cs: [null, C.ice] }); } },
      { a: 'd3-0.4', fi: 0.9, draw: function () { F.photo('ch5/apollo13', { z: [1.03, 1.12], x: 0.35 }); F.shade('r', 0.7); F.say('d3.apollo+0.2', 'd3.dark-0.5', ['פיצוץ', 'בדרך לירח'], { y: 450, s: 88 }); F.say('d3.dark-0.2', 'd3.six-0.7', ['מכבים חשמל,', 'והחום נעלם'], { y: 450, s: 84, cs: [null, C.ice] }); F.num('d3.six-0.4', 'd3.end+0.7', deg(6), 'בתוך התא', { y: 540, s: 240, c: C.ice }); F.rule('d3.end+0.5', 999, ['כמעט כל ואט של חשמל הופך לחום.', 'מכבים מכשירים, ומכבים גם את התנור.'], { s: 84, cs: [null, C.sun] }); } },

      /* ---- once more, and over to you ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var t = F.t, lit = 0; ['one', 'two', 'three', 'four'].forEach(function (n, i) { if (t > F.at('r1.' + n + '-0.2')) lit = i; }); F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.3', null, 0.6), lit: lit, names: [['השמש: תמיד', 'דופן אחרת'], ['כדור הארץ:', 'באור ובחום'], ['הקיץ', 'הוא בינואר'], ['כל ואט', 'הופך לחום']] }, parts); } },
      { a: 'r2-0.4', fi: 0.8, draw: function () { F.space(); walls({ p: key([['r2-0.4', -20], ['r2.end+1.4', 60]]), yaw: 142, dist: 7.4 }); F.title('r2.turn-0.3', 'r2.guess-0.5', '', ['עכשיו תורכם'], { y: 480, s: 108 }); F.say('r2.guess-0.2', 999, ['מסלול על הגבול', 'בין יום ללילה:', 'איזו דופן הכי מוארת?'], { y: 420, s: 72, cs: [null, null, C.sun] }); } }
    ];
  }
});

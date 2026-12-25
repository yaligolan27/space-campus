/* Chapter 6, topic 6: to run a satellite from afar. Four parts, by the steps of the topic: to read what it measures, to send a command that cannot be taken back, to plan a whole day in advance, and a satellite that went silent. The same two graphs, gates and memory that the learner meets in the steps, drawn large. */
FILM({
  name: 'לנהל לוויין מרחוק',
  about: 'אחרי השיגור אף אחד כבר לא נוגע בלוויין. איך יודעים מה מצבו, ואיך שומרים עליו? איך מוצאים את הסיבה לתקלה מתוך המדידות, למה כל פקודה עוברת שלושה שערים, איך מתכננים יממה שלמה מראש, ומה הלוויין עושה כשהוא לבד. דוגמאות: אפולו 13, הנחתת Viking 1, החללית New Horizons ו-Voyager 2.',
  sources: ['NASA: Apollo 13 Flight Journal', 'NASA/JPL: Viking Lander 1, 1976 to 1982', 'NASA: New Horizons phones home, 2015', 'NASA/JPL: Voyager 2 communications pause, 2023'],
  clips: {
    night: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 1794.2, d: 13.6, vf: 'hflip,vflip', credit: 'NASA, Earth in 4K' },
    console: { url: 'https://images-assets.nasa.gov/video/jsc2021m000790_JSC_MCC/jsc2021m000790_JSC_MCC~orig.mp4', a: 119.3, d: 7.2, credit: 'NASA' },
    think: { url: 'https://images-assets.nasa.gov/video/jsc2021m000790_JSC_MCC/jsc2021m000790_JSC_MCC~orig.mp4', a: 127.3, d: 6.4, credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 6 · חלק 1 מתוך 4', 'לקרוא את המדידות של הלוויין'], ['a5-0.4', 'נושא 6 · חלק 1 מתוך 4 · דוגמה', 'אפולו 13, אפריל 1970'], ['b1-0.4', 'נושא 6 · חלק 2 מתוך 4', 'פקודה שנשלחה אי אפשר להחזיר'], ['b2-0.4', 'נושא 6 · חלק 2 מתוך 4 · דוגמה', 'הנחתת Viking 1 במאדים'], ['b3-0.4', 'נושא 6 · חלק 2 מתוך 4', 'פקודה שנשלחה אי אפשר להחזיר'],
    ['c1-0.4', 'נושא 6 · חלק 3 מתוך 4', 'לתכנן יממה שלמה מראש'], ['c3-0.4', 'נושא 6 · חלק 3 מתוך 4 · דוגמה', 'New Horizons ליד פלוטו'], ['d1-0.4', 'נושא 6 · חלק 4 מתוך 4', 'כשהלוויין משתתק'], ['d3-0.4', 'נושא 6 · חלק 4 מתוך 4 · דוגמה', 'Voyager 2, קיץ 2023'], ['r1-0.4', 'נושא 6 · לנהל לוויין מרחוק', 'ארבעת החלקים יחד'], ['r2-0.4', '', '']],
  rows: [
    ['s0', 'Topic six: running a satellite from afar. We talk to our satellite for ten minutes, and then it |gone| disappears for an hour and a half. So how do we |care| take care of something that we cannot see?',
      'נושא 6: לנהל לוויין מרחוק. אנחנו מדברים עם הלוויין שלנו עשר דקות, ואז הוא |gone| נעלם לשעה וחצי. אז איך |care| שומרים על משהו שלא רואים?', 1.2],
    ['s1', 'There are four parts. |one| First, reading what the satellite measures. |two| Then, sending a command that cannot be taken back. |three| After that, planning a whole day in advance. |four| And at the end, a satellite that goes silent.',
      'בסרטון יש ארבעה חלקים. |one| קודם נקרא את המדידות של הלוויין. |two| אחר כך נשלח פקודה שאי אפשר להחזיר. |three| אחרי זה נתכנן יממה שלמה מראש. |four| ובסוף, לוויין שמשתתק.', 1.4],
    ['a1', 'With the pictures, the satellite also sends hundreds of numbers about |itself| itself: how full the |battery| battery is, how fast the |wheels| wheels turn, how |warm| warm every part is. This is |telemetry| telemetry. It is all that we know about its health.',
      'יחד עם התמונות הלוויין שולח גם מאות מספרים |itself| על עצמו: כמה |battery| הסוללה מלאה, כמה מהר |wheels| הגלגלים מסתובבים, |warm| וכמה חם בכל חלק. לזה קוראים |telemetry| טלמטריה. רק ממנה אנחנו יודעים מה מצב הלוויין.', 1.4],
    ['a2', 'Every measurement has |limits| limits. When it crosses one, a red |light| light goes on in the control room. The light tells us |what| what is wrong, but not |why| why. So we ask two questions.',
      'לכל מדידה יש |limits| גבולות. כשהיא חוצה גבול, בחדר הבקרה נדלקת |light| נורה אדומה. הנורה אומרת לנו |what| מה לא בסדר, אבל לא |why| למה. לכן שואלים שתי שאלות.', 1.2],
    ['a3', 'First: what changed |first| first? Here, one |wheel| wheel takes too much current, and the satellite |points| points badly. But the current began to rise more than an hour |before| earlier. So the wheel is the |cause| reason, and the bad pointing is only the result.',
      'השאלה הראשונה: מה השתנה |first| קודם? כאן |wheel| גלגל אחד צורך יותר מדי זרם, |points| והלוויין לא מכוון טוב. אבל הזרם התחיל לעלות יותר משעה |before| לפני כן. אז הגלגל הוא |cause| הסיבה, והכיוון הגרוע הוא רק התוצאה.', 1.6],
    ['a4', 'Second: what |else| else should have changed? Here, the battery |jumps| jumps to sixty-two degrees in one second, and nothing else |moves| moves. No battery warms up so fast. So the battery is fine, and the |sensor| sensor is broken.',
      'השאלה השנייה: מה |else| עוד היה צריך להשתנות? כאן הסוללה |jumps| קופצת ל-62 מעלות בשנייה אחת, ושום דבר אחר |moves| לא זז. אף סוללה לא מתחממת כל כך מהר. אז הסוללה בסדר גמור, |sensor| והמד הוא שהתקלקל.', 1.6],
    ['a5', 'This was the question about Apollo |thirteen| thirteen. Many numbers went wrong at once, and in Houston they first blamed the |sensors| sensors. But the voltage, the current and the oxygen all told the same |story| story, and the crew saw gas |escaping| escaping into space. The problem was |real| real.',
      'זאת הייתה השאלה גם באפולו |thirteen| 13. הרבה מספרים יצאו מהגבולות בבת אחת, וביוסטון חשבו קודם |sensors| שהמדידות שגויות. אבל המתח, הזרם והחמצן סיפרו כולם |story| את אותו סיפור, והצוות ראה גז |escaping| בורח לחלל. התקלה הייתה |real| אמיתית.', 5.8],
    ['b1', 'Now the other direction. A |command| command flies up at the speed of light, and the satellite obeys. We cannot call it |back| back. And if it turns the |antenna| antenna away from us, the satellite will not hear the next one.',
      'עכשיו הכיוון השני. |command| פקודה עולה אל הלוויין במהירות האור, והוא מבצע אותה. אי אפשר |back| להחזיר אותה. ואם היא הפנתה |antenna| את האנטנה לצד אחר, הלוויין לא ישמע את הפקודה הבאה.', 1.4],
    ['b2', 'It has happened. |viking| Viking One worked on Mars for six years. Then it received new |software| software for its battery. By mistake, this was written over the |data| data that told the antenna where the Earth is. For four months, people |called| called it. It never answered.',
      'זה כבר קרה. |viking| הנחתת Viking 1 עבדה במאדים שש שנים. ואז שלחו אליה |software| תוכנה חדשה לסוללה. בטעות היא נכתבה במקום |data| הנתונים שאומרים לאנטנה איפה כדור הארץ. ארבעה חודשים |called| קראו לה, והיא לא ענתה.', 1.8],
    ['b3', 'So every command passes three |gates| gates. On the |ground| ground, a computer model tries it first, and finds a typing mistake. On the |way| way, a check number shows if even one bit has changed. And in the |satellite| satellite, protection rules stop a command that is dangerous right now, like a turn in the middle of a picture.',
      'לכן כל פקודה עוברת שלושה |gates| שערים. |ground| על הקרקע, דגם ממוחשב מנסה אותה קודם, ומגלה טעות הקלדה. |way| בדרך, סכום ביקורת מראה אם אפילו ביט אחד השתנה. |satellite| ובלוויין עצמו, כללי הגנה עוצרים פקודה שמסוכנת ברגע הזה, כמו סיבוב באמצע צילום.', 4.0],
    ['c1', 'Most of the day, our satellite is |alone| alone. So we send it a |list| list of commands, each with its own time. |fortytwo| Ten forty-two: turn to the fields. |fortyfour| Ten forty-four: take pictures. |fiftythree| Ten fifty-three: send them down. It has a clock, and does it all by |itself| itself.',
      'רוב היממה הלוויין שלנו |alone| לבד. לכן שולחים לו |list| רשימה של פקודות, ולכל אחת יש שעה משלה. |fortytwo| 10:42, להסתובב אל השדות. |fortyfour| 10:44, לצלם. |fiftythree| 10:53, לשדר לתחנה. יש לו שעון, והוא עושה הכול |itself| לבד.', 1.4],
    ['c2', 'The pictures wait in the |memory| memory until the next station. With one station, there is a |gap| gap of more than six hours every day. The memory |top| fills up, and one picture in |five| five is lost. With |two| two stations, nothing is lost.',
      'התמונות מחכות |memory| בזיכרון עד התחנה הבאה. כשיש רק תחנה אחת, בכל יום יש |gap| הפסקה של יותר משש שעות. הזיכרון |top| מתמלא עד הסוף, ותמונה אחת מכל |five| חמש הולכת לאיבוד. עם |two| שתי תחנות שום תמונה לא הולכת לאיבוד.', 1.6],
    ['c3', 'In twenty fifteen, |horizons| New Horizons flew past Pluto. A signal from there takes four and a half |hours| hours, so the whole visit was |written| written in advance. For almost a day it was |silent| silent, busy with the pictures. Then came a short message: all is |well| well. The pictures came down for more than a |year| year.',
      'ב-2015 חלפה |horizons| החללית New Horizons ליד פלוטו. אות משם מגיע אחרי ארבע |hours| שעות וחצי, ולכן כל הביקור |written| נכתב מראש. כמעט יממה שלמה היא |silent| שתקה, כי הייתה עסוקה בצילום. ואז הגיעה הודעה קצרה: הכול |well| תקין. התמונות עצמן המשיכו להגיע יותר |year| משנה.', 4.4],
    ['d1', 'And if something goes |wrong| wrong while nobody is there? The satellite has to save itself. It |stops| stops taking pictures, turns its wings to the |sun| Sun, switches |off| off what can wait, and |calls| calls us. This is called |safe| safe mode.',
      'ומה אם משהו |wrong| משתבש כשאף אחד לא שם? הלוויין צריך להציל את עצמו. הוא |stops| מפסיק לצלם, מפנה את הכנפיים |sun| אל השמש, |off| מכבה מה שיכול לחכות, |calls| וקורא לנו. לזה קוראים |safe| מצב בטוח.', 1.8],
    ['d2', 'But if it |tumbles| tumbles, the narrow beam of the dish passes us for only a few |seconds| seconds in every turn. So it calls through two |wide| wide antennas, one on each side, and one of them always sees the Earth. They are weak, so it speaks |slowly| slowly: its name, its battery, and what happened.',
      'אבל אם הוא |tumbles| מתהפך, האלומה הצרה של הצלחת חולפת עלינו רק כמה |seconds| שניות בכל סיבוב. לכן הוא קורא דרך שתי אנטנות |wide| רחבות, אחת בכל צד, ותמיד אחת מהן רואה את כדור הארץ. הן חלשות, ולכן הוא מדבר |slowly| לאט: השם שלו, מצב הסוללה, ומה קרה.', 1.6],
    ['d3', 'In twenty twenty-three, a wrong command turned the antenna of |voyager| Voyager Two away from the Earth. Only two |degrees| degrees, and it went silent, twenty billion kilometres |away| away. One very |strong| strong command was sent from Australia: turn back. The answer came after thirty-seven |hours| hours. And even without it, Voyager finds the |earth| Earth by itself a few times a year.',
      'ב-2023 פקודה שגויה הסיטה את האנטנה של |voyager| Voyager 2 מכדור הארץ. רק שתי |degrees| מעלות, והיא השתתקה, במרחק של 20 מיליארד |away| קילומטר. מאוסטרליה שלחו אליה פקודה אחת |strong| חזקה מאוד: להסתובב בחזרה. התשובה הגיעה אחרי 37 |hours| שעות. וגם בלי הפקודה הזאת, כמה פעמים בשנה היא מוצאת |earth| את כדור הארץ בעצמה.', 4.6],
    ['r1', "Let's go over it once more. |one| We read the telemetry, and ask what changed first, and what else changed. |two| Every command passes three gates, because we cannot take it back. |three| The day is planned in advance, and the pictures wait in the memory. |four| And when something goes wrong, the satellite saves itself, and calls us slowly.",
      'נסכם. |one| קוראים את הטלמטריה, ושואלים מה השתנה קודם, ומה עוד השתנה. |two| כל פקודה עוברת שלושה שערים, כי אי אפשר להחזיר אותה. |three| מתכננים את היממה מראש, והתמונות מחכות בזיכרון. |four| וכשמשהו משתבש, הלוויין מציל את עצמו, וקורא לנו לאט.', 1.8],
    ['r2', "And now it's your |turn| turn. In the first |sim| demonstration, you read the measurements of our satellite. Here is one |case| case: the current from the wings falls to half, and the battery gets emptier after every trip. Try to |guess| guess: what is broken, the battery or a wing?",
      'עכשיו |turn| תורכם. בהדגמה |sim| הראשונה אתם קוראים את המדידות של הלוויין שלנו. הנה |case| מקרה אחד: הזרם מהכנפיים ירד בחצי, והסוללה ריקה יותר אחרי כל הקפה. נסו |guess| לנחש: מה התקלקל, הסוללה או הכנף?', 3.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, P = window.Parts, N = window.Link, X = F.x, D = Math.PI / 180, TAU = 2 * Math.PI, SUN = C.sun, GREY = '#a9b8d4', RED = '#ff6e8c';
    function soft(u) { u = F.clamp(u); return u * u * (3 - 2 * u); }
    function alpha(al, fn) { if (al <= 0) return; X.save(); X.globalAlpha *= Math.min(1, al); fn(); X.restore(); }
    function key(l, t) { return F.key(l.map(function (k) { return [k[0], { v: k[1] }]; }), t == null ? F.t : t).v; }
    function lamps(row) { return ['one', 'two', 'three', 'four'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    /* ---- the measurements, minute by minute through three trips around the Earth: the same numbers as in the first demonstration. bad: the minute at which something breaks ---- */
    var T0 = 98.6, LIT = 63.6, END = 295; function noise(i, k) { return F.rnd(i, k) - 0.5; }
    var SHOW = {
      amps: { name: 'הזרם של הגלגל', y: [0, 1.7], hi: 1, f: function (m, bad) { var i = Math.round(m * 2), d = Math.max(0, m - bad); return 0.36 + 0.06 * noise(i, 5) + 0.0052 * d * (1 + 0.5 * noise(i, 6)); } },
      aim: { name: 'שגיאת הכיוון', y: [0, 0.13], hi: 0.05, f: function (m, bad) { var i = Math.round(m * 2), d = Math.max(0, m - bad - 85); return 0.018 + 0.014 * noise(i, 7) + 0.0006 * d * (1.3 + noise(i, 8)); } },
      warm: { name: 'חום הסוללה', y: [2, 44], lo: 10, hi: 30, f: function (m, bad) { var d = Math.max(0, m - bad); return 17 + 3 * Math.sin((m % T0 / T0 - 0.35) * TAU) * Math.exp(-d / 50) + 0.4 * noise(Math.round(m * 2), 3) + 30 * (1 - Math.exp(-d / 170)); } },
      jump: { name: 'חום הסוללה', y: [4, 70], lo: 10, hi: 30, f: function (m, bad) { return m > bad ? 62 : 17 + 3 * Math.sin((m % T0 / T0 - 0.35) * TAU) + 0.5 * noise(Math.round(m * 2), 3); } },
      full: { name: 'טעינת הסוללה', y: [60, 108], f: function (m) { var p = m % T0; return p > LIT ? 100 - 20 * (p - LIT) / (T0 - LIT) : Math.min(100, 80 + 20 * p / 48); } },
      wing: { name: 'הזרם מהכנפיים', y: [-3, 21], f: function (m, bad) { var p = m % T0, i = Math.round(m * 2); return p > LIT ? 0 : (m > (bad || 1e9) ? 8.7 : 17.4) * Math.min(1, p / 1.5) + 0.3 * noise(i, 2); } },
      sink: { name: 'טעינת הסוללה', y: [40, 106], f: function (m, bad) { if (m < bad) { var p = m % T0; return p > LIT ? 100 - 20 * (p - LIT) / (T0 - LIT) : Math.min(100, 80 + 20 * p / 48); } var o = Math.floor(m / T0), q = m % T0, top = [100, 88, 74][Math.min(2, o)], low = [80, 67, 53][Math.min(2, o)], was = [80, 80, 67][Math.min(2, o)]; return q > LIT ? top - (top - low) * (q - LIT) / (T0 - LIT) : was + (top - was) * q / LIT; } },
      spin: { name: 'סיבובי הגלגל', y: [0, 5200], f: function (m) { return 1800 + 900 * Math.sin(m / T0 * TAU) + 5 * m; } }
    };
    /* one graph, large: the line of a measurement up to minute o.to, its limits as dashed lines, and coral where it stands outside of them. Returns the places of a minute and of a value. */
    function graph(k, box, o) {
      o = Object.assign({ to: END, bad: 1e9, al: 1, w: 6, limits: 1, s: 44, c: C.ice }, o); var G = SHOW[k], x = box[0], y = box[1], w = box[2], h = box[3], px = function (m) { return x + w * m / END; }, py = function (v) { return y + h * (1 - (v - G.y[0]) / (G.y[1] - G.y[0])); }, m, prev = null, st = o.step || 1, run = [];
      alpha(o.al, function () {
        if (o.night !== false) { X.fillStyle = 'rgba(120,160,235,.09)'; for (m = 0; m < 3; m++) X.fillRect(px(m * T0 + LIT), y, px((m + 1) * T0) - px(m * T0 + LIT), h); }
        X.fillStyle = 'rgba(255,255,255,.28)'; X.fillRect(x, y + h, w, 2);
        alpha(o.limits, function () { X.strokeStyle = RED; X.lineWidth = 4; X.setLineDash([16, 12]); [G.lo, G.hi].forEach(function (v) { if (v == null) return; X.beginPath(); X.moveTo(x, py(v)); X.lineTo(x + w, py(v)); X.stroke(); }); });
        function flush(c) { if (run.length > 1) { X.strokeStyle = c; X.lineWidth = o.w; X.lineJoin = 'round'; X.lineCap = 'round'; X.shadowColor = c; X.shadowBlur = 14; X.beginPath(); run.forEach(function (q, j) { X[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); X.stroke(); } }
        X.save(); for (m = 0; m <= o.to; m += st) { var v = G.f(m, o.bad), out = o.limits > 0.3 && ((G.hi != null && v > G.hi) || (G.lo != null && v < G.lo)), c = out ? RED : o.c, q = [px(m), py(v)]; if (prev && prev !== c) { run.push(q); flush(prev); run = [q]; } else run.push(q); prev = c; } flush(prev); X.restore();
        if (o.dot && run.length) { var e = run[run.length - 1]; F.dot(e[0], e[1], 13, prev, { glow: 26 }); }
        if (o.name !== false) F.text(o.name || G.name, x + w, y - 22, { s: o.s, w: 700, c: '#ffffff', sh: true });
      });
      return { x: px, y: py, out: prev === RED, last: G.f(o.to, o.bad) };
    }
    /* the red lamp of the control room */
    function lamp(x, y, r, on, al) { alpha(al == null ? 1 : al, function () { var g = X.createRadialGradient(x, y, 0, x, y, r * 3.4); g.addColorStop(0, 'rgba(255,86,110,' + 0.75 * on + ')'); g.addColorStop(1, 'rgba(255,86,110,0)'); X.fillStyle = g; X.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8); X.fillStyle = 'rgb(' + [Math.round(48 + 207 * on), Math.round(34 + 62 * on), Math.round(50 + 74 * on)].join(',') + ')'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = Math.max(3, r / 14); X.stroke(); X.fillStyle = 'rgba(255,255,255,' + (0.18 + 0.5 * on) + ')'; X.beginPath(); X.ellipse(x - r * 0.3, y - r * 0.4, r * 0.32, r * 0.2, -0.6, 0, 7); X.fill(); }); }

    /* a row of six lamps, as on the wall of a control room: the fourth one goes on */
    function lamps6(on, al) { var j; for (j = 0; j < 6; j++) lamp(1756 - j * 92, 330, 30, j === 2 ? on : 0, al); F.text('חום הסוללה', 1572, 424, { s: 40, w: 700, a: 'center', c: '#ffffff', al: al * F.clamp(on * 1.4), sh: true }); }

    /* ---- the Earth from the side, a station on it ---- */
    var KM = 0.28, RE = 6378 * KM, OR = 7078 * KM;
    function ground(x, y, orbit) {
      var g, cy = y + RE; F.space(); g = X.createRadialGradient(x, cy, RE - 8, x, cy, RE + 84); g.addColorStop(0, 'rgba(120,190,255,.6)'); g.addColorStop(0.25, 'rgba(90,160,255,.22)'); g.addColorStop(1, 'rgba(90,160,255,0)'); X.fillStyle = g; X.fillRect(0, y - 220, 1920, 1300 - y);
      g = X.createLinearGradient(0, y, 0, y + 250); g.addColorStop(0, '#2b6a8f'); g.addColorStop(0.24, '#143554'); g.addColorStop(1, '#0a1730'); X.fillStyle = g; X.beginPath(); X.arc(x, cy, RE, 0, 7); X.fill();
      if (orbit) { X.save(); X.strokeStyle = 'rgba(255,255,255,.34)'; X.lineWidth = 3; X.setLineDash([14, 14]); X.beginPath(); X.arc(x, cy, OR, -Math.PI / 2 - 24 * D, -Math.PI / 2 + 24 * D); X.stroke(); X.restore(); }
    }
    function dish(p, q, c, k) { k = k || 1; var a = Math.atan2(q[1] - (p[1] - 34 * k), q[0] - p[0]); X.save(); X.translate(p[0], p[1] - 34 * k); X.scale(k, k); X.strokeStyle = '#dfe6f2'; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, 34); X.moveTo(-20, 36); X.lineTo(20, 36); X.stroke(); X.rotate(a); X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(16, -32); X.quadraticCurveTo(-26, 0, 16, 32); X.quadraticCurveTo(-4, 0, 16, -32); X.fill(); X.lineWidth = 4; X.beginPath(); X.moveTo(-4, 0); X.lineTo(26, 0); X.stroke(); X.restore(); F.dot(p[0] + 27 * k * Math.cos(a), p[1] - 34 * k + 27 * k * Math.sin(a), 6 * k, c); }
    /* a command on its way: a small bright packet with rings behind it */
    function packet(a, b, u, c, al) { alpha(al, function () { var x = F.lerp(a[0], b[0], u), y = F.lerp(a[1], b[1], u), g = X.createRadialGradient(x, y, 0, x, y, 70); g.addColorStop(0, 'rgba(255,240,200,.95)'); g.addColorStop(0.2, 'rgba(255,211,107,.7)'); g.addColorStop(1, 'rgba(255,211,107,0)'); X.fillStyle = g; X.fillRect(x - 70, y - 70, 140, 140); F.dot(x, y, 15, c); }); }

    /* ---- the memory of the satellite through a day, as in the third demonstration: 15 minutes of pictures in every trip. n: one station or two ---- */
    var PASS = {}, PLAN = {};
    function plan(n) {
      if (PLAN[n]) return PLAN[n]; var on = new Uint8Array(1441), m = 0, lost = 0, p = [], k, l = PASS[n] || (PASS[n] = N.day(n === 2 ? [[15.4, 78.2], [2.5, -72]] : [[15.4, 78.2]], 10, 0).list);
      l.forEach(function (z) { z.forEach(function (q) { for (k = Math.round(q.t / 60); k < (q.t + q.len) / 60; k++) on[Math.min(1440, k)] = 1; }); });
      for (k = 0; k <= 2880; k++) { var add = Math.abs(k % T0 - 31.8) < 7.5 ? 0.778 * 60 / 3 : 0, out = on[k % 1440] ? Math.min(m + add, 24) : 0; m += add - out; if (m > 1000) { lost += m - 1000; m = 1000; } p.push({ m: m, on: on[k % 1440], lost: lost }); } return (PLAN[n] = p);
    }
    /* sunlight that falls from the upper left */
    function rays(k) { for (var i = 0; i < 4; i++) { var x = 250 + i * 92, y = 130 + (i % 2) * 26; F.arrow([x, y], [x + 74 * k, y + 128 * k], SUN, 7, { al: 0.9 * k, glow: 12 }); } }
    var DOT = [828, 505];
    /* Voyager seen from the side: at = its place on the screen, deg = where its antenna looks on the screen (0 = right, 90 = down). F.spot.tip: where the wave leaves */
    function voyager(at, deg, dist, boom) { var q = S.mul(S.turn([1, 0, 0], VS * (deg + 90)), S.turn([0, 0, 1], 200)); F.sat({ stars: 0.7, sat: null, map: function (it) { return S.move(P.voyager({ boom: boom, lit: 0.2 }), [0, 0, 0], q); }, cam: { yaw: 0, pitch: 0, dist: dist, fov: 34, at: [0, 0, 0], shift: [(at[0] - 960) / 1920, (at[1] - 540) / 1080] }, sun: [0.75, 0.3, -0.55], shine: 0.9, amb: 0.24, marks: { tip: S.apply(q, P.voyager.tip) } }); }
    /* the narrow beam of an antenna, in the plane of the screen */
    function wedge(p, a, l, half, col, al) { var g = X.createLinearGradient(p[0], p[1], p[0] + l * Math.cos(a), p[1] + l * Math.sin(a)); g.addColorStop(0, col + '0.85)'); g.addColorStop(1, col + '0.35)'); X.save(); X.globalAlpha *= al; X.fillStyle = g; X.shadowColor = col + '1)'; X.shadowBlur = 18; X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(p[0] + l * Math.cos(a - half), p[1] + l * Math.sin(a - half)); X.lineTo(p[0] + l * Math.cos(a + half), p[1] + l * Math.sin(a + half)); X.closePath(); X.fill(); X.restore(); }
    var VS = window.VS || -1;
    /* a round body from a photograph on black. part: 0..1, how much of it has arrived, line by line from the top */
    function disc(name, x, y, r, part) { var im = F.img(name); if (!im) return; var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, e = y - r + 2 * r * part; X.save(); X.beginPath(); X.arc(x, y, r, 0, 7); X.fillStyle = '#05070f'; X.fill(); if (part < 1) { X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 3; X.stroke(); } X.clip(); X.beginPath(); X.rect(x - r, y - r, 2 * r, e - y + r); X.clip(); X.drawImage(im, x - r * 1.06, y - r * 1.06, r * 2.12, r * 2.12 * h / w); X.restore(); if (part > 0 && part < 1) { var q = Math.sqrt(Math.max(0, r * r - (e - y) * (e - y))); X.fillStyle = '#ffffff'; X.fillRect(x - q, e - 2, 2 * q, 4); } }
    /* the pictures that wait in the memory: n of nine */
    function tiles(cx, cy, n, w, o) {
      var im = F.img('ground/fields-12km'), j, h = w * 0.62; if (!im) return; o = o || {}; var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, cols = o.cols || 3, rows = Math.ceil((o.of || 9) / cols);
      for (j = 0; j < (o.of || 9); j++) { var on = soft(n - j), x = cx + (j % cols - (cols - 1) / 2) * (w + 14) - w / 2, y = cy + (Math.floor(j / cols) - (rows - 1) / 2) * (h + 14) - h / 2, sw = iw / 4.6, sh = sw * h / w; X.save(); X.beginPath(); X.roundRect(x, y, w, h, 8); X.clip(); X.fillStyle = 'rgba(255,255,255,.07)'; X.fillRect(x, y, w, h); X.globalAlpha *= on; X.drawImage(im, (iw - sw) * F.rnd(j, 101), (ih - sh) * F.rnd(j, 102), sw, sh, x, y, w, h); X.restore(); }
    }
    /* a satellite that turns over slowly, with the beam of its dish or with its two wide antennas. t: seconds in one turn of 90 */
    var AX = S.unit([0.45, 1, 0.3]), TO = S.apply(S.turn(AX, 98), S.apply(S.turn([1, 0, 0], 1.2), [0, 0, 1]));
    function tumble(t, o) {
      o = o || {}; var q = S.turn(AX, t * 4); function cone(c, cam, z, half, col, l, k) { var i, p = S.apply(q, z ? [0, 0, z * 0.8] : [0.33, -0.3, 0.9]), a = cam.at(p), ring = [], u = S.apply(q, [1, 0, 0]), v = S.apply(q, [0, 1, 0]), n = S.apply(q, [0, 0, z || 1]); for (i = 0; i < 40; i++) { var g = i * 9 * D; ring.push(cam.at(S.add(S.add(S.add(p, n, l * Math.cos(half * D)), u, l * Math.sin(half * D) * Math.cos(g)), v, l * Math.sin(half * D) * Math.sin(g)))); } if (a) N.cone(c, a, ring, col, k); }
      F.sat({ stars: o.stars == null ? 0.7 : o.stars, sat: { wing: 20, hide: o.wide > 0.5 ? { dish: 1 } : null, glow: o.glow }, q: q, cam: Object.assign({ yaw: 34, pitch: 20, dist: 9.6, fov: 38, at: [0.4, -0.3, 0.3], shift: [-0.2, 0] }, o.cam), sun: [0.35, 0.55, -0.75], shine: 0.4, amb: 0.34, over: o.over, marks: o.marks, items: o.items,
        before: function (c, cam) { c.save(); if (o.narrow > 0) { c.save(); c.globalAlpha *= o.narrow; cone(c, cam, 0, 4.2, '120,200,255', 9, 1.6); c.restore(); } if (o.wide > 0) { c.save(); c.globalAlpha *= o.wide; cone(c, cam, 1, 62, '255,196,110', 2.7, 0.8); cone(c, cam, -1, 62, '255,196,110', 2.7, 0.8); c.restore(); } c.restore(); } });
      return S.dot(S.apply(q, [0, 0, 1]), TO);
    }
    /* the four parts as round windows: a list at the start, the same list at the end */
    var NAMES = [['לקרוא', 'את המדידות'], ['לשלוח', 'פקודה'], ['לתכנן', 'יממה מראש'], ['לוויין', 'שמשתתק']];
    function parts(n, px, py, r, sh) {
      if (n === 0) { F.fill('#0a1330'); graph('amps', [px - r, py - r * 0.62, 2 * r, r * 1.2], { bad: 110, name: false, w: 7, step: 3, night: false }); }
      else if (n === 1) { F.fill('#0a1330'); var u = F.t * 0.34 % 1; [-0.42, 0, 0.42].forEach(function (v) { X.fillStyle = C.mint; X.fillRect(px + r * v - 5, py - r * 0.52, 10, r * 1.04); }); packet([px - r * 1.2, py], [px + r * 1.2, py], u, '#fff', 1); }
      else if (n === 2) { F.fill('#0a1330'); tiles(px, py, F.t * 1.2 % 13, r * 0.52); }
      else tumble(F.t * 4 % 90, { wide: 1, cam: { dist: 27, shift: sh, at: [0, 0, 0] } });
    }

    return [
      { a: 0, fi: 0.9, draw: function () {
        var u = F.go('s0.gone-0.6', 's0.gone+3.4'), d = 9 + 60 * u * u; P.night(F, 0); F.shade('r', 0.6);
        alpha(1 - F.lin('s0.gone+1.6', 's0.gone+3.4'), function () { F.sat({ stars: 0, sat: { wing: 44 }, q: S.mul(S.turn([0, 0, 1], -14 + F.t * 0.5), S.turn([1, 0.3, 0], 5)), cam: { yaw: 130, pitch: 18, dist: d, fov: 32, at: [0, 0, 0], shift: [-0.19 - 0.16 * u, -0.03 - 0.16 * u] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.26 }); });
        F.title(0.3, 's0.gone-2.0', 'פרק 6 · נושא 6', ['לנהל לוויין', 'מרחוק'], { y: 470, s: 108 }); F.say('s0.gone-1.7', 's0.care-1.5', ['עשר דקות של שיחה,', 'ואז שעה וחצי של שקט'], { y: 430, s: 80, cs: [null, SUN] }); F.say('s0.care-1.2', 999, ['איך שומרים', 'על משהו שלא רואים?'], { y: 430, s: 88, cs: [null, SUN] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('לנהל לוויין מרחוק. ארבעה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES, y: 500 }, parts); } },

      /* 1 · to read the measurements */
      { a: 'a1-0.4', fi: 0.9, b: 'a1.telemetry-1.0', draw: function () {
        var G = {}, m = F.t - F.at('a1'); [['battery', ['battery'], '#5fe0b0'], ['wheels', ['w1', 'w2', 'w3', 'w4'], '#6fb4ff'], ['warm', ['computer'], '#ffb14d']].forEach(function (k) { var a = F.io('a1.' + k[0] + '-0.4', null, 0.5); if (a > 0.02) k[1].forEach(function (id) { G[id] = S.mixHex('#000000', k[2], a * 0.9); }); }); F.space();
        F.sat({ stars: 0.7, sat: { wing: 0, open: 1, dim: 1, spin: [-300 * F.t, -300 * F.t, -300 * F.t, -300 * F.t], glow: G }, cam: { yaw: 52 + m * 0.6, pitch: 30, dist: 7.4, fov: 32, at: [0, 0, -0.05], shift: [-0.17, 0.02] }, sun: [0.4, 0.5, -0.8], shine: 0.6, amb: 0.3, marks: { bat: S.add(S.PLACE.battery, [0, 0, -0.1]), wheel: S.PLACE.wheels, pc: S.PLACE.computer } });
        F.say('a1+0.6', 'a1.battery-0.9', ['מאות מספרים', 'על עצמו'], { y: 430, s: 92, cs: [null, SUN] });
        F.tag('a1.battery-0.5', 999, 'הסוללה: 84%', F.spot.bat || [600, 600], [1290, 850], { s: 50, c: C.mint }); F.tag('a1.wheels-0.5', 999, 'הגלגל: 3,216 סל"ד', F.spot.wheel || [700, 500], [1290, 430], { s: 50, c: C.ice }); F.tag('a1.warm-0.3', 999, 'המחשב: 31°', F.spot.pc || [760, 600], [1290, 640], { s: 50, c: SUN });
      } },
      { a: 'a1.telemetry-1.2', fi: 0.8, b: 'a2-0.4', draw: function () { F.clip('think', { speed: 0.5, z: 1.12, x: 1 }); F.shade('r', 0.9); F.term('a1.telemetry-0.5', 999, 'טלמטריה', ['כל מה שהלוויין', 'מודד על עצמו'], { y: 440, s: 130 }); } },
      { a: 'a2-0.4', fi: 0.9, b: 'a2.light-1.3', draw: function () {
        F.space(); var lim = F.io('a2.limits-0.5', null, 0.6), g = graph('warm', [110, 330, 1130, 500], { bad: 90, to: F.lerp(50, 262, F.lin('a2-0.4', 'a2.light-1.1')), limits: lim, dot: true, s: 50, night: false });
        alpha(lim, function () { F.text('הגבול העליון', 126, g.y(30) - 20, { s: 40, w: 700, a: 'left', c: RED, sh: true }); F.text('הגבול התחתון', 126, g.y(10) + 50, { s: 40, w: 700, a: 'left', c: RED, sh: true }); });
        F.say('a2+0.1', 999, ['לכל מדידה', 'יש גבולות'], { y: 460, s: 92, cs: [null, RED] });
      } },
      { a: 'a2.light-1.5', fi: 0.8, b: 'a3-0.4', draw: function () {
        var on = F.io('a2.light-0.3', null, 0.25); F.clip('console', { speed: 0.62, z: 1.06, x: 0 }); F.shade('r', 0.92); F.shade('b', 0.3); lamps6(on * (0.82 + 0.18 * Math.sin(F.t * 5)), F.io('a2.light-1.3', null, 0.5));
        F.say('a2.what-0.9', 'a3-0.6', ['מה לא בסדר: חם מדי'], { y: 560, s: 72, c: '#ffffff' }); F.say('a2.why-0.7', 'a3-0.6', ['אבל למה?'], { y: 700, s: 104, cs: [SUN] });
      } },
      { a: 'a3-0.4', fi: 0.9, b: 'a4-0.4', draw: function () {
        F.space(); var A = [110, 330, 1090, 200], B = [110, 660, 1090, 200], a1 = F.io('a3.wheel-0.9', null, 0.6), a2 = F.io('a3.points-0.7', null, 0.6), gap = F.io('a3.before-1.6', null, 0.6), res = F.io('a3.cause-0.4', null, 0.5), g = graph('amps', A, { bad: 110, al: a1, night: false }), h = graph('aim', B, { bad: 110, al: a2, night: false }), x0 = g.x(112), x1 = g.x(200);
        alpha(gap, function () { X.strokeStyle = SUN; X.lineWidth = 4; X.setLineDash([4, 10]); X.lineCap = 'round'; X.beginPath(); X.moveTo(x0, A[1] - 10); X.lineTo(x0, B[1] + B[3]); X.moveTo(x1, A[1] - 10); X.lineTo(x1, B[1] + B[3]); X.stroke(); X.setLineDash([]); F.arrow([x0 + 12, 590], [x1 - 8, 590], SUN, 7); F.text('יותר משעה', x0 - 24, 606, { s: 48, w: 800, c: SUN, sh: true }); });
        F.say('a3-0.1', 'a3.wheel+1.0', ['השאלה הראשונה:', 'מה השתנה קודם?'], { y: 440, s: 76, cs: [null, SUN] }); F.say('a3.wheel+1.2', 'a3.before-1.9', ['שתי נורות', 'דולקות'], { y: 440, s: 88, cs: [null, RED] });
        F.text('הסיבה', 1230, 470, { s: 92, w: 800, a: 'left', c: SUN, al: res }); F.text('התוצאה', 1230, 800, { s: 92, w: 800, a: 'left', al: F.io('a3.cause+1.2', null, 0.5) });
      } },
      { a: 'a4-0.4', fi: 0.9, b: 'a5-0.4', draw: function () {
        F.space(); var j = F.lin('a4.jumps-0.6', 'a4.jumps+0.2'), m = F.lerp(100, 153, F.lin('a4-0.4', 'a4.jumps')), to = m + F.lerp(0, 142, F.lin('a4.jumps', 'a4.moves+0.8')), g = graph('jump', [110, 330, 1090, 280], { bad: 150, to: to, dot: to < 294, step: 0.5, night: false }), q = F.io('a4.moves-1.4', null, 0.7), ok = F.io('a4.moves-0.2', null, 0.5);
        [['full', 110], ['wing', 490], ['spin', 870]].forEach(function (k) { graph(k[0], [k[1], 730, 330, 120], { to: to, al: q, s: 38, w: 5, night: false, c: ok > 0.5 ? C.mint : C.ice }); });
        alpha(F.io('a4.jumps', null, 0.4), function () { F.text('\u206662°\u2069', g.x(150) - 26, g.y(62) + 30, { s: 76, w: 800, c: RED, sh: true }); });
        F.say('a4+0.1', 'a4.jumps-0.5', ['השאלה השנייה:', 'מה עוד השתנה?'], { y: 440, s: 76, cs: [null, SUN] }); F.say('a4.jumps-0.1', 'a4.moves-0.9', ['קפיצה', 'בשנייה אחת'], { y: 440, s: 84, cs: [RED] }); F.say('a4.moves-0.6', 'a4.sensor-2.2', ['שום דבר אחר', 'לא זז'], { y: 440, s: 84, cs: [null, C.mint] }); F.say('a4.sensor-1.9', 999, ['הסוללה בסדר.', 'המד התקלקל.'], { y: 440, s: 84, cs: [C.mint, RED] });
      } },
      { a: 'a5-0.4', fi: 0.9, b: 'a5.story-3.2', draw: function () { F.photo('film/mocr-night.jpg', { z: [1.24, 1.34], x: 1, y: 0.35 }); F.shade('r', 0.9); F.say('a5+0.3', 'a5.sensors-1.9', ['יוסטון, 1970:', 'הרבה מספרים', 'יצאו מהגבולות'], { y: 400, s: 80, cs: [null, RED, RED] }); F.say('a5.sensors-1.6', 999, ['אולי המדידות', 'שגויות?'], { y: 430, s: 92, cs: [null, SUN] }); } },
      { a: 'a5.story-3.4', fi: 0.8, b: 'a5.escaping-1.6', draw: function () {
        F.photo('film/mocr-group.jpg', { z: [1.1, 1.16], x: 0, y: 0.5, dim: 0.35 }); F.fill('#050a1c', 0.74); var k = F.lin('a5.story-3.2', 'a5.story+0.4');
        [['המתח', 0.72, 0.5], ['הזרם', 0.62, 0.12], ['החמצן', 0.8, 0.06]].forEach(function (g, j) { alpha(F.io('a5.story-' + (3.1 - j * 0.75), null, 0.4), function () { var y = 300 + j * 210, u, p; X.strokeStyle = RED; X.lineWidth = 8; X.lineCap = 'round'; X.lineJoin = 'round'; X.shadowColor = RED; X.shadowBlur = 16; X.beginPath(); for (u = 0; u <= 1; u += 0.01) { p = u < 0.42 ? 1 : F.lerp(1, g[2], soft((u - 0.42) / g[1] * 1.9)); X[u ? 'lineTo' : 'moveTo'](120 + 900 * u, y + 130 - 120 * p + 5 * noise(Math.round(u * 100), 31 + j)); } X.stroke(); X.shadowBlur = 0; F.text(g[0], 1010, y + 6, { s: 50, w: 700, sh: true }); }); });
        F.say('a5.story-0.9', 999, ['כולם מספרים', 'את אותו סיפור'], { y: 440, s: 84, cs: [null, SUN] }); F.text('איור', 110, 950, { s: 36, w: 600, a: 'left', c: GREY });
      } },
      { a: 'a5.escaping-1.8', fi: 0.8, b: 'b1-0.4', draw: function () { F.photo('film/apollo13-sm.jpg', { z: [1.2, 1.28], x: 1, y: 0.5 }); F.shade('r', 0.86); F.tag('a5.escaping-0.5', 'a5.end+1.3', 'הדופן שנקרע', [712, 330], [800, 480], { s: 46, c: SUN }); F.say('a5.escaping-1.4', 'a5.end+1.3', ['הצוות ראה גז', 'בורח לחלל'], { y: 390, s: 84 }); F.say('a5.real-0.9', 'a5.end+1.3', ['התקלה אמיתית'], { y: 610, s: 88, cs: [RED] }); F.rule('a5.end+1.5', 999, ['שואלים מה השתנה קודם,', 'ומה עוד השתנה.'], { s: 96, cs: [SUN, C.mint] }); } }
,

      /* 2 · a command that cannot be taken back */
      { a: 'b1-0.4', fi: 0.9, b: 'b2-0.4', draw: function () {
        var P0 = [830, 800], S0 = [520, 360], u = F.lin('b1.command-0.4', 'b1.command+1.1'), obey = F.go('b1.command+1.2', 'b1.command+2.8'), t = F.go('b1.antenna-0.4', 'b1.antenna+1.5'), v = F.lin('b1.antenna+1.7', 'b1.antenna+3.2'), aim = Math.atan2(P0[0] - S0[0], P0[1] - 40 - S0[1]) / D, turn = 24 * obey + 74 * t, q = S.turn([1, 0, 0], turn); ground(620, 800, false);
        F.sat({ stars: 0, sat: { wing: 0, dish: [0, 0] }, q: S.mul(S.turn([0, 0, 1], 18), q), cam: { yaw: 0, pitch: 10, dist: 13.5, fov: 32, at: [0, 0, 0], shift: [(S0[0] - 960) / 1920, (S0[1] - 540) / 1080] }, sun: [0.55, 0.5, -0.7], shine: 0.8, amb: 0.34 });
        dish(P0, S0, SUN, 1.5); F.text('התחנה', P0[0] + 70, P0[1] + 6, { s: 42, w: 700, a: 'left', sh: true });
        if (u > 0 && u < 1) packet([P0[0] - 22, P0[1] - 80], S0, u, '#ffffff', 1); if (v > 0 && v < 1) packet([P0[0] - 22, P0[1] - 80], S0, v, '#ffffff', 1 - Math.pow(v, 5));
        alpha(F.io('b1.antenna+3.1', null, 0.3), function () { X.strokeStyle = RED; X.lineWidth = 12; X.lineCap = 'round'; var x = S0[0] + 176, y = S0[1] - 120; X.beginPath(); X.moveTo(x - 30, y - 30); X.lineTo(x + 30, y + 30); X.moveTo(x + 30, y - 30); X.lineTo(x - 30, y + 30); X.stroke(); });
        F.say('b1.command-1.2', 'b1.back-2.1', ['הפקודה מגיעה,', 'והלוויין מבצע'], { y: 430, s: 80, cs: [null, SUN] }); F.say('b1.back-1.8', 'b1.antenna-1.2', ['אי אפשר', 'להחזיר אותה'], { y: 430, s: 92, cs: [null, RED] }); F.say('b1.antenna-1.0', 999, ['האנטנה פנתה הצידה?', 'הוא כבר לא ישמע'], { y: 430, s: 76, cs: [null, RED] });
      } },
      { a: 'b2-0.4', fi: 0.9, b: 'b2.software-1.4', draw: function () { F.photo('film/viking-lander.jpg', { z: [1.24, 1.32], x: 1, y: 0.42 }); F.shade('r', 0.9); F.say('b2.viking-0.9', 999, ['הנחתת Viking 1', 'עבדה במאדים', 'שש שנים'], { y: 410, s: 84, cs: [null, SUN, SUN] }); F.text('דגם של הנחתת', 110, 900, { s: 38, w: 600, a: 'left', sh: true, al: F.io('b2+0.4', null, 0.6) }); } },
      { a: 'b2.software-1.6', fi: 0.9, b: 'b2.called-1.4', draw: function () {
        F.space(); var W = 92, x0 = 110, y0 = 400, down = F.go('b2.data-2.3', 'b2.data-0.9'), gone = F.io('b2.data-1.0', null, 0.5), swing = F.go('b2.data+0.4', 'b2.data+2.4'), show = F.io('b2.software-1.4', null, 0.6), j; alpha(show, function () {
          for (j = 0; j < 11; j++) { var x = x0 + j * (W + 8), mine = j > 2 && j < 8; X.fillStyle = mine ? 'rgba(127,240,207,' + (0.85 * (1 - gone)) + ')' : 'rgba(255,255,255,.12)'; X.beginPath(); X.roundRect(x, y0, W, W, 10); X.fill(); }
          alpha(F.io('b2.software-0.6', null, 0.5), function () { for (j = 0; j < 5; j++) { X.fillStyle = SUN; X.beginPath(); X.roundRect(x0 + (j + 3) * (W + 8), F.lerp(y0 - 150, y0, down), W, W, 10); X.fill(); } });
          F.text('הזיכרון של הנחתת', x0, y0 - 40, { s: 42, w: 700, a: 'left', c: '#ffffff', al: 1 - F.io('b2.software-0.8', null, 0.4) });
          F.text('הנתונים: איפה כדור הארץ', x0 + 5.5 * (W + 8) - 4, y0 + 160, { s: 46, w: 700, a: 'center', c: gone > 0.5 ? RED : C.mint }); if (gone > 0) { X.strokeStyle = RED; X.lineWidth = 6; X.beginPath(); X.moveTo(x0 + 5.5 * (W + 8) + 260 , y0 + 146); X.lineTo(x0 + 5.5 * (W + 8) + 260 - 530 * gone, y0 + 146); X.stroke(); }
        });
        var A = [420, 900], E = [1010, 740], to = [F.lerp(E[0], 90, swing), F.lerp(E[1], 640, swing)]; F.scene3(function (c) { var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 20, pitch: 12, dist: 40, fov: 13, at: [0, 0, 0], upz: 1, shift: [(E[0] - 960) / 1920, (E[1] - 540) / 1080] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 0.62, null)], sun: [0.8, 0.5, 0.3], shadow: 0, amb: 0.4 }); });
        alpha((1 - swing) * show, function () { X.strokeStyle = C.mint; X.lineWidth = 5; X.setLineDash([14, 14]); X.beginPath(); X.moveTo(A[0] + 60, A[1] - 66); X.lineTo(E[0] - 80, E[1] + 14); X.stroke(); }); dish(A, to, SUN, 1.6); F.text('האנטנה', A[0] - 90, A[1] - 10, { s: 42, w: 700, a: 'right', sh: true });
        F.say('b2.software-1.2', 'b2.data-2.4', ['תוכנה חדשה', 'לסוללה'], { y: 430, s: 88, cs: [SUN, SUN] }); F.say('b2.data-2.1', 999, ['היא נכתבה', 'במקום הנתונים'], { y: 430, s: 84, cs: [null, RED] });
      } },
      { a: 'b2.called-1.6', fi: 0.9, b: 'b3-0.4', draw: function () { F.photo('ch6/viking', { z: [1.1, 1.18], x: 0.4, y: 0.5, dim: 0.1 }); F.shade('r', 0.92); var k; for (k = 0; k < 3; k++) { var u = (F.t * 0.4 + k / 3) % 1; X.save(); X.strokeStyle = 'rgba(255,211,107,' + 0.8 * (1 - u) + ')'; X.lineWidth = 6; X.beginPath(); X.arc(1920, -60, 260 + 1500 * u, 0, 7); X.stroke(); X.restore(); } F.say('b2.called-1.2', 999, ['ארבעה חודשים', 'קראו לה'], { y: 420, s: 88 }); F.say('b2.end-1.5', 999, ['היא לא ענתה'], { y: 640, s: 96, cs: [RED] }); } },
      { a: 'b3-0.4', fi: 0.9, b: 'c1-0.4', draw: function () {
        F.space(); var all = [true, true, true], g = ['ground', 'way', 'satellite'], now = F.after('b3.satellite-1.0') ? 2 : F.after('b3.way-1.0') ? 1 : F.after('b3.ground-0.9') ? 0 : -1, NM = ['הדמיה על הקרקע', 'סכום ביקורת', 'כללי הגנה'], W = [['TURN ', '1', '30'], ['TURN ', '7', '0'], ['TURN 30', '', '']], WHY = ['טעות הקלדה', 'ביט אחד השתנה', 'באמצע צילום'];
        F.sim('t6-command', { st: function (t) { return t > F.at('b3.satellite-1.0') ? { f: 'time', on: all } : t > F.at('b3.way-1.0') ? { f: 'bit', on: all } : t > F.at('b3.ground-0.9') ? { f: 'typo', on: all } : { f: 'none', on: all }; }, crop: [0, 112, 576, 124], box: [0, 392, 1920, 413], fade: [50, 50, 40, 40] });
        [0.17, 0.4, 0.58].forEach(function (v, i) { F.text(NM[i], 1920 * v, 868, { s: 48, w: 700, a: 'center', c: now === i ? SUN : now > i ? C.mint : '#ffffff', al: F.io(F.at('b3.gates') - 0.6 + 0.35 * i, null, 0.5), sh: true }); });
        if (now >= 0) alpha(F.io('b3.' + g[now] + '-0.8', null, 0.4), function () { var w = F.wide(W[now].join(''), 92, 800), x = 640 - w / 2; W[now].forEach(function (s, j) { if (!s) return; F.text(s, x, 340, { s: 92, w: 800, a: 'left', ltr: true, c: j === 1 ? RED : '#ffffff' }); x += F.wide(s, 92, 800); }); F.text(WHY[now], 1170, 334, { s: 56, w: 700, a: 'left', c: RED }); });
        F.rule('b3.end+0.5', 999, ['כל שער תופס', 'טעות אחרת.'], { s: 110, cs: [null, SUN] });
      } }
,

      /* 3 · a whole day, planned in advance */
      { a: 'c1-0.4', fi: 0.9, b: 'c2-0.4', draw: function () {
        var t1 = F.go('c1.fortytwo+0.1', 'c1.fortytwo+1.9'), cam1 = F.io('c1.fortyfour-0.4', 'c1.fiftythree-0.1', 0.4, 0.4), down = F.io('c1.fiftythree-0.1', 'c2-0.4', 0.5, 0.4), T = [['fortytwo', '10:42', 'להסתובב אל השדות'], ['fortyfour', '10:44', 'לצלם'], ['fiftythree', '10:53', 'לשדר לתחנה']], drift = F.t - F.at('c1');
        F.sat({ stars: 0.5, under: [8 + drift * 0.02, 44 + drift * 0.05, 190, 700], sat: { wing: 0, dish: [-24 * down, 40 * down] }, q: S.turn([1, 0, 0], -32 * (1 - t1)), cam: { yaw: 116, pitch: 17, dist: 8.4, fov: 36, at: [0, 0, 0.5], shift: [-0.2, 0.0] }, sun: [0.3, 0.5, -0.8], shine: 0.8, amb: 0.3,
          before: function (c, cam) { if (cam1 > 0.01) { c.save(); c.globalAlpha *= cam1; N.cone(c, cam.at([0, 0, 0.9]), N.spot([0, 0, 1], 9).map(function (p) { return cam.at(p); }), '255,214,110', 1.5); c.restore(); } if (down > 0.01) { c.save(); c.globalAlpha *= down; N.cone(c, cam.at([0.33, -0.3, 0.86]), N.spot(S.unit([0.5, -0.5, 0.75]), 6).map(function (p) { return cam.at(p); }), '110,230,170', 1.7); c.restore(); } } });
        F.shade('r', 0.8); F.say('c1.alone-1.6', 'c1.list-1.2', ['רוב היממה', 'הלוויין לבד'], { y: 430, s: 88, cs: [null, SUN] });
        F.text('רשימת פקודות', 1792, 340, { s: 56, w: 700, c: GREY, al: F.io('c1.list-1.0', null, 0.6) });
        T.forEach(function (r, i) { var al = F.io('c1.' + r[0] + '-0.35', null, 0.5), hot = F.after('c1.' + r[0] + '-0.35') && !(T[i + 1] && F.after('c1.' + T[i + 1][0] + '-0.35')); F.text(r[1], 1792, 450 + i * 178, { s: 84, w: 800, ltr: true, c: hot ? SUN : '#ffffff', al: al, sh: true }); F.text(r[2], 1792, 508 + i * 178, { s: 48, w: 600, c: hot ? '#ffffff' : GREY, al: al, sh: true }); });
      } },
      { a: 'c2-0.4', fi: 0.9, b: 'c2.five-1.6', draw: function () {
        F.space(); var B = [110, 350, 1090, 470], p = plan(1), end = F.lerp(0, 1440, F.lin('c2+0.2', 'c2.top+1.6')), px = function (k) { return B[0] + B[2] * k / 1440; }, py = function (m) { return B[1] + B[3] * (1 - m / 1080); }, k, G0 = 0, G1 = 0, run = -1, full = false;
        for (k = 0; k <= 1440; k++) { if (p[k].on) run = -1; else { if (run < 0) run = k; if (k - run > G1 - G0) { G0 = run; G1 = k; } } }
        for (k = 0; k <= 1440; k++) if (p[k].on && k <= end) { X.fillStyle = 'rgba(127,240,207,.34)'; X.fillRect(px(k), B[1], px(1) - px(0) + 0.6, B[3]); }
        X.fillStyle = 'rgba(255,255,255,.28)'; X.fillRect(B[0], B[1] + B[3], B[2], 2); X.strokeStyle = RED; X.lineWidth = 4; X.setLineDash([16, 12]); X.beginPath(); X.moveTo(B[0], py(1000)); X.lineTo(B[0] + B[2], py(1000)); X.stroke(); X.setLineDash([]);
        X.save(); X.lineWidth = 7; X.lineJoin = 'round'; X.shadowBlur = 14; [[C.ice, 0, 999], [RED, 999, 2000]].forEach(function (c) { X.strokeStyle = X.shadowColor = c[0]; X.beginPath(); var on = false; for (k = 0; k <= end; k += 2) { var m = p[k].m, inn = m >= c[1] && m < c[2]; if (inn || on) { X[on ? 'lineTo' : 'moveTo'](px(k), py(m)); } on = inn; } X.stroke(); }); X.restore(); k = Math.floor(end); F.dot(px(k), py(p[k].m), 13, p[k].m > 998 ? RED : C.ice, { glow: 26 });
        F.text('כמה תמונות בזיכרון', B[0] + B[2], B[1] - 26, { s: 44, w: 700 }); F.text('הזיכרון מלא', B[0] + 14, py(1000) + 52, { s: 42, w: 700, a: 'left', c: RED, sh: true }); [0, 6, 12, 18, 24].forEach(function (h) { F.text(String(h), px(h * 60), B[1] + B[3] + 48, { s: 38, w: 600, a: 'center', c: GREY, ltr: true }); }); F.text('שעות', B[0] + B[2] + 40, B[1] + B[3] + 48, { s: 38, w: 600, a: 'left', c: GREY });
        alpha(F.io('c2.gap-0.6', null, 0.5) * F.clamp((end - G0) / 60), function () { var y = B[1] + B[3] * 0.86, e = Math.min(end, G1); X.strokeStyle = SUN; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.moveTo(px(G0) + 6, y); X.lineTo(px(e) - 6, y); [G0, e].forEach(function (g, i) { X.moveTo(px(g) + (i ? -6 : 6), y - 18); X.lineTo(px(g) + (i ? -6 : 6), y + 18); }); X.stroke(); if (end > G1 - 60) F.text('בלי תחנה', (px(G0) + px(G1)) / 2, y - 30, { s: 44, w: 800, a: 'center', c: SUN, sh: true }); });
        F.say('c2+0.2', 'c2.gap-1.9', ['התמונות מחכות', 'בזיכרון'], { y: 440, s: 80 }); F.say('c2.gap-1.6', 'c2.top-0.7', ['תחנה אחת:', 'שש שעות וחצי', 'בלי קשר'], { y: 420, s: 80, cs: [null, SUN, SUN] }); F.say('c2.top-0.4', 999, ['הזיכרון', 'מתמלא'], { y: 440, s: 96, cs: [RED, RED] });
      } },
      { a: 'c2.five-1.8', fi: 0.8, b: 'c3-0.4', draw: function () {
        F.space(); var im = F.img('ground/fields-12km'), lost = F.go('c2.five-0.4', 'c2.five+0.8'), two = F.go('c2.two-0.7', 'c2.two+0.5'), j; if (im) { var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, w = 208, h = 208; for (j = 0; j < 5; j++) { var bad = j === 3, out = bad ? lost * (1 - two) : 0, x = 110 + j * (w + 22), y = 440 + 150 * out, sw = iw / 5; X.save(); X.globalAlpha *= 1 - 0.8 * out; X.translate(x + w / 2, y + h / 2); X.rotate(0.24 * out); X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 14); X.save(); X.clip(); X.drawImage(im, (iw - sw) * F.rnd(j, 141), (ih - sw) * F.rnd(j, 142), sw, sw, -w / 2, -h / 2, w, h); X.restore(); X.lineWidth = 6; X.strokeStyle = bad && two < 0.5 && lost > 0.3 ? RED : C.mint; X.stroke(); X.restore(); } }
        F.say('c2.five-1.6', 'c2.two-0.6', ['אחת מכל חמש', 'אבודה'], { y: 440, s: 88, cs: [null, RED] }); F.say('c2.two-0.4', 999, ['שתי תחנות:', 'הכול נשמר'], { y: 440, s: 88, cs: [null, C.mint] });
      } },
      { a: 'c3-0.4', fi: 0.9, b: 'c3.hours-2.6', draw: function () { F.space(); var u = F.t - F.at('c3'); disc('film/pluto.jpg', 470, 610, 330, 1); F.sat({ stars: 0, sat: null, items: P.horizons({ lit: 0.2 }), q: S.mul(S.turn([0, 0, 1], 24 + u * 0.8), S.turn([1, 0.2, 0], 26)), cam: { yaw: 40, pitch: 14, dist: 15.5 - u * 0.12, fov: 32, at: [0, 0, 0], shift: [-0.075 + 0.006 * u, -0.13 + 0.004 * u] }, sun: [0.5, 0.4, -0.7], shine: 0.7, amb: 0.36 }); F.say('c3.horizons-0.5', 999, ['החללית', 'New Horizons', 'ליד פלוטו'], { y: 420, s: 88, cs: [null, SUN, null] }); } },
      { a: 'c3.hours-2.8', fi: 0.8, b: 'c3.written-1.9', draw: function () {
        F.space(); var u = F.lin('c3.hours-2.4', 'c3.written-1.9'), a = [230, 640], b = [1010, 480]; F.scene3(function (c) { var cam = S.orbitCam({ x: 0, y: 0, w: 768, h: 432, yaw: 20, pitch: 12, dist: 40, fov: 13, at: [0, 0, 0], upz: 1, shift: [(a[0] - 960) / 1920, (a[1] - 540) / 1080] }); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 0.72, null)], sun: [0.8, 0.5, 0.3], shadow: 0, amb: 0.4 }); }); disc('film/pluto.jpg', b[0], b[1], 84, 1);
        X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 4; X.setLineDash([4, 16]); X.lineCap = 'round'; X.beginPath(); X.moveTo(b[0] - 100, b[1] + 21); X.lineTo(a[0] + 88, a[1] - 18); X.stroke(); X.setLineDash([]); packet([b[0] - 100, b[1] + 21], [a[0] + 88, a[1] - 18], u, '#ffffff', 1); F.text('כדור הארץ', a[0], a[1] + 150, { s: 42, w: 700, a: 'center' }); F.text('פלוטו', b[0], b[1] + 150, { s: 42, w: 700, a: 'center' }); F.text('לא בקנה מידה', 110, 950, { s: 36, w: 600, a: 'left', c: GREY });
        F.num('c3.hours-2.2', 999, '4.5', ['שעות', 'לכל כיוון'], { y: 530, s: 210, us: 64 });
      } },
      { a: 'c3.written-2.1', fi: 0.8, b: 'c3.well-1.9', draw: function () { F.space(); var u = F.t - F.at('c3.written'); disc('film/pluto.jpg', 120, 760, 560, 1); F.sat({ stars: 0, sat: null, items: P.horizons({}), q: S.mul(S.turn([0, 0, 1], 150 + u * 2.2), S.turn([1, 0.2, 0], 40)), cam: { yaw: 40, pitch: 14, dist: 12.4, fov: 32, at: [0, 0, 0], shift: [-0.115, -0.07] }, sun: [0.5, 0.4, -0.7], shine: 0.7, amb: 0.36 }); F.shade('r', 0.6); F.say('c3.written-1.6', 'c3.silent-2.0', ['כל הביקור', 'נכתב מראש'], { y: 430, s: 92, cs: [null, SUN] }); F.say('c3.silent-1.7', 999, ['היא מצלמת,', 'ולכן היא שותקת'], { y: 430, s: 84, cs: [null, SUN] }); } },
      { a: 'c3.well-2.1', fi: 0.8, b: 'c3.year-3.4', draw: function () { F.photo('ch6/night-dish', { z: [1.2, 1.26], x: 1, y: 0.4 }); F.shade('r', 0.86); F.say('c3.well-1.7', 999, ['הודעה קצרה:'], { y: 420, s: 72, c: GREY }); F.say('c3.well-0.7', 999, ['הכול תקין'], { y: 560, s: 120, cs: [C.mint] }); } },
      { a: 'c3.year-3.6', fi: 0.8, b: 'd1-0.4', draw: function () { F.space(); disc('film/pluto.jpg', 560, 580, 350, F.lin('c3.year-3.0', 'c3.end+0.3')); F.say('c3.year-2.6', 'c3.end+0.5', ['התמונות מגיעות', 'יותר משנה'], { y: 430, s: 84, cs: [null, SUN] }); F.rule('c3.end+0.7', 999, ['מתכננים מראש,', 'והלוויין מבצע לבד.'], { s: 104, cs: [null, SUN] }); } }
,

      /* 4 · when the satellite goes silent */
      { a: 'd1-0.4', fi: 0.9, b: 'd1.calls+0.9', draw: function () {
        var sick = F.io('d1+0.2', 'd1.stops-0.8', 0.6, 0.6) * (0.78 + 0.22 * Math.sin(F.t * 4)), sun = F.go('d1.sun-0.6', 'd1.sun+1.5'), off = F.go('d1.off-0.3', 'd1.off+1.0'), call = F.io('d1.calls-0.3', null, 0.5), shot = 1 - F.io('d1.stops-0.2', null, 0.5), L = [['stops', 'מפסיק לצלם'], ['sun', 'פונה אל השמש'], ['off', 'מכבה מה שאפשר'], ['calls', 'קורא לנו']];
        F.sat({ stars: 0.8, sat: { wing: F.lerp(118, 44, sun), dim: 0.75 * off, glow: call > 0.02 ? { sband: S.mixHex('#000000', SUN, call) } : null }, q: S.turn([0, 0, 1], -8 + (F.t - F.at('d1')) * 0.5), cam: { yaw: 130, pitch: 18, dist: 9.4, fov: 34, at: [0, 0, 0], shift: [-0.2, -0.02] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.26, marks: { call: [0.36, 0.34, 1.1] },
          before: function (c, cam) { if (sick > 0.01) { var o = cam.at([0, 0, 0]), g = c.createRadialGradient(o[0], o[1], 40, o[0], o[1], 190); g.addColorStop(0, 'rgba(255,107,129,.75)'); g.addColorStop(1, 'rgba(255,107,129,0)'); c.save(); c.globalAlpha *= sick; c.fillStyle = g; c.fillRect(0, 0, 768, 432); c.restore(); } if (shot > 0.01) { c.save(); c.globalAlpha *= shot; N.cone(c, cam.at([0, 0, 0.95]), N.spot([0, 0, 1], 9).map(function (p) { return cam.at(p); }), '255,214,110', 1.6); c.restore(); } } });
        if (sun > 0.02) rays(sun);
        if (call > 0.02 && F.spot.call) for (var k = 0; k < 4; k++) { var u = (F.t * 0.5 + k / 4) % 1; X.save(); X.globalAlpha *= call * (1 - u); X.strokeStyle = SUN; X.lineWidth = 5; X.beginPath(); X.arc(F.spot.call[0], F.spot.call[1], 30 + 330 * u, Math.PI * 0.12, Math.PI * 0.88); X.stroke(); X.restore(); }
        F.say('d1-0.1', 'd1.stops-3.9', ['משהו משתבש,', 'ואף אחד לא שם'], { y: 430, s: 88, cs: [RED, null] }); F.say('d1.stops-3.7', 'd1.stops-0.7', ['הלוויין מציל', 'את עצמו'], { y: 430, s: 96, cs: [null, SUN] });
        L.forEach(function (r, i) { var hot = F.after('d1.' + r[0] + '-0.3') && !(L[i + 1] && F.after('d1.' + L[i + 1][0] + '-0.3')); F.text(r[1], 1792, 400 + i * 128, { s: 72, w: 700, c: hot ? SUN : '#ffffff', al: F.io('d1.' + r[0] + '-0.4', null, 0.5), sh: true }); });
      } },
      { a: 'd1.calls+0.7', fi: 0.8, b: 'd2-0.4', draw: function () {
        F.sat({ stars: 0.8, sat: { wing: 44, dim: 0.75, glow: { sband: SUN } }, q: S.turn([0, 0, 1], -8 + (F.t - F.at('d1')) * 0.5), cam: { yaw: 130, pitch: 18, dist: 9.4, fov: 34, at: [0, 0, 0], shift: [-0.2, -0.02] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.26, marks: { call: [0.36, 0.34, 1.1] } });
        rays(1); if (F.spot.call) for (var k = 0; k < 4; k++) { var u = (F.t * 0.5 + k / 4) % 1; X.save(); X.globalAlpha *= 1 - u; X.strokeStyle = SUN; X.lineWidth = 5; X.beginPath(); X.arc(F.spot.call[0], F.spot.call[1], 30 + 330 * u, Math.PI * 0.12, Math.PI * 0.88); X.stroke(); X.restore(); }
        F.term('d1.calls+0.9', 999, 'מצב בטוח', ['הלוויין שומר על עצמו', 'ומחכה שנענה.'], { y: 460, s: 118 });
      } },
      { a: 'd2-0.4', fi: 0.9, b: 'd3-0.4', draw: function () {
        var t0 = F.t - F.at('d2-0.4'), wide = F.go('d2.wide-0.8', 'd2.wide+0.6'), slow = F.io('d2.slowly-1.0', null, 0.6), t = 40 + t0 * 9, k; F.space();
        tumble(t, { stars: 0, narrow: 1 - wide, wide: wide, glow: wide > 0.5 ? { sband: SUN } : null, marks: { home: S.scale(TO, 4.7) }, items: [S.earthBall(S.scale(TO, 4.7), 0.46, null)], cam: { dist: 13.5, at: [0, 0, 0], shift: [-0.22, -0.1] } });
        if (F.spot.home) F.text('כדור הארץ', F.spot.home[0], F.spot.home[1] + 118, { s: 40, w: 700, a: 'center', sh: true });
        var x0 = 150, w = 900, y = 862, heard = function (v) { var q = S.turn(AX, v * 4), d = S.dot(S.apply(q, [0, 0, 1]), TO); return wide > 0.5 ? 1 : d > Math.cos(10 * D) ? 1 : 0; }; alpha(F.io('d2.tumbles+0.6', null, 0.6), function () {
          F.text('מתי שומעים אותו', x0 + w, y - 34, { s: 42, w: 700 }); X.fillStyle = 'rgba(255,255,255,.14)'; X.beginPath(); X.roundRect(x0, y, w, 30, 15); X.fill(); X.save(); X.beginPath(); X.roundRect(x0, y, w, 30, 15); X.clip(); X.fillStyle = C.mint; for (k = 0; k < 300; k++) { var v = t - 90 + k * 0.3; if (heard(v)) X.fillRect(x0 + w * k / 300, y, w / 300 + 1, 30); } X.restore(); if (heard(t)) F.dot(x0 + w, y + 15, 24, C.mint, { glow: 40 });
        });
        F.say('d2+0.1', 'd2.seconds-2.2', ['הלוויין מתהפך'], { y: 430, s: 96, cs: [RED] }); F.say('d2.seconds-1.9', 'd2.wide-1.5', ['אלומה צרה:', 'שומעים אותו רק', 'שניות אחדות'], { y: 400, s: 80, cs: [C.ice, null, null] }); F.say('d2.wide-1.2', 'd2.slowly-1.6', ['שתי אנטנות רחבות:', 'אחת מהן תמיד', 'רואה אותנו'], { y: 400, s: 80, cs: [SUN, null, null] });
        F.say('d2.slowly-1.3', 999, ['חלשות, ולכן לאט:'], { y: 370, s: 68, cs: [SUN] }); ['השם שלו', 'מצב הסוללה', 'מה קרה'].forEach(function (s, i) { var a = F.at('d2.slowly') + 0.3 + i * 1.25, n = Math.floor(F.clamp((F.t - a) / 0.9) * s.length + 0.001); if (n > 0) F.text(s.slice(0, n), 1792 - 0, 480 + i * 104, { s: 72, w: 700, c: C.mint, sh: true }); });
      } },
      { a: 'd3-0.4', fi: 0.9, b: 'd3.strong-0.8', draw: function () {
        F.space(); var E = [230, 770], V = [900, 440], th = Math.atan2(E[1] - V[1], E[0] - V[0]), off = 2 * D * F.go('d3.voyager-1.6', 'd3.degrees+0.4'), al = 1 - 0.0; voyager(V, th / D + off / D, 13, 0.35);
        var p = F.spot.tip || V, L = Math.hypot(E[0] - p[0], E[1] - p[1]) * 1.16, a = Math.atan2(E[1] - p[1], E[0] - p[0]) + off; wedge(p, a, L, 0.55 * D, 'rgba(120,200,255,', al);
        X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 3; X.setLineDash([4, 14]); X.lineCap = 'round'; X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(E[0], E[1]); X.stroke(); X.setLineDash([]); F.dot(E[0], E[1], 11, '#9fd0ff', { glow: 30 }); F.text('כדור הארץ', E[0], E[1] + 74, { s: 42, w: 700, a: 'center', sh: true });
        F.text('הזווית אמיתית, המרחק לא', 110, 330, { s: 34, w: 600, a: 'left', c: GREY, al: F.io('d3.degrees-0.4', null, 0.6) }); F.say('d3+0.2', 'd3.degrees-1.1', ['Voyager 2, שנת 2023:', 'פקודה שגויה'], { y: 430, s: 72, cs: [null, RED] }); F.num('d3.degrees-0.9', 'd3.away-2.5', '2°', 'הצידה', { y: 540, s: 230 }); F.num('d3.away-2.3', 'd3.strong-1.0', '20', 'מיליארד ק"מ', { y: 540, s: 220, us: 64 });
      } },
      { a: 'd3.strong-1.0', fi: 0.8, b: 'd3.hours-2.9', draw: function () { F.photo('ch6/day-dish', { z: [1.12, 1.18], x: 0.3, y: 0.4 }); F.shade('r', 0.82); for (var k = 0; k < 4; k++) { var u = (F.t * 0.45 + k / 4) % 1; X.save(); X.globalAlpha *= (1 - u) * F.io('d3.strong-0.6', null, 0.5); X.strokeStyle = SUN; X.lineWidth = 7; X.beginPath(); X.arc(800, 330, 90 + 760 * u, -Math.PI * 0.46, -Math.PI * 0.1); X.stroke(); X.restore(); } F.say('d3.strong-0.7', 999, ['מאוסטרליה,', 'פקודה חזקה מאוד:'], { y: 430, s: 72 }); F.say('d3.strong+0.9', 999, ['להסתובב בחזרה'], { y: 640, s: 88, cs: [SUN] }); F.text('האנטנה בקנברה, 70 מטר', 1792, 900, { s: 38, w: 600, sh: true, al: F.io('d3.strong-0.9', null, 0.6) }); } },
      { a: 'd3.hours-3.1', fi: 0.8, b: 'd3.earth-2.2', draw: function () {
        F.space(); var E = [230, 770], V = [900, 440], u = F.lin('d3.hours-2.7', 'd3.earth-2.6'), go = F.clamp(u * 2), back = F.clamp(u * 2 - 1), th = Math.atan2(E[1] - V[1], E[0] - V[0]); voyager(V, th / D + 2 * (1 - F.clamp((u - 0.46) / 0.08)), 13, 0.35); var p = F.spot.tip || V;
        X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 3; X.setLineDash([4, 14]); X.lineCap = 'round'; X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(E[0], E[1]); X.stroke(); X.setLineDash([]); F.dot(E[0], E[1], 11, '#9fd0ff', { glow: 30 }); F.text('כדור הארץ', E[0], E[1] + 74, { s: 42, w: 700, a: 'center', sh: true }); if (back <= 0) packet(E, p, go, SUN, 1); else packet(p, E, back, C.mint, 1);
        F.num('d3.hours-1.7', 'd3.earth-2.5', '37', ['שעות', 'עד התשובה'], { y: 530, s: 220, us: 64 });
      } },
      { a: 'd3.earth-2.4', fi: 0.8, b: 'r1-0.4', draw: function () {
        var z = 1.5 + 0.02 * (F.t - F.at('d3.earth')), im = F.img('ch6/pale-dot'), P0 = [600, 580], s = F.go('d3.earth-1.6', 'd3.earth+1.0'), r = F.lerp(420, 64, s); F.fill('#0b1020'); if (im) { X.imageSmoothingQuality = 'high'; X.drawImage(im, P0[0] - DOT[0] * z, P0[1] - DOT[1] * z, 1920 * z, 1200 * z); } F.shade('r', 0.75); F.shade('t', 0.5);
        X.strokeStyle = s < 1 ? '#ffffff' : C.mint; X.lineWidth = 5; X.beginPath(); X.arc(P0[0], P0[1], r, 0, 7); X.stroke(); for (var k = 0; k < 4; k++) { var a = k * Math.PI / 2 + s * 2; X.beginPath(); X.moveTo(P0[0] + (r - 18) * Math.cos(a), P0[1] + (r - 18) * Math.sin(a)); X.lineTo(P0[0] + (r + 22) * Math.cos(a), P0[1] + (r + 22) * Math.sin(a)); X.stroke(); } F.text('כדור הארץ', P0[0], P0[1] + 140, { s: 46, w: 700, a: 'center', c: C.mint, sh: true, al: F.io('d3.earth+0.5', null, 0.5) }); F.text('כך צילמה אותו Voyager 1, משם', 110, 900, { s: 38, w: 600, a: 'left', c: '#dfe6f2', sh: true, al: F.io('d3.earth-1.6', null, 0.6) });
        F.say('d3.earth-1.9', 'd3.end+0.7', ['כמה פעמים בשנה', 'היא מוצאת אותנו', 'בעצמה'], { y: 410, s: 78, cs: [null, null, SUN] }); F.rule('d3.end+0.9', 999, ['לוויין צריך לדעת', 'לשמור על עצמו.'], { s: 104, cs: [null, SUN] });
      } },

      /* once more, and the first demonstration */
      { a: 'r1-0.4', fi: 0.9, draw: function () { F.space(); F.windows(lamps('r1'), { lit: F.io('r1', null, 0.8), names: [['מה השתנה קודם,', 'ומה עוד השתנה'], ['שלושה שערים', 'לכל פקודה'], ['רשימת פקודות,', 'ותמונות שמחכות'], ['מצב בטוח:', 'שומר וקורא']], y: 500 }, parts); } },
      { a: 'r2-0.4', fi: 0.9, draw: function () {
        F.space(); F.title('r2-0.2', 'r2.sim-0.7', '', ['עכשיו תורכם'], { side: 'c', y: 560, s: 130 });
        F.sim('t6-console', { st: [[0, { kase: 'c' }]], box: [200, 90, 1504, 846], al: F.io('r2.sim-0.6', 'r2.guess-0.7', 0.6), a: 'r2.sim-0.6' });
        F.say('r2.guess-0.4', 999, ['מה התקלקל:'], { side: 'c', y: 420, s: 84 }); F.say('r2.guess+0.6', 999, ['הסוללה או הכנף?'], { side: 'c', y: 560, s: 120, cs: [SUN] });
      } }
    ];
  }
});

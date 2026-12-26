/* Chapter 4, topic 3: how a satellite knows which way it faces. Five parts, each with the name of the step that follows it in the topic: one known
   direction is not enough, three simple sensors, a camera that finds a shape in the stars, a gyroscope between one look and the next, and which
   sensor works when. The idea always comes first; Apollo 13 is an example of it. Voice alone: no music and no effects under words. */
FILM({
  name: 'איך יודעים לאן פונים',
  about: 'איך לוויין יודע לאן הוא פונה: למה כיוון ידוע אחד לא מספיק, שלושה חיישנים פשוטים, מצלמה שמזהה צורה של כוכבים, ג\'ירוסקופ ששומר על הכיוון בין מבט למבט, ואיזה חיישן עובד מתי',
  sources: ['NASA Apollo Flight Journal: Apollo 13, Day 5', 'NASA: צילומים AS13-59-8500 ו-AS13-59-8484', 'Yale Bright Star Catalogue, 5th edition', 'NASA State-of-the-Art of Small Spacecraft Technology: Guidance, Navigation, and Control'],
  clips: {
    ocean: { url: 'https://images-assets.nasa.gov/video/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition/jsc2023m000111_Earth_in_4K_Space_Station_Expedition_67_68_Edition~large.mp4', a: 2088, d: 11, vf: 'hflip,vflip', credit: 'NASA' }
  },
  parts: [[0, '', ''], ['a1-0.4', 'נושא 3 · חלק 1 מתוך 5', 'כיוון אחד לא מספיק'], ['a4-0.4', 'נושא 3 · חלק 1 מתוך 5 · דוגמה', 'אפולו 13, אפריל 1970'], ['b1-0.4', 'נושא 3 · חלק 2 מתוך 5', 'למדוד לפי השמש והשדה המגנטי'], ['c1-0.4', 'נושא 3 · חלק 3 מתוך 5', 'מפה של כוכבים'],
    ['d1-0.4', 'נושא 3 · חלק 4 מתוך 5', 'מה קורה בין מבט למבט'], ['e1-0.4', 'נושא 3 · חלק 5 מתוך 5', 'מי מספיק טוב, ומתי'], ['r1-0.4', 'נושא 3 · איך יודעים לאן פונים', 'חמשת החלקים יחד'], ['r2-0.4', '', '']],
  /* [id, English with |x| before a word that something on the screen waits for, the same in Hebrew with word{sound} for a word the Hebrew voice must be told how to say, quiet seconds after, written Hebrew when it is not simply the spoken one] */
  rows: [
    ['s0', 'Topic three: how a satellite knows which way it is facing. Out there, it has no floor and no ceiling, and |gps| GPS only tells it where it is. When the satellite |same| turns on the spot, that answer stays exactly the same. In this film we will see |look| what a satellite looks at, and how that tells it which way it is facing.',
     'נושא שלוש: איך לוויין{lavyan} יודע לאן הוא פונה{poneh}. בחלל אין לו רצפה ואין תקרה, |gps| וה-GPS{jipiés} מגלה לו רק איפה הוא נמצא. כשהלוויין |same| מסתובב במקום, התשובה הזאת לא משתנה בכלל. בסרטון הזה נראה |look| על מה לוויין{lavyan} מסתכל, ואיך זה מגלה לו לאן הוא פונה{poneh}.', 0.9,
     'נושא 3: איך לוויין יודע לאן הוא פונה. בחלל אין לו רצפה ואין תקרה, וה-GPS מגלה לו רק איפה הוא נמצא. כשהלוויין מסתובב במקום, התשובה הזאת לא משתנה בכלל. בסרטון הזה נראה על מה לוויין מסתכל, ואיך זה מגלה לו לאן הוא פונה.'],
    ['s1', 'There are five parts. |one| First, why one known direction is not enough. |two| Then, three simple sensors. |three| After them, a camera that looks at the stars. |four| Then, what keeps the direction between one look and the next. |five| And finally, which sensor works when.',
     'בסרטון יש חמישה חלקים. |one| קודם, למה כיוון ידוע אחד לא מספיק. |two| אחר כך, שלושה חיישנים פשוטים. |three| אחריהם, מצלמה שמסתכלת על הכוכבים. |four| אחר כך, מה שומר על הכיוון בין מבט למבט. |five| ולבסוף, איזה חיישן עובד מתי.', 1.2],
    ['a1', 'Imagine waking up in a dark room, floating. To know which way you are facing, you look for something |window| whose place you already know, like the window. A satellite looks for |sun| the Sun. Its computer can calculate where the Sun should be, so it only has to see |find| which of its sides the Sun is on. That is one known direction.',
     'דמיינו שהתעוררתם בחדר חשוך, ואתם מרחפים. כדי לדעת לאן אתם פונים, אתם מחפשים משהו |window| שאתם כבר יודעים איפה הוא, כמו החלון. לוויין מחפש |sun| את השמש. המחשב שלו יודע לחשב איפה השמש צריכה להיות, ולכן נשאר רק לראות |find| באיזה צד של הלוויין היא נמצאת. זה כיוון ידוע אחד.', 1.0],
    ['a2', "Is one enough? Let's turn the satellite |line| around the line to the Sun. The Sun stays on the same side of it, so the sun sensor |same| keeps showing the same number. But the camera |ring| has gone all the way around. There is still a whole turn that the satellite |blind| can't feel.",
     'האם אחד מספיק? נסובב את הלוויין |line| סביב הקו אל השמש. השמש נשארת באותו צד שלו, ולכן חיישן השמש |same| מראה כל הזמן אותו מספר. אבל המצלמה |ring| עשתה סיבוב שלם. כלומר, נשאר סיבוב שלם שהלוויין |blind| לא מרגיש.', 1.1],
    ['a3', 'So we add a |second| second direction, down to the center of the Earth. Now only one attitude |both| fits both of them. That is the rule: we need two known directions, and they have to be |differ| different from each other.',
     'לכן מוסיפים |second| כיוון שני, אל מרכז כדור הארץ. עכשיו יש רק מצב אחד |both| שמתאים לשניהם. זה הכלל: צריך שני{shney} כיוונים ידועים, והם צריכים להיות |differ| שונים זה מזה.', 3.4],
    ['a4', 'Here is an example. In nineteen seventy, Apollo Thirteen was coming home |hole| damaged, with its computer turned off, and the crew had to aim the engine by hand. But |bits| pieces of the ship were floating all around, and they shone like stars. So the crew used two directions that nobody can mistake: |earth| the Earth in the window, and |sun| the Sun in the telescope. And they |home| came home.',
     'הנה דוגמה. בשנת אלף תשע מאות ושבעים, אפולו שלוש עשרה חזרה הביתה |hole| פגועה, עם מחשב כבוי, והצוות היה צריך לכוון את המנוע ביד. אבל |bits| שברים של החללית ריחפו מסביב, ונצצו כמו כוכבים. לכן הצוות השתמש בשני כיוונים שאי אפשר להתבלבל בהם: |earth| כדור הארץ בחלון, |sun| והשמש בטלסקופ. והם |home| חזרו הביתה.', 1.5,
     'הנה דוגמה. בשנת 1970, אפולו 13 חזרה הביתה פגועה, עם מחשב כבוי, והצוות היה צריך לכוון את המנוע ביד. אבל שברים של החללית ריחפו מסביב, ונצצו כמו כוכבים. לכן הצוות השתמש בשני כיוונים שאי אפשר להתבלבל בהם: כדור הארץ בחלון, והשמש בטלסקופ. והם חזרו הביתה.'],
    ['b1', 'So how does a satellite find the Sun? The light comes in |slit| through a narrow slit, and falls as a thin line on |cells| a row of cells that feel light. When the Sun moves |move| to one side, the line moves to the other side, so its place tells us |angle| the angle to the Sun. This is a sun sensor.',
     'אז איך לוויין מוצא את השמש? האור נכנס |slit| דרך חריץ צר, ונופל כקו דק |cells| על שורה של תאים שרגישים לאור. כשהשמש זזה |move| לצד אחד, הקו זז לצד השני, ולכן המקום שלו מגלה |angle| את הזווית אל השמש. זה חיישן שמש.', 1.0],
    ['b2', 'The two other simple sensors use the Earth. An |earth| Earth sensor finds its edge by the heat that comes from it, day and night, and works out |centre| where the center is. A |mag| magnetometer is a compass: it feels the magnetic field, and the computer |map| compares it with a map. All three are reliable, but |rough| not precise: on the ground, they miss by one to twelve kilometers.',
     'שני החיישנים הפשוטים האחרים נעזרים בכדור הארץ. |earth| חיישן ארץ מוצא את הקצה שלו, לפי החום שיוצא ממנו ביום ובלילה, וכך יודעים |centre| איפה המרכז. |mag| מגנטומטר הוא מצפן{matspen}: הוא מרגיש את השדה המגנטי, והמחשב |map| משווה אותו למפה{lamapá}. שלושתם אמינים, אבל |rough| לא מדויקים: על הקרקע הטעות שלהם היא קילומטר אחד, ולפעמים יותר מעשרה.', 1.2,
     'שני החיישנים הפשוטים האחרים נעזרים בכדור הארץ. חיישן ארץ מוצא את הקצה שלו, לפי החום שיוצא ממנו ביום ובלילה, וכך יודעים איפה המרכז. מגנטומטר הוא מצפן: הוא מרגיש את השדה המגנטי, והמחשב משווה אותו למפה. שלושתם אמינים, אבל לא מדויקים: על הקרקע הטעות שלהם היא בין קילומטר אחד ל-12 ק"מ.'],
    ['c1', 'To be more precise, the satellite looks at |stars| the stars. A star camera photographs a piece of the sky, and measures |dist| the distances between the bright stars. Then it looks for |shape| the same shape on a map of the whole sky. This shape is found in |found| only one place, so one picture is enough.',
     'כדי לדעת את הכיוון טוב יותר, הלוויין מסתכל |stars| על הכוכבים. מצלמת{matslemat} כוכבים מצלמת קטע מהשמיים, ומודדת |dist| את המרחקים בין הכוכבים הבהירים. אחר כך היא מחפשת |shape| את אותה צורה במפה{bamapá} של כל השמיים. הצורה הזאת נמצאת |found| רק במקום אחד, ולכן מספיקה תמונה אחת.', 1.0],
    ['c2', "Now the mistake on the ground is |m24| only twenty-four meters. But the star camera has a weakness. When the satellite spins |fast| fast, every star is smeared into a line, the faint stars |gone| disappear, and the camera can't tell what it is looking at.",
     'עכשיו הטעות על הקרקע היא |m24| רק עשרים וארבעה מטרים. אבל למצלמת{lematslemat} הכוכבים יש חולשה. כשהלוויין מסתובב |fast| מהר, כל כוכב נמרח לקו{lekav}, הכוכבים החלשים |gone| נעלמים, והמצלמה לא מזהה על מה היא מסתכלת.', 3.4,
     'עכשיו הטעות על הקרקע היא רק 24 מטר. אבל למצלמת הכוכבים יש חולשה. כשהלוויין מסתובב מהר, כל כוכב נמרח לקו, הכוכבים החלשים נעלמים, והמצלמה לא מזהה על מה היא מסתכלת.'],
    ['d1', "Sometimes the Sun |dazzle| blinds the star camera too. So what keeps the direction until the next look? A |gyro| gyroscope. It doesn't know which way we are facing. It only feels |rate| how fast the satellite is turning, and the computer |adds| adds it up, moment after moment.",
     'לפעמים גם השמש |dazzle| מסנוורת את מצלמת{matslemat} הכוכבים. אז מה שומר על הכיוון עד המבט הבא? |gyro| ג\'ירוסקופ. הוא לא יודע לאן הלוויין פונה{poneh}. הוא רק מרגיש |rate| כמה מהר הלוויין מסתובב, והמחשב |adds| מחבר את כל הסיבובים הקטנים, רגע אחרי רגע.', 1.0],
    ['d2', 'It is like walking with your eyes closed and |steps| counting your steps. The small errors |add| add up, and slowly you move away from the place where you think you are. This is called |drift| drift. After twenty minutes without stars, our picture is |half| more than half a kilometer from its place.',
     'זה כמו ללכת בעיניים עצומות |steps| ולספור צעדים. הטעויות הקטנות |add| מצטברות, ולאט לאט מתרחקים מהמקום שבו חושבים שנמצאים. לזה קוראים |drift| סחיפה. אחרי עשרים דקות בלי כוכבים, התמונה שלנו כבר נמצאת במרחק של |half| יותר מחצי קילומטר מהמקום הנכון.', 0.9,
     'זה כמו ללכת בעיניים עצומות ולספור צעדים. הטעויות הקטנות מצטברות, ולאט לאט מתרחקים מהמקום שבו חושבים שנמצאים. לזה קוראים סחיפה. אחרי 20 דקות בלי כוכבים, התמונה שלנו כבר נמצאת במרחק של יותר מחצי קילומטר מהמקום הנכון.'],
    ['d3', 'One look at the stars is like |open| opening your eyes, and the error |fix| drops back down. So the two work together. The stars |a| are precise, but not always there. The gyroscope |b| is always there, but it drifts. Working together like this is called |fusion| sensor fusion.',
     'מבט{mabat} אחד אל הכוכבים הוא כמו |open| לפקוח עיניים, והטעות |fix| חוזרת להיות קטנה. לכן השניים עובדים יחד. הכוכבים |a| מדויקים, אבל לא תמיד רואים אותם. הג\'ירוסקופ |b| עובד תמיד, אבל הוא נסחף. לעבודה המשותפת הזאת קוראים |fusion| מיזוג חיישנים.', 3.4],
    ['e1', 'So which sensor works when? When our satellite |leaves| leaves the rocket, it is spinning, and the star camera |lines| sees only lines. The magnetometer and the sun sensor |still| still work, and that is enough to stop the spin, and to turn the wings |wings| to the Sun. Only then, the star camera |calm| starts to work.',
     'אז איזה חיישן עובד מתי? כשהלוויין שלנו |leaves| נפרד מהמשגר הוא מסתחרר, ומצלמת{umatslemat} הכוכבים |lines| רואה{ro\'á} רק קווים. המגנטומטר וחיישן השמש |still| עובדים גם אז, וזה מספיק כדי לעצור את הסחרור, ולהפנות את הכנפיים |wings| אל השמש. רק אחרי זה מצלמת{matslemat} הכוכבים |calm| מתחילה לעבוד.', 1.4],
    ['r1', "Let's go over it once more. |one| We need two known directions. |two| Simple sensors are not precise, but they work even in a spin. |three| The stars are the most precise of all. |four| The gyroscope fills the gaps, and the stars correct it. |five| That is why our satellite carries several kinds of sensors.",
     'נסכם. |one| צריך שני כיוונים ידועים. |two| חיישנים פשוטים לא מדויקים, אבל הם עובדים גם בסחרור. |three| הכוכבים הם המדויקים מכולם. |four| הג\'ירוסקופ ממלא את הרווחים, והכוכבים מתקנים אותו. |five| לכן יש בלוויין שלנו כמה סוגים של חיישנים.', 1.4],
    ['r2', "And now |turn| it's your turn. In the first demonstration |sim| you turn the satellite around the line to the Sun. Before you start, try to guess |guess| what the sun sensor will show.",
     'ועכשיו |turn| תורכם. בהדגמה הראשונה |sim| אתם מסובבים את הלוויין סביב הקו אל השמש. לפני שמתחילים, נסו לנחש |guess| מה חיישן השמש יראה.', 1.4]
  ],
  scenes: function (F) {
    var S = window.Sat3, C = F.C, X = F.x, P = window.Parts, D = Math.PI / 180, SUN = S.unit([0.55, -0.5, -0.67]);
    /* a line of a table: done well (1) or not (0) */
    function mark(x, y, ok, al) { if (al <= 0) return; if (ok) F.poly([[x - 30, y], [x - 8, y + 24], [x + 34, y - 28]].slice(0, al > 0.5 ? 3 : 2), C.mint, 10, { al: al }); else { F.poly([[x - 24, y - 24], [x + 24, y + 24]], C.coral, 10, { al: al }); if (al > 0.5) F.poly([[x + 24, y - 24], [x - 24, y + 24]], C.coral, 10, { al: al }); } }

    /* ---- part 1: around the line to the Sun ---- */
    function look(v) { return S.apply(S.turn(SUN, v), [0, 0, 1]); }
    /* the satellite, the line to the Sun and the ring of everything the camera may look at; for a round window */
    function ringed(sh, dist, v) {
      F.sat({ stars: 0, sat: { wing: 0, glow: { suns: '#ffd36b' } }, q: S.turn(SUN, v), cam: { yaw: 118, pitch: 14, dist: dist, fov: 34, at: [0, 0, 0.1], shift: sh }, sun: SUN, shine: 0.5, amb: 0.22, over: function (c, cam) {
        var ring = [], k; for (k = 0; k <= 60; k++) ring.push(S.scale(look(k * 6), 2.1)); S.path(c, cam, ring, C.ice, 2.6); S.arrow(c, cam, S.scale(SUN, 1.0), S.scale(SUN, 2.7), C.sun, 3.2); S.arrow(c, cam, S.scale(look(v), 0.75), S.scale(look(v), 2.1), C.ice, 3.6); } });
    }
    /* a dark room seen by someone who floats in it: u 0 the window is out of sight, 1 it stands in front of us */
    function room(u) {
      var t = F.t, px = F.lerp(-560, 640, F.eio(u)), py = 545 + 26 * Math.sin(t * 0.5), a = 0.34 * (1 - F.eio(u)) + 0.05 * Math.sin(t * 0.4), w = 190, h = 250, g, i; F.fill('#04060c');
      g = X.createRadialGradient(px, py, 60, px, py, 1250); g.addColorStop(0, 'rgba(96,128,190,.34)'); g.addColorStop(0.45, 'rgba(50,70,120,.12)'); g.addColorStop(1, 'rgba(10,16,34,0)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
      X.save(); X.translate(px, py); X.rotate(a);
      /* the edges of the room run away from the window */
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (k) { F.poly([[k[0] * 430, k[1] * 400], [k[0] * 1500, k[1] * 1200]], 'rgba(150,175,225,.13)', 4); }); X.strokeStyle = 'rgba(150,175,225,.13)'; X.lineWidth = 4; X.strokeRect(-430, -400, 860, 800);
      X.save(); X.beginPath(); X.rect(-w, -h, 2 * w, 2 * h); X.clip(); g = X.createLinearGradient(0, -h, 0, h); g.addColorStop(0, '#16305e'); g.addColorStop(1, '#3f6aa8'); X.fillStyle = g; X.fillRect(-w, -h, 2 * w, 2 * h); for (i = 0; i < 26; i++) F.dot(-w + 2 * w * F.rnd(i, 1), -h + 2 * h * F.rnd(i, 2), 1.4 + 2.2 * F.rnd(i, 3), '#fff', { al: 0.8 }); X.restore();
      X.strokeStyle = '#c3d2ee'; X.lineWidth = 16; X.strokeRect(-w, -h, 2 * w, 2 * h); X.lineWidth = 9; X.beginPath(); X.moveTo(0, -h); X.lineTo(0, h); X.moveTo(-w, 0); X.lineTo(w, 0); X.stroke(); X.restore();
    }

    /* ---- Apollo 13: pieces of the ship around it, bright, slow and tumbling ---- */
    var bits = Array.from({ length: 74 }, function (_, i) { function r(k) { var v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); } return { x: r(1), y: r(2), vx: (r(3) - 0.5) * 26, vy: (r(4) - 0.5) * 18, s: 1.6 + 4.2 * Math.pow(r(5), 3), w: 1.2 + 3 * r(6), p: r(7) * 6.28 }; });
    function debris(t0) { var t = F.t - t0; bits.forEach(function (b) { var px = b.x * 2000 - 40 + b.vx * t, py = b.y * 920 - 10 + b.vy * t, f = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(b.w * t + b.p)), 3); F.dot(px, py, b.s * (0.8 + 0.5 * f), '#fff', { al: f, glow: 10 * f }); if (b.s > 4 && f > 0.8) { F.poly([[px - 16 * f, py], [px + 16 * f, py]], '#fff', 1.5, { al: f * 0.7 }); F.poly([[px, py - 16 * f], [px, py + 16 * f]], '#fff', 1.5, { al: f * 0.7 }); } }); }
    function reticle(px, py, R) { var c = 'rgba(255,255,255,.75)', k; F.poly([[px - R, py], [px + R, py]], c, 2.5); F.poly([[px, py - R], [px, py + R]], c, 2.5); for (k = -4; k <= 4; k++) if (k) { F.poly([[px + k * R / 5, py - 9], [px + k * R / 5, py + 9]], c, 2.5); F.poly([[px - 9, py + k * R / 5], [px + 9, py + k * R / 5]], c, 2.5); } }
    /* the Earth as a crescent in the sight of the window; off: how far it is from its place, 1 to 0 */
    function earth(px, py, R, off) {
      F.window([px, py, R], function () {
        F.fill('#010207'); X.save(); X.translate(px, py); X.rotate(off * 0.6); X.translate(-px + off * R * 0.42, -py - off * R * 0.34);
        F.scene3(function (c) { var cam = S.orbitCam({ x: (px - R) / 2.5, y: (py - R) / 2.5, w: 2 * R / 2.5, h: 2 * R / 2.5, yaw: 0, pitch: 0, dist: 9.2, fov: 32, at: [0, 0, 0], shift: [0, 0] }), eye = S.unit(cam.eye); S.draw(c, { cam: cam, items: [S.earthBall([0, 0, 0], 1.02, S.turn([0, 0, 1], F.t * 0.8 + 40))], sun: S.unit(S.add([0, 0, -0.8], eye, 0.75)), amb: 0.1, shine: 0.3, shadow: 0 }); });
        /* its night side: below the line that joins the two tips, and up to the edge of the crescent */
        var r = R * 0.3895; X.beginPath(); X.arc(px, py, r + 2, 0, 7); X.clip(); X.shadowColor = '#010207'; X.shadowBlur = 14; X.fillStyle = 'rgba(1,2,7,.985)'; X.beginPath(); X.ellipse(px, py, r + 1, r * 0.36, 0, Math.PI, 2 * Math.PI); X.lineTo(px + r + 20, py + r + 20); X.lineTo(px - r - 20, py + r + 20); X.closePath(); X.fill(); X.restore(); reticle(px, py, R);
      });
    }
    function sunIn(px, py, R, off) {
      F.window([px, py, R], function () {
        F.fill('#010207'); var sx = px - off * R * 0.5, sy = py - R * 0.45 + off * R * 0.7, g = X.createRadialGradient(sx, sy, 0, sx, sy, R * 0.75); g.addColorStop(0, 'rgba(255,250,235,1)'); g.addColorStop(0.09, 'rgba(255,248,225,1)'); g.addColorStop(0.13, 'rgba(255,222,140,.5)'); g.addColorStop(0.4, 'rgba(255,196,96,.14)'); g.addColorStop(1, 'rgba(255,190,80,0)'); X.fillStyle = g; X.fillRect(px - R, py - R, 2 * R, 2 * R);
        reticle(px, py, R); X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 2.5; X.beginPath(); X.arc(px, py, R * 0.45, 0, 7); X.stroke();
      });
    }

    /* ---- part 2: the simple sensors ---- */
    /* a slit and a row of cells in a small drawing, for the round window */
    function slit(px, py, k, a) { var h = 88 * k, w = 96 * k, bx = px + Math.tan(a * D) * h, i; F.poly([[px - w, py - h / 2], [px - 5 * k, py - h / 2]], '#9aa5b6', 9 * k); F.poly([[px + 5 * k, py - h / 2], [px + w, py - h / 2]], '#9aa5b6', 9 * k); F.poly([[px - Math.tan(a * D) * 90 * k, py - h / 2 - 90 * k], [px, py - h / 2], [bx, py + h / 2]], C.sun, 6 * k); for (i = -8; i < 8; i++) { X.fillStyle = Math.abs(px + (i + 0.5) * 12 * k - bx) < 7 * k ? C.sun : '#35507f'; X.fillRect(px + i * 12 * k + 1, py + h / 2, 12 * k - 2, 12 * k); } }
    /* the Earth as an Earth sensor feels it: warm all over. From 700 km its two edges stand 129 degrees apart */
    function warm(o) {
      var sx = 640, sy = 330, R = 1560, cy = sy + R * 1.11, tx = 0.48 * R * Math.sin(64.3 * D), ty = 0.48 * R * Math.cos(64.3 * D), g = X.createRadialGradient(sx, cy, R * 0.72, sx, cy, R * 1.06), n = F.t * 40, i; F.space();
      g.addColorStop(0, '#7a2f1c'); g.addColorStop(0.6, '#b8542a'); g.addColorStop(0.815, '#ffb066'); g.addColorStop(0.84, 'rgba(255,150,80,.35)'); g.addColorStop(1, 'rgba(255,140,70,0)'); X.fillStyle = g; X.beginPath(); X.arc(sx, cy, R * 1.06, 0, 7); X.fill();
      /* the heat goes up from everywhere */
      for (i = 0; i < 26; i++) { var a = (-34 + 68 * (i + 0.5) / 26) * D, q = (n / 190 + F.rnd(i, 4)) % 1, r0 = R * (1.004 + 0.05 * q); F.poly([[sx + r0 * Math.sin(a), cy - r0 * Math.cos(a)], [sx + (r0 + 16) * Math.sin(a), cy - (r0 + 16) * Math.cos(a)]], '#ffcf9e', 4, { al: 0.7 * Math.sin(Math.PI * q) }); }
      [-1, 1].forEach(function (s) { var e = F.eo(o.edge); if (o.edge > 0) { F.poly([[sx, sy], [sx + s * tx * e, sy + ty * e]], C.sun, 6, { glow: 8 }); if (o.edge > 0.96) F.dot(sx + s * tx, sy + ty, 15, C.sun, { glow: 18 }); } });
      if (o.mid > 0) { F.poly([[sx, sy], [sx, sy + 560 * F.eo(o.mid)]], C.mint, 6, { dash: [16, 12] }); }
    }
    /* the magnetic field: lines of a small bar magnet inside the Earth, the satellite on its way and the needle it carries */
    var TILT = S.turn([0, 1, 0], 11);
    function dipole(p) { var m = S.apply(TILT, [0, 0, 1]), r = S.len(p), n = S.unit(p), k = 3 * S.dot(m, n); return S.unit(S.add(S.scale(n, k), m, -1)); }
    function field(o) {
      F.sat({ stars: 0.7, sat: null, cam: { yaw: 76, pitch: 14, dist: 12.4, fov: 35, at: [0, 0, 0], shift: o.shift || [-0.17, 0.02] }, sun: [0.75, 0.5, -0.35], amb: 0.2, shine: 0.4, shadow: 0,
        items: [S.earthBall([0, 0, 0], 1.75, S.mul(S.turn([1, 0, 0], 180), S.turn([0, 0, 1], 60 + F.t * 2)))].concat(S.move(S.sat({ wing: 20 }), o.p, S.turn([0, 0, 1], 0), 0.42)),
        over: function (c, cam) {
          [[2.5, 0.85], [3.3, 0.6], [4.4, 0.4]].forEach(function (L) { [0, 60, 120, 180, 240, 300].forEach(function (az) { var pts = [], th; for (th = 6; th <= 174; th += 3) { var r = L[0] * Math.pow(Math.sin(th * D), 2); if (r < 1.76) { pts.push(null); continue; } var v = [r * Math.sin(th * D) * Math.cos(az * D), r * Math.sin(th * D) * Math.sin(az * D), r * Math.cos(th * D)]; v = S.apply(TILT, v); var t = cam.at(v), eye = cam.eye, w = S.add(v, eye, -1), b = S.dot(eye, S.unit(w)), hid = S.dot(eye, eye) - b * b < 1.75 * 1.75 && b < 0 && -b - Math.sqrt(Math.max(0, 1.75 * 1.75 - (S.dot(eye, eye) - b * b))) < S.len(w); pts.push(t && !hid ? v : null); } S.path(c, cam, pts, 'rgba(150,190,255,' + 0.6 * L[1] + ')', 1.5); }); });
          var n = dipole(o.p); if (o.map > 0) { c.save(); c.globalAlpha *= o.map; S.arrow(c, cam, S.add(o.p, n, -1.25), S.add(o.p, n, 1.25), C.mint, 9); c.restore(); } S.arrow(c, cam, S.add(o.p, n, -1.25), S.add(o.p, n, 1.25), C.coral, 3.4); },
        marks: { mag: o.p } });
    }

    /* ---- part 3: the real sky. v: the place along the sky (degrees), k: pixels to a degree, o: { trail (degrees), lim (the faintest seen) } ; every bright star of Orion is remembered in ORI ---- */
    var ORI = {}, NAMES = { bet: [88.8, 7.4], bel: [81.3, 6.4], min: [83.0, -0.3], aln: [84.05, -1.2], ala: [85.2, -1.9], sai: [86.9, -9.7], rig: [78.6, -8.2] }, LINES = [['bet', 'bel'], ['bel', 'min'], ['min', 'aln'], ['aln', 'ala'], ['ala', 'bet'], ['ala', 'sai'], ['sai', 'rig'], ['rig', 'min']];
    function to(ra, de, b) { var s = [Math.cos(de * D) * Math.cos(ra * D), Math.cos(de * D) * Math.sin(ra * D), Math.sin(de * D)], z = S.dot(s, b.f); return z > 0.3 ? [b.x + S.dot(s, b.r) / z * b.k / D, b.y - S.dot(s, b.u) / z * b.k / D] : null; }
    function base(v, de, px, py, k) { var a = v * D, d = de * D, f = [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)], r = [Math.sin(a), -Math.cos(a), 0]; return { f: f, r: r, u: S.cross(r, f), x: px, y: py, k: k }; }
    function sky(b, o) {
      o = o || {}; var L = window.LabSky.stars(), col = ['#cfe0ff', '#fff6e6', '#ffcf9e'], tr = (o.trail || 0) * b.k, lim = o.lim == null ? 5.6 : o.lim, w = o.w || 1920, h = o.h || 1080, z = o.z || 1, i;
      for (i = 0; i < L.length; i++) {
        var s = L[i], q = to(s[5], s[6], b); if (!q || q[0] < b.x - w || q[0] > b.x + w || q[1] < -60 || q[1] > h + 60) continue; var fade = F.clamp((lim - s[3]) / 0.6 + 0.5); if (fade <= 0) continue;
        var r = F.clamp(8.6 - s[3] * 1.25, 1.8, 11.5) * z, al = F.clamp(1.15 - Math.max(0, s[3] - 1) * 0.15, 0.25, 1) * fade / Math.sqrt(Math.max(1, tr / (r * 5)));
        if (tr > 3) { X.save(); X.globalAlpha *= al; X.strokeStyle = col[s[4]]; X.lineCap = 'round'; X.lineWidth = r * 1.1; X.beginPath(); X.moveTo(q[0] - tr / 2, q[1]); X.lineTo(q[0] + tr / 2, q[1]); X.stroke(); X.restore(); } else F.dot(q[0], q[1], r, col[s[4]], { al: al, glow: r * 2.2 });
      }
      Object.keys(NAMES).forEach(function (n) { ORI[n] = to(NAMES[n][0], NAMES[n][1], b); });
    }
    /* the shape: a line from star to star. u: how much of it is drawn, 0 to 1 */
    function shape(b, u, o) {
      o = o || {}; LINES.forEach(function (l, i) { var p = to(NAMES[l[0]][0], NAMES[l[0]][1], b), q = to(NAMES[l[1]][0], NAMES[l[1]][1], b), k = F.eio(F.clamp(u * LINES.length - i)); if (k > 0) F.poly([p, [F.lerp(p[0], q[0], k), F.lerp(p[1], q[1], k)]], o.c || C.mint, o.w || 5, { al: o.al }); });
      if (o.ring) Object.keys(NAMES).forEach(function (n, i) { var p = to(NAMES[n][0], NAMES[n][1], b), k = F.clamp(u * 7 - i); if (k > 0) { X.save(); X.globalAlpha *= k; X.strokeStyle = o.c || C.mint; X.lineWidth = (o.w || 5) * 0.8; X.beginPath(); X.arc(p[0], p[1], o.ring, 0, 7); X.stroke(); X.restore(); } });
    }
    /* the map of the whole sky */
    var MX = 60, MY = 262, MW = 1160, MH = 580;
    function atlas() { var L = window.LabSky.stars(), i, s; X.save(); X.fillStyle = '#060b1a'; X.fillRect(MX, MY, MW, MH); X.strokeStyle = 'rgba(255,255,255,.3)'; X.lineWidth = 3; X.strokeRect(MX, MY, MW, MH); for (i = 0; i < 1500; i++) { s = L[i]; if (!s) break; F.dot(MX + MW * (1 - s[5] / 360), MY + MH * (0.5 - s[6] / 180), F.clamp(4.2 - s[3] * 0.62, 0.9, 5), '#dfe8ff', { al: F.clamp(1.1 - s[3] * 0.13, 0.3, 1) }); } X.restore(); }

    /* ---- part 4 ---- */
    function gyro(q, sh, dist, box) { F.sat({ stars: 0, sat: null, items: P.gimbal(q, S.unit([0.3, -0.24, -0.92]), F.t * 900), cam: { yaw: 58, pitch: 20, dist: dist, fov: 32, at: [0, 0, 0], shift: sh }, sun: [0.6, 0.35, -0.55], amb: 0.28 }); }
    /* a walk with closed eyes, seen from above. n: steps so far; each one turns a little more than it should */
    var WALK = [], TH = 0; (function () { var px = 470, py = 930, a = 0, i; for (i = 0; i <= 17; i++) { WALK.push([px, py, a]); a += (0.9 + 1.5 * F.rnd(i, 9)) * D * 1.6; px += 41 * Math.sin(a); py -= 41 * Math.cos(a); } })();
    function foot(px, py, a, side, c, al) { X.save(); X.globalAlpha *= al; X.translate(px, py); X.rotate(a); X.fillStyle = c; X.beginPath(); X.ellipse(side * 15, 0, 7.5, 15, 0, 0, 7); X.fill(); X.beginPath(); X.ellipse(side * 15, 16, 6, 7, 0, 0, 7); X.fill(); X.restore(); }
    function walk(n, o) {
      var i, m = Math.min(17, Math.floor(n)), f = Math.min(1, n - m), p = WALK[m], q = WALK[Math.min(17, m + 1)], now = [F.lerp(p[0], q[0], f), F.lerp(p[1], q[1], f)], think = [470, 930 - 41 * Math.min(17, n)], w = o.wake || 0; F.space();
      F.poly([[470, 930], think], C.mint, 5, { dash: [14, 12], al: 0.75 * (1 - w) }); for (i = 0; i <= m; i++) foot(WALK[i][0], WALK[i][1], WALK[i][2], i % 2 ? 1 : -1, C.sun, 0.9);
      think = [F.lerp(think[0], now[0], w), F.lerp(think[1], now[1], w)]; F.dot(now[0], now[1], 17, C.sun, { glow: 20 }); X.save(); X.strokeStyle = C.mint; X.lineWidth = 7; X.beginPath(); X.arc(think[0], think[1], 26, 0, 7); X.stroke(); X.restore(); return [think, now];
    }
    /* the error on the ground against time: 0.15 degrees an hour from 700 km, and a look at the stars every 20 minutes */
    function graph(T) {
      var x0 = 190, x1 = 1210, y0 = 300, y1 = 850, fx = function (m) { return x0 + (x1 - x0) * m / 60; }, fy = function (v) { return y1 - (y1 - y0) * v / 720; }, pts = [], m, k; F.space();
      [0, 20, 40, 60].forEach(function (v) { F.poly([[fx(v), y0], [fx(v), y1]], 'rgba(255,255,255,.12)', 2); F.text(String(v), fx(v), y1 + 52, { s: 36, w: 500, a: 'center', c: C.ink }); }); F.text('דקות', fx(30), y1 + 52, { s: 36, w: 500, a: 'center', c: C.ink }); F.text('הטעות על הקרקע', x0, y0 - 34, { s: 38, w: 600, a: 'left', c: C.ink });
      F.poly([[x0, y0], [x0, y1], [x1, y1]], 'rgba(255,255,255,.45)', 3); for (m = 0; m <= T + 1e-6; m += 0.25) { k = m % 20; if (m && k === 0) pts.push([fx(m), fy(611)]); pts.push([fx(m), fy(24 + 587 * k / 20)]); } F.poly(pts, C.coral, 7, { glow: 10 }); [20, 40].forEach(function (v) { if (T >= v) star(fx(v), y0 - 2, 22); }); return { x: fx, y: fy };
    }
    function star(px, py, r) { X.save(); X.fillStyle = C.ice; X.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.42 : r, a = -Math.PI / 2 + i * Math.PI / 5; X.lineTo(px + q * Math.cos(a), py + q * Math.sin(a)); } X.closePath(); X.fill(); X.restore(); }

    /* ---- part 5: away from the rocket. q: how the satellite is turned, wings: 0 folded to 1 open, gone: how far the rocket is, 0 to 1 */
    function away(o) {
      var stage = [], z = 0.62 + 9 * o.gone, k = 1.6 * o.gone; if (o.gone < 1) stage = [['rod', 0.18, [0.52, 0.52, 0.36], '#6d7683', 0.7], ['rod', 0.72, [0.86, 0.86, 0.72], '#c3c9d3', 0.3], ['rod', 3.1, [0.98, 0.98, 4.1], '#e4e7ed', 0.1]].map(function (r) { return { m: r[0], M: S.mat([-k, 0, z + r[1]], S.turn([0, 0, 1], 0), r[2]), sz: [1, 1, 1], c: r[3], metal: r[4], r: 0.5 }; });
      F.sat({ stars: 0, sat: { wing: 0 }, map: function (it) { return window.Lab.wings(it, o.wings); }, q: o.q, items: stage, cam: { yaw: 122, pitch: 10, dist: o.dist || 9.4, fov: 32, at: [0, 0, 0], shift: o.shift || [-0.19, -0.02] }, sun: SUN, shine: 0.7, amb: 0.22, over: o.over });
    }

    var NAMES5 = [['כיוון אחד', 'לא מספיק'], ['שלושה', 'חיישנים פשוטים'], ['מצלמה שמזהה', 'כוכבים'], ['בין מבט', 'למבט'], ['איזה חיישן', 'עובד מתי']];
    function five(i, px, py, r, sh) {
      if (i === 0) ringed(sh, 21, F.t * 24); else if (i === 1) slit(px, py + 6, 0.92, 26 * Math.sin(F.t * 0.8));
      else if (i === 2) { var b = base(84, -1, px, py, r / 12.5); sky(b, { w: r, z: 0.42 }); shape(b, 1, { w: 3 }); } else if (i === 3) gyro(S.mul(S.turn([0, 0, 1], F.t * 26), S.turn([0, 1, 0], 24 * Math.sin(F.t * 0.9))), sh, 21);
      else away({ q: S.mul(S.turn(S.unit([0.35, 0.2, 1]), F.t * 60), S.turn([1, 0, 0], 20)), wings: 1, gone: 1, dist: 25, shift: sh });
    }
    function lamps(row) { return ['one', 'two', 'three', 'four', 'five'].map(function (n) { return F.io(row + '.' + n + '-0.25', null, 0.6); }); }

    return [
      /* ---- where we are ---- */
      { a: 0, fi: 0.9, draw: function () {
        var u = F.t, w = Math.max(0, F.t - F.at('s0.same-1.0')), k = 1 - Math.exp(-w * 1.2); F.clip('ocean', { speed: 0.42, y: 0.05 }); F.sat({ stars: 0, sat: { wing: -20 }, q: S.mul(S.turn([0, 0, 1], -20 + u * 0.8 + 32 * w * k), S.turn([1, 0.3, 0], 4 + 20 * w * k)), cam: { yaw: 130, pitch: 14, dist: 8.4, fov: 32, at: [0, 0, 0], shift: [-0.17, -0.06] }, sun: [0.3, 0.5, -0.8], shine: 1, amb: 0.22 }); F.shade('r', 0.74);
        F.title(0.3, 's0.gps-0.7', 'פרק 4 · נושא 3', ['איך יודעים', 'לאן פונים'], { y: 470, s: 116 });
        F.say('s0.gps-0.1', 's0.look-0.4', ['איפה הוא?'], { y: 330, s: 58, c: C.ink }); F.say('s0.gps+0.5', 's0.look-0.4', ['ה-GPS יודע'], { y: 418, s: 82, c: C.mint }); F.say('s0.same-0.1', 's0.look-0.4', ['לאן הוא פונה?'], { y: 570, s: 58, c: C.ink }); F.say('s0.same+1.2', 's0.look-0.4', ['ה-GPS לא יודע'], { y: 658, s: 82, c: C.coral });
        F.say('s0.look-0.1', 999, ['על מה לוויין מסתכל,', 'ואיך זה מגלה לו', 'לאן הוא פונה'], { y: 390, s: 76, cs: [null, null, C.sun] });
      } },
      { a: 's1-0.4', fi: 0.9, draw: function () { F.space(); F.text('איך יודעים לאן פונים: חמישה חלקים', 960, 170, { s: 64, w: 700, a: 'center', al: F.io('s1-0.2', null, 0.6) }); F.windows(lamps('s1'), { wait: F.io('s1', null, 0.8), names: NAMES5 }, five); } },
      /* ---- 1. one direction is not enough ---- */
      { a: 'a1-0.4', fi: 0.9, draw: function () { room(F.go('a1.window-1.5', 'a1.window+1.1')); F.shade('r', 0.4); F.say('a1+1.2', 'a1.window-0.3', ['לאן אני פונה?'], { y: 460, s: 92 }); F.say('a1.window+0.9', 999, ['החלון:', 'מקום שאני מכיר'], { y: 430, s: 80, cs: [C.sun] }); } },
      { a: 'a1.sun-0.6', fi: 0.9, open: [640, 545, 200], draw: function () {
        var p = F.io('a1.sun', null, 1.2), q = F.io('a1.find-0.2', null, 0.7); F.space(); F.sat({ stars: 0.8, sat: { wing: 0, glow: q > 0 ? { suns: '#ffd36b' } : {} }, q: S.turn(SUN, 60 + 3 * Math.sin(F.t * 0.4)), sunDisc: SUN, sunR: 15, cam: { yaw: 118, pitch: 14, dist: 9.4, fov: 34, at: [0, 0, 0.1], shift: [-0.2, 0.1] }, sun: SUN, shine: 0.5, amb: 0.22, over: function (c, cam) { S.path(c, cam, [S.scale(SUN, 0.9), S.scale(SUN, 0.9 + 2.0 * p)], 'rgba(255,211,107,.75)', 2.4, [7, 7]); if (q > 0) S.arrow(c, cam, S.scale(SUN, 0.9), S.scale(SUN, 0.9 + 2.0 * F.eo(q)), C.sun, 4.2); }, marks: { sens: S.scale(SUN, 0.75), far: S.scale(SUN, 2.95) } });
        F.say('a1.sun+0.2', 'a1.find-0.3', ['המחשב יודע לחשב', 'איפה השמש'], { y: 400, s: 76, cs: [null, C.sun] }); F.say('a1.find', 'a2-0.3', ['החיישן מוצא', 'באיזה צד היא'], { y: 400, s: 76, cs: [null, C.sun] }); if (F.spot.sens) F.tag('a1.find+0.7', 'a2-0.3', 'חיישן שמש', F.spot.sens, [F.spot.sens[0] + 230, F.spot.sens[1] + 90], { s: 48, c: C.sun, a: 'left' });
      } },
      { a: 'a2-0.4', fi: 0.9, draw: function () {
        var u = 360 * F.go('a2.line-0.3', 'a2.ring+0.8'), al = F.io('a2.line-0.2', null, 0.6), st = function (t) { var k = 360 * F.eio((t - F.at('a2.line-0.3')) / (F.at('a2.ring+0.8') - F.at('a2.line-0.3'))); return { a: ((k + 180 + 110) % 360) - 180, two: false }; };
        F.space(); F.sim('t3-one', { crop: [0, 6, 368, 312], box: [50, 165, 955, 810], st: st }); F.text('חיישן השמש', 1790, 330, { s: 56, w: 600, c: C.ink, al: al }); F.text('48°', 1790, 470, { s: 140, w: 800, c: C.sun, al: al }); F.text('המצלמה הסתובבה', 1790, 620, { s: 56, w: 600, c: C.ink, al: al }); F.text(Math.round(u) + '°', 1790, 760, { s: 140, w: 800, c: C.ice, al: al });
        F.say('a2.same+0.2', 'a2.blind-0.3', ['לא משתנה'], { y: 470, s: 50, px: 1500, c: C.ink }); F.say('a2.blind-0.2', 999, ['סיבוב שלם שלא מרגישים'], { y: 880, s: 56, c: C.coral });
      } },
      { a: 'a3-0.4', fi: 0.7, draw: function () {
        F.space(); F.sim('t3-one', { k: 'b', crop: [0, 6, 368, 312], box: [50, 165, 955, 810], st: [['a3-0.4', { a: 110, two: false }], ['a3.second-0.2', { a: 110, two: true }], ['a3.second+0.9', { a: 110 }], ['a3.both+0.4', { a: 0 }]] });
        var y = [400, 540], al = F.io('a3.second', null, 0.6), ok = F.io('a3.both+0.4', null, 0.5); F.text('חיישן השמש', 1790, y[0], { s: 62, w: 700, c: C.sun, al: al }); mark(1370, y[0] - 20, 1, al); F.text('חיישן הארץ', 1790, y[1], { s: 62, w: 700, c: C.mint, al: al }); if (ok > 0) mark(1370, y[1] - 20, 1, ok); else mark(1370, y[1] - 20, 0, al); F.say('a3.both+0.6', 'a3.differ-0.3', ['רק מצב אחד מתאים'], { y: 720, s: 66 });
        F.rule('a3.differ-0.3', 999, ['צריך שני כיוונים ידועים,', 'שונים זה מזה.'], { cs: [null, C.sun] });
      } },
      { a: 'a4-0.5', fi: 1, draw: function () { F.photo('film/aquarius.jpg', { z: [1.24, 1.3], x: 1, y: 0.4, flat: true, dim: 0.14, b: 'a4.hole' }); F.shade('r', 0.88); F.say('a4+0.6', 999, ['אפולו 13', 'בדרך הביתה'], { y: 430, s: 92, cs: [C.sun] }); } },
      { a: 'a4.hole-0.5', fi: 0.9, draw: function () { F.photo('film/apollo13-sm.jpg', { z: [1.02, 1.12], flat: true, b: 'a4.bits' }); F.shade('r', 0.4); F.say('a4.hole', 999, ['חללית פגועה,', 'מחשב כבוי'], { y: 430, s: 88 }); } },
      { a: 'a4.bits-0.5', fi: 0.9, draw: function () { F.photo('ch4/stars', { z: [1.05, 1.1], y: 0.2, dim: 0.42 }); debris(F.at('a4.bits-0.5')); F.shade('r', 0.5); F.say('a4.bits+0.6', 999, ['כוכב, או שבר?'], { y: 460, s: 92 }); } },
      { a: 'a4.earth-1.0', fi: 0.9, open: [1330, 500, 60], draw: function () {
        F.space(); earth(1330, 500, 290, 1 - F.io('a4.earth-0.2', null, 2.2)); X.save(); X.globalAlpha *= F.io('a4.sun-0.5', null, 0.7); if (F.after('a4.sun-0.5')) sunIn(590, 500, 290, 1 - F.io('a4.sun-0.1', null, 1.6)); X.restore(); F.text('1. כדור הארץ, בחלון', 1330, 880, { s: 54, w: 700, a: 'center', c: C.mint, al: F.io('a4.earth-0.2', null, 0.6) }); F.text('2. השמש, בטלסקופ', 590, 880, { s: 54, w: 700, a: 'center', c: C.sun, al: F.io('a4.sun-0.2', null, 0.6) });
      } },
      { a: 'a4.home-0.5', fi: 0.8, draw: function () { F.photo('film/splash.jpg', { z: [1.02, 1.08], x: 0.4, y: 0.8, flat: true }); F.shade('r', 0.4); F.say('a4.home', 999, ['שני כיוונים', 'הספיקו'], { y: 430, s: 92 }); } },
      /* ---- 2. three simple sensors ---- */
      { a: 'b1-0.4', fi: 0.9, draw: function () {
        F.space(); F.sim('t3-slit', { crop: [0, 30, 380, 262], box: [20, 165, 1153, 795], st: [['b1-0.4', { a: 0, h: 5 }], ['b1.move-0.4', { a: 0 }], ['b1.move+2.4', { a: 38 }], ['b1.angle-0.2', { a: 38 }], ['b1.end+0.8', { a: 24 }]] });
        F.tag('b1.cells-0.1', 'b1.move-0.3', 'תאים שרגישים לאור', [775, 872], [1010, 790], { c: C.ice, s: 48, a: 'left' }); F.say('b1.move', 'b1.angle-0.3', ['השמש זזה,', 'והקו זז'], { y: 420, s: 80, cs: [null, C.sun] }); F.term('b1.angle-0.1', 999, 'חיישן שמש', ['המקום של הקו', 'מגלה את הזווית.'], { y: 420, s: 100 });
      } },
      { a: 'b2-0.4', fi: 0.9, draw: function () {
        warm({ edge: F.io('b2.earth+0.9', null, 1.6), mid: F.io('b2.centre-0.4', null, 1) }); F.sat({ stars: 0, sat: { wing: 0 }, cam: { yaw: 104, pitch: 6, dist: 15.5, fov: 32, at: [0, 0, 0], shift: [-0.1667, -0.194] }, sun: [0.3, 0.5, -0.7], shine: 0.6, amb: 0.3 }); F.shade('r', 0.45);
        F.term('b2.earth-0.1', 'b2.mag-0.4', 'חיישן ארץ', ['מוצא את הקצה', 'לפי החום שלו.'], { y: 420, s: 100 }); F.tag('b2.centre+0.3', 'b2.mag-0.4', 'אל המרכז', [650, 720], [760, 800], { c: C.mint, s: 50, a: 'left' });
      } },
      { a: 'b2.mag-0.6', fi: 0.9, draw: function () {
        var u = F.t - F.at('b2.mag-0.6'), a = (150 + 9 * u) * D, p = [2.75 * Math.cos(a) * -0.97, 2.75 * Math.cos(a) * 0.24, 2.75 * Math.sin(a)]; F.space(); field({ p: p, map: F.io('b2.map-0.1', null, 0.7) }); F.shade('r', 0.45);
        F.term('b2.mag-0.1', 999, 'מגנטומטר', ['מצפן שמרגיש', 'את השדה המגנטי.'], { y: 400, s: 100 }); F.say('b2.map', 999, ['ירוק: השדה במפה'], { y: 780, s: 50, c: C.mint }); F.say('b2.map', 999, ['אדום: מה שנמדד'], { y: 850, s: 50, c: C.coral });
      } },
      { a: 'b2.rough-0.7', fi: 0.9, draw: function () {
        F.photo('ground/fields-60km', { z: [1, 1], flat: true, dim: 0.5 }); var x0 = 620, y0 = 545, k = 32, L = [['חיישן שמש', 1.2, C.sun, '1.2 ק"מ'], ['חיישן ארץ', 3.1, C.mint, '3.1 ק"מ'], ['מגנטומטר', 12, C.coral, '12 ק"מ']]; F.shade('r', 0.72);
        L.forEach(function (l, i) { var p = F.eo(F.io('b2.rough' + (i ? '+' + 0.9 * i : '-0.1'), null, 0.9)); X.save(); X.globalAlpha *= p; X.strokeStyle = l[2]; X.lineWidth = 6; X.beginPath(); X.arc(x0, y0, l[1] * k * (0.6 + 0.4 * p), 0, 7); X.stroke(); X.restore(); F.text(l[0], 1790, 360 + i * 170, { s: 48, w: 600, c: C.ink, al: p }); F.text(l[3], 1790, 440 + i * 170, { s: 84, w: 800, c: l[2], al: p }); }); F.dot(x0, y0, 7, '#fff'); F.text('כמה כל חיישן טועה', 1790, 262, { s: 44, w: 600, c: C.w, al: F.io('b2.rough-0.2', null, 0.6) });
      } },
      /* ---- 3. the stars ---- */
      { a: 'c1-0.4', fi: 1, draw: function () {
        var b = base(84, -1.5, 640, 560, 40); F.fill('#02040b'); sky(b, { z: 1.45 }); shape(b, F.lin('c1.dist-0.2', 'c1.shape-0.7'), { ring: 26 }); F.shade('r', 0.55); F.shade('t', 0.3);
        F.say('c1.stars+0.2', 'c1.dist-0.4', ['מצלמת כוכבים', 'רואה קטע מהשמיים'], { y: 430, s: 72, cs: [C.ice] }); F.say('c1.dist', 999, ['המרחקים ביניהם', 'הם צורה'], { y: 430, s: 80, cs: [null, C.mint] });
      } },
      { a: 'c1.shape-0.6', fi: 0.9, draw: function () {
        var u = F.key([['c1.shape-0.6', { x: 300, y: 0.3, r: 40 }], ['c1.shape+0.5', { x: 300, y: 0.3, r: 40 }], ['c1.shape+1.4', { x: 700, y: 0.62, r: -25 }], ['c1.shape+2.1', { x: 950, y: 0.25, r: 60 }], ['c1.found-0.1', { x: MX + MW * (1 - 84 / 360), y: 0.508, r: 0 }]]), ok = F.io('c1.found', null, 0.5), k = MW / 360, b = base(84, -1.5, u.x, MY + MH * u.y, k); F.space(); atlas();
        X.save(); X.translate(u.x, MY + MH * u.y); X.rotate(u.r * D); X.translate(-u.x, -(MY + MH * u.y)); shape(b, 1, { w: 4, c: ok > 0.5 ? C.mint : C.sun }); X.restore(); if (ok > 0) { X.save(); X.globalAlpha *= ok; X.strokeStyle = C.mint; X.lineWidth = 6; X.beginPath(); X.arc(u.x, MY + MH * u.y, 62 + 30 * (1 - F.eo(ok)), 0, 7); X.stroke(); X.restore(); }
        F.window([1560, 480, 200], function () { F.fill('#02040b'); var w = base(84, -1.5, 1560, 480, 16); sky(w, { w: 200, z: 0.6 }); shape(w, 1, { w: 4 }); }); F.text('מה שהמצלמה רואה', 1560, 745, { s: 44, w: 600, a: 'center', c: C.ink }); F.text('מפת השמיים', MX + 20, MY + MH + 58, { s: 44, w: 600, a: 'left', c: C.ink }); F.text('נמצא!', 1560, 850, { s: 92, w: 800, a: 'center', c: C.mint, al: ok });
      } },
      { a: 'c2-0.4', fi: 0.9, draw: function () {
        F.photo('ground/farm-1km', { z: [1.06, 1.02], flat: true, dim: 0.12 }); var p = F.eo(F.io('c2.m24-0.6', null, 0.8)); X.save(); X.globalAlpha *= p; X.lineWidth = 7; X.strokeStyle = C.ice; X.beginPath(); X.arc(640, 560, 47 + 60 * (1 - p), 0, 7); X.stroke(); X.restore(); F.shade('r', 0.7); F.say('c2+0.4', 999, ['מצלמת כוכבים'], { y: 380, s: 62, c: C.ink }); F.say('c2.m24-0.1', 999, ['24 מטר'], { y: 510, s: 124, c: C.ice });
      } },
      { a: 'c2.fast-2.0', fi: 0.8, draw: function () {
        var w = F.go('c2.fast-0.4', 'c2.gone+0.2'), b = base(84, -1.5, 640, 560, 40); F.fill('#02040b'); sky(b, { z: 1.45, trail: 3.4 * w, lim: 5.8 - 3.6 * F.go('c2.fast+0.6', 'c2.gone+1.0') }); F.shade('r', 0.55); F.shade('t', 0.3);
        F.say('c2.fast-0.1', 'c2.gone+0.6', ['כל כוכב', 'נמרח לקו'], { y: 430, s: 88, cs: [null, C.coral] }); F.say('c2.gone+0.9', 'c2.end+0.4', ['אין מה לזהות'], { y: 460, s: 88, c: C.coral }); F.rule('c2.end+0.5', 999, ['הכוכבים הכי מדויקים,', 'כל עוד הלוויין מסתובב לאט.'], { cs: [C.ice], s: 84 });
      } },
      /* ---- 4. between one look and the next ---- */
      { a: 'd1-0.4', fi: 0.9, draw: function () {
        var u = F.io('d1.dazzle-0.5', null, 1.6), sx = -120 + 420 * F.eio(u), sy = 330, g, b = base(84, -1.5, 640, 560, 40); F.fill('#02040b'); sky(b, { z: 1.45 }); g = X.createRadialGradient(sx, sy, 0, sx, sy, 1500); g.addColorStop(0, 'rgba(255,252,240,1)'); g.addColorStop(0.1, 'rgba(255,240,200,.98)'); g.addColorStop(0.3, 'rgba(255,214,140,.72)'); g.addColorStop(0.7, 'rgba(255,190,110,.24)'); g.addColorStop(1, 'rgba(255,180,90,0)'); X.save(); X.globalAlpha *= F.eo(u); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); X.restore(); F.shade('r', 0.6);
        F.say('d1.dazzle', 'd1.gyro-2.6', ['השמש מסנוורת'], { y: 460, s: 88, c: C.sun }); F.say('d1.gyro-2.4', 999, ['מי שומר', 'על הכיוון?'], { y: 430, s: 92 });
      } },
      { a: 'd1.gyro-0.5', fi: 0.9, draw: function () {
        var a0 = F.at('d1.rate-0.6'), t = Math.max(0, F.t - a0), k = 1 - Math.exp(-t), turn = 11 * t * k, q = S.turn([0, 0, 1], turn), n = Math.floor(Math.max(0, F.t - F.at('d1.adds')) / 0.42 + 1e-6); F.space();
        F.sat({ stars: 0.7, sat: { wing: 20 }, q: q, cam: { yaw: 104, pitch: 40, dist: 11.5, fov: 32, at: [0, 0, 0], shift: [-0.29, 0.02] }, sun: [0.3, 0.5, -0.75], shine: 0.6, amb: 0.22, marks: { box: S.apply(q, [0.1, -0.2, 0]) } }); var s = F.spot.box; if (s) { F.poly([s, [850, 470]], 'rgba(255,255,255,.7)', 3); F.poly([s, [850, 650]], 'rgba(255,255,255,.7)', 3); F.dot(s[0], s[1], 9, '#fff'); }
        F.window([985, 560, 190], function () { X.fillStyle = '#0a1430'; X.fillRect(780, 350, 420, 420); gyro(q, [(985 - 960) / 1920, 20 / 1080], 15); }); F.term('d1.gyro-0.1', 'd1.adds-0.3', 'ג\'ירוסקופ', ['מרגיש כמה מהר', 'הלוויין מסתובב.'], { y: 420, s: 100 });
        F.say('d1.adds-0.1', 999, ['המחשב מחבר'], { y: 380, s: 62, c: C.ink }); F.text(n + '°', 1790, 560, { s: 170, w: 800, c: C.sun, al: F.io('d1.adds-0.1', null, 0.4) });
      } },
      { a: 'd2-0.4', fi: 0.9, draw: function () {
        var g = walk(17 * F.lin('d2+0.2', 'd2.drift-0.3'), {}), al = F.io('d2.add', null, 0.7); if (g[1][0] - g[0][0] > 60) F.poly([[g[0][0] + 30, g[0][1]], [g[1][0] - 24, g[1][1]]], '#fff', 4, { al: al, dash: [8, 8] });
        F.text('איפה אני חושב שאני', g[0][0] - 48, g[0][1] + 8, { s: 44, w: 700, a: 'right', c: C.mint, al: al }); F.text('איפה אני באמת', g[1][0] + 40, g[1][1] + 14, { s: 44, w: 700, a: 'left', c: C.sun, al: al }); F.say('d2+0.3', 'd2.drift-1.4', ['עיניים עצומות,'], { y: 430, s: 72 }); F.say('d2.steps', 'd2.drift-1.4', ['וסופרים צעדים'], { y: 518, s: 72 }); F.term('d2.drift-1.1', 999, 'סחיפה', ['טעויות קטנות', 'שמצטברות.'], { y: 420, s: 116 });
      } },
      { a: 'd2.half-3.6', fi: 0.8, draw: function () { var T = 19.9 * F.lin('d2.half-3.0', 'd2.half+0.4'), g = graph(T), al = F.io('d2.half+0.3', null, 0.5); F.dot(g.x(T), g.y(24 + 587 * T / 20), 14, C.coral, { glow: 18 }); F.say('d2.half-3.2', 999, ['20 דקות', 'בלי כוכבים'], { y: 400, s: 76 }); F.text('611 מטר', 1790, 660, { s: 124, w: 800, c: C.coral, al: al }); } },
      { a: 'd3-0.4', fi: 0.8, draw: function () { var g = walk(17, { wake: F.go('d3.open-0.1', 'd3.open+1.0') }), w = F.io('d3.open+0.5', null, 0.6); F.text('עכשיו אני יודע', g[1][0] + 60, g[1][1] + 14, { s: 48, w: 700, a: 'left', c: C.mint, al: w }); F.say('d3.open-0.2', 999, ['פוקחים עיניים'], { y: 460, s: 84 }); } },
      { a: 'd3.fix-1.0', fi: 0.7, draw: function () { var T = F.key([['d3.fix-1.0', { t: 19.9 }], ['d3.fix-0.2', { t: 19.9 }], ['d3.fix+0.2', { t: 20.2 }], ['d3.a-0.6', { t: 60, ease: 'lin' }]]).t, g = graph(T); F.text('מבט לכוכבים', g.x(20) + 40, g.y(720) - 34, { s: 40, w: 700, a: 'left', c: C.ice, al: F.io('d3.fix', null, 0.5) }); F.say('d3.fix-0.1', 999, ['כל מבט לכוכבים', 'מוריד את הטעות'], { y: 420, s: 70, cs: [C.ice] }); } },
      { a: 'd3.a-0.5', fi: 0.8, draw: function () {
        var p = F.eo(F.io('d3.a-0.3', null, 0.7)), q = F.eo(F.io('d3.b-0.3', null, 0.7)), j = F.eio(F.io('d3.fusion-0.4', null, 1.1)), xa = F.lerp(1330, 1150, j), xb = F.lerp(590, 770, j); F.space();
        X.save(); X.globalAlpha *= p; F.window([xa, 470, 210], function () { F.fill('#02040b'); var b = base(84, -1.5, xa, 470, 17); sky(b, { w: 230, z: 0.62 }); shape(b, 1, { w: 4 }); }); X.restore(); X.save(); X.globalAlpha *= q; F.window([xb, 470, 210], function () { X.fillStyle = '#0a1430'; X.fillRect(xb - 210, 260, 420, 420); gyro(S.mul(S.turn([0, 0, 1], F.t * 26), S.turn([0, 1, 0], 24 * Math.sin(F.t * 0.9))), [(xb - 960) / 1920, -70 / 1080], 13.5); }); X.restore();
        var z = 1 - j; F.text('הכוכבים', 1330, 770, { s: 60, w: 700, a: 'center', c: C.ice, al: p * z }); F.text('מדויקים, אבל לא תמיד', 1330, 840, { s: 46, w: 500, a: 'center', al: p * z }); F.text('הג\'ירוסקופ', 590, 770, { s: 60, w: 700, a: 'center', c: C.sun, al: q * z }); F.text('תמיד עובד, אבל נסחף', 590, 840, { s: 46, w: 500, a: 'center', al: q * z }); F.text('מיזוג חיישנים', 960, 820, { s: 108, w: 800, a: 'center', c: C.mint, al: j });
        F.rule('d3.end+0.5', 999, ['כל חיישן מכסה', 'על החולשה של השני.'], { cs: [null, C.sun] });
      } },
      /* ---- 5. which one works when ---- */
      { a: 'e1-0.4', fi: 0.9, draw: function () {
        /* w: degrees a second. The turn is the sum of it, so the film may start drawing anywhere */
        var K = [['e1-0.4', { w: 0 }], ['e1.leaves', { w: 0 }], ['e1.leaves+1.2', { w: 78 }], ['e1.still', { w: 60 }], ['e1.wings-1.4', { w: 0 }], ['e1.end+2', { w: 0 }]], w = F.key(K).w, A = 0, t; for (t = F.at('e1.leaves'); t < F.t; t += 1 / 30) A += F.key(K, t).w / 30;
        var gone = F.go('e1.leaves-0.1', 'e1.leaves+5'), face = F.go('e1.wings-1.6', 'e1.wings+0.7'), over = 1 - F.go('e1.leaves+0.4', 'e1.wings+0.5'), q = S.mul(S.turn(S.unit([0.35, 0.2, 1]), A * (1 - face) + 360 * Math.round(A / 360) * face), S.turn([1, 0, 0], 180 * over)), b = base(150 - A * 0.2, 6, 640, 540, 40);
        F.fill('#02040b'); sky(b, { trail: 3.0 * w / 78, lim: 5.2 - 2.2 * w / 78, w: 1500 }); away({ q: q, gone: gone, wings: F.go('e1.lines+0.2', 'e1.still+0.4'), over: function (c, cam) { var s = F.io('e1.wings-0.1', null, 0.7); if (s > 0) { c.save(); c.globalAlpha *= s; for (var i = -1; i <= 1; i++) S.arrow(c, cam, S.add(S.scale(SUN, 3.1), [0.5 * i, 0.5 * i, 0]), S.add(S.scale(SUN, 1.7), [0.5 * i, 0.5 * i, 0]), C.sun, 2.6); c.restore(); } } }); F.shade('r', 0.72);
        [['מצלמת כוכבים', 'e1.lines-0.2', 0], ['מגנטומטר', 'e1.still-0.2', 1], ['חיישן שמש', 'e1.still+0.4', 1]].forEach(function (r, i) { var p = F.io(r[1], null, 0.5), y = 400 + i * 135, ok = i ? 0 : F.io('e1.calm-0.1', null, 0.5); F.text(r[0], 1790, y, { s: 60, w: 700, al: p }); if (r[2]) mark(1270, y - 20, 1, p); else if (ok > 0) mark(1270, y - 20, 1, ok); else mark(1270, y - 20, 0, p); });
        F.say('e1.leaves+0.4', 'e1.still-0.4', ['מסתחרר'], { y: 830, s: 60, c: C.coral }); F.say('e1.wings+0.2', 'e1.calm-0.4', ['יציב, והשמש על הכנפיים'], { y: 830, s: 54, c: C.sun }); F.say('e1.calm', 999, ['עכשיו אפשר לדייק'], { y: 830, s: 60, c: C.ice });
      } },
      /* ---- the five together, and over to the learner ---- */
      { a: 'r1-0.4', fi: 0.9, draw: function () { var t = F.t, lit = 0; ['one', 'two', 'three', 'four', 'five'].forEach(function (n, i) { if (t > F.at('r1.' + n + '-0.2')) lit = i; }); F.space(); F.windows(lamps('r1'), { wait: F.io('r1-0.3', null, 0.6), lit: lit, names: [['שני כיוונים', 'ידועים'], ['פשוטים: עובדים', 'גם בסחרור'], ['כוכבים:', 'הכי מדויקים'], ['ג\'ירוסקופ', 'ממלא רווחים'], ['כמה סוגים', 'של חיישנים']] }, five); } },
      { a: 'r2-0.4', fi: 0.9, open: [1660, 460, 134], draw: function () {
        var st = function (t) { var k = 300 * F.eio((t - F.at('r2.sim+0.2')) / 5.5); return { a: ((k + 180 + 110) % 360) - 180, two: false }; }; F.space(); F.sim('t3-one', { k: 'c', crop: [0, 6, 368, 312], box: [50, 165, 955, 810], st: st }); F.say('r2.turn-0.1', 'r2.guess-0.4', ['תורכם'], { y: 460, s: 150, c: C.sun }); F.say('r2.guess-0.2', 999, ['מה חיישן השמש', 'יראה?'], { y: 420, s: 92, cs: [null, C.sun] });
      } }
    ];
  }
});

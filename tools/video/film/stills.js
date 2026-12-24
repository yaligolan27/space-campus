// Looks at a film before it is drawn: node stills.js <film> <out folder> [every seconds | time time ...] [--sheet columns] [--from s] [--to s]
// Draws the frames at these moments (a number with an s after it, as in 4s, means: one every 4 seconds) and puts them on one contact sheet.
// A moment is seconds or the name of a row or cue: 12.5  o3  e1.heat+0.4
// With 1s it also names the quiet stretches: seconds in which almost nothing stands above the captions. A film should have none longer than two:
//   node stills.js <film> <out folder> 1s --sheet 20 --width 96 --scale 0.2
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const { videoArgs, openRenderer, LAUNCH } = require('../video_cfg');
(async () => {
  const [name, out, ...rest] = process.argv.slice(2), opt = {}, when = []; for (let i = 0; i < rest.length; i++) if (rest[i].startsWith('--')) opt[rest[i].slice(2)] = +rest[++i]; else when.push(rest[i]);
  const { v } = videoArgs(['--video', name]), tl = JSON.parse(fs.readFileSync(v.timelineFile('en'), 'utf8')), browser = await chromium.launch(LAUNCH), page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (m) => { if (!/GPU stall|GL Driver/.test(m.text())) console.log('console:', m.text()); }); page.on('pageerror', (e) => console.log('pageerror:', e.message)); await openRenderer(page, v, tl, opt.scale || 0.75);
  let T = []; for (const w of when) if (/^[\d.]+s$/.test(w)) for (let t = opt.from || 0; t < (opt.to || tl.duration); t += parseFloat(w)) T.push(t); else T.push(/^[\d.]+$/.test(w) ? +w : await page.evaluate((s) => F.at(s), w));
  fs.mkdirSync(out, { recursive: true }); fs.readdirSync(out).filter((f) => /^s\d+\.jpg$/.test(f)).forEach((f) => fs.unlinkSync(path.join(out, f))); const t0 = Date.now(), files = [];
  for (const t of T) { const i = Math.round(t * 30), url = await page.evaluate((i) => window.VIDEO.frame(i, 'image/jpeg', 0.9), i), f = path.join(out, 's' + String(i).padStart(6, '0') + '.jpg'); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); files.push([f, t]); }
  await browser.close(); console.log(files.length + ' frames, ' + ((Date.now() - t0) / files.length).toFixed(0) + ' ms each');
  const cols = opt.sheet || 4, w = opt.width || 480, h = Math.round(w * 9 / 16), rows = Math.ceil(files.length / cols), { execFileSync } = require('child_process');
  execFileSync('python3', ['-c', `
import sys; from PIL import Image, ImageDraw, ImageChops
W,H,C=${w},${h},${cols}; F=sys.argv[2:]; S=Image.new('RGB',(W*C,H*${rows}))
for i,f in enumerate(F):
    p,t=f.rsplit('@',1); m=Image.open(p); m.draft('RGB',(W,H)); m=m.resize((W,H)); ImageDraw.Draw(m).text((6,4),t,fill=(255,220,60)); S.paste(m,(i%C*W,i//C*H))
S.save(sys.argv[1],quality=88)
if ${when.includes('1s') ? 1 : 0}:
    def lines(p):
        m=Image.open(p).convert('L').resize((192,108)).crop((0,0,192,90)); d=ImageChops.difference(m.crop((0,0,191,90)),m.crop((1,0,192,90))); return sum(d.histogram()[15:])
    q=[]
    for f in F:
        p,t=f.rsplit('@',1)
        if lines(p)<60:
            if q and float(t)-q[-1][1]<1.5: q[-1][1]=float(t)
            else: q.append([float(t)]*2)
    print('quiet stretches:',', '.join('%g to %g s'%(a,b+1) for a,b in q if b>a) or 'none')`, path.join(out, 'sheet.jpg'), ...files.map((f) => f[0] + '@' + f[1].toFixed(1))], { stdio: 'inherit' });
})();

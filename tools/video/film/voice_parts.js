// The recording work of tools/video/voice-queue.json in parts of about 110 words, one part for each machine (.github/workflows/record-voice.yml).
// A job with "rows": [...] records only these rows of the film.
const fs = require('fs'), path = require('path'), out = [];
for (const j of JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'voice-queue.json'), 'utf8')).jobs) {
  let film; global.window = {}; global.FILM = (d) => { film = d; }; require(path.join(__dirname, 'films', j.film + '.js'));
  const rows = film.rows.filter((r) => !j.rows || j.rows.includes(r[0])).map((r) => [r[0], r[j.lang === 'he' ? 2 : 1].replace(/\|\w+\|/g, '').trim().split(/\s+/).length]), all = rows.reduce((n, r) => n + r[1], 0), size = all / Math.ceil(all / 110);
  let sum = 0, parts = []; for (const [id, w] of rows) { const k = Math.min(Math.floor((sum + w / 2) / size), Math.ceil(all / size) - 1); (parts[k] = parts[k] || []).push(id); sum += w; }
  parts.filter(Boolean).forEach((p, n) => out.push({ film: j.film, lang: j.lang, voice: j.voice, n, rows: p.join(',') }));
}
console.log(JSON.stringify(out));

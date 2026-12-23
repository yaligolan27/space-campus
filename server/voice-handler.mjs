/* POST /api/riki-voice : says one new sentence aloud in the voice of Riki or Gabai, and answers with an mp3.

   The sentences the characters know by heart are recorded files. This is only for what cannot be recorded in advance: a
   live answer. Body: { who: 'riki' | 'gabai', text: 'English, up to 400 characters', face: 'joy' } (face is optional; the
   mood changes speed and pitch a little, by the same table the recordings were made with, so both sound the same).

   The voice is Microsoft's, through the official Azure Speech service. Settings (environment variables in the Vercel
   project, never in the repo):
     AZURE_SPEECH_KEY      a key of a Speech resource. The free tier (F0) gives 0.5 million characters a month and
                           20 sentences a minute, and stops at the limit instead of charging.
     AZURE_SPEECH_REGION   its region, for example westeurope.
     nothing set           503 not_configured. The page then shows the words without a voice.

   Who may ask: a registered, active account (the same check as the learning materials, server/supabase-auth.mjs).
   Limits per account keep one person from using up the month for everybody. They are counted in memory, so each server
   instance counts by itself: a brake, not an exact quota. The text is never logged. */
import { createHash } from 'node:crypto';
import { checkAccount } from './supabase-auth.mjs';

export const MAX_TEXT = 400;
export const PER_MINUTE = 10;
export const PER_DAY = 200;
const KEEP = 60;                       // the last sentences, so asking for the same one again is free
const MAX_BODY = 4000;

/* voice, and its own speed (%) and pitch (Hz); then what a mood adds */
const WHO = { riki: ['en-US-AnaNeural', 0, 0], gabai: ['en-US-GuyNeural', 4, 16] };
const MOOD = {
  joy: [8, 14], star: [8, 16], wow: [4, 16], laugh: [8, 12], scared: [14, 20], angry: [8, 8], annoyed: [2, 2], sad: [-12, -10],
  cry: [-6, 8], shy: [-8, 4], sleepy: [-22, -16], dizzy: [-14, 0], think: [-8, 0], flat: [-4, -12], calm: [-6, -4], proud: [-2, 4],
  smug: [-2, 0], curious: [0, 10], confused: [-4, 8], happy: [2, 6],
};
const REGION = /^[a-z][a-z0-9]{2,30}$/;

const used = new Map();                // account -> { minute, m, day, d }
const said = new Map();                // hash of voice + words -> mp3

const signed = n => (n < 0 ? '' : '+') + n;
const xml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

export function ssml(who, text, face) {
  const [voice, rate, pitch] = WHO[who], [r, p] = (Object.hasOwn(MOOD, face) && MOOD[face]) || [0, 0];
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><voice name="${voice}">`
    + `<prosody rate="${signed(rate + r)}%" pitch="${signed(pitch + p)}Hz">${xml(text)}</prosody></voice></speak>`;
}

function json(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store', ...extra },
  });
}
const mp3 = bytes => new Response(bytes, { status: 200, headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=86400' } });

/* Seconds to wait, or 0 when this account may go on. */
function brake(sub, now) {
  const minute = Math.floor(now / 60000), day = Math.floor(now / 86400000);
  let u = used.get(sub);
  if (!u) {
    if (used.size > 5000) for (const [k, v] of used) if (v.day !== day) used.delete(k);
    used.set(sub, u = { minute, m: 0, day, d: 0 });
  }
  if (u.minute !== minute) { u.minute = minute; u.m = 0; }
  if (u.day !== day) { u.day = day; u.d = 0; }
  if (u.d >= PER_DAY) return Math.ceil(((day + 1) * 86400000 - now) / 1000);
  if (u.m >= PER_MINUTE) return Math.ceil(((minute + 1) * 60000 - now) / 1000);
  u.m++; u.d++;
  return 0;
}

export async function handle(request, env = {}, now = Date.now()) {
  if (request.method !== 'POST') return json(405, { error: 'method' }, { Allow: 'POST' });

  const m = /^Bearer\s+(\S+)$/i.exec(String(request.headers.get('authorization') || '').trim());
  let who;
  try { who = await checkAccount(m ? m[1] : '', env); }
  catch { return json(502, { error: 'auth_backend_unreachable' }); }
  if (!who.ok) return json(['register', 'blocked'].includes(who.reason) ? 403 : 401, { error: who.reason });

  const key = String(env.AZURE_SPEECH_KEY || '').trim(), region = String(env.AZURE_SPEECH_REGION || '').trim().toLowerCase();
  if (!key || !REGION.test(region)) return json(503, { error: 'not_configured' });

  let b;
  try { const raw = await request.text(); b = raw.length <= MAX_BODY ? JSON.parse(raw) : null; } catch { b = null; }
  if (!b || typeof b !== 'object' || !Object.hasOwn(WHO, String(b.who)) || typeof b.text !== 'string') return json(400, { error: 'bad_request' });
  // eslint-disable-next-line no-control-regex
  const text = b.text.replace(/[\u0000-\u001f\u007f\ufffe\uffff]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!/[a-z0-9]/i.test(text) || !text.isWellFormed()) return json(400, { error: 'bad_text' });
  if (text.length > MAX_TEXT) return json(413, { error: 'too_long', max: MAX_TEXT });

  const body = ssml(String(b.who), text, String(b.face || '')), id = createHash('sha256').update(body).digest('base64url');
  const old = said.get(id);
  if (old) { said.delete(id); said.set(id, old); return mp3(old); }

  const wait = brake(who.sub, now);
  if (wait) return json(429, { error: 'slow_down' }, { 'Retry-After': String(wait) });

  let r;
  try {
    r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST', body, signal: AbortSignal.timeout(9000),
      headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'campus-voice' },
    });
  } catch { return json(502, { error: 'voice_unreachable' }); }
  if (!r.ok) {
    console.error('[riki-voice] the speech service answered', r.status);      // never the words, never the key
    if (r.status === 429) return json(429, { error: 'busy' }, { 'Retry-After': String(Math.min(60, parseInt(r.headers.get('retry-after'), 10) || 20)) });
    return json(502, { error: r.status === 401 || r.status === 403 ? 'voice_key_refused' : 'voice_failed' });
  }
  const bytes = new Uint8Array(await r.arrayBuffer());
  if (bytes.length < 200) return json(502, { error: 'voice_failed' });
  said.set(id, bytes);
  if (said.size > KEEP) said.delete(said.keys().next().value);
  return mp3(bytes);
}

/* For tests only. */
export function _reset() { used.clear(); said.clear(); }

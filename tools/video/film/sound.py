#!/usr/bin/env python3
"""The sound of a film: sound.py <film> <work folder of voice.py> [music level, 1 = usual]

The voice row by row at its place, music written here note by note for the parts of the film (films/<film>.js says which mood starts when:
music: [[moment, mood], ...]) and played by a free sampled orchestra (FluidR3), and a few quiet effects (fx: [[what, moment, ...], ...]).
The music steps back under the words. Writes <work>/narration.wav, 48 kHz stereo, -16 LUFS.
Needs numpy, mido, fluidsynth with /usr/share/sounds/sf2/FluidR3_GM.sf2, ffmpeg.
"""
import json, random, re, subprocess, sys, wave
from pathlib import Path
import mido
import numpy as np

HERE = Path(__file__).resolve().parent
NAME, WORK = sys.argv[1], Path(sys.argv[2]); LEVEL = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
js = "global.window={};global.FILM=(d)=>{process.stdout.write(JSON.stringify({music:d.music||[],fx:d.fx||[]}))};require(process.argv[1])"
DEF = json.loads(subprocess.run(["node", "-e", js, str(HERE / "films" / f"{NAME}.js")], capture_output=True, text=True, check=True).stdout)
REG = json.load(open(HERE.parent / "videos.json", encoding="utf-8"))[NAME]
T = json.load(open(HERE.parents[2] / REG["timeline"] / "timeline.en.json", encoding="utf-8")); ROW = {r["id"]: r for r in T["rows"]}
SR, D = 48000, T["duration"]; NN = int(SR * D)
SEED = sum(ord(c) * (i + 3) for i, c in enumerate(NAME)); RND = random.Random(SEED); RNG = np.random.default_rng(SEED)


def at(s):
    """the same moments as in film.js: seconds, 'row', 'row.cue', 'row.end', each with +1.2 or -0.4 after it"""
    if isinstance(s, (int, float)): return float(s)
    m = re.fullmatch(r"([a-zA-Z0-9]+)(?:\.([a-zA-Z0-9]+))?\s*([+-]\s*[\d.]+)?", s); r = ROW[m[1]]; k = float(m[3].replace(" ", "")) if m[3] else 0
    return r["t"] + k + (0 if not m[2] else r["d"] if m[2] == "end" else r["cues"][m[2]] - r["t"])


# ---- the music ----
EV = []                                              # (time, channel, note, velocity, length)
KEY = [0, 2, -3, 3, -1, 1, -2][SEED % 7]             # each film in a key of its own
CH = {"F": (5, [0, 4, 7]), "C": (0, [0, 4, 7]), "Dm": (2, [0, 3, 7]), "Bb": (10, [0, 4, 7]), "Gm": (7, [0, 3, 7]), "Am": (9, [0, 3, 7]), "A": (9, [0, 4, 7])}
PIANO, STR, PAD, HARP, PIZZ, CEL, CHOIR, CELLO, BASS, VIB, DR, HORN, TREM = 0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13
PROG = {PIANO: 0, STR: 49, PAD: 89, HARP: 46, PIZZ: 45, CEL: 8, CHOIR: 52, CELLO: 42, BASS: 43, VIB: 11, DR: 47, HORN: 60, TREM: 44}
VOL = {PIANO: 92, STR: 74, PAD: 62, HARP: 84, PIZZ: 80, CEL: 62, CHOIR: 58, CELLO: 78, BASS: 80, VIB: 64, DR: 96, HORN: 60, TREM: 56}
PAN = {PIANO: 64, STR: 58, PAD: 64, HARP: 88, PIZZ: 40, CEL: 92, CHOIR: 64, CELLO: 78, BASS: 60, VIB: 40, DR: 64, HORN: 46, TREM: 70}
MOTIF = [[2, 1, 0, -1], [0, 1, 2, 1], [2, 0, 1, 2], [0, 2, 1, 3], [1, 2, 0, 1]][SEED % 5]      # the tune of the film: steps of the chord


def note(t, ch, n, v, l, h=.012):
    if t < D - .05: EV.append((max(0, t + RND.uniform(-h, h)), ch, int(n) + (0 if ch == DR else KEY), max(1, min(127, int(v + RND.uniform(-4, 4)))), min(l, D - t)))
def tones(c, lo, k):
    r, iv = CH[c]; out, n = [], lo
    while len(out) < k:
        if (n - r) % 12 in iv: out.append(n)
        n += 1
    return out
def root(c, lo): r = CH[c][0]; return lo + (r - lo) % 12
def hold(t, l, c, chs, v=60, lo=55, k=4):
    for ch in chs:
        for n in tones(c, lo, k): note(t, ch, n, v, l + .35, .03)
def bass(t, l, c, v=62, lo=34): note(t, BASS, root(c, lo), v, l * .96)
def arp(t, l, c, ch, n, v=54, lo=60, k=5, pat=(0, 2, 1, 3, 2, 4, 3, 1), acc=8):
    P = tones(c, lo, k)
    for i in range(n): note(t + l * i / n, ch, P[pat[i % len(pat)] % k], v + (acc if i % 4 == 0 else 0), l / n * 1.6)
def tune(t, l, c, v=74, ch=PIANO, full=True, low=True):
    P = tones(c, 72, 6); q = [P[1 + s] if 1 + s >= 0 else P[0] - 5 for s in MOTIF]
    for b, i, d in ((0, 0, .24), (.25, 1, .24), (.5, 2, .24), (.75, 3, .34)) if full else ((0, 0, .5), (.5, 2, .55)):
        note(t + l * b, ch, q[i], v, l * d); low and note(t + l * b, ch, q[i] - 12, v - 20, l * d)


def bars(a, b, chords, f, L):
    """whole bars of about L seconds between two moments"""
    n = max(1, round((b - a) / L)); l = (b - a) / n
    for i in range(n): f(a + i * l, l, chords[i % len(chords)], i, n)


def dark(a, b):
    def f(t, l, c, i, n): hold(t, l, c, [PAD], 46, 50, 4); note(t, CELLO, root(c, 41), 50, l); i % 2 == 0 and note(t + l * .4, CEL, tones(c, 79, 3)[i % 3], 32, 2.6); i % 2 and note(t + l * .5, PIANO, tones(c, 65, 3)[1], 36, 2.4)
    bars(a, b, ["Dm", "Bb", "Gm", "A"], f, 4.2)
def tense(a, b):
    def f(t, l, c, i, n):
        up = i / max(1, n - 1); hold(t, l, c, [TREM], 44 + 18 * up, 55, 4); bass(t, l, c, 60 + 14 * up, 29); hold(t, l, c, [PAD], 40, 50, 3)
        for k in range(4): note(t + l * k / 4, DR, 38, (46 if k == 0 else 28) + 16 * up, .8)
    bars(a, b, ["Dm", "Bb", "Gm", "A"], f, 3.4)
def title(a, b):
    hold(a, b - a, "F", [STR, PAD, CHOIR], 74, 53, 5); bass(a, b - a, "F", 82, 29); note(a, DR, 41, 74, 2.5); tune(a, min(3.4, b - a), "F", 82)
def walk(a, b):
    def f(t, l, c, i, n): arp(t, l, c, PIZZ, 8, 50, 50, 5, (0, 2, 1, 2, 3, 2, 1, 2)); bass(t, l, c, 52); hold(t, l, c, [PAD], 38, 55, 3); i % 4 == 2 and tune(t, l, c, 46, VIB, False, False); i > 3 and hold(t, l, c, [STR], 34, 57, 3)
    bars(a, b, ["Dm", "Bb", "F", "C"], f, 3.0)
def drive(a, b):
    def f(t, l, c, i, n):
        up = i / max(1, n - 1); arp(t, l, c, PIZZ, 12, 56 + 8 * up, 48, 6, (0, 2, 1, 3, 2, 4)); bass(t, l, c, 60 + 10 * up, 29); hold(t, l, c, [STR], 42 + 16 * up, 55, 4); note(t, DR, 38, 44 + 14 * up, 1); note(t + l / 2, DR, 38, 30 + 12 * up, 1)
    bars(a, b, ["Dm", "F", "Bb", "C"], f, 3.0)
def count(a, b):
    def f(t, l, c, i, n): arp(t, l, c, VIB, 8, 44, 60, 5, (0, 2, 4, 2, 3, 1, 2, 4)); hold(t, l, c, [PAD], 42, 53, 3); bass(t, l, c, 46); i % 2 == 0 and note(t + l * .5, PIANO, tones(c, 72, 2)[1], 42, l * .5)
    bars(a, b, ["Bb", "F", "C", "Dm"], f, 3.2)
def float_(a, b):
    def f(t, l, c, i, n): hold(t, l, c, [PAD, CHOIR], 44, 57, 4); bass(t, l, c, 40); arp(t, l, c, CEL, 6, 36, 72, 5, (4, 2, 3, 1, 2, 0), 4); i % 2 == 1 and tune(t, l, c, 48, PIANO, False, False)
    bars(a, b, ["Bb", "F", "C", "Dm"], f, 4.0)
def wonder(a, b):
    def f(t, l, c, i, n): arp(t, l, c, HARP, 8, 46, 57, 6, (0, 2, 3, 4, 5, 4, 3, 2)); hold(t, l, c, [PAD, STR], 42 + min(12, 2 * i), 53, 4); bass(t, l, c, 54, 29); i % 2 == 0 and note(t, CELLO, root(c, 48), 50, l * .95)
    bars(a, b, ["F", "C", "Dm", "Bb"], f, 3.8)
def answer(a, b):
    def f(t, l, c, i, n): hold(t, l, c, [STR, HORN], 60, 53, 4); hold(t, l, c, [CHOIR], 44, 60, 3); arp(t, l, c, PIZZ, 8, 54, 48, 6, (0, 2, 1, 3, 2, 4)); bass(t, l, c, 74, 29); note(t, DR, 38, 56 if i % 2 == 0 else 40, 1.4); tune(t, l, c, 70)
    bars(a, b, ["F", "C", "Dm", "Bb"], f, 3.3)
def calm(a, b):
    def f(t, l, c, i, n): arp(t, l, c, PIANO, 8, 40, 57, 5); hold(t, l, c, [PAD, STR], 42, 53, 4); bass(t, l, c, 50); i % 2 == 1 and tune(t, l, c, 48, VIB, False, False)
    bars(a, b, ["Bb", "F", "Gm", "C"], f, 3.6)
def end(a, b):
    l = (b - a - 2.8) / 2
    if l > 1.4: hold(a, l, "Bb", [STR, PAD], 52, 53, 4); bass(a, l, "Bb", 58, 29); tune(a, l, "Bb", 56, PIANO, False); hold(a + l, l, "C", [STR, PAD], 54, 52, 4); bass(a + l, l, "C", 58, 29); tune(a + l, l, "C", 56, PIANO, False)
    s = b - 2.8 if l > 1.4 else a; hold(s, b - s, "F", [STR, PAD, CHOIR], 58, 53, 5); bass(s, b - s, "F", 68, 29); note(s, PIANO, 81, 60, 2.6); note(s, PIANO, 65, 54, 2.6); note(s + .3, CEL, 89, 34, 2)
def quiet(a, b): hold(a, b - a, "Dm", [PAD], 26, 57, 3)
MOOD = dict(dark=dark, tense=tense, title=title, walk=walk, drive=drive, count=count, float=float_, wonder=wonder, answer=answer, calm=calm, end=end, quiet=quiet)


def music():
    P = sorted((at(m[0]), m[1]) for m in DEF["music"]) or [(0, "dark")]
    for (a, mood), b in zip(P, [q[0] for q in P[1:]] + [D]):
        if b - a > .5: MOOD[mood](a, b)
    mf = mido.MidiFile(ticks_per_beat=1000); tr = mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage("set_tempo", tempo=1000000)); M = []
    for c, p in PROG.items():
        M.append((0, 0, mido.Message("program_change", channel=c, program=p)))
        for k, v in ((7, VOL[c]), (10, PAN[c]), (91, 70), (93, 8)): M.append((0, 0, mido.Message("control_change", channel=c, control=k, value=v)))
    for t, c, n, v, l in EV: M += [(t, 2, mido.Message("note_on", channel=c, note=n, velocity=v)), (t + l, 1, mido.Message("note_off", channel=c, note=n))]
    M.sort(key=lambda q: (q[0], q[1])); last = 0
    for t, _, msg in M: k = int(round(t * 1000)); msg.time = max(0, k - last); last = max(last, k); tr.append(msg)
    mf.save(WORK / "music.mid")
    subprocess.run(["fluidsynth", "-ni", "-g", ".55", "-r", str(SR), "-o", "synth.reverb.room-size=.82", "-o", "synth.reverb.level=.55", "-o", "synth.reverb.width=60", "-o", "synth.reverb.damp=.35", "-o", "synth.polyphony=512",
                    "-F", str(WORK / "music.wav"), "/usr/share/sounds/sf2/FluidR3_GM.sf2", str(WORK / "music.mid")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


# ---- the effects ----
FX = np.zeros((NN + SR * 4, 2), np.float32)
def filt(x, lo, hi): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4), len(x))
def noise(d): return RNG.normal(0, 1, int(SR * d))
def clock(d): return np.arange(int(SR * d)) / SR
def norm(x): return x / max(1e-9, np.abs(x).max())
def ends(d, i=.5, o=.6): t = clock(d); return np.clip(t / i, 0, 1) * np.clip((d - t) / o, 0, 1)
def put(x, t, g=1., pan=0.):
    k = int(t * SR)
    if k < 0: x = x[-k:]; k = 0
    x = x[:max(0, len(FX) - k)]
    for c, p in ((0, 1 - pan), (1, 1 + pan)): FX[k:k + len(x), c] += (x * g * np.sqrt(p / 2) * 1.41).astype(np.float32)
def whoosh(d=1.8, peak=.55, lo=150, hi=1800):
    n = int(SR * d); t = np.linspace(0, 1, n); e = np.where(t < peak, (t / peak) ** 2.2, ((1 - t) / (1 - peak)) ** 1.6); return norm((norm(filt(noise(d), lo, hi * .5)[:n]) + norm(filt(noise(d), lo * 3, hi)[:n]) * np.clip(t / peak, 0, 1) ** 2 * .6) * e)
def bell(f, d=3., k=1.6): t = clock(d); return norm(sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k * q) for r, a, q in ((1, 1, 1), (2., .35, 1.7), (3.01, .18, 2.6), (4.2, .08, 4)))) * np.minimum(1, t / .004)
def tick(): t = clock(.12); return norm(np.sin(2 * np.pi * 1500 * t) * np.exp(-t * 70) + .5 * np.sin(2 * np.pi * 2700 * t) * np.exp(-t * 110))
def thud(): t = clock(1.); return norm(np.sin(2 * np.pi * (52 * t + 8 * (1 - np.exp(-t * 30)) / 3)) * np.exp(-t * 9) + .35 * norm(filt(noise(1.), 80, 700)) * np.exp(-t * 16))


def effects():
    for e in DEF["fx"]:
        k, a = e[0], at(e[1]); b = at(e[2]) if len(e) > 2 and isinstance(e[2], str) else None; d = (b - a) if b else (e[2] if len(e) > 2 else 0); g = e[3] if len(e) > 3 else 1
        if k == "whoosh": put(whoosh(d or 1.8), a - (d or 1.8) * .5, .09 * g)
        elif k == "bell": put(bell(1047), a, .06 * g); put(bell(1568), a + .02, .03 * g)
        elif k == "tick": put(tick(), a, .05 * g)
        elif k == "thud": put(thud(), a, .13 * g)
        elif k == "rumble": put(norm(norm(filt(noise(d), 28, 170)) + .42 * norm(filt(noise(d), 150, 900))) * ends(d, 1.2, 1.4), a, .2 * g)      # a launch
        elif k == "hiss": put(norm(filt(noise(d), 900, 5200) + .5 * filt(noise(d), 200, 900)) * ends(d, .08, .25), a, .045 * g)                   # a small thruster
        elif k == "room": put(norm(filt(noise(d), 90, 420)) * ends(d), a, .02 * g)                                                               # the fans of the station
        elif k == "hum":                                                                                                                       # a wheel: hum from its first pitch to its last
            t = clock(d); f0, f1 = (e[4], e[5]) if len(e) > 5 else (60, 180); f = f0 + (f1 - f0) * np.clip(t / d, 0, 1); p = 2 * np.pi * np.cumsum(f) / SR; put(norm(np.sin(p) + .4 * np.sin(2 * p) + .2 * np.sin(3 * p)) * ends(d, .8, .5), a, .035 * g)
        elif k == "radio":                                                                                                                     # a tone that swells and fades, e[4] times a second
            t = clock(d); put(np.sin(2 * np.pi * 880 * t) * (.5 + .5 * np.sin(2 * np.pi * (e[4] if len(e) > 4 else .6) * t)) ** 2 * ends(d, .4, .5) + .12 * norm(filt(noise(d), 600, 4000)) * ends(d, .4, .5), a, .035 * g)
        elif k == "pass":                                                                                                                      # the beeps of a satellite that flies past: the tone falls as it goes by
            t = clock(d); x = 2 * t / d - 1; v = -x / np.sqrt(x * x + .11); p = 2 * np.pi * np.cumsum(1000 + 500 * v / np.abs(v).max()) / SR; q = t % .6; put(np.sin(p) * np.clip(q / .02, 0, 1) * np.clip((.3 - q) / .03, 0, 1) * ends(d, .2, .5), a, .05 * g)
        elif k == "wind": t = clock(d); put(norm(filt(noise(d), 140, 760)) * (.6 + .4 * np.sin(t * 1.18 + .7) * np.sin(t * 2.03)) * ends(d, 1.2, 1.4), a, .05 * g)      # wind over snow
        else: sys.exit(f"no effect {k}")
    h = int(SR * 2.4); ir = RNG.normal(0, 1, (h, 2)) * np.exp(-np.arange(h) / SR * 3.1)[:, None]; n = len(FX) + h; W = np.zeros_like(FX)
    for c in (0, 1): q = filt(ir[:, c], 150, 3800); q /= np.sqrt((q ** 2).sum()); W[:, c] = np.fft.irfft(np.fft.rfft(FX[:, c], n) * np.fft.rfft(q, n), n)[:len(FX)]
    return (FX + W * .3)[:NN]


# ---- the voice and the mix ----
def dec(p, ch=2): return np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-f", "f32le", "-ac", str(ch), "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch)
def save(p, a):
    with wave.open(str(p), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype("<i2").tobytes())
def fit(a): a = a[:NN]; return np.pad(a, ((0, NN - len(a)), (0, 0)))


V = np.zeros((NN, 2), np.float32); act = np.zeros(NN // 480 + 2)
for r in T["rows"]:
    x = dec(WORK / r["file"]); o = max(0, int((r["off"] - .06) * SR)); x = x[o:o + int((r["d"] + .5) * SR)].copy(); f = int(.02 * SR); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-f * 4:] *= np.linspace(1, 0, f * 4)[:, None]
    k = int((r["t"] - .06) * SR); x = x[:NN - k]; V[k:k + len(x)] += x; act[int(max(0, r["t"] - .12) * 100):int((r["t"] + r["d"] + .1) * 100)] = 1
save(WORK / "voice_raw.wav", V)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(WORK / "voice_raw.wav"), "-af", "highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1.2:g=2,acompressor=threshold=-21dB:ratio=2.6:attack=8:release=140:makeup=1,loudnorm=I=-16.5:TP=-2:LRA=9:linear=false",
                "-ar", str(SR), "-ac", "2", str(WORK / "voice.wav")], check=True)
V = fit(dec(WORK / "voice.wav")); music(); M = fit(dec(WORK / "music.wav")); E = effects()
g, q = np.zeros_like(act), 0.
for i, a in enumerate(np.convolve(act, np.ones(41), "same") > 0): q += (a - q) * (.10 if a > q else .022); g[i] = q
t = np.arange(NN) / 480; k = np.arange(len(g)); GM = np.interp(t, k, 10 ** ((2.0 - 12.5 * g) / 20)).astype(np.float32)[:, None] * LEVEL; GE = np.interp(t, k, 10 ** ((1.5 - 4 * g) / 20)).astype(np.float32)[:, None]
out = V + M * GM + E * GE; f = int(SR * .9); out[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5; save(WORK / "mix_raw.wav", out / 1.35)
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", subprocess.run(["ffmpeg", "-hide_banner", "-i", str(WORK / "mix_raw.wav"), "-af", "ebur128=framelog=quiet", "-f", "null", "-"], capture_output=True, text=True).stderr)[-1])
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(WORK / "mix_raw.wav"), "-af", f"volume={-16 - I:.2f}dB,alimiter=limit=0.84:attack=4:release=90:level=disabled", "-ar", str(SR), str(WORK / "narration.wav")], check=True)
def L(a): return round(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9), 1)
idx = np.interp(t, np.arange(len(act)), act) > .5; m = M * GM
print(f"{NAME}: voice {L(V[idx])} dB, music under it {L(m[idx])}, music alone {L(m[~idx])}, effects {L(E)}; {len(EV)} notes, {D:.1f} s")

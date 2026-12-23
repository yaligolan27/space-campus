#!/usr/bin/env python3
"""Course videos, Hebrew narration: does the voice say the vowels that the niqqud asks for? (After align_he.py.)

  vowels_he.py <video> <takes dir> [TAKE ...]        every pointed word of the script whose vowels sound different
  vowels_he.py --say <mp3> <start> <end> [...]       the sounds between two times, in phonetic letters

Speech-to-text cannot hear a wrong reading that is spelled the same (שלם: shalem, shillem). This check reads the sounds:
a free phoneme recogniser on this machine (onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX: model_quantized.onnx saved as
model.onnx, and vocab.json, in the folder $PHONEME_MODEL) gives the vowels of each word, and a vowel is accepted when either the
recogniser or the vowel's formants (F1/F2) agree with the niqqud. One dropped vowel is normal in fast speech and is not reported.
Output: take, time, word, vowels wanted (~ is a shva), vowels heard, the sounds, and F1/F2 of every vowel. Listen to those spots.
"""
import functools, json, os, re, subprocess, sys
import numpy as np
import onnxruntime as ort

P = os.environ.get("PHONEME_MODEL", ".") + "/"
VOCAB = {i: t for t, i in json.load(open(P + "vocab.json", encoding="utf-8")).items()}
FIRST = {**dict.fromkeys("aɐɑæʌä", "a"), **dict.fromkeys("eɛœø", "e"), **dict.fromkeys("iɪyᵻɨ", "i"), **dict.fromkeys("oɔɒ", "o"), **dict.fromkeys("uʊɯʉ", "u"), **dict.fromkeys("əɜɚ", "?")}
PAIRS = {"aɪ": "ai", "eɪ": "e", "oʊ": "o", "aʊ": "ao", "ɔɪ": "oi", "oɪ": "oi", "ai": "ai", "eʊ": "eo", "iə": "ia", "ɪɹ": "i", "ɛɹ": "e", "ɑːɹ": "a", "ɔːɹ": "o", "oːɹ": "o", "ʊɹ": "u", "ju": "u", "ʊə": "ua", "eə": "ea"}
VOWEL = {}
for tok in VOCAB.values():
    bare = re.sub("[ː0-9.:^\\[\\]ʲ\u0303]", "", tok)
    if bare and bare[0] in FIRST: VOWEL[tok] = PAIRS.get(tok, FIRST[bare[0]])
NIQQUD = {"\u05b0": "~", "\u05b1": "e", "\u05b2": "a", "\u05b3": "o", "\u05b4": "i", "\u05b5": "e", "\u05b6": "e", "\u05b7": "a", "\u05b8": "a", "\u05b9": "o", "\u05ba": "o", "\u05bb": "u", "\u05c7": "o"}
POINTED = re.compile("[\u05b1-\u05bb\u05c7]")


def wanted(word):
    out, L = [], re.findall("([א-ת])([֑-ׇ]*)", word)
    for i, (c, m) in enumerate(L):
        v = [NIQQUD[x] for x in m if x in NIQQUD]
        if c == "ו" and "\u05bc" in m and not v and (i == 0 or not any(x in NIQQUD and x != "\u05b0" for x in L[i - 1][1])): v = ["u"]
        out += v
    return "".join(out)


def load(f, a=None, b=None):
    cut = ([] if a is None else ["-ss", str(a), "-to", str(b)])
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", *cut, "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)


@functools.lru_cache(None)
def session():
    o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get("STT_THREADS", "2")); o.enable_mem_pattern = False
    o.add_session_config_entry("session.intra_op.allow_spinning", "0")
    return ort.InferenceSession(P + "model.onnx", o, providers=["CPUExecutionProvider"])


def sounds(x, words=None):
    """[(time, sound)]; with words, only the stretches (cut at pauses, about 4 s) that hold a pointed word."""
    cuts = [0.0]
    for a, b in zip(words or [], (words or [])[1:]):
        if b["start"] - a["end"] > 0.09 and b["start"] - cuts[-1] > 4: cuts.append((a["end"] + b["start"]) / 2)
    cuts.append(len(x) / 16000); out = []
    for a, b in zip(cuts, cuts[1:]):
        if words and not any(a <= w["start"] < b and POINTED.search(w["text"]) for w in words): continue
        s = x[int(a * 16000):int(b * 16000)]; s = (s - s.mean()) / (s.std() + 1e-7)
        S = session(); ids = S.run(None, {S.get_inputs()[0].name: s[None].astype(np.float32)})[0][0].argmax(-1); prev = -1
        for i, k in enumerate(ids):
            if k != prev and k > 3: out.append((a + i * (b - a) / len(ids), VOCAB[int(k)]))
            prev = k
    return out


def formants(x, t):
    y = x[int((t - .01) * 16000):int((t + .045) * 16000)]; y = y[:len(y) // 2 * 2].reshape(-1, 2).mean(1)
    if len(y) < 60: return []
    y = np.append(y[0], y[1:] - .95 * y[:-1]) * np.hamming(len(y)); r = np.correlate(y, y, "full")[len(y) - 1:len(y) + 10]
    R = np.array([[r[abs(p - q)] for q in range(10)] for p in range(10)]) + np.eye(10) * 1e-6 * r[0]
    z = np.roots(np.append(1, np.linalg.solve(R, -r[1:11])))
    return [round(q) for q in sorted(np.angle(c) * 4000 / np.pi for c in z if c.imag > .01 and -np.log(abs(c)) * 8000 / np.pi < 500) if q > 220][:2]


def can_be(cls, f):
    o = set(cls)
    if len(f) == 2:
        a, b = f
        if a > 430 and b < 1700: o.add("a")
        if 320 < a < 640 and b > 1550: o.add("e")
        if a < 430 and b > 1750: o.add("i")
        if a < 580 and b < 1300: o |= {"o", "u"}
    return frozenset(o)


def distance(want, heard, extra):                    # extra: what each heard vowel costs when the word does not need it
    @functools.lru_cache(None)
    def f(i, j):
        if i == len(want): return sum(extra[j:])
        r = .45 + f(i + 1, j)
        if j < len(heard): r = min(r, (0 if want[i] in heard[j] or "?" in heard[j] else 1) + f(i + 1, j + 1), extra[j] + f(i, j + 1))
        return r
    return f(0, 0)


def main():
    if sys.argv[1] == "--say":
        for a, b in zip(sys.argv[3::2], sys.argv[4::2]):
            out, last = "", 0
            for t, p in sounds(load(sys.argv[2], a, b)): out += (" " if t - last > 0.17 else "") + p; last = t
            print(f"{a}-{b}: {out}")
        return
    video, base = sys.argv[1], sys.argv[2] + "/he/"
    takes = sys.argv[3:] or sorted(f[:-4] for f in os.listdir(base) if re.fullmatch(r"[A-Z][0-9]?\.mp3", f)); n = 0
    for k in takes:
        words = json.load(open(base + k + ".json", encoding="utf-8"))["words"]; x = load(base + k + ".mp3"); ph = sounds(x, words)
        for w in words:
            if not POINTED.search(w["text"]): continue
            n += 1; want = wanted(w["text"]).replace("~", "")
            near = [(t, p) for t, p in ph if w["start"] - 0.06 <= t <= w["end"] + 0.02]; v = [(p, formants(x, t)) for t, p in near if p in VOWEL]
            parts = w["text"].split("-"); size = (w["end"] - w["start"]) / max(1, len(w["text"])); on = [i for i, q in enumerate(parts) if POINTED.search(q)]
            a = w["start"] + 0.02 + size * len("-".join(parts[:on[0]])); b = w["end"] - 0.03 - size * len("-".join(parts[on[-1] + 1:]))       # only the pointed part of תַּת-הלוויין
            extra = tuple(.1 if t < a or t > b else .6 for t, p in near if p in VOWEL)        # a neighbour's vowel at the edge
            if distance(want, tuple(can_be(VOWEL[p], f) for p, f in v), extra) < 0.95: continue
            print(f"{video} {k} {w['start']:6.2f}  {w['text']}  want {wanted(w['text'])}  heard {''.join(VOWEL[p] for p, _ in v)}  [{''.join(p for _, p in near)}]  " + " ".join(f"{p}:{'/'.join(map(str, f))}" for p, f in v))
    print(f"{video}: {n} pointed words checked")


if __name__ == "__main__":
    main()

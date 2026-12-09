#!/usr/bin/env python3
"""Checks recorded English takes with speech-to-text run on this machine (free): transcribes each take with faster-whisper
and prints, take by take, where the transcript differs from the script.

  stt_check.py <takes dir> --video <name> [--model small.en] [take ...]

Writes <takes>/en/<TAKE>.stt.json. Most differences are the transcript's own spelling (numbers in digits, "in" for
"and", names it does not know); read each one, and re-record a take only when the voice said something else.
Needs: pip install faster-whisper; ffmpeg. STT_THREADS sets the CPU threads (default 4).
"""
import difflib, importlib, json, os, re, subprocess, sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
args = [a for a in sys.argv[1:]]
VIDEO = args[args.index("--video") + 1]; del args[args.index("--video"):args.index("--video") + 2]
MODEL = "small.en"
if "--model" in args:
    MODEL = args[args.index("--model") + 1]; del args[args.index("--model"):args.index("--model") + 2]
base = Path(args[0]) / "en"
m = importlib.import_module(VIDEO + "_script")
takes = args[1:] or list(m.TAKES["en"])
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def say(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ('' if n % 10 == 0 else ' ' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' ' + say(n % 100))
    if n < 1000000: return say(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else ' ' + say(n % 1000))
    return say(n // 1000000) + ' million' + ('' if n % 1000000 == 0 else ' ' + say(n % 1000000))
def year(n):
    if 1100 <= n <= 2099 and n % 100 != 0 and not (2000 <= n <= 2009):
        return say(n // 100) + ' ' + ('oh ' + ONES[n % 100] if n % 100 < 10 else say(n % 100))
    return say(n)
def norm(text, stt=False):
    t = text.lower().replace('’', "'").replace('—', ' ').replace('–', ' ').replace('-', ' ').replace('%', ' percent')
    t = re.sub(r'(\d),(\d{3})', r'\1\2', t)
    def num(mo):
        s = mo.group(0)
        if '.' in s:
            a, b = s.split('.'); return say(int(a)) + ' point ' + ' '.join(ONES[int(c)] for c in b)
        n = int(s); return year(n) if stt and 1100 <= n <= 2099 else say(n)
    t = re.sub(r'\d+(?:\.\d+)?', num, t)
    t = re.sub(r"[^a-z0-9' ]", ' ', t)
    return [w.strip("'") for w in t.split() if w.strip("'")]


def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "quiet", "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


from faster_whisper import WhisperModel
model = WhisperModel(MODEL, device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("STT_THREADS", "4")))
bad = 0
for tk in takes:
    segs, _ = model.transcribe(load(base / f"{tk}.mp3"), language="en", word_timestamps=True, beam_size=5)
    words = [{"text": w.word.strip(), "type": "word", "start": round(w.start, 3), "end": round(w.end, 3)} for s in segs for w in s.words]
    (base / f"{tk}.stt.json").write_text(json.dumps({"words": words}, ensure_ascii=False), encoding="utf-8")
    a = norm(m.take_text(tk, "en"))
    b = norm(" ".join(w["text"] for w in words), stt=True)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op != "equal":
            bad += 1
            print(f"{VIDEO} {tk}: script {' '.join(a[max(0, i1 - 2):i2 + 2])!r}  heard {' '.join(b[max(0, j1 - 2):j2 + 2])!r}")
print(f"{VIDEO}: {bad} differences in {len(takes)} takes")

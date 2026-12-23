#!/usr/bin/env python3
"""Records the narration takes of a video with a Microsoft neural voice (Edge read-aloud, free) and saves, per take,
<takes>/<lang>/<TAKE>.mp3 and <TAKE>.words.json (the voice's own word boundaries: the timing of the input text, not a
check of what was said; the speech-to-text check writes <TAKE>.json).

  record_edge.py <lang> <takes dir> --video <name> [--voice en-US-AndrewNeural] [--rate -12%] [--only A,B] [--force]

A take that already has its .mp3 and .words.json is kept unless --force. The free service drops some requests
(close code 1006), so every take is tried up to 8 times, waiting longer each time.

Needs the edge-tts package. Behind a proxy: HTTPS_PROXY is used, and SSL_CERT_FILE must point to its CA bundle.
"""
import asyncio, importlib, json, os, sys
from pathlib import Path

import edge_tts

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
VIDEO = sys.argv[sys.argv.index("--video") + 1]
VOICE = sys.argv[sys.argv.index("--voice") + 1] if "--voice" in sys.argv else "en-US-AndrewNeural"
ONLY = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
m = importlib.import_module(VIDEO + "_script")
RATE = sys.argv[sys.argv.index("--rate") + 1] if "--rate" in sys.argv else getattr(m, "RATE", "+0%")      # the script may set the pace
lang, out = sys.argv[1], Path(sys.argv[2]) / sys.argv[1]
out.mkdir(parents=True, exist_ok=True)


async def take(name):
    text = m.take_text(name, lang)
    c = edge_tts.Communicate(text, VOICE, rate=RATE, proxy=os.environ.get("HTTPS_PROXY"), boundary="WordBoundary")
    audio, words = bytearray(), []
    async for ch in c.stream():
        if ch["type"] == "audio": audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            s, d = ch["offset"] / 1e7, ch["duration"] / 1e7
            parts = ch["text"].split()                  # the service sometimes joins two words ("To close"): split by length
            n, acc = sum(len(x) for x in parts), 0
            for x in parts:
                words.append({"text": x, "type": "word", "start": round(s + d * acc / n, 3), "end": round(s + d * (acc + len(x)) / n, 3)})
                acc += len(x)
    (out / f"{name}.mp3").write_bytes(bytes(audio))
    (out / f"{name}.words.json").write_text(json.dumps({"words": words}, ensure_ascii=False), encoding="utf-8")
    print(f"{VIDEO} {lang} {name}: {len(text)} chars, {len(words)} words, {words[-1]['end'] if words else 0:.1f} s")


FORCE = "--force" in sys.argv
failed = []
for name in m.TAKES[lang]:
    if ONLY and name not in ONLY: continue
    if not FORCE and (out / f"{name}.mp3").exists() and (out / f"{name}.words.json").exists(): continue
    for attempt in range(8):
        try:
            asyncio.run(take(name)); break
        except Exception as e:
            print(f"  retry {name}: {str(e)[:80]}"); import time; time.sleep(min(60, 5 * 2 ** attempt))
    else:
        failed.append(name)
if failed: sys.exit(f"{VIDEO}: takes {','.join(failed)} failed")

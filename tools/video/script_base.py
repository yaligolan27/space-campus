"""The part that the script modules of a chapter share (first used by hn03_*, 2026-12-23): rows are written with row(),
a cue is a "|" before the word where the picture changes, and finish() builds what the tools read from a script module.

  R = []                                                     # in the script module
  row(R, "a1", "A |tap and a |bucket.", "|ברז ו|דלי.")        # the same number of cues in both languages
  globals().update(finish(R, stt_en=[...]))

One take per letter (the rows a1, a2 ... are take A), in both languages. say: the Hebrew text sent to the voice when it
differs from the caption (numbers in words, niqqud); it is written shortly before the Hebrew recording.
"""


def _split(text):
    words = text.split()
    cues = [i for i, w in enumerate(words) if "|" in w]
    return text.replace("|", ""), cues


def row(rows, rid, en, he, hold=None, say=None):
    e, ce = _split(en)
    h, ch = _split(he)
    if say: say, ch = _split(say)
    if len(ce) != len(ch): raise SystemExit(f"row {rid}: {len(ce)} cues in English, {len(ch)} in Hebrew")
    r = dict(id=rid, en=e, he=h)
    if say: r["say"] = say
    if ce: r["cues"] = dict(en=ce, he=ch)
    if hold: r["hold"] = hold
    rows.append(r)


def pause(rows, rid, dur): rows.append(dict(id=rid, dur=dur))


def think(rows, rid, dur=7):
    """Quiet time after a question: the picture stays, a ring counts down (think3 in hn03_kit.js) and soft ticks are heard."""
    rows.append(dict(id=rid, dur=dur, think=True))


def finish(rows, stt_en=None, stt_he=None, screen=None, rate="+0%"):
    """screen='he': every word on screen is Hebrew, also while the voice is still English (rule of 2026-12-23, METHOD.md).
    rate: how much record_edge.py slows the free voice; "-12%" is about 165 words a minute while it speaks."""
    by = {r["id"]: r for r in rows}
    if len(by) != len(rows): raise SystemExit("a row id is used twice")
    takes = {}
    for r in rows:
        if "en" in r: takes.setdefault(r["id"][0].upper(), []).append(r["id"])

    def spoken(rid, lang):
        r = by[rid]
        return r["en"] if lang == "en" else r.get("say", r["he"])

    return dict(ROWS=rows, BY_ID=by, OLD={}, TAKES={"en": takes, "he": {k: list(v) for k, v in takes.items()}},
                STT_SAME={"en": stt_en or [], "he": stt_he or []}, MARKED=[], spoken=spoken, SCREEN=screen, RATE=rate,
                take_text=lambda take, lang: " ".join(spoken(x, lang) for x in takes[take]),
                VOICE={"en": "Microsoft neural voice en-US-AndrewNeural (Edge read-aloud)", "he": "TBD (recorded later)"})

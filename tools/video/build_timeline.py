#!/usr/bin/env python3
"""Opening video, step 1: measure the narration and build the timeline.

Inputs  (work dir, not committed): <work>/S1.mp3 .. S5.mp3 (one narration take per scene)
                                   <work>/S1.json .. S5.json (word timestamps from speech-to-text)
Outputs: courses/apollo/videos/opening/timeline.json  (row start/duration + Hebrew caption, read by the renderer)
         <work>/narration.wav                          (the whole narration track with the silent rows inserted)

Every row of the storyboard (opening.script.md) gets its measured start T and duration D. Rows without narration
(T0..T5, B1, B2, END) keep the durations written in the script. Usage: build_timeline.py <work dir>
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
WORK = Path(sys.argv[1] if len(sys.argv) > 1 else "/home/user/work/audio")
OUT = ROOT / "courses/apollo/videos/opening"

# (row id, exact narration, Hebrew caption). Silent rows have narration None and a fixed duration.
ROWS = [
    ("T0", None, "", 1.0),
    ("1", "Look up just after sunset.", "הרם את הראש קצת אחרי השקיעה."),
    ("2", "Sometimes a bright point glides across the sky.", "לפעמים נקודת אור בהירה חוצה את השמיים."),
    ("3", "It is a space station, as big as a football field.", "זו תחנת חלל, בגודל של מגרש כדורגל."),
    ("4", "It flies four hundred kilometers above the ground.", "היא טסה בגובה 400 קילומטר מעל הקרקע."),
    ("5", "No engine is holding it up.", "שום מנוע לא מחזיק אותה למעלה."),
    ("6", "So how does it stay up?", "אז איך היא נשארת שם?"),
    ("7", "What can it see from there?", "מה אפשר לראות משם?"),
    ("8", "And how does what it sees get back to us?", "ואיך מה שהיא רואה מגיע אלינו למטה?"),
    ("T1", None, "", 0.6),
    ("9", "This is Apollo: a course about satellites and space.", "זה אפולו: קורס על לוויינות וחלל."),
    ("T2", None, "", 1.0),
    ("10", "The station circles the whole planet every ninety minutes.", "התחנה מקיפה את כל כדור הארץ בכל 90 דקות."),
    ("11", "And it is not alone up there.", "והיא לא לבד שם למעלה."),
    ("12", "More than fifteen thousand working satellites circle the Earth right now.", "יותר מ-15,000 לוויינים פעילים מקיפים עכשיו את כדור הארץ."),
    ("13", "You have probably used several of them today.", "כנראה השתמשת היום בכמה מהם."),
    ("14", "The blue dot on your map comes from navigation satellites.", "הנקודה הכחולה במפה שלך מגיעה מלווייני ניווט."),
    ("15", "They fly about twenty thousand kilometers above you.", "הם חגים כ-20,000 קילומטר מעליך."),
    ("16", "Tomorrow's weather forecast depends on satellites that never stop watching the clouds.", "תחזית מזג האוויר של מחר נשענת על לוויינים שצופים בעננים בלי הפסקה."),
    ("17", "Since nineteen seventy-two, one satellite family has kept photographing all of Earth's land.", "מאז 1972 משפחה אחת של לוויינים מצלמת שוב ושוב את כל היבשה."),
    ("18", "And far from any cable, ships and planes stay connected through space.", "ורחוק מכל כבל, אוניות ומטוסים נשארים מחוברים דרך החלל."),
    ("19", "Behind every one of these satellites, people are at work.", "מאחורי כל לוויין כזה עובדים אנשים."),
    ("20", "Someone chose its orbit.", "מישהו בחר לו מסלול."),
    ("21", "Someone decides where its camera points.", "מישהו מחליט לאן המצלמה שלו תביט."),
    ("22", "Someone waits for its signal on the ground.", "מישהו מחכה לאות שלו על הקרקע."),
    ("23", "This course is about what those people know.", "הקורס הזה עוסק במה שהאנשים האלה יודעים."),
    ("T3", None, "", 1.0),
    ("24", "None of this is obvious.", "שום דבר מזה אינו מובן מאליו."),
    ("25", "In low orbit, everything moves at about twenty-eight thousand kilometers an hour.", "במסלול נמוך הכול נע במהירות של כ-28,000 קילומטר בשעה."),
    ("26", "Yet cameras take sharp pictures, and ground antennas keep track.", "ובכל זאת המצלמות מצלמות חד, והאנטנות בקרקע עוקבות."),
    ("27", "Try two questions before we start.", "לפני שמתחילים, נסה לענות על שתי שאלות."),
    ("28", "One. At the station's height, how strong is Earth's gravity?", "אחת. בגובה של התחנה, כמה חזקה הכבידה של כדור הארץ?"),
    ("29", "Zero, half, or almost like on the ground?", "אפס, חצי, או כמעט כמו על הקרקע?"),
    ("B1", None, "עצור וחשוב.", 4.0),
    ("30", "Two. It is night, and clouds cover the ground.", "שתיים. לילה, ועננים מכסים את הקרקע."),
    ("31", "Can a satellite still take a picture?", "האם לוויין עדיין יכול לצלם?"),
    ("B2", None, "עצור וחשוב.", 4.0),
    ("32", "Keep your answers. You will test them yourself.", "שמור את התשובות. אתה תבדוק אותן בעצמך."),
    ("T4", None, "", 1.0),
    ("33", "Here is the road ahead: thirteen chapters, four parts.", "זו הדרך שלפנינו: 13 פרקים בארבעה חלקים."),
    ("34", "Part one: the orbit.", "חלק א: המסלול."),
    ("35", "Why doesn't a satellite fall?", "למה לוויין לא נופל?"),
    ("36", "Where will it be in an hour, and when will it pass over you?", "איפה הוא יהיה בעוד שעה, ומתי הוא יעבור מעליך?"),
    ("37", "Which orbit fits which mission, and why do orbits drift?", "איזה מסלול מתאים לאיזו משימה, ולמה מסלול לא נשאר במקומו?"),
    ("38", "Part two: the satellite in its surroundings.", "חלק ב: הלוויין בסביבתו."),
    ("39", "How does it know the time, and where it is pointing?", "איך הוא יודע מה השעה ולאן הוא מסתכל?"),
    ("40", "And what is waiting for it up there?", "ומה מחכה לו שם למעלה?"),
    ("41", "Part three: what a satellite can sense.", "חלק ג: מה הלוויין מסוגל לחוש."),
    ("42", "How do you photograph a car from five hundred kilometers?", "איך מצלמים מכונית מגובה 500 קילומטר?"),
    ("43", "How do you see at night, through clouds?", "איך רואים בלילה ודרך עננים?"),
    ("44", "And how does a satellite tell you where you are?", "ואיך לוויין אומר לך איפה אתה?"),
    ("45", "Part four: back to the ground.", "חלק ד: בחזרה אל הקרקע."),
    ("46", "How does a picture become numbers?", "איך תמונה הופכת למספרים?"),
    ("47", "And what happens between a request and the image on a screen?", "ומה קורה בין הבקשה לצילום לבין התמונה על המסך?"),
    ("48", "Every chapter answers one question, and builds on the one before.", "כל פרק עונה על שאלה אחת, ונבנה על הפרק שלפניו."),
    ("T5", None, "", 1.0),
    ("49", "By the end, you will follow one image all the way.", "בסוף הקורס תדע לעקוב אחרי תמונה אחת לאורך כל הדרך."),
    ("50", "From the orbit, through the satellite and its sensors, down to the ground.", "מהמסלול, דרך הלוויין והחיישנים שלו, ועד הקרקע."),
    ("51", "And you will be able to explain every step.", "ותדע להסביר כל שלב בדרך."),
    ("52", "It all starts with one question: why doesn't a satellite fall?", "הכול מתחיל בשאלה אחת: למה לוויין לא נופל?"),
    ("53", "Let's begin.", "בוא נתחיל."),
    ("END", None, "", 2.5),
]
SCENE_OF = {}
for sc, ids in {"S1": range(1, 10), "S2": range(10, 24), "S3": range(24, 33), "S4": range(33, 49), "S5": range(49, 54)}.items():
    for i in ids: SCENE_OF[str(i)] = sc
SR = 48000


def norm(w): return re.sub(r"[^a-z0-9'-]", "", w.lower())


def silences(mp3):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mp3), "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"],
                       capture_output=True, text=True)
    st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r.stderr)]
    en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r.stderr)]
    return list(zip(st, en))


def duration(mp3):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)], capture_output=True, text=True)
    return float(r.stdout.strip())


def main():
    scenes = {}
    for sc in ["S1", "S2", "S3", "S4", "S5"]:
        words = [w for w in json.load(open(WORK / f"{sc}.json"))["words"] if w.get("type", "word") == "word"]
        wav = WORK / f"{sc}.wav"      # decode once: durations and cuts are then sample exact
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(WORK / f"{sc}.mp3"), "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(wav)], check=True)
        scenes[sc] = {"words": words, "sil": silences(wav), "dur": duration(wav), "rows": []}
    # assign words to rows and check the transcript against the script, word by word
    for rid, text, cap, *_ in ROWS:
        if text is None: continue
        sc = scenes[SCENE_OF[rid]]
        n = len(text.split())
        k = sum(len(r[1].split()) for r in sc["rows"])
        got = sc["words"][k:k + n]
        exp = [norm(w) for w in text.split()]
        if [norm(w["text"]) for w in got] != exp:
            sys.exit(f"row {rid}: transcript {[w['text'] for w in got]} does not match script {text!r}")
        sc["rows"].append((rid, text, got[0]["start"], got[-1]["end"]))
    for name, sc in scenes.items():
        if sum(len(r[1].split()) for r in sc["rows"]) != len(sc["words"]):
            sys.exit(f"{name}: transcript has extra words")

    def boundary(sc, e, s):
        # cut point between two rows: inside the pause, 0.2 s before the voice starts again
        best = None
        for a, b in sc["sil"]:
            if b >= e - 0.15 and a <= s + 0.15:
                if best is None or (b - a) > (best[1] - best[0]): best = (a, b)
        if best: return max(best[0], best[1] - 0.2)
        return (e + s) / 2

    # local row starts inside each scene's audio
    local = {}
    for name, sc in scenes.items():
        rows = sc["rows"]
        for i, (rid, text, s, e) in enumerate(rows):
            local[rid] = 0.0 if i == 0 else boundary(sc, rows[i - 1][3], s)
    # timeline: walk the rows; silent rows inside a scene split that scene's audio at the row boundary
    timeline, segments, t = [], [], 0.0
    cursor = {}          # scene -> local time already placed
    for idx, (rid, text, cap, *rest) in enumerate(ROWS):
        if text is None:
            d = rest[0]
            timeline.append({"id": rid, "t": round(t, 3), "d": d, "cap": cap})
            segments.append(("sil", d)); t += d
            continue
        scn = SCENE_OF[rid]; sc = scenes[scn]
        ids = [r[0] for r in sc["rows"]]; j = ids.index(rid)
        a = local[rid]
        b = local[ids[j + 1]] if j + 1 < len(ids) else sc["dur"]
        d = b - a
        timeline.append({"id": rid, "t": round(t, 3), "d": round(d, 3), "cap": cap, "say": text,
                         "voice": [round(sc["rows"][j][2] - a, 3), round(sc["rows"][j][3] - a, 3)]})
        segments.append((scn, a, b)); t += d
    total = t
    OUT.mkdir(parents=True, exist_ok=True)
    meta = {"fps": 30, "w": 1280, "h": 720, "duration": round(total, 3), "rows": timeline,
            "voice": "ElevenLabs eleven_v4, voice Magellan (CJlEMfhTiz6ruIfdcWB8)"}
    (OUT / "timeline.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    # narration track: decode scenes once, then cut and join with silences (sample exact)
    parts = []
    for i, seg in enumerate(segments):
        p = WORK / f"seg{i:03d}.wav"
        if seg[0] == "sil":
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{seg[1]:.6f}", "-c:a", "pcm_s16le", str(p)]
        else:
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(WORK / f"{seg[0]}.wav"), "-af", f"atrim=start={seg[1]:.6f}:end={seg[2]:.6f},asetpts=PTS-STARTPTS",
                   "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(p)]
        subprocess.run(cmd, check=True); parts.append(p)
    lst = WORK / "concat.txt"; lst.write_text("".join(f"file '{p}'\n" for p in parts))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c:a", "pcm_s16le", str(WORK / "narration_raw.wav")], check=True)
    # loudness to about -16 LUFS for the web, two-pass free single pass is fine for speech
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(WORK / "narration_raw.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2",
                    str(WORK / "narration.wav")], check=True)
    print(f"total {total:.2f} s, {len(timeline)} rows, narration -> {WORK/'narration.wav'} ({duration(WORK/'narration.wav'):.2f} s)")
    for r in timeline:
        print(f"{r['id']:>4} {r['t']:7.2f} {r['d']:5.2f}  {r.get('say','')[:60]}")


if __name__ == "__main__":
    main()

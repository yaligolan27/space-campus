"""The big practice exams of a course in the campus: one at the end of every part of it, and one for the whole course.

A course has them when courses/<course>/exams.json is there (what it holds: docs/adding-a-course.md, how the screens use it:
docs/practice-exams.md). tools/build_maslul.py calls write() for each course, and this writes beside its data:

  <out>/data/<course>-big/<exam>.json   {id, each, join, lists: {<chapter>: [question, ...]}, joint: [question, ...]}

and in the outline of the course what its page says before that file is read: "exam": {id, n questions, min minutes} in a part, and
once for the whole course. The exam of a part that still has a chapter in preparation is left out until the chapter is built.

How the questions are chosen. An exam asks `each` questions of every one of its chapters, and `join` questions that join two or
three chapters. Every try takes the next ones of each list, and the lists hold TRIES tries: so another try is another exam. The list of a
chapter begins with the questions of its exam pool that a learner of the campus has never met, not in the topics, their quizzes or
the practice exam of the chapter; those of the practice exam come last. One try goes over the topics of the chapter in turns, and never asks about one idea
twice while there is another. Only questions with answers to choose from: one that has to be computed interrupts a long exam,
and says little about understanding. And only questions that can be read outside their chapter: alone().

"locked_pool": true in exams.json: the exams of the chapters are also the exams of a course in person, which its staff opens
(docs/practice-exams.md). Then nothing of their pool is shown here that the campus does not show already: the questions come from the
quizzes of the topics, first those that a learner does not meet in them, and then from the practice exam of the chapter.

A question here: a question of the packs (type, q, options, ok, why, explain), with
  id   its own id (hn01-q-x-032, or spaceeng-j-a01)
  at   the steps that teach it, the main one first: [chapter, lesson, number of the step, name of the step]
  r    the review questions of the main step, which come back in the daily practice when this one was missed
"""
import json
import re
from pathlib import Path

TRIES = 4
MINUTE = 1.25                         # of a question here: they are longer than those of a chapter, and join more
STEP = re.compile(r"(\d\d)/(t\d+-s\d+)")
# "a question that joins topic 4 (...) and topic 6 (...)." in an explanation that was written for the exam of the chapter
JOINS = re.compile(r"(?:שאלה ש?מ(?:שלבת|חברת):?|זה הקשר בין)(?:[ ,]+(?:ו?את )?[ול]?נושא \d+(?: \([^()]*\))?)+[.:]\s*")
# what else only makes sense inside a chapter: a topic by its number, "in this chapter", "in the demonstration", "you saw", or "the same two
# cameras" of the question before; and the book of the course in person, which a learner of the campus does not have
INSIDE = re.compile(r"נושא(?:ים)? \d|(?<![א-ת])[בהל]פרק(?![א-ת])(?! (?:\d|זמן))|(?<![א-ת])(?:בהדגמה|שבהדמיה|כמו בהדמיה|הקווים בגרף|העיקר בנושא|[וכש]{0,2}(?:[בה]|מה|לה)ספר|מ?ספר הקורס)(?![א-ת])|ראיתם"
                    r'|"q": "אות[םן] ')


def deal(rows, each, most):
    """rows: (rank, topic, ideas, question), better ones first. Their order for the tries: at every try `each` of them, a lower
    rank first, an idea that was not asked in this try before one that was, and the topics in turns."""
    left, names, out, turn = list(rows), list(dict.fromkeys(r[1] for r in rows)), [], 0
    while left and len(out) < most:
        met = set()
        for _ in range(min(each, len(left))):
            x = min(left, key=lambda r: (r[0], bool(met & set(r[2])), (names.index(r[1]) - turn) % len(names)))
            left.remove(x)
            out.append(x[3])
            met |= set(x[2])
            turn = names.index(x[1]) + 1
    return out[:most]


def alone(it):
    """A question of a chapter's exam as it is asked outside the chapter, or None. There "topic 4" says nothing, since nobody knows of which
    chapter: the sentence that says which topics a question joins is left out, and a question that needs such words is not asked."""
    it = dict(it, explain=JOINS.sub("", it["explain"]).strip())
    return None if INSIDE.search(json.dumps(it, ensure_ascii=False)) else it


def question(qid, at, r, it):
    """it: what hub.item() makes of a question. The right answer stands among the options, and is not written a second time."""
    return {"id": qid, "at": at, "r": r, **{k: v for k, v in it.items() if k != "a"}}


def quiz_questions(pk, pid, Q):
    """The questions of the quizzes of the topics, for a course that keeps the pool of its exams: (its question in the chapter, its id,
    what is asked, how much of it a learner has met: 0 not at all, 1 only in a second try of the quiz, 2 in the first one)."""
    import build_lessons
    tries, out = build_lessons.quiz_tries(pk), []
    for q in (q for L in pk["lessons"] for form in (L.get("test") or {}).get("forms") or [] for q in form):
        key = q["id"][len(pid) + 1:]
        src = Q.get(key) or Q[key[:-1]]                      # q-t1-z1b is the second wording of q-t1-z1
        # a second wording that has no explanation of its own shows that of the first, which speaks of other numbers
        if q["type"] == "mcq" and (key in Q or src["variants"][0].get("explanation")):
            out.append((src, q["id"], {k: v for k, v in q.items() if k not in ("id", "sec", "kc")}, 2 - tries[q["id"]] if q["id"] in tries else 0))
    return out


def read_chapter(folder, pack, pid, hub, locked=False):
    """What an exam needs of a chapter: {rows: its questions for deal(), at: step -> where it stands, cards: step -> its review questions}."""
    data = json.loads((folder / "chapter.json").read_text(encoding="utf-8"))
    pk = json.loads(pack.read_text(encoding="utf-8"))
    name = {s["id"]: s["n"] for s in pk["sections"]}
    at = {s: [pid, L["id"], i + 1, name.get(s, L["n"])] for L in pk["lessons"] for i, s in enumerate(L.get("sections") or [])}
    cards = {}
    for c in pk.get("cards", []):
        if not c.get("need"):
            cards.setdefault(c["sec"], []).append(c["id"])
    met = {q["id"] for q in pk.get("test") or []} | {s["check"]["id"] for s in pk["sections"] if s.get("check")}
    met |= {q["id"] for L in pk["lessons"] for form in (L.get("test") or {}).get("forms") or [] for q in form}
    first = {t["id"]: t["children"][0]["anchor"] for t in data["map"]["children"] if t.get("children")}
    Q, rows = data["questions"], []
    found = quiz_questions(pk, pid, Q) if locked else []
    for qid in (data.get("exam") or {}).get("pool", []):
        q, known = Q.get(qid), f"{pid}-{qid}" in met
        if q and q.get("type") == "mcq" and (known or not locked):
            found.append((q, f"{pid}-{qid}", hub.item(q), 3 if known else 0))
    for q, qid, it, how in found:
        it = it and alone(it)
        step = q["anchor"] if q.get("anchor") in at else first.get(q.get("topic"))
        if it and step in at:
            rows.append({"topic": q["topic"], "ideas": q.get("atoms") or [], "met": how, "easy": q.get("level") == 1, "deep": q.get("layer") == 2,
                         "q": question(qid, [at[step]], cards.get(step, []), it)})
    rows.sort(key=lambda x: (x["easy"], x["deep"]))          # what only has to be remembered comes last, and what needs the deeper reading before it
    return {"rows": rows, "at": at, "cards": cards}


def check_joint(jid, q, exams, chapters, where, hub):
    """A question that joins chapters, from exams.json: what is wrong with it, or None."""
    refs = [STEP.fullmatch(r) for r in q.get("refs") or []]
    if q.get("in") not in exams:
        return "'in' is the id of an exam of this file"
    if not refs or not all(refs) or len({r[1] for r in refs}) < 2:
        return "'refs' names the steps that teach it, of two chapters at least: 01/t7-s4"
    lost = [r[0] for r in refs if r[1] not in chapters or r[2] not in chapters[r[1]]["at"]]
    if lost:
        return "there is no such step: " + ", ".join(lost)
    out = [r[0] for r in refs if r[1] not in where[q["in"]]]
    if out:
        return f"it is asked in the exam '{q['in']}', which does not have the chapter of " + ", ".join(out)
    o = q.get("options") or []
    if q.get("type", "mcq") != "mcq" or len(o) < 3 or sum(bool(x.get("correct")) for x in o) != 1:
        return "a question with three answers or more, and one of them right"
    if any(bool(x.get("correct")) == bool((x.get("why") or "").strip()) for x in o):
        return "every wrong answer says why it is wrong, and the right one leaves that to the explanation"
    if not 40 <= len(hub.plain(q.get("explanation"))) <= 280:
        return "the explanation is 40 to 280 letters"
    if not alone(hub.item(dict(q, type="mcq"))):
        return "it speaks of a topic by its number, or of 'this chapter', and nobody knows which one that is"
    return None


def write(out, base, pre, packs, outline):
    """out: the data folder of the new screens; base: courses/<course>; pre: the prefix of its chapters; packs: the folder of its packs; outline: the outline
    of the course, which gets what its page says about the exams. How many exams were written."""
    f = base / "exams.json"
    if not f.is_file():
        return 0
    import build_hub_apollo as hub                           # item(), plain(): the same words as in the packs
    cid, said = outline["id"], json.loads(f.read_text(encoding="utf-8"))

    def bad(what):
        raise SystemExit(f"courses/{cid}/exams.json: {what}")

    slug = {f"{e['n']:02d}": e["slug"] for e in json.loads((base / "course.json").read_text(encoding="utf-8"))["chapters"]}
    here = {c["id"][len(pre):]: c["id"] for c in outline["chapters"]}
    chapters = {n: read_chapter(base / "chapters" / slug[n], packs / f"{pid}.json", pid, hub, said.get("locked_pool") is True) for n, pid in here.items()}
    exams = {e["id"]: e for e in said.get("exams") or []}
    where, ready = {}, {}                                    # the chapters of each exam, by number; and is all of it here
    for i, p in enumerate(outline["parts"]):
        where[f"p{i + 1}"], ready[f"p{i + 1}"] = [x[len(pre):] for x in p["ids"]], not p.get("soon")
    where["all"], ready["all"] = list(here), all(ready.values())
    for x in exams:
        if x not in where:
            bad(f"there is no '{x}': an exam is p1, p2 ... in the order of the parts of course.json, or all")
    joint = {}
    for jid, q in (said.get("questions") or {}).items():
        if q.get("in") in where and not ready[q["in"]]:
            continue
        no = check_joint(jid, q, exams, chapters, where, hub)
        if no:
            bad(f"{jid}: {no}")
        refs = [STEP.fullmatch(r) for r in q["refs"]]
        joint.setdefault(q["in"], []).append(question(f"{cid}-{jid}", [chapters[m[1]]["at"][m[2]] for m in refs],
                                                      chapters[refs[0][1]]["cards"].get(refs[0][2], []), hub.item(dict(q, type="mcq"))))
    folder, n = out / f"{cid}-big", 0
    asked = {}                                               # question -> the try of the exam of its part that asks it
    for x in sorted(exams, key=lambda x: x == "all"):
        if not ready[x]:
            continue
        e, join, chs = exams[x], exams[x].get("join", 0), where[x]
        each, rest = divmod(e["count"] - join, len(chs))
        if rest or each < 1:
            bad(f"{x}: {e['count']} questions, {join} of them joining chapters, do not divide by {len(chs)} chapters")
        if join > len(joint.get(x, [])):
            bad(f"{x}: {join} questions that join chapters, and only {len(joint.get(x, []))} are written")
        lists = {}
        for c in chs:
            rows = chapters[c]["rows"]
            if len(rows) < each:
                bad(f"{x}: chapter {c} has only {len(rows)} questions, and {each} are asked")
            # the exam of the whole course begins with what no exam of a part asks, then what they ask in the latest tries
            rank = [(r["met"], TRIES - asked[r["q"]["id"]] if x == "all" and r["q"]["id"] in asked else 0) for r in rows]
            took = deal([(k, r["topic"], r["ideas"], r["q"]) for k, r in zip(rank, rows)], each, each * TRIES)
            if x != "all":
                asked.update({q["id"]: i // each for i, q in enumerate(took)})
            lists[here[c]] = took
        folder.mkdir(exist_ok=True)
        (folder / f"{x}.json").write_text(json.dumps({"id": x, "each": each, "join": join, "lists": lists, "joint": joint.get(x, [])}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        row = {"id": x, "n": e["count"], "min": 5 * round(e["count"] * MINUTE / 5)}
        if x == "all":
            outline["exam"] = row
        else:
            outline["parts"][int(x[1:]) - 1]["exam"] = row
        n += 1
    return n

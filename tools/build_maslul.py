#!/usr/bin/env python3
"""The data of "המסלול", the new experience of the campus (maslul/): small files per course, from the campus packs.

The home, the course path and the daily practice need the shape of a course and its review questions, not its full text.
The campus packs hold all of it (13 packs, about 7 MB), so this reads them once at build time and writes:

  <out>/data/apollo.json        parts -> chapters -> lessons {id, n, min, lead, steps}   (the outline)
  <out>/data/apollo-cards.json  the review questions of every chapter, for the daily practice of the campus

A lesson itself is read from its pack (hub/packs/apollo/apNN.json) when it is opened.

Usage: python3 tools/build_maslul.py --packs dist/hub/packs --out dist/maslul    (tools/build_web.sh runs it)
"""
import argparse
import html
import json
import re
from pathlib import Path



def plain(s: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def lead_of(blocks: list) -> str:
    """The opening question of a lesson: the first block marked x-lead in its deep reading."""
    for b in blocks:
        if b.get("t") == "html" and "x-lead" in (b.get("html") or ""):
            return plain(b["html"])
    return ""


def short(name: str) -> str:
    """'מכניקה מסלולית: כוחות, כבידה ותנועה במסלול' -> 'מכניקה מסלולית' (the name on a station of the path)."""
    return name.split(":")[0].strip()


def course(packs: Path, cid: str):
    dom = json.loads((packs / cid / "domain.json").read_text(encoding="utf-8"))
    topics = {t["id"]: t for b in dom.get("branches", []) for t in b.get("topics", [])}
    chapters, cards = [], []
    for p in dom.get("parts", []):
        for pid in p["ids"]:
            f = packs / cid / f"{pid}.json"
            if not f.exists():
                continue
            pk = json.loads(f.read_text(encoding="utf-8"))
            t = topics.get(pid, {})
            lessons = []
            for L in pk.get("lessons", []):
                blocks = (L.get("deep") or {}).get("blocks") or []
                lessons.append({
                    "id": L["id"], "n": L["n"], "min": L.get("minutes") or 20, "lead": lead_of(blocks),
                    "steps": len(L.get("sections") or []),
                })
            chapters.append({
                "id": pid, "num": pk.get("num"), "n": pk["n"], "short": short(pk["n"]), "why": pk.get("why") or t.get("what", ""),
                "hours": pk.get("hours"), "lessons": lessons,
            })
            for c in pk.get("cards", []):
                if c.get("type") != "mcq" or not c.get("options"):
                    continue
                cards.append({k: c[k] for k in ("id", "sec", "q", "options", "ok", "why", "a", "explain") if k in c} | {"ch": pid})
    parts = [{"n": p["n"], "short": p["n"].split("·")[-1].strip(), "w": p.get("w", ""), "ids": p["ids"]} for p in dom.get("parts", [])]
    outline = {"id": cid, "name": dom.get("name"), "add": dom.get("add"), "n": dom.get("n"), "parts": parts, "chapters": chapters}
    return outline, cards


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--packs", default="dist/hub/packs")
    ap.add_argument("--out", default="dist/maslul")
    a = ap.parse_args()
    out = Path(a.out) / "data"
    out.mkdir(parents=True, exist_ok=True)
    c, cards = course(Path(a.packs), "apollo")
    (out / "apollo.json").write_text(json.dumps(c, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (out / "apollo-cards.json").write_text(json.dumps({"course": "apollo", "cards": cards}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    n = sum(len(ch["lessons"]) for ch in c["chapters"])
    print(f"maslul: apollo, {len(c['chapters'])} chapters, {n} lessons, {len(cards)} review questions -> {out}")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""The hidden courses, whose sources must not be in this public repository  [core: any course].

They live in a second, private repository, laid out like this one:

    courses.json                 {"courses": [ ... ]}, the same rows as courses/courses.json here
    courses/<id>/                the course, as in this repository (course.json, chapters/)
    courses/<id>/photos/         its photographs: wall.webp, cover.webp, and for each chapter <xx01>.webp and <xx01>-s.webp

Two uses, both from tools/build_web.sh:

    python3 tools/private_courses.py --add          before the build: fetches the repository and puts its courses beside
                                                    the public ones, each marked "secret". Without CAMPUS_PRIVATE_REPO
                                                    (owner/name) and CAMPUS_PRIVATE_TOKEN it does nothing.
    python3 tools/private_courses.py --check dist   after it: fails when a secret course is named in a file that is open
                                                    to a visitor or in a list that every account reads.

It changes courses/, so it runs only on Vercel, where the copy of the repository is thrown away after the build. In a copy
of your own set CAMPUS_PRIVATE_LOCAL=1, and never commit from that copy. A repository that cannot be read stops the build:
the version that is live stays, and the learners of a hidden course do not lose it. docs/adding-a-course.md."""
import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OPEN = ("account", "welcome", "privacy", "terms", "assets", "campus", "admin", "apollo-system", "index.html", "robots.txt")   # server/gate.mjs, OPEN_DIRS
LISTS = ("maslul/data/catalog.json", "courses/courses.json", "hub/courses.json")
TEXT = {".html", ".js", ".mjs", ".json", ".css", ".txt", ".svg", ".xml", ".webmanifest"}


def fetch(repo: str, token: str, to: Path):
    url = repo if "://" in repo else f"https://github.com/{repo}.git"
    env = dict(os.environ, GIT_TERMINAL_PROMPT="0")
    if token:                              # in the environment of git alone: not in the address, the arguments or the log
        env |= {"GIT_CONFIG_COUNT": "1", "GIT_CONFIG_KEY_0": "http.https://github.com/.extraheader",
                "GIT_CONFIG_VALUE_0": "Authorization: Basic " + base64.b64encode(f"x-access-token:{token}".encode()).decode()}
    r = subprocess.run(["git", "clone", "--quiet", "--depth", "1", url, str(to)], env=env, capture_output=True, text=True)
    if r.returncode:
        sys.exit("private courses: the private repository was not read. Is CAMPUS_PRIVATE_TOKEN still valid, and does it open this repository?")


def add(src: Path, courses: Path) -> int:
    reg_file = courses / "courses.json"
    reg = json.loads(reg_file.read_text(encoding="utf-8"))
    mine = src / "courses.json"
    rows = json.loads(mine.read_text(encoding="utf-8")).get("courses", []) if mine.is_file() else []
    for row in rows:
        cid = str(row.get("id", ""))
        if not re.fullmatch(r"[a-z][a-z0-9]*", cid):
            sys.exit("private courses: a course id is small English letters and digits")
        if any(c["id"] == cid for c in reg["courses"]) or (courses / cid).exists():
            sys.exit("private courses: the id of a private course is taken in the public repository")
        if not (src / "courses" / cid / "course.json").is_file():
            sys.exit("private courses: a course in the list has no course.json")
        shutil.copytree(src / "courses" / cid, courses / cid, symlinks=True)
        reg["courses"].append(dict(row, secret=True))
    reg_file.write_text(json.dumps(reg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return len(rows)


def check(dist: Path, courses: Path) -> list:
    reg = json.loads((courses / "courses.json").read_text(encoding="utf-8"))["courses"]
    marks = [m for c in reg if c.get("secret") for m in (f'"{c["id"]}"', f'/{c["id"]}/', c.get("name") or "") if m]
    if not marks:
        return []
    files = [f for o in OPEN for f in ([dist / o] if (dist / o).is_file() else (dist / o).rglob("*")) if f.is_file() and f.suffix in TEXT]
    files += [dist / x for x in LISTS if (dist / x).is_file()]
    return [str(f.relative_to(dist)) for f in files if any(m in f.read_text(encoding="utf-8", errors="ignore") for m in marks)]


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--add", action="store_true")
    ap.add_argument("--check", metavar="DIST")
    ap.add_argument("--courses", default=str(ROOT / "courses"))
    a = ap.parse_args()
    courses = Path(a.courses)
    if a.check:
        bad = check(Path(a.check), courses)
        if bad:
            sys.exit("private courses: a secret course is named in a file that others can read: " + ", ".join(bad))
        return
    repo, token = os.environ.get("CAMPUS_PRIVATE_REPO", "").strip(), os.environ.get("CAMPUS_PRIVATE_TOKEN", "").strip()
    if not a.add or not repo or not (token or "://" in repo):
        return
    if courses.resolve() == ROOT / "courses" and not (os.environ.get("VERCEL") or os.environ.get("CAMPUS_PRIVATE_LOCAL")):
        print("private courses: left out, this copy of the repository is not a build machine (CAMPUS_PRIVATE_LOCAL=1 adds them)")
        return
    with tempfile.TemporaryDirectory() as t:
        fetch(repo, token, Path(t) / "r")
        print(f"private courses: {add(Path(t) / 'r', courses)} added")


if __name__ == "__main__":
    main()

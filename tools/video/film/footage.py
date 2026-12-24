#!/usr/bin/env python3
"""The real footage of a film: footage.py <film> [<film> ...]

films/<film>.js names its clips: clips: { name: { url, a: second it starts at, d: length, crop: 'w:h:x:y', vf: more ffmpeg filters, credit } }.
Each piece is cut straight from the file on NASA's server (the whole file is fetched only if that fails) into pictures, 30 a second, in
cache/<name>/ (not in the repository). Runs here and on every GitHub machine that draws a part of the film.
"""
import json, os, subprocess, sys, time, urllib.parse
from pathlib import Path

HERE = Path(__file__).resolve().parent
js = "const fs=require('fs');global.window={};global.FILM=(d)=>{process.stdout.write(JSON.stringify(d.clips||{}))};require(process.argv[1])"
ca = os.path.expanduser("~/.ccr/ca-bundle.crt"); env = dict(os.environ, **({"SSL_CERT_FILE": ca, "CURL_CA_BUNDLE": ca} if os.path.exists(ca) else {}))


def cut(source, c, out, want):
    for f in out.glob("*.jpg"): f.unlink()
    vf = ([f"crop={c['crop']}"] if c.get("crop") else []) + ([c["vf"]] if c.get("vf") else []) + ["fps=30", "scale='min(1920,iw)':-2"]
    r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(c["a"]), "-i", str(source), "-t", str(c["d"] + 0.3), "-an", "-vf", ",".join(vf), "-frames:v", str(want), "-q:v", "3", str(out / "%05d.jpg")], env=env, timeout=600)
    return r.returncode == 0 and len(list(out.glob("*.jpg"))) >= want


for name in sys.argv[1:]:
    clips = json.loads(subprocess.run(["node", "-e", js, str(HERE / "films" / f"{name}.js")], capture_output=True, text=True, check=True).stdout)
    for k, c in clips.items():
        out = HERE / "cache" / k; want = round(c["d"] * 30); mark = out / "from.json"; now = json.dumps(c, sort_keys=True)
        if mark.exists() and mark.read_text() == now and len(list(out.glob("*.jpg"))) >= want: continue
        out.mkdir(parents=True, exist_ok=True); url = urllib.parse.quote(urllib.parse.unquote(c["url"]), safe=":/~.-_"); ok = False
        for n in range(4):
            ok = cut(url, c, out, want)
            if ok: break
            time.sleep(3 + 4 * n)
        if not ok:
            src = HERE / "cache" / "src"; src.mkdir(exist_ok=True); f = src / c["url"].split("/")[-1]
            if not f.exists(): subprocess.run(["curl", "-sSfL", "--retry", "5", "--retry-delay", "3", "-A", "Mozilla/5.0 (course builder)", "-o", str(f) + ".part", url], check=True, env=env); os.replace(str(f) + ".part", f)
            if not cut(f, c, out, want): sys.exit(f"{name}: clip {k} is shorter than {c['d']} seconds")
        mark.write_text(now); print(k, len(list(out.glob("*.jpg"))), "pictures", flush=True)

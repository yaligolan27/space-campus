#!/usr/bin/env python3
"""The depth of the photographs that fill a screen.

maslul/depth.js moves the camera a little inside a photograph: near things pass in front of far ones. For that it needs to know
how far every dot of the photograph is. This tool writes it, once for each photograph, as a small grey picture beside the file
(white is near): sat-wings.webp -> sat-wings-depth.webp, 2 to 10 KB. The build marks the address of a photograph that has one
(marked() below: ...webp?v=<hash>&d=<hash of the map>), and a photograph without one is simply still.

  python3 tools/photo_depth.py                 every photograph that has no depth yet (or whose photograph is newer)
  python3 tools/photo_depth.py <file.webp>...  these, again
  python3 tools/photo_depth.py --list          which photographs have none

Needs: pip install onnxruntime numpy scipy pillow. The model (Depth Anything V2 small, Apache 2.0, 99 MB) is downloaded on the first run
to ~/.cache/space-campus and never enters the repository. The build does not need any of this: the maps are in the repository.

Look at the result: open the screen, and move the pointer. What should be corrected is written in FIX: some skies of these
photographs are black, and nothing tells the model how far black is."""
import hashlib
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WHERE = ("campus/assets/walls/*.webp", "campus/assets/chapters/*.webp", "courses/*/chapters/*/img/*.webp", "maslul/media/sky/*.webp")
NOT = re.compile(r"-depth$|^(mine-haze|stars-nw|[a-z]+-s)$")      # a map; and in the folder of the skies: the learner's own sky and the small samples of the settings
MODEL = "https://huggingface.co/onnx-community/depth-anything-v2-small/resolve/main/onnx/model.onnx"
WIDTH = 960

# file name -> what to correct. top: everything above this share of the height is as far as can be, fading in over a tenth of it;
# flip: near and far change places; edge: the Earth from space, whose edge is a straight line from [the left side, to the right side]:
# all that is above it is as far as can be, and below it the ground comes nearer down to the foot of the photograph
FIX = {
    "ap01": {"edge": [0.68, 0.55]},                          # the Moon above the edge of the Earth
    "ap07": {"top": 0.42},                                   # the stars above the aurora
    "hn01": {"top": 0.34},                                   # the sky above the air of the Earth
    "staging-flame": {"flip": True},
    "lightning": {"flip": True},
    "fuji": {"flip": True},                                  # straight down on a mountain: its top is the nearest thing
    "sun-transit": {"flip": True},
    "moon-air": {"top": 0.52},                               # the Moon above the air of the Earth, and so are the next ones
    "moon-set": {"top": 0.75},
    "moon-stars": {"edge": [0.9, 0.9]},
    "high-clouds": {"top": 0.6},
    "baltic-lights": {"top": 0.72},
    "bahamas": {"edge": [0.02, 0.02]},
    "comet-sky": {"top": 1.1},                               # nothing but sky: all of it is far
}


def map_of(photo: Path) -> Path:
    return photo.with_name(photo.stem + "-depth.webp")


def marked(url: str, photo: Path) -> str:
    """The address of a photograph, with the hash of its depth map when it has one (d=): that is how maslul/depth.js knows."""
    f = map_of(photo)
    return url + ("&" if "?" in url else "?") + "d=" + hashlib.sha1(f.read_bytes()).hexdigest()[:8] if f.is_file() else url


def photographs() -> list[Path]:
    return sorted(p for w in WHERE for p in ROOT.glob(w) if not NOT.search(p.stem))


def session():
    import onnxruntime as ort
    f = Path.home() / ".cache" / "space-campus" / "depth-anything-v2-small.onnx"
    if not f.is_file():
        f.parent.mkdir(parents=True, exist_ok=True)
        print("downloading the model (99 MB)")
        part = f.with_suffix(".part")
        urllib.request.urlretrieve(MODEL, part)
        part.rename(f)
    return ort.InferenceSession(str(f), providers=["CPUExecutionProvider"])


def write(run, photo: Path) -> None:
    import numpy as np
    from PIL import Image
    from scipy import ndimage as nd
    im = Image.open(photo).convert("RGB")
    w, h = im.size
    k = 770 / min(w, h)
    size = (round(w * k / 14) * 14, round(h * k / 14) * 14)       # the model sees squares of 14 dots
    x = np.asarray(im.resize(size, Image.BICUBIC), np.float32) / 255
    x = ((x - np.float32([.485, .456, .406])) / np.float32([.229, .224, .225])).transpose(2, 0, 1)[None]
    d = run.run(None, {run.get_inputs()[0].name: x})[0][0]
    lo, hi = np.percentile(d, .2), np.percentile(d, 99.8)
    d = np.clip((d - lo) / max(hi - lo, 1e-6), 0, 1).astype(np.float32)
    H = round(WIDTH * h / w)
    d = np.asarray(Image.fromarray(d).resize((WIDTH, H), Image.BICUBIC))
    fix, Y, X = FIX.get(f"{photo.parent.name}/{photo.stem}") or FIX.get(photo.stem, {}), *np.mgrid[0:H, 0:WIDTH].astype(np.float32)
    if fix.get("flip"):
        d = 1 - d
    if "top" in fix:
        t = np.clip((Y / H - fix["top"]) / .1 + 1, 0, 1)
        d = d * t * t * (3 - 2 * t)
    if "edge" in fix:
        l, r = fix["edge"]
        d = np.clip((Y / H - l - (r - l) * X / WIDTH) / (1 - min(l, r)), 0, 1)
    # a near thing takes its own edge with it, and what is uncovered behind it is the background, never a smear of the thing
    d = nd.gaussian_filter(nd.grey_dilation(d, size=(5, 5)), .6)
    out = map_of(photo)
    Image.fromarray((np.clip(d, 0, 1) * 255 + .5).astype(np.uint8)).save(out, quality=80, method=6)
    print(f"{out.relative_to(ROOT)}  {out.stat().st_size / 1024:.0f} KB", flush=True)


def main() -> None:
    names = [a for a in sys.argv[1:] if not a.startswith("--")]
    todo = [Path(a).resolve() for a in names] or [p for p in photographs() if not (m := map_of(p)).is_file() or m.stat().st_mtime < p.stat().st_mtime]
    if "--list" in sys.argv:
        print("\n".join(str(p.relative_to(ROOT)) for p in photographs() if not map_of(p).is_file()) or "every photograph has its depth")
        return
    run = session() if todo else None
    for p in todo:
        write(run, p)
    print(f"{len(todo)} photographs")


if __name__ == "__main__":
    main()

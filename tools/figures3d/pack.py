"""A picture of FIG_OUT, ready for the site: python3 pack.py <in.png> <name> [quality] [widest] [light] [haze] [quality of the holes]
It cuts away the empty edge of a picture with holes, prints where it stood in the frame, and writes campus/assets/ground/<name>.webp. light = 1.2 makes a body a little lighter. A shadow that was caught on an empty ground leaves a faint haze around the body; what is fainter than `haze` (3 = 3% if it is not given) is taken away, and what is left still begins at nothing. haze = `whole` leaves the picture as it is, with its empty edge, for a drawing that knows the place of everything in the frame. Add a row to campus/assets/ground/credits.json."""
import os, sys
from PIL import Image
src, name = sys.argv[1:3]; quality, widest, light, haze = int((sys.argv[3:4] or [82])[0]), int((sys.argv[4:5] or [0])[0]), float((sys.argv[5:6] or [1])[0]), (sys.argv[6:7] or ['3'])[0]; holes = int((sys.argv[7:8] or [90])[0])
im = Image.open(src); W, H = im.size
if haze == 'whole': pass
elif im.mode == 'RGBA' and im.getextrema()[3][0] < 255:
    haze = round(2.55 * float(haze))
    im.putalpha(im.getchannel('A').point(lambda v: 0 if v < haze else round((v - haze) * 255 / (255 - haze))))
    b = im.getchannel('A').point(lambda v: 255 if v > 3 else 0).getbbox(); im = im.crop(b); print(name, 'at', [round(b[0] / W, 5), round(b[1] / H, 5), round((b[2] - b[0]) / W, 5), round((b[3] - b[1]) / H, 5)])
else: im = im.convert('RGB')
if light != 1:
    f = lambda v: min(255, round(255 * (v / 255) ** (1 / light))); q = im.split(); im = Image.merge(im.mode, [c.point(f) for c in q[:3]] + list(q[3:]))
if widest and im.width > widest: im = im.resize((widest, round(im.height * widest / im.width)), Image.LANCZOS)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'campus', 'assets', 'ground', name + '.webp')
im.save(out, 'WEBP', quality=quality, method=6, alpha_quality=holes); print(name, im.size, os.path.getsize(out) // 1024, 'KB')

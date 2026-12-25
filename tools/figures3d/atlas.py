"""Many small pictures in one file, so that a phone asks for one: python3 atlas.py <name> <pixels in a metre> <quality> <script with PART and PX> <prefix> <part,part,…> [widest]
It takes FIG_OUT/<prefix><part>.png, lays the parts in rows, writes campus/assets/ground/<name>.webp and prints where each stands: x, y, width, height in pixels, and its own metres."""
import ast, json, os, re, sys
from PIL import Image
name, px, quality, script, prefix, parts = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5], sys.argv[6].split(','); widest = int((sys.argv[7:8] or [1000])[0]); here = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(os.environ.get('FIG_OUT', '/tmp/figures/out'), '')
PART = ast.literal_eval(re.search(r'^PART = (\{.*?\})$', re.sub(r'#.*', '', open(os.path.join(here, script), encoding='utf-8').read()), re.S | re.M).group(1))
got = {}
for p in parts:
    x0, x1, z0, z1 = PART[p]; im = Image.open(src + prefix + p + '.png'); im = im.convert('RGBa').resize((round((x1 - x0) * px), round((z1 - z0) * px)), Image.LANCZOS).convert('RGBA'); got[p] = im
x = y = row = W = 0; at = {}
for p in sorted(parts, key=lambda q: -got[q].height):
    im = got[p]
    if x + im.width > widest: x, y, row = 0, y + row + 4, 0
    at[p] = (x, y); x += im.width + 4; row = max(row, im.height); W = max(W, x - 4)
sheet = Image.new('RGBA', (W, y + row))
for p in parts: sheet.paste(got[p], at[p])
out = os.path.join(here, '..', '..', 'campus', 'assets', 'ground', name + '.webp'); sheet.save(out, 'WEBP', quality=quality, method=6, alpha_quality=92); print(name, sheet.size, os.path.getsize(out) // 1024, 'KB')
print('{ ' + ', '.join(p + ': ' + json.dumps([*at[p], *got[p].size, *PART[p]]) for p in parts) + ' }')

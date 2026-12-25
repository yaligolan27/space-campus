"""Free material of Poly Haven (CC0) for the drawings, into FIG_IN: python3 fetch.py <light|panorama|model|texture> <name> [<name> ...]
light: the photographed place that lights a scene (1k hdr); panorama: the same place as a flat picture (8k jpg); model: a .blend with its textures; texture: colour, roughness and bumps of a surface"""
import json, os, sys, urllib.request
IN = os.environ.get('FIG_IN', '/tmp/figures/in'); DL = 'https://dl.polyhaven.org/file/ph-assets/'

def get(url, to=None):
    q = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (course builder)'}), timeout=90).read()
    if to is None: return json.loads(q)
    os.makedirs(os.path.dirname(to), exist_ok=True); open(to, 'wb').write(q); print(os.path.relpath(to, IN), len(q) // 1024, 'KB')

kind = sys.argv[1]
for name in sys.argv[2:]:
    if kind == 'light': get(f'{DL}HDRIs/hdr/1k/{name}_1k.hdr', f'{IN}/{name}_1k.hdr')
    elif kind == 'panorama': get(f'{DL}HDRIs/extra/Tonemapped%20JPG/{name}.jpg', f'{IN}/{name}.jpg')
    elif kind == 'model':
        b = get(f'https://api.polyhaven.com/files/{name}')['blend']['1k']['blend']; get(b['url'], f'{IN}/{name}/{name}.blend')
        for f, v in b.get('include', {}).items(): get(v['url'], f'{IN}/{name}/{f}')
    elif kind == 'texture':
        d = get(f'https://api.polyhaven.com/files/{name}')
        for key, short in (('Diffuse', 'color'), ('Rough', 'rough'), ('nor_gl', 'bump'), ('Displacement', 'height')):
            if key in d: get(d[key]['1k']['jpg']['url'], f'{IN}/{name}/{short}.jpg')

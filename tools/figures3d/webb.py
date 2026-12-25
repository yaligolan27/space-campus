"""NASA's model of the Webb telescope (science.nasa.gov/3d-resources/james-webb-space-telescope-a, public domain; FIG_IN/webb/webb-a.glb), made light enough
to be turned on a page: half a million triangles become about twenty thousand, in parts that the drawing colours by itself.
usage: webb.py <out.bin>      Sat3.model() reads it: a line of JSON (for each part its name, how many points and triangles, its box in metres, and the angle in degrees up to
which two faces are one round surface), then for each part its points (3 x int16, from one side of the box to the other) and its triangles (3 x uint16)."""
from suit import *
import numpy as np, json, collections

def group(c):
    """which part of the drawing a piece of the model belongs to, or None when it is too small to be seen"""
    k = c['mat'].name.split(':')[-1]; lo, hi = c['P'].min(0), c['P'].max(0); m = (lo + hi) / 2; d = float(np.linalg.norm(hi - lo))
    if k.startswith('shld_silv'): return 'sheet'
    if k.startswith('shld_pink') or d < (0.3 if m[2] > 2.9 else 0.5) or m[0] < -10.6: return None                     # the second side of two sheets, screws and clips, the flap behind
    if k == 'mirror_blinn' or k == 'omnimirror_blinn': return 'gold'
    if k.startswith('sacells') or k.startswith('sa_edge') or k == 'sc_rad_smli': return 'cells' if k.startswith('sacells') else None
    if m[2] > 2.9 and abs(m[0]) < 9 and not k.startswith('mboom'): return 'frame' if ('blk' in k or 'black' in k or 'carbon' in k or 'graphite' in k) else 'silver'
    if abs(m[0]) < 2.6 and abs(m[1]) < 3.4 and m[2] < 2.4: return 'bus'
    return 'boom'

def light(pieces, want):
    """the pieces as one mesh of about `want` triangles, each made lighter by itself; the small simple ones stay as they are -> points, triangles"""
    simple = 44; big = sum(c['n'] for c in pieces if c['n'] > simple); share = max(0.02, min(1, (want - sum(c['n'] for c in pieces if c['n'] <= simple)) / max(big, 1))); PP, FF, at = [], [], 0
    for c in pieces:
        P, F = c['P'], c['F']; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; F = F[np.unique(np.sort(F, 1), axis=0, return_index=True)[1]]      # a triangle without a surface, or one that stands twice, holds Blender's decimator for ever
        if not len(F): continue
        k = max(share, 16 / len(F))
        if len(F) > simple and k < 1:
            me = bpy.data.meshes.new('g'); me.from_pydata(P.tolist(), [], F.tolist()); me.update(); o = bpy.data.objects.new('g', me); bpy.context.scene.collection.objects.link(o)
            d = o.modifiers.new('d', 'DECIMATE'); d.ratio = k; d.use_collapse_triangulate = True; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles()
            P = np.array([v.co[:] for v in e.vertices]); F = np.array([t.vertices[:] for t in e.loop_triangles]); bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
        PP.append(P); FF.append(F + at); at += len(P)
    return np.concatenate(PP), np.concatenate(FF)

WANT = {'gold': 2200, 'frame': 5600, 'silver': 1900, 'bus': 2400, 'boom': 1900, 'cells': 90, 'sheet': 800}; SOFT = {'sheet': 70}
if __name__ == '__main__':
    parts = collections.defaultdict(list); n = 0
    for c in pieces_of(AS + 'webb/webb-a.glb'):
        g = group(c)
        if g == 'sheet': n += 1; g += str(n)
        if g: parts[g].append(c)
    head, body = [], b''
    for g in sorted(parts):
        k = g.rstrip('12345'); P, F = light(parts[g], WANT[k]); lo, hi = P.min(0), P.max(0); A = np.round((P - lo) / (hi - lo) * 65535 - 32768).astype(int)
        u, inv = np.unique(A, axis=0, return_inverse=True); F = inv.ravel()[F]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; assert len(u) < 65536
        body += u.astype('<i2').tobytes() + F.astype('<u2').tobytes(); head.append({'n': g, 'v': len(u), 't': len(F), 'lo': [round(float(v), 3) for v in lo], 'hi': [round(float(v), 3) for v in hi], 'soft': SOFT.get(k, 32)})
        print(g, len(parts[g]), 'pieces', sum(c['n'] for c in parts[g]), 'triangles ->', len(F), 'and', len(u), 'points')
    h = json.dumps(head, separators=(',', ':')).encode(); h += b' ' * (-(len(h) + 1) % 4) + b'\n'
    open(sys.argv[-1], 'wb').write(h + body); print(len(h) + len(body), 'bytes', sum(p['t'] for p in head), 'triangles')

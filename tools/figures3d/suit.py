"""NASA's model of a spacesuit (science.nasa.gov/3d-resources/extravehicular-mobility-unit, public domain; FIG_IN/emu/emu.glb), empty behind its gold visor:
without its flying backpack, standing straight on z = 0 and facing +y, with a right arm that can be moved. The file is packed with Draco, which Blender's own importer cannot read here; DracoPy can."""
from kit import *
import json, struct, tempfile
import numpy as np, DracoPy
from mathutils import Quaternion

def pieces_of(path):
    """every mesh of a .glb cut into its loose pieces: [{P: points, F: triangles, uv, mat, n: number of triangles, part: which mesh}]"""
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); base = 28 + n
    def view(i): v = j['bufferViews'][i]; o = base + v.get('byteOffset', 0); return b[o:o + v['byteLength']]
    shots = {}
    def shot(i):
        t = j['textures'][i]; k = t['source'] if 'source' in t else t['extensions']['EXT_texture_webp']['source']
        if k not in shots:
            q = j['images'][k]; f = os.path.join(tempfile.mkdtemp(), 'i.' + q['mimeType'].split('/')[1]); open(f, 'wb').write(view(q['bufferView'])); shots[k] = bpy.data.images.load(f)
        return shots[k]
    mats = []
    for m in j['materials']:
        q = m.get('pbrMetallicRoughness', {}); M = mat(m['name'], q.get('baseColorFactor', [0.8] * 3)[:3], q.get('roughnessFactor', 0.75), q.get('metallicFactor', 1))
        if 'baseColorTexture' in q: t = M.node_tree.nodes.new('ShaderNodeTexImage'); t.image = shot(q['baseColorTexture']['index']); M.node_tree.links.new(t.outputs['Color'], M.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
        mats.append(M)
    out = []; part = [0]
    def cut(P, F, uv, m):
        u, inv = np.unique(np.round(P, 4), axis=0, return_inverse=True); F = inv.ravel()[F]; lab = np.arange(len(u))
        while True:                                              # every point takes the smallest number of the piece that it belongs to
            old = lab.copy(); low = lab[F].min(1)
            for k in range(3): np.minimum.at(lab, F[:, k], low)
            lab = lab[lab]
            if (lab == old).all(): break
        mine = lab[F[:, 0]]
        for l in np.unique(mine):
            k = mine == l; q, g = np.unique(F[k], return_inverse=True); out.append({'P': u[q], 'F': g.reshape(-1, 3), 'uv': None if uv is None else uv[k], 'mat': m, 'n': int(k.sum()), 'part': part[0]})
        part[0] += 1
    def node(i, W):
        d = j['nodes'][i]; r = d.get('rotation', [0, 0, 0, 1])
        W = W @ (Matrix([d['matrix'][k::4] for k in range(4)]) if 'matrix' in d else Matrix.LocRotScale(Vector(d.get('translation', [0] * 3)), Quaternion((r[3], *r[:3])), Vector(d.get('scale', [1] * 3)))); A = np.array(W)
        for p in j['meshes'][d['mesh']]['primitives'] if 'mesh' in d else []:
            m = DracoPy.decode(view(p['extensions']['KHR_draco_mesh_compression']['bufferView'])); P = np.asarray(m.points, float) @ A[:3, :3].T + A[:3, 3]; F = np.asarray(m.faces, int); uv = getattr(m, 'tex_coord', None)
            if uv is not None and len(uv): uv = np.asarray(uv, float)[F]; uv[..., 1] = 1 - uv[..., 1]
            else: uv = None
            cut(P, F, uv, mats[p['material']] if 'material' in p else mat('plain'))
        for c in d.get('children', []): node(c, W)
    for i in j['scenes'][j.get('scene', 0)]['nodes']: node(i, Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    return out

S, E, W = (np.array(v) for v in ((0.24, -0.23, 1.55), (0.47, -0.20, 1.33), (0.447, 0.09, 1.28)))      # shoulder, elbow and wrist of the right arm
unit = lambda v: np.asarray(v, float) / np.linalg.norm(v)
def turn(a, b):
    """the shortest turn that takes direction a to direction b"""
    a, b = unit(a), unit(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
ease = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1))[:, None]

def suit(upper=None, fore=None):
    """-> (body, arm, hand): two lists of objects, and where the middle of the right palm is. upper, fore = directions of the upper and the lower right arm"""
    a = math.radians(16.456); R = np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]]); body, arm = [], []; hand = None; CLOTH = mat('cloth', (0.80, 0.80, 0.80), 0.75)
    if upper is not None: R1 = turn(E - S, upper); R2 = turn(R1 @ (W - E), fore) @ R1; mid = unit(unit(W - E) + unit(E - S))
    for i, c in enumerate(pieces_of(AS + 'emu/emu.glb')):
        P = (c['P'] - (0.05, 0.03, 0)) @ R.T; lo, hi = P.min(0), P.max(0); k, n = c['part'], c['n']
        # the flying backpack with its gas tanks, arms and hand controls goes away, and the flags and patches become plain cloth
        if k in (3, 5, 6, 8, 15) or (k in (0, 2) and n in (28, 70, 146, 175, 208, 293)) or (k == 0 and lo[2] < 0.9 and hi[2] > 1.6): continue
        if k in (19, 20, 21): c['mat'] = CLOTH
        if (k in (1, 7) and (hi[1] < -0.3 or lo[2] < 0.6 or n == 400)) or (k == 4 and n == 177): continue
        right = lo[0] > 0.17 and hi[0] > 0.36 and lo[2] > 1.1
        if right and upper is not None:
            w1, w2 = ease(((P - S) @ unit(E - S) + 0.02) / 0.12), ease(((P - E) @ mid + 0.07) / 0.14)
            if k == 0 and n == 4856: w1 = w2 = np.ones((len(P), 1))                                                      # the glove is stiff
            Q = P + w1 * ((P - S) @ R1.T + S - P); e2 = R1 @ (E - S) + S; P = Q + w2 * ((P - E) @ R2.T + e2 - Q)
            if k == 0 and n == 4856: hand = P.mean(0)
        me = bpy.data.meshes.new('suit%d' % i); me.from_pydata((P - (0, 0, 0.05)).tolist(), [], c['F'].tolist())
        if c['uv'] is not None: me.uv_layers.new().data.foreach_set('uv', c['uv'].reshape(-1))
        me.materials.append(c['mat']); me.update(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); o = bpy.data.objects.new(me.name, me); bpy.context.scene.collection.objects.link(o); (arm if right else body).append(o)
    return body, arm, None if hand is None else hand - (0, 0, 0.05)

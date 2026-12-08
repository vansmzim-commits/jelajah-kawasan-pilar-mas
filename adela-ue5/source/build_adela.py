# Adela — karakter utama Pilar Mas Open World
# Membangun mesh, skeleton (nama tulang ala UE5 Mannequin), skinning, 6 animasi, lalu export FBX (cm, untuk UE5) & GLB (m).
# Jalankan:  python3 build_adela.py <unit>   unit = m  -> GLB + .blend ;  unit = cm -> FBX
import bpy, bmesh, math, sys, os
from mathutils import Vector, Quaternion, Matrix

UNIT = sys.argv[-1] if sys.argv[-1] in ('m', 'cm') else 'm'
S = 100.0 if UNIT == 'cm' else 1.0
OUT = '/home/claude/adela/out/'
TEX = '/home/claude/adela/tex/'
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 30
if UNIT == 'cm':
    sc.unit_settings.system = 'METRIC'
    sc.unit_settings.scale_length = 0.01

def V(x, y, z): return Vector((x * S, y * S, z * S))

# ---------------------------------------------------------------- material
def mat(name, rgb, rough=0.6, img=None, sheen=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*rgb, 1)
    b.inputs['Roughness'].default_value = rough
    if img:
        t = m.node_tree.nodes.new('ShaderNodeTexImage')
        t.image = bpy.data.images.load(img)
        m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
    m.diffuse_color = (*rgb, 1)
    return m

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)

M = {
    'skin': mat('M_Adela_Skin', srgb('#f7d6c4'), 0.55),
    'face': mat('M_Adela_Face', srgb('#f7d6c4'), 0.55, TEX + 'Adela_Face_Senang.png'),
    'hair': mat('M_Adela_Hair', srgb('#5a3423'), 0.45),
    'pink': mat('M_Adela_Dress', srgb('#ee7fa6'), 0.7),
    'pinkD': mat('M_Adela_DressDark', srgb('#e0628e'), 0.7),
    'bow': mat('M_Adela_Ribbon', srgb('#f48fb1'), 0.35),
    'white': mat('M_Adela_White', srgb('#fbf8f5'), 0.65),
    'shoe': mat('M_Adela_Shoe', srgb('#f4f2f2'), 0.4),
    'sole': mat('M_Adela_Sole', srgb('#d9d4d4'), 0.6),
    'bag': mat('M_Adela_Backpack', srgb('#f3a2c4'), 0.5),
    'strap': mat('M_Adela_Strap', srgb('#9a8fb0'), 0.6),
}

PARTS = []  # (obj, bones-spec)

def mk(name, verts, faces, m, uvs=None, bones=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata([V(*v) for v in verts], [], faces)
    if uvs:
        uv = me.uv_layers.new(name='UVMap')
        for poly in me.polygons:
            for li in poly.loop_indices:
                uv.data[li].uv = uvs[me.loops[li].vertex_index]
    else:
        me.uv_layers.new(name='UVMap')
    me.validate(); me.update()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me)
    sc.collection.objects.link(o)
    o.data.materials.append(M[m])
    PARTS.append((o, bones))
    return o

# ---------------------------------------------------------------- primitif
def ellipsoid(name, c, r, m, bones, seg=24, ring=16, rot=None, cut=None, uvface=False):
    """Ellipsoid berpusat c, jari-jari r=(rx,ry,rz). cut(nx,ny,nz)->True untuk membuang verteks."""
    verts, uvs, idx = [], [], {}
    R = Matrix.Rotation(0, 3, 'Z')
    if rot:
        R = (Matrix.Rotation(math.radians(rot[2]), 3, 'Z') @ Matrix.Rotation(math.radians(rot[1]), 3, 'Y')
             @ Matrix.Rotation(math.radians(rot[0]), 3, 'X'))
    for i in range(ring + 1):
        th = math.pi * i / ring  # 0 = atas
        for j in range(seg + 1):
            ph = 2 * math.pi * j / seg
            # depan karakter = -Y ; u=0.5 di depan
            nx = math.sin(th) * math.sin(ph - math.pi); ny = math.sin(th) * math.cos(ph - math.pi) * 1.0
            ny = -math.sin(th) * math.cos(ph - math.pi)
            nx = math.sin(th) * math.sin(ph - math.pi)
            nz = math.cos(th)
            if cut and cut(nx, -ny if False else ny, nz):
                continue
            p = R @ Vector((nx * r[0], ny * r[1], nz * r[2]))
            idx[(i, j)] = len(verts)
            verts.append((c[0] + p.x, c[1] + p.y, c[2] + p.z))
            uvs.append((j / seg, 1 - i / ring))
    faces = []
    for i in range(ring):
        for j in range(seg):
            q = [(i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j)]
            if all(k in idx for k in q):
                f = [idx[k] for k in q]
                if i == 0: f = [idx[(i, j)], idx[(i + 1, j + 1)], idx[(i + 1, j)]]
                elif i == ring - 1: f = [idx[(i, j)], idx[(i, j + 1)], idx[(i + 1, j)]]
                faces.append(f[::-1])
    o = mk(name, verts, faces, m, uvs, bones)
    return o

def tube(name, pts, radii, m, bones, seg=16, scale_xy=(1, 1), cap=True, wave=None, rings_per=4):
    """Tabung melalui titik-titik pts dengan jari-jari radii (diinterpolasi)."""
    P = [Vector(p) for p in pts]
    path, rad = [], []
    for k in range(len(P) - 1):
        for t in range(rings_per):
            u = t / rings_per
            path.append(P[k].lerp(P[k + 1], u)); rad.append(radii[k] + (radii[k + 1] - radii[k]) * u)
    path.append(P[-1]); rad.append(radii[-1])
    verts, faces, uvs = [], [], []
    n = len(path)
    for i in range(n):
        d = (path[min(i + 1, n - 1)] - path[max(i - 1, 0)]).normalized()
        up = Vector((0, 1, 0)) if abs(d.y) < 0.9 else Vector((1, 0, 0))
        a = d.cross(up).normalized(); b = d.cross(a).normalized()
        if abs(d.z) > 0.7:  # tabung vertikal: pakai sumbu dunia agar skala X/Y bermakna
            a = Vector((1, 0, 0)); b = Vector((0, 1, 0))
        for j in range(seg):
            ang = 2 * math.pi * j / seg
            rr = rad[i] * (1 + (wave(i / (n - 1), ang) if wave else 0))
            p = path[i] + a * math.cos(ang) * rr * scale_xy[0] + b * math.sin(ang) * rr * scale_xy[1]
            verts.append(tuple(p)); uvs.append((j / seg, i / (n - 1)))
    for i in range(n - 1):
        for j in range(seg):
            j2 = (j + 1) % seg
            faces.append([i * seg + j, i * seg + j2, (i + 1) * seg + j2, (i + 1) * seg + j])
    if cap:
        for end, i in ((0, 0), (1, n - 1)):
            ci = len(verts); verts.append(tuple(path[i])); uvs.append((0.5, end))
            for j in range(seg):
                j2 = (j + 1) % seg
                f = [i * seg + j, i * seg + j2, ci]
                faces.append(f if end else f[::-1])
    return mk(name, verts, faces, m, uvs, bones)

def torus(name, c, R, r, m, bones, seg=32, rs=8, sz=1.0):
    verts, faces = [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for j in range(rs):
            b = 2 * math.pi * j / rs
            x = (R + r * math.cos(b)) * math.cos(a); y = (R + r * math.cos(b)) * math.sin(a); z = r * math.sin(b) * sz
            verts.append((c[0] + x, c[1] + y, c[2] + z))
    for i in range(seg):
        for j in range(rs):
            faces.append([i * rs + j, i * rs + (j + 1) % rs, ((i + 1) % seg) * rs + (j + 1) % rs, ((i + 1) % seg) * rs + j])
    return mk(name, verts, faces, m, None, bones)

def mirror(fn, *a, **k):
    for s in (1, -1):
        fn(s, *a, **k)

# ================================================================ MESH
# Proporsi chibi, tinggi total ±1,22 m. Depan = -Y, kiri karakter = +X.
HC = (0, 0.005, 0.985)   # pusat kepala
HR = (0.172, 0.165, 0.163)

# kepala + wajah (UV equirectangular, depan di tengah tekstur)
ellipsoid('Head', HC, HR, 'face', {'head': 1}, seg=48, ring=32)
# telinga
mirror(lambda s: ellipsoid(f'Ear_{s}', (s * 0.168, 0.01, 0.975), (0.022, 0.03, 0.038), 'skin', {'head': 1}, 12, 8))
# leher
tube('Neck', [(0, 0, 0.78), (0, 0, 0.845)], [0.045, 0.043], 'skin', ['neck_01', 'head', 'spine_02'], seg=14)

# ---- rambut: tudung, poni, rambut samping, ponytail
def hair_cut(nx, ny, nz):
    lim = -0.10 + 0.32 * (-ny) if ny < 0 else -0.10 - 0.55 * ny
    return nz < lim
ellipsoid('HairCap', (0, 0.012, 0.99), (0.186, 0.182, 0.18), 'hair', {'head': 1}, 40, 24, cut=hair_cut)
# poni: gumpalan rambut membulat menutupi dahi (gaya chibi)
for k, lon in enumerate([-50, -28, -8, 12, 32, 52]):
    a = math.radians(lon); rr = 0.172
    c = (math.sin(a) * rr, -math.cos(a) * rr + 0.012, 1.075 - abs(lon) * 0.0006)
    ellipsoid(f'Bang_{k}', c, (0.048, 0.026, 0.07 - abs(lon) * 0.0003), 'hair', {'head': 1}, 16, 12,
              rot=(-14, (1 if lon > 0 else -1) * 8, -lon * 0.9 + (12 if k % 2 else -6)))
# rambut samping bergelombang (sampai bahu)
def side_lock(s):
    pts = [(s * 0.15, -0.02, 1.06), (s * 0.178, -0.035, 0.96), (s * 0.172, -0.02, 0.87), (s * 0.185, -0.005, 0.80)]
    tube(f'SideLock_{s}', pts, [0.042, 0.046, 0.038, 0.01], 'hair', ['head', 'neck_01'], seg=16, scale_xy=(0.85, 1),
         wave=lambda t, a: 0.12 * math.sin(a * 3 + t * 9))
mirror(side_lock)
# rambut belakang bergelombang
tube('BackHair', [(0, 0.09, 1.02), (0, 0.15, 0.92), (0, 0.145, 0.84), (0, 0.13, 0.78)], [0.14, 0.135, 0.10, 0.03],
     'hair', ['head', 'neck_01'], seg=20, scale_xy=(1, 0.55), wave=lambda t, a: 0.07 * math.sin(a * 5 + t * 8))
# ponytail tebal bergelombang di sisi kiri-belakang (seperti referensi), 3 tulang
PT = [(0.11, 0.115, 1.09), (0.155, 0.17, 1.02), (0.17, 0.19, 0.92), (0.16, 0.185, 0.82), (0.175, 0.17, 0.72)]
tube('Ponytail', PT, [0.045, 0.07, 0.072, 0.055, 0.012], 'hair', ['ponytail_01', 'ponytail_02', 'ponytail_03', 'head'],
     seg=18, wave=lambda t, a: 0.13 * math.sin(a * 4 + t * 10), rings_per=5)
# ikat rambut kecil
torus('HairTie', (0, 0, 0), 0.03, 0.012, 'bow', {'head': 1}).location = V(0.115, 0.122, 1.085)

# ---- pita rambut besar pink (di pangkal ponytail)
BC = Vector((0.12, 0.075, 1.155))
def bow(prefix, c, size, bone, tilt=(0, 0, 0), tails=True):
    c = Vector(c)
    for s in (1, -1):
        ellipsoid(f'{prefix}Loop_{s}', (c.x + s * 0.065 * size, c.y, c.z + 0.012 * size), (0.065 * size, 0.024 * size, 0.045 * size),
                  'bow', {bone: 1}, 16, 10, rot=(tilt[0], s * 18 + tilt[1], tilt[2] - s * 14))
        if tails:
            tube(f'{prefix}Tail_{s}', [(c.x + s * 0.01 * size, c.y, c.z - 0.01 * size), (c.x + s * 0.04 * size, c.y - 0.005, c.z - 0.07 * size),
                                       (c.x + s * 0.055 * size, c.y - 0.01, c.z - 0.115 * size)],
                 [0.018 * size, 0.022 * size, 0.026 * size], 'bow', {bone: 1}, seg=8, scale_xy=(1, 0.3), rings_per=2)
    ellipsoid(f'{prefix}Knot', tuple(c), (0.024 * size, 0.026 * size, 0.026 * size), 'bow', {bone: 1}, 12, 8)
bow('HairBow', BC, 1.45, 'head', tilt=(0, 0, 38))

# ---- badan / gaun
tube('Bodice', [(0, 0.0, 0.58), (0, 0.0, 0.66), (0, 0.0, 0.74), (0, 0.0, 0.79)], [0.098, 0.102, 0.108, 0.07],
     'pink', ['spine_01', 'spine_02', 'pelvis', 'neck_01'], seg=20, scale_xy=(1, 0.72))
# kerah putih bulat (dua sayap)
mirror(lambda s: ellipsoid(f'Collar_{s}', (s * 0.038, -0.045, 0.775), (0.05, 0.035, 0.012), 'white', {'spine_02': 1}, 14, 8,
                           rot=(-28, s * -12, s * 22)))
# kancing kecil
ellipsoid('Button', (0, -0.078, 0.715), (0.008, 0.005, 0.008), 'white', {'spine_02': 1}, 8, 6)
# sabuk & pita pinggang besar
tube('Waistband', [(0, 0, 0.6), (0, 0, 0.635)], [0.104, 0.106], 'pinkD', ['spine_01', 'pelvis'], seg=20, scale_xy=(1, 0.75), cap=False)
bow('WaistBow', (0, -0.088, 0.62), 0.95, 'spine_01')
# rok mengembang + lipit + 2 garis putih di ujung
skirt_w = lambda t, a: (0.05 * t * t) * math.sin(a * 10)
tube('Skirt', [(0, 0, 0.615), (0, 0.005, 0.52), (0, 0.01, 0.42), (0, 0.012, 0.335)], [0.104, 0.165, 0.225, 0.262],
     'pink', ['pelvis', 'thigh_l', 'thigh_r'], seg=40, scale_xy=(1, 0.86), wave=skirt_w, cap=False, rings_per=4)
for k, (z, r) in enumerate([(0.352, 0.257), (0.378, 0.247)]):
    tube(f'SkirtStripe_{k}', [(0, 0.012, z - 0.006), (0, 0.012, z + 0.006)], [r + 0.004, r - 0.002], 'white',
         ['pelvis', 'thigh_l', 'thigh_r'], seg=40, scale_xy=(1, 0.86), cap=False, wave=lambda t, a: 0.05 * 0.8 * math.sin(a * 10), rings_per=1)
# rok dalam (agar tidak tembus pandang dari bawah)
tube('Petticoat', [(0, 0.005, 0.56), (0, 0.01, 0.345)], [0.12, 0.25], 'white', ['pelvis', 'thigh_l', 'thigh_r'], seg=32,
     scale_xy=(1, 0.84), cap=False)

# ---- lengan (pose-A), lengan baju menggembung
def arm(s):
    sd = 'l' if s > 0 else 'r'
    sh, el, wr, hd = (s * 0.11, 0, 0.75), (s * 0.235, 0, 0.645), (s * 0.34, 0, 0.555), (s * 0.385, 0, 0.515)
    ellipsoid(f'Sleeve_{s}', (s * 0.13, 0, 0.735), (0.068, 0.062, 0.058), 'pink', [f'upperarm_{sd}', f'clavicle_{sd}', 'spine_02'], 18, 12,
              rot=(0, s * 40, 0))
    torus(f'SleeveCuff_{s}', (0, 0, 0), 0.04, 0.012, 'white', {f'upperarm_{sd}': 1}, rs=6)
    cuff = PARTS[-1][0]; cuff.location = V(s * 0.172, 0, 0.695); cuff.rotation_euler = (0, math.radians(s * 50), 0)
    tube(f'Arm_{s}', [(s * 0.15, 0, 0.72), el, wr], [0.034, 0.031, 0.026], 'skin',
         [f'upperarm_{sd}', f'lowerarm_{sd}', f'hand_{sd}'], seg=14, rings_per=6)
    # tangan: telapak + ibu jari + jari menyatu (mitten bergaya chibi)
    ellipsoid(f'Hand_{s}', (s * 0.37, -0.004, 0.53), (0.036, 0.022, 0.042), 'skin', {f'hand_{sd}': 1}, 14, 10, rot=(0, s * 48, 0))
    tube(f'Thumb_{s}', [(s * 0.35, -0.018, 0.548), (s * 0.355, -0.032, 0.53), (s * 0.36, -0.036, 0.515)], [0.012, 0.011, 0.009], 'skin',
         {f'hand_{sd}': 1}, seg=8, rings_per=2)
mirror(arm)

# ---- kaki, kaus kaki berenda, sepatu
def leg(s):
    sd = 'l' if s > 0 else 'r'
    x = s * 0.072
    tube(f'Leg_{s}', [(x, 0, 0.47), (x, 0, 0.26), (x, 0, 0.12)], [0.045, 0.036, 0.03], 'skin', [f'thigh_{sd}', f'calf_{sd}'], seg=14, rings_per=6)
    tube(f'Sock_{s}', [(x, 0, 0.17), (x, 0, 0.07)], [0.034, 0.032], 'white', [f'calf_{sd}', f'foot_{sd}'], seg=14, rings_per=3)
    torus(f'SockFrill_{s}', (x, 0, 0.17), 0.036, 0.014, 'white', {f'calf_{sd}': 1}, seg=28, rs=6)
    # sepatu sneaker putih membulat
    ellipsoid(f'Shoe_{s}', (x, -0.03, 0.045), (0.05, 0.085, 0.048), 'shoe', [f'foot_{sd}', f'ball_{sd}'], 20, 12,
              cut=lambda nx, ny, nz: nz < -0.55)
    tube(f'Sole_{s}', [(x, -0.03, 0.006), (x, -0.03, 0.02)], [0.052, 0.052], 'sole', [f'foot_{sd}', f'ball_{sd}'], seg=20,
         scale_xy=(1, 1.72), rings_per=1)
    torus(f'ShoeLace_{s}', (x, -0.065, 0.085), 0.012, 0.004, 'white', {f'foot_{sd}': 1}, seg=12, rs=4)
mirror(leg)

# ---- tas ransel pink
ellipsoid('Backpack', (0, 0.135, 0.67), (0.105, 0.055, 0.12), 'bag', {'spine_02': 1, 'spine_01': 0.0}, 24, 14)
ellipsoid('BackpackPocket', (0, 0.188, 0.63), (0.07, 0.022, 0.055), 'bow', {'spine_02': 1}, 16, 10)
mirror(lambda s: tube(f'Strap_{s}', [(s * 0.065, 0.1, 0.77), (s * 0.075, -0.04, 0.785), (s * 0.09, -0.075, 0.70), (s * 0.095, -0.06, 0.6)],
                      [0.012, 0.012, 0.012, 0.012], 'strap', ['spine_02', 'spine_01'], seg=8, scale_xy=(1, 0.4), rings_per=3))

# ================================================================ SKELETON (nama UE5 Mannequin)
B = {
    'pelvis': ((0, 0, 0.52), (0, 0, 0.60), None),
    'spine_01': ((0, 0, 0.60), (0, 0, 0.68), 'pelvis'),
    'spine_02': ((0, 0, 0.68), (0, 0, 0.775), 'spine_01'),
    'neck_01': ((0, 0, 0.775), (0, 0, 0.84), 'spine_02'),
    'head': ((0, 0, 0.84), (0, 0, 1.16), 'neck_01'),
    'ponytail_01': ((0.11, 0.115, 1.09), (0.155, 0.17, 1.02), 'head'),
    'ponytail_02': ((0.155, 0.17, 1.02), (0.168, 0.188, 0.88), 'ponytail_01'),
    'ponytail_03': ((0.168, 0.188, 0.88), (0.175, 0.17, 0.72), 'ponytail_02'),
}
for s, sd in ((1, 'l'), (-1, 'r')):
    B.update({
        f'clavicle_{sd}': ((s * 0.02, 0, 0.755), (s * 0.11, 0, 0.75), 'spine_02'),
        f'upperarm_{sd}': ((s * 0.11, 0, 0.75), (s * 0.235, 0, 0.645), f'clavicle_{sd}'),
        f'lowerarm_{sd}': ((s * 0.235, 0, 0.645), (s * 0.34, 0, 0.555), f'upperarm_{sd}'),
        f'hand_{sd}': ((s * 0.34, 0, 0.555), (s * 0.4, 0, 0.5), f'lowerarm_{sd}'),
        f'thigh_{sd}': ((s * 0.072, 0, 0.48), (s * 0.072, 0, 0.27), 'pelvis'),
        f'calf_{sd}': ((s * 0.072, 0, 0.27), (s * 0.072, 0, 0.075), f'thigh_{sd}'),
        f'foot_{sd}': ((s * 0.072, 0, 0.075), (s * 0.072, -0.07, 0.025), f'calf_{sd}'),
        f'ball_{sd}': ((s * 0.072, -0.07, 0.025), (s * 0.072, -0.115, 0.025), f'foot_{sd}'),
    })

arm_data = bpy.data.armatures.new('Adela_Skeleton')
rig = bpy.data.objects.new('root', arm_data)   # objek armature = tulang 'root' di UE
sc.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')
order = ['pelvis', 'spine_01', 'spine_02', 'neck_01', 'head', 'ponytail_01', 'ponytail_02', 'ponytail_03'] + \
        [f'{b}_{sd}' for sd in 'lr' for b in ('clavicle', 'upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball')]
for n in order:
    h, t, p = B[n]
    eb = arm_data.edit_bones.new(n); eb.head = V(*h); eb.tail = V(*t); eb.roll = 0
    if p:
        eb.parent = arm_data.edit_bones[p]
        eb.use_connect = (Vector(arm_data.edit_bones[p].tail) - eb.head).length < 1e-4 * S and n not in ('clavicle_l', 'clavicle_r', 'thigh_l', 'thigh_r', 'ponytail_01')
bpy.ops.object.mode_set(mode='OBJECT')

# ================================================================ SKINNING
def seg_dist(p, a, b):
    ab = b - a; t = max(0, min(1, (p - a).dot(ab) / ab.length_squared)); return (p - (a + ab * t)).length

for o, spec in PARTS:
    # bekukan transform lokal ke mesh
    o.data.transform(o.matrix_basis); o.matrix_basis = Matrix.Identity(4)
    if isinstance(spec, dict):
        for bn, w in spec.items():
            if w <= 0: continue
            vg = o.vertex_groups.get(bn) or o.vertex_groups.new(name=bn)
            vg.add(range(len(o.data.vertices)), w, 'REPLACE')
    else:
        vgs = {bn: o.vertex_groups.new(name=bn) for bn in spec}
        for v in o.data.vertices:
            p = v.co / S
            ws = {}
            for bn in spec:
                h, t, _ = B[bn]; d = seg_dist(p, Vector(h), Vector(t))
                ws[bn] = 1 / (d + 0.012) ** 4
            tot = sum(ws.values())
            for bn, w in ws.items():
                w /= tot
                if w > 0.02: vgs[bn].add([v.index], w, 'REPLACE')

for o, _ in PARTS:
    bpy.context.view_layer.objects.active = o
    m_ = o.modifiers.new('Sub', 'SUBSURF'); m_.levels = 1; m_.render_levels = 1
    if o.name.startswith(('Head','Skirt','Petticoat','SkirtStripe')): m_.uv_smooth = 'PRESERVE_CORNERS'
    bpy.ops.object.modifier_apply(modifier='Sub')
# gabung semua bagian menjadi satu skeletal mesh
bpy.ops.object.select_all(action='DESELECT')
for o, _ in PARTS: o.select_set(True)
body = PARTS[0][0]; bpy.context.view_layer.objects.active = body
bpy.ops.object.join()
body.name = 'Adela_Mesh'; body.data.name = 'Adela_Mesh'
bpy.ops.object.select_all(action='DESELECT')
body.parent = rig
mod = body.modifiers.new('Armature', 'ARMATURE'); mod.object = rig
# batasi 4 pengaruh per verteks & normalisasi (aman untuk UE/glTF)
bpy.context.view_layer.objects.active = body; body.select_set(True)
bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL', limit=4)
bpy.ops.object.vertex_group_normalize_all(group_select_mode='ALL', lock_active=False)
bpy.ops.object.select_all(action='DESELECT')

# ================================================================ ANIMASI
rig.animation_data_create()
pb = rig.pose.bones
for p in pb: p.rotation_mode = 'QUATERNION'
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))

def rot(bone, *pairs):
    """Rotasi bone dari sumbu dunia (ruang rest) — komposisi daftar (sumbu, derajat)."""
    b = rig.data.bones[bone]; R3 = b.matrix_local.to_3x3().inverted()
    q = Quaternion()
    for ax, deg in pairs:
        q = q @ Quaternion((R3 @ ax).normalized(), math.radians(deg))
    pb[bone].rotation_quaternion = q

def lift(z):  # naik-turun panggul (ruang lokal tulang pelvis: sumbu Y = atas)
    pb['pelvis'].location = Vector((0, z * S, 0))

def arms_down(extra_l=0, extra_r=0):
    rot('upperarm_l', (Y, 34 + extra_l)); rot('upperarm_r', (Y, -34 - extra_r))

def reset():
    for p in pb:
        p.rotation_quaternion = Quaternion(); p.location = Vector()

def bake(name, frames, fn, step=1):
    act = bpy.data.actions.new(name); act.use_fake_user = True
    rig.animation_data.action = act
    for f in range(0, frames + 1, step):
        reset(); fn(f / frames)
        for p in pb:
            p.keyframe_insert('rotation_quaternion', frame=f + 1)
            if p.name == 'pelvis': p.keyframe_insert('location', frame=f + 1)
    act.frame_range = (1, frames + 1)
    return act

TAU = 2 * math.pi
def hair(t, amp=6, spd=1):
    rot('ponytail_01', (X, amp * math.sin(TAU * t * spd))); rot('ponytail_02', (X, amp * 1.3 * math.sin(TAU * t * spd - 0.7)), (Y, amp * 0.5 * math.sin(TAU * t * spd)))
    rot('ponytail_03', (X, amp * 1.6 * math.sin(TAU * t * spd - 1.4)))

def idle(t):
    s = math.sin(TAU * t)
    lift(-0.004 * (1 - math.cos(TAU * t)) / 2)
    rot('spine_02', (X, 1.5 * s)); rot('head', (Y, 3 * math.sin(TAU * t)), (X, -2 + 1.5 * s))
    arms_down(2 * s, 2 * s); rot('lowerarm_l', (Y, 8)); rot('lowerarm_r', (Y, -8))
    hair(t, 3)

def gait(t, amp, lean, armamp, bob, elbow):
    s = math.sin(TAU * t); c = math.cos(TAU * t)
    lift(-bob * abs(c) + bob * 0.5)
    rot('pelvis', (Z, 6 * s * amp / 30)); rot('spine_01', (X, lean)); rot('spine_02', (Z, -9 * s * amp / 30))
    rot('head', (Z, 4 * s * amp / 30), (X, -lean * 0.6))
    for sd, sg in (('l', 1), ('r', -1)):
        ph = s * sg
        rot(f'thigh_{sd}', (X, -amp * ph))
        knee = max(0, -math.sin(TAU * t + (0 if sg > 0 else math.pi) + 0.9)) * amp * 1.6 + 4
        rot(f'calf_{sd}', (X, knee))
        rot(f'foot_{sd}', (X, -amp * 0.25 * ph))
        rot(f'upperarm_{sd}', (Y, sg * 36), (X, armamp * ph))
        rot(f'lowerarm_{sd}', (X, -elbow))
    hair(t, 8 + amp * 0.3, 2)

def walk(t): gait(t, 26, 3, 28, 0.018, 18)
def run(t): gait(t, 45, 12, 55, 0.035, 70)

def jump(t):
    # 0-0.25 jongkok, 0.25-0.75 melayang, 0.75-1 mendarat
    if t < 0.25: k = math.sin(t / 0.25 * math.pi / 2); h = -0.06 * k; air = 0
    elif t < 0.75: u = (t - 0.25) / 0.5; h = 0.32 * math.sin(u * math.pi) - 0.06 * (1 - min(1, u * 4)); k = max(0, 1 - u * 3); air = math.sin(u * math.pi)
    else: u = (t - 0.75) / 0.25; k = math.sin(u * math.pi) * 0.8; h = -0.05 * k; air = 0
    lift(h)
    for sd, sg in (('l', 1), ('r', -1)):
        rot(f'thigh_{sd}', (X, -50 * k - 25 * air)); rot(f'calf_{sd}', (X, 80 * k + 45 * air)); rot(f'foot_{sd}', (X, -30 * k + 20 * air))
        rot(f'upperarm_{sd}', (Y, sg * (45 - 110 * air)), (X, 25 * k)); rot(f'lowerarm_{sd}', (Y, sg * 15 * air))
    rot('spine_01', (X, 18 * k)); rot('head', (X, -14 * k - 6 * air))
    hair(t, 10 + 14 * air, 1)

def wave(t):
    idle(t)
    s = math.sin(TAU * t * 2)
    rot('upperarm_r', (Y, 75), (X, -15)); rot('lowerarm_r', (Y, 55)); rot('hand_r', (X, 25 * s))
    rot('head', (Z, -8), (Y, 6))
    rot('spine_02', (Y, -4 * math.sin(TAU * t)))

def swim(t):
    s = math.sin(TAU * t); c = math.cos(TAU * t)
    lift(-0.25)
    rot('pelvis', (X, 82), (Y, 8 * s))  # telungkup ke depan
    rot('head', (X, -62))               # wajah terangkat di atas air
    for sd, sg in (('l', 1), ('r', -1)):
        ph = TAU * t + (0 if sg > 0 else math.pi)
        rot(f'upperarm_{sd}', (X, -160 * (0.5 + 0.5 * math.sin(ph)) + 10), (Y, sg * 40))
        rot(f'lowerarm_{sd}', (X, -25 * max(0, math.cos(ph))))
        rot(f'thigh_{sd}', (X, 18 * math.sin(TAU * t * 3 + (0 if sg > 0 else math.pi))))
        rot(f'calf_{sd}', (X, 12 + 10 * math.sin(TAU * t * 3 + 1 + (0 if sg > 0 else math.pi))))
        rot(f'foot_{sd}', (X, 35))
    hair(t, 8, 1)


def shower(t):
    s = math.sin(TAU * t * 3)
    lift(-0.003 * (1 + math.sin(TAU * t)))
    rot('upperarm_l', (Y, -72), (X, -25)); rot('upperarm_r', (Y, 72), (X, -25))
    rot('lowerarm_l', (Y, -85 + 12 * s), (X, -10)); rot('lowerarm_r', (Y, 85 - 12 * s), (X, -10))
    rot('head', (X, 8 + 3 * s), (Z, 6 * math.sin(TAU * t))); rot('spine_02', (Z, 3 * math.sin(TAU * t)))
    hair(t, 4)

def wash(t):
    s = math.sin(TAU * t * 4)
    rot('upperarm_l', (X, -55), (Y, 45)); rot('upperarm_r', (X, -55), (Y, -45))
    rot('lowerarm_l', (X, -20), (Z, -45 + 10 * s)); rot('lowerarm_r', (X, -20), (Z, 45 + 10 * s))
    rot('hand_l', (Z, 15 * s)); rot('hand_r', (Z, -15 * s))
    rot('spine_01', (X, 8)); rot('head', (X, 14))
    hair(t, 2)

def sleep(t):
    b = math.sin(TAU * t)
    rot('pelvis', (X, -90))
    rot('spine_02', (X, 2 * b)); rot('head', (Z, 12), (X, -4))
    arms_down(8, 8); rot('lowerarm_l', (Y, 6)); rot('lowerarm_r', (Y, -6))
    rot('thigh_l', (Y, -3)); rot('thigh_r', (Y, 3)); rot('foot_l', (X, 35)); rot('foot_r', (X, 35))
    rot('ponytail_01', (X, -40)); rot('ponytail_02', (X, -30))

ANIMS = [('Adela_Idle', 60, idle), ('Adela_Walk', 30, walk), ('Adela_Run', 20, run),
         ('Adela_Jump', 36, jump), ('Adela_Wave', 48, wave), ('Adela_Swim', 40, swim), ('Adela_Mandi', 45, shower), ('Adela_CuciTangan', 30, wash), ('Adela_Tidur', 90, sleep)]
acts = [bake(n, f, fn) for n, f, fn in ANIMS]
rig.animation_data.action = acts[0]
reset()

# ================================================================ EXPORT
bpy.ops.object.select_all(action='DESELECT')
if UNIT == 'm':
    bpy.ops.wm.save_as_mainfile(filepath=OUT + 'Adela.blend')
    bpy.ops.export_scene.gltf(filepath=OUT + 'Adela.glb', export_format='GLB', export_animations=True,
                              export_animation_mode='ACTIONS', export_skins=True, export_apply=False,
                              export_force_sampling=True, export_yup=True)
else:
    common = dict(object_types={'ARMATURE', 'MESH'}, add_leaf_bones=False, primary_bone_axis='Y', secondary_bone_axis='X',
                  armature_nodetype='NULL', mesh_smooth_type='FACE', use_armature_deform_only=True,
                  apply_unit_scale=True, apply_scale_options='FBX_SCALE_NONE', path_mode='COPY', embed_textures=True,
                  axis_forward='-Y', axis_up='Z')
    # 1) mesh + skeleton + semua animasi
    bpy.ops.export_scene.fbx(filepath=OUT + 'Adela_SK.fbx', bake_anim=True, bake_anim_use_all_actions=True,
                             bake_anim_use_nla_strips=False, bake_anim_force_startend_keying=True, bake_anim_simplify_factor=0.0, **common)
    # 2) satu file per animasi (impor ke skeleton yang sama di UE5)
    os.makedirs(OUT + 'anims', exist_ok=True)
    for a in acts:
        for other in acts: other.use_fake_user = (other == a)
        rig.animation_data.action = a
        sc.frame_start, sc.frame_end = int(a.frame_range[0]), int(a.frame_range[1])
        c2 = dict(common); c2['object_types'] = {'ARMATURE'}
        bpy.ops.export_scene.fbx(filepath=OUT + f'anims/{a.name}.fbx', bake_anim=True, bake_anim_use_all_actions=False,
                                 bake_anim_use_nla_strips=False, bake_anim_force_startend_keying=True, bake_anim_simplify_factor=0.0, **c2)
print('SELESAI', UNIT, 'verts', len(body.data.vertices), 'bones', len(rig.data.bones), 'actions', [a.name for a in acts])

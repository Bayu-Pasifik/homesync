"""Soft goods: cushions, curtains and rugs."""
import math

import bmesh
import bpy
from mathutils import Matrix

from lib import box, box_uv, link


def cushion(name, size, loc, mat, rot=None, puff=0.35, col="room", uv=0.6):
    """Rounded, slightly inflated block."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=5, use_grid_fill=True)
    radius = min(size) * 0.42
    half = [s / 2 for s in size]
    for v in bm.verts:
        point = [v.co[i] * size[i] for i in range(3)]
        core = [max(-half[i] + radius, min(half[i] - radius, point[i])) for i in range(3)]
        delta = [point[i] - core[i] for i in range(3)]
        length = math.sqrt(sum(d * d for d in delta)) or 1.0
        co = [core[i] + delta[i] / length * min(radius, length) for i in range(3)]
        thin = min(range(3), key=lambda i: size[i])
        bulge = 1.0
        for i in range(3):
            if i != thin:
                bulge *= math.cos(max(-1.0, min(1.0, co[i] / half[i])) * math.pi / 2) ** 0.5 \
                    if abs(co[i]) < half[i] else 0.0
        co[thin] *= 1.0 + puff * bulge
        v.co = co
    if rot:
        bmesh.ops.rotate(bm, verts=bm.verts, matrix=rot)
    for face in bm.faces:
        face.smooth = True
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat)
    obj = link(bpy.data.objects.new(name, mesh), col)
    obj.location = loc
    bpy.context.view_layer.update()
    box_uv(obj, uv)
    return obj


def curtain(name, x, y0, y1, z0, z1, mat, origin_y, col="devices"):
    """Pleated curtain in the YZ plane. Origin sits on the fixed edge for opening."""
    cols, rows = 48, 6
    verts, faces = [], []
    for r in range(rows + 1):
        t = r / rows
        for c in range(cols + 1):
            s = c / cols
            pleat = math.sin(s * math.pi * 14) * (0.035 + 0.02 * (1 - t))
            verts.append((pleat, y0 + (y1 - y0) * s - origin_y, z0 + (z1 - z0) * t))
    for r in range(rows):
        for c in range(cols):
            a = r * (cols + 1) + c
            faces.append((a, a + 1, a + cols + 2, a + cols + 1))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.materials.append(mat)
    obj = link(bpy.data.objects.new(name, mesh), col)
    obj.location = (x, origin_y, 0)
    bpy.context.view_layer.update()
    box_uv(obj, 0.8)
    return obj


def rug(name, centre, size, field, border):
    x, y = centre
    box(f"{name}_border", (size[0], size[1], 0.014), (x, y, 0.007), border, bevel=0.006, uv=0.5)
    box(name, (size[0] - 0.22, size[1] - 0.22, 0.014), (x, y, 0.012), field, bevel=0.006, uv=0.7)


def tilt(axis, degrees):
    return Matrix.Rotation(math.radians(degrees), 3, axis)

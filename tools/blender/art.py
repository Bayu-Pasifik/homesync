"""Bright procedural artwork replacing the dark pictures of downloaded frames."""
import bmesh
import bpy
import numpy as np


from lib import flat

PALETTE = {
    "oak": (0.79, 0.64, 0.48), "sage": (0.56, 0.70, 0.60), "amber": (0.96, 0.70, 0.29),
    "clay": (0.80, 0.48, 0.36), "paper": (0.96, 0.93, 0.87), "sky": (0.66, 0.79, 0.86),
}


def _painting(index, size=256):
    """Soft arches, suns and bands in the site palette."""
    rng = np.random.default_rng(40 + index)
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32) / size
    img = np.ones((size, size, 3), np.float32) * PALETTE["paper"]
    names = ["sage", "oak", "amber", "clay", "sky"]
    rng.shuffle(names)
    horizon = rng.uniform(0.22, 0.38)
    img[yy < horizon] = PALETTE[names[0]]
    cx, radius = rng.uniform(0.3, 0.7), rng.uniform(0.18, 0.26)
    arch = ((np.hypot(xx - cx, yy - horizon - 0.2) < radius) & (yy >= horizon + 0.2)) | (
        (np.abs(xx - cx) < radius) & (yy >= horizon) & (yy < horizon + 0.2))
    img[arch] = PALETTE[names[1]]
    sun = np.hypot(xx - rng.uniform(0.2, 0.8), yy - rng.uniform(0.68, 0.82)) < rng.uniform(0.08, 0.14)
    img[sun] = PALETTE[names[2]]
    img += rng.normal(0, 0.012, (size, size, 1))
    rgba = np.ones((size, size, 4), np.float32)
    rgba[..., :3] = np.clip(img, 0, 1)
    out = bpy.data.images.new(f"art_{index}", size, size, alpha=True)
    out.pixels.foreach_set(rgba.ravel())
    out.pack()
    return out


def _material(index):
    mat = flat(f"art_{index}_mat", "#FFFFFF", rough=0.75)
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = _painting(index)
    shader = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    mat.node_tree.links.new(tex.outputs["Color"], shader.inputs["Base Color"])
    return mat


def hang(obj, index):
    """Give a placed picture frame its own painting and remove the dark glass pane."""
    obj.data = obj.data.copy()
    mesh = obj.data
    names = [m.name for m in mesh.materials]
    glass = {i for i, n in enumerate(names) if "glass" in n}
    art = next(i for i, n in enumerate(names) if "artwork" in n)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in glass], context="FACES")
    faces = [f for f in bm.faces if f.material_index == art]
    points = [v.co for f in faces for v in f.verts]
    # The picture plane is spanned by the two widest axes (height is always Z).
    spans = [max(p[i] for p in points) - min(p[i] for p in points) for i in range(2)]
    u = 0 if spans[0] >= spans[1] else 1
    u0, z0 = min(p[u] for p in points), min(p.z for p in points)
    du, dz = max(spans[u], 1e-4), max(max(p.z for p in points) - z0, 1e-4)
    layer = bm.loops.layers.uv.active
    for face in faces:
        for loop in face.loops:
            loop[layer].uv = ((loop.vert.co[u] - u0) / du, (loop.vert.co.z - z0) / dz)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials[art] = _material(index)


def light_screen(obj, fragment="screen"):
    """Turn a black device screen into a softly lit one."""
    mat = flat("screen_soft", "#9CC0F0", rough=0.2, emit="#8FB8F5", emit_strength=0.7)
    for i, material in enumerate(obj.data.materials):
        if fragment in material.name:
            obj.data.materials[i] = mat



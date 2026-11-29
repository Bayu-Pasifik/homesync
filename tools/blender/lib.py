"""Shared Blender helpers for the procedural HomeSync scene."""
import math
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

ROOT = Path(__file__).resolve().parents[2]
DOWNLOADS = ROOT / "assets-src" / "downloads"
BLEND_PATH = ROOT / "assets-src" / "homesync.blend"

# Room interior, metres. Blender axes: +X right, +Y back wall, +Z up.
HALF_W, HALF_D, HEIGHT, WALL = 3.5, 3.0, 3.0, 0.16
DOOR_X, DOOR_W, DOOR_H = -1.2, 1.05, 2.25
WIN_Y0, WIN_Y1, WIN_Z0, WIN_Z1 = -0.9, 1.9, 0.45, 2.5


def collection(name):
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(col)
    return col


def link(obj, col):
    collection(col).objects.link(obj)
    return obj


def _principled(mat):
    return next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")


def srgb(hex_code):
    channels = [int(hex_code[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels] + [1.0]


def flat(name, color, rough=0.5, metal=0.0, emit=None, emit_strength=0.0, alpha=1.0):
    mat = bpy.data.materials.get(name)
    if mat:
        return mat
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    node = _principled(mat)
    node.inputs["Base Color"].default_value = srgb(color)
    node.inputs["Roughness"].default_value = rough
    node.inputs["Metallic"].default_value = metal
    if emit:
        node.inputs["Emission Color"].default_value = srgb(emit)
        node.inputs["Emission Strength"].default_value = emit_strength
    if alpha < 1.0:
        node.inputs["Alpha"].default_value = alpha
        mat.surface_render_method = "BLENDED"
    return mat


def _recolor(img, tone, contrast):
    """Shift a texture to a target colour while keeping its grain (glTF safe)."""
    pixels = np.empty(img.size[0] * img.size[1] * 4, np.float32)
    img.pixels.foreach_get(pixels)
    pixels = pixels.reshape(-1, 4)
    target = np.array([int(tone[i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32)
    grain = pixels[:, :3] - pixels[:, :3].mean(axis=0)
    pixels[:, :3] = np.clip(target + grain * contrast, 0, 1)
    img.pixels.foreach_set(pixels.ravel())
    img.pack()


def pbr(name, texture, tone=None, contrast=1.0, size=1024, normal=0.6):
    """Material from a downloaded Poly Haven texture, optionally recoloured."""
    mat = bpy.data.materials.get(name)
    if mat:
        return mat
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = _principled(mat)

    def image(kind, data=False):
        img = bpy.data.images.load(str(DOWNLOADS / "textures" / texture / f"{kind}.jpg"))
        img.name = f"{name}_{kind}"
        if size < img.size[0]:
            img.scale(size, size)
            img.pack()
        if data:
            img.colorspace_settings.name = "Non-Color"
        node = nodes.new("ShaderNodeTexImage")
        node.image = img
        return node

    color = image("Diffuse")
    if tone:
        _recolor(color.image, tone, contrast)
    links.new(color.outputs["Color"], shader.inputs["Base Color"])
    links.new(image("Rough", True).outputs["Color"], shader.inputs["Roughness"])
    bump = nodes.new("ShaderNodeNormalMap")
    bump.inputs["Strength"].default_value = normal
    links.new(image("nor_gl", True).outputs["Color"], bump.inputs["Color"])
    links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    return mat


def box_uv(obj, metres=1.0):
    """World-scale box projection so textures keep a consistent size."""
    mesh = obj.data
    layer = mesh.uv_layers.active or mesh.uv_layers.new(name="UVMap")
    for poly in mesh.polygons:
        n = poly.normal
        axis = max(range(3), key=lambda i: abs(n[i]))
        u, v = [(1, 2), (0, 2), (0, 1)][axis]
        for li in poly.loop_indices:
            co = obj.matrix_world @ mesh.vertices[mesh.loops[li].vertex_index].co
            layer.data[li].uv = (co[u] / metres, co[v] / metres)


def _finish(name, bm, loc, mat, col, bevel, segments, uv):
    mesh = bpy.data.meshes.new(name)
    if bevel > 0:
        edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > 0.6]
        bmesh.ops.bevel(bm, geom=edges, offset=bevel, segments=segments, profile=0.6,
                        affect="EDGES", clamp_overlap=True)
    for face in bm.faces:
        face.smooth = True
    bm.to_mesh(mesh)
    bm.free()
    mesh.set_sharp_from_angle(angle=math.radians(50))
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    link(obj, col)
    if mat:
        mesh.materials.append(mat)
    bpy.context.view_layer.update()
    box_uv(obj, uv)
    return obj


def box(name, size, loc, mat, col="room", bevel=0.01, segments=2, uv=1.0, rot=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if rot:
        bmesh.ops.rotate(bm, verts=bm.verts, matrix=rot)
    return _finish(name, bm, loc, mat, col, min(bevel, min(size) * 0.45), segments, uv)


def cylinder(name, radius, depth, loc, mat, col="room", sides=24, bevel=0.005, axis="Z", top=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=sides, radius1=radius,
                          radius2=radius if top is None else top, depth=depth)
    if axis != "Z":
        rot = Matrix.Rotation(math.pi / 2, 3, "X" if axis == "Y" else "Y")
        bmesh.ops.rotate(bm, verts=bm.verts, matrix=rot)
    return _finish(name, bm, loc, mat, col, bevel, 2, 1.0)


def join(objects, name):
    """Merge objects into one, keeping the first object's origin."""
    base = objects[0]
    with bpy.context.temp_override(active_object=base, object=base,
                                   selected_editable_objects=objects):
        bpy.ops.object.join()
    base.name = base.data.name = name
    return base


def set_origin(obj, point):
    delta = Vector(point) - obj.location
    obj.data.transform(Matrix.Translation(-delta))
    obj.location = point


def triangles(objects):
    return sum(len(p.vertices) - 2 for o in objects if o.type == "MESH" for p in o.data.polygons)

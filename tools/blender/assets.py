"""Import downloaded models, shrink them to budget and place them."""
import math

import bmesh
import bpy
from mathutils import Matrix, Vector

from debrand import erase_logos
from lib import DOWNLOADS, collection, recolor, triangles

_cache = {}


def _bounds(obj):
    pts = [Vector(v.co) for v in obj.data.vertices]
    lo = Vector([min(p[i] for p in pts) for i in range(3)])
    hi = Vector([max(p[i] for p in pts) for i in range(3)])
    return lo, hi


def _load(model, tris, texture, pick):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(DOWNLOADS / "models" / model / f"{model}.gltf"))
    new = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in new if o.type == "MESH" and (pick is None or o.name in pick)]
    bpy.context.view_layer.update()
    for obj in meshes:
        world = obj.matrix_world.copy()
        obj.data = obj.data.copy()
        obj.parent = None
        obj.data.transform(world)
        obj.matrix_world = Matrix.Identity(4)
    base = meshes[0]
    # Joining deletes objects, so remember the leftovers by name first.
    leftovers = [o.name for o in new if o != base]
    if len(meshes) > 1:
        with bpy.context.temp_override(active_object=base, object=base,
                                       selected_editable_objects=meshes):
            bpy.ops.object.join()
    for name in leftovers:
        if name in bpy.data.objects:
            bpy.data.objects.remove(bpy.data.objects[name])
    erase_logos(model, base)
    _decimate(base, tris)
    base.data.validate()
    for slot in base.material_slots:
        for node in slot.material.node_tree.nodes:
            img = getattr(node, "image", None)
            if img and max(img.size) > texture:
                img.scale(texture, texture)
                img.pack()
    lo, hi = _bounds(base)
    base.data.transform(Matrix.Translation((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)))
    return base


def _retone(material, tone):
    shader = next(n for n in material.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    for link in shader.inputs["Base Color"].links:
        image = getattr(link.from_node, "image", None)
        if image:
            recolor(image, tone, 0.9)


def _decimate(obj, tris):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0002)
    bm.to_mesh(obj.data)
    bm.free()
    count = triangles([obj])
    if count <= tris:
        return
    modifier = obj.modifiers.new("decimate", "DECIMATE")
    modifier.ratio = tris / count
    modifier.use_collapse_triangulate = True
    depsgraph = bpy.context.evaluated_depsgraph_get()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(depsgraph),
                                           preserve_all_data_layers=True, depsgraph=depsgraph)
    obj.modifiers.clear()
    obj.data = mesh


def place(model, name, loc, turn=0.0, size=None, tris=4000, texture=512, pick=None, col="room",
          tones=None):
    """Place a model with its base centre at loc. `size` rescales the largest side (metres).

    Repeated placements share one mesh, so they are exported once. `tones` maps a material
    name fragment to a new colour.
    """
    key = (model, tuple(pick or ()))
    if key not in _cache:
        obj = _load(model, tris, texture, pick)
        for fragment, tone in (tones or {}).items():
            for slot in obj.material_slots:
                if fragment in slot.material.name:
                    _retone(slot.material, tone)
        for user in list(obj.users_collection):
            user.objects.unlink(obj)
        _cache[key] = obj.data
        bpy.data.objects.remove(obj)
    obj = bpy.data.objects.new(name, _cache[key])
    collection(col).objects.link(obj)
    obj.location = loc
    obj.rotation_euler.z = math.radians(turn)
    if size:
        lo, hi = _bounds(obj)
        obj.scale = (size / max(hi - lo),) * 3
    return obj

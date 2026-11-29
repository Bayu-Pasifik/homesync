"""Second UV set shared by every lightmapped object."""
import math

import bmesh
import bpy

from lib import HALF_D, HALF_W, HEIGHT, WALL

LAYER = "Lightmap"


def _drop_unseen(obj):
    """Delete shell faces nobody can see so they do not waste atlas space."""
    matrix = obj.matrix_world
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    edge_x, edge_y = HALF_W + WALL - 0.001, HALF_D + WALL - 0.001

    def hidden(face):
        points = [matrix @ v.co for v in face.verts]
        return (all(p.x > edge_x for p in points) or all(p.x < -edge_x for p in points)
                or all(p.y > edge_y for p in points)
                or all(p.z > HEIGHT + 0.07 for p in points) or all(p.z < -0.09 for p in points))

    bmesh.ops.delete(bm, geom=[f for f in bm.faces if hidden(f)], context="FACES")
    bm.to_mesh(obj.data)
    bm.free()


def unwrap(objects):
    for obj in objects:
        # Shared meshes need their own copy, each instance receives different light.
        if obj.data.users > 1:
            obj.data = obj.data.copy()
        if obj.name.startswith(("room_shell", "room_floor", "room_ceiling", "room_porch")):
            _drop_unseen(obj)
        layers = obj.data.uv_layers
        layer = layers.get(LAYER) or layers.new(name=LAYER)
        layers.active = layer
        layers[0].active_render = True
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.0,
                             area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(margin=0.0015, margin_method="FRACTION", rotate=True)
    bpy.ops.object.mode_set(mode="OBJECT")

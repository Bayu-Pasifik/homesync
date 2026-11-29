"""Daylight rig used for preview renders and for baking the lightmap."""
import math

import bpy
from mathutils import Vector

from lib import DOOR_X, HALF_D, HALF_W, HEIGHT, WIN_Y0, WIN_Y1, WIN_Z0, WIN_Z1, DOWNLOADS, link

WARM, SKY = (1.0, 0.86, 0.68), (0.90, 0.95, 1.0)


def _aim(obj, direction):
    obj.rotation_euler = Vector(direction).normalized().to_track_quat("-Z", "Y").to_euler()


def _area(name, loc, size, power, color, direction):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE"
    data.size, data.size_y = size
    data.energy, data.color = power, color
    obj = link(bpy.data.objects.new(name, data), "lights")
    obj.location = loc
    _aim(obj, direction)
    obj.visible_camera = False
    return obj


def build():
    scene = bpy.context.scene
    world = scene.world or bpy.data.worlds.new("world")
    scene.world = world
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    env = nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(str(DOWNLOADS / "hdri" / "lebombo_1k.hdr"))
    background = next(n for n in nodes if n.type == "BACKGROUND")
    links.new(env.outputs["Color"], background.inputs["Color"])
    background.inputs["Strength"].default_value = 1.0

    sun = bpy.data.lights.new("sun", "SUN")
    sun.energy, sun.color, sun.angle = 4.0, WARM, math.radians(3)
    sun_obj = link(bpy.data.objects.new("sun", sun), "lights")
    _aim(sun_obj, (-0.78, -0.12, -0.62))

    mid_y, mid_z = (WIN_Y0 + WIN_Y1) / 2, (WIN_Z0 + WIN_Z1) / 2
    _area("window_light", (HALF_W + 0.35, mid_y, mid_z), (WIN_Y1 - WIN_Y0, WIN_Z1 - WIN_Z0),
          220, SKY, (-1, 0, -0.05))
    _area("ceiling_fill", (-0.3, 0.0, HEIGHT - 0.04), (4.5, 3.5), 120, (1.0, 0.96, 0.91), (0, 0, -1))
    _area("entry_fill", (-1.0, -HALF_D + 0.12, 2.5), (2.4, 0.7), 26, WARM, (0.1, 1, -0.4))
    _area("porch_sky", (0.6, -HALF_D - 2.6, 2.9), (4.0, 2.0), 55, (1.0, 0.93, 0.82), (-0.2, 0.9, -0.75))
    _area("door_spill", (DOOR_X, -HALF_D - 0.9, 2.7), (1.2, 0.5), 8, WARM, (0, 0.2, -1))

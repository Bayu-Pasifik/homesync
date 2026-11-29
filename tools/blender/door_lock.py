"""Front door (dev_door) with the smart lock (dev_lock_01) and their clips."""
import math

import bpy

from anim import FPS, clip
from lib import DOOR_H, DOOR_W, DOOR_X, HALF_D, box, cylinder, flat, join, pbr, set_origin

THICK = 0.055
DOOR_Y = -HALF_D - 0.045
WIDTH, TALL = DOOR_W - 0.016, DOOR_H - 0.016
LOCK_X, LOCK_Z = WIDTH - 0.13, 1.08
UNLOCK_FRAMES, OPEN_FRAMES = FPS // 2, round(FPS * 1.2)


def attach(child, parent, local):
    child.parent = parent
    child.location = local
    return child


def _part(obj, name, origin=(0, 0, 0)):
    """Rename a freshly built object and move its origin to the given local point."""
    obj.name = obj.data.name = name
    set_origin(obj, origin)
    return obj


def _leaf(wood, metal):
    hinge = (DOOR_X - WIDTH / 2, DOOR_Y, 0.008)
    parts = [box("leaf", (WIDTH, THICK, TALL), (WIDTH / 2, 0, TALL / 2), wood, "devices",
                 bevel=0.006, uv=1.4)]
    for side in (-1, 1):
        for i, x in enumerate((0.14, 0.27, 0.40)):
            parts.append(box(f"leaf_rib_{side}_{i}", (0.045, 0.012, TALL - 0.28),
                             (x, side * (THICK / 2 + 0.004), TALL / 2), wood, "devices", bevel=0.004))
    for i, z in enumerate((0.25, 1.1, 1.95)):
        parts.append(cylinder(f"hinge_{i}", 0.012, 0.11, (0.004, THICK / 2, z), metal, "devices", sides=10))
    door = _part(join(parts, "dev_door"), "dev_door")
    door.location = hinge
    return door


def _exterior(shell, face, metal, led):
    front = -THICK / 2
    body = [box("lk_body", (0.095, 0.028, 0.31), (0, front - 0.014, 0.05), shell, "devices", bevel=0.013, segments=3),
            box("lk_screen", (0.07, 0.006, 0.12), (0, front - 0.029, 0.115), face, "devices", bevel=0.003)]
    key = flat("lock_key", "#DCE6F5", rough=0.3, emit="#BFD4FF", emit_strength=0.6)
    for row in range(4):
        for col in range(3):
            body.append(cylinder(f"lk_key_{row}{col}", 0.0058, 0.004,
                                 ((col - 1) * 0.021, front - 0.033, 0.155 - row * 0.027), key,
                                 "devices", sides=10, bevel=0.0, axis="Y"))
    body.append(cylinder("lk_reader", 0.026, 0.008, (0, front - 0.031, -0.062), metal, "devices",
                         sides=24, axis="Y"))
    interior = box("lk_inside", (0.085, 0.032, 0.24), (0, -front + 0.016, 0.02), shell, "devices", bevel=0.014, segments=3)
    lock = _part(join(body + [interior], "dev_lock_01"), "dev_lock_01")
    lamp = cylinder("lk_led", 0.0065, 0.006, (0, front - 0.034, 0.188), led, "devices", sides=12,
                    bevel=0.001, axis="Y")
    attach(_part(lamp, "dev_lock_led", (0, front - 0.034, 0.188)), lock, (0, front - 0.034, 0.188))
    return lock


def _moving(lock, metal, shell):
    front = -THICK / 2
    handles = []
    for side, depth in (("out", front - 0.052), ("in", -front + 0.052)):
        y_stem = depth + (0.012 if depth < 0 else -0.012)
        parts = [cylinder(f"hd_stem_{side}", 0.018, 0.05, (0, y_stem, -0.145), metal, "devices", axis="Y"),
                 box(f"hd_lever_{side}", (0.14, 0.018, 0.024), (-0.055, depth, -0.145), metal,
                     "devices", bevel=0.009, segments=3)]
        handle = _part(join(parts, f"dev_lock_handle_{side}"), f"dev_lock_handle_{side}", (0, depth, -0.145))
        handles.append(attach(handle, lock, (0, depth, -0.145)))
    knob_y = -front + 0.044
    knob = join([cylinder("kn_disc", 0.027, 0.022, (0, knob_y, 0.06), metal, "devices", axis="Y"),
                 box("kn_grip", (0.012, 0.018, 0.062), (0, knob_y + 0.014, 0.06), shell, "devices", bevel=0.005)],
                "dev_lock_knob")
    attach(_part(knob, "dev_lock_knob", (0, knob_y, 0.06)), lock, (0, knob_y, 0.06))
    bolt_x = WIDTH - LOCK_X
    bolt = box("bolt", (0.045, 0.022, 0.055), (bolt_x, 0, 0.06), metal, "devices", bevel=0.004)
    attach(_part(bolt, "dev_lock_bolt", (bolt_x, 0, 0.06)), lock, (bolt_x, 0, 0.06))
    return handles, knob, bolt


def _animate(door, handles, knob, bolt):
    end = UNLOCK_FRAMES
    clip(knob, "lock_unlock", "rotation_euler", {0: (0, 0, 0), end: (0, math.radians(90), 0)})
    x, y, z = bolt.location
    clip(bolt, "lock_unlock", "location", {0: (x, y, z), end: (x - 0.04, y, z)})
    for handle in handles:
        clip(handle, "lock_unlock", "rotation_euler",
             {0: (0, 0, 0), end - 6: (0, math.radians(-22), 0), end: (0, 0, 0)})
    clip(door, "door_open", "rotation_euler", {0: (0, 0, 0), OPEN_FRAMES: (0, 0, math.radians(98))})


def _glow():
    """Warm light leaking around the closed door; the app fades it out on opening."""
    mat = flat("door_glow", "#FFE2B0", emit="#FFB65C", emit_strength=5.0)
    y = DOOR_Y - THICK / 2 + 0.004
    x0, x1 = DOOR_X - DOOR_W / 2, DOOR_X + DOOR_W / 2
    strips = [box("glow_l", (0.008, 0.004, TALL), (x0 + 0.004, y, TALL / 2), mat, "devices", bevel=0.0),
              box("glow_r", (0.008, 0.004, TALL), (x1 - 0.004, y, TALL / 2), mat, "devices", bevel=0.0),
              box("glow_t", (DOOR_W, 0.004, 0.008), (DOOR_X, y, DOOR_H - 0.004), mat, "devices", bevel=0.0),
              box("glow_b", (DOOR_W, 0.004, 0.008), (DOOR_X, y, 0.01), mat, "devices", bevel=0.0)]
    join(strips, "dev_door_glow")


def build():
    bpy.context.scene.render.fps = FPS
    wood = pbr("door_oak", "oak_veneer_01", tone="#B98B5E", contrast=1.0, normal=0.5)
    metal = flat("metal_brushed", "#C9C4BA", rough=0.32, metal=0.9)
    shell = flat("lock_graphite", "#454C55", rough=0.38, metal=0.55)
    face = flat("lock_face", "#59636F", rough=0.12, metal=0.2)
    led = flat("lock_led", "#2F7BF6", rough=0.3, emit="#2F7BF6", emit_strength=3.0)
    door = _leaf(wood, metal)
    lock = attach(_exterior(shell, face, metal, led), door, (LOCK_X, 0, LOCK_Z))
    handles, knob, bolt = _moving(lock, metal, shell)
    _animate(door, handles, knob, bolt)
    _glow()

"""Devices that keep moving: security camera, robot vacuum and curtains."""
import math

import bpy

from anim import FPS, clip
from lib import HALF_D, HALF_W, HEIGHT, box, cylinder, flat
from rig import attach, part

D = "devices"
PATH_CENTRE, PATH_RADIUS = (-0.45, -0.88), (0.95, 0.42)
FLOOR = 0.02


def _cctv(white, metal, lens):
    x, y = HALF_W - 0.3, HALF_D - 0.3
    mount = [cylinder("cc_plate", 0.085, 0.025, (x, y, HEIGHT - 0.013), white, D, sides=24),
             cylinder("cc_stem", 0.018, 0.2, (x, y, HEIGHT - 0.12), metal, D, sides=10)]
    camera = part(mount, "dev_cctv_01", (x, y, HEIGHT))
    z = HEIGHT - 0.26
    # Built looking along -Y, then yawed towards the middle of the room.
    head = [box("cc_body", (0.13, 0.2, 0.11), (x, y - 0.02, z), white, D, bevel=0.045, segments=3),
            cylinder("cc_bezel", 0.046, 0.03, (x, y - 0.128, z), metal, D, sides=24, axis="Y"),
            cylinder("cc_lens", 0.03, 0.012, (x, y - 0.148, z), lens, D, sides=24, axis="Y"),
            cylinder("cc_led", 0.007, 0.006, (x + 0.042, y - 0.121, z + 0.034),
                     flat("device_led", "#2F7BF6"), D, sides=10, bevel=0.0, axis="Y")]
    swivel = part(head, "dev_cctv_head", (x, y, z))
    attach(swivel, camera, (0, 0, z - HEIGHT))
    yaw, tilt = math.radians(-46), math.radians(18)
    swivel.rotation_euler = (tilt, 0, yaw)
    sweep = math.radians(30)
    keys = {0: (tilt, 0, yaw), FPS * 2: (tilt, 0, yaw - sweep), FPS * 4: (tilt, 0, yaw),
            FPS * 6: (tilt, 0, yaw + sweep), FPS * 8: (tilt, 0, yaw)}
    clip(swivel, "cctv_pan_loop", "rotation_euler", keys)


def _vacuum(white, metal, lens):
    cx, cy = PATH_CENTRE
    body = [cylinder("vc_body", 0.17, 0.065, (0, 0, 0.045), white, D, sides=32, bevel=0.022),
            cylinder("vc_top", 0.115, 0.012, (0, 0, 0.083), metal, D, sides=32, bevel=0.004),
            cylinder("vc_lidar", 0.042, 0.028, (0, 0.045, 0.099), lens, D, sides=24, bevel=0.01),
            box("vc_bumper", (0.17, 0.02, 0.03), (0, -0.164, 0.045), lens, D, bevel=0.008),
            cylinder("vc_led", 0.011, 0.005, (0, -0.06, 0.092), flat("device_led", "#2F7BF6"), D,
                     sides=12, bevel=0.0)]
    robot = part(body, "dev_vacuum")
    steps, seconds = 16, 10
    positions, turns = {}, {}
    for i in range(steps + 1):
        a = math.tau * i / steps
        frame = round(FPS * seconds * i / steps)
        positions[frame] = (cx + PATH_RADIUS[0] * math.cos(a), cy + PATH_RADIUS[1] * math.sin(a), FLOOR)
        # The bumper (-Y) faces the direction of travel.
        dx, dy = -PATH_RADIUS[0] * math.sin(a), PATH_RADIUS[1] * math.cos(a)
        heading = math.atan2(dy, dx) + math.pi / 2
        while turns and heading < turns[max(turns)][2] - math.pi:
            heading += math.tau
        turns[frame] = (0, 0, heading)
    robot.location, robot.rotation_euler = positions[0], turns[0]
    clip(robot, "vacuum_loop", "location", positions, "LINEAR")
    track = robot.animation_data.nla_tracks["vacuum_loop"]
    action = track.strips[0].action
    slot = track.strips[0].action_slot
    # Rotation goes into the same action so one clip carries both.
    robot.animation_data.action = action
    robot.animation_data.action_slot = slot
    for frame, value in turns.items():
        robot.rotation_euler = value
        robot.keyframe_insert("rotation_euler", frame=frame)
    robot.animation_data.action = None
    for layer in action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for curve in bag.fcurves:
                    for point in curve.keyframe_points:
                        point.interpolation = "LINEAR"
    robot.location, robot.rotation_euler = positions[0], turns[0]
    dock = [box("vd_base", (0.2, 0.1, 0.02), (0.18, -HALF_D + 0.07, 0.01), white, D, bevel=0.008),
            box("vd_back", (0.2, 0.035, 0.11), (0.18, -HALF_D + 0.035, 0.055), white, D, bevel=0.014)]
    part(dock, "dev_vacuum_dock", (0.18, -HALF_D, 0))


def _curtains():
    """Clip starts closed and ends in the modelled, open position."""
    for name in ("dev_curtain_l", "dev_curtain_r"):
        curtain = bpy.data.objects[name]
        clip(curtain, "curtain_open", "scale", {0: (1, 2.05, 1), round(FPS * 1.5): (1, 1, 1)})


def build(white, metal, lens):
    _cctv(white, metal, lens)
    _vacuum(white, metal, lens)
    _curtains()

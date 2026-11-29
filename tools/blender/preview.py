"""Render review shots of assets-src/homesync.blend.

Usage: blender -b assets-src/homesync.blend --python tools/blender/preview.py -- <out_dir> [names]
"""
import sys
from pathlib import Path

import bpy
from mathutils import Vector

# name: (camera position, look-at point, focal length) in Blender axes.
SHOTS = {
    "entry": ((-1.1, -6.2, 1.55), (-1.1, -3.0, 1.2), 32),
    "wide": ((-1.5, -2.8, 1.65), (0.5, 1.5, 0.95), 20),
    "sofa": ((1.9, -1.7, 1.55), (-2.4, 0.9, 0.75), 24),
    "window": ((-2.2, -1.6, 1.55), (2.8, 1.0, 0.95), 24),
    "lamp": ((-1.0, 0.2, 1.5), (-3.0, 1.85, 1.2), 28),
    "cctv": ((0.9, -0.2, 1.55), (2.7, 2.6, 2.2), 26),
    "climate": ((-1.15, 0.65, 1.55), (-2.1, 2.95, 1.75), 26),
    "floor": ((1.8, 0.95, 1.75), (0.1, -0.75, 0.2), 28),
    "back": ((2.2, 2.0, 1.7), (-1.4, -2.6, 1.0), 22),
    "front": ((-2.0, 1.9, 1.65), (1.6, -2.7, 0.95), 22),
    "shelf": ((0.9, 0.9, 1.4), (2.2, 2.9, 1.1), 30),
    "lock": ((-0.35, -3.62, 1.3), (-0.86, -3.07, 1.08), 40),
}


def use_gpu(scene):
    prefs = bpy.context.preferences.addons["cycles"].preferences
    try:
        prefs.compute_device_type = "OPTIX"
        prefs.get_devices()
        for device in prefs.devices:
            device.use = device.type == "OPTIX"
        scene.cycles.device = "GPU"
    except TypeError:
        scene.cycles.device = "CPU"


def open_curtains():
    for name in ("dev_curtain_l", "dev_curtain_r"):
        curtain = bpy.data.objects.get(name)
        if curtain and curtain.animation_data:
            curtain.animation_data.use_nla = False
            curtain.scale = (1, 1, 1)


def main():
    args = sys.argv[sys.argv.index("--") + 1:]
    out = Path(args[0])
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    use_gpu(scene)
    scene.cycles.samples = 64
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = 960, 540
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = 0.1
    camera = bpy.data.objects.new("review_cam", bpy.data.cameras.new("review_cam"))
    scene.collection.objects.link(camera)
    scene.camera = camera
    open_curtains()
    for shot in args[1:] or SHOTS:
        name, _, frame = shot.partition("@")
        scene.frame_set(int(frame or 0))
        position, target, lens = SHOTS[name]
        camera.location = position
        camera.rotation_euler = (Vector(target) - Vector(position)).to_track_quat("-Z", "Y").to_euler()
        camera.data.lens = lens
        scene.render.filepath = str(out / f"{shot}.png")
        bpy.ops.render.render(write_still=True)
        print("rendered", shot)


if __name__ == "__main__":
    main()

"""Still images for the 2D fallback used when WebGL is not available.

Usage: blender -b assets-src/homesync.blend --python tools/blender/render_gallery.py
"""
import sys
from pathlib import Path

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.dont_write_bytecode = True
from preview import open_curtains, use_gpu  # noqa: E402

OUT = HERE.parents[1] / "public" / "images" / "gallery"
# id: (camera, target, focal length) in Blender axes.
SHOTS = {
    "intro": ((-1.5, -2.7, 1.65), (0.5, 1.5, 0.95), 20),
    "lamp": ((-1.0, 0.2, 1.5), (-3.05, 1.85, 1.15), 30),
    "motion": ((-0.7, 0.4, 1.9), (-3.4, -1.7, 1.4), 28),
    "thermostat": ((-1.2, 0.6, 1.6), (-2.1, 2.95, 1.8), 28),
    "cctv": ((0.8, -0.4, 1.55), (2.8, 2.6, 2.2), 28),
    "lock": ((-0.2, -1.4, 1.4), (-0.75, -3.0, 1.1), 30),
    "speaker": ((-0.2, 1.25, 1.3), (-0.95, 2.68, 0.85), 38),
    "vacuum": ((1.7, 0.7, 1.6), (-0.1, -0.9, 0.2), 30),
}

scene = bpy.context.scene
scene.render.engine = "CYCLES"
use_gpu(scene)
scene.cycles.samples = 96
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 960, 640
scene.view_settings.view_transform = "AgX"
scene.view_settings.exposure = 0.2
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 78
open_curtains()
camera = bpy.data.objects.new("gallery_cam", bpy.data.cameras.new("gallery_cam"))
scene.collection.objects.link(camera)
scene.camera = camera
OUT.mkdir(parents=True, exist_ok=True)
for name, (position, target, lens) in SHOTS.items():
    scene.frame_set(0)
    camera.location = position
    camera.rotation_euler = (Vector(target) - Vector(position)).to_track_quat("-Z", "Y").to_euler()
    camera.data.lens = lens
    scene.render.filepath = str(OUT / f"{name}.webp")
    bpy.ops.render.render(write_still=True)
    print("rendered", name)

# Social preview image.
position, target, lens = SHOTS["intro"]
camera.location = position
camera.rotation_euler = (Vector(target) - Vector(position)).to_track_quat("-Z", "Y").to_euler()
camera.data.lens = lens
scene.render.resolution_x, scene.render.resolution_y = 1200, 630
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 82
scene.render.filepath = str(OUT.parent / "og.jpg")
bpy.ops.render.render(write_still=True)
print("rendered og")

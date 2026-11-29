"""Render the front view of the smart lock used by the loader.

Usage: blender -b assets-src/homesync.blend --python tools/blender/render_loader.py
The orthographic frame is 0.5 m wide, centred on the lock body; Loader.tsx relies on it.
"""
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.dont_write_bytecode = True
from preview import use_gpu  # noqa: E402

OUT = HERE.parents[1] / "public" / "images" / "loader-lock.webp"
FRAME = 0.5

scene = bpy.context.scene
scene.frame_set(0)
lock = bpy.data.objects["dev_lock_01"]
bpy.context.view_layer.update()
centre = lock.matrix_world @ Vector((0, 0, 0.05))

camera = bpy.data.objects.new("loader_cam", bpy.data.cameras.new("loader_cam"))
scene.collection.objects.link(camera)
camera.data.type = "ORTHO"
camera.data.ortho_scale = FRAME
camera.location = (centre.x, centre.y - 1.2, centre.z)
camera.rotation_euler = (math.pi / 2, 0, 0)
scene.camera = camera

scene.render.engine = "CYCLES"
use_gpu(scene)
scene.cycles.samples = 192
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 720
scene.view_settings.view_transform = "AgX"
scene.view_settings.exposure = 0.1
OUT.parent.mkdir(parents=True, exist_ok=True)
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 86
scene.render.filepath = str(OUT)
bpy.ops.render.render(write_still=True)
reader = lock.matrix_world @ Vector((0, -0.058, -0.062))
led = bpy.data.objects["dev_lock_led"].matrix_world.translation
for name, point in (("reader", reader), ("led", led)):
    print(name, "x%", round(50 + (point.x - centre.x) / FRAME * 100, 2),
          "y%", round(50 - (point.z - centre.z) / FRAME * 100, 2))

"""Rebuild the whole scene from scripts and save assets-src/homesync.blend.

Usage: blender -b --factory-startup --python tools/blender/build.py
"""
import importlib
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
import lib  # noqa: E402

# Optional modules are added as the project grows.
MODULES = ["room_shell", "furniture", "plants", "decor", "door_lock", "devices", "lights"]

bpy.ops.wm.read_factory_settings(use_empty=True)
for name in MODULES:
    if (Path(__file__).resolve().parent / f"{name}.py").exists():
        importlib.import_module(name).build()
        print("built", name)

bpy.context.view_layer.update()
for col in bpy.context.scene.collection.children:
    print("triangles", col.name, lib.triangles(col.all_objects))
lib.BLEND_PATH.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(lib.BLEND_PATH), compress=True)
print("saved", lib.BLEND_PATH)

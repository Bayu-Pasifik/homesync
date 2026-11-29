"""Export assets-src/homesync.blend to public/models/{room,devices}.glb (Draco + WebP).

Usage: blender -b assets-src/homesync.blend --python tools/blender/export.py
"""
from pathlib import Path

import bpy

OUT = Path(__file__).resolve().parents[2] / "public" / "models"


def export(collection, filename, animated):
    scene = bpy.context.scene
    scene.frame_set(0)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in bpy.data.collections[collection].all_objects:
        obj.select_set(True)
    path = OUT / filename
    bpy.ops.export_scene.gltf(
        filepath=str(path), export_format="GLB", use_selection=True, export_yup=True,
        export_extras=True, export_cameras=False, export_lights=False,
        export_image_format="WEBP", export_image_quality=82,
        export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14, export_draco_normal_quantization=12,
        export_draco_texcoord_quantization=14,
        export_animations=animated, export_animation_mode="NLA_TRACKS",
        export_force_sampling=True,
    )
    print("exported", filename, round(path.stat().st_size / 1024), "KB")


OUT.mkdir(parents=True, exist_ok=True)
export("room", "room.glb", False)
export("entry", "entry.glb", True)
export("devices", "devices.glb", True)

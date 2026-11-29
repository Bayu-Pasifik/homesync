"""Bake static lighting (direct + indirect, no albedo) into one lightmap atlas.

Usage: blender -b assets-src/homesync.blend --python tools/blender/bake.py -- [size] [samples]
"""
import json
import sys
from pathlib import Path

import bpy
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.dont_write_bytecode = True
from lib import BLEND_PATH, ROOT  # noqa: E402
from preview import open_curtains, use_gpu  # noqa: E402
from uv_atlas import unwrap  # noqa: E402

# Foliage, self-lit and finely slatted objects keep image based lighting only.
SKIP = ("plant", "calathea", "anthurium", "decor_pot", "window_view", "window_glass",
        "tv_screen", "porch_lamp", "tv_cabinet", "sideboard")  # fine slats bleed
OUT = ROOT / "public" / "textures" / "lightmap.webp"
META = ROOT / "src" / "data" / "lightmap.json"


def targets():
    keep = []
    for obj in bpy.data.collections["room"].all_objects:
        skip = any(word in obj.name for word in SKIP) and not obj.name.endswith(("_pot", "_soil"))
        if obj.type == "MESH" and not skip:
            keep.append(obj)
    return keep


def still_life():
    """Open the curtains and hide what moves, so no shadow of it gets baked."""
    open_curtains()
    moving = [bpy.data.objects[name] for name in ("dev_vacuum", "dev_cctv_head")]
    for obj in moving:
        obj.hide_render = True
    return moving


def bake(objects, size, samples):
    image = bpy.data.images.new("lightmap_float", size, size, alpha=True, float_buffer=True)
    materials = {slot.material for obj in objects for slot in obj.material_slots}
    added = []
    for material in materials:
        nodes = material.node_tree.nodes
        node = nodes.new("ShaderNodeTexImage")
        node.image = image
        nodes.active = node
        added.append((nodes, node))
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    use_gpu(scene)
    scene.cycles.samples = samples
    scene.cycles.sample_clamp_indirect = 4.0
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, margin=6,
                        use_clear=True)
    for nodes, node in added:
        nodes.remove(node)
    return image


def encode(image, size):
    """Denoise gently, normalise to 8 bit sRGB and remember the scale."""
    pixels = np.empty(size * size * 4, np.float32)
    image.pixels.foreach_get(pixels)
    rgb = pixels.reshape(size, size, 4)[..., :3]
    covered = rgb.sum(axis=2, keepdims=True) > 0
    total, weight = np.zeros_like(rgb), np.zeros_like(rgb[..., :1])
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            k = (2 - abs(dx)) * (2 - abs(dy))
            shifted = np.roll(rgb, (dy, dx), (0, 1))
            mask = np.roll(covered, (dy, dx), (0, 1)) * k
            total += shifted * mask
            weight += mask
    rgb = np.where(covered, total / np.maximum(weight, 1), 0)
    scale = float(np.percentile(rgb[covered[..., 0]], 99.3))
    linear = np.clip(rgb / scale, 0, 1)
    srgb = np.where(linear <= 0.0031308, linear * 12.92, 1.055 * linear ** (1 / 2.4) - 0.055)
    out = bpy.data.images.new("lightmap", size, size, alpha=False)
    rgba = np.ones((size, size, 4), np.float32)
    rgba[..., :3] = srgb
    out.pixels.foreach_set(rgba.ravel())
    OUT.parent.mkdir(parents=True, exist_ok=True)
    out.file_format = "WEBP"
    out.save(filepath=str(OUT), quality=90)
    # three.js divides irradiance by pi, the bake already did.
    META.write_text(json.dumps({"intensity": round(scale * np.pi, 4)}) + "\n")
    print("lightmap", round(OUT.stat().st_size / 1024), "KB, scale", round(scale, 3))


def main():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    size = int(args[0]) if args else 2048
    samples = int(args[1]) if len(args) > 1 else 768
    bpy.context.scene.frame_set(0)
    glass = bpy.data.objects.get("room_window_glass")
    glass.hide_render = True
    moving = still_life()
    objects = targets()
    unwrap(objects)
    encode(bake(objects, size, samples), size)
    glass.hide_render = False
    for obj in moving:
        obj.hide_render = False
    for name in ("dev_curtain_l", "dev_curtain_r"):
        bpy.data.objects[name].animation_data.use_nla = True
    for obj in objects:
        obj.data.uv_layers.active_index = 0
        obj["lightmap"] = 1
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_PATH), compress=True)
    print("baked objects", len(objects))


if __name__ == "__main__":
    main()

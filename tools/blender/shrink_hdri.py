"""Make a 512 px copy of the HDRI for the web; it only drives soft reflections.

Usage: blender -b --factory-startup --python tools/blender/shrink_hdri.py
"""
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets-src" / "downloads" / "hdri" / "lebombo_1k.hdr"
TARGET = ROOT / "public" / "hdri" / "lebombo_512.hdr"

image = bpy.data.images.load(str(SOURCE))
image.scale(512, 256)
TARGET.parent.mkdir(parents=True, exist_ok=True)
image.filepath_raw = str(TARGET)
image.file_format = "HDR"
image.save()
print("saved", TARGET.name, round(TARGET.stat().st_size / 1024), "KB")

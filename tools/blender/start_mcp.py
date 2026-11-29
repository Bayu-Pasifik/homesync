"""Open Blender with the MCP for Blender addon enabled and its local server started.

Usage: blender.exe --python tools/blender/start_mcp.py
"""
import addon_utils
import bpy


def start_server():
    bpy.ops.blendermcp.start_server()
    return None


addon_utils.enable("blender_mcp_addon", default_set=False)
bpy.app.timers.register(start_server, first_interval=2.0)

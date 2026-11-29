"""Floor, ceiling, walls, window and porch of the living room."""
import bpy
import numpy as np

from lib import (DOOR_H, DOOR_W, DOOR_X, HALF_D, HALF_W, HEIGHT, WALL, WIN_Y0, WIN_Y1,
                 WIN_Z0, WIN_Z1, box, cylinder, flat, join, link, pbr)


def _slab(name, x0, x1, y0, y1, z0, z1, mat, uv=1.0, bevel=0.0):
    size = (x1 - x0, y1 - y0, z1 - z0)
    loc = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    return box(name, size, loc, mat, bevel=bevel, uv=uv)


def _walls(plaster, sage):
    w, d, t, h = HALF_W, HALF_D, WALL, HEIGHT
    door0, door1 = DOOR_X - DOOR_W / 2, DOOR_X + DOOR_W / 2
    parts = [
        _slab("wall_back", -w - t, w + t, d, d + t, 0, h, sage, 1.6),
        _slab("wall_left", -w - t, -w, -d, d, 0, h, plaster, 1.6),
        _slab("wall_right_a", w, w + t, -d, WIN_Y0, 0, h, plaster, 1.6),
        _slab("wall_right_b", w, w + t, WIN_Y1, d, 0, h, plaster, 1.6),
        _slab("wall_right_c", w, w + t, WIN_Y0, WIN_Y1, 0, WIN_Z0, plaster, 1.6),
        _slab("wall_right_d", w, w + t, WIN_Y0, WIN_Y1, WIN_Z1, h, plaster, 1.6),
        _slab("wall_front_a", -w - t, door0, -d - t, -d, 0, h, plaster, 1.6),
        _slab("wall_front_b", door1, w + t, -d - t, -d, 0, h, plaster, 1.6),
        _slab("wall_front_c", door0, door1, -d - t, -d, DOOR_H, h, plaster, 1.6),
    ]
    return join(parts, "room_shell")


def _trim(white, oak):
    w, d = HALF_W, HALF_D
    door0, door1 = DOOR_X - DOOR_W / 2, DOOR_X + DOOR_W / 2
    parts = [
        _slab("skirt_back", -w, w, d - 0.015, d, 0, 0.09, white, bevel=0.004),
        _slab("skirt_left", -w, -w + 0.015, -d, d, 0, 0.09, white, bevel=0.004),
        _slab("skirt_right", w - 0.015, w, -d, d, 0, 0.09, white, bevel=0.004),
        _slab("skirt_front_a", -w, door0 - 0.07, -d, -d + 0.015, 0, 0.09, white, bevel=0.004),
        _slab("skirt_front_b", door1 + 0.07, w, -d, -d + 0.015, 0, 0.09, white, bevel=0.004),
    ]
    for side, y0, y1 in (("in", -d, -d + 0.025), ("out", -d - WALL - 0.025, -d - WALL)):
        parts += [
            _slab(f"jamb_l_{side}", door0 - 0.07, door0, y0, y1, 0, DOOR_H + 0.07, oak, bevel=0.005),
            _slab(f"jamb_r_{side}", door1, door1 + 0.07, y0, y1, 0, DOOR_H + 0.07, oak, bevel=0.005),
            _slab(f"jamb_t_{side}", door0, door1, y0, y1, DOOR_H, DOOR_H + 0.07, oak, bevel=0.005),
        ]
    return join(parts, "room_trim")


def _slats(oak):
    """Vertical oak slats behind the TV break up the back wall."""
    parts = [_slab(f"slat_{i}", x, x + 0.055, HALF_D - 0.035, HALF_D, 0.09, HEIGHT - 0.02,
                   oak, bevel=0.008) for i, x in enumerate(np.arange(-1.55, 1.25, 0.11))]
    return join(parts, "room_slats")


def _window(white):
    x0, x1 = HALF_W + 0.03, HALF_W + 0.09
    parts = [
        _slab("win_sill", HALF_W - 0.12, HALF_W + WALL, WIN_Y0 - 0.05, WIN_Y1 + 0.05,
              WIN_Z0 - 0.05, WIN_Z0, white, bevel=0.01),
        _slab("win_top", x0, x1, WIN_Y0, WIN_Y1, WIN_Z1 - 0.06, WIN_Z1, white, bevel=0.006),
        _slab("win_bottom", x0, x1, WIN_Y0, WIN_Y1, WIN_Z0, WIN_Z0 + 0.06, white, bevel=0.006),
        _slab("win_transom", x0, x1, WIN_Y0, WIN_Y1, 1.98, 2.02, white, bevel=0.006),
    ]
    for i, y in enumerate(np.linspace(WIN_Y0, WIN_Y1, 4)):
        parts.append(_slab(f"win_mullion_{i}", x0, x1, max(WIN_Y0, y - 0.025),
                           min(WIN_Y1, y + 0.025), WIN_Z0, WIN_Z1, white, bevel=0.006))
    join(parts, "room_window_frame")
    glass = flat("glass", "#DCEBF2", rough=0.05, alpha=0.12)
    _slab("room_window_glass", HALF_W + 0.055, HALF_W + 0.06, WIN_Y0, WIN_Y1, WIN_Z0, WIN_Z1, glass)


def _view_image(width=512, height=384):
    """Soft daytime garden painted procedurally, so no external image is needed."""
    rng = np.random.default_rng(7)
    yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
    t = (yy / height)[..., None]
    img = np.array([0.80, 0.91, 0.98]) * (1 - t) + np.array([0.55, 0.76, 0.95]) * t
    greens = [(0.45, 0.62, 0.38), (0.56, 0.70, 0.42), (0.36, 0.52, 0.32), (0.70, 0.79, 0.52)]
    for i in range(420):
        cx, cy = rng.uniform(0, width), rng.uniform(0, height * 0.46) * rng.uniform(0.4, 1.0)
        r = rng.uniform(12, 46)
        mask = np.clip((r - np.hypot(xx - cx, yy - cy)) / 9, 0, 1)[..., None] * 0.85
        img = img * (1 - mask) + np.array(greens[i % 4]) * rng.uniform(0.9, 1.15) * mask
    rgba = np.ones((height, width, 4), np.float32)
    rgba[..., :3] = np.clip(img, 0, 1)
    out = bpy.data.images.new("window_view", width, height, alpha=True)
    out.pixels.foreach_set(rgba.ravel())
    out.pack()
    return out


def _picture(name, verts, strength):
    """Self-lit quad showing the painted garden."""
    mat = flat(f"{name}_mat", "#000000", rough=0.6)
    nodes = mat.node_tree.nodes
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.get("window_view") or _view_image()
    shader = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
    mat.node_tree.links.new(tex.outputs["Color"], shader.inputs["Emission Color"])
    shader.inputs["Emission Strength"].default_value = strength
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], [(0, 1, 2, 3)])
    uv = mesh.uv_layers.new(name="UVMap")
    for i, co in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))):
        uv.data[i].uv = co
    mesh.materials.append(mat)
    return link(bpy.data.objects.new(name, mesh), "room")


def painted_screen(name, centre, size):
    """TV wallpaper facing -Y, so the screen never reads as a black block."""
    (x, y, z), (w, h) = centre, size
    _picture(name, [(x - w / 2, y, z - h / 2), (x + w / 2, y, z - h / 2),
                    (x + w / 2, y, z + h / 2), (x - w / 2, y, z + h / 2)], 0.9)


def _backdrop():
    x = HALF_W + 0.75
    view = _picture("room_window_view", [(x, WIN_Y1 + 1.0, -0.2), (x, WIN_Y0 - 1.0, -0.2),
                                         (x, WIN_Y0 - 1.0, 3.4), (x, WIN_Y1 + 1.0, 3.4)], 2.6)
    # The backdrop must not block sunlight entering the window.
    view.visible_shadow = view.visible_diffuse = False


def _porch(oak, white):
    d = -HALF_D - WALL
    stone = flat("porch_stone", "#CFC6B8", rough=0.85)
    _slab("room_porch", -HALF_W - WALL, HALF_W + WALL, d - 2.6, d, -0.12, -0.005, stone, bevel=0.01)
    _slab("room_doormat", DOOR_X - 0.55, DOOR_X + 0.55, d - 0.75, d - 0.12, -0.005, 0.012,
          pbr("doormat", "rough_linen", tone="#B4946C", size=512), 0.35, bevel=0.005)
    planks = [_slab(f"porch_slat_{i}", x, x + 0.07, d - 0.04, d, 0.0, HEIGHT, oak, bevel=0.008)
              for i, x in enumerate(np.arange(DOOR_X + 0.75, DOOR_X + 2.05, 0.12))]
    join(planks, "room_porch_slats")
    _slab("room_porch_roof", -HALF_W - WALL, HALF_W + WALL, d - 0.7, d, HEIGHT - 0.06,
          HEIGHT + 0.08, white, bevel=0.02)
    glow = flat("porch_glow", "#FFF1D6", emit="#FFD28A", emit_strength=2.5)
    for i, x in enumerate((DOOR_X - 0.85, DOOR_X + 0.78)):
        cylinder(f"room_porch_lamp_{i}", 0.055, 0.28, (x, d - 0.07, 1.75), glow, bevel=0.02)


def build():
    floor = pbr("floor_oak", "wood_floor", tone="#C9A57E", contrast=0.8)
    plaster = pbr("wall_plaster", "white_plaster_02", tone="#EFE8DC", contrast=0.18, normal=0.25)
    sage = pbr("wall_sage", "white_plaster_02", tone="#AFC6B2", contrast=0.18, size=512, normal=0.25)
    ceiling = flat("ceiling_white", "#FBF8F2", rough=0.9)
    white = flat("trim_white", "#F6F2EA", rough=0.45)
    oak = pbr("oak", "oak_veneer_01", tone="#CDA57A", contrast=0.9, size=512, normal=0.4)
    _slab("room_floor", -HALF_W, HALF_W, -HALF_D - WALL, HALF_D, -0.1, 0.0, floor, 2.0)
    _slab("room_ceiling", -HALF_W - WALL, HALF_W + WALL, -HALF_D - WALL, HALF_D + WALL,
          HEIGHT, HEIGHT + 0.1, ceiling)
    _walls(plaster, sage)
    _trim(white, oak)
    _slats(oak)
    _window(white)
    _backdrop()
    _porch(oak, white)

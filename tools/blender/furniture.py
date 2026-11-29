"""Core furniture: sofa, coffee table, rug, TV unit, shelving, armchair, curtains."""
from assets import place
from lib import HALF_D, HALF_W, WIN_Y0, WIN_Y1, box, cylinder, flat, join, pbr
from room_shell import painted_screen
from soft import curtain, cushion, rug, tilt


def _sofa(fabric, legs):
    """Three seater against the left wall, facing +X."""
    x, y, length = -2.93, 0.35, 2.5
    parts = [box("sofa_base", (0.98, length, 0.22), (x, y, 0.23), fabric, bevel=0.05, segments=3, uv=0.6),
             box("sofa_back", (0.22, length, 0.52), (x - 0.38, y, 0.58), fabric, bevel=0.09, segments=3, uv=0.6)]
    for side in (-1, 1):
        parts.append(box(f"sofa_arm_{side}", (0.98, 0.2, 0.34), (x, y + side * (length / 2 - 0.1), 0.5),
                         fabric, bevel=0.085, segments=3, uv=0.6))
    seat = (length - 0.42) / 3
    for i in range(3):
        cy = y - (length - 0.42) / 2 + seat * (i + 0.5)
        parts.append(cushion(f"sofa_seat_{i}", (0.76, seat - 0.012, 0.18), (x + 0.1, cy, 0.42), fabric, puff=0.14))
        parts.append(cushion(f"sofa_rest_{i}", (0.2, seat - 0.03, 0.46), (x - 0.2, cy, 0.72), fabric,
                             rot=tilt("Y", -10), puff=0.3))
    join(parts, "furn_sofa")
    feet = [cylinder(f"sofa_leg_{i}", 0.028, 0.13, (x + dx, y + dy, 0.065), legs, sides=12, top=0.036)
            for i, (dx, dy) in enumerate(((-0.4, -1.15), (0.4, -1.15), (-0.4, 1.15), (0.4, 1.15)))]
    join(feet, "furn_sofa_legs")


def _cushions():
    sage = pbr("linen_sage", "rough_linen", tone="#8FB39A", size=512)
    amber = pbr("linen_amber", "rough_linen", tone="#E0A85A", size=512)
    ivory = pbr("linen_ivory", "rough_linen", tone="#EDE3D0", size=512)
    for i, (y, mat, lean, spin) in enumerate(((-0.62, sage, -18, 10), (-0.3, ivory, -22, -6),
                                              (1.3, amber, -20, -12))):
        cushion(f"decor_cushion_{i}", (0.13, 0.46, 0.42), (-2.89, y, 0.72), mat,
                rot=tilt("Z", spin) @ tilt("Y", lean), puff=0.8)
    box("decor_throw", (0.62, 0.42, 0.035), (-2.72, 0.98, 0.545), amber, bevel=0.015, uv=0.4)
    box("decor_throw_drop", (0.035, 0.42, 0.3), (-2.4, 0.98, 0.4), amber, bevel=0.015, uv=0.4)


def _tv_unit(dark):
    place("modern_wooden_cabinet", "furn_tv_cabinet", (-0.15, HALF_D - 0.31, 0), tris=4000, texture=1024,
          tones={"": "#9C7656"})
    y = HALF_D - 0.065
    box("furn_tv_body", (1.5, 0.045, 0.87), (-0.15, y, 1.45), dark, bevel=0.012)
    painted_screen("furn_tv_screen", (-0.15, y - 0.024, 1.45), (1.46, 0.83))


def _curtains():
    cloth = pbr("curtain_linen", "rough_linen", tone="#F3EBDD", contrast=0.55, size=512, normal=0.35)
    x = HALF_W - 0.17
    curtain("dev_curtain_l", x, WIN_Y1 - 0.32, WIN_Y1 + 0.36, 0.04, 2.68, cloth, WIN_Y1 + 0.36)
    curtain("dev_curtain_r", x, WIN_Y0 - 0.36, WIN_Y0 + 0.32, 0.04, 2.68, cloth, WIN_Y0 - 0.36)
    rail = flat("metal_brushed", "#B9B4AA", rough=0.35, metal=0.9)
    cylinder("furn_curtain_rail", 0.014, WIN_Y1 - WIN_Y0 + 0.9, (x, (WIN_Y0 + WIN_Y1) / 2, 2.71),
             rail, axis="Y", sides=12)


def build():
    fabric = pbr("sofa_linen", "rough_linen", tone="#E4D9C6", contrast=0.8, normal=0.8)
    oak = pbr("oak", "oak_veneer_01", tone="#CDA57A", contrast=0.9, size=512, normal=0.4)
    dark = flat("graphite", "#3A3F45", rough=0.35, metal=0.3)
    rug("furn_rug", (-1.45, 0.35), (2.5, 3.0),
        pbr("rug_wool", "rough_linen", tone="#D6C4A6", contrast=1.2, size=512, normal=1.0),
        pbr("rug_edge", "rough_linen", tone="#A9BDA9", size=512))
    _sofa(fabric, oak)
    _cushions()
    place("modern_coffee_table_01", "furn_coffee_table", (-1.45, 0.35, 0.019), tris=3600, texture=1024)
    _tv_unit(dark)
    place("wooden_display_shelves_01", "furn_shelves", (2.2, HALF_D - 0.22, 0), turn=-90, tris=3200)
    place("modern_arm_chair_01", "furn_armchair", (1.75, 0.55, 0), turn=-70, tris=4200, texture=1024,
          tones={"pillow": "#B97F55"})
    place("side_table_01", "furn_side_table_window", (2.75, -0.35, 0), turn=15, tris=1200)
    place("side_table_01", "furn_side_table_sofa", (-3.05, -1.35, 0), turn=90, tris=1200)
    cushion("furn_pouf", (0.58, 0.58, 0.34), (0.35, 1.45, 0.19),
            pbr("pouf_linen", "rough_linen", tone="#C98F5E", size=512, normal=0.8), puff=0.15)
    _curtains()

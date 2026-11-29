"""House plants indoors and on the porch."""
from assets import place
from lib import DOOR_X, HALF_D, WALL, cylinder, flat

PORCH_Y = -HALF_D - WALL - 0.42


def _potted(model, name, loc, size, pot, soil, tris, pick):
    """Single plant variant from a botany set, standing in a simple ceramic pot."""
    x, y, z = loc
    cylinder(f"{name}_pot", 0.17, 0.42, (x, y, z + 0.21), pot, sides=20, bevel=0.02, top=0.22)
    cylinder(f"{name}_soil", 0.19, 0.02, (x, y, z + 0.42), soil, sides=20, bevel=0.0)
    place(model, name, (x, y, z + 0.41), size=size, tris=tris, pick=pick)


def build():
    ceramic = flat("pot_ceramic", "#E8E1D4", rough=0.4)
    clay = flat("pot_clay", "#C98F6A", rough=0.75)
    soil = flat("pot_soil", "#6B5443", rough=1.0)
    # Large floor plants anchor the corners.
    place("potted_plant_01", "decor_plant_tall", (3.02, 2.5, 0), size=1.6, tris=6500)
    place("potted_plant_02", "decor_plant_front", (3.0, -1.55, 0), turn=40, size=1.05, tris=5000)
    place("potted_plant_01", "decor_plant_entry", (-3.02, -2.45, 0), turn=150, size=1.3, tris=6500)
    _potted("calathea_orbifolia_01", "decor_calathea", (-2.95, 2.45, 0), 0.75, ceramic, soil,
            2500, ["calathea_orbifolia_01_a"])
    _potted("anthurium_botany_01", "decor_anthurium", (1.4, 2.62, 0), 0.7, clay, soil,
            3000, ["anthurium_botany_01_a"])
    # Small pots on furniture.
    place("potted_plant_04", "decor_pot_sidetable", (-3.08, -1.42, 0.55), tris=1500)
    place("potted_plant_04", "decor_pot_cabinet", (0.85, HALF_D - 0.34, 0.68), turn=90, tris=1500)
    place("potted_plant_04", "decor_pot_window", (3.45, 0.9, 0.45), turn=200, tris=1500)
    # Porch greenery framing the front door.
    place("potted_plant_02", "porch_plant_left", (DOOR_X - 1.35, PORCH_Y, 0), size=1.1, tris=5000)
    place("potted_plant_01", "porch_plant_right", (DOOR_X + 1.2, PORCH_Y, 0), turn=70, size=1.4,
          tris=6500)

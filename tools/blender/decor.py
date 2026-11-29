"""Decoration that fills the foreground, middle and background layers."""
from art import hang, light_screen
from assets import place
from lib import HALF_D, HALF_W, HEIGHT, box, cylinder, flat, pbr
from props import book_row, book_stack, coat_stand, mug, remote

SHELF_X, SHELF_Y = 2.2, HALF_D - 0.22
SHELF_ROWS = (0.47, 0.84, 1.21, 1.57)
TABLE = (-1.45, 0.35, 0.41)


def _vase(index, loc, size=None, turn=0.0):
    name = f"decor_vase_{index}_{round(loc[0] * 100)}_{round(loc[1] * 100)}"
    place(f"ceramic_vase_0{index}", name, loc, turn=turn, size=size, tris=900, texture=256)


def _shelves():
    left, mid, right = SHELF_X - 0.5, SHELF_X - 0.16, SHELF_X + 0.19
    low, middle, high, top = SHELF_ROWS
    book_row("decor_books_a", (left, SHELF_Y, low), 0.3, seed=3)
    book_row("decor_books_b", (right, SHELF_Y, middle), 0.28, seed=5)
    book_row("decor_books_c", (mid, SHELF_Y, high), 0.28, seed=8)
    book_stack("decor_books_d", (SHELF_X, SHELF_Y, low), seed=4)
    book_stack("decor_books_e", (SHELF_X + 0.34, SHELF_Y, high), count=2, seed=9)
    _vase(1, (SHELF_X - 0.34, SHELF_Y, middle), size=0.3)
    _vase(4, (SHELF_X - 0.3, SHELF_Y, top), size=0.32)
    _vase(2, (SHELF_X + 0.32, SHELF_Y, top), size=0.24)
    photo = place("standing_picture_frame_01", "decor_frame_shelf", (SHELF_X, SHELF_Y - 0.05, middle),
                  turn=-90, tris=500, texture=256)
    hang(photo, 6)


def _coffee_table():
    x, y, z = TABLE
    ceramic = flat("pot_ceramic", "#E8E1D4", rough=0.4)
    graphite = flat("graphite", "#3A3F45", rough=0.35, metal=0.3)
    book_stack("decor_magazines", (x + 0.02, y + 0.36, z), count=3, size=(0.3, 0.22), seed=12)
    place("wooden_bowl_01", "decor_bowl", (x - 0.03, y - 0.02, z), tris=1000)
    laptop = place("classic_laptop", "decor_laptop", (x, y - 0.38, z), turn=100, size=0.4, tris=2600)
    light_screen(laptop)
    mug("decor_mug", (x + 0.17, y + 0.14, z), ceramic)
    remote("decor_remote", (x - 0.17, y + 0.18, z), graphite)


def _frame(model, name, loc, painting, turn=0.0, size=None):
    frame = place(model, name, loc, turn=turn, size=size, tris=500, texture=256)
    hang(frame, painting)


def _walls():
    tall, wide = "hanging_picture_frame_01", "hanging_picture_frame_02"
    for i, y in enumerate((-0.45, 1.2)):
        _frame(tall, f"decor_art_sofa_{i}", (-HALF_W + 0.025, y, 1.45), i, turn=90)
    _frame(wide, "decor_art_sofa_mid", (-HALF_W + 0.03, 0.38, 1.58), 2, turn=90, size=0.85)
    _frame(tall, "decor_art_back", (-2.45, HALF_D - 0.025, 1.3), 3)
    _frame(wide, "decor_art_front_0", (0.95, -HALF_D + 0.03, 1.38), 4, turn=180, size=0.95)
    _frame(wide, "decor_art_front_1", (2.25, -HALF_D + 0.03, 1.5), 5, turn=180, size=0.75)
    place("wall_clock", "decor_clock", (2.2, HALF_D - 0.04, 2.0), size=0.46, tris=1200)


def _entry_side(oak):
    """Sideboard along the front wall, visible when looking back at the door."""
    y = -HALF_D + 0.28
    place("modern_wooden_cabinet", "furn_sideboard", (1.45, y, 0), turn=180, size=1.9,
          tris=4000, texture=1024)
    top = 0.68 * 1.9 / 2.44
    _vase(3, (0.75, y, top))
    _vase(2, (1.0, y + 0.03, top))
    book_stack("decor_books_f", (1.55, y, top), seed=15)
    place("wicker_basket_01", "decor_basket", (2.05, y, top), tris=1500)
    coat_stand("furn_coat_stand", (-2.35, -HALF_D + 0.3, 0), oak)
    place("potted_plant_02", "decor_plant_corner", (3.0, -2.5, 0), turn=110, size=1.15, tris=5000)


def _hallway(oak):
    """Art, a key shelf and a plant beside the front door."""
    wall = -HALF_D
    _frame("hanging_picture_frame_01", "decor_art_hall", (-0.12, wall + 0.025, 1.38), 7, turn=180,
           size=0.78)
    box("furn_key_shelf", (0.5, 0.18, 0.045), (-0.14, wall + 0.09, 1.08), oak, bevel=0.012)
    place("potted_plant_04", "decor_pot_hall", (-0.3, wall + 0.1, 1.1), turn=40, tris=1200)
    _vase(2, (0.0, wall + 0.1, 1.1), size=0.2)
    stool = pbr("pouf_linen", "rough_linen", tone="#C98F5E", size=512, normal=0.8)
    box("furn_entry_bench", (0.55, 0.32, 0.12), (-0.14, wall + 0.22, 0.42), stool, bevel=0.05,
        segments=3)
    for dx in (-0.22, 0.22):
        box(f"furn_entry_bench_leg_{dx}", (0.04, 0.26, 0.37), (-0.14 + dx, wall + 0.22, 0.185), oak,
            bevel=0.01)


def build():
    oak = pbr("oak", "oak_veneer_01", tone="#CDA57A", contrast=0.9, size=512, normal=0.4)
    _shelves()
    _coffee_table()
    _walls()
    _entry_side(oak)
    _hallway(oak)
    place("modern_ceiling_lamp_01", "decor_ceiling_lamp", (-1.45, 0.35, HEIGHT - 0.7), size=0.7,
          tris=2000)
    # Foreground layer near the sofa and the window.
    _vase(4, (-3.06, -1.22, 0.55), size=0.28)
    _vase(1, (2.75, -0.35, 0.55), size=0.34)
    book_stack("decor_books_pouf", (0.35, 1.45, 0.37), count=2, seed=21)
    cylinder("decor_candle", 0.035, 0.1, (0.55, HALF_D - 0.35, 0.73),
             flat("candle_wax", "#F4E6CC", rough=0.5), sides=14)

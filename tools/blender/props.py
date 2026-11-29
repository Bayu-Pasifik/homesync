"""Small hand made props: books, mugs, remote and the coat stand."""
import numpy as np

from lib import box, cylinder, flat, join

COVERS = ("#C9A27A", "#8FB39A", "#E7DCCB", "#5F7C8A", "#C9765A", "#F5B24A")


def covers():
    return [flat(f"book_{i}", colour, rough=0.7) for i, colour in enumerate(COVERS)]


def book_row(name, start, width, depth=0.2, height=0.27, seed=1):
    """Upright books standing along +X from `start` (their front faces -Y)."""
    rng = np.random.default_rng(seed)
    mats = covers()
    x, y, z = start
    cursor, books = 0.0, []
    while cursor < width - 0.04:
        w = float(rng.uniform(0.024, 0.045))
        h = float(height * rng.uniform(0.72, 1.0))
        books.append(box(f"{name}_{len(books)}", (w - 0.003, depth, h), (x + cursor + w / 2, y, z + h / 2),
                         mats[int(rng.integers(len(mats)))], bevel=0.0))
        cursor += w
    return join(books, name)


def book_stack(name, base, count=3, size=(0.24, 0.18), seed=2):
    rng = np.random.default_rng(seed)
    mats = covers()
    x, y, z = base
    books = []
    for i in range(count):
        shrink = 1 - 0.09 * i
        offset = rng.uniform(-0.012, 0.012, 2)
        books.append(box(f"{name}_{i}", (size[0] * shrink, size[1] * shrink, 0.032),
                         (x + offset[0], y + offset[1], z + 0.017 + 0.033 * i),
                         mats[int(rng.integers(len(mats)))], bevel=0.003, segments=1))
    return join(books, name)


def mug(name, base, mat):
    x, y, z = base
    coffee = flat("coffee", "#7A5236", rough=0.25)
    parts = [cylinder(f"{name}_body", 0.04, 0.09, (x, y, z + 0.045), mat, sides=16, bevel=0.006),
             box(f"{name}_grip_v", (0.012, 0.012, 0.05), (x + 0.062, y, z + 0.047), mat, bevel=0.004),
             box(f"{name}_grip_t", (0.03, 0.012, 0.011), (x + 0.048, y, z + 0.068), mat, bevel=0.003),
             box(f"{name}_grip_b", (0.03, 0.012, 0.011), (x + 0.048, y, z + 0.027), mat, bevel=0.003),
             cylinder(f"{name}_drink", 0.033, 0.002, (x, y, z + 0.091), coffee, sides=16, bevel=0.0)]
    return join(parts, name)


def remote(name, base, mat):
    x, y, z = base
    body = box(name, (0.05, 0.17, 0.018), (x, y, z + 0.009), mat, bevel=0.007)
    button = flat("remote_button", "#2F7BF6", rough=0.4)
    dot = cylinder(f"{name}_dot", 0.009, 0.004, (x, y + 0.055, z + 0.019), button, sides=12, bevel=0.0)
    return join([body, dot], name)


def coat_stand(name, base, wood):
    x, y, z = base
    bag = flat("bag_sage", "#7E9F89", rough=0.85)
    coat = flat("coat_sand", "#C4A885", rough=0.9)
    parts = [cylinder(f"{name}_foot", 0.2, 0.03, (x, y, z + 0.015), wood, sides=20),
             cylinder(f"{name}_pole", 0.022, 1.75, (x, y, z + 0.9), wood, sides=12)]
    for i, (dx, dy, h) in enumerate(((0.09, 0, 1.7), (-0.09, 0, 1.62), (0, 0.09, 1.55))):
        parts.append(box(f"{name}_peg_{i}", (0.18 if dx else 0.026, 0.18 if dy else 0.026, 0.026),
                         (x + dx / 2, y + dy / 2, z + h), wood, bevel=0.008))
    stand = join(parts, name)
    box(f"{name}_coat", (0.1, 0.24, 0.72), (x + 0.12, y, z + 1.3), coat, bevel=0.045, segments=3)
    box(f"{name}_bag", (0.26, 0.11, 0.28), (x, y + 0.13, z + 1.12), bag, bevel=0.04, segments=3)
    return stand

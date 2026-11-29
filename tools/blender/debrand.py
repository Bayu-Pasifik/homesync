"""Paint over brand names printed on downloaded textures."""
import numpy as np

# model: rectangles (x0, y0, x1, y1) on the 1024 px diffuse map, origin top left.
MARKS = {
    "classic_laptop": [(456, 486, 508, 515), (567, 769, 600, 828), (255, 765, 292, 818),
                       (160, 848, 256, 986)],
    "wall_clock": [(246, 610, 314, 662)],
}


def erase_logos(model, obj):
    rectangles = MARKS.get(model)
    if not rectangles:
        return
    for slot in obj.material_slots:
        for node in slot.material.node_tree.nodes:
            image = getattr(node, "image", None)
            if image and "diff" in image.name:
                _fill(image, rectangles)


def _fill(image, rectangles):
    width, height = image.size
    pixels = np.empty(width * height * 4, np.float32)
    image.pixels.foreach_get(pixels)
    pixels = pixels.reshape(height, width, 4)
    scale = width / 1024
    for rectangle in rectangles:
        x0, y0, x1, y1 = (round(v * scale) for v in rectangle)
        rows = slice(height - y1, height - y0)
        # Fill with the typical colour of the frame just around the mark.
        outer = pixels[height - y1 - 3:height - y0 + 3, x0 - 3:x1 + 3, :3].copy()
        ring = np.ones(outer.shape[:2], bool)
        ring[3:-3, 3:-3] = False
        pixels[rows, x0:x1, :3] = np.median(outer[ring], axis=0)
    image.pixels.foreach_set(pixels.ravel())
    image.pack()

"""Lamp, motion sensor, thermostat with air conditioner, speaker and hub."""
import math

from anim import FPS, clip
from lib import HALF_D, HALF_W, box, cylinder, flat, pbr
from rig import attach, part
import devices_mobile

D = "devices"


def _lamp(white, metal):
    x, y = -3.18, 1.93
    pole = [cylinder("lp_base", 0.17, 0.035, (x, y, 0.018), metal, D, sides=24, bevel=0.012),
            cylinder("lp_pole", 0.016, 1.62, (x, y, 0.83), metal, D, sides=10),
            box("lp_arm", (0.42, 0.024, 0.024), (x + 0.2, y, 1.63), metal, D, bevel=0.01)]
    lamp = part(pole, "dev_lamp_01", (x, y, 0))
    shade = flat("lamp_shade", "#FBF1DC", rough=0.8, emit="#FFC774", emit_strength=0.6)
    bulb = flat("lamp_bulb", "#FFF4DE", rough=0.4, emit="#FFD590", emit_strength=2.0)
    hub = (x + 0.4, y, 1.63)
    pieces = [cylinder("lp_cord", 0.006, 0.08, (hub[0], y, 1.59), metal, D, sides=8),
              cylinder("lp_shade", 0.2, 0.2, (hub[0], y, 1.46), shade, D, sides=28, bevel=0.006, top=0.09),
              cylinder("lp_bulb", 0.075, 0.03, (hub[0], y, 1.352), bulb, D, sides=20, bevel=0.01)]
    head = part(pieces, "dev_lamp_head", hub)
    attach(head, lamp, (hub[0] - x, 0, hub[2]))
    clip(head, "lamp_on_01", "rotation_euler",
         {0: (0, 0, 0), 8: (0, math.radians(9), 0), 16: (0, math.radians(-5), 0), 24: (0, 0, 0)})


def _sensor(white, lens):
    x, y, z = -HALF_W + 0.03, -1.75, 2.2
    pieces = [box("ms_plate", (0.045, 0.11, 0.14), (x, y, z), white, D, bevel=0.018, segments=3),
              cylinder("ms_dome", 0.036, 0.045, (x + 0.036, y, z - 0.012), lens, D, sides=20,
                       bevel=0.018, axis="X"),
              cylinder("ms_led", 0.006, 0.006, (x + 0.026, y, z + 0.048),
                       flat("device_led", "#2F7BF6", emit="#2F7BF6", emit_strength=3.0), D,
                       sides=10, bevel=0.0, axis="X")]
    part(pieces, "dev_sensor_motion", (x, y, z))


def _thermostat(white, metal, screen):
    x, y, z = -1.85, HALF_D - 0.02, 1.45
    body = [cylinder("th_back", 0.105, 0.025, (x, y, z), white, D, sides=36, bevel=0.008, axis="Y")]
    thermostat = part(body, "dev_thermostat", (x, y, z))
    pieces = [cylinder("th_ring", 0.088, 0.035, (x, y - 0.028, z), metal, D, sides=36, bevel=0.007, axis="Y"),
              cylinder("th_face", 0.064, 0.006, (x, y - 0.048, z), screen, D, sides=36, bevel=0.0, axis="Y"),
              box("th_mark", (0.01, 0.006, 0.026), (x, y - 0.053, z + 0.043),
                  flat("device_led", "#2F7BF6"), D, bevel=0.002)]
    dial = part(pieces, "dev_thermostat_dial", (x, y - 0.03, z))
    attach(dial, thermostat, (0, -0.03, 0))
    clip(dial, "thermostat_dial", "rotation_euler",
         {0: (0, math.radians(-110), 0), FPS * 2: (0, math.radians(70), 0)})

    ax, ay, az = -2.45, HALF_D - 0.11, 2.58
    unit = [box("ac_body", (1.0, 0.22, 0.3), (ax, ay, az), white, D, bevel=0.05, segments=3),
            box("ac_vent", (0.86, 0.02, 0.05), (ax, ay - 0.105, az - 0.09), metal, D, bevel=0.006),
            cylinder("ac_led", 0.008, 0.006, (ax + 0.4, ay - 0.112, az + 0.02),
                     flat("device_led", "#2F7BF6"), D, sides=10, bevel=0.0, axis="Y")]
    ac = part(unit, "dev_ac", (ax, ay, az))
    flap = part([box("ac_flap_body", (0.86, 0.012, 0.075), (ax, ay - 0.115, az - 0.14), white, D, bevel=0.004)],
                "dev_ac_flap", (ax, ay - 0.115, az - 0.105))
    attach(flap, ac, (0, -0.115, -0.105))
    clip(flap, "thermostat_dial", "rotation_euler", {0: (0, 0, 0), FPS * 2: (math.radians(-48), 0, 0)})


def _speaker(metal):
    x, y, z = -0.95, HALF_D - 0.32, 0.68
    cloth = pbr("speaker_fabric", "rough_linen", tone="#8E9A9C", contrast=1.3, size=512)
    ring = flat("speaker_ring", "#2F7BF6", rough=0.3, emit="#2F7BF6", emit_strength=2.0)
    pieces = [cylinder("sp_body", 0.095, 0.2, (x, y, z + 0.11), cloth, D, sides=32, bevel=0.03),
              cylinder("sp_foot", 0.085, 0.016, (x, y, z + 0.008), metal, D, sides=32, bevel=0.004),
              cylinder("sp_ring", 0.062, 0.008, (x, y, z + 0.212), ring, D, sides=32, bevel=0.002),
              cylinder("sp_cap", 0.048, 0.01, (x, y, z + 0.214), metal, D, sides=32, bevel=0.002)]
    speaker = part(pieces, "dev_speaker", (x, y, z))
    keys = {0: (1, 1, 1), 5: (1.07, 1.07, 0.96), 10: (1, 1, 1), 15: (1.04, 1.04, 0.98),
            FPS: (1, 1, 1)}
    clip(speaker, "speaker_pulse_loop", "scale", keys)


def _hub(white):
    x, y, z = 0.42, HALF_D - 0.34, 0.68
    pieces = [box("hub_body", (0.2, 0.15, 0.045), (x, y, z + 0.023), white, D, bevel=0.02, segments=3),
              box("hub_led", (0.08, 0.004, 0.006), (x, y - 0.076, z + 0.022),
                  flat("device_led", "#2F7BF6"), D, bevel=0.001)]
    part(pieces, "dev_hub", (x, y, z))


def build():
    white = flat("device_white", "#F1EFEA", rough=0.42)
    metal = flat("metal_brushed", "#C9C4BA", rough=0.32, metal=0.9)
    lens = flat("device_lens", "#59636F", rough=0.1, metal=0.4)
    screen = flat("thermostat_screen", "#DDE9FB", rough=0.15, emit="#9CC0F8", emit_strength=0.8)
    _lamp(white, metal)
    _sensor(white, lens)
    _thermostat(white, metal, screen)
    _speaker(metal)
    _hub(white)
    devices_mobile.build(white, metal, lens)

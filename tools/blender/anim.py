"""Named animation clips: one NLA track per clip, merged by name on glTF export."""
import bpy

FPS = 30


def clip(obj, name, path, keys, interpolation="BEZIER"):
    """Animate obj.<path> with {frame: value} and push the action onto an NLA track."""
    rest = tuple(getattr(obj, path))
    data = obj.animation_data_create()
    action = bpy.data.actions.new(f"{name}.{obj.name}")
    data.action = action
    for frame, value in keys.items():
        setattr(obj, path, value)
        obj.keyframe_insert(path, frame=frame)
    for layer in action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for curve in bag.fcurves:
                    for point in curve.keyframe_points:
                        point.interpolation = interpolation
    slot = data.action_slot
    data.action = None
    track = data.nla_tracks.new()
    track.name = name
    placed = track.strips.new(name, 0, action)
    if slot:
        placed.action_slot = slot
    setattr(obj, path, rest)

"""Small helpers for devices made of a body and moving parts."""
from lib import join, set_origin


def part(objects, name, origin=(0, 0, 0)):
    """Join objects into one named part whose origin sits at `origin`."""
    obj = join(list(objects), name)
    obj.name = obj.data.name = name
    set_origin(obj, origin)
    return obj


def attach(child, parent, local):
    child.parent = parent
    child.location = local
    return child

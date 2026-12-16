"""Render a studio view of two printed 3.5 × 2 inch cards from flat trim artwork.
Run Blender headless, using --factory-startup and --python-exit-code 1.
"""

import argparse
import math
import random
import sys
from pathlib import Path

import bpy
from mathutils import Vector

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("front", type=Path)
parser.add_argument("back", type=Path)
parser.add_argument("output", type=Path)
parser.add_argument("--layout", choices=("portrait", "editorial", "wide"), default="editorial")
parser.add_argument("--width", type=int, default=2520)
parser.add_argument("--samples", type=int, default=64)
parser.add_argument("--metal", action="store_true", help="Use a Mac Metal GPU instead of the CPU.")
parser.add_argument("--blend", type=Path, help="Optional packed scene, including both images")
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :])
if args.blend and args.blend.suffix.lower() != ".blend":
    parser.error("Use a .blend extension for the optional project file.")
if args.width < 480 or args.samples < 1 or args.output.suffix.lower() != ".png":
    parser.error("Use a PNG output, width >=480 and at least 1 sample.")
for path in (args.front, args.back):
    if not path.is_file() or path.suffix.lower() != ".png":
        parser.error(f"Expected an existing PNG at {path}")
    if path.resolve() == args.output.resolve():
        parser.error("Do not overwrite your artwork.")

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = args.samples
scene.cycles.seed = 623
scene.cycles.max_bounces = 5
scene.cycles.diffuse_bounces = 3
scene.cycles.glossy_bounces = 2
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.008
scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.render.resolution_percentage = 100
scene.render.use_stamp_filename = False
scene.render.use_stamp_hostname = False
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_depth = "8"
scene.render.image_settings.compression = 30
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.view_settings.exposure = 0.055
scene.render.filepath = str(args.output.resolve())
scene.unit_settings.system = "METRIC"
scene.unit_settings.length_unit = "MILLIMETERS"
if args.metal:
    preferences = bpy.context.preferences.addons["cycles"].preferences
    preferences.compute_device_type = "METAL"
    for device in preferences.get_devices_for_type("METAL"):
        device.use = device.type == "METAL"
    scene.cycles.device = "GPU"

MM = 0.001
W, H, T = 88.9, 50.8, 0.46
rng = random.Random(2751)


def point(xyz):
    return Vector(xyz) * MM


def rgba(hex_value):
    def channel(x):
        v = x / 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

    return tuple(channel(int(hex_value[i : i + 2], 16)) for i in (0, 2, 4)) + (1.0,)


def create(name, data):
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    return obj


def material(name, solid, rough, spec, art=None, is_base=False):
    mat = bpy.data.materials.new(name)

    nodes, wire = mat.node_tree.nodes, mat.node_tree.links.new
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Specular IOR Level"].default_value = spec

    def node(type_name, x, y):
        obj = nodes.new(type_name)
        obj.location = (x, y)
        return obj

    if art:
        tex = node("ShaderNodeTexImage", -1100, 480)
        image = bpy.data.images.load(str(art.resolve()))
        w, h = image.size
        if abs(w / h - W / H) > 0.002:
            raise ValueError(f"Expected 7:4 trim artwork. Got {w} × {h} at {art}.")
        tex.image = image
        nodes.active = tex
        tex.interpolation = "Linear"
        tex.extension = "EXTEND"
        print_layer = node("ShaderNodeMixRGB", -760, 480)
        print_layer.inputs[1].default_value = rgba("f8f6ed")
        wire(tex.outputs["Alpha"], print_layer.inputs[0])
        wire(tex.outputs["Color"], print_layer.inputs[2])
        base = print_layer.outputs[0]
    else:
        value = node("ShaderNodeRGB", -800, 480)
        value.outputs[0].default_value = rgba(solid)
        base = value.outputs[0]

    coords = node("ShaderNodeTexCoord", -1490, -190)

    def grain(scale, detail, y):
        item = node("ShaderNodeTexNoise", -1230, y)
        item.inputs["Scale"].default_value = 1000 / scale
        item.inputs["Detail"].default_value = detail
        item.inputs["Roughness"].default_value = 0.64
        wire(coords.outputs["Object"], item.inputs["Vector"])
        return item.outputs["Fac"]

    def combine(a, b, weight, y):
        mix = node("ShaderNodeMixRGB", -650, y)
        mix.blend_type = "MIX"
        mix.inputs[0].default_value = weight
        wire(a, mix.inputs[1])
        wire(b, mix.inputs[2])
        return mix.outputs[0]

    fine = grain(0.27 if is_base else 0.19, 2.0, -220)
    middle = grain(1.44 if is_base else 0.50, 3.0, -540)
    fibers = combine(fine, middle, 0.36, -220)
    if is_base:
        stone = grain(6.5, 5.0, -860)
        fibers = combine(fibers, stone, 0.30, -470)
        dots = node("ShaderNodeTexVoronoi", -1220, -1190)
        dots.inputs["Scale"].default_value = 806.0
        wire(coords.outputs["Object"], dots.inputs["Vector"])
        pores = node("ShaderNodeValToRGB", -880, -1160)
        pores.color_ramp.elements[0].position = 0.043
        pores.color_ramp.elements[1].position = 0.174
        pores.color_ramp.interpolation = "EASE"
        wire(dots.outputs["Distance"], pores.inputs[0])
        grain_mix = node("ShaderNodeMixRGB", -596, -810)
        grain_mix.blend_type = "MULTIPLY"
        grain_mix.inputs[0].default_value = 0.50
        wire(fibers, grain_mix.inputs[1])
        wire(pores.outputs[0], grain_mix.inputs[2])
        fibers = grain_mix.outputs[0]
    bump = node("ShaderNodeBump", -280, -180)
    bump.inputs["Strength"].default_value = 0.72 if is_base else 0.41
    bump.inputs["Distance"].default_value = (0.066 if is_base else 0.023) * MM
    wire(fibers, bump.inputs["Height"])
    wire(bump.outputs["Normal"], bsdf.inputs["Normal"])

    shade = node("ShaderNodeMixRGB", -400, 400)
    shade.blend_type = "MULTIPLY"
    shade.inputs[0].default_value = 0.56 if is_base else 0.112
    wire(base, shade.inputs[1])
    wire(fibers, shade.inputs[2])
    wire(shade.outputs[0], bsdf.inputs["Base Color"])
    return mat


table = material("Limestone • matte ground", "cac5b7", 0.86, 0.1, is_base=True)
stock = material("Stock • uncoated edge", "ede7d6", 0.87, 0.15)
front = material("Ink • front", "", 0.84, 0.105, art=args.front)
back = material("Ink • reverse", "", 0.84, 0.105, art=args.back)

bpy.ops.mesh.primitive_plane_add(size=2.0, location=(0.0, 0.0, 0.0))
ground = bpy.context.object
ground.name = "Stone"
ground.data.materials.append(table)


def card_mesh(name, top, underside):
    mesh = bpy.data.meshes.new(name)
    vertices = [
        (x * W * MM / 2, y * H * MM / 2, z * T * MM / 2)
        for z in (-1, 1)
        for x, y in [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    ]
    mesh.from_pydata(
        vertices,
        [],
        [(3, 2, 1, 0), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7)],
    )
    mesh.materials.append(stock)
    mesh.materials.append(top)
    mesh.materials.append(underside)
    mesh.polygons[0].material_index = 2
    mesh.polygons[5].material_index = 1
    uv = mesh.uv_layers.new(name="Trim")
    for loop in mesh.loops:
        x, y, z = vertices[loop.vertex_index]
        if z < 0:
            x *= -1
        uv.data[loop.index].uv = (x / (W * MM) + 0.5, y / (H * MM) + 0.5)
    mesh.update()
    return mesh


front_up = card_mesh("Front up", front, back)
back_up = card_mesh("Back up", back, front)


def stack(name, mesh, x, y, degrees, count):
    for i in range(count):
        top = i == count - 1
        piece = create(f"{name} {i + 1:02d}", mesh)
        dx, dy, angle = (
            (0.0, 0.0, 0.0) if top else (rng.gauss(0, 0.11), rng.gauss(0, 0.12), rng.gauss(0, 0.20))
        )
        piece.location = point((x + dx, y + dy, T * 0.5 + i * (T + 0.005)))
        piece.rotation_euler.z = math.radians(degrees + angle)
        edge = piece.modifiers.new("Cut edge", "BEVEL")
        edge.width = 0.061 * MM
        edge.segments = 3
        edge.harden_normals = True
        edge.material = 0
        piece.modifiers.new("Faces", "WEIGHTED_NORMAL")


def light(name, kind, where, watts, color):
    data = bpy.data.lights.new(name, kind)
    obj = create(name, data)
    obj.location = point(where)
    obj.rotation_euler = (-obj.location).to_track_quat("-Z", "Y").to_euler()
    data.energy = watts
    data.color = color
    return data


world = bpy.data.worlds.new("Daylight")

world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.785, 0.88, 1.0, 1.0)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.25
scene.world = world
sun = light("Late morning • west window", "SUN", (-164, 127, 166), 3.04, (1.0, 0.948, 0.885))
sun.angle = math.radians(8.5)
fill = light("Skylight • bounce", "AREA", (80, -105, 235), 0.173, (0.86, 0.931, 1.0))
fill.shape = "RECTANGLE"
fill.size = 0.40
fill.size_y = 0.34


def cast_shadow_only(obj):
    obj.visible_camera = False
    obj.visible_diffuse = False
    obj.visible_glossy = False
    obj.display_type = "WIRE"


def flag(shadow_x, shadow_y, w, h, angle):
    z = 128
    bpy.ops.mesh.primitive_plane_add(
        size=1.0, location=point((shadow_x - 164 / 166 * z, shadow_y + 127 / 166 * z, z))
    )
    obj = bpy.context.object
    obj.name = "Window • flag"
    obj.scale = (w * MM, h * MM, 1)
    obj.rotation_euler.z = math.radians(angle)
    cast_shadow_only(obj)


flag(117, 48, 99, 275, 40)
flag(-138, -78, 132, 290, 40)


def leaf(x, y, z, size, width, degrees):
    if x < 0:
        x -= 16 if args.layout == "portrait" else 6
        y -= 5
        width *= 0.82
    verts = []
    for side in [-1, 1]:
        for j in range(13) if side == -1 else range(1, 12):
            t = (j if side == -1 else 12 - j) / 12
            curve = (math.sin(math.pi * t) ** 0.81) * (1.26 - 0.66 * t)
            coords = (
                t * size,
                curve * width * side * 0.5 + math.sin(math.pi * 0.65 * t) * width * 0.57,
                0.0,
            )
            verts.append(point(coords))
    mesh = bpy.data.meshes.new("Leaf")
    mesh.from_pydata(verts, [], [tuple(range(len(verts)))])
    obj = create("Window • leaf", mesh)
    obj.location = point((x - 164 / 166 * z, y + 127 / 166 * z, z))
    obj.rotation_euler.z = math.radians(degrees)
    cast_shadow_only(obj)


for tile in [
    (-103, -77, 23, 58, 2, 43),
    (-92, -70, 21, 39, 10, 78),
    (-92, -68, 20, 38, 8, 17),
    (-81, -59, 20, 34, 7, 74),
    (-81, -57, 20, 42, 7, 9),
    (-72, -50, 19, 37, 8, 40),
    (-69, -49, 21, 30, 9, 64),
    (-63, -44, 19, 30, 8, 15),
    (-79, -88, 24, 46, 8, 30),
    (-67, -83, 25, 35, 7, 18),
    (-67, -83, 20, 42, 9, 46),
    (109, 69, 45, 51, 12, 205),
    (98, 76, 36, 49, 8, 224),
    (86, 77, 32, 31, 10, 210),
]:
    leaf(*tile)

if args.layout == "portrait":
    ratio, span, tilt = 4 / 5, 125, 17
    stack("Front", front_up, -7, 33, 5.5, 15)
    stack("Back", back_up, 8, -34, -3, 1)
elif args.layout == "wide":
    ratio, span, tilt = 16 / 9, 226, 19
    stack("Front", front_up, -51, 14, 6.5, 16)
    stack("Back", back_up, 51, -13, -4, 1)
else:
    ratio, span, tilt = 6 / 5, 174, 19
    stack("Front", front_up, -22, 32.7, 6, 16)
    stack("Back", back_up, 22, -32.7, -3, 1)
scene.render.resolution_x = args.width
scene.render.resolution_y = round(args.width / ratio)
lens = bpy.data.cameras.new("Macro 105mm")
cam = create("Camera", lens)
scene.camera = cam
lens.type = "PERSP"
lens.sensor_fit = "HORIZONTAL"
lens.lens = 105
lens.clip_start = 0.004
lens.clip_end = 30
distance = span * lens.lens / lens.sensor_width
a = math.radians(tilt)
target = point((0.0, 0.0, 3.0))
cam.location = target + point((0.0, -distance * math.sin(a), distance * math.cos(a)))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
lens.dof.use_dof = False

if args.blend:
    # Keep a portable scene. The packed files supply all external artwork.
    scene.render.filepath = "//" + args.output.name
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            area.spaces.active.region_3d.view_perspective = "CAMERA"
            area.spaces.active.clip_start = 0.001
            area.spaces.active.overlay.show_overlays = False
            area.spaces.active.shading.color_type = "TEXTURE"
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = cam
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(args.blend.resolve()))
    scene.render.filepath = str(args.output.resolve())
bpy.ops.render.render(write_still=True)

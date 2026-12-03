"""Render the landing page's assembly studies.

Each study is a small sculpture of the same five solids (box, drum, sphere,
arch, stair) in four token colors, lit and framed identically, on a
transparent background. The page draws the indigo grid behind them.

Studies 1-3 (Interlock, Ascent, Counterweight) are the Blocks Sites v1 scenes
(21215f19 reference/art/render.py), rendered there and kept as delivered.
Studies 4-32 extend them with the same materials, lights and camera angle,
each zoomed (at most by a third) and centered to fill the frame as the
Sites studies do.

Usage, with Blender or its Python module (pip install bpy, Python 3.11):

    blender -b -P apps/docs/art/studies.py -- OUT [FIRST-LAST]
    python apps/docs/art/studies.py -- OUT [FIRST-LAST]

Writes OUT/study-N.png, and OUT/study-N.webp when Pillow is available.
--measure prints each study's extent in the frame instead of rendering.
"""
import bpy, math, os, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from math import cos, sin, pi

args = sys.argv[sys.argv.index('--') + 1:]
measure = '--measure' in args
args = [a for a in args if a != '--measure']
out = os.path.abspath(args[0])
first_index, last_index = (int(n) for n in (args[1] if len(args) > 1 else '1-32').split('-'))
os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 40
scene.cycles.use_denoising = False
scene.render.resolution_x = 960
scene.render.resolution_y = 760
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'Standard'
scene.world = bpy.data.worlds.new('Softbox')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (.61, .69, .86, 1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value = .46


def linear(x):
    x = x / 255
    return x / 12.92 if x < .04045 else ((x + .055) / 1.055) ** 2.4


def material(name, hexcolor):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bs = m.node_tree.nodes.get("Principled BSDF")
    bs.inputs['Base Color'].default_value = tuple(linear(int(hexcolor[i:i + 2], 16)) for i in (0, 2, 4)) + (1,)
    bs.inputs['Roughness'].default_value = .67
    bs.inputs['Specular IOR Level'].default_value = .26
    noise = m.node_tree.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 155
    bump = m.node_tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .13
    bump.inputs['Distance'].default_value = .018
    m.node_tree.links.new(noise.outputs['Fac'], bump.inputs['Height'])
    m.node_tree.links.new(bump.outputs['Normal'], bs.inputs['Normal'])
    return m


# The token colors: slate 1 and 12, indigo 7 and 9.
chalk = material('Slate 1', 'fcfcfd')
ink = material('Slate 12', '1c2024')
ice = material('Indigo 7', 'abbdf9')
blue = material('Indigo 9', '3e63dd')
objects = []


def finish(obj, mat, bevel=.024):
    obj.data.materials.append(mat)
    if bevel:
        b = obj.modifiers.new('Machined edges', 'BEVEL')
        b.width = bevel
        b.segments = 3
        n = obj.modifiers.new('Planar normals', 'WEIGHTED_NORMAL')
        n.keep_sharp = True
    objects.append(obj)
    return obj


def box(x, y, z, dx, dy, dz, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + dz / 2))
    obj = bpy.context.object
    obj.dimensions = (dx, dy, dz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(obj, mat)


def cylinder(x, y, z, r, h, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=112, radius=r, depth=h, location=(x, y, z + h / 2))
    return finish(bpy.context.object, mat, .024)


def sphere(x, y, z, r, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=72, ring_count=48, radius=r, location=(x, y, z + r))
    obj = bpy.context.object
    for f in obj.data.polygons:
        f.use_smooth = True
    return finish(obj, mat, 0)


def arch(x, y, z, w, d, h, mat):
    # One solid extrusion around the semicircular doorway.
    r = w * .285
    spring = h * .31
    path = [(-w / 2, 0), (-w / 2, h), (w / 2, h), (w / 2, 0), (r, 0)]
    path += [(r * cos(pi * i / 56), spring + r * sin(pi * i / 56)) for i in range(57)]
    path += [(-r, 0)]
    n = len(path)
    verts = [(u, v, t) for v in (-d / 2, d / 2) for u, t in path]
    faces = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))]
    faces += [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    mesh = bpy.data.meshes.new('Arch mesh')
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new('Arch', mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = (x, y, z)
    return finish(obj, mat)


def steps(x, y, z, w, depth, h, count, mat):
    # Stair profile as a single extrusion, rising away from the camera (+y).
    p = [(y, z), (y, z + h / count)]
    for i in range(count):
        p.append((y + (i + 1) * depth / count, z + (i + 1) * h / count))
        if i < count - 1:
            p.append((y + (i + 1) * depth / count, z + (i + 2) * h / count))
    p.append((y + depth, z))
    n = len(p)
    verts = [(side, v, t) for side in (x - w / 2, x + w / 2) for v, t in p]
    faces = [tuple(reversed(range(n))), tuple(range(n, 2 * n))]
    faces += [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    mesh = bpy.data.meshes.new('Stair mesh')
    mesh.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new('Steps', mesh)
    bpy.context.collection.objects.link(obj)
    return finish(obj, mat, .015)


def drums(x, y, z, r, count, mat, height=.185, pitch=.19):
    # A fluted column: discs that alternate slightly in radius.
    for i in range(count):
        cylinder(x, y, z + i * pitch, r - (.025 if i % 2 else 0), height, mat)
    return z + count * pitch


def lighting(pos, power, size):
    lamp = bpy.data.lights.new('Area', 'AREA')
    lamp.energy = power
    lamp.shape = 'DISK'
    lamp.size = size
    obj = bpy.data.objects.new('Area', lamp)
    bpy.context.collection.objects.link(obj)
    obj.location = pos
    obj.rotation_euler = (Vector((0, 0, 1.2)) - obj.location).to_track_quat('-Z', 'Y').to_euler()


lighting((-4, -5, 8), 580, 5.0)
lighting((4, 3, 6), 340, 4.0)
lighting((1, -5, 4), 75, 4)
camera = bpy.data.cameras.new('Orthographic')
cam = bpy.data.objects.new('Camera', camera)
bpy.context.collection.objects.link(cam)
scene.camera = cam
camera.type = 'ORTHO'


# 1-3: Blocks Sites v1, unchanged.

def interlock():
    # The pale arch bridges a fluted support and a dark pier.
    for i in range(5):
        cylinder(-1.13, .05, i * .19, .51 - (.025 if i % 2 else 0), .185, ice)
    box(.84, .05, 0, .87, 1.0, .95, ink)
    arch(-.14, .05, .95, 2.93, .99, 1.98, chalk)
    sphere(-.85, .13, 2.93, .49, ink)
    steps(1.22, -1.81, 0, 1.18, 2.15, 1.56, 5, ice)
    box(1.18, .67, 0, 1.4, .89, 1.56, blue)
    cylinder(1.45, .7, 1.56, .49, 1.18, ice)


def ascent():
    steps(-.50, -1.55, 0, 1.55, 2.85, 2.13, 6, chalk)
    box(.81, .53, 0, 1.05, 1.38, 2.13, ink)
    arch(.35, .74, 2.13, 1.99, .86, 1.46, ice)
    sphere(.70, -.79, 0, .65, blue)


def counterweight():
    box(.22, .37, 0, 2.52, 1.47, .44, ink)
    arch(.22, .37, .44, 2.36, 1.29, 1.52, ice)
    for i in range(4):
        cylinder(-.26, .33, 1.96 + i * .19, .72, .185, chalk)
    sphere(-.26, .33, 2.72, .64, blue)
    steps(1.19, -1.37, 0, 1.10, 1.50, .95, 4, chalk)


# 4-32: new studies from the same solids.

def threshold():
    box(-1.0, .2, 0, .7, .9, 1.6, ink)
    box(1.0, .2, 0, .7, .9, 1.6, ink)
    box(0, .2, 1.6, 2.8, 1.0, .42, chalk)
    cylinder(.75, .2, 2.02, .38, .62, ice)
    sphere(0, .2, 0, .5, blue)
    steps(0, -1.9, 0, 1.3, 1.25, .45, 3, ice)


def cantilever():
    box(-.9, .2, 0, 1.0, 1.1, 1.8, ink)
    steps(-.9, -1.75, 0, 1.0, 1.4, 1.8, 6, ice)
    box(.2, .2, 1.8, 3.2, 1.0, .34, chalk)
    sphere(1.3, .2, 2.14, .42, blue)
    cylinder(-.95, .2, 2.14, .36, .55, ice)


def keystone():
    arch(0, .1, 0, 2.9, 1.0, 2.3, chalk)
    sphere(0, .1, 0, .55, blue)
    box(0, .1, 2.3, .8, .8, .8, ink)
    cylinder(0, .1, 3.1, .3, .34, ice)


def plinth():
    box(0, 0, 0, 2.6, 2.0, .4, ink)
    box(0, 0, .4, 2.0, 1.5, .4, ice)
    box(0, 0, .8, 1.4, 1.0, .4, chalk)
    cylinder(0, 0, 1.2, .45, .9, blue)
    sphere(0, 0, 2.1, .55, chalk)
    steps(0, -1.9, 0, .9, .9, .4, 3, chalk)


def colonnade():
    for x in (-1.35, -.45, .45, 1.35):
        drums(x, .1, 0, .3, 6, chalk, .195, .2)
    box(0, .1, 1.2, 3.4, .8, .35, ink)
    box(-.9, .1, 1.55, .8, .7, .7, ice)
    sphere(.9, .1, 1.55, .4, blue)


def aqueduct():
    arch(-.8, .1, 0, 1.6, .9, 1.6, ice)
    arch(.8, .1, 0, 1.6, .9, 1.6, ice)
    box(0, .1, 1.6, 3.3, 1.0, .3, chalk)
    sphere(-.6, .1, 1.9, .45, ink)
    cylinder(.8, .1, 1.9, .4, .8, blue)


def balance():
    cylinder(0, 0, 0, .95, .18, ice)
    cylinder(0, 0, .18, .42, 1.2, ink)
    box(0, 0, 1.38, 3.4, .6, .22, chalk)
    sphere(-1.3, 0, 1.6, .38, blue)
    box(1.2, 0, 1.6, .7, .6, .7, ice)


def belvedere():
    box(.4, .4, 0, 1.1, 1.1, 2.0, ink)
    steps(.4, -1.85, 0, 1.1, 1.7, 2.0, 7, chalk)
    arch(.4, .4, 2.0, 1.4, 1.1, 1.1, ice)
    sphere(-1.1, -.6, 0, .45, blue)


def cascade():
    steps(-.6, -1.7, 0, 1.1, 2.4, 1.8, 6, chalk)
    box(-.6, 1.15, 0, 1.1, .9, 1.8, ink)
    sphere(-.6, 1.15, 1.8, .42, chalk)
    steps(.65, -1.4, 0, 1.0, 1.4, .9, 4, ice)
    box(.65, .45, 0, 1.0, .9, .9, blue)


def corbel():
    box(-.45, 0, 0, 1.6, 1.2, .5, ink)
    box(-.15, 0, .5, 1.6, 1.1, .5, chalk)
    box(.15, 0, 1.0, 1.6, 1.0, .5, ice)
    box(.45, 0, 1.5, 1.6, .9, .5, chalk)
    sphere(.85, 0, 2.0, .45, blue)


def gateway():
    arch(0, .2, 0, 2.6, .7, 2.4, ink)
    steps(0, -1.6, 0, 1.1, 2.6, .9, 5, ice)
    box(0, 1.5, 0, 1.4, 1.0, .9, chalk)
    sphere(0, 1.5, .9, .45, blue)


def landing():
    box(.2, .5, 0, 3.0, 1.6, .7, ink)
    steps(-.5, -1.5, 0, 1.3, 1.2, .7, 4, chalk)
    cylinder(.9, .6, .7, .5, 1.2, ice)
    sphere(-.5, .7, .7, .48, blue)


def loggia():
    for x in (-1.1, 0, 1.1):
        arch(x, .1, 0, 1.1, .9, 1.4, chalk)
    box(0, .1, 1.4, 3.3, 1.0, .3, ink)
    cylinder(-.7, .1, 1.7, .35, .7, ice)
    sphere(.6, .1, 1.7, .45, blue)


def meridian():
    cylinder(0, 0, 0, 1.2, .25, chalk)
    box(0, 0, .25, .3, 1.6, 2.4, ink)
    cylinder(0, 0, 2.65, .24, .4, ice)
    sphere(-.65, 0, .25, .4, blue)
    sphere(.65, 0, .25, .4, ice)


def orbit():
    cylinder(0, 0, 0, .9, .9, ink)
    sphere(0, 0, .9, .85, chalk)
    sphere(-1.2, -.6, 0, .35, blue)
    cylinder(1.25, .55, 0, .32, 1.4, ice)
    sphere(1.25, .55, 1.4, .3, blue)


def parapet():
    box(0, .4, 0, 3.2, .8, 1.3, ink)
    for x in (-1.35, -.45, .45, 1.35):
        box(x, .4, 1.3, .5, .8, .45, chalk)
    steps(.6, -1.5, 0, 1.1, 1.5, 1.3, 5, ice)
    sphere(-.9, -.6, 0, .45, blue)


def pavilion():
    box(0, 0, 0, 2.6, 2.0, .3, ink)
    for x in (-.95, .95):
        for y in (-.65, .65):
            cylinder(x, y, .3, .2, 1.4, ice)
    box(0, 0, 1.7, 2.6, 2.0, .3, chalk)
    sphere(0, 0, .3, .5, blue)
    cylinder(0, 0, 2.0, .5, .4, ice)


def pivot():
    cylinder(0, 0, 0, 1.1, .15, ice)
    sphere(0, 0, .15, .7, ink)
    box(0, 0, 1.55, 2.4, .9, .28, chalk)
    sphere(-.85, 0, 1.83, .35, blue)
    cylinder(.85, 0, 1.83, .35, .6, ice)


def portico():
    steps(0, -1.7, 0, 3.0, 1.1, .6, 3, chalk)
    box(0, .25, 0, 3.0, 1.7, .6, chalk)
    for x in (-1.1, 0, 1.1):
        cylinder(x, .1, .6, .22, 1.5, ice)
    box(0, .25, 2.1, 3.0, 1.2, .4, ink)
    sphere(0, .25, 2.5, .45, blue)


def rotunda():
    cylinder(0, .1, 0, 1.05, .25, ink)
    drums(0, .1, .25, .8, 6, chalk, .19, .2)
    cylinder(0, .1, 1.45, .95, .15, ice)
    sphere(0, .1, 1.6, .7, blue)


def terrace():
    box(0, .2, 0, 3.0, 2.2, .5, ink)
    box(.2, .5, .5, 2.4, 1.6, .5, ice)
    box(.4, .8, 1.0, 1.8, 1.0, .5, chalk)
    steps(-.7, -1.9, 0, .8, 1.0, .5, 3, chalk)
    sphere(.4, .8, 1.5, .45, blue)


def tower():
    box(0, 0, 0, 1.2, 1.2, 1.0, ink)
    cylinder(0, 0, 1.0, .5, 1.0, ice)
    box(0, 0, 2.0, 1.0, 1.0, .5, chalk)
    sphere(0, 0, 2.5, .45, blue)
    steps(1.25, -1.5, 0, .8, 1.2, .6, 3, chalk)
    sphere(-1.2, -.5, 0, .35, ink)


def vault():
    arch(0, 0, 0, 2.8, 2.0, 1.6, ice)
    sphere(0, 0, 0, .55, ink)
    box(-.5, 0, 1.6, 1.2, 1.4, .5, chalk)
    cylinder(.75, 0, 1.6, .38, .8, blue)


def ziggurat():
    for i, (w, mat) in enumerate([(3.0, chalk), (2.3, ice), (1.6, chalk), (.9, ink)]):
        box(0, .2, i * .45, w, w * .8, .45, mat)
    steps(0, -1.9, 0, .7, .9, .45, 3, ink)
    sphere(0, .2, 1.8, .4, blue)


def datum():
    box(0, 0, 0, 1.4, 1.4, 1.4, ink)
    box(0, 0, 1.4, .9, .9, .9, chalk)
    sphere(0, 0, 2.3, .35, blue)
    cylinder(1.3, .5, 0, .4, 2.0, ice)
    sphere(-1.25, -.6, 0, .4, blue)


def monolith():
    box(.3, .4, 0, 1.0, .6, 3.1, chalk)
    sphere(-.75, -.4, 0, .6, ink)
    cylinder(-1.05, .85, 0, .4, 1.5, ice)
    box(1.3, -.6, 0, .6, .6, .6, blue)


def promenade():
    steps(0, -1.9, 0, 1.4, 2.6, 1.2, 8, ice)
    box(0, 1.15, 0, 1.4, .9, 1.2, ink)
    arch(0, 1.15, 1.2, 1.6, .7, 1.3, chalk)
    sphere(-1.2, -.8, 0, .4, blue)


def interval():
    box(-1.0, 0, 0, .8, .9, 1.0, chalk)
    box(-1.0, 0, 1.0, .8, .9, .4, ice)
    sphere(-1.0, 0, 1.4, .35, ink)
    box(1.0, 0, 0, .8, .9, 2.0, ink)
    arch(1.0, 0, 2.0, 1.4, .9, 1.0, ice)
    sphere(0, -.1, 0, .55, blue)


def lantern():
    arch(0, .1, 0, 1.8, 1.0, 1.8, chalk)
    sphere(0, .1, 0, .42, blue)
    box(0, .1, 1.8, 1.9, 1.1, .25, ink)
    arch(0, .1, 2.05, 1.2, .8, 1.0, ice)
    sphere(0, .1, 3.05, .3, blue)


studies = [
    interlock, ascent, counterweight, threshold, cantilever, keystone, plinth, colonnade,
    aqueduct, balance, belvedere, cascade, corbel, gateway, landing, loggia, meridian,
    orbit, parapet, pavilion, pivot, portico, rotunda, terrace, tower, vault, ziggurat,
    datum, monolith, promenade, interval, lantern,
]

def bounds():
    # The sculpture's outline in the frame: left, bottom, right, top, from 0 to 1.
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    points = []
    for o in objects:
        mesh = o.evaluated_get(depsgraph).to_mesh()
        points += [world_to_camera_view(scene, cam, o.matrix_world @ v.co) for v in mesh.vertices]
        o.evaluated_get(depsgraph).to_mesh_clear()
    return min(p.x for p in points), min(p.y for p in points), max(p.x for p in points), max(p.y for p in points)


def extent():
    # The sculpture's width and height as fractions of the frame.
    left, bottom, right, top = bounds()
    return right - left, top - bottom


# How much of the frame Interlock, Ascent and Counterweight fill, on average,
# and where their outlines are centered (x from the left, y from the bottom).
SITES_FILL = (.518, .889)
SITES_CENTER = (.505, .513)

try:
    from PIL import Image
except ImportError:
    Image = None

for number in range(first_index, last_index + 1):
    studies[number - 1]()
    if number <= 3:
        # The Sites framing.
        target = Vector((.20, 0, 1.66 if number == 1 else 1.60))
    else:
        # Centered on the sculpture, at the same scale.
        bpy.context.view_layer.update()
        corners = [o.matrix_world @ Vector(c) for o in objects for c in o.bound_box]
        low = Vector(min(c[i] for c in corners) for i in range(3))
        high = Vector(max(c[i] for c in corners) for i in range(3))
        target = (low + high) / 2
    cam.location = target + Vector((5.65, -9.0, 5.0))
    cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
    camera.ortho_scale = 6.65
    bpy.context.view_layer.update()
    if number > 3:
        # Fill the frame about as the Sites studies do, enlarging by at most a third.
        width, height = extent()
        fit = max(width / SITES_FILL[0], height / SITES_FILL[1])
        camera.ortho_scale = 6.65 * min(1, max(.75, fit))
        # Then center the outline where the Sites studies sit.
        left, bottom, right, top = bounds()
        shift = Vector((
            ((left + right) / 2 - SITES_CENTER[0]) * camera.ortho_scale,
            ((bottom + top) / 2 - SITES_CENTER[1]) * camera.ortho_scale * scene.render.resolution_y / scene.render.resolution_x,
            0,
        ))
        cam.location += cam.matrix_world.to_3x3() @ shift
    if measure:
        print('extent', number, studies[number - 1].__name__, *(round(v, 3) for v in extent()))
        for o in objects:
            bpy.data.objects.remove(o, do_unlink=True)
        objects.clear()
        continue
    png = os.path.join(out, f'study-{number}.png')
    scene.render.filepath = png
    bpy.ops.render.render(write_still=True)
    if Image:
        Image.open(png).save(os.path.join(out, f'study-{number}.webp'), quality=90, method=6, alpha_quality=95)
    for o in objects:
        bpy.data.objects.remove(o, do_unlink=True)
    objects.clear()

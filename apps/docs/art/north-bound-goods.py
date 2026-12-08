"""Render the North Bound Goods images the docs examples show.

The storefront examples need photographs that can ship with the docs, so they
are drawn here: a winter cabin at dusk for the "Cabin season." hero and four
studio product shots for the shelf (a cat leather bookmark, an enamel mug, a
beeswax candle and a waxed canvas pouch). Everything is procedural: shapes,
gradients and seeded noise, supersampled and filtered, with no source photos.

Usage, with numpy and Pillow (WebP support is in Pillow's wheels):

    uv run --with numpy --with pillow python apps/docs/art/north-bound-goods.py \
        apps/docs/public/examples/north-bound-goods

Writes OUT/cabin-season-{800,1600,2400}.webp and OUT/<product>-{480,960}.webp.
The same seed always draws the same images.
"""
import math
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

out = os.path.abspath(sys.argv[1])
os.makedirs(out, exist_ok=True)
rng = np.random.default_rng(20261208)
SS = 2  # supersampling factor


def value_noise_1d(n, octaves, seed, persistence=0.5):
    """Fractal noise in [0, 1] sampled at n points."""
    r = np.random.default_rng(seed)
    total = np.zeros(n)
    amplitude, norm = 1.0, 0.0
    for octave in range(octaves):
        points = 2 ** (octave + 2) + 1
        knots = r.random(points)
        x = np.linspace(0, points - 1, n)
        i = np.floor(x).astype(int).clip(0, points - 2)
        t = x - i
        t = t * t * (3 - 2 * t)
        total += amplitude * (knots[i] * (1 - t) + knots[i + 1] * t)
        norm += amplitude
        amplitude *= persistence
    return total / norm


def value_noise_2d(h, w, scale, seed, octaves=4):
    """Fractal 2D noise in [0, 1], smooth at `scale` pixels."""
    r = np.random.default_rng(seed)
    total = np.zeros((h, w))
    amplitude, norm = 1.0, 0.0
    for octave in range(octaves):
        cells = max(2, int(max(h, w) / scale * 2 ** octave) + 2)
        grid = r.random((cells, cells))
        small = Image.fromarray((grid * 255).astype(np.uint8))
        layer = np.asarray(small.resize((w, h), Image.BICUBIC), dtype=float) / 255
        total += amplitude * layer
        norm += amplitude
        amplitude *= 0.5
    return total / norm


def gradient(h, w, stops, axis=0):
    """An RGB gradient along rows (axis=0) or columns from (position, color) stops."""
    n = h if axis == 0 else w
    t = np.linspace(0, 1, n)
    channels = []
    for c in range(3):
        channels.append(np.interp(t, [s[0] for s in stops], [s[1][c] for s in stops]))
    line = np.stack(channels, axis=-1)
    return np.broadcast_to(line[:, None, :] if axis == 0 else line[None, :, :], (h, w, 3)).copy()


def composite(base, color, mask):
    """Paints `color` (RGB or an HxWx3 array) over `base` through a 0..1 mask."""
    mask = mask[..., None]
    return base * (1 - mask) + np.asarray(color, dtype=float) * mask


def mask_from(draw_fn, size, blur=0):
    image = Image.new("L", size, 0)
    draw_fn(ImageDraw.Draw(image))
    if blur:
        image = image.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(image, dtype=float) / 255


def save(array, name, widths, aspect):
    image = Image.fromarray(np.clip(array, 0, 255).astype(np.uint8))
    for width in widths:
        height = round(width / aspect)
        resized = image.resize((width, height), Image.LANCZOS)
        path = os.path.join(out, f"{name}-{width}.webp")
        resized.save(path, "WEBP", quality=80, method=6)
        print(f"{path}: {width}x{height}, {os.path.getsize(path) // 1024} KB")


# ---------------------------------------------------------------------------
# Cabin season: a cabin among pines at dusk, the cabin right of center so the
# copy can sit over the darker left. The focal point is the lit cabin at
# about (70%, 66%) of the frame.

def cabin_season():
    W, H = 2400, 1200
    sky = gradient(H, W, [
        (0.0, (22, 34, 66)),
        (0.35, (58, 78, 122)),
        (0.62, (168, 160, 186)),
        (0.78, (232, 196, 178)),
        (1.0, (240, 214, 200)),
    ])
    image = sky

    # A low, warm glow behind the ridges, right of center.
    yy, xx = np.mgrid[0:H, 0:W]
    glow = np.exp(-(((xx - W * 0.72) / (W * 0.35)) ** 2 + ((yy - H * 0.6) / (H * 0.25)) ** 2))
    image = composite(image, (250, 206, 170), glow * 0.35)

    def ridge(base, amplitude, octaves, seed, persistence=0.55):
        return H * base - H * amplitude * value_noise_1d(W, octaves, seed, persistence)

    # Distant ranges, lighter and bluer with distance, with snowy faces.
    for base, amp, seed, color, snow, blur in [
        (0.62, 0.30, 11, (128, 138, 170), (196, 200, 222), 3),
        (0.68, 0.24, 12, (92, 104, 140), (170, 178, 206), 2),
        (0.75, 0.18, 13, (64, 76, 110), (150, 160, 192), 1),
    ]:
        top = ridge(base, amp, 7, seed)
        mask = (yy >= top[None, :]).astype(float)
        depth = np.clip((yy - top[None, :]) / (H * 0.18), 0, 1)
        shade = value_noise_2d(H, W, 120, seed + 100)
        snowy = np.clip(1.2 - depth * 2.2 + (shade - 0.5) * 0.8, 0, 1)
        face = composite(np.broadcast_to(np.asarray(color, float), (H, W, 3)), snow, snowy * 0.8)
        layer = Image.fromarray(np.uint8(mask * 255)).filter(ImageFilter.GaussianBlur(blur))
        image = composite(image, face, np.asarray(layer, float) / 255)

    # Pine forest in three rows, darkest in front.
    def forest(row_y, count, height, color, snow_color, seed, spread=(0, 1)):
        r = np.random.default_rng(seed)
        big = (W * SS, H * SS)
        trees = Image.new("L", big, 0)
        snow = Image.new("L", big, 0)
        dt, ds = ImageDraw.Draw(trees), ImageDraw.Draw(snow)
        for _ in range(count):
            x = r.uniform(*spread) * W
            h = height * r.uniform(0.6, 1.25)
            y = row_y + r.uniform(-0.015, 0.02) * H
            w = h * r.uniform(0.32, 0.42)
            tiers = 5
            for tier in range(tiers):
                ty = y - h * (tier / tiers) * 0.9
                tw = w * (1 - tier / tiers * 0.75)
                th = h * 0.38
                polygon = [(x * SS, (ty - th) * SS), ((x - tw / 2) * SS, ty * SS), ((x + tw / 2) * SS, ty * SS)]
                dt.polygon(polygon, fill=255)
                # Snow rests on the upper left of each tier.
                ds.polygon([
                    (x * SS, (ty - th) * SS),
                    ((x - tw * 0.42) * SS, (ty - th * 0.14) * SS),
                    ((x - tw * 0.1) * SS, (ty - th * 0.32) * SS),
                    ((x + tw * 0.12) * SS, (ty - th * 0.2) * SS),
                ], fill=255)
            dt.rectangle([(x - w * 0.04) * SS, y * SS, (x + w * 0.04) * SS, (y + h * 0.06) * SS], fill=255)
        trees = np.asarray(trees.resize((W, H), Image.LANCZOS), float) / 255
        snow = np.asarray(snow.resize((W, H), Image.LANCZOS), float) / 255 * trees
        return trees, snow

    for row_y, count, height, color, snow_color, seed in [
        (0.70 * H, 150, 0.09 * H, (52, 66, 92), (150, 160, 190), 21),
        (0.76 * H, 110, 0.15 * H, (30, 44, 60), (176, 184, 210), 22),
    ]:
        trees, snow = forest(row_y, count, height, color, snow_color, seed)
        image = composite(image, color, trees)
        image = composite(image, snow_color, snow * 0.85)

    # Snow field with soft drifts and blue shadow.
    field_top = H * 0.77 + H * 0.03 * (value_noise_1d(W, 4, 31) - 0.5)
    field = (yy >= field_top[None, :]).astype(float)
    drift = value_noise_2d(H, W, 260, 32)
    snow_color = gradient(H, W, [(0.0, (206, 210, 232)), (0.8, (226, 226, 240)), (1.0, (196, 200, 224))])
    snow_color = composite(snow_color, (160, 170, 210), np.clip((0.55 - drift) * 1.6, 0, 1) * 0.6)
    snow_color = composite(snow_color, (252, 226, 206), glow * 0.35)
    field = np.asarray(Image.fromarray(np.uint8(field * 255)).filter(ImageFilter.GaussianBlur(2)), float) / 255
    image = composite(image, snow_color, field)

    # The cabin: log walls, a snow-loaded roof, a chimney and lit windows.
    cx, cy = W * 0.70, H * 0.80
    cw, ch = W * 0.11, H * 0.12
    big = (W * SS, H * SS)

    def poly(points):
        return mask_from(lambda d: d.polygon([(x * SS, y * SS) for x, y in points], fill=255), big)

    def shrink(m):
        return np.asarray(Image.fromarray(np.uint8(m * 255)).resize((W, H), Image.LANCZOS), float) / 255

    walls = shrink(poly([(cx - cw / 2, cy), (cx + cw / 2, cy), (cx + cw / 2, cy - ch * 0.62), (cx - cw / 2, cy - ch * 0.62)]))
    logs = 0.82 + 0.18 * (np.sin(yy / (H * 0.007)) > 0)
    wall_color = np.stack([74 * logs, 48 * logs, 36 * logs], -1)
    image = composite(image, wall_color, walls)
    chimney = shrink(poly([(cx + cw * 0.22, cy - ch * 1.25), (cx + cw * 0.32, cy - ch * 1.25), (cx + cw * 0.32, cy - ch * 0.8), (cx + cw * 0.22, cy - ch * 0.8)]))
    image = composite(image, (60, 46, 44), chimney)
    roof = shrink(poly([(cx - cw * 0.64, cy - ch * 0.56), (cx, cy - ch * 1.18), (cx + cw * 0.64, cy - ch * 0.56)]))
    image = composite(image, (46, 34, 32), roof)
    roof_snow = shrink(poly([
        (cx - cw * 0.68, cy - ch * 0.54), (cx, cy - ch * 1.24), (cx + cw * 0.68, cy - ch * 0.54),
        (cx + cw * 0.6, cy - ch * 0.62), (cx, cy - ch * 1.1), (cx - cw * 0.6, cy - ch * 0.62),
    ]))
    image = composite(image, (232, 232, 246), roof_snow)
    window_glow = np.zeros((H, W))
    for wx in (-0.27, 0.27):
        x0, y0 = cx + cw * wx - cw * 0.09, cy - ch * 0.44
        window = shrink(poly([(x0, y0), (x0 + cw * 0.18, y0), (x0 + cw * 0.18, y0 + ch * 0.2), (x0, y0 + ch * 0.2)]))
        image = composite(image, (255, 196, 110), window)
        window_glow += window
    door = shrink(poly([(cx - cw * 0.06, cy), (cx + cw * 0.06, cy), (cx + cw * 0.06, cy - ch * 0.34), (cx - cw * 0.06, cy - ch * 0.34)]))
    image = composite(image, (44, 28, 22), door)
    halo = np.asarray(Image.fromarray(np.uint8(np.clip(window_glow, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(40)), float) / 255
    image = composite(image, (255, 190, 120), np.clip(halo * 2.2, 0, 1) * 0.45)
    # Smoke drifting left from the chimney.
    smoke = np.exp(-(((xx - (cx + cw * 0.27 - (cy - ch * 1.25 - yy) * 0.6)) / (W * 0.012 + (cy - ch * 1.25 - yy).clip(0) * 0.15)) ** 2))
    smoke *= ((yy < cy - ch * 1.25) & (yy > cy - ch * 2.6)) * np.clip((yy - (cy - ch * 2.6)) / (ch * 1.2), 0, 1)
    image = composite(image, (210, 206, 222), smoke * 0.35)

    # Foreground pines framing the left edge, so the copy sits on dark trees.
    trees, snow = forest(1.04 * H, 26, 0.52 * H, (18, 26, 36), (190, 196, 220), 41, spread=(-0.04, 0.3))
    trees_blur = np.asarray(Image.fromarray(np.uint8(trees * 255)).filter(ImageFilter.GaussianBlur(3)), float) / 255
    snow_blur = np.asarray(Image.fromarray(np.uint8(snow * 255)).filter(ImageFilter.GaussianBlur(3)), float) / 255
    image = composite(image, (18, 26, 36), trees_blur)
    image = composite(image, (120, 130, 158), snow_blur * 0.3)

    # Falling snow, larger and softer nearer the lens.
    flakes = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(flakes)
    for _ in range(1800):
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        radius = rng.choice([1.0, 1.4, 2.0, 3.2], p=[0.5, 0.3, 0.15, 0.05])
        d.ellipse([x - radius, y - radius, x + radius, y + radius], fill=int(rng.uniform(140, 255)))
    flakes = np.asarray(flakes.filter(ImageFilter.GaussianBlur(0.8)), float) / 255
    image = composite(image, (248, 248, 255), flakes * 0.85)

    # Vignette and grain, like a lens.
    vignette = 1 - 0.35 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2
    image = image * vignette[..., None]
    image += rng.normal(0, 3.5, image.shape)
    save(image, "cabin-season", [800, 1600, 2400], 2.0)


# ---------------------------------------------------------------------------
# Product shots: one object on warm linen, lit from the upper left, in the
# tile's 1:1.07 portrait crop.

PW, PH = 960, 1028


def linen(base=(236, 228, 214)):
    yy, xx = np.mgrid[0:PH, 0:PW]
    weave = 0.5 + 0.25 * np.sin(xx * 1.9) * np.sin(yy * 2.1)
    fibre = value_noise_2d(PH, PW, 6, 51, octaves=2)
    tone = value_noise_2d(PH, PW, 300, 52, octaves=2)
    image = np.broadcast_to(np.asarray(base, float), (PH, PW, 3)).copy()
    image *= (0.94 + 0.04 * weave + 0.05 * fibre + 0.06 * tone)[..., None]
    light = 1.04 - 0.16 * (((xx - PW * 0.3) / PW) ** 2 + ((yy - PH * 0.25) / PH) ** 2)
    return image * light[..., None]


def shadow_of(mask, dx=26, dy=30, blur=26, strength=0.42):
    shifted = np.roll(np.roll(mask, dy, axis=0), dx, axis=1)
    soft = np.asarray(Image.fromarray(np.uint8(shifted * 255)).filter(ImageFilter.GaussianBlur(blur)), float) / 255
    return soft * strength


def big_mask(draw_fn, blur=0):
    m = Image.new("L", (PW * SS, PH * SS), 0)
    draw_fn(ImageDraw.Draw(m), SS)
    m = m.resize((PW, PH), Image.LANCZOS)
    if blur:
        m = m.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(m, float) / 255


def finish(image, name):
    image += rng.normal(0, 2.2, image.shape)
    save(image, name, [480, 960], PW / PH)


def cat_bookmark():
    image = linen()
    yy, xx = np.mgrid[0:PH, 0:PW]
    angle = math.radians(-8)
    cx, cy = PW * 0.5, PH * 0.52

    def rotate(points):
        c, s = math.cos(angle), math.sin(angle)
        return [(cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) for x, y in points]

    strip_w, top, bottom = PW * 0.2, PH * 0.3, PH * 0.9
    head_r = strip_w * 0.78
    head_cy = top - head_r * 0.05

    def body(d, k):
        d.polygon([(x * k, y * k) for x, y in rotate([
            (cx - strip_w / 2, top), (cx + strip_w / 2, top), (cx + strip_w / 2, bottom - 20),
            (cx, bottom + 30), (cx - strip_w / 2, bottom - 20)])], fill=255)
        hx, hy = rotate([(cx, head_cy)])[0]
        d.ellipse([(hx - head_r) * k, (hy - head_r * 0.86) * k, (hx + head_r) * k, (hy + head_r * 0.86) * k], fill=255)
        for side in (-1, 1):
            d.polygon([(x * k, y * k) for x, y in rotate([
                (cx + side * head_r * 0.25, head_cy - head_r * 0.6),
                (cx + side * head_r * 0.92, head_cy - head_r * 1.42),
                (cx + side * head_r * 0.9, head_cy - head_r * 0.3)])], fill=255)

    mask = big_mask(body)
    # Eyes and a nose are cut out of the leather.
    def eyes(d, k):
        for side in (-1, 1):
            ex, ey = rotate([(cx + side * head_r * 0.38, head_cy - head_r * 0.08)])[0]
            d.ellipse([(ex - 9) * k, (ey - 22) * k, (ex + 9) * k, (ey + 22) * k], fill=255)
        nx, ny = rotate([(cx, head_cy + head_r * 0.28)])[0]
        d.polygon([((nx - 12) * k, (ny - 6) * k), ((nx + 12) * k, (ny - 6) * k), (nx * k, (ny + 10) * k)], fill=255)

    cutouts = big_mask(eyes)
    mask = np.clip(mask - cutouts, 0, 1)
    image = composite(image, (60, 40, 28), shadow_of(mask))
    grain = value_noise_2d(PH, PW, 5, 61, octaves=3)
    pores = value_noise_2d(PH, PW, 40, 62, octaves=2)
    leather = np.stack([168 + 0 * xx, 96 + 0 * xx, 52 + 0 * xx], -1).astype(float)
    leather *= (0.82 + 0.2 * grain + 0.12 * pores)[..., None]
    light = np.clip(1.15 - (xx - PW * 0.3) / PW * 0.5 - (yy - PH * 0.2) / PH * 0.25, 0.75, 1.2)
    leather *= light[..., None]
    image = composite(image, leather, mask)
    # A burnished edge and saddle stitching inside it.
    inner = np.asarray(Image.fromarray(np.uint8(mask * 255)).filter(ImageFilter.MinFilter(15)), float) / 255
    edge = np.clip(mask - inner, 0, 1)
    image = composite(image, (96, 52, 28), edge * 0.7)
    stitch_line = np.clip(inner - np.asarray(Image.fromarray(np.uint8(inner * 255)).filter(ImageFilter.MinFilter(5)), float) / 255, 0, 1)
    dashes = (np.sin((xx + yy) * 0.35) > 0.1).astype(float)
    image = composite(image, (238, 222, 196), stitch_line * dashes * 0.9)
    finish(image, "cat-bookmark")


def enamel_mug():
    image = linen((226, 230, 232))
    yy, xx = np.mgrid[0:PH, 0:PW]
    cx, top, bottom, half = PW * 0.46, PH * 0.32, PH * 0.78, PW * 0.24
    ry = half * 0.22

    def mug(d, k):
        d.rectangle([(cx - half) * k, top * k, (cx + half) * k, bottom * k], fill=255)
        d.ellipse([(cx - half) * k, (bottom - ry) * k, (cx + half) * k, (bottom + ry) * k], fill=255)
        d.ellipse([(cx - half) * k, (top - ry) * k, (cx + half) * k, (top + ry) * k], fill=255)

    def handle(d, k):
        d.ellipse([(cx + half * 0.7) * k, (top + 60) * k, (cx + half * 1.75) * k, (bottom - 80) * k], fill=255)

    def handle_hole(d, k):
        d.ellipse([(cx + half * 0.95) * k, (top + 110) * k, (cx + half * 1.5) * k, (bottom - 130) * k], fill=255)

    body = big_mask(mug)
    ring = np.clip(big_mask(handle) - big_mask(handle_hole) - body, 0, 1)
    whole = np.clip(body + ring, 0, 1)
    image = composite(image, (40, 50, 60), shadow_of(whole))
    u = np.clip((xx - (cx - half)) / (2 * half), 0, 1)
    shade = 0.62 + 0.5 * np.sin(np.pi * np.clip(u * 0.9 + 0.05, 0, 1)) - 0.22 * u
    white = np.stack([244 * shade, 244 * shade, 238 * shade], -1)
    specks = (value_noise_2d(PH, PW, 3, 71, octaves=1) > 0.86).astype(float) * 0.5
    white = composite(white, (40, 50, 70), specks)
    image = composite(image, white, body)
    image = composite(image, (200, 204, 204), ring)
    # Navy rims on the lip and the base.
    lip = big_mask(lambda d, k: d.ellipse([(cx - half) * k, (top - ry) * k, (cx + half) * k, (top + ry) * k], fill=255))
    inside = big_mask(lambda d, k: d.ellipse([(cx - half + 12) * k, (top - ry + 8) * k, (cx + half - 12) * k, (top + ry - 6) * k], fill=255))
    image = composite(image, (36, 52, 92), lip)
    image = composite(image, (226, 226, 220), inside)
    base_rim = body * ((yy > bottom - 8) | False)
    image = composite(image, (36, 52, 92), base_rim)
    finish(image, "enamel-mug")


def beeswax_candle():
    image = linen((222, 214, 200))
    yy, xx = np.mgrid[0:PH, 0:PW]
    cx, top, bottom, half = PW * 0.5, PH * 0.36, PH * 0.84, PW * 0.17
    ry = half * 0.24

    def candle(d, k):
        d.rectangle([(cx - half) * k, top * k, (cx + half) * k, bottom * k], fill=255)
        d.ellipse([(cx - half) * k, (bottom - ry) * k, (cx + half) * k, (bottom + ry) * k], fill=255)
        d.ellipse([(cx - half) * k, (top - ry) * k, (cx + half) * k, (top + ry) * k], fill=255)

    body = big_mask(candle)
    image = composite(image, (80, 56, 24), shadow_of(body))
    u = np.clip((xx - (cx - half)) / (2 * half), 0, 1)
    shade = 0.6 + 0.5 * np.sin(np.pi * np.clip(u * 0.9 + 0.05, 0, 1)) - 0.2 * u
    comb = 0.92 + 0.08 * (np.sin(yy * 0.5 + np.sin(xx * 0.08) * 3) > 0)
    wax = np.stack([226 * shade * comb, 160 * shade * comb, 52 * shade * comb], -1)
    image = composite(image, wax, body)
    lip = big_mask(lambda d, k: d.ellipse([(cx - half + 10) * k, (top - ry + 6) * k, (cx + half - 10) * k, (top + ry - 6) * k], fill=255))
    image = composite(image, (200, 136, 40), lip * 0.8)
    wick = big_mask(lambda d, k: d.rectangle([(cx - 3) * k, (top - 34) * k, (cx + 3) * k, top * k], fill=255))
    image = composite(image, (40, 30, 24), wick)
    flame = big_mask(lambda d, k: d.ellipse([(cx - 14) * k, (top - 110) * k, (cx + 14) * k, (top - 30) * k], fill=255), blur=2)
    halo = np.exp(-(((xx - cx) / 90) ** 2 + ((yy - (top - 70)) / 120) ** 2))
    image = composite(image, (255, 214, 150), halo * 0.45)
    image = composite(image, (255, 236, 180), flame)
    finish(image, "beeswax-candle")


def canvas_pouch():
    image = linen((232, 226, 218))
    yy, xx = np.mgrid[0:PH, 0:PW]
    x0, y0, x1, y1 = PW * 0.2, PH * 0.3, PW * 0.8, PH * 0.78

    body = big_mask(lambda d, k: d.rounded_rectangle([x0 * k, y0 * k, x1 * k, y1 * k], radius=36 * k, fill=255))
    image = composite(image, (40, 40, 24), shadow_of(body))
    weave = value_noise_2d(PH, PW, 3, 81, octaves=2)
    wax = value_noise_2d(PH, PW, 90, 82, octaves=3)
    canvas = np.stack([96 + 0 * xx, 100 + 0 * xx, 62 + 0 * xx], -1).astype(float)
    canvas *= (0.8 + 0.16 * weave + 0.22 * wax)[..., None]
    light = np.clip(1.12 - (xx - x0) / PW * 0.35, 0.8, 1.2)
    image = composite(image, canvas * light[..., None], body)
    flap = big_mask(lambda d, k: d.polygon([(x0 * k, y0 * k), (x1 * k, y0 * k), (x1 * k, (y0 + 120) * k), ((x0 + x1) / 2 * k, (y0 + 210) * k), (x0 * k, (y0 + 120) * k)], fill=255))
    image = composite(image, (54, 58, 34), shadow_of(flap * body, dx=0, dy=10, blur=8, strength=0.5))
    image = composite(image, canvas * 1.08, flap * body)
    tab = big_mask(lambda d, k: d.rounded_rectangle([((x0 + x1) / 2 - 26) * k, (y0 + 170) * k, ((x0 + x1) / 2 + 26) * k, (y0 + 290) * k], radius=12 * k, fill=255))
    image = composite(image, (120, 66, 36), tab)
    snap = big_mask(lambda d, k: d.ellipse([((x0 + x1) / 2 - 11) * k, (y0 + 248) * k, ((x0 + x1) / 2 + 11) * k, (y0 + 270) * k], fill=255))
    image = composite(image, (196, 172, 120), snap)
    finish(image, "canvas-pouch")


cabin_season()
cat_bookmark()
enamel_mug()
beeswax_candle()
canvas_pouch()

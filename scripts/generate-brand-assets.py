#!/usr/bin/env python3
"""
Regenerate the brand assets in /public:

  public/icon.svg       "G" on an orange sun (glyph converted to a path)
  public/favicon.ico    16/32/48 px raster of the mark
  public/apple-icon.png 180 px raster of the mark on black
  public/og.png         1200x630 social preview card

Requirements: Python 3 and `pip install pillow fonttools brotli`.

  python3 scripts/generate-brand-assets.py

The font is read from src/app/fonts. The script also prints the "G" path used
by src/components/ui/Logo.tsx; keep the two in step. To change the text on the
social card, edit the OG_* constants. Colours mirror src/app/globals.css.
"""

import tempfile
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONT = ROOT / "src/app/fonts/schibsted-grotesk-latin.woff2"

SUN = [(0, (255, 127, 58)), (0.55, (238, 90, 20)), (1, (201, 67, 0))]
FIELD = [(0, (0, 0, 0)), (0.55, (20, 20, 20)), (1, (42, 35, 32))]
INK = (21, 10, 4)

OG_NAME = "Ganpati Kumar Sah"
OG_ROLE = "Full-Stack AI/ML Engineer"
OG_LINES = ["LLM products, built end to end", "in Python, FastAPI and Next.js"]
OG_FOOTER = "ganpatikrsah.site"


def mix(stops, t):
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if t <= b:
            k = (t - a) / (b - a)
            return tuple(round(x + (y - x) * k) for x, y in zip(ca, cb))
    return stops[-1][1]


def sun(d):
    """Orange disc of diameter `d`, smooth edge."""
    column = Image.new("RGB", (1, d))
    for y in range(d):
        column.putpixel((0, y), mix(SUN, y / d))
    disc = column.resize((d, d)).convert("RGBA")
    mask = Image.new("L", (d * 4, d * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255)
    disc.putalpha(mask.resize((d, d), Image.LANCZOS))
    return disc


def instance(weight, folder):
    """Static TTF of the site font at `weight`."""
    path = Path(folder) / f"{weight}.ttf"
    font = instantiateVariableFont(TTFont(str(FONT)), {"wght": weight})
    font.flavor = None
    font.save(str(path))
    return str(path)


def g_path(ttf, cap=17.0):
    """The letter G, `cap` units tall, centred in a 32x32 box."""
    font = TTFont(ttf)
    glyphs = font.getGlyphSet()
    glyph = glyphs[font.getBestCmap()[ord("G")]]
    bounds = BoundsPen(glyphs)
    glyph.draw(bounds)
    x0, y0, x1, y1 = bounds.bounds
    k = cap / (y1 - y0)
    pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    glyph.draw(TransformPen(pen, (k, 0, 0, -k, 16 - k * (x0 + x1) / 2, 16 + k * (y0 + y1) / 2)))
    return pen.getCommands()


def mark(px, ttf, background=None, inset=0.0):
    s = px * 4
    img = Image.new("RGBA", (s, s), background or (0, 0, 0, 0))
    d = round(s * (1 - 2 * inset))
    disc = sun(d)
    img.alpha_composite(disc, ((s - d) // 2, (s - d) // 2))
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype(ttf, 1000)
    x0, y0, x1, y1 = font.getbbox("G")
    font = ImageFont.truetype(ttf, round(1000 * d * 17 / 32 / (y1 - y0)))
    x0, y0, x1, y1 = font.getbbox("G")
    draw.text((s / 2 - (x0 + x1) / 2, s / 2 - (y0 + y1) / 2), "G", font=font, fill=INK)
    return img.resize((px, px), Image.LANCZOS)


def social_card(bold, medium):
    w, h = 1200, 630
    small = Image.new("RGB", (120, 63))
    for y in range(63):
        for x in range(120):
            small.putpixel((x, y), mix(FIELD, (x / 119 * 0.85 + y / 62 * 0.15)))
    img = small.resize((w, h), Image.BICUBIC).convert("RGBA")
    img.alpha_composite(sun(620), (700, 220))

    shot = Image.open(PUBLIC / "projects/cyte.webp").convert("RGB").resize((720, 450), Image.LANCZOS)
    mask = Image.new("L", (1440, 900), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 1439, 899), radius=36, fill=255)
    img.paste(shot, (740, 130), mask.resize((720, 450), Image.LANCZOS))

    draw = ImageDraw.Draw(img)
    img.alpha_composite(mark(64, bold), (72, 72))
    draw.text((70, 196), OG_NAME, font=ImageFont.truetype(bold, 64), fill="white")
    draw.text((72, 284), OG_ROLE, font=ImageFont.truetype(bold, 34), fill=(255, 138, 74))
    for i, line in enumerate(OG_LINES):
        draw.text((72, 358 + i * 42), line, font=ImageFont.truetype(medium, 30), fill=(230, 230, 230))
    draw.text((72, 530), OG_FOOTER, font=ImageFont.truetype(medium, 26), fill=(190, 190, 190))
    return img.convert("RGB")


def main():
    with tempfile.TemporaryDirectory() as tmp:
        bold, medium = instance(800, tmp), instance(500, tmp)
        d = g_path(bold)
        (PUBLIC / "icon.svg").write_text(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
            '<defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#ff7f3a"/>'
            '<stop offset=".55" stop-color="#ee5a14"/><stop offset="1" stop-color="#c94300"/></linearGradient></defs>'
            f'<circle cx="16" cy="16" r="16" fill="url(#s)"/><path fill="#150a04" d="{d}"/></svg>\n'
        )
        mark(256, bold).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
        mark(180, bold, (10, 10, 10, 255), 0.12).convert("RGB").save(PUBLIC / "apple-icon.png")
        social_card(bold, medium).save(PUBLIC / "og.png", optimize=True)
    print("Wrote icon.svg, favicon.ico, apple-icon.png and og.png\nG path:", d)


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Regenerate the brand assets in /public:

  public/icon.svg      Monogram mark (vector, glyph converted to a path so it
                       renders identically everywhere, no font needed)
  public/favicon.ico   16/32/48 px raster of the mark
  public/apple-icon.png 180 px raster of the mark
  public/og.png        1200x630 social preview card

Requirements: Python 3, Pillow, fontTools.

Fonts are not committed. Download them once into a folder and pass it in:

  mkdir -p /tmp/fonts && cd /tmp/fonts
  # Source Serif 4 (500, 500 italic), Inter (400, 500, 600), JetBrains Mono (500)
  # from https://fonts.google.com, saved as:
  #   serif.ttf serif-italic.ttf inter-400.ttf inter-500.ttf inter-600.ttf mono.ttf

  python3 scripts/generate-brand-assets.py /tmp/fonts

To change the text on the social card, edit OG_* constants below.
Colours mirror the tokens in src/app/globals.css.
"""

import io
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# Palette (light theme tokens)
PAGE = (251, 250, 247)
PAGE_MUTED = (244, 241, 235)
INK_200 = (224, 220, 211)
INK_400 = (122, 115, 104)
INK_600 = (77, 72, 66)
INK_900 = (26, 24, 22)
INK_950 = (15, 14, 12)
BRUSH = (170, 28, 26)

MONOGRAM = "G"

OG_EYEBROW = "FULL-STACK AI/ML ENGINEER  ·  BENGALURU, INDIA"
OG_TITLE = "Ganpati Kumar Sah"
OG_SUBTITLE = "Full-stack LLM products in Python, FastAPI and Next.js,"
OG_SUBTITLE_2 = "built for latency, cost and token efficiency."
OG_FOOTER_LEFT = "ganpatikrsah.site"
OG_FOOTER_RIGHT = "Cyte  ·  CPAA  ·  ShelterTonight"


def hex_(rgb):
    return "#%02x%02x%02x" % rgb


def glyph_path(font_path: Path, char: str, box: float, size: float, cx: float, baseline: float):
    """Return (svg_path_d, advance_width_px) for `char` scaled to `size` px."""
    font = TTFont(str(font_path))
    gs = font.getGlyphSet()
    name = font.getBestCmap()[ord(char)]
    upm = font["head"].unitsPerEm
    scale = size / upm
    glyph = gs[name]
    # Measure bounds to centre optically.
    from fontTools.pens.boundsPen import BoundsPen

    bp = BoundsPen(gs)
    glyph.draw(bp)
    xmin, ymin, xmax, ymax = bp.bounds
    width = (xmax - xmin) * scale
    dx = cx - width / 2 - xmin * scale
    pen = SVGPathPen(gs)
    # Flip Y (font units are y-up, SVG is y-down).
    tpen = TransformPen(pen, (scale, 0, 0, -scale, dx, baseline))
    glyph.draw(tpen)
    return pen.getCommands(), (xmax * scale + dx)


def build_icon_svg(fonts: Path) -> str:
    d, right_edge = glyph_path(fonts / "serif.ttf", MONOGRAM, 64, 44, 30, 47)
    dot_x = min(right_edge + 5, 52)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="{hex_(INK_900)}"/>
  <path d="{d}" fill="{hex_(PAGE)}"/>
  <circle cx="{dot_x:.1f}" cy="44" r="4" fill="#e5544a"/>
</svg>
"""


def render_mark(fonts: Path, px: int) -> Image.Image:
    """Raster version of the mark, drawn with Pillow at 4x then downsampled."""
    s = px * 4
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    dr = ImageDraw.Draw(img)
    dr.rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 14 / 64), fill=INK_900)
    font = ImageFont.truetype(str(fonts / "serif.ttf"), int(s * 44 / 64))
    bbox = dr.textbbox((0, 0), MONOGRAM, font=font, anchor="ls")
    w = bbox[2] - bbox[0]
    x = s * 30 / 64 - w / 2 - bbox[0]
    dr.text((x, s * 47 / 64), MONOGRAM, font=font, fill=PAGE, anchor="ls")
    right = x + bbox[2]
    cx = min(right + s * 5 / 64, s * 52 / 64)
    r = s * 4 / 64
    cy = s * 44 / 64
    dr.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(229, 84, 74))
    return img.resize((px, px), Image.LANCZOS)


def build_og(fonts: Path) -> Image.Image:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), PAGE)
    dr = ImageDraw.Draw(img)

    # Faint 64px grid, like the site hero.
    grid = (236, 233, 226)
    for x in range(0, W, 64):
        dr.line((x, 0, x, H), fill=grid, width=1)
    for y in range(0, H, 64):
        dr.line((0, y, W, y), fill=grid, width=1)

    pad = 80
    mono = ImageFont.truetype(str(fonts / "mono.ttf"), 20)
    serif = ImageFont.truetype(str(fonts / "serif.ttf"), 92)
    serif_i = ImageFont.truetype(str(fonts / "serif-italic.ttf"), 40)
    inter = ImageFont.truetype(str(fonts / "inter-500.ttf"), 24)

    mark = render_mark(fonts, 72)
    img.paste(mark, (pad, pad), mark)

    y = pad + 130
    dr.ellipse((pad, y + 6, pad + 10, y + 16), fill=BRUSH)
    dr.text((pad + 24, y), OG_EYEBROW, font=mono, fill=INK_400)

    dr.text((pad - 4, y + 44), OG_TITLE, font=serif, fill=INK_950)
    dr.text((pad, y + 168), OG_SUBTITLE, font=serif_i, fill=INK_600)
    dr.text((pad, y + 220), OG_SUBTITLE_2, font=serif_i, fill=INK_400)

    # Footer rule
    fy = H - pad - 10
    dr.line((pad, fy - 24, W - pad, fy - 24), fill=INK_200, width=2)
    dr.text((pad, fy), OG_FOOTER_LEFT, font=inter, fill=INK_900)
    tw = dr.textlength(OG_FOOTER_RIGHT, font=inter)
    dr.text((W - pad - tw, fy), OG_FOOTER_RIGHT, font=inter, fill=INK_400)
    return img


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    fonts = Path(sys.argv[1])

    (PUBLIC / "icon.svg").write_text(build_icon_svg(fonts))

    sizes = [16, 32, 48]
    big = render_mark(fonts, 256)
    big.save(PUBLIC / "favicon.ico", sizes=[(s, s) for s in sizes])

    render_mark(fonts, 180).save(PUBLIC / "apple-icon.png")
    build_og(fonts).save(PUBLIC / "og.png", optimize=True)
    print("Wrote icon.svg, favicon.ico, apple-icon.png, og.png to", PUBLIC)


if __name__ == "__main__":
    main()

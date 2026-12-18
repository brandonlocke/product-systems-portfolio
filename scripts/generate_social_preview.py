"""Render the portfolio's social card using its self-hosted fonts.

Requires Pillow and fonttools[woff]. Run after npm install.
"""
from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT = ROOT / 'node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2'
MONO_FONT = ROOT / 'node_modules/@fontsource-variable/martian-mono/files/martian-mono-latin-standard-normal.woff2'
SCALE = 2
PAPER = '#f8f7f2'
INK = '#222d2a'
GREEN = '#294f46'
MUTED = '#515d55'


def font(size, weight=550, file=FONT, **axes):
    variable = TTFont(file)
    static = instantiateVariableFont(variable, {'wght': weight, **axes}, inplace=True)
    static.flavor = None
    data = BytesIO()
    static.save(data)
    data.seek(0)
    return ImageFont.truetype(data, round(size * SCALE))


image = Image.new('RGB', (1200 * SCALE, 630 * SCALE), PAPER)
draw = ImageDraw.Draw(image)


def text(x, y, value, size, color=INK, weight=550, **font_options):
    draw.text((x * SCALE, y * SCALE), value, font=font(size, weight, **font_options), fill=color, anchor='lt')


def line(y):
    draw.line((72 * SCALE, y * SCALE, 1128 * SCALE, y * SCALE), fill='#d8dbd2', width=SCALE)


text(72, 47, 'Brandon Locke.', 26, weight=650)
text(897, 55, 'SELECTED WORK', 16, MUTED, 500, file=MONO_FONT, wdth=87.5)
line(105)
text(72, 161, 'Consumer Product Manager', 74)
text(72, 260, 'at CarAdvise.', 74, GREEN)
text(75, 418, 'Growth, experimentation and retention', 36, MUTED, 450)
line(542)
text(75, 574, 'brandonlocke.co', 21, GREEN, 600)

image = image.resize((1200, 630), Image.Resampling.LANCZOS)
for filename in ['social-preview-20261218.png', 'social-preview.png']:
    image.save(ROOT / 'public' / filename, optimize=True)

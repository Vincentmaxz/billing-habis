#!/usr/bin/env python3
"""Generate og.png (1200x630) — original art, no logos/screenshots."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
CREAM, INK, YELLOW, GREEN, NEON, GREY = (
    (246, 239, 220), (36, 29, 18), (242, 194, 48), (20, 102, 60),
    (18, 58, 125), (141, 136, 122))

def font(size, bold=True):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
    ]
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except OSError:
            continue
    return ImageFont.load_default()

img = Image.new("RGB", (W, H), CREAM)
d = ImageDraw.Draw(img)
# wall band + desk
d.rectangle([0, 470, W, H], fill=(154, 123, 79))
d.rectangle([0, 470, W, 486], fill=(196, 163, 109))
# neon sign
d.rounded_rectangle([700, 36, 1140, 104], 14, fill=NEON)
d.text((920, 70), "WARNET · PC 07", font=font(34), fill=(207, 228, 255), anchor="mm")
# CRT monitor (right)
d.rounded_rectangle([720, 140, 1130, 470], 36, fill=(164, 157, 139), outline=(110, 103, 87), width=6)
d.rounded_rectangle([756, 172, 1094, 420], 22, fill=(16, 36, 28))
d.text((925, 262), "59:59", font=font(104), fill=(184, 240, 201), anchor="mm")
d.text((925, 348), "Billing jalan…", font=font(34), fill=(184, 240, 201), anchor="mm")
d.rectangle([860, 470, 990, 500], fill=(109, 103, 87))
# PC 07 sticker
d.rounded_rectangle([668, 400, 772, 492], 10, fill=YELLOW, outline=INK, width=4)
d.text((720, 446), "PC\n07", font=font(38), fill=INK, anchor="mm", align="center")
# price sticker
d.rounded_rectangle([56, 392, 232, 470], 8, fill=YELLOW, outline=INK, width=3)
d.text((144, 431), "1 JAM\nRp3.000", font=font(30), fill=INK, anchor="mm", align="center")
# headline (left)
d.text((52, 54), "BILLING", font=font(104), fill=INK)
d.text((52, 162), "HABIS!", font=font(104), fill=GREEN)
d.text((56, 292), "One Hour at the Warnet", font=font(46), fill=INK)
d.text((56, 348), "An Internet Nostalgia Machine · 1999–2016", font=font(32, bold=False), fill=(90, 77, 51))
# bounty pill
d.rounded_rectangle([52, 512, 560, 584], 36, fill=INK)
d.text((306, 548), "POIDH BOUNTY #1585", font=font(38), fill=YELLOW, anchor="mm")

img.save(ROOT / "og.png", optimize=True)
print("wrote", ROOT / "og.png", img.size)

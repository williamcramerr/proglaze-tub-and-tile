#!/usr/bin/env python3
"""
Generate permanent, zero-subscription, print-ready QR codes (SVG + 300-DPI PNG + branded card)
for ProGlaze Tub & Tile.

Usage:
  python3 scripts/generate_qr.py
  python3 scripts/generate_qr.py https://proglazetubandtile.com
"""

import os
import sys
from pathlib import Path
import qrcode
from qrcode.image.svg import SvgPathImage
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "qr"
LOGO_PATH = ROOT / "ProGlaze_Oval_Logo_HighRes.png"
DEFAULT_URL = "https://williamcramerr.github.io/proglaze-tub-and-tile/"


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        ]
    )
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def build_qr_assets(url: str) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Error correction H (30%) ensures ultra-reliable scanning on truck magnets & flyers
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=28,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    # 1. Pure Black & White Vector SVG
    bw_svg_path = OUT_DIR / "proglaze-qr-bw.svg"
    bw_svg = qr.make_image(image_factory=SvgPathImage)
    bw_svg.save(str(bw_svg_path))

    # 2. Brand Deep Ocean Teal (#0D7377) Vector SVG
    teal_svg_path = OUT_DIR / "proglaze-qr-teal.svg"
    svg_text = bw_svg_path.read_text(encoding="utf-8")
    svg_text = svg_text.replace('fill="#000000"', 'fill="#0D7377"').replace("fill:#000000", "fill:#0D7377")
    teal_svg_path.write_text(svg_text, encoding="utf-8")

    # 3. 2000x2000 300-DPI Print-Ready Teal PNG (with crisp white quiet zone)
    qr_img = qr.make_image(fill_color="#0D7377", back_color="#FFFFFF").convert("RGB")
    qr_2000 = qr_img.resize((2000, 2000), Image.Resampling.NEAREST)
    png_path = OUT_DIR / "proglaze-qr-teal-2000px.png"
    qr_2000.save(png_path, "PNG", dpi=(300, 300), optimize=True)

    # 4. Branded Print-Ready Sticker / Flyer Block (1400x1850 @ 300 DPI)
    w, h = 1400, 1850
    card = Image.new("RGBA", (w, h), (255, 255, 255, 255))
    draw = ImageDraw.Draw(card)

    # Outer teal frame & aqua accent bar
    draw.rounded_rectangle([28, 28, w - 28, h - 28], radius=64, fill=(244, 249, 250, 255), outline=(13, 115, 119, 255), width=10)
    draw.rounded_rectangle([46, 46, w - 46, h - 46], radius=50, outline=(50, 224, 196, 255), width=4)

    # Top logo + ProGlaze wordmark (matches official OG preview styling)
    if LOGO_PATH.exists():
        logo = Image.open(LOGO_PATH).convert("RGBA")
        scale = min(460 / logo.width, 290 / logo.height)
        lw, lh = int(logo.width * scale), int(logo.height * scale)
        logo_resized = logo.resize((lw, lh), Image.Resampling.LANCZOS)
        card.alpha_composite(logo_resized, ((w - lw) // 2, 74))

    brand_font = load_font(62, bold=True)
    brand_text = "ProGlaze Tub & Tile"
    bb = draw.textbbox((0, 0), brand_text, font=brand_font)
    draw.text(((w - (bb[2] - bb[0])) // 2, 378), brand_text, font=brand_font, fill=(13, 115, 119, 255))
    draw.rectangle([w // 2 - 220, 456, w // 2 + 220, 463], fill=(50, 224, 196, 255))

    # Crisp white QR container card
    qr_box_size = 860
    qr_x = (w - qr_box_size) // 2
    qr_y = 510
    draw.rounded_rectangle(
        [qr_x - 24, qr_y - 24, qr_x + qr_box_size + 24, qr_y + qr_box_size + 24],
        radius=40,
        fill=(255, 255, 255, 255),
        outline=(13, 115, 119, 48),
        width=4,
    )
    qr_fit = qr_img.resize((qr_box_size, qr_box_size), Image.Resampling.NEAREST).convert("RGBA")
    card.alpha_composite(qr_fit, (qr_x, qr_y))

    # Bilingual scan prompt + phone number
    h1_font = load_font(54, bold=True)
    h2_font = load_font(40, bold=False)
    phone_font = load_font(62, bold=True)

    en_line = "Scan for a Free Estimate"
    es_line = "Escanea para Presupuesto Gratis"
    phone_line = "Call / Text (915) 240-1612"

    for text, font, y, color in (
        (en_line, h1_font, 1445, (13, 115, 119, 255)),
        (es_line, h2_font, 1522, (30, 41, 59, 255)),
        (phone_line, phone_font, 1635, (6, 63, 66, 255)),
    ):
        bbox = draw.textbbox((0, 0), text, font=font)
        tw = bbox[2] - bbox[0]
        draw.text(((w - tw) // 2, y), text, font=font, fill=color)

    card_path = OUT_DIR / "proglaze-qr-print-card.png"
    card.convert("RGB").save(card_path, "PNG", dpi=(300, 300), optimize=True)

    print(f"Generated QR assets for: {url}")
    for p in (teal_svg_path, bw_svg_path, png_path, card_path):
        print(f"  - {p.relative_to(ROOT)} ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    target_url = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_URL
    build_qr_assets(target_url)

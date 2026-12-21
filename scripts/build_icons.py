#!/usr/bin/env python3
"""
Generate transparent-cropped ProGlaze_Oval_Logo_HighRes.png (if starting from a white-bg source)
and build favicons + Open Graph share image directly from ProGlaze_Oval_Logo_HighRes.png.

Usage:
  # After replacing ProGlaze_Oval_Logo_HighRes.png with your own logo file:
  python3 scripts/build_icons.py
"""

import os
import sys
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
LOGO_PATH = ROOT / "ProGlaze_Oval_Logo_HighRes.png"
ASSETS_DIR = ROOT / "assets"


def remove_exterior_white(src_path: Path, dst_path: Path, threshold: int = 242) -> None:
    """Flood-fill remove only exterior near-white background, preserving interior porcelain white."""
    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    px = img.load()

    visited = bytearray(w * h)
    q = deque()

    def is_bg(r, g, b, a):
        return a < 10 or (r >= threshold and g >= threshold and b >= threshold)

    # Seed from all four borders
    for x in range(w):
        for y in (0, h - 1):
            if is_bg(*px[x, y]):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if is_bg(*px[x, y]):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx] and is_bg(*px[nx, ny]):
                    visited[idx] = 1
                    q.append((nx, ny))

    # Build alpha mask: 0 for exterior visited, 255 for foreground, with 1px soft feather on boundary
    mask = Image.new("L", (w, h), 255)
    mpx = mask.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            if visited[row + x]:
                mpx[x, y] = 0

    # Slightly erode & smooth the exterior edge by 0.6px to eliminate white fringe
    soft_mask = mask.filter(ImageFilter.GaussianBlur(radius=0.8))
    spx = soft_mask.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            r, g, b, a = px[x, y]
            if visited[row + x]:
                px[x, y] = (r, g, b, 0)
            else:
                new_a = min(a, spx[x, y])
                px[x, y] = (r, g, b, new_a)

    bbox = img.getbbox()
    if bbox:
        pad = 12
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(w, bbox[2] + pad)
        bottom = min(h, bbox[3] + pad)
        img = img.crop((left, top, right, bottom))

    # Keep crisp high-res width around 960px (plenty for 3x retina while super fast over LTE)
    max_w = 960
    if img.width > max_w:
        ratio = max_w / img.width
        img = img.resize((max_w, int(img.height * ratio)), Image.Resampling.LANCZOS)

    img.save(dst_path, "PNG", optimize=True)
    print(f"Saved transparent cropped logo -> {dst_path} ({img.width}x{img.height}, {dst_path.stat().st_size // 1024} KB)")


def fit_on_square(logo: Image.Image, size: int, bg_color=(244, 249, 250, 255), padding_ratio: float = 0.08) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), bg_color)
    pad = int(size * padding_ratio)
    avail = size - 2 * pad
    scale = min(avail / logo.width, avail / logo.height)
    nw = max(1, int(round(logo.width * scale)))
    nh = max(1, int(round(logo.height * scale)))
    resized = logo.resize((nw, nh), Image.Resampling.LANCZOS)
    x = (size - nw) // 2
    y = (size - nh) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas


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


def build_og_image(logo: Image.Image, out_path: Path) -> None:
    w, h = 1200, 630
    img = Image.new("RGBA", (w, h), (244, 249, 250, 255))
    draw = ImageDraw.Draw(img)

    # Subtle vertical pale-mist to soft-aqua-tint gradient
    for y in range(h):
        t = y / (h - 1)
        r = int(244 * (1 - t) + 230 * t)
        g = int(249 * (1 - t) + 245 * t)
        b = int(250 * (1 - t) + 245 * t)
        draw.line([(0, y), (w, y)], fill=(r, g, b, 255))

    # Deep Ocean Teal top accent bar & bottom footer strip
    draw.rectangle([0, 0, w, 12], fill=(13, 115, 119, 255))
    draw.rectangle([0, h - 88, w, h], fill=(13, 115, 119, 255))
    draw.rectangle([0, h - 94, w, h - 88], fill=(50, 224, 196, 255))

    # Place centered logo in upper/middle area
    max_logo_w, max_logo_h = 560, 310
    scale = min(max_logo_w / logo.width, max_logo_h / logo.height)
    nw, nh = int(logo.width * scale), int(logo.height * scale)
    resized = logo.resize((nw, nh), Image.Resampling.LANCZOS)
    img.alpha_composite(resized, ((w - nw) // 2, 56))

    # Headline text beneath logo
    title_font = load_font(38, bold=True)
    sub_font = load_font(24, bold=False)
    cta_font = load_font(30, bold=True)

    title = "Tub, Tile, Shower & Countertop Refinishing"
    tb = draw.textbbox((0, 0), title, font=title_font)
    draw.text(((w - (tb[2] - tb[0])) // 2, 392), title, font=title_font, fill=(13, 115, 119, 255))

    sub = "English & Español  •  Call or Text for a Free Estimate"
    sb = draw.textbbox((0, 0), sub, font=sub_font)
    draw.text(((w - (sb[2] - sb[0])) // 2, 448), sub, font=sub_font, fill=(30, 41, 59, 255))

    # Bottom teal bar text
    phone_line = "Call / Text  (915) 240-1612"
    pb = draw.textbbox((0, 0), phone_line, font=cta_font)
    draw.text(((w - (pb[2] - pb[0])) // 2, h - 64), phone_line, font=cta_font, fill=(255, 255, 255, 255))

    img.convert("RGB").save(out_path, "PNG", optimize=True)
    print(f"Saved OG image -> {out_path} ({out_path.stat().st_size // 1024} KB)")


def build_all() -> None:
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    if not LOGO_PATH.exists():
        print(f"Error: {LOGO_PATH} not found.", file=sys.stderr)
        sys.exit(1)

    logo = Image.open(LOGO_PATH).convert("RGBA")

    # Transparent-background favicons for browser tabs
    f32 = fit_on_square(logo, 32, bg_color=(255, 255, 255, 0), padding_ratio=0.04)
    f32.save(ASSETS_DIR / "favicon-32x32.png", "PNG", optimize=True)

    f192 = fit_on_square(logo, 192, bg_color=(244, 249, 250, 255), padding_ratio=0.08)
    f192.save(ASSETS_DIR / "favicon-192x192.png", "PNG", optimize=True)

    apple = fit_on_square(logo, 180, bg_color=(244, 249, 250, 255), padding_ratio=0.08).convert("RGB")
    apple.save(ASSETS_DIR / "apple-touch-icon.png", "PNG", optimize=True)

    # Multi-size favicon.ico in root
    ico_base = fit_on_square(logo, 64, bg_color=(255, 255, 255, 0), padding_ratio=0.04)
    ico_base.save(ROOT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

    # OG image (1200x630)
    build_og_image(logo, ASSETS_DIR / "og-image.png")
    print("All icons and OG image generated successfully.")


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--extract":
        remove_exterior_white(Path(sys.argv[2]), LOGO_PATH)
    build_all()

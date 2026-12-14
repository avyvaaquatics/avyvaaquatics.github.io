#!/usr/bin/env python3
"""카톡·SNS 공유 카드(og-avyva.jpg 1200×630) — 새 ΛVYVΛ 로고 반영."""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "assets/img")
OUT = os.path.join(ROOT, "assets/og-avyva.jpg")

SERIF_IT = "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"
SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
SANS_KR = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"
SANS_KR_MED = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"

W, H = 1200, 630
MINT = (143, 231, 221)
MINT_HI = (201, 246, 239)


def gradient_bg():
    base = Image.new("RGB", (W, H), (7, 26, 43))
    px = base.load()
    for y in range(H):
        t = y / (H - 1)
        # 위쪽은 밝은 딥틸, 아래는 딥네이비
        r = int(10 + (4 - 10) * t)
        g = int(46 + (18 - 46) * t)
        b = int(62 + (31 - 62) * t)
        for x in range(W):
            px[x, y] = (r, g, b)

    glow = Image.new("RGB", (W, H), (0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-260, -300, 640, 420), fill=(46, 120, 116))
    gd.ellipse((640, -260, 1360, 340), fill=(30, 96, 96))
    glow = glow.filter(ImageFilter.GaussianBlur(150))
    return Image.blend(base, glow, 0.55)


def tracked(draw, xy, text, font, fill, track):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + track


def main():
    canvas = gradient_bg().convert("RGBA")

    # 민타 광원
    halo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.ellipse((700, 60, 1180, 560), fill=(143, 231, 221, 60))
    halo = halo.filter(ImageFilter.GaussianBlur(90))
    canvas = Image.alpha_composite(canvas, halo)

    emblem = Image.open(os.path.join(IMG, "logo-emblem-aqua.png")).convert("RGBA")
    emblem.thumbnail((360, 360), Image.LANCZOS)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sh = Image.new("RGBA", (emblem.width + 80, emblem.height + 80), (0, 0, 0, 0))
    sh.paste(emblem, (40, 40), emblem)
    sh = sh.resize((sh.width, sh.height)).filter(ImageFilter.GaussianBlur(26))
    shadow.paste(sh, (int(W * 0.72) - emblem.width // 2 - 40,
                      (H - emblem.height) // 2 - 40), sh)
    canvas = Image.alpha_composite(canvas, shadow)
    canvas.paste(emblem, (int(W * 0.72) - emblem.width // 2,
                          (H - emblem.height) // 2), emblem)

    d = ImageDraw.Draw(canvas)
    f_eyebrow = ImageFont.truetype(SANS_KR_MED, 13)
    f_serif = ImageFont.truetype(SERIF_IT, 64)
    f_kr = ImageFont.truetype(SANS_KR, 21)
    f_meta = ImageFont.truetype(SANS_KR_MED, 12)

    tracked(d, (80, 150), "FREEDIVING · RESORT WEAR & GEAR", f_eyebrow, MINT, 4.2)
    d.line((80, 182, 152, 182), fill=(143, 231, 221, 160), width=1)

    d.text((78, 214), "Glide with", font=f_serif, fill=(255, 255, 255))
    d.text((78, 292), "the ocean", font=f_serif, fill=MINT_HI)

    d.text((80, 400), "프리다이버가 직접 만드는", font=f_kr, fill=(214, 244, 240))
    d.text((80, 432), "아쿠아·리조트 웨어 & 기어", font=f_kr, fill=(214, 244, 240))

    tracked(d, (80, 530), "ΛVYVΛ™   ·   EST. 2026   ·   COMING SOON", f_meta,
            (143, 231, 221), 3.0)

    canvas.convert("RGB").save(OUT, "JPEG", quality=90, optimize=True, progressive=True)
    print("saved", OUT, os.path.getsize(OUT) // 1024, "KB")


if __name__ == "__main__":
    main()

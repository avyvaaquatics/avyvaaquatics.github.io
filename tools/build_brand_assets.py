#!/usr/bin/env python3
"""AVYVA 브랜드 이미지 빌드 — 2026-12-14 새 로고(다이버 Y 워드마크 · 만타 엠블럼) 반영.

원본(사용자가 보낸 사진/캡처):
  attachments/2026-12-14/44664-*.jpg  다이버 Y 워드마크 (검은 배경)
  attachments/2026-12-14/44521-*.jpg  만타 + 다이버 + ΛVYVΛ 엠블럼 (휴대폰 캡처)
  attachments/2026-12-14/44803-*.jpg  핑크 웻수트 다이버 수중 사진

결과: avyva-homepage/assets/img/ 의 투명 PNG 로고와 story-diver.jpg
사용법: python3 avyva-homepage/tools/build_brand_assets.py
"""
import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WS = os.path.dirname(ROOT)
ATT = os.path.join(WS, "attachments/2026-12-14")
OUT = os.path.join(ROOT, "assets/img")

WORDMARK_SRC = os.path.join(ATT, "44664-a10d0cb1641e4187b0a660400ca8a0ca.jpg")
EMBLEM_SRC = os.path.join(ATT, "44521-9016c2f40ea04d8886bf1e017059bf6d.jpg")
DIVER_SRC = os.path.join(ATT, "44803-e642f8ad9331435eb40da7518cb6bba1.jpg")
BEANIE_SRC = os.path.join(ATT, "44804-c00cf1487b2d4325942b048d1d09df67.jpg")
POSTER_SRC = os.path.join(ATT, "44561-29caffab27074863b11d4d25c0d86bcf.jpg")

MINT = (159, 227, 219)      # #9FE3DB — 크리스프 아쿠아 민트
WHITE = (255, 255, 255)
INK = (15, 31, 43)          # #0F1F2B


def matte(img, color, ref=210.0, floor=0.045):
    """검은 배경 위의 단색 그래픽을 알파 매트로 바꾼다.

    배경(0)은 완전 투명, 그래픽(밝기 ref 이상)은 불투명. 가장자리 안티에일리어싱은
    밝기 = 덮인 비율이므로 그대로 알파가 되고, RGB는 목표 색으로 고정해
    검은 테두리(할로)가 남지 않는다.
    """
    a = np.asarray(img.convert("RGB")).astype(np.float32)
    lum = a.max(axis=2) / ref
    alpha = np.clip(lum, 0.0, 1.0)
    alpha[alpha < floor] = 0.0
    alpha = np.round(alpha * 255).astype(np.uint8)
    rgba = np.zeros(a.shape[:2] + (4,), dtype=np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = color
    rgba[..., 3] = alpha
    return Image.fromarray(rgba, "RGBA")


def crop_content(img, y0=0, y1=None, pad=6, thresh=60):
    """행 범위 안에서 실제 그림 영역만 잘라 낸다 (휴대폰 UI 바 제거용)."""
    g = np.asarray(img.convert("L"))
    y1 = g.shape[0] if y1 is None else y1
    band = g[y0:y1] > thresh
    ys, xs = np.where(band)
    top, bottom = ys.min() + y0, ys.max() + y0
    left, right = xs.min(), xs.max()
    box = (max(left - pad, 0), max(top - pad, 0),
           min(right + pad, img.width), min(bottom + pad, img.height))
    return img.crop(box)


def save(im, name, width):
    if im.width > width:
        h = round(im.height * width / im.width)
        im = im.resize((width, h), Image.LANCZOS)
    path = os.path.join(OUT, name)
    im.save(path, "PNG", optimize=True)
    print(f"  {name}: {im.size}, {os.path.getsize(path)//1024}KB")


def build_wordmark():
    src = Image.open(WORDMARK_SRC)
    # 44664 은 전체가 로고 — 여백만 정리하고 매트 처리
    cut = crop_content(src, pad=8)
    for color, name in ((MINT, "logo-wordmark-aqua.png"),
                        (WHITE, "logo-wordmark-white.png"),
                        (INK, "logo-wordmark-ink.png")):
        save(matte(cut, color), name, 1600)


def build_emblem():
    src = Image.open(EMBLEM_SRC)
    # 휴대폰 캡처: y 40~81 상단 상태바, y 1944~1955 하단 홈 인디케이터 → 잘라냄
    full = crop_content(src, y0=300, y1=1700, pad=10)
    save(matte(full, MINT), "logo-emblem-aqua.png", 1200)
    save(matte(full, WHITE), "logo-emblem-white.png", 1200)

    manta = crop_content(src, y0=470, y1=1150, pad=10)
    save(matte(manta, MINT), "logo-manta-aqua.png", 1000)
    save(matte(manta, WHITE), "logo-manta-white.png", 1000)


def build_story_photo():
    src = Image.open(DIVER_SRC).convert("RGB")   # 720x1280
    w, h = src.size
    target_h = round(w * 5 / 4)                  # 4:5
    top = max(0, min(h - target_h, 210))         # 얼굴·후드가 위쪽에 오도록
    im = src.crop((0, top, w, top + target_h))
    im = im.resize((900, 1125), Image.LANCZOS)
    path = os.path.join(OUT, "story-diver.jpg")
    im.save(path, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"  story-diver.jpg: {im.size}, {os.path.getsize(path)//1024}KB")


def build_icons():
    """파비콘 — 네이비 라운드 사각형 위에 새 만타 심볼."""
    manta = matte(crop_content(Image.open(EMBLEM_SRC), y0=470, y1=1150, pad=10), MINT)
    for size, name in ((512, "icon-512.png"), (180, "apple-touch-icon.png")):
        bg = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        from PIL import ImageDraw
        ImageDraw.Draw(bg).rounded_rectangle(
            (0, 0, size - 1, size - 1), radius=int(size * 0.2), fill=(7, 26, 43, 255))
        inner_w = int(size * 0.74)
        m = manta.copy()
        m.thumbnail((inner_w, inner_w), Image.LANCZOS)
        bg.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
        path = os.path.join(ROOT, "assets", name)
        bg.save(path, "PNG", optimize=True)
        print(f"  {name}: {size}px, {os.path.getsize(path)//1024}KB")


def build_editorial():
    """비니 패치 클로즈업(브랜드 에디토리얼) + 만타 아트 포스터(딥 오션 민트)."""
    src = Image.open(BEANIE_SRC).convert("RGB")      # 720x1280
    w, h = src.size
    target_h = round(w * 5 / 4)
    top = max(0, min(h - target_h, 180))
    beanie = src.crop((0, top, w, top + target_h)).resize((720, 900), Image.LANCZOS)
    path = os.path.join(OUT, "editorial-beanie-patch.jpg")
    beanie.save(path, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"  editorial-beanie-patch.jpg: {beanie.size}, {os.path.getsize(path)//1024}KB")

    poster = Image.open(POSTER_SRC).convert("RGB")
    path = os.path.join(OUT, "editorial-manta-poster.jpg")
    poster.save(path, "JPEG", quality=94, optimize=True, progressive=True)
    print(f"  editorial-manta-poster.jpg: {poster.size}, {os.path.getsize(path)//1024}KB")


if __name__ == "__main__":
    print("브랜드 이미지 빌드")
    build_wordmark()
    build_emblem()
    build_story_photo()
    build_icons()
    build_editorial()

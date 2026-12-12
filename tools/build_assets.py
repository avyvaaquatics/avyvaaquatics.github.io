#!/usr/bin/env python3
"""AVYVA 홈페이지 이미지 빌드 스크립트.

원본: downloads/avyva-smartstore/package/ (스마트스토어 등록용 정규화 이미지)
결과: avyva-homepage/assets/img/  (카드 720x900 · 갤러리 최대 1200px)

사용법:  python3 avyva-homepage/tools/build_assets.py
이미지를 바꿀 때는 ITEMS 의 원본 파일명만 고치고 다시 실행합니다.
"""
import os
from PIL import Image, ImageOps, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # avyva-homepage
WS = os.path.dirname(ROOT)                                            # workspace
SRC = os.path.join(WS, "downloads/avyva-smartstore/package")
OUT = os.path.join(ROOT, "assets/img")

CARD_W, CARD_H = 720, 900      # 4:5
GALLERY_MAX = 1200
Q = 84

# (slug, [ (원본파일, 출력번호, fit) ... ])  fit: cover=4:5 크롭 / contain=여백 유지
ITEMS = [
    ("01", [("01_기본로고티1_앞.jpg", "1", "cover"), ("01_기본로고티1_뒤.jpg", "2", "cover")]),
    ("02", [("02_기본로고티2_포즈2.jpg", "1", "cover"), ("02_기본로고티2_포즈1.jpg", "2", "cover")]),
    ("03", [("03_그래픽보트파카.jpg", "1", "cover")]),
    ("04", [("04_코듀로이볼캡_로고.jpg", "1", "cover"), ("04_코듀로이볼캡_만타.jpg", "2", "cover"),
            ("04_코듀로이볼캡_뒤.jpg", "3", "cover")]),
    ("05", [("05_자카드니트비니.jpg", "1", "cover")]),
    ("06", [("06_고양이귀다이빙후드.jpg", "1", "cover")]),
    ("07", [("07_3D리본수영모.jpg", "1", "cover")]),
    ("08", [("08_마카롱투명마스크.jpg", "1", "cover")]),
    ("09", [("09_롱핀메쉬백팩.jpg", "1", "cover")]),
    ("10", [("10_마스크스트랩패드_디테일.jpg", "1", "cover")]),
    ("11", [("11_아쿠아산호헤어핀.jpg", "1", "cover")]),
]


def fit_card(im, mode):
    """4:5 카드 비율로 맞춘다. contain 이면 흰 여백."""
    if mode == "cover":
        return ImageOps.fit(im.convert("RGB"), (CARD_W, CARD_H),
                            method=Image.LANCZOS, centering=(0.5, 0.5))
    canvas = Image.new("RGB", (CARD_W, CARD_H), (255, 255, 255))
    inner = ImageOps.contain(im.convert("RGB"), (CARD_W, CARD_H), method=Image.LANCZOS)
    canvas.paste(inner, ((CARD_W - inner.width) // 2, (CARD_H - inner.height) // 2))
    return canvas


def save(im, path, q=Q):
    im.save(path, "JPEG", quality=q, optimize=True, progressive=True)
    return os.path.getsize(path)


def build_items():
    total = 0
    for slug, shots in ITEMS:
        for src_name, num, mode in shots:
            src_path = os.path.join(SRC, src_name)
            im = Image.open(src_path)
            # 카드(대표=1번)
            if num == "1":
                card = fit_card(im, mode)
                total += save(card, os.path.join(OUT, f"{slug}-card.jpg"))
            # 갤러리 원본 비율 유지
            g = im.convert("RGB")
            g.thumbnail((GALLERY_MAX, GALLERY_MAX), Image.LANCZOS)
            total += save(g, os.path.join(OUT, f"{slug}-{num}.jpg"))
    return total


def build_hero():
    im = Image.open(os.path.join(SRC, "06_고양이귀다이빙후드.jpg"))
    hero = ImageOps.fit(im.convert("RGB"), (1000, 1250), method=Image.LANCZOS, centering=(0.5, 0.42))
    return save(hero, os.path.join(OUT, "hero.jpg"), q=86)


def build_banner():
    im = Image.open(os.path.join(SRC, "00_AVYVA_브랜드_상세배너.jpg")).convert("RGB")
    im.thumbnail((860, 1200), Image.LANCZOS)
    return save(im, os.path.join(OUT, "brand-banner.jpg"), q=86)


def build_og():
    """카톡·SNS 공유용 1200x630 카드."""
    from PIL import ImageFont
    W, H = 1200, 630
    base = Image.open(os.path.join(OUT, "hero.jpg")).convert("RGB")
    base = ImageOps.fit(base, (W, H), method=Image.LANCZOS, centering=(0.62, 0.35))
    # 네이비 그라디언트 오버레이 (왼쪽 진하게)
    overlay = Image.new("RGB", (W, H), (7, 26, 43))
    mask = Image.new("L", (W, H))
    d = ImageDraw.Draw(mask)
    for x in range(W):
        # 왼쪽 96% -> 오른쪽 35%
        v = int(246 - (x / W) * 158)
        d.line([(x, 0), (x, H)], fill=v)
    og = Image.composite(overlay, base, mask)
    # 아래쪽 살짝 어둡게
    shade = Image.new("L", (W, H))
    ds = ImageDraw.Draw(shade)
    for y in range(H):
        ds.line([(0, y), (W, y)], fill=int(90 * (y / H) ** 2))
    og = Image.composite(Image.new("RGB", (W, H), (7, 26, 43)), og, shade)

    draw = ImageDraw.Draw(og)
    kr = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"
    f_mark = ImageFont.truetype(kr, 96)
    f_line = ImageFont.truetype(kr, 40)
    f_small = ImageFont.truetype(kr, 22)

    draw.text((84, 92), "AVYVA  ·  아비바", font=f_small, fill=(127, 209, 207))
    draw.text((84, 150), "ΛVYVΛ™", font=f_mark, fill=(255, 255, 255), spacing=10)
    draw.line([(88, 290), (300, 290)], fill=(127, 209, 207), width=2)
    draw.text((84, 316), "Glide with the ocean", font=f_line, fill=(255, 255, 255))
    draw.text((84, 380), "프리다이버가 직접 만드는 아쿠아·리조트 웨어 & 기어",
              font=f_small, fill=(226, 236, 238))
    draw.text((84, 520), "COMING SOON 2026   |   smartstore.naver.com/avyva",
              font=f_small, fill=(127, 209, 207))

    path = os.path.join(ROOT, "assets/og-avyva.jpg")
    og.save(path, "JPEG", quality=88, optimize=True, progressive=True)
    return os.path.getsize(path)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    total = build_items()
    total += build_hero() + build_banner() + build_og()
    files = sorted(os.listdir(OUT))
    print(f"{len(files)} files · {total/1024/1024:.2f} MB")
    for f in files:
        print(f"  {f:28s} {os.path.getsize(os.path.join(OUT, f))//1024:5d} KB")

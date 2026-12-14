#!/usr/bin/env python3
"""AVYVA 홈페이지 — 발리 보드워크 화보 컷(티셔츠·볼캡) 이미지 빌드.

원본: downloads/avyva-bali-v2-front.png  (볼캡 앞면 로고 + 블랙 로고티 앞면)
      downloads/avyva-bali-v2-back.png   (블랙 로고티 뒷면 프린트 + 볼캡 뒷면)
결과: avyva-homepage/assets/img/
      bali-front.jpg  착용 앞면 (품목 01·04 갤러리 공용)
      bali-back.jpg   착용 뒷면 (품목 01 갤러리)
      01-card.jpg     로고티 #1 카드(4:5) — 착용 앞면 크롭
      04-card.jpg     볼캡 카드(4:5) — 모자 클로즈업 크룹

사용법: python3 avyva-homepage/tools/build_bali_shots.py
"""
import os
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # avyva-homepage
WS = os.path.dirname(ROOT)                                            # workspace
OUT = os.path.join(ROOT, "assets/img")

CARD_W, CARD_H = 720, 900
GALLERY_MAX = 1200
Q = 84

FRONT = os.path.join(WS, "downloads/avyva-bali-v2-front.png")
BACK = os.path.join(WS, "downloads/avyva-bali-v2-back.png")

# 카드 크롭 (원본 픽셀 기준 좌상·우하) — 머리와 로고가 잘리지 않는 위치로 고정
CARD_CROPS = {
    "01-card.jpg": (0, 150, 1024, 1430),    # 전신에 가깝게, 모자 위 여백 유지
    "04-card.jpg": (120, 60, 820, 935),     # 모자와 얼굴 중심
}


def save(im, path, q=Q):
    im.save(path, "JPEG", quality=q, optimize=True, progressive=True)
    return os.path.getsize(path)


def gallery(src, name):
    im = Image.open(src).convert("RGB")
    im.thumbnail((GALLERY_MAX, GALLERY_MAX), Image.LANCZOS)
    return save(im, os.path.join(OUT, name))


def card(src, name):
    im = Image.open(src).convert("RGB")
    im = im.crop(CARD_CROPS[name])
    im = ImageOps.fit(im, (CARD_W, CARD_H), method=Image.LANCZOS)
    return save(im, os.path.join(OUT, name))


if __name__ == "__main__":
    print("bali-front.jpg", gallery(FRONT, "bali-front.jpg"))
    print("bali-back.jpg", gallery(BACK, "bali-back.jpg"))
    print("01-card.jpg", card(FRONT, "01-card.jpg"))
    print("04-card.jpg", card(FRONT, "04-card.jpg"))

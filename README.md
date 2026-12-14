# AVYVA — Official Homepage

프리다이빙 · 서프 & 다이브 · 아쿠아틱스 브랜드 **AVYVA(아비바, ΛVYVΛ™)** 공식 홈페이지.
순수 HTML / CSS / JavaScript 정적 사이트로, GitHub Pages에 그대로 배포됩니다.

- 라이브: https://avyvaaquatics.github.io/avyvaofficial/
- 스마트스토어: https://smartstore.naver.com/avyva
- 인스타그램: https://www.instagram.com/avyva.official/
- 카카오톡: https://open.kakao.com/me/AVYVA
- 문의: avyvaoffical@gmail.com · 010-5963-8205

## 파일 구조

```
index.html          페이지 전체 (히어로 · 스토리 · 에디토리얼 · 컬렉션 11품목 · 문의)
styles.css          디자인 (딥 오션 네이비 + 아쿠아 민트 + 크림)
app.js              상품 데이터(11품목) + 필터 · 상세 모달 · 메뉴
assets/img/         웹용으로 최적화한 이미지 (카드 720×900, 갤러리 최대 1200px)
assets/img/logo-*   ΛVYVΛ 새 로고 (다이버 Y 워드마크 · 만타+다이버 엠블럼, 투명 PNG)
assets/og-avyva.jpg 카톡·SNS 공유용 카드 이미지 (1200×630)
assets/icon-512.png, assets/apple-touch-icon.png  파비콘 (만타 심볼)
tools/build_assets.py       원본 이미지 → 웹용 이미지 빌드 스크립트
tools/build_brand_assets.py 새 로고·에디토리얼 이미지 빌드 스크립트
```

## 고치는 법

### 상품 정보(이름·소개·특징·사양·이미지)
`app.js` 맨 위 `PRODUCTS` 객체를 수정합니다. 키(`'01'`~`'11'`)와 `index.html`의
`.card[data-id]` 값이 서로 맞아야 카드와 모달이 연결됩니다.

가격·옵션이 확정되면:
1. `app.js`의 `specs`에서 `샘플 확정 후 공개` 문구를 실제 값으로 교체
2. `index.html`의 `<span class="badge">Coming soon</span>`을 삭제하거나 `In stock` 등으로 변경
3. 히어로의 `COMING SOON` 문구(hero__meta)도 함께 수정

### 이미지
원본은 `downloads/avyva-smartstore/package/`에 있고, 아래를 실행하면
`assets/img/`가 다시 만들어집니다. (Pillow 필요)

```bash
python3 tools/build_assets.py
```

새 사진으로 바꿀 때는 `build_assets.py`의 `ITEMS` 목록에서 원본 파일명만 고치면 됩니다.

### 로고·브랜드 이미지
새 로고(다이버 Y 워드마크, 만타+다이버 엠블럼)와 에디토리얼 이미지는
`tools/build_brand_assets.py`가 만듭니다. 원본 경로는 스크립트 상단에 있습니다.

```bash
python3 tools/build_brand_assets.py
```

### 배포
`main` 브랜치에 푸시하면 GitHub Pages가 자동으로 다시 배포합니다(1~2분).

```bash
git add -A && git commit -m "내용 수정" && git push
```

## 참고
- 제품 이미지는 출시 전 시안이며, 실제 제품과 색상·사양이 다를 수 있습니다.
- 스마트스토어 등록 원고: `avyva-sourcing-record/AVYVA-스마트스토어-등록가이드.md`

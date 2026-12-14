#!/usr/bin/env bash
# AVYVA 홈페이지 — GitHub Pages 배포 스크립트
# 사용법: tools/deploy.sh [저장소이름]   (기본값 avyvaaquatics.github.io — 조직 Pages 루트 저장소)
#
# 전제: github.com/avyvaaquatics 조직에 해당 이름의 **빈 공개 저장소**가 이미 있어야 합니다.
#       (Pickle의 GitHub 연결에는 저장소 생성 권한이 없어 사용자가 한 번 만들어 주어야 합니다.)
set -euo pipefail
REPO="${1:-avyvaaquatics.github.io}"
OWNER="avyvaaquatics"
cd "$(dirname "$0")/.."

if ! gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
  echo "✗ $OWNER/$REPO 저장소가 없습니다. github.com/new 에서 빈 공개 저장소로 먼저 만들어 주세요." >&2
  exit 1
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/$OWNER/$REPO.git"
else
  git remote add origin "https://github.com/$OWNER/$REPO.git"
fi

git push -u origin main

# Pages 주소: 조직 루트 저장소(<조직>.github.io)는 / 아래, 그 밖의 저장소는 /<저장소>/ 아래
if [ "$REPO" = "$OWNER.github.io" ]; then
  SITE="https://$OWNER.github.io/"
else
  SITE="https://$OWNER.github.io/$REPO/"
fi

# GitHub Pages 활성화 (이미 켜져 있으면 409 — 무시)
gh api -X POST "repos/$OWNER/$REPO/pages" \
  -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1 \
  && echo "✓ Pages 활성화 요청 완료" \
  || echo "· Pages 활성화는 API로 안 되었습니다. 저장소 Settings → Pages → Branch: main / (root) 에서 한 번 눌러 주세요."

for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$SITE")
  echo "  [$i] $SITE → $code"
  [ "$code" = "200" ] && break
  sleep 10
done

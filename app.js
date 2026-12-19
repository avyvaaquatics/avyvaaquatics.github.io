/* ==========================================================================
   AVYVA — 상품 데이터 + 인터랙션
   ========================================================================== */
(function () {
  'use strict';

  var STORE = 'https://smartstore.naver.com/avyva';
  var KAKAO = 'https://open.kakao.com/me/AVYVA';

  /* ---------- 11개 품목 (스마트스토어 등록 가이드 기준) ---------- */
  var PRODUCTS = {
    '01': {
      cat: '티셔츠·남방',
      price: [29000, 23000],
      name: '기본 로고티 #1 — 블랙',
      head: '검정 한 장이면 충분합니다',
      sub: '앞면은 로고 하나, 뒷면은 만타와 FREEDIVING. 물속과 물 밖을 같은 톤으로 잇는 기본 티셔츠.',
      features: [
        ['앞면 센터 로고', '가슴 중앙 ΛVYVΛ™ 로고 한 점. 어떤 하의에도 붙는 단정한 배치.'],
        ['뒷면 만타 그래픽', '등판에 만타와 FREEDIVING 레터링. 뒤에서 보는 사람에게 브랜드를 남깁니다.'],
        ['물놀이·일상 겸용', '수영장·바다·일상복으로 함께 입는 기준으로 소재를 잡습니다.']
      ],
      specs: [['컬러', '블랙'], ['사이즈', 'S~XL 예정'], ['소재', '면·폴리 혼용 예정'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/bali-front.jpg', '발리 보드워크에서 AVYVA 기본 로고티 #1 블랙을 입은 모델 — 앞면'],
        ['assets/img/bali-back.jpg', '발리 보드워크에서 AVYVA 기본 로고티 #1 블랙 뒷면 프린트를 보여주는 모델'],
        ['assets/img/01-1.jpg', 'AVYVA 기본 로고티 #1 블랙 앞면'],
        ['assets/img/01-2.jpg', 'AVYVA 기본 로고티 #1 블랙 뒷면 만타 그래픽']
      ]
    },
    '02': {
      cat: '티셔츠·남방',
      price: [29000, 23000],
      name: '기본 로고티 #2 — 블랙 4포즈',
      head: '네 번의 포즈, 한 벌의 블랙',
      sub: '같은 블랙 위에 네 가지 포즈를 나눠 담은 그래픽 티셔츠. 팀·커플·체험단 단체복으로 쓰기 좋은 구성.',
      features: [
        ['4포즈 그래픽', '포즈마다 다른 실루엣을 한 장에 배치. 단체로 맞춰도 서로 다른 표정.'],
        ['인쇄 방식', 'DTF 열전사 예정. 세탁 후 크랙 여부를 샘플로 검증합니다.'],
        ['단체 주문', '팀·강사·동호회 단위 주문을 염두에 둔 수량·사이즈 구성.']
      ],
      specs: [['컬러', '블랙'], ['사이즈', '샘플 확정 후 공개'], ['인쇄', 'DTF 열전사 예정'], ['제조', '중국']],
      images: [
        ['assets/img/02-1.jpg', 'AVYVA 기본 로고티 #2 블랙 4포즈 티셔츠'],
        ['assets/img/02-2.jpg', 'AVYVA 기본 로고티 #2 착용 컷']
      ]
    },
    '04': {
      cat: '모자·비니',
      price: [38000, 29000],
      name: '코듀로이 6패널 볼캡',
      head: '물놀이 끝나고 쓰는 모자',
      sub: '6패널 코듀로이 볼캡. 앞면과 뒷면에 로고와 만타를 나눠 넣어 어느 쪽에서 봐도 브랜드가 남습니다.',
      features: [
        ['6패널 코듀로이', '골이 살아 있는 원단으로 형태가 무너지지 않는 클래식 6패널.'],
        ['앞·뒤 로고', '앞면 로고 자수/프린트, 뒷면 만타 그래픽. 네 가지 색상.'],
        ['사이즈 조절', '뒤 스트랩으로 머리둘레 조절.']
      ],
      specs: [['컬러', '4색'], ['사이즈', '프리 (스트랩 조절식)'], ['소재', '코듀로이'], ['제조', '중국']],
      images: [
        ['assets/img/bali-front.jpg', '발리 해변에서 AVYVA 코듀로이 6패널 볼캡을 쓰고 걷는 모델'],
        ['assets/img/04-4.jpg', 'AVYVA 청록 코듀로이 6패널 볼캡 정면 다이버 Y 로고'],
        ['assets/img/04-cap-black.jpg', 'AVYVA 코듀로이 6패널 볼캡 — 블랙'],
        ['assets/img/04-cap-army-green.jpg', 'AVYVA 코듀로이 6패널 볼캡 — 아미 그린'],
        ['assets/img/04-cap-yellow.jpg', 'AVYVA 코듀로이 6패널 볼캡 — 머스타드 옐로우'],
        ['assets/img/04-1.jpg', 'AVYVA 코듀로이 6패널 볼캡 앞면 로고'],
        ['assets/img/04-2.jpg', 'AVYVA 코듀로이 6패널 볼캡 앞면 만타 그래픽'],
        ['assets/img/04-3.jpg', 'AVYVA 코듀로이 6패널 볼캡 뒷면 스트랩']
      ]
    },
    '33': {
      cat: 'BY THE SEA 시리즈',
      price: [168000, 139000],
      name: 'BY THE SEA 3컬러 시리즈',
      head: 'Coral Mint · Boxfish Mustard · Nudibranch Purple',
      sub: '바다 생물에서 영감을 받은 3가지 컬러 스토리입니다. 산호초의 코랄 민트(#3E9B8C), 노란 거북복어의 머스타드 옐로우(#DCAB22), 보랏빛 갯민숭달팽이의 퍼플(#8A6BB8)을 워시드 민트 볼캡과 드립 패키지로 풀어냈습니다. (핑크 비치는 다음 드랍 출시 예정)',
      features: [
        ['01 코랄 민트 · 산호', 'Shallow Reef Breath — 얕은 산호초가 햇빛을 받아 숨 쉬는 빛깔 (#3E9B8C).'],
        ['02 박스피쉬 머스타드 · 거북복어', 'A Spoonful of Ocean Mustard — 바다 위 머스타드 한 스푼, 노란 거북복어 (#DCAB22).'],
        ['03 누디브랜치 퍼플 · 갯민숭달팽이', 'Hidden Jewel of the Deep — 다이버들이 만나면 반가운 보랏빛 바다 보석 (#8A6BB8).']
      ],
      specs: [['컬러', '코랄 민트 · 머스타드 옐로우 · 퍼플'], ['구성', '볼캡 · 비니 · 반팔티 · 후드 · 크라프트 패키지'], ['상태', 'Color Story · 제작 준비 중 (핑크 비치 추후 출시)']],
      images: [
        ['assets/img/33-story.jpg', 'BY THE SEA 컬러 스토리 포스터 (Coral Mint · Boxfish Mustard · Nudibranch Purple)'],
        ['assets/img/34-2.jpg', '01 코랄 민트 드립 패키지 세트'],
        ['assets/img/33-2.jpg', '02 박스피쉬 머스타드 드립 패키지 세트'],
        ['assets/img/35-2.jpg', '03 누디브랜치 퍼플 드립 패키지 세트'],
        ['assets/img/33-stickers.jpg', '3컬러 해양 생물 스티커 & 직조 라벨 시안'],
        ['assets/img/33-all.jpg', '3컬러 룩북 & 패키지 한눈에 보기']
      ]
    },
    '05': {
      cat: '모자·비니',
      price: [39000, 32000],
      name: '자카드 니트 비니',
      head: '물 밖에서 얹는 아비바 니트 비니',
      sub: '물결 패턴과 만타 자수가 새겨진 니트 비니. 수영장에서 나온 뒤 머리를 덮는 가장 단정한 방법.',
      features: [
        ['4컬러 라인업', '아쿠아 민트, 블랙, 핑크, 머스타드 옐로우 4가지 컬러.'],
        ['만타 자수 & 라벨', '앞면 정중앙에 수놓인 만타 레이와 다이버 심볼.'],
        ['사계절 착용', '두께를 과하게 올리지 않아 실내 수영장·야외 모두 대응.']
      ],
      specs: [['컬러', '아쿠아 민트 · 블랙 · 핑크 · 머스타드'], ['소재', '아크릴·울 혼용 예정'], ['사이즈', '프리'], ['제조', '중국']],
      images: [
        ['assets/img/05-beanie-model.jpg', '아쿠아 민트 니트 비니를 착용한 여성 다이버'],
        ['assets/img/05-beanie-4colors.jpg', 'AVYVA 니트 비니 4컬러 라인업 (블랙, 아쿠아 민트, 핑크, 머스타드)'],
        ['assets/img/05-1.jpg', 'AVYVA 자카드 니트 비니 파도 문양']
      ]
    },
    '06': {
      cat: '모자·비니',
      priceRange: ['28,000원~68,000원', '22,000원~54,000원'],
      name: '다이빙 후드 · 수영모 시리즈',
      head: '고양이귀 오픈이어 다이빙 후드 · 오션 데이지 반다나 다이빙 후드 · 3D 리본 실리콘 수영모',
      sub: '귀를 살린 고양이귀 오픈이어 후드(기본 로고형·오션 포인트 자수형 2종), 데이지·조개 패턴의 오션 데이지 반다나 후드, 3D 리본 실리콘 수영모까지 아쿠아 민트 계열로 묶은 머리 착용 3종 시리즈입니다. 옵션별 가격이 다르며, 세 제품 모두 출시 전 시안으로 샘플 확정 후 사양을 업데이트합니다.',
      features: [
        ['고양이귀 오픈이어 다이빙 후드 — 기본 로고형 · 오션 포인트 자수형 (68,000원 → 54,000원)', '귀를 완전히 덮지 않는 오픈이어 구조로 이퀄라이징이 수월합니다. 이마 중앙 만타+ΛVYVΛ™ 로고만 단정하게 올린 기본 로고형과, 로고 위아래·양옆 패널·턱끈에 물고기·수영하는 다이버·불가사리·조개·산호를 드문드문 수놓은 오션 포인트 자수형 2종으로 제작을 준비합니다.'],
        ['오션 데이지 반다나 다이빙 후드 (39,000원 → 31,000원)', '시그니처 아쿠아 민트 바탕에 데이지·조개·산호·불가사리를 잔잔하게 흩뿌린 DTP 패턴 디자인. 턱 아래 리본으로 묶어 두상에 맞게 조절하고, 이마 중앙 화이트 만타+ΛVYVΛ 로고와 리본 끝단 우븐 라벨로 마무리한 반다나형 오픈이어 후드입니다.'],
        ['3D 리본 실리콘 수영모 (28,000원 → 22,000원)', '성형으로 입체감을 살린 3D 리본 몰드와 턱 아래로 고정하는 턱끈 버클을 붙인 실리콘 수영모. 흘러내리는 머리카락을 리본 하나로 잡아 둡니다.'],
        ['아쿠아 민트 시그니처 컬러', '세 제품 모두 브랜드 시그니처 아쿠아 민트 계열로 수트·마스크와 톤이 이어집니다. 옵션별 가격은 카드 가격 표시(28,000원~68,000원 → 22,000원~54,000원)를 참고하세요.']
      ],
      specs: [
        ['옵션 1', '고양이귀 오픈이어 다이빙 후드 — 아쿠아 민트 · 기본 로고형 / 오션 포인트 자수형 2종 · 네오프렌(두께 확정 예정) · 오픈이어 · 68,000원 → 54,000원'],
        ['옵션 2', '오션 데이지 반다나 다이빙 후드 — 아쿠아 민트 멀티 패턴 · 내염소성 사방스판(소량 DTP 전사 예정) · 이마 로고 · 턱 리본 타이 · 끝단 라벨 · 프리(리본 조절) · 반다나 오픈이어 · 39,000원 → 31,000원'],
        ['옵션 3', '3D 리본 실리콘 수영모 — 아쿠아 민트 · 실리콘 · 성인 프리 · 3D 리본 + 턱끈 버클 · 28,000원 → 22,000원'],
        ['제조', '중국']
      ],
      note: '출시 전 시안 이미지입니다. 옵션 1(고양이귀 오픈이어 다이빙 후드)은 기본 로고형과 오션 포인트 자수형 두 가지 버전으로 제작을 준비 중이며 자수 사양은 샘플 확정 후 업데이트됩니다. 옵션 2(오션 데이지 반다나 다이빙 후드)는 원단·패턴 사양을, 옵션 3(3D 리본 실리콘 수영모)은 실리콘 두께·경도를 샘플 확정 후 업데이트합니다.',
      images: [
        ['assets/img/06-card.jpg', 'AVYVA 고양이귀 오픈이어 다이빙 후드 — 기본 로고형'],
        ['assets/img/06-2.jpg', 'AVYVA 고양이귀 오픈이어 다이빙 후드 — 오션 포인트 자수형'],
        ['assets/img/06-1.jpg', 'AVYVA 고양이귀 오픈이어 다이빙 후드 착용 모습'],
        ['assets/img/37-card.jpg', 'AVYVA 오션 데이지 반다나 다이빙 후드 착용 모습'],
        ['assets/img/07-1.jpg', 'AVYVA 3D 리본 실리콘 수영모 착용 모습']
      ]
    },
    '08': {
      cat: '액세서리·기어',
      price: [69000, 55000],
      name: '프리다이빙 마스크 · 스노클 세트',
      head: '화이트 · 아쿠아 민트 · 라일락 퍼플 3컬러',
      sub: '화이트, 아쿠아 민트, 라일락 퍼플 세 컬러로 맞춘 투명 렌즈 마스크와 스노클 세트. 마스크 프레임과 스노클이 같은 컬러로 이어지고, 마스크 전면에 만타 엠블럼을 새겼습니다.',
      features: [
        ['3컬러 세트', '화이트·아쿠아 민트·라일락 퍼플 가운데 취향대로 고르는 마스크 + 스노클 세트.'],
        ['투명 렌즈', '시야를 흐리지 않는 클리어 렌즈. 렌즈 소재·코팅은 샘플 확정 후 기재.'],
        ['로우 볼륨 소프트 스커트', '들숨에 남는 공기를 줄이는 저용적 설계와 얼굴선을 따라 붙는 실리콘 스커트.']
      ],
      specs: [['구성', '마스크 + 스노클'], ['컬러', '화이트 · 아쿠아 민트 · 라일락 퍼플'], ['렌즈', '클리어'], ['프레임·스커트', '실리콘'], ['제조', '중국']],
      note: '마스크 단품: 소비자가 49,000원 / 파이널 39,000원 · 스노클 단품: 소비자가 22,000원 / 파이널 17,000원 · 3종 풀세트(케이스 포함): 소비자가 79,000원 / 파이널 63,000원. 제품 이미지는 시안이며 실제 색상·사양은 샘플 확정 후 달라질 수 있습니다.',
      images: [
        ['assets/img/08-1.jpg', 'AVYVA 프리다이빙 마스크 · 스노클 세트 — 화이트'],
        ['assets/img/08-2.jpg', 'AVYVA 프리다이빙 마스크 · 스노클 세트 — 아쿠아 민트'],
        ['assets/img/08-3.jpg', 'AVYVA 프리다이빙 마스크 · 스노클 세트 — 라일락 퍼플'],
        ['assets/img/08-mask-elastic-strap.jpg', 'AVYVA 프리다이빙 마스크와 아쿠아 민트 엘라스틱 스트랩'],
        ['assets/img/08-mask-elastic-spec.jpg', 'AVYVA 25mm 엘라스틱 스트랩 아쿠아 민트 파도·만타 사양']
      ]
    },
    '31': {
      cat: '티셔츠·남방',
      price: [39000, 31000],
      name: '터틀 프린트 오프화이트 반팔티',
      head: '헤비웨이트 오프화이트 코튼 · 앞 왼쪽 가슴 로고 · 등판 바다거북',
      sub: '앞면 왼쪽 가슴에는 바다거북과 ΛVYVΛ 결합 로고를 레귤러하게 배치하고, 뒷면 등판에는 순수한 블루 거북이 일러스트와 하단 다이버 Y 워드마크를 담은 시그니처 오프화이트 반팔티입니다.',
      features: [
        ['앞면 왼쪽 가슴 포인트', '오프화이트 면 위로 블루 거북이와 아쿠아 민트 ΛVYVΛ 다이버 로고가 균형감 있게 자리합니다.'],
        ['등판 순수 거북이 + 하단 로고', '넓은 등판에는 거북이 본체만 크게 담고 아래쪽에 오션 블루 다이버 Y 워드마크로 마무리했습니다.'],
        ['헤비웨이트 오버핏 코튼', '물 밖과 리조트, 일상 어디서나 탄탄한 실루엣으로 입을 수 있습니다.']
      ],
      specs: [['구분', '그래픽 티셔츠'], ['컬러', '오프화이트'], ['핏', '오버핏'], ['인쇄', '앞 왼쪽 가슴 · 등판 양면 프린트'], ['사이즈(예정)', 'S / M / L / XL']],
      note: '출시 전 샘플 시안 이미지이며, 실측과 프린트 사양은 샘플 확정 후 업데이트됩니다.',
      images: [
        ['assets/img/31-1.jpg', '터틀 프린트 오프화이트 반팔티 앞면'],
        ['assets/img/31-2.jpg', '터틀 프린트 오프화이트 반팔티 뒷면']
      ]
    },
    '32': {
      cat: '티셔츠·남방',
      price: [39000, 31000],
      name: '점묘화 만타 워시드 브라운 반팔티',
      head: '워시드 에스프레소 브라운 · 점묘화 만타 · 크림 베이지 다이버 Y 로고',
      sub: '피그먼트 워싱의 에스프레소 브라운 티셔츠에 섬세한 점묘화 만타 가오리를 담은 그래픽 티셔츠입니다. 앞면 왼쪽 가슴 미니 로고와 등판 만타 본체·크림 베이지 다이버 Y 워드마크로 완성했습니다.',
      features: [
        ['점묘화 만타 일러스트', '군더더기 없이 만타 본체만 크림 베이지 잉크로 정교하게 담아내 빈티지 워싱과 어우러집니다.'],
        ['앞·뒤 조화로운 로고 배치', '앞 왼쪽 가슴에는 점묘화 만타+ΛVYVΛ를, 등판 하단에는 동일 톤의 다이버 Y 워드마크를 넣었습니다.'],
        ['워시드 헤비 코튼', '자연스러운 피그먼트 워싱 질감의 여유 있는 오버핏입니다.']
      ],
      specs: [['구분', '그래픽 티셔츠'], ['컬러', '워시드 에스프레소 브라운'], ['핏', '오버핏'], ['인쇄', '앞 왼쪽 가슴 · 등판 양면 프린트'], ['사이즈(예정)', 'S / M / L / XL']],
      note: '출시 전 샘플 시안 이미지이며, 실측과 프린트 사양은 샘플 확정 후 업데이트됩니다.',
      images: [
        ['assets/img/32-1.jpg', '점묘화 만타 워시드 브라운 반팔티 앞면'],
        ['assets/img/32-2.jpg', '점묘화 만타 워시드 브라운 반팔티 뒷면']
      ]
    },
    '36': {
      cat: '티셔츠·남방',
      price: [39000, 31000],
      name: '오션 자수 루즈핏 반팔티',
      head: '여성 핏 · 오션 자수 · 화이트 · 머스타드 옐로우 · 네이비',
      sub: '물고기와 해마, 불가사리, 수영하는 다이버를 한 땀씩 수놓은 여성 루즈핏 반팔티입니다. 앞판에 흩어진 자수는 멀리서는 작은 점, 가까이서는 작은 바다로 보입니다. 화이트·머스타드 옐로우·네이비 3색으로 제작을 준비하고 있습니다.',
      features: [
        ['오션 자수 패턴', '열대어·해마·불가사리·수영하는 다이버를 한 점씩 수놓아 앞판 전체가 작은 바다가 됩니다.'],
        ['여성 루즈핏 실루엣', '어깨선을 살짝 떨어뜨린 라운드넥 루즈핏. 수영복 위에 걸치거나 일상복으로 입기 좋은 여유입니다.'],
        ['화이트 · 머스타드 · 네이비', '햇빛 같은 머스타드 옐로우, 깊은 물의 네이비, 자수를 가장 또렷하게 보여주는 화이트 3색.']
      ],
      specs: [['구분', '여성 자수 티셔츠 · 판매 후보 (제작 준비 중)'], ['컬러', '화이트 · 머스타드 옐로우 · 네이비'], ['핏', '루즈핏 라운드넥'], ['자수', '물고기 · 해마 · 불가사리 · 다이버 자수'], ['사이즈(예정)', 'S / M / L / XL']],
      note: '출시 전 판매 후보 시안 이미지입니다. 원단·자수 밀도·라벨 사양은 샘플 확정 후 업데이트됩니다.',
      images: [
        ['assets/img/36-1.jpg', '바닷가에서 AVYVA 오션 자수 머스타드 옐로우 반팔티를 입은 여성 모델'],
        ['assets/img/36-2.jpg', '오션 자수 루즈핏 반팔티 앞판 — 물고기·해마·불가사리·다이버 자수 디테일']
      ]
    },
    '30': {
      cat: '액세서리·기어',
      price: [89000, 72000],
      name: '오션 패턴 에디션 마스크 · 스노클 세트',
      head: '프레임 수전사 · 실리콘 마블 사출 · 스페셜 오더',
      sub: '아쿠아 민트 실리콘 마스크에 오션 웨이브·만타 프레임 수전사(물전사) 또는 2색 액상 실리콘 마블 사출을 적용한 스페셜 오더 에디션입니다. 카카오톡 문의로 제작 옵션과 수량을 맞춰 주문할 수 있습니다.',
      features: [
        ['프레임 수전사(물전사)', '플라스틱 프레임에 파도와 만타 패턴을 입히고 UV 코팅으로 마감한 소량 스페셜 공정.'],
        ['실리콘 마블 사출', '아쿠아 민트·화이트·딥틸 액상 실리콘 원료를 함께 주입해 벗겨짐 없는 마블 물결 패턴 구현.'],
        ['스페셜 오더 맞춤 제작', '프레임 패턴 또는 실리콘 마블 사양 선택 후 카카오톡 문의를 통해 일정과 수량을 안내해 드립니다.']
      ],
      specs: [['구분', '스페셜 오더 (주문 제작)'], ['구성', '마스크 + 스노클'], ['옵션', '프레임 수전사 · 실리콘 마블 사출'], ['프레임·스커트', '실리콘 · PC 프레임'], ['문의', '카카오톡 1:1 주문 예약']],
      note: '스페셜 오더 공정 특성상 옵션(프레임 수전사 / 실리콘 마블)과 수량에 따라 제작 기간이 달라집니다. 제품 이미지는 시안이며 실제 사양은 샘플 확정 후 안내해 드립니다.',
      images: [
        ['assets/img/30-1.jpg', 'AVYVA 오션 패턴 에디션 — 프레임 수전사(물전사)'],
        ['assets/img/30-2.jpg', 'AVYVA 오션 패턴 에디션 — 실리콘 마블 사출']
      ]
    },
    '09': {
      cat: '액세서리·기어',
      price: [150000, 129000],
      name: '롱핀 메쉬 백팩',
      head: '프리다이버가 손으로 직접 만드는 핸드메이드 메쉬 백팩',
      sub: '프리다이버가 주문을 받아 손으로 직접 정성스럽게 만들어 완성하는 핸드메이드 맞춤 제작 백팩입니다.',
      features: [
        ['오더메이드 핸드메이드', '기성품이 아닌 주문 제작 방식으로, 프리다이버가 손으로 직접 정성스럽게 만들어 완성합니다.'],
        ['맞춤 제작 진행', '주문을 받아 제작하며, 문의 및 주문 예약은 카카오톡 1:1 문의로 받습니다.'],
        ['메쉬 배수 · 롱핀 수납', '물과 모래가 바로 빠지는 메쉬 바디에 롱핀을 세워 고정하고, 양어깨 스트랩으로 편하게 이동합니다.']
      ],
      specs: [['소재', '메쉬·폴리'], ['수납', '롱핀 세로 수납'], ['컬러', '핑크·비치'], ['제작', '핸드메이드 맞춤 제작']],
      images: [
        ['assets/img/09-1.jpg', 'AVYVA 롱핀 메쉬 백팩을 메고 해변에 선 모델'],
        ['assets/img/09-2.jpg', 'AVYVA 롱핀 메쉬 백팩 · 옐로우 단독 컷']
      ]
    },
    '10': {
      cat: '액세서리·기어',
      price: [22000, 16900],
      name: '네오프렌 마스크 스트랩 패드',
      head: '뒤통수의 자국, 이제 안녕',
      sub: '마스크 스트랩이 뒤통수를 파고들지 않도록 받쳐 주는 네오프렌 패드. 18cm 테이퍼 구조.',
      features: [
        ['네오프렌 2겹', '2~3mm 네오프렌을 두 겹으로 겹쳐 압력을 넓게 나눕니다.'],
        ['중앙 코드락', '스트랩 두 끝이 중앙 구멍으로 나와 2구 코드락 하나로 길이 조절.'],
        ['테이퍼 형태', '가운데 폭 5.5cm, 양끝 개구 1.2cm의 타원형. 머리 곡선을 따라 붙습니다.']
      ],
      specs: [
        ['소재', '네오프렌 2~3mm 2겹'],
        ['크기', '길이 18cm · 중앙 폭 5.5cm · 양끝 개구 1.2cm'],
        ['부자재', '3mm 번지줄 + 2구 코드락 1개'],
        ['제조', '중국 OEM']
      ],
      note: '실제 제품에는 ΛVYVΛ™ 라벨이 적용됩니다.',
      images: [
        ['assets/img/10-1.jpg', 'AVYVA 프리다이빙 마스크용 아쿠아 민트 일체형 엘라스틱 스트랩'],
        ['assets/img/08-mask-elastic-spec.jpg', 'AVYVA 25mm 엘라스틱 스트랩 아쿠아 민트 파도·만타 도안 사양']
      ]
    },
    '11': {
      cat: '액세서리·기어',
      price: [24000, 18900],
      name: '아쿠아 산호·진주 태슬 헤어핀',
      head: '물속에서도 흘러내리지 않는 머리핀',
      sub: '산호와 진주 태슬을 매단 헤어핀. 수영모 위·아래 어디에 꽂아도 물의 색과 어울립니다.',
      features: [
        ['산호 모티프', '아쿠아 산호 형태를 그대로 살린 장식. 물빛과 같은 톤.'],
        ['진주 태슬', '움직일 때 흔들리는 진주 태슬. 사진에서 머리 라인이 살아납니다.'],
        ['물놀이 대응', '염분·염소 노출 기준으로 방수·부식 방지 마감을 샘플 검증 중입니다.']
      ],
      specs: [['소재', '합성수지·비즈'], ['컬러', '아쿠아 산호·진주'], ['사이즈', '샘플 확정 후 공개'], ['제조', '중국']],
      images: [
        ['assets/img/11-1.jpg', 'AVYVA 아쿠아 산호·진주 태슬 헤어핀을 꽂은 모습']
      ]
    },
    '12': {
      cat: '액세서리·기어',
      price: [18000, 13900],
      name: '파라코드 멀티 기어 링',
      head: '가방에 거는 다용도 파라코드 링',
      sub: '양끝 카라비너와 멀티 O링이 달린 파라코드 기어 스트랩. 비니·마스크·젖은 소지품을 백팩 밖에 깔끔히 매달아 줍니다.',
      features: [
        ['양끝 카라비너', '메쉬 백팩이나 다이빙 가방 스트랩 어디에나 원터치로 고정.'],
        ['멀티 O링 구성', '여러 개의 링이 달려 있어 비니·타월·수경·키 등을 분리 거치.'],
        ['컬러 매듭 배색', '아쿠아 민트·핑크·딥그린 등 아비바 컬러 팔레트와 어우러지는 조합.']
      ],
      specs: [['소재', '파라코드·알루미늄 카라비너·스틸 O링'], ['용도', '백팩 외장 기어 거치'], ['컬러', '민트·핑크·그린 등 다색'], ['제조', '중국']],
      images: [
        ['assets/img/12-1.jpg', '파라코드 멀티 기어 링 5컬러 라인업'],
        ['assets/img/12-2.jpg', '백팩에 파라코드 멀티 기어 링을 장착한 활용 예시']
      ]
    },
    '13': {
      cat: '액세서리·기어',
      price: [19000, 14900],
      name: '파라코드 핸드폰 스트랩',
      head: '아쿠아 민트·핑크 배색 핸드폰 고리',
      sub: '부드러운 민트 파라코드와 인디핑크 웨빙 고리를 매칭한 크로스·손목 겸용 핸드폰 스트랩.',
      features: [
        ['아쿠아 민트 패턴', '바다빛 민트와 샌드 컬러가 섞인 감각적인 파라코드 직조.'],
        ['핑크 웨빙 포인트', '수영장·해변에서도 눈에 띄는 산뜻한 핑크 루프 마감.'],
        ['생활 방수 로프', '물에 젖어도 금방 마르는 소재로 물놀이 동선에 제격입니다.']
      ],
      specs: [['소재', '파라코드·웨빙 루프'], ['용도', '스마트폰 크로스·손목 스트랩'], ['컬러', '아쿠아 민트 · 인디핑크'], ['제조', '중국']],
      images: [
        ['assets/img/13-1.jpg', '아쿠아 민트·핑크 배색 파라코드 핸드폰 스트랩']
      ]
    },
    '14': {
      cat: '후드·점퍼·코트',
      price: [198000, 159000],
      name: '라벤더 웨이브 자수 보트 코트',
      head: '바다의 조각을 퍼플 자수로 수놓은 보트 코트',
      sub: '은은한 라벤더 퍼플 방수 쉘 등판에 파도·서프보드·핀 모티프를 라일락·아쿠아 민트 실로 촘촘히 수놓은 롱 보트 코트.',
      features: [
        ['퍼플 & 민트 입체 자수', '파도·야자수·핀·만타 모티프를 라벤더와 아쿠아 민트 톤 실로 수놓은 등판 그래픽.'],
        ['방풍·속건 롱 실루엣', '다이빙·서핑 직후 젖은 몸 위에 툭 걸쳐도 바람을 막아주는 여유로운 오버사이즈 핏.'],
        ['스톰 후드 & ΛVYVΛ 로고', '바닷바람을 가리는 넉넉한 후드와 등판 자수 아래 단정한 화이트 ΛVYVΛ 레터링.']
      ],
      specs: [['컬러', '라벤더 퍼플'], ['가공', '등판 입체 자수'], ['사이즈', 'S · M · L (오버핏)'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/14-1.jpg', '라벤더 웨이브 자수 보트 코트를 착용한 AVYVA 모델']
      ]
    },
    '15': {
      cat: '후드·점퍼·코트',
      price: [210000, 169000],
      name: '아쿠아 민트 코랄 자수 보트 코트',
      head: '원단과 결을 맞춘 톤온톤 산호 자수 코트',
      sub: '시그니처 아쿠아 민트 방수 코트 위에 같은 결의 민트·딥씨폼 실로 산호초와 파도를 입체 자수로 수놓았습니다.',
      features: [
        ['앞·뒤 톤온톤 입체 자수', '전면 가슴의 미니 산호 엠블럼과 후면 대형 산호초·조개·파도 입체 자수 구성.'],
        ['투웨이 톤 시안', '원단과 동색 계열의 톤온톤 자수 버전과 은은한 코랄 포인트 자수 버전 비교 가능.'],
        ['방풍·방수 보트 코트', '젖은 웻수트 위에도 부담 없이 걸치는 풀 지퍼 & 빅 포켓 실루엣.']
      ],
      specs: [['컬러', '아쿠아 민트'], ['가공', '앞·뒤 톤온톤 입체 자수'], ['사이즈', 'S · M · L (오버핏)'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/15-1.jpg', '아쿠아 민트 코랄 톤온톤 자수 보트 코트 뒷모습'],
        ['assets/img/15-2.jpg', '아쿠아 민트 코랄 톤온톤 자수 보트 코트 앞모습'],
        ['assets/img/15-3.jpg', '코랄 포인트 실을 더한 아쿠아 민트 보트 코트 변형']
      ]
    },
    '16': {
      cat: '후드·점퍼·코트',
      price: [210000, 169000],
      name: '딥 블랙 웨일 자수 보트 코트',
      head: '두 마리 혹등고래와 태양을 수놓은 블랙 코트',
      sub: '매트한 차콜 블랙 쉘 등판에 바다 생물 문양이 담긴 두 마리 혹등고래와 태양을 입체 자수로 담았습니다.',
      features: [
        ['혹등고래 트윈 백 자수', '차콜·슬레이트 톤온톤 실에 아쿠아 민트와 골드 태양 포인트를 더한 고래 자수.'],
        ['고래 꼬리 프론트 엠블럼', '왼쪽 가슴에 태양과 파도를 품은 미니 고래 꼬리 자수로 앞모습까지 완성.'],
        ['딥 블랙 스톰 쉘', '선상 이동 중 물보라와 바닷바람을 막아주는 견고한 매트 블랙 보트 코트.']
      ],
      specs: [['컬러', '매트 블랙'], ['가공', '앞·뒤 고래 입체 자수'], ['사이즈', 'S · M · L (오버핏)'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/16-1.jpg', '딥 블랙 웨일 자수 보트 코트 뒷모습'],
        ['assets/img/16-2.jpg', '딥 블랙 웨일 자수 보트 코트 앞모습']
      ]
    },
    '17': {
      cat: '후드·점퍼·코트',
      price: [210000, 169000],
      name: '코랄 터틀 자수 보트 코트',
      head: '보태니컬 바다거북을 수놓은 코랄 피치 보트 코트',
      sub: '따뜻한 코랄 피치 방수 코트 위에 산호·해초·보태니컬 문양을 품은 바다거북을 톤온톤 크림·테라코타 자수로 수놓았습니다.',
      features: [
        ['보태니컬 바다거북 백 자수', '등껍질 속 섬세한 산호·나뭇잎 라인워크와 물결을 입체 자수로 표현한 아트워크.'],
        ['미니 터틀 프론트 엠블럼', '왼쪽 가슴에 톤온톤 미니 바다거북 자수를 놓아 앞모습도 단정하게 완성.'],
        ['선셋 코랄 실루엣', '선상과 비치에서 화사하게 살아나는 코랄 피치 컬러와 여유로운 오버사이즈 핏.']
      ],
      specs: [['컬러', '코랄 피치'], ['가공', '앞·뒤 거북이 입체 자수'], ['사이즈', 'S · M · L (오버핏)'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/17-1.jpg', '코랄 터틀 자수 보트 코트 뒷모습'],
        ['assets/img/17-2.jpg', '코랄 터틀 자수 보트 코트 앞모습']
      ]
    },
    '18': {
      cat: '후드·점퍼·코트',
      price: [118000, 95000],
      name: '아쿠아 민트 터틀 자수 후디',
      head: '물결 속 바다거북을 입체 자수로 새긴 시그니처 후디',
      sub: '헤비웨이트 아쿠아 민트 코튼 플리스 위에 유영하는 바다거북과 잔잔한 물결 스티치, 화이트 ΛVYVΛ 로고를 볼륨 자수로 얹었습니다.',
      features: [
        ['헤비 3D 벨벳·입체 자수', '거북이 등껍질과 다리의 그물망 패턴, 주변 수면 파동까지 실밥 밀도를 높여 도톰하게 수놓은 전면 그래픽.'],
        ['드롭숄더 오버핏 실루엣', '체온을 지켜주는 탄탄한 480g 헤비웨이트 원단과 넉넉한 캥거루 포켓, 탄력 있는 시보리 마감.'],
        ['비치 & 데일리 에디토리얼', '물놀이 후 바닷바람을 막거나 일상에서 포인트로 입기 좋은 화사한 시그니처 민트 컬러.']
      ],
      specs: [['컬러', '아쿠아 민트'], ['소재', '코튼 100% 헤비 테리'], ['가공', '전면 대형 3D 입체 자수'], ['사이즈', 'S · M · L · XL'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/18-1.jpg', '아쿠아 민트 터틀 자수 후디를 입은 AVYVA 모델'],
        ['assets/img/18-2.jpg', '아쿠아 민트 터틀 자수 후디 제품 플랫컷'],
        ['assets/img/18-3.jpg', '거북이 3D 자수 및 엠보싱 디테일 접사']
      ]
    },
    '19': {
      cat: '후드·점퍼·코트',
      price: [118000, 95000],
      name: '라일락 퍼플 터틀 자수 후디',
      head: '딥 플럼 & 라벤더 바다거북 자수의 오버핏 후디',
      sub: '부드러운 라일락 퍼플 후디 가슴에 딥 플럼과 크림 화이트 라인으로 유려하게 곡선을 살린 대형 바다거북을 수놓았습니다.',
      features: [
        ['톤온톤 플럼 & 라벤더 자수', '과하지 않으면서도 세련된 보랏빛 톤온톤 배색으로 바다거북의 유영 실루엣을 표현.'],
        ['넉넉한 스톰 후드 핏', '머리와 목을 포근하게 감싸는 볼륨감 있는 이중 후드와 여유로운 소매 볼륨.'],
        ['단정한 화이트 로고', '거북이 아래 깔끔하게 정렬된 화이트 ΛVYVΛ 자수 포인트.']
      ],
      specs: [['컬러', '라일락 퍼플'], ['소재', '코튼 100% 헤비 테리'], ['가공', '전면 대형 입체 자수'], ['사이즈', 'S · M · L · XL'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/19-1.jpg', '라일락 퍼플 터틀 자수 후디를 입은 AVYVA 모델'],
        ['assets/img/19-2.jpg', '라일락 퍼플 터틀 자수 후디 제품 플랫컷']
      ]
    },
    '38': {
      cat: '후드·점퍼·코트',
      price: [89000, 72000],
      name: '비니 9컬러 그래픽 후디',
      head: '오프화이트 크림 · 앞면 터콰이즈 비니 & 뒷면 9컬러 비니 그래픽',
      sub: '시그니처 AVYVA 니트 비니 9가지 컬러를 한 장에 담은 그래픽 후디입니다. 앞면 모자에는 민트 만타+ΛVYVΛ 로고, 왼쪽 가슴에는 터콰이즈 비니를 작게 얹고, 뒷면에는 좁은 자간의 ΛVYVΛ SURF & DIVE 로고 아래 9컬러 비니 3×3 배열을 배치했습니다.',
      features: [
        ['9컬러 비니 컬렉션 그래픽', '딥 포레스트 그린·터콰이즈·핑크·머스타드·코랄·네이비·세이지·라벤더·베이지 9가지 컬러 비니를 3×3으로 배치.'],
        ['후드 & 가슴 포인트', '앞면 후드 중앙에 아쿠아 민트 만타+ΛVYVΛ 로고, 왼쪽 가슴에 터콰이즈 비니 미니 그래픽을 더해 앞뒤로 균형을 맞췄습니다.'],
        ['ΛVYVΛ SURF & DIVE 백 로고', '뒷면 비니 배열 위쪽에 다이버 Y 심볼이 들어간 아쿠아 민트 SURF & DIVE 로고를 정갈한 자간으로 올렸습니다.']
      ],
      specs: [['컬러', '오프화이트 크림'], ['소재', '코튼 100% 헤비 테리 (예정)'], ['프린팅', '앞면 후드·가슴 & 뒷면 그래픽'], ['사이즈', 'S · M · L · XL (오버핏)'], ['상태', '제작 준비 중 (시안 v8)']],
      note: '출시 전 시안 이미지입니다. 인쇄 공법·원단 사양은 샘플 확정 후 업데이트됩니다.',
      images: [
        ['assets/img/38-1.jpg', '비니 9컬러 그래픽 후디 앞면 (모자 만타 로고 · 가슴 터콰이즈 비니)'],
        ['assets/img/38-2.jpg', '비니 9컬러 그래픽 후디 뒷면 (SURF & DIVE 로고 · 9컬러 비니 배열)'],
        ['assets/img/38-3.jpg', '비니 9컬러 그래픽 후디 뒷면 클로즈업 (ΛVYVΛ SURF & DIVE 로고 · 9컬러 비니 3×3 그래픽)']
      ]
    },
    '20': {
      cat: '티셔츠·남방',
      price: [49000, 39000],
      name: '크레용 해마 커플 티셔츠 — 화이트',
      head: '코랄과 민트 크레용으로 그린 쌍둥이 해마',
      sub: '화이트 헤비 코튼 면티 위에 코랄 레드와 딥 틸·아쿠아 민트 오일파스텔 터치로 다정히 마주 본 두 마리 해마를 담았습니다.',
      features: [
        ['오일파스텔·크레용 핸드 드로잉', '크레용으로 쓱쓱 채워 넣은 듯한 따뜻한 선의 결을 고해상도 DTF/나염으로 살렸습니다.'],
        ['20수 헤비 코튼 실루엣', '비침 없는 탄탄한 고밀도 면 원단과 늘어남을 잡은 넥 라인 테이핑.'],
        ['화사한 코랄·민트 배색', '깨끗한 화이트 티셔츠 위에서 물놀이와 데일리 모두에 경쾌한 포인트가 됩니다.']
      ],
      specs: [['컬러', '화이트'], ['소재', '코튼 100% (20수 싱글)'], ['프린트', '크레용 일러스트 그래픽'], ['사이즈', 'M · L · XL'], ['제조', '중국 OEM / 국내 나염']],
      images: [
        ['assets/img/20-1.jpg', '화이트 크레용 해마 커플 반팔티 플랫컷']
      ]
    },
    '21': {
      cat: '티셔츠·남방',
      price: [49000, 39000],
      name: '크레용 가시복어 티셔츠 — 그레이',
      head: '크레용 질감으로 담아낸 위트 있는 가시복어',
      sub: '헤더 그레이 면티 전면에 동그랗게 부풀어 오른 가시복어를 부드러운 크림·인디고·머스타드 크레용 터치로 그려 넣었습니다.',
      features: [
        ['위트 있는 크레용 포큐파인 푸퍼', '바다에서 다이버를 반기는 듯한 순둥한 표정의 가시복어 일러스트.'],
        ['멜란지 헤더 그레이', '일상과 아웃도어 어디에나 편안하게 어울리는 클래식 헤더 그레이 원단.'],
        ['소프트 터치 워싱', '세탁 후에도 변형과 뒤틀림이 적은 덴타·덤블 워싱 코튼.']
      ],
      specs: [['컬러', '헤더 그레이'], ['소재', '코튼 100%'], ['프린트', '크레용 일러스트 그래픽'], ['사이즈', 'M · L · XL'], ['제조', '중국 OEM / 국내 나염']],
      images: [
        ['assets/img/21-1.jpg', '헤더 그레이 크레용 가시복어 반팔티 플랫컷']
      ]
    },
    '22': {
      cat: '티셔츠·남방',
      price: [52000, 42000],
      name: '크레용 거북복어 티셔츠 — 블랙',
      head: '피그먼트 블랙 위 민트 해초와 옐로우 거북복어',
      sub: '빈티지 워시드 블랙 면티에 아쿠아 민트 해초 사이를 유영하는 노란 거북복어를 생동감 넘치는 크레용 화풍으로 새겼습니다.',
      features: [
        ['선명한 옐로우·아쿠아 민트 대비', '어두운 워시드 블랙 원단 위에서 노란 거북복어와 민트 해초 색감이 화사하게 살아납니다.'],
        ['피그먼트 다잉 워시드 블랙', '자연스러운 물빠짐과 에이징 감성을 살린 피그먼트 가먼트 워싱 쉘.'],
        ['핸드 드로잉 감성 로고', '하단 화이트 ΛVYVΛ 레터링과 어우러지는 한 폭의 수중 스케치.']
      ],
      specs: [['컬러', '워시드 블랙'], ['소재', '코튼 100% 피그먼트 워싱'], ['프린트', '크레용 일러스트 그래픽'], ['사이즈', 'M · L · XL'], ['제조', '중국 OEM / 국내 나염']],
      images: [
        ['assets/img/22-1.jpg', '워시드 블랙 크레용 노랑 거북복어 반팔티 플랫컷']
      ]
    },
    '23': {
      cat: '액세서리·기어',
      price: [64000, 49000],
      name: '35L 방수 롱핀 토트백',
      head: '롱핀과 다이빙 슈트가 쏙 들어가는 35L 완전방수 대형 토트백',
      sub: '65×50×15cm 대용량 규격으로 긴 프리다이빙 롱핀부터 웻슈트, 타월까지 물기 걱정 없이 한 번에 수납하는 롤탑 방수 드라이 토트백입니다.',
      features: [
        ['롱핀 전용 대용량 35L', '수납하기 까다로운 롱핀을 비스듬히 깔끔하게 꽂아 어깨에 메고 이동할 수 있는 최적의 비율.'],
        ['PVC 방수 타포린 쉘', '물놀이나 보트 위에서 물이 스며들지 않고, 젖은 슈트와 장비를 그대로 담아도 차 시트가 젖지 않는 완전방수.'],
        ['와이드 숄더 스트랩', '무거운 장비를 넣어도 어깨 압박을 줄여주는 탄탄한 고밀도 웨빙 핸들과 D링 버클.'],
        ['감성적인 고래·만타 그래픽', '코랄 핑크·크림 화이트·클래식 블랙 3가지 컬러웨이.']
      ],
      specs: [['용량', '35L'], ['규격', '65 × 50 × 15 cm'], ['소재', '고밀도 PVC 방수 타포린'], ['용도', '프리다이빙 롱핀 수납 · 보트 투어 · 물놀이 드라이백'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/23-card.jpg', '35L 방수 롱핀 토트백 착용 컷'],
        ['assets/img/23-2.jpg', '코랄 핑크 고래 그래픽 토트백 상세 플랫컷']
      ]
    },
    '24': {
      cat: '액세서리·기어',
      price: [15000, 11900],
      name: '네오프렌 마스크 스트랩 커버',
      head: '머리카락 엉킴 없이 부드럽게 감싸는 양면 네오프렌 커버',
      sub: '실리콘 마스크 스트랩에 간편하게 벨크로로 끼워 입수 시 머리카락이 뜯기거나 엉키는 불편을 완벽하게 덜어주는 프리다이빙 필수 아이템입니다.',
      features: [
        ['3mm 프리미엄 네오프렌', '머리 뒤통수에 닿는 충격을 부드럽게 분산하고 수중에서 적절한 양성 부력을 제공.'],
        ['원터치 벨크로 오프닝', '마스크 스트랩을 분리할 필요 없이 양쪽 날개를 열어 바로 감싸는 손쉬운 탈부착 구조.'],
        ['화사한 오션 그래픽 라인업', '고래 꼬리, 바다생물 패턴, 블랙·민트·카모 등 다채로운 커스텀 컬러웨이.']
      ],
      specs: [['소재', '3mm 네오프렌 + 나일론 저지'], ['규격', '표준 프리다이빙/스쿠버 마스크 스트랩 호환'], ['장착 방식', '내부 벨크로 오픈형'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/24-1.jpg', 'AVYVA 네오프렌 마스크 스트랩 커버 4컬러 전체'],
        ['assets/img/24-2.jpg', 'AVYVA 글리터 만타 엠블럼 로고 클로즈업']
      ]
    },
    '25': {
      cat: '후드·점퍼·코트',
      price: [139000, 112000],
      name: '자카드 패턴 하이넥 집업 점퍼',
      head: '입체 자카드 직조 원단의 리조트·아웃도어 하이넥 집업 점퍼 (2컬러)',
      sub: '톡톡 튀는 보태니컬 자카드 직조에 부드러운 풀 안감을 더해, 아이보리 멀티와 올리브 그린 2가지 컬러로 입수 전후 가볍게 걸치기 좋은 아우터 라인입니다.',
      features: [
        ['고밀도 입체 자카드 우븐', '프린트가 아닌 실로 짜 넣은 입체적인 텍스처로 고급스러운 색감과 내구성을 구현.'],
        ['아이보리 멀티 & 올리브 그린', '화사한 아이보리 멀티와 차분하고 세련된 올리브 그린 2가지 감각적인 컬러웨이.'],
        ['하이넥 풀집업 & 밴딩 소매', '목까지 올라오는 스탠드 칼라와 소매·밑단 엘라스틱 밴딩으로 바닷바람을 막아주는 실루엣.'],
        ['매끄러운 풀 라이닝 안감', '물기 있는 피부나 반팔티 위에도 걸림 없이 부드럽게 걸쳐지는 쾌적한 안감 마감.']
      ],
      specs: [['카테고리', '점퍼 / 아우터'], ['컬러', '아이보리 멀티 · 올리브 그린'], ['소재', '자카드 우븐 패브릭 + 폴리 안감'], ['디테일', '하이넥 풀집업 · 사이드 포켓 · 밴딩 밑단'], ['사이즈', 'M · L · XL'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/25-1.jpg', '자카드 하이넥 집업 점퍼 — 아이보리 멀티'],
        ['assets/img/25-2.jpg', '자카드 하이넥 집업 점퍼 — 올리브 그린']
      ]
    },
    '26': {
      cat: '티셔츠·남방',
      price: [74000, 59000],
      name: '갈매기 자수 칼라 남방',
      head: '입체 꽃 자수 칼라가 포인트인 갈매기 패턴 리조트 셔츠',
      sub: '자유롭게 날아오르는 갈매기 일러스트 원단에, 셔츠 칼라 끝을 따라 화사한 입체 플라워 자수를 수놓아 화이트와 네이비 2가지로 즐기는 리조트 남방입니다.',
      features: [
        ['입체 스캘럽 플라워 자수 칼라', '목선을 감싸는 칼라 라인에 블루·네이비 톤의 입체 꽃 자수를 정교하게 얹었습니다.'],
        ['갈매기 드로잉 올오버 패턴', '네이비 선과 채색이 어우러진 경쾌한 바닷새 일러스트 그래픽.'],
        ['화이트 & 네이비 2컬러', '햇살 아래 산뜻한 화이트와 차분한 마린 네이비 구성.']
      ],
      specs: [['카테고리', '셔츠 / 남방'], ['컬러', '화이트 · 네이비'], ['소재', '코튼 100%'], ['디테일', '칼라 입체 플라워 자수'], ['사이즈', 'M · L · XL'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/26-card.jpg', '갈매기 자수 칼라 남방 — 화이트 전체 컷'],
        ['assets/img/26-2.jpg', '칼라 입체 꽃 자수 및 네이비·화이트 컬러 디테일']
      ]
    },
    '27': {
      cat: '티셔츠·남방',
      price: [69000, 55000],
      name: '오션 피쉬 린넨 남방',
      head: '바닷속 물고기 떼가 유영하는 루즈핏 린넨 셔츠',
      sub: '통기성 좋은 내추럴 린넨 혼방 원단에 딥 블루·올리브·옐로우 빛깔의 다양한 바다 물고기를 담아 입수 전후 가볍게 걸치기 좋은 셔츠입니다.',
      features: [
        ['시원한 린넨·코튼 터치', '바닷바람이 잘 통하고 물놀이 후 젖은 피부 위에도 달라붙지 않는 쾌적한 직조.'],
        ['빈티지 오션 피쉬 프린트', '개성 있는 물고기 일러스트와 라운드 밑단으로 툭 걸쳐도 멋스러운 루즈핏 실루엣.'],
        ['가슴 미니 포켓', '작은 소지품을 넣기 좋은 가슴 포켓과 깔끔한 자개풍 단추 마감.']
      ],
      specs: [['카테고리', '셔츠 / 남방'], ['소재', '린넨·코튼 혼방'], ['핏', '릴랙스 루즈핏 · 롱슬리브'], ['사이즈', 'M · L · XL'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/27-card.jpg', '오션 피쉬 린넨 남방 플랫컷']
      ]
    },
    '28': {
      cat: '후드·점퍼·코트',
      price: [98000, 79000],
      name: '터틀 패턴 네온 옐로우 바람막이',
      head: '드문드문한 아쿠아 틸 바다거북 패턴의 초경량 바람막이',
      sub: '바닷바람을 막아주는 가볍고 빠른 건조력의 네온 옐로우 후드 바람막이에 네온 톤과 어우러지는 아쿠아 틸 바다거북 패턴을 드문드문 담고, 코발트 블루 배색 지퍼와 화이트 ΛVYVΛ 가슴 로고를 더했습니다.',
      features: [
        ['드문드문한 아쿠아 틸 터틀 패턴', '네온 옐로우 원단 위에 적당한 여백을 두고 아쿠아 틸 바다거북을 배치해 경쾌하고 세련된 균형을 맞췄습니다.'],
        ['네온 옐로우 × 코발트 지퍼', '바다 위에서도 시인성이 뛰어난 네온 옐로우 원단과 선명한 코발트 블루 메인·소매 포켓 지퍼 배색.'],
        ['초경량·생활 발수 후드', '입수 전후 체온 유지와 선박 이동 시 바람 차단에 적합하며 가볍게 접어 휴대하기 좋습니다.']
      ],
      specs: [['카테고리', '경량 후드 바람막이'], ['컬러', '네온 옐로우 × 아쿠아 틸 터틀'], ['소재', '초경량 발수 나일론 립스톱'], ['디테일', '후드 스토퍼 · 소매 지퍼 포켓 · 좌측 가슴 ΛVYVΛ 로고'], ['사이즈', 'M · L · XL · 2XL'], ['제조', '중국 OEM']],
      images: [
        ['assets/img/28-card.jpg', '터틀 패턴 네온 옐로우 바람막이']
      ]
    },
    '29': {
      cat: '액세서리·기어',
      price: [15000, 12000],
      name: '파라코드 안경 케이스',
      head: '스카이 민트 · 화이트 · 라일락 퍼플 3컬러',
      sub: '말랑한 소프트 케이스에 파라코드 스트랩을 달고 전면에 만타 로고를 새긴 안경 케이스. 스카이 민트, 화이트, 라일락 퍼플 세 컬러로 만납니다.',
      features: [
        ['소프트 파스텔 케이스', '손에 감기는 말랑한 소프트 케이스가 렌즈와 프레임을 충격에서 지켜줍니다.'],
        ['파라코드 스트랩', '케이스 색에 맞춘 파라코드 스트랩으로 가방·기어 링에 바로 걸어 휴대할 수 있습니다.'],
        ['만타 로고 포인트', '케이스 전면에 만타 로고를 새겨 브랜드 포인트를 더했습니다.']
      ],
      specs: [['카테고리', '안경·선글라스 케이스'], ['컬러', '스카이 민트 · 화이트 · 라일락 퍼플'], ['소재', '소프트 EVA · 파라코드'], ['디테일', '만타 로고 · 카라비너 링'], ['제조', '중국']],
      images: [
        ['assets/img/29-1.jpg', 'AVYVA 파라코드 안경 케이스 — 스카이 민트'],
        ['assets/img/29-2.jpg', 'AVYVA 파라코드 안경 케이스 — 화이트'],
        ['assets/img/29-3.jpg', 'AVYVA 파라코드 안경 케이스 — 라일락 퍼플'],
        ['assets/img/29-4.jpg', 'AVYVA 파라코드 안경 케이스 글리터 로고 클로즈업']
      ]
    }
  };

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 헤더 ---------- */
  var header = $('#header');
  var onScroll = function () {
    if (window.scrollY > 40) header.classList.add('is-stuck');
    else header.classList.remove('is-stuck');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 모바일 메뉴 ---------- */
  var burger = $('#burger');
  var mnav = $('#mnav');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-locked', open);
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && mnav.classList.contains('is-open')) setMenu(false);
  });

  /* ---------- 필터 ---------- */
  var chips = $$('.chip');
  var cards = $$('.card');
  var groups = $$('.grid__group');
  var empty = $('#gridEmpty');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = f === 'all' || card.dataset.cat === f;
        card.classList.toggle('is-hidden', !match);
        if (match) shown++;
      });
      groups.forEach(function (g) {
        var match = f === 'all' || g.dataset.cat === f;
        g.classList.toggle('is-hidden', !match);
      });
      empty.hidden = shown !== 0;
    });
  });

  /* ---------- 등장 애니메이션 ---------- */
  var revealTargets = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach(function (el, i) {
      if (el.classList.contains('card')) el.style.setProperty('--d', String(i % 3));
      io.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 모달 ---------- */
  var modal   = $('#modal');
  var panel   = $('.modal__panel', modal);
  var elImg   = $('#mImg');
  var elThumbs= $('#mThumbs');
  var elCount = $('#mCount');
  var elPrev  = $('#mPrev');
  var elNext  = $('#mNext');
  var elCat   = $('#mCat');
  var elTitle = $('#mTitle');
  var elHead  = $('#mHead');
  var elSub   = $('#mSub');
  var elPrice = $('#mPrice');
  var elFeat  = $('#mFeatures');
  var elSpecs = $('#mSpecs');
  var elNote  = $('#mNote');
  var elInfo  = $('#mInfo');

  var current = null;      // { product, index }
  var lastFocus = null;
  var navHistory = false;  // pushState 로 열렸는지

  function renderGallery() {
    var imgs = current.product.images;
    elThumbs.innerHTML = '';
    imgs.forEach(function (im, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', (i + 1) + '번째 이미지 보기');
      var t = document.createElement('img');
      t.src = im[0]; t.alt = ''; t.loading = 'lazy';
      b.appendChild(t);
      b.addEventListener('click', function () { showImage(i); });
      elThumbs.appendChild(b);
    });
    elPrev.hidden = elNext.hidden = imgs.length < 2;
    showImage(0);
  }

  function showImage(i) {
    var imgs = current.product.images;
    if (!imgs.length) return;
    current.index = (i + imgs.length) % imgs.length;
    var data = imgs[current.index];
    elImg.classList.remove('is-loaded');
    elImg.onload = function () { elImg.classList.add('is-loaded'); };
    elImg.src = data[0];
    elImg.alt = data[1];
    if (elImg.complete) elImg.classList.add('is-loaded');
    elCount.textContent = (current.index + 1) + ' / ' + imgs.length;
    $$('button', elThumbs).forEach(function (b, n) {
      b.classList.toggle('is-on', n === current.index);
    });
  }

  function fill(id) {
    var p = PRODUCTS[id];

    elCat.textContent = p.cat;
    elTitle.textContent = p.name;
    elHead.textContent = p.head;
    elSub.textContent = p.sub;

    if (elPrice) {
      if (p.priceRange) {
        elPrice.innerHTML = '<s>' + p.priceRange[0] + '</s><strong>' + p.priceRange[1] + '</strong>'
          + '<em>창립 멤버가 · 강사·파트너 가격은 카카오톡 1:1 문의</em>';
        elPrice.hidden = false;
      } else if (p.price) {
        elPrice.innerHTML = '<s>' + p.price[0].toLocaleString('ko-KR') + '원</s>'
          + '<strong>' + p.price[1].toLocaleString('ko-KR') + '원</strong>'
          + '<em>창립 멤버가 · 강사·파트너 가격은 카카오톡 1:1 문의</em>';
        elPrice.hidden = false;
      } else { elPrice.hidden = true; elPrice.innerHTML = ''; }
    }

    elFeat.innerHTML = '';
    p.features.forEach(function (f, i) {
      var li = document.createElement('li');
      var n = document.createElement('span');
      n.className = 'n';
      n.textContent = ('0' + (i + 1));
      var box = document.createElement('div');
      var h = document.createElement('strong');
      h.textContent = f[0];
      var d = document.createElement('p');
      d.textContent = f[1];
      box.appendChild(h); box.appendChild(d);
      li.appendChild(n); li.appendChild(box);
      elFeat.appendChild(li);
    });

    elSpecs.innerHTML = '';
    p.specs.forEach(function (s) {
      var dt = document.createElement('dt');
      dt.textContent = s[0];
      var dd = document.createElement('dd');
      dd.textContent = s[1];
      elSpecs.appendChild(dt); elSpecs.appendChild(dd);
    });

    if (p.note) { elNote.textContent = p.note; elNote.hidden = false; }
    else { elNote.hidden = true; }

    current = { id: id, product: p, index: 0 };
    renderGallery();
  }

  var PIECE_ALIAS = { '37': '06', '07': '06' };

  function openModal(id, opts) {
    if (PIECE_ALIAS[id]) id = PIECE_ALIAS[id];
    if (!PRODUCTS[id]) return;
    opts = opts || {};
    lastFocus = document.activeElement;
    fill(id);
    elInfo.scrollTop = 0;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setMenu(false);
    setTimeout(function () { $('.modal__close', modal).focus(); }, 60);

    if (!opts.silent) {
      try {
        history.pushState({ piece: id }, '', '#piece-' + id);
        navHistory = true;
      } catch (e) { /* file:// 등 */ }
    }
  }

  function closeModal(fromPop) {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();

    if (!fromPop) {
      if (navHistory && history.state && history.state.piece) {
        navHistory = false;
        history.back();
        return;
      }
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      navHistory = false;
    }
  }

  $$('[data-open]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
      ev.preventDefault();
      openModal(a.dataset.open, {});
    });
  });

  $$('[data-close]', modal).forEach(function (el) {
    el.addEventListener('click', function () { closeModal(false); });
  });

  elPrev.addEventListener('click', function () { showImage(current.index - 1); });
  elNext.addEventListener('click', function () { showImage(current.index + 1); });

  /* 키보드 */
  document.addEventListener('keydown', function (e) {
    var open = modal.classList.contains('is-open');
    if (e.key === 'Escape') {
      if (open) { e.preventDefault(); closeModal(false); }
      else if (mnav.classList.contains('is-open')) setMenu(false);
      return;
    }
    if (!open) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); showImage(current.index + 1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); showImage(current.index - 1); }
    if (e.key === 'Tab') {
      // 포커스 가둠
      var f = $$('a[href], button:not([hidden]), [tabindex]:not([tabindex="-1"])', panel)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* 스와이프 (모바일 갤러리) */
  var sx = null;
  var stage = $('.gallery__stage', modal);
  stage.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (sx === null || !current) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 46 && current.product.images.length > 1) {
      showImage(current.index + (dx < 0 ? 1 : -1));
    }
    sx = null;
  }, { passive: true });

  /* 뒤로가기 */
  window.addEventListener('popstate', function () {
    if (modal.classList.contains('is-open')) closeModal(true);
  });

  /* 딥링크 #piece-01 */
  (function deepLink() {
    var m = /^#piece-(\d{2})$/.exec(location.hash || '');
    var dlId = m ? (PIECE_ALIAS[m[1]] || m[1]) : null;
    if (dlId && PRODUCTS[dlId]) {
      openModal(dlId, { silent: true });
      try { history.replaceState({ piece: dlId }, '', '#piece-' + dlId); navHistory = true; } catch (e) {}
    }
  })();

  /* 다중 컬러 카드 자동 순환 (08 마스크, 24 스트랩, 29 안경 케이스) */
  document.querySelectorAll('.card__media--cycle').forEach(function (box, idx) {
    var imgs = box.querySelectorAll('img');
    if (imgs.length < 2) return;
    var cur = 0;
    setTimeout(function () {
      setInterval(function () {
        imgs[cur].classList.remove('is-active');
        cur = (cur + 1) % imgs.length;
        imgs[cur].classList.add('is-active');
      }, 2400);
    }, idx * 800);
  });

  /* 컬러 변형 카드(보트 코트·터틀 자수 후디): 스와치 선택 + 자동 순환 */
  $$('.card--variants').forEach(function (card, cardIdx) {
    var imgs = $$('.card__media--variants img', card);
    var swatches = $$('[data-variant]', card);
    var links = $$('[data-variant-link]', card);
    var elName = $('[data-variant-name]', card);
    var elLine = $('[data-variant-line]', card);
    var elOld = $('[data-variant-price-old]', card);
    var elPrice = $('[data-variant-price]', card);
    if (imgs.length < 2 || swatches.length !== imgs.length) return;

    var cur = 0;
    var visible = true;
    var hovering = false;
    var pauseUntil = 0;

    function show(i) {
      cur = (i + swatches.length) % swatches.length;
      var d = swatches[cur].dataset;
      imgs.forEach(function (img, n) { img.classList.toggle('is-active', n === cur); });
      swatches.forEach(function (b, n) {
        b.classList.toggle('is-on', n === cur);
        b.setAttribute('aria-pressed', String(n === cur));
      });
      if (elName) elName.textContent = d.name;
      if (elLine) elLine.textContent = d.line;
      if (elOld) elOld.textContent = d.priceOld;
      if (elPrice) elPrice.textContent = d.price;
      card.dataset.id = d.id;
      links.forEach(function (a) {
        a.dataset.open = d.id;
        a.setAttribute('href', '#piece-' + d.id);
      });
    }

    swatches.forEach(function (b, i) {
      b.addEventListener('click', function () {
        show(i);
        pauseUntil = Date.now() + 8000; /* 수동 선택 후 8초 쉬고 자동 순환 재개 */
      });
    });

    card.addEventListener('mouseenter', function () { hovering = true; });
    card.addEventListener('mouseleave', function () { hovering = false; });
    card.addEventListener('focusin', function () { hovering = true; });
    card.addEventListener('focusout', function () { hovering = false; });

    if ('IntersectionObserver' in window) {
      visible = false;
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.2 }).observe(card);
    }

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      setTimeout(function () {
        setInterval(function () {
          if (!visible || hovering || document.hidden || Date.now() < pauseUntil) return;
          if (modal.classList.contains('is-open')) return;
          show(cur + 1);
        }, 2800);
      }, cardIdx * 1400); /* 카드끼리 동시에 바뀌지 않도록 시작 시점 엇갈림 */
    }
  });

  /* 전체 화면 확대 보기 (Zoombox) */
  var zb = $('#zoombox');
  var zImg = $('#zImg');
  var zPrev = $('#zPrev');
  var zNext = $('#zNext');
  var zClose = $('#zClose');
  var zCount = $('#zCount');
  if (zb && zImg) {
    function syncZoom() {
      var p = current.product;
      if (!p) return;
      var pair = p.images[current.index];
      zImg.src = pair[0];
      zImg.alt = pair[1];
      zCount.textContent = (current.index + 1) + ' / ' + p.images.length;
      var one = p.images.length <= 1;
      zPrev.hidden = one;
      zNext.hidden = one;
    }
    function openZoom() {
      if (!current.product) return;
      syncZoom();
      zb.classList.add('is-open');
      zb.setAttribute('aria-hidden', 'false');
    }
    function closeZoom() {
      zb.classList.remove('is-open');
      zb.setAttribute('aria-hidden', 'true');
    }
    elImg.addEventListener('click', openZoom);
    zClose.addEventListener('click', closeZoom);
    zb.addEventListener('click', function (e) {
      if (e.target === zb) closeZoom();
    });
    zPrev.addEventListener('click', function (e) { e.stopPropagation(); showImage(current.index - 1); syncZoom(); });
    zNext.addEventListener('click', function (e) { e.stopPropagation(); showImage(current.index + 1); syncZoom(); });
    var zsx = null;
    zb.addEventListener('touchstart', function (e) { zsx = e.touches[0].clientX; }, { passive: true });
    zb.addEventListener('touchend', function (e) {
      if (zsx === null) return;
      var dx = e.changedTouches[0].clientX - zsx;
      zsx = null;
      if (Math.abs(dx) > 40) { showImage(current.index + (dx < 0 ? 1 : -1)); syncZoom(); }
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (!zb.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.stopImmediatePropagation(); closeZoom(); }
      else if (e.key === 'ArrowRight') { showImage(current.index + 1); syncZoom(); }
      else if (e.key === 'ArrowLeft')  { showImage(current.index - 1); syncZoom(); }
    }, true);
  }
})();

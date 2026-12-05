// 불 세기 정의: 0(없음), 1(약불), 2(중불), 3(강불)
const FIRE_LEVEL_NAMES = ['없음', '약불', '중불', '강불'];

// 전체 물질 데이터 (논리적 개연성 기반)
const ITEMS_DATA = {
  // 4대 기본 원소
  water: { id: 'water', name: '물', sprite: 'water', price: 5, isTrash: false, desc: '모든 생명의 근원이 되는 맑은 물.' },
  fire: { id: 'fire', name: '불', sprite: 'fire', price: 5, isTrash: false, desc: '뜨겁게 타오르는 순수한 불꽃.' },
  earth: { id: 'earth', name: '흙', sprite: 'earth', price: 5, isTrash: false, desc: '단단하고 비옥한 대지의 흙.' },
  air: { id: 'air', name: '공기', sprite: 'air', price: 5, isTrash: false, desc: '가볍고 자유롭게 흐르는 바람.' },

  // 1차 조합 물질
  warm_water: { id: 'warm_water', name: '온천수', sprite: 'liquid', price: 25, isTrash: false, desc: '물과 약불이 만나 만들어진 따뜻한 물.' },
  steam: { id: 'steam', name: '수증기', sprite: 'air', price: 30, isTrash: false, desc: '물이 중불에 끓어오르며 피어난 증기.' },
  mud: { id: 'mud', name: '진흙', sprite: 'earth', price: 25, isTrash: false, desc: '흙과 물이 섞여 부드러워진 덩어리.' },
  dust: { id: 'dust', name: '모래바람', sprite: 'air', price: 25, isTrash: false, desc: '마른 흙이 공기와 만나 흩날리는 모래.' },
  lava: { id: 'lava', name: '용암', sprite: 'fire', price: 45, isTrash: false, desc: '흙이 강불에 녹아내린 뜨거운 액체.' },
  cloud: { id: 'cloud', name: '구름', sprite: 'air', price: 30, isTrash: false, desc: '물방울과 공기가 하늘에서 뭉친 덩어리.' },
  ember: { id: 'ember', name: '불씨', sprite: 'fire', price: 30, isTrash: false, desc: '공기를 머금어 꺼지지 않는 뜨거운 불씨.' },

  // 2차 조합 물질
  brick: { id: 'brick', name: '벽돌', sprite: 'earth', price: 80, isTrash: false, desc: '진흙을 강불에 단단하게 구워낸 건축 자재.' },
  stone: { id: 'stone', name: '암석', sprite: 'stone', price: 90, isTrash: false, desc: '용암이 물과 만나 식으면서 굳어진 단단한 돌.' },
  obsidian: { id: 'obsidian', name: '흑요석', sprite: 'darkstone', price: 140, isTrash: false, desc: '용암이 식으면서 만들어진 칠흑 같은 유리질 광물.' },
  glass: { id: 'glass', name: '유리', sprite: 'diamond', price: 110, isTrash: false, desc: '모래바람을 강불에 녹여 만든 투명한 결정.' },
  rain: { id: 'rain', name: '빗물', sprite: 'water', price: 75, isTrash: false, desc: '구름이 차가워져 내리는 순수한 물방울.' },
  swamp: { id: 'swamp', name: '비옥한 토양', sprite: 'earth', price: 120, isTrash: false, desc: '진흙과 빗물이 어우러져 생명이 자라기 좋은 땅.' },

  // 3차 조합 물질
  moss: { id: 'moss', name: '이끼', sprite: 'plant', price: 220, isTrash: false, desc: '비옥한 토양과 물에서 피어난 푸른 식물.' },
  herb: { id: 'herb', name: '약초', sprite: 'plant', price: 350, isTrash: false, desc: '이끼가 온천수와 햇살 기운을 받아 자란 귀한 풀.' },
  metal: { id: 'metal', name: '철괴', sprite: 'metal', price: 400, isTrash: false, desc: '암석을 강불로 제련하여 추출한 단단한 금속.' },
  potion_heal: { id: 'potion_heal', name: '회복 물약', sprite: 'liquid', price: 650, isTrash: false, desc: '약초와 온천수를 약불로 달여낸 치유의 영약.' },
  crystal: { id: 'crystal', name: '마력 수정', sprite: 'magic', price: 900, isTrash: false, desc: '유리와 불씨가 중불에서 공명하여 탄생한 결정.' },

  // 4차 고급 물질 및 엔딩 물질
  aether: { id: 'aether', name: '순수 에테르', sprite: 'magic', price: 2500, isTrash: false, desc: '마력 수정과 수증기, 공기가 융합된 제5원소.' },
  gold: { id: 'gold', name: '황금괴', sprite: 'metal', price: 5000, isTrash: false, desc: '철괴와 마력 수정을 강불로 연성한 찬란한 황금.' },
  philosopher_stone: {
    id: 'philosopher_stone',
    name: '현자의 돌',
    sprite: 'philosopher',
    price: 50000,
    isTrash: false,
    desc: '순수 에테르와 황금괴, 회복 물약이 강불에서 완성된 궁극의 비보.'
  },
  dark_stone: {
    id: 'dark_stone',
    name: '어둠의 돌',
    sprite: 'darkstone',
    price: 66666,
    isTrash: false,
    desc: '흑요석과 순수 에테르, 용암이 불 없는 심연 속에서 응축된 금기의 결정.'
  }
};

// 연금술 조합 레시피 (ingredients는 정렬하여 비교)
const RECIPES = [
  { ingredients: ['water', 'fire'], fire: 1, result: 'warm_water' },
  { ingredients: ['water', 'fire'], fire: 2, result: 'steam' },
  { ingredients: ['earth', 'water'], fire: 0, result: 'mud' },
  { ingredients: ['earth', 'air'], fire: 0, result: 'dust' },
  { ingredients: ['earth', 'fire'], fire: 3, result: 'lava' },
  { ingredients: ['water', 'air'], fire: 0, result: 'cloud' },
  { ingredients: ['fire', 'air'], fire: 1, result: 'ember' },

  { ingredients: ['mud', 'fire'], fire: 3, result: 'brick' },
  { ingredients: ['lava', 'water'], fire: 0, result: 'stone' },
  { ingredients: ['lava', 'air'], fire: 0, result: 'obsidian' },
  { ingredients: ['dust', 'fire'], fire: 3, result: 'glass' },
  { ingredients: ['cloud', 'air'], fire: 0, result: 'rain' },
  { ingredients: ['mud', 'rain'], fire: 0, result: 'swamp' },

  { ingredients: ['swamp', 'water'], fire: 1, result: 'moss' },
  { ingredients: ['moss', 'warm_water'], fire: 1, result: 'herb' },
  { ingredients: ['stone', 'fire'], fire: 3, result: 'metal' },
  { ingredients: ['herb', 'warm_water'], fire: 1, result: 'potion_heal' },
  { ingredients: ['glass', 'ember'], fire: 2, result: 'crystal' },

  { ingredients: ['crystal', 'steam', 'air'], fire: 2, result: 'aether' },
  { ingredients: ['metal', 'crystal'], fire: 3, result: 'gold' },

  // 엔딩 아이템 레시피
  { ingredients: ['aether', 'gold', 'potion_heal'], fire: 3, result: 'philosopher_stone' },
  { ingredients: ['obsidian', 'aether', 'lava'], fire: 0, result: 'dark_stone' }
];

// 엉뚱한 조합 시 생성되는 실패작 단어 조합 (조합 불가 아이템)
const TRASH_ADJECTIVES = [
  '찌릿찌릿한', '눅눅한', '끈적끈적한', '딱딱하게 굳은', '시큼한',
  '미지근한', '부글거리는', '거무튀튀한', '냄새나는', '말랑말랑한'
];

const TRASH_NOUNS = [
  '돌 생선', '고무 장화', '진흙 쿠키', '연기 덩어리', '숯검댕이',
  '정체불명 젤리', '녹슨 숟가락', '탄내 나는 짚신', '거품 수프', '돌멩이 빵'
];

// 상점 업그레이드 데이터
const SHOP_ITEMS = [
  {
    id: 'golem_water',
    name: '물 꼬마 골렘',
    sprite: 'golem',
    baseCost: 50,
    costMult: 1.6,
    desc: '일정 주기마다 물의 솥을 자동으로 휘저어 줍니다.'
  },
  {
    id: 'golem_fire',
    name: '불 꼬마 골렘',
    sprite: 'golem',
    baseCost: 50,
    costMult: 1.6,
    desc: '일정 주기마다 불의 솥을 자동으로 휘저어 줍니다.'
  },
  {
    id: 'golem_earth',
    name: '흙 꼬마 골렘',
    sprite: 'golem',
    baseCost: 50,
    costMult: 1.6,
    desc: '일정 주기마다 흙의 솥을 자동으로 휘저어 줍니다.'
  },
  {
    id: 'golem_air',
    name: '공기 꼬마 골렘',
    sprite: 'golem',
    baseCost: 50,
    costMult: 1.6,
    desc: '일정 주기마다 공기의 솥을 자동으로 휘저어 줍니다.'
  },
  {
    id: 'fire_spirit',
    name: '불의 정령',
    sprite: 'spirit',
    baseCost: 150,
    costMult: 2.0,
    desc: '연금술 솥의 불이 쉽게 꺼지지 않도록 화력을 유지해 줍니다.'
  },
  {
    id: 'gather_luck',
    name: '정밀한 솥 국자',
    sprite: 'metal',
    baseCost: 200,
    costMult: 2.2,
    desc: '기본 원소 채집 확률이 레벨당 +2% 상승합니다.'
  }
];

// 엔딩 데이터
const ENDINGS = {
  philosopher: {
    id: 'philosopher',
    title: '전설의 대연금술사',
    sprite: 'philosopher',
    desc: '마침내 궁극의 비보 [현자의 돌]을 연성해 냈습니다! 당신의 이름은 연금술 역사의 정점에 새겨졌습니다.'
  },
  billionaire: {
    id: 'billionaire',
    title: '공방의 억만장자',
    sprite: 'diamond',
    desc: '빚더미였던 작은 공방을 일으켜 1억 다이아를 달성했습니다! 이제 대륙 전체의 상권을 쥐고 있습니다.'
  },
  darklord: {
    id: 'darklord',
    title: '비밀 엔딩: 어둠의 세계 정복자',
    sprite: 'darkstone',
    desc: '금기의 물질 [어둠의 돌]을 손에 넣었습니다. 심연의 힘으로 세계를 지배하는 어둠의 군주가 되었습니다.'
  }
};

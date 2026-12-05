const PALETTE = {
  '.': null,
  'K': '#141218', // 검정 외곽선
  'D': '#2e2b36', // 짙은 무쇠
  'M': '#4f4a5c', // 중간 무쇠
  'L': '#7c758f', // 밝은 무쇠 하이라이트
  'W': '#3a86ff', // 물 파랑
  'w': '#8ecae6', // 밝은 물
  'R': '#e63946', // 불 빨강
  'O': '#f77f00', // 불 주황
  'Y': '#fcbf49', // 불 노랑
  'E': '#7f4f24', // 흙 갈색
  'e': '#b08968', // 밝은 흙
  'A': '#a8dadc', // 공기 하늘
  'a': '#f1faee', // 밝은 공기 흰색
  'G': '#52b788', // 초록/정령
  'g': '#95d5b2', // 밝은 초록
  'P': '#9d4edd', // 보라/에테르
  'p': '#e0aaff', // 밝은 보라
  'C': '#4cc9f0', // 다이아 시안
  'S': '#adb5bd', // 은색/돌
  's': '#dee2e6', // 밝은 돌
  'T': '#6f4e37', // 나무 장작
  'X': '#590d22'  // 어둠의 돌 심연색
};

// 16x16 소형 채집 솥 베이스
const SMALL_POT_BASE = [
  "................",
  "....KKKKKKKK....",
  "...KLLLLLLLLK...",
  "..KMMMMMMMMMMK..",
  "..KDDDDDDDDDDK..",
  ".KKDDDDDDDDDDKK.",
  "KLLDDDDDDDDDDLLK",
  ".KKDDDDDDDDDDKK.",
  "..KDDDDDDDDDDK..",
  "..KDDDDDDDDDDK..",
  "..KDDDDDDDDDDK..",
  "...KDDDDDDDDK...",
  "....KKKKKKKK....",
  "....KK....KK....",
  "...KK......KK...",
  "................"
];

// 24x24 대형 연금술 솥 (불꽃은 동적 렌더링)
const BIG_CAULDRON_ART = [
  "........................",
  "........................",
  "......KKKKKKKKKKKK......",
  ".....KLLLLLLLLLLLLK.....",
  "....KMMMMMMMMMMMMMMK....",
  "....KDDDDDDDDDDDDDDK....",
  "..KKKDDDDDDDDDDDDDDKKK..",
  ".KLLLDDDDDDDDDDDDDDLLLK.",
  ".KMMMDDDDDDDDDDDDDDMMMK.",
  "..KKKDDDDDDDDDDDDDDKKK..",
  "....KDDDDDDDDDDDDDDK....",
  "....KDDDDDDDDDDDDDDK....",
  "....KDDDDDDDDDDDDDDK....",
  ".....KDDDDDDDDDDDDK.....",
  "......KDDDDDDDDDDK......",
  ".......KKKKKKKKKK.......",
  "......KK........KK......",
  ".....KK..........KK.....",
  "....TTTT........TTTT....",
  "...TTTTTT......TTTTTT...",
  "........................",
  "........................",
  "........................",
  "........................"
];

// 12x12 아이템 아이콘 매트릭스
const ITEM_SPRITES = {
  diamond: [
    "....KKKK....",
    "...KCCCCK...",
    "..KCwwwwCK..",
    ".KCwCCCCwCK.",
    "KCwCCCCCCwCK",
    "KCCCCCCCCCCK",
    ".KCCCCCCCCK.",
    "..KCCCCCCK..",
    "...KCCCCK...",
    "....KCCK....",
    ".....KK.....",
    "............"
  ],
  water: [
    ".....KK.....",
    "....KwwK....",
    "...KwWWwK...",
    "..KwWWWWwK..",
    ".KwWWWWWWwK.",
    ".KWWWWWWWWK.",
    "KWWWWwWWWWWK",
    "KWWWwwWWWWWK",
    "KWWWWWWWWWWK",
    ".KWWWWWWWWK.",
    "..KKKKKKKK..",
    "............"
  ],
  fire: [
    ".....KK.....",
    "....KRRK....",
    "...KROORK...",
    "..KROYYORK..",
    ".KROYYYYORK.",
    ".KROYYYYORK.",
    "KROYYKKYYORK",
    "KROYK..KYORK",
    "KROYYKKYYORK",
    ".KROYYYYORK.",
    "..KKKKKKKK..",
    "............"
  ],
  earth: [
    "............",
    "....KKKK....",
    "..KKeEEeKK..",
    ".KeEEEEEEeK.",
    "KeEEeEEeEEEK",
    "KEEEEEEEEEeK",
    "KEEeEEEEeEEK",
    "KEEEEEEEEEEK",
    ".KEEEEEEEEK.",
    "..KKKKKKKK..",
    "............",
    "............"
  ],
  air: [
    "............",
    "..KKKKKK....",
    ".KaaaaaaK...",
    "KaAAAAAAaK..",
    "KAAKKKKAAaK.",
    ".KK....KaaK.",
    "....KKKKaaK.",
    "...KaaaaaaK.",
    "..KaAAAAAAK.",
    "...KKKKKKK..",
    "............",
    "............"
  ],
  liquid: [
    "....KKKK....",
    "....KLLK....",
    "....KLLK....",
    "...KwwwwK...",
    "..KwWWWWwK..",
    ".KwWWWWWWwK.",
    ".KWWWWWWWWK.",
    ".KWWWWWWWWK.",
    "..KWWWWWWK..",
    "...KKKKKK...",
    "............",
    "............"
  ],
  stone: [
    "............",
    "...KKKKKK...",
    "..KssssssK..",
    ".KsSSSSSSsK.",
    "KsSSsSSSSsSK",
    "KSSSSSSSSSSK",
    "KSSSSsSSSSSK",
    ".KSSSSSSSSK.",
    "..KKKKKKKK..",
    "............",
    "............",
    "............"
  ],
  plant: [
    ".....KK.....",
    "....KggK....",
    "...KgGGgK...",
    "..KgGGGGgK..",
    ".KgGGGGGGgK.",
    "..KGGGGGGK..",
    "...KKGGKK...",
    ".....KK.....",
    "....KEEK....",
    "...KEEEEK...",
    "....KKKK....",
    "............"
  ],
  metal: [
    "............",
    "...KKKKKK...",
    "..KLLLLLLK..",
    ".KLssssssLK.",
    "KLssLLLLssLK",
    "KLssssssssLK",
    ".KLssssssLK.",
    "..KLLLLLLK..",
    "...KKKKKK...",
    "............",
    "............",
    "............"
  ],
  magic: [
    ".....KK.....",
    "....KppK....",
    "..KKpPPpKK..",
    ".KpPPPPPPpK.",
    "KpPPpYYpPPpK",
    "KPPYYYYYYPPK",
    "KpPPpYYpPPpK",
    ".KpPPPPPPpK.",
    "..KKpPPpKK..",
    "....KppK....",
    ".....KK.....",
    "............"
  ],
  philosopher: [
    "....KKKK....",
    "...KRRRRK...",
    "..KROYYORK..",
    ".KROYYYYORK.",
    "KROYYwwYYORK",
    "KROYYwwYYORK",
    "KROYYYYYYORK",
    ".KROYYYYORK.",
    "..KROYYORK..",
    "...KRRRRK...",
    "....KKKK....",
    "............"
  ],
  darkstone: [
    "....KKKK....",
    "...KXXXXK...",
    "..KXPPPPXK..",
    ".KXPpKKpPXK.",
    "KXPpKXXKpPXK",
    "KXPpKXXKpPXK",
    "KXPpKXXKpPXK",
    ".KXPpKKpPXK.",
    "..KXPPPPXK..",
    "...KXXXXK...",
    "....KKKK....",
    "............"
  ],
  trash: [
    "............",
    "...K.KK.K...",
    "....KGGK....",
    "..KKggggKK..",
    ".KgGEEEEGgK.",
    "KgEEKKKKeeGK",
    "KgEEEEEEEEGK",
    ".KgEEEEEEgK.",
    "..KKKKKKKK..",
    "............",
    "............",
    "............"
  ],
  golem: [
    "...KKKKKK...",
    "..KssssssK..",
    ".KsSSSSSSsK.",
    ".KsKSSSSKsK.",
    ".KSSSSSSSSK.",
    "KKsSSSSSSsKK",
    "KsKSSSSSSKsK",
    "KsKSSSSSSKsK",
    "KK.KSSSSK.KK",
    "...KK..KK...",
    "..KKK..KKK..",
    "............"
  ],
  spirit: [
    "....KKKK....",
    "...KROORK...",
    "..KROYYORK..",
    ".KROYYYYORK.",
    ".KROYKKYORK.",
    "KROYYYYYYORK",
    "KROYYYYYYORK",
    ".KROYYYYORK.",
    "..KROYYORK..",
    "...KROORK...",
    "....KRRK....",
    ".....KK....."
  ],
  customer: [
    "...KKKKKK...",
    "..KeeeeeeK..",
    ".KeeeeeeeeK.",
    ".KeKeeeeKeK.",
    ".KeeeeeeeeK.",
    "..KKKKKKKK..",
    ".KPPPPPPPPK.",
    "KPPPPPPPPPPK",
    "KPPPPPPPPPPK",
    "KPPPPPPPPPPK",
    ".KKKKKKKKKK.",
    "............"
  ]
};

function drawMatrix(ctx, matrix, pixelSize, offsetX = 0, offsetY = 0) {
  for (let y = 0; y < matrix.length; y++) {
    const row = matrix[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      const color = PALETTE[ch];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(
          offsetX + x * pixelSize,
          offsetY + y * pixelSize,
          pixelSize,
          pixelSize
        );
      }
    }
  }
}

function renderGatherPot(canvasId, elementType) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const px = 4;
  drawMatrix(ctx, SMALL_POT_BASE, px, 0, 0);

  const liquidColors = {
    water: ['#3a86ff', '#8ecae6'],
    fire: ['#e63946', '#fcbf49'],
    earth: ['#7f4f24', '#b08968'],
    air: ['#a8dadc', '#f1faee']
  };
  const cols = liquidColors[elementType] || ['#ffffff', '#cccccc'];

  ctx.fillStyle = cols[0];
  ctx.fillRect(4 * px, 2 * px, 8 * px, 2 * px);
  ctx.fillStyle = cols[1];
  ctx.fillRect(5 * px, 1 * px, 2 * px, 1 * px);
  ctx.fillRect(9 * px, 2 * px, 2 * px, 1 * px);
}

function renderMainCauldron(canvas, fireLevel, hasIngredients, animTick) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const px = 5;
  const ox = 4;
  const oy = 4;

  // 솥 본체 그리기
  drawMatrix(ctx, BIG_CAULDRON_ART, px, ox, oy);

  // 솥 내부 내용물 (재료가 들어있으면 보글거림)
  if (hasIngredients) {
    ctx.fillStyle = fireLevel > 0 ? '#9d4edd' : '#4cc9f0';
    ctx.fillRect(ox + 6 * px, oy + 3 * px, 12 * px, 2 * px);

    const bubbleOffset = animTick % 2 === 0 ? 0 : 1;
    ctx.fillStyle = '#e0aaff';
    ctx.fillRect(ox + (8 + bubbleOffset) * px, oy + 2 * px, 2 * px, 1 * px);
    ctx.fillRect(ox + (13 - bubbleOffset) * px, oy + 1 * px, 2 * px, 1 * px);
  }

  // 화력 단계별 불꽃 그리기 (0: 없음, 1: 약불, 2: 중불, 3: 강불)
  if (fireLevel >= 1) {
    const flicker = animTick % 2 === 0 ? 0 : 1;
    // 기본 빨간 불꽃 (약불 이상)
    ctx.fillStyle = '#e63946';
    ctx.fillRect(ox + 8 * px, oy + 18 * px, 8 * px, 3 * px);
    ctx.fillRect(ox + (9 + flicker) * px, oy + 17 * px, 6 * px, 1 * px);

    if (fireLevel >= 2) {
      // 주황 불꽃 (중불 이상)
      ctx.fillStyle = '#f77f00';
      ctx.fillRect(ox + 9 * px, oy + 17 * px, 6 * px, 3 * px);
      ctx.fillRect(ox + (10 - flicker) * px, oy + 16 * px, 4 * px, 1 * px);
    }

    if (fireLevel >= 3) {
      // 노랑 강불 (강불)
      ctx.fillStyle = '#fcbf49';
      ctx.fillRect(ox + 10 * px, oy + 16 * px, 4 * px, 4 * px);
      ctx.fillRect(ox + (11 + flicker) * px, oy + 15 * px, 2 * px, 1 * px);
    }
  }
}

function createItemCanvas(spriteKey, size = 36) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const matrix = ITEM_SPRITES[spriteKey] || ITEM_SPRITES.stone;
  const px = Math.floor(size / 12);
  drawMatrix(ctx, matrix, px, 0, 0);
  return canvas;
}

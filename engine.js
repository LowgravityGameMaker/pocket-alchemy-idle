const SAVE_KEY = 'pocket_aether_workshop_save_v1';

const GameState = {
  diamonds: 0,
  inventory: {
    water: 2,
    fire: 2,
    earth: 2,
    air: 2
  },
  trashItems: [], // { id, name, price }
  discovered: ['water', 'fire', 'earth', 'air'],
  cauldronSlots: [null, null, null],
  fireTemp: 0, // 0 ~ 100
  upgrades: {
    golem_water: 0,
    golem_fire: 0,
    golem_earth: 0,
    golem_air: 0,
    fire_spirit: 0,
    gather_luck: 0
  },
  customers: [],
  unlockedEndings: [],
  animTick: 0
};

function saveGame() {
  const data = {
    diamonds: GameState.diamonds,
    inventory: GameState.inventory,
    trashItems: GameState.trashItems,
    discovered: GameState.discovered,
    upgrades: GameState.upgrades,
    customers: GameState.customers,
    unlockedEndings: GameState.unlockedEndings
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) {
    generateInitialCustomers();
    return;
  }
  try {
    const data = JSON.parse(raw);
    GameState.diamonds = data.diamonds || 0;
    GameState.inventory = data.inventory || { water: 2, fire: 2, earth: 2, air: 2 };
    GameState.trashItems = data.trashItems || [];
    GameState.discovered = data.discovered || ['water', 'fire', 'earth', 'air'];
    GameState.upgrades = Object.assign(GameState.upgrades, data.upgrades || {});
    GameState.customers = data.customers || [];
    GameState.unlockedEndings = data.unlockedEndings || [];
    if (GameState.customers.length === 0) {
      generateInitialCustomers();
    }
  } catch (e) {
    generateInitialCustomers();
  }
}

// 현재 불 단계 반환: 0(없음), 1(약불), 2(중불), 3(강불)
function getFireLevel() {
  if (GameState.fireTemp <= 0) return 0;
  if (GameState.fireTemp <= 35) return 1;
  if (GameState.fireTemp <= 70) return 2;
  return 3;
}

// 원소 채집 (기본 10% + 업그레이드 보너스)
function gatherElement(elementId, isAuto = false) {
  const chance = 0.10 + (GameState.upgrades.gather_luck * 0.02);
  const success = Math.random() < chance;
  if (success) {
    GameState.inventory[elementId] = (GameState.inventory[elementId] || 0) + 1;
    if (!GameState.discovered.includes(elementId)) {
      GameState.discovered.push(elementId);
    }
    saveGame();
    return { success: true, elementId, isAuto };
  }
  return { success: false, elementId, isAuto };
}

// 솥 슬롯에 재료 추가
function addIngredientToSlot(itemId) {
  const count = GameState.inventory[itemId] || 0;
  if (count <= 0) return false;

  const emptyIdx = GameState.cauldronSlots.indexOf(null);
  if (emptyIdx === -1) return false;

  GameState.inventory[itemId] = count - 1;
  GameState.cauldronSlots[emptyIdx] = itemId;
  return true;
}

// 슬롯 클릭 시 재료 회수
function removeIngredientFromSlot(slotIdx) {
  const itemId = GameState.cauldronSlots[slotIdx];
  if (!itemId) return false;
  GameState.inventory[itemId] = (GameState.inventory[itemId] || 0) + 1;
  GameState.cauldronSlots[slotIdx] = null;
  return true;
}

// 슬롯 전체 비우기
function clearAllSlots() {
  for (let i = 0; i < 3; i++) {
    removeIngredientFromSlot(i);
  }
}

// 연금술 조합 실행
function executeAlchemy() {
  const selected = GameState.cauldronSlots.filter(id => id !== null);
  if (selected.length < 2) {
    return { status: 'not_enough', message: '최소 2개 이상의 재료를 넣어야 합니다.' };
  }

  const currentFire = getFireLevel();
  const sortedInput = [...selected].sort();

  // 레시피 탐색
  const matched = RECIPES.find(recipe => {
    if (recipe.fire !== currentFire) return false;
    if (recipe.ingredients.length !== sortedInput.length) return false;
    const sortedRecipe = [...recipe.ingredients].sort();
    return sortedRecipe.every((val, idx) => val === sortedInput[idx]);
  });

  // 투입된 재료 소모 처리
  GameState.cauldronSlots = [null, null, null];

  if (matched) {
    const resId = matched.result;
    GameState.inventory[resId] = (GameState.inventory[resId] || 0) + 1;
    if (!GameState.discovered.includes(resId)) {
      GameState.discovered.push(resId);
    }
    saveGame();
    checkEndings(resId);
    return {
      status: 'success',
      item: ITEMS_DATA[resId],
      message: `[${ITEMS_DATA[resId].name}] 연성에 성공했습니다!`
    };
  } else {
    // 엉뚱한 조합 시 실패작 생성
    const adj = TRASH_ADJECTIVES[Math.floor(Math.random() * TRASH_ADJECTIVES.length)];
    const noun = TRASH_NOUNS[Math.floor(Math.random() * TRASH_NOUNS.length)];
    const trashName = `${adj} ${noun}`;
    const trashObj = {
      uid: Date.now() + Math.random(),
      name: trashName,
      price: 2
    };
    GameState.trashItems.push(trashObj);
    saveGame();
    return {
      status: 'trash',
      trash: trashObj,
      message: `조합 실패! [${trashName}]이(가) 만들어졌습니다.`
    };
  }
}

// 손님 생성
function generateCustomer() {
  const availablePool = GameState.discovered.filter(id => ITEMS_DATA[id]);
  const pool = availablePool.length > 0 ? availablePool : ['water', 'fire', 'earth', 'air'];
  const targetId = pool[Math.floor(Math.random() * pool.length)];
  const item = ITEMS_DATA[targetId];
  const qty = Math.floor(Math.random() * 2) + 1;
  const reward = Math.floor(item.price * qty * 1.8);

  return {
    uid: Date.now() + Math.random(),
    itemId: targetId,
    qty: qty,
    reward: reward
  };
}

function generateInitialCustomers() {
  GameState.customers = [
    generateCustomer(),
    generateCustomer(),
    generateCustomer()
  ];
}

// 손님 납품
function fulfillCustomer(uid) {
  const idx = GameState.customers.findIndex(c => c.uid === uid);
  if (idx === -1) return false;

  const order = GameState.customers[idx];
  const have = GameState.inventory[order.itemId] || 0;
  if (have < order.qty) return false;

  GameState.inventory[order.itemId] = have - order.qty;
  GameState.diamonds += order.reward;
  GameState.customers[idx] = generateCustomer();

  saveGame();
  checkEndings(null);
  return true;
}

// 실패작 처분 (소액 다이아 환전)
function sellTrash(uid) {
  const idx = GameState.trashItems.findIndex(t => t.uid === uid);
  if (idx === -1) return false;
  const item = GameState.trashItems[idx];
  GameState.diamonds += item.price;
  GameState.trashItems.splice(idx, 1);
  saveGame();
  checkEndings(null);
  return true;
}

// 상점 구매
function getUpgradeCost(shopItem) {
  const lvl = GameState.upgrades[shopItem.id] || 0;
  return Math.floor(shopItem.baseCost * Math.pow(shopItem.costMult, lvl));
}

function buyUpgrade(shopId) {
  const shopItem = SHOP_ITEMS.find(s => s.id === shopId);
  if (!shopItem) return false;
  const cost = getUpgradeCost(shopItem);
  if (GameState.diamonds < cost) return false;

  GameState.diamonds -= cost;
  GameState.upgrades[shopId] = (GameState.upgrades[shopId] || 0) + 1;
  saveGame();
  return true;
}

// 엔딩 판정
function checkEndings(createdItemId) {
  if (createdItemId === 'philosopher_stone' && !GameState.unlockedEndings.includes('philosopher')) {
    GameState.unlockedEndings.push('philosopher');
    saveGame();
    if (window.showEndingModal) window.showEndingModal(ENDINGS.philosopher);
  }
  if (createdItemId === 'dark_stone' && !GameState.unlockedEndings.includes('darklord')) {
    GameState.unlockedEndings.push('darklord');
    saveGame();
    if (window.showEndingModal) window.showEndingModal(ENDINGS.darklord);
  }
  if (GameState.diamonds >= 100000000 && !GameState.unlockedEndings.includes('billionaire')) {
    GameState.unlockedEndings.push('billionaire');
    saveGame();
    if (window.showEndingModal) window.showEndingModal(ENDINGS.billionaire);
  }
}

// 틱 루프 (불 온도 감소 및 골렘/정령 자동화)
let golemTimer = 0;

function gameTick() {
  GameState.animTick++;

  // 불 온도 감소 (불의 정령 레벨이 높을수록 감소율 둔화)
  const spiritLvl = GameState.upgrades.fire_spirit || 0;
  if (GameState.fireTemp > 0) {
    const decay = Math.max(0.2, 1.5 - spiritLvl * 0.25);
    GameState.fireTemp = Math.max(0, GameState.fireTemp - decay);
  }

  // 꼬마 골렘 자동 채집 (1초마다 작동)
  golemTimer++;
  if (golemTimer >= 4) {
    golemTimer = 0;
    const golemMap = [
      { key: 'golem_water', el: 'water' },
      { key: 'golem_fire', el: 'fire' },
      { key: 'golem_earth', el: 'earth' },
      { key: 'golem_air', el: 'air' }
    ];
    golemMap.forEach(g => {
      const lvl = GameState.upgrades[g.key] || 0;
      for (let i = 0; i < lvl; i++) {
        gatherElement(g.el, true);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadGame();

  // 상단 다이아 아이콘 및 4대 원소 솥 렌더링
  const diamondCanvas = document.getElementById('icon-diamond');
  if (diamondCanvas) {
    const ctx = diamondCanvas.getContext('2d');
    drawMatrix(ctx, ITEM_SPRITES.diamond, 1, 2, 2);
  }

  ['water', 'fire', 'earth', 'air'].forEach(el => {
    renderGatherPot(`canvas-pot-${el}`, el);
  });

  // 하단 탭 전환
  const navBtns = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(t => t.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
      refreshAllUI();
    });
  });

  // 원소 채집 버튼
  document.querySelectorAll('.gather-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const el = btn.getAttribute('data-element');
      const res = gatherElement(el, false);
      const logBox = document.getElementById('gather-log');
      const elName = ITEMS_DATA[el].name;
      if (res.success) {
        logBox.textContent = `[${elName}] 원소를 1개 획득했습니다!`;
        logBox.style.color = '#ffd166';
      } else {
        logBox.textContent = `${elName}의 솥을 휘저었지만 아무것도 건지지 못했습니다.`;
        logBox.style.color = '#b8b0c8';
      }
      refreshAllUI();
    });
  });

  // 불 조절 버튼
  document.getElementById('btn-fire-stoke').addEventListener('click', () => {
    GameState.fireTemp = Math.min(100, GameState.fireTemp + 22);
    updateCauldronUI();
  });

  document.getElementById('btn-fire-cool').addEventListener('click', () => {
    GameState.fireTemp = Math.max(0, GameState.fireTemp - 20);
    updateCauldronUI();
  });

  // 연금술 슬롯 터치 (재료 회수)
  document.querySelectorAll('.ing-slot').forEach(slotEl => {
    slotEl.addEventListener('click', () => {
      const idx = parseInt(slotEl.getAttribute('data-slot'), 10);
      if (removeIngredientFromSlot(idx)) {
        refreshAllUI();
      }
    });
  });

  // 연금술 조합 및 비우기 버튼
  document.getElementById('btn-brew').addEventListener('click', () => {
    const result = executeAlchemy();
    const logEl = document.getElementById('alchemy-log');
    logEl.textContent = result.message;
    logEl.style.color = result.status === 'success' ? '#ffd166' : '#ff8fa3';
    refreshAllUI();
  });

  document.getElementById('btn-clear-slots').addEventListener('click', () => {
    clearAllSlots();
    refreshAllUI();
  });

  // 엔딩 모달 닫기
  document.getElementById('btn-close-ending').addEventListener('click', () => {
    document.getElementById('ending-modal').classList.add('hidden');
  });

  window.showEndingModal = function(endingObj) {
    const modal = document.getElementById('ending-modal');
    document.getElementById('ending-title').textContent = endingObj.title;
    document.getElementById('ending-desc').textContent = endingObj.desc;
    const canvas = document.getElementById('ending-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const matrix = ITEM_SPRITES[endingObj.sprite] || ITEM_SPRITES.philosopher;
    drawMatrix(ctx, matrix, 8, 0, 0);
    modal.classList.remove('hidden');
  };

  // 메인 게임 루프 (250ms 간격)
  setInterval(() => {
    gameTick();
    updateCauldronUI();
    updateTopAndGatherCounts();
  }, 250);

  refreshAllUI();
});

function updateTopAndGatherCounts() {
  document.getElementById('diamond-count').textContent = GameState.diamonds.toLocaleString();
  document.getElementById('dex-count').textContent = GameState.discovered.length;
  document.getElementById('dex-total').textContent = Object.keys(ITEMS_DATA).length;

  let rankText = '견습 공방';
  if (GameState.diamonds >= 100000000) rankText = '억만장자 공방';
  else if (GameState.discovered.length >= 18) rankText = '대연금술사 공방';
  else if (GameState.discovered.length >= 10) rankText = '숙련 연금술 공방';
  document.getElementById('workshop-rank').textContent = rankText;

  ['water', 'fire', 'earth', 'air'].forEach(el => {
    const span = document.getElementById(`count-${el}`);
    if (span) span.textContent = GameState.inventory[el] || 0;
  });
}

function updateCauldronUI() {
  const level = getFireLevel();
  document.getElementById('fire-level-text').textContent = FIRE_LEVEL_NAMES[level];
  document.getElementById('fire-temp-val').textContent = Math.round(GameState.fireTemp);

  const fillEl = document.getElementById('fire-gauge-fill');
  fillEl.style.width = `${GameState.fireTemp}%`;
  const barColors = ['#554869', '#e63946', '#f77f00', '#fcbf49'];
  fillEl.style.backgroundColor = barColors[level];

  const hasIng = GameState.cauldronSlots.some(s => s !== null);
  const canvas = document.getElementById('main-cauldron-canvas');
  renderMainCauldron(canvas, level, hasIng, GameState.animTick);
}
function renderAlchemySlotsAndInventory() {
  const slotEls = document.querySelectorAll('.ing-slot');
  slotEls.forEach((slotEl, idx) => {
    slotEl.innerHTML = '';
    const itemId = GameState.cauldronSlots[idx];
    if (itemId && ITEMS_DATA[itemId]) {
      slotEl.classList.add('filled');
      const item = ITEMS_DATA[itemId];
      slotEl.appendChild(createItemCanvas(item.sprite, 24));
      const label = document.createElement('span');
      label.textContent = item.name;
      slotEl.appendChild(label);
    } else {
      slotEl.classList.remove('filled');
      slotEl.textContent = '빈 슬롯';
    }
  });

  const invContainer = document.getElementById('alchemy-inventory');
  invContainer.innerHTML = '';

  // 정상 조합 가능 재료 표시
  Object.keys(ITEMS_DATA).forEach(itemId => {
    const count = GameState.inventory[itemId] || 0;
    if (count > 0) {
      const item = ITEMS_DATA[itemId];
      const div = document.createElement('div');
      div.className = 'inv-item';
      div.appendChild(createItemCanvas(item.sprite, 24));

      const nameSpan = document.createElement('span');
      nameSpan.textContent = `${item.name} (${count})`;
      div.appendChild(nameSpan);

      div.addEventListener('click', () => {
        if (addIngredientToSlot(itemId)) {
          refreshAllUI();
        }
      });
      invContainer.appendChild(div);
    }
  });

  // 실패작 표시 (조합 불가, 클릭 시 소액 처분)
  GameState.trashItems.forEach(trash => {
    const div = document.createElement('div');
    div.className = 'inv-item trash-item';
    div.appendChild(createItemCanvas('trash', 24));

    const nameSpan = document.createElement('span');
    nameSpan.textContent = `${trash.name} [조합불가/처분 +${trash.price}]`;
    div.appendChild(nameSpan);

    div.addEventListener('click', () => {
      if (sellTrash(trash.uid)) {
        const logEl = document.getElementById('alchemy-log');
        logEl.textContent = `[${trash.name}]을(를) 처분하여 ${trash.price} 다이아를 얻었습니다.`;
        refreshAllUI();
      }
    });
    invContainer.appendChild(div);
  });
}

function renderCustomers() {
  const container = document.getElementById('customer-list');
  container.innerHTML = '';

  GameState.customers.forEach(order => {
    const item = ITEMS_DATA[order.itemId];
    if (!item) return;

    const have = GameState.inventory[order.itemId] || 0;
    const canDeliver = have >= order.qty;

    const row = document.createElement('div');
    row.className = 'card-row';

    row.appendChild(createItemCanvas('customer', 36));

    const info = document.createElement('div');
    info.className = 'card-info';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = `주문: ${item.name} x${order.qty}`;

    const desc = document.createElement('div');
    desc.className = 'card-desc';
    desc.textContent = `보유: ${have}개 | 보상: ${order.reward.toLocaleString()} 다이아`;

    info.appendChild(title);
    info.appendChild(desc);
    row.appendChild(info);

    const btn = document.createElement('button');
    btn.className = canDeliver ? 'pixel-btn primary-btn' : 'pixel-btn';
    btn.textContent = '납품';
    btn.disabled = !canDeliver;
    btn.style.opacity = canDeliver ? '1' : '0.5';

    btn.addEventListener('click', () => {
      if (fulfillCustomer(order.uid)) {
        refreshAllUI();
      }
    });

    row.appendChild(btn);
    container.appendChild(row);
  });
}

function renderShop() {
  const container = document.getElementById('shop-list');
  container.innerHTML = '';

  SHOP_ITEMS.forEach(shopItem => {
    const lvl = GameState.upgrades[shopItem.id] || 0;
    const cost = getUpgradeCost(shopItem);
    const canBuy = GameState.diamonds >= cost;

    const row = document.createElement('div');
    row.className = 'card-row';

    row.appendChild(createItemCanvas(shopItem.sprite, 36));

    const info = document.createElement('div');
    info.className = 'card-info';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = `${shopItem.name} (Lv.${lvl})`;

    const desc = document.createElement('div');
    desc.className = 'card-desc';
    desc.textContent = `${shopItem.desc} [비용: ${cost.toLocaleString()}]`;

    info.appendChild(title);
    info.appendChild(desc);
    row.appendChild(info);

    const btn = document.createElement('button');
    btn.className = canBuy ? 'pixel-btn primary-btn' : 'pixel-btn';
    btn.textContent = '구매';
    btn.disabled = !canBuy;
    btn.style.opacity = canBuy ? '1' : '0.5';

    btn.addEventListener('click', () => {
      if (buyUpgrade(shopItem.id)) {
        refreshAllUI();
      }
    });

    row.appendChild(btn);
    container.appendChild(row);
  });
}

function renderDex() {
  const container = document.getElementById('dex-grid');
  container.innerHTML = '';

  Object.keys(ITEMS_DATA).forEach(itemId => {
    const item = ITEMS_DATA[itemId];
    const isUnlocked = GameState.discovered.includes(itemId);

    const card = document.createElement('div');
    card.className = isUnlocked ? 'dex-card' : 'dex-card locked';

    if (isUnlocked) {
      card.appendChild(createItemCanvas(item.sprite, 36));
      const nameDiv = document.createElement('div');
      nameDiv.style.fontWeight = 'bold';
      nameDiv.style.color = '#ffd166';
      nameDiv.textContent = item.name;

      const descDiv = document.createElement('div');
      descDiv.style.fontSize = '10px';
      descDiv.textContent = item.desc;

      card.appendChild(nameDiv);
      card.appendChild(descDiv);
    } else {
      card.appendChild(createItemCanvas('stone', 36));
      const nameDiv = document.createElement('div');
      nameDiv.textContent = '???';
      card.appendChild(nameDiv);
    }

    container.appendChild(card);
  });
}

function refreshAllUI() {
  updateTopAndGatherCounts();
  updateCauldronUI();
  renderAlchemySlotsAndInventory();
  renderCustomers();
  renderShop();
  renderDex();
}

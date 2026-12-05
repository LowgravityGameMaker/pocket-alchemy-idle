document.addEventListener('DOMContentLoaded', () => {
  loadGame();

  const dCanvas = document.getElementById('icon-diamond');
  if (dCanvas) drawMatrix(dCanvas.getContext('2d'), ITEM_SPRITES.diamond, 1, 2, 2);

  ['water', 'fire', 'earth', 'air'].forEach(el => renderGatherPot(`canvas-pot-${el}`, el));

  const navBtns = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.getAttribute('data-target')).classList.add('active');
      refreshAllUI();
    });
  });

  document.querySelectorAll('.gather-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const el = btn.getAttribute('data-element');
      const res = gatherElement(el, false);
      const logBox = document.getElementById('gather-log');
      const elName = ITEMS_DATA[el].name;
      logBox.textContent = res.success
        ? `[${elName}] 원소를 1개 획득했습니다!`
        : `${elName}의 솥을 휘저었지만 아무것도 건지지 못했습니다.`;
      logBox.style.color = res.success ? '#ffd166' : '#b8b0c8';
      refreshAllUI();
    });
  });

  document.getElementById('btn-fire-stoke').addEventListener('click', () => {
    GameState.fireTemp = Math.min(100, GameState.fireTemp + 22);
    updateCauldronUI();
  });

  document.getElementById('btn-fire-cool').addEventListener('click', () => {
    GameState.fireTemp = Math.max(0, GameState.fireTemp - 20);
    updateCauldronUI();
  });

  document.querySelectorAll('.ing-slot').forEach(slotEl => {
    slotEl.addEventListener('click', () => {
      const idx = parseInt(slotEl.getAttribute('data-slot'), 10);
      if (removeIngredientFromSlot(idx)) refreshAllUI();
    });
  });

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
    drawMatrix(ctx, ITEM_SPRITES[endingObj.sprite] || ITEM_SPRITES.philosopher, 8, 0, 0);
    modal.classList.remove('hidden');
  };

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
  fillEl.style.backgroundColor = ['#554869', '#e63946', '#f77f00', '#fcbf49'][level];

  const hasIng = GameState.cauldronSlots.some(s => s !== null);
  renderMainCauldron(document.getElementById('main-cauldron-canvas'), level, hasIng, GameState.animTick);
}

function renderAlchemySlotsAndInventory() {
  document.querySelectorAll('.ing-slot').forEach((slotEl, idx) => {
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
        if (addIngredientToSlot(itemId)) refreshAllUI();
      });
      invContainer.appendChild(div);
    }
  });

  GameState.trashItems.forEach(trash => {
    const div = document.createElement('div');
    div.className = 'inv-item trash-item';
    div.appendChild(createItemCanvas('trash', 24));
    const nameSpan = document.createElement('span');
    nameSpan.textContent = `${trash.name} [조합불가/처분 +${trash.price}]`;
    div.appendChild(nameSpan);
    div.addEventListener('click', () => {
      if (sellTrash(trash.uid)) {
        document.getElementById('alchemy-log').textContent = `[${trash.name}] 처분 (+${trash.price} 다이아)`;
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
    info.innerHTML = `<div class="card-title">주문: ${item.name} x${order.qty}</div>
                      <div class="card-desc">보유: ${have}개 | 보상: ${order.reward.toLocaleString()} 다이아</div>`;
    row.appendChild(info);

    const btn = document.createElement('button');
    btn.className = canDeliver ? 'pixel-btn primary-btn' : 'pixel-btn';
    btn.textContent = '납품';
    btn.disabled = !canDeliver;
    btn.style.opacity = canDeliver ? '1' : '0.5';
    btn.addEventListener('click', () => {
      if (fulfillCustomer(order.uid)) refreshAllUI();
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
    info.innerHTML = `<div class="card-title">${shopItem.name} (Lv.${lvl})</div>
                      <div class="card-desc">${shopItem.desc} [비용: ${cost.toLocaleString()}]</div>`;
    row.appendChild(info);

    const btn = document.createElement('button');
    btn.className = canBuy ? 'pixel-btn primary-btn' : 'pixel-btn';
    btn.textContent = '구매';
    btn.disabled = !canBuy;
    btn.style.opacity = canBuy ? '1' : '0.5';
    btn.addEventListener('click', () => {
      if (buyUpgrade(shopItem.id)) refreshAllUI();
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
      card.innerHTML += `<div style="font-weight:bold;color:#ffd166;">${item.name}</div>
                         <div style="font-size:10px;">${item.desc}</div>`;
    } else {
      card.appendChild(createItemCanvas('stone', 36));
      card.innerHTML += `<div>???</div>`;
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

let tickCount = 0;

function initGame() {
    loadGame();
    if (!state.currentCustomer) {
        spawnCustomer();
    }
    updateAllUI();
    setInterval(gameTick, 100);
}

// 터치한 좌표에서 파동 및 텍스트 효과 생성
function spawnClickEffect(event, text, isSuccess) {
    if (!event) return;
    const x = event.clientX || (event.touches && event.touches[0].clientX);
    const y = event.clientY || (event.touches && event.touches[0].clientY);
    if (!x || !y) return;

    const ripple = document.createElement("div");
    ripple.className = `click-ripple ${isSuccess ? "" : "fail"}`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    document.body.appendChild(ripple);

    const label = document.createElement("div");
    label.className = `click-float-text ${isSuccess ? "" : "fail"}`;
    label.textContent = text;
    label.style.left = `${x}px`;
    label.style.top = `${y}px`;
    document.body.appendChild(label);

    setTimeout(() => {
        ripple.remove();
        label.remove();
    }, 650);
}

function gameTick() {
    // 불 식음 처리 (불의 정령 효과 적용)
    if (state.fireGauge > 0) {
        const decay = Math.max(0.15, 1.1 - (state.upgrades.spirit * 0.14));
        state.fireGauge = Math.max(0, state.fireGauge - decay);
        updateFireUI();
    }

    // 꼬마 골렘 자동 채집 (현자의 모래시계 레벨에 따라 주기 단축: 기본 15틱 = 1.5초)
    tickCount++;
    const interval = Math.max(4, 15 - state.upgrades.hourglass);
    if (tickCount >= interval) {
        tickCount = 0;
        if (state.upgrades.golem > 0) {
            const elements = ["water", "fire", "earth", "air"];
            const chance = Math.min(0.85, state.upgrades.golem * 0.08);
            let gathered = false;
            elements.forEach(el => {
                if (Math.random() < chance) {
                    addItem(el, 1);
                    gathered = true;
                }
            });
            if (gathered) {
                saveGame();
                updateAllUI();
            }
        }
    }
}

function switchTab(tabName, btnEl) {
    document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));
    document.getElementById(`tab-${tabName}`).classList.add("active");
    btnEl.classList.add("active");
    updateAllUI();
}

function updateFireUI() {
    const lv = getFireLevel();
    document.getElementById("fire-level-text").textContent = `${getFireLevelName(lv)} (${Math.ceil(state.fireGauge)})`;
    const bar = document.getElementById("fire-gauge-bar");
    bar.style.width = `${state.fireGauge}%`;
    const colors = ["#52525b", "#38bdf8", "#f59e0b", "#ef4444"];
    bar.style.backgroundColor = colors[lv];
}

function updateAllUI() {
    document.getElementById("dia-count").textContent = state.dia.toLocaleString();
    document.getElementById("codex-count").textContent = state.unlocked.length;
    document.getElementById("codex-total").textContent = Object.keys(ITEMS).length;
    document.getElementById("gather-rate-text").textContent = Math.round(getGatherChance() * 100);

    const debtBox = document.getElementById("debt-box");
    const debtPanel = document.getElementById("debt-panel");
    if (state.debt > 0) {
        debtBox.innerHTML = `남은 빚: <span id="debt-count">${state.debt}</span>`;
        debtPanel.style.display = "flex";
        document.getElementById("panel-debt-count").textContent = state.debt;
    } else {
        debtBox.innerHTML = `<span style="color:#10b981;">빚 청산 완료</span>`;
        debtPanel.style.display = "none";
    }

    // 원소 채집 보유량
    ["water", "fire", "earth", "air"].forEach(el => {
        document.getElementById(`stock-${el}`).textContent = state.inventory[el] || 0;
    });

    // 조합장 슬롯
    for (let i = 0; i < 3; i++) {
        const slotEl = document.getElementById(`slot-${i}`);
        if (state.slots[i]) {
            slotEl.textContent = ITEMS[state.slots[i]].name;
            slotEl.classList.add("filled");
        } else {
            slotEl.textContent = "빈 슬롯";
            slotEl.classList.remove("filled");
        }
    }

    // 조합 가능 인벤토리
    const craftInv = document.getElementById("craft-inventory");
    craftInv.innerHTML = "";
    Object.keys(state.inventory).forEach(key => {
        const count = state.inventory[key];
        if (count > 0 && ITEMS[key].canCraft) {
            const btn = document.createElement("div");
            btn.className = "inv-item";
            btn.textContent = `${ITEMS[key].name} (${count})`;
            btn.onclick = () => addToSlot(key);
            craftInv.appendChild(btn);
        }
    });

    // 손님 의뢰 및 보관함
    if (state.currentCustomer) {
        const c = state.currentCustomer;
        const bonus = 1 + (state.upgrades.scale * 0.25);
        document.getElementById("customer-name").textContent = c.name;
        document.getElementById("customer-req-item").textContent = ITEMS[c.req].name;
        document.getElementById("customer-reward-dia").textContent = Math.floor(c.reward * bonus).toLocaleString();
    }

    const shopInv = document.getElementById("shop-inventory");
    shopInv.innerHTML = "";
    Object.keys(state.inventory).forEach(key => {
        if (state.inventory[key] > 0) {
            const div = document.createElement("div");
            div.className = "inv-item";
            div.textContent = `${ITEMS[key].name}: ${state.inventory[key]}개`;
            shopInv.appendChild(div);
        }
    });
    Object.keys(state.trash).forEach(tName => {
        if (state.trash[tName] > 0) {
            const div = document.createElement("div");
            div.className = "inv-item trash";
            div.textContent = `${tName}: ${state.trash[tName]}개`;
            shopInv.appendChild(div);
        }
    });

    // 공방 상점 전체 업그레이드 UI
    const baseCosts = {
        golem: 50,
        spirit: 100,
        sylph: 120,
        charm: 80,
        scale: 150,
        hourglass: 250,
        crystal: 300
    };
    Object.keys(baseCosts).forEach(type => {
        const lv = state.upgrades[type];
        const cost = Math.floor(baseCosts[type] * Math.pow(1.5, lv));
        document.getElementById(`lv-${type}`).textContent = lv;
        document.getElementById(`cost-${type}`).textContent = cost.toLocaleString();
    });

    // 물질 도감
    const codexList = document.getElementById("codex-list");
    codexList.innerHTML = "";
    Object.keys(ITEMS).forEach(key => {
        const isUnlocked = state.unlocked.includes(key);
        const card = document.createElement("div");
        card.className = `codex-card ${isUnlocked ? "" : "locked"}`;
        card.innerHTML = `
            <div class="codex-name">${isUnlocked ? ITEMS[key].name : "???"}</div>
            <div>${isUnlocked ? ITEMS[key].desc : "미발견 물질"}</div>
        `;
        codexList.appendChild(card);
    });
}

function showEnding(title, desc) {
    document.getElementById("ending-title").textContent = title;
    document.getElementById("ending-desc").textContent = desc;
    document.getElementById("ending-modal").classList.remove("hidden");
}

function closeEnding() {
    document.getElementById("ending-modal").classList.add("hidden");
}

initGame();

function getFireLevel() {
    if (state.fireGauge <= 0) return 0;
    if (state.fireGauge <= 35) return 1;
    if (state.fireGauge <= 70) return 2;
    return 3;
}

function getFireLevelName(lv) {
    return ["꺼짐 (없음)", "약불", "중불", "강불"][lv];
}

function addItem(key, amount) {
    state.inventory[key] = (state.inventory[key] || 0) + amount;
}

// 원소 채집 (10% 확률)
function gatherElement(type) {
    const logEl = document.getElementById("gather-log");
    if (Math.random() < 0.10) {
        addItem(type, 1);
        logEl.textContent = `성공! [${ITEMS[type].name}] 원소를 1개 획득했습니다.`;
        saveGame();
    } else {
        logEl.textContent = `아쉽습니다. 솥에서 아무것도 건지지 못했습니다.`;
    }
    updateAllUI();
}

// 풀무질
function stokeFire() {
    state.fireGauge = Math.min(100, state.fireGauge + 18);
    updateFireUI();
}

// 솥 슬롯에 재료 투입
function addToSlot(itemKey) {
    if (state.slots.length >= 3) {
        document.getElementById("craft-log").textContent = "대연금술 솥이 가득 찼습니다. (최대 3개)";
        return;
    }
    if ((state.inventory[itemKey] || 0) <= 0) return;

    state.inventory[itemKey]--;
    state.slots.push(itemKey);
    updateAllUI();
}

// 솥 슬롯에서 재료 회수
function removeSlot(index) {
    if (state.slots[index]) {
        const itemKey = state.slots[index];
        addItem(itemKey, 1);
        state.slots.splice(index, 1);
        updateAllUI();
    }
}

// 연금술 조합 실행
function brewItems() {
    const logEl = document.getElementById("craft-log");
    if (state.slots.length < 2) {
        logEl.textContent = "최소 2개 이상의 재료를 넣어야 조합할 수 있습니다.";
        return;
    }

    const sortedInput = [...state.slots].sort();
    const currentFire = getFireLevel();
    state.slots = [];

    const matched = RECIPES.find(r => {
        if (r.fire !== currentFire) return false;
        if (r.req.length !== sortedInput.length) return false;
        return r.req.every((val, idx) => val === sortedInput[idx]);
    });

    if (matched) {
        const resKey = matched.result;
        addItem(resKey, 1);
        if (!state.unlocked.includes(resKey)) {
            state.unlocked.push(resKey);
        }
        logEl.textContent = `연성 성공! [${ITEMS[resKey].name}] 물질을 만들어냈습니다!`;
        checkEndings(resKey);
    } else {
        const adj = TRASH_ADJ[Math.floor(Math.random() * TRASH_ADJ.length)];
        const noun = TRASH_NOUN[Math.floor(Math.random() * TRASH_NOUN.length)];
        const trashName = `${adj} ${noun}`;
        state.trash[trashName] = (state.trash[trashName] || 0) + 1;
        logEl.textContent = `연성 실패... 솥에서 [${trashName}]이(가) 나왔습니다. (조합 불가)`;
    }

    saveGame();
    updateAllUI();
}

// 손님 생성
function spawnCustomer() {
    const available = CUSTOMERS.filter(c => state.unlocked.includes(c.req) || ["steam", "mud"].includes(c.req));
    const pick = available[Math.floor(Math.random() * available.length)];
    state.currentCustomer = pick;
}

// 손님에게 물건 대령
function deliverOrder() {
    const cust = state.currentCustomer;
    if (!cust) return;

    if ((state.inventory[cust.req] || 0) > 0) {
        state.inventory[cust.req]--;
        const bonus = 1 + (state.upgrades.scale * 0.25);
        const earned = Math.floor(cust.reward * bonus);
        state.dia += earned;
        checkEndings();
        spawnCustomer();
        saveGame();
        updateAllUI();
    } else {
        alert(`[${ITEMS[cust.req].name}] 물질이 부족합니다!`);
    }
}

// 빚 갚기
function payDebt() {
    if (state.debt <= 0) return;
    if (state.dia <= 0) {
        alert("보유한 다이아가 없습니다.");
        return;
    }

    const payAmount = Math.min(state.debt, state.dia);
    state.dia -= payAmount;
    state.debt -= payAmount;

    if (state.debt === 0) {
        alert("축하합니다! 개업 빚 100 다이아를 모두 청산했습니다!");
    }
    saveGame();
    updateAllUI();
}

// 자동화 정령/골렘 구매
function buyUpgrade(type) {
    const baseCosts = { golem: 50, spirit: 100, scale: 200 };
    const lv = state.upgrades[type];
    const cost = Math.floor(baseCosts[type] * Math.pow(1.5, lv));

    if (state.dia >= cost) {
        state.dia -= cost;
        state.upgrades[type]++;
        saveGame();
        updateAllUI();
    } else {
        alert("다이아가 부족합니다!");
    }
}

// 3가지 엔딩 판정
function checkEndings(craftedItem = null) {
    if (craftedItem === "philosopher" && !state.endingsSeen.includes("philosopher")) {
        state.endingsSeen.push("philosopher");
        showEnding("엔딩 1: 전설의 대연금술사", "궁극의 물질 '현자의 돌'을 연성했습니다! 당신은 전설의 대연금술사로 칭송받게 됩니다.");
    } else if (craftedItem === "darkstone" && !state.endingsSeen.includes("darkstone")) {
        state.endingsSeen.push("darkstone");
        showEnding("비밀 엔딩: 어둠의 세계 정복자", "금지된 조합으로 '어둠의 돌'을 완성했습니다! 검은 에테르가 온 세상을 지배합니다.");
    } else if (state.debt === 0 && state.dia >= 100000000 && !state.endingsSeen.includes("rich")) {
        state.endingsSeen.push("rich");
        showEnding("엔딩 2: 전설의 억만장자", "100 다이아의 빚을 갚고 마침내 1억 다이아를 모았습니다! 대륙 최고의 부호로 등극합니다.");
    }
}

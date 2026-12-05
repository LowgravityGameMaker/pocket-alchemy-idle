function getFireLevel() {
    if (state.fireGauge <= 0) return 0;
    if (state.fireGauge <= 35) return 1;
    if (state.fireGauge <= 70) return 2;
    return 3;
}

function getFireLevelName(lv) {
    return ["꺼짐 (없음)", "약불", "중불", "강불"][lv];
}

function getGatherChance() {
    return Math.min(0.85, 0.10 + (state.upgrades.charm * 0.03));
}

function addItem(key, amount) {
    state.inventory[key] = (state.inventory[key] || 0) + amount;
}

// 원소 채집
function gatherElement(type, event) {
    const logEl = document.getElementById("gather-log");
    const chance = getGatherChance();

    if (Math.random() < chance) {
        addItem(type, 1);
        logEl.textContent = `채집 성공! [${ITEMS[type].name}] 원소를 1개 얻었습니다.`;
        spawnClickEffect(event, `+1 ${ITEMS[type].name}`, true);
        saveGame();
    } else {
        logEl.textContent = `솥에서 아무것도 건지지 못했습니다.`;
        spawnClickEffect(event, "실패", false);
    }
    updateAllUI();
}

// 풀무질 (바람의 실프 레벨 반영)
function stokeFire(event) {
    const boost = 18 + (state.upgrades.sylph * 4);
    state.fireGauge = Math.min(100, state.fireGauge + boost);
    spawnClickEffect(event, "화력 상승", true);
    updateFireUI();
}

// 솥 슬롯에 재료 투입
function addToSlot(itemKey) {
    if (state.slots.length >= 3) {
        document.getElementById("craft-log").textContent = "조합장 솥이 가득 찼습니다. (최대 3개)";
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
function brewItems(event) {
    const logEl = document.getElementById("craft-log");
    if (state.slots.length < 2) {
        logEl.textContent = "최소 2개 이상의 재료를 넣어야 조합할 수 있습니다.";
        spawnClickEffect(event, "재료 부족", false);
        return;
    }

    const sortedInput = [...state.slots].sort();
    const currentFire = getFireLevel();
    state.slots = [];

    const matched = RECIPES.find(r => {
        if (r.fire.length > 0 && !r.fire.includes(currentFire)) return false;
        if (r.req.length !== sortedInput.length) return false;
        return r.req.every((val, idx) => val === sortedInput[idx]);
    });

    if (matched) {
        const resKey = matched.result;
        // 마력 증폭 수정구 효과: 2배 연성 판정
        const doubleChance = state.upgrades.crystal * 0.05;
        const amount = (Math.random() < doubleChance) ? 2 : 1;

        addItem(resKey, amount);
        if (!state.unlocked.includes(resKey)) {
            state.unlocked.push(resKey);
        }

        const bonusText = amount === 2 ? " (대성공 2배!)" : "";
        logEl.textContent = `연성 성공! [${ITEMS[resKey].name}] ${amount}개를 만들어냈습니다.${bonusText}`;
        spawnClickEffect(event, `+${amount} ${ITEMS[resKey].name}`, true);
        checkEndings(resKey);
    } else {
        const adj = TRASH_ADJ[Math.floor(Math.random() * TRASH_ADJ.length)];
        const noun = TRASH_NOUN[Math.floor(Math.random() * TRASH_NOUN.length)];
        const trashName = `${adj} ${noun}`;
        state.trash[trashName] = (state.trash[trashName] || 0) + 1;
        logEl.textContent = `반응 실패... 솥 바닥에 [${trashName}]이(가) 남았습니다. (조합 불가)`;
        spawnClickEffect(event, "연성 실패", false);
    }

    saveGame();
    updateAllUI();
}

// 손님 생성
function spawnCustomer() {
    const available = CUSTOMERS.filter(c => state.unlocked.includes(c.req) || ["steam", "mud", "rain"].includes(c.req));
    const pick = available[Math.floor(Math.random() * available.length)];
    state.currentCustomer = pick;
}

// 손님에게 물건 대령
function deliverOrder(event) {
    const cust = state.currentCustomer;
    if (!cust) return;

    if ((state.inventory[cust.req] || 0) > 0) {
        state.inventory[cust.req]--;
        const bonus = 1 + (state.upgrades.scale * 0.25);
        const earned = Math.floor(cust.reward * bonus);
        state.dia += earned;
        spawnClickEffect(event, `+${earned} 다이아`, true);
        checkEndings();
        spawnCustomer();
        saveGame();
        updateAllUI();
    } else {
        spawnClickEffect(event, "물건 부족", false);
        alert(`[${ITEMS[cust.req].name}] 물질이 부족합니다!`);
    }
}

// 빚 갚기
function payDebt(event) {
    if (state.debt <= 0) return;
    if (state.dia <= 0) {
        spawnClickEffect(event, "다이아 부족", false);
        alert("보유한 다이아가 없습니다.");
        return;
    }

    const payAmount = Math.min(state.debt, state.dia);
    state.dia -= payAmount;
    state.debt -= payAmount;
    spawnClickEffect(event, `-${payAmount} 빚 상환`, true);

    if (state.debt === 0) {
        alert("축하합니다! 개업 빚 100 다이아를 모두 청산했습니다!");
    }
    saveGame();
    updateAllUI();
}

// 상점 업그레이드 구매
function buyUpgrade(type, event) {
    const baseCosts = {
        golem: 50,
        spirit: 100,
        sylph: 120,
        charm: 80,
        scale: 150,
        hourglass: 250,
        crystal: 300
    };
    const lv = state.upgrades[type];
    const cost = Math.floor(baseCosts[type] * Math.pow(1.5, lv));

    if (state.dia >= cost) {
        state.dia -= cost;
        state.upgrades[type]++;
        spawnClickEffect(event, "구매 완료", true);
        saveGame();
        updateAllUI();
    } else {
        spawnClickEffect(event, "다이아 부족", false);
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

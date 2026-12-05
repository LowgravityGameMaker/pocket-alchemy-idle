function getFireLevel() {
    if (fireHeat <= 5) return 0;
    if (fireHeat <= 40) return 1;
    if (fireHeat <= 75) return 2;
    return 3;
}

function fireLoop() {
    if (fireHeat > 0) {
        const spiritLv = state.upgrades.fire_spirit;
        const decay = Math.max(0.15, 0.8 - (spiritLv * 0.12));
        fireHeat = Math.max(0, fireHeat - decay);
        updateFireUI(getFireLevel());
    }
}

function autoGatherLoop() {
    const elements = ["water", "fire", "earth", "air"];
    let gatheredAny = false;

    elements.forEach(el => {
        const lv = state.upgrades[`golem_${el}`];
        if (lv > 0) {
            const chance = Math.min(0.9, 0.1 + (lv * 0.05));
            if (Math.random() < chance) {
                addItem(el, 1);
                gatheredAny = true;
            }
        }
    });

    if (gatheredAny) updateUI();
    saveGame();
}

function gatherElement(el) {
    const logEl = document.getElementById("gather-log");
    if (Math.random() < 0.10) {
        addItem(el, 1);
        logEl.textContent = `성공! [${ITEMS[el].name}] 1개를 획득했습니다!`;
        logEl.style.color = "#f2cc8f";
    } else {
        logEl.textContent = `솥에서 연기만 피어오릅니다... (획득 실패)`;
        logEl.style.color = "#a89fb5";
    }
    updateUI();
}

function brewAlchemy() {
    const usedItems = selectedSlots.filter(id => id !== null);
    if (usedItems.length < 2) {
        showModal("재료 부족", "최소 2개 이상의 재료를 솥에 넣어야 합니다.");
        return;
    }

    const currentFire = getFireLevel();
    const sortedInput = [...usedItems].sort();

    let matchedRecipe = null;
    for (const recipe of RECIPES) {
        const sortedRecipe = [...recipe.ingredients].sort();
        if (
            sortedInput.length === sortedRecipe.length &&
            sortedInput.every((val, idx) => val === sortedRecipe[idx]) &&
            recipe.fire === currentFire
        ) {
            matchedRecipe = recipe;
            break;
        }
    }

    selectedSlots = [null, null, null];

    if (matchedRecipe) {
        const resId = matchedRecipe.result;
        addItem(resId, 1);
        showModal("연성 성공!", `[${FIRE_NAMES[currentFire]}] 상태에서\n[${ITEMS[resId].name}] 연성에 성공했습니다!`);
        checkEndings(resId);
    } else {
        const trashName = TRASH_NAMES[Math.floor(Math.random() * TRASH_NAMES.length)];
        state.trash[trashName] = (state.trash[trashName] || 0) + 1;
        showModal("연성 실패...", `불 조절이나 재료가 맞지 않아\n[${trashName}]이(가) 탄생했습니다.\n(조합 불가, 상점에서 처분 가능)`);
    }

    updateUI();
    saveGame();
}

function spawnCustomer() {
    const pool = state.unlockedDex;
    const reqId = pool[Math.floor(Math.random() * pool.length)];
    const item = ITEMS[reqId];
    const reward = Math.floor(item.price * (1.2 + Math.random() * 0.5));
    currentCustomer = { reqId, reward };
}

function serveCustomer() {
    if (!currentCustomer) return;
    const reqId = currentCustomer.reqId;

    if ((state.inventory[reqId] || 0) > 0) {
        state.inventory[reqId] -= 1;
        state.dia += currentCustomer.reward;
        showModal("거래 완료", `[${ITEMS[reqId].name}]을(를) 건네고\n${currentCustomer.reward} 다이아를 받았습니다!`);
        spawnCustomer();
        checkEndings(null);
        updateUI();
        saveGame();
    }
}

function checkEndings(craftedId) {
    if (craftedId === "philosopher_stone" && !state.endingsSeen.includes("ending1")) {
        state.endingsSeen.push("ending1");
        showModal(
            "엔딩 1: 전설의 대연금술사",
            "마침내 금단의 비보 '현자의 돌'을 연성해냈습니다!\n당신의 이름은 포켓 에테르 공방의 전설로 영원히 기억될 것입니다."
        );
    }
    if (craftedId === "dark_stone" && !state.endingsSeen.includes("ending3")) {
        state.endingsSeen.push("ending3");
        showModal(
            "비밀 엔딩: 어둠의 세계 정복자",
            "금기시된 '어둠의 돌'이 공방을 집어삼켰습니다!\n심연의 힘을 손에 넣은 당신은 어둠의 세계의 지배자가 되었습니다."
        );
    }
    if (state.dia >= 100000000 && !state.endingsSeen.includes("ending2")) {
        state.endingsSeen.push("ending2");
        showModal(
            "엔딩 2: 전설의 억만장자",
            "빚더미였던 공방을 일으켜 1억 다이아를 모았습니다!\n이제 돈으로 못 살 것은 세상에 아무것도 없습니다."
        );
    }
}

function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
            btn.classList.add("active");
            document.getElementById(btn.dataset.target).classList.add("active");
            updateUI();
        };
    });

    document.querySelectorAll(".pot-card").forEach(card => {
        card.onclick = () => gatherElement(card.dataset.element);
    });

    document.getElementById("btn-stoke").onclick = () => {
        const bonus = 15 + (state.upgrades.fire_spirit * 3);
        fireHeat = Math.min(100, fireHeat + bonus);
        updateFireUI(getFireLevel());
    };
    document.getElementById("btn-cool").onclick = () => {
        fireHeat = Math.max(0, fireHeat - 20);
        updateFireUI(getFireLevel());
    };

    document.querySelectorAll("#selected-slots .slot").forEach((slot, idx) => {
        slot.onclick = () => {
            const itemId = selectedSlots[idx];
            if (itemId) {
                addItem(itemId, 1);
                selectedSlots[idx] = null;
                updateUI();
            }
        };
    });

    document.getElementById("btn-clear-slots").onclick = () => {
        selectedSlots.forEach((id, idx) => {
            if (id) {
                addItem(id, 1);
                selectedSlots[idx] = null;
            }
        });
        updateUI();
    };
    document.getElementById("btn-brew").onclick = brewAlchemy;
    document.getElementById("btn-serve").onclick = serveCustomer;

    document.getElementById("btn-modal-close").onclick = () => {
        document.getElementById("modal-overlay").classList.add("hidden");
    };
    document.getElementById("btn-reset").onclick = resetGame;
}

window.onload = () => {
    loadGame();
    document.getElementById("dex-total").textContent = Object.keys(ITEMS).length;
    spawnCustomer();
    bindEvents();
    updateUI();

    setInterval(fireLoop, 100);
    setInterval(autoGatherLoop, 1000);
};

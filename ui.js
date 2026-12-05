function showModal(title, desc) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-desc").textContent = desc;
    document.getElementById("modal-overlay").classList.remove("hidden");
}

function updateFireUI(fireLevel) {
    document.getElementById("fire-level-text").textContent = FIRE_NAMES[fireLevel];
    const fill = document.getElementById("fire-bar-fill");
    fill.style.width = `${fireHeat}%`;

    const colors = ["#555", "#ffbe0b", "#fb5607", "#ff006e"];
    fill.style.backgroundColor = colors[fireLevel];

    const cauldron = document.getElementById("big-cauldron");
    cauldron.className = `fire-${fireLevel}`;
}

function updateUI() {
    document.getElementById("dia-count").textContent = state.dia.toLocaleString();
    document.getElementById("dex-count").textContent = state.unlockedDex.length;

    // 1. 채집 탭
    ["water", "fire", "earth", "air"].forEach(el => {
        document.getElementById(`cnt-${el}`).textContent = state.inventory[el] || 0;
        document.getElementById(`golem-${el}`).textContent = `골렘 Lv.${state.upgrades[`golem_${el}`]}`;
    });

    // 2. 조합 탭
    document.getElementById("spirit-status").textContent = `불의 정령: Lv.${state.upgrades.fire_spirit}`;
    const slotEls = document.querySelectorAll("#selected-slots .slot");
    slotEls.forEach((el, idx) => {
        const itemId = selectedSlots[idx];
        if (itemId) {
            el.textContent = ITEMS[itemId].name;
            el.classList.add("filled");
        } else {
            el.textContent = "빈 슬롯";
            el.classList.remove("filled");
        }
    });

    const craftInv = document.getElementById("craft-inventory");
    craftInv.innerHTML = "";
    Object.keys(state.inventory).forEach(id => {
        const count = state.inventory[id];
        if (count > 0 && ITEMS[id]) {
            const div = document.createElement("div");
            div.className = "inv-item";
            div.innerHTML = `<strong>${ITEMS[id].name}</strong><span>${count}개</span>`;
            div.onclick = () => {
                const emptyIdx = selectedSlots.indexOf(null);
                if (emptyIdx !== -1) {
                    state.inventory[id] -= 1;
                    selectedSlots[emptyIdx] = id;
                    updateUI();
                }
            };
            craftInv.appendChild(div);
        }
    });

    // 3. 손님 탭
    if (currentCustomer) {
        const reqItem = ITEMS[currentCustomer.reqId];
        const hasCount = state.inventory[currentCustomer.reqId] || 0;
        document.getElementById("customer-dialog").textContent = `"연금술사님, [${reqItem.name}] 하나만 구할 수 있을까요?"`;
        document.getElementById("customer-req").textContent = `요구: ${reqItem.name} (보유: ${hasCount}개)`;
        document.getElementById("customer-reward").textContent = `보상: ${currentCustomer.reward} 다이아`;
        document.getElementById("btn-serve").disabled = hasCount <= 0;
    }

    const shopInv = document.getElementById("shop-inventory");
    shopInv.innerHTML = "";
    Object.keys(state.trash).forEach(trashName => {
        const count = state.trash[trashName];
        if (count > 0) {
            const div = document.createElement("div");
            div.className = "inv-item trash";
            div.innerHTML = `<strong>${trashName}</strong><span>${count}개 (1다이아 처분)</span>`;
            div.onclick = () => {
                state.trash[trashName] -= 1;
                state.dia += 1;
                updateUI();
                saveGame();
            };
            shopInv.appendChild(div);
        }
    });

    // 4. 자동화 업그레이드 탭
    const upgList = document.getElementById("upgrade-list");
    upgList.innerHTML = "";
    UPGRADES.forEach(upg => {
        const lv = state.upgrades[upg.id];
        const cost = Math.floor(upg.baseCost * Math.pow(upg.costMult, lv));
        const card = document.createElement("div");
        card.className = "upg-card";
        card.innerHTML = `
            <div class="upg-info">
                <div class="upg-title">${upg.name} (Lv.${lv})</div>
                <div class="upg-desc">${upg.desc}</div>
            </div>
            <button class="pixel-btn small" ${state.dia < cost ? "disabled" : ""}>
                ${cost.toLocaleString()} 다이아
            </button>
        `;
        card.querySelector("button").onclick = () => {
            if (state.dia >= cost) {
                state.dia -= cost;
                state.upgrades[upg.id] += 1;
                updateUI();
                saveGame();
            }
        };
        upgList.appendChild(card);
    });

    // 5. 도감 탭
    const dexList = document.getElementById("dex-list");
    dexList.innerHTML = "";
    Object.values(ITEMS).forEach(item => {
        const isUnlocked = state.unlockedDex.includes(item.id);
        const card = document.createElement("div");
        card.className = `dex-card ${isUnlocked ? "unlocked" : ""}`;
        if (isUnlocked) {
            card.innerHTML = `<strong>${item.name}</strong><br><span style="color:#aaa">${item.desc}</span>`;
        } else {
            card.innerHTML = `<strong>???</strong><br><span style="color:#666">아직 발견되지 않은 물질</span>`;
        }
        dexList.appendChild(card);
    });
}

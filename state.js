const SAVE_KEY = "pocket_ether_workshop_save";

let state = {
    dia: 0,
    inventory: { water: 2, fire: 2, earth: 2, air: 2 },
    trash: {},
    unlockedDex: ["water", "fire", "earth", "air"],
    upgrades: {
        golem_water: 0,
        golem_fire: 0,
        golem_earth: 0,
        golem_air: 0,
        fire_spirit: 0
    },
    endingsSeen: []
};

let fireHeat = 0; // 0 ~ 100
let selectedSlots = [null, null, null];
let currentCustomer = null;

function loadGame() {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
        try {
            state = Object.assign(state, JSON.parse(saved));
        } catch (e) {
            console.error("세이브 데이터 손상");
        }
    }
}

function saveGame() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function resetGame() {
    if (confirm("정말 모든 공방 진행 데이터를 초기화할까요?")) {
        localStorage.removeItem(SAVE_KEY);
        location.reload();
    }
}

function addItem(id, amount = 1) {
    state.inventory[id] = (state.inventory[id] || 0) + amount;
    if (!state.unlockedDex.includes(id)) {
        state.unlockedDex.push(id);
    }
}

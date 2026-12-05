const SAVE_KEY = "pocket_ether_workshop_save_v2";

const DEFAULT_STATE = {
    dia: 0,
    debt: 100,
    inventory: { water: 0, fire: 0, earth: 0, air: 0 },
    trash: {},
    unlocked: ["water", "fire", "earth", "air"],
    fireGauge: 0,
    slots: [],
    currentCustomer: null,
    upgrades: {
        golem: 0,
        spirit: 0,
        sylph: 0,
        charm: 0,
        scale: 0,
        hourglass: 0,
        crystal: 0
    },
    endingsSeen: []
};

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));

function saveGame() {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {
        console.error("저장 실패", e);
    }
}

function loadGame() {
    try {
        const saved = localStorage.getItem(SAVE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            state = Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
            state.upgrades = Object.assign({}, DEFAULT_STATE.upgrades, parsed.upgrades || {});
        }
    } catch (e) {
        console.error("불러오기 실패", e);
    }
}

function resetGame() {
    if (confirm("정말 모든 진행 상황을 초기화하고 처음부터 시작할까요?")) {
        localStorage.removeItem(SAVE_KEY);
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        spawnCustomer();
        updateAllUI();
    }
}

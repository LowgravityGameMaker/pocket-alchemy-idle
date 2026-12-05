const ITEMS = {
    water: { name: "물", canCraft: true, desc: "기본 원소. 맑고 순수한 액체" },
    fire: { name: "불", canCraft: true, desc: "기본 원소. 뜨거운 열기의 결정" },
    earth: { name: "흙", canCraft: true, desc: "기본 원소. 비옥한 대지의 흙" },
    air: { name: "공기", canCraft: true, desc: "기본 원소. 가벼운 바람의 기운" },

    steam: { name: "증기", canCraft: true, desc: "[화력 무관] 물 + 불" },
    mud: { name: "진흙", canCraft: true, desc: "[화력 무관] 물 + 흙" },
    rain: { name: "비구름", canCraft: true, desc: "[화력 무관] 물 + 공기" },
    lava: { name: "용암", canCraft: true, desc: "[화력 무관] 불 + 흙" },
    smoke: { name: "연기", canCraft: true, desc: "[화력 무관] 불 + 공기" },
    dust: { name: "먼지", canCraft: true, desc: "[화력 무관] 흙 + 공기" },

    pond: { name: "맑은 연못", canCraft: true, desc: "[화력 무관] 물 + 물" },
    inferno: { name: "업화", canCraft: true, desc: "[화력 무관] 불 + 불" },
    boulder: { name: "거석", canCraft: true, desc: "[화력 무관] 흙 + 흙" },
    gale: { name: "돌풍", canCraft: true, desc: "[화력 무관] 공기 + 공기" },

    brick: { name: "구운 벽돌", canCraft: true, desc: "[약불/중불] 진흙 + 불" },
    obsidian: { name: "흑요석", canCraft: true, desc: "[화력 무관] 용암 + 물" },
    glass: { name: "투명 유리", canCraft: true, desc: "[중불/강불] 먼지 + 불" },
    plant: { name: "약초 새싹", canCraft: true, desc: "[약불/중불] 진흙 + 비구름" },
    metal: { name: "제련된 철", canCraft: true, desc: "[중불/강불] 거석 + 불" },
    potion: { name: "하급 회복약", canCraft: true, desc: "[약불] 약초 새싹 + 물" },

    life: { name: "생명의 씨앗", canCraft: true, desc: "[약불/중불] 약초 새싹 + 비구름 + 공기" },
    gold: { name: "순금 주괴", canCraft: true, desc: "[강불] 제련된 철 + 용암 + 업화" },
    philosopher: { name: "현자의 돌", canCraft: false, desc: "[강불] 생명의 씨앗 + 순금 주괴 + 증기" },
    darkstone: { name: "어둠의 돌", canCraft: false, desc: "[없음(꺼짐)] 흑요석 + 연기 + 거석" }
};

// fire: 배열에 포함된 화력이면 성공 (빈 배열 [] 이면 화력 무관 전부 성공)
const RECIPES = [
    { req: ["fire", "water"], fire: [], result: "steam" },
    { req: ["earth", "water"], fire: [], result: "mud" },
    { req: ["air", "water"], fire: [], result: "rain" },
    { req: ["earth", "fire"], fire: [], result: "lava" },
    { req: ["air", "fire"], fire: [], result: "smoke" },
    { req: ["air", "earth"], fire: [], result: "dust" },

    { req: ["water", "water"], fire: [], result: "pond" },
    { req: ["fire", "fire"], fire: [], result: "inferno" },
    { req: ["earth", "earth"], fire: [], result: "boulder" },
    { req: ["air", "air"], fire: [], result: "gale" },

    { req: ["fire", "mud"], fire:, result: "brick" },
    { req: ["lava", "water"], fire: [], result: "obsidian" },
    { req: ["dust", "fire"], fire:, result: "glass" },
    { req: ["mud", "rain"], fire:, result: "plant" },
    { req: ["boulder", "fire"], fire:, result: "metal" },
    { req: ["plant", "water"], fire:, result: "potion" },

    { req: ["air", "plant", "rain"], fire:, result: "life" },
    { req: ["inferno", "lava", "metal"], fire:, result: "gold" },
    { req: ["gold", "life", "steam"], fire:, result: "philosopher" },
    { req: ["boulder", "obsidian", "smoke"], fire:, result: "darkstone" }
];

// 개연성 있는 연금술 실패 부산물 단어 조합
const TRASH_ADJ = [
    "과열되어 탄", "식어서 굳어버린", "기화하다 남은", "불순물이 섞인",
    "악취가 나는", "결정화에 실패한", "탁하게 변색된", "갈라져 부서진"
];

const TRASH_NOUN = [
    "유황 앙금", "그을음 덩어리", "슬래그 찌꺼기", "탁한 침전물",
    "석회 가루", "산화철 부스러기", "타버린 잔해", "점토 덩어리"
];

// 손님 의뢰 데이터
const CUSTOMERS = [
    { name: "견습 마법사", req: "steam", reward: 25 },
    { name: "도자기 장인", req: "mud", reward: 25 },
    { name: "사막 여행자", req: "rain", reward: 30 },
    { name: "유리 세공사", req: "glass", reward: 65 },
    { name: "건축가", req: "brick", reward: 70 },
    { name: "대장장이", req: "metal", reward: 85 },
    { name: "부상당한 모험가", req: "potion", reward: 110 },
    { name: "암흑 기사", req: "obsidian", reward: 130 },
    { name: "왕실 식물학자", req: "life", reward: 350 },
    { name: "탐욕스러운 귀족", req: "gold", reward: 650 }
];

const ITEMS = {
    water: { name: "물", canCraft: true, desc: "기본 원소. 모든 생명의 근원" },
    fire: { name: "불", canCraft: true, desc: "기본 원소. 뜨겁게 타오르는 불꽃" },
    earth: { name: "흙", canCraft: true, desc: "기본 원소. 단단한 대지의 조각" },
    air: { name: "공기", canCraft: true, desc: "기본 원소. 보이지 않는 바람" },
    steam: { name: "증기", canCraft: true, desc: "[약불] 물 + 불" },
    mud: { name: "진흙", canCraft: true, desc: "[없음] 물 + 흙" },
    lava: { name: "용암", canCraft: true, desc: "[강불] 불 + 흙" },
    dust: { name: "먼지", canCraft: true, desc: "[약불] 흙 + 공기" },
    brick: { name: "벽돌", canCraft: true, desc: "[중불] 진흙 + 불" },
    obsidian: { name: "흑요석", canCraft: true, desc: "[없음] 용암 + 물" },
    life: { name: "생명의 씨앗", canCraft: true, desc: "[중불] 진흙 + 증기 + 공기" },
    gold: { name: "순금", canCraft: true, desc: "[강불] 용암 + 먼지 + 불" },
    philosopher: { name: "현자의 돌", canCraft: false, desc: "[강불] 생명의 씨앗 + 순금 + 증기" },
    darkstone: { name: "어둠의 돌", canCraft: false, desc: "[없음] 흑요석 + 용암 + 먼지" }
};

// 화력 단계: 0 = 없음(꺼짐), 1 = 약불, 2 = 중불, 3 = 강불
const RECIPES = [
    { req: ["fire", "water"], fire: 1, result: "steam" },
    { req: ["earth", "water"], fire: 0, result: "mud" },
    { req: ["earth", "fire"], fire: 3, result: "lava" },
    { req: ["air", "earth"], fire: 1, result: "dust" },
    { req: ["fire", "mud"], fire: 2, result: "brick" },
    { req: ["lava", "water"], fire: 0, result: "obsidian" },
    { req: ["air", "mud", "steam"], fire: 2, result: "life" },
    { req: ["dust", "fire", "lava"], fire: 3, result: "gold" },
    { req: ["gold", "life", "steam"], fire: 3, result: "philosopher" },
    { req: ["dust", "lava", "obsidian"], fire: 0, result: "darkstone" }
];

// 엉뚱한 실패작 생성용 단어 조합
const TRASH_ADJ = [
    "찌릿찌릿한", "끈적끈적한", "냄새나는", "딱딱한",
    "흐물흐물한", "불타는", "얼어붙은", "수상한", "미끌미끌한"
];

const TRASH_NOUN = [
    "돌 생선", "고무 장화", "진흙 쿠키", "연기 덩어리",
    "쇳조각", "버섯 수프", "모래 시계", "돌멩이", "탄 빵"
];

// 손님 의뢰 데이터
const CUSTOMERS = [
    { name: "견습 마법사", req: "steam", reward: 30 },
    { name: "도자기 장인", req: "mud", reward: 25 },
    { name: "건축가", req: "brick", reward: 85 },
    { name: "대장장이", req: "lava", reward: 70 },
    { name: "암흑 기사", req: "obsidian", reward: 140 },
    { name: "왕실 식물학자", req: "life", reward: 350 },
    { name: "탐욕스러운 귀족", req: "gold", reward: 600 }
];

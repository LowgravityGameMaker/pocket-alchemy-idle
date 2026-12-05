const ITEMS = {
    // 기본 4원소
    water: { id: "water", name: "물", tier: 0, price: 2, desc: "모든 생명의 근원이 되는 맑은 액체." },
    fire: { id: "fire", name: "불", tier: 0, price: 2, desc: "뜨겁게 타오르는 순수한 열기." },
    earth: { id: "earth", name: "흙", tier: 0, price: 2, desc: "단단하고 비옥한 대지의 조각." },
    air: { id: "air", name: "공기", tier: 0, price: 2, desc: "자유롭게 흐르는 투명한 바람." },

    // 1차 조합 물질
    steam: { id: "steam", name: "수증기", tier: 1, price: 15, desc: "물과 불이 만나 피어오른 하얀 연기." },
    mud: { id: "mud", name: "진흙", tier: 1, price: 15, desc: "물과 흙이 섞여 질척해진 덩어리." },
    lava: { id: "lava", name: "용암", tier: 1, price: 25, desc: "강불로 흙을 녹여 만든 뜨거운 액체." },
    dust: { id: "dust", name: "먼지", tier: 1, price: 12, desc: "공기와 흙이 섞여 날리는 가루." },
    cloud: { id: "cloud", name: "구름", tier: 1, price: 30, desc: "수증기가 하늘의 공기와 만난 형태." },

    // 2차 조합 물질
    stone: { id: "stone", name: "단단한 돌", tier: 2, price: 60, desc: "용암이 식으면서 굳어진 견고한 암석." },
    rain: { id: "rain", name: "비의 결정", tier: 2, price: 75, desc: "구름이 무거워져 내리는 축복의 물방울." },
    plant: { id: "plant", name: "생명의 싹", tier: 2, price: 120, desc: "진흙과 비의 결정이 만나 싹튼 생명." },
    metal: { id: "metal", name: "순수 금속", tier: 2, price: 200, desc: "돌을 강불로 제련하여 얻은 빛나는 광물." },
    void_essence: { id: "void_essence", name: "공허의 정수", tier: 2, price: 350, desc: "불 없이 먼지와 공기를 가두어 만든 미지의 물질." },

    // 3차 고급 물질
    gold: { id: "gold", name: "황금괴", tier: 3, price: 1500, desc: "금속과 불의 정수가 결합한 찬란한 황금." },
    life_core: { id: "life_core", name: "생명의 핵", tier: 3, price: 2500, desc: "생명의 싹과 물, 공기가 조화를 이룬 결정체." },
    
    // 엔딩 물질
    philosopher_stone: { 
        id: "philosopher_stone", 
        name: "현자의 돌", 
        tier: 4, 
        price: 50000, 
        desc: "황금괴, 생명의 핵, 불을 강불로 연성한 연금술의 정점." 
    },
    dark_stone: { 
        id: "dark_stone", 
        name: "어둠의 돌", 
        tier: 4, 
        price: 66666, 
        desc: "공허의 정수, 용암, 먼지를 불 없이 연성한 금단의 결정." 
    }
};

const TRASH_NAMES = [
    "찌릿찌릿한 돌 생선",
    "축축하게 젖은 장작개비",
    "비명 지르는 진흙 경단",
    "연기만 나는 빈 깡통",
    "미지근한 맹물 젤리",
    "콧물 같은 투명 액체",
    "딱딱하게 굳은 탄 빵",
    "정체불명의 보라색 거품",
    "냄새나는 양말 모양 흙덩이",
    "반짝이는 쓸모없는 조약돌"
];

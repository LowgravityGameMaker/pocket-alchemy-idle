const FIRE_NAMES = ["꺼짐 (없음)", "약불", "중불", "강불"];

const RECIPES = [
    { ingredients: ["fire", "water"], fire: 1, result: "steam" },
    { ingredients: ["earth", "water"], fire: 0, result: "mud" },
    { ingredients: ["earth", "fire"], fire: 3, result: "lava" },
    { ingredients: ["air", "earth"], fire: 0, result: "dust" },
    { ingredients: ["air", "steam"], fire: 1, result: "cloud" },
    { ingredients: ["lava", "water"], fire: 0, result: "stone" },
    { ingredients: ["air", "cloud"], fire: 1, result: "rain" },
    { ingredients: ["mud", "rain"], fire: 1, result: "plant" },
    { ingredients: ["fire", "stone"], fire: 3, result: "metal" },
    { ingredients: ["air", "dust"], fire: 0, result: "void_essence" },
    { ingredients: ["fire", "metal"], fire: 2, result: "gold" },
    { ingredients: ["air", "plant", "water"], fire: 1, result: "life_core" },
    { ingredients: ["fire", "gold", "life_core"], fire: 3, result: "philosopher_stone" },
    { ingredients: ["dust", "lava", "void_essence"], fire: 0, result: "dark_stone" }
];

const UPGRADES = [
    { id: "golem_water", name: "물방울 꼬마 골렘", desc: "1초마다 자동으로 물의 솥을 두드립니다.", baseCost: 30, costMult: 1.5 },
    { id: "golem_fire", name: "불꽃 꼬마 골렘", desc: "1초마다 자동으로 불의 솥을 두드립니다.", baseCost: 30, costMult: 1.5 },
    { id: "golem_earth", name: "돌멩이 꼬마 골렘", desc: "1초마다 자동으로 흙의 솥을 두드립니다.", baseCost: 30, costMult: 1.5 },
    { id: "golem_air", name: "바람 꼬마 골렘", desc: "1초마다 자동으로 공기의 솥을 두드립니다.", baseCost: 30, costMult: 1.5 },
    { id: "fire_spirit", name: "화덕의 불의 정령", desc: "불이 꺼지는 속도를 늦추고 부채질 효율을 높입니다.", baseCost: 100, costMult: 2.2 }
];

/**
 * 舊版 Plakoro 寶可夢資料（36 隻，已依新版 Plakoro 規則調整進化 HP、免費進化卡、6 方向效果與多次擲骰格式）
 * 僅供「跨世代對戰！」NPC 陣容與伊布分支進化使用。
 */
export const LEGACY_FIGHTERS = [
  {
    "id": "legacy-015",
    "dex": 15,
    "code": "LGC015-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "大針蜂",
      "en": "Beedrill",
      "ja": "スピアー"
    },
    "image": "/images/legacy/dice/015.webp",
    "artwork": "/images/legacy/artwork/015.webp",
    "type": "grass",
    "weakness": "fire",
    "hp": 120,
    "accent": "#4b9e5c",
    "oldSeries": "基本系列 (1998.05) + 擴充包6",
    "moves": [
      {
        "code": "LGC015-W01",
        "name": "翅膀拍打",
        "type": "flying",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC015-W02",
        "name": "飛彈針",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC015-W03",
        "name": "聚氣",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合額外多擲 1 顆能量骰 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合額外多擲 1 顆能量骰"
      },
      {
        "code": "LGC015-W04",
        "name": "猛刺",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC015-W05",
        "name": "8字之舞",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合每次造成傷害時追加 +10 / 追加傷害改為 +20",
        "orientations": {
          "stand": "追加傷害改為 +20",
          "upside": "僅基礎傷害",
          "faceup": "追加傷害改為 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合每次造成傷害時追加 +10"
      },
      {
        "code": "LGC015-W06",
        "name": "劇毒之針",
        "type": "dark",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次對手擲出闘能量數×10 追加傷害 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次對手擲出闘能量數×10 追加傷害"
      },
      {
        "code": "LGC015-W07",
        "name": "毒針刺擊",
        "type": "dark",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC015-W08",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC015-W09",
        "name": "盤旋飛舞",
        "type": "flying",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 額外造成 10 傷害",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC015-W10",
        "name": "高速移動",
        "type": "psychic",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 傷害 +10 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +10",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC015-W11",
        "name": "雙針",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC015-W12",
        "name": "噴射毒針",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC015-W13",
        "name": "死亡毒針",
        "type": "dark",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出草能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害（新版可改為 +30）",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害（新版可改為 +30）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出草能量數×10 傷害"
      },
      {
        "code": "LGC015-W14",
        "name": "憤怒之舞",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，站立數×10 加成下次每次攻擊（新版可改為 +20） / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 8 顆迷你骰，站立數×10 加成下次每次攻擊（新版可改為 +20）"
      },
      {
        "code": "LGC015-W15",
        "name": "麻痺毒針",
        "type": "dark",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，依站立數減少對手能量骰（新版可改為 -2） / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 8 顆迷你骰，依站立數減少對手能量骰（新版可改為 -2）"
      },
      {
        "code": "LGC015-W16",
        "name": "機關槍毒針",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×20 傷害（新版可改為基礎 60） / 傷害 +30 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×20 傷害（新版可改為基礎 60）"
      }
    ]
  },
  {
    "id": "legacy-035",
    "dex": 35,
    "code": "LGC035-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "皮皮",
      "en": "Clefairy",
      "ja": "ピッピ"
    },
    "image": "/images/legacy/dice/035.webp",
    "artwork": "/images/legacy/artwork/035.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "初期基本系列 (1997.07) + 擴充包1 + つよいぞピッピ",
    "moves": [
      {
        "code": "LGC035-W01",
        "name": "啄擊",
        "type": "flying",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰非仰躺即成功 / 傷害 +10（強者版）",
        "orientations": {
          "stand": "傷害 +10（強者版）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰非仰躺即成功"
      },
      {
        "code": "LGC035-W02",
        "name": "唱歌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰站立/倒立/仰躺/橫躺成功 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰站立/倒立/仰躺/橫躺成功"
      },
      {
        "code": "LGC035-W03",
        "name": "女高音",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰站立/倒立/趴臥成功 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰站立/倒立/趴臥成功"
      },
      {
        "code": "LGC035-W04",
        "name": "揮指",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "借用對手的能量骰與任一張招式卡發動攻擊 / 發動時能量骰 +1（強者版） / 發動時能量骰 -1",
        "orientations": {
          "stand": "發動時能量骰 +1（強者版）",
          "upside": "發動時能量骰 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "借用對手的能量骰與任一張招式卡發動攻擊"
      },
      {
        "code": "LGC035-W05",
        "name": "破壞光線",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "fighting"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期強力混合能量招式 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期強力混合能量招式"
      },
      {
        "code": "LGC035-W06",
        "name": "影子分身",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合可連續選擇 2 張招式卡使用 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合可連續選擇 2 張招式卡使用"
      },
      {
        "code": "LGC035-W07",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害（強者版）",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害（強者版）",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC035-W08",
        "name": "連環巴掌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC035-W09",
        "name": "搖籃曲",
        "type": "psychic",
        "cost": [
          "normal",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡（下回合無法使用） / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡（下回合無法使用）"
      },
      {
        "code": "LGC035-W10",
        "name": "捨身衝撞",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "fighting"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 20 傷害 / 自己傷害減為 0",
        "orientations": {
          "stand": "自己傷害減為 0",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 20 傷害"
      },
      {
        "code": "LGC035-W11",
        "name": "泰山壓頂",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "fighting"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期高火力招式 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期高火力招式"
      },
      {
        "code": "LGC035-W12",
        "name": "百萬噸重踢",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "fighting",
          "fighting"
        ],
        "damage": 70,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期極限火力招式 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期極限火力招式"
      },
      {
        "code": "LGC035-W13",
        "name": "呼喚夥伴",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出無能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出無能量數×10 傷害"
      },
      {
        "code": "LGC035-W14",
        "name": "親近",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC035-W15",
        "name": "賞月",
        "type": "psychic",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數增加下次無能量 / 再多擲 6 顆迷你骰",
        "orientations": {
          "stand": "再多擲 6 顆迷你骰",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數增加下次無能量"
      },
      {
        "code": "LGC035-W16",
        "name": "起舞",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 額外造成 20 傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC035-W17",
        "name": "變小",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次對手若骰出倒立/仰躺/趴臥則招式失敗 / 額外造成 20 傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次對手若骰出倒立/仰躺/趴臥則招式失敗"
      },
      {
        "code": "LGC035-W18",
        "name": "朋友之環",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×10 傷害 / 再多擲 12 顆迷你骰 / 自己受到同等傷害",
        "orientations": {
          "stand": "再多擲 12 顆迷你骰",
          "upside": "自己受到同等傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×10 傷害"
      },
      {
        "code": "LGC035-W19",
        "name": "大鬧一番",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "僅限自身 HP 40 以下使用：擲 12 顆迷你骰，站立數×20 傷害 / 再多擲 6 顆迷你骰 / 自己受到 30 傷害",
        "orientations": {
          "stand": "再多擲 6 顆迷你骰",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "僅限自身 HP 40 以下使用：擲 12 顆迷你骰，站立數×20 傷害"
      },
      {
        "code": "LGC035-W20",
        "name": "抱緊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC035-W21",
        "name": "巴掌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC035-W22",
        "name": "跳躍",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC035-W23",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC035-W24",
        "name": "月光",
        "type": "psychic",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 30 HP / 額外回復 20 HP / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外回復 20 HP",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 30 HP"
      },
      {
        "code": "LGC035-W25",
        "name": "不可思議之力",
        "type": "psychic",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合可使用 2 張招式卡 / 你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合可使用 2 張招式卡"
      },
      {
        "code": "LGC035-W26",
        "name": "抓",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC035-W27",
        "name": "活蹦亂跳",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1；若前回合「月光」成功則再封印對手 1 招 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1；若前回合「月光」成功則再封印對手 1 招"
      },
      {
        "code": "LGC035-W28",
        "name": "俯衝攻擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-040",
    "dex": 40,
    "code": "LGC040-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "胖可丁",
      "en": "Wigglytuff",
      "ja": "プクリン"
    },
    "image": "/images/legacy/dice/040.webp",
    "artwork": "/images/legacy/artwork/040.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "基本系列 (1998.02) + 擴充包6",
    "moves": [
      {
        "code": "LGC040-W01",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC040-W02",
        "name": "臀部撞擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC040-W03",
        "name": "唱歌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 對手封印我方 1 張招式卡",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "對手封印我方 1 張招式卡",
          "faceup": "僅基礎傷害",
          "facedown": "對手封印我方 1 張招式卡",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC040-W04",
        "name": "走音歌聲",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC040-W05",
        "name": "睡覺",
        "type": "psychic",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 30 HP / 回復量降為 10 HP",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "回復量降為 10 HP",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 30 HP"
      },
      {
        "code": "LGC040-W06",
        "name": "蓬鬆衝撞",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 10 傷害 / 自己受到的傷害變為 0 / 自己額外多受 20 傷害",
        "orientations": {
          "stand": "自己受到的傷害變為 0",
          "upside": "自己額外多受 20 傷害",
          "faceup": "自己受到的傷害變為 0",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 10 傷害"
      },
      {
        "code": "LGC040-W07",
        "name": "啄擊",
        "type": "flying",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC040-W08",
        "name": "掌擊",
        "type": "fighting",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC040-W09",
        "name": "女高音",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合由我方指定對手必須使用的招式卡 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合由我方指定對手必須使用的招式卡"
      },
      {
        "code": "LGC040-W10",
        "name": "泰山壓頂",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC040-W11",
        "name": "搖籃曲",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1，且下次我方每次攻擊傷害 +10 / 傷害額外 +20",
        "orientations": {
          "stand": "傷害額外 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害額外 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1，且下次我方每次攻擊傷害 +10"
      },
      {
        "code": "LGC040-W12",
        "name": "朋友之環",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲出的無能量總數×10 傷害 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲出的無能量總數×10 傷害"
      },
      {
        "code": "LGC040-W13",
        "name": "氣球炸彈",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出無能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出無能量數×10 傷害"
      },
      {
        "code": "LGC040-W14",
        "name": "呼喚朋友",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數增加下回合能量骰 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數增加下回合能量骰"
      },
      {
        "code": "LGC040-W15",
        "name": "獨唱會",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙方各擲 12 顆迷你骰，站立較少的一方受到 50 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙方各擲 12 顆迷你骰，站立較少的一方受到 50 傷害"
      },
      {
        "code": "LGC040-W16",
        "name": "抱緊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-052",
    "dex": 52,
    "code": "LGC052-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "喵喵",
      "en": "Meowth",
      "ja": "ニャース"
    },
    "image": "/images/legacy/dice/052.webp",
    "artwork": "/images/legacy/artwork/052.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "基本系列 (1998.04) + 擴充包7 + キャラコロカラー04",
    "moves": [
      {
        "code": "LGC052-W01",
        "name": "抓",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC052-W02",
        "name": "貓咪重拳",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC052-W03",
        "name": "詭計",
        "type": "dark",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 對手下一回合，能量骰子數量 -1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC052-W04",
        "name": "小睡片刻",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 30 HP / 額外回復 20 HP / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外回復 20 HP",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 30 HP"
      },
      {
        "code": "LGC052-W05",
        "name": "劈開",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC052-W06",
        "name": "銳利之爪",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 -1 / 免除能量骰減少 / 自己受到 20 傷害",
        "orientations": {
          "stand": "免除能量骰減少",
          "upside": "自己受到 20 傷害",
          "faceup": "免除能量骰減少",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC052-W07",
        "name": "咬住",
        "type": "dark",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC052-W08",
        "name": "詐欺",
        "type": "dark",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合可先擲 2 顆能量骰再決定招式卡 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合可先擲 2 顆能量骰再決定招式卡"
      },
      {
        "code": "LGC052-W09",
        "name": "刺耳聲",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC052-W10",
        "name": "亂抓",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "每次傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC052-W11",
        "name": "撒嬌貓叫",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2 / 額外造成 20 傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -2"
      },
      {
        "code": "LGC052-W12",
        "name": "聚寶功",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "造成 30 傷害並回復 20 HP / 回復量降為 10 HP",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "回復量降為 10 HP",
          "faceup": "僅基礎傷害",
          "facedown": "回復量降為 10 HP",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "造成 30 傷害並回復 20 HP"
      },
      {
        "code": "LGC052-W13",
        "name": "呼喚小弟",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出無能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出無能量數×10 傷害"
      },
      {
        "code": "LGC052-W14",
        "name": "陷阱洞",
        "type": "fighting",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×10 傷害且對手下一回合，能量骰子數量 -2 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×10 傷害且對手下一回合，能量骰子數量 -2"
      },
      {
        "code": "LGC052-W15",
        "name": "磨爪",
        "type": "dark",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合每次造成傷害時追加 +10 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合每次造成傷害時追加 +10"
      },
      {
        "code": "LGC052-W16",
        "name": "貓咪飛踢",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，站立數×10 傷害 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 8 顆迷你骰，站立數×10 傷害"
      }
    ]
  },
  {
    "id": "legacy-054",
    "dex": 54,
    "code": "LGC054-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "可達鴨",
      "en": "Psyduck",
      "ja": "コダック"
    },
    "image": "/images/legacy/dice/054.webp",
    "artwork": "/images/legacy/artwork/054.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 120,
    "accent": "#3b8ec4",
    "oldSeries": "基本系列 (1998.09) + 擴充包8 + キャラコロカラー06",
    "moves": [
      {
        "code": "LGC054-W01",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC054-W02",
        "name": "慌張",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 20 傷害 / 自己傷害變為 0 / 自己額外受到 10 傷害",
        "orientations": {
          "stand": "自己傷害變為 0",
          "upside": "自己額外受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 20 傷害"
      },
      {
        "code": "LGC054-W03",
        "name": "頭痛",
        "type": "psychic",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害，你下一回合，能量骰子數量 +1 / 自己傷害變為 0",
        "orientations": {
          "stand": "自己傷害變為 0",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 10 傷害，你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC054-W04",
        "name": "揉揉頭",
        "type": "normal",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP；若前回合成功「頭痛」則再回復 20 HP / 額外回復 10 HP / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外回復 10 HP",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 20 HP；若前回合成功「頭痛」則再回復 20 HP"
      },
      {
        "code": "LGC054-W05",
        "name": "念力",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC054-W06",
        "name": "奇妙波動",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲出全部水能量數×10 傷害 / 傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲出全部水能量數×10 傷害"
      },
      {
        "code": "LGC054-W07",
        "name": "抓",
        "type": "normal",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC054-W08",
        "name": "啄擊",
        "type": "flying",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC054-W09",
        "name": "靈機一動",
        "type": "psychic",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "使用對手的招式卡發動攻擊 / 發動時能量骰 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "發動時能量骰 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "使用對手的招式卡發動攻擊"
      },
      {
        "code": "LGC054-W10",
        "name": "劇烈頭痛",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 20 傷害，你下一回合，能量骰子數量 +2 / 自己傷害變為 0",
        "orientations": {
          "stand": "自己傷害變為 0",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 20 傷害，你下一回合，能量骰子數量 +2"
      },
      {
        "code": "LGC054-W11",
        "name": "回過神來",
        "type": "normal",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合成功「慌張」則追加 +20 傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合成功「慌張」則追加 +20 傷害"
      },
      {
        "code": "LGC054-W12",
        "name": "定身法",
        "type": "normal",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC054-W13",
        "name": "掙扎亂舞",
        "type": "normal",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出水能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出水能量數×10 傷害"
      },
      {
        "code": "LGC054-W14",
        "name": "裝傻",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數減少對手能量骰 / 回復 10 HP / 自己受到 10 傷害",
        "orientations": {
          "stand": "回復 10 HP",
          "upside": "自己受到 10 傷害",
          "faceup": "回復 10 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數減少對手能量骰"
      },
      {
        "code": "LGC054-W15",
        "name": "奇妙之力",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "額外擲 8 顆迷你骰，站立數×20 追加傷害 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "額外擲 8 顆迷你骰，站立數×20 追加傷害"
      },
      {
        "code": "LGC054-W16",
        "name": "突襲",
        "type": "dark",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手下回合的迷你骰招式 / 傷害 +10 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封鎖對手下回合的迷你骰招式"
      }
    ]
  },
  {
    "id": "legacy-061",
    "dex": 61,
    "code": "LGC061-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "蚊香君",
      "en": "Poliwhirl",
      "ja": "ニョロゾ"
    },
    "image": "/images/legacy/dice/061.webp",
    "artwork": "/images/legacy/artwork/061.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 120,
    "accent": "#3b8ec4",
    "oldSeries": "基本系列 (1997.10) + 擴充包3",
    "moves": [
      {
        "code": "LGC061-W01",
        "name": "掌擊",
        "type": "fighting",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W02",
        "name": "戲水",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 下次自己回合水能量結果 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "下次自己回合水能量結果 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC061-W03",
        "name": "衝撞",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W04",
        "name": "催眠術",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC061-W05",
        "name": "泰山壓頂",
        "type": "normal",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W06",
        "name": "潮旋",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 70,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2 / 自己受到 20 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W07",
        "name": "手刀",
        "type": "fighting",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W08",
        "name": "泡沫",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W09",
        "name": "連環巴掌",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC061-W10",
        "name": "水槍",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W11",
        "name": "精神操控",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合可任意擺放己方角色骰朝向 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合可任意擺放己方角色骰朝向"
      },
      {
        "code": "LGC061-W12",
        "name": "迴旋重拳",
        "type": "normal",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +30",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC061-W13",
        "name": "鐵砲水柱",
        "type": "water",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出水能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出水能量數×10 傷害"
      },
      {
        "code": "LGC061-W14",
        "name": "自我再生",
        "type": "normal",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×20 HP 回復 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，站立數×20 HP 回復"
      },
      {
        "code": "LGC061-W15",
        "name": "青色迷霧",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，依站立數減少對手能量骰 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，依站立數減少對手能量骰"
      },
      {
        "code": "LGC061-W16",
        "name": "激流",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙方各擲 12 顆迷你骰，我方站立較多時造成 50 傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙方各擲 12 顆迷你骰，我方站立較多時造成 50 傷害"
      }
    ]
  },
  {
    "id": "legacy-063",
    "dex": 63,
    "code": "LGC063-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "凱西",
      "en": "Abra",
      "ja": "ケーシィ"
    },
    "image": "/images/legacy/dice/063.webp",
    "artwork": "/images/legacy/artwork/063.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 120,
    "accent": "#9b59b6",
    "oldSeries": "初期基本系列 (1997.07) + 進化パック5",
    "moves": [
      {
        "code": "LGC063-W01",
        "name": "折彎湯匙",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰站立/倒立/橫躺/趴臥成功 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰站立/倒立/橫躺/趴臥成功"
      },
      {
        "code": "LGC063-W02",
        "name": "預知未來",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合可先選 1 顆能量骰擲出後再選招式卡 / 可先擲 2 顆能量骰",
        "orientations": {
          "stand": "可先擲 2 顆能量骰",
          "upside": "僅基礎傷害",
          "faceup": "可先擲 2 顆能量骰",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合可先選 1 顆能量骰擲出後再選招式卡"
      },
      {
        "code": "LGC063-W03",
        "name": "念力",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰站立/倒立/橫躺成功 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰站立/倒立/橫躺成功"
      },
      {
        "code": "LGC063-W04",
        "name": "詭異黑影",
        "type": "dark",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰站立/倒立/趴臥成功 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰站立/倒立/趴臥成功"
      },
      {
        "code": "LGC063-W05",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰站立/倒立/仰躺成功 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰站立/倒立/仰躺成功"
      },
      {
        "code": "LGC063-W06",
        "name": "超念力",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期高火力超能力招式（站立/橫躺成功） / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期高火力超能力招式（站立/橫躺成功）"
      },
      {
        "code": "LGC063-W07",
        "name": "瞬間移動",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "戰術版/舊版經典技：迴避攻擊或你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "戰術版/舊版經典技：迴避攻擊或你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC063-W08",
        "name": "進化！",
        "type": "psychic",
        "cost": [],
        "damage": 0,
        "effect": "evo",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "legacyEvoTarget": "勇基拉",
        "note": "免費發動！擲進化骰（4/6 成功）進化為「勇基拉」（HP +30、能量骰 +1）；若角色骰擲出站立可再進行一回合。",
        "orientations": {
          "stand": "進化失敗時可再進行一個回合！",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        }
      }
    ],
    "canEvolve": true,
    "evolutionLine": [
      {
        "id": "legacy-064",
        "code": "LGC064-C01",
        "name": "勇基拉",
        "image": "/images/legacy/dice/064.webp",
        "type": "psychic",
        "weakness": "dark",
        "maxHp": 150,
        "diceCount": 4,
        "moves": [
          {
            "code": "LGC064-W01",
            "name": "進化！",
            "type": "psychic",
            "cost": [],
            "damage": 0,
            "effect": "evo",
            "isEvolutionCard": true,
            "isEvolutionSetMove": true,
            "legacyEvoTarget": "胡地",
            "note": "免費發動！擲進化骰（4/6 成功）進化為「胡地」（HP +30、能量骰 +1）；若角色骰擲出站立可再進行一回合。",
            "orientations": {
              "stand": "進化失敗時可再進行一個回合！",
              "upside": "進化失敗（結束回合）",
              "faceup": "進化失敗（結束回合）",
              "facedown": "進化失敗（結束回合）",
              "left": "進化失敗（結束回合）",
              "right": "進化失敗（結束回合）"
            }
          },
          {
            "code": "LGC064-W02",
            "name": "折彎湯匙",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "你下一回合，能量骰子數量 +1",
            "orientations": {
              "stand": "你下一回合，能量骰子數量 +1",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "你下一回合，能量骰子數量 +1"
          },
          {
            "code": "LGC064-W03",
            "name": "突襲",
            "type": "dark",
            "cost": [
              "psychic",
              "psychic"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "傷害 +20 / 自己受到 10 傷害",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "自己受到 10 傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "LGC064-W04",
            "name": "精神衝擊",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "傷害 +20",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "LGC064-W05",
            "name": "自我再生",
            "type": "normal",
            "cost": [
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "回復 30 HP / 額外回復 20 HP / 回復量降為 10 HP",
            "orientations": {
              "stand": "額外回復 20 HP",
              "upside": "回復量降為 10 HP",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "回復 30 HP"
          },
          {
            "code": "LGC064-W06",
            "name": "催眠術",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "下回合由我方決定對手使用的招式卡 / 你下一回合，能量骰子數量 +1 / 對手下一回合，能量骰子數量 -1",
            "orientations": {
              "stand": "你下一回合，能量骰子數量 +1",
              "upside": "對手下一回合，能量骰子數量 -1",
              "faceup": "你下一回合，能量骰子數量 +1",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "下回合由我方決定對手使用的招式卡"
          },
          {
            "code": "LGC064-W07",
            "name": "精神操控",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "若前回合「催眠術」成功，則可直接使用對手招式卡 / 你下一回合，能量骰子數量 -1",
            "orientations": {
              "stand": "僅基礎傷害",
              "upside": "你下一回合，能量骰子數量 -1",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "若前回合「催眠術」成功，則可直接使用對手招式卡"
          },
          {
            "code": "LGC064-W08",
            "name": "念力攻擊",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 40,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "傷害 +10",
            "orientations": {
              "stand": "傷害 +10",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +10",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          }
        ]
      },
      {
        "id": "legacy-065",
        "code": "LGC065-C01",
        "name": "胡地",
        "image": "/images/legacy/dice/065.webp",
        "type": "psychic",
        "weakness": "dark",
        "maxHp": 180,
        "diceCount": 5,
        "moves": [
          {
            "code": "LGC065-W01",
            "name": "精神衝擊",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 20,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "傷害 +20 / 自己受到 20 傷害",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "自己受到 20 傷害",
              "faceup": "傷害 +20",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "LGC065-W02",
            "name": "精神壓迫",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "傷害 +20",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "僅基礎傷害",
              "faceup": "傷害 +20",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "LGC065-W03",
            "name": "瞬間移動",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "對手下一回合，能量骰子數量 -1，且你下一回合，能量骰子數量 +1 / 對手下一回合，能量骰子數量 -1 / 自己受到 20 傷害",
            "orientations": {
              "stand": "對手下一回合，能量骰子數量 -1",
              "upside": "自己受到 20 傷害",
              "faceup": "對手下一回合，能量骰子數量 -1",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "對手下一回合，能量骰子數量 -1，且你下一回合，能量骰子數量 +1"
          },
          {
            "code": "LGC065-W04",
            "name": "雙重折彎湯匙",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "進行 2 次判定，每次成功你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 +1",
            "orientations": {
              "stand": "你下一回合，能量骰子數量 +1",
              "upside": "僅基礎傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "進行 2 次判定，每次成功你下一回合，能量骰子數量 +1"
          },
          {
            "code": "LGC065-W05",
            "name": "精神鎖定",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "永久封印對手 1 張招式卡（本招對戰中亦僅限使用 1 次） / 額外造成 20 傷害 / 自己受到 20 傷害",
            "orientations": {
              "stand": "額外造成 20 傷害",
              "upside": "自己受到 20 傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "永久封印對手 1 張招式卡（本招對戰中亦僅限使用 1 次）"
          },
          {
            "code": "LGC065-W06",
            "name": "精神爆破",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 50,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "傷害 +20 / 自己受到 20 傷害",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "自己受到 20 傷害",
              "faceup": "傷害 +20",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            }
          },
          {
            "code": "LGC065-W07",
            "name": "超自我再生",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 0,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "回復 40 HP / 額外回復 20 HP / 你下一回合，能量骰子數量 -1",
            "orientations": {
              "stand": "額外回復 20 HP",
              "upside": "你下一回合，能量骰子數量 -1",
              "faceup": "額外回復 20 HP",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "回復 40 HP"
          },
          {
            "code": "LGC065-W08",
            "name": "幻象光線",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 40,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "再擲 4 顆能量骰，擲出超能量數×10 追加傷害 / 傷害 +20 / 基礎傷害 -40",
            "orientations": {
              "stand": "傷害 +20",
              "upside": "基礎傷害 -40",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "再擲 4 顆能量骰，擲出超能量數×10 追加傷害"
          },
          {
            "code": "LGC065-W09",
            "name": "死亡破壞炮",
            "type": "psychic",
            "cost": [
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic",
              "psychic"
            ],
            "damage": 30,
            "effect": null,
            "isEvolutionCard": false,
            "isEvolutionSetMove": false,
            "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
            "orientations": {
              "stand": "每次傷害 +10",
              "upside": "自己受到 10 傷害",
              "faceup": "僅基礎傷害",
              "facedown": "僅基礎傷害",
              "left": "僅基礎傷害",
              "right": "僅基礎傷害"
            },
            "alwaysEffect": "擲角色骰子 3 次"
          }
        ]
      }
    ]
  },
  {
    "id": "legacy-064",
    "dex": 64,
    "code": "LGC064-C01",
    "series": "legacy-evo",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "勇基拉",
      "en": "Kadabra",
      "ja": "ユンゲラー"
    },
    "image": "/images/legacy/dice/064.webp",
    "artwork": "/images/legacy/artwork/064.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 150,
    "accent": "#9b59b6",
    "oldSeries": "進化組5 勇基拉＆胡地 (1999.01)",
    "moves": [
      {
        "code": "LGC064-W01",
        "name": "進化！",
        "type": "psychic",
        "cost": [],
        "damage": 0,
        "effect": "evo",
        "isEvolutionCard": true,
        "isEvolutionSetMove": true,
        "legacyEvoTarget": "胡地",
        "note": "免費發動！擲進化骰（4/6 成功）進化為「胡地」（HP +30、能量骰 +1）；若角色骰擲出站立可再進行一回合。",
        "orientations": {
          "stand": "進化失敗時可再進行一個回合！",
          "upside": "進化失敗（結束回合）",
          "faceup": "進化失敗（結束回合）",
          "facedown": "進化失敗（結束回合）",
          "left": "進化失敗（結束回合）",
          "right": "進化失敗（結束回合）"
        }
      },
      {
        "code": "LGC064-W02",
        "name": "折彎湯匙",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC064-W03",
        "name": "突襲",
        "type": "dark",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC064-W04",
        "name": "精神衝擊",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC064-W05",
        "name": "自我再生",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 30 HP / 額外回復 20 HP / 回復量降為 10 HP",
        "orientations": {
          "stand": "額外回復 20 HP",
          "upside": "回復量降為 10 HP",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 30 HP"
      },
      {
        "code": "LGC064-W06",
        "name": "催眠術",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合由我方決定對手使用的招式卡 / 你下一回合，能量骰子數量 +1 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "對手下一回合，能量骰子數量 -1",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合由我方決定對手使用的招式卡"
      },
      {
        "code": "LGC064-W07",
        "name": "精神操控",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「催眠術」成功，則可直接使用對手招式卡 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「催眠術」成功，則可直接使用對手招式卡"
      },
      {
        "code": "LGC064-W08",
        "name": "念力攻擊",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-065",
    "dex": 65,
    "code": "LGC065-C01",
    "series": "legacy-evo",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "胡地",
      "en": "Alakazam",
      "ja": "フーディン"
    },
    "image": "/images/legacy/dice/065.webp",
    "artwork": "/images/legacy/artwork/065.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 180,
    "accent": "#9b59b6",
    "oldSeries": "進化組5 勇基拉＆胡地 (1999.01)",
    "moves": [
      {
        "code": "LGC065-W01",
        "name": "精神衝擊",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC065-W02",
        "name": "精神壓迫",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC065-W03",
        "name": "瞬間移動",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1，且你下一回合，能量骰子數量 +1 / 對手下一回合，能量骰子數量 -1 / 自己受到 20 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "自己受到 20 傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1，且你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC065-W04",
        "name": "雙重折彎湯匙",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "進行 2 次判定，每次成功你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "進行 2 次判定，每次成功你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC065-W05",
        "name": "精神鎖定",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "永久封印對手 1 張招式卡（本招對戰中亦僅限使用 1 次） / 額外造成 20 傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "永久封印對手 1 張招式卡（本招對戰中亦僅限使用 1 次）"
      },
      {
        "code": "LGC065-W06",
        "name": "精神爆破",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC065-W07",
        "name": "超自我再生",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 40 HP / 額外回復 20 HP / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外回復 20 HP",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "額外回復 20 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 40 HP"
      },
      {
        "code": "LGC065-W08",
        "name": "幻象光線",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "再擲 4 顆能量骰，擲出超能量數×10 追加傷害 / 傷害 +20 / 基礎傷害 -40",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "基礎傷害 -40",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "再擲 4 顆能量骰，擲出超能量數×10 追加傷害"
      },
      {
        "code": "LGC065-W09",
        "name": "死亡破壞炮",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      }
    ]
  },
  {
    "id": "legacy-066",
    "dex": 66,
    "code": "LGC066-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "腕力",
      "en": "Machop",
      "ja": "ワンリキー"
    },
    "image": "/images/legacy/dice/066.webp",
    "artwork": "/images/legacy/artwork/066.webp",
    "type": "fighting",
    "weakness": "psychic",
    "hp": 120,
    "accent": "#c75146",
    "oldSeries": "初期基本系列 (1997.07) + 擴充包1",
    "moves": [
      {
        "code": "LGC066-W01",
        "name": "空手劈",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期規格：角色骰多數朝向成功 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期規格：角色骰多數朝向成功"
      },
      {
        "code": "LGC066-W02",
        "name": "反擊拳",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC066-W03",
        "name": "連續拳",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "成功後可追擲 1 顆能量骰，擲出闘則傷害翻倍可持續追擲，失敗歸 0 / 基礎傷害 +10",
        "orientations": {
          "stand": "基礎傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "成功後可追擲 1 顆能量骰，擲出闘則傷害翻倍可持續追擲，失敗歸 0"
      },
      {
        "code": "LGC066-W04",
        "name": "聚氣",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合造成的傷害變為 2 倍 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合造成的傷害變為 2 倍"
      },
      {
        "code": "LGC066-W05",
        "name": "百萬噸重拳",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC066-W06",
        "name": "地球上投",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "normal",
          "fire"
        ],
        "damage": 70,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期混合能量必殺技 / 傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期混合能量必殺技"
      },
      {
        "code": "LGC066-W07",
        "name": "踢倒",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC066-W08",
        "name": "地裂",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC066-W09",
        "name": "猛撞",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC066-W10",
        "name": "連環組合拳",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC066-W11",
        "name": "捨身衝撞",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "normal"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 20 傷害 / 自己傷害減為 0",
        "orientations": {
          "stand": "自己傷害減為 0",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 20 傷害"
      },
      {
        "code": "LGC066-W12",
        "name": "地獄翻滾",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "water",
          "grass",
          "normal"
        ],
        "damage": 100,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "初期傳說級 4 色混合能量 100 傷害大招 / 自己受到 30 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "初期傳說級 4 色混合能量 100 傷害大招"
      },
      {
        "code": "LGC066-W13",
        "name": "超級連擊",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出闘能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出闘能量數×10 傷害"
      },
      {
        "code": "LGC066-W14",
        "name": "百萬噸上勾拳",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC066-W15",
        "name": "頭錘",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙方各擲 12 顆迷你骰：我方站立×20 攻擊、對手站立×10 自傷 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙方各擲 12 顆迷你骰：我方站立×20 攻擊、對手站立×10 自傷"
      },
      {
        "code": "LGC066-W16",
        "name": "憤怒一擊",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "僅限自身 HP 40 以下：擲 12 顆迷你骰，站立數×20 傷害 / 再追加 6 顆迷你骰",
        "orientations": {
          "stand": "再追加 6 顆迷你骰",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "僅限自身 HP 40 以下：擲 12 顆迷你骰，站立數×20 傷害"
      },
      {
        "code": "LGC066-W17",
        "name": "飛踢",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲出闘能量總數×10 傷害 / 自己受到 30 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲出闘能量總數×10 傷害"
      },
      {
        "code": "LGC066-W18",
        "name": "大地震",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×20 傷害 / 再追加 6 顆迷你骰 / 自己受到同等傷害",
        "orientations": {
          "stand": "再追加 6 顆迷你骰",
          "upside": "自己受到同等傷害",
          "faceup": "再追加 6 顆迷你骰",
          "facedown": "自己受到同等傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，站立數×20 傷害"
      },
      {
        "code": "LGC066-W19",
        "name": "比力氣",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙方各擲 12 顆迷你骰，站立多者以該數×20 傷害攻擊少者 / 傷害 +30",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙方各擲 12 顆迷你骰，站立多者以該數×20 傷害攻擊少者"
      },
      {
        "code": "LGC066-W20",
        "name": "毅力",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      }
    ]
  },
  {
    "id": "legacy-076",
    "dex": 76,
    "code": "LGC076-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "隆隆岩",
      "en": "Golem",
      "ja": "ゴローニャ"
    },
    "image": "/images/legacy/dice/076.webp",
    "artwork": "/images/legacy/artwork/076.webp",
    "type": "fighting",
    "weakness": "grass",
    "hp": 120,
    "accent": "#c75146",
    "oldSeries": "基本系列 (1997.12) + 擴充包4",
    "moves": [
      {
        "code": "LGC076-W01",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害（原卡特殊效果）",
        "orientations": {
          "stand": "自己受到 10 傷害（原卡特殊效果）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W02",
        "name": "落石",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 傷害 -10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "傷害 -10",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W03",
        "name": "瞪眼",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W04",
        "name": "壓扁",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +30",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W05",
        "name": "積蓄力量",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己闘能量 +1，若合計達 4 個以上則下次傷害 +20 / 再額外闘能量 +1 / 自己受到 30 傷害",
        "orientations": {
          "stand": "再額外闘能量 +1",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 30 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己闘能量 +1，若合計達 4 個以上則下次傷害 +20"
      },
      {
        "code": "LGC076-W06",
        "name": "岩石海嘯",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 80,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 30 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W07",
        "name": "投石",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W08",
        "name": "捨身衝撞",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 10 傷害 / 自己傷害變為 0 / 自己額外受到 10 傷害",
        "orientations": {
          "stand": "自己傷害變為 0",
          "upside": "自己額外受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 10 傷害"
      },
      {
        "code": "LGC076-W09",
        "name": "變硬",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -30 / 再額外減傷 -30 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "再額外減傷 -30",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "再額外減傷 -30",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -30"
      },
      {
        "code": "LGC076-W10",
        "name": "擲岩",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 傷害 +10 / 傷害 -10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "傷害 -10",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC076-W11",
        "name": "百萬噸重拳",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 傷害 -20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC076-W12",
        "name": "大爆炸",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 80,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 60 傷害 / 自己傷害減少 30 / 自己額外多受 30 傷害",
        "orientations": {
          "stand": "自己傷害減少 30",
          "upside": "自己額外多受 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 60 傷害"
      },
      {
        "code": "LGC076-W13",
        "name": "岩石颶風",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出闘能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出闘能量數×10 傷害"
      },
      {
        "code": "LGC076-W14",
        "name": "岩石充能",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數增加下次能量骰 / 改擲 12 顆迷你骰 / 自己受到 10 傷害",
        "orientations": {
          "stand": "改擲 12 顆迷你骰",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數增加下次能量骰"
      },
      {
        "code": "LGC076-W15",
        "name": "自爆",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰站立×20 攻擊，再擲 6 顆站立×20 自傷 / 自傷再加擲 6 顆迷你骰",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自傷再加擲 6 顆迷你骰",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰站立×20 攻擊，再擲 6 顆站立×20 自傷"
      },
      {
        "code": "LGC076-W16",
        "name": "碎岩",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×20 追加傷害",
        "orientations": {
          "stand": "擲 6 顆迷你骰，站立數×20 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "擲 6 顆迷你骰，站立數×20 追加傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-078",
    "dex": 78,
    "code": "LGC078-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "烈焰馬",
      "en": "Rapidash",
      "ja": "ギャロップ"
    },
    "image": "/images/legacy/dice/078.webp",
    "artwork": "/images/legacy/artwork/078.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 120,
    "accent": "#e06040",
    "oldSeries": "基本系列 (1997.12) + 擴充包4",
    "moves": [
      {
        "code": "LGC078-W01",
        "name": "火花",
        "type": "fire",
        "cost": [
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC078-W02",
        "name": "二連踢",
        "type": "fighting",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC078-W03",
        "name": "高速移動",
        "type": "psychic",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 額外造成 10 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "額外造成 10 傷害",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC078-W04",
        "name": "亂擊",
        "type": "normal",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "每次傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC078-W05",
        "name": "影子分身",
        "type": "normal",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次對手若骰出倒立/仰躺/趴臥則招式失敗 / 對手下一回合，能量骰子數量 -1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次對手若骰出倒立/仰躺/趴臥則招式失敗"
      },
      {
        "code": "LGC078-W06",
        "name": "高速星星",
        "type": "normal",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 每次傷害 -10",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "每次傷害 -10",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC078-W07",
        "name": "踩踏",
        "type": "normal",
        "cost": [
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC078-W08",
        "name": "火焰之尾",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC078-W09",
        "name": "嘶鳴",
        "type": "normal",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合造成傷害 +10 / 傷害再 +10 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害再 +10",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合造成傷害 +10"
      },
      {
        "code": "LGC078-W10",
        "name": "猛撞",
        "type": "normal",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC078-W11",
        "name": "火焰充能",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 下次自己炎能量 -1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "下次自己炎能量 -1",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "下次自己炎能量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC078-W12",
        "name": "大字爆炎",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC078-W13",
        "name": "火焰風暴",
        "type": "fire",
        "cost": [
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出炎能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出炎能量數×10 傷害"
      },
      {
        "code": "LGC078-W14",
        "name": "憤怒之焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×10 加成下次每次攻擊傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，站立數×10 加成下次每次攻擊傷害"
      },
      {
        "code": "LGC078-W15",
        "name": "烈焰突擊",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，站立數×20 傷害 / 再擲 6 顆迷你骰，站立數×10 追加傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "再擲 6 顆迷你骰，站立數×10 追加傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "再擲 6 顆迷你骰，站立數×10 追加傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 8 顆迷你骰，站立數×20 傷害"
      },
      {
        "code": "LGC078-W16",
        "name": "火焰之壁",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合受攻擊時擲 12 顆迷你骰，站立數×10 反擊對手 / 立即造成 20 傷害",
        "orientations": {
          "stand": "立即造成 20 傷害",
          "upside": "僅基礎傷害",
          "faceup": "立即造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合受攻擊時擲 12 顆迷你骰，站立數×10 反擊對手"
      }
    ]
  },
  {
    "id": "legacy-080",
    "dex": 80,
    "code": "LGC080-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "呆殼獸",
      "en": "Slowbro",
      "ja": "ヤドラン"
    },
    "image": "/images/legacy/dice/080.webp",
    "artwork": "/images/legacy/artwork/080.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 120,
    "accent": "#9b59b6",
    "oldSeries": "基本系列 (1998.03) + 擴充包6",
    "moves": [
      {
        "code": "LGC080-W01",
        "name": "念力",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W02",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W03",
        "name": "縮入殼中",
        "type": "water",
        "cost": [
          "psychic",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -40 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -40"
      },
      {
        "code": "LGC080-W04",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W05",
        "name": "發呆",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP / 額外回復 10 HP / 回復量降為 10 HP",
        "orientations": {
          "stand": "額外回復 10 HP",
          "upside": "回復量降為 10 HP",
          "faceup": "額外回復 10 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "LGC080-W06",
        "name": "海螺號角",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W07",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W08",
        "name": "貝殼夾擊",
        "type": "water",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W09",
        "name": "瞬間失憶",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 20 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC080-W10",
        "name": "水槍",
        "type": "water",
        "cost": [
          "psychic",
          "psychic",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W11",
        "name": "怪異舉動",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合可任意指定己方角色骰朝向 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合可任意指定己方角色骰朝向"
      },
      {
        "code": "LGC080-W12",
        "name": "漲潮",
        "type": "water",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "water"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC080-W13",
        "name": "釣魚",
        "type": "water",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出超能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出超能量數×10 傷害"
      },
      {
        "code": "LGC080-W14",
        "name": "大呆滯",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合追加超或水能量 +1 / 擲 6 顆迷你骰，站立數×10 HP 回復 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "擲 6 顆迷你骰，站立數×10 HP 回復",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合追加超或水能量 +1"
      },
      {
        "code": "LGC080-W15",
        "name": "破壞光線",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "額外擲 12 顆迷你骰，站立數×20 追加傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "額外擲 12 顆迷你骰，站立數×20 追加傷害"
      },
      {
        "code": "LGC080-W16",
        "name": "頭錘",
        "type": "normal",
        "cost": [
          "psychic",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×10 追加傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "擲 6 顆迷你骰，站立數×10 追加傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "擲 6 顆迷你骰，站立數×10 追加傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-083",
    "dex": 83,
    "code": "LGC083-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "大蔥鴨",
      "en": "Farfetch'd",
      "ja": "カモネギ"
    },
    "image": "/images/legacy/dice/083.webp",
    "artwork": "/images/legacy/artwork/083.webp",
    "type": "normal",
    "weakness": "electric",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "基本系列 (1998.11)（無擴充包）",
    "moves": [
      {
        "code": "LGC083-W01",
        "name": "啄擊",
        "type": "flying",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC083-W02",
        "name": "大蔥突刺",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC083-W03",
        "name": "架起大蔥",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC083-W04",
        "name": "吃大蔥",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP / 額外回復 20 HP",
        "orientations": {
          "stand": "額外回復 20 HP",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "LGC083-W05",
        "name": "亂擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC083-W06",
        "name": "鐵鍋拍打",
        "type": "steel",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合成功「擦亮鐵鍋」則追加 +10 傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合成功「擦亮鐵鍋」則追加 +10 傷害"
      },
      {
        "code": "LGC083-W07",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC083-W08",
        "name": "大蔥敲擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC083-W09",
        "name": "擦亮鐵鍋",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 額外造成 10 傷害",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "僅基礎傷害",
          "faceup": "額外造成 10 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC083-W10",
        "name": "劍舞",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙方下回合每次攻擊傷害皆 +20 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙方下回合每次攻擊傷害皆 +20"
      },
      {
        "code": "LGC083-W11",
        "name": "大蔥斬",
        "type": "flying",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC083-W12",
        "name": "捨身斬擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若招式失敗則自己受到 30 傷害 / 傷害 +20 / 傷害 -20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若招式失敗則自己受到 30 傷害"
      }
    ]
  },
  {
    "id": "legacy-093",
    "dex": 93,
    "code": "LGC093-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "鬼斯通",
      "en": "Haunter",
      "ja": "ゴースト"
    },
    "image": "/images/legacy/dice/093.webp",
    "artwork": "/images/legacy/artwork/093.webp",
    "type": "dark",
    "weakness": "psychic",
    "hp": 120,
    "accent": "#5f4e7a",
    "oldSeries": "基本系列 (1998.01) + 擴充包5（新版依耿鬼歸悪系）",
    "moves": [
      {
        "code": "LGC093-W01",
        "name": "舌舔",
        "type": "dark",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC093-W02",
        "name": "影子分身",
        "type": "normal",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 下次自己回合傷害 +10",
        "orientations": {
          "stand": "下次自己回合傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC093-W03",
        "name": "奇異之光",
        "type": "dark",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "自己受到 10 傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC093-W04",
        "name": "食夢",
        "type": "psychic",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「催眠術」成功則追加 +20 傷害 / 傷害 +10 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「催眠術」成功則追加 +20 傷害"
      },
      {
        "code": "LGC093-W05",
        "name": "詛咒",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合由我方指定對手使用的招式卡 / 額外造成 20 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合由我方指定對手使用的招式卡"
      },
      {
        "code": "LGC093-W06",
        "name": "超級吸取",
        "type": "grass",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "造成 60 傷害並回復 30 HP / 傷害 +10 / 回復量變為 0",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "回復量變為 0",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "造成 60 傷害並回復 30 HP"
      },
      {
        "code": "LGC093-W07",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC093-W08",
        "name": "精神波",
        "type": "psychic",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC093-W09",
        "name": "催眠術",
        "type": "psychic",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 額外造成 10 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC093-W10",
        "name": "黑夜魔影",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -2",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC093-W11",
        "name": "能量轉換",
        "type": "psychic",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 20 傷害，你下一回合，能量骰子數量 +2 / 自己傷害變為 0 / 自己額外受到 10 傷害",
        "orientations": {
          "stand": "自己傷害變為 0",
          "upside": "自己額外受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 20 傷害，你下一回合，能量骰子數量 +2"
      },
      {
        "code": "LGC093-W12",
        "name": "惡夢",
        "type": "dark",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲出悪(原超)能量數×10 傷害；前回合「催眠術」成功則×20 / 自己受到 30 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 30 傷害",
          "faceup": "自己受到 30 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲出悪(原超)能量數×10 傷害；前回合「催眠術」成功則×20"
      },
      {
        "code": "LGC093-W13",
        "name": "黑暗波動",
        "type": "dark",
        "cost": [
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出悪(原超)能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出悪(原超)能量數×10 傷害"
      },
      {
        "code": "LGC093-W14",
        "name": "震盪腦波",
        "type": "psychic",
        "cost": [
          "dark",
          "dark"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰站立×10 傷害；前回合「催眠術」成功再擲 6 顆 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰站立×10 傷害；前回合「催眠術」成功再擲 6 顆"
      },
      {
        "code": "LGC093-W15",
        "name": "精神衝擊波",
        "type": "psychic",
        "cost": [
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 每次傷害 +10 / 自己擲 6 顆迷你骰站立×10 自傷",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己擲 6 顆迷你骰站立×10 自傷",
          "faceup": "每次傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC093-W16",
        "name": "精神驟雨",
        "type": "psychic",
        "cost": [
          "dark",
          "dark",
          "dark",
          "dark"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "額外擲 12 顆迷你骰，站立數×10 追加傷害 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "額外擲 12 顆迷你骰，站立數×10 追加傷害"
      }
    ]
  },
  {
    "id": "legacy-108",
    "dex": 108,
    "code": "LGC108-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "大舌頭",
      "en": "Lickitung",
      "ja": "ベロリンガ"
    },
    "image": "/images/legacy/dice/108.webp",
    "artwork": "/images/legacy/artwork/108.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "基本系列 (1998.09)（無擴充包）",
    "moves": [
      {
        "code": "LGC108-W01",
        "name": "衝撞",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC108-W02",
        "name": "踩踏",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC108-W03",
        "name": "纏繞長舌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 額外造成 10 傷害",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC108-W04",
        "name": "長舌拍擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC108-W05",
        "name": "伸長舌頭",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC108-W06",
        "name": "舔舔連擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 每次傷害 -10",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "每次傷害 -10",
          "faceup": "每次傷害 +10",
          "facedown": "每次傷害 -10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC108-W07",
        "name": "掌擊",
        "type": "fighting",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC108-W08",
        "name": "長舌巴掌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "每次傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC108-W09",
        "name": "長舌勒緊",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「纏繞長舌」成功則可再試一次 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「纏繞長舌」成功則可再試一次"
      },
      {
        "code": "LGC108-W10",
        "name": "舔個不停",
        "type": "dark",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡；若前回合「伸長舌頭」成功再多封印 1 張 / 額外造成 20 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "僅基礎傷害",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡；若前回合「伸長舌頭」成功再多封印 1 張"
      },
      {
        "code": "LGC108-W11",
        "name": "麻痺長舌",
        "type": "electric",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2 / 額外造成 20 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "僅基礎傷害",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -2"
      },
      {
        "code": "LGC108-W12",
        "name": "大口吞食",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「伸長舌頭」成功則追加 +30 傷害 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「伸長舌頭」成功則追加 +30 傷害"
      }
    ]
  },
  {
    "id": "legacy-112",
    "dex": 112,
    "code": "LGC112-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "鑽角犀獸",
      "en": "Rhydon",
      "ja": "サイドン"
    },
    "image": "/images/legacy/dice/112.webp",
    "artwork": "/images/legacy/artwork/112.webp",
    "type": "fighting",
    "weakness": "grass",
    "hp": 120,
    "accent": "#c75146",
    "oldSeries": "基本系列 (1997.09) + 擴充包2",
    "moves": [
      {
        "code": "LGC112-W01",
        "name": "甩尾重擊",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10（原卡獨特倒立加成）",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "傷害 +10（原卡獨特倒立加成）",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W02",
        "name": "憤怒",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合自己受到的傷害變為 2 倍，但下次自己攻擊傷害也變為 2 倍 / 攻擊傷害 2 倍效果失效",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "攻擊傷害 2 倍效果失效",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合自己受到的傷害變為 2 倍，但下次自己攻擊傷害也變為 2 倍"
      },
      {
        "code": "LGC112-W03",
        "name": "踩踏",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC112-W04",
        "name": "聚氣",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC112-W05",
        "name": "猛撞",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W06",
        "name": "地裂",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 80,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W07",
        "name": "角撞",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W08",
        "name": "捨身衝撞",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 10 傷害 / 自己額外多受 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己額外多受 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 10 傷害"
      },
      {
        "code": "LGC112-W09",
        "name": "頭錘",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W10",
        "name": "泰山壓頂",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 自己受到 20 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W11",
        "name": "忍耐！",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "承受下回合對手攻擊且未倒下時，以 2 倍傷害反擊 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "承受下回合對手攻擊且未倒下時，以 2 倍傷害反擊"
      },
      {
        "code": "LGC112-W12",
        "name": "獨角鑽",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC112-W13",
        "name": "突擊",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出闘能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出闘能量數×10 傷害"
      },
      {
        "code": "LGC112-W14",
        "name": "變硬",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×20 減少下回合所受傷害 / 改為只擲 6 顆迷你骰",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "改為只擲 6 顆迷你骰",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×20 減少下回合所受傷害"
      },
      {
        "code": "LGC112-W15",
        "name": "比力氣",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙方各擲 12 顆迷你骰，站立多者以該數×20 攻擊少者 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙方各擲 12 顆迷你骰，站立多者以該數×20 攻擊少者"
      },
      {
        "code": "LGC112-W16",
        "name": "連續攻擊",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 7 顆迷你骰，站立數×10 傷害並可持續累積 / 自己受到同等傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到同等傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 7 顆迷你骰，站立數×10 傷害並可持續累積"
      }
    ]
  },
  {
    "id": "legacy-123",
    "dex": 123,
    "code": "LGC123-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "飛天螳螂",
      "en": "Scyther",
      "ja": "ストライク"
    },
    "image": "/images/legacy/dice/123.webp",
    "artwork": "/images/legacy/artwork/123.webp",
    "type": "grass",
    "weakness": "flying",
    "hp": 120,
    "accent": "#4b9e5c",
    "oldSeries": "基本系列 (1997.09) + 擴充包2 + キャラコロカラー02",
    "moves": [
      {
        "code": "LGC123-W01",
        "name": "抓",
        "type": "normal",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W02",
        "name": "電光一閃",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W03",
        "name": "點到為止",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 額外造成 10 傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "額外造成 10 傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC123-W04",
        "name": "劍舞",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合擲出的草能量皆視為 2 個 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "僅基礎傷害",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合擲出的草能量皆視為 2 個"
      },
      {
        "code": "LGC123-W05",
        "name": "劈開",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W06",
        "name": "龍捲斬",
        "type": "flying",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 70,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W07",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W08",
        "name": "瞪眼",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W09",
        "name": "捨身衝撞",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己也受到 10 傷害 / 傷害 +10 / 自己額外受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己額外受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己額外受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己也受到 10 傷害"
      },
      {
        "code": "LGC123-W10",
        "name": "架勢",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己草能量 +1 / 再追加草能量 +1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "再追加草能量 +1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己草能量 +1"
      },
      {
        "code": "LGC123-W11",
        "name": "破盔斬",
        "type": "fighting",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 30 傷害",
          "faceup": "傷害 +40",
          "facedown": "自己受到 30 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W12",
        "name": "一刀兩斷",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲出的草能量總數×10 傷害 / 傷害 +20 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 30 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 30 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲出的草能量總數×10 傷害"
      },
      {
        "code": "LGC123-W13",
        "name": "燕返",
        "type": "flying",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出草能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出草能量數×10 傷害"
      },
      {
        "code": "LGC123-W14",
        "name": "招架化解",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×10 減少下回合所受傷害 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×10 減少下回合所受傷害"
      },
      {
        "code": "LGC123-W15",
        "name": "旋風刀",
        "type": "flying",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×10 追加傷害 / 擲 12 顆迷你骰，站立數×10 自傷",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "擲 12 顆迷你骰，站立數×10 自傷",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC123-W16",
        "name": "亂斬",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "僅限自身 HP 40 以下：擲 12 顆迷你骰，站立數×20 傷害 / 再追加 6 顆迷你骰",
        "orientations": {
          "stand": "再追加 6 顆迷你骰",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "僅限自身 HP 40 以下：擲 12 顆迷你骰，站立數×20 傷害"
      }
    ]
  },
  {
    "id": "legacy-125",
    "dex": 125,
    "code": "LGC125-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "電擊獸",
      "en": "Electabuzz",
      "ja": "エレブー"
    },
    "image": "/images/legacy/dice/125.webp",
    "artwork": "/images/legacy/artwork/125.webp",
    "type": "electric",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#e2b128",
    "oldSeries": "基本系列 (1998.01) + 擴充包5",
    "moves": [
      {
        "code": "LGC125-W01",
        "name": "電光一閃",
        "type": "normal",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "僅基礎傷害",
          "faceup": "自己受到 10 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W02",
        "name": "雷電拳",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W03",
        "name": "瞪眼",
        "type": "normal",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 額外造成 10 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "額外造成 10 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC125-W04",
        "name": "高速星星",
        "type": "normal",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 4 次 / 每次傷害 +10",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 4 次"
      },
      {
        "code": "LGC125-W05",
        "name": "雙倍奉還",
        "type": "fighting",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "承受下回合對手攻擊且未倒下時，以 2 倍傷害反擊 / 改為等倍傷害反擊",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "改為等倍傷害反擊",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "承受下回合對手攻擊且未倒下時，以 2 倍傷害反擊"
      },
      {
        "code": "LGC125-W06",
        "name": "電漿衝擊",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W07",
        "name": "電擊",
        "type": "electric",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W08",
        "name": "刺耳聲",
        "type": "normal",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W09",
        "name": "影子分身",
        "type": "normal",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC125-W10",
        "name": "十萬伏特",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W11",
        "name": "光牆",
        "type": "psychic",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -30 / 再額外減傷 -30 / 減傷額度減少 10",
        "orientations": {
          "stand": "再額外減傷 -30",
          "upside": "減傷額度減少 10",
          "faceup": "再額外減傷 -30",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -30"
      },
      {
        "code": "LGC125-W12",
        "name": "打雷",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC125-W13",
        "name": "雷電之刃",
        "type": "electric",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出雷能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出雷能量數×10 傷害"
      },
      {
        "code": "LGC125-W14",
        "name": "超級電擊",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，依站立數減少對手能量骰 / 額外造成 10 傷害",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "僅基礎傷害",
          "faceup": "額外造成 10 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 8 顆迷你骰，依站立數減少對手能量骰"
      },
      {
        "code": "LGC125-W15",
        "name": "最大充電",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 10 HP，並擲 6 顆迷你骰依站立數增加能量骰 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 10 HP，並擲 6 顆迷你骰依站立數增加能量骰"
      },
      {
        "code": "LGC125-W16",
        "name": "電磁波動",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "額外擲 6 顆迷你骰，站立數×20 追加傷害 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "額外擲 6 顆迷你骰，站立數×20 追加傷害"
      }
    ]
  },
  {
    "id": "legacy-128",
    "dex": 128,
    "code": "LGC128-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "肯泰羅",
      "en": "Tauros",
      "ja": "ケンタロス"
    },
    "image": "/images/legacy/dice/128.webp",
    "artwork": "/images/legacy/artwork/128.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "基本系列 (1998.06) + 擴充包8",
    "moves": [
      {
        "code": "LGC128-W01",
        "name": "甩尾拍打",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W02",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "自己受到 10 傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W03",
        "name": "鋼鐵之軀",
        "type": "steel",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -30 / 額外每多 1 個無能量再減傷 -10",
        "orientations": {
          "stand": "額外每多 1 個無能量再減傷 -10",
          "upside": "僅基礎傷害",
          "faceup": "額外每多 1 個無能量再減傷 -10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -30"
      },
      {
        "code": "LGC128-W04",
        "name": "超級衝鋒",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC128-W05",
        "name": "鋼鐵之角",
        "type": "steel",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W06",
        "name": "長角突刺",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W07",
        "name": "角撞",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W08",
        "name": "踩踏",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W09",
        "name": "憤怒",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC128-W10",
        "name": "憤怒鐵蹄",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC128-W11",
        "name": "踏蹄蓄勢",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若下回合未受對手傷害，下次自己攻擊傷害變為 2 倍 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若下回合未受對手傷害，下次自己攻擊傷害變為 2 倍"
      },
      {
        "code": "LGC128-W12",
        "name": "大暴走",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 70,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W13",
        "name": "狂怒暴衝",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出無能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出無能量數×10 傷害"
      },
      {
        "code": "LGC128-W14",
        "name": "雙重衝鋒",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC128-W15",
        "name": "頂飛",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "額外擲 6 顆迷你骰，依站立數減少對手能量骰 / 減少能量骰效果失效",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "減少能量骰效果失效",
          "faceup": "僅基礎傷害",
          "facedown": "減少能量骰效果失效",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "額外擲 6 顆迷你骰，依站立數減少對手能量骰"
      },
      {
        "code": "LGC128-W16",
        "name": "必殺之角",
        "type": "fighting",
        "cost": [
          "normal",
          "normal",
          "normal",
          "fighting"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-131",
    "dex": 131,
    "code": "LGC131-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "拉普拉斯",
      "en": "Lapras",
      "ja": "ラプラス"
    },
    "image": "/images/legacy/dice/131.webp",
    "artwork": "/images/legacy/artwork/131.webp",
    "type": "water",
    "weakness": "steel",
    "hp": 120,
    "accent": "#3b8ec4",
    "oldSeries": "基本系列 (1998.05) + 擴充包7（依新版冰系弱鋼）",
    "moves": [
      {
        "code": "LGC131-W01",
        "name": "咬住",
        "type": "dark",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC131-W02",
        "name": "水流充能",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC131-W03",
        "name": "泰山壓頂",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC131-W04",
        "name": "衝浪",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC131-W05",
        "name": "讀心",
        "type": "psychic",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合由我方指定對手必須使用的招式卡 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合由我方指定對手必須使用的招式卡"
      },
      {
        "code": "LGC131-W06",
        "name": "急凍光線",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 傷害 +10 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC131-W07",
        "name": "怪異歌聲",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1，並將該顆能量骰借為己用至自己回合結束 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1，並將該顆能量骰借為己用至自己回合結束"
      },
      {
        "code": "LGC131-W08",
        "name": "甲殼衝撞",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，站立數×10 追加傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "擲 8 顆迷你骰，站立數×10 追加傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "擲 8 顆迷你骰，站立數×10 追加傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-132",
    "dex": 132,
    "code": "LGC132-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "百變怪",
      "en": "Ditto",
      "ja": "メタモン"
    },
    "image": "/images/legacy/dice/132.webp",
    "artwork": "/images/legacy/artwork/132.webp",
    "type": "normal",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#91876b",
    "oldSeries": "基本系列 (1997.09) + 擴充包2",
    "moves": [
      {
        "code": "LGC132-W01",
        "name": "緊束",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W02",
        "name": "怪異光線",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手 1 個招式 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "封鎖對手 1 個招式",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W03",
        "name": "瞬間失憶",
        "type": "psychic",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC132-W04",
        "name": "壓扁",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "超出需求之無能量數×10 追加傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "超出需求之無能量數×10 追加傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "超出需求之無能量數×10 追加傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W05",
        "name": "稜角化",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下回合己方受傷害×2，但下次己方攻擊傷害亦×2 / 己方受傷害不變為 2 倍 / 己方攻擊傷害不變為 2 倍",
        "orientations": {
          "stand": "己方受傷害不變為 2 倍",
          "upside": "己方攻擊傷害不變為 2 倍",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下回合己方受傷害×2，但下次己方攻擊傷害亦×2"
      },
      {
        "code": "LGC132-W06",
        "name": "迷昏拳",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40 / 自己受到 40 傷害",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "自己受到 40 傷害",
          "faceup": "傷害 +40",
          "facedown": "自己受到 40 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W07",
        "name": "拍擊",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W08",
        "name": "連環巴掌",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC132-W09",
        "name": "超音波",
        "type": "normal",
        "cost": [
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W10",
        "name": "自我再生",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 20 HP / 額外回復 20 HP / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外回復 20 HP",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "額外回復 20 HP",
          "facedown": "你下一回合，能量骰子數量 -1",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 20 HP"
      },
      {
        "code": "LGC132-W11",
        "name": "包覆纏繞",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC132-W12",
        "name": "變身",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "成功後借用對手的能量骰與任一張招式卡再次發動攻擊 / 自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "成功後借用對手的能量骰與任一張招式卡再次發動攻擊"
      },
      {
        "code": "LGC132-W13",
        "name": "分裂攻擊",
        "type": "normal",
        "cost": [
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出無能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出無能量數×10 傷害"
      },
      {
        "code": "LGC132-W14",
        "name": "變形",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，依站立數增加下回合能量骰 / 再追加 6 顆迷你骰增加能量骰 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "再追加 6 顆迷你骰增加能量骰",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "再追加 6 顆迷你骰增加能量骰",
          "facedown": "你下一回合，能量骰子數量 -2",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，依站立數增加下回合能量骰"
      },
      {
        "code": "LGC132-W15",
        "name": "銳利突刺",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×20 傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×20 傷害"
      }
    ]
  },
  {
    "id": "legacy-134",
    "dex": 134,
    "code": "LGC134-C01",
    "series": "legacy-evo",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "水伊布",
      "en": "Vaporeon",
      "ja": "シャワーズ"
    },
    "image": "/images/legacy/dice/134.webp",
    "artwork": "/images/legacy/artwork/134.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 150,
    "accent": "#3b8ec4",
    "oldSeries": "進化組4 伊布三兄弟 (1998.08)",
    "moves": [
      {
        "code": "LGC134-W01",
        "name": "電光一閃",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC134-W02",
        "name": "衝浪",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 傷害 +20 / 自己受到 10 傷害 / 下次自己回合能量骰再 +1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "下次自己回合能量骰再 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC134-W03",
        "name": "黑霧",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2 / 傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -2"
      },
      {
        "code": "LGC134-W04",
        "name": "水槍",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手 1 個招式（1 次有效） / 傷害 +10 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封鎖對手 1 個招式（1 次有效）"
      },
      {
        "code": "LGC134-W05",
        "name": "白霧",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "回復 30 HP / 額外回復 10 HP",
        "orientations": {
          "stand": "額外回復 10 HP",
          "upside": "僅基礎傷害",
          "faceup": "額外回復 10 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "回復 30 HP"
      },
      {
        "code": "LGC134-W06",
        "name": "水炮",
        "type": "water",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "water"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-135",
    "dex": 135,
    "code": "LGC135-C01",
    "series": "legacy-evo",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "雷伊布",
      "en": "Jolteon",
      "ja": "サンダース"
    },
    "image": "/images/legacy/dice/135.webp",
    "artwork": "/images/legacy/artwork/135.webp",
    "type": "electric",
    "weakness": "fighting",
    "hp": 150,
    "accent": "#e2b128",
    "oldSeries": "進化組4 伊布三兄弟 (1998.08)",
    "moves": [
      {
        "code": "LGC135-W01",
        "name": "電擊",
        "type": "electric",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害 / 對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC135-W02",
        "name": "飛彈針",
        "type": "grass",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "每次傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC135-W03",
        "name": "高速移動",
        "type": "psychic",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 下次自己回合能量骰再 +1",
        "orientations": {
          "stand": "下次自己回合能量骰再 +1",
          "upside": "僅基礎傷害",
          "faceup": "下次自己回合能量骰再 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC135-W04",
        "name": "雷電充能",
        "type": "electric",
        "cost": [
          "normal",
          "normal",
          "normal",
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -20，且下次己方每次成功攻擊傷害 +10 / 傷害加成改為 +20",
        "orientations": {
          "stand": "傷害加成改為 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -20，且下次己方每次成功攻擊傷害 +10"
      },
      {
        "code": "LGC135-W05",
        "name": "打雷",
        "type": "electric",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "electric"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC135-W06",
        "name": "雷電火花",
        "type": "electric",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 每次傷害 +20",
        "orientations": {
          "stand": "每次傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "每次傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      }
    ]
  },
  {
    "id": "legacy-136",
    "dex": 136,
    "code": "LGC136-C01",
    "series": "legacy-evo",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "火伊布",
      "en": "Flareon",
      "ja": "ブースター"
    },
    "image": "/images/legacy/dice/136.webp",
    "artwork": "/images/legacy/artwork/136.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 150,
    "accent": "#e06040",
    "oldSeries": "進化組4 伊布三兄弟 (1998.08)",
    "moves": [
      {
        "code": "LGC136-W01",
        "name": "咬住",
        "type": "dark",
        "cost": [
          "normal",
          "normal",
          "normal"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC136-W02",
        "name": "燃燒殆盡",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害，你下一回合，能量骰子數量 +2 / 自己受到的傷害變為 0 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "自己受到的傷害變為 0",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "自己受到的傷害變為 0",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "自己受到 10 傷害，你下一回合，能量骰子數量 +2"
      },
      {
        "code": "LGC136-W03",
        "name": "瞪眼",
        "type": "normal",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 傷害 +10 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC136-W04",
        "name": "噴射火焰",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "fire"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC136-W05",
        "name": "灼熱之舞",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "fire"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC136-W06",
        "name": "火焰旋渦",
        "type": "fire",
        "cost": [
          "normal",
          "normal",
          "normal",
          "normal",
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "將場上無能量皆視為炎能量，依炎能量總數×10 傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "將場上無能量皆視為炎能量，依炎能量總數×10 傷害"
      }
    ]
  },
  {
    "id": "legacy-141",
    "dex": 141,
    "code": "LGC141-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "鐮刀盔",
      "en": "Kabutops",
      "ja": "カブトプス"
    },
    "image": "/images/legacy/dice/141.webp",
    "artwork": "/images/legacy/artwork/141.webp",
    "type": "fighting",
    "weakness": "grass",
    "hp": 120,
    "accent": "#c75146",
    "oldSeries": "基本系列 (1998.02) + 擴充包6",
    "moves": [
      {
        "code": "LGC141-W01",
        "name": "抓",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W02",
        "name": "貫穿刺擊",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W03",
        "name": "瞪眼",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 額外造成 10 傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "額外造成 10 傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC141-W04",
        "name": "銳利鐮刀",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W05",
        "name": "甲殼鎧甲",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -40 / 額外造成 20 傷害 / 自己受到 20 傷害 / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -40"
      },
      {
        "code": "LGC141-W06",
        "name": "吸取",
        "type": "grass",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「收割」成功則追加 +20 傷害並回復 20 HP / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「收割」成功則追加 +20 傷害並回復 20 HP"
      },
      {
        "code": "LGC141-W07",
        "name": "斬擊",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W08",
        "name": "亂擊",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC141-W09",
        "name": "收緊甲殼",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 下次自己闘能量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "下次自己闘能量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC141-W10",
        "name": "甲殼突擊",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 傷害 -20",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W11",
        "name": "收割",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 你下一回合，能量骰子數量 +1 / 傷害 +20",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC141-W12",
        "name": "旋風刀",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +30 / 自己受到 30 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 30 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W13",
        "name": "狂亂斬裂",
        "type": "fighting",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出闘能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出闘能量數×10 傷害"
      },
      {
        "code": "LGC141-W14",
        "name": "原始之怒",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數增加下回合能量骰 / 你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數增加下回合能量骰"
      },
      {
        "code": "LGC141-W15",
        "name": "一文字斬",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×10 追加傷害 / 自己受到 10 傷害",
        "orientations": {
          "stand": "擲 6 顆迷你骰，站立數×10 追加傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "擲 6 顆迷你骰，站立數×10 追加傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC141-W16",
        "name": "必殺鐮刀",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「甲殼鎧甲」成功則追加 +40 傷害 / 傷害 -20",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「甲殼鎧甲」成功則追加 +40 傷害"
      }
    ]
  },
  {
    "id": "legacy-142",
    "dex": 142,
    "code": "LGC142-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "化石翼龍",
      "en": "Aerodactyl",
      "ja": "プテラ"
    },
    "image": "/images/legacy/dice/142.webp",
    "artwork": "/images/legacy/artwork/142.webp",
    "type": "fighting",
    "weakness": "electric",
    "hp": 120,
    "accent": "#c75146",
    "oldSeries": "基本系列 (1998.07) + 擴充包8",
    "moves": [
      {
        "code": "LGC142-W01",
        "name": "利爪抓擊",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W02",
        "name": "超音波",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W03",
        "name": "原始之力",
        "type": "fighting",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC142-W04",
        "name": "急降突襲",
        "type": "flying",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「急速爬升」成功則追加 +20 傷害 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 20 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「急速爬升」成功則追加 +20 傷害"
      },
      {
        "code": "LGC142-W05",
        "name": "啃咬",
        "type": "dark",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W06",
        "name": "退化光線",
        "type": "psychic",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "使進化中的對手退化回進化前形態 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "使進化中的對手退化回進化前形態"
      },
      {
        "code": "LGC142-W07",
        "name": "咬住",
        "type": "dark",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W08",
        "name": "突擊",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W09",
        "name": "急速爬升",
        "type": "flying",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1 / 額外造成 10 傷害 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "額外造成 10 傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "額外造成 10 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -1"
      },
      {
        "code": "LGC142-W10",
        "name": "飛翼斬",
        "type": "flying",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W11",
        "name": "空中盤旋",
        "type": "flying",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合若招式失敗可重新判定一次 / 你下一回合，能量骰子數量 +1 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合若招式失敗可重新判定一次"
      },
      {
        "code": "LGC142-W12",
        "name": "破壞光線",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 90,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 你下一回合，能量骰子數量 -2",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -2",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC142-W13",
        "name": "極限超音波",
        "type": "normal",
        "cost": [
          "fighting"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出闘能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出闘能量數×10 傷害"
      },
      {
        "code": "LGC142-W14",
        "name": "咆哮",
        "type": "normal",
        "cost": [
          "fighting",
          "fighting"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數增加下回合能量骰 / 改擲 8 顆迷你骰 / 自己受到 10 傷害",
        "orientations": {
          "stand": "改擲 8 顆迷你骰",
          "upside": "自己受到 10 傷害",
          "faceup": "改擲 8 顆迷你骰",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數增加下回合能量骰"
      },
      {
        "code": "LGC142-W15",
        "name": "螺旋俯衝",
        "type": "flying",
        "cost": [
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合「急速爬升」成功，多餘闘能量×10 追加傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合「急速爬升」成功，多餘闘能量×10 追加傷害"
      },
      {
        "code": "LGC142-W16",
        "name": "憤怒之翼",
        "type": "flying",
        "cost": [
          "fighting",
          "fighting",
          "fighting",
          "fighting",
          "fighting"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "額外擲 8 顆迷你骰，站立數×20 追加傷害 / 傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "額外擲 8 顆迷你骰，站立數×20 追加傷害"
      }
    ]
  },
  {
    "id": "legacy-150",
    "dex": 150,
    "code": "LGC150-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "超夢",
      "en": "Mewtwo",
      "ja": "ミュウツー"
    },
    "image": "/images/legacy/dice/150.webp",
    "artwork": "/images/legacy/artwork/150.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 120,
    "accent": "#9b59b6",
    "oldSeries": "DX (1997.08) + 擴充包2 + 攜帶對戰台 + つよいぞミュウツー",
    "moves": [
      {
        "code": "LGC150-W01",
        "name": "精神風暴",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出超能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出超能量數×10 傷害"
      },
      {
        "code": "LGC150-W02",
        "name": "銳利之爪",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 傷害 -10",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -10",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W03",
        "name": "瞪視",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封鎖對手下回合的迷你骰招式",
        "orientations": {
          "stand": "封鎖對手下回合的迷你骰招式",
          "upside": "僅基礎傷害",
          "faceup": "封鎖對手下回合的迷你骰招式",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W04",
        "name": "精神治癒",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，站立數×20 HP 回復 / 再追加 6 顆迷你骰 / 下次自己回合暫停 1 次",
        "orientations": {
          "stand": "再追加 6 顆迷你骰",
          "upside": "下次自己回合暫停 1 次",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，站立數×20 HP 回復"
      },
      {
        "code": "LGC150-W05",
        "name": "憤怒波動",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "僅限自身 HP 40 以下：擲 12 顆迷你骰，站立數×20 傷害 / 再追加 6 顆迷你骰",
        "orientations": {
          "stand": "再追加 6 顆迷你骰",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "僅限自身 HP 40 以下：擲 12 顆迷你骰，站立數×20 傷害"
      },
      {
        "code": "LGC150-W06",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 傷害 -20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W07",
        "name": "吸取驟雨",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出超能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出超能量數×10 傷害"
      },
      {
        "code": "LGC150-W08",
        "name": "劈開",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 2 次 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 2 次"
      },
      {
        "code": "LGC150-W09",
        "name": "精神充能",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己超能量 +1 / 再追加超能量 +1 / 自己受到 20 傷害",
        "orientations": {
          "stand": "再追加超能量 +1",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己超能量 +1"
      },
      {
        "code": "LGC150-W10",
        "name": "精神球",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W11",
        "name": "衝擊波",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "封印對手 1 張招式卡 / 額外造成 20 傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "額外造成 20 傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "額外造成 20 傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "封印對手 1 張招式卡"
      },
      {
        "code": "LGC150-W12",
        "name": "精神破壞炮",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 70,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 傷害 -30",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -30",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W13",
        "name": "能量颶風",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "SP招式：擲出超能量數×10 傷害 / 擲 12 顆迷你骰，站立數×10 追加傷害",
        "orientations": {
          "stand": "擲 12 顆迷你骰，站立數×10 追加傷害",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "SP招式：擲出超能量數×10 傷害"
      },
      {
        "code": "LGC150-W14",
        "name": "憤怒氣場",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 8 顆迷你骰，站立數×10 加成下次己方傷害 / 自己受到 20 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 8 顆迷你骰，站立數×10 加成下次己方傷害"
      },
      {
        "code": "LGC150-W15",
        "name": "能量吸收",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 6 顆迷你骰，依站立數增加下回合能量骰 / 再追加 6 顆迷你骰 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "再追加 6 顆迷你骰",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "再追加 6 顆迷你骰",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 6 顆迷你骰，依站立數增加下回合能量骰"
      },
      {
        "code": "LGC150-W16",
        "name": "能量爆破",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲 12 顆迷你骰，站立數×10 傷害 / 再追加 12 顆迷你骰 / 自己受到 20 傷害",
        "orientations": {
          "stand": "再追加 12 顆迷你骰",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲 12 顆迷你骰，站立數×10 傷害"
      },
      {
        "code": "LGC150-W17",
        "name": "精神力量",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC150-W18",
        "name": "精神強念（輕）",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "自己受到 10 傷害",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W19",
        "name": "精神氣場",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1"
      },
      {
        "code": "LGC150-W20",
        "name": "精神重壓",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W21",
        "name": "能量波",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 傷害 -20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W22",
        "name": "精神護盾",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -60 / 減傷降為 -30",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "減傷降為 -30",
          "faceup": "僅基礎傷害",
          "facedown": "減傷降為 -30",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -60"
      },
      {
        "code": "LGC150-W23",
        "name": "精神連射",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "每次傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC150-W24",
        "name": "精神光束",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W25",
        "name": "銳利之爪（強）",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 傷害 -10",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -10",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W26",
        "name": "能量球",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "自己受到 10 傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC150-W27",
        "name": "瞬間移動",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -2，自己下回合能量骰 -1 / 免除自己能量骰減少",
        "orientations": {
          "stand": "免除自己能量骰減少",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "對手下一回合，能量骰子數量 -2，自己下回合能量骰 -1"
      },
      {
        "code": "LGC150-W28",
        "name": "精神增幅",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次自己回合攻擊傷害變為 2 倍 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次自己回合攻擊傷害變為 2 倍"
      },
      {
        "code": "LGC150-W29",
        "name": "極巨破壞炮",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 90,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      }
    ]
  },
  {
    "id": "legacy-152",
    "dex": 152,
    "code": "LGC152-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "菊草葉",
      "en": "Chikorita",
      "ja": "チコリータ"
    },
    "image": "/images/legacy/dice/152.webp",
    "artwork": "/images/legacy/artwork/152.webp",
    "type": "grass",
    "weakness": "fire",
    "hp": 120,
    "accent": "#4b9e5c",
    "oldSeries": "キャラコロカラー 特別限定透明彩繪組 (1999)",
    "moves": [
      {
        "code": "LGC152-W01",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP4（站立/仰躺/橫躺成功） / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP4（站立/仰躺/橫躺成功）"
      },
      {
        "code": "LGC152-W02",
        "name": "咬住",
        "type": "dark",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP5（站立/仰躺/趴臥成功） / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP5（站立/仰躺/趴臥成功）"
      },
      {
        "code": "LGC152-W03",
        "name": "飛葉快刀",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP4（直立大成功可再行動 1 次） / 傷害 +20（原版大成功再攻 1 次） / 傷害 +10",
        "orientations": {
          "stand": "傷害 +20（原版大成功再攻 1 次）",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP4（直立大成功可再行動 1 次）"
      },
      {
        "code": "LGC152-W04",
        "name": "日光束",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "grass"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP4（僅站立成功之大招） / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP4（僅站立成功之大招）"
      }
    ]
  },
  {
    "id": "legacy-155",
    "dex": 155,
    "code": "LGC155-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "火球鼠",
      "en": "Cyndaquil",
      "ja": "ヒノアラシ"
    },
    "image": "/images/legacy/dice/155.webp",
    "artwork": "/images/legacy/artwork/155.webp",
    "type": "fire",
    "weakness": "water",
    "hp": 120,
    "accent": "#e06040",
    "oldSeries": "キャラコロカラー 特別限定透明彩繪組 (1999)",
    "moves": [
      {
        "code": "LGC155-W01",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "fire"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP7（直立大成功，其餘多面成功） / 傷害 +10（原版大成功再攻 1 次）",
        "orientations": {
          "stand": "傷害 +10（原版大成功再攻 1 次）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP7（直立大成功，其餘多面成功）"
      },
      {
        "code": "LGC155-W02",
        "name": "高速星星",
        "type": "normal",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP5（直立大成功） / 傷害 +10（原版大成功再攻 1 次）",
        "orientations": {
          "stand": "傷害 +10（原版大成功再攻 1 次）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP5（直立大成功）"
      },
      {
        "code": "LGC155-W03",
        "name": "火花",
        "type": "fire",
        "cost": [
          "fire",
          "fire"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP4（直立大成功） / 傷害 +20（原版大成功再攻 1 次）",
        "orientations": {
          "stand": "傷害 +20（原版大成功再攻 1 次）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP4（直立大成功）"
      },
      {
        "code": "LGC155-W04",
        "name": "電光一閃",
        "type": "normal",
        "cost": [
          "fire",
          "fire",
          "fire"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP4（直立大成功/趴臥成功） / 傷害 +20 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP4（直立大成功/趴臥成功）"
      },
      {
        "code": "LGC155-W05",
        "name": "噴射火焰",
        "type": "fire",
        "cost": [
          "fire",
          "fire",
          "fire",
          "fire"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP3（直立大成功/趴臥成功） / 傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP3（直立大成功/趴臥成功）"
      }
    ]
  },
  {
    "id": "legacy-182",
    "dex": 182,
    "code": "LGC182-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "美麗花",
      "en": "Bellossom",
      "ja": "キレイハナ"
    },
    "image": "/images/legacy/dice/182.webp",
    "artwork": "/images/legacy/artwork/182.webp",
    "type": "grass",
    "weakness": "fire",
    "hp": 120,
    "accent": "#4b9e5c",
    "oldSeries": "キャラコロカラー05 美麗花＆超夢 (1999)",
    "moves": [
      {
        "code": "LGC182-W01",
        "name": "凝視",
        "type": "normal",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP6（直立大成功） / 傷害 +10（原版大成功再攻 1 次）",
        "orientations": {
          "stand": "傷害 +10（原版大成功再攻 1 次）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP6（直立大成功）"
      },
      {
        "code": "LGC182-W02",
        "name": "哭訴求饒",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -30（PP6） / 額外減傷 -10",
        "orientations": {
          "stand": "額外減傷 -10",
          "upside": "僅基礎傷害",
          "faceup": "額外減傷 -10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -30（PP6）"
      },
      {
        "code": "LGC182-W03",
        "name": "吸取",
        "type": "grass",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "若前回合成功使用「吸取/掙扎」以外招式，回復 20 HP（PP7） / 額外回復 10 HP",
        "orientations": {
          "stand": "額外回復 10 HP",
          "upside": "僅基礎傷害",
          "faceup": "額外回復 10 HP",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "若前回合成功使用「吸取/掙扎」以外招式，回復 20 HP（PP7）"
      },
      {
        "code": "LGC182-W04",
        "name": "起舞",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP6（站立/仰躺/橫躺成功） / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP6（站立/仰躺/橫躺成功）"
      },
      {
        "code": "LGC182-W05",
        "name": "魅惑之舞",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP3（站立/仰躺成功） / 傷害 +20 / 傷害 +10（原卡獨特倒立加成）",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 +10（原卡獨特倒立加成）",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP3（站立/仰躺成功）"
      }
    ]
  },
  {
    "id": "legacy-183",
    "dex": 183,
    "code": "LGC183-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "瑪力露",
      "en": "Marill",
      "ja": "マリル"
    },
    "image": "/images/legacy/dice/183.webp",
    "artwork": "/images/legacy/artwork/183.webp",
    "type": "water",
    "weakness": "electric",
    "hp": 120,
    "accent": "#3b8ec4",
    "oldSeries": "キャラコロカラー01 瑪力露＆皮卡丘 (1999)",
    "moves": [
      {
        "code": "LGC183-W01",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "water"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP7 / 戰術版 1 水 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP7 / 戰術版 1 水"
      },
      {
        "code": "LGC183-W02",
        "name": "搖尾巴",
        "type": "normal",
        "cost": [
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次使用的招式即便骰出趴臥也視為成功（PP6；直立/仰躺大成功） / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次使用的招式即便骰出趴臥也視為成功（PP6；直立/仰躺大成功）"
      },
      {
        "code": "LGC183-W03",
        "name": "求雨",
        "type": "water",
        "cost": [
          "water",
          "water"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "戰術版移動招式：移動格數 +1（新版轉為下次水能量 +1） / 本回合無法移動 / 下次能量骰 -1",
        "orientations": {
          "stand": "僅基礎傷害",
          "upside": "本回合無法移動 / 下次能量骰 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "戰術版移動招式：移動格數 +1（新版轉為下次水能量 +1）"
      },
      {
        "code": "LGC183-W04",
        "name": "尾巴衝撞",
        "type": "normal",
        "cost": [
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP5（直立大成功） / 傷害 +10 / 傷害 +20（原卡倒立追加）",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "傷害 +20（原卡倒立追加）",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP5（直立大成功）"
      },
      {
        "code": "LGC183-W05",
        "name": "水槍",
        "type": "water",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP3 / 戰術版 3 水 / 傷害 +10 / 傷害 -10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "傷害 -10",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP3 / 戰術版 3 水"
      },
      {
        "code": "LGC183-W06",
        "name": "滾動",
        "type": "fighting",
        "cost": [
          "water",
          "water",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 每次傷害 -10",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "每次傷害 -10",
          "faceup": "每次傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      }
    ]
  },
  {
    "id": "legacy-199",
    "dex": 199,
    "code": "LGC199-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "呆呆王",
      "en": "Slowking",
      "ja": "ヤドキング"
    },
    "image": "/images/legacy/dice/199.webp",
    "artwork": "/images/legacy/artwork/199.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 120,
    "accent": "#9b59b6",
    "oldSeries": "キャラコロカラー02 呆呆王＆飛天螳螂 (1999)",
    "moves": [
      {
        "code": "LGC199-W01",
        "name": "念力",
        "type": "psychic",
        "cost": [
          "psychic"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "依 1999 彩色版02（超/水系王者定位）標準復原 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "依 1999 彩色版02（超/水系王者定位）標準復原"
      },
      {
        "code": "LGC199-W02",
        "name": "瞬間失憶",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "你下一回合，能量骰子數量 +1 並回復 10 HP / 你下一回合，能量骰子數量 +1 / 自己受到 10 傷害",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "自己受到 10 傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "你下一回合，能量骰子數量 +1 並回復 10 HP"
      },
      {
        "code": "LGC199-W03",
        "name": "頭錘",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "依呆呆王招牌技能規格復原 / 傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "依呆呆王招牌技能規格復原"
      },
      {
        "code": "LGC199-W04",
        "name": "水槍",
        "type": "water",
        "cost": [
          "psychic",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "雙屬性混合招式 / 傷害 +20 / 你下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "你下一回合，能量骰子數量 -1",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "雙屬性混合招式"
      },
      {
        "code": "LGC199-W05",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "呆呆王核心必殺招式 / 傷害 +20 / 對手下回合能量骰不變，自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "對手下回合能量骰不變，自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "呆呆王核心必殺招式"
      }
    ]
  },
  {
    "id": "legacy-214",
    "dex": 214,
    "code": "LGC214-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "赫拉克羅斯",
      "en": "Heracross",
      "ja": "ヘラクロス"
    },
    "image": "/images/legacy/dice/214.webp",
    "artwork": "/images/legacy/artwork/214.webp",
    "type": "grass",
    "weakness": "flying",
    "hp": 120,
    "accent": "#4b9e5c",
    "oldSeries": "キャラコロカラー06 赫拉克羅斯＆可達鴨 (1999)",
    "moves": [
      {
        "code": "LGC214-W01",
        "name": "撞擊",
        "type": "normal",
        "cost": [
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "依 1999 彩色版06（蟲/格鬥大角定位）標準復原 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "依 1999 彩色版06（蟲/格鬥大角定位）標準復原"
      },
      {
        "code": "LGC214-W02",
        "name": "角撞",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "自己受到 10 傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC214-W03",
        "name": "挺住",
        "type": "normal",
        "cost": [
          "grass",
          "grass"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "受到的傷害 -30（若險些歸零可保留 10 HP） / 你下一回合，能量骰子數量 +1",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1",
          "upside": "僅基礎傷害",
          "faceup": "你下一回合，能量骰子數量 +1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "受到的傷害 -30（若險些歸零可保留 10 HP）"
      },
      {
        "code": "LGC214-W04",
        "name": "亂擊",
        "type": "normal",
        "cost": [
          "grass",
          "grass",
          "grass"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      },
      {
        "code": "LGC214-W05",
        "name": "超級角擊",
        "type": "grass",
        "cost": [
          "grass",
          "grass",
          "grass",
          "fighting"
        ],
        "damage": 50,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "赫拉克羅斯代表必殺技 / 傷害 +30 / 自己受到 20 傷害",
        "orientations": {
          "stand": "傷害 +30",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "赫拉克羅斯代表必殺技"
      }
    ]
  },
  {
    "id": "legacy-239",
    "dex": 239,
    "code": "LGC239-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "電擊怪",
      "en": "Elekid",
      "ja": "エレキッド"
    },
    "image": "/images/legacy/dice/239.webp",
    "artwork": "/images/legacy/artwork/239.webp",
    "type": "electric",
    "weakness": "fighting",
    "hp": 120,
    "accent": "#e2b128",
    "oldSeries": "キャラコロカラー04 電擊怪＆喵喵 (1999)",
    "moves": [
      {
        "code": "LGC239-W01",
        "name": "抓",
        "type": "normal",
        "cost": [
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版基礎攻擊 / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版基礎攻擊"
      },
      {
        "code": "LGC239-W02",
        "name": "充電",
        "type": "electric",
        "cost": [
          "electric"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次可重擲 1 次角色骰（戰術版：你下一回合，能量骰子數量 +1；背面連動麻痺電火花） / 下次自己回合能量骰再 +1",
        "orientations": {
          "stand": "下次自己回合能量骰再 +1",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次可重擲 1 次角色骰（戰術版：你下一回合，能量骰子數量 +1；背面連動麻痺電火花）"
      },
      {
        "code": "LGC239-W03",
        "name": "高速移動",
        "type": "psychic",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "對手下一回合，能量骰子數量 -1",
        "orientations": {
          "stand": "對手下一回合，能量骰子數量 -1",
          "upside": "僅基礎傷害",
          "faceup": "對手下一回合，能量骰子數量 -1",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC239-W04",
        "name": "電光一閃",
        "type": "normal",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 傷害 -10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "傷害 -10",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC239-W05",
        "name": "電擊拳",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC239-W06",
        "name": "頭錘",
        "type": "normal",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +10 / 自己受到 10 傷害",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "自己受到 10 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC239-W07",
        "name": "猛刺",
        "type": "normal",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "傷害 +40",
        "orientations": {
          "stand": "傷害 +40",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        }
      },
      {
        "code": "LGC239-W08",
        "name": "電漿連射",
        "type": "electric",
        "cost": [
          "electric",
          "electric",
          "electric"
        ],
        "damage": 10,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 4 次 / 每次傷害 +10",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 4 次"
      },
      {
        "code": "LGC239-W09",
        "name": "麻痺電火花",
        "type": "electric",
        "cost": [
          "electric",
          "electric"
        ],
        "damage": 60,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "需前回合成功「充電」方可發動（彩色版背面傷害 80 / 戰術版 60） / 傷害 +20 / 傷害 -20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "傷害 -20",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "需前回合成功「充電」方可發動（彩色版背面傷害 80 / 戰術版 60）"
      }
    ]
  },
  {
    "id": "legacy-249",
    "dex": 249,
    "code": "LGC249-C01",
    "series": "legacy",
    "generation": "legacy",
    "isLegacy": true,
    "name": {
      "zh-TW": "洛奇亞",
      "en": "Lugia",
      "ja": "ルギア"
    },
    "image": "/images/legacy/dice/249.webp",
    "artwork": "/images/legacy/artwork/249.webp",
    "type": "psychic",
    "weakness": "dark",
    "hp": 120,
    "accent": "#9b59b6",
    "oldSeries": "キャラコロカラー03 洛奇亞＆小火龍 (1999)",
    "moves": [
      {
        "code": "LGC249-W01",
        "name": "求雨",
        "type": "water",
        "cost": [
          "psychic"
        ],
        "damage": 0,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "下次使用的招式即便骰出趴臥也視為成功（PP5；直立大成功） / 你下一回合，能量骰子數量 +1（原版大成功再攻 1 次）",
        "orientations": {
          "stand": "你下一回合，能量骰子數量 +1（原版大成功再攻 1 次）",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "下次使用的招式即便骰出趴臥也視為成功（PP5；直立大成功）"
      },
      {
        "code": "LGC249-W02",
        "name": "起風",
        "type": "flying",
        "cost": [
          "psychic",
          "water"
        ],
        "damage": 20,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP3（站立/仰躺/橫躺成功） / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +10",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP3（站立/仰躺/橫躺成功）"
      },
      {
        "code": "LGC249-W03",
        "name": "高速星星",
        "type": "normal",
        "cost": [
          "psychic",
          "psychic"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP3（站立/仰躺/趴臥成功） / 傷害 +10",
        "orientations": {
          "stand": "傷害 +10",
          "upside": "僅基礎傷害",
          "faceup": "僅基礎傷害",
          "facedown": "傷害 +10",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP3（站立/仰躺/趴臥成功）"
      },
      {
        "code": "LGC249-W04",
        "name": "精神強念",
        "type": "psychic",
        "cost": [
          "psychic",
          "psychic",
          "psychic"
        ],
        "damage": 40,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "原彩色版 PP2（站立/仰躺成功） / 傷害 +20",
        "orientations": {
          "stand": "傷害 +20",
          "upside": "僅基礎傷害",
          "faceup": "傷害 +20",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "原彩色版 PP2（站立/仰躺成功）"
      },
      {
        "code": "LGC249-W05",
        "name": "三重氣旋",
        "type": "flying",
        "cost": [
          "psychic",
          "psychic",
          "water",
          "water"
        ],
        "damage": 30,
        "effect": null,
        "isEvolutionCard": false,
        "isEvolutionSetMove": false,
        "note": "擲角色骰子 3 次 / 每次傷害 +10 / 自己受到 20 傷害",
        "orientations": {
          "stand": "每次傷害 +10",
          "upside": "自己受到 20 傷害",
          "faceup": "僅基礎傷害",
          "facedown": "僅基礎傷害",
          "left": "僅基礎傷害",
          "right": "僅基礎傷害"
        },
        "alwaysEffect": "擲角色骰子 3 次"
      }
    ]
  }
]

export const SELECTABLE_LEGACY_FIGHTERS = LEGACY_FIGHTERS.filter((f) => f.series === 'legacy')
export const EEVEE_LEGACY_BRANCH_IDS = ['legacy-134', 'legacy-135', 'legacy-136']

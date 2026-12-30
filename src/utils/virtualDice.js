import { ORIENTATIONS } from '../data/fighters'

/**
 * Plakoro 官方能量骰構造：
 * - 1 個公面（固定凸面）：草 / 火 / 水 / 雷 / 鋼（5 選 1）
 * - 1 個母面（固定凹面）：惡 / 鬥 / 超 / 飛（4 選 1）
 * - 2 個單屬性晶片面（圓形槽，9 種屬性任選）
 * - 2 個雙屬性晶片面（方形槽，每面兩半各 9 種屬性任選，擲出時同時提供 2 顆能量）
 */
export const CONVEX_TYPES = ['grass', 'fire', 'water', 'electric', 'steel']
export const CONCAVE_TYPES = ['dark', 'fighting', 'psychic', 'flying']
export const ENERGY_TYPES = [...CONVEX_TYPES, ...CONCAVE_TYPES]

export function isEnergyType(typeId) {
  return ENERGY_TYPES.includes(typeId)
}

export function isConvexType(typeId) {
  return CONVEX_TYPES.includes(typeId)
}

export function isConcaveType(typeId) {
  return CONCAVE_TYPES.includes(typeId)
}

function makeUid(prefix = 'die') {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`
}

/**
 * 建立一顆針對 primaryType 最佳化的純屬性骰（共 6 面）
 * 若為公面屬性（草火水雷鋼），公面與 4 晶片全設為該屬性，母面設為輔助屬性；
 * 若為母面屬性（惡鬥超飛），母面與 4 晶片全設為該屬性，公面設為輔助屬性。
 */
export function createOptimalDie(primaryType, fallbackConvex = 'grass', fallbackConcave = 'psychic') {
  const safePrimary = isEnergyType(primaryType) ? primaryType : 'electric'
  const male = isConvexType(safePrimary) ? safePrimary : (isConvexType(fallbackConvex) ? fallbackConvex : 'grass')
  const female = isConcaveType(safePrimary) ? safePrimary : (isConcaveType(fallbackConcave) ? fallbackConcave : 'psychic')
  return {
    id: makeUid('die'),
    male,
    female,
    single1: safePrimary,
    single2: safePrimary,
    dual1: [safePrimary, safePrimary],
    dual2: [safePrimary, safePrimary],
  }
}

export function cloneDie(die) {
  return {
    id: die.id || makeUid('die'),
    male: die.male,
    female: die.female,
    single1: die.single1,
    single2: die.single2,
    dual1: [die.dual1?.[0] || die.single1, die.dual1?.[1] || die.single1],
    dual2: [die.dual2?.[0] || die.single2, die.dual2?.[1] || die.single2],
  }
}

export function cloneDiceList(list) {
  return (list || []).map(cloneDie)
}

/**
 * 統計該寶可夢已選招式需要最多的能量屬性（用於「無」或「龍」屬性最佳配置）
 */
function inferPrimaryEnergyTypes(fighter, selectedMoves = []) {
  const counts = {}
  for (const mv of selectedMoves) {
    for (const c of mv?.cost || []) {
      if (isEnergyType(c)) {
        counts[c] = (counts[c] || 0) + 1
      }
    }
  }
  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([t]) => t)
  if (sorted.length > 0) return sorted
  if (isEnergyType(fighter?.type)) return [fighter.type]
  return ['electric']
}

/**
 * 建立一組最佳配置能量骰（預設 3 顆）
 */
export function createOptimalDiceSet(fighter, selectedMoves = [], count = 3) {
  const qty = Math.max(1, Number(count) || 3)
  if (isEnergyType(fighter?.type)) {
    const auxConcave = CONCAVE_TYPES[0]
    const auxConvex = CONVEX_TYPES[0]
    return Array.from({ length: qty }, (_, i) =>
      createOptimalDie(
        fighter.type,
        CONVEX_TYPES[i % CONVEX_TYPES.length] || auxConvex,
        CONCAVE_TYPES[i % CONCAVE_TYPES.length] || auxConcave
      )
    )
  }
  // 龍 / 無屬性寶可夢：依已選招式需求自動分配純屬性骰
  const preferred = inferPrimaryEnergyTypes(fighter, selectedMoves)
  return Array.from({ length: qty }, (_, i) => {
    const target = preferred[i % preferred.length]
    const auxConvex = preferred.find(isConvexType) || 'grass'
    const auxConcave = preferred.find(isConcaveType) || 'flying'
    return createOptimalDie(target, auxConvex, auxConcave)
  })
}

export function getDieFaces(die) {
  return [
    { key: 'male', label: '公面', pips: [die.male] },
    { key: 'female', label: '母面', pips: [die.female] },
    { key: 'single1', label: '單晶片1', pips: [die.single1] },
    { key: 'single2', label: '單晶片2', pips: [die.single2] },
    { key: 'dual1', label: '雙晶片1', pips: [die.dual1[0], die.dual1[1]] },
    { key: 'dual2', label: '雙晶片2', pips: [die.dual2[0], die.dual2[1]] },
  ]
}

export function rollEnergyDie(die) {
  const faces = getDieFaces(die)
  const picked = faces[Math.floor(Math.random() * faces.length)]
  return {
    dieId: die.id,
    faceKey: picked.key,
    faceLabel: picked.label,
    pips: [...picked.pips],
  }
}

export function rollCharacterDie() {
  return ORIENTATIONS[Math.floor(Math.random() * ORIENTATIONS.length)]
}

/**
 * 精確比對擲出的能量圖示是否滿足招式需求（normal 可由任意 1 顆未消耗能量抵用）
 */
export function checkEnergyCost(rolledPips, costArray = []) {
  const pool = [...(rolledPips || [])]
  const coloredNeed = []
  let colorlessCount = 0

  for (const c of costArray || []) {
    if (!c || c === 'normal') colorlessCount += 1
    else coloredNeed.push(c)
  }

  const missing = []
  const matched = []
  for (const need of coloredNeed) {
    const idx = pool.indexOf(need)
    if (idx !== -1) {
      pool.splice(idx, 1)
      matched.push(need)
    } else {
      missing.push(need)
    }
  }

  for (let i = 0; i < colorlessCount; i++) {
    if (pool.length > 0) {
      matched.push(pool.shift())
    } else {
      missing.push('normal')
    }
  }

  const pipCounts = {}
  for (const p of rolledPips || []) {
    pipCounts[p] = (pipCounts[p] || 0) + 1
  }

  return {
    success: missing.length === 0,
    matched,
    missing,
    pipCounts,
    totalPips: (rolledPips || []).length,
  }
}

/**
 * 估算一組能量骰發動某招式的理論成功率（供 CPU AI 決策使用）
 */
export function estimateMoveSuccessRate(diceList, costArray = [], samples = 120) {
  if (!costArray || costArray.length === 0) return 1
  if (!diceList || diceList.length === 0) return 0
  let ok = 0
  for (let s = 0; s < samples; s++) {
    const pips = []
    for (const d of diceList) {
      const f = rollEnergyDie(d)
      pips.push(...f.pips)
    }
    if (checkEnergyCost(pips, costArray).success) ok += 1
  }
  return ok / samples
}

/**
 * 解析招式在某方向上的虛擬骰特殊效果
 */
export function parseMoveSpecials(move, orientKey) {
  const always = (move?.alwaysEffect || '').trim()
  const orientTxt = (move?.orientations?.[orientKey] || '').trim()
  const parts = []
  if (always) parts.push(always)
  if (orientTxt && orientTxt !== '僅基礎傷害' && orientTxt !== always) parts.push(orientTxt)
  const txt = parts.join(' / ')

  let energySelfDelta = 0
  let energyOppDelta = 0
  let fixSelfNextOrient = false
  let forceOppOrient = ''
  let blockOppCharDie = false
  let multiRoll = null
  let bonusPerEnergyType = null

  // 自己下一回合能量骰數量增減
  for (const m of txt.matchAll(/你下一回合，能量骰子數量\s*([+-]\d+)/g)) {
    energySelfDelta += Number(m[1])
  }
  // 對手下一回合能量骰數量增減
  for (const m of txt.matchAll(/對手下一回合，能量骰子數量\s*([+-]\d+)/g)) {
    energyOppDelta += Number(m[1])
  }
  // 角色骰固定方向
  if (txt.includes('你下一次擲骰固定為這次的方向')) {
    fixSelfNextOrient = true
  }
  if (txt.includes('擺成')) {
    const orientNameMap = {
      站立: 'stand',
      倒立: 'upside',
      仰躺: 'faceup',
      趴臥: 'facedown',
      '橫躺（左）': 'left',
      '橫躺（右）': 'right',
    }
    const fm = txt.match(/擺成【([^】]+)】/)
    forceOppOrient = (fm && orientNameMap[fm[1]]) || 'upside'
  }
  if (txt.includes('對手不能擲角色骰子')) {
    blockOppCharDie = true
  }

  // 多次角色骰判定（Req 14）
  if (txt.includes('只要成功，就繼續擲角色骰子')) {
    const bonusM = txt.match(/傷害\s*\+\s*(\d+)/)
    multiRoll = {
      kind: 'while-success',
      bonusPerHit: bonusM ? Number(bonusM[1]) : 30,
      maxExtraRolls: 10,
      label: `只要成功就繼續擲（每次 +${bonusM ? bonusM[1] : 30} 傷）`,
    }
  } else {
    const perHitM = txt.match(/角色骰子每成功一次，傷害\s*\+\s*(\d+)/)
    if (perHitM) {
      const fixedCountM = txt.match(/擲角色骰子\s*(\d+)\s*次/)
      const totalRolls = fixedCountM ? Number(fixedCountM[1]) : 0
      multiRoll = {
        kind: totalRolls ? 'fixed-count' : 'per-success',
        bonusPerHit: Number(perHitM[1]),
        totalRolls,
        maxExtraRolls: totalRolls ? Math.max(0, totalRolls - 1) : 10,
        label: totalRolls ? `擲 ${totalRolls} 次（每次 +${perHitM[1]} 傷）` : `每成功一次傷害 +${perHitM[1]}`,
      }
    } else {
      const opp3M = txt.match(/對手擲角色骰子\s*(\d+)\s*次，每擲出一次.*?傷害\s*\+\s*(\d+)/)
      if (opp3M) {
        multiRoll = {
          kind: 'fixed-count',
          bonusPerHit: Number(opp3M[2]),
          totalRolls: Number(opp3M[1]),
          maxExtraRolls: Math.max(0, Number(opp3M[1]) - 1),
          label: `連續判定 ${opp3M[1]} 次（每次 +${opp3M[2]} 傷）`,
        }
      }
    }
  }

  // 每有 1 個特定能量，傷害 +XX
  const energyBonusM = txt.match(/每有\s*1\s*個(火|水|草|雷|鋼|惡|鬥|超|飛)能量，傷害\s*\+\s*(\d+)/)
  if (energyBonusM) {
    const map = {
      火: 'fire',
      水: 'water',
      草: 'grass',
      雷: 'electric',
      鋼: 'steel',
      惡: 'dark',
      鬥: 'fighting',
      超: 'psychic',
      飛: 'flying',
    }
    bonusPerEnergyType = { type: map[energyBonusM[1]], amount: Number(energyBonusM[2]) }
  }

  return {
    text: txt,
    energySelfDelta,
    energyOppDelta,
    fixSelfNextOrient,
    forceOppOrient,
    blockOppCharDie,
    multiRoll,
    bonusPerEnergyType,
  }
}

/**
 * 判斷此角色骰方向對該招式是否算「成功」（有觸發特殊效果，而非純「僅基礎傷害」）
 */
export function isOrientEffectSuccess(move, orientKey) {
  if (!move) return false
  if (move.isEvolutionCard) return orientKey === 'stand'
  const txt = (move.orientations?.[orientKey] || '').trim()
  return Boolean(txt && txt !== '僅基礎傷害')
}

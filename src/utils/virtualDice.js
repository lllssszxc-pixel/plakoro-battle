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
 * 評估一組能量骰對選定招式集合的綜合發動機率分數（平均成功率 + 最低成功率權重避免卡死）
 */
function scoreDiceSetForMoves(diceList, movesWithCost) {
  if (!movesWithCost.length) return 0
  let sum = 0
  let minRate = 1
  for (const mv of movesWithCost) {
    const r = calculateExactMoveSuccessRate(diceList, mv.cost).rate
    sum += r
    if (r < minRate) minRate = r
  }
  const avg = sum / movesWithCost.length
  return avg + minRate * 0.15
}

/**
 * 針對多屬性招式需求（如呆殼獸 超+水、赫拉克羅斯 草+鬥、腕力 4色混合、皮皮 鬥+超），
 * 依官方能量骰結構（公面／母面／單晶片×2／雙晶片×2）以座標上升法最佳化，
 * 讓已選招式組的綜合發動機率達到數學最高（單屬性寶可夢維持純屬性骰不變）。
 */
function optimizeMultiTypeDiceSet(candidateTypes, movesWithCost, qty, fallbackConvex, fallbackConcave) {
  const counts = {}
  const maxNeeds = {}
  for (const mv of movesWithCost) {
    const local = {}
    for (const c of mv.cost || []) {
      if (isEnergyType(c)) {
        counts[c] = (counts[c] || 0) + 1
        local[c] = (local[c] || 0) + 1
      }
    }
    for (const [t, n] of Object.entries(local)) {
      maxNeeds[t] = Math.max(maxNeeds[t] || 0, n)
    }
  }

  const convexCands = candidateTypes.filter(isConvexType).sort((a, b) => (counts[b] || 0) - (counts[a] || 0))
  const concaveCands = candidateTypes.filter(isConcaveType).sort((a, b) => (counts[b] || 0) - (counts[a] || 0))
  const maleBase = convexCands[0] || fallbackConvex
  const femaleBase = concaveCands[0] || fallbackConcave

  // 依需求比例產生初始晶片配置
  const sorted = [...candidateTypes].sort((a, b) => (counts[b] || 0) - (counts[a] || 0))
  const primary = sorted[0]
  const secondary = sorted[1] || primary
  const dice = Array.from({ length: qty }, (_, i) => {
    const male = convexCands.length ? convexCands[i % convexCands.length] : maleBase
    const female = concaveCands.length ? concaveCands[i % concaveCands.length] : femaleBase
    const main = i === qty - 1 && secondary ? secondary : primary
    return {
      id: makeUid('die'),
      male,
      female,
      single1: primary,
      single2: secondary,
      dual1: [primary, primary],
      dual2: [main, secondary],
    }
  })

  // 建構可選單晶片與雙晶片配對（僅限制在招式需要的屬性內，速度極快 < 5ms）
  const activeTypes = sorted.slice(0, 4)
  const dualPairs = []
  for (let i = 0; i < activeTypes.length; i++) {
    for (let j = i; j < activeTypes.length; j++) {
      dualPairs.push([activeTypes[i], activeTypes[j]])
    }
  }

  let bestScore = scoreDiceSetForMoves(dice, movesWithCost)

  for (let pass = 0; pass < 3; pass++) {
    let improved = false
    for (let dIdx = 0; dIdx < dice.length; dIdx++) {
      const die = dice[dIdx]

      // 最佳化公面（若有 2+ 種凸屬性需求）
      if (convexCands.length > 1) {
        let bestVal = die.male
        for (const t of convexCands) {
          if (t === die.male) continue
          die.male = t
          const sc = scoreDiceSetForMoves(dice, movesWithCost)
          if (sc > bestScore + 1e-6) {
            bestScore = sc
            bestVal = t
            improved = true
          }
        }
        die.male = bestVal
      }

      // 最佳化母面（若有 2+ 種凹屬性需求）
      if (concaveCands.length > 1) {
        let bestVal = die.female
        for (const t of concaveCands) {
          if (t === die.female) continue
          die.female = t
          const sc = scoreDiceSetForMoves(dice, movesWithCost)
          if (sc > bestScore + 1e-6) {
            bestScore = sc
            bestVal = t
            improved = true
          }
        }
        die.female = bestVal
      }

      // 最佳化單晶片 1 與單晶片 2
      for (const slotKey of ['single1', 'single2']) {
        let bestVal = die[slotKey]
        for (const t of activeTypes) {
          if (t === die[slotKey]) continue
          die[slotKey] = t
          const sc = scoreDiceSetForMoves(dice, movesWithCost)
          if (sc > bestScore + 1e-6) {
            bestScore = sc
            bestVal = t
            improved = true
          }
        }
        die[slotKey] = bestVal
      }

      // 最佳化雙晶片 1 與雙晶片 2
      for (const slotKey of ['dual1', 'dual2']) {
        let bestPair = die[slotKey]
        for (const pair of dualPairs) {
          if (pair[0] === die[slotKey][0] && pair[1] === die[slotKey][1]) continue
          die[slotKey] = [pair[0], pair[1]]
          const sc = scoreDiceSetForMoves(dice, movesWithCost)
          if (sc > bestScore + 1e-6) {
            bestScore = sc
            bestPair = [pair[0], pair[1]]
            improved = true
          }
        }
        die[slotKey] = bestPair
      }
    }
    if (!improved) break
  }

  return dice
}

/**
 * 建立一組最佳配置能量骰（預設 3 顆）
 * - 單屬性招式組：配置純屬性骰（最高該屬性與總能量數）
 * - 多屬性招式組（例如舊版呆殼獸 超+水、洛奇亞 超+水、赫拉克羅斯 草+鬥、皮皮 鬥+超、腕力 混合）：
 *   自動最佳化公母面與單／雙晶片，使已選招式綜合發動機率最大化。
 */
export function createOptimalDiceSet(fighter, selectedMoves = [], count = 3) {
  const qty = Math.max(1, Number(count) || 3)
  const movesWithCost = (selectedMoves || []).filter(
    (mv) => mv && !mv.isEvolutionCard && Array.isArray(mv.cost) && mv.cost.length > 0
  )
  const preferred = inferPrimaryEnergyTypes(fighter, movesWithCost)
  const coloredInMoves = Array.from(
    new Set(
      movesWithCost.flatMap((mv) => mv.cost.filter((c) => isEnergyType(c)))
    )
  )

  const auxConvex = coloredInMoves.find(isConvexType) || (isConvexType(fighter?.type) ? fighter.type : 'grass')
  const auxConcave = coloredInMoves.find(isConcaveType) || (isConcaveType(fighter?.type) ? fighter.type : 'psychic')

  // 若招式明確需要 2 種以上有色能量，自動以座標上升法最佳化整組能量骰面
  if (coloredInMoves.length >= 2) {
    return optimizeMultiTypeDiceSet(coloredInMoves, movesWithCost, qty, auxConvex, auxConcave)
  }

  // 若招式僅需單一有色能量（含無屬性寶可夢但帶鬥／超招式，如肯泰羅），以該能量為主屬性配純骰
  if (coloredInMoves.length === 1) {
    const primary = coloredInMoves[0]
    return Array.from({ length: qty }, () => createOptimalDie(primary, auxConvex, auxConcave))
  }

  if (isEnergyType(fighter?.type)) {
    return Array.from({ length: qty }, (_, i) =>
      createOptimalDie(
        fighter.type,
        CONVEX_TYPES[i % CONVEX_TYPES.length] || auxConvex,
        CONCAVE_TYPES[i % CONCAVE_TYPES.length] || auxConcave
      )
    )
  }
  return Array.from({ length: qty }, (_, i) => {
    const target = preferred[i % preferred.length]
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

export const EVOLUTION_DIE_SUCCESS_FACES = 4
export const EVOLUTION_DIE_TOTAL_FACES = 6

export function calculateEvolutionSuccessRate() {
  const rate = EVOLUTION_DIE_SUCCESS_FACES / EVOLUTION_DIE_TOTAL_FACES
  return {
    rate,
    percent: `${(rate * 100).toFixed(1)}%`,
    successOutcomes: EVOLUTION_DIE_SUCCESS_FACES,
    totalOutcomes: EVOLUTION_DIE_TOTAL_FACES,
  }
}

export function rollEvolutionDie() {
  const face = Math.floor(Math.random() * EVOLUTION_DIE_TOTAL_FACES) + 1 // 1..6
  return {
    face,
    success: face <= EVOLUTION_DIE_SUCCESS_FACES,
  }
}

/**
 * 精確計算一組能量骰發動某招式的理論成功率（使用 DP 精確枚舉所有骰面組合，無隨機浮動）
 * 回傳 { rate: 0..1, percent: 'XX.X%', successOutcomes, totalOutcomes }
 */
export function calculateExactMoveSuccessRate(diceList = [], costArray = []) {
  if (!costArray || costArray.length === 0) {
    return { rate: 1, percent: '100%', successOutcomes: 1, totalOutcomes: 1 }
  }
  if (!diceList || diceList.length === 0) {
    return { rate: 0, percent: '0%', successOutcomes: 0, totalOutcomes: 1 }
  }

  const coloredNeeds = {}
  let colorlessNeed = 0
  for (const c of costArray) {
    if (!c || c === 'normal') colorlessNeed += 1
    else coloredNeeds[c] = (coloredNeeds[c] || 0) + 1
  }
  const trackedTypes = Object.keys(coloredNeeds)
  const trackedMax = trackedTypes.map((t) => coloredNeeds[t])
  const totalNeed = costArray.length

  // 精確等價條件：各指定屬性 min(擁有, 需求) == 需求 且 總能量圖示數 >= 總需求數（多餘有色能量皆可抵用無屬性 normal）

  let dp = new Map()
  const initState = new Array(trackedTypes.length + 1).fill(0)
  dp.set(initState.join(','), 1)

  for (const die of diceList) {
    const faces = getDieFaces(die)
    const nextDp = new Map()

    // Group identical face deltas
    const faceDeltas = new Map()
    for (const face of faces) {
      const delta = new Array(trackedTypes.length + 1).fill(0)
      const pips = face.pips || []
      for (const p of pips) {
        const ti = trackedTypes.indexOf(p)
        if (ti !== -1) delta[ti] += 1
      }
      delta[trackedTypes.length] = pips.length
      const dk = delta.join(',')
      faceDeltas.set(dk, (faceDeltas.get(dk) || 0) + 1)
    }

    for (const [stateKey, ways] of dp.entries()) {
      const cur = stateKey.split(',').map(Number)
      for (const [dk, fCount] of faceDeltas.entries()) {
        const delta = dk.split(',').map(Number)
        const nxt = new Array(trackedTypes.length + 1)
        for (let i = 0; i < trackedTypes.length; i++) {
          nxt[i] = Math.min(trackedMax[i], cur[i] + delta[i])
        }
        nxt[trackedTypes.length] = Math.min(totalNeed, cur[trackedTypes.length] + delta[trackedTypes.length])
        const nk = nxt.join(',')
        nextDp.set(nk, (nextDp.get(nk) || 0) + ways * fCount)
      }
    }
    dp = nextDp
  }

  let totalOutcomes = 0
  let successOutcomes = 0
  for (const [stateKey, ways] of dp.entries()) {
    totalOutcomes += ways
    const vals = stateKey.split(',').map(Number)
    let ok = vals[trackedTypes.length] >= totalNeed
    if (ok) {
      for (let i = 0; i < trackedTypes.length; i++) {
        if (vals[i] < trackedMax[i]) {
          ok = false
          break
        }
      }
    }
    if (ok) successOutcomes += ways
  }

  const rate = totalOutcomes > 0 ? successOutcomes / totalOutcomes : 0
  const pct = rate * 100
  const percent = pct === 0 ? '0%' : pct === 100 ? '100%' : `${pct.toFixed(1)}%`
  return { rate, percent, successOutcomes, totalOutcomes }
}

/**
 * 估算一組能量骰發動某招式的理論成功率（供 CPU AI 決策使用，直接回傳精確機率）
 */
export function estimateMoveSuccessRate(diceList, costArray = []) {
  return calculateExactMoveSuccessRate(diceList, costArray).rate
}

/**
 * 取得招式本身的多次角色骰設定（不依賴第一次擲出的方向，避免首擲未命中時遺失追擲機會）
 */
export function getMoveMultiRollInfo(move) {
  if (!move || move.isEvolutionCard) return null
  const orientTexts = Object.values(move.orientations || {})
    .map((t) => String(t || '').trim())
    .filter((t) => t && t !== '僅基礎傷害')
  const combined = [move.alwaysEffect || '', move.note || '', ...orientTexts].join(' / ')

  if (combined.includes('只要成功，就繼續擲角色骰子')) {
    const bonusM = combined.match(/傷害\s*\+\s*(\d+)/)
    const bonusPerHit = bonusM ? Number(bonusM[1]) : 30
    return {
      kind: 'while-success',
      bonusPerHit,
      totalRolls: 0,
      maxExtraRolls: 10,
      label: `只要成功就繼續擲（每次 +${bonusPerHit} 傷）`,
    }
  }

  const perHitM = combined.match(/角色骰子每成功一次，傷害\s*\+\s*(\d+)/)
  if (perHitM) {
    const fixedCountM = combined.match(/擲角色骰子\s*(\d+)\s*次/)
    const totalRolls = fixedCountM ? Number(fixedCountM[1]) : 0
    const bonusPerHit = Number(perHitM[1])
    return {
      kind: totalRolls ? 'fixed-count' : 'per-success',
      bonusPerHit,
      totalRolls,
      maxExtraRolls: totalRolls ? Math.max(0, totalRolls - 1) : 10,
      label: totalRolls ? `擲 ${totalRolls} 次（每次 +${bonusPerHit} 傷）` : `每成功一次傷害 +${bonusPerHit}`,
    }
  }

  const opp3M = combined.match(/對手擲角色骰子\s*(\d+)\s*次，每擲出一次.*?傷害\s*\+\s*(\d+)/)
  if (opp3M) {
    const totalRolls = Number(opp3M[1])
    const bonusPerHit = Number(opp3M[2])
    return {
      kind: 'fixed-count',
      bonusPerHit,
      totalRolls,
      maxExtraRolls: Math.max(0, totalRolls - 1),
      label: `連續判定 ${totalRolls} 次（每次 +${bonusPerHit} 傷）`,
    }
  }

  return null
}

/**
 * 計算多次角色骰中「尚未被 resolveMoveOutcome(move, firstOrientKey) 計入」的額外傷害
 * （避免首擲命中重複計算，也避免首擲未命中漏算後續命中）
 */
export function computeMultiRollExtraDamage(move, firstOrientKey, multiHits, multiRoll) {
  if (!multiRoll || !multiHits || multiHits <= 0) return 0
  const firstOrientTxt = (move?.orientations?.[firstOrientKey] || '').trim()
  const firstAlreadyCounted = /傷害\s*\+\s*\d+/.test(firstOrientTxt) ? 1 : 0
  return Math.max(0, multiHits - firstAlreadyCounted) * (multiRoll.bonusPerHit || 0)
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
  let multiRoll = getMoveMultiRollInfo(move)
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

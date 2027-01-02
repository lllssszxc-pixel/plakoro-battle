import { FIGHTERS, ORIENTATIONS } from '../data/fighters'
import { LEGACY_FIGHTERS, EEVEE_LEGACY_BRANCH_IDS } from '../data/legacyFighters'
import { resolveMoveOutcome } from './battleMath'
import {
  calculateExactMoveSuccessRate,
  createOptimalDiceSet,
  getMoveMultiRollInfo,
  parseMoveSpecials,
} from './virtualDice'

export const ALL_FIGHTERS = [...FIGHTERS, ...LEGACY_FIGHTERS]

const ALL_MAP = new Map(ALL_FIGHTERS.map((f) => [f.id, f]))

export function findAnyFighterById(id) {
  return ALL_MAP.get(id) || null
}

export function getEeveeBranches() {
  return EEVEE_LEGACY_BRANCH_IDS.map((id) => ALL_MAP.get(id)).filter(Boolean)
}

export function getEeveeBranchById(id) {
  if (!id || !EEVEE_LEGACY_BRANCH_IDS.includes(id)) return null
  return ALL_MAP.get(id) || null
}

const EEVEE_EVO_MOVE = {
  code: 'XGEN-EEVEE-EVO',
  name: '進化！',
  type: 'normal',
  cost: [],
  damage: 0,
  effect: 'evo',
  isEvolutionCard: true,
  isEvolutionSetMove: true,
  isEeveeBranchEvo: true,
  note: '跨世代專屬！免費發動，擲進化骰（4/6 成功）後可自由選擇進化為「水伊布」、「雷伊布」或「火伊布」（HP +30、上限 150、能量骰 +1）！若角色骰擲出站立可再進行一回合。',
  orientations: {
    stand: '進化失敗時可再進行一個回合！',
    upside: '進化失敗（結束回合）',
    faceup: '進化失敗（結束回合）',
    facedown: '進化失敗（結束回合）',
    left: '進化失敗（結束回合）',
    right: '進化失敗（結束回合）',
  },
}

/**
 * 跨世代對戰專屬：為「伊布」加入「進化！」招式，可分支進化成舊版水伊布／雷伊布／火伊布。
 */
export function decoratePlayerFighterForCrossGen(fighter) {
  if (!fighter || fighter.id !== 'eevee') return fighter
  const hasEvo = fighter.moves.some((m) => m.isEvolutionCard)
  const branches = getEeveeBranches()
  const evoEntries = branches.map((b) => ({
    id: b.id,
    code: b.code,
    name: b.name['zh-TW'],
    image: b.image,
    type: b.type,
    weakness: b.weakness,
    maxHp: 150,
    diceCount: 4,
    moves: b.moves,
  }))
  return {
    ...fighter,
    canEvolve: true,
    isEeveeBranch: true,
    evolutionBranches: evoEntries,
    evolutionLine: [evoEntries[0]], // fallback preview for MovePickerModal / MoveCardModal
    moves: hasEvo ? fighter.moves : [...fighter.moves, EEVEE_EVO_MOVE],
  }
}

export function getCrossGenPlayerFighters() {
  return FIGHTERS.filter((f) => f.series !== 'evolution').map(decoratePlayerFighterForCrossGen)
}

export function createDefaultEeveeBranchMoves(fighter) {
  if (!fighter?.isEeveeBranch || !fighter.evolutionBranches?.length) return {}
  const map = {}
  for (const b of fighter.evolutionBranches) {
    map[b.id] = [0, 1, 2, 3].filter((i) => i < (b.moves?.length || 0))
  }
  return map
}

/**
 * 取得含伊布分支進化資訊的顯示角色（若有自選分支招式，優先套用該分支已選招式）
 */
export function getBranchDisplayFighter(fighter, evoStage = 0, evoBranchId = '', branchMovesMap = null) {
  if (!fighter) return null
  if (evoStage >= 1 && evoBranchId && fighter.isEeveeBranch) {
    const branch = (fighter.evolutionBranches || []).find((b) => b.id === evoBranchId)
    if (branch) {
      const pickedIdx = branchMovesMap?.[evoBranchId]
      const chosenMoves =
        Array.isArray(pickedIdx) && pickedIdx.length > 0
          ? pickedIdx.map((i) => branch.moves[i]).filter(Boolean)
          : (branch.moves || []).slice(0, 4)
      return {
        ...fighter,
        id: branch.id,
        code: branch.code,
        name: { 'zh-TW': branch.name, en: branch.name, ja: branch.name },
        image: branch.image,
        type: branch.type,
        weakness: branch.weakness,
        maxHp: branch.maxHp || 150,
        diceCount: branch.diceCount || 4,
        moves: chosenMoves.length ? chosenMoves : (branch.moves || []).slice(0, 4),
      }
    }
  }
  return null
}

/**
 * 計算單招搭配指定能量骰時的每回合期望戰術價值（勝率指標）
 */
function evaluateMoveExpectedValue(fighter, mv, diceList) {
  if (!mv) return -999
  if (mv.isEvolutionCard) return 1000 // 進化可加血上限 + 永久加能量骰，必選

  const prob = calculateExactMoveSuccessRate(diceList, mv.cost || []).rate
  if (prob <= 0.01) return 0

  const mr = getMoveMultiRollInfo(mv)
  const orientSuccessCount = ORIENTATIONS.filter((o) => {
    const txt = (mv.orientations?.[o.key] || '').trim()
    return txt && txt !== '僅基礎傷害' && txt.includes('每成功一次')
  }).length
  const hitRate = orientSuccessCount > 0 ? orientSuccessCount / 6 : 2 / 6

  let totalVal = 0
  for (const o of ORIENTATIONS) {
    const res = resolveMoveOutcome(mv, o.key, mv.type || fighter.type, null)
    const sp = parseMoveSpecials(mv, o.key)

    let dmg = res.damage
    if (mr && mr.bonusPerHit > 0) {
      const firstOrientTxt = (mv.orientations?.[o.key] || '').trim()
      const firstAlreadyCounted = /傷害\s*\+\s*\d+/.test(firstOrientTxt) ? 1 : 0
      if (mr.kind === 'fixed-count' && mr.totalRolls > 0) {
        dmg += Math.max(0, mr.totalRolls - firstAlreadyCounted) * hitRate * mr.bonusPerHit
      } else if (mr.kind === 'while-success') {
        dmg += (hitRate / Math.max(0.2, 1 - hitRate)) * mr.bonusPerHit
      }
    }
    if (sp.bonusPerEnergyType && diceList?.length) {
      let expectedPips = 0
      for (const d of diceList) {
        const faces = [d.male, d.female, d.single1, d.single2, ...(d.dual1 || []), ...(d.dual2 || [])]
        expectedPips += faces.filter((t) => t === sp.bonusPerEnergyType.type).length / 6
      }
      dmg += expectedPips * sp.bonusPerEnergyType.amount
    }

    let util = 0
    if (res.heal > 0) util += res.heal * 0.85
    if (res.shieldReduction > 0) util += Math.min(res.shieldReduction, 50) * 0.7
    if (res.sealMove) util += 18
    if (res.effectsToAdd.includes('invincible')) util += 24
    if (res.effectsToAdd.includes('shield') && !res.shieldReduction) util += 10
    if (res.effectsToAdd.includes('disrupt') && !sp.energyOppDelta) util += 10
    if (sp.energySelfDelta > 0) util += sp.energySelfDelta * 12
    if (sp.energySelfDelta < 0) util += sp.energySelfDelta * 10
    if (sp.energyOppDelta < 0) util += Math.abs(sp.energyOppDelta) * 14

    const selfPenalty = res.selfDamage * 0.75
    totalVal += dmg + util - selfPenalty
  }

  return prob * (totalVal / ORIENTATIONS.length)
}

const _npcMoveCache = new Map()

/**
 * 挑選 NPC / 舊版寶可夢勝率最高的 4 招配置（若含進化！必納入，並與最佳化能量骰聯合評估）：
 * - 先以各招式獨立最佳能量骰計算期望戰力排序
 * - 逐一加入並以聯合最佳能量骰重評（兼顧高火力主力招與高穩定度保底招，避免連回合卡骰）
 */
export function pickNpcMoveIndices(fighter) {
  if (!fighter?.moves?.length) return []
  const cacheKey = fighter.id || fighter.code || ''
  if (cacheKey && _npcMoveCache.has(cacheKey)) {
    return [..._npcMoveCache.get(cacheKey)]
  }
  const mvs = fighter.moves
  if (mvs.length <= 4) {
    const all = mvs.map((_, i) => i)
    if (cacheKey) _npcMoveCache.set(cacheKey, all)
    return [...all]
  }

  const maxPicks = 4
  const picked = []
  const evoIdx = mvs.findIndex((m) => m?.isEvolutionCard)
  if (evoIdx !== -1) picked.push(evoIdx)

  // 先對每一招以其專屬最佳能量骰評估獨立勝率價值
  const soloMeta = mvs.map((mv, idx) => {
    const soloDice = createOptimalDiceSet(fighter, [mv], 3)
    const ev = evaluateMoveExpectedValue(fighter, mv, soloDice)
    const soloProb = mv.isEvolutionCard ? 1 : calculateExactMoveSuccessRate(soloDice, mv.cost || []).rate
    return { idx, mv, ev, soloProb }
  })

  // 第一步：先確保至少納入 1 招高穩定度主力（扣除進化卡；防止全選 5 能量大招卡手）
  if (picked.length < maxPicks) {
    const pool = soloMeta.filter((x) => !picked.includes(x.idx))
    pool.sort((a, b) => b.ev - a.ev)
    if (pool.length) picked.push(pool[0].idx)
  }

  // 後續步驟：以「目前整組招式＋聯合最佳能量骰」評估新增哪一招對勝率提升最大
  while (picked.length < maxPicks) {
    const curPickedMoves = picked.map((i) => mvs[i])
    const hasReliableMove = curPickedMoves.some((mv) => {
      if (mv.isEvolutionCard) return false
      const d = createOptimalDiceSet(fighter, curPickedMoves, 3)
      return calculateExactMoveSuccessRate(d, mv.cost || []).rate >= 0.72
    })

    let bestIdx = -1
    let bestJointScore = -999999

    for (const cand of soloMeta) {
      if (picked.includes(cand.idx)) continue
      const trialIndices = [...picked, cand.idx]
      const trialMoves = trialIndices.map((i) => mvs[i])
      const jointDice = createOptimalDiceSet(fighter, trialMoves, 3)

      const evs = trialMoves.map((mv) => evaluateMoveExpectedValue(fighter, mv, jointDice))
      const topSum = evs
        .filter((v) => v < 900)
        .reduce((a, b) => a + b, 0)
      const avgProb =
        trialMoves
          .filter((mv) => !mv.isEvolutionCard)
          .reduce((a, mv) => a + calculateExactMoveSuccessRate(jointDice, mv.cost || []).rate, 0) /
        Math.max(1, trialMoves.filter((mv) => !mv.isEvolutionCard).length)

      // 若還沒有高穩定招式，最後 2 格給高成功率招式適度加權
      const candProb = calculateExactMoveSuccessRate(jointDice, cand.mv.cost || []).rate
      const reliabilityBonus = !hasReliableMove && candProb >= 0.72 ? 10 : 0

      const jointScore = topSum + avgProb * 12 + reliabilityBonus
      if (jointScore > bestJointScore) {
        bestJointScore = jointScore
        bestIdx = cand.idx
      }
    }

    if (bestIdx === -1) break
    picked.push(bestIdx)
  }

  const result = picked.sort((a, b) => a - b)
  if (cacheKey) _npcMoveCache.set(cacheKey, result)
  return [...result]
}

/**
 * 取得跨世代 NPC 可用寶可夢清單：
 * - 與館主/四天王對戰（roster 模式）：使用指定館主/四天王的 6 隻陣容（舊版 + 補位新版）
 * - 自由選擇：僅使用舊版 Plakoro 基礎寶可夢
 */
export function getCrossGenNpcPool(draftMode, rosterPoolB = []) {
  if (draftMode === 'roster' && rosterPoolB.length > 0) {
    return rosterPoolB.map((id) => findAnyFighterById(id)).filter(Boolean)
  }
  return LEGACY_FIGHTERS.filter((f) => f.series === 'legacy')
}


import { FIGHTERS } from '../data/fighters'
import { LEGACY_FIGHTERS, EEVEE_LEGACY_BRANCH_IDS } from '../data/legacyFighters'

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
 * 挑選 NPC / 舊版寶可夢預設招式（若含進化！必納入，共最多 4 招）
 */
export function pickNpcMoveIndices(fighter) {
  if (!fighter?.moves?.length) return []
  const mvs = fighter.moves
  const evoIdx = mvs.findIndex((m) => m?.isEvolutionCard)
  if (evoIdx === -1 || evoIdx < 4) {
    return [0, 1, 2, 3].filter((i) => i < mvs.length)
  }
  const picks = [0, 1, 2].filter((i) => i < mvs.length && i !== evoIdx)
  picks.push(evoIdx)
  return picks.sort((a, b) => a - b)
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


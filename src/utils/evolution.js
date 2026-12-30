import { STANDARD_HP } from '../data/fighters'

/**
 * 只有「進化！」招式卡必須開啟「使用進化套組」才能勾選；
 * 其餘進化組（ESW）一般招式可自由選擇。
 */
export function isEvoMoveLocked(move, useEvoSet) {
  return Boolean(move?.isEvolutionCard && !useEvoSet)
}

export function getDisplayFighter(baseFighter, evoStage = 0) {
  if (!baseFighter || !evoStage || !baseFighter.evolutionLine?.length) {
    return baseFighter
  }
  const ev = baseFighter.evolutionLine[evoStage - 1]
  if (!ev) return baseFighter
  return {
    ...baseFighter,
    id: ev.id,
    code: ev.code,
    name: typeof ev.name === 'string' ? { 'zh-TW': ev.name, en: ev.name, ja: ev.name } : ev.name,
    image: ev.image,
    maxHp: ev.maxHp ?? STANDARD_HP + evoStage * 30,
    diceCount: ev.diceCount ?? 3 + evoStage,
    moves: ev.moves || baseFighter.moves,
  }
}

export function getNextStageInfo(baseFighter, evoStage = 0) {
  const ev = baseFighter?.evolutionLine?.[evoStage]
  if (!ev) return null
  return ev
}

export function getNextStageName(baseFighter, evoStage = 0, pickText) {
  const ev = getNextStageInfo(baseFighter, evoStage)
  if (!ev) return ''
  return typeof ev.name === 'string' ? ev.name : pickText(ev.name)
}

export function isEvoFailureExtraTurn(move, orientKey) {
  if (!move?.isEvolutionCard) return false
  const text = move.orientations?.[orientKey] || ''
  return orientKey === 'stand' || text.includes('再進行一個回合')
}

export function getStageLabel(evoStage) {
  if (evoStage >= 2) return '完全進化'
  if (evoStage === 1) return '進化階段 1'
  return ''
}

export function getMoveCooldownKey(move) {
  return move?.name || move?.code || ''
}

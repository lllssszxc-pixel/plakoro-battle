import { ORIENTATIONS } from '../data/fighters'
import { resolveMoveOutcome } from './battleMath'
import { estimateMoveSuccessRate } from './virtualDice'

/**
 * CPU 自動選擇最佳攻擊目標（用於 3on3 / 雙打 對戰 CPU）
 */
export function chooseCpuTarget(attackerDisplay, enemyCandidates = []) {
  const living = enemyCandidates.filter((c) => c && !c.ko && c.hp > 0)
  if (!living.length) return null
  if (living.length === 1) return living[0]

  return living.reduce((best, cand) => {
    const score = (u) => {
      const weakBonus = attackerDisplay?.type && u.weakness === attackerDisplay.type ? 28 : 0
      const lowHpBonus = Math.max(0, 120 - (u.hp || 0)) * 0.6
      const evoThreat = (u.evoStage || 0) * 18
      return weakBonus + lowHpBonus + evoThreat
    }
    return score(cand) > score(best) ? cand : best
  }, living[0])
}

/**
 * CPU 自動選擇最佳招式（考量能量骰成功率、期待傷害、弱點、擊殺斬殺、進化與封鎖/回復價值）
 */
export function chooseCpuMove({
  attackerDisplay,
  defenderDisplay,
  defenderHp,
  attackerHp,
  attackerMaxHp,
  evoStage = 0,
  canEvolveNext = false,
  moves = [],
  diceList = [],
  isBlocked = () => false,
  fixedOrientKey = '',
}) {
  const legal = moves.filter((mv) => !isBlocked(mv))
  if (!legal.length) return null

  let bestMove = legal[0]
  let bestScore = -999

  for (const mv of legal) {
    // 若可進化且血量健康，給進化卡高優先權
    if (mv.isEvolutionCard) {
      if (canEvolveNext && evoStage < 2) {
        const evoScore = attackerHp >= 40 ? 95 : 42
        if (evoScore > bestScore) {
          bestScore = evoScore
          bestMove = mv
        }
      }
      continue
    }

    const successProb = estimateMoveSuccessRate(diceList, mv.cost || [], 90)
    if (successProb <= 0.02) {
      if (-10 > bestScore) {
        bestScore = -10
        bestMove = mv
      }
      continue
    }

    const orientKeys = fixedOrientKey ? [fixedOrientKey] : ORIENTATIONS.map((o) => o.key)
    let avgDmg = 0
    let avgUtil = 0
    for (const ok of orientKeys) {
      const res = resolveMoveOutcome(mv, ok, mv.type || attackerDisplay?.type, defenderDisplay?.weakness)
      avgDmg += res.damage
      if (defenderHp > 0 && res.damage >= defenderHp) avgUtil += 45 // 斬殺加權
      if (res.heal > 0 && attackerHp < attackerMaxHp) avgUtil += Math.min(res.heal, attackerMaxHp - attackerHp) * 0.7
      if (res.sealMove) avgUtil += 16
      if (res.effectsToAdd.includes('invincible')) avgUtil += 20
      if (res.effectsToAdd.includes('shield')) avgUtil += 10
      if (res.effectsToAdd.includes('disrupt')) avgUtil += 12
    }
    avgDmg /= orientKeys.length
    avgUtil /= orientKeys.length

    const score = successProb * (avgDmg + avgUtil)
    if (score > bestScore) {
      bestScore = score
      bestMove = mv
    }
  }

  return bestMove
}

/**
 * CPU 遇到「封鎖對手 1 個招式」時，封鎖對方最高威脅（未冷卻）的招式
 */
export function chooseCpuSealMove(enemyMoves = [], cooldownKey = '') {
  const candidates = enemyMoves.filter((mv) => (mv?.name || mv?.code || '') !== cooldownKey)
  if (!candidates.length) return null
  return candidates.reduce((best, mv) => {
    const score = (m) => (m.isEvolutionCard ? 60 : Number(m.damage || 0) + (m.effect ? 10 : 0))
    return score(mv) > score(best) ? mv : best
  }, candidates[0])
}

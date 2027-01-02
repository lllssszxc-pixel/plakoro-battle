import { ORIENTATIONS } from '../data/fighters'
import { resolveMoveOutcome } from './battleMath'
import {
  estimateMoveSuccessRate,
  getMoveMultiRollInfo,
  parseMoveSpecials,
} from './virtualDice'

/**
 * 計算單招在特定角色骰方向下「不含機率」的期望價值（攻擊、斬殺、連擲加傷、能量數量加傷、回復、減傷、封鎖、能量增減與自傷懲罰）
 */
function scoreMoveOrientation({
  mv,
  orientKey,
  attackerDisplay,
  defenderDisplay,
  defenderHp,
  attackerHp,
  attackerMaxHp,
  diceList,
}) {
  const res = resolveMoveOutcome(mv, orientKey, mv.type || attackerDisplay?.type, defenderDisplay?.weakness)
  const sp = parseMoveSpecials(mv, orientKey)
  const mr = getMoveMultiRollInfo(mv)

  let dmg = res.damage
  if (mr && mr.bonusPerHit > 0) {
    const firstOrientTxt = (mv.orientations?.[orientKey] || '').trim()
    const firstAlreadyCounted = /傷害\s*\+\s*\d+/.test(firstOrientTxt) ? 1 : 0
    const orientSuccessCount = ORIENTATIONS.filter((o) => {
      const txt = (mv.orientations?.[o.key] || '').trim()
      return txt && txt !== '僅基礎傷害' && txt.includes('每成功一次')
    }).length
    const hitRate = orientSuccessCount > 0 ? orientSuccessCount / 6 : 2 / 6
    if (mr.kind === 'fixed-count' && mr.totalRolls > 0) {
      const remRolls = Math.max(0, mr.totalRolls - firstAlreadyCounted)
      dmg += remRolls * hitRate * mr.bonusPerHit
    } else if (mr.kind === 'while-success') {
      dmg += (hitRate / Math.max(0.2, 1 - hitRate)) * mr.bonusPerHit
    }
  }
  if (sp.bonusPerEnergyType && diceList?.length) {
    // 計算該組能量骰每次擲出該屬性的期望顆數
    let expectedPips = 0
    for (const d of diceList) {
      const faces = [d.male, d.female, d.single1, d.single2, ...(d.dual1 || []), ...(d.dual2 || [])]
      expectedPips += faces.filter((t) => t === sp.bonusPerEnergyType.type).length / 6
    }
    dmg += expectedPips * sp.bonusPerEnergyType.amount
  }

  let util = 0
  if (defenderHp > 0 && dmg >= defenderHp) util += 52 // 斬殺加權
  if (res.heal > 0 && attackerHp < attackerMaxHp) {
    util += Math.min(res.heal, attackerMaxHp - attackerHp) * 0.85
  }
  if (res.shieldReduction > 0) util += Math.min(res.shieldReduction, 50) * 0.7
  if (res.sealMove) util += 18
  if (res.effectsToAdd.includes('invincible')) util += 24
  if (res.effectsToAdd.includes('shield') && !res.shieldReduction) util += 10
  if (res.effectsToAdd.includes('disrupt') && !sp.energyOppDelta) util += 10
  if (sp.energySelfDelta > 0) util += sp.energySelfDelta * 12
  if (sp.energySelfDelta < 0) util += sp.energySelfDelta * 10
  if (sp.energyOppDelta < 0) util += Math.abs(sp.energyOppDelta) * 14

  let selfPenalty = res.selfDamage * 0.8
  // 若自傷會導致自己昏厥而無法擊倒對手，給予大幅懲罰
  if (res.selfDamage > 0 && res.selfDamage >= attackerHp && (defenderHp <= 0 || dmg < defenderHp)) {
    selfPenalty += 65
  }

  return dmg + util - selfPenalty
}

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
 * CPU 自動選擇最佳招式（考量能量骰成功率、期待傷害、連擲/能量加傷、弱點、擊殺斬殺、自傷風險、進化與封鎖/回復價值）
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
  let bestScore = -9999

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

    const successProb = estimateMoveSuccessRate(diceList, mv.cost || [])
    if (successProb <= 0.02) {
      if (-10 > bestScore) {
        bestScore = -10
        bestMove = mv
      }
      continue
    }

    const orientKeys = fixedOrientKey ? [fixedOrientKey] : ORIENTATIONS.map((o) => o.key)
    let avgValue = 0
    for (const ok of orientKeys) {
      avgValue += scoreMoveOrientation({
        mv,
        orientKey: ok,
        attackerDisplay,
        defenderDisplay,
        defenderHp,
        attackerHp,
        attackerMaxHp,
        diceList,
      })
    }
    avgValue /= orientKeys.length

    const score = successProb * avgValue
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

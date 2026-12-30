/**
 * 解析實際 Plakoro 招式卡在特定角色骰方向下的效果
 */
export function resolveMoveOutcome(move, orientKey, attackerType, defenderWeakness) {
  const effectText = move?.orientations?.[orientKey] || '僅基礎傷害'
  let damage = Number(move?.damage || 0)
  let heal = 0
  let selfDamage = 0
  let bonusLabel = ''
  const effectsToAdd = []

  // 解析「傷害 +XX」
  for (const m of effectText.matchAll(/傷害\s*\+\s*(\d+)/g)) {
    damage += Number(m[1])
  }

  // 解析「回復 XX HP」
  for (const m of effectText.matchAll(/回復\s*(\d+)\s*HP/g)) {
    heal += Number(m[1])
  }

  // 解析「自己受到 XX 傷害」
  for (const m of effectText.matchAll(/自己受到\s*(\d+)\s*傷害/g)) {
    selfDamage += Number(m[1])
  }

  // 弱點 +20 判定（若招式文字含「無視弱點」則不加）
  const ignoreWeak = effectText.includes('無視弱點') || (move?.note || '').includes('無視弱點')
  if (!ignoreWeak && damage > 0 && attackerType && defenderWeakness && attackerType === defenderWeakness) {
    damage += 20
    bonusLabel = '弱點 +20'
  }

  const sealMove = effectText.includes('封鎖') && effectText.includes('招式')

  if (effectText.includes('無敵') || effectText.includes('不會受到傷害') || effectText.includes('免受')) {
    effectsToAdd.push('invincible')
  }
  if (effectText.includes('減傷') || effectText.includes('減少') || effectText.includes('屏障')) {
    effectsToAdd.push('shield')
  }
  if (!sealMove && (effectText.includes('封鎖') || effectText.includes('不能擲') || effectText.includes('-1') || effectText.includes('-2'))) {
    effectsToAdd.push('disrupt')
  }

  return {
    damage,
    heal,
    selfDamage,
    bonusLabel,
    effectText,
    sealMove,
    effectsToAdd,
  }
}

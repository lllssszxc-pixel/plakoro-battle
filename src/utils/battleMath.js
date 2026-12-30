/**
 * 解析實際 Plakoro 招式卡在特定角色骰方向下的效果（同時套用常駐效果 alwaysEffect 與方向效果）
 */
export function resolveMoveOutcome(move, orientKey, attackerType, defenderWeakness) {
  const alwaysEffect = (move?.alwaysEffect || '').trim()
  const orientText = (move?.orientations?.[orientKey] || '僅基礎傷害').trim()
  const combinedParts = []
  if (alwaysEffect) combinedParts.push(alwaysEffect)
  if (orientText && orientText !== '僅基礎傷害' && orientText !== alwaysEffect) {
    combinedParts.push(orientText)
  }
  const effectText = combinedParts.length ? combinedParts.join(' / ') : '僅基礎傷害'

  let damage = Number(move?.damage || 0)
  let heal = 0
  let selfDamage = 0
  let shieldReduction = 0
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

  // 解析「受到的傷害 -XX」（例如縮入殼中 -20、岩石壁 -30、屏障 -20/-30）
  for (const m of effectText.matchAll(/受到的傷害\s*-\s*(\d+)/g)) {
    shieldReduction += Number(m[1])
  }

  // 若為「不會因這個招式受到傷害」之類的自傷免疫
  if (effectText.includes('不會因這個招式受到傷害')) {
    selfDamage = 0
  }

  // 弱點 +20 判定（若招式文字含「無視弱點」則不加）
  const ignoreWeak = effectText.includes('無視弱點') || alwaysEffect.includes('無視弱點')
  if (!ignoreWeak && damage > 0 && attackerType && defenderWeakness && attackerType === defenderWeakness) {
    damage += 20
    bonusLabel = '弱點 +20'
  }

  const sealMove = effectText.includes('封鎖') && effectText.includes('招式')

  if (effectText.includes('無敵') || effectText.includes('不會受到傷害') || effectText.includes('免受')) {
    effectsToAdd.push('invincible')
  }
  if (shieldReduction > 0 || effectText.includes('減傷') || effectText.includes('屏障')) {
    effectsToAdd.push('shield')
  }
  if (!sealMove && (effectText.includes('封鎖') || effectText.includes('不能擲') || effectText.includes('能量骰子數量 -'))) {
    effectsToAdd.push('disrupt')
  }

  return {
    damage,
    heal,
    selfDamage,
    shieldReduction,
    bonusLabel,
    effectText,
    alwaysEffect,
    sealMove,
    effectsToAdd,
  }
}

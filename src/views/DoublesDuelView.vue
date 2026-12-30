<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS, STANDARD_HP, EFFECT_LABELS } from '../data/fighters'
import { resolveMoveOutcome } from '../utils/battleMath'
import {
  isEvoMoveLocked,
  getDisplayFighter,
  getNextStageInfo,
  getNextStageName,
  isEvoFailureExtraTurn,
  getStageLabel,
  getMoveCooldownKey,
} from '../utils/evolution'
import { useI18n } from '../i18n'
import { useNavigation } from '../composables/useNavigation'
import { useStore } from '../composables/useStore'
import { useSound } from '../composables/useSound'
import ViewHeader from '../components/ViewHeader.vue'
import FighterFigure from '../components/FighterFigure.vue'
import TypeBadge from '../components/TypeBadge.vue'
import FighterPickerModal from '../components/FighterPickerModal.vue'
import MoveCardModal from '../components/MoveCardModal.vue'
import SealMoveModal from '../components/SealMoveModal.vue'

const SELECTABLE_FIGHTERS = FIGHTERS.filter((f) => f.series !== 'evolution')

const { t, pickText } = useI18n()
const { navigate } = useNavigation()
const { showToast } = useStore()
const { playClick, playRoll, playEvolve } = useSound()

const phase = ref('secret') // 'secret' | 'battle' | 'finished'
const firstPlayer = ref('A') // 'A' | 'B'
const secretSide = ref('A')
const secretRevealed = ref(true)
const allowSwitch = ref(false)

function makeCharSlot(fighter, autoCollapse = false) {
  return {
    uid: `${fighter.id}-${Math.random().toString(36).slice(2, 7)}`,
    fighter,
    useEvoSet: false,
    evoStage: 0,
    lastUsedMove: '',
    sealedMove: '',
    movesCollapsed: autoCollapse,
    hp: STANDARD_HP,
    maxHp: STANDARD_HP,
    ko: false,
    turnsTaken: 0,
    actionNum: 1,
    owner: 'A',
    baseMoves: [0, 1, 2, 3].filter((i) => i < fighter.moves.length),
    evo1Moves: fighter.canEvolve ? [0, 1, 2, 3] : [],
    evo2Moves: fighter.canEvolve ? [0, 1, 2, 3] : [],
    effects: [], // { kind, vsNum }
  }
}

function unitDisplay(unit) {
  if (!unit) return null
  return getDisplayFighter(unit.fighter, unit.evoStage || 0)
}

function unitMovesByStage(unit, stage) {
  if (!unit) return []
  if (stage === 1 && unit.fighter.evolutionLine?.[0]) {
    const mvs = unit.fighter.evolutionLine[0].moves
    return unit.evo1Moves.map((i) => mvs[i]).filter(Boolean)
  }
  if (stage === 2 && unit.fighter.evolutionLine?.[1]) {
    const mvs = unit.fighter.evolutionLine[1].moves
    return unit.evo2Moves.map((i) => mvs[i]).filter(Boolean)
  }
  return unit.baseMoves.map((i) => unit.fighter.moves[i]).filter(Boolean)
}

function isUnitMoveOnCooldown(unit, move) {
  const key = getMoveCooldownKey(move)
  return Boolean(unit && key && key === unit.lastUsedMove)
}

function isUnitMoveSealed(unit, move) {
  const key = getMoveCooldownKey(move)
  return Boolean(unit && key && key === unit.sealedMove)
}

function isUnitMoveBlocked(unit, move) {
  return isUnitMoveOnCooldown(unit, move) || isUnitMoveSealed(unit, move)
}

function allUnitMovesBlocked(unit) {
  const list = getActiveMoves(unit)
  return list.length > 0 && list.every((mv) => isUnitMoveBlocked(unit, mv))
}

function skipUnitCooldownTurn(unit) {
  if (phase.value !== 'battle' || unit.actionNum !== currentActionNum.value) return
  unit.lastUsedMove = ''
  unit.sealedMove = ''
  logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號 所有招式無法使用，跳過回合`)
  showToast('已跳過回合，下回合招式恢復使用')
  advanceTurn()
}

const slotsA = ref([null, null])
const slotsB = ref([null, null])

const pickerTargetIdx = ref(null)
const currentActionNum = ref(1) // 1 -> 2 -> 3 -> 4 -> 1...
const roundNo = ref(1)
const declaredTargetNum = ref(null)
const zoomedMove = ref(null) // { unit, move }
const sealPrompt = ref(null) // { attackerNum, targetNum, attackerOwner }
const logOpen = ref(false)
const winnerText = ref('')
const logs = ref([])

const activeSlotsRef = () => (secretSide.value === 'A' ? slotsA : slotsB)
const currentSlots = computed(() => (secretSide.value === 'A' ? slotsA.value : slotsB.value))

const allUnits = computed(() => [...slotsA.value, ...slotsB.value].filter(Boolean))
const orderedUnits = computed(() => [...allUnits.value].sort((a, b) => a.actionNum - b.actionNum))
const activeUnit = computed(() => allUnits.value.find((u) => u.actionNum === currentActionNum.value))

function actionNumbersFor(side) {
  return side === firstPlayer.value ? [1, 3] : [2, 4]
}

function randomizeFirst() {
  firstPlayer.value = Math.random() < 0.5 ? 'A' : 'B'
  playClick()
  showToast(`抽籤結果：${firstPlayer.value === 'A' ? t('trainerA') : t('trainerB')} 先攻（1號・3號）！`)
}

function openPicker(idx) {
  pickerTargetIdx.value = idx
}

function onSelectFighter(fighter) {
  if (pickerTargetIdx.value === null) return
  activeSlotsRef().value[pickerTargetIdx.value] = makeCharSlot(fighter)
  pickerTargetIdx.value = null
  playClick()
}

function setSlotEvoSet(slot, val) {
  if (!slot?.fighter?.canEvolve) return
  slot.useEvoSet = val
  if (!val) {
    const filtered = slot.baseMoves.filter((i) => {
      const mv = slot.fighter.moves[i]
      return mv && !mv.isEvolutionCard
    })
    slot.baseMoves = filtered.length ? filtered : [0]
  }
  playClick()
  showToast(val ? '已啟用進化套組！請同時選擇一階／完全進化的招式（各最多 4 張）' : '已關閉進化套組，僅移除「進化！」招式卡')
}

function swapOrderSetup() {
  const r = activeSlotsRef()
  if (!r.value[0] && !r.value[1]) return
  r.value = [r.value[1], r.value[0]]
  playClick()
}

function toggleMove(slot, stageKey, mIdx) {
  if (stageKey === 'baseMoves') {
    const mv = slot.fighter.moves[mIdx]
    if (isEvoMoveLocked(mv, slot.useEvoSet)) {
      showToast('請先選擇「使用進化套組」才能勾選「進化！」招式卡')
      return
    }
  }
  const arr = slot[stageKey]
  if (arr.includes(mIdx)) {
    if (arr.length <= 1) return
    slot[stageKey] = arr.filter((i) => i !== mIdx)
  } else {
    if (arr.length >= 4) {
      showToast('每階段最多選 4 張招式卡')
      return
    }
    slot[stageKey] = [...arr, mIdx].sort((a, b) => a - b)
  }
}

function randomFillCurrent() {
  const pool = [...SELECTABLE_FIGHTERS].sort(() => Math.random() - 0.5)
  activeSlotsRef().value = [makeCharSlot(pool[0], true), makeCharSlot(pool[1], true)]
  playClick()
  showToast(`已為 ${secretSide.value === 'A' ? t('trainerA') : t('trainerB')} 隨機暗選 2 隻寶可夢`)
}

function confirmSecretSide() {
  if (!activeSlotsRef().value.every(Boolean)) {
    showToast('請先選滿 2 隻寶可夢')
    return
  }
  if (secretSide.value === 'A') {
    slotsA.value.forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    secretSide.value = 'B'
    secretRevealed.value = false
    showToast('玩家 A 已完成暗選！請交給玩家 B')
    return
  }
  slotsB.value.forEach((s) => {
    if (s) s.movesCollapsed = true
  })
  startBattle()
}

function startBattle() {
  const numsA = actionNumbersFor('A')
  const numsB = actionNumbersFor('B')
  slotsA.value.forEach((s, i) => {
    s.owner = 'A'
    s.actionNum = numsA[i]
    s.hp = STANDARD_HP
    s.maxHp = STANDARD_HP
    s.ko = false
    s.evoStage = 0
    s.lastUsedMove = ''
    s.sealedMove = ''
    s.turnsTaken = 0
    s.effects = []
  })
  slotsB.value.forEach((s, i) => {
    s.owner = 'B'
    s.actionNum = numsB[i]
    s.hp = STANDARD_HP
    s.maxHp = STANDARD_HP
    s.ko = false
    s.evoStage = 0
    s.lastUsedMove = ''
    s.sealedMove = ''
    s.turnsTaken = 0
    s.effects = []
  })
  currentActionNum.value = 1
  roundNo.value = 1
  declaredTargetNum.value = null
  sealPrompt.value = null
  winnerText.value = ''
  logs.value = [
    `雙打開打！${firstPlayer.value === 'A' ? '玩家 A' : '玩家 B'} 先攻（1・3號）。首回合 1・2・3號 為 2 顆能量骰，只有 4號 滿骰 3 顆！`,
  ]
  phase.value = 'battle'
}

// 雙打特殊能量骰規則：1・2・3 號各自首回合減 1（2 顆），只有 4 號首回合滿骰（3 顆）；每進化一階段 +1 顆
function diceCountFor(unit) {
  if (!unit) return 0
  const base = unit.turnsTaken === 0 && unit.actionNum !== 4 ? 2 : 3
  return base + (unit.evoStage || 0)
}

function getActiveMoves(unit) {
  if (!unit) return []
  return unitMovesByStage(unit, unit.evoStage || 0)
}

function canBeTargeted(unit) {
  return Boolean(phase.value === 'battle' && activeUnit.value && unit && unit.owner !== activeUnit.value.owner && !unit.ko)
}

function selectTarget(unit) {
  if (!canBeTargeted(unit)) return
  declaredTargetNum.value = unit.actionNum
  playClick()
  showToast(`已鎖定目標：${unit.actionNum}號 ${pickText(unitDisplay(unit).name)}`)
}

function openMoveCard(unit, move) {
  if (phase.value !== 'battle' || sealPrompt.value || unit.actionNum !== currentActionNum.value) return
  if (isUnitMoveSealed(unit, move)) {
    showToast(`「${move.name}」已被對手封鎖，本回合無法使用！`)
    return
  }
  if (isUnitMoveOnCooldown(unit, move)) {
    showToast(`「${move.name}」上一回合剛使用過，本回合冷卻中！`)
    return
  }
  if (!move.isEvolutionCard && !declaredTargetNum.value) {
    showToast('請先點選敵方寶可夢欄位「宣言攻擊目標」！')
    return
  }
  playClick()
  zoomedMove.value = { unit, move }
}

function advanceTurn() {
  if (activeUnit.value) {
    activeUnit.value.turnsTaken += 1
    activeUnit.value.sealedMove = ''
  }
  let nextNum = currentActionNum.value
  for (let s = 0; s < 4; s++) {
    nextNum = (nextNum % 4) + 1
    if (nextNum === 1) roundNo.value += 1
    const cand = allUnits.value.find((u) => u.actionNum === nextNum)
    if (cand && !cand.ko) {
      currentActionNum.value = nextNum
      break
    }
  }
  declaredTargetNum.value = null
}

function checkKo(unit) {
  if (unit.hp > 0) return
  unit.hp = 0
  unit.ko = true
  unit.effects = []
  unit.lastUsedMove = ''
  unit.sealedMove = ''

  // 若目標被擊倒，任何綁定「針對該行動號碼」的下回合效果直接失效！
  allUnits.value.forEach((u) => {
    const before = u.effects.length
    u.effects = u.effects.filter((e) => e.vsNum !== unit.actionNum)
    if (u.effects.length < before) {
      logs.value.unshift(`效果失效！因 ${unit.actionNum}號 已倒下，針對 ${unit.actionNum}號 的保護／干擾效果直接解除。`)
    }
  })

  const aAlive = slotsA.value.some((u) => u && !u.ko)
  const bAlive = slotsB.value.some((u) => u && !u.ko)
  if (!aAlive || !bAlive) {
    phase.value = 'finished'
    winnerText.value = !aAlive ? `${t('trainerB')} 獲勝！` : `${t('trainerA')} 獲勝！`
    logs.value.unshift(`雙打結束：${winnerText.value}`)
  }
}

function handleMoveFail() {
  const { unit, move } = zoomedMove.value
  zoomedMove.value = null
  if (unit) unit.lastUsedMove = ''
  logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號「${move.name}」能量不夠，招式失敗！`)
  showToast('能量不夠，招式失敗！回合結束')
  advanceTurn()
}

function handleEvolveSuccess(payload) {
  const { unit, move } = zoomedMove.value || {}
  zoomedMove.value = null
  if (!unit) return
  const nextEv = getNextStageInfo(unit.fighter, unit.evoStage || 0)
  if (!nextEv) return
  const nextName = getNextStageName(unit.fighter, unit.evoStage || 0, pickText)
  unit.evoStage = (unit.evoStage || 0) + 1
  unit.maxHp = nextEv.maxHp
  unit.hp = Math.min(nextEv.maxHp, unit.hp + 30)
  unit.lastUsedMove = getMoveCooldownKey(move)
  unit.sealedMove = ''

  playEvolve()
  const orientLabel = payload?.orient?.label || '未指定'
  if (payload?.extraTurn) {
    unit.turnsTaken += 1
    logs.value.unshift(
      `R${roundNo.value}｜${unit.actionNum}號 進化成功成為「${nextName}」（HP +30，上限 ${nextEv.maxHp}，能量骰 +1），並擲出【${orientLabel}】→ 再進行一個回合！`
    )
    showToast(`進化成功！${nextName}（擲出站立，再行動一回合！）`)
    return
  }

  logs.value.unshift(
    `R${roundNo.value}｜${unit.actionNum}號 進化成功！成為「${nextName}」（HP +30，上限 ${nextEv.maxHp}，能量骰 +1，擲出【${orientLabel}】結束回合）。`
  )
  showToast(`進化成功！${nextName}（HP +30、能量骰 +1）`)
  advanceTurn()
}

function handleOrientationSelect(orient) {
  const { unit, move } = zoomedMove.value
  zoomedMove.value = null
  playRoll()

  if (unit) unit.lastUsedMove = getMoveCooldownKey(move)

  if (move.isEvolutionCard) {
    if (unit) unit.sealedMove = ''
    if (isEvoFailureExtraTurn(move, orient.key)) {
      unit.turnsTaken += 1
      logs.value.unshift(
        `R${roundNo.value}｜${unit.actionNum}號「進化！」未擲出進化符號，但擲出【${orient.label}】→ 再進行一個回合！`
      )
      showToast('進化失敗，但擲出站立！可再進行一回合')
      return
    }
    logs.value.unshift(
      `R${roundNo.value}｜${unit.actionNum}號「進化！」未擲出進化符號，擲出【${orient.label}】→ 進化失敗（結束回合）`
    )
    showToast('進化失敗，回合結束')
    advanceTurn()
    return
  }

  const target = allUnits.value.find((u) => u.actionNum === declaredTargetNum.value)
  if (!target) return

  const atkDisplay = unitDisplay(unit)
  const tgtDisplay = unitDisplay(target)
  const res = resolveMoveOutcome(move, orient.key, move.type || atkDisplay.type, tgtDisplay.weakness)
  const blocked = target.effects.some((e) => e.kind === 'invincible' && e.vsNum === unit.actionNum)
  const shielded = target.effects.some((e) => e.kind === 'shield' && e.vsNum === unit.actionNum)

  let dmg = blocked ? 0 : res.damage
  if (!blocked && shielded) dmg = Math.max(0, dmg - 15)
  target.hp = Math.max(0, target.hp - dmg)

  if (res.heal > 0) unit.hp = Math.min(unit.maxHp, unit.hp + res.heal)
  if (res.selfDamage > 0) unit.hp = Math.max(0, unit.hp - res.selfDamage)

  // 「下個對手的回合」效果僅針對被攻擊的那個號碼生效
  res.effectsToAdd.forEach((kind) => {
    if (kind === 'invincible' || kind === 'shield') {
      unit.effects = unit.effects.filter((e) => !(e.kind === kind && e.vsNum === target.actionNum))
      unit.effects.push({ kind, vsNum: target.actionNum })
    } else {
      target.effects.push({ kind, vsNum: unit.actionNum })
    }
  })

  logs.value.unshift(
    `R${roundNo.value}｜${unit.actionNum}號→${target.actionNum}號「${move.name}」【${orient.label}】造成 ${dmg} 傷${blocked ? '〔無敵免疫！〕' : ''}${res.bonusLabel ? `（${res.bonusLabel}）` : ''}`
  )

  checkKo(target)
  target.effects = target.effects.filter((e) => e.vsNum !== unit.actionNum)
  if (phase.value === 'battle' && res.sealMove && !target.ko && target.hp > 0) {
    sealPrompt.value = {
      attackerNum: unit.actionNum,
      targetNum: target.actionNum,
      attackerOwner: unit.owner,
    }
    showToast('封鎖效果發動！請選擇要封鎖的對手招式')
    return
  }
  if (phase.value === 'battle') advanceTurn()
}

const sealTargetUnit = computed(() =>
  sealPrompt.value ? allUnits.value.find((u) => u.actionNum === sealPrompt.value.targetNum) || null : null
)

function onSealSelect(mv) {
  const info = sealPrompt.value
  sealPrompt.value = null
  if (!info) return
  const target = allUnits.value.find((u) => u.actionNum === info.targetNum)
  if (target) target.sealedMove = getMoveCooldownKey(mv)
  playClick()
  logs.value.unshift(
    `R${roundNo.value}｜${info.attackerNum}號 封鎖了 ${info.targetNum}號 的「${mv.name}」！（下回合禁用）`
  )
  showToast(`已封鎖對手招式「${mv.name}」！`)
  advanceTurn()
}

function onSealSkip() {
  const info = sealPrompt.value
  sealPrompt.value = null
  if (!info) return
  showToast('無可封鎖招式，結束回合')
  advanceTurn()
}

function adjustHp(unit, delta) {
  unit.hp = Math.max(0, Math.min(unit.maxHp, unit.hp + delta))
  checkKo(unit)
}

function resetSecret() {
  slotsA.value = [null, null]
  slotsB.value = [null, null]
  secretSide.value = 'A'
  secretRevealed.value = true
  zoomedMove.value = null
  sealPrompt.value = null
  declaredTargetNum.value = null
  phase.value = 'secret'
}
</script>

<template>
  <main class="view-shell" :class="{ 'tabletop-shell': phase !== 'secret' }">
    <!-- 2 位玩家暗選設定 -->
    <template v-if="phase === 'secret'">
      <ViewHeader
        :title="`${t('modeDuel')} · ${t('formatDoubles')}`"
        subtitle="2 位玩家各選 2 隻寶可夢（先攻 1・3號，後攻 2・4號）｜首回合 1・2・3號 2 顆骰，只有 4號 滿骰 3 顆｜上下反向對戰"
      >
        <template #actions>
          <button type="button" class="btn btn-secondary" @click="navigate('duel')">
            ← {{ t('duelBackToHub') }}
          </button>
        </template>
      </ViewHeader>

      <div class="panel setup-toolbar">
        <div class="rule-row">
          <span class="pill pill-dark mono">HP 固定 120</span>
          <span class="toolbar-lbl">先攻：</span>
          <div class="segmented">
            <button type="button" :class="{ active: firstPlayer === 'A' }" @click="firstPlayer = 'A'">玩家 A（1・3號）</button>
            <button type="button" :class="{ active: firstPlayer === 'B' }" @click="firstPlayer = 'B'">玩家 B（2・4號）</button>
          </div>
          <button type="button" class="mini-btn" @click="randomizeFirst">隨機</button>
          <span class="toolbar-lbl">替換：</span>
          <div class="segmented">
            <button type="button" :class="{ active: !allowSwitch }" @click="allowSwitch = false">不可替換</button>
            <button type="button" :class="{ active: allowSwitch }" @click="allowSwitch = true">可替換</button>
          </div>
        </div>
        <button type="button" class="btn btn-secondary" @click="randomFillCurrent">隨機暗選 2 隻</button>
      </div>

      <section class="panel secret-card">
        <div class="secret-head">
          <div>
            <h2>暗選 2 隻寶可夢（目前輪到：{{ secretSide === 'A' ? t('trainerA') : t('trainerB') }}）</h2>
            <p class="secret-sub">
              你的兩隻寶可夢行動號碼為：<strong>{{ actionNumbersFor(secretSide).join('號 & ') }}號</strong>。各選 4 張招式卡（進化組兩階段各 4 張）。
            </p>
          </div>
          <div class="head-btns">
            <button type="button" class="mini-btn" @click="swapOrderSetup">互換號碼</button>
            <button type="button" class="btn btn-secondary" @click="secretRevealed = !secretRevealed">
              {{ secretRevealed ? '隱藏畫面交給對方' : '顯示選擇畫面' }}
            </button>
          </div>
        </div>

        <div v-if="!secretRevealed" class="secret-cover">
          <p><strong>玩家 A 已完成 2 隻暗選！</strong>請交給 <strong>玩家 B</strong> 後點擊顯示。</p>
          <button type="button" class="btn btn-lime" @click="secretRevealed = true">我是玩家 B，開始暗選</button>
        </div>

        <template v-else>
          <div class="pair-grid">
            <article v-for="(slot, idx) in currentSlots" :key="idx" class="slot-card">
              <div class="slot-top">
                <span class="num-badge mono">{{ actionNumbersFor(secretSide)[idx] }}號</span>
                <span class="slot-role">{{ idx === 0 ? '前順位寶可夢' : '後順位寶可夢' }}</span>
              </div>

              <button v-if="!slot" type="button" class="empty-pick" @click="openPicker(idx)">+ 暗選寶可夢 {{ idx + 1 }}</button>
              <div v-else class="filled-slot">
                <div class="filled-head">
                  <FighterFigure :fighter="slot.fighter" :size="56" />
                  <div class="filled-meta">
                    <div class="code-sm mono">{{ slot.fighter.code }}</div>
                    <div class="filled-name">{{ pickText(slot.fighter.name) }}</div>
                    <div class="badge-row">
                      <TypeBadge :type-id="slot.fighter.type" compact />
                      <span class="code-sm">弱</span>
                      <TypeBadge :type-id="slot.fighter.weakness" compact />
                    </div>
                  </div>
                  <button type="button" class="mini-btn" @click="openPicker(idx)">更換</button>
                </div>

                <div v-if="slot.movesCollapsed" class="collapsed-summary">
                  <div class="sum-row">
                    <span class="sum-lbl">已選招式：</span>
                    <div class="sum-pills">
                      <span v-for="mv in unitMovesByStage(slot, 0)" :key="mv.code || mv.name" class="sum-chip">
                        {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                        <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                      </span>
                    </div>
                  </div>
                  <div v-if="slot.useEvoSet && slot.fighter.evolutionLine?.[0]" class="sum-row">
                    <span class="sum-lbl evo">一階「{{ slot.fighter.evolutionLine[0].name }}」：</span>
                    <div class="sum-pills">
                      <span v-for="mv in unitMovesByStage(slot, 1)" :key="mv.code || mv.name" class="sum-chip evo">
                        {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                        <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                      </span>
                    </div>
                  </div>
                  <div v-if="slot.useEvoSet && slot.fighter.evolutionLine?.[1]" class="sum-row">
                    <span class="sum-lbl evo">完全「{{ slot.fighter.evolutionLine[1].name }}」：</span>
                    <div class="sum-pills">
                      <span v-for="mv in unitMovesByStage(slot, 2)" :key="mv.code || mv.name" class="sum-chip evo">
                        {{ mv.name }} <em class="mono">{{ mv.damage }}</em>
                      </span>
                    </div>
                  </div>
                  <button type="button" class="mini-btn edit-moves-btn" @click="slot.movesCollapsed = false">
                    編輯招式
                  </button>
                </div>

                <template v-else>
                  <div v-if="slot.fighter.canEvolve" class="evo-toggle-box">
                    <div class="evo-toggle-copy">
                      <strong>是否使用進化套組？</strong>
                      <small>全部招式（含 ESW）皆可選；只有「進化！」需開啟才能勾選</small>
                    </div>
                    <div class="segmented mini-seg">
                      <button type="button" :class="{ active: !slot.useEvoSet }" @click="setSlotEvoSet(slot, false)">
                        不使用
                      </button>
                      <button type="button" :class="{ active: slot.useEvoSet }" @click="setSlotEvoSet(slot, true)">
                        使用
                      </button>
                    </div>
                  </div>

                  <div class="sub-cfg">
                    <div class="cfg-lbl">基礎招式卡（{{ slot.baseMoves.length }}/4）：</div>
                    <div class="chip-row">
                      <button
                        v-for="(mv, mIdx) in slot.fighter.moves"
                        :key="mv.code || mv.name"
                        type="button"
                        class="move-chip"
                        :class="{
                          active: slot.baseMoves.includes(mIdx),
                          'is-evo-card': mv.isEvolutionCard,
                          'is-locked': isEvoMoveLocked(mv, slot.useEvoSet),
                        }"
                        @click="toggleMove(slot, 'baseMoves', mIdx)"
                      >
                        {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                        <span class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
                      </button>
                    </div>
                  </div>

                  <div v-if="slot.useEvoSet && slot.fighter.evolutionLine?.[0]" class="sub-cfg evo-box">
                    <div class="cfg-lbl">
                      一階進化（{{ slot.fighter.evolutionLine[0].name }}，{{ slot.evo1Moves.length }}/4）：
                    </div>
                    <div class="chip-row">
                      <button
                        v-for="(mv, mIdx) in slot.fighter.evolutionLine[0].moves"
                        :key="mv.code || mv.name"
                        type="button"
                        class="move-chip"
                        :class="{ active: slot.evo1Moves.includes(mIdx), 'is-evo-card': mv.isEvolutionCard }"
                        @click="toggleMove(slot, 'evo1Moves', mIdx)"
                      >
                        {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                        <span class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
                      </button>
                    </div>
                  </div>

                  <div v-if="slot.useEvoSet && slot.fighter.evolutionLine?.[1]" class="sub-cfg evo-box">
                    <div class="cfg-lbl">
                      完全進化（{{ slot.fighter.evolutionLine[1].name }}，{{ slot.evo2Moves.length }}/4）：
                    </div>
                    <div class="chip-row">
                      <button
                        v-for="(mv, mIdx) in slot.fighter.evolutionLine[1].moves"
                        :key="mv.code || mv.name"
                        type="button"
                        class="move-chip"
                        :class="{ active: slot.evo2Moves.includes(mIdx) }"
                        @click="toggleMove(slot, 'evo2Moves', mIdx)"
                      >
                        {{ mv.name }} <span class="mono">{{ mv.damage }}</span>
                      </button>
                    </div>
                  </div>

                  <button type="button" class="btn btn-primary btn-sm collapse-done-btn" @click="slot.movesCollapsed = true">
                    ✓ 確認招式並收合
                  </button>
                </template>
              </div>
            </article>
          </div>

          <div class="secret-footer">
            <button type="button" class="btn btn-lime" @click="confirmSecretSide">
              {{ secretSide === 'A' ? '確認暗選，交給玩家 B →' : '雙方完成暗選，同時翻開開打！' }}
            </button>
          </div>
        </template>
      </section>
    </template>

    <!-- 上下反向 2 人雙打對戰畫面 -->
    <template v-else>
      <div class="tabletop-layout">
        <!-- 上方：玩家 B（旋轉 180°） -->
        <section class="panel player-half side-b is-flipped">
          <div class="half-head">
            <span class="p-name">{{ t('trainerB') }}</span>
            <span v-if="activeUnit?.owner === 'A' && !declaredTargetNum" class="pill pill-target-hint">點選敵方欄位鎖定目標</span>
          </div>

          <div class="dbl-pair">
            <article
              v-for="u in slotsB"
              :key="u.uid"
              class="unit-box"
              :class="{
                'is-acting': u.actionNum === currentActionNum && phase === 'battle',
                'is-selectable-target': canBeTargeted(u),
                'is-target': declaredTargetNum === u.actionNum,
                'is-ko': u.ko,
              }"
              @click="selectTarget(u)"
            >
              <div class="u-head">
                <span class="num-badge mono">{{ u.actionNum }}號</span>
                <span v-if="u.evoStage > 0" class="pill pill-evo">{{ getStageLabel(u.evoStage) }}</span>
                <span class="pill" :class="diceCountFor(u) === 2 ? 'pill-warn' : 'pill-soft'">{{ diceCountFor(u) }}骰</span>
                <span v-if="declaredTargetNum === u.actionNum" class="pill tgt-pill">✓ 攻擊目標</span>
              </div>

              <div class="u-core">
                <FighterFigure :fighter="unitDisplay(u)" :size="48" />
                <div class="u-meta">
                  <strong>{{ pickText(unitDisplay(u).name) }}</strong>
                  <div class="hp-bar-track"><div class="hp-bar-fill b" :style="{ width: `${(u.hp / u.maxHp) * 100}%` }" /></div>
                  <div class="hp-row">
                    <span class="mono">{{ u.ko ? 'KO' : `${u.hp}/${u.maxHp}` }}</span>
                    <div class="mini-hp">
                      <button type="button" @click.stop="adjustHp(u, -10)">-10</button>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="u.effects.length" class="eff-row">
                <span v-for="(e, ei) in u.effects" :key="ei" class="pill pill-info">{{ EFFECT_LABELS[e.kind] }}→{{ e.vsNum }}號</span>
              </div>

              <template v-if="u.actionNum === currentActionNum && !u.ko && phase === 'battle'">
                <div class="moves-grid">
                  <button
                    v-for="mv in getActiveMoves(u)"
                    :key="mv.code || mv.name"
                    type="button"
                    class="move-btn"
                    :class="{
                      'is-evo-btn': mv.isEvolutionCard,
                      'is-sealed': isUnitMoveSealed(u, mv),
                      'is-cooldown': !isUnitMoveSealed(u, mv) && isUnitMoveOnCooldown(u, mv),
                    }"
                    :disabled="!!sealPrompt || isUnitMoveBlocked(u, mv)"
                    @click.stop="openMoveCard(u, mv)"
                  >
                    <span>{{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}</span>
                    <span v-if="isUnitMoveSealed(u, mv)" class="seal-tag">已封鎖</span>
                    <span v-else-if="isUnitMoveOnCooldown(u, mv)" class="cd-tag">冷卻中</span>
                    <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
                  </button>
                </div>
                <button
                  v-if="!sealPrompt && allUnitMovesBlocked(u)"
                  type="button"
                  class="mini-btn cd-skip-btn"
                  @click.stop="skipUnitCooldownTurn(u)"
                >
                  所有招式無法使用，跳過回合
                </button>
              </template>
            </article>
          </div>
        </section>

        <!-- 中央行動順序條 -->
        <div class="mid-bar">
          <div class="order-pills">
            <span
              v-for="u in orderedUnits"
              :key="u.uid"
              class="ord-chip mono"
              :class="{ active: u.actionNum === currentActionNum && phase === 'battle', dead: u.ko }"
            >
              {{ u.actionNum }}號({{ u.owner }})
            </span>
          </div>
          <div class="mid-btns">
            <span v-if="phase === 'finished'" class="pill pill-lime">{{ winnerText }}</span>
            <button type="button" class="mini-btn" @click="logOpen = true">紀錄</button>
            <button type="button" class="mini-btn" @click="resetSecret">重來</button>
          </div>
        </div>

        <!-- 下方：玩家 A（正向 0°） -->
        <section class="panel player-half side-a">
          <div class="half-head">
            <span class="p-name">{{ t('trainerA') }}</span>
            <span v-if="activeUnit?.owner === 'B' && !declaredTargetNum" class="pill pill-target-hint">點選敵方欄位鎖定目標</span>
          </div>

          <div class="dbl-pair">
            <article
              v-for="u in slotsA"
              :key="u.uid"
              class="unit-box"
              :class="{
                'is-acting': u.actionNum === currentActionNum && phase === 'battle',
                'is-selectable-target': canBeTargeted(u),
                'is-target': declaredTargetNum === u.actionNum,
                'is-ko': u.ko,
              }"
              @click="selectTarget(u)"
            >
              <div class="u-head">
                <span class="num-badge mono">{{ u.actionNum }}號</span>
                <span v-if="u.evoStage > 0" class="pill pill-evo">{{ getStageLabel(u.evoStage) }}</span>
                <span class="pill" :class="diceCountFor(u) === 2 ? 'pill-warn' : 'pill-soft'">{{ diceCountFor(u) }}骰</span>
                <span v-if="declaredTargetNum === u.actionNum" class="pill tgt-pill">✓ 攻擊目標</span>
              </div>

              <div class="u-core">
                <FighterFigure :fighter="unitDisplay(u)" :size="48" />
                <div class="u-meta">
                  <strong>{{ pickText(unitDisplay(u).name) }}</strong>
                  <div class="hp-bar-track"><div class="hp-bar-fill a" :style="{ width: `${(u.hp / u.maxHp) * 100}%` }" /></div>
                  <div class="hp-row">
                    <span class="mono">{{ u.ko ? 'KO' : `${u.hp}/${u.maxHp}` }}</span>
                    <div class="mini-hp">
                      <button type="button" @click.stop="adjustHp(u, -10)">-10</button>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="u.effects.length" class="eff-row">
                <span v-for="(e, ei) in u.effects" :key="ei" class="pill pill-info">{{ EFFECT_LABELS[e.kind] }}→{{ e.vsNum }}號</span>
              </div>

              <template v-if="u.actionNum === currentActionNum && !u.ko && phase === 'battle'">
                <div class="moves-grid">
                  <button
                    v-for="mv in getActiveMoves(u)"
                    :key="mv.code || mv.name"
                    type="button"
                    class="move-btn"
                    :class="{
                      'is-evo-btn': mv.isEvolutionCard,
                      'is-sealed': isUnitMoveSealed(u, mv),
                      'is-cooldown': !isUnitMoveSealed(u, mv) && isUnitMoveOnCooldown(u, mv),
                    }"
                    :disabled="!!sealPrompt || isUnitMoveBlocked(u, mv)"
                    @click.stop="openMoveCard(u, mv)"
                  >
                    <span>{{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}</span>
                    <span v-if="isUnitMoveSealed(u, mv)" class="seal-tag">已封鎖</span>
                    <span v-else-if="isUnitMoveOnCooldown(u, mv)" class="cd-tag">冷卻中</span>
                    <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
                  </button>
                </div>
                <button
                  v-if="!sealPrompt && allUnitMovesBlocked(u)"
                  type="button"
                  class="mini-btn cd-skip-btn"
                  @click.stop="skipUnitCooldownTurn(u)"
                >
                  所有招式無法使用，跳過回合
                </button>
              </template>
            </article>
          </div>
        </section>
      </div>

      <div v-if="logOpen" class="modal-backdrop" @click.self="logOpen = false">
        <div class="modal-card log-modal">
          <h3>雙打對戰紀錄</h3>
          <div v-for="(line, i) in logs" :key="i" class="log-row">{{ line }}</div>
          <button type="button" class="btn btn-primary" @click="logOpen = false">{{ t('close') }}</button>
        </div>
      </div>
    </template>

    <FighterPickerModal
      :open="pickerTargetIdx !== null"
      :title="`暗選寶可夢（${secretSide === 'A' ? t('trainerA') : t('trainerB')} · ${actionNumbersFor(secretSide)[pickerTargetIdx ?? 0]}號）`"
      @close="pickerTargetIdx = null"
      @select="onSelectFighter"
    />

    <MoveCardModal
      :open="!!zoomedMove"
      :move="zoomedMove?.move"
      :fighter="zoomedMove ? unitDisplay(zoomedMove.unit) : null"
      :rotated="zoomedMove?.unit?.owner === 'B'"
      :next-stage-name="zoomedMove ? getNextStageName(zoomedMove.unit?.fighter, zoomedMove.unit?.evoStage || 0, pickText) : ''"
      @fail="handleMoveFail"
      @evolve-success="handleEvolveSuccess"
      @select-orientation="handleOrientationSelect"
      @cancel="zoomedMove = null"
    />

    <SealMoveModal
      :open="!!sealPrompt"
      :target-fighter="sealTargetUnit ? unitDisplay(sealTargetUnit) : null"
      :moves="sealTargetUnit ? getActiveMoves(sealTargetUnit) : []"
      :cooldown-move-key="sealTargetUnit?.lastUsedMove || ''"
      :rotated="sealPrompt?.attackerOwner === 'B'"
      @select="onSealSelect"
      @skip="onSealSkip"
    />
  </main>
</template>

<style scoped>
.setup-toolbar {
  padding: 12px 16px;
  margin-bottom: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.rule-row,
.head-btns {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.toolbar-lbl {
  font-size: 13px;
  font-weight: 800;
}
.mini-btn {
  padding: 5px 10px;
  border-radius: 8px;
  background: rgba(236, 234, 227, 0.96);
  font-size: 12px;
  font-weight: 800;
}
.secret-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.secret-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 10px;
}
.secret-head h2 {
  margin: 0;
  font-size: 19px;
  font-weight: 900;
}
.secret-sub {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--sub);
}
.secret-cover {
  padding: 46px 18px;
  text-align: center;
  background: var(--bg);
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.pair-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.slot-card {
  background: var(--bg);
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.slot-top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.num-badge {
  background: var(--ink-strong);
  color: var(--lime);
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
}
.slot-role {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sub);
}
.empty-pick {
  padding: 28px 10px;
  border: 1.5px dashed var(--line-strong);
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 800;
  color: var(--sub);
}
.filled-head {
  display: flex;
  align-items: center;
  gap: 10px;
}
.filled-meta {
  flex: 1;
  min-width: 0;
}
.code-sm {
  font-size: 10px;
  color: var(--sub);
  font-weight: 800;
}
.filled-name {
  font-size: 14.5px;
  font-weight: 900;
}
.badge-row {
  display: flex;
  gap: 4px;
  align-items: center;
}
.sub-cfg {
  margin-top: 8px;
}
.evo-box {
  background: #f4ecff;
  padding: 6px;
  border-radius: 8px;
}
.cfg-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: var(--sub);
  margin-bottom: 4px;
}
.evo-note {
  color: #6b33a8;
}
.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.move-chip {
  padding: 3px 6px;
  border-radius: 6px;
  font-size: 10.5px;
  font-weight: 700;
  background: #fff;
  border: 1px solid var(--line-strong);
  color: var(--sub);
}
.move-chip.active {
  background: var(--accent);
  border-color: #7ea813;
  color: var(--ink-strong);
}
.dice-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}
.dice-sel {
  font-size: 11px;
  padding: 3px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  background: #fff;
}
.dice-sel.evo {
  background: #f4ecff;
  border-color: #b48be0;
}
.sep {
  font-size: 11px;
  color: var(--sub);
}
.secret-footer {
  display: flex;
  justify-content: center;
}

/* Tabletop vertical flip */
.tabletop-shell {
  padding-top: 60px;
  padding-bottom: 44px;
  max-width: 820px;
}
.tabletop-layout {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.player-half {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.player-half.is-flipped {
  transform: rotate(180deg);
}
.player-half.side-a {
  background: linear-gradient(180deg, rgba(255, 194, 227, 0.45) 0%, rgba(255, 255, 255, 0.94) 50%);
}
.player-half.side-b {
  background: linear-gradient(180deg, rgba(169, 216, 245, 0.48) 0%, rgba(255, 255, 255, 0.94) 50%);
}
.half-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.p-name {
  font-size: 14px;
  font-weight: 900;
}
.borrow-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 800;
  background: var(--accent);
  padding: 3px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.dbl-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.unit-box {
  background: rgba(255, 255, 255, 0.92);
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.unit-box.is-acting {
  box-shadow: 0 0 0 3px var(--lime);
  border-color: var(--ink-strong);
}
.unit-box.is-target {
  box-shadow: 0 0 0 3px #e53935;
}
.unit-box.is-ko {
  opacity: 0.48;
}
.u-head {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.tgt-btn {
  margin-left: auto;
  font-size: 11px;
  padding: 3px 8px;
}
.u-core {
  display: flex;
  align-items: center;
  gap: 8px;
}
.u-meta {
  flex: 1;
  min-width: 0;
  font-size: 13px;
}
.hp-bar-track {
  height: 9px;
  background: var(--line);
  border-radius: 999px;
  overflow: hidden;
  margin-top: 4px;
}
.hp-bar-fill {
  height: 100%;
  transition: width 0.2s ease;
}
.hp-bar-fill.a {
  background: #e86ca5;
}
.hp-bar-fill.b {
  background: #4ca3dd;
}
.hp-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  margin-top: 3px;
}
.mini-hp {
  display: flex;
  gap: 4px;
}
.mini-hp button {
  padding: 2px 6px;
  border-radius: 5px;
  background: #ffe5e5;
  color: #9e2a2a;
  font-size: 10.5px;
  font-weight: 800;
}
.mini-hp button.evo-btn {
  background: #ede1ff;
  color: #5d2b99;
}
.eff-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.moves-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}
.move-btn {
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--bg);
  border: 1px solid var(--line-strong);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  font-weight: 800;
}
.move-btn:hover {
  background: var(--accent);
  border-color: var(--ink-strong);
}
.mv-dmg {
  color: #c62828;
  font-weight: 900;
}
.mid-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.order-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.ord-chip {
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  font-size: 11px;
  font-weight: 900;
}
.ord-chip.active {
  background: var(--lime);
  color: var(--lime-ink);
}
.ord-chip.dead {
  opacity: 0.4;
  text-decoration: line-through;
}
.mid-btns {
  display: flex;
  gap: 6px;
  align-items: center;
}
.log-modal {
  padding: 20px;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.log-modal h3 {
  margin: 0;
}
.log-row {
  font-size: 12.5px;
  padding: 5px 0;
  border-bottom: 1px solid var(--line);
}
.evo-toggle-box {
  margin-top: 8px;
  background: linear-gradient(135deg, #f6efff 0%, #fffbe8 100%);
  border: 1.5px solid #9a6cd4;
  border-radius: 10px;
  padding: 7px 9px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.evo-toggle-copy {
  display: flex;
  flex-direction: column;
  font-size: 11.5px;
  color: #3d2163;
}
.evo-toggle-copy small {
  font-size: 10px;
  color: #5c3a85;
}
.mini-seg button {
  padding: 3px 8px;
  font-size: 11px;
}
.move-chip.is-evo-card {
  border-color: #6b33a8;
  background: #f8f2ff;
}
.move-chip.is-evo-card.active {
  background: linear-gradient(135deg, #d9b8ff 0%, #e7ff99 100%);
  border-color: #4a1f80;
}
.move-chip.is-locked {
  opacity: 0.48;
  cursor: not-allowed;
  background: #f0eee8;
}
.pill-evo {
  background: #6b33a8;
  color: #fff;
}
.move-btn.is-evo-btn {
  border-color: #6b33a8;
  background: linear-gradient(135deg, #fffbe8 0%, #efe3ff 100%);
}
.move-btn.is-evo-btn .mv-dmg {
  color: #6b33a8;
}
.move-btn.is-cooldown {
  opacity: 0.55;
  background: #ecebe4;
  border-style: dashed;
  cursor: not-allowed;
}
.cd-tag {
  font-size: 10.5px;
  font-weight: 900;
  color: #8c2f2f;
  background: #ffe1e1;
  padding: 2px 6px;
  border-radius: 999px;
}
.cd-skip-btn {
  width: 100%;
  background: #ffe9c7;
  color: #7c4400;
}
.collapsed-summary {
  margin-top: 8px;
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 10px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sum-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sum-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: var(--sub);
}
.sum-lbl.evo {
  color: #5b2d96;
}
.sum-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.sum-chip {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--accent);
  border: 1px solid rgba(31, 31, 29, 0.2);
}
.sum-chip.evo {
  background: #f2e8ff;
  border-color: #b48ae6;
  color: #421a75;
}
.sum-chip em {
  font-style: normal;
  margin-left: 3px;
  opacity: 0.8;
}
.edit-moves-btn {
  align-self: flex-end;
}
.collapse-done-btn {
  width: 100%;
  margin-top: 8px;
}
.pill-target-hint {
  background: #ffe5e5;
  color: #a82222;
  font-size: 11px;
  font-weight: 800;
}
.unit-box.is-selectable-target {
  cursor: pointer;
  border: 2px dashed rgba(229, 57, 53, 0.55);
  transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
}
.unit-box.is-selectable-target:hover {
  background: rgba(255, 240, 240, 0.96);
  box-shadow: 0 4px 12px rgba(229, 57, 53, 0.16);
}
.unit-box.is-target {
  border: 2px solid #e53935;
  box-shadow: 0 0 0 3px #e53935;
  background: rgba(255, 238, 238, 0.98);
}
.tgt-pill {
  margin-left: auto;
  background: #e53935;
  color: #fff;
  font-size: 10.5px;
  font-weight: 900;
}
.move-btn.is-sealed {
  opacity: 0.62;
  background: #f4ebff;
  border-color: #8445c4;
  border-style: dashed;
  cursor: not-allowed;
}
.seal-tag {
  font-size: 10.5px;
  font-weight: 900;
  color: #ffffff;
  background: #6b33a8;
  padding: 2px 6px;
  border-radius: 999px;
}

@media (max-width: 720px) {
  .pair-grid,
  .dbl-pair {
    grid-template-columns: 1fr;
  }
}
</style>

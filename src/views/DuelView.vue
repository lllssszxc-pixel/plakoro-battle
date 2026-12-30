<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS, STANDARD_HP } from '../data/fighters'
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

const pickA = ref(null)
const pickB = ref(null)
const useEvoSetA = ref(false)
const useEvoSetB = ref(false)
const movesA = ref([])
const movesB = ref([])
const evo1MovesA = ref([])
const evo1MovesB = ref([])
const evo2MovesA = ref([])
const evo2MovesB = ref([])
const movesCollapsedA = ref(false)
const movesCollapsedB = ref(false)

const evoStageA = ref(0)
const evoStageB = ref(0)
const lastMoveA = ref('')
const lastMoveB = ref('')
const sealedMoveA = ref('')
const sealedMoveB = ref('')
const sealPrompt = ref(null) // { attackerSide, targetSide }
const maxHpA = ref(STANDARD_HP)
const maxHpB = ref(STANDARD_HP)
const hpA = ref(STANDARD_HP)
const hpB = ref(STANDARD_HP)
const turnsA = ref(0)
const turnsB = ref(0)
const currentTurn = ref('A')
const roundNo = ref(1)
const winnerText = ref('')
const battleLog = ref([])
const logOpen = ref(false)

const pickerOpen = ref(false)
const zoomedMove = ref(null) // { side, move }

const currentPick = computed(() => (secretSide.value === 'A' ? pickA.value : pickB.value))
const currentMoves = computed(() => (secretSide.value === 'A' ? movesA.value : movesB.value))
const currentEvo1Moves = computed(() => (secretSide.value === 'A' ? evo1MovesA.value : evo1MovesB.value))
const currentEvo2Moves = computed(() => (secretSide.value === 'A' ? evo2MovesA.value : evo2MovesB.value))
const currentUseEvoSet = computed(() => (secretSide.value === 'A' ? useEvoSetA.value : useEvoSetB.value))
const currentCollapsed = computed(() => (secretSide.value === 'A' ? movesCollapsedA.value : movesCollapsedB.value))

const currentBaseSelectedMoves = computed(() =>
  currentPick.value ? currentMoves.value.map((i) => currentPick.value.moves[i]).filter(Boolean) : []
)
const currentEvo1SelectedMoves = computed(() => {
  const mvs = currentPick.value?.evolutionLine?.[0]?.moves || []
  return currentEvo1Moves.value.map((i) => mvs[i]).filter(Boolean)
})
const currentEvo2SelectedMoves = computed(() => {
  const mvs = currentPick.value?.evolutionLine?.[1]?.moves || []
  return currentEvo2Moves.value.map((i) => mvs[i]).filter(Boolean)
})

const displayA = computed(() => getDisplayFighter(pickA.value, evoStageA.value))
const displayB = computed(() => getDisplayFighter(pickB.value, evoStageB.value))

const activeMovesA = computed(() => {
  if (!pickA.value) return []
  if (evoStageA.value === 1 && pickA.value.evolutionLine?.[0]) {
    const mvs = pickA.value.evolutionLine[0].moves
    return evo1MovesA.value.map((i) => mvs[i]).filter(Boolean)
  }
  if (evoStageA.value === 2 && pickA.value.evolutionLine?.[1]) {
    const mvs = pickA.value.evolutionLine[1].moves
    return evo2MovesA.value.map((i) => mvs[i]).filter(Boolean)
  }
  return movesA.value.map((i) => pickA.value.moves[i]).filter(Boolean)
})

const activeMovesB = computed(() => {
  if (!pickB.value) return []
  if (evoStageB.value === 1 && pickB.value.evolutionLine?.[0]) {
    const mvs = pickB.value.evolutionLine[0].moves
    return evo1MovesB.value.map((i) => mvs[i]).filter(Boolean)
  }
  if (evoStageB.value === 2 && pickB.value.evolutionLine?.[1]) {
    const mvs = pickB.value.evolutionLine[1].moves
    return evo2MovesB.value.map((i) => mvs[i]).filter(Boolean)
  }
  return movesB.value.map((i) => pickB.value.moves[i]).filter(Boolean)
})

function isMoveOnCooldown(side, move) {
  const key = getMoveCooldownKey(move)
  return Boolean(key && key === (side === 'A' ? lastMoveA.value : lastMoveB.value))
}

function isMoveSealed(side, move) {
  const key = getMoveCooldownKey(move)
  return Boolean(key && key === (side === 'A' ? sealedMoveA.value : sealedMoveB.value))
}

function isMoveBlocked(side, move) {
  return isMoveOnCooldown(side, move) || isMoveSealed(side, move)
}

function allMovesBlocked(side) {
  const list = side === 'A' ? activeMovesA.value : activeMovesB.value
  return list.length > 0 && list.every((mv) => isMoveBlocked(side, mv))
}

function skipCooldownTurn(side) {
  if (phase.value !== 'battle' || currentTurn.value !== side) return
  if (side === 'A') {
    lastMoveA.value = ''
    sealedMoveA.value = ''
  } else {
    lastMoveB.value = ''
    sealedMoveB.value = ''
  }
  battleLog.value.unshift(`R${roundNo.value}｜${side === 'A' ? '玩家 A' : '玩家 B'} 所有招式無法使用，跳過回合`)
  showToast('已跳過回合，下回合招式恢復使用')
  finishTurnAfterAction()
}

function energyDiceFor(side) {
  const taken = side === 'A' ? turnsA.value : turnsB.value
  const stage = side === 'A' ? evoStageA.value : evoStageB.value
  return 3 + stage - (side === firstPlayer.value && taken === 0 ? 1 : 0)
}

function randomizeFirst() {
  firstPlayer.value = Math.random() < 0.5 ? 'A' : 'B'
  playClick()
  showToast(`抽籤結果：${firstPlayer.value === 'A' ? t('trainerA') : t('trainerB')} 先攻！`)
}

function setCurrentCollapsed(val) {
  if (secretSide.value === 'A') movesCollapsedA.value = val
  else movesCollapsedB.value = val
  playClick()
}

function onSelectFighter(fighter, autoCollapse = false) {
  const defaultMoves = [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const evo1Default = fighter.evolutionLine?.[0]
    ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[0].moves.length)
    : []
  const evo2Default = fighter.evolutionLine?.[1]
    ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[1].moves.length)
    : []
  if (secretSide.value === 'A') {
    pickA.value = fighter
    useEvoSetA.value = false
    movesA.value = defaultMoves
    evo1MovesA.value = evo1Default
    evo2MovesA.value = evo2Default
    movesCollapsedA.value = autoCollapse
  } else {
    pickB.value = fighter
    useEvoSetB.value = false
    movesB.value = defaultMoves
    evo1MovesB.value = evo1Default
    evo2MovesB.value = evo2Default
    movesCollapsedB.value = autoCollapse
  }
  pickerOpen.value = false
  playClick()
}

function setUseEvoSet(val) {
  const isA = secretSide.value === 'A'
  const fighter = isA ? pickA.value : pickB.value
  if (!fighter?.canEvolve) return
  if (isA) useEvoSetA.value = val
  else useEvoSetB.value = val

  if (!val) {
    const target = isA ? movesA : movesB
    const filtered = target.value.filter((i) => {
      const mv = fighter.moves[i]
      return mv && !mv.isEvolutionCard
    })
    target.value = filtered.length ? filtered : [0]
  }
  playClick()
  showToast(val ? '已啟用進化套組！請同時選擇一階／完全進化的招式（各最多 4 張）' : '已關閉進化套組，僅移除「進化！」招式卡')
}

function randomSecretPick() {
  onSelectFighter(SELECTABLE_FIGHTERS[Math.floor(Math.random() * SELECTABLE_FIGHTERS.length)], true)
}

function toggleMove(mIdx) {
  const fighter = currentPick.value
  const mv = fighter?.moves?.[mIdx]
  if (isEvoMoveLocked(mv, currentUseEvoSet.value)) {
    showToast('請先選擇「使用進化套組」才能勾選「進化！」招式卡')
    return
  }
  const target = secretSide.value === 'A' ? movesA : movesB
  if (target.value.includes(mIdx)) {
    if (target.value.length <= 1) {
      showToast('至少保留 1 張招式卡')
      return
    }
    target.value = target.value.filter((i) => i !== mIdx)
  } else {
    if (target.value.length >= 4) {
      showToast('最多選擇 4 張招式卡')
      return
    }
    target.value = [...target.value, mIdx].sort((a, b) => a - b)
  }
}

function toggleEvoMove(stageIdx, mIdx) {
  const isA = secretSide.value === 'A'
  const target = stageIdx === 0 ? (isA ? evo1MovesA : evo1MovesB) : isA ? evo2MovesA : evo2MovesB
  if (target.value.includes(mIdx)) {
    if (target.value.length <= 1) {
      showToast('每階段至少保留 1 張招式卡')
      return
    }
    target.value = target.value.filter((i) => i !== mIdx)
  } else {
    if (target.value.length >= 4) {
      showToast('每階段最多選擇 4 張招式卡')
      return
    }
    target.value = [...target.value, mIdx].sort((a, b) => a - b)
  }
}

function confirmSecret() {
  if (!currentPick.value) {
    showToast('請先選擇 1 隻寶可夢')
    return
  }
  if (secretSide.value === 'A') {
    movesCollapsedA.value = true
    secretSide.value = 'B'
    secretRevealed.value = false
    showToast('玩家 A 已完成暗選！請交給玩家 B')
    return
  }
  movesCollapsedB.value = true
  evoStageA.value = 0
  evoStageB.value = 0
  lastMoveA.value = ''
  lastMoveB.value = ''
  sealedMoveA.value = ''
  sealedMoveB.value = ''
  sealPrompt.value = null
  maxHpA.value = STANDARD_HP
  maxHpB.value = STANDARD_HP
  hpA.value = STANDARD_HP
  hpB.value = STANDARD_HP
  turnsA.value = 0
  turnsB.value = 0
  currentTurn.value = firstPlayer.value
  roundNo.value = 1
  winnerText.value = ''
  battleLog.value = [
    `開打！${firstPlayer.value === 'A' ? t('trainerA') : t('trainerB')} 先攻（先攻首回合 2 顆能量骰，後續皆為 3 顆）`,
  ]
  phase.value = 'battle'
  playClick()
}

function openMoveCard(side, move) {
  if (phase.value !== 'battle' || currentTurn.value !== side || sealPrompt.value) return
  if (isMoveSealed(side, move)) {
    showToast(`「${move.name}」已被對手封鎖，本回合無法使用！`)
    return
  }
  if (isMoveOnCooldown(side, move)) {
    showToast(`「${move.name}」上一回合剛使用過，本回合冷卻中！`)
    return
  }
  playClick()
  zoomedMove.value = { side, move }
}

function finishTurnAfterAction() {
  const acting = currentTurn.value
  if (acting === 'A') {
    turnsA.value += 1
    sealedMoveA.value = ''
  } else {
    turnsB.value += 1
    sealedMoveB.value = ''
  }

  if (hpA.value <= 0 || hpB.value <= 0) {
    phase.value = 'finished'
    if (hpA.value <= 0 && hpB.value <= 0) winnerText.value = '雙方平手！'
    else if (hpA.value <= 0) winnerText.value = `${t('trainerB')} 獲勝！`
    else winnerText.value = `${t('trainerA')} 獲勝！`
    battleLog.value.unshift(`對戰結束：${winnerText.value}`)
    return
  }

  currentTurn.value = acting === 'A' ? 'B' : 'A'
  if (currentTurn.value === firstPlayer.value) roundNo.value += 1
}

function handleMoveFail() {
  const acting = zoomedMove.value?.side
  const mvName = zoomedMove.value?.move?.name
  zoomedMove.value = null
  if (acting === 'A') lastMoveA.value = ''
  else lastMoveB.value = ''
  battleLog.value.unshift(`R${roundNo.value}｜${acting === 'A' ? '玩家 A' : '玩家 B'}「${mvName}」能量不夠，招式失敗！換對方行動。`)
  showToast('能量不夠，招式失敗！回合結束')
  finishTurnAfterAction()
}

function handleEvolveSuccess(payload) {
  const { side, move } = zoomedMove.value || {}
  zoomedMove.value = null
  if (!side) return
  const isA = side === 'A'
  const baseFighter = isA ? pickA.value : pickB.value
  const stage = isA ? evoStageA.value : evoStageB.value
  const nextEv = getNextStageInfo(baseFighter, stage)
  if (!nextEv) return

  const nextName = getNextStageName(baseFighter, stage, pickText)
  if (isA) {
    evoStageA.value = stage + 1
    maxHpA.value = nextEv.maxHp
    hpA.value = Math.min(nextEv.maxHp, hpA.value + 30)
    lastMoveA.value = getMoveCooldownKey(move)
    sealedMoveA.value = ''
  } else {
    evoStageB.value = stage + 1
    maxHpB.value = nextEv.maxHp
    hpB.value = Math.min(nextEv.maxHp, hpB.value + 30)
    lastMoveB.value = getMoveCooldownKey(move)
    sealedMoveB.value = ''
  }

  playEvolve()
  const orientLabel = payload?.orient?.label || '未指定'
  if (payload?.extraTurn) {
    if (isA) turnsA.value += 1
    else turnsB.value += 1
    battleLog.value.unshift(
      `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'} 進化成功成為「${nextName}」（HP +30，上限 ${nextEv.maxHp}，能量骰 ${nextEv.diceCount} 顆），並擲出【${orientLabel}】→ 再進行一個回合！`
    )
    showToast(`進化成功！${nextName}（擲出站立，再行動一回合！）`)
    return
  }

  battleLog.value.unshift(
    `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'} 進化成功！成為「${nextName}」（HP +30，上限 ${nextEv.maxHp}，能量骰 ${nextEv.diceCount} 顆，擲出【${orientLabel}】結束回合）`
  )
  showToast(`進化成功！${nextName}（HP +30、能量骰 +1）`)
  finishTurnAfterAction()
}

function handleOrientationSelect(orient) {
  const { side, move } = zoomedMove.value
  zoomedMove.value = null
  playRoll()

  const isA = side === 'A'
  if (isA) lastMoveA.value = getMoveCooldownKey(move)
  else lastMoveB.value = getMoveCooldownKey(move)

  if (move.isEvolutionCard) {
    if (isA) sealedMoveA.value = ''
    else sealedMoveB.value = ''
    if (isEvoFailureExtraTurn(move, orient.key)) {
      if (isA) turnsA.value += 1
      else turnsB.value += 1
      battleLog.value.unshift(
        `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「進化！」未擲出進化符號，但擲出【${orient.label}】→ 再進行一個回合！`
      )
      showToast('進化失敗，但擲出站立！可再進行一回合')
      return
    }
    battleLog.value.unshift(
      `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「進化！」未擲出進化符號，擲出【${orient.label}】→ 進化失敗（結束回合）`
    )
    showToast('進化失敗，回合結束')
    finishTurnAfterAction()
    return
  }

  const atk = isA ? displayA.value : displayB.value
  const def = isA ? displayB.value : displayA.value
  const res = resolveMoveOutcome(move, orient.key, move.type || atk.type, def.weakness)

  if (isA) {
    hpB.value = Math.max(0, hpB.value - res.damage)
    if (res.heal > 0) hpA.value = Math.min(maxHpA.value, hpA.value + res.heal)
    if (res.selfDamage > 0) hpA.value = Math.max(0, hpA.value - res.selfDamage)
  } else {
    hpA.value = Math.max(0, hpA.value - res.damage)
    if (res.heal > 0) hpB.value = Math.min(maxHpB.value, hpB.value + res.heal)
    if (res.selfDamage > 0) hpB.value = Math.max(0, hpB.value - res.selfDamage)
  }

  const extras = []
  if (res.bonusLabel) extras.push(res.bonusLabel)
  if (res.heal) extras.push(`回復 ${res.heal}`)
  if (res.selfDamage) extras.push(`自傷 ${res.selfDamage}`)

  battleLog.value.unshift(
    `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「${move.name}」擲出【${orient.label}】→ 造成 ${res.damage} 傷害${extras.length ? `（${extras.join('、')}）` : ''}`
  )

  const targetHp = isA ? hpB.value : hpA.value
  if (res.sealMove && targetHp > 0 && hpA.value > 0 && hpB.value > 0) {
    sealPrompt.value = { attackerSide: side, targetSide: isA ? 'B' : 'A' }
    showToast('封鎖效果發動！請選擇要封鎖的對手招式')
    return
  }
  finishTurnAfterAction()
}

function onSealSelect(mv) {
  const info = sealPrompt.value
  sealPrompt.value = null
  if (!info) return
  const key = getMoveCooldownKey(mv)
  if (info.targetSide === 'A') sealedMoveA.value = key
  else sealedMoveB.value = key
  playClick()
  battleLog.value.unshift(
    `R${roundNo.value}｜${info.attackerSide === 'A' ? '玩家 A' : '玩家 B'} 封鎖了 ${info.targetSide === 'A' ? '玩家 A' : '玩家 B'} 的「${mv.name}」！（下回合禁用）`
  )
  showToast(`已封鎖對手招式「${mv.name}」！`)
  finishTurnAfterAction()
}

function onSealSkip() {
  sealPrompt.value = null
  showToast('無可封鎖招式，結束回合')
  finishTurnAfterAction()
}

function adjustHp(side, delta) {
  if (side === 'A') hpA.value = Math.max(0, Math.min(maxHpA.value, hpA.value + delta))
  else hpB.value = Math.max(0, Math.min(maxHpB.value, hpB.value + delta))
  if (hpA.value === 0 || hpB.value === 0) {
    phase.value = 'finished'
    winnerText.value = hpA.value === 0 ? `${t('trainerB')} 獲勝！` : `${t('trainerA')} 獲勝！`
  }
}

function resetSecret() {
  pickA.value = null
  pickB.value = null
  useEvoSetA.value = false
  useEvoSetB.value = false
  movesCollapsedA.value = false
  movesCollapsedB.value = false
  evoStageA.value = 0
  evoStageB.value = 0
  lastMoveA.value = ''
  lastMoveB.value = ''
  sealedMoveA.value = ''
  sealedMoveB.value = ''
  sealPrompt.value = null
  maxHpA.value = STANDARD_HP
  maxHpB.value = STANDARD_HP
  movesA.value = []
  movesB.value = []
  evo1MovesA.value = []
  evo1MovesB.value = []
  evo2MovesA.value = []
  evo2MovesB.value = []
  secretSide.value = 'A'
  secretRevealed.value = true
  zoomedMove.value = null
  phase.value = 'secret'
}
</script>

<template>
  <main class="view-shell" :class="{ 'tabletop-shell': phase !== 'secret' }">
    <!-- 暗選設定階段 -->
    <template v-if="phase === 'secret'">
      <ViewHeader
        :title="`${t('modeDuel')} · ${t('format1on1')}`"
        subtitle="固定 HP 120｜決定先攻後，雙方暗選 1 隻寶可夢與招式卡，同時翻開進入上下反向對戰"
      >
        <template #actions>
          <button type="button" class="btn btn-secondary" @click="navigate('duel')">
            ← {{ t('duelBackToHub') }}
          </button>
        </template>
      </ViewHeader>

      <!-- 先攻選擇 -->
      <div class="panel first-turn-bar">
        <span class="toolbar-lbl">決定先攻玩家：</span>
        <div class="segmented">
          <button type="button" :class="{ active: firstPlayer === 'A' }" @click="firstPlayer = 'A'">
            玩家 A 先攻（首回 2 骰）
          </button>
          <button type="button" :class="{ active: firstPlayer === 'B' }" @click="firstPlayer = 'B'">
            玩家 B 先攻（首回 2 骰）
          </button>
        </div>
        <button type="button" class="mini-btn" @click="randomizeFirst">隨機先攻</button>
      </div>

      <section class="panel secret-card">
        <div class="secret-head">
          <div>
            <h2>暗選模式（目前輪到：{{ secretSide === 'A' ? t('trainerA') : t('trainerB') }}）</h2>
            <p class="secret-sub">請秘密選擇 1 隻寶可夢與最多 4 張招式卡。</p>
          </div>
          <button type="button" class="btn btn-secondary" @click="secretRevealed = !secretRevealed">
            {{ secretRevealed ? '隱藏畫面交給對方' : '顯示選擇畫面' }}
          </button>
        </div>

        <div v-if="!secretRevealed" class="secret-cover">
          <p>
            <strong>{{ secretSide === 'B' ? '玩家 A 已暗選完畢！' : '' }}</strong>
            請將螢幕交給 <strong>{{ secretSide === 'A' ? t('trainerA') : t('trainerB') }}</strong> 後點擊顯示。
          </p>
          <button type="button" class="btn btn-lime" @click="secretRevealed = true">
            我是 {{ secretSide === 'A' ? t('trainerA') : t('trainerB') }}，開始暗選
          </button>
        </div>

        <div v-else class="secret-body">
          <div class="secret-pick-box">
            <button v-if="!currentPick" type="button" class="empty-pick" @click="pickerOpen = true">
              + 暗選你的寶可夢
            </button>

            <div v-else class="picked-preview">
              <FighterFigure :fighter="currentPick" :size="84" />
              <div class="picked-info">
                <div class="mono code-sm">{{ currentPick.code }}</div>
                <h3>{{ pickText(currentPick.name) }}</h3>
                <div class="badge-row">
                  <TypeBadge :type-id="currentPick.type" />
                  <span class="pill pill-soft">弱點</span>
                  <TypeBadge :type-id="currentPick.weakness" compact />
                </div>
              </div>
              <button type="button" class="btn btn-secondary" @click="pickerOpen = true">更換</button>
            </div>

            <div v-if="currentPick && currentCollapsed" class="collapsed-summary">
              <div class="sum-row">
                <span class="sum-lbl">已選招式：</span>
                <div class="sum-pills">
                  <span v-for="mv in currentBaseSelectedMoves" :key="mv.code || mv.name" class="sum-chip">
                    {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                    <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                  </span>
                </div>
              </div>
              <div v-if="currentPick.canEvolve && currentUseEvoSet && currentPick.evolutionLine?.[0]" class="sum-row">
                <span class="sum-lbl evo">一階「{{ currentPick.evolutionLine[0].name }}」：</span>
                <div class="sum-pills">
                  <span v-for="mv in currentEvo1SelectedMoves" :key="mv.code || mv.name" class="sum-chip evo">
                    {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                    <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                  </span>
                </div>
              </div>
              <div v-if="currentPick.canEvolve && currentUseEvoSet && currentPick.evolutionLine?.[1]" class="sum-row">
                <span class="sum-lbl evo">完全「{{ currentPick.evolutionLine[1].name }}」：</span>
                <div class="sum-pills">
                  <span v-for="mv in currentEvo2SelectedMoves" :key="mv.code || mv.name" class="sum-chip evo">
                    {{ mv.name }} <em class="mono">{{ mv.damage }}</em>
                  </span>
                </div>
              </div>
              <button type="button" class="mini-btn edit-moves-btn" @click="setCurrentCollapsed(false)">
                編輯招式
              </button>
            </div>

            <template v-else-if="currentPick">
              <div v-if="currentPick?.canEvolve" class="evo-toggle-box">
                <div class="evo-toggle-copy">
                  <strong>是否使用進化套組？</strong>
                  <small>全部招式（含 ESW）皆可自由選擇；只有「進化！」需開啟進化套組才能勾選</small>
                </div>
                <div class="segmented">
                  <button type="button" :class="{ active: !currentUseEvoSet }" @click="setUseEvoSet(false)">
                    不使用
                  </button>
                  <button type="button" :class="{ active: currentUseEvoSet }" @click="setUseEvoSet(true)">
                    使用進化套組
                  </button>
                </div>
              </div>

              <div class="moves-select">
                <div class="cfg-lbl">選擇基礎招式卡（{{ currentMoves.length }} / 4）：</div>
                <div class="move-chips">
                  <button
                    v-for="(mv, mIdx) in currentPick.moves"
                    :key="mv.code || mv.name"
                    type="button"
                    class="move-chip"
                    :class="{
                      active: currentMoves.includes(mIdx),
                      'is-evo-card': mv.isEvolutionCard,
                      'is-evo-set': mv.isEvolutionSetMove && !mv.isEvolutionCard,
                      'is-locked': isEvoMoveLocked(mv, currentUseEvoSet),
                    }"
                    @click="toggleMove(mIdx)"
                  >
                    <div class="mc-top">
                      <strong>{{ mv.name }}</strong>
                      <span v-if="mv.isEvolutionCard" class="evo-tag">進化卡</span>
                      <span v-else-if="mv.isEvolutionSetMove" class="evo-tag soft">ESW</span>
                    </div>
                    <span class="mono">{{ mv.isEvolutionCard ? '免費' : `${mv.damage}傷` }}</span>
                    <small v-if="isEvoMoveLocked(mv, currentUseEvoSet)" class="lock-hint">需啟用進化套組</small>
                    <small v-else>{{ mv.note }}</small>
                  </button>
                </div>
              </div>

              <div v-if="currentPick?.canEvolve && currentUseEvoSet && currentPick.evolutionLine?.[0]" class="moves-select evo-stage-box">
                <div class="cfg-lbl">
                  一階進化「{{ currentPick.evolutionLine[0].name }}」招式卡（{{ currentEvo1Moves.length }} / 4）：
                </div>
                <div class="move-chips">
                  <button
                    v-for="(mv, mIdx) in currentPick.evolutionLine[0].moves"
                    :key="mv.code || mv.name"
                    type="button"
                    class="move-chip"
                    :class="{ active: currentEvo1Moves.includes(mIdx), 'is-evo-card': mv.isEvolutionCard }"
                    @click="toggleEvoMove(0, mIdx)"
                  >
                    <div class="mc-top">
                      <strong>{{ mv.name }}</strong>
                      <span v-if="mv.isEvolutionCard" class="evo-tag">進化卡</span>
                      <span v-else class="evo-tag soft">ESW</span>
                    </div>
                    <span class="mono">{{ mv.isEvolutionCard ? '免費' : `${mv.damage}傷` }}</span>
                    <small>{{ mv.note }}</small>
                  </button>
                </div>
              </div>

              <div v-if="currentPick?.canEvolve && currentUseEvoSet && currentPick.evolutionLine?.[1]" class="moves-select evo-stage-box">
                <div class="cfg-lbl">
                  完全進化「{{ currentPick.evolutionLine[1].name }}」招式卡（{{ currentEvo2Moves.length }} / 4）：
                </div>
                <div class="move-chips">
                  <button
                    v-for="(mv, mIdx) in currentPick.evolutionLine[1].moves"
                    :key="mv.code || mv.name"
                    type="button"
                    class="move-chip"
                    :class="{ active: currentEvo2Moves.includes(mIdx) }"
                    @click="toggleEvoMove(1, mIdx)"
                  >
                    <div class="mc-top">
                      <strong>{{ mv.name }}</strong>
                      <span class="evo-tag soft">ESW</span>
                    </div>
                    <span class="mono">{{ mv.damage }}傷</span>
                    <small>{{ mv.note }}</small>
                  </button>
                </div>
              </div>

              <button type="button" class="btn btn-primary collapse-done-btn" @click="setCurrentCollapsed(true)">
                ✓ 確認招式並收合
              </button>
            </template>
          </div>

          <div class="secret-actions">
            <button type="button" class="btn btn-secondary" @click="randomSecretPick">隨機選 1 隻</button>
            <button type="button" class="btn btn-lime" @click="confirmSecret">
              {{ secretSide === 'A' ? '確認暗選，交給玩家 B →' : '雙方完成暗選，開打！' }}
            </button>
          </div>
        </div>
      </section>
    </template>

    <!-- 上下反向面對面對戰階段 -->
    <template v-else>
      <div class="tabletop-layout">
        <!-- 上方：玩家 B（旋轉 180°） -->
        <section
          class="panel player-half side-b is-flipped"
          :class="{ 'is-active': currentTurn === 'B' && phase === 'battle' }"
        >
          <div class="half-head">
            <span class="p-name">{{ t('trainerB') }}</span>
            <span v-if="evoStageB > 0" class="pill pill-evo">{{ getStageLabel(evoStageB) }}</span>
            <span v-else-if="useEvoSetB" class="pill pill-evo-soft">進化套組</span>
            <span class="pill" :class="energyDiceFor('B') === 2 ? 'pill-warn' : 'pill-soft'">
              能量骰 {{ energyDiceFor('B') }} 顆{{ energyDiceFor('B') === 2 ? '（首攻）' : '' }}
            </span>
            <span v-if="currentTurn === 'B' && phase === 'battle'" class="pill pill-lime">你的回合</span>
          </div>

          <div class="half-core">
            <FighterFigure :fighter="displayB" :size="76" />
            <div class="half-meta">
              <h3>{{ pickText(displayB.name) }}</h3>
              <div class="badge-row">
                <TypeBadge :type-id="displayB.type" compact />
                <span class="code-sm">弱</span>
                <TypeBadge :type-id="displayB.weakness" compact />
              </div>
              <div class="hp-bar-track"><div class="hp-bar-fill b" :style="{ width: `${(hpB / maxHpB) * 100}%` }" /></div>
              <div class="hp-row">
                <strong class="mono">{{ hpB }} / {{ maxHpB }}</strong>
                <div class="mini-hp">
                  <button type="button" @click="adjustHp('B', -10)">-10</button>
                  <button type="button" @click="adjustHp('B', 10)" class="plus">+10</button>
                </div>
              </div>
            </div>
          </div>

          <div class="moves-grid">
            <button
              v-for="mv in activeMovesB"
              :key="mv.code || mv.name"
              type="button"
              class="move-btn"
              :class="{
                'is-evo-btn': mv.isEvolutionCard,
                'is-cooldown': isMoveOnCooldown('B', mv),
                'is-sealed': isMoveSealed('B', mv),
              }"
              :disabled="currentTurn !== 'B' || phase !== 'battle' || isMoveBlocked('B', mv)"
              @click="openMoveCard('B', mv)"
            >
              <span class="mv-name">{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</span>
              <span v-if="isMoveSealed('B', mv)" class="seal-tag">已封鎖</span>
              <span v-else-if="isMoveOnCooldown('B', mv)" class="cd-tag">冷卻中</span>
              <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
            </button>
          </div>
          <button
            v-if="currentTurn === 'B' && phase === 'battle' && allMovesBlocked('B')"
            type="button"
            class="mini-btn cd-skip-btn"
            @click="skipCooldownTurn('B')"
          >
            所有招式無法使用，跳過回合
          </button>
        </section>

        <!-- 中央狀態條 -->
        <div class="mid-bar">
          <span class="pill pill-dark mono">R{{ roundNo }} · {{ currentTurn === 'A' ? '玩家 A 回合' : '玩家 B 回合' }}</span>
          <div class="mid-btns">
            <button type="button" class="mini-btn" @click="logOpen = !logOpen">紀錄 ({{ battleLog.length }})</button>
            <button type="button" class="mini-btn" @click="resetSecret">重來</button>
          </div>
          <span v-if="phase === 'finished'" class="pill pill-lime">{{ winnerText }}</span>
        </div>

        <!-- 下方：玩家 A（正向 0°） -->
        <section
          class="panel player-half side-a"
          :class="{ 'is-active': currentTurn === 'A' && phase === 'battle' }"
        >
          <div class="half-head">
            <span class="p-name">{{ t('trainerA') }}</span>
            <span v-if="evoStageA > 0" class="pill pill-evo">{{ getStageLabel(evoStageA) }}</span>
            <span v-else-if="useEvoSetA" class="pill pill-evo-soft">進化套組</span>
            <span class="pill" :class="energyDiceFor('A') === 2 ? 'pill-warn' : 'pill-soft'">
              能量骰 {{ energyDiceFor('A') }} 顆{{ energyDiceFor('A') === 2 ? '（首攻）' : '' }}
            </span>
            <span v-if="currentTurn === 'A' && phase === 'battle'" class="pill pill-lime">你的回合</span>
          </div>

          <div class="half-core">
            <FighterFigure :fighter="displayA" :size="76" />
            <div class="half-meta">
              <h3>{{ pickText(displayA.name) }}</h3>
              <div class="badge-row">
                <TypeBadge :type-id="displayA.type" compact />
                <span class="code-sm">弱</span>
                <TypeBadge :type-id="displayA.weakness" compact />
              </div>
              <div class="hp-bar-track"><div class="hp-bar-fill a" :style="{ width: `${(hpA / maxHpA) * 100}%` }" /></div>
              <div class="hp-row">
                <strong class="mono">{{ hpA }} / {{ maxHpA }}</strong>
                <div class="mini-hp">
                  <button type="button" @click="adjustHp('A', -10)">-10</button>
                  <button type="button" @click="adjustHp('A', 10)" class="plus">+10</button>
                </div>
              </div>
            </div>
          </div>

          <div class="moves-grid">
            <button
              v-for="mv in activeMovesA"
              :key="mv.code || mv.name"
              type="button"
              class="move-btn"
              :class="{
                'is-evo-btn': mv.isEvolutionCard,
                'is-cooldown': isMoveOnCooldown('A', mv),
                'is-sealed': isMoveSealed('A', mv),
              }"
              :disabled="currentTurn !== 'A' || phase !== 'battle' || isMoveBlocked('A', mv)"
              @click="openMoveCard('A', mv)"
            >
              <span class="mv-name">{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</span>
              <span v-if="isMoveSealed('A', mv)" class="seal-tag">已封鎖</span>
              <span v-else-if="isMoveOnCooldown('A', mv)" class="cd-tag">冷卻中</span>
              <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
            </button>
          </div>
          <button
            v-if="currentTurn === 'A' && phase === 'battle' && allMovesBlocked('A')"
            type="button"
            class="mini-btn cd-skip-btn"
            @click="skipCooldownTurn('A')"
          >
            所有招式無法使用，跳過回合
          </button>
        </section>
      </div>

      <div v-if="logOpen" class="modal-backdrop" @click.self="logOpen = false">
        <div class="modal-card log-modal">
          <h3>對戰紀錄</h3>
          <div v-for="(line, i) in battleLog" :key="i" class="log-row">{{ line }}</div>
          <button type="button" class="btn btn-primary" @click="logOpen = false">{{ t('close') }}</button>
        </div>
      </div>
    </template>

    <FighterPickerModal
      :open="pickerOpen"
      :title="`暗選寶可夢（${secretSide === 'A' ? t('trainerA') : t('trainerB')}）`"
      @close="pickerOpen = false"
      @select="onSelectFighter"
    />

    <MoveCardModal
      :open="!!zoomedMove"
      :move="zoomedMove?.move"
      :fighter="zoomedMove?.side === 'A' ? displayA : displayB"
      :rotated="zoomedMove?.side === 'B'"
      :next-stage-name="zoomedMove ? getNextStageName(zoomedMove.side === 'A' ? pickA : pickB, zoomedMove.side === 'A' ? evoStageA : evoStageB, pickText) : ''"
      @fail="handleMoveFail"
      @evolve-success="handleEvolveSuccess"
      @select-orientation="handleOrientationSelect"
      @cancel="zoomedMove = null"
    />

    <SealMoveModal
      :open="!!sealPrompt"
      :target-fighter="sealPrompt?.targetSide === 'A' ? displayA : displayB"
      :moves="sealPrompt?.targetSide === 'A' ? activeMovesA : activeMovesB"
      :cooldown-move-key="sealPrompt?.targetSide === 'A' ? lastMoveA : lastMoveB"
      :rotated="sealPrompt?.attackerSide === 'B'"
      @select="onSealSelect"
      @skip="onSealSkip"
    />
  </main>
</template>

<style scoped>
.first-turn-bar {
  padding: 12px 16px;
  margin-bottom: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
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
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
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
  font-size: 20px;
  font-weight: 900;
}
.secret-sub {
  margin: 4px 0 0;
  font-size: 13px;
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
.secret-pick-box {
  background: var(--bg);
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.empty-pick {
  padding: 34px 14px;
  border: 2px dashed var(--line-strong);
  border-radius: 12px;
  font-size: 15px;
  font-weight: 900;
  color: var(--sub);
}
.picked-preview {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
.picked-info {
  flex: 1;
}
.picked-info h3 {
  margin: 2px 0 6px;
  font-size: 21px;
  font-weight: 900;
}
.code-sm {
  font-size: 11px;
  color: var(--sub);
  font-weight: 800;
}
.badge-row {
  display: flex;
  align-items: center;
  gap: 5px;
}
.cfg-lbl {
  font-size: 12px;
  font-weight: 800;
  color: var(--sub);
  margin-bottom: 6px;
}
.move-chips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 8px;
}
.move-chip {
  padding: 8px 10px;
  border-radius: 10px;
  background: #fff;
  border: 1.5px solid var(--line-strong);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  text-align: left;
  font-size: 12px;
}
.move-chip.active {
  background: var(--accent);
  border-color: var(--ink-strong);
}
.move-chip small {
  font-size: 10.5px;
  color: var(--sub);
}
.secret-actions {
  margin-top: 14px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

/* 上下反向面對面布局 */
.tabletop-shell {
  padding-top: 62px;
  padding-bottom: 44px;
  max-width: 680px;
}
.tabletop-layout {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.player-half {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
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
.player-half.is-active {
  box-shadow: 0 0 0 3px var(--lime), 0 10px 24px rgba(24, 42, 64, 0.2);
}
.half-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.p-name {
  font-size: 14px;
  font-weight: 900;
  margin-right: auto;
}
.half-core {
  display: flex;
  align-items: center;
  gap: 14px;
}
.half-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.half-meta h3 {
  margin: 0;
  font-size: 19px;
  font-weight: 900;
}
.hp-bar-track {
  height: 12px;
  background: var(--line);
  border-radius: 999px;
  overflow: hidden;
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
  font-size: 14px;
}
.mini-hp {
  display: flex;
  gap: 5px;
}
.mini-hp button {
  padding: 2px 8px;
  border-radius: 6px;
  background: #ffe5e5;
  color: #9e2a2a;
  font-size: 11px;
  font-weight: 800;
}
.mini-hp button.plus {
  background: #e7f6ec;
  color: #1c6b39;
}
.moves-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.move-btn {
  padding: 10px 12px;
  border-radius: 10px;
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  font-weight: 800;
}
.move-btn:hover:not(:disabled) {
  border-color: var(--ink-strong);
  background: var(--accent);
}
.mv-dmg {
  font-size: 13px;
  color: #c62828;
  font-weight: 900;
}
.mid-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 4px 2px;
}
.mid-btns {
  display: flex;
  gap: 6px;
}
.log-modal {
  padding: 20px;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.log-modal h3 {
  margin: 0;
}
.log-row {
  font-size: 12.5px;
  padding: 6px 0;
  border-bottom: 1px solid var(--line);
}
.evo-toggle-box {
  background: linear-gradient(135deg, #f6efff 0%, #fffbe8 100%);
  border: 1.5px solid #9a6cd4;
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.evo-toggle-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  color: #3d2163;
}
.evo-toggle-copy small {
  font-size: 11px;
  color: #5c3a85;
}
.mc-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}
.evo-tag {
  font-size: 9.5px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: 999px;
  background: #6b33a8;
  color: #fff;
}
.evo-tag.soft {
  background: #e6d6fa;
  color: #4f2087;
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
  opacity: 0.52;
  cursor: not-allowed;
  background: #f0eee8;
}
.lock-hint {
  color: #7c3fa8 !important;
  font-weight: 800;
}
.pill-evo {
  background: #6b33a8;
  color: #fff;
}
.pill-evo-soft {
  background: #efe3ff;
  color: #52238c;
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
.evo-stage-box {
  background: #f4ecff;
  border: 1.5px solid #c9afea;
  border-radius: 12px;
  padding: 10px;
}
.evo-stage-box .cfg-lbl {
  color: #4f2087;
}
.collapsed-summary {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.sum-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sum-lbl {
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
  white-space: nowrap;
}
.sum-lbl.evo {
  color: #5b2d96;
}
.sum-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.sum-chip {
  font-size: 11.5px;
  font-weight: 800;
  padding: 3px 8px;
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
  margin-top: 4px;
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
</style>

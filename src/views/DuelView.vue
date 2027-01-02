<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { FIGHTERS, STANDARD_HP, ORIENTATIONS } from '../data/fighters'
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
import {
  createOptimalDiceSet,
  cloneDiceList,
} from '../utils/virtualDice'
import { chooseCpuMove, chooseCpuSealMove } from '../utils/cpuAi'
import { useI18n } from '../i18n'
import { useNavigation } from '../composables/useNavigation'
import { useStore } from '../composables/useStore'
import { useSound } from '../composables/useSound'
import ViewHeader from '../components/ViewHeader.vue'
import FighterFigure from '../components/FighterFigure.vue'
import TypeBadge from '../components/TypeBadge.vue'
import FighterPickerModal from '../components/FighterPickerModal.vue'
import MoveCardModal from '../components/MoveCardModal.vue'
import MovePickerModal from '../components/MovePickerModal.vue'
import SealMoveModal from '../components/SealMoveModal.vue'
import EnergyDiceConfigModal from '../components/EnergyDiceConfigModal.vue'
import SelectDiceModal from '../components/SelectDiceModal.vue'
import VirtualRollModal from '../components/VirtualRollModal.vue'
import RosterDraftPanel from '../components/RosterDraftPanel.vue'
import RosterPreviewStrip from '../components/RosterPreviewStrip.vue'
import EeveeBranchModal from '../components/EeveeBranchModal.vue'
import { useLoadoutStore, clonePresetSnapshot } from '../composables/useLoadoutStore'
import {
  createDefaultEeveeBranchMoves,
  decoratePlayerFighterForCrossGen,
  getBranchDisplayFighter,
  getCrossGenNpcPool,
  pickNpcMoveIndices,
} from '../utils/crossGen'

const props = defineProps({
  diceMode: { type: String, default: 'physical' }, // 'physical' | 'virtual'
  opponentMode: { type: String, default: 'pvp' }, // 'pvp' | 'cpu'
  crossGen: { type: Boolean, default: false },
})

const SELECTABLE_FIGHTERS = FIGHTERS.filter((f) => f.series !== 'evolution')

const { t, pickText } = useI18n()
const { currentView, navigate, parentHubFor } = useNavigation()
const { showToast } = useStore()
const { playClick, playRoll, playEvolve } = useSound()

const isCrossGen = computed(() => Boolean(props.crossGen))
const isVirtual = computed(() => props.diceMode === 'virtual' || isCrossGen.value)
const isCpu = computed(() => isCrossGen.value || (isVirtual.value && props.opponentMode === 'cpu'))
const npcLeaderName = ref('')
const npcLeaderTitle = ref('')
const labelA = computed(() => (isCpu.value ? '玩家' : t('trainerA')))
const labelB = computed(() => {
  if (isCrossGen.value) return npcLeaderName.value ? npcLeaderName.value : '舊版 NPC'
  return isCpu.value ? 'CPU' : t('trainerB')
})
const modeHeaderTitle = computed(() => {
  if (isCrossGen.value) return `跨世代對戰！ · ${t('format1on1')}`
  if (!isVirtual.value) return `${t('modeDuel')} · ${t('format1on1')}`
  return `虛擬骰 (${isCpu.value ? 'CPU' : '朋友'}) · ${t('format1on1')}`
})

const phase = ref('secret') // 'secret' | 'battle' | 'finished'
const draftDone = ref(false)
const draftMode = ref('free') // 'free' | 'roster'
const rosterPoolA = ref([])
const rosterPoolB = ref([])
const firstPlayer = ref('A') // 'A' | 'B'
const secretSide = ref('A')
const secretRevealed = ref(true)
const evoBranchA = ref('')
const evoBranchB = ref('')
const evoBranchMovesA = ref({})
const evoBranchMovesB = ref({})
const eeveeBranchPrompt = ref(null) // { side, branches, afterPick }
const currentAllowedIds = computed(() =>
  draftMode.value === 'roster' ? (secretSide.value === 'A' ? rosterPoolA.value : rosterPoolB.value) : null
)
const opponentRosterIds = computed(() =>
  draftMode.value === 'roster' ? (secretSide.value === 'A' ? rosterPoolB.value : rosterPoolA.value) : []
)
const { presetsForFighter } = useLoadoutStore()
const draftPresetsA = ref({})
const draftPresetsB = ref({})
function onDraftFree() {
  draftMode.value = 'free'
  rosterPoolA.value = []
  rosterPoolB.value = []
  draftPresetsA.value = {}
  draftPresetsB.value = {}
  npcLeaderName.value = ''
  npcLeaderTitle.value = ''
  draftDone.value = true
}
function onDraftRosterComplete(payload) {
  draftMode.value = 'roster'
  rosterPoolA.value = payload.rosterA
  rosterPoolB.value = payload.rosterB
  draftPresetsA.value = payload.presetsA || {}
  draftPresetsB.value = payload.presetsB || {}
  npcLeaderName.value = payload.leaderName || ''
  npcLeaderTitle.value = payload.leaderTitle || ''
  draftDone.value = true
  if (isCpu.value) {
    secretSide.value = 'A'
    secretRevealed.value = true
    showToast(
      isCrossGen.value && payload.leaderName
        ? `已選擇挑戰「${payload.leaderName}」！請從你的 6 隻陣容中暗選 1 隻`
        : '雙方 6 隻陣容已確定！暗選時可查看對方陣容並從自己的 6 隻挑選'
    )
  } else {
    secretSide.value = 'B'
    secretRevealed.value = true
    showToast(`雙方 6 隻陣容已確定！請 ${labelB.value} 先暗選，完成後再交給 ${labelA.value}`)
  }
}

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

// 虛擬骰能量骰設定與對戰動態狀態
const energyDiceA = ref([])
const energyDiceB = ref([])
const diceModeA = ref('optimal')
const diceModeB = ref('optimal')
const bonusDiceA = ref([]) // 額外臨時/進化獎勵骰
const bonusDiceB = ref([])
const energyDeltaA = ref(0)
const energyDeltaB = ref(0)
const fixedOrientA = ref('')
const fixedOrientB = ref('')
const blockCharDieA = ref(false)
const blockCharDieB = ref(false)

const diceCfgModal = ref(null) // { context: 'setup' | 'bonus', side, count, mode, dice, title, subtitle, after? }
const selectDicePrompt = ref(null) // { side, move, requiredCount, groups }
const virtualRollPrompt = ref(null) // { side, move, diceToRoll, fixedOrientKey, blockCharDie, isCpu }
let cpuTimer = null
onBeforeUnmount(() => {
  if (cpuTimer) clearTimeout(cpuTimer)
})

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
const history = ref([])

function pushHistory() {
  history.value.push({
    phase: phase.value,
    evoStageA: evoStageA.value,
    evoStageB: evoStageB.value,
    lastMoveA: lastMoveA.value,
    lastMoveB: lastMoveB.value,
    sealedMoveA: sealedMoveA.value,
    sealedMoveB: sealedMoveB.value,
    maxHpA: maxHpA.value,
    maxHpB: maxHpB.value,
    hpA: hpA.value,
    hpB: hpB.value,
    turnsA: turnsA.value,
    turnsB: turnsB.value,
    currentTurn: currentTurn.value,
    roundNo: roundNo.value,
    winnerText: winnerText.value,
    battleLog: [...battleLog.value],
    energyDiceA: cloneDiceList(energyDiceA.value),
    energyDiceB: cloneDiceList(energyDiceB.value),
    bonusDiceA: cloneDiceList(bonusDiceA.value),
    bonusDiceB: cloneDiceList(bonusDiceB.value),
    energyDeltaA: energyDeltaA.value,
    energyDeltaB: energyDeltaB.value,
    fixedOrientA: fixedOrientA.value,
    fixedOrientB: fixedOrientB.value,
    blockCharDieA: blockCharDieA.value,
    blockCharDieB: blockCharDieB.value,
  })
  if (history.value.length > 60) history.value.shift()
}

function undoLastAction() {
  const prev = history.value.pop()
  if (!prev) return
  if (cpuTimer) clearTimeout(cpuTimer)
  zoomedMove.value = null
  sealPrompt.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  diceCfgModal.value = null
  phase.value = prev.phase
  evoStageA.value = prev.evoStageA
  evoStageB.value = prev.evoStageB
  lastMoveA.value = prev.lastMoveA
  lastMoveB.value = prev.lastMoveB
  sealedMoveA.value = prev.sealedMoveA
  sealedMoveB.value = prev.sealedMoveB
  maxHpA.value = prev.maxHpA
  maxHpB.value = prev.maxHpB
  hpA.value = prev.hpA
  hpB.value = prev.hpB
  turnsA.value = prev.turnsA
  turnsB.value = prev.turnsB
  currentTurn.value = prev.currentTurn
  roundNo.value = prev.roundNo
  winnerText.value = prev.winnerText
  battleLog.value = prev.battleLog
  if (prev.energyDiceA) energyDiceA.value = cloneDiceList(prev.energyDiceA)
  if (prev.energyDiceB) energyDiceB.value = cloneDiceList(prev.energyDiceB)
  bonusDiceA.value = cloneDiceList(prev.bonusDiceA || [])
  bonusDiceB.value = cloneDiceList(prev.bonusDiceB || [])
  energyDeltaA.value = prev.energyDeltaA || 0
  energyDeltaB.value = prev.energyDeltaB || 0
  fixedOrientA.value = prev.fixedOrientA || ''
  fixedOrientB.value = prev.fixedOrientB || ''
  blockCharDieA.value = Boolean(prev.blockCharDieA)
  blockCharDieB.value = Boolean(prev.blockCharDieB)
  playClick()
  showToast('已回到上一個動作前的狀態')
}

const pickerOpen = ref(false)
const movePickerOpen = ref(false)
const zoomedMove = ref(null) // { side, move }

const currentPick = computed(() => (secretSide.value === 'A' ? pickA.value : pickB.value))
const currentMoves = computed(() => (secretSide.value === 'A' ? movesA.value : movesB.value))
const currentEvo1Moves = computed(() => (secretSide.value === 'A' ? evo1MovesA.value : evo1MovesB.value))
const currentEvo2Moves = computed(() => (secretSide.value === 'A' ? evo2MovesA.value : evo2MovesB.value))
const currentEvoBranchMoves = computed(() =>
  secretSide.value === 'A' ? evoBranchMovesA.value : evoBranchMovesB.value
)
const currentUseEvoSet = computed(() => (secretSide.value === 'A' ? useEvoSetA.value : useEvoSetB.value))
const currentDiceMode = computed(() => (secretSide.value === 'A' ? diceModeA.value : diceModeB.value))
const currentEnergyDice = computed(() => (secretSide.value === 'A' ? energyDiceA.value : energyDiceB.value))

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

const displayA = computed(() =>
  getBranchDisplayFighter(pickA.value, evoStageA.value, evoBranchA.value, evoBranchMovesA.value) ||
  getDisplayFighter(pickA.value, evoStageA.value)
)
const displayB = computed(() =>
  getBranchDisplayFighter(pickB.value, evoStageB.value, evoBranchB.value, evoBranchMovesB.value) ||
  getDisplayFighter(pickB.value, evoStageB.value)
)

const activeMovesA = computed(() => {
  if (!pickA.value) return []
  const branchDisp = getBranchDisplayFighter(pickA.value, evoStageA.value, evoBranchA.value, evoBranchMovesA.value)
  if (branchDisp) return branchDisp.moves.slice(0, 4)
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
  const branchDisp = getBranchDisplayFighter(pickB.value, evoStageB.value, evoBranchB.value, evoBranchMovesB.value)
  if (branchDisp) return branchDisp.moves.slice(0, 4)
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
  pushHistory()
  if (side === 'A') {
    lastMoveA.value = ''
    sealedMoveA.value = ''
    energyDeltaA.value = 0
    fixedOrientA.value = ''
    blockCharDieA.value = false
  } else {
    lastMoveB.value = ''
    sealedMoveB.value = ''
    energyDeltaB.value = 0
    fixedOrientB.value = ''
    blockCharDieB.value = false
  }
  battleLog.value.unshift(`R${roundNo.value}｜${side === 'A' ? labelA.value : labelB.value} 所有招式無法使用，跳過回合`)
  showToast('已跳過回合，下回合招式恢復使用')
  finishTurnAfterAction()
}

function energyDiceFor(side) {
  const taken = side === 'A' ? turnsA.value : turnsB.value
  const stage = side === 'A' ? evoStageA.value : evoStageB.value
  const delta = side === 'A' ? energyDeltaA.value : energyDeltaB.value
  return Math.max(0, 3 + stage + delta - (side === firstPlayer.value && taken === 0 ? 1 : 0))
}

function randomizeFirst() {
  firstPlayer.value = Math.random() < 0.5 ? 'A' : 'B'
  playClick()
  showToast(`抽籤結果：${firstPlayer.value === 'A' ? labelA.value : labelB.value} 先攻！`)
}

function openMovePicker() {
  if (!currentPick.value) return
  playClick()
  movePickerOpen.value = true
}

function confirmMovePicker() {
  movePickerOpen.value = false
  if (secretSide.value === 'A') movesCollapsedA.value = true
  else movesCollapsedB.value = true
  // 若為最佳配置，重算能量骰（處理龍/無屬性依招式更新）
  if (isVirtual.value && currentPick.value) {
    if (secretSide.value === 'A' && diceModeA.value === 'optimal') {
      energyDiceA.value = createOptimalDiceSet(pickA.value, currentBaseSelectedMoves.value, 3)
    } else if (secretSide.value === 'B' && diceModeB.value === 'optimal') {
      energyDiceB.value = createOptimalDiceSet(pickB.value, currentBaseSelectedMoves.value, 3)
    }
  }
  playClick()
}

function onInlineDiceModeUpdate(mode) {
  if (secretSide.value === 'A') diceModeA.value = mode
  else diceModeB.value = mode
}

function onInlineEnergyDiceUpdate(dice) {
  if (secretSide.value === 'A') energyDiceA.value = cloneDiceList(dice)
  else energyDiceB.value = cloneDiceList(dice)
}

function refreshCurrentOptimalDice() {
  if (!isVirtual.value || !currentPick.value) return
  if (secretSide.value === 'A' && diceModeA.value === 'optimal') {
    energyDiceA.value = createOptimalDiceSet(pickA.value, currentBaseSelectedMoves.value, 3)
  } else if (secretSide.value === 'B' && diceModeB.value === 'optimal') {
    energyDiceB.value = createOptimalDiceSet(pickB.value, currentBaseSelectedMoves.value, 3)
  }
}

function onDiceConfigConfirm(payload) {
  const cfg = diceCfgModal.value
  diceCfgModal.value = null
  if (!cfg) return

  if (cfg.context === 'setup') {
    if (cfg.side === 'A') {
      diceModeA.value = payload.mode
      energyDiceA.value = cloneDiceList(payload.dice)
    } else {
      diceModeB.value = payload.mode
      energyDiceB.value = cloneDiceList(payload.dice)
    }
    playClick()
    showToast(`已更新能量骰（${payload.mode === 'optimal' ? '最佳配置' : '自定義'}）`)
    return
  }

  // 對戰中：進化或能量骰增加招式額外配置（Req 6）
  if (cfg.side === 'A') {
    if (cfg.targetPool === 'permanent') {
      energyDiceA.value = [...energyDiceA.value, ...cloneDiceList(payload.dice)]
    } else {
      bonusDiceA.value = [...bonusDiceA.value, ...cloneDiceList(payload.dice)]
    }
  } else {
    if (cfg.targetPool === 'permanent') {
      energyDiceB.value = [...energyDiceB.value, ...cloneDiceList(payload.dice)]
    } else {
      bonusDiceB.value = [...bonusDiceB.value, ...cloneDiceList(payload.dice)]
    }
  }
  playClick()
  showToast(`已新增 ${payload.dice.length} 顆能量骰（${payload.mode === 'optimal' ? '最佳配置' : '自定義'}）！`)
  if (typeof cfg.after === 'function') cfg.after()
}

function applySnapshotToSide(side, snap, fighter) {
  if (!snap || !fighter) return
  const c = clonePresetSnapshot(snap)
  const baseMoves = c.baseMoves?.length ? c.baseMoves : [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const evo1Def = fighter.evolutionLine?.[0]
    ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[0].moves.length)
    : []
  const evo2Def = fighter.evolutionLine?.[1]
    ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[1].moves.length)
    : []
  const dice =
    c.energyDice?.length >= 3
      ? cloneDiceList(c.energyDice)
      : createOptimalDiceSet(fighter, baseMoves.map((i) => fighter.moves[i]).filter(Boolean), 3)
  if (side === 'A') {
    useEvoSetA.value = Boolean(fighter.canEvolve && c.useEvoSet)
    movesA.value = baseMoves
    evo1MovesA.value = c.evo1Moves?.length ? c.evo1Moves : evo1Def
    evo2MovesA.value = c.evo2Moves?.length ? c.evo2Moves : evo2Def
    diceModeA.value = c.diceMode || 'optimal'
    energyDiceA.value = dice
  } else {
    useEvoSetB.value = Boolean(fighter.canEvolve && c.useEvoSet)
    movesB.value = baseMoves
    evo1MovesB.value = c.evo1Moves?.length ? c.evo1Moves : evo1Def
    evo2MovesB.value = c.evo2Moves?.length ? c.evo2Moves : evo2Def
    diceModeB.value = c.diceMode || 'optimal'
    energyDiceB.value = dice
  }
}

function applySavedPresetToCurrent(presetId) {
  if (!presetId || !currentPick.value) return
  const p = presetsForFighter(currentPick.value.id).find((x) => x.id === presetId)
  if (!p) return
  applySnapshotToSide(secretSide.value, p, currentPick.value)
  playClick()
  showToast(`已暫時套用配置「${p.name}」（對戰調整不會更動原儲存配置）`)
}

function onSelectFighter(fighter, autoCollapse = false) {
  const defaultMoves = [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const evo1Default = fighter.evolutionLine?.[0]
    ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[0].moves.length)
    : []
  const evo2Default = fighter.evolutionLine?.[1]
    ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[1].moves.length)
    : []
  const branchDefaults = createDefaultEeveeBranchMoves(fighter)
  const pickedBaseMoves = defaultMoves.map((i) => fighter.moves[i]).filter(Boolean)
  if (secretSide.value === 'A') {
    pickA.value = fighter
    useEvoSetA.value = false
    evoBranchA.value = ''
    evoBranchMovesA.value = branchDefaults
    movesA.value = defaultMoves
    evo1MovesA.value = evo1Default
    evo2MovesA.value = evo2Default
    movesCollapsedA.value = true
    diceModeA.value = 'optimal'
    energyDiceA.value = createOptimalDiceSet(fighter, pickedBaseMoves, 3)
  } else {
    pickB.value = fighter
    useEvoSetB.value = false
    evoBranchB.value = ''
    evoBranchMovesB.value = branchDefaults
    movesB.value = defaultMoves
    evo1MovesB.value = evo1Default
    evo2MovesB.value = evo2Default
    movesCollapsedB.value = true
    diceModeB.value = 'optimal'
    energyDiceB.value = createOptimalDiceSet(fighter, pickedBaseMoves, 3)
  }
  const draftedSnap = (secretSide.value === 'A' ? draftPresetsA.value : draftPresetsB.value)?.[fighter.id]
  if (draftedSnap) {
    applySnapshotToSide(secretSide.value, draftedSnap, fighter)
  }
  pickerOpen.value = false
  if (!autoCollapse) movePickerOpen.value = true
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
    const prevLen = target.value.length
    const filtered = target.value.filter((i) => {
      const mv = fighter.moves[i]
      return mv && !mv.isEvolutionCard
    })
    while (filtered.length < prevLen) {
      const nextIdx = fighter.moves.findIndex((mv, i) => !mv.isEvolutionCard && !filtered.includes(i))
      if (nextIdx === -1) break
      filtered.push(nextIdx)
    }
    target.value = filtered.length ? filtered.sort((a, b) => a - b) : [0]
  }
  refreshCurrentOptimalDice()
  playClick()
  showToast(val ? '已啟用進化套組！請同時選擇一階／完全進化的招式（各最多 4 張）' : '已關閉進化套組，僅移除「進化！」招式卡')
}

function randomSecretPick() {
  const allowed = currentAllowedIds.value
  const pool = allowed?.length
    ? SELECTABLE_FIGHTERS.filter((f) => allowed.includes(f.id))
    : SELECTABLE_FIGHTERS
  const chosen = pool[Math.floor(Math.random() * pool.length)]
  onSelectFighter(isCrossGen.value ? decoratePlayerFighterForCrossGen(chosen) : chosen, true)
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
  refreshCurrentOptimalDice()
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

function toggleBranchMove(branchId, mIdx) {
  const isA = secretSide.value === 'A'
  const mapRef = isA ? evoBranchMovesA : evoBranchMovesB
  const cur = Array.isArray(mapRef.value?.[branchId])
    ? mapRef.value[branchId]
    : [0, 1, 2, 3]
  if (cur.includes(mIdx)) {
    if (cur.length <= 1) {
      showToast('每個進化分支至少保留 1 張招式卡')
      return
    }
    mapRef.value = { ...mapRef.value, [branchId]: cur.filter((i) => i !== mIdx) }
  } else {
    if (cur.length >= 4) {
      showToast('每個進化分支最多選擇 4 張招式卡')
      return
    }
    mapRef.value = { ...mapRef.value, [branchId]: [...cur, mIdx].sort((a, b) => a - b) }
  }
}

function assignRandomCpuPick() {
  const pool = isCrossGen.value
    ? getCrossGenNpcPool(draftMode.value, rosterPoolB.value)
    : draftMode.value === 'roster' && rosterPoolB.value.length
      ? SELECTABLE_FIGHTERS.filter((f) => rosterPoolB.value.includes(f.id))
      : SELECTABLE_FIGHTERS
  const cpuFighter = pool[Math.floor(Math.random() * pool.length)]
  const defaultMoves = isCrossGen.value
    ? pickNpcMoveIndices(cpuFighter)
    : [0, 1, 2, 3].filter((i) => i < cpuFighter.moves.length)
  pickB.value = cpuFighter
  evoBranchB.value = ''
  useEvoSetB.value = Boolean(cpuFighter.canEvolve)
  movesB.value = defaultMoves
  evo1MovesB.value = cpuFighter.evolutionLine?.[0] ? pickNpcMoveIndices(cpuFighter.evolutionLine[0]) : []
  evo2MovesB.value = cpuFighter.evolutionLine?.[1] ? pickNpcMoveIndices(cpuFighter.evolutionLine[1]) : []
  diceModeB.value = 'optimal'
  energyDiceB.value = createOptimalDiceSet(cpuFighter, defaultMoves.map((i) => cpuFighter.moves[i]).filter(Boolean), 3)
  movesCollapsedB.value = true
}

function confirmSecret() {
  if (!currentPick.value) {
    showToast('請先選擇 1 隻寶可夢')
    return
  }
  if (!isCpu.value) {
    if (draftMode.value === 'roster') {
      if (secretSide.value === 'B') {
        movesCollapsedB.value = true
        secretSide.value = 'A'
        secretRevealed.value = false
        showToast(`${labelB.value} 已完成暗選！請交給 ${labelA.value}`)
        return
      }
      movesCollapsedA.value = true
    } else if (secretSide.value === 'A') {
      movesCollapsedA.value = true
      secretSide.value = 'B'
      secretRevealed.value = false
      showToast(`${labelA.value} 已完成暗選！請交給 ${labelB.value}`)
      return
    }
  }
  if (isCpu.value) {
    assignRandomCpuPick()
  }
  movesCollapsedB.value = true
  evoStageA.value = 0
  evoStageB.value = 0
  lastMoveA.value = ''
  lastMoveB.value = ''
  sealedMoveA.value = ''
  sealedMoveB.value = ''
  sealPrompt.value = null
  bonusDiceA.value = []
  bonusDiceB.value = []
  energyDeltaA.value = 0
  energyDeltaB.value = 0
  fixedOrientA.value = ''
  fixedOrientB.value = ''
  blockCharDieA.value = false
  blockCharDieB.value = false
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  diceCfgModal.value = null
  if (isVirtual.value) {
    if (energyDiceA.value.length < 3) {
      energyDiceA.value = createOptimalDiceSet(pickA.value, activeMovesA.value, 3)
    }
    if (energyDiceB.value.length < 3) {
      energyDiceB.value = createOptimalDiceSet(pickB.value, activeMovesB.value, 3)
    }
  }
  evoStageA.value = 0
  evoStageB.value = 0
  evoBranchA.value = ''
  evoBranchB.value = ''
  const initHpB = isCrossGen.value ? (pickB.value?.hp || STANDARD_HP) : STANDARD_HP
  maxHpA.value = STANDARD_HP
  maxHpB.value = initHpB
  hpA.value = STANDARD_HP
  hpB.value = initHpB
  turnsA.value = 0
  turnsB.value = 0
  currentTurn.value = firstPlayer.value
  roundNo.value = 1
  winnerText.value = ''
  history.value = []
  battleLog.value = [
    `開打！${firstPlayer.value === 'A' ? labelA.value : labelB.value} 先攻（先攻首回合 2 顆能量骰，後續皆為 3 顆）`,
  ]
  phase.value = 'battle'
  playClick()
  maybeScheduleCpuTurn()
}

function openMoveCard(side, move) {
  if (phase.value !== 'battle' || currentTurn.value !== side || sealPrompt.value || virtualRollPrompt.value || selectDicePrompt.value || diceCfgModal.value) return
  if (isCpu.value && side === 'B') return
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

// 虛擬骰：在 MoveCardModal 點擊「確定使用此招式」（Req 10, 11, 12, 13）
function handleVirtualMoveConfirm() {
  const info = zoomedMove.value
  zoomedMove.value = null
  if (!info) return
  const { side, move } = info
  if (move.isEvolutionCard) {
    launchVirtualRoll(side, move, [])
    return
  }
  const isA = side === 'A'
  const basePool = isA ? energyDiceA.value : energyDiceB.value
  const extraPool = isA ? bonusDiceA.value : bonusDiceB.value
  const fullPool = [...basePool, ...extraPool]
  const needCount = Math.min(fullPool.length, energyDiceFor(side))

  // 若受減骰效果影響（needCount < fullPool.length），先讓玩家選要丟哪幾顆（Req 12）
  if (needCount > 0 && needCount < fullPool.length) {
    selectDicePrompt.value = {
      side,
      move,
      requiredCount: needCount,
      groups: [
        {
          key: side,
          label: `${isA ? labelA.value : labelB.value} 能量骰池`,
          badge: `可用 ${needCount} 顆`,
          dice: fullPool,
        },
      ],
    }
    showToast(`請先選擇本回合要擲出的 ${needCount} 顆能量骰`)
    return
  }

  launchVirtualRoll(side, move, fullPool.slice(0, needCount))
}

function onSelectDiceConfirm(chosenDice) {
  const p = selectDicePrompt.value
  selectDicePrompt.value = null
  if (!p) return
  launchVirtualRoll(p.side, p.move, chosenDice)
}

function launchVirtualRoll(side, move, diceToRoll, cpuFlag = false) {
  const isA = side === 'A'
  virtualRollPrompt.value = {
    side,
    move,
    diceToRoll,
    fixedOrientKey: isA ? fixedOrientA.value : fixedOrientB.value,
    blockCharDie: isA ? blockCharDieA.value : blockCharDieB.value,
    isCpu: cpuFlag,
  }
}

function onVirtualRollComplete(result) {
  const p = virtualRollPrompt.value
  virtualRollPrompt.value = null
  if (!p) return
  const { side, move } = p
  const isA = side === 'A'

  pushHistory()

  // 消耗本回合的臨時狀態（減骰/加骰/固定方向/禁角色骰）
  if (isA) {
    bonusDiceA.value = []
    energyDeltaA.value = 0
    fixedOrientA.value = ''
    blockCharDieA.value = false
  } else {
    bonusDiceB.value = []
    energyDeltaB.value = 0
    fixedOrientB.value = ''
    blockCharDieB.value = false
  }

  // 能量不足失敗（發動失敗同樣進入冷卻一回合）
  if (!move.isEvolutionCard && !result.energySuccess) {
    if (isA) lastMoveA.value = getMoveCooldownKey(move)
    else lastMoveB.value = getMoveCooldownKey(move)
    battleLog.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value}「${move.name}」虛擬擲骰能量不足，招式失敗！（下回合冷卻中）`)
    showToast('能量不足，招式失敗！該招式冷卻一回合')
    finishTurnAfterAction()
    return
  }

  if (isA) lastMoveA.value = getMoveCooldownKey(move)
  else lastMoveB.value = getMoveCooldownKey(move)

  // 進化卡處理（Req 6 + 兩段判定；跨世代伊布可選水／雷／火伊布分支）
  if (move.isEvolutionCard) {
    if (result.evoSuccess) {
      const baseFighter = isA ? pickA.value : pickB.value
      const stage = isA ? evoStageA.value : evoStageB.value
      const extraTurn = result.orient?.key === 'stand'

      const finishEvoWith = (nextEv, nextName, branchId = '') => {
        if (isA) {
          evoStageA.value = stage + 1
          if (branchId) evoBranchA.value = branchId
          maxHpA.value = nextEv.maxHp
          hpA.value = Math.min(nextEv.maxHp, hpA.value + 30)
          sealedMoveA.value = ''
        } else {
          evoStageB.value = stage + 1
          if (branchId) evoBranchB.value = branchId
          maxHpB.value = nextEv.maxHp
          hpB.value = Math.min(nextEv.maxHp, hpB.value + 30)
          sealedMoveB.value = ''
        }
        playEvolve()
        const afterEvo = () => {
          if (extraTurn) {
            if (isA) turnsA.value += 1
            else turnsB.value += 1
            battleLog.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value} 進化成功成為「${nextName}」並擲出【${result.orient.label}】→ 再進行一回合！`)
            showToast(`進化成功！${nextName}（擲出站立，再行動一回合！）`)
            maybeScheduleCpuTurn()
            return
          }
          battleLog.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value} 進化成功成為「${nextName}」（擲出【${result.orient.label}】結束回合）`)
          showToast(`進化成功！${nextName}`)
          finishTurnAfterAction()
        }
        if (p.isCpu) {
          const evoDisplay = isA ? displayA.value : displayB.value
          const newDie = createOptimalDiceSet(evoDisplay, isA ? activeMovesA.value : activeMovesB.value, 1)
          energyDiceB.value = [...energyDiceB.value, ...newDie]
          afterEvo()
        } else {
          diceCfgModal.value = {
            context: 'bonus',
            targetPool: 'permanent',
            side,
            fighter: isA ? displayA.value : displayB.value,
            selectedMoves: isA ? activeMovesA.value : activeMovesB.value,
            count: 1,
            mode: 'optimal',
            dice: createOptimalDiceSet(isA ? displayA.value : displayB.value, isA ? activeMovesA.value : activeMovesB.value, 1),
            title: `進化成功！新增 1 顆能量骰`,
            subtitle: `已進化為「${nextName}」，請配置永久新增的能量骰（最佳／自定義）。`,
            allowClose: false,
            confirmLabel: '✓ 加入能量骰並繼續',
            after: afterEvo,
          }
        }
      }

      if (baseFighter?.isEeveeBranch && stage === 0 && baseFighter.evolutionBranches?.length && !p.isCpu) {
        eeveeBranchPrompt.value = {
          side,
          branches: baseFighter.evolutionBranches,
          afterPick: (branch) => finishEvoWith(branch, branch.name, branch.id),
        }
        return
      }

      const nextEv = getNextStageInfo(baseFighter, stage)
      const nextName = getNextStageName(baseFighter, stage, pickText)
      if (nextEv) {
        finishEvoWith(nextEv, nextName)
        return
      }
    }
    // 進化失敗
    if (isA) sealedMoveA.value = ''
    else sealedMoveB.value = ''
    if (isEvoFailureExtraTurn(move, result.orient.key)) {
      if (isA) turnsA.value += 1
      else turnsB.value += 1
      battleLog.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value}「進化！」未成功，但擲出【${result.orient.label}】→ 再進行一回合！`)
      showToast('進化失敗，但擲出站立！可再行動一回合')
      maybeScheduleCpuTurn()
      return
    }
    battleLog.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value}「進化！」失敗（【${result.orient.label}】）`)
    finishTurnAfterAction()
    return
  }

  // 一般招式結算（含連擲 bonus + 能量數量 bonus）
  const atk = isA ? displayA.value : displayB.value
  const def = isA ? displayB.value : displayA.value
  const res = resolveMoveOutcome(move, result.orient.key, move.type || atk.type, def.weakness)
  const sp = result.specials || {}

  // 避免重複計算「傷害 +XX」和 multiRoll（同時避免首擲未命中時漏算後續命中）
  let totalDmg = res.damage
  if (typeof result.extraMultiBonusDamage === 'number') {
    totalDmg += result.extraMultiBonusDamage
  } else if (sp.multiRoll && result.multiHits > 1) {
    totalDmg += (result.multiHits - 1) * sp.multiRoll.bonusPerHit
  }
  if (result.energyBonusDamage > 0) {
    totalDmg += result.energyBonusDamage
  }

  if (isA) {
    hpB.value = Math.max(0, hpB.value - totalDmg)
    if (res.heal > 0) hpA.value = Math.min(maxHpA.value, hpA.value + res.heal)
    if (res.selfDamage > 0) hpA.value = Math.max(0, hpA.value - res.selfDamage)
  } else {
    hpA.value = Math.max(0, hpA.value - totalDmg)
    if (res.heal > 0) hpB.value = Math.min(maxHpB.value, hpB.value + res.heal)
    if (res.selfDamage > 0) hpB.value = Math.max(0, hpB.value - res.selfDamage)
  }

  // 套用能量骰增減與角色骰固定／封鎖效果
  if (sp.energySelfDelta) {
    if (isA) energyDeltaA.value += sp.energySelfDelta
    else energyDeltaB.value += sp.energySelfDelta
  }
  if (sp.energyOppDelta) {
    if (isA) energyDeltaB.value += sp.energyOppDelta
    else energyDeltaA.value += sp.energyOppDelta
  }
  if (sp.fixSelfNextOrient) {
    if (isA) fixedOrientA.value = result.orient.key
    else fixedOrientB.value = result.orient.key
  }
  if (sp.forceOppOrient) {
    if (isA) fixedOrientB.value = sp.forceOppOrient
    else fixedOrientA.value = sp.forceOppOrient
  }
  if (sp.blockOppCharDie) {
    if (isA) blockCharDieB.value = true
    else blockCharDieA.value = true
  }

  const extras = []
  if (res.bonusLabel) extras.push(res.bonusLabel)
  if (result.multiHits > 1) extras.push(`連擲成功 ${result.multiHits} 次`)
  if (result.energyBonusDamage > 0) extras.push(`能量加傷 +${result.energyBonusDamage}`)
  if (res.heal) extras.push(`回復 ${res.heal}`)
  if (sp.energySelfDelta > 0) extras.push(`下回合能量骰 +${sp.energySelfDelta}`)
  if (sp.energyOppDelta < 0) extras.push(`對手下回合能量骰 ${sp.energyOppDelta}`)
  if (sp.fixSelfNextOrient) extras.push(`下次固定【${result.orient.label}】`)
  if (sp.blockOppCharDie) extras.push('對手不能擲角色骰')

  battleLog.value.unshift(
    `R${roundNo.value}｜${isA ? labelA.value : labelB.value}「${move.name}」【${result.orient.label}】→ ${totalDmg} 傷害${extras.length ? `（${extras.join('、')}）` : ''}`
  )

  const targetHp = isA ? hpB.value : hpA.value
  const afterAll = () => {
    if (res.sealMove && targetHp > 0 && hpA.value > 0 && hpB.value > 0) {
      if (p.isCpu) {
        const cpuSeal = chooseCpuSealMove(activeMovesA.value, lastMoveA.value)
        if (cpuSeal) {
          sealedMoveA.value = getMoveCooldownKey(cpuSeal)
          battleLog.value.unshift(`R${roundNo.value}｜CPU 封鎖了 玩家 的「${cpuSeal.name}」！`)
          showToast(`CPU 封鎖了你的「${cpuSeal.name}」！`)
        }
        finishTurnAfterAction()
        return
      }
      sealPrompt.value = { attackerSide: side, targetSide: isA ? 'B' : 'A' }
      showToast('封鎖效果發動！請選擇要封鎖的對手招式')
      return
    }
    finishTurnAfterAction()
  }

  // 若招式效果增加自己下回合能量骰（Req 6），彈出配置視窗！
  if (sp.energySelfDelta > 0 && hpA.value > 0 && hpB.value > 0) {
    if (p.isCpu) {
      bonusDiceB.value = createOptimalDiceSet(atk, activeMovesB.value, sp.energySelfDelta)
      afterAll()
      return
    }
    diceCfgModal.value = {
      context: 'bonus',
      targetPool: 'bonus',
      side,
      fighter: atk,
      selectedMoves: isA ? activeMovesA.value : activeMovesB.value,
      count: sp.energySelfDelta,
      mode: 'optimal',
      dice: createOptimalDiceSet(atk, isA ? activeMovesA.value : activeMovesB.value, sp.energySelfDelta),
      title: `招式效果：能量骰 +${sp.energySelfDelta}`,
      subtitle: '請配置下回合額外獲得的能量骰（最佳／自定義）。',
      allowClose: false,
      confirmLabel: '✓ 確認額外能量骰',
      after: afterAll,
    }
    return
  }

  afterAll()
}

function maybeScheduleCpuTurn() {
  if (cpuTimer) clearTimeout(cpuTimer)
  if (!isCpu.value || phase.value !== 'battle' || currentTurn.value !== 'B') return
  cpuTimer = setTimeout(() => {
    if (!isCpu.value || phase.value !== 'battle' || currentTurn.value !== 'B') return
    if (allMovesBlocked('B')) {
      skipCooldownTurn('B')
      return
    }
    const pool = [...energyDiceB.value, ...bonusDiceB.value]
    const needCount = Math.min(pool.length, energyDiceFor('B'))
    const diceToRoll = pool.slice(0, needCount)
    const chosen = chooseCpuMove({
      attackerDisplay: displayB.value,
      defenderDisplay: displayA.value,
      defenderHp: hpA.value,
      attackerHp: hpB.value,
      attackerMaxHp: maxHpB.value,
      evoStage: evoStageB.value,
      canEvolveNext: Boolean(getNextStageInfo(pickB.value, evoStageB.value)),
      moves: activeMovesB.value,
      diceList: diceToRoll,
      isBlocked: (mv) => isMoveBlocked('B', mv),
      fixedOrientKey: fixedOrientB.value,
    })
    if (!chosen) {
      skipCooldownTurn('B')
      return
    }
    showToast(`CPU 使用「${chosen.name}」！`)
    launchVirtualRoll('B', chosen, diceToRoll, true)
  }, 600)
}

watch([phase, currentTurn], () => {
  maybeScheduleCpuTurn()
})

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
    else if (hpA.value <= 0) winnerText.value = `${labelB.value} 獲勝！`
    else winnerText.value = `${labelA.value} 獲勝！`
    battleLog.value.unshift(`對戰結束：${winnerText.value}`)
    return
  }

  currentTurn.value = acting === 'A' ? 'B' : 'A'
  if (currentTurn.value === firstPlayer.value) roundNo.value += 1
}

function handleMoveFail() {
  const acting = zoomedMove.value?.side
  const mv = zoomedMove.value?.move
  const mvName = mv?.name
  zoomedMove.value = null
  pushHistory()
  if (acting === 'A') lastMoveA.value = getMoveCooldownKey(mv)
  else lastMoveB.value = getMoveCooldownKey(mv)
  battleLog.value.unshift(`R${roundNo.value}｜${acting === 'A' ? '玩家 A' : '玩家 B'}「${mvName}」能量不夠，招式失敗！（下回合冷卻中）換對方行動。`)
  showToast('能量不夠，招式失敗！該招式冷卻一回合')
  finishTurnAfterAction()
}

function handleEvolveSuccess(payload) {
  const { side, move } = zoomedMove.value || {}
  zoomedMove.value = null
  if (!side) return
  const isA = side === 'A'
  const baseFighter = isA ? pickA.value : pickB.value
  const stage = isA ? evoStageA.value : evoStageB.value

  const finishPhysicalEvo = (nextEv, nextName, branchId = '') => {
    pushHistory()
    if (isA) {
      evoStageA.value = stage + 1
      if (branchId) evoBranchA.value = branchId
      maxHpA.value = nextEv.maxHp
      hpA.value = Math.min(nextEv.maxHp, hpA.value + 30)
      lastMoveA.value = getMoveCooldownKey(move)
      sealedMoveA.value = ''
    } else {
      evoStageB.value = stage + 1
      if (branchId) evoBranchB.value = branchId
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

  if (baseFighter?.isEeveeBranch && stage === 0 && baseFighter.evolutionBranches?.length) {
    eeveeBranchPrompt.value = {
      side,
      branches: baseFighter.evolutionBranches,
      afterPick: (branch) => finishPhysicalEvo(branch, branch.name, branch.id),
    }
    return
  }

  const nextEv = getNextStageInfo(baseFighter, stage)
  if (!nextEv) return
  const nextName = getNextStageName(baseFighter, stage, pickText)
  finishPhysicalEvo(nextEv, nextName)
}

function handleOrientationSelect(orient) {
  const { side, move } = zoomedMove.value
  zoomedMove.value = null
  pushHistory()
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
  const totalPhysDmg = res.damage + (orient.extraMultiBonusDamage || 0)

  if (isA) {
    hpB.value = Math.max(0, hpB.value - totalPhysDmg)
    if (res.heal > 0) hpA.value = Math.min(maxHpA.value, hpA.value + res.heal)
    if (res.selfDamage > 0) hpA.value = Math.max(0, hpA.value - res.selfDamage)
  } else {
    hpA.value = Math.max(0, hpA.value - totalPhysDmg)
    if (res.heal > 0) hpB.value = Math.min(maxHpB.value, hpB.value + res.heal)
    if (res.selfDamage > 0) hpB.value = Math.max(0, hpB.value - res.selfDamage)
  }

  const extras = []
  if (res.bonusLabel) extras.push(res.bonusLabel)
  if (res.heal) extras.push(`回復 ${res.heal}`)
  if (res.selfDamage) extras.push(`自傷 ${res.selfDamage}`)

  battleLog.value.unshift(
    `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「${move.name}」擲出【${orient.label}】→ 造成 ${totalPhysDmg} 傷害${extras.length ? `（${extras.join('、')}）` : ''}`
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
  pushHistory()
  if (side === 'A') hpA.value = Math.max(0, Math.min(maxHpA.value, hpA.value + delta))
  else hpB.value = Math.max(0, Math.min(maxHpB.value, hpB.value + delta))
  if (hpA.value === 0 || hpB.value === 0) {
    phase.value = 'finished'
    winnerText.value = hpA.value === 0 ? `${labelB.value} 獲勝！` : `${labelA.value} 獲勝！`
  }
}

function resetSecret() {
  if (cpuTimer) clearTimeout(cpuTimer)
  pickA.value = null
  pickB.value = null
  useEvoSetA.value = false
  useEvoSetB.value = false
  movesCollapsedA.value = false
  movesCollapsedB.value = false
  energyDiceA.value = []
  energyDiceB.value = []
  diceModeA.value = 'optimal'
  diceModeB.value = 'optimal'
  bonusDiceA.value = []
  bonusDiceB.value = []
  energyDeltaA.value = 0
  energyDeltaB.value = 0
  fixedOrientA.value = ''
  fixedOrientB.value = ''
  blockCharDieA.value = false
  blockCharDieB.value = false
  diceCfgModal.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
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
  secretSide.value = draftMode.value === 'roster' && !isCpu.value ? 'B' : 'A'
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
        :title="modeHeaderTitle"
        :subtitle="isVirtual ? (isCpu ? '固定 HP 120｜配置寶可夢、招式與能量骰，挑戰自動出招的 CPU！' : '固定 HP 120｜雙方暗選寶可夢、招式與能量骰，並由系統模擬擲骰判定！') : '固定 HP 120｜決定先攻後，雙方暗選 1 隻寶可夢與招式卡，同時翻開進入上下反向對戰'"
      >
        <template #actions>
          <button type="button" class="btn btn-secondary" @click="navigate(parentHubFor(currentView))">
            ← {{ t('duelBackToHub') }}
          </button>
        </template>
      </ViewHeader>

      <RosterDraftPanel
        v-if="!draftDone"
        :label-a="labelA"
        :label-b="labelB"
        :is-cpu="isCpu"
        :cross-gen="isCrossGen"
        :mode-name="modeHeaderTitle"
        @free="onDraftFree"
        @roster-complete="onDraftRosterComplete"
      />

      <template v-else>
      <!-- 先攻選擇 -->
      <div class="panel first-turn-bar">
        <span class="toolbar-lbl">決定先攻玩家：</span>
        <div class="segmented">
          <button type="button" :class="{ active: firstPlayer === 'A' }" @click="firstPlayer = 'A'">
            {{ labelA }} 先攻（首回 2 骰）
          </button>
          <button type="button" :class="{ active: firstPlayer === 'B' }" @click="firstPlayer = 'B'">
            {{ labelB }} 先攻（首回 2 骰）
          </button>
        </div>
        <button type="button" class="mini-btn" @click="randomizeFirst">隨機先攻</button>
      </div>

      <section class="panel secret-card">
        <div class="secret-head">
          <div>
            <h2>{{ isCpu ? `角色配置（${labelA}）` : `暗選模式（目前輪到：${secretSide === 'A' ? labelA : labelB}）` }}</h2>
            <p class="secret-sub">
              {{ isVirtual ? '請選擇 1 隻寶可夢、最多 4 張招式卡與 3 顆能量骰配置。' : '請秘密選擇 1 隻寶可夢與最多 4 張招式卡。' }}
            </p>
          </div>
          <button v-if="!isCpu" type="button" class="btn btn-secondary" @click="secretRevealed = !secretRevealed">
            {{ secretRevealed ? '隱藏畫面交給對方' : '顯示選擇畫面' }}
          </button>
        </div>

        <div v-if="!isCpu && !secretRevealed" class="secret-cover">
          <p>
            <strong>{{ secretSide === 'B' ? labelA : labelB }} 已暗選完畢！</strong>
            請將螢幕交給 <strong>{{ secretSide === 'A' ? labelA : labelB }}</strong> 後點擊顯示。
          </p>
          <button type="button" class="btn btn-lime" @click="secretRevealed = true">
            我是 {{ secretSide === 'A' ? labelA : labelB }}，開始暗選
          </button>
        </div>

        <div v-else class="secret-body">
          <RosterPreviewStrip
            v-if="draftMode === 'roster'"
            :label="secretSide === 'A' ? labelB : labelA"
            :fighter-ids="opponentRosterIds"
          />
          <div class="secret-pick-box">
            <button v-if="!currentPick" type="button" class="empty-pick" @click="pickerOpen = true">
              + {{ isCpu ? '選擇你的寶可夢' : '暗選你的寶可夢' }}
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

            <div v-if="currentPick" class="collapsed-summary">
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
              <div class="setup-action-row">
                <select
                  v-if="currentPick && presetsForFighter(currentPick.id).length > 0"
                  class="preset-apply-sel"
                  :value="''"
                  @change="applySavedPresetToCurrent($event.target.value); $event.target.value = ''"
                >
                  <option value="">套用儲存配置...</option>
                  <option v-for="p in presetsForFighter(currentPick.id)" :key="p.id" :value="p.id">
                    {{ p.name }}
                  </option>
                </select>
                <span v-if="isVirtual" class="pill pill-soft dice-mode-badge">
                  🎲 能量骰（{{ currentEnergyDice.length || 3 }} 顆）：{{ currentDiceMode === 'custom' ? '自定義' : '最佳配置' }}
                </span>
                <button type="button" class="btn btn-secondary edit-moves-btn" @click="openMovePicker">
                  {{ isVirtual ? '編輯招式與能量骰' : '編輯招式（招式卡圖鑑）' }}
                </button>
              </div>
            </div>
          </div>

          <div class="secret-actions">
            <button type="button" class="btn btn-secondary" @click="randomSecretPick">隨機選 1 隻</button>
            <button type="button" class="btn btn-lime" @click="confirmSecret">
              {{
                isCpu
                  ? '確認並開始對戰！'
                  : draftMode === 'roster'
                    ? secretSide === 'B'
                      ? `確認暗選，交給 ${labelA} →`
                      : '雙方完成暗選，開打！'
                    : secretSide === 'A'
                      ? `確認暗選，交給 ${labelB} →`
                      : '雙方完成暗選，開打！'
              }}
            </button>
          </div>
        </div>
      </section>
      </template>
    </template>

    <!-- 對戰階段 -->
    <template v-else>
      <div class="tabletop-layout">
        <!-- 上方：玩家 B / CPU（PvP 旋轉 180°，CPU 保持正向） -->
        <section
          class="panel player-half side-b"
          :class="{
            'is-flipped': !isCpu,
            'is-active': currentTurn === 'B' && phase === 'battle',
          }"
        >
          <div class="half-head">
            <span class="p-name">{{ labelB }}</span>
            <span v-if="evoStageB > 0" class="pill pill-evo">{{ getStageLabel(evoStageB) }}</span>
            <span v-else-if="useEvoSetB" class="pill pill-evo-soft">進化套組</span>
            <span class="pill" :class="energyDiceFor('B') < 3 ? 'pill-warn' : energyDiceFor('B') > 3 ? 'pill-lime' : 'pill-soft'">
              能量骰 {{ energyDiceFor('B') }} 顆{{ firstPlayer === 'B' && turnsB === 0 ? '（首攻）' : energyDeltaB > 0 ? `（+${energyDeltaB}）` : energyDeltaB < 0 ? `（${energyDeltaB}）` : '' }}
            </span>
            <span v-if="fixedOrientB" class="pill pill-fixed">固定方向</span>
            <span v-if="blockCharDieB" class="pill pill-blocked">禁角色骰</span>
            <span v-if="currentTurn === 'B' && phase === 'battle'" class="pill pill-lime">
              {{ isCpu ? 'CPU 思考中…' : '你的回合' }}
            </span>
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
              :disabled="isCpu || currentTurn !== 'B' || phase !== 'battle' || isMoveBlocked('B', mv)"
              @click="openMoveCard('B', mv)"
            >
              <span class="mv-name">{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</span>
              <span v-if="isMoveSealed('B', mv)" class="seal-tag">已封鎖</span>
              <span v-else-if="isMoveOnCooldown('B', mv)" class="cd-tag">冷卻中</span>
              <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
            </button>
          </div>
          <button
            v-if="!isCpu && currentTurn === 'B' && phase === 'battle' && allMovesBlocked('B')"
            type="button"
            class="mini-btn cd-skip-btn"
            @click="skipCooldownTurn('B')"
          >
            所有招式無法使用，跳過回合
          </button>
        </section>

        <!-- 中央狀態條 -->
        <div class="mid-bar">
          <span class="pill pill-dark mono">R{{ roundNo }} · {{ currentTurn === 'A' ? `${labelA} 回合` : `${labelB} 回合` }}</span>
          <div class="mid-btns">
            <button type="button" class="mini-btn" @click="logOpen = !logOpen">紀錄 ({{ battleLog.length }})</button>
            <button
              type="button"
              class="mini-btn undo-btn"
              :disabled="history.length === 0"
              @click="undoLastAction"
            >
              上一動作
            </button>
          </div>
          <span v-if="phase === 'finished'" class="pill pill-lime">{{ winnerText }}</span>
          <button v-if="phase === 'finished'" type="button" class="mini-btn" @click="resetSecret">再戰一場</button>
        </div>

        <!-- 下方：玩家 A / 玩家（正向 0°） -->
        <section
          class="panel player-half side-a"
          :class="{ 'is-active': currentTurn === 'A' && phase === 'battle' }"
        >
          <div class="half-head">
            <span class="p-name">{{ labelA }}</span>
            <span v-if="evoStageA > 0" class="pill pill-evo">{{ getStageLabel(evoStageA) }}</span>
            <span v-else-if="useEvoSetA" class="pill pill-evo-soft">進化套組</span>
            <span class="pill" :class="energyDiceFor('A') < 3 ? 'pill-warn' : energyDiceFor('A') > 3 ? 'pill-lime' : 'pill-soft'">
              能量骰 {{ energyDiceFor('A') }} 顆{{ firstPlayer === 'A' && turnsA === 0 ? '（首攻）' : energyDeltaA > 0 ? `（+${energyDeltaA}）` : energyDeltaA < 0 ? `（${energyDeltaA}）` : '' }}
            </span>
            <span v-if="fixedOrientA" class="pill pill-fixed">固定方向</span>
            <span v-if="blockCharDieA" class="pill pill-blocked">禁角色骰</span>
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
      :allowed-ids="currentAllowedIds"
      :cross-gen="isCrossGen"
      :title="`暗選寶可夢（${secretSide === 'A' ? labelA : labelB}）`"
      @close="pickerOpen = false"
      @select="onSelectFighter"
    />

    <EeveeBranchModal
      :open="!!eeveeBranchPrompt"
      :branches="eeveeBranchPrompt?.branches || []"
      :actor-label="eeveeBranchPrompt?.side === 'A' ? labelA : labelB"
      @select="(b) => { const fn = eeveeBranchPrompt?.afterPick; eeveeBranchPrompt = null; if (fn) fn(b) }"
    />

    <MovePickerModal
      :open="movePickerOpen"
      :fighter="currentPick"
      :use-evo-set="currentUseEvoSet"
      :base-moves="currentMoves"
      :evo1-moves="currentEvo1Moves"
      :evo2-moves="currentEvo2Moves"
      :evo-branch-moves="currentEvoBranchMoves"
      :show-energy-dice="isVirtual"
      :energy-dice="currentEnergyDice"
      :dice-mode="currentDiceMode"
      :title="`${secretSide === 'A' ? labelA : labelB} 招式卡選擇`"
      @update:use-evo-set="setUseEvoSet"
      @update:dice-mode="onInlineDiceModeUpdate"
      @update:energy-dice="onInlineEnergyDiceUpdate"
      @toggle-base="toggleMove"
      @toggle-evo1="(i) => toggleEvoMove(0, i)"
      @toggle-evo2="(i) => toggleEvoMove(1, i)"
      @toggle-branch="toggleBranchMove"
      @close="movePickerOpen = false"
      @confirm="confirmMovePicker"
    />

    <MoveCardModal
      :open="!!zoomedMove"
      :move="zoomedMove?.move"
      :fighter="zoomedMove?.side === 'A' ? displayA : displayB"
      :rotated="!isCpu && zoomedMove?.side === 'B'"
      :virtual-mode="isVirtual"
      :next-stage-name="zoomedMove ? getNextStageName(zoomedMove.side === 'A' ? pickA : pickB, zoomedMove.side === 'A' ? evoStageA : evoStageB, pickText) : ''"
      @confirm-use="handleVirtualMoveConfirm"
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
      :rotated="!isCpu && sealPrompt?.attackerSide === 'B'"
      @select="onSealSelect"
      @skip="onSealSkip"
    />

    <EnergyDiceConfigModal
      :open="!!diceCfgModal"
      :fighter="diceCfgModal?.fighter || null"
      :selected-moves="diceCfgModal?.selectedMoves || []"
      :dice-list="diceCfgModal?.dice || []"
      :count="diceCfgModal?.count || 3"
      :mode="diceCfgModal?.mode || 'optimal'"
      :title="diceCfgModal?.title || '配置能量骰'"
      :subtitle="diceCfgModal?.subtitle || ''"
      :confirm-label="diceCfgModal?.confirmLabel || '✓ 確認能量骰配置'"
      :allow-close="diceCfgModal?.allowClose !== false"
      @close="diceCfgModal = null"
      @confirm="onDiceConfigConfirm"
    />

    <SelectDiceModal
      :open="!!selectDicePrompt"
      :title="`選擇本回合能量骰（需選 ${selectDicePrompt?.requiredCount || 0} 顆）`"
      :subtitle="`受到能量骰數限制，請先勾選要擲出的能量骰，再進入擲骰。`"
      :groups="selectDicePrompt?.groups || []"
      :max-select="selectDicePrompt?.requiredCount || 0"
      :rotated="!isCpu && selectDicePrompt?.side === 'B'"
      @cancel="selectDicePrompt = null"
      @confirm="onSelectDiceConfirm"
    />

    <VirtualRollModal
      :open="!!virtualRollPrompt"
      :move="virtualRollPrompt?.move || null"
      :fighter="virtualRollPrompt?.side === 'A' ? displayA : displayB"
      :dice-to-roll="virtualRollPrompt?.diceToRoll || []"
      :fixed-orient-key="virtualRollPrompt?.fixedOrientKey || ''"
      :block-char-die="virtualRollPrompt?.blockCharDie || false"
      :is-cpu="virtualRollPrompt?.isCpu || false"
      :actor-label="virtualRollPrompt?.side === 'A' ? labelA : labelB"
      :rotated="!isCpu && virtualRollPrompt?.side === 'B'"
      @cancel="virtualRollPrompt = null"
      @complete="onVirtualRollComplete"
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
.mini-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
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
  padding-top: calc(env(safe-area-inset-top, 0px) + 56px);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 40px);
  max-width: min(760px, 100%);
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
.setup-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.dice-mode-badge {
  background: #fff8e1;
  border: 1px solid #f0c975;
  color: #6b4100;
  font-size: 11.5px;
  font-weight: 800;
}
.pill-fixed {
  background: #e3f2fd;
  color: #0d47a1;
}
.pill-blocked {
  background: #ffebee;
  color: #b71c1c;
}
</style>

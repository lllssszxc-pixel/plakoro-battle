<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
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
import { createOptimalDiceSet, cloneDiceList } from '../utils/virtualDice'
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
import SwitchRuleModal from '../components/SwitchRuleModal.vue'
import SwitchCharRollModal from '../components/SwitchCharRollModal.vue'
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

const SELECTABLE_FIGHTERS = FIGHTERS.filter((f) => f.series !== 'evolution')

const props = defineProps({
  mode: {
    type: String,
    default: '3on3', // '3on3' | 'gauntlet'
    validator: (v) => v === '3on3' || v === 'gauntlet',
  },
  diceMode: { type: String, default: 'physical' }, // 'physical' | 'virtual'
  opponentMode: { type: String, default: 'pvp' }, // 'pvp' | 'cpu'
  crossGen: { type: Boolean, default: false },
})

const { t, pickText } = useI18n()
const { currentView, navigate, parentHubFor } = useNavigation()
const { showToast } = useStore()
const { playClick, playRoll, playEvolve } = useSound()

const TEAM_SIZE = 3
const isGauntlet = computed(() => props.mode === 'gauntlet')
const isCrossGen = computed(() => Boolean(props.crossGen))
const isVirtual = computed(() => props.diceMode === 'virtual' || isCrossGen.value)
const isCpu = computed(() => isCrossGen.value || (isVirtual.value && props.opponentMode === 'cpu'))
const npcLeaderName = ref('')
const npcLeaderTitle = ref('')
const eeveeBranchPrompt = ref(null) // { slot, branches, afterPick }
const labelA = computed(() => (isCpu.value ? '玩家' : t('trainerA')))
const labelB = computed(() => {
  if (isCrossGen.value) return npcLeaderName.value ? npcLeaderName.value : '舊版 NPC'
  return isCpu.value ? 'CPU' : t('trainerB')
})
const allowSwitch = ref(false) // Req 3: 預設不可替換
const switchRule = ref('charDie') // 'charDie' | 'reduceEnergy'
const switchRuleModalOpen = ref(false)
const switchRollPrompt = ref(null) // { side, inSlotIdx }
const switchReducedEnergy = ref(false) // 當回合替換上場減少能量骰（固定 2 顆）
const isLeagueSwitch = computed(() => !isGauntlet.value && allowSwitch.value)
const switchRuleLabel = computed(() =>
  switchRule.value === 'reduceEnergy' ? '替換減能量骰(2顆)' : '替換擲角色骰'
)

const modeTitle = computed(() => {
  const fmt = isGauntlet.value ? t('formatGauntlet') : t('format3on3')
  if (isCrossGen.value) return `跨世代對戰！ · ${fmt}`
  if (!isVirtual.value) return `${t('modeDuel')} · ${fmt}`
  return `虛擬骰 (${isCpu.value ? 'CPU' : '朋友'}) · ${fmt}`
})

const modeSubtitle = computed(() => {
  const diceHint = isVirtual.value ? '含能量骰配置與系統模擬擲骰；' : ''
  if (isGauntlet.value) {
    return `固定 HP 120｜${diceHint}3 隻制暗選模式：決定先攻後各自選出 3 隻並指定首發。先攻首回合 2 顆能量骰，後續皆為 3 顆；留場維持原血量不回 120。`
  }
  if (allowSwitch.value) {
    const rTxt = switchRule.value === 'reduceEnergy' ? '替換上場直接攻擊但只能用 2 顆能量骰' : '替換上場擲角色骰，站立才可繼續'
    return `固定 HP 120｜${diceHint}可替換（${rTxt}）：決定先攻後選出 3 隻；先攻首回合 2 顆骰，後續皆 3 顆。`
  }
  return `固定 HP 120｜${diceHint}不可替換（3 隻暗選模式）：決定先攻後選出 3 隻並排順序 1、2、3；單邊輪流進攻，HP 歸 0 進下一場。`
})

function makeEmpty() {
  return [null, null, null]
}

function makeSlot(fighter, autoCollapse = false) {
  const selectedMoves = [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const baseMoves = selectedMoves.map((i) => fighter.moves[i]).filter(Boolean)
  return {
    uid: `${fighter.id}-${Math.random().toString(36).slice(2, 7)}`,
    fighter,
    useEvoSet: false,
    evoStage: 0,
    lastUsedMove: '',
    sealedMove: '',
    movesCollapsed: autoCollapse,
    selectedMoves,
    evo1Moves: fighter.evolutionLine?.[0]
      ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[0].moves.length)
      : [],
    evo2Moves: fighter.evolutionLine?.[1]
      ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[1].moves.length)
      : [],
    evoBranchId: '',
    evoBranchMoves: createDefaultEeveeBranchMoves(fighter),
    diceMode: 'optimal',
    energyDice: createOptimalDiceSet(fighter, baseMoves, 3),
    bonusDice: [],
    energyDelta: 0,
    fixedOrient: '',
    blockCharDie: false,
    hp: STANDARD_HP,
    maxHp: STANDARD_HP,
    ko: false,
    effects: [],
    result: null,
  }
}

function slotDisplay(slot) {
  if (!slot) return null
  return (
    getBranchDisplayFighter(slot.fighter, slot.evoStage || 0, slot.evoBranchId || '', slot.evoBranchMoves) ||
    getDisplayFighter(slot.fighter, slot.evoStage || 0)
  )
}

function slotMovesByStage(slot, stage) {
  if (!slot) return []
  const branchDisp = getBranchDisplayFighter(slot.fighter, stage, slot.evoBranchId || '', slot.evoBranchMoves)
  if (branchDisp) return branchDisp.moves.slice(0, 4)
  if (stage === 1 && slot.fighter.evolutionLine?.[0]) {
    const mvs = slot.fighter.evolutionLine[0].moves
    return slot.evo1Moves.map((i) => mvs[i]).filter(Boolean)
  }
  if (stage === 2 && slot.fighter.evolutionLine?.[1]) {
    const mvs = slot.fighter.evolutionLine[1].moves
    return slot.evo2Moves.map((i) => mvs[i]).filter(Boolean)
  }
  return slot.selectedMoves.map((i) => slot.fighter.moves[i]).filter(Boolean)
}

function slotActiveMoves(slot) {
  if (!slot) return []
  return slotMovesByStage(slot, slot.evoStage || 0)
}

function isSlotMoveOnCooldown(slot, move) {
  const key = getMoveCooldownKey(move)
  return Boolean(slot && key && key === slot.lastUsedMove)
}

function isSlotMoveSealed(slot, move) {
  const key = getMoveCooldownKey(move)
  return Boolean(slot && key && key === slot.sealedMove)
}

function isSlotMoveBlocked(slot, move) {
  return isSlotMoveOnCooldown(slot, move) || isSlotMoveSealed(slot, move)
}

function allSlotMovesBlocked(slot) {
  const list = slotActiveMoves(slot)
  return list.length > 0 && list.every((mv) => isSlotMoveBlocked(slot, mv))
}

function skipCooldownTurn(side) {
  if (phase.value !== 'battle' || currentTurnSide.value !== side) return
  pushHistory()
  const slot = side === 'A' ? activeA.value : activeB.value
  if (slot) {
    slot.lastUsedMove = ''
    slot.sealedMove = ''
    slot.bonusDice = []
    slot.energyDelta = 0
    slot.fixedOrient = ''
    slot.blockCharDie = false
  }
  logs.value.unshift(`R${roundNo.value}｜${side === 'A' ? labelA.value : labelB.value} 所有招式無法使用，跳過回合`)
  showToast('已跳過回合，下回合招式恢復使用')
  advanceTurn(side)
}

const phase = ref('secret') // 'secret' | 'battle' | 'finished'
const draftDone = ref(false)
const draftMode = ref('free') // 'free' | 'roster'
const rosterPoolA = ref([])
const rosterPoolB = ref([])
const firstPlayer = ref('A') // 'A' | 'B'
const secretSide = ref('A')
const secretRevealed = ref(true)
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
        ? `已選擇挑戰「${payload.leaderName}」！請從你的 6 隻陣容選出 3 隻出戰`
        : '雙方 6 隻陣容已確定！暗選時可查看對方陣容並從自己的 6 隻挑選'
    )
  } else {
    secretSide.value = 'B'
    secretRevealed.value = true
    showToast(`雙方 6 隻陣容已確定！請 ${labelB.value} 先暗選 3 隻，完成後再交給 ${labelA.value}`)
  }
}

const rosterA = ref(makeEmpty())
const rosterB = ref(makeEmpty())
const leadA = ref(0)
const leadB = ref(0)

const teamA = ref([])
const teamB = ref([])

const pickerTargetIdx = ref(null)
const movePickerIdx = ref(null)
const movePickerSlot = computed(() =>
  movePickerIdx.value !== null ? currentRoster.value[movePickerIdx.value] || null : null
)
const zoomedMove = ref(null) // { side, move }
const sealPrompt = ref(null) // { attackerSide, targetSide }
const diceCfgModal = ref(null) // { context: 'setup'|'bonus', targetPool?, side?, slot?, count, mode, dice, title, subtitle, allowClose, confirmLabel, after? }
const selectDicePrompt = ref(null) // { side, move, requiredCount, groups }
const virtualRollPrompt = ref(null) // { side, move, diceToRoll, fixedOrientKey, blockCharDie, isCpu }
const selectedTargetSide = ref(null) // 'A' | 'B' | null (visual tap-to-target)
const logOpen = ref(false)
let cpuTimer = null
onBeforeUnmount(() => {
  if (cpuTimer) clearTimeout(cpuTimer)
})

// Battle state
const currentTurnSide = ref('A')
const turnsTakenA = ref(0)
const turnsTakenB = ref(0)
const pendingBonusAttack = ref(false)
const switchModalSide = ref(null)
const boutIndex = ref(0)
const activeIdxA = ref(0)
const activeIdxB = ref(0)
const roundNo = ref(1)
const scoreA = ref(0)
const scoreB = ref(0)
const needSwitchSide = ref(null) // 'A' | 'B' | null
const boutFinished = ref(false)
const boutResultText = ref('')
const battleWinner = ref('')
const logs = ref([])
const history = ref([])

function snapshotSlots(arr) {
  return arr.map((s) => ({
    evoStage: s.evoStage,
    lastUsedMove: s.lastUsedMove,
    sealedMove: s.sealedMove,
    hp: s.hp,
    maxHp: s.maxHp,
    ko: s.ko,
    effects: [...(s.effects || [])],
    result: s.result,
    diceMode: s.diceMode || 'optimal',
    energyDice: cloneDiceList(s.energyDice || []),
    bonusDice: cloneDiceList(s.bonusDice || []),
    energyDelta: s.energyDelta || 0,
    fixedOrient: s.fixedOrient || '',
    blockCharDie: Boolean(s.blockCharDie),
  }))
}

function applySlotSnapshot(arr, snap) {
  snap.forEach((st, i) => {
    if (!arr[i]) return
    arr[i].evoStage = st.evoStage
    arr[i].lastUsedMove = st.lastUsedMove
    arr[i].sealedMove = st.sealedMove
    arr[i].hp = st.hp
    arr[i].maxHp = st.maxHp
    arr[i].ko = st.ko
    arr[i].effects = [...st.effects]
    arr[i].result = st.result
    arr[i].diceMode = st.diceMode || 'optimal'
    arr[i].energyDice = cloneDiceList(st.energyDice || [])
    arr[i].bonusDice = cloneDiceList(st.bonusDice || [])
    arr[i].energyDelta = st.energyDelta || 0
    arr[i].fixedOrient = st.fixedOrient || ''
    arr[i].blockCharDie = Boolean(st.blockCharDie)
  })
}

function pushHistory() {
  history.value.push({
    phase: phase.value,
    currentTurnSide: currentTurnSide.value,
    turnsTakenA: turnsTakenA.value,
    turnsTakenB: turnsTakenB.value,
    pendingBonusAttack: pendingBonusAttack.value,
    switchReducedEnergy: switchReducedEnergy.value,
    boutIndex: boutIndex.value,
    activeIdxA: activeIdxA.value,
    activeIdxB: activeIdxB.value,
    roundNo: roundNo.value,
    scoreA: scoreA.value,
    scoreB: scoreB.value,
    needSwitchSide: needSwitchSide.value,
    boutFinished: boutFinished.value,
    boutResultText: boutResultText.value,
    battleWinner: battleWinner.value,
    selectedTargetSide: selectedTargetSide.value,
    logs: [...logs.value],
    teamA: snapshotSlots(teamA.value),
    teamB: snapshotSlots(teamB.value),
  })
  if (history.value.length > 60) history.value.shift()
}

function undoLastAction() {
  const prev = history.value.pop()
  if (!prev) return
  if (cpuTimer) clearTimeout(cpuTimer)
  zoomedMove.value = null
  sealPrompt.value = null
  diceCfgModal.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  switchRollPrompt.value = null
  switchModalSide.value = null
  phase.value = prev.phase
  currentTurnSide.value = prev.currentTurnSide
  turnsTakenA.value = prev.turnsTakenA
  turnsTakenB.value = prev.turnsTakenB
  pendingBonusAttack.value = prev.pendingBonusAttack
  switchReducedEnergy.value = Boolean(prev.switchReducedEnergy)
  boutIndex.value = prev.boutIndex
  activeIdxA.value = prev.activeIdxA
  activeIdxB.value = prev.activeIdxB
  roundNo.value = prev.roundNo
  scoreA.value = prev.scoreA
  scoreB.value = prev.scoreB
  needSwitchSide.value = prev.needSwitchSide
  boutFinished.value = prev.boutFinished
  boutResultText.value = prev.boutResultText
  battleWinner.value = prev.battleWinner
  selectedTargetSide.value = prev.selectedTargetSide
  logs.value = prev.logs
  applySlotSnapshot(teamA.value, prev.teamA)
  applySlotSnapshot(teamB.value, prev.teamB)
  playClick()
  showToast('已回到上一個動作前的狀態')
}

const activeRosterRef = () => (secretSide.value === 'A' ? rosterA : rosterB)
const activeLeadRef = () => (secretSide.value === 'A' ? leadA : leadB)
const currentRoster = computed(() => (secretSide.value === 'A' ? rosterA.value : rosterB.value))
const currentLead = computed(() => (secretSide.value === 'A' ? leadA.value : leadB.value))

function energyDiceFor(side) {
  if (switchReducedEnergy.value && side === currentTurnSide.value) {
    return 2
  }
  const taken = side === 'A' ? turnsTakenA.value : turnsTakenB.value
  const slot = side === 'A' ? activeA.value : activeB.value
  const stage = slot?.evoStage || 0
  const delta = slot?.energyDelta || 0
  return Math.max(0, 3 + stage + delta - (side === firstPlayer.value && taken === 0 ? 1 : 0))
}

function randomizeFirst() {
  firstPlayer.value = Math.random() < 0.5 ? 'A' : 'B'
  playClick()
  showToast(`抽籤結果：${firstPlayer.value === 'A' ? labelA.value : labelB.value} 先攻！`)
}

function setSwitchRule(val) {
  if (val) {
    playClick()
    switchRuleModalOpen.value = true
    return
  }
  if (!allowSwitch.value) return
  allowSwitch.value = false
  resetToSecret()
  playClick()
}

function onSelectSwitchRule(rule) {
  switchRuleModalOpen.value = false
  const changed = !allowSwitch.value || switchRule.value !== rule
  switchRule.value = rule
  allowSwitch.value = true
  if (changed && phase.value !== 'secret') resetToSecret()
  playClick()
  showToast(`已設定為「可替換 · ${rule === 'reduceEnergy' ? '替換上來減少能量骰（2顆）' : '替換上來後擲角色骰'}」`)
}

function openPicker(idx) {
  pickerTargetIdx.value = idx
}

function applySnapshotToSlot(slot, snap) {
  if (!slot || !snap) return
  const c = clonePresetSnapshot(snap)
  const f = slot.fighter
  slot.useEvoSet = Boolean(f.canEvolve && c.useEvoSet)
  if (c.baseMoves?.length) slot.selectedMoves = [...c.baseMoves]
  if (c.evo1Moves?.length) slot.evo1Moves = [...c.evo1Moves]
  if (c.evo2Moves?.length) slot.evo2Moves = [...c.evo2Moves]
  slot.diceMode = c.diceMode || 'optimal'
  slot.energyDice =
    c.energyDice?.length >= 3
      ? cloneDiceList(c.energyDice)
      : createOptimalDiceSet(f, slotMovesByStage(slot, 0), 3)
}

function applySavedPresetToSlot(slot, presetId) {
  if (!slot || !presetId) return
  const p = presetsForFighter(slot.fighter.id).find((x) => x.id === presetId)
  if (!p) return
  applySnapshotToSlot(slot, p)
  playClick()
  showToast(`已暫時套用配置「${p.name}」（對戰調整不會更動原儲存配置）`)
}

function onSelectFighter(fighter) {
  if (pickerTargetIdx.value === null) return
  const idx = pickerTargetIdx.value
  const slot = makeSlot(fighter, true)
  const draftedSnap = (secretSide.value === 'A' ? draftPresetsA.value : draftPresetsB.value)?.[fighter.id]
  if (draftedSnap) applySnapshotToSlot(slot, draftedSnap)
  activeRosterRef().value[idx] = slot
  pickerTargetIdx.value = null
  movePickerIdx.value = idx
  playClick()
}

function openMovePicker(idx) {
  if (!currentRoster.value[idx]) return
  playClick()
  movePickerIdx.value = idx
}

function confirmMovePicker() {
  if (movePickerIdx.value !== null && currentRoster.value[movePickerIdx.value]) {
    currentRoster.value[movePickerIdx.value].movesCollapsed = true
  }
  movePickerIdx.value = null
  playClick()
}

function refreshSlotOptimalDice(slot) {
  if (!slot || slot.diceMode === 'custom') return
  slot.energyDice = createOptimalDiceSet(slot.fighter, slotMovesByStage(slot, 0), 3)
}

function onDiceConfigConfirm(payload) {
  const cfg = diceCfgModal.value
  diceCfgModal.value = null
  if (!cfg) return
  if (cfg.context === 'setup') {
    const slot = currentRoster.value[cfg.slotIdx]
    if (slot) {
      slot.diceMode = payload.mode
      slot.energyDice = cloneDiceList(payload.dice)
      showToast(`已更新「${pickText(slot.fighter.name)}」能量骰（${payload.mode === 'custom' ? '自定義' : '最佳配置'}）`)
    }
    return
  }
  if (cfg.context === 'bonus' && cfg.slot) {
    if (cfg.targetPool === 'permanent') {
      cfg.slot.energyDice = [...(cfg.slot.energyDice || []), ...cloneDiceList(payload.dice)]
    } else {
      cfg.slot.bonusDice = cloneDiceList(payload.dice)
    }
    showToast(`已配置新增能量骰 ${payload.dice.length} 顆！`)
    if (typeof cfg.after === 'function') cfg.after()
  }
}

function setSlotEvoSet(slot, val) {
  if (!slot?.fighter?.canEvolve) return
  slot.useEvoSet = val
  if (!val) {
    const prevLen = slot.selectedMoves.length
    const filtered = slot.selectedMoves.filter((i) => {
      const mv = slot.fighter.moves[i]
      return mv && !mv.isEvolutionCard
    })
    while (filtered.length < prevLen) {
      const nextIdx = slot.fighter.moves.findIndex((mv, i) => !mv.isEvolutionCard && !filtered.includes(i))
      if (nextIdx === -1) break
      filtered.push(nextIdx)
    }
    slot.selectedMoves = filtered.length ? filtered.sort((a, b) => a - b) : [0]
  }
  refreshSlotOptimalDice(slot)
  playClick()
  showToast(val ? '已啟用進化套組！請同時選擇一階／完全進化的招式（各最多 4 張）' : '已關閉進化套組，僅移除「進化！」招式卡')
}

function toggleMoveCard(slot, mIdx) {
  const mv = slot.fighter.moves[mIdx]
  if (isEvoMoveLocked(mv, slot.useEvoSet)) {
    showToast('請先選擇「使用進化套組」才能勾選「進化！」招式卡')
    return
  }
  const exists = slot.selectedMoves.includes(mIdx)
  if (exists && slot.selectedMoves.length <= 1) {
    showToast('每隻寶可夢至少保留 1 張招式卡')
    return
  }
  if (!exists && slot.selectedMoves.length >= 4) {
    showToast('每隻寶可夢最多選擇 4 張招式卡')
    return
  }
  slot.selectedMoves = exists
    ? slot.selectedMoves.filter((i) => i !== mIdx)
    : [...slot.selectedMoves, mIdx].sort((a, b) => a - b)
  refreshSlotOptimalDice(slot)
}

function toggleEvoMoveCard(slot, stageKey, mIdx) {
  const arr = slot[stageKey]
  const exists = arr.includes(mIdx)
  if (exists && arr.length <= 1) {
    showToast('每階段至少保留 1 張招式卡')
    return
  }
  if (!exists && arr.length >= 4) {
    showToast('每階段最多選擇 4 張招式卡')
    return
  }
  slot[stageKey] = exists ? arr.filter((i) => i !== mIdx) : [...arr, mIdx].sort((a, b) => a - b)
}

function toggleBranchMoveCard(slot, branchId, mIdx) {
  if (!slot.evoBranchMoves) slot.evoBranchMoves = createDefaultEeveeBranchMoves(slot.fighter)
  const cur = Array.isArray(slot.evoBranchMoves[branchId]) ? slot.evoBranchMoves[branchId] : [0, 1, 2, 3]
  if (cur.includes(mIdx)) {
    if (cur.length <= 1) {
      showToast('每個進化分支至少保留 1 張招式卡')
      return
    }
    slot.evoBranchMoves = { ...slot.evoBranchMoves, [branchId]: cur.filter((i) => i !== mIdx) }
  } else {
    if (cur.length >= 4) {
      showToast('每個進化分支最多選擇 4 張招式卡')
      return
    }
    slot.evoBranchMoves = { ...slot.evoBranchMoves, [branchId]: [...cur, mIdx].sort((a, b) => a - b) }
  }
}

function moveSlotOrder(idx, delta) {
  const target = idx + delta
  if (target < 0 || target >= TEAM_SIZE) return
  const rRef = activeRosterRef()
  const copy = [...rRef.value]
  ;[copy[idx], copy[target]] = [copy[target], copy[idx]]
  rRef.value = copy
}

function setLead(idx) {
  if (!activeRosterRef().value[idx]) return
  activeLeadRef().value = idx
  playClick()
}

function randomFillCurrent() {
  const allowed = currentAllowedIds.value
  const src = allowed?.length
    ? SELECTABLE_FIGHTERS.filter((f) => allowed.includes(f.id))
    : SELECTABLE_FIGHTERS
  const pool = [...src].sort(() => Math.random() - 0.5)
  activeRosterRef().value = pool
    .slice(0, TEAM_SIZE)
    .map((f) => makeSlot(isCrossGen.value ? decoratePlayerFighterForCrossGen(f) : f, true))
  activeLeadRef().value = 0
  playClick()
  showToast(`已為 ${secretSide.value === 'A' ? labelA.value : labelB.value} 隨機選出 3 隻寶可夢`)
}

function assignRandomCpuTeam() {
  const src = isCrossGen.value
    ? getCrossGenNpcPool(draftMode.value, rosterPoolB.value)
    : draftMode.value === 'roster' && rosterPoolB.value.length
      ? SELECTABLE_FIGHTERS.filter((f) => rosterPoolB.value.includes(f.id))
      : SELECTABLE_FIGHTERS
  const pool = [...src].sort(() => Math.random() - 0.5)
  rosterB.value = pool.slice(0, TEAM_SIZE).map((f) => {
    const slot = makeSlot(f, true)
    if (isCrossGen.value) {
      slot.selectedMoves = pickNpcMoveIndices(f)
      slot.useEvoSet = Boolean(f.canEvolve)
      slot.evo1Moves = f.evolutionLine?.[0] ? pickNpcMoveIndices(f.evolutionLine[0]) : []
      slot.evo2Moves = f.evolutionLine?.[1] ? pickNpcMoveIndices(f.evolutionLine[1]) : []
      slot.energyDice = createOptimalDiceSet(f, slotMovesByStage(slot, 0), 3)
    }
    return slot
  })
  leadB.value = 0
}

function cloneRosterToTeam(roster) {
  return roster.map((s) => {
    const initHp = isCrossGen.value ? (s.fighter?.hp || STANDARD_HP) : STANDARD_HP
    return {
      ...s,
      evoStage: 0,
      evoBranchId: '',
      lastUsedMove: '',
      sealedMove: '',
      diceMode: s.diceMode || 'optimal',
      energyDice: cloneDiceList(s.energyDice?.length ? s.energyDice : createOptimalDiceSet(s.fighter, slotMovesByStage(s, 0), 3)),
      bonusDice: [],
      energyDelta: 0,
      fixedOrient: '',
      blockCharDie: false,
      hp: initHp,
      maxHp: initHp,
      ko: false,
      effects: [],
      result: null,
    }
  })
}

function confirmSecretSide() {
  if (!activeRosterRef().value.every(Boolean)) {
    showToast('請先選滿 3 隻寶可夢並確認招式卡')
    return
  }
  if (isCpu.value) {
    rosterA.value.forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    assignRandomCpuTeam()
    teamA.value = cloneRosterToTeam(rosterA.value)
    teamB.value = cloneRosterToTeam(rosterB.value)
    launchBattle()
    return
  }
  if (draftMode.value === 'roster') {
    if (secretSide.value === 'B') {
      rosterB.value.forEach((s) => {
        if (s) s.movesCollapsed = true
      })
      secretSide.value = 'A'
      secretRevealed.value = false
      showToast(`${labelB.value} 已完成暗選！請交給 ${labelA.value}`)
      return
    }
    rosterA.value.forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    teamA.value = cloneRosterToTeam(rosterA.value)
    teamB.value = cloneRosterToTeam(rosterB.value)
    launchBattle()
    return
  }
  if (secretSide.value === 'A') {
    rosterA.value.forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    secretSide.value = 'B'
    secretRevealed.value = false
    showToast(`${labelA.value} 已完成暗選！請交給 ${labelB.value}`)
    return
  }
  rosterB.value.forEach((s) => {
    if (s) s.movesCollapsed = true
  })
  teamA.value = cloneRosterToTeam(rosterA.value)
  teamB.value = cloneRosterToTeam(rosterB.value)
  launchBattle()
}

function launchBattle() {
  boutIndex.value = 0
  scoreA.value = 0
  scoreB.value = 0
  roundNo.value = 1
  turnsTakenA.value = 0
  turnsTakenB.value = 0
  currentTurnSide.value = firstPlayer.value
  pendingBonusAttack.value = false
  switchModalSide.value = null
  needSwitchSide.value = null
  sealPrompt.value = null
  diceCfgModal.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  selectedTargetSide.value = null
  boutFinished.value = false
  boutResultText.value = ''
  battleWinner.value = ''
  history.value = []
  activeIdxA.value = isGauntlet.value ? leadA.value : 0
  activeIdxB.value = isGauntlet.value ? leadB.value : 0
  logs.value = [
    `開打！${firstPlayer.value === 'A' ? labelA.value : labelB.value} 先攻（先攻首回合 2 顆能量骰，後續皆為 3 顆）`,
  ]
  phase.value = 'battle'
  maybeScheduleCpuTurn()
}

const activeA = computed(() => teamA.value[activeIdxA.value])
const activeB = computed(() => teamB.value[activeIdxB.value])
const koCountA = computed(() => teamA.value.filter((s) => s?.ko).length)
const koCountB = computed(() => teamB.value.filter((s) => s?.ko).length)

const benchAliveA = computed(() =>
  teamA.value.map((slot, idx) => ({ slot, idx })).filter(({ slot, idx }) => slot && !slot.ko && idx !== activeIdxA.value)
)
const benchAliveB = computed(() =>
  teamB.value.map((slot, idx) => ({ slot, idx })).filter(({ slot, idx }) => slot && !slot.ko && idx !== activeIdxB.value)
)

function selectEnemyTarget(side) {
  if (phase.value !== 'battle' || boutFinished.value || needSwitchSide.value) return
  if (currentTurnSide.value === side) return
  selectedTargetSide.value = side
  playClick()
  const target = side === 'A' ? activeA.value : activeB.value
  if (target) {
    showToast(`已鎖定目標：${pickText(slotDisplay(target).name)}`)
  }
}

function openMoveCard(side, move) {
  if (
    phase.value !== 'battle' ||
    boutFinished.value ||
    needSwitchSide.value ||
    sealPrompt.value ||
    diceCfgModal.value ||
    selectDicePrompt.value ||
    virtualRollPrompt.value ||
    currentTurnSide.value !== side
  ) return
  if (isCpu.value && side === 'B') return
  const slot = side === 'A' ? activeA.value : activeB.value
  if (isSlotMoveSealed(slot, move)) {
    showToast(`「${move.name}」已被對手封鎖，本回合無法使用！`)
    return
  }
  if (isSlotMoveOnCooldown(slot, move)) {
    showToast(`「${move.name}」上一回合剛使用過，本回合冷卻中！`)
    return
  }
  playClick()
  zoomedMove.value = { side, move }
}

function handleVirtualMoveConfirm() {
  const info = zoomedMove.value
  zoomedMove.value = null
  if (!info) return
  const { side, move } = info
  if (move.isEvolutionCard) {
    launchVirtualRoll(side, move, [])
    return
  }
  const slot = side === 'A' ? activeA.value : activeB.value
  if (!slot) return
  const fullPool = [...(slot.energyDice || []), ...(slot.bonusDice || [])]
  const needCount = Math.min(fullPool.length, energyDiceFor(side))

  if (needCount > 0 && needCount < fullPool.length) {
    selectDicePrompt.value = {
      side,
      move,
      requiredCount: needCount,
      groups: [
        {
          key: side,
          label: `${side === 'A' ? labelA.value : labelB.value} · ${pickText(slotDisplay(slot).name)} 能量骰池`,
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
  const slot = side === 'A' ? activeA.value : activeB.value
  virtualRollPrompt.value = {
    side,
    move,
    diceToRoll,
    fixedOrientKey: slot?.fixedOrient || '',
    blockCharDie: Boolean(slot?.blockCharDie),
    isCpu: cpuFlag,
  }
}

function onVirtualRollComplete(result) {
  const p = virtualRollPrompt.value
  virtualRollPrompt.value = null
  if (!p) return
  const { side, move } = p
  const isA = side === 'A'
  const atk = isA ? activeA.value : activeB.value
  const def = isA ? activeB.value : activeA.value
  if (!atk || !def) return

  pushHistory()

  // 消耗臨時狀態
  atk.bonusDice = []
  atk.energyDelta = 0
  atk.fixedOrient = ''
  atk.blockCharDie = false

  if (!move.isEvolutionCard && !result.energySuccess) {
    atk.lastUsedMove = getMoveCooldownKey(move)
    logs.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value}「${move.name}」虛擬擲骰能量不足，招式失敗！（下回合冷卻中）`)
    showToast('能量不足，招式失敗！該招式冷卻一回合')
    advanceTurn(side)
    return
  }

  atk.lastUsedMove = getMoveCooldownKey(move)

  if (move.isEvolutionCard) {
    if (result.evoSuccess) {
      const extraTurn = result.orient?.key === 'stand'
      const finishEvoWith = (nextEv, nextName, branchId = '') => {
        atk.evoStage = (atk.evoStage || 0) + 1
        if (branchId) atk.evoBranchId = branchId
        atk.maxHp = nextEv.maxHp
        atk.hp = Math.min(nextEv.maxHp, atk.hp + 30)
        atk.sealedMove = ''
        playEvolve()
        const afterEvo = () => {
          if (extraTurn) {
            if (isA) turnsTakenA.value += 1
            else turnsTakenB.value += 1
            logs.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value} 進化成功成為「${nextName}」並擲出【${result.orient.label}】→ 再進行一回合！`)
            showToast(`進化成功！${nextName}（擲出站立，再行動一回合！）`)
            maybeScheduleCpuTurn()
            return
          }
          logs.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value} 進化成功成為「${nextName}」（擲出【${result.orient.label}】結束回合）`)
          showToast(`進化成功！${nextName}`)
          advanceTurn(side)
        }
        if (p.isCpu) {
          const newDie = createOptimalDiceSet(slotDisplay(atk), slotActiveMoves(atk), 1)
          atk.energyDice = [...(atk.energyDice || []), ...newDie]
          afterEvo()
        } else {
          diceCfgModal.value = {
            context: 'bonus',
            targetPool: 'permanent',
            side,
            slot: atk,
            fighter: slotDisplay(atk),
            selectedMoves: slotActiveMoves(atk),
            count: 1,
            mode: 'optimal',
            dice: createOptimalDiceSet(slotDisplay(atk), slotActiveMoves(atk), 1),
            title: '進化成功！新增 1 顆能量骰',
            subtitle: `已進化為「${nextName}」，請配置永久新增的能量骰（最佳／自定義）。`,
            allowClose: false,
            confirmLabel: '✓ 加入能量骰並繼續',
            after: afterEvo,
          }
        }
      }
      if (atk.fighter?.isEeveeBranch && (atk.evoStage || 0) === 0 && atk.fighter.evolutionBranches?.length && !p.isCpu) {
        eeveeBranchPrompt.value = {
          branches: atk.fighter.evolutionBranches,
          actorLabel: isA ? labelA.value : labelB.value,
          afterPick: (branch) => finishEvoWith(branch, branch.name, branch.id),
        }
        return
      }
      const nextEv = getNextStageInfo(atk.fighter, atk.evoStage || 0)
      const nextName = getNextStageName(atk.fighter, atk.evoStage || 0, pickText)
      if (nextEv) {
        finishEvoWith(nextEv, nextName)
        return
      }
    }
    atk.sealedMove = ''
    if (isEvoFailureExtraTurn(move, result.orient.key)) {
      if (isA) turnsTakenA.value += 1
      else turnsTakenB.value += 1
      logs.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value}「進化！」未成功，但擲出【${result.orient.label}】→ 再進行一回合！`)
      showToast('進化失敗，但擲出站立！可再行動一回合')
      maybeScheduleCpuTurn()
      return
    }
    logs.value.unshift(`R${roundNo.value}｜${isA ? labelA.value : labelB.value}「進化！」失敗（【${result.orient.label}】）`)
    advanceTurn(side)
    return
  }

  const atkDisplay = slotDisplay(atk)
  const defDisplay = slotDisplay(def)
  const res = resolveMoveOutcome(move, result.orient.key, move.type || atkDisplay.type, defDisplay.weakness)
  const sp = result.specials || {}
  const blocked = def.effects.includes('invincible')

  let totalDmg = res.damage
  if (typeof result.extraMultiBonusDamage === 'number') {
    totalDmg += result.extraMultiBonusDamage
  } else if (sp.multiRoll && result.multiHits > 1) {
    totalDmg += (result.multiHits - 1) * sp.multiRoll.bonusPerHit
  }
  if (result.energyBonusDamage > 0) totalDmg += result.energyBonusDamage
  const finalDmg = blocked ? 0 : totalDmg

  def.hp = Math.max(0, def.hp - finalDmg)
  if (res.heal > 0) atk.hp = Math.min(atk.maxHp, atk.hp + res.heal)
  if (res.selfDamage > 0) atk.hp = Math.max(0, atk.hp - res.selfDamage)
  res.effectsToAdd.forEach((ef) => {
    if (!atk.effects.includes(ef)) atk.effects.push(ef)
  })

  if (sp.energySelfDelta) atk.energyDelta = (atk.energyDelta || 0) + sp.energySelfDelta
  if (sp.energyOppDelta) def.energyDelta = (def.energyDelta || 0) + sp.energyOppDelta
  if (sp.fixSelfNextOrient) atk.fixedOrient = result.orient.key
  if (sp.forceOppOrient) def.fixedOrient = sp.forceOppOrient
  if (sp.blockOppCharDie) def.blockCharDie = true

  const extras = []
  if (blocked) extras.push('無敵擋下')
  if (res.bonusLabel) extras.push(res.bonusLabel)
  if (result.multiHits > 1) extras.push(`連擲成功 ${result.multiHits} 次`)
  if (result.energyBonusDamage > 0) extras.push(`能量加傷 +${result.energyBonusDamage}`)
  if (res.heal) extras.push(`回復 ${res.heal}`)
  if (sp.energySelfDelta > 0) extras.push(`下回合能量骰 +${sp.energySelfDelta}`)
  if (sp.energyOppDelta < 0) extras.push(`對手下回合能量骰 ${sp.energyOppDelta}`)
  if (sp.fixSelfNextOrient) extras.push(`下次固定【${result.orient.label}】`)
  if (sp.blockOppCharDie) extras.push('對手不能擲角色骰')

  logs.value.unshift(
    `R${roundNo.value}｜${isA ? labelA.value : labelB.value}「${move.name}」【${result.orient.label}】→ ${finalDmg} 傷${extras.length ? `（${extras.join('、')}）` : ''}`
  )

  const hadKo = checkKoState()
  const afterAll = () => {
    if (phase.value === 'battle' && !hadKo && res.sealMove && def.hp > 0) {
      if (p.isCpu) {
        const cpuSeal = chooseCpuSealMove(slotActiveMoves(def), def.lastUsedMove)
        if (cpuSeal) {
          def.sealedMove = getMoveCooldownKey(cpuSeal)
          logs.value.unshift(`R${roundNo.value}｜CPU 封鎖了 ${labelA.value} 的「${cpuSeal.name}」！`)
          showToast(`CPU 封鎖了你的「${cpuSeal.name}」！`)
        }
        advanceTurn(side)
        return
      }
      sealPrompt.value = { attackerSide: side, targetSide: isA ? 'B' : 'A' }
      showToast('封鎖效果發動！請選擇要封鎖的對手招式')
      return
    }
    if (phase.value === 'battle' && !boutFinished.value) {
      advanceTurn(side)
    }
  }

  if (sp.energySelfDelta > 0 && phase.value === 'battle' && !hadKo && atk.hp > 0) {
    if (p.isCpu) {
      atk.bonusDice = createOptimalDiceSet(atkDisplay, slotActiveMoves(atk), sp.energySelfDelta)
      afterAll()
      return
    }
    diceCfgModal.value = {
      context: 'bonus',
      targetPool: 'bonus',
      side,
      slot: atk,
      fighter: atkDisplay,
      selectedMoves: slotActiveMoves(atk),
      count: sp.energySelfDelta,
      mode: 'optimal',
      dice: createOptimalDiceSet(atkDisplay, slotActiveMoves(atk), sp.energySelfDelta),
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
  if (!isCpu.value || phase.value !== 'battle' || boutFinished.value) return
  if (needSwitchSide.value === 'B') {
    cpuTimer = setTimeout(() => {
      if (!isCpu.value || phase.value !== 'battle' || needSwitchSide.value !== 'B') return
      const next = benchAliveB.value[0]
      if (next) chooseKoReplacement('B', next.idx)
    }, 550)
    return
  }
  if (currentTurnSide.value !== 'B' || needSwitchSide.value) return
  cpuTimer = setTimeout(() => {
    if (!isCpu.value || phase.value !== 'battle' || boutFinished.value || needSwitchSide.value || currentTurnSide.value !== 'B') return
    const atk = activeB.value
    const def = activeA.value
    if (!atk || !def) return
    if (allSlotMovesBlocked(atk)) {
      skipCooldownTurn('B')
      return
    }
    const pool = [...(atk.energyDice || []), ...(atk.bonusDice || [])]
    const needCount = Math.min(pool.length, energyDiceFor('B'))
    const diceToRoll = pool.slice(0, needCount)
    const chosen = chooseCpuMove({
      attackerDisplay: slotDisplay(atk),
      defenderDisplay: slotDisplay(def),
      defenderHp: def.hp,
      attackerHp: atk.hp,
      attackerMaxHp: atk.maxHp,
      evoStage: atk.evoStage || 0,
      canEvolveNext: Boolean(getNextStageInfo(atk.fighter, atk.evoStage || 0)),
      moves: slotActiveMoves(atk),
      diceList: diceToRoll,
      isBlocked: (mv) => isSlotMoveBlocked(atk, mv),
      fixedOrientKey: atk.fixedOrient || '',
    })
    if (!chosen) {
      skipCooldownTurn('B')
      return
    }
    showToast(`CPU 使用「${chosen.name}」！`)
    launchVirtualRoll('B', chosen, diceToRoll, true)
  }, 650)
}

watch([phase, currentTurnSide, needSwitchSide, boutFinished], () => {
  maybeScheduleCpuTurn()
})

function checkKoState() {
  const a = activeA.value
  const b = activeB.value
  const aDown = a.hp <= 0
  const bDown = b.hp <= 0
  if (!aDown && !bDown) return false

  if (aDown) {
    a.hp = 0
    a.ko = true
    a.effects = []
    a.lastUsedMove = ''
    a.sealedMove = ''
  }
  if (bDown) {
    b.hp = 0
    b.ko = true
    b.effects = []
    b.lastUsedMove = ''
    b.sealedMove = ''
  }

  // 3on3 不可替換：單場結束進下一順序
  if (!isGauntlet.value && !allowSwitch.value) {
    boutFinished.value = true
    if (aDown && bDown) {
      boutResultText.value = `順序 ${boutIndex.value + 1}：平手`
    } else if (aDown) {
      scoreB.value += 1
      boutResultText.value = `順序 ${boutIndex.value + 1}：${labelB.value} 獲勝！`
    } else {
      scoreA.value += 1
      boutResultText.value = `順序 ${boutIndex.value + 1}：${labelA.value} 獲勝！`
    }
    logs.value.unshift(boutResultText.value)
    return true
  }

  // 3on3 可替換 或 車輪戰（3 隻制）
  if (koCountA.value >= TEAM_SIZE || koCountB.value >= TEAM_SIZE) {
    phase.value = 'finished'
    battleWinner.value =
      koCountA.value >= TEAM_SIZE ? `${labelB.value} 獲勝！（打敗 3 隻）` : `${labelA.value} 獲勝！（打敗 3 隻）`
    logs.value.unshift(`對戰結束：${battleWinner.value}`)
    return true
  }

  if (aDown) {
    needSwitchSide.value = 'A'
    logs.value.unshift(`${labelA.value} 的 ${pickText(slotDisplay(a).name)} 歸零！請選擇下一隻上場寶可夢。`)
  } else if (bDown) {
    needSwitchSide.value = 'B'
    logs.value.unshift(`${labelB.value} 的 ${pickText(slotDisplay(b).name)} 歸零！請選擇下一隻上場寶可夢。`)
  }
  return true
}

function advanceTurn(actingSide) {
  const actingSlot = actingSide === 'A' ? activeA.value : activeB.value
  if (actingSlot) actingSlot.sealedMove = ''
  if (actingSide === 'A') turnsTakenA.value += 1
  else turnsTakenB.value += 1
  pendingBonusAttack.value = false
  switchReducedEnergy.value = false
  selectedTargetSide.value = null
  currentTurnSide.value = actingSide === 'A' ? 'B' : 'A'
  if (currentTurnSide.value === firstPlayer.value) roundNo.value += 1
}

function handleMoveFail() {
  const { side, move } = zoomedMove.value
  zoomedMove.value = null
  pushHistory()
  const slot = side === 'A' ? activeA.value : activeB.value
  if (slot) slot.lastUsedMove = getMoveCooldownKey(move)
  logs.value.unshift(`R${roundNo.value}｜${side === 'A' ? '玩家 A' : '玩家 B'}「${move.name}」能量不夠，招式失敗！（下回合冷卻中）`)
  showToast('能量不夠，招式失敗！該招式冷卻一回合')
  advanceTurn(side)
}

function handleEvolveSuccess(payload) {
  const { side, move } = zoomedMove.value || {}
  zoomedMove.value = null
  if (!side) return
  const slot = side === 'A' ? activeA.value : activeB.value
  if (!slot) return

  const finishPhysicalEvo = (nextEv, nextName, branchId = '') => {
    pushHistory()
    slot.evoStage = (slot.evoStage || 0) + 1
    if (branchId) slot.evoBranchId = branchId
    slot.maxHp = nextEv.maxHp
    slot.hp = Math.min(nextEv.maxHp, slot.hp + 30)
    slot.lastUsedMove = getMoveCooldownKey(move)
    slot.sealedMove = ''

    playEvolve()
    const orientLabel = payload?.orient?.label || '未指定'
    if (payload?.extraTurn) {
      if (side === 'A') turnsTakenA.value += 1
      else turnsTakenB.value += 1
      logs.value.unshift(
        `R${roundNo.value}｜${side === 'A' ? '玩家 A' : '玩家 B'} 進化成功成為「${nextName}」（HP +30，上限 ${nextEv.maxHp}，能量骰 ${nextEv.diceCount} 顆），並擲出【${orientLabel}】→ 再進行一個回合！`
      )
      showToast(`進化成功！${nextName}（擲出站立，再行動一回合！）`)
      return
    }

    logs.value.unshift(
      `R${roundNo.value}｜${side === 'A' ? '玩家 A' : '玩家 B'} 進化成功！成為「${nextName}」（HP +30，上限 ${nextEv.maxHp}，能量骰 ${nextEv.diceCount} 顆，擲出【${orientLabel}】結束回合）`
    )
    showToast(`進化成功！${nextName}（HP +30、能量骰 +1）`)
    advanceTurn(side)
  }

  if (slot.fighter?.isEeveeBranch && (slot.evoStage || 0) === 0 && slot.fighter.evolutionBranches?.length) {
    eeveeBranchPrompt.value = {
      branches: slot.fighter.evolutionBranches,
      actorLabel: side === 'A' ? labelA.value : labelB.value,
      afterPick: (branch) => finishPhysicalEvo(branch, branch.name, branch.id),
    }
    return
  }

  const nextEv = getNextStageInfo(slot.fighter, slot.evoStage || 0)
  if (!nextEv) return
  const nextName = getNextStageName(slot.fighter, slot.evoStage || 0, pickText)
  finishPhysicalEvo(nextEv, nextName)
}

function handleOrientationSelect(orient) {
  const { side, move } = zoomedMove.value
  zoomedMove.value = null
  pushHistory()
  playRoll()

  const isA = side === 'A'
  const atk = isA ? activeA.value : activeB.value
  if (atk) atk.lastUsedMove = getMoveCooldownKey(move)

  if (move.isEvolutionCard) {
    if (atk) atk.sealedMove = ''
    if (isEvoFailureExtraTurn(move, orient.key)) {
      if (isA) turnsTakenA.value += 1
      else turnsTakenB.value += 1
      logs.value.unshift(
        `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「進化！」未擲出進化符號，但擲出【${orient.label}】→ 再進行一個回合！`
      )
      showToast('進化失敗，但擲出站立！可再進行一回合')
      return
    }
    logs.value.unshift(
      `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「進化！」未擲出進化符號，擲出【${orient.label}】→ 進化失敗（結束回合）`
    )
    showToast('進化失敗，回合結束')
    advanceTurn(side)
    return
  }

  const def = isA ? activeB.value : activeA.value
  const atkDisplay = slotDisplay(atk)
  const defDisplay = slotDisplay(def)
  const res = resolveMoveOutcome(move, orient.key, move.type || atkDisplay.type, defDisplay.weakness)

  const blocked = def.effects.includes('invincible')
  const finalDmg = blocked ? 0 : res.damage + (orient.extraMultiBonusDamage || 0)
  def.hp = Math.max(0, def.hp - finalDmg)
  if (res.heal > 0) atk.hp = Math.min(atk.maxHp, atk.hp + res.heal)
  if (res.selfDamage > 0) atk.hp = Math.max(0, atk.hp - res.selfDamage)
  res.effectsToAdd.forEach((ef) => {
    if (!atk.effects.includes(ef)) atk.effects.push(ef)
  })

  logs.value.unshift(
    `R${roundNo.value}｜${isA ? '玩家 A' : '玩家 B'}「${move.name}」【${orient.label}】→ ${finalDmg} 傷${blocked ? '（無敵擋下）' : ''}${res.bonusLabel ? `（${res.bonusLabel}）` : ''}${res.heal ? `、回復 ${res.heal}` : ''}`
  )

  const hadKo = checkKoState()
  if (phase.value === 'battle' && !hadKo && res.sealMove && def.hp > 0) {
    sealPrompt.value = { attackerSide: side, targetSide: isA ? 'B' : 'A' }
    showToast('封鎖效果發動！請選擇要封鎖的對手招式')
    return
  }
  if (phase.value === 'battle') {
    advanceTurn(side)
  }
}

function onSealSelect(mv) {
  const info = sealPrompt.value
  sealPrompt.value = null
  if (!info) return
  const target = info.targetSide === 'A' ? activeA.value : activeB.value
  if (target) target.sealedMove = getMoveCooldownKey(mv)
  playClick()
  logs.value.unshift(
    `R${roundNo.value}｜${info.attackerSide === 'A' ? '玩家 A' : '玩家 B'} 封鎖了 ${info.targetSide === 'A' ? '玩家 A' : '玩家 B'} 的「${mv.name}」！（下回合禁用）`
  )
  showToast(`已封鎖對手招式「${mv.name}」！`)
  advanceTurn(info.attackerSide)
}

function onSealSkip() {
  const info = sealPrompt.value
  sealPrompt.value = null
  if (!info) return
  showToast('無可封鎖招式，結束回合')
  advanceTurn(info.attackerSide)
}

function chooseKoReplacement(side, idx) {
  const slot = (side === 'A' ? teamA : teamB).value[idx]
  if (!slot || slot.ko) return
  pushHistory()
  if (side === 'A') activeIdxA.value = idx
  else activeIdxB.value = idx
  needSwitchSide.value = null
  playClick()
  logs.value.unshift(`${side === 'A' ? '玩家 A' : '玩家 B'} 派出 ${pickText(slotDisplay(slot).name)} 上場！`)
}

function doVoluntarySwitch(side, nextIdx) {
  const isA = side === 'A'
  const outSlot = isA ? activeA.value : activeB.value
  const team = isA ? teamA.value : teamB.value
  const inSlot = team[nextIdx]
  if (!inSlot || inSlot.ko) return

  pushHistory()
  outSlot.effects = []
  outSlot.lastUsedMove = ''
  outSlot.sealedMove = ''
  if (isA) activeIdxA.value = nextIdx
  else activeIdxB.value = nextIdx
  switchModalSide.value = null

  if (switchRule.value === 'reduceEnergy') {
    pendingBonusAttack.value = true
    switchReducedEnergy.value = true
    playClick()
    logs.value.unshift(`${isA ? labelA.value : labelB.value} 替換 ${pickText(slotDisplay(inSlot).name)}上場，可直接攻擊（本回合限 2 顆能量骰）！`)
    showToast('替換上場！可直接攻擊（本回合限用 2 顆能量骰）')
    return
  }

  // charDie：跳出僅模擬擲角色骰的視窗
  switchRollPrompt.value = { side, inSlotIdx: nextIdx }
}

function onSwitchRollComplete(orient) {
  const p = switchRollPrompt.value
  switchRollPrompt.value = null
  if (!p) return
  const isA = p.side === 'A'
  const inSlot = (isA ? teamA.value : teamB.value)[p.inSlotIdx]
  const name = inSlot ? pickText(slotDisplay(inSlot).name) : ''
  if (orient?.key === 'stand') {
    pendingBonusAttack.value = true
    logs.value.unshift(`${isA ? labelA.value : labelB.value} 替換 ${name}，擲出「站立」→ 可繼續本回合！`)
    showToast('擲出「站立」！可繼續攻擊')
  } else {
    logs.value.unshift(`${isA ? labelA.value : labelB.value} 替換 ${name}，擲出「${orient?.label || '非站立'}」→ 回合結束！`)
    showToast('未擲出站立，回合結束')
    advanceTurn(p.side)
  }
}

function nextBout3on3() {
  pushHistory()
  if (boutIndex.value >= 2) {
    phase.value = 'finished'
    battleWinner.value =
      scoreA.value === scoreB.value
        ? `3on3 平手（${scoreA.value}:${scoreB.value}）`
        : scoreA.value > scoreB.value
          ? `${labelA.value} 獲勝（${scoreA.value}:${scoreB.value}）`
          : `${labelB.value} 獲勝（${scoreB.value}:${scoreA.value}）`
    return
  }
  boutIndex.value += 1
  activeIdxA.value = boutIndex.value
  activeIdxB.value = boutIndex.value
  boutFinished.value = false
  selectedTargetSide.value = null
  currentTurnSide.value = firstPlayer.value
  logs.value.unshift(
    `進入順序 ${boutIndex.value + 1}：${pickText(slotDisplay(activeA.value).name)} VS ${pickText(slotDisplay(activeB.value).name)}`
  )
}

function adjustHp(side, delta) {
  pushHistory()
  const slot = side === 'A' ? activeA.value : activeB.value
  slot.hp = Math.max(0, Math.min(slot.maxHp, slot.hp + delta))
  checkKoState()
}

function resetToSecret() {
  if (cpuTimer) clearTimeout(cpuTimer)
  rosterA.value = makeEmpty()
  rosterB.value = makeEmpty()
  leadA.value = 0
  leadB.value = 0
  secretSide.value = draftMode.value === 'roster' && !isCpu.value ? 'B' : 'A'
  secretRevealed.value = true
  needSwitchSide.value = null
  boutFinished.value = false
  switchModalSide.value = null
  switchRollPrompt.value = null
  switchReducedEnergy.value = false
  pendingBonusAttack.value = false
  zoomedMove.value = null
  sealPrompt.value = null
  diceCfgModal.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  selectedTargetSide.value = null
  phase.value = 'secret'
}
</script>

<template>
  <main class="view-shell" :class="{ 'tabletop-shell': phase !== 'secret' }">
    <!-- 暗選階段 -->
    <template v-if="phase === 'secret'">
      <ViewHeader :title="modeTitle" :subtitle="modeSubtitle">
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
        :mode-name="modeTitle"
        @free="onDraftFree"
        @roster-complete="onDraftRosterComplete"
      />

      <template v-else>
      <div class="panel setup-toolbar">
        <div class="rule-row">
          <span class="pill pill-dark mono">HP 固定 120</span>
          <span class="toolbar-lbl">先攻：</span>
          <div class="segmented">
            <button type="button" :class="{ active: firstPlayer === 'A' }" @click="firstPlayer = 'A'">
              {{ labelA }} 先攻
            </button>
            <button type="button" :class="{ active: firstPlayer === 'B' }" @click="firstPlayer = 'B'">
              {{ labelB }} 先攻
            </button>
          </div>
          <button type="button" class="mini-btn" @click="randomizeFirst">隨機</button>

          <template v-if="!isGauntlet">
            <span class="toolbar-lbl">替換：</span>
            <div class="segmented">
              <button type="button" :class="{ active: !allowSwitch }" @click="setSwitchRule(false)">不可替換</button>
              <button type="button" :class="{ active: allowSwitch }" @click="setSwitchRule(true)">可替換</button>
            </div>
            <button v-if="allowSwitch" type="button" class="mini-btn" @click="switchRuleModalOpen = true">
              {{ switchRuleLabel }} ▾
            </button>
          </template>
        </div>

        <button type="button" class="btn btn-secondary" @click="randomFillCurrent">隨機選出 3 隻</button>
      </div>

      <section class="panel secret-card">
        <div class="secret-head">
          <div>
            <h2>{{ isCpu ? `隊伍配置（${labelA}）` : `暗選 3 隻寶可夢（目前輪到：${secretSide === 'A' ? labelA : labelB}）` }}</h2>
            <p class="secret-sub">
              <template v-if="isGauntlet">選出 3 隻並指定 1 隻「首發」{{ isVirtual ? '，並設定每隻的能量骰。' : '。' }}</template>
              <template v-else-if="allowSwitch">選出 3 隻，第 1 欄自動作為首發{{ isVirtual ? '，並設定每隻的能量骰。' : '。' }}</template>
              <template v-else>選出 3 隻並排列順序 1、2、3{{ isVirtual ? '，並設定每隻的能量骰。' : '。' }}</template>
            </p>
          </div>
          <button v-if="!isCpu" type="button" class="btn btn-secondary" @click="secretRevealed = !secretRevealed">
            {{ secretRevealed ? '隱藏畫面交給對方' : '顯示選擇畫面' }}
          </button>
        </div>

        <div v-if="!isCpu && !secretRevealed" class="secret-cover">
          <p>
            <strong>{{ secretSide === 'B' ? labelA : labelB }} 已完成暗選！</strong>請將螢幕交給 <strong>{{ secretSide === 'A' ? labelA : labelB }}</strong> 後點擊顯示。
          </p>
          <button type="button" class="btn btn-lime" @click="secretRevealed = true">
            我是 {{ secretSide === 'A' ? labelA : labelB }}，開始暗選
          </button>
        </div>

        <template v-else>
          <RosterPreviewStrip
            v-if="draftMode === 'roster'"
            :label="secretSide === 'A' ? labelB : labelA"
            :fighter-ids="opponentRosterIds"
          />
          <div class="slots-grid-3">
            <article v-for="(slot, idx) in currentRoster" :key="idx" class="slot-card">
              <div class="slot-top">
                <span v-if="!isGauntlet && !allowSwitch" class="order-badge mono">順序 {{ idx + 1 }}</span>
                <button
                  v-else-if="isGauntlet && slot"
                  type="button"
                  class="pill lead-btn"
                  :class="currentLead === idx ? 'pill-lime' : 'pill-soft'"
                  @click="setLead(idx)"
                >
                  {{ currentLead === idx ? '★ 首發' : '設為首發' }}
                </button>
                <span v-else class="order-badge mono">{{ idx === 0 ? '首發' : `候補 ${idx}` }}</span>

                <div v-if="!isGauntlet && !allowSwitch" class="order-arrows">
                  <button type="button" :disabled="idx === 0" @click="moveSlotOrder(idx, -1)">▲</button>
                  <button type="button" :disabled="idx === 2" @click="moveSlotOrder(idx, 1)">▼</button>
                </div>
              </div>

              <button v-if="!slot" type="button" class="empty-pick" @click="openPicker(idx)">+ {{ isCpu ? '選擇寶可夢' : '暗選寶可夢' }} {{ idx + 1 }}</button>
              <div v-else class="filled-slot">
                <div class="filled-head">
                  <FighterFigure :fighter="slot.fighter" :size="52" />
                  <div class="filled-meta">
                    <div class="code-sm mono">{{ slot.fighter.code }}</div>
                    <div class="filled-name">{{ pickText(slot.fighter.name) }}</div>
                    <div class="badge-row">
                      <TypeBadge :type-id="slot.fighter.type" compact />
                      <span class="hp-sm">弱</span>
                      <TypeBadge :type-id="slot.fighter.weakness" compact />
                    </div>
                  </div>
                  <button type="button" class="mini-btn" @click="openPicker(idx)">更換</button>
                </div>
                <div class="collapsed-summary">
                  <div class="sum-row">
                    <span class="sum-lbl">已選招式：</span>
                    <div class="sum-pills">
                      <span v-for="mv in slotMovesByStage(slot, 0)" :key="mv.code || mv.name" class="sum-chip">
                        {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                        <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                      </span>
                    </div>
                  </div>
                  <div v-if="slot.useEvoSet && slot.fighter.evolutionLine?.[0]" class="sum-row">
                    <span class="sum-lbl evo">一階「{{ slot.fighter.evolutionLine[0].name }}」：</span>
                    <div class="sum-pills">
                      <span v-for="mv in slotMovesByStage(slot, 1)" :key="mv.code || mv.name" class="sum-chip evo">
                        {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                        <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                      </span>
                    </div>
                  </div>
                  <div v-if="slot.useEvoSet && slot.fighter.evolutionLine?.[1]" class="sum-row">
                    <span class="sum-lbl evo">完全「{{ slot.fighter.evolutionLine[1].name }}」：</span>
                    <div class="sum-pills">
                      <span v-for="mv in slotMovesByStage(slot, 2)" :key="mv.code || mv.name" class="sum-chip evo">
                        {{ mv.name }} <em class="mono">{{ mv.damage }}</em>
                      </span>
                    </div>
                  </div>
                  <div class="slot-actions-row">
                    <select
                      v-if="presetsForFighter(slot.fighter.id).length > 0"
                      class="preset-apply-sel"
                      :value="''"
                      @change="applySavedPresetToSlot(slot, $event.target.value); $event.target.value = ''"
                    >
                      <option value="">套用配置...</option>
                      <option v-for="p in presetsForFighter(slot.fighter.id)" :key="p.id" :value="p.id">
                        {{ p.name }}
                      </option>
                    </select>
                    <span v-if="isVirtual" class="pill pill-soft dice-mode-badge">
                      🎲 能量骰：{{ slot.diceMode === 'custom' ? '自定義' : '最佳' }}
                    </span>
                    <button type="button" class="mini-btn edit-moves-btn" @click="openMovePicker(idx)">
                      {{ isVirtual ? '編輯招式與能量骰' : '編輯招式' }}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div class="secret-footer">
            <button type="button" class="btn btn-lime" @click="confirmSecretSide">
              {{
                isCpu
                  ? '確認隊伍並開始對戰！'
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
        </template>
      </section>
      </template>
    </template>

    <!-- 對戰階段 -->
    <template v-else>
      <div class="tabletop-layout">
        <!-- 上方：玩家 B / CPU（PvP 旋轉 180°，CPU 正向） -->
        <section
          class="panel player-half side-b"
          :class="{
            'is-flipped': !isCpu,
            'is-active': currentTurnSide === 'B' && phase === 'battle',
          }"
        >
          <div class="half-head">
            <span class="p-name">{{ labelB }}</span>
            <span v-if="activeB?.evoStage > 0" class="pill pill-evo">{{ getStageLabel(activeB.evoStage) }}</span>
            <span v-else-if="activeB?.useEvoSet" class="pill pill-evo-soft">進化套組</span>
            <span class="pill" :class="energyDiceFor('B') < 3 ? 'pill-warn' : energyDiceFor('B') > 3 ? 'pill-lime' : 'pill-soft'">
              能量骰 {{ energyDiceFor('B') }} 顆{{ activeB?.energyDelta > 0 ? `（+${activeB.energyDelta}）` : activeB?.energyDelta < 0 ? `（${activeB.energyDelta}）` : '' }}
            </span>
            <span v-if="activeB?.fixedOrient" class="pill pill-fixed">固定方向</span>
            <span v-if="activeB?.blockCharDie" class="pill pill-blocked">禁角色骰</span>
            <span v-if="currentTurnSide === 'B' && phase === 'battle'" class="pill pill-lime">
              {{ isCpu ? 'CPU 思考中…' : switchReducedEnergy ? '替換上場！限2骰' : pendingBonusAttack ? '站立！攻擊' : '你的回合' }}
            </span>
          </div>

          <div class="mini-strip">
            <div
              v-for="(s, idx) in teamB"
              :key="s.uid"
              class="mini-unit"
              :class="{ current: idx === activeIdxB, ko: s.ko }"
            >
              <div class="mini-unit-top">
                <FighterFigure :fighter="slotDisplay(s)" :size="24" />
                <span class="mini-unit-hp mono">{{ s.ko ? 'KO' : s.hp }}</span>
              </div>
              <span class="mini-unit-name">{{ pickText(slotDisplay(s).name) }}</span>
            </div>
          </div>

          <div
            v-if="activeB"
            class="half-core"
            :class="{
              'is-selectable-target': currentTurnSide === 'A' && phase === 'battle' && !boutFinished && !needSwitchSide,
              'is-target': selectedTargetSide === 'B',
            }"
            @click="selectEnemyTarget('B')"
          >
            <FighterFigure :fighter="slotDisplay(activeB)" :size="72" />
            <div class="half-meta">
              <div class="name-line">
                <h3>{{ pickText(slotDisplay(activeB).name) }}</h3>
                <span v-if="selectedTargetSide === 'B'" class="pill pill-danger target-pill">✓ 攻擊目標</span>
              </div>
              <div class="badge-row">
                <TypeBadge :type-id="slotDisplay(activeB).type" compact />
                <span class="code-sm">弱</span>
                <TypeBadge :type-id="slotDisplay(activeB).weakness" compact />
                <span v-for="ef in activeB.effects" :key="ef" class="pill pill-info">{{ EFFECT_LABELS[ef] }}</span>
              </div>
              <div class="hp-bar-track"><div class="hp-bar-fill b" :style="{ width: `${(activeB.hp / activeB.maxHp) * 100}%` }" /></div>
              <div class="hp-row">
                <strong class="mono">{{ activeB.hp }} / {{ activeB.maxHp }}</strong>
                <div class="mini-hp">
                  <button type="button" @click.stop="adjustHp('B', -10)">-10</button>
                  <button type="button" @click.stop="adjustHp('B', 10)" class="plus">+10</button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="needSwitchSide === 'B' && !isCpu" class="inline-switch">
            <span class="sw-lbl">選擇下一隻上場：</span>
            <button
              v-for="item in benchAliveB"
              :key="item.slot.uid"
              type="button"
              class="bench-mini"
              @click="chooseKoReplacement('B', item.idx)"
            >
              <FighterFigure :fighter="slotDisplay(item.slot)" :size="30" />
              <span>{{ pickText(slotDisplay(item.slot).name) }}</span>
            </button>
          </div>

          <div v-else-if="switchModalSide === 'B' && !isCpu" class="inline-switch">
            <span class="sw-lbl">主動替換（{{ switchRuleLabel }}）：</span>
            <button
              v-for="item in benchAliveB"
              :key="item.slot.uid"
              type="button"
              class="bench-mini"
              @click="doVoluntarySwitch('B', item.idx)"
            >
              <FighterFigure :fighter="slotDisplay(item.slot)" :size="30" />
              <span>{{ pickText(slotDisplay(item.slot).name) }}</span>
            </button>
            <button type="button" class="mini-btn" @click="switchModalSide = null">取消</button>
          </div>

          <div v-else-if="activeB" class="moves-grid">
            <button
              v-for="mv in slotActiveMoves(activeB)"
              :key="mv.code || mv.name"
              type="button"
              class="move-btn"
              :class="{
                'is-evo-btn': mv.isEvolutionCard,
                'is-sealed': isSlotMoveSealed(activeB, mv),
                'is-cooldown': !isSlotMoveSealed(activeB, mv) && isSlotMoveOnCooldown(activeB, mv),
              }"
              :disabled="isCpu || currentTurnSide !== 'B' || phase !== 'battle' || boutFinished || !!needSwitchSide || !!sealPrompt || isSlotMoveBlocked(activeB, mv)"
              @click="openMoveCard('B', mv)"
            >
              <span class="mv-name">{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</span>
              <span v-if="isSlotMoveSealed(activeB, mv)" class="seal-tag">已封鎖</span>
              <span v-else-if="isSlotMoveOnCooldown(activeB, mv)" class="cd-tag">冷卻中</span>
              <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
            </button>
          </div>
          <button
            v-if="!isCpu && currentTurnSide === 'B' && phase === 'battle' && !boutFinished && !needSwitchSide && !sealPrompt && allSlotMovesBlocked(activeB)"
            type="button"
            class="mini-btn cd-skip-btn"
            @click="skipCooldownTurn('B')"
          >
            所有招式無法使用，跳過回合
          </button>

          <button
            v-if="!isCpu && isLeagueSwitch && currentTurnSide === 'B' && phase === 'battle' && !needSwitchSide && !pendingBonusAttack && benchAliveB.length && !switchModalSide"
            type="button"
            class="mini-btn switch-btn"
            @click="switchModalSide = 'B'"
          >
            替換角色（{{ switchRuleLabel }}）
          </button>
        </section>

        <!-- 中央狀態條 -->
        <div class="mid-bar">
          <span class="pill pill-dark mono">
            <template v-if="isGauntlet">R{{ roundNo }} · KO {{ koCountB }}/{{ koCountA }}</template>
            <template v-else-if="allowSwitch">R{{ roundNo }} · KO {{ koCountB }}/{{ koCountA }}</template>
            <template v-else>第 {{ boutIndex + 1 }}/3 戰 · {{ scoreA }}:{{ scoreB }}</template>
          </span>

          <button v-if="boutFinished" type="button" class="btn btn-lime btn-sm" @click="nextBout3on3">
            {{ boutIndex < 2 ? `下一場（順序 ${boutIndex + 2}）` : '查看結果' }}
          </button>
          <span v-else-if="phase === 'finished'" class="pill pill-lime">{{ battleWinner }}</span>

          <div class="mid-btns">
            <button v-if="phase === 'finished'" type="button" class="mini-btn" @click="resetToSecret">再戰一場</button>
            <button type="button" class="mini-btn" @click="logOpen = true">紀錄</button>
            <button
              type="button"
              class="mini-btn"
              :disabled="history.length === 0"
              @click="undoLastAction"
            >
              上一動作
            </button>
          </div>
        </div>

        <!-- 下方：玩家 A / 玩家（正向 0°） -->
        <section
          class="panel player-half side-a"
          :class="{ 'is-active': currentTurnSide === 'A' && phase === 'battle' }"
        >
          <div class="half-head">
            <span class="p-name">{{ labelA }}</span>
            <span v-if="activeA?.evoStage > 0" class="pill pill-evo">{{ getStageLabel(activeA.evoStage) }}</span>
            <span v-else-if="activeA?.useEvoSet" class="pill pill-evo-soft">進化套組</span>
            <span class="pill" :class="energyDiceFor('A') < 3 ? 'pill-warn' : energyDiceFor('A') > 3 ? 'pill-lime' : 'pill-soft'">
              能量骰 {{ energyDiceFor('A') }} 顆{{ activeA?.energyDelta > 0 ? `（+${activeA.energyDelta}）` : activeA?.energyDelta < 0 ? `（${activeA.energyDelta}）` : '' }}
            </span>
            <span v-if="activeA?.fixedOrient" class="pill pill-fixed">固定方向</span>
            <span v-if="activeA?.blockCharDie" class="pill pill-blocked">禁角色骰</span>
            <span v-if="currentTurnSide === 'A' && phase === 'battle'" class="pill pill-lime">
              {{ switchReducedEnergy ? '替換上場！限2骰' : pendingBonusAttack ? '站立！攻擊' : '你的回合' }}
            </span>
          </div>

          <div class="mini-strip">
            <div
              v-for="(s, idx) in teamA"
              :key="s.uid"
              class="mini-unit"
              :class="{ current: idx === activeIdxA, ko: s.ko }"
            >
              <div class="mini-unit-top">
                <FighterFigure :fighter="slotDisplay(s)" :size="24" />
                <span class="mini-unit-hp mono">{{ s.ko ? 'KO' : s.hp }}</span>
              </div>
              <span class="mini-unit-name">{{ pickText(slotDisplay(s).name) }}</span>
            </div>
          </div>

          <div
            v-if="activeA"
            class="half-core"
            :class="{
              'is-selectable-target': currentTurnSide === 'B' && phase === 'battle' && !boutFinished && !needSwitchSide,
              'is-target': selectedTargetSide === 'A',
            }"
            @click="selectEnemyTarget('A')"
          >
            <FighterFigure :fighter="slotDisplay(activeA)" :size="72" />
            <div class="half-meta">
              <div class="name-line">
                <h3>{{ pickText(slotDisplay(activeA).name) }}</h3>
                <span v-if="selectedTargetSide === 'A'" class="pill pill-danger target-pill">✓ 攻擊目標</span>
              </div>
              <div class="badge-row">
                <TypeBadge :type-id="slotDisplay(activeA).type" compact />
                <span class="code-sm">弱</span>
                <TypeBadge :type-id="slotDisplay(activeA).weakness" compact />
                <span v-for="ef in activeA.effects" :key="ef" class="pill pill-info">{{ EFFECT_LABELS[ef] }}</span>
              </div>
              <div class="hp-bar-track"><div class="hp-bar-fill a" :style="{ width: `${(activeA.hp / activeA.maxHp) * 100}%` }" /></div>
              <div class="hp-row">
                <strong class="mono">{{ activeA.hp }} / {{ activeA.maxHp }}</strong>
                <div class="mini-hp">
                  <button type="button" @click.stop="adjustHp('A', -10)">-10</button>
                  <button type="button" @click.stop="adjustHp('A', 10)" class="plus">+10</button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="needSwitchSide === 'A'" class="inline-switch">
            <span class="sw-lbl">選擇下一隻上場：</span>
            <button
              v-for="item in benchAliveA"
              :key="item.slot.uid"
              type="button"
              class="bench-mini"
              @click="chooseKoReplacement('A', item.idx)"
            >
              <FighterFigure :fighter="slotDisplay(item.slot)" :size="30" />
              <span>{{ pickText(slotDisplay(item.slot).name) }}</span>
            </button>
          </div>

          <div v-else-if="switchModalSide === 'A'" class="inline-switch">
            <span class="sw-lbl">主動替換（{{ switchRuleLabel }}）：</span>
            <button
              v-for="item in benchAliveA"
              :key="item.slot.uid"
              type="button"
              class="bench-mini"
              @click="doVoluntarySwitch('A', item.idx)"
            >
              <FighterFigure :fighter="slotDisplay(item.slot)" :size="30" />
              <span>{{ pickText(slotDisplay(item.slot).name) }}</span>
            </button>
            <button type="button" class="mini-btn" @click="switchModalSide = null">取消</button>
          </div>

          <div v-else-if="activeA" class="moves-grid">
            <button
              v-for="mv in slotActiveMoves(activeA)"
              :key="mv.code || mv.name"
              type="button"
              class="move-btn"
              :class="{
                'is-evo-btn': mv.isEvolutionCard,
                'is-sealed': isSlotMoveSealed(activeA, mv),
                'is-cooldown': !isSlotMoveSealed(activeA, mv) && isSlotMoveOnCooldown(activeA, mv),
              }"
              :disabled="currentTurnSide !== 'A' || phase !== 'battle' || boutFinished || !!needSwitchSide || !!sealPrompt || isSlotMoveBlocked(activeA, mv)"
              @click="openMoveCard('A', mv)"
            >
              <span class="mv-name">{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</span>
              <span v-if="isSlotMoveSealed(activeA, mv)" class="seal-tag">已封鎖</span>
              <span v-else-if="isSlotMoveOnCooldown(activeA, mv)" class="cd-tag">冷卻中</span>
              <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
            </button>
          </div>
          <button
            v-if="currentTurnSide === 'A' && phase === 'battle' && !boutFinished && !needSwitchSide && !sealPrompt && allSlotMovesBlocked(activeA)"
            type="button"
            class="mini-btn cd-skip-btn"
            @click="skipCooldownTurn('A')"
          >
            所有招式無法使用，跳過回合
          </button>

          <button
            v-if="isLeagueSwitch && currentTurnSide === 'A' && phase === 'battle' && !needSwitchSide && !pendingBonusAttack && benchAliveA.length && !switchModalSide"
            type="button"
            class="mini-btn switch-btn"
            @click="switchModalSide = 'A'"
          >
            替換角色（{{ switchRuleLabel }}）
          </button>
        </section>
      </div>

      <div v-if="logOpen" class="modal-backdrop" @click.self="logOpen = false">
        <div class="modal-card log-modal">
          <h3>對戰紀錄</h3>
          <div v-for="(line, i) in logs" :key="i" class="log-row">{{ line }}</div>
          <button type="button" class="btn btn-primary" @click="logOpen = false">{{ t('close') }}</button>
        </div>
      </div>
    </template>

    <FighterPickerModal
      :open="pickerTargetIdx !== null"
      :allowed-ids="currentAllowedIds"
      :cross-gen="isCrossGen"
      :title="`暗選寶可夢（${secretSide === 'A' ? labelA : labelB} · 槽位 ${(pickerTargetIdx ?? 0) + 1}）`"
      @close="pickerTargetIdx = null"
      @select="onSelectFighter"
    />

    <EeveeBranchModal
      :open="!!eeveeBranchPrompt"
      :branches="eeveeBranchPrompt?.branches || []"
      :actor-label="eeveeBranchPrompt?.actorLabel || ''"
      @select="(b) => { const fn = eeveeBranchPrompt?.afterPick; eeveeBranchPrompt = null; if (fn) fn(b) }"
    />

    <MovePickerModal
      :open="!!movePickerSlot"
      :fighter="movePickerSlot?.fighter || null"
      :use-evo-set="movePickerSlot?.useEvoSet || false"
      :base-moves="movePickerSlot?.selectedMoves || []"
      :evo1-moves="movePickerSlot?.evo1Moves || []"
      :evo2-moves="movePickerSlot?.evo2Moves || []"
      :evo-branch-moves="movePickerSlot?.evoBranchMoves || {}"
      :show-energy-dice="isVirtual"
      :energy-dice="movePickerSlot?.energyDice || []"
      :dice-mode="movePickerSlot?.diceMode || 'optimal'"
      :title="`${secretSide === 'A' ? labelA : labelB} · 槽位 ${(movePickerIdx ?? 0) + 1}`"
      @update:use-evo-set="(v) => movePickerSlot && setSlotEvoSet(movePickerSlot, v)"
      @update:dice-mode="(m) => { if (movePickerSlot) movePickerSlot.diceMode = m }"
      @update:energy-dice="(d) => { if (movePickerSlot) movePickerSlot.energyDice = cloneDiceList(d) }"
      @toggle-base="(i) => movePickerSlot && toggleMoveCard(movePickerSlot, i)"
      @toggle-evo1="(i) => movePickerSlot && toggleEvoMoveCard(movePickerSlot, 'evo1Moves', i)"
      @toggle-evo2="(i) => movePickerSlot && toggleEvoMoveCard(movePickerSlot, 'evo2Moves', i)"
      @toggle-branch="(bid, i) => movePickerSlot && toggleBranchMoveCard(movePickerSlot, bid, i)"
      @close="movePickerIdx = null"
      @confirm="confirmMovePicker"
    />

    <MoveCardModal
      :open="!!zoomedMove"
      :move="zoomedMove?.move"
      :fighter="zoomedMove?.side === 'A' ? slotDisplay(activeA) : slotDisplay(activeB)"
      :rotated="!isCpu && zoomedMove?.side === 'B'"
      :virtual-mode="isVirtual"
      :next-stage-name="zoomedMove ? getNextStageName((zoomedMove.side === 'A' ? activeA : activeB)?.fighter, (zoomedMove.side === 'A' ? activeA : activeB)?.evoStage || 0, pickText) : ''"
      @confirm-use="handleVirtualMoveConfirm"
      @fail="handleMoveFail"
      @evolve-success="handleEvolveSuccess"
      @select-orientation="handleOrientationSelect"
      @cancel="zoomedMove = null"
    />

    <SealMoveModal
      :open="!!sealPrompt"
      :target-fighter="slotDisplay(sealPrompt?.targetSide === 'A' ? activeA : activeB)"
      :moves="slotActiveMoves(sealPrompt?.targetSide === 'A' ? activeA : activeB)"
      :cooldown-move-key="(sealPrompt?.targetSide === 'A' ? activeA : activeB)?.lastUsedMove || ''"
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
      :fighter="slotDisplay(virtualRollPrompt?.side === 'A' ? activeA : activeB)"
      :dice-to-roll="virtualRollPrompt?.diceToRoll || []"
      :fixed-orient-key="virtualRollPrompt?.fixedOrientKey || ''"
      :block-char-die="virtualRollPrompt?.blockCharDie || false"
      :is-cpu="virtualRollPrompt?.isCpu || false"
      :actor-label="virtualRollPrompt?.side === 'A' ? labelA : labelB"
      :rotated="!isCpu && virtualRollPrompt?.side === 'B'"
      @cancel="virtualRollPrompt = null"
      @complete="onVirtualRollComplete"
    />

    <SwitchRuleModal
      :open="switchRuleModalOpen"
      :current-rule="switchRule"
      @select="onSelectSwitchRule"
      @cancel="switchRuleModalOpen = false"
    />

    <SwitchCharRollModal
      :open="!!switchRollPrompt"
      :fighter="switchRollPrompt ? slotDisplay((switchRollPrompt.side === 'A' ? teamA : teamB)[switchRollPrompt.inSlotIdx]) : null"
      :actor-label="switchRollPrompt?.side === 'A' ? labelA : labelB"
      :rotated="!isCpu && switchRollPrompt?.side === 'B'"
      @complete="onSwitchRollComplete"
      @cancel="switchRollPrompt = null"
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
.rule-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.toolbar-lbl {
  font-size: 13px;
  font-weight: 800;
}
.secret-card {
  padding: 20px;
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
.slots-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 12px;
}
.slot-card {
  background: var(--bg);
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.slot-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.order-badge {
  background: var(--ink-strong);
  color: #fff;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 800;
}
.lead-btn {
  font-size: 11px;
}
.order-arrows button {
  width: 24px;
  height: 22px;
  border-radius: 6px;
  background: var(--line);
  font-size: 10px;
  margin-left: 3px;
}
.empty-pick {
  padding: 26px 8px;
  border: 1.5px dashed var(--line-strong);
  border-radius: 10px;
  font-size: 13px;
  font-weight: 800;
  color: var(--sub);
}
.filled-head {
  display: flex;
  align-items: center;
  gap: 8px;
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
  font-size: 14px;
  font-weight: 900;
}
.badge-row {
  display: flex;
  gap: 4px;
  align-items: center;
  flex-wrap: wrap;
}
.hp-sm {
  font-size: 10px;
  color: var(--sub);
  font-weight: 800;
}
.mini-btn {
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 800;
  background: rgba(236, 234, 227, 0.96);
}
.mini-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.move-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 6px;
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
.secret-footer {
  display: flex;
  justify-content: center;
}

/* 上下反向面對面對戰 */
.tabletop-shell {
  padding-top: calc(env(safe-area-inset-top, 0px) + 56px);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 40px);
  max-width: min(820px, 100%);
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
  gap: 9px;
}
.player-half.is-flipped {
  transform: rotate(180deg);
}
.player-half.side-a {
  background: linear-gradient(180deg, rgba(255, 194, 227, 0.45) 0%, rgba(255, 255, 255, 0.94) 48%);
}
.player-half.side-b {
  background: linear-gradient(180deg, rgba(169, 216, 245, 0.48) 0%, rgba(255, 255, 255, 0.94) 48%);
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
.mini-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.mini-unit {
  background: rgba(255, 255, 255, 0.78);
  border: 1.5px solid var(--line-strong);
  border-radius: 8px;
  padding: 4px 6px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
  font-size: 11px;
  font-weight: 800;
  min-width: 0;
}
.mini-unit-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}
.mini-unit-hp {
  font-size: 11.5px;
  font-weight: 900;
}
.mini-unit-name {
  font-size: 10.5px;
  font-weight: 800;
  line-height: 1.15;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mini-unit.current {
  background: var(--accent);
  border-color: var(--ink-strong);
}
.mini-unit.ko {
  opacity: 0.4;
  text-decoration: line-through;
}
.half-core {
  display: flex;
  align-items: center;
  gap: 12px;
}
.half-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.half-meta h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
}
.hp-bar-track {
  height: 11px;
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
  font-size: 13.5px;
}
.mini-hp {
  display: flex;
  gap: 5px;
}
.mini-hp button {
  padding: 2px 7px;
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
  gap: 7px;
}
.move-btn {
  padding: 9px 10px;
  border-radius: 10px;
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12.5px;
  font-weight: 800;
}
.move-btn:hover:not(:disabled) {
  border-color: var(--ink-strong);
  background: var(--accent);
}
.mv-dmg {
  color: #c62828;
  font-weight: 900;
}
.switch-btn {
  align-self: center;
  width: 100%;
}
.inline-switch {
  background: #fff8db;
  border: 1.5px solid #e0c154;
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.sw-lbl {
  font-size: 12px;
  font-weight: 800;
}
.bench-mini {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--line-strong);
  font-size: 12px;
  font-weight: 800;
}
.mid-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.mid-btns {
  display: flex;
  gap: 6px;
}
.btn-sm {
  padding: 6px 12px;
  font-size: 12.5px;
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
.sub-cfg {
  margin-top: 6px;
}
.evo-stage-box {
  background: #f4ecff;
  border: 1.5px solid #c9afea;
  border-radius: 10px;
  padding: 7px;
}
.evo-stage-box .cfg-lbl {
  color: #4f2087;
  font-size: 11px;
  font-weight: 800;
  margin-bottom: 4px;
}
.collapsed-summary {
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
  margin-top: 6px;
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
.half-core {
  border-radius: 12px;
  padding: 6px;
  margin: -6px;
  transition: box-shadow 0.15s ease, background 0.15s ease;
}
.half-core.is-selectable-target {
  cursor: pointer;
  background: rgba(255, 255, 255, 0.5);
  outline: 2px dashed rgba(229, 57, 53, 0.45);
  outline-offset: -2px;
}
.half-core.is-selectable-target:hover {
  background: rgba(255, 235, 235, 0.55);
}
.half-core.is-target {
  outline: 3px solid #e53935;
  outline-offset: -2px;
  background: rgba(255, 235, 235, 0.65);
  box-shadow: 0 6px 16px rgba(229, 57, 53, 0.18);
}
.name-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.target-pill {
  font-size: 10.5px;
  background: #e53935;
  color: #fff;
}
.slot-actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}
.dice-mode-badge {
  background: #fff8e1;
  border: 1px solid #f0c975;
  color: #6b4100;
  font-size: 11px;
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

@media (max-width: 540px) {
  .slots-grid-3 {
    grid-template-columns: 1fr;
  }
}
</style>

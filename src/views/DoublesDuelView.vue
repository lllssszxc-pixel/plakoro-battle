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
import { createOptimalDiceSet, cloneDiceList, parseMoveSpecials } from '../utils/virtualDice'
import { chooseCpuTarget, chooseCpuMove, chooseCpuSealMove } from '../utils/cpuAi'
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
import SelfEffectTargetModal from '../components/SelfEffectTargetModal.vue'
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
  diceMode: { type: String, default: 'physical' }, // 'physical' | 'virtual'
  opponentMode: { type: String, default: 'pvp' }, // 'pvp' | 'cpu'
  crossGen: { type: Boolean, default: false },
})

const { t, pickText } = useI18n()
const { currentView, navigate, parentHubFor } = useNavigation()
const { showToast } = useStore()
const { playClick, playRoll, playEvolve } = useSound()

const isCrossGen = computed(() => Boolean(props.crossGen))
const isVirtual = computed(() => props.diceMode === 'virtual' || isCrossGen.value)
const isCpu = computed(() => isCrossGen.value || (isVirtual.value && props.opponentMode === 'cpu'))
const npcLeaderName = ref('')
const npcLeaderTitle = ref('')
const eeveeBranchPrompt = ref(null) // { unit, branches, afterPick }
const labelA = computed(() => (isCpu.value ? '玩家' : t('trainerA')))
const labelB = computed(() => {
  if (isCrossGen.value) return npcLeaderName.value ? npcLeaderName.value : '舊版 NPC'
  return isCpu.value ? 'CPU' : t('trainerB')
})
const modeHeaderTitle = computed(() => {
  if (isCrossGen.value) return `跨世代對戰！ · ${t('formatDoubles')}`
  if (!isVirtual.value) return `${t('modeDuel')} · ${t('formatDoubles')}`
  return `虛擬骰 (${isCpu.value ? 'CPU' : '朋友'}) · ${t('formatDoubles')}`
})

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
        ? `已選擇挑戰「${payload.leaderName}」！請從你的 6 隻陣容選出 4 隻出戰`
        : '雙方 6 隻陣容已確定！暗選時可查看對方陣容並從自己的 6 隻挑選'
    )
  } else {
    secretSide.value = 'B'
    secretRevealed.value = true
    showToast(`雙方 6 隻陣容已確定！請 ${labelB.value} 先暗選 4 隻，完成後再交給 ${labelA.value}`)
  }
}
const allowSwitch = ref(false) // Req 3: 預設不可替換
const switchRule = ref('charDie') // 'charDie' | 'reduceEnergy'
const switchRuleModalOpen = ref(false)
const switchRollPrompt = ref(null) // { unit }
const switchRuleLabel = computed(() =>
  switchRule.value === 'reduceEnergy' ? '替換減能量骰(2顆)' : '替換擲角色骰'
)
// Req 15: 虛擬骰雙打模式「借用隊友骰子」選項（預設關閉；實體骰不顯示）
const borrowTeammateDice = ref(false)
// Req 4: 實體骰與虛擬骰雙打皆可勾選「可攻擊隊友」
const friendlyFire = ref(false)
const selfEffectPrompt = ref(null) // { moveName, effectSummary, selfUnit, mateUnit, applyFn }
const koReplacePrompt = ref(null) // { unit } （可攻擊隊友規則 5：HP 歸 0 可從後備任選上場保留號碼）
const subPickerContext = ref(null) // { mode: 'voluntary' | 'ko', unit }

function makeCharSlot(fighter, autoCollapse = false) {
  const baseMoves = [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const selectedMoves = baseMoves.map((i) => fighter.moves[i]).filter(Boolean)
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
    baseMoves,
    evo1Moves: fighter.canEvolve ? [0, 1, 2, 3].filter((i) => i < (fighter.evolutionLine?.[0]?.moves?.length || 0)) : [],
    evo2Moves: fighter.canEvolve ? [0, 1, 2, 3].filter((i) => i < (fighter.evolutionLine?.[1]?.moves?.length || 0)) : [],
    evoBranchId: '',
    evoBranchMoves: createDefaultEeveeBranchMoves(fighter),
    diceMode: 'optimal',
    energyDice: createOptimalDiceSet(fighter, selectedMoves, 3),
    bonusDice: [],
    energyDelta: 0,
    fixedOrient: '',
    blockCharDie: false,
    switchReducedEnergy: false,
    effects: [], // { kind, vsNum, amount? }
  }
}

function unitDisplay(unit) {
  if (!unit) return null
  return (
    getBranchDisplayFighter(unit.fighter, unit.evoStage || 0, unit.evoBranchId || '', unit.evoBranchMoves) ||
    getDisplayFighter(unit.fighter, unit.evoStage || 0)
  )
}

function unitMovesByStage(unit, stage) {
  if (!unit) return []
  const branchDisp = getBranchDisplayFighter(unit.fighter, stage, unit.evoBranchId || '', unit.evoBranchMoves)
  if (branchDisp) return branchDisp.moves.slice(0, 4)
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
  pushHistory()
  unit.lastUsedMove = ''
  unit.sealedMove = ''
  unit.bonusDice = []
  unit.energyDelta = 0
  unit.fixedOrient = ''
  unit.blockCharDie = false
  logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號 所有招式無法使用，跳過回合`)
  showToast('已跳過回合，下回合招式恢復使用')
  advanceTurn()
}

const slotsA = ref([null, null]) // 先發（前）：index 0 對應第1個號碼，index 1 對應第2個號碼
const slotsB = ref([null, null])
const benchA = ref([null, null]) // 備戰（後）：index 0 對應第1個號碼，index 1 對應第2個號碼
const benchB = ref([null, null])

const pickerTarget = ref(null) // { zone: 'active' | 'bench', idx: 0 | 1 }
const movePickerTarget = ref(null) // { zone: 'active' | 'bench', idx: 0 | 1 }
const switchBenchPrompt = ref(null) // { mode: 'voluntary' | 'ko', unit }

function getSlotByTarget(side, target) {
  if (!target) return null
  const arr =
    target.zone === 'bench'
      ? side === 'A'
        ? benchA.value
        : benchB.value
      : side === 'A'
        ? slotsA.value
        : slotsB.value
  return arr[target.idx] || null
}

function setSlotByTarget(side, target, val) {
  if (!target) return
  const arrRef =
    target.zone === 'bench'
      ? side === 'A'
        ? benchA
        : benchB
      : side === 'A'
        ? slotsA
        : slotsB
  const copy = [...arrRef.value]
  copy[target.idx] = val
  arrRef.value = copy
}

const movePickerSlot = computed(() =>
  movePickerTarget.value ? getSlotByTarget(secretSide.value, movePickerTarget.value) : null
)
const currentActionNum = ref(1) // 1 -> 2 -> 3 -> 4 -> 1...
const roundNo = ref(1)
const declaredTargetNum = ref(null)
const zoomedMove = ref(null) // { unit, move }
const sealPrompt = ref(null) // { attackerNum, targetNum, attackerOwner }
const diceCfgModal = ref(null)
const selectDicePrompt = ref(null) // { unit, move, requiredCount, allowAnyCount, groups, title, subtitle }
const virtualRollPrompt = ref(null) // { unit, move, diceToRoll, fixedOrientKey, blockCharDie, isCpu }
const logOpen = ref(false)
const winnerText = ref('')
const logs = ref([])
const history = ref([])
let cpuTimer = null
onBeforeUnmount(() => {
  if (cpuTimer) clearTimeout(cpuTimer)
})

function cloneUnit(u) {
  if (!u) return null
  return {
    ...u,
    baseMoves: [...(u.baseMoves || [])],
    evo1Moves: [...(u.evo1Moves || [])],
    evo2Moves: [...(u.evo2Moves || [])],
    evoBranchId: u.evoBranchId || '',
    evoBranchMoves: u.evoBranchMoves
      ? Object.fromEntries(Object.entries(u.evoBranchMoves).map(([k, v]) => [k, [...v]]))
      : {},
    diceMode: u.diceMode || 'optimal',
    energyDice: cloneDiceList(u.energyDice || []),
    bonusDice: cloneDiceList(u.bonusDice || []),
    energyDelta: u.energyDelta || 0,
    fixedOrient: u.fixedOrient || '',
    blockCharDie: Boolean(u.blockCharDie),
    switchReducedEnergy: Boolean(u.switchReducedEnergy),
    effects: (u.effects || []).map((e) => ({ ...e })),
    _pendingBonusDice: cloneDiceList(u._pendingBonusDice || []),
  }
}

function snapshotUnits(arr) {
  return arr.map((u) => cloneUnit(u))
}

function pushHistory() {
  history.value.push({
    phase: phase.value,
    currentActionNum: currentActionNum.value,
    roundNo: roundNo.value,
    declaredTargetNum: declaredTargetNum.value,
    winnerText: winnerText.value,
    logs: [...logs.value],
    slotsA: snapshotUnits(slotsA.value),
    slotsB: snapshotUnits(slotsB.value),
    benchA: snapshotUnits(benchA.value),
    benchB: snapshotUnits(benchB.value),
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
  switchBenchPrompt.value = null
  selfEffectPrompt.value = null
  koReplacePrompt.value = null
  subPickerContext.value = null
  phase.value = prev.phase
  currentActionNum.value = prev.currentActionNum
  roundNo.value = prev.roundNo
  declaredTargetNum.value = prev.declaredTargetNum
  winnerText.value = prev.winnerText
  logs.value = prev.logs
  slotsA.value = snapshotUnits(prev.slotsA)
  slotsB.value = snapshotUnits(prev.slotsB)
  benchA.value = snapshotUnits(prev.benchA || [null, null])
  benchB.value = snapshotUnits(prev.benchB || [null, null])
  playClick()
  showToast('已回到上一個動作前的狀態')
}

const activeSlotsRef = () => (secretSide.value === 'A' ? slotsA : slotsB)
const activeBenchRef = () => (secretSide.value === 'A' ? benchA : benchB)
const currentSlots = computed(() => (secretSide.value === 'A' ? slotsA.value : slotsB.value))
const currentBench = computed(() => (secretSide.value === 'A' ? benchA.value : benchB.value))

const allUnits = computed(() => [...slotsA.value, ...slotsB.value].filter(Boolean))
const orderedUnits = computed(() => [...allUnits.value].sort((a, b) => a.actionNum - b.actionNum))
const activeUnit = computed(() => allUnits.value.find((u) => u.actionNum === currentActionNum.value))

function actionNumbersFor(side) {
  return side === firstPlayer.value ? [1, 3] : [2, 4]
}

function randomizeFirst() {
  firstPlayer.value = Math.random() < 0.5 ? 'A' : 'B'
  playClick()
  showToast(`抽籤結果：${firstPlayer.value === 'A' ? labelA.value : labelB.value} 先攻（1號・3號）！`)
}

function openPicker(zone, idx) {
  pickerTarget.value = { zone, idx }
}

function applySnapshotToUnit(unit, snap) {
  if (!unit || !snap) return
  const c = clonePresetSnapshot(snap)
  const f = unit.fighter
  unit.useEvoSet = Boolean(f.canEvolve && c.useEvoSet)
  if (c.baseMoves?.length) unit.baseMoves = [...c.baseMoves]
  if (c.evo1Moves?.length) unit.evo1Moves = [...c.evo1Moves]
  if (c.evo2Moves?.length) unit.evo2Moves = [...c.evo2Moves]
  unit.diceMode = c.diceMode || 'optimal'
  unit.energyDice =
    c.energyDice?.length >= 3
      ? cloneDiceList(c.energyDice)
      : createOptimalDiceSet(f, unitMovesByStage(unit, 0), 3)
}

function applySavedPresetToUnit(unit, presetId) {
  if (!unit || !presetId) return
  const p = presetsForFighter(unit.fighter.id).find((x) => x.id === presetId)
  if (!p) return
  applySnapshotToUnit(unit, p)
  playClick()
  showToast(`已暫時套用配置「${p.name}」（對戰調整不會更動原儲存配置）`)
}

function onSelectFighter(fighter) {
  if (!pickerTarget.value) return
  const target = { ...pickerTarget.value }
  const slot = makeCharSlot(fighter, true)
  const draftedSnap = (secretSide.value === 'A' ? draftPresetsA.value : draftPresetsB.value)?.[fighter.id]
  if (draftedSnap) applySnapshotToUnit(slot, draftedSnap)
  setSlotByTarget(secretSide.value, target, slot)
  pickerTarget.value = null
  movePickerTarget.value = target
  playClick()
}

function openMovePicker(zone, idx) {
  if (!getSlotByTarget(secretSide.value, { zone, idx })) return
  playClick()
  movePickerTarget.value = { zone, idx }
}

function confirmMovePicker() {
  const slot = movePickerSlot.value
  if (slot) slot.movesCollapsed = true
  movePickerTarget.value = null
  playClick()
}

function refreshUnitOptimalDice(slot) {
  if (!slot || slot.diceMode === 'custom') return
  slot.energyDice = createOptimalDiceSet(slot.fighter, unitMovesByStage(slot, 0), 3)
}

function onDiceConfigConfirm(payload) {
  const cfg = diceCfgModal.value
  diceCfgModal.value = null
  if (!cfg) return
  if (cfg.context === 'setup') {
    const slot = getSlotByTarget(secretSide.value, { zone: cfg.zone || 'active', idx: cfg.slotIdx })
    if (slot) {
      slot.diceMode = payload.mode
      slot.energyDice = cloneDiceList(payload.dice)
      showToast(`已更新「${pickText(slot.fighter.name)}」能量骰（${payload.mode === 'custom' ? '自定義' : '最佳配置'}）`)
    }
    return
  }
  if (cfg.context === 'bonus' && cfg.unit) {
    if (cfg.targetPool === 'permanent') {
      cfg.unit.energyDice = [...(cfg.unit.energyDice || []), ...cloneDiceList(payload.dice)]
    } else if (cfg.targetPool === 'pendingBonus') {
      const owner = cfg.ownerUnit || cfg.unit
      owner._pendingBonusDice = [...(owner._pendingBonusDice || []), ...cloneDiceList(payload.dice)]
    } else {
      cfg.unit.bonusDice = [...(cfg.unit.bonusDice || []), ...cloneDiceList(payload.dice)]
    }
    showToast(`已配置新增能量骰 ${payload.dice.length} 顆！`)
    if (typeof cfg.after === 'function') cfg.after()
  }
}

function setSlotEvoSet(slot, val) {
  if (!slot?.fighter?.canEvolve) return
  slot.useEvoSet = val
  if (!val) {
    const prevLen = slot.baseMoves.length
    const filtered = slot.baseMoves.filter((i) => {
      const mv = slot.fighter.moves[i]
      return mv && !mv.isEvolutionCard
    })
    while (filtered.length < prevLen) {
      const nextIdx = slot.fighter.moves.findIndex((mv, i) => !mv.isEvolutionCard && !filtered.includes(i))
      if (nextIdx === -1) break
      filtered.push(nextIdx)
    }
    slot.baseMoves = filtered.length ? filtered.sort((a, b) => a - b) : [0]
  }
  refreshUnitOptimalDice(slot)
  playClick()
  showToast(val ? '已啟用進化套組！請同時選擇一階／完全進化的招式（各最多 4 張）' : '已關閉進化套組，僅移除「進化！」招式卡')
}

function swapOrderSetup() {
  const r = activeSlotsRef()
  const b = activeBenchRef()
  if (!r.value[0] && !r.value[1] && !b.value[0] && !b.value[1]) return
  r.value = [r.value[1], r.value[0]]
  b.value = [b.value[1], b.value[0]]
  playClick()
}

function swapPairFrontBack(idx) {
  const r = activeSlotsRef()
  const b = activeBenchRef()
  const front = r.value[idx]
  const back = b.value[idx]
  if (!front && !back) return
  const rCopy = [...r.value]
  const bCopy = [...b.value]
  rCopy[idx] = back
  bCopy[idx] = front
  r.value = rCopy
  b.value = bCopy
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
  if (stageKey === 'baseMoves') refreshUnitOptimalDice(slot)
}

function toggleBranchMove(slot, branchId, mIdx) {
  if (!slot.evoBranchMoves) slot.evoBranchMoves = createDefaultEeveeBranchMoves(slot.fighter)
  const cur = Array.isArray(slot.evoBranchMoves[branchId]) ? slot.evoBranchMoves[branchId] : [0, 1, 2, 3]
  if (cur.includes(mIdx)) {
    if (cur.length <= 1) return
    slot.evoBranchMoves = { ...slot.evoBranchMoves, [branchId]: cur.filter((i) => i !== mIdx) }
  } else {
    if (cur.length >= 4) {
      showToast('每個進化分支最多選 4 張招式卡')
      return
    }
    slot.evoBranchMoves = { ...slot.evoBranchMoves, [branchId]: [...cur, mIdx].sort((a, b) => a - b) }
  }
}

function randomFillCurrent() {
  const allowed = currentAllowedIds.value
  const src = allowed?.length
    ? SELECTABLE_FIGHTERS.filter((f) => allowed.includes(f.id))
    : SELECTABLE_FIGHTERS
  const pool = [...src].sort(() => Math.random() - 0.5)
  const make = (f) => makeCharSlot(isCrossGen.value ? decoratePlayerFighterForCrossGen(f) : f, true)
  activeSlotsRef().value = [make(pool[0]), make(pool[1])]
  activeBenchRef().value = [make(pool[2]), make(pool[3])]
  playClick()
  showToast(`已為 ${secretSide.value === 'A' ? labelA.value : labelB.value} 隨機選出 4 隻寶可夢（先發 2 + 備戰 2）`)
}

function assignRandomCpuTeam() {
  const src = isCrossGen.value
    ? getCrossGenNpcPool(draftMode.value, rosterPoolB.value)
    : draftMode.value === 'roster' && rosterPoolB.value.length
      ? SELECTABLE_FIGHTERS.filter((f) => rosterPoolB.value.includes(f.id))
      : SELECTABLE_FIGHTERS
  const pool = [...src].sort(() => Math.random() - 0.5)
  const makeNpc = (f) => {
    const s = makeCharSlot(f, true)
    if (isCrossGen.value) {
      s.baseMoves = pickNpcMoveIndices(f)
      s.useEvoSet = Boolean(f.canEvolve)
      s.evo1Moves = f.evolutionLine?.[0] ? pickNpcMoveIndices(f.evolutionLine[0]) : []
      s.evo2Moves = f.evolutionLine?.[1] ? pickNpcMoveIndices(f.evolutionLine[1]) : []
      s.energyDice = createOptimalDiceSet(f, unitMovesByStage(s, 0), 3)
    }
    return s
  }
  slotsB.value = [makeNpc(pool[0]), makeNpc(pool[1])]
  benchB.value = [makeNpc(pool[2]), makeNpc(pool[3])]
}

function confirmSecretSide() {
  if (!activeSlotsRef().value.every(Boolean) || !activeBenchRef().value.every(Boolean)) {
    showToast('請先選滿 4 隻寶可夢（每個號碼皆須有先發與備戰各 1 隻）')
    return
  }
  if (isCpu.value) {
    ;[...slotsA.value, ...benchA.value].forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    assignRandomCpuTeam()
    startBattle()
    return
  }
  if (draftMode.value === 'roster') {
    if (secretSide.value === 'B') {
      ;[...slotsB.value, ...benchB.value].forEach((s) => {
        if (s) s.movesCollapsed = true
      })
      secretSide.value = 'A'
      secretRevealed.value = false
      showToast(`${labelB.value} 已完成暗選！請交給 ${labelA.value}`)
      return
    }
    ;[...slotsA.value, ...benchA.value].forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    startBattle()
    return
  }
  if (secretSide.value === 'A') {
    ;[...slotsA.value, ...benchA.value].forEach((s) => {
      if (s) s.movesCollapsed = true
    })
    secretSide.value = 'B'
    secretRevealed.value = false
    showToast(`${labelA.value} 已完成暗選！請交給 ${labelB.value}`)
    return
  }
  ;[...slotsB.value, ...benchB.value].forEach((s) => {
    if (s) s.movesCollapsed = true
  })
  startBattle()
}

function setSwitchRule(val) {
  if (val) {
    playClick()
    switchRuleModalOpen.value = true
    return
  }
  allowSwitch.value = false
  playClick()
}

function onSelectSwitchRule(rule) {
  switchRuleModalOpen.value = false
  switchRule.value = rule
  allowSwitch.value = true
  playClick()
  showToast(`已設定為「可替換 · ${rule === 'reduceEnergy' ? '替換上來減少能量骰（2顆）' : '替換上來後擲角色骰'}」`)
}

function benchArrFor(owner) {
  return owner === 'A' ? benchA.value : benchB.value
}

function benchForActiveUnit(unit) {
  if (!unit) return null
  const slots = unit.owner === 'A' ? slotsA.value : slotsB.value
  const idx = slots.findIndex((u) => u && u.uid === unit.uid)
  if (idx === -1) return null
  return benchArrFor(unit.owner)[idx] || null
}

function livingBenchFor(owner, activeUnitNum = null) {
  const nums = actionNumbersFor(owner)
  const bArr = benchArrFor(owner)
  return bArr
    .map((slot, benchIdx) => ({
      benchIdx,
      num: nums[benchIdx],
      isMate: activeUnitNum !== null && nums[benchIdx] !== activeUnitNum,
      slot,
    }))
    .filter((item) => item.slot && !item.slot.ko)
}

function openVoluntarySwitch(unit) {
  if (phase.value !== 'battle' || unit.actionNum !== currentActionNum.value) return
  if (sealPrompt.value || selfEffectPrompt.value || koReplacePrompt.value || switchBenchPrompt.value || virtualRollPrompt.value || selectDicePrompt.value) return
  if (!livingBenchFor(unit.owner, unit.actionNum).length) {
    showToast('目前自己與隊友皆無存活的備戰寶可夢可替換')
    return
  }
  playClick()
  switchBenchPrompt.value = { mode: 'voluntary', unit }
}

function clearTempBattleFlags(u) {
  if (!u) return
  u.effects = []
  u.lastUsedMove = ''
  u.sealedMove = ''
  u.fixedOrient = ''
  u.blockCharDie = false
  u.energyDelta = 0
  u.bonusDice = []
  u.switchReducedEnergy = false
  delete u._pendingFixedOrient
  delete u._pendingEnergyDelta
  delete u._pendingBonusDice
}

function performBenchSwap(unit, benchIdx, mode = 'voluntary') {
  if (!unit) return
  const slotsRef = unit.owner === 'A' ? slotsA : slotsB
  const benchRef = unit.owner === 'A' ? benchA : benchB
  const activeIdx = slotsRef.value.findIndex((u) => u && u.uid === unit.uid)
  const incoming = benchRef.value[benchIdx]
  if (activeIdx === -1 || !incoming || incoming.ko) return

  pushHistory()
  switchBenchPrompt.value = null
  koReplacePrompt.value = null

  const outgoing = slotsRef.value[activeIdx]
  const oldNum = outgoing.actionNum
  const oldOwner = outgoing.owner
  clearTempBattleFlags(outgoing)
  outgoing.actionNum = actionNumbersFor(oldOwner)[benchIdx]

  incoming.owner = oldOwner
  incoming.actionNum = oldNum
  incoming.ko = false
  if (incoming.turnsTaken === 0) incoming.turnsTaken = 1

  const nextSlots = [...slotsRef.value]
  const nextBench = [...benchRef.value]
  nextSlots[activeIdx] = incoming
  nextBench[benchIdx] = outgoing
  slotsRef.value = nextSlots
  benchRef.value = nextBench

  const ownerLbl = oldOwner === 'A' ? labelA.value : labelB.value
  const inName = pickText(unitDisplay(incoming).name)
  const isMateBench = actionNumbersFor(oldOwner)[benchIdx] !== oldNum
  const fromLbl = isMateBench ? `${actionNumbersFor(oldOwner)[benchIdx]}號隊友備戰` : `${oldNum}號自己備戰`

  if (mode === 'ko') {
    logs.value.unshift(`備戰接替！${ownerLbl} 派出 ${inName}（${fromLbl}）接替 ${oldNum}號 位置（保留行動順序）！`)
    showToast(`${inName} 已接替 ${oldNum}號 上場！`)
    if (phase.value === 'battle') {
      // 若剛好輪到剛被擊倒的號碼或正在處理攻擊結束，推進回合
      if (!sealPrompt.value) advanceTurn()
    }
    return
  }

  // voluntary switch
  if (switchRule.value === 'reduceEnergy') {
    incoming.switchReducedEnergy = true
    playClick()
    logs.value.unshift(`${ownerLbl} ${oldNum}號 替換為 ${inName}（${fromLbl}），可直接攻擊（本回合限 2 顆能量骰）！`)
    showToast('替換上場！可直接攻擊（本回合限用 2 顆能量骰）')
    return
  }

  switchRollPrompt.value = { unit: incoming }
}

function openKoReservePicker(unit) {
  playClick()
  switchBenchPrompt.value = { mode: 'ko', unit }
}

function onSkipKoReplace() {
  const info = koReplacePrompt.value
  koReplacePrompt.value = null
  switchBenchPrompt.value = null
  if (!info) return
  const aAlive = [...slotsA.value, ...benchA.value].some((u) => u && !u.ko)
  const bAlive = [...slotsB.value, ...benchB.value].some((u) => u && !u.ko)
  if (!aAlive || !bAlive) {
    phase.value = 'finished'
    winnerText.value = !aAlive ? `${labelB.value} 獲勝！` : `${labelA.value} 獲勝！`
    logs.value.unshift(`雙打結束：${winnerText.value}`)
    return
  }
  advanceTurn()
}

function onSelectSubFighter(fighter) {
  const ctx = subPickerContext.value
  subPickerContext.value = null
  if (!ctx || !ctx.unit) return
  const oldUnit = ctx.unit
  const teamRef = oldUnit.owner === 'A' ? slotsA : slotsB
  const idx = teamRef.value.findIndex((u) => u && u.uid === oldUnit.uid)
  if (idx === -1) return

  pushHistory()
  const replacement = makeCharSlot(fighter, true)
  replacement.owner = oldUnit.owner
  replacement.actionNum = oldUnit.actionNum
  replacement.turnsTaken = 1
  replacement.ko = false
  replacement.hp = STANDARD_HP
  replacement.maxHp = STANDARD_HP
  const copy = [...teamRef.value]
  copy[idx] = replacement
  teamRef.value = copy

  if (ctx.mode === 'ko') {
    koReplacePrompt.value = null
    logs.value.unshift(
      `後備替換！${oldUnit.owner === 'A' ? labelA.value : labelB.value} 派出 ${pickText(fighter.name)} 接替 ${oldUnit.actionNum}號 位置（保留行動順序）！`
    )
    showToast(`${pickText(fighter.name)} 已接替 ${oldUnit.actionNum}號 上場！`)
    if (phase.value === 'battle') advanceTurn()
  }
}

function onSwitchRollComplete(orient) {
  const p = switchRollPrompt.value
  switchRollPrompt.value = null
  if (!p || !p.unit) return
  const u = p.unit
  if (orient?.key === 'stand') {
    logs.value.unshift(`R${roundNo.value}｜${u.actionNum}號 ${pickText(unitDisplay(u).name)} 替換擲出「站立」→ 繼續本回合！`)
    showToast('擲出「站立」！可繼續攻擊')
  } else {
    logs.value.unshift(`R${roundNo.value}｜${u.actionNum}號 ${pickText(unitDisplay(u).name)} 替換擲出「${orient?.label || '非站立'}」→ 結束回合！`)
    showToast('未擲出站立，回合結束')
    advanceTurn()
  }
}

function initUnitForBattle(s, owner, num) {
  const initHp = isCrossGen.value ? (s.fighter?.hp || STANDARD_HP) : STANDARD_HP
  s.owner = owner
  s.actionNum = num
  s.hp = initHp
  s.maxHp = initHp
  s.ko = false
  s.evoStage = 0
  s.evoBranchId = ''
  s.lastUsedMove = ''
  s.sealedMove = ''
  s.turnsTaken = 0
  s.effects = []
  s.bonusDice = []
  s.energyDelta = 0
  s.fixedOrient = ''
  s.blockCharDie = false
  s.switchReducedEnergy = false
  delete s._pendingFixedOrient
  delete s._pendingEnergyDelta
  delete s._pendingBonusDice
  if (!s.energyDice?.length) {
    s.energyDice = createOptimalDiceSet(s.fighter, unitMovesByStage(s, 0), 3)
  } else {
    // 確保重新開打時不會殘留進化新增的第 4/5 顆骰子
    s.energyDice = cloneDiceList(s.energyDice.slice(0, 3))
  }
}

function startBattle() {
  const numsA = actionNumbersFor('A')
  const numsB = actionNumbersFor('B')
  slotsA.value.forEach((s, i) => s && initUnitForBattle(s, 'A', numsA[i]))
  benchA.value.forEach((s, i) => s && initUnitForBattle(s, 'A', numsA[i]))
  slotsB.value.forEach((s, i) => s && initUnitForBattle(s, 'B', numsB[i]))
  benchB.value.forEach((s, i) => s && initUnitForBattle(s, 'B', numsB[i]))
  currentActionNum.value = 1
  roundNo.value = 1
  declaredTargetNum.value = null
  sealPrompt.value = null
  diceCfgModal.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  switchRollPrompt.value = null
  switchBenchPrompt.value = null
  selfEffectPrompt.value = null
  koReplacePrompt.value = null
  subPickerContext.value = null
  history.value = []
  winnerText.value = ''
  logs.value = [
    `雙打開打（每人 4 隻：先發 2 + 備戰 2）！${firstPlayer.value === 'A' ? labelA.value : labelB.value} 先攻（1・3號）。首回合 1・2・3號 為 2 顆能量骰，只有 4號 滿骰 3 顆！${isVirtual.value && borrowTeammateDice.value ? '（已開啟借用隊友骰子）' : ''}${friendlyFire.value ? '（已開啟與隊友共享效果/可攻擊隊友）' : ''}`,
  ]
  phase.value = 'battle'
  maybeScheduleCpuTurn()
}

// 雙打特殊能量骰規則：1・2・3 號各自首回合減 1（2 顆），只有 4 號首回合滿骰（3 顆）；每進化一階段 +1 顆 + 招式加減骰；替換減骰則本回合限 2 顆
function diceCountFor(unit) {
  if (!unit) return 0
  if (unit.switchReducedEnergy) return 2
  const base = unit.turnsTaken === 0 && unit.actionNum !== 4 ? 2 : 3
  return Math.max(0, base + (unit.evoStage || 0) + (unit.energyDelta || 0))
}

function teammateOf(unit) {
  if (!unit) return null
  const team = unit.owner === 'A' ? slotsA.value : slotsB.value
  return team.find((u) => u && u.uid !== unit.uid) || null
}

function getActiveMoves(unit) {
  if (!unit) return []
  return unitMovesByStage(unit, unit.evoStage || 0)
}

function canBeTargeted(unit) {
  if (isCpu.value && activeUnit.value?.owner === 'B') return false
  if (phase.value !== 'battle' || !activeUnit.value || !unit || unit.ko) return false
  if (unit.uid === activeUnit.value.uid) return false
  // Req 4.1: 開啟「可攻擊隊友」時，可指定包含隊友在內的任何存活角色
  if (friendlyFire.value) return true
  return unit.owner !== activeUnit.value.owner
}

function selectTarget(unit) {
  if (!canBeTargeted(unit)) return
  declaredTargetNum.value = unit.actionNum
  playClick()
  const isMate = unit.owner === activeUnit.value?.owner
  showToast(`已鎖定目標：${unit.actionNum}號 ${pickText(unitDisplay(unit).name)}${isMate ? '（隊友）' : ''}`)
}

function openMoveCard(unit, move) {
  if (
    phase.value !== 'battle' ||
    sealPrompt.value ||
    selfEffectPrompt.value ||
    koReplacePrompt.value ||
    switchRollPrompt.value ||
    diceCfgModal.value ||
    selectDicePrompt.value ||
    virtualRollPrompt.value ||
    unit.actionNum !== currentActionNum.value
  ) return
  if (isCpu.value && unit.owner === 'B') return
  if (isUnitMoveSealed(unit, move)) {
    showToast(`「${move.name}」已被對手封鎖，本回合無法使用！`)
    return
  }
  if (isUnitMoveOnCooldown(unit, move)) {
    showToast(`「${move.name}」上一回合剛使用過，本回合冷卻中！`)
    return
  }
  if (!move.isEvolutionCard && !declaredTargetNum.value) {
    showToast(friendlyFire.value ? '請先點選場上任一角色（含隊友）宣言目標！' : '請先點選敵方寶可夢欄位「宣言攻擊目標」！')
    return
  }
  playClick()
  zoomedMove.value = { unit, move }
}

// Req 1, 10, 11, 12, 15: 虛擬骰雙打確定出招
function handleVirtualMoveConfirm() {
  const info = zoomedMove.value
  zoomedMove.value = null
  if (!info) return
  const { unit, move } = info
  // 進化！招式只需擲角色骰與進化骰，完全免選能量骰（即使開啟借用隊友骰子也跳過）
  if (move.isEvolutionCard) {
    launchVirtualRoll(unit, move, [])
    return
  }
  const ownPool = [...(unit.energyDice || []), ...(unit.bonusDice || [])]
  const cap = diceCountFor(unit)

  // Req 1 + Req 15: 若勾選「借用隊友骰子」，每次確定發動招式後都先跳出選擇能量骰視窗（含兩隻寶可夢骰池），
  // 並且嚴格限制最多只能勾選 cap 顆（例如 1・2・3 號首回合嚴格上限 2 顆！）
  if (isVirtual.value && borrowTeammateDice.value) {
    const mate = teammateOf(unit)
    const groups = [
      {
        key: unit.uid,
        label: `${unit.actionNum}號 ${pickText(unitDisplay(unit).name)}（自己）`,
        badge: `上限 ${cap} 顆`,
        dice: ownPool,
      },
    ]
    if (mate) {
      groups.push({
        key: mate.uid,
        label: `${mate.actionNum}號 ${pickText(unitDisplay(mate).name)}（隊友${mate.ko ? '・已倒下仍可借用' : ''}）`,
        badge: `${(mate.energyDice || []).length + (mate.bonusDice || []).length} 顆`,
        dice: [...(mate.energyDice || []), ...(mate.bonusDice || [])],
      })
    }
    const maxAllowed = Math.min(cap, ownPool.length + (mate ? (mate.energyDice || []).length + (mate.bonusDice || []).length : 0))
    selectDicePrompt.value = {
      unit,
      move,
      requiredCount: maxAllowed,
      allowAnyCount: false,
      groups,
      title: `選擇能量骰（需選 ${maxAllowed} 顆 · 可借用隊友）`,
      subtitle: `本回合可用能量骰上限為 ${cap} 顆（首回合 1・2・3號 限 2 顆），可混選自己與隊友能量骰，再點「丟骰子」。`,
    }
    return
  }

  const needCount = Math.min(ownPool.length, cap)
  // Req 12: 未勾借用但受減骰影響時，先讓玩家選要丟哪幾顆
  if (needCount > 0 && needCount < ownPool.length) {
    selectDicePrompt.value = {
      unit,
      move,
      requiredCount: needCount,
      allowAnyCount: false,
      groups: [
        {
          key: unit.uid,
          label: `${unit.actionNum}號 ${pickText(unitDisplay(unit).name)} 能量骰池`,
          badge: `可用 ${needCount} 顆`,
          dice: ownPool,
        },
      ],
      title: `選擇本回合能量骰（需選 ${needCount} 顆）`,
      subtitle: '受到能量骰數限制，請先勾選要擲出的能量骰，再點「丟骰子」。',
    }
    showToast(`請先選擇本回合要擲出的 ${needCount} 顆能量骰`)
    return
  }

  launchVirtualRoll(unit, move, ownPool.slice(0, needCount))
}

function onSelectDiceConfirm(chosenDice) {
  const p = selectDicePrompt.value
  selectDicePrompt.value = null
  if (!p) return
  launchVirtualRoll(p.unit, p.move, chosenDice)
}

function launchVirtualRoll(unit, move, diceToRoll, cpuFlag = false) {
  virtualRollPrompt.value = {
    unit,
    move,
    diceToRoll,
    fixedOrientKey: unit?.fixedOrient || '',
    blockCharDie: Boolean(unit?.blockCharDie),
    isCpu: cpuFlag,
  }
}

function applyShieldReduction(target, attackerNum, rawDmg) {
  const shields = (target.effects || []).filter(
    (e) => e.kind === 'shield' && (e.vsNum === null || e.vsNum === undefined || e.vsNum === attackerNum)
  )
  if (!shields.length) return { dmg: rawDmg, reduced: 0 }
  const totalRed = shields.reduce((s, e) => s + Number(e.amount || 15), 0)
  return { dmg: Math.max(0, rawDmg - totalRed), reduced: Math.min(rawDmg, totalRed) }
}

function finalizeSelfAndPostTurn({
  unit,
  target,
  move,
  orient,
  res,
  sp,
  selfTarget,
  isCpuRoll,
  isVirtualRoll,
  extras,
  dmg,
  koOpened,
}) {
  const isMateTransfer = selfTarget.uid !== unit.uid
  const whoTxt = isMateTransfer ? `〔轉移給 ${selfTarget.actionNum}號隊友〕` : ''

  if (res.heal > 0) {
    selfTarget.hp = Math.min(selfTarget.maxHp, selfTarget.hp + res.heal)
    extras.push(`${isMateTransfer ? '隊友' : ''}回復 ${res.heal} HP`)
  }
  if (res.selfDamage > 0) {
    selfTarget.hp = Math.max(0, selfTarget.hp - res.selfDamage)
    extras.push(`${isMateTransfer ? '隊友' : '自己'}受到 ${res.selfDamage} 傷害`)
  }

  for (const kind of res.effectsToAdd || []) {
    if (kind === 'invincible') {
      selfTarget.effects = selfTarget.effects.filter((e) => !(e.kind === 'invincible' && (e.vsNum === null || e.vsNum === target.actionNum)))
      selfTarget.effects.push({ kind: 'invincible', vsNum: friendlyFire.value ? null : target.actionNum })
      extras.push(`${isMateTransfer ? '隊友' : ''}無敵`)
    } else if (kind === 'shield') {
      const amt = res.shieldReduction || 20
      selfTarget.effects = selfTarget.effects.filter((e) => !(e.kind === 'shield' && (e.vsNum === null || e.vsNum === target.actionNum)))
      selfTarget.effects.push({ kind: 'shield', vsNum: friendlyFire.value ? null : target.actionNum, amount: amt })
      extras.push(`${isMateTransfer ? '隊友' : ''}受到的傷害 -${amt}`)
    } else {
      target.effects.push({ kind, vsNum: unit.actionNum })
    }
  }

  // Req 4.3 / 4.4: 若轉移給隊友，立即寫入隊友身上（在隊友自己回合結束前皆有效）；
  // 若給自己，寫入 _pendingNextTurn 以便在自己本回合結束清理舊狀態後保留到下一回合！
  if (sp.fixSelfNextOrient) {
    if (isMateTransfer) selfTarget.fixedOrient = orient.key
    else unit._pendingFixedOrient = orient.key
    extras.push(`${isMateTransfer ? '隊友' : '下次'}固定【${orient.label}】`)
  }
  if (sp.energySelfDelta > 0) {
    if (isMateTransfer) {
      selfTarget.energyDelta = (selfTarget.energyDelta || 0) + sp.energySelfDelta
    } else {
      unit._pendingEnergyDelta = (unit._pendingEnergyDelta || 0) + sp.energySelfDelta
    }
    extras.push(`${isMateTransfer ? '隊友' : '下回合'}能量骰 +${sp.energySelfDelta}`)
  } else if (sp.energySelfDelta < 0) {
    if (isMateTransfer) {
      selfTarget.energyDelta = (selfTarget.energyDelta || 0) + sp.energySelfDelta
    } else {
      unit._pendingEnergyDelta = (unit._pendingEnergyDelta || 0) + sp.energySelfDelta
    }
    extras.push(`${isMateTransfer ? '隊友' : '下回合'}能量骰 ${sp.energySelfDelta}`)
  }

  if (sp.energyOppDelta) target.energyDelta = (target.energyDelta || 0) + sp.energyOppDelta
  if (sp.forceOppOrient) target.fixedOrient = sp.forceOppOrient
  if (sp.blockOppCharDie) target.blockCharDie = true
  if (sp.energyOppDelta < 0) extras.push(`對手能量骰 ${sp.energyOppDelta}`)
  if (sp.forceOppOrient) extras.push(`目標角色骰固定`)
  if (sp.blockOppCharDie) extras.push('目標不能擲角色骰')

  logs.value.unshift(
    `R${roundNo.value}｜${unit.actionNum}號→${target.actionNum}號「${move.name}」【${orient.label}】造成 ${dmg} 傷${whoTxt}${extras.length ? `（${extras.join('、')}）` : ''}`
  )

  const mateKoOpened = isMateTransfer && res.selfDamage > 0 ? checkKo(selfTarget) : false

  const afterAll = () => {
    if (koOpened || mateKoOpened) return
    if (phase.value === 'battle' && res.sealMove && !target.ko && target.hp > 0) {
      if (isCpuRoll) {
        const cpuSeal = chooseCpuSealMove(getActiveMoves(target), target.lastUsedMove)
        if (cpuSeal) {
          target.sealedMove = getMoveCooldownKey(cpuSeal)
          logs.value.unshift(`R${roundNo.value}｜CPU ${unit.actionNum}號 封鎖了 ${target.actionNum}號 的「${cpuSeal.name}」！`)
          showToast(`CPU 封鎖了「${cpuSeal.name}」！`)
        }
        advanceTurn()
        return
      }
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

  if (isVirtualRoll && sp.energySelfDelta > 0 && phase.value === 'battle' && !selfTarget.ko && selfTarget.hp > 0) {
    const tgtDisp = unitDisplay(selfTarget)
    if (isCpuRoll) {
      const dice = createOptimalDiceSet(tgtDisp, getActiveMoves(selfTarget), sp.energySelfDelta)
      if (isMateTransfer) selfTarget.bonusDice = [...(selfTarget.bonusDice || []), ...dice]
      else unit._pendingBonusDice = [...(unit._pendingBonusDice || []), ...dice]
      afterAll()
      return
    }
    diceCfgModal.value = {
      context: 'bonus',
      targetPool: isMateTransfer ? 'bonus' : 'pendingBonus',
      unit: selfTarget,
      ownerUnit: unit,
      fighter: tgtDisp,
      selectedMoves: getActiveMoves(selfTarget),
      count: sp.energySelfDelta,
      mode: 'optimal',
      dice: createOptimalDiceSet(tgtDisp, getActiveMoves(selfTarget), sp.energySelfDelta),
      title: `${selfTarget.actionNum}號 獲得額外能量骰 +${sp.energySelfDelta}`,
      subtitle: '請配置額外獲得的能量骰（最佳／自定義）。',
      allowClose: false,
      confirmLabel: '✓ 確認額外能量骰',
      after: afterAll,
    }
    return
  }

  afterAll()
}

function resolveDoublesAttack({ unit, target, move, orient, bonusMultiDmg = 0, energyBonusDamage = 0, isCpuRoll = false, isVirtualRoll = false, multiHits = 1 }) {
  const atkDisplay = unitDisplay(unit)
  const tgtDisplay = unitDisplay(target)
  const res = resolveMoveOutcome(move, orient.key, move.type || atkDisplay.type, tgtDisplay.weakness)
  const sp = parseMoveSpecials(move, orient.key)
  const blocked = target.effects.some((e) => e.kind === 'invincible' && (e.vsNum === null || e.vsNum === unit.actionNum))

  let rawDmg = res.damage + bonusMultiDmg + energyBonusDamage
  let dmg = blocked ? 0 : rawDmg
  let shieldReduced = 0
  if (!blocked && dmg > 0) {
    const sr = applyShieldReduction(target, unit.actionNum, dmg)
    dmg = sr.dmg
    shieldReduced = sr.reduced
  }

  target.hp = Math.max(0, target.hp - dmg)

  const extras = []
  if (blocked) extras.push('無敵免疫！')
  if (shieldReduced > 0) extras.push(`減傷 -${shieldReduced}`)
  if (res.bonusLabel) extras.push(res.bonusLabel)
  if (multiHits > 1) extras.push(`連擲成功 ${multiHits} 次`)
  if (energyBonusDamage > 0) extras.push(`能量加傷 +${energyBonusDamage}`)

  // 清除消耗掉的目標防護盾（對該次攻擊生效後消耗）
  target.effects = target.effects.filter((e) => {
    if (e.kind === 'invincible' && (e.vsNum === null || e.vsNum === unit.actionNum)) return false
    if (e.kind === 'shield' && (e.vsNum === null || e.vsNum === unit.actionNum)) return false
    return e.vsNum !== unit.actionNum
  })

  const koOpened = checkKo(target)

  // Req 4.2: 若開啟「可攻擊隊友」且有「自己」類效果且隊友存活，跳出視窗讓玩家選擇是否轉移給隊友
  const selfDescParts = []
  if (res.shieldReduction > 0) selfDescParts.push(`受到的傷害 -${res.shieldReduction}`)
  else if (res.effectsToAdd.includes('shield')) selfDescParts.push('減傷防護')
  if (res.effectsToAdd.includes('invincible')) selfDescParts.push('無敵（免受傷害）')
  if (res.heal > 0) selfDescParts.push(`回復 ${res.heal} HP`)
  if (res.selfDamage > 0) selfDescParts.push(`承受 ${res.selfDamage} 傷害`)
  if (sp.energySelfDelta > 0) selfDescParts.push(`能量骰 +${sp.energySelfDelta}`)
  if (sp.energySelfDelta < 0) selfDescParts.push(`能量骰 ${sp.energySelfDelta}`)
  if (sp.fixSelfNextOrient) selfDescParts.push(`下回合角色骰固定【${orient.label}】`)

  const mate = teammateOf(unit)
  if (friendlyFire.value && !isCpuRoll && selfDescParts.length > 0 && mate && !mate.ko && phase.value === 'battle') {
    selfEffectPrompt.value = {
      moveName: move.name,
      effectSummary: selfDescParts.join('、'),
      selfUnit: unit,
      mateUnit: mate,
      applyFn: (choice) => {
        const chosenSelf = choice === 'mate' ? mate : unit
        finalizeSelfAndPostTurn({
          unit, target, move, orient, res, sp, selfTarget: chosenSelf,
          isCpuRoll, isVirtualRoll, extras, dmg, koOpened,
        })
      },
    }
    return
  }

  finalizeSelfAndPostTurn({
    unit, target, move, orient, res, sp, selfTarget: unit,
    isCpuRoll, isVirtualRoll, extras, dmg, koOpened,
  })
}

function onChooseSelfEffectTarget(choice) {
  const p = selfEffectPrompt.value
  selfEffectPrompt.value = null
  if (!p) return
  playClick()
  if (typeof p.applyFn === 'function') p.applyFn(choice)
}

function onVirtualRollComplete(result) {
  const p = virtualRollPrompt.value
  virtualRollPrompt.value = null
  if (!p) return
  const { unit, move } = p
  if (!unit) return

  pushHistory()

  if (!move.isEvolutionCard && !result.energySuccess) {
    unit.lastUsedMove = getMoveCooldownKey(move)
    logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號「${move.name}」虛擬擲骰能量不足，招式失敗！（下回合冷卻中）`)
    showToast('能量不足，招式失敗！該招式冷卻一回合')
    advanceTurn()
    return
  }

  unit.lastUsedMove = getMoveCooldownKey(move)

  if (move.isEvolutionCard) {
    if (result.evoSuccess) {
      const extraTurn = result.orient?.key === 'stand'
      const finishEvoWith = (nextEv, nextName, branchId = '') => {
        unit.evoStage = (unit.evoStage || 0) + 1
        if (branchId) unit.evoBranchId = branchId
        unit.maxHp = nextEv.maxHp
        unit.hp = Math.min(nextEv.maxHp, unit.hp + 30)
        unit.sealedMove = ''
        playEvolve()
        const afterEvo = () => {
          if (extraTurn) {
            unit.turnsTaken += 1
            unit.switchReducedEnergy = false
            logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號 進化成功成為「${nextName}」並擲出【${result.orient.label}】→ 再進行一回合！`)
            showToast(`進化成功！${nextName}（擲出站立，再行動一回合！）`)
            maybeScheduleCpuTurn()
            return
          }
          logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號 進化成功成為「${nextName}」（擲出【${result.orient.label}】結束回合）`)
          showToast(`進化成功！${nextName}`)
          advanceTurn()
        }
        if (p.isCpu) {
          const newDie = createOptimalDiceSet(unitDisplay(unit), getActiveMoves(unit), 1)
          unit.energyDice = [...(unit.energyDice || []), ...newDie]
          afterEvo()
        } else {
          diceCfgModal.value = {
            context: 'bonus',
            targetPool: 'permanent',
            unit,
            fighter: unitDisplay(unit),
            selectedMoves: getActiveMoves(unit),
            count: 1,
            mode: 'optimal',
            dice: createOptimalDiceSet(unitDisplay(unit), getActiveMoves(unit), 1),
            title: `${unit.actionNum}號 進化成功！新增 1 顆能量骰`,
            subtitle: `已進化為「${nextName}」，請配置永久新增的能量骰（最佳／自定義）。`,
            allowClose: false,
            confirmLabel: '✓ 加入能量骰並繼續',
            after: afterEvo,
          }
        }
      }
      if (unit.fighter?.isEeveeBranch && (unit.evoStage || 0) === 0 && unit.fighter.evolutionBranches?.length && !p.isCpu) {
        eeveeBranchPrompt.value = {
          branches: unit.fighter.evolutionBranches,
          actorLabel: `${unit.actionNum}號 ${labelA.value}`,
          afterPick: (branch) => finishEvoWith(branch, branch.name, branch.id),
        }
        return
      }
      const nextEv = getNextStageInfo(unit.fighter, unit.evoStage || 0)
      const nextName = getNextStageName(unit.fighter, unit.evoStage || 0, pickText)
      if (nextEv) {
        finishEvoWith(nextEv, nextName)
        return
      }
    }
    unit.sealedMove = ''
    if (isEvoFailureExtraTurn(move, result.orient.key)) {
      unit.turnsTaken += 1
      unit.switchReducedEnergy = false
      logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號「進化！」未成功，但擲出【${result.orient.label}】→ 再進行一回合！`)
      showToast('進化失敗，但擲出站立！可再行動一回合')
      maybeScheduleCpuTurn()
      return
    }
    logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號「進化！」失敗（【${result.orient.label}】）`)
    advanceTurn()
    return
  }

  const target = allUnits.value.find((u) => u.actionNum === declaredTargetNum.value)
  if (!target) {
    advanceTurn()
    return
  }

  const sp = result.specials || {}
  const bonusMultiDmg =
    typeof result.extraMultiBonusDamage === 'number'
      ? result.extraMultiBonusDamage
      : sp.multiRoll && result.multiHits > 1
        ? (result.multiHits - 1) * sp.multiRoll.bonusPerHit
        : 0
  resolveDoublesAttack({
    unit,
    target,
    move,
    orient: result.orient,
    bonusMultiDmg,
    energyBonusDamage: result.energyBonusDamage || 0,
    isCpuRoll: p.isCpu,
    isVirtualRoll: true,
    multiHits: result.multiHits ?? 0,
  })
}

function maybeScheduleCpuTurn() {
  if (cpuTimer) clearTimeout(cpuTimer)
  const unit = activeUnit.value
  if (!isCpu.value || phase.value !== 'battle' || !unit || unit.owner !== 'B' || unit.ko) return
  if (koReplacePrompt.value || selfEffectPrompt.value || sealPrompt.value) return
  cpuTimer = setTimeout(() => {
    const u = activeUnit.value
    if (!isCpu.value || phase.value !== 'battle' || !u || u.owner !== 'B' || u.ko) return
    if (allUnitMovesBlocked(u)) {
      skipUnitCooldownTurn(u)
      return
    }
    const atkDisplay = unitDisplay(u)
    const enemies = slotsA.value
      .filter((e) => e && !e.ko && e.hp > 0)
      .map((e) => ({ ...e, weakness: unitDisplay(e).weakness }))
    const target = chooseCpuTarget(atkDisplay, enemies)
    if (!target) return
    declaredTargetNum.value = target.actionNum

    const cap = diceCountFor(u)
    const ownPool = [...(u.energyDice || []), ...(u.bonusDice || [])]
    const mate = borrowTeammateDice.value ? teammateOf(u) : null
    const matePool = mate ? [...(mate.energyDice || []), ...(mate.bonusDice || [])] : []
    // Req 1: CPU 借用隊友骰子時也嚴格上限 cap 顆（首回合 1・2・3 號限 2 顆）
    const combined = borrowTeammateDice.value && matePool.length ? [...ownPool, ...matePool] : ownPool
    const cpuDice = combined.slice(0, Math.min(cap, combined.length))

    const chosen = chooseCpuMove({
      attackerDisplay: atkDisplay,
      defenderDisplay: unitDisplay(target),
      defenderHp: target.hp,
      attackerHp: u.hp,
      attackerMaxHp: u.maxHp,
      evoStage: u.evoStage || 0,
      canEvolveNext: Boolean(getNextStageInfo(u.fighter, u.evoStage || 0)),
      moves: getActiveMoves(u),
      diceList: cpuDice,
      isBlocked: (mv) => isUnitMoveBlocked(u, mv),
      fixedOrientKey: u.fixedOrient || '',
    })
    if (!chosen) {
      skipUnitCooldownTurn(u)
      return
    }
    showToast(`CPU ${u.actionNum}號 對 ${target.actionNum}號 使用「${chosen.name}」！`)
    launchVirtualRoll(u, chosen, cpuDice, true)
  }, 650)
}

watch([phase, currentActionNum], () => {
  maybeScheduleCpuTurn()
})

function advanceTurn() {
  const acting = activeUnit.value
  if (acting) {
    acting.turnsTaken += 1
    acting.sealedMove = ''
    acting.switchReducedEnergy = false
    // Req 4.3 / 4.4: 角色骰與能量骰效益持續到該角色自己回合結束才清除，並轉入本回合剛給自己的下回合效果
    acting.fixedOrient = acting._pendingFixedOrient || ''
    acting.blockCharDie = false
    acting.energyDelta = acting._pendingEnergyDelta || 0
    acting.bonusDice = cloneDiceList(acting._pendingBonusDice || [])
    delete acting._pendingFixedOrient
    delete acting._pendingEnergyDelta
    delete acting._pendingBonusDice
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
  if (unit.hp > 0) return false
  unit.hp = 0
  unit.ko = true
  clearTempBattleFlags(unit)

  // 若目標被擊倒，任何綁定「針對該行動號碼」的下回合效果直接失效！
  allUnits.value.forEach((u) => {
    const before = u.effects.length
    u.effects = u.effects.filter((e) => e.vsNum !== unit.actionNum)
    if (u.effects.length < before) {
      logs.value.unshift(`效果失效！因 ${unit.actionNum}號 已倒下，針對 ${unit.actionNum}號 的保護／干擾效果直接解除。`)
    }
  })

  const aAliveAll = [...slotsA.value, ...benchA.value].some((u) => u && !u.ko)
  const bAliveAll = [...slotsB.value, ...benchB.value].some((u) => u && !u.ko)
  if (!aAliveAll || !bAliveAll) {
    phase.value = 'finished'
    winnerText.value = !aAliveAll ? `${labelB.value} 獲勝！` : `${labelA.value} 獲勝！`
    logs.value.unshift(`雙打結束：${winnerText.value}`)
    return false
  }

  const teamBench = livingBenchFor(unit.owner, unit.actionNum)
  if (teamBench.length > 0) {
    if (isCpu.value && unit.owner === 'B') {
      // CPU 自動派出自己或隊友備戰的第一隻存活寶可夢接替號碼位置
      const pick = teamBench[0]
      setTimeout(() => {
        if (phase.value === 'battle' && unit.ko) {
          performBenchSwap(unit, pick.benchIdx, 'ko')
        }
      }, 450)
      return true
    }
    switchBenchPrompt.value = { mode: 'ko', unit }
    logs.value.unshift(`${unit.owner === 'A' ? labelA.value : labelB.value} 的 ${unit.actionNum}號 ${pickText(unitDisplay(unit).name)} 倒下！請從備戰（自己或隊友）選擇替換上場。`)
    return true
  }

  // 無備戰可替換，但隊友仍在場上
  if (friendlyFire.value && phase.value === 'battle') {
    logs.value.unshift(`${unit.owner === 'A' ? labelA.value : labelB.value} 的 ${unit.actionNum}號 ${pickText(unitDisplay(unit).name)} 倒下！（已無備戰可換）`)
  }
  return false
}

function handleMoveFail() {
  const { unit, move } = zoomedMove.value
  zoomedMove.value = null
  pushHistory()
  if (unit) unit.lastUsedMove = getMoveCooldownKey(move)
  logs.value.unshift(`R${roundNo.value}｜${unit.actionNum}號「${move.name}」能量不夠，招式失敗！（下回合冷卻中）`)
  showToast('能量不夠，招式失敗！該招式冷卻一回合')
  advanceTurn()
}

function handleEvolveSuccess(payload) {
  const { unit, move } = zoomedMove.value || {}
  zoomedMove.value = null
  if (!unit) return

  const finishPhysicalEvo = (nextEv, nextName, branchId = '') => {
    pushHistory()
    unit.evoStage = (unit.evoStage || 0) + 1
    if (branchId) unit.evoBranchId = branchId
    unit.maxHp = nextEv.maxHp
    unit.hp = Math.min(nextEv.maxHp, unit.hp + 30)
    unit.lastUsedMove = getMoveCooldownKey(move)
    unit.sealedMove = ''

    playEvolve()
    const orientLabel = payload?.orient?.label || '未指定'
    if (payload?.extraTurn) {
      unit.turnsTaken += 1
      unit.switchReducedEnergy = false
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

  if (unit.fighter?.isEeveeBranch && (unit.evoStage || 0) === 0 && unit.fighter.evolutionBranches?.length) {
    eeveeBranchPrompt.value = {
      branches: unit.fighter.evolutionBranches,
      actorLabel: `${unit.actionNum}號 ${unit.owner === 'A' ? labelA.value : labelB.value}`,
      afterPick: (branch) => finishPhysicalEvo(branch, branch.name, branch.id),
    }
    return
  }

  const nextEv = getNextStageInfo(unit.fighter, unit.evoStage || 0)
  if (!nextEv) return
  const nextName = getNextStageName(unit.fighter, unit.evoStage || 0, pickText)
  finishPhysicalEvo(nextEv, nextName)
}

function handleOrientationSelect(orient) {
  const { unit, move } = zoomedMove.value
  zoomedMove.value = null
  pushHistory()
  playRoll()

  if (unit) unit.lastUsedMove = getMoveCooldownKey(move)

  if (move.isEvolutionCard) {
    if (unit) unit.sealedMove = ''
    if (isEvoFailureExtraTurn(move, orient.key)) {
      unit.turnsTaken += 1
      unit.switchReducedEnergy = false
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

  resolveDoublesAttack({
    unit,
    target,
    move,
    orient,
    bonusMultiDmg: orient.extraMultiBonusDamage || 0,
    multiHits: typeof orient.multiHits === 'number' ? orient.multiHits : 1,
    isCpuRoll: false,
    isVirtualRoll: false,
  })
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
  pushHistory()
  unit.hp = Math.max(0, Math.min(unit.maxHp, unit.hp + delta))
  checkKo(unit)
}

function resetSecret() {
  if (cpuTimer) clearTimeout(cpuTimer)
  slotsA.value = [null, null]
  slotsB.value = [null, null]
  benchA.value = [null, null]
  benchB.value = [null, null]
  pickerTarget.value = null
  movePickerTarget.value = null
  secretSide.value = draftMode.value === 'roster' && !isCpu.value ? 'B' : 'A'
  secretRevealed.value = true
  zoomedMove.value = null
  sealPrompt.value = null
  diceCfgModal.value = null
  selectDicePrompt.value = null
  virtualRollPrompt.value = null
  switchRollPrompt.value = null
  switchBenchPrompt.value = null
  selfEffectPrompt.value = null
  koReplacePrompt.value = null
  subPickerContext.value = null
  declaredTargetNum.value = null
  phase.value = 'secret'
}
</script>

<template>
  <main class="view-shell" :class="{ 'tabletop-shell': phase !== 'secret' }">
    <!-- 2 位玩家設定（每人 4 隻：每個號碼 先發 + 備戰） -->
    <template v-if="phase === 'secret'">
      <ViewHeader
        :title="modeHeaderTitle"
        :subtitle="isVirtual ? `每位玩家選 4 隻寶可夢（每個號碼各選 2 隻：前先發／後備戰）｜含能量骰配置與模擬擲骰｜首回合 1・2・3號 2 顆骰，只有 4號 滿骰 3 顆` : '每位玩家選 4 隻寶可夢（每個號碼各選 2 隻：前先發／後備戰）｜首回合 1・2・3號 2 顆骰，只有 4號 滿骰 3 顆｜上下反向對戰'"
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
      <div class="panel setup-toolbar">
        <div class="rule-row">
          <span class="pill pill-dark mono">HP 固定 120</span>
          <span class="toolbar-lbl">先攻：</span>
          <div class="segmented">
            <button type="button" :class="{ active: firstPlayer === 'A' }" @click="firstPlayer = 'A'">{{ labelA }}（1・3號）</button>
            <button type="button" :class="{ active: firstPlayer === 'B' }" @click="firstPlayer = 'B'">{{ labelB }}（2・4號）</button>
          </div>
          <button type="button" class="mini-btn" @click="randomizeFirst">隨機</button>
          <span class="toolbar-lbl">替換：</span>
          <div class="segmented">
            <button type="button" :class="{ active: !allowSwitch }" @click="setSwitchRule(false)">不可替換</button>
            <button type="button" :class="{ active: allowSwitch }" @click="setSwitchRule(true)">可替換</button>
          </div>
          <button v-if="allowSwitch" type="button" class="mini-btn" @click="switchRuleModalOpen = true">
            {{ switchRuleLabel }} ▾
          </button>
          <!-- Req 15: 僅在虛擬骰雙打模式顯示 -->
          <label v-if="isVirtual" class="borrow-pill">
            <input v-model="borrowTeammateDice" type="checkbox" />
            <span>借用隊友骰子</span>
          </label>
          <!-- Req 4: 實體骰與虛擬骰雙打皆於戰前設定 -->
          <label class="borrow-pill ff-pill">
            <input v-model="friendlyFire" type="checkbox" />
            <span>與隊友共享效果/可攻擊隊友</span>
          </label>
        </div>
        <button type="button" class="btn btn-secondary" @click="randomFillCurrent">隨機選出 4 隻</button>
      </div>

      <section class="panel secret-card">
        <div class="secret-head">
          <div>
            <h2>{{ isCpu ? `隊伍配置（${labelA} · 4 隻）` : `暗選 4 隻寶可夢（目前輪到：${secretSide === 'A' ? labelA : labelB}）` }}</h2>
            <p class="secret-sub">
              你的兩個號碼為 <strong>{{ actionNumbersFor(secretSide).join('號 & ') }}號</strong>；每個號碼需放 <strong>2 隻</strong>（前方先發／後方備戰），各選招式卡{{ isVirtual ? '與 3 顆能量骰' : '' }}。
            </p>
          </div>
          <div class="head-btns">
            <button type="button" class="mini-btn" @click="swapOrderSetup">互換號碼組</button>
            <button v-if="!isCpu" type="button" class="btn btn-secondary" @click="secretRevealed = !secretRevealed">
              {{ secretRevealed ? '隱藏畫面交給對方' : '顯示選擇畫面' }}
            </button>
          </div>
        </div>

        <div v-if="!isCpu && !secretRevealed" class="secret-cover">
          <p>
            <strong>{{ secretSide === 'B' ? labelA : labelB }} 已完成 4 隻暗選！</strong>請交給 <strong>{{ secretSide === 'A' ? labelA : labelB }}</strong> 後點擊顯示。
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
          <div class="pair-grid">
            <section v-for="idx in [0, 1]" :key="idx" class="num-group">
              <header class="ng-head">
                <span class="num-badge mono">{{ actionNumbersFor(secretSide)[idx] }}號（2 隻）</span>
                <button type="button" class="mini-btn" @click="swapPairFrontBack(idx)">⇅ 前後對調</button>
              </header>

              <article
                v-for="zone in ['active', 'bench']"
                :key="`${idx}-${zone}`"
                class="slot-card"
                :class="{ 'is-bench-card': zone === 'bench' }"
              >
                <div class="slot-top">
                  <span class="pill" :class="zone === 'active' ? 'pill-lime' : 'pill-soft'">
                    {{ zone === 'active' ? '先發（前）' : '備戰（後）' }}
                  </span>
                </div>

                <button
                  v-if="!(zone === 'active' ? currentSlots[idx] : currentBench[idx])"
                  type="button"
                  class="empty-pick"
                  @click="openPicker(zone, idx)"
                >
                  + 選擇{{ actionNumbersFor(secretSide)[idx] }}號{{ zone === 'active' ? '先發' : '備戰' }}寶可夢
                </button>
                <div v-else class="filled-slot">
                  <div class="filled-head">
                    <FighterFigure :fighter="(zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter" :size="48" />
                    <div class="filled-meta">
                      <div class="code-sm mono">{{ (zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.code }}</div>
                      <div class="filled-name">{{ pickText((zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.name) }}</div>
                      <div class="badge-row">
                        <TypeBadge :type-id="(zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.type" compact />
                        <span class="code-sm">弱</span>
                        <TypeBadge :type-id="(zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.weakness" compact />
                      </div>
                    </div>
                    <button type="button" class="mini-btn" @click="openPicker(zone, idx)">更換</button>
                  </div>

                  <div class="collapsed-summary">
                    <div class="sum-row">
                      <span class="sum-lbl">已選招式：</span>
                      <div class="sum-pills">
                        <span v-for="mv in unitMovesByStage(zone === 'active' ? currentSlots[idx] : currentBench[idx], 0)" :key="mv.code || mv.name" class="sum-chip">
                          {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                          <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                        </span>
                      </div>
                    </div>
                    <div
                      v-if="(zone === 'active' ? currentSlots[idx] : currentBench[idx]).useEvoSet && (zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.evolutionLine?.[0]"
                      class="sum-row"
                    >
                      <span class="sum-lbl evo">一階「{{ (zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.evolutionLine[0].name }}」：</span>
                      <div class="sum-pills">
                        <span v-for="mv in unitMovesByStage(zone === 'active' ? currentSlots[idx] : currentBench[idx], 1)" :key="mv.code || mv.name" class="sum-chip evo">
                          {{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}
                          <em class="mono">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</em>
                        </span>
                      </div>
                    </div>
                    <div
                      v-if="(zone === 'active' ? currentSlots[idx] : currentBench[idx]).useEvoSet && (zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.evolutionLine?.[1]"
                      class="sum-row"
                    >
                      <span class="sum-lbl evo">完全「{{ (zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.evolutionLine[1].name }}」：</span>
                      <div class="sum-pills">
                        <span v-for="mv in unitMovesByStage(zone === 'active' ? currentSlots[idx] : currentBench[idx], 2)" :key="mv.code || mv.name" class="sum-chip evo">
                          {{ mv.name }} <em class="mono">{{ mv.damage }}</em>
                        </span>
                      </div>
                    </div>
                    <div class="slot-actions-row">
                      <select
                        v-if="presetsForFighter((zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.id).length > 0"
                        class="preset-apply-sel"
                        :value="''"
                        @change="applySavedPresetToUnit(zone === 'active' ? currentSlots[idx] : currentBench[idx], $event.target.value); $event.target.value = ''"
                      >
                        <option value="">套用配置...</option>
                        <option
                          v-for="p in presetsForFighter((zone === 'active' ? currentSlots[idx] : currentBench[idx]).fighter.id)"
                          :key="p.id"
                          :value="p.id"
                        >
                          {{ p.name }}
                        </option>
                      </select>
                      <span v-if="isVirtual" class="pill pill-soft dice-mode-badge">
                        🎲 能量骰：{{ (zone === 'active' ? currentSlots[idx] : currentBench[idx]).diceMode === 'custom' ? '自定義' : '最佳' }}
                      </span>
                      <button type="button" class="mini-btn edit-moves-btn" @click="openMovePicker(zone, idx)">
                        {{ isVirtual ? '編輯招式與能量骰' : '編輯招式' }}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </section>
          </div>

          <div class="secret-footer">
            <button type="button" class="btn btn-lime" @click="confirmSecretSide">
              {{
                isCpu
                  ? '確認 4 隻並開始對戰！'
                  : draftMode === 'roster'
                    ? secretSide === 'B'
                      ? `確認暗選，交給 ${labelA} →`
                      : '雙方完成暗選，同時翻開開打！'
                    : secretSide === 'A'
                      ? `確認暗選，交給 ${labelB} →`
                      : '雙方完成暗選，同時翻開開打！'
              }}
            </button>
          </div>
        </template>
      </section>
      </template>
    </template>

    <!-- 2 人雙打對戰畫面 -->
    <template v-else>
      <div class="tabletop-layout">
        <!-- 上方：玩家 B / CPU（PvP 旋轉 180°，CPU 正向） -->
        <section class="panel player-half side-b" :class="{ 'is-flipped': !isCpu }">
          <div class="half-head">
            <span class="p-name">{{ labelB }}</span>
            <span v-if="activeUnit?.owner === 'A' && !declaredTargetNum" class="pill pill-target-hint">
              {{ friendlyFire ? '點選場上任一角色鎖定目標' : '點選敵方欄位鎖定目標' }}
            </span>
            <span v-else-if="isCpu && activeUnit?.owner === 'B' && phase === 'battle'" class="pill pill-lime">CPU 思考中…</span>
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
                <span class="pill" :class="diceCountFor(u) < 3 ? 'pill-warn' : diceCountFor(u) > 3 ? 'pill-lime' : 'pill-soft'">
                  {{ diceCountFor(u) }}骰{{ u.switchReducedEnergy ? '(替換)' : '' }}
                </span>
                <span v-if="u.fixedOrient" class="pill pill-fixed">固定</span>
                <span v-if="u.blockCharDie" class="pill pill-blocked">禁骰</span>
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
                <span v-for="(e, ei) in u.effects" :key="ei" class="pill pill-info">
                  {{ e.kind === 'shield' && e.amount ? `減傷-${e.amount}` : EFFECT_LABELS[e.kind] }}{{ e.vsNum ? `→${e.vsNum}號` : '' }}
                </span>
              </div>

              <div v-if="benchForActiveUnit(u)" class="bench-strip" :class="{ ko: benchForActiveUnit(u).ko }">
                <span class="bench-tag">備戰</span>
                <FighterFigure :fighter="unitDisplay(benchForActiveUnit(u))" :size="24" />
                <span class="bench-name">{{ pickText(unitDisplay(benchForActiveUnit(u)).name) }}</span>
                <span class="mono bench-hp">
                  {{ benchForActiveUnit(u).ko ? 'KO' : `${benchForActiveUnit(u).hp}/${benchForActiveUnit(u).maxHp}` }}
                </span>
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
                    :disabled="isCpu || !!sealPrompt || isUnitMoveBlocked(u, mv)"
                    @click.stop="openMoveCard(u, mv)"
                  >
                    <span>{{ mv.isEvolutionCard ? `✨${mv.name}` : mv.name }}</span>
                    <span v-if="isUnitMoveSealed(u, mv)" class="seal-tag">已封鎖</span>
                    <span v-else-if="isUnitMoveOnCooldown(u, mv)" class="cd-tag">冷卻中</span>
                    <span v-else class="mono mv-dmg">{{ mv.isEvolutionCard ? '免費' : mv.damage }}</span>
                  </button>
                </div>
                <button
                  v-if="!isCpu && !sealPrompt && allUnitMovesBlocked(u)"
                  type="button"
                  class="mini-btn cd-skip-btn"
                  @click.stop="skipUnitCooldownTurn(u)"
                >
                  所有招式無法使用，跳過回合
                </button>
                <button
                  v-if="!isCpu && allowSwitch && !u.switchReducedEnergy && !sealPrompt"
                  type="button"
                  class="mini-btn switch-btn"
                  :disabled="!livingBenchFor(u.owner, u.actionNum).length"
                  @click.stop="openVoluntarySwitch(u)"
                >
                  {{ livingBenchFor(u.owner, u.actionNum).length ? `替換上場（${switchRuleLabel}）` : '無備戰寶可夢可替換' }}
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
              {{ u.actionNum }}號({{ u.owner === 'B' && isCpu ? 'CPU' : u.owner }})
            </span>
          </div>
          <div class="mid-btns">
            <span v-if="isVirtual && borrowTeammateDice" class="pill pill-soft locked-rule-pill">🎲 借用隊友骰子</span>
            <span v-if="friendlyFire" class="pill pill-warn locked-rule-pill">🤝 與隊友共享效果/可攻擊隊友</span>
            <span v-if="phase === 'finished'" class="pill pill-lime">{{ winnerText }}</span>
            <button v-if="phase === 'finished'" type="button" class="mini-btn" @click="resetSecret">再戰一場</button>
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
        <section class="panel player-half side-a">
          <div class="half-head">
            <span class="p-name">{{ labelA }}</span>
            <span v-if="activeUnit?.owner === 'B' && !declaredTargetNum" class="pill pill-target-hint">
              {{ friendlyFire ? '點選場上任一角色鎖定目標' : '點選敵方欄位鎖定目標' }}
            </span>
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
                <span class="pill" :class="diceCountFor(u) < 3 ? 'pill-warn' : diceCountFor(u) > 3 ? 'pill-lime' : 'pill-soft'">
                  {{ diceCountFor(u) }}骰{{ u.switchReducedEnergy ? '(替換)' : '' }}
                </span>
                <span v-if="u.fixedOrient" class="pill pill-fixed">固定</span>
                <span v-if="u.blockCharDie" class="pill pill-blocked">禁骰</span>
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
                <span v-for="(e, ei) in u.effects" :key="ei" class="pill pill-info">
                  {{ e.kind === 'shield' && e.amount ? `減傷-${e.amount}` : EFFECT_LABELS[e.kind] }}{{ e.vsNum ? `→${e.vsNum}號` : '' }}
                </span>
              </div>

              <div v-if="benchForActiveUnit(u)" class="bench-strip" :class="{ ko: benchForActiveUnit(u).ko }">
                <span class="bench-tag">備戰</span>
                <FighterFigure :fighter="unitDisplay(benchForActiveUnit(u))" :size="24" />
                <span class="bench-name">{{ pickText(unitDisplay(benchForActiveUnit(u)).name) }}</span>
                <span class="mono bench-hp">
                  {{ benchForActiveUnit(u).ko ? 'KO' : `${benchForActiveUnit(u).hp}/${benchForActiveUnit(u).maxHp}` }}
                </span>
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
                <button
                  v-if="allowSwitch && !u.switchReducedEnergy && !sealPrompt"
                  type="button"
                  class="mini-btn switch-btn"
                  :disabled="!livingBenchFor(u.owner, u.actionNum).length"
                  @click.stop="openVoluntarySwitch(u)"
                >
                  {{ livingBenchFor(u.owner, u.actionNum).length ? `替換上場（${switchRuleLabel}）` : '無備戰寶可夢可替換' }}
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

      <!-- 備戰替換／昏厥接替視窗（可選自己或隊友的備戰寶可夢！） -->
      <div
        v-if="switchBenchPrompt"
        class="modal-backdrop"
        @click.self="switchBenchPrompt.mode === 'voluntary' ? (switchBenchPrompt = null) : null"
      >
        <div
          class="modal-card bench-switch-modal"
          :class="{ 'is-rotated': !isCpu && switchBenchPrompt.unit?.owner === 'B' }"
        >
          <h3>
            {{ switchBenchPrompt.mode === 'ko'
              ? `${switchBenchPrompt.unit.actionNum}號 倒下！選擇備戰接替上場`
              : `${switchBenchPrompt.unit.actionNum}號 主動替換（${switchRuleLabel}）` }}
          </h3>
          <p class="ko-desc">
            可選擇<strong>自己</strong>或<strong>隊友</strong>的備戰寶可夢上場（會接替 <strong>{{ switchBenchPrompt.unit.actionNum }}號</strong> 的行動順序）。
          </p>
          <div class="bench-pick-list">
            <button
              v-for="item in livingBenchFor(switchBenchPrompt.unit.owner, switchBenchPrompt.unit.actionNum)"
              :key="item.slot.uid"
              type="button"
              class="bench-pick-btn"
              @click="performBenchSwap(switchBenchPrompt.unit, item.benchIdx, switchBenchPrompt.mode)"
            >
              <FighterFigure :fighter="unitDisplay(item.slot)" :size="48" />
              <div class="bp-meta">
                <strong>{{ pickText(unitDisplay(item.slot).name) }}</strong>
                <span class="bp-sub">
                  {{ item.num }}號備戰（{{ item.isMate ? '隊友' : '自己' }}） ·
                  <span class="mono">HP {{ item.slot.hp }}/{{ item.slot.maxHp }}</span>
                </span>
              </div>
              <span class="pill pill-lime">上場</span>
            </button>
          </div>
          <button
            v-if="switchBenchPrompt.mode === 'voluntary'"
            type="button"
            class="btn btn-secondary"
            @click="switchBenchPrompt = null"
          >
            取消
          </button>
        </div>
      </div>

      <!-- Req 4.5: 備用後備選角提示 -->
      <div v-if="koReplacePrompt" class="modal-backdrop">
        <div class="modal-card log-modal ko-replace-modal">
          <h3>{{ koReplacePrompt.unit.owner === 'A' ? labelA : labelB }} · {{ koReplacePrompt.unit.actionNum }}號 昏厥！</h3>
          <p class="ko-desc">
            請選擇備戰寶可夢接替 <strong>{{ koReplacePrompt.unit.actionNum }}號</strong> 位置，輪到 <strong>{{ koReplacePrompt.unit.actionNum }}號</strong> 時仍可繼續攻擊！
          </p>
          <div class="ko-actions">
            <button type="button" class="btn btn-lime" @click="openKoReservePicker(koReplacePrompt.unit)">
              選擇備戰寶可夢
            </button>
            <button type="button" class="btn btn-secondary" @click="onSkipKoReplace">
              不替換，繼續對戰／結算
            </button>
          </div>
        </div>
      </div>
    </template>

    <FighterPickerModal
      :open="!!pickerTarget"
      :allowed-ids="currentAllowedIds"
      :cross-gen="isCrossGen"
      :title="`選擇寶可夢（${secretSide === 'A' ? labelA : labelB} · ${actionNumbersFor(secretSide)[pickerTarget?.idx ?? 0]}號${pickerTarget?.zone === 'bench' ? '備戰' : '先發'}）`"
      @close="pickerTarget = null"
      @select="onSelectFighter"
    />

    <FighterPickerModal
      :open="!!subPickerContext"
      :cross-gen="isCrossGen"
      :title="subPickerContext?.mode === 'ko' ? `選擇後備接替 ${subPickerContext?.unit?.actionNum}號` : `選擇替換上場（${subPickerContext?.unit?.actionNum}號）`"
      @close="subPickerContext = null"
      @select="onSelectSubFighter"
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
      :base-moves="movePickerSlot?.baseMoves || []"
      :evo1-moves="movePickerSlot?.evo1Moves || []"
      :evo2-moves="movePickerSlot?.evo2Moves || []"
      :evo-branch-moves="movePickerSlot?.evoBranchMoves || {}"
      :show-energy-dice="isVirtual"
      :energy-dice="movePickerSlot?.energyDice || []"
      :dice-mode="movePickerSlot?.diceMode || 'optimal'"
      :title="`${secretSide === 'A' ? labelA : labelB} · ${actionNumbersFor(secretSide)[movePickerTarget?.idx ?? 0]}號${movePickerTarget?.zone === 'bench' ? '備戰' : '先發'}`"
      @update:use-evo-set="(v) => movePickerSlot && setSlotEvoSet(movePickerSlot, v)"
      @update:dice-mode="(m) => { if (movePickerSlot) movePickerSlot.diceMode = m }"
      @update:energy-dice="(d) => { if (movePickerSlot) movePickerSlot.energyDice = cloneDiceList(d) }"
      @toggle-base="(i) => movePickerSlot && toggleMove(movePickerSlot, 'baseMoves', i)"
      @toggle-evo1="(i) => movePickerSlot && toggleMove(movePickerSlot, 'evo1Moves', i)"
      @toggle-evo2="(i) => movePickerSlot && toggleMove(movePickerSlot, 'evo2Moves', i)"
      @toggle-branch="(bid, i) => movePickerSlot && toggleBranchMove(movePickerSlot, bid, i)"
      @close="movePickerTarget = null"
      @confirm="confirmMovePicker"
    />

    <MoveCardModal
      :open="!!zoomedMove"
      :move="zoomedMove?.move"
      :fighter="zoomedMove ? unitDisplay(zoomedMove.unit) : null"
      :rotated="!isCpu && zoomedMove?.unit?.owner === 'B'"
      :virtual-mode="isVirtual"
      :next-stage-name="zoomedMove ? getNextStageName(zoomedMove.unit?.fighter, zoomedMove.unit?.evoStage || 0, pickText) : ''"
      @confirm-use="handleVirtualMoveConfirm"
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
      :rotated="!isCpu && sealPrompt?.attackerOwner === 'B'"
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
      :title="selectDicePrompt?.title || '選擇能量骰'"
      :subtitle="selectDicePrompt?.subtitle || ''"
      :groups="selectDicePrompt?.groups || []"
      :max-select="selectDicePrompt?.requiredCount || 0"
      :allow-any-count="Boolean(selectDicePrompt?.allowAnyCount)"
      :rotated="!isCpu && selectDicePrompt?.unit?.owner === 'B'"
      @cancel="selectDicePrompt = null"
      @confirm="onSelectDiceConfirm"
    />

    <VirtualRollModal
      :open="!!virtualRollPrompt"
      :move="virtualRollPrompt?.move || null"
      :fighter="virtualRollPrompt ? unitDisplay(virtualRollPrompt.unit) : null"
      :dice-to-roll="virtualRollPrompt?.diceToRoll || []"
      :fixed-orient-key="virtualRollPrompt?.fixedOrientKey || ''"
      :block-char-die="virtualRollPrompt?.blockCharDie || false"
      :is-cpu="virtualRollPrompt?.isCpu || false"
      :actor-label="virtualRollPrompt ? `${virtualRollPrompt.unit.owner === 'B' && isCpu ? 'CPU ' : ''}${virtualRollPrompt.unit.actionNum}號` : ''"
      :rotated="!isCpu && virtualRollPrompt?.unit?.owner === 'B'"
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
      :fighter="switchRollPrompt ? unitDisplay(switchRollPrompt.unit) : null"
      :actor-label="switchRollPrompt ? `${switchRollPrompt.unit.actionNum}號` : ''"
      :rotated="!isCpu && switchRollPrompt?.unit?.owner === 'B'"
      @complete="onSwitchRollComplete"
      @cancel="switchRollPrompt = null"
    />

    <SelfEffectTargetModal
      :open="!!selfEffectPrompt"
      :move-name="selfEffectPrompt?.moveName || ''"
      :effect-summary="selfEffectPrompt?.effectSummary || ''"
      :self-fighter="selfEffectPrompt ? unitDisplay(selfEffectPrompt.selfUnit) : null"
      :self-label="selfEffectPrompt ? `${selfEffectPrompt.selfUnit.actionNum}號 ${pickText(unitDisplay(selfEffectPrompt.selfUnit).name)}` : ''"
      :mate-fighter="selfEffectPrompt ? unitDisplay(selfEffectPrompt.mateUnit) : null"
      :mate-label="selfEffectPrompt ? `${selfEffectPrompt.mateUnit.actionNum}號 ${pickText(unitDisplay(selfEffectPrompt.mateUnit).name)}` : ''"
      :rotated="!isCpu && selfEffectPrompt?.selfUnit?.owner === 'B'"
      @choose="onChooseSelfEffectTarget"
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
.mini-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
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
  padding-top: calc(env(safe-area-inset-top, 0px) + 56px);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 40px);
  max-width: min(920px, 100%);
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
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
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
.borrow-pill.compact {
  padding: 3px 8px;
  font-size: 11px;
}
.ff-pill {
  background: #ffe8e8;
  color: #8f1f1f;
}
.switch-btn {
  width: 100%;
  background: #e3f2fd;
  color: #0d47a1;
  border: 1px solid #90caf9;
}
.ko-replace-modal {
  text-align: center;
}
.ko-desc {
  margin: 0;
  font-size: 13px;
  color: var(--sub);
  line-height: 1.45;
}
.ko-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.num-group {
  background: rgba(255, 255, 255, 0.72);
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ng-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.is-bench-card {
  background: rgba(244, 243, 238, 0.92);
  border-style: dashed;
}
.bench-strip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(239, 238, 232, 0.92);
  border: 1px dashed var(--line-strong);
  font-size: 11px;
  font-weight: 800;
}
.bench-strip.ko {
  opacity: 0.45;
  text-decoration: line-through;
}
.bench-tag {
  background: var(--ink-strong);
  color: #fff;
  border-radius: 999px;
  padding: 1px 6px;
  font-size: 9.5px;
  font-weight: 900;
}
.bench-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bench-hp {
  font-size: 10.5px;
  color: var(--sub);
}
.bench-switch-modal {
  padding: 20px;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bench-switch-modal.is-rotated {
  transform: rotate(180deg);
}
.bench-switch-modal h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 900;
}
.bench-pick-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bench-pick-btn {
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  background: #ffffff;
  border: 2px solid var(--line-strong);
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  transition: border-color 0.14s ease, background 0.14s ease;
}
.bench-pick-btn:hover {
  border-color: #7ea813;
  background: #f4ffe0;
}
.bp-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13.5px;
}
.bp-sub {
  font-size: 11.5px;
  color: var(--sub);
  font-weight: 700;
}

@media (max-width: 540px) {
  .pair-grid,
  .dbl-pair {
    grid-template-columns: 1fr;
  }
}
</style>

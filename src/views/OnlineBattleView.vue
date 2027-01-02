<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { FIGHTERS, STANDARD_HP } from '../data/fighters'
import { resolveMoveOutcome } from '../utils/battleMath'
import {
  getDisplayFighter,
  getNextStageInfo,
  getNextStageName,
  isEvoFailureExtraTurn,
  isEvoMoveLocked,
  getMoveCooldownKey,
} from '../utils/evolution'
import { createOptimalDiceSet, cloneDiceList } from '../utils/virtualDice'
import {
  useOnlineRoom,
  normalizeRoomCode,
  buildAndroidIntentUrl,
} from '../composables/useOnlineRoom'
import { useI18n } from '../i18n'
import { useStore } from '../composables/useStore'
import { useSound } from '../composables/useSound'
import ViewHeader from '../components/ViewHeader.vue'
import FighterFigure from '../components/FighterFigure.vue'
import TypeBadge from '../components/TypeBadge.vue'
import FighterPickerModal from '../components/FighterPickerModal.vue'
import MovePickerModal from '../components/MovePickerModal.vue'
import MoveCardModal from '../components/MoveCardModal.vue'
import VirtualRollModal from '../components/VirtualRollModal.vue'

import { useLoadoutStore, clonePresetSnapshot } from '../composables/useLoadoutStore'

const props = defineProps({
  initialRoomCode: { type: String, default: '' },
})

const emit = defineEmits(['consumed-room'])

const SELECTABLE = FIGHTERS.filter((f) => f.series !== 'evolution')

const { pickText } = useI18n()
const { showToast } = useStore()
const { playClick, playEvolve } = useSound()
const { teams: savedTeams, presetsForFighter } = useLoadoutStore()
const myDraftPresets = ref({})

const {
  status,
  role,
  roomCode,
  shareText,
  errorMsg,
  transportKind,
  hostRoom,
  joinRoom,
  send,
  onMessage,
  leaveRoom,
  cleanupTransport,
} = useOnlineRoom()

onBeforeUnmount(() => {
  cleanupTransport()
})

const isAndroidWeb = computed(() => {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  const isCapacitor = Boolean(window.Capacitor?.isNativePlatform?.())
  return /Android/i.test(ua) && !isCapacitor
})

const joinModalOpen = ref(false)
const inputCode = ref('')

// Match / room state
const matchPhase = ref('setup') // 'setup' | 'battle' | 'finished'
const modeFormat = ref('1on1') // '1on1' | '3on3' | 'gauntlet' | 'doubles'
const draftMode = ref('free') // 'free' | 'roster'
const firstSide = ref('host') // 'host' | 'guest'

const myRoster6 = ref([]) // fighter ids
const oppRoster6 = ref([])
const myRosterConfirmed = ref(false)

const myTeam = ref([]) // serialized slot objects
const oppTeam = ref([])
const myReady = ref(false)
const oppReady = ref(false)

// Battle state (synced by both sides)
const activeTurnSide = ref('host') // 'host' | 'guest'
const roundNo = ref(1)
const myTurnsTaken = ref(0)
const oppTurnsTaken = ref(0)
const myActiveIdx = ref(0)
const oppActiveIdx = ref(0)
const logs = ref([])
const winnerSide = ref('') // '' | 'host' | 'guest'

// Local UI modals
const pickerSlotIdx = ref(null)
const movePickerSlotIdx = ref(null)
const zoomedMove = ref(null)
const virtualRollPrompt = ref(null)

const FORMAT_TEAM_SIZE = {
  '1on1': 1,
  '3on3': 3,
  gauntlet: 3,
  doubles: 2,
}
const FORMAT_LABELS = {
  '1on1': '1on1',
  '3on3': '3on3',
  gauntlet: '車輪戰',
  doubles: '雙打',
}

const teamSize = computed(() => FORMAT_TEAM_SIZE[modeFormat.value] || 1)
const mySide = computed(() => role.value || 'host')
const oppSide = computed(() => (mySide.value === 'host' ? 'guest' : 'host'))
const isMyTurn = computed(() => activeTurnSide.value === mySide.value)

const myLabel = computed(() => (mySide.value === 'host' ? '我方（房主）' : '我方（加入者）'))
const oppLabel = computed(() => (oppSide.value === 'host' ? '對手（房主）' : '對手（加入者）'))

const myAllowedIds = computed(() => (draftMode.value === 'roster' ? myRoster6.value : null))

function makeSlot(fighter) {
  const baseMoves = [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const selectedObjs = baseMoves.map((i) => fighter.moves[i]).filter(Boolean)
  return {
    fighterId: fighter.id,
    useEvoSet: false,
    evoStage: 0,
    hp: STANDARD_HP,
    maxHp: STANDARD_HP,
    ko: false,
    lastUsedMove: '',
    baseMoves,
    evo1Moves: fighter.evolutionLine?.[0]
      ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[0].moves.length)
      : [],
    evo2Moves: fighter.evolutionLine?.[1]
      ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[1].moves.length)
      : [],
    diceMode: 'optimal',
    energyDice: createOptimalDiceSet(fighter, selectedObjs, 3),
  }
}

function fighterOf(slot) {
  return slot ? FIGHTERS.find((f) => f.id === slot.fighterId) || null : null
}

function displayOf(slot) {
  const f = fighterOf(slot)
  return f ? getDisplayFighter(f, slot.evoStage || 0) : null
}

function movesOf(slot, stage = null) {
  const f = fighterOf(slot)
  if (!f) return []
  const st = stage !== null ? stage : slot.evoStage || 0
  if (st === 1 && f.evolutionLine?.[0]) {
    return (slot.evo1Moves || []).map((i) => f.evolutionLine[0].moves[i]).filter(Boolean)
  }
  if (st === 2 && f.evolutionLine?.[1]) {
    return (slot.evo2Moves || []).map((i) => f.evolutionLine[1].moves[i]).filter(Boolean)
  }
  return (slot.baseMoves || []).map((i) => f.moves[i]).filter(Boolean)
}

function resetSetupTeams() {
  myTeam.value = Array.from({ length: teamSize.value }, () => null)
  oppTeam.value = Array.from({ length: teamSize.value }, () => null)
  myReady.value = false
  oppReady.value = false
  myRoster6.value = []
  oppRoster6.value = []
  myRosterConfirmed.value = false
  matchPhase.value = 'setup'
  logs.value = []
  winnerSide.value = ''
  roundNo.value = 1
  myTurnsTaken.value = 0
  oppTurnsTaken.value = 0
  myActiveIdx.value = 0
  oppActiveIdx.value = 0
}

watch(modeFormat, () => {
  if (mySide.value === 'host' && status.value === 'paired' && matchPhase.value === 'setup') {
    resetSetupTeams()
    send({
      type: 'config',
      modeFormat: modeFormat.value,
      draftMode: draftMode.value,
      firstSide: firstSide.value,
      resetTeams: true,
    })
  }
})

watch(draftMode, () => {
  if (mySide.value === 'host' && status.value === 'paired' && matchPhase.value === 'setup') {
    resetSetupTeams()
    send({
      type: 'config',
      modeFormat: modeFormat.value,
      draftMode: draftMode.value,
      firstSide: firstSide.value,
      resetTeams: true,
    })
  }
})

watch(firstSide, () => {
  if (mySide.value === 'host' && status.value === 'paired' && matchPhase.value === 'setup') {
    send({
      type: 'config',
      modeFormat: modeFormat.value,
      draftMode: draftMode.value,
      firstSide: firstSide.value,
      resetTeams: false,
    })
  }
})

watch(status, (st) => {
  if (st === 'paired') {
    resetSetupTeams()
    showToast('配對成功！開始準備對戰')
    if (role.value === 'host') {
      send({
        type: 'config',
        modeFormat: modeFormat.value,
        draftMode: draftMode.value,
        firstSide: firstSide.value,
        resetTeams: true,
      })
    }
  }
})

function maybeStartBattle() {
  if (!myReady.value || !oppReady.value) return
  if (myTeam.value.some((s) => !s) || oppTeam.value.some((s) => !s)) return
  matchPhase.value = 'battle'
  activeTurnSide.value = firstSide.value
  roundNo.value = 1
  myActiveIdx.value = 0
  oppActiveIdx.value = 0
  myTurnsTaken.value = 0
  oppTurnsTaken.value = 0
  logs.value = [`開打！${FORMAT_LABELS[modeFormat.value]} · ${firstSide.value === mySide.value ? '我方' : '對手'} 先攻（首回合 2 顆能量骰）`]
}

onMessage((msg) => {
  if (!msg || !msg.type) return
  if (msg.type === 'config') {
    const needsReset = msg.resetTeams || modeFormat.value !== msg.modeFormat || draftMode.value !== msg.draftMode
    modeFormat.value = msg.modeFormat
    draftMode.value = msg.draftMode
    firstSide.value = msg.firstSide
    if (needsReset) resetSetupTeams()
  } else if (msg.type === 'roster6') {
    oppRoster6.value = Array.isArray(msg.ids) ? [...msg.ids] : []
    showToast('對手已完成 6 隻陣容選擇！')
  } else if (msg.type === 'ready') {
    oppTeam.value = (msg.team || []).map((s) => ({
      ...s,
      baseMoves: Array.isArray(s.baseMoves) ? [...s.baseMoves] : [],
      evo1Moves: Array.isArray(s.evo1Moves) ? [...s.evo1Moves] : [],
      evo2Moves: Array.isArray(s.evo2Moves) ? [...s.evo2Moves] : [],
      energyDice: cloneDiceList(s.energyDice || []),
    }))
    oppReady.value = true
    showToast('對手已準備完成！')
    maybeStartBattle()
  } else if (msg.type === 'unready') {
    oppReady.value = false
  } else if (msg.type === 'turn-result') {
    // Apply opponent's resolved turn
    const {
      actorSlotIdx,
      targetSlotIdx,
      actorPatch,
      targetPatch,
      logText,
      nextTurnSide,
      nextRound,
      extraTurn,
      winner,
    } = msg
    if (oppTeam.value[actorSlotIdx] && actorPatch) {
      Object.assign(oppTeam.value[actorSlotIdx], actorPatch)
    }
    if (myTeam.value[targetSlotIdx] && targetPatch) {
      Object.assign(myTeam.value[targetSlotIdx], targetPatch)
      if (myTeam.value[targetSlotIdx].hp <= 0) {
        myTeam.value[targetSlotIdx].ko = true
        const nextIdx = myTeam.value.findIndex((s) => s && !s.ko)
        if (nextIdx !== -1) myActiveIdx.value = nextIdx
      }
    }
    if (logText) logs.value.unshift(logText)
    oppTurnsTaken.value += 1
    if (winner) {
      winnerSide.value = winner
      matchPhase.value = 'finished'
    } else if (!extraTurn) {
      activeTurnSide.value = nextTurnSide || mySide.value
      if (nextRound) roundNo.value = nextRound
    }
  } else if (msg.type === 'rematch') {
    resetSetupTeams()
    showToast('對手發起了再戰！')
  } else if (msg.type === 'leave') {
    status.value = 'disconnected'
    errorMsg.value = '對手已離開房間'
  }
})

// Auto-join from URL / deep link
watch(
  () => props.initialRoomCode,
  (code) => {
    const clean = normalizeRoomCode(code)
    if (clean.length === 4) {
      inputCode.value = clean
      joinRoom(clean)
      emit('consumed-room')
    }
  },
  { immediate: true }
)

function startHost() {
  playClick()
  hostRoom()
}

function openJoinModal() {
  playClick()
  inputCode.value = ''
  joinModalOpen.value = true
}

function submitJoin() {
  const c = normalizeRoomCode(inputCode.value)
  if (c.length !== 4) {
    showToast('請輸入 4 碼英文或數字房號')
    return
  }
  playClick()
  joinModalOpen.value = false
  joinRoom(c)
}

async function copyShareText() {
  try {
    await navigator.clipboard.writeText(shareText.value)
    showToast('已複製邀請文字與連結！')
  } catch {
    showToast('複製失敗，請手動選取複製')
  }
  playClick()
}

// Setup roster6
function toggleMyRoster6(id) {
  if (myRosterConfirmed.value) return
  if (myRoster6.value.includes(id)) {
    myRoster6.value = myRoster6.value.filter((x) => x !== id)
  } else if (myRoster6.value.length < 6) {
    myRoster6.value = [...myRoster6.value, id]
  }
  playClick()
}

function loadSavedTeamOnline(teamId) {
  if (!teamId) return
  const tm = savedTeams.value.find((t) => t.id === teamId)
  if (!tm) return
  const ids = []
  const map = {}
  for (const m of tm.members) {
    if (!ids.includes(m.fighterId)) {
      ids.push(m.fighterId)
      if (m.presetSnapshot) map[m.fighterId] = clonePresetSnapshot(m.presetSnapshot)
    }
  }
  myRoster6.value = ids.slice(0, 6)
  myDraftPresets.value = map
  playClick()
}

function randomRoster6() {
  myRoster6.value = [...SELECTABLE]
    .sort(() => Math.random() - 0.5)
    .slice(0, 6)
    .map((f) => f.id)
  myDraftPresets.value = {}
  playClick()
}

function confirmRoster6() {
  if (myRoster6.value.length !== 6) return
  myRosterConfirmed.value = true
  send({ type: 'roster6', ids: [...myRoster6.value] })
  showToast('已送出 6 隻陣容！等待對方後進行暗選')
  playClick()
}

// Setup team slots
function openSlotPicker(idx) {
  if (myReady.value) return
  pickerSlotIdx.value = idx
}

function applyOnlinePresetToSlot(slot, snap) {
  if (!slot || !snap) return
  const c = clonePresetSnapshot(snap)
  const f = fighterOf(slot)
  if (!f) return
  slot.useEvoSet = Boolean(f.canEvolve && c.useEvoSet)
  if (c.baseMoves?.length) slot.baseMoves = [...c.baseMoves]
  if (c.evo1Moves?.length) slot.evo1Moves = [...c.evo1Moves]
  if (c.evo2Moves?.length) slot.evo2Moves = [...c.evo2Moves]
  slot.diceMode = c.diceMode || 'optimal'
  slot.energyDice =
    c.energyDice?.length >= 3
      ? cloneDiceList(c.energyDice)
      : createOptimalDiceSet(f, movesOf(slot, 0), 3)
}

function onSelectFighter(f) {
  if (pickerSlotIdx.value === null) return
  const idx = pickerSlotIdx.value
  const slot = makeSlot(f)
  const snap = myDraftPresets.value?.[f.id]
  if (snap) applyOnlinePresetToSlot(slot, snap)
  const copy = [...myTeam.value]
  copy[idx] = slot
  myTeam.value = copy
  pickerSlotIdx.value = null
  movePickerSlotIdx.value = idx
  playClick()
}

function randomFillMyTeam() {
  if (myReady.value) return
  const src = myAllowedIds.value?.length
    ? SELECTABLE.filter((f) => myAllowedIds.value.includes(f.id))
    : SELECTABLE
  const picked = [...src].sort(() => Math.random() - 0.5).slice(0, teamSize.value)
  myTeam.value = picked.map((f) => makeSlot(f))
  playClick()
}

const editingSlot = computed(() =>
  movePickerSlotIdx.value !== null ? myTeam.value[movePickerSlotIdx.value] || null : null
)

function setEditingEvo(val) {
  const s = editingSlot.value
  if (!s) return
  s.useEvoSet = val
  if (!val) {
    const f = fighterOf(s)
    const prevLen = s.baseMoves.length
    const filtered = s.baseMoves.filter((i) => !f.moves[i]?.isEvolutionCard)
    while (filtered.length < prevLen) {
      const nextIdx = f.moves.findIndex((mv, i) => !mv.isEvolutionCard && !filtered.includes(i))
      if (nextIdx === -1) break
      filtered.push(nextIdx)
    }
    s.baseMoves = filtered.length ? filtered.sort((a, b) => a - b) : [0]
  }
  playClick()
}

function toggleEditingMove(stageKey, mIdx) {
  const s = editingSlot.value
  if (!s) return
  const f = fighterOf(s)
  if (stageKey === 'baseMoves' && isEvoMoveLocked(f?.moves?.[mIdx], s.useEvoSet)) {
    showToast('請先開啟「使用進化套組」才能勾選「進化！」')
    return
  }
  const arr = s[stageKey]
  if (arr.includes(mIdx)) {
    if (arr.length <= 1) return
    s[stageKey] = arr.filter((i) => i !== mIdx)
  } else {
    if (arr.length >= 4) return
    s[stageKey] = [...arr, mIdx].sort((a, b) => a - b)
  }
  if (stageKey === 'baseMoves' && s.diceMode !== 'custom') {
    s.energyDice = createOptimalDiceSet(f, movesOf(s, 0), 3)
  }
}

function toggleReady() {
  if (myTeam.value.some((s) => !s)) {
    showToast(`請先選滿 ${teamSize.value} 隻寶可夢`)
    return
  }
  myReady.value = !myReady.value
  if (myReady.value) {
    const ok = send({
      type: 'ready',
      team: myTeam.value.map((s) => ({
        ...s,
        baseMoves: Array.isArray(s.baseMoves) ? [...s.baseMoves] : [],
        evo1Moves: Array.isArray(s.evo1Moves) ? [...s.evo1Moves] : [],
        evo2Moves: Array.isArray(s.evo2Moves) ? [...s.evo2Moves] : [],
        energyDice: cloneDiceList(s.energyDice || []),
      })),
    })
    if (!ok) {
      myReady.value = false
      showToast('傳送準備狀態失敗，請確認連線後再試')
      return
    }
    maybeStartBattle()
  } else {
    send({ type: 'unready' })
  }
  playClick()
}

// Active battle slots
const myActive = computed(() => myTeam.value[myActiveIdx.value] || myTeam.value.find((s) => s && !s.ko) || null)
const oppActive = computed(() => oppTeam.value[oppActiveIdx.value] || oppTeam.value.find((s) => s && !s.ko) || null)

function myEnergyCount() {
  const base = 3 + (myActive.value?.evoStage || 0)
  return Math.max(1, base - (firstSide.value === mySide.value && myTurnsTaken.value === 0 ? 1 : 0))
}

function onTapMove(mv) {
  if (matchPhase.value !== 'battle' || !isMyTurn.value) return
  if (myActive.value?.lastUsedMove && getMoveCooldownKey(mv) === myActive.value.lastUsedMove) {
    showToast('上一回合已使用過，本回合冷卻中')
    return
  }
  zoomedMove.value = mv
  playClick()
}

function onConfirmVirtualMove() {
  const mv = zoomedMove.value
  zoomedMove.value = null
  if (!mv || !myActive.value) return
  if (mv.isEvolutionCard) {
    virtualRollPrompt.value = { move: mv, diceToRoll: [] }
    return
  }
  const need = myEnergyCount()
  const pool = cloneDiceList(myActive.value.energyDice || [])
  const diceToRoll = pool.slice(0, Math.min(need, pool.length))
  virtualRollPrompt.value = { move: mv, diceToRoll }
}

function onRollComplete(result) {
  const prompt = virtualRollPrompt.value
  virtualRollPrompt.value = null
  if (!prompt || !myActive.value || !oppActive.value) return
  const mv = prompt.move
  const actor = myActive.value
  const target = oppActive.value
  const actorIdx = myActiveIdx.value
  const targetIdx = oppActiveIdx.value

  actor.lastUsedMove = getMoveCooldownKey(mv) || ''
  let logText = ''
  let extraTurn = false

  if (mv.isEvolutionCard) {
    if (result.evoSuccess) {
      const next = getNextStageInfo(fighterOf(actor), actor.evoStage || 0)
      if (next) {
        actor.evoStage = (actor.evoStage || 0) + 1
        actor.maxHp = next.maxHp
        actor.hp = Math.min(next.maxHp, actor.hp + 30)
        actor.lastUsedMove = ''
        const f = fighterOf(actor)
        actor.energyDice = [...actor.energyDice, ...createOptimalDiceSet(f, movesOf(actor), 1)]
        playEvolve()
        extraTurn = result.orient?.key === 'stand'
        logText = `R${roundNo.value}｜${mySide.value === 'host' ? '房主' : '加入者'} 進化成「${next.name}」（HP+30、能量骰+1）${extraTurn ? '，擲出站立再行動一回合！' : ''}`
      }
    } else {
      extraTurn = isEvoFailureExtraTurn(mv, result.orient?.key)
      logText = `R${roundNo.value}｜${mySide.value === 'host' ? '房主' : '加入者'}「進化！」失敗（${result.orient?.label || ''}）${extraTurn ? '，再行動一回合！' : ''}`
    }
  } else if (!result.energySuccess) {
    logText = `R${roundNo.value}｜${mySide.value === 'host' ? '房主' : '加入者'}「${mv.name}」能量不足失敗`
  } else {
    const atkDisplay = displayOf(actor)
    const defDisplay = displayOf(target)
    const out = resolveMoveOutcome(
      mv,
      result.orient?.key || 'stand',
      atkDisplay?.type,
      defDisplay?.weakness
    )
    const multiExtra =
      typeof result.extraMultiBonusDamage === 'number'
        ? result.extraMultiBonusDamage
        : result.multiBonusDamage || 0
    const dmg = Math.max(0, (out.damage || 0) + multiExtra + (result.energyBonusDamage || 0))
    const heal = out.heal || 0
    const selfDmg = out.selfDamage || 0
    if (dmg > 0) target.hp = Math.max(0, target.hp - dmg)
    if (heal > 0) actor.hp = Math.min(actor.maxHp, actor.hp + heal)
    if (selfDmg > 0) actor.hp = Math.max(0, actor.hp - selfDmg)
    logText = `R${roundNo.value}｜${mySide.value === 'host' ? '房主' : '加入者'}「${mv.name}」（${result.orient?.label || ''}${result.rollHistory?.length > 1 ? `｜連擲${result.rollHistory.length}次成功${result.multiHits}次` : ''}）→ ${dmg > 0 ? `造成 ${dmg} 傷${out.bonusLabel ? `(${out.bonusLabel})` : ''}` : '無傷害'}${heal > 0 ? `、回復 ${heal} HP` : ''}${selfDmg > 0 ? `、自傷 ${selfDmg}` : ''}`
  }

  let winner = ''
  if (target.hp <= 0) {
    target.ko = true
    const nextOpp = oppTeam.value.findIndex((s) => s && !s.ko)
    if (nextOpp !== -1) {
      oppActiveIdx.value = nextOpp
      logText += '（擊倒！換下一隻）'
    } else {
      winner = mySide.value
      logText += '（全數擊倒，獲勝！）'
    }
  }

  logs.value.unshift(logText)
  myTurnsTaken.value += 1
  const nextTurnSide = extraTurn ? mySide.value : oppSide.value
  const nextRound = extraTurn ? roundNo.value : roundNo.value + (mySide.value !== firstSide.value ? 1 : 0)

  const sent = send({
    type: 'turn-result',
    actorSlotIdx: actorIdx,
    targetSlotIdx: targetIdx,
    actorPatch: {
      hp: actor.hp,
      maxHp: actor.maxHp,
      evoStage: actor.evoStage,
      lastUsedMove: actor.lastUsedMove,
    },
    targetPatch: {
      hp: target.hp,
      ko: target.ko,
    },
    logText,
    nextTurnSide,
    nextRound,
    extraTurn,
    winner,
  })
  if (!sent) {
    showToast('回合結果同步失敗，請確認連線狀態')
  }

  if (winner) {
    winnerSide.value = winner
    matchPhase.value = 'finished'
  } else if (!extraTurn) {
    activeTurnSide.value = nextTurnSide
    roundNo.value = nextRound
  }
}

function sendRematch() {
  resetSetupTeams()
  send({ type: 'rematch' })
  playClick()
}
</script>

<template>
  <main class="view-shell online-shell">
    <ViewHeader
      title="虛擬骰 · 線上對戰"
      subtitle="開房間取得隨機 4 碼與邀請連結，或輸入朋友房號即時配對對戰！"
      back-to="virtual-friend-hub"
    />

    <!-- 未配對：大廳 / 等待 / 錯誤 -->
    <template v-if="status !== 'paired'">
      <section v-if="status === 'idle' || status === 'error' || status === 'disconnected'" class="online-lobby">
        <div v-if="errorMsg" class="panel err-banner">
          <strong>{{ errorMsg }}</strong>
        </div>

        <div class="lobby-grid">
          <button id="btn-online-host" type="button" class="panel lobby-card is-host" @click="startHost">
            <span class="pill pill-lime">建立房間</span>
            <div class="lc-emoji" aria-hidden="true">🏠</div>
            <h2>開房間</h2>
            <p>自動生成隨機 4 碼英文與數字房號，並提供一鍵複製邀請連結，等待朋友配對加入。</p>
          </button>

          <button id="btn-online-join" type="button" class="panel lobby-card is-join" @click="openJoinModal">
            <span class="pill pill-dark">加入房間</span>
            <div class="lc-emoji" aria-hidden="true">🔑</div>
            <h2>輸入房號</h2>
            <p>開啟對話窗輸入朋友生成的 4 碼房號，配對成功後立即開始線上對戰！</p>
          </button>
        </div>
      </section>

      <!-- 開房等待配對畫面 -->
      <section v-else-if="status === 'hosting'" class="panel waiting-card">
        <span class="pill pill-lime">等待配對中...</span>
        <div class="room-code-display mono" id="online-room-code">{{ roomCode }}</div>
        <p class="wait-sub">將下方邀請訊息傳給朋友；對方點連結若有 App 會自動跳轉，無 App 則會開啟網頁直接配對！</p>

        <div class="share-box">
          <div class="share-text">{{ shareText }}</div>
          <button id="btn-copy-room-link" type="button" class="btn btn-lime" @click="copyShareText">
            📋 一鍵複製邀請文字
          </button>
        </div>

        <div class="wait-pulse">
          <span class="dot" /> 正在等待對方輸入房號或點擊連結加入...
        </div>

        <button type="button" class="btn btn-secondary" @click="leaveRoom">取消開房</button>
      </section>

      <!-- 加入連線中畫面 -->
      <section v-else-if="status === 'joining'" class="panel waiting-card">
        <span class="pill pill-dark">連線配對中...</span>
        <div class="room-code-display mono">{{ roomCode }}</div>
        <p class="wait-sub">正在與房號 <strong>{{ roomCode }}</strong> 的房主建立即時配對連線...</p>

        <a
          v-if="isAndroidWeb"
          :href="buildAndroidIntentUrl(roomCode)"
          class="btn btn-lime app-jump-btn"
        >
          📱 已安裝 App？點此跳轉開啟 Plakoro對戰 App
        </a>

        <button type="button" class="btn btn-secondary" @click="leaveRoom">取消連線</button>
      </section>
    </template>

    <!-- 已配對：設定階段 -->
    <template v-else-if="matchPhase === 'setup'">
      <section class="panel online-bar">
        <span class="pill pill-lime">✓ 已配對 · 房號 {{ roomCode }}</span>
        <span class="pill pill-soft">{{ transportKind === 'local' ? '同機分頁連線' : '即時線上連線' }}</span>
        <button type="button" class="mini-btn" @click="leaveRoom">離開房間</button>
      </section>

      <section class="panel online-cfg">
        <div class="cfg-row">
          <span class="cfg-lbl">模式：</span>
          <div class="segmented">
            <button
              v-for="fmt in ['1on1', '3on3', 'gauntlet', 'doubles']"
              :key="fmt"
              type="button"
              :class="{ active: modeFormat === fmt }"
              :disabled="mySide !== 'host'"
              @click="modeFormat = fmt"
            >
              {{ FORMAT_LABELS[fmt] }}
            </button>
          </div>
        </div>
        <div class="cfg-row">
          <span class="cfg-lbl">選角方式：</span>
          <div class="segmented">
            <button type="button" :class="{ active: draftMode === 'free' }" :disabled="mySide !== 'host'" @click="draftMode = 'free'">自由選擇</button>
            <button type="button" :class="{ active: draftMode === 'roster' }" :disabled="mySide !== 'host'" @click="draftMode = 'roster'">陣容選擇(6隻)</button>
          </div>
          <span class="cfg-lbl">先攻：</span>
          <div class="segmented">
            <button type="button" :class="{ active: firstSide === 'host' }" :disabled="mySide !== 'host'" @click="firstSide = 'host'">房主先攻</button>
            <button type="button" :class="{ active: firstSide === 'guest' }" :disabled="mySide !== 'host'" @click="firstSide = 'guest'">加入者先攻</button>
          </div>
        </div>
      </section>

      <!-- 若為陣容選擇，先選 6 隻 -->
      <section v-if="draftMode === 'roster' && !myRosterConfirmed" class="panel online-setup-card">
        <div class="os-head">
          <h2>先選擇你的 6 隻陣容（{{ myRoster6.length }} / 6）</h2>
          <button type="button" class="mini-btn" @click="randomRoster6">隨機選 6 隻</button>
        </div>
        <select
          class="preset-apply-sel"
          style="width:100%;max-width:100%;margin-bottom:10px;padding:7px 10px;"
          :value="''"
          @change="loadSavedTeamOnline($event.target.value); $event.target.value = ''"
        >
          <option value="">{{ savedTeams.length ? '加入隊伍：選擇已儲存隊伍...' : '加入隊伍（尚未在「配置」建立隊伍）' }}</option>
          <option v-for="tm in savedTeams" :key="tm.id" :value="tm.id">{{ tm.name }}</option>
        </select>
        <div class="roster-grid">
          <button
            v-for="f in SELECTABLE"
            :key="f.id"
            type="button"
            class="r-chip"
            :class="{ selected: myRoster6.includes(f.id) }"
            @click="toggleMyRoster6(f.id)"
          >
            <FighterFigure :fighter="f" :size="40" />
            <span>{{ pickText(f.name) }}</span>
          </button>
        </div>
        <button type="button" class="btn btn-lime" :disabled="myRoster6.length !== 6" @click="confirmRoster6">
          ✓ 確認並公開我的 6 隻陣容
        </button>
      </section>

      <!-- 暗選角色與招式／能量骰 -->
      <section v-else class="panel online-setup-card">
        <div v-if="draftMode === 'roster' && oppRoster6.length" class="opp-preview">
          <span class="pill pill-dark">對方 6 隻陣容</span>
          <div class="opp-row">
            <span v-for="id in oppRoster6" :key="id" class="pill pill-soft">
              {{ pickText((FIGHTERS.find((x) => x.id === id) || {}).name || { 'zh-TW': id }) }}
            </span>
          </div>
        </div>

        <div class="os-head">
          <h2>{{ myLabel }} · 選擇 {{ teamSize }} 隻出戰</h2>
          <button type="button" class="mini-btn" :disabled="myReady" @click="randomFillMyTeam">隨機選滿</button>
        </div>

        <div class="team-slots">
          <article v-for="(slot, idx) in myTeam" :key="idx" class="o-slot">
            <button v-if="!slot" type="button" class="empty-pick" :disabled="myReady" @click="openSlotPicker(idx)">
              + 選擇寶可夢 {{ idx + 1 }}
            </button>
            <template v-else>
              <FighterFigure :fighter="fighterOf(slot)" :size="58" />
              <strong>{{ pickText(fighterOf(slot).name) }}</strong>
              <span class="pill pill-soft">🎲 {{ slot.diceMode === 'custom' ? '自定義' : '最佳' }}</span>
              <select
                v-if="presetsForFighter(slot.fighterId).length > 0 && !myReady"
                class="preset-apply-sel"
                :value="''"
                @change="(e) => { const p = presetsForFighter(slot.fighterId).find((x) => x.id === e.target.value); if (p) { applyOnlinePresetToSlot(slot, p); showToast(`已暫時套用配置「${p.name}」`) } e.target.value = '' }"
              >
                <option value="">套用儲存配置...</option>
                <option v-for="p in presetsForFighter(slot.fighterId)" :key="p.id" :value="p.id">{{ p.name }}</option>
              </select>
              <div class="slot-btns">
                <button type="button" class="mini-btn" :disabled="myReady" @click="movePickerSlotIdx = idx">招式與能量骰</button>
                <button type="button" class="mini-btn" :disabled="myReady" @click="openSlotPicker(idx)">更換</button>
              </div>
            </template>
          </article>
        </div>

        <div class="ready-row">
          <span class="pill" :class="oppReady ? 'pill-lime' : 'pill-soft'">
            {{ oppReady ? '✓ 對手已準備完成' : '⏳ 等待對手準備...' }}
          </span>
          <button type="button" class="btn btn-lime" @click="toggleReady">
            {{ myReady ? '取消準備' : '✓ 準備完成，等待開戰！' }}
          </button>
        </div>
      </section>
    </template>

    <!-- 已配對：線上對戰畫面 -->
    <template v-else>
      <section class="panel online-bar">
        <span class="pill pill-dark mono">R{{ roundNo }}</span>
        <span class="pill" :class="isMyTurn ? 'pill-lime' : 'pill-soft'">
          {{ matchPhase === 'finished' ? '對戰結束' : isMyTurn ? '輪到你行動！' : '等待對手行動...' }}
        </span>
        <button type="button" class="mini-btn" @click="leaveRoom">離開</button>
      </section>

      <div class="online-arena">
        <!-- 對手場上 -->
        <section v-if="oppActive" class="panel arena-side is-opp">
          <div class="as-head">
            <strong>{{ oppLabel }} · {{ pickText(displayOf(oppActive)?.name || { 'zh-TW': '' }) }}</strong>
            <span class="mono hp-txt">HP {{ oppActive.hp }} / {{ oppActive.maxHp }}</span>
          </div>
          <div class="hp-bar"><div class="hp-fill opp" :style="{ width: `${Math.max(0, (oppActive.hp / oppActive.maxHp) * 100)}%` }" /></div>
          <div class="as-mid">
            <FighterFigure :fighter="displayOf(oppActive)" :size="72" />
            <TypeBadge :type-id="displayOf(oppActive)?.type || 'normal'" compact />
          </div>
        </section>

        <!-- 我方場上 -->
        <section v-if="myActive" class="panel arena-side is-me" :class="{ 'is-active': isMyTurn && matchPhase === 'battle' }">
          <div class="as-head">
            <strong>{{ myLabel }} · {{ pickText(displayOf(myActive)?.name || { 'zh-TW': '' }) }}</strong>
            <span class="pill pill-soft mono">可用 {{ myEnergyCount() }} 顆能量骰</span>
            <span class="mono hp-txt">HP {{ myActive.hp }} / {{ myActive.maxHp }}</span>
          </div>
          <div class="hp-bar"><div class="hp-fill" :style="{ width: `${Math.max(0, (myActive.hp / myActive.maxHp) * 100)}%` }" /></div>
          <div class="as-mid">
            <FighterFigure :fighter="displayOf(myActive)" :size="72" />
            <div class="move-btns">
              <button
                v-for="mv in movesOf(myActive)"
                :key="mv.code || mv.name"
                type="button"
                class="mv-btn"
                :disabled="!isMyTurn || matchPhase !== 'battle' || Boolean(myActive.lastUsedMove && getMoveCooldownKey(mv) === myActive.lastUsedMove)"
                @click="onTapMove(mv)"
              >
                <span>{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</span>
                <em v-if="myActive.lastUsedMove && getMoveCooldownKey(mv) === myActive.lastUsedMove" class="mono">冷卻中</em>
                <em v-else class="mono">{{ mv.isEvolutionCard ? '4/6進化' : mv.damage }}</em>
              </button>
            </div>
          </div>
        </section>

        <section v-if="matchPhase === 'finished'" class="panel win-banner">
          <h2>{{ winnerSide === mySide ? '🎉 恭喜你獲得勝利！' : '😢 本場由對手獲勝' }}</h2>
          <div class="win-actions">
            <button type="button" class="btn btn-lime" @click="sendRematch">再戰一局</button>
            <button type="button" class="btn btn-secondary" @click="leaveRoom">離開房間</button>
          </div>
        </section>

        <section class="panel log-panel">
          <h3>戰況紀錄</h3>
          <div v-if="!logs.length" class="empty-log">尚無行動紀錄</div>
          <ul v-else class="log-list">
            <li v-for="(line, i) in logs.slice(0, 12)" :key="i">{{ line }}</li>
          </ul>
        </section>
      </div>
    </template>

    <!-- 輸入房號對話窗 -->
    <transition name="fade-slide">
      <div v-if="joinModalOpen" class="modal-backdrop" @click.self="joinModalOpen = false">
        <div class="modal-card join-modal">
          <h3>輸入 4 碼房號</h3>
          <p>請輸入朋友在開房間後生成的 4 碼英文或數字</p>
          <input
            id="input-room-code"
            v-model="inputCode"
            type="text"
            maxlength="4"
            placeholder="例如 A7K9"
            class="code-input mono"
            @input="inputCode = normalizeRoomCode(inputCode)"
            @keyup.enter="submitJoin"
          />
          <div class="jm-actions">
            <button type="button" class="btn btn-secondary" @click="joinModalOpen = false">取消</button>
            <button id="btn-submit-room-code" type="button" class="btn btn-lime" @click="submitJoin">配對並開始對戰</button>
          </div>
        </div>
      </div>
    </transition>

    <FighterPickerModal
      :open="pickerSlotIdx !== null"
      :allowed-ids="myAllowedIds"
      title="選擇出戰寶可夢"
      @close="pickerSlotIdx = null"
      @select="onSelectFighter"
    />

    <MovePickerModal
      :open="!!editingSlot"
      :fighter="fighterOf(editingSlot)"
      :use-evo-set="editingSlot?.useEvoSet || false"
      :base-moves="editingSlot?.baseMoves || []"
      :evo1-moves="editingSlot?.evo1Moves || []"
      :evo2-moves="editingSlot?.evo2Moves || []"
      :show-energy-dice="true"
      :energy-dice="editingSlot?.energyDice || []"
      :dice-mode="editingSlot?.diceMode || 'optimal'"
      title="招式卡與能量骰配置"
      @update:use-evo-set="setEditingEvo"
      @update:dice-mode="(m) => { if (editingSlot) editingSlot.diceMode = m }"
      @update:energy-dice="(d) => { if (editingSlot) editingSlot.energyDice = cloneDiceList(d) }"
      @toggle-base="(i) => toggleEditingMove('baseMoves', i)"
      @toggle-evo1="(i) => toggleEditingMove('evo1Moves', i)"
      @toggle-evo2="(i) => toggleEditingMove('evo2Moves', i)"
      @close="movePickerSlotIdx = null"
      @confirm="movePickerSlotIdx = null"
    />

    <MoveCardModal
      :open="!!zoomedMove"
      :move="zoomedMove"
      :fighter="displayOf(myActive)"
      :virtual-mode="true"
      :next-stage-name="myActive ? getNextStageName(fighterOf(myActive), myActive.evoStage || 0, pickText) : ''"
      @confirm-use="onConfirmVirtualMove"
      @cancel="zoomedMove = null"
    />

    <VirtualRollModal
      :open="!!virtualRollPrompt"
      :move="virtualRollPrompt?.move || null"
      :fighter="displayOf(myActive)"
      :dice-to-roll="virtualRollPrompt?.diceToRoll || []"
      :actor-label="myLabel"
      @complete="onRollComplete"
      @cancel="virtualRollPrompt = null"
    />
  </main>
</template>

<style scoped>
.online-shell {
  padding-bottom: 64px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.err-banner {
  padding: 12px 16px;
  background: #ffecea;
  border: 1.5px solid #d1483a;
  color: #8f1d14;
  margin-bottom: 12px;
  text-align: center;
}
.lobby-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.lobby-card {
  padding: 24px 20px;
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  border: 2.5px solid rgba(31, 31, 29, 0.16);
}
.lobby-card.is-host {
  background: linear-gradient(155deg, #ffffff 0%, #eafcc6 100%);
}
.lobby-card.is-join {
  background: linear-gradient(155deg, #ffffff 0%, #d8f0ff 100%);
}
.lc-emoji {
  font-size: 38px;
}
.lobby-card h2 {
  margin: 0;
  font-size: 26px;
  font-weight: 900;
}
.lobby-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: #31363c;
  font-weight: 600;
}
.waiting-card {
  padding: 28px 20px;
  background: rgba(255, 255, 255, 0.96);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
}
.room-code-display {
  font-size: clamp(2.6rem, 9vw, 4.2rem);
  font-weight: 900;
  letter-spacing: 0.22em;
  color: var(--ink-strong);
  background: #f5f7ec;
  border: 3px solid var(--ink-strong);
  border-radius: 18px;
  padding: 12px 26px;
}
.wait-sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--sub);
  max-width: 520px;
  font-weight: 600;
}
.share-box {
  width: min(560px, 100%);
  background: #f2f8ff;
  border: 1.5px solid #96bddf;
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.share-text {
  font-size: 13px;
  font-weight: 800;
  word-break: break-all;
  color: #153c5e;
}
.wait-pulse {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 800;
  color: #3c6211;
}
.wait-pulse .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #6ab023;
  animation: pulse 1.2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.75); }
}
.online-bar,
.online-cfg,
.online-setup-card,
.arena-side,
.win-banner,
.log-panel {
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.94);
}
.online-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.online-bar .mini-btn {
  margin-left: auto;
}
.online-cfg {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.cfg-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.cfg-lbl {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--sub);
}
.os-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
.os-head h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 900;
}
.roster-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.r-chip {
  border: 1.5px solid var(--line);
  border-radius: 10px;
  padding: 6px;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 11.5px;
  font-weight: 800;
}
.r-chip.selected {
  border-color: #162400;
  background: #e9ffbe;
}
.opp-preview {
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.opp-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.team-slots {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}
.o-slot {
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background: var(--bg);
}
.slot-btns {
  display: flex;
  gap: 6px;
}
.ready-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.online-arena {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.arena-side.is-active {
  border: 2.5px solid #6ab023;
  box-shadow: 0 0 0 3px rgba(200, 255, 61, 0.45);
}
.as-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}
.hp-txt {
  font-weight: 900;
}
.hp-bar {
  width: 100%;
  height: 12px;
  background: #e8e6de;
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 10px;
}
.hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #6ab023, #b5f03c);
  transition: width 0.25s ease;
}
.hp-fill.opp {
  background: linear-gradient(90deg, #ff7e5f, #feb47b);
}
.as-mid {
  display: flex;
  align-items: center;
  gap: 12px;
}
.move-btns {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.mv-btn {
  padding: 10px 12px;
  border-radius: 12px;
  background: #f5f4ec;
  border: 1.5px solid var(--line-strong);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 900;
}
.mv-btn:disabled {
  opacity: 0.45;
}
.win-banner {
  text-align: center;
}
.win-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.log-list {
  margin: 0;
  padding-left: 18px;
  font-size: 12.5px;
  line-height: 1.65;
}
.join-modal {
  width: min(400px, 100%);
  padding: 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}
.join-modal h3,
.join-modal p {
  margin: 0;
}
.code-input {
  width: 100%;
  text-align: center;
  font-size: 32px;
  font-weight: 900;
  letter-spacing: 0.25em;
  padding: 10px;
  border-radius: 14px;
  border: 2.5px solid var(--ink-strong);
}
.jm-actions {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 10px;
}
.app-jump-btn {
  text-decoration: none;
}
@media (max-width: 560px) {
  .lobby-grid,
  .move-btns {
    grid-template-columns: 1fr;
  }
}
</style>

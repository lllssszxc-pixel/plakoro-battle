import { reactive, computed, watch } from 'vue'
import { FIGHTERS } from '../data/fighters'
import { COLLECTION_DICE } from '../data/collectionData'
import { cloneDiceList } from '../utils/virtualDice'

const STORAGE_KEY = 'plakoro_loadouts_v1'
export const MAX_PRESETS_PER_FIGHTER = 5
export const MAX_TEAMS = 5

function makeId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { presets: [], teams: [] }
    const parsed = JSON.parse(raw)
    return {
      presets: Array.isArray(parsed?.presets) ? parsed.presets : [],
      teams: Array.isArray(parsed?.teams) ? parsed.teams : [],
    }
  } catch {
    return { presets: [], teams: [] }
  }
}

const initial = loadInitial()
const state = reactive({
  presets: initial.presets,
  teams: initial.teams,
})

function persist() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        presets: state.presets,
        teams: state.teams,
      })
    )
  } catch {
    // ignore storage errors
  }
}

watch(() => [state.presets, state.teams], persist, { deep: true })

export function getNormalDieImg(fighterId) {
  const normal = COLLECTION_DICE.find((d) => d.slug === fighterId && d.rarity === 'normal')
  if (normal?.img) return normal.img
  const any = COLLECTION_DICE.find((d) => d.slug === fighterId)
  return any?.img || ''
}

export function clonePresetSnapshot(preset) {
  if (!preset) return null
  return {
    id: preset.id || '',
    fighterId: preset.fighterId,
    name: preset.name || '未命名配置',
    useEvoSet: Boolean(preset.useEvoSet),
    baseMoves: [...(preset.baseMoves || [0])],
    evo1Moves: [...(preset.evo1Moves || [])],
    evo2Moves: [...(preset.evo2Moves || [])],
    diceMode: preset.diceMode === 'custom' ? 'custom' : 'optimal',
    energyDice: cloneDiceList(preset.energyDice || []),
  }
}

export function useLoadoutStore() {
  const presets = computed(() => state.presets)
  const teams = computed(() => state.teams)

  function presetsForFighter(fighterId) {
    return state.presets.filter((p) => p.fighterId === fighterId)
  }

  function getPresetById(id) {
    return state.presets.find((p) => p.id === id) || null
  }

  const groupedPresetFighters = computed(() => {
    const order = []
    const map = new Map()
    for (const p of state.presets) {
      if (!map.has(p.fighterId)) {
        const fighter = FIGHTERS.find((f) => f.id === p.fighterId)
        if (!fighter) continue
        const entry = {
          fighterId: p.fighterId,
          fighter,
          normalDieImg: getNormalDieImg(p.fighterId),
          presets: [],
        }
        map.set(p.fighterId, entry)
        order.push(entry)
      }
      map.get(p.fighterId).presets.push(p)
    }
    return order
  })

  function addPreset({
    fighterId,
    name,
    useEvoSet = false,
    baseMoves = [0],
    evo1Moves = [],
    evo2Moves = [],
    diceMode = 'optimal',
    energyDice = [],
  }) {
    const existing = presetsForFighter(fighterId)
    if (existing.length >= MAX_PRESETS_PER_FIGHTER) {
      return { ok: false, error: `單一寶可夢最多只能儲存 ${MAX_PRESETS_PER_FIGHTER} 種配置` }
    }
    const cleanName = String(name || '').trim() || `配置 ${existing.length + 1}`
    const preset = {
      id: makeId('pre'),
      fighterId,
      name: cleanName,
      useEvoSet: Boolean(useEvoSet),
      baseMoves: [...baseMoves],
      evo1Moves: [...evo1Moves],
      evo2Moves: [...evo2Moves],
      diceMode: diceMode === 'custom' ? 'custom' : 'optimal',
      energyDice: cloneDiceList(energyDice),
      updatedAt: Date.now(),
    }
    state.presets.push(preset)
    return { ok: true, preset }
  }

  function deletePreset(presetId) {
    const idx = state.presets.findIndex((p) => p.id === presetId)
    if (idx !== -1) {
      state.presets.splice(idx, 1)
      return true
    }
    return false
  }

  function updatePreset(presetId, patch) {
    const target = state.presets.find((p) => p.id === presetId)
    if (!target) return false
    if (patch.name !== undefined) target.name = String(patch.name).trim() || target.name
    if (patch.useEvoSet !== undefined) target.useEvoSet = Boolean(patch.useEvoSet)
    if (patch.baseMoves !== undefined) target.baseMoves = [...patch.baseMoves]
    if (patch.evo1Moves !== undefined) target.evo1Moves = [...patch.evo1Moves]
    if (patch.evo2Moves !== undefined) target.evo2Moves = [...patch.evo2Moves]
    if (patch.diceMode !== undefined) target.diceMode = patch.diceMode === 'custom' ? 'custom' : 'optimal'
    if (patch.energyDice !== undefined) target.energyDice = cloneDiceList(patch.energyDice)
    target.updatedAt = Date.now()
    return true
  }

  function addTeam(name, members) {
    if (state.teams.length >= MAX_TEAMS) {
      return { ok: false, error: `最多只能儲存 ${MAX_TEAMS} 個隊伍` }
    }
    const uniqueIds = new Set((members || []).map((m) => m.fighterId))
    if (!members || members.length !== 6 || uniqueIds.size !== 6) {
      return { ok: false, error: '隊伍必須由 6 隻不重複的寶可夢組成' }
    }
    const team = {
      id: makeId('team'),
      name: String(name || '').trim() || `隊伍 ${state.teams.length + 1}`,
      members: members.map((m) => ({
        fighterId: m.fighterId,
        presetId: m.presetId || m.presetSnapshot?.id || '',
        presetSnapshot: clonePresetSnapshot(m.presetSnapshot),
      })),
      updatedAt: Date.now(),
    }
    state.teams.push(team)
    return { ok: true, team }
  }

  function updateTeam(teamId, name, members) {
    const target = state.teams.find((t) => t.id === teamId)
    if (!target) return { ok: false, error: '找不到隊伍' }
    const uniqueIds = new Set((members || []).map((m) => m.fighterId))
    if (!members || members.length !== 6 || uniqueIds.size !== 6) {
      return { ok: false, error: '隊伍必須由 6 隻不重複的寶可夢組成' }
    }
    target.name = String(name || '').trim() || target.name
    target.members = members.map((m) => ({
      fighterId: m.fighterId,
      presetId: m.presetId || m.presetSnapshot?.id || '',
      presetSnapshot: clonePresetSnapshot(m.presetSnapshot),
    }))
    target.updatedAt = Date.now()
    return { ok: true, team: target }
  }

  function deleteTeam(teamId) {
    const idx = state.teams.findIndex((t) => t.id === teamId)
    if (idx !== -1) {
      state.teams.splice(idx, 1)
      return true
    }
    return false
  }

  return {
    presets,
    teams,
    groupedPresetFighters,
    presetsForFighter,
    getPresetById,
    getNormalDieImg,
    clonePresetSnapshot,
    addPreset,
    deletePreset,
    updatePreset,
    addTeam,
    updateTeam,
    deleteTeam,
  }
}

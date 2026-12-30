import { reactive, computed, watch } from 'vue'
import { COLLECTION_DICE, COLLECTION_CHIPS } from '../data/collectionData'

const COL_KEY = 'plakoro_collection_v1'
const TRADE_KEY = 'plakoro_trade_v1'

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : fallback
  } catch {
    return fallback
  }
}

const initCol = loadJson(COL_KEY, { dice: {}, chips: {} })
const initTrade = loadJson(TRADE_KEY, {
  wanted: { dice: {}, chips: {} },
  offer: { dice: {}, chips: {} },
})

const state = reactive({
  diceCounts: { ...(initCol.dice || {}) },
  chipCounts: { ...(initCol.chips || {}) },
  tradeWanted: {
    dice: { ...(initTrade.wanted?.dice || {}) },
    chips: { ...(initTrade.wanted?.chips || {}) },
  },
  tradeOffer: {
    dice: { ...(initTrade.offer?.dice || {}) },
    chips: { ...(initTrade.offer?.chips || {}) },
  },
})

function saveCollection() {
  try {
    localStorage.setItem(
      COL_KEY,
      JSON.stringify({ dice: state.diceCounts, chips: state.chipCounts })
    )
  } catch {
    // ignore storage quota
  }
}

function saveTrade() {
  try {
    localStorage.setItem(
      TRADE_KEY,
      JSON.stringify({ wanted: state.tradeWanted, offer: state.tradeOffer })
    )
  } catch {
    // ignore storage quota
  }
}

watch(() => [state.diceCounts, state.chipCounts], saveCollection, { deep: true })
watch(() => [state.tradeWanted, state.tradeOffer], saveTrade, { deep: true })

export function useCollectionStore() {
  function getDiceCount(id) {
    return Math.max(0, Number(state.diceCounts[id]) || 0)
  }
  function setDiceCount(id, val) {
    const n = Math.max(0, Math.min(999, Math.floor(Number(val) || 0)))
    if (n === 0) delete state.diceCounts[id]
    else state.diceCounts[id] = n
  }
  function adjustDice(id, delta) {
    setDiceCount(id, getDiceCount(id) + delta)
  }

  function getChipCount(id) {
    return Math.max(0, Number(state.chipCounts[id]) || 0)
  }
  function setChipCount(id, val) {
    const n = Math.max(0, Math.min(999, Math.floor(Number(val) || 0)))
    if (n === 0) delete state.chipCounts[id]
    else state.chipCounts[id] = n
  }
  function adjustChip(id, delta) {
    setChipCount(id, getChipCount(id) + delta)
  }

  function resetCollection() {
    Object.keys(state.diceCounts).forEach((k) => delete state.diceCounts[k])
    Object.keys(state.chipCounts).forEach((k) => delete state.chipCounts[k])
  }

  function bucketFor(side) {
    return side === 'offer' ? state.tradeOffer : state.tradeWanted
  }

  function getTradeCount(side, kind, id) {
    const b = bucketFor(side)
    return Math.max(0, Number(b[kind]?.[id]) || 0)
  }
  function setTradeCount(side, kind, id, val) {
    const b = bucketFor(side)
    const n = Math.max(0, Math.min(99, Math.floor(Number(val) || 0)))
    if (n === 0) delete b[kind][id]
    else b[kind][id] = n
  }
  function adjustTrade(side, kind, id, delta) {
    setTradeCount(side, kind, id, getTradeCount(side, kind, id) + delta)
  }
  function clearTrade(side = null) {
    if (!side || side === 'wanted') {
      Object.keys(state.tradeWanted.dice).forEach((k) => delete state.tradeWanted.dice[k])
      Object.keys(state.tradeWanted.chips).forEach((k) => delete state.tradeWanted.chips[k])
    }
    if (!side || side === 'offer') {
      Object.keys(state.tradeOffer.dice).forEach((k) => delete state.tradeOffer.dice[k])
      Object.keys(state.tradeOffer.chips).forEach((k) => delete state.tradeOffer.chips[k])
    }
  }

  const ownedDiceUnique = computed(() =>
    COLLECTION_DICE.filter((d) => getDiceCount(d.id) > 0).length
  )
  const ownedDiceTotal = computed(() =>
    COLLECTION_DICE.reduce((sum, d) => sum + getDiceCount(d.id), 0)
  )
  const ownedChipUnique = computed(() =>
    COLLECTION_CHIPS.filter((c) => getChipCount(c.id) > 0).length
  )
  const ownedChipTotal = computed(() =>
    COLLECTION_CHIPS.reduce((sum, c) => sum + getChipCount(c.id), 0)
  )

  return {
    state,
    getDiceCount,
    setDiceCount,
    adjustDice,
    getChipCount,
    setChipCount,
    adjustChip,
    resetCollection,
    getTradeCount,
    setTradeCount,
    adjustTrade,
    clearTrade,
    ownedDiceUnique,
    ownedDiceTotal,
    ownedChipUnique,
    ownedChipTotal,
  }
}

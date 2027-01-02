import { ref } from 'vue'

/**
 * 元件狀態式 SPA 路由
 * 首頁 ('entry') → 'battle-entry' | 'pokemon-dex' | 'collection' | 'trade'
 * 'battle-entry' → 'duel'（實體骰）| 'virtual'（虛擬骰 → 'virtual-hub-cpu' | 'virtual-friend-hub' → 'virtual-hub-pvp' | 'online-battle'）
 */
const currentView = ref('entry')
const leaveConfirmOpen = ref(false)
const pendingTarget = ref('battle-entry')

const GUARDED_HUB_MAP = {
  'duel-1on1': 'duel',
  'duel-3on3': 'duel',
  'duel-gauntlet': 'duel',
  'duel-doubles': 'duel',
  'virtual-cpu-1on1': 'virtual-hub-cpu',
  'virtual-cpu-3on3': 'virtual-hub-cpu',
  'virtual-cpu-gauntlet': 'virtual-hub-cpu',
  'virtual-cpu-doubles': 'virtual-hub-cpu',
  'virtual-pvp-1on1': 'virtual-hub-pvp',
  'virtual-pvp-3on3': 'virtual-hub-pvp',
  'virtual-pvp-gauntlet': 'virtual-hub-pvp',
  'virtual-pvp-doubles': 'virtual-hub-pvp',
  'cross-gen-1on1': 'cross-gen-hub',
  'cross-gen-3on3': 'cross-gen-hub',
  'cross-gen-gauntlet': 'cross-gen-hub',
  'cross-gen-doubles': 'cross-gen-hub',
}

const HUB_VIEWS = new Set([
  'entry',
  'battle-entry',
  'pokemon-dex',
  'collection',
  'trade',
  'config',
  'duel',
  'virtual',
  'virtual-hub-cpu',
  'virtual-friend-hub',
  'virtual-hub-pvp',
  'online-battle',
  'cross-gen-hub',
])

export function useNavigation() {
  function navigate(viewId, options = {}) {
    if (viewId === 'home') viewId = 'entry'
    if (HUB_VIEWS.has(viewId)) {
      if (!options.force && currentView.value in GUARDED_HUB_MAP) {
        pendingTarget.value = viewId
        leaveConfirmOpen.value = true
        return
      }
      currentView.value = viewId
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    currentView.value = viewId
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function goBack() {
    const v = currentView.value
    if (v in GUARDED_HUB_MAP) {
      navigate(GUARDED_HUB_MAP[v])
    } else if (v === 'virtual-hub-pvp' || v === 'online-battle') {
      navigate('virtual-friend-hub', { force: true })
    } else if (v === 'virtual-hub-cpu' || v === 'virtual-friend-hub') {
      navigate('virtual', { force: true })
    } else if (v === 'duel' || v === 'virtual') {
      navigate('battle-entry', { force: true })
    } else if (
      v === 'battle-entry' ||
      v === 'cross-gen-hub' ||
      v === 'pokemon-dex' ||
      v === 'collection' ||
      v === 'trade' ||
      v === 'config'
    ) {
      navigate('entry', { force: true })
    }
  }

  function parentHubFor(viewId) {
    return GUARDED_HUB_MAP[viewId] || 'battle-entry'
  }

  function confirmLeave() {
    leaveConfirmOpen.value = false
    currentView.value = pendingTarget.value
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelLeave() {
    leaveConfirmOpen.value = false
  }

  return {
    currentView,
    leaveConfirmOpen,
    navigate,
    goBack,
    parentHubFor,
    confirmLeave,
    cancelLeave,
  }
}

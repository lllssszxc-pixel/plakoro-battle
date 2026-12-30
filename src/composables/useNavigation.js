import { ref } from 'vue'

/**
 * 元件狀態式 SPA 路由
 * 首頁 ('entry') → 'duel'（實體骰）或 'virtual'（虛擬骰 → 'virtual-hub-cpu' / 'virtual-hub-pvp'）
 */
const currentView = ref('entry')
const leaveConfirmOpen = ref(false)
const pendingTarget = ref('duel')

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
}

const HUB_VIEWS = new Set(['duel', 'virtual', 'virtual-hub-cpu', 'virtual-hub-pvp', 'entry'])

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
    if (currentView.value in GUARDED_HUB_MAP) {
      navigate(GUARDED_HUB_MAP[currentView.value])
    } else if (currentView.value === 'virtual-hub-cpu' || currentView.value === 'virtual-hub-pvp') {
      navigate('virtual', { force: true })
    } else if (currentView.value === 'duel' || currentView.value === 'virtual') {
      navigate('entry', { force: true })
    }
  }

  function parentHubFor(viewId) {
    return GUARDED_HUB_MAP[viewId] || 'duel'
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

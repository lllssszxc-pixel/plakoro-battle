import { ref } from 'vue'

/**
 * 元件狀態式 SPA 路由 — 僅保留「Plakoro對戰！」與四種對戰模式
 */
const currentView = ref('duel')
const leaveConfirmOpen = ref(false)
const pendingTarget = ref('duel')

const GUARDED_VIEWS = new Set(['duel-1on1', 'duel-3on3', 'duel-gauntlet', 'duel-doubles'])

export function useNavigation() {
  function navigate(viewId, options = {}) {
    if (viewId === 'duel' || viewId === 'home') {
      const target = 'duel'
      if (!options.force && GUARDED_VIEWS.has(currentView.value)) {
        pendingTarget.value = target
        leaveConfirmOpen.value = true
        return
      }
      currentView.value = target
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    currentView.value = viewId
    window.scrollTo({ top: 0, behavior: 'smooth' })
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
    confirmLeave,
    cancelLeave,
  }
}

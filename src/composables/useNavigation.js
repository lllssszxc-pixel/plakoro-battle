import { ref } from 'vue'

/**
 * 元件狀態式 SPA 路由
 * 首頁 ('entry') 分為「實體骰」與「虛擬骰」；點選「實體骰」進入既有對戰模式選單 ('duel')。
 */
const currentView = ref('entry')
const leaveConfirmOpen = ref(false)
const pendingTarget = ref('duel')

const GUARDED_VIEWS = new Set(['duel-1on1', 'duel-3on3', 'duel-gauntlet', 'duel-doubles'])

export function useNavigation() {
  function navigate(viewId, options = {}) {
    if (viewId === 'home') viewId = 'entry'
    if (viewId === 'duel' || viewId === 'entry' || viewId === 'virtual') {
      if (!options.force && GUARDED_VIEWS.has(currentView.value)) {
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
    if (GUARDED_VIEWS.has(currentView.value)) {
      navigate('duel')
    } else if (currentView.value === 'duel' || currentView.value === 'virtual') {
      navigate('entry', { force: true })
    }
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
    confirmLeave,
    cancelLeave,
  }
}

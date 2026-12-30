import { ref } from 'vue'

const toastMessage = ref('')
let toastTimer = null

export function useStore() {
  function showToast(msg, duration = 2400) {
    toastMessage.value = msg
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastMessage.value = ''
    }, duration)
  }

  return {
    toastMessage,
    showToast,
  }
}

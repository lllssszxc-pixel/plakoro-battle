<script setup>
import { useStore } from '../composables/useStore'
const { toastMessage } = useStore()
</script>

<template>
  <transition name="fade-slide">
    <div v-if="toastMessage" class="toast-bar" role="status">
      {{ toastMessage }}
    </div>
  </transition>
</template>

<style scoped>
.toast-bar {
  position: fixed;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1200;
  background: var(--ink-strong);
  color: var(--lime);
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  box-shadow: var(--shadow-modal);
  pointer-events: none;
  white-space: nowrap;
}
</style>

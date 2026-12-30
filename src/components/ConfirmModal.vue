<script setup>
import { useI18n } from '../i18n'
import { useNavigation } from '../composables/useNavigation'

const { t } = useI18n()
const { leaveConfirmOpen, confirmLeave, cancelLeave } = useNavigation()
</script>

<template>
  <transition name="fade-slide">
    <div v-if="leaveConfirmOpen" class="modal-backdrop" @click.self="cancelLeave">
      <div class="modal-card confirm-box">
        <h2 class="confirm-title">{{ t('leaveTitle') }}</h2>
        <p class="confirm-body">{{ t('leaveBody') }}</p>
        <div class="confirm-actions">
          <button type="button" class="btn btn-secondary" @click="cancelLeave">
            {{ t('cancel') }}
          </button>
          <button id="btn-confirm-leave" type="button" class="btn btn-lime" @click="confirmLeave">
            {{ t('home') }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.confirm-box {
  max-width: 360px;
  padding: 26px 24px 22px;
  text-align: center;
}

.confirm-title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 900;
  color: var(--ink-strong);
}

.confirm-body {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--sub);
}

.confirm-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>

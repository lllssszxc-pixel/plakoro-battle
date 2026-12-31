<script setup>
import { useI18n } from '../i18n'
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'

const { t } = useI18n()
const { currentView, goBack } = useNavigation()
const { musicEnabled, toggleMusic } = useSound()
</script>

<template>
  <header class="global-topbar">
    <div class="topbar-left">
      <button
        v-if="currentView !== 'entry'"
        id="btn-topbar-back"
        class="icon-btn back-chip"
        type="button"
        :title="['battle-entry', 'pokemon-dex', 'collection', 'trade', 'config', 'duel', 'virtual'].includes(currentView) ? '返回首頁' : t('home')"
        @click="goBack"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        <span class="back-label">{{ ['battle-entry', 'pokemon-dex', 'collection', 'trade', 'config'].includes(currentView) ? '返回首頁' : '返回選單' }}</span>
      </button>
    </div>

    <!-- 右上角僅保留對戰 BGM 開關（已依需求移除地球語系按鈕） -->
    <div class="topbar-right">
      <button
        id="btn-music-toggle"
        class="icon-btn"
        :class="{ 'is-active': musicEnabled }"
        type="button"
        title="對戰背景音樂開關"
        @click="toggleMusic"
      >
        <svg v-if="musicEnabled" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
        <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
        <span class="bgm-label">{{ musicEnabled ? 'BGM ON' : 'BGM' }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.global-topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding:
    calc(env(safe-area-inset-top, 0px) + 10px)
    calc(env(safe-area-inset-right, 0px) + clamp(10px, 2.5vw, 18px))
    8px
    calc(env(safe-area-inset-left, 0px) + clamp(10px, 2.5vw, 18px));
  pointer-events: none;
}

.topbar-left,
.topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: auto;
}

.icon-btn {
  height: 40px;
  min-width: 40px;
  padding: 0 12px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(10px);
  color: var(--ink-strong);
  border: 1.5px solid rgba(255, 255, 255, 0.78);
  box-shadow: 0 4px 12px rgba(20, 35, 55, 0.14);
  transition: transform 0.14s ease, background 0.14s ease;
}

.icon-btn:hover {
  background: #ffffff;
}

.icon-btn.is-active {
  background: var(--lime);
  color: var(--lime-ink);
}

.back-label,
.bgm-label {
  font-size: 12px;
  font-weight: 800;
}

@media (max-width: 560px) {
  .back-label,
  .bgm-label {
    display: none;
  }
}
</style>

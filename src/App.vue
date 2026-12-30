<script setup>
import { computed } from 'vue'
import { useNavigation } from './composables/useNavigation'
import { useI18n } from './i18n'
import { SITE_CONFIG } from './config/site'

import GlobalTopBar from './components/GlobalTopBar.vue'
import ConfirmModal from './components/ConfirmModal.vue'
import ToastBar from './components/ToastBar.vue'

// 首頁：實體骰／虛擬骰；實體骰進入四種對戰模式選單
import EntryView from './views/EntryView.vue'
import VirtualDiceView from './views/VirtualDiceView.vue'
import DuelHubView from './views/DuelHubView.vue'
import DuelView from './views/DuelView.vue'
import TeamDuelView from './views/TeamDuelView.vue'
import DoublesDuelView from './views/DoublesDuelView.vue'

const VIEW_MAP = {
  entry: { component: EntryView },
  virtual: { component: VirtualDiceView },
  duel: { component: DuelHubView },
  'duel-1on1': { component: DuelView },
  'duel-3on3': { component: TeamDuelView, props: { mode: '3on3' } },
  'duel-gauntlet': { component: TeamDuelView, props: { mode: 'gauntlet' } },
  'duel-doubles': { component: DoublesDuelView },
}

const { currentView } = useNavigation()
const { pickText } = useI18n()

const activeEntry = computed(() => VIEW_MAP[currentView.value] || VIEW_MAP.entry)
</script>

<template>
  <div id="stage">
    <GlobalTopBar />

    <transition name="fade-slide" mode="out-in">
      <component :is="activeEntry.component" v-bind="activeEntry.props || {}" :key="currentView" />
    </transition>

    <!-- 右下角固定標記：粉絲自製 -->
    <div class="fan-made-badge" role="note">
      {{ pickText(SITE_CONFIG.fanMadeLabel) }}
    </div>

    <ConfirmModal />
    <ToastBar />
  </div>
</template>

<style scoped>
.fan-made-badge {
  position: fixed;
  right: 16px;
  bottom: 14px;
  z-index: 700;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(31, 31, 29, 0.82);
  backdrop-filter: blur(8px);
  color: #f6f6f0;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}
</style>

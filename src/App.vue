<script setup>
import { ref, computed, onMounted } from 'vue'
import { App as CapApp } from '@capacitor/app'
import { useNavigation } from './composables/useNavigation'
import { normalizeRoomCode } from './composables/useOnlineRoom'
import { useI18n } from './i18n'
import { SITE_CONFIG } from './config/site'

import GlobalTopBar from './components/GlobalTopBar.vue'
import ConfirmModal from './components/ConfirmModal.vue'
import ToastBar from './components/ToastBar.vue'

import EntryView from './views/EntryView.vue'
import BattleEntryView from './views/BattleEntryView.vue'
import PokemonDexView from './views/PokemonDexView.vue'
import CollectionView from './views/CollectionView.vue'
import TradeView from './views/TradeView.vue'
import ConfigView from './views/ConfigView.vue'
import VirtualDiceView from './views/VirtualDiceView.vue'
import VirtualFriendHubView from './views/VirtualFriendHubView.vue'
import OnlineBattleView from './views/OnlineBattleView.vue'
import DuelHubView from './views/DuelHubView.vue'
import DuelView from './views/DuelView.vue'
import TeamDuelView from './views/TeamDuelView.vue'
import DoublesDuelView from './views/DoublesDuelView.vue'

const { currentView, navigate } = useNavigation()
const { pickText } = useI18n()

const pendingRoomCode = ref('')

function handleDeepLink(rawUrl) {
  if (!rawUrl) return
  try {
    const parsed = new URL(rawUrl)
    const r = parsed.searchParams.get('room')
    if (r) {
      const clean = normalizeRoomCode(r)
      if (clean.length === 4) {
        pendingRoomCode.value = clean
        navigate('online-battle', { force: true })
      }
    }
  } catch {
    const m = String(rawUrl).match(/[?&]room=([A-Za-z0-9]{4})/)
    if (m) {
      pendingRoomCode.value = normalizeRoomCode(m[1])
      navigate('online-battle', { force: true })
    }
  }
}

onMounted(() => {
  // 網頁版：偵測 ?room=XXXX 邀請連結並自動進入線上對戰配對
  handleDeepLink(window.location.href)

  // App 版（Capacitor Android）：監聽 plakorobattle://join?room=XXXX 或 HTTPS 深連結跳轉
  try {
    CapApp.addListener('appUrlOpen', (ev) => {
      if (ev?.url) handleDeepLink(ev.url)
    })
  } catch {
    // running on web without native bridge
  }
})

const VIEW_MAP = {
  entry: { component: EntryView },
  'battle-entry': { component: BattleEntryView },
  'pokemon-dex': { component: PokemonDexView },
  collection: { component: CollectionView },
  trade: { component: TradeView },
  config: { component: ConfigView },
  virtual: { component: VirtualDiceView },
  'virtual-friend-hub': { component: VirtualFriendHubView },
  'online-battle': { component: OnlineBattleView },
  duel: { component: DuelHubView, props: { diceMode: 'physical', opponentMode: 'pvp' } },
  'duel-1on1': { component: DuelView, props: { diceMode: 'physical', opponentMode: 'pvp' } },
  'duel-3on3': { component: TeamDuelView, props: { mode: '3on3', diceMode: 'physical', opponentMode: 'pvp' } },
  'duel-gauntlet': { component: TeamDuelView, props: { mode: 'gauntlet', diceMode: 'physical', opponentMode: 'pvp' } },
  'duel-doubles': { component: DoublesDuelView, props: { diceMode: 'physical', opponentMode: 'pvp' } },
  'virtual-hub-cpu': { component: DuelHubView, props: { diceMode: 'virtual', opponentMode: 'cpu' } },
  'virtual-hub-pvp': { component: DuelHubView, props: { diceMode: 'virtual', opponentMode: 'pvp' } },
  'virtual-cpu-1on1': { component: DuelView, props: { diceMode: 'virtual', opponentMode: 'cpu' } },
  'virtual-cpu-3on3': { component: TeamDuelView, props: { mode: '3on3', diceMode: 'virtual', opponentMode: 'cpu' } },
  'virtual-cpu-gauntlet': { component: TeamDuelView, props: { mode: 'gauntlet', diceMode: 'virtual', opponentMode: 'cpu' } },
  'virtual-cpu-doubles': { component: DoublesDuelView, props: { diceMode: 'virtual', opponentMode: 'cpu' } },
  'virtual-pvp-1on1': { component: DuelView, props: { diceMode: 'virtual', opponentMode: 'pvp' } },
  'virtual-pvp-3on3': { component: TeamDuelView, props: { mode: '3on3', diceMode: 'virtual', opponentMode: 'pvp' } },
  'virtual-pvp-gauntlet': { component: TeamDuelView, props: { mode: 'gauntlet', diceMode: 'virtual', opponentMode: 'pvp' } },
  'virtual-pvp-doubles': { component: DoublesDuelView, props: { diceMode: 'virtual', opponentMode: 'pvp' } },
  'cross-gen-hub': { component: DuelHubView, props: { diceMode: 'cross-gen', opponentMode: 'cpu' } },
  'cross-gen-1on1': { component: DuelView, props: { diceMode: 'virtual', opponentMode: 'cpu', crossGen: true } },
  'cross-gen-3on3': { component: TeamDuelView, props: { mode: '3on3', diceMode: 'virtual', opponentMode: 'cpu', crossGen: true } },
  'cross-gen-gauntlet': { component: TeamDuelView, props: { mode: 'gauntlet', diceMode: 'virtual', opponentMode: 'cpu', crossGen: true } },
  'cross-gen-doubles': { component: DoublesDuelView, props: { diceMode: 'virtual', opponentMode: 'cpu', crossGen: true } },
}

const activeEntry = computed(() => VIEW_MAP[currentView.value] || VIEW_MAP.entry)
const activeProps = computed(() => {
  if (currentView.value === 'online-battle') {
    return { initialRoomCode: pendingRoomCode.value }
  }
  return activeEntry.value.props || {}
})
</script>

<template>
  <div id="stage">
    <GlobalTopBar />

    <transition name="fade-slide" mode="out-in">
      <component
        :is="activeEntry.component"
        v-bind="activeProps"
        :key="currentView"
        @consumed-room="pendingRoomCode = ''"
      />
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

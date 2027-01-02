<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n'
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'
import { SITE_CONFIG } from '../config/site'

const props = defineProps({
  diceMode: { type: String, default: 'physical' }, // 'physical' | 'virtual' | 'cross-gen'
  opponentMode: { type: String, default: 'pvp' }, // 'pvp' | 'cpu'
})

const { t, pickText } = useI18n()
const { navigate } = useNavigation()
const { playClick } = useSound()

const isCrossGen = computed(() => props.diceMode === 'cross-gen')
const isVirtual = computed(() => props.diceMode === 'virtual' || isCrossGen.value)
const isCpu = computed(() => isCrossGen.value || (isVirtual.value && props.opponentMode === 'cpu'))

const prefix = computed(() => {
  if (isCrossGen.value) return 'cross-gen'
  if (!isVirtual.value) return 'duel'
  return isCpu.value ? 'virtual-cpu' : 'virtual-pvp'
})

const hubBadge = computed(() => {
  if (isCrossGen.value) return '跨世代對戰！ · 新版 VS 舊版 NPC'
  if (!isVirtual.value) return '實體骰模式'
  return isCpu.value ? '虛擬骰 · 與 CPU 對戰' : '虛擬骰 · 與朋友對戰'
})

const MODES = computed(() => [
  {
    id: `${prefix.value}-1on1`,
    labelKey: 'format1on1',
    tag: isCrossGen.value ? '新版 VS 館主／舊版' : isCpu.value ? '玩家 VS CPU' : '暗選單挑',
    accent: 'rgba(237, 247, 214, 0.94)',
    desc: isCrossGen.value
      ? '玩家選新版寶可夢（伊布可進化為水／雷／火伊布！），挑戰舊版 Plakoro 或「與館主/四天王對戰」。'
      : isVirtual.value
        ? '固定 HP 120，配置 3 顆能量骰（最佳／自定義）與招式卡後模擬擲骰判定對決。'
        : '雙方暗選 1 隻寶可夢與招式卡後同時翻開開打，固定 HP 120。',
  },
  {
    id: `${prefix.value}-3on3`,
    labelKey: 'format3on3',
    tag: isCrossGen.value ? '3 隻對決 · 館主/四天王' : '可替換／不可替換',
    accent: 'rgba(229, 243, 255, 0.94)',
    desc: isCrossGen.value
      ? '3 隻新版寶可夢挑戰舊版 NPC 或初代館主／四天王！支援可替換與不可替換。'
      : isVirtual.value
        ? '3 隻寶可夢與各自 3 顆能量骰配置；支援可替換（擲站立骰）與不可替換（順序 1→2→3）。'
        : '雙方暗選 3 隻寶可夢。可替換模式支援回合中換角並擲站立骰（退場清效果留 HP）；不可替換則依順序 1→2→3 對決。',
  },
  {
    id: `${prefix.value}-gauntlet`,
    labelKey: 'formatGauntlet',
    tag: isCrossGen.value ? '淘汰連戰 · 館主/四天王' : '3 隻制 · 淘汰連戰',
    accent: 'rgba(255, 232, 242, 0.94)',
    desc: isCrossGen.value
      ? '3 隻制淘汰連戰，挑戰舊版 Plakoro 或初代館主／四天王！留場方維持原血量。'
      : isVirtual.value
        ? '3 隻制淘汰連戰，每隻配置 3 顆能量骰；留場方維持原血量不回 120，先打敗 3 隻獲勝。'
        : '雙方暗選 3 隻並指定首發。血量歸 0 後換上剩餘角色（首回合限 2 顆能量骰），留場方維持原血量不回 120，先打敗 3 隻獲勝。',
  },
  {
    id: `${prefix.value}-doubles`,
    labelKey: 'formatDoubles',
    tag: isCrossGen.value ? '雙打 · 館主/四天王' : '2 人各選 2 隻',
    accent: 'rgba(255, 245, 214, 0.94)',
    desc: isCrossGen.value
      ? '各選 4 隻（先發 2 + 備戰 2）挑戰舊版或館主／四天王；戰前可設定借用隊友骰子與與隊友共享效果/可攻擊隊友！'
      : isVirtual.value
        ? '各選 4 隻並配置 3 顆能量骰（1・2・3號首回 2 骰，4號 3 骰），戰前可設定「借用隊友骰子」與「與隊友共享效果/可攻擊隊友」！'
        : '2 位玩家各暗選 4 隻寶可夢（先攻 1・3號，後攻 2・4號）。首回合 1・2・3號 2 顆骰，4號滿骰；戰前可設定「與隊友共享效果/可攻擊隊友」。',
  },
])

function selectMode(mode) {
  playClick()
  navigate(mode.id)
}
</script>

<template>
  <main class="hub-stage">
    <section class="hub-center">
      <div class="title-badge-wrap">
        <span class="pill" :class="isCrossGen ? 'pill-cross-gen' : isVirtual ? 'pill-lime' : 'pill-dark'">{{ hubBadge }}</span>
        <h1 class="hub-wordmark">{{ isCrossGen ? '跨世代對戰！' : SITE_CONFIG.brandName }}</h1>
        <p class="hub-subtitle">
          {{ isCrossGen ? '收錄 36 隻舊版 Plakoro 寶可夢（已依新版規則調整）＋ 初代 8 位館主與四天王挑戰！' : pickText(SITE_CONFIG.subtitle) }}
        </p>
      </div>

      <section class="hub-grid">
        <button
          v-for="mode in MODES"
          :key="mode.id"
          :id="`btn-${mode.id}`"
          type="button"
          class="panel hub-card"
          :style="{ background: mode.accent }"
          @click="selectMode(mode)"
        >
          <div class="hub-card-top">
            <span class="pill pill-dark">{{ mode.tag }}</span>
            <span class="go-arrow mono">→</span>
          </div>

          <h2 class="hub-title">{{ t(mode.labelKey) }}</h2>
          <p class="hub-desc">{{ mode.desc }}</p>
        </button>
      </section>
    </section>
  </main>
</template>

<style scoped>
.hub-stage {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding:
    calc(env(safe-area-inset-top, 0px) + 68px)
    calc(env(safe-area-inset-right, 0px) + clamp(12px, 3vw, 24px))
    calc(env(safe-area-inset-bottom, 0px) + 60px)
    calc(env(safe-area-inset-left, 0px) + clamp(12px, 3vw, 24px));
}

.hub-center {
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.title-badge-wrap {
  text-align: center;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.92);
  border-radius: 24px;
  padding: 18px 34px;
  box-shadow: 0 12px 32px rgba(24, 42, 64, 0.16);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.hub-wordmark {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.8vw, 3.2rem);
  font-weight: 900;
  letter-spacing: 0.04em;
  color: var(--ink-strong);
  line-height: 1.08;
}

.hub-subtitle {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  color: #3f464e;
}

.hub-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.hub-card {
  padding: 24px 22px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 2px solid rgba(255, 255, 255, 0.85);
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}

.hub-card:hover {
  transform: translateY(-3px);
  border-color: var(--ink-strong);
  box-shadow: 0 14px 30px rgba(24, 42, 64, 0.22);
}

.hub-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.go-arrow {
  font-size: 18px;
  font-weight: 900;
  color: var(--ink-strong);
}

.hub-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(24px, 3.6vw, 30px);
  font-weight: 900;
  color: var(--ink-strong);
}

.hub-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: #2c3138;
  font-weight: 600;
}

.pill-cross-gen {
  background: linear-gradient(135deg, #ffe29f 0%, #ffa99f 100%);
  color: #3d1d0c;
  font-weight: 900;
}

@media (max-width: 520px) {
  .title-badge-wrap {
    padding: 14px 22px;
  }
  .hub-grid {
    grid-template-columns: 1fr;
  }
}
</style>

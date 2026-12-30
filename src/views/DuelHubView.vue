<script setup>
import { useI18n } from '../i18n'
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'
import { SITE_CONFIG } from '../config/site'

const { t, pickText } = useI18n()
const { navigate } = useNavigation()
const { playClick } = useSound()

const MODES = [
  {
    id: 'duel-1on1',
    labelKey: 'format1on1',
    tag: '暗選單挑',
    accent: 'rgba(237, 247, 214, 0.94)',
    desc: '雙方暗選 1 隻寶可夢與招式卡後同時翻開開打，固定 HP 120。',
  },
  {
    id: 'duel-3on3',
    labelKey: 'format3on3',
    tag: '可替換／不可替換',
    accent: 'rgba(229, 243, 255, 0.94)',
    desc: '雙方暗選 3 隻寶可夢。可替換模式支援回合中換角並擲站立骰（退場清效果留 HP）；不可替換則依順序 1→2→3 對決。',
  },
  {
    id: 'duel-gauntlet',
    labelKey: 'formatGauntlet',
    tag: '3 隻制 · 淘汰連戰',
    accent: 'rgba(255, 232, 242, 0.94)',
    desc: '雙方暗選 3 隻並指定首發。血量歸 0 後換上剩餘角色（首回合限 2 顆能量骰），留場方維持原血量不回 120，先打敗 3 隻獲勝。',
  },
  {
    id: 'duel-doubles',
    labelKey: 'formatDoubles',
    tag: '2 人各選 2 隻',
    accent: 'rgba(255, 245, 214, 0.94)',
    desc: '2 位玩家各暗選 2 隻寶可夢（先攻 1・3號，後攻 2・4號）。首回合 1・2・3號 2 顆骰，4號滿骰；先宣言目標再點放大招式卡判定。',
  },
]

function selectMode(mode) {
  playClick()
  navigate(mode.id)
}
</script>

<template>
  <main class="hub-stage">
    <section class="hub-center">
      <div class="title-badge-wrap">
        <h1 class="hub-wordmark">{{ SITE_CONFIG.brandName }}</h1>
        <p class="hub-subtitle">{{ pickText(SITE_CONFIG.subtitle) }}</p>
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
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 76px 20px 68px;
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
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.9);
  border-radius: 24px;
  padding: 18px 34px;
  box-shadow: 0 12px 32px rgba(24, 42, 64, 0.16);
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
  margin: 8px 0 0;
  font-size: 13.5px;
  font-weight: 800;
  color: #4d5560;
  letter-spacing: 0.04em;
}

.hub-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.hub-card {
  padding: 24px 22px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 168px;
  border: 2px solid rgba(31, 31, 29, 0.14);
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}

.hub-card:hover {
  transform: translateY(-4px);
  border-color: var(--ink-strong);
  box-shadow: 0 14px 32px rgba(24, 42, 64, 0.22);
}

.hub-card:active {
  transform: scale(0.97);
}

.hub-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.go-arrow {
  font-size: 18px;
  font-weight: 900;
  color: var(--ink-strong);
}

.hub-title {
  margin: 2px 0 0;
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 900;
  color: var(--ink-strong);
  line-height: 1.1;
}

.hub-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #2f3338;
  font-weight: 600;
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

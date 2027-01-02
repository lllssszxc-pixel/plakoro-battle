<script setup>
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'
import { SITE_CONFIG } from '../config/site'
import { assetUrl } from '../utils/assetUrl'

const { navigate } = useNavigation()
const { playClick } = useSound()

const HOME_ITEMS = [
  {
    id: 'battle-entry',
    domId: 'btn-home-battle',
    tag: '實體骰 · 虛擬骰',
    emoji: '⚔️',
    title: '對戰',
    desc: '進入實體骰或虛擬骰模式，支援 CPU、面對面、線上房間配對與 1on1／3on3／車輪戰／雙打。',
    cls: 'is-battle',
  },
  {
    id: 'cross-gen-hub',
    domId: 'btn-home-cross-gen',
    tag: '新版 VS 舊版 NPC',
    emoji: '🌌',
    title: '跨世代對戰！',
    desc: '使用新版寶可夢挑戰 36 隻舊版 Plakoro 與初代 8 位館主／四天王！含伊布分支進化。',
    cls: 'is-cross-gen',
  },
  {
    id: 'pokemon-dex',
    domId: 'btn-home-dex',
    tag: '圖鑑與招式',
    emoji: '📘',
    title: '寶可夢',
    desc: '瀏覽全部寶可夢角色與完整官方樣式招式卡，支援切換進化套組檢視進化招式與各階形態。',
    cls: 'is-dex',
  },
  {
    id: 'collection',
    domId: 'btn-home-collection',
    tag: '角色骰 · 晶片',
    emoji: '🧩',
    title: '收藏',
    desc: '管理你的角色骰（含姿勢 A/B 與一般／透明／閃）及能量晶片數量，自動統整我的收藏。',
    cls: 'is-collection',
  },
  {
    id: 'trade',
    domId: 'btn-home-trade',
    tag: '交換清單',
    emoji: '🔄',
    title: '交易',
    desc: '建立「所需要的東西」與「可以提供的東西」清單，自選角色骰與能量晶片數量分享交換！',
    cls: 'is-trade',
  },
  {
    id: 'config',
    domId: 'btn-home-config',
    tag: '隊伍 · 招式配置',
    emoji: '🧰',
    title: '配置',
    desc: '儲存「我的配置」（單隻最多 5 組）與「我的隊伍」（6 隻不重複最多 5 隊），對戰一鍵帶入！',
    cls: 'is-config',
  },
]

function enter(target) {
  playClick()
  navigate(target, { force: true })
}
</script>

<template>
  <main class="entry-stage">
    <section class="entry-center">
      <div class="brand-card">
        <img :src="assetUrl('images/app-icon-192.png')" alt="Plakoro對戰！" class="brand-icon" />
        <h1 class="brand-title">{{ SITE_CONFIG.brandName }}</h1>
        <p class="brand-sub">Plakoro 對戰、圖鑑、收藏、交易與配置一站搞定</p>
      </div>

      <div class="home-grid">
        <button
          v-for="item in HOME_ITEMS"
          :id="item.domId"
          :key="item.id"
          type="button"
          class="panel home-card"
          :class="item.cls"
          @click="enter(item.id)"
        >
          <div class="home-badge-row">
            <span class="pill pill-dark">{{ item.tag }}</span>
            <span class="home-arrow mono">→</span>
          </div>
          <div class="home-emoji" aria-hidden="true">{{ item.emoji }}</div>
          <h2 class="home-name">{{ item.title }}</h2>
          <p class="home-desc">{{ item.desc }}</p>
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.entry-stage {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding:
    calc(env(safe-area-inset-top, 0px) + 64px)
    calc(env(safe-area-inset-right, 0px) + clamp(14px, 3vw, 24px))
    calc(env(safe-area-inset-bottom, 0px) + 64px)
    calc(env(safe-area-inset-left, 0px) + clamp(14px, 3vw, 24px));
}

.entry-center {
  width: 100%;
  max-width: 860px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
}

.brand-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.96);
  border-radius: 26px;
  padding: 18px 34px;
  box-shadow: 0 14px 36px rgba(20, 32, 48, 0.22);
}

.brand-icon {
  width: 68px;
  height: 68px;
  border-radius: 17px;
  object-fit: cover;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.24);
  border: 2px solid #ffffff;
}

.brand-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 5vw, 2.9rem);
  font-weight: 900;
  color: var(--ink-strong);
  line-height: 1.08;
  letter-spacing: 0.04em;
}

.brand-sub {
  margin: 0;
  font-size: 13.5px;
  font-weight: 800;
  color: #464e58;
}

.home-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.home-card {
  padding: 22px 20px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 176px;
  border: 2.5px solid rgba(31, 31, 29, 0.14);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.home-card.is-battle {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(235, 250, 198, 0.95) 100%);
}
.home-card.is-cross-gen {
  background: linear-gradient(155deg, rgba(255, 250, 232, 0.96) 0%, rgba(255, 219, 179, 0.95) 100%);
}
.home-card.is-dex {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(220, 238, 255, 0.95) 100%);
}
.home-card.is-collection {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(244, 229, 255, 0.95) 100%);
}
.home-card.is-trade {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 241, 207, 0.95) 100%);
}
.home-card.is-config {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(214, 247, 241, 0.95) 100%);
}

.home-card:hover {
  transform: translateY(-4px);
  border-color: var(--ink-strong);
  box-shadow: 0 16px 36px rgba(18, 30, 46, 0.25);
}

.home-card:active {
  transform: scale(0.98);
}

.home-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.home-arrow {
  font-size: 19px;
  font-weight: 900;
  color: var(--ink-strong);
}

.home-emoji {
  font-size: 32px;
  line-height: 1;
}

.home-name {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(23px, 3.8vw, 28px);
  font-weight: 900;
  color: var(--ink-strong);
}

.home-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: #2f3338;
  font-weight: 600;
}

@media (max-width: 520px) {
  .home-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .home-card {
    padding: 18px 16px;
    min-height: 132px;
  }
  .home-name {
    font-size: 22px;
  }
}
</style>

<script setup>
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'
import { SITE_CONFIG } from '../config/site'
import { assetUrl } from '../utils/assetUrl'

const { navigate } = useNavigation()
const { playClick } = useSound()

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
        <p class="brand-sub">請選擇本次對戰使用的骰子模式</p>
      </div>

      <div class="entry-grid">
        <button id="btn-entry-physical" type="button" class="panel entry-card is-physical" @click="enter('duel')">
          <div class="entry-badge-row">
            <span class="pill pill-lime">已開放</span>
            <span class="entry-arrow mono">→</span>
          </div>
          <div class="entry-emoji" aria-hidden="true">🎲</div>
          <h2 class="entry-name">實體骰</h2>
          <p class="entry-desc">
            搭配真實 Plakoro 實體骰子對戰！包含 <strong>1on1</strong>、<strong>3on3（可替換／不可替換）</strong>、<strong>車輪戰</strong>、<strong>雙打</strong> 四大模式與進化套組。
          </p>
        </button>

        <button id="btn-entry-virtual" type="button" class="panel entry-card is-virtual" @click="enter('virtual')">
          <div class="entry-badge-row">
            <span class="pill pill-lime">已開放</span>
            <span class="entry-arrow mono">→</span>
          </div>
          <div class="entry-emoji" aria-hidden="true">✨</div>
          <h2 class="entry-name">虛擬骰</h2>
          <p class="entry-desc">
            免帶實體骰子！支援 <strong>與 CPU 對戰</strong> 與 <strong>與朋友對戰</strong>，完整模擬能量骰（最佳／自定義 6 面晶片）與角色骰擲骰判定！
          </p>
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.entry-stage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 76px 20px 68px;
}

.entry-center {
  width: 100%;
  max-width: 780px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.brand-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.95);
  border-radius: 26px;
  padding: 20px 34px;
  box-shadow: 0 14px 36px rgba(20, 32, 48, 0.22);
}

.brand-icon {
  width: 74px;
  height: 74px;
  border-radius: 18px;
  object-fit: cover;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.24);
  border: 2px solid #ffffff;
}

.brand-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 900;
  color: var(--ink-strong);
  line-height: 1.08;
  letter-spacing: 0.04em;
}

.brand-sub {
  margin: 0;
  font-size: 14px;
  font-weight: 800;
  color: #464e58;
}

.entry-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.entry-card {
  padding: 26px 24px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 210px;
  border: 2.5px solid rgba(31, 31, 29, 0.16);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.entry-card.is-physical {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(235, 250, 198, 0.95) 100%);
}

.entry-card.is-virtual {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.94) 0%, rgba(226, 236, 255, 0.93) 100%);
}

.entry-card:hover {
  transform: translateY(-4px);
  border-color: var(--ink-strong);
  box-shadow: 0 16px 36px rgba(18, 30, 46, 0.28);
}

.entry-card:active {
  transform: scale(0.97);
}

.entry-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.entry-arrow {
  font-size: 20px;
  font-weight: 900;
  color: var(--ink-strong);
}

.entry-emoji {
  font-size: 38px;
  line-height: 1;
  margin-top: 2px;
}

.entry-name {
  margin: 0;
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 900;
  color: var(--ink-strong);
}

.entry-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: #2f3338;
  font-weight: 600;
}

@media (max-width: 520px) {
  .entry-grid {
    grid-template-columns: 1fr;
  }
  .entry-card {
    padding: 20px 18px;
    min-height: 156px;
  }
  .entry-name {
    font-size: 26px;
  }
}
</style>

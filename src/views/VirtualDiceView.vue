<script setup>
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'
import { SITE_CONFIG } from '../config/site'

const { navigate } = useNavigation()
const { playClick } = useSound()

function go(target) {
  playClick()
  navigate(target)
}
</script>

<template>
  <main class="virtual-stage">
    <section class="virtual-center">
      <div class="brand-card">
        <span class="pill pill-lime">虛擬骰模式</span>
        <h1>{{ SITE_CONFIG.brandName }}</h1>
        <p>完整模擬能量骰與角色骰擲骰判定，支援最佳配置與 6 面晶片自定義！</p>
      </div>

      <section class="virtual-grid">
        <button id="btn-virtual-cpu" type="button" class="panel v-card is-cpu" @click="go('virtual-hub-cpu')">
          <div class="v-top">
            <span class="pill pill-dark">單人挑戰</span>
            <span class="v-arrow mono">→</span>
          </div>
          <div class="v-emoji" aria-hidden="true">🤖</div>
          <h2>與 CPU 對戰</h2>
          <p>
            玩家對決智慧 CPU：內建 1on1、3on3、車輪戰、雙打。CPU 會自動判斷最佳目標與招式，並模擬完整擲骰流程。
          </p>
        </button>

        <button id="btn-virtual-pvp" type="button" class="panel v-card is-pvp" @click="go('virtual-friend-hub')">
          <div class="v-top">
            <span class="pill pill-dark">面對面 · 線上房間</span>
            <span class="v-arrow mono">→</span>
          </div>
          <div class="v-emoji" aria-hidden="true">🎲</div>
          <h2>與朋友對戰</h2>
          <p>
            可選 <strong>雙人面對面</strong>（同機上下反向對戰）或 <strong>線上對戰</strong>（開房間生成 4 碼＋邀請連結，或輸入房號配對）！
          </p>
        </button>
      </section>
    </section>
  </main>
</template>

<style scoped>
.virtual-stage {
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

.virtual-center {
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.brand-card {
  text-align: center;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.94);
  border-radius: 24px;
  padding: 20px 30px;
  box-shadow: 0 12px 32px rgba(24, 42, 64, 0.18);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.brand-card h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.4vw, 2.8rem);
  font-weight: 900;
  color: var(--ink-strong);
}

.brand-card p {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  color: #3f464e;
}

.virtual-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.v-card {
  padding: 24px 22px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 210px;
  border: 2.5px solid rgba(31, 31, 29, 0.16);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.v-card.is-cpu {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(220, 238, 255, 0.95) 100%);
}

.v-card.is-pvp {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(235, 250, 198, 0.95) 100%);
}

.v-card:hover {
  transform: translateY(-4px);
  border-color: var(--ink-strong);
  box-shadow: 0 16px 36px rgba(18, 30, 46, 0.25);
}

.v-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.v-arrow {
  font-size: 20px;
  font-weight: 900;
}

.v-emoji {
  font-size: 36px;
  line-height: 1;
}

.v-card h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(24px, 3.8vw, 29px);
  font-weight: 900;
}

.v-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: #2f3338;
  font-weight: 600;
}

@media (max-width: 520px) {
  .virtual-grid {
    grid-template-columns: 1fr;
  }
  .v-card {
    min-height: 170px;
  }
}
</style>

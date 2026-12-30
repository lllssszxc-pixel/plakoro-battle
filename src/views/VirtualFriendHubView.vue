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
  <main class="vf-stage">
    <section class="vf-center">
      <div class="brand-card">
        <span class="pill pill-lime">虛擬骰 · 與朋友對戰</span>
        <h1>{{ SITE_CONFIG.brandName }}</h1>
        <p>請選擇與朋友對戰的方式</p>
      </div>

      <div class="vf-grid">
        <button id="btn-friend-local" type="button" class="panel vf-card is-local" @click="go('virtual-hub-pvp')">
          <div class="vf-top">
            <span class="pill pill-dark">同機對戰</span>
            <span class="vf-arrow mono">→</span>
          </div>
          <div class="vf-emoji" aria-hidden="true">🤝</div>
          <h2>雙人面對面</h2>
          <p>
            使用同一支手機上下反向對戰，完整包含 <strong>1on1</strong>、<strong>3on3</strong>、<strong>車輪戰</strong>、<strong>雙打</strong>，支援自由選擇與 6 隻陣容選擇！
          </p>
        </button>

        <button id="btn-friend-online" type="button" class="panel vf-card is-online" @click="go('online-battle')">
          <div class="vf-top">
            <span class="pill pill-lime">遠端連線</span>
            <span class="vf-arrow mono">→</span>
          </div>
          <div class="vf-emoji" aria-hidden="true">🌐</div>
          <h2>線上對戰</h2>
          <p>
            透過 <strong>開房間（隨機 4 碼＋邀請連結）</strong> 或 <strong>輸入房號</strong> 即時配對對戰！對方有裝 App 可直接跳轉，無 App 則自動以網頁配對。
          </p>
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.vf-stage {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding:
    calc(env(safe-area-inset-top, 0px) + 72px)
    calc(env(safe-area-inset-right, 0px) + clamp(14px, 3vw, 24px))
    calc(env(safe-area-inset-bottom, 0px) + 64px)
    calc(env(safe-area-inset-left, 0px) + clamp(14px, 3vw, 24px));
}
.vf-center {
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}
.brand-card {
  text-align: center;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.96);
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
}
.brand-card p {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  color: #3f464e;
}
.vf-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
.vf-card {
  padding: 24px 22px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 200px;
  border: 2.5px solid rgba(31, 31, 29, 0.16);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}
.vf-card.is-local {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(235, 250, 198, 0.95) 100%);
}
.vf-card.is-online {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(212, 240, 255, 0.95) 100%);
}
.vf-card:hover {
  transform: translateY(-4px);
  border-color: var(--ink-strong);
  box-shadow: 0 16px 36px rgba(18, 30, 46, 0.25);
}
.vf-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.vf-arrow {
  font-size: 20px;
  font-weight: 900;
}
.vf-emoji {
  font-size: 36px;
  line-height: 1;
}
.vf-card h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(24px, 3.8vw, 29px);
  font-weight: 900;
}
.vf-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: #2f3338;
  font-weight: 600;
}
@media (max-width: 520px) {
  .vf-grid {
    grid-template-columns: 1fr;
  }
}
</style>

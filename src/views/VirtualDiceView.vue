<script setup>
import { useNavigation } from '../composables/useNavigation'
import { useSound } from '../composables/useSound'

const { navigate } = useNavigation()
const { playClick } = useSound()

function go(target) {
  playClick()
  navigate(target, { force: true })
}
</script>

<template>
  <main class="virtual-stage">
    <section class="panel virtual-card">
      <div class="v-emoji" aria-hidden="true">🎲</div>
      <span class="pill pill-dark">籌備中 · 敬請期待</span>
      <h1>虛擬骰模式開發中</h1>
      <p>
        未來將在此支援免攜帶實體骰子的線上虛擬擲骰對戰體驗。<br />
        目前請先使用<strong>「實體骰」</strong>進入 1on1、3on3、車輪戰與雙打對戰！
      </p>
      <div class="v-actions">
        <button type="button" class="btn btn-secondary" @click="go('entry')">← 返回首頁</button>
        <button type="button" class="btn btn-lime" @click="go('duel')">前往實體骰模式 →</button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.virtual-stage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 76px 20px 68px;
}

.virtual-card {
  width: 100%;
  max-width: 520px;
  padding: 36px 26px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.92);
}

.v-emoji {
  font-size: 46px;
  line-height: 1;
}

.virtual-card h1 {
  margin: 4px 0 0;
  font-size: 26px;
  font-weight: 900;
}

.virtual-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--sub);
}

.v-actions {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
</style>

<script setup>
import FighterFigure from './FighterFigure.vue'

defineProps({
  open: { type: Boolean, default: false },
  moveName: { type: String, default: '' },
  effectSummary: { type: String, default: '' },
  selfFighter: { type: Object, default: null },
  selfLabel: { type: String, default: '' },
  mateFighter: { type: Object, default: null },
  mateLabel: { type: String, default: '' },
  rotated: { type: Boolean, default: false },
})

const emit = defineEmits(['choose'])
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="modal-backdrop">
      <div class="modal-card eff-target-modal" :class="{ 'is-rotated': rotated }">
        <header class="etm-head">
          <h3>選擇「自己」效果的施放對象</h3>
          <span class="pill pill-dark">{{ moveName }}</span>
        </header>
        <p class="etm-sub">
          已開啟<strong>與隊友共享效果/可攻擊隊友</strong>規則！以下效果可選擇施放於自己或轉移給隊友：
        </p>
        <div class="etm-eff-box">{{ effectSummary }}</div>

        <div class="etm-grid">
          <button type="button" class="etm-opt" @click="emit('choose', 'self')">
            <FighterFigure v-if="selfFighter" :fighter="selfFighter" :size="52" />
            <div class="etm-opt-txt">
              <strong>對自己施放</strong>
              <span>{{ selfLabel }}</span>
            </div>
          </button>

          <button type="button" class="etm-opt mate" @click="emit('choose', 'mate')">
            <FighterFigure v-if="mateFighter" :fighter="mateFighter" :size="52" />
            <div class="etm-opt-txt">
              <strong>轉移給隊友</strong>
              <span>{{ mateLabel }}</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.eff-target-modal {
  padding: 20px;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.eff-target-modal.is-rotated {
  transform: rotate(180deg);
}
.etm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.etm-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 900;
}
.etm-sub {
  margin: 0;
  font-size: 12.5px;
  color: var(--sub);
}
.etm-eff-box {
  background: #fff8e1;
  border: 1.5px solid #f0be67;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 900;
  color: #5c3800;
}
.etm-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.etm-opt {
  padding: 12px 10px;
  border-radius: 12px;
  background: #ffffff;
  border: 2px solid var(--line-strong);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: border-color 0.14s ease, background 0.14s ease;
}
.etm-opt:hover {
  border-color: var(--ink-strong);
  background: #f4ffe0;
}
.etm-opt.mate:hover {
  background: #e8f4ff;
  border-color: #1976d2;
}
.etm-opt-txt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 12.5px;
}
.etm-opt-txt span {
  font-size: 11.5px;
  color: var(--sub);
  font-weight: 700;
}
</style>

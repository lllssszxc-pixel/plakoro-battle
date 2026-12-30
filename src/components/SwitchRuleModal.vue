<script setup>
defineProps({
  open: { type: Boolean, default: false },
  currentRule: { type: String, default: 'charDie' }, // 'charDie' | 'reduceEnergy'
})

const emit = defineEmits(['select', 'cancel'])
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="modal-backdrop" @click.self="emit('cancel')">
      <div class="modal-card switch-rule-modal">
        <header class="sr-head">
          <h3>選擇「可替換」規則</h3>
          <button type="button" class="mini-close" @click="emit('cancel')">✕</button>
        </header>
        <p class="sr-sub">請選擇在對戰中主動替換寶可夢上場時的判定方式：</p>

        <div class="sr-options">
          <button
            type="button"
            class="sr-opt"
            :class="{ active: currentRule === 'charDie' }"
            @click="emit('select', 'charDie')"
          >
            <div class="sr-opt-title">🎲 替換上來後擲角色骰</div>
            <p class="sr-opt-desc">
              替換上場後跳出擲骰視窗，僅模擬擲<strong>角色骰</strong>。<br />
              擲出<strong>「站立」</strong>即可繼續進行當回合；其他方向則直接結束該回合。
            </p>
          </button>

          <button
            type="button"
            class="sr-opt"
            :class="{ active: currentRule === 'reduceEnergy' }"
            @click="emit('select', 'reduceEnergy')"
          >
            <div class="sr-opt-title">⚡ 替換上來減少能量骰</div>
            <p class="sr-opt-desc">
              替換上場後<strong>可直接進行攻擊</strong>，但該回合<strong>只能使用 2 顆能量骰</strong>。
            </p>
          </button>
        </div>

        <footer class="sr-foot">
          <button type="button" class="btn btn-secondary" @click="emit('cancel')">取消</button>
        </footer>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.switch-rule-modal {
  padding: 20px;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.sr-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
}
.mini-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--line);
  font-weight: 900;
}
.sr-sub {
  margin: 0;
  font-size: 13px;
  color: var(--sub);
}
.sr-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sr-opt {
  text-align: left;
  padding: 14px;
  border-radius: 14px;
  background: #ffffff;
  border: 2px solid var(--line-strong);
  transition: border-color 0.14s ease, background 0.14s ease, transform 0.12s ease;
}
.sr-opt:hover {
  border-color: var(--ink-strong);
  background: #f9fbe7;
  transform: translateY(-1px);
}
.sr-opt.active {
  border-color: #7ea813;
  background: #f4ffe0;
  box-shadow: 0 0 0 2px rgba(200, 255, 61, 0.55);
}
.sr-opt-title {
  font-size: 15px;
  font-weight: 900;
  color: var(--ink-strong);
  margin-bottom: 4px;
}
.sr-opt-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--sub);
}
.sr-foot {
  display: flex;
  justify-content: flex-end;
}
</style>

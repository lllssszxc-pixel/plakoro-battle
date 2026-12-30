<script setup>
import { computed } from 'vue'
import { getMoveCooldownKey } from '../utils/evolution'
import { useI18n } from '../i18n'

const props = defineProps({
  open: { type: Boolean, default: false },
  targetFighter: { type: Object, default: null },
  moves: { type: Array, default: () => [] },
  cooldownMoveKey: { type: String, default: '' },
  rotated: { type: Boolean, default: false },
})

const emit = defineEmits(['select', 'skip'])
const { pickText } = useI18n()

function isOnCooldown(mv) {
  const key = getMoveCooldownKey(mv)
  return Boolean(key && key === props.cooldownMoveKey)
}

const hasSelectable = computed(() => props.moves.some((mv) => !isOnCooldown(mv)))
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && targetFighter" class="modal-backdrop">
      <div class="seal-card" :class="{ 'is-rotated': rotated }">
        <div class="seal-head">
          <span class="pill pill-seal">🔒 封鎖效果發動！</span>
          <h3>請選擇要封鎖「{{ pickText(targetFighter.name) }}」的 1 個招式</h3>
          <p>被封鎖的招式將於對手下次行動時無法使用；<strong>冷卻中的招式不可選擇</strong>。</p>
        </div>

        <div class="seal-list">
          <button
            v-for="mv in moves"
            :key="mv.code || mv.name"
            type="button"
            class="seal-move-btn"
            :class="{ 'is-cd': isOnCooldown(mv) }"
            :disabled="isOnCooldown(mv)"
            @click="emit('select', mv)"
          >
            <div class="sm-left">
              <strong>{{ mv.isEvolutionCard ? `✨ ${mv.name}` : mv.name }}</strong>
              <small v-if="mv.note">{{ mv.note }}</small>
            </div>
            <span v-if="isOnCooldown(mv)" class="cd-pill">冷卻中（不可封鎖）</span>
            <span v-else class="dmg-pill mono">{{ mv.isEvolutionCard ? '免費' : `${mv.damage} 傷` }}</span>
          </button>
        </div>

        <button v-if="!hasSelectable" type="button" class="btn btn-secondary" @click="emit('skip')">
          無可封鎖的招式，略過並結束回合
        </button>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.seal-card {
  width: 100%;
  max-width: 440px;
  background: rgba(252, 251, 248, 0.98);
  border: 2.5px solid #6b33a8;
  border-radius: 20px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 24px 60px rgba(20, 12, 42, 0.45);
}

.seal-card.is-rotated {
  transform: rotate(180deg);
}

.seal-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
}

.pill-seal {
  background: #6b33a8;
  color: #fff;
}

.seal-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
  color: var(--ink-strong);
}

.seal-head p {
  margin: 0;
  font-size: 12px;
  color: var(--sub);
  line-height: 1.5;
}

.seal-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.seal-move-btn {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1.5px solid var(--line-strong);
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  text-align: left;
  transition: border-color 0.12s ease, background 0.12s ease;
}

.seal-move-btn:hover:not(:disabled) {
  border-color: #6b33a8;
  background: #f3e8ff;
}

.seal-move-btn.is-cd {
  opacity: 0.5;
  background: #ecebe4;
  border-style: dashed;
  cursor: not-allowed;
}

.sm-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sm-left strong {
  font-size: 15px;
  font-weight: 900;
}

.sm-left small {
  font-size: 11px;
  color: var(--sub);
}

.cd-pill {
  font-size: 11px;
  font-weight: 900;
  color: #8c2f2f;
  background: #ffe1e1;
  padding: 3px 8px;
  border-radius: 999px;
  white-space: nowrap;
}

.dmg-pill {
  font-size: 13px;
  font-weight: 900;
  color: #b71c1c;
  white-space: nowrap;
}
</style>

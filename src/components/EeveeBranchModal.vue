<script setup>
import { useI18n } from '../i18n'
import FighterFigure from './FighterFigure.vue'
import TypeBadge from './TypeBadge.vue'

defineProps({
  open: { type: Boolean, default: false },
  branches: { type: Array, default: () => [] },
  actorLabel: { type: String, default: '' },
})

const emit = defineEmits(['select'])
const { pickText } = useI18n()
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open" class="modal-backdrop">
      <div class="modal-card branch-modal">
        <div class="bm-head">
          <span v-if="actorLabel" class="pill pill-dark">{{ actorLabel }}</span>
          <h3>✨ 伊布進化成功！請選擇進化分支</h3>
          <p>HP +30（上限 150）、能量骰 +1，並切換為該形態的屬性與招式卡：</p>
        </div>

        <div class="bm-grid">
          <button
            v-for="b in branches"
            :key="b.id"
            type="button"
            class="bm-card"
            @click="emit('select', b)"
          >
            <FighterFigure :fighter="{ ...b, name: { 'zh-TW': b.name } }" :size="68" />
            <strong class="bm-name">{{ b.name }}</strong>
            <div class="bm-badges">
              <TypeBadge :type-id="b.type" compact />
              <span class="pill pill-soft mono">HP {{ b.maxHp || 150 }}</span>
            </div>
            <div class="bm-moves">
              <span v-for="mv in (b.moves || []).slice(0, 4)" :key="mv.code || mv.name" class="bm-mv">
                {{ mv.name }}
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.branch-modal {
  width: min(640px, 100%);
  padding: clamp(16px, 3vw, 22px);
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-align: center;
  background: rgba(252, 251, 246, 0.98);
}
.bm-head h3 {
  margin: 6px 0 4px;
  font-size: 20px;
  font-weight: 900;
}
.bm-head p {
  margin: 0;
  font-size: 13px;
  color: var(--sub);
  font-weight: 600;
}
.bm-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.bm-card {
  border: 2px solid var(--line-strong);
  border-radius: 16px;
  padding: 12px 10px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}
.bm-card:hover {
  transform: translateY(-3px);
  border-color: #6b33a8;
  box-shadow: 0 10px 20px rgba(107, 51, 168, 0.18);
}
.bm-name {
  font-size: 16px;
  font-weight: 900;
}
.bm-badges {
  display: flex;
  gap: 4px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}
.bm-moves {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 3px;
}
.bm-mv {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 5px;
  border-radius: 6px;
  background: #f2f1e8;
}
@media (max-width: 520px) {
  .bm-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup>
import { computed } from 'vue'
import { findAnyFighterById } from '../utils/crossGen'
import { useI18n } from '../i18n'
import FighterFigure from './FighterFigure.vue'

const props = defineProps({
  label: { type: String, default: '對方陣容' },
  fighterIds: { type: Array, default: () => [] },
})

const { pickText } = useI18n()

const fighters = computed(() =>
  (props.fighterIds || [])
    .map((id) => findAnyFighterById(id))
    .filter(Boolean)
)
</script>

<template>
  <div v-if="fighters.length > 0" class="opp-roster-strip">
    <div class="ors-head">
      <span class="pill pill-dark">對方 6 隻陣容</span>
      <small>{{ label }}</small>
    </div>
    <div class="ors-grid">
      <div v-for="f in fighters" :key="f.id" class="ors-chip" :class="{ 'is-legacy': f.isLegacy }">
        <span v-if="f.isLegacy" class="leg-tag">舊</span>
        <FighterFigure :fighter="f" :size="34" />
        <span>{{ pickText(f.name) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.opp-roster-strip {
  background: linear-gradient(135deg, #eef6ff 0%, #fff6e8 100%);
  border: 1.5px solid #9ab9d9;
  border-radius: 14px;
  padding: 9px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ors-head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ors-head small {
  font-size: 12px;
  font-weight: 800;
  color: #2f4760;
}
.ors-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
}
.ors-chip {
  position: relative;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(31, 31, 29, 0.14);
  border-radius: 10px;
  padding: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-size: 10.5px;
  font-weight: 800;
  gap: 2px;
}
.ors-chip.is-legacy {
  border-color: #d4891c;
  background: linear-gradient(160deg, #fffaf0 0%, #ffeec8 100%);
}
.leg-tag {
  position: absolute;
  top: 2px;
  left: 3px;
  font-size: 8.5px;
  font-weight: 900;
  padding: 0 3px;
  border-radius: 4px;
  background: #8a4b00;
  color: #fff;
}
@media (max-width: 520px) {
  .ors-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

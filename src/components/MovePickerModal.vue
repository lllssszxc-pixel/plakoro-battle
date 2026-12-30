<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from '../i18n'
import { isEvoMoveLocked } from '../utils/evolution'
import FighterFigure from './FighterFigure.vue'
import TypeBadge from './TypeBadge.vue'
import MoveCardVisual from './MoveCardVisual.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  fighter: { type: Object, default: null },
  useEvoSet: { type: Boolean, default: false },
  baseMoves: { type: Array, default: () => [] },
  evo1Moves: { type: Array, default: () => [] },
  evo2Moves: { type: Array, default: () => [] },
  title: { type: String, default: '選擇招式卡' },
})

const emit = defineEmits([
  'close',
  'confirm',
  'update:useEvoSet',
  'toggle-base',
  'toggle-evo1',
  'toggle-evo2',
])

const { pickText } = useI18n()
const activeStage = ref(0) // 0: 基礎, 1: 一階, 2: 完全

watch(
  () => [props.open, props.fighter?.id],
  () => {
    activeStage.value = 0
  }
)

watch(
  () => props.useEvoSet,
  (val) => {
    if (!val && activeStage.value > 0) activeStage.value = 0
  }
)

const stageFighter = computed(() => {
  if (!props.fighter) return null
  if (activeStage.value === 1 && props.fighter.evolutionLine?.[0]) return props.fighter.evolutionLine[0]
  if (activeStage.value === 2 && props.fighter.evolutionLine?.[1]) return props.fighter.evolutionLine[1]
  return props.fighter
})

const stageMoves = computed(() => stageFighter.value?.moves || [])

const selectedIndices = computed(() => {
  if (activeStage.value === 1) return props.evo1Moves
  if (activeStage.value === 2) return props.evo2Moves
  return props.baseMoves
})

const nextStageName = computed(() => {
  if (!props.fighter?.evolutionLine) return ''
  if (activeStage.value === 0) return props.fighter.evolutionLine[0]?.name || ''
  if (activeStage.value === 1) return props.fighter.evolutionLine[1]?.name || ''
  return ''
})

function handleToggle(mIdx) {
  if (activeStage.value === 1) emit('toggle-evo1', mIdx)
  else if (activeStage.value === 2) emit('toggle-evo2', mIdx)
  else emit('toggle-base', mIdx)
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && fighter" class="modal-backdrop" @click.self="emit('confirm')">
      <div class="modal-card move-picker-modal">
        <!-- 頂部角色資訊與關閉 -->
        <div class="mp-head">
          <div class="mp-fighter-info">
            <FighterFigure :fighter="fighter" :size="54" />
            <div>
              <div class="mp-sub mono">{{ title }} · {{ fighter.code }}</div>
              <h3>{{ pickText(fighter.name) }}</h3>
              <div class="mp-badges">
                <TypeBadge :type-id="fighter.type" compact />
                <span class="weak-lbl">弱</span>
                <TypeBadge :type-id="fighter.weakness" compact />
              </div>
            </div>
          </div>
          <button type="button" class="mini-btn" @click="emit('close')">✕</button>
        </div>

        <!-- 進化套組切換 -->
        <div v-if="fighter.canEvolve" class="evo-toggle-box">
          <div class="evo-toggle-copy">
            <strong>是否使用進化套組？</strong>
            <small>全部招式（含 ESW）皆可選；只有「進化！」需開啟才能勾選，開啟後可切換分頁各選最多 4 張</small>
          </div>
          <div class="segmented">
            <button type="button" :class="{ active: !useEvoSet }" @click="emit('update:useEvoSet', false)">
              不使用
            </button>
            <button type="button" :class="{ active: useEvoSet }" @click="emit('update:useEvoSet', true)">
              使用進化套組
            </button>
          </div>
        </div>

        <!-- 進化階段分頁 -->
        <div v-if="fighter.canEvolve && useEvoSet" class="stage-tabs">
          <button
            type="button"
            class="stage-tab"
            :class="{ active: activeStage === 0 }"
            @click="activeStage = 0"
          >
            基礎「{{ pickText(fighter.name) }}」
            <span class="mono">{{ baseMoves.length }}/4</span>
          </button>
          <button
            v-if="fighter.evolutionLine?.[0]"
            type="button"
            class="stage-tab"
            :class="{ active: activeStage === 1 }"
            @click="activeStage = 1"
          >
            一階「{{ fighter.evolutionLine[0].name }}」
            <span class="mono">{{ evo1Moves.length }}/4</span>
          </button>
          <button
            v-if="fighter.evolutionLine?.[1]"
            type="button"
            class="stage-tab"
            :class="{ active: activeStage === 2 }"
            @click="activeStage = 2"
          >
            完全「{{ fighter.evolutionLine[1].name }}」
            <span class="mono">{{ evo2Moves.length }}/4</span>
          </button>
        </div>

        <!-- 官方圖鑑式 2:1 招式卡格線 -->
        <div class="mp-hint">
          點擊招式卡勾選或取消（目前階段已選 <strong>{{ selectedIndices.length }} / 4</strong> 張）：
        </div>

        <div class="mp-grid">
          <button
            v-for="(mv, mIdx) in stageMoves"
            :key="mv.code || mv.name"
            type="button"
            class="mp-card-btn"
            @click="handleToggle(mIdx)"
          >
            <span v-if="selectedIndices.includes(mIdx)" class="mp-selected-pill">✓ 已選</span>
            <MoveCardVisual
              :move="mv"
              :fighter="stageFighter"
              :next-stage-name="nextStageName"
              compact
              :selected="selectedIndices.includes(mIdx)"
              :locked="activeStage === 0 && isEvoMoveLocked(mv, useEvoSet)"
            />
          </button>
        </div>

        <!-- 底部確認列 -->
        <div class="mp-footer">
          <span class="mp-summary mono">
            基礎 {{ baseMoves.length }}/4
            <template v-if="fighter.canEvolve && useEvoSet">
              <template v-if="fighter.evolutionLine?.[0]"> · 一階 {{ evo1Moves.length }}/4</template>
              <template v-if="fighter.evolutionLine?.[1]"> · 完全 {{ evo2Moves.length }}/4</template>
            </template>
          </span>
          <button type="button" class="btn btn-lime" @click="emit('confirm')">
            ✓ 確認招式並收合
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.move-picker-modal {
  width: min(920px, 100%);
  max-width: min(920px, 100%);
  max-height: min(90vh, 90dvh);
  padding: clamp(12px, 2.5vw, 18px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  background: rgba(250, 250, 246, 0.98);
}

.mp-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.mp-fighter-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mp-sub {
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
}

.mp-fighter-info h3 {
  margin: 2px 0 4px;
  font-size: clamp(17px, 3vw, 21px);
  font-weight: 900;
}

.mp-badges {
  display: flex;
  align-items: center;
  gap: 5px;
}

.weak-lbl {
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
}

.mini-btn {
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(232, 230, 222, 0.95);
  font-size: 13px;
  font-weight: 900;
}

.evo-toggle-box {
  background: linear-gradient(135deg, #f6efff 0%, #fffbe8 100%);
  border: 1.5px solid #9a6cd4;
  border-radius: 12px;
  padding: 9px 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.evo-toggle-copy {
  display: flex;
  flex-direction: column;
  font-size: 12.5px;
  color: #3d2163;
}

.evo-toggle-copy small {
  font-size: 11px;
  color: #5c3a85;
}

.stage-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.stage-tab {
  padding: 7px 12px;
  border-radius: 10px;
  background: #eceae2;
  border: 1.5px solid var(--line-strong);
  font-size: 12.5px;
  font-weight: 800;
  color: var(--sub);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.stage-tab.active {
  background: #5b22a3;
  border-color: #3d1273;
  color: #ffffff;
}

.mp-hint {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--sub);
}

.mp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 14px 12px;
  padding-top: 8px;
}

.mp-card-btn {
  position: relative;
  padding: 0;
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  border-radius: 12px;
  transition: transform 0.12s ease;
}

.mp-selected-pill {
  position: absolute;
  top: -8px;
  right: 10px;
  background: #c8ff3d;
  color: #162400;
  font-size: 10.5px;
  font-weight: 900;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1.5px solid #162400;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  z-index: 8;
  pointer-events: none;
}

.mp-card-btn:hover {
  transform: translateY(-2px);
}

.mp-card-btn:active {
  transform: scale(0.985);
}

.mp-footer {
  position: sticky;
  bottom: -1px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
  padding: 10px 4px 2px;
  background: rgba(250, 250, 246, 0.96);
  border-top: 1.5px solid var(--line);
  z-index: 10;
}

.mp-summary {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--ink-strong);
}

@media (max-width: 560px) {
  .mp-grid {
    grid-template-columns: 1fr;
  }
  .mp-footer {
    justify-content: center;
  }
  .mp-footer .btn {
    width: 100%;
  }
}
</style>

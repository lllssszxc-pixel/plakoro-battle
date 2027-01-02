<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from '../i18n'
import { isEvoMoveLocked } from '../utils/evolution'
import {
  calculateExactMoveSuccessRate,
  calculateEvolutionSuccessRate,
  createOptimalDiceSet,
} from '../utils/virtualDice'
import FighterFigure from './FighterFigure.vue'
import TypeBadge from './TypeBadge.vue'
import MoveCardVisual from './MoveCardVisual.vue'
import EnergyDiceInlineEditor from './EnergyDiceInlineEditor.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  fighter: { type: Object, default: null },
  useEvoSet: { type: Boolean, default: false },
  baseMoves: { type: Array, default: () => [] },
  evo1Moves: { type: Array, default: () => [] },
  evo2Moves: { type: Array, default: () => [] },
  evoBranchMoves: { type: Object, default: () => ({}) },
  title: { type: String, default: '選擇招式卡' },
  showEnergyDice: { type: Boolean, default: false },
  energyDice: { type: Array, default: () => [] },
  diceMode: { type: String, default: 'optimal' },
})

const emit = defineEmits([
  'close',
  'confirm',
  'update:useEvoSet',
  'update:energyDice',
  'update:diceMode',
  'toggle-base',
  'toggle-evo1',
  'toggle-evo2',
  'toggle-branch',
])

const { pickText } = useI18n()
const activeStage = ref(0) // 0: 基礎, 1: 一階, 2: 完全
const activeBranchId = ref('') // 跨世代伊布專用：'' 為基礎，否則為 legacy-134 / legacy-135 / legacy-136

const isBranchMode = computed(() =>
  Boolean(props.fighter?.isEeveeBranch && props.fighter?.evolutionBranches?.length)
)

const activeBranch = computed(() => {
  if (!isBranchMode.value || !activeBranchId.value) return null
  return (props.fighter.evolutionBranches || []).find((b) => b.id === activeBranchId.value) || null
})

watch(
  () => [props.open, props.fighter?.id],
  () => {
    activeStage.value = 0
    activeBranchId.value = ''
  }
)

watch(
  () => props.useEvoSet,
  (val) => {
    if (!val) {
      if (activeStage.value > 0) activeStage.value = 0
      activeBranchId.value = ''
    }
  }
)

function branchSelectedIndices(branch) {
  if (!branch) return []
  const arr = props.evoBranchMoves?.[branch.id]
  if (Array.isArray(arr)) return arr
  return [0, 1, 2, 3].filter((i) => i < (branch.moves?.length || 0))
}

const stageFighter = computed(() => {
  if (!props.fighter) return null
  if (activeBranch.value) {
    return {
      ...props.fighter,
      ...activeBranch.value,
      name: { 'zh-TW': activeBranch.value.name, en: activeBranch.value.name, ja: activeBranch.value.name },
    }
  }
  if (activeStage.value === 1 && props.fighter.evolutionLine?.[0]) return props.fighter.evolutionLine[0]
  if (activeStage.value === 2 && props.fighter.evolutionLine?.[1]) return props.fighter.evolutionLine[1]
  return props.fighter
})

const stageMoves = computed(() => stageFighter.value?.moves || [])

const selectedIndices = computed(() => {
  if (activeBranch.value) return branchSelectedIndices(activeBranch.value)
  if (activeStage.value === 1) return props.evo1Moves
  if (activeStage.value === 2) return props.evo2Moves
  return props.baseMoves
})

const baseSelectedMoveObjects = computed(() =>
  props.fighter ? props.baseMoves.map((i) => props.fighter.moves[i]).filter(Boolean) : []
)

const effectiveDice = computed(() => {
  if (props.energyDice && props.energyDice.length >= 3) return props.energyDice.slice(0, 3)
  if (!props.fighter) return []
  return createOptimalDiceSet(props.fighter, baseSelectedMoveObjects.value, 3)
})

function probForMove(mv) {
  if (!mv) return { rate: 0, percent: '0%', successOutcomes: 0, totalOutcomes: 1, isFree: false, isEvoDie: false }
  if (mv.isEvolutionCard) {
    return { ...calculateEvolutionSuccessRate(), isFree: false, isEvoDie: true }
  }
  if (!mv.cost || mv.cost.length === 0) {
    return { rate: 1, percent: '100%', successOutcomes: 1, totalOutcomes: 1, isFree: true, isEvoDie: false }
  }
  const r = calculateExactMoveSuccessRate(effectiveDice.value, mv.cost)
  return { ...r, isFree: false, isEvoDie: false }
}

function probTierClass(rate) {
  if (rate >= 0.7) return 'prob-high'
  if (rate >= 0.4) return 'prob-mid'
  return 'prob-low'
}

const nextStageName = computed(() => {
  if (isBranchMode.value) {
    if (!activeBranchId.value) {
      return props.fighter.evolutionBranches.map((b) => b.name).join('／')
    }
    return ''
  }
  if (!props.fighter?.evolutionLine) return ''
  if (activeStage.value === 0) return props.fighter.evolutionLine[0]?.name || ''
  if (activeStage.value === 1) return props.fighter.evolutionLine[1]?.name || ''
  return ''
})

const maxStageMoves = computed(() => Math.min(4, stageMoves.value.length))
const isCurrentIncomplete = computed(() => selectedIndices.value.length < maxStageMoves.value)
const hasAnyIncomplete = computed(() => {
  if (!props.fighter) return false
  if (props.baseMoves.length < Math.min(4, props.fighter.moves.length)) return true
  if (props.fighter.canEvolve && props.useEvoSet) {
    if (isBranchMode.value) {
      return props.fighter.evolutionBranches.some(
        (b) => branchSelectedIndices(b).length < Math.min(4, b.moves?.length || 0)
      )
    }
    if (props.fighter.evolutionLine?.[0] && props.evo1Moves.length < Math.min(4, props.fighter.evolutionLine[0].moves.length)) return true
    if (props.fighter.evolutionLine?.[1] && props.evo2Moves.length < Math.min(4, props.fighter.evolutionLine[1].moves.length)) return true
  }
  return false
})

function handleToggle(mIdx) {
  if (activeBranch.value) {
    emit('toggle-branch', activeBranch.value.id, mIdx)
    return
  }
  if (activeStage.value === 1) emit('toggle-evo1', mIdx)
  else if (activeStage.value === 2) emit('toggle-evo2', mIdx)
  else emit('toggle-base', mIdx)
}

function handleBackdropClick() {
  if (!hasAnyIncomplete.value) emit('confirm')
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && fighter" class="modal-backdrop" @click.self="handleBackdropClick">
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

        <!-- 虛擬骰：能量骰配置移至選擇招式視窗上方 -->
        <EnergyDiceInlineEditor
          v-if="showEnergyDice"
          :fighter="fighter"
          :selected-moves="baseSelectedMoveObjects"
          :dice-list="effectiveDice"
          :dice-mode="diceMode"
          @update:dice-mode="(v) => emit('update:diceMode', v)"
          @update:dice-list="(v) => emit('update:energyDice', v)"
        />

        <!-- 進化套組切換 -->
        <div v-if="fighter.canEvolve" class="evo-toggle-box">
          <div class="evo-toggle-copy">
            <strong>是否使用進化套組？</strong>
            <small v-if="fighter.isEeveeBranch">跨世代專屬！開啟後可勾選「進化！」，對戰進化成功時可自由選擇水伊布／雷伊布／火伊布！</small>
            <small v-else>全部招式（含 ESW）皆可選；只有「進化！」需開啟才能勾選，開啟後可切換分頁各選最多 4 張</small>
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

        <!-- 進化階段／分支分頁 -->
        <div v-if="fighter.canEvolve && useEvoSet" class="stage-tabs">
          <template v-if="isBranchMode">
            <button
              type="button"
              class="stage-tab"
              :class="{ active: !activeBranchId }"
              @click="activeBranchId = ''"
            >
              基礎「{{ pickText(fighter.name) }}」
              <span class="mono">{{ baseMoves.length }}/4</span>
            </button>
            <button
              v-for="b in fighter.evolutionBranches"
              :key="b.id"
              type="button"
              class="stage-tab"
              :class="{ active: activeBranchId === b.id }"
              @click="activeBranchId = b.id"
            >
              分支「{{ b.name }}」
              <span class="mono">{{ branchSelectedIndices(b).length }}/4</span>
            </button>
          </template>
          <template v-else>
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
          </template>
        </div>

        <!-- 官方圖鑑式 2:1 招式卡格線 -->
        <div class="mp-hint" :class="{ 'is-warn': isCurrentIncomplete }">
          <template v-if="isCurrentIncomplete">
            ⚠️ 目前階段僅選 <strong>{{ selectedIndices.length }} / {{ maxStageMoves }}</strong> 張招式卡！請補滿 {{ maxStageMoves }} 張以免進入對戰少招。
          </template>
          <template v-else>
            點擊招式卡勾選或取消（目前階段已選 <strong>{{ selectedIndices.length }} / {{ maxStageMoves }}</strong> 張）：
          </template>
        </div>

        <div class="mp-grid">
          <div v-for="(mv, mIdx) in stageMoves" :key="mv.code || mv.name" class="mp-card-slot">
            <button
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
                :locked="!activeBranchId && activeStage === 0 && isEvoMoveLocked(mv, useEvoSet)"
              />
            </button>

            <!-- 每個招式圖案下方顯示依配置能量骰（或進化骰 4/6）精確計算的發動機率 -->
            <div
              v-if="showEnergyDice"
              class="mp-prob-bar"
              :class="probForMove(mv).isEvoDie ? 'prob-evo' : probTierClass(probForMove(mv).rate)"
            >
              <span class="prob-lbl">
                {{
                  probForMove(mv).isEvoDie
                    ? '進化骰（無關能量骰）'
                    : probForMove(mv).isFree
                      ? '免費發動率'
                      : activeBranchId || activeStage > 0
                        ? '發動率（基礎3骰）'
                        : '發動率（3骰）'
                }}
              </span>
              <strong class="mono prob-val">
                {{ probForMove(mv).percent }}
                <small v-if="!probForMove(mv).isFree" class="prob-frac">
                  ({{ probForMove(mv).successOutcomes }}/{{ probForMove(mv).totalOutcomes }})
                </small>
              </strong>
            </div>
          </div>
        </div>

        <!-- 底部確認列 -->
        <div class="mp-footer">
          <span class="mp-summary mono" :class="{ 'is-warn': hasAnyIncomplete }">
            基礎 {{ baseMoves.length }}/{{ Math.min(4, fighter.moves.length) }}
            <template v-if="fighter.canEvolve && useEvoSet">
              <template v-if="isBranchMode">
                <template v-for="b in fighter.evolutionBranches" :key="b.id">
                  · {{ b.name }} {{ branchSelectedIndices(b).length }}/4
                </template>
              </template>
              <template v-else>
                <template v-if="fighter.evolutionLine?.[0]"> · 一階 {{ evo1Moves.length }}/4</template>
                <template v-if="fighter.evolutionLine?.[1]"> · 完全 {{ evo2Moves.length }}/4</template>
              </template>
            </template>
            <template v-if="hasAnyIncomplete">（未選滿4招）</template>
          </span>
          <button type="button" class="btn btn-lime" @click="emit('confirm')">
            {{ showEnergyDice ? '✓ 確認招式與能量骰' : '✓ 確認招式並收合' }}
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

.mp-card-slot {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.mp-card-btn {
  position: relative;
  width: 100%;
  padding: 0;
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  border-radius: 12px;
  transition: transform 0.12s ease;
}

.mp-prob-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 10px;
  border-radius: 9px;
  border: 1.5px solid var(--line-strong);
  font-size: 11.5px;
  line-height: 1.2;
}

.mp-prob-bar .prob-lbl {
  font-weight: 800;
  opacity: 0.9;
}

.mp-prob-bar .prob-val {
  font-weight: 900;
  font-size: 12.5px;
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  white-space: nowrap;
}

.mp-prob-bar .prob-frac {
  font-size: 10px;
  font-weight: 700;
  opacity: 0.8;
}

.mp-prob-bar.prob-high {
  background: linear-gradient(90deg, #e8fbe9 0%, #d4f7d7 100%);
  border-color: #2f9b49;
  color: #135524;
}

.mp-prob-bar.prob-mid {
  background: linear-gradient(90deg, #fff8df 0%, #ffefc0 100%);
  border-color: #c98a10;
  color: #6b4300;
}

.mp-prob-bar.prob-low {
  background: linear-gradient(90deg, #ffecea 0%, #ffd8d4 100%);
  border-color: #d1483a;
  color: #7c1f16;
}

.mp-prob-bar.prob-evo {
  background: linear-gradient(90deg, #f5eaff 0%, #e6d1ff 100%);
  border-color: #8442cc;
  color: #421475;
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

.mp-hint.is-warn {
  background: #fff3d6;
  border: 1.5px solid #d98200;
  color: #7a3e00;
  padding: 6px 10px;
  border-radius: 9px;
}

.mp-summary {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--ink-strong);
}

.mp-summary.is-warn {
  color: #b45309;
}

@media (max-width: 560px) {
  .mp-grid {
    grid-template-columns: 1fr;
  }
  .mp-prob-bar {
    padding: 4px 8px;
    font-size: 11px;
  }
  .mp-prob-bar .prob-val {
    font-size: 12px;
  }
  .mp-footer {
    justify-content: center;
  }
  .mp-footer .btn {
    width: 100%;
  }
}
</style>

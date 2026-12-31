<script setup>
import { computed, ref, watch } from 'vue'
import { ORIENTATIONS } from '../data/fighters'
import { getMoveMultiRollInfo } from '../utils/virtualDice'
import MoveCardVisual from './MoveCardVisual.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  move: { type: Object, default: null },
  fighter: { type: Object, default: null },
  rotated: { type: Boolean, default: false },
  nextStageName: { type: String, default: '' },
  virtualMode: { type: Boolean, default: false },
})

const emit = defineEmits(['fail', 'evolve-success', 'select-orientation', 'cancel', 'confirm-use'])

const isEvoCard = computed(() => Boolean(props.move?.isEvolutionCard))
const multiRollInfo = computed(() => getMoveMultiRollInfo(props.move))
const isFixedMultiRoll = computed(() => !props.virtualMode && !isEvoCard.value && multiRollInfo.value?.kind === 'fixed-count' && multiRollInfo.value.totalRolls > 1)
const multiCountOptions = computed(() => {
  const n = multiRollInfo.value?.totalRolls || 0
  return Array.from({ length: n + 1 }, (_, i) => i)
})

function handleSelectMultiHits(hits) {
  const mr = multiRollInfo.value
  if (!mr) return
  const baseOrient = hits > 0
    ? ORIENTATIONS.find((o) => o.key === 'stand') || ORIENTATIONS[0]
    : ORIENTATIONS.find((o) => o.key === 'upside') || ORIENTATIONS[1]
  emit('select-orientation', {
    ...baseOrient,
    label: `擲 ${mr.totalRolls} 次・成功 ${hits} 次`,
    multiHits: hits,
    multiTotalRolls: mr.totalRolls,
    multiBonusDamage: hits * mr.bonusPerHit,
    extraMultiBonusDamage: hits > 1 ? (hits - 1) * mr.bonusPerHit : 0,
  })
}

const evoStep = ref('initial') // 'initial' | 'success-roll'

watch(
  () => [props.open, props.move],
  () => {
    evoStep.value = 'initial'
  }
)

function handleEvoSuccessClick() {
  evoStep.value = 'success-roll'
}

function handleEvoSuccessOrient(o) {
  const extraTurn = o.key === 'stand'
  evoStep.value = 'initial'
  emit('evolve-success', { orient: o, extraTurn })
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && move && fighter" class="modal-backdrop" @click.self="evoStep === 'initial' ? emit('cancel') : null">
      <div class="move-zoom-shell" :class="{ 'is-rotated': rotated }">
        <!-- 共用官方 2:1 Plakoro 招式卡樣式 -->
        <MoveCardVisual
          :move="move"
          :fighter="fighter"
          :next-stage-name="nextStageName"
        />

        <!-- 虛擬骰模式：僅保留確定使用此招式與重新選擇招式兩個選項 -->
        <div v-if="virtualMode" class="action-panel virtual-actions">
          <button
            id="btn-virtual-confirm-move"
            type="button"
            class="btn btn-lime evolve-cta"
            @click="emit('confirm-use')"
          >
            🎲 確定使用此招式
          </button>
          <button
            id="btn-move-reselect"
            type="button"
            class="btn btn-secondary reselect-btn"
            @click="emit('cancel')"
          >
            重新選擇招式
          </button>
        </div>

        <!-- 官方「進化！」招式卡專用兩段式判定介面 -->
        <div v-else-if="isEvoCard && evoStep === 'initial'" class="action-panel">
          <button
            id="btn-evolve-success"
            type="button"
            class="btn btn-lime evolve-cta"
            @click="handleEvoSuccessClick"
          >
            ✨ 擲出進化符號！進化成功（HP +30、能量骰 +1）
          </button>

          <div class="orient-section">
            <div class="orient-title">若未擲出進化符號，請點選角色骰方向（部分方向可再進行一回合）：</div>
            <div class="orient-grid">
              <button
                v-for="o in ORIENTATIONS"
                :key="o.key"
                type="button"
                class="orient-btn"
                @click="emit('select-orientation', o)"
              >
                <img :src="o.icon" :alt="o.label" class="orient-icon" />
                <span class="orient-name">{{ o.label }}</span>
                <span class="orient-effect">
                  {{ move.orientations?.[o.key] || '進化失敗（結束回合）' }}
                </span>
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-secondary reselect-btn" @click="emit('cancel')">
            重新選擇招式
          </button>
        </div>

        <!-- 進化成功後：再選擇角色骰方向判定是否再行動一回合 -->
        <div v-else-if="isEvoCard && evoStep === 'success-roll'" class="action-panel">
          <div class="evo-success-banner">
            🎉 進化成功！即將進化為 <strong>{{ nextStageName || '下一階段' }}</strong>（HP +30、能量骰 +1）<br />
            <span>請接著點選剛才擲出的「角色骰方向」：若是<strong>站立（正立）</strong>可再進行一回合！</span>
          </div>

          <div class="orient-section">
            <div class="orient-grid">
              <button
                v-for="o in ORIENTATIONS"
                :key="o.key"
                type="button"
                class="orient-btn"
                :class="{ 'is-stand-bonus': o.key === 'stand' }"
                @click="handleEvoSuccessOrient(o)"
              >
                <img :src="o.icon" :alt="o.label" class="orient-icon" />
                <span class="orient-name">{{ o.label }}</span>
                <span class="orient-effect">
                  {{ o.key === 'stand' ? '再進行一個回合！' : '完成進化（結束回合）' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- 實體骰：固定次數多次擲角色骰招式（如快龍「颶風之尾」擲 3 次） -->
        <div v-else-if="isFixedMultiRoll" class="action-panel">
          <button
            id="btn-move-fail"
            type="button"
            class="btn fail-btn"
            @click="emit('fail')"
          >
            能量不夠，招式失敗（直接結束回合）
          </button>

          <div class="orient-section">
            <div class="orient-title">
              本招式需擲角色骰 <strong>{{ multiRollInfo.totalRolls }} 次</strong>（每成功一次傷害 +{{ multiRollInfo.bonusPerHit }}），請選擇實際成功次數：
            </div>
            <div class="orient-grid">
              <button
                v-for="hits in multiCountOptions"
                :key="hits"
                type="button"
                class="orient-btn"
                :class="{ 'is-stand-bonus': hits > 0 }"
                @click="handleSelectMultiHits(hits)"
              >
                <span class="orient-name">成功 {{ hits }} / {{ multiRollInfo.totalRolls }} 次</span>
                <span class="orient-effect">
                  {{ hits === 0 ? `僅基礎傷害 ${move.damage}` : `傷害 +${hits * multiRollInfo.bonusPerHit}（合計 ${move.damage + hits * multiRollInfo.bonusPerHit}）` }}
                </span>
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-secondary reselect-btn" @click="emit('cancel')">
            重新選擇招式
          </button>
        </div>

        <!-- 一般招式卡三個選項 -->
        <div v-else class="action-panel">
          <button
            id="btn-move-fail"
            type="button"
            class="btn fail-btn"
            @click="emit('fail')"
          >
            能量不夠，招式失敗（直接結束回合）
          </button>

          <div class="orient-section">
            <div class="orient-title">請點選實際擲出的角色骰方向：</div>
            <div class="orient-grid">
              <button
                v-for="o in ORIENTATIONS"
                :key="o.key"
                type="button"
                class="orient-btn"
                @click="emit('select-orientation', o)"
              >
                <img :src="o.icon" :alt="o.label" class="orient-icon" />
                <span class="orient-name">{{ o.label }}</span>
                <span class="orient-effect">
                  {{ move.orientations?.[o.key] || '僅基礎傷害' }}
                </span>
              </button>
            </div>
          </div>

          <button
            id="btn-move-reselect"
            type="button"
            class="btn btn-secondary reselect-btn"
            @click="emit('cancel')"
          >
            重新選擇招式
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.move-zoom-shell {
  width: 100%;
  max-width: min(560px, 100%);
  max-height: min(92vh, 92dvh);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: clamp(10px, 2.5vw, 14px);
  border-radius: 20px;
  background: rgba(250, 250, 246, 0.97);
  box-shadow: 0 22px 60px rgba(10, 18, 28, 0.42);
}
.move-zoom-shell.is-rotated {
  transform: rotate(180deg);
}

.action-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.evolve-cta {
  width: 100%;
  font-size: 14px;
}
.evo-success-banner {
  background: linear-gradient(135deg, #e7ff99 0%, #eadbff 100%);
  border: 2px solid #6b33a8;
  border-radius: 12px;
  padding: 10px 12px;
  text-align: center;
  font-size: 13px;
  font-weight: 800;
  color: #2f1452;
  line-height: 1.5;
}
.evo-success-banner span {
  font-size: 12px;
  font-weight: 700;
}
.fail-btn {
  width: 100%;
  background: #ffe1e1;
  color: #9e1b1b;
  border: 1.5px solid #e69e9e;
  font-size: 13.5px;
  font-weight: 900;
}
.orient-title {
  font-size: 12px;
  font-weight: 800;
  color: var(--sub);
  margin-bottom: 6px;
  text-align: center;
}
.orient-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.orient-btn {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
  transition: transform 0.12s ease, border-color 0.12s ease, background 0.12s ease;
}
.orient-btn:hover {
  border-color: var(--ink-strong);
  background: var(--accent);
  transform: translateY(-1px);
}
.orient-btn.is-stand-bonus {
  border-color: #6b33a8;
  background: linear-gradient(155deg, #fffbe8 0%, #e7ff99 100%);
}
.orient-icon {
  width: 34px;
  height: 34px;
  object-fit: contain;
}
.orient-name {
  font-size: 11.5px;
  font-weight: 900;
  color: var(--ink-strong);
}
.orient-effect {
  font-size: 10.5px;
  line-height: 1.3;
  font-weight: 700;
  color: #3a5400;
}
.reselect-btn {
  width: 100%;
}
@media (max-width: 480px) {
  .orient-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

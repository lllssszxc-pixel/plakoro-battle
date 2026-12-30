<script setup>
import { ref, watch, computed } from 'vue'
import { getType } from '../data/types'
import {
  CONVEX_TYPES,
  CONCAVE_TYPES,
  ENERGY_TYPES,
  createOptimalDiceSet,
  cloneDiceList,
} from '../utils/virtualDice'
import { useI18n } from '../i18n'
import { assetUrl } from '../utils/assetUrl'
import FighterFigure from './FighterFigure.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  fighter: { type: Object, default: null },
  selectedMoves: { type: Array, default: () => [] },
  diceList: { type: Array, default: () => [] },
  count: { type: Number, default: 3 },
  mode: { type: String, default: 'optimal' }, // 'optimal' | 'custom'
  title: { type: String, default: '配置能量骰' },
  subtitle: { type: String, default: '預設 3 顆能量骰；每顆皆含公面、母面、單屬性晶片×2、雙屬性晶片×2。' },
  confirmLabel: { type: String, default: '✓ 確認能量骰配置' },
  allowClose: { type: Boolean, default: true },
})

const emit = defineEmits(['close', 'confirm'])
const { pickText } = useI18n()

const localMode = ref('optimal')
const localDice = ref([])

function initFromProps() {
  localMode.value = props.mode === 'custom' ? 'custom' : 'optimal'
  if (props.diceList && props.diceList.length === props.count) {
    localDice.value = cloneDiceList(props.diceList)
  } else {
    localDice.value = createOptimalDiceSet(props.fighter, props.selectedMoves, props.count)
  }
}

watch(
  () => [props.open, props.fighter?.id, props.count],
  ([open]) => {
    if (open) initFromProps()
  },
  { immediate: true }
)

function applyOptimal() {
  localMode.value = 'optimal'
  localDice.value = createOptimalDiceSet(props.fighter, props.selectedMoves, props.count)
}

function switchCustom() {
  localMode.value = 'custom'
}

const typeLabel = (id) => pickText(getType(id).label)

const primaryBadge = computed(() => (props.fighter ? getType(props.fighter.type) : null))

function confirm() {
  emit('confirm', {
    mode: localMode.value,
    dice: cloneDiceList(localDice.value),
  })
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && fighter" class="modal-backdrop" @click.self="allowClose ? emit('close') : null">
      <div class="modal-card dice-cfg-modal">
        <div class="dc-head">
          <div class="dc-fighter">
            <FighterFigure :fighter="fighter" :size="48" />
            <div>
              <div class="dc-eyebrow mono">{{ title }} · 共 {{ count }} 顆</div>
              <h3>{{ pickText(fighter.name) }}</h3>
              <p class="dc-sub">{{ subtitle }}</p>
            </div>
          </div>
          <button v-if="allowClose" type="button" class="mini-close" @click="emit('close')">✕</button>
        </div>

        <div class="dc-mode-bar">
          <div class="segmented">
            <button type="button" :class="{ active: localMode === 'optimal' }" @click="applyOptimal">
              ⚡ 最佳配置（純{{ primaryBadge ? pickText(primaryBadge.label) : '' }}屬性）
            </button>
            <button type="button" :class="{ active: localMode === 'custom' }" @click="switchCustom">
              🛠 自定義配置
            </button>
          </div>
          <button v-if="localMode === 'custom'" type="button" class="mini-btn" @click="applyOptimal">
            重設為最佳配置
          </button>
        </div>

        <div class="dc-dice-list">
          <article v-for="(die, di) in localDice" :key="die.id || di" class="die-card">
            <div class="die-card-head">
              <strong class="mono">能量骰 #{{ di + 1 }}</strong>
              <div class="die-preview-strip">
                <span class="face-mini" title="公面">
                  <img :src="assetUrl(`images/ui/type-${die.male}.webp`)" :alt="die.male" />
                </span>
                <span class="face-mini" title="母面">
                  <img :src="assetUrl(`images/ui/type-${die.female}.webp`)" :alt="die.female" />
                </span>
                <span class="face-mini" title="單晶片1">
                  <img :src="assetUrl(`images/ui/type-${die.single1}.webp`)" :alt="die.single1" />
                </span>
                <span class="face-mini" title="單晶片2">
                  <img :src="assetUrl(`images/ui/type-${die.single2}.webp`)" :alt="die.single2" />
                </span>
                <span class="face-mini dual" title="雙晶片1">
                  <img :src="assetUrl(`images/ui/type-${die.dual1[0]}.webp`)" :alt="die.dual1[0]" />
                  <img :src="assetUrl(`images/ui/type-${die.dual1[1]}.webp`)" :alt="die.dual1[1]" />
                </span>
                <span class="face-mini dual" title="雙晶片2">
                  <img :src="assetUrl(`images/ui/type-${die.dual2[0]}.webp`)" :alt="die.dual2[0]" />
                  <img :src="assetUrl(`images/ui/type-${die.dual2[1]}.webp`)" :alt="die.dual2[1]" />
                </span>
              </div>
            </div>

            <div class="die-faces-grid">
              <!-- 公面（固定凸面） -->
              <label class="face-row">
                <span class="face-lbl">公面（凸）</span>
                <select v-model="die.male" :disabled="localMode === 'optimal'" class="face-sel">
                  <option v-for="tid in CONVEX_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                </select>
              </label>

              <!-- 母面（固定凹面） -->
              <label class="face-row">
                <span class="face-lbl">母面（凹）</span>
                <select v-model="die.female" :disabled="localMode === 'optimal'" class="face-sel">
                  <option v-for="tid in CONCAVE_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                </select>
              </label>

              <!-- 單屬性晶片面 * 2 -->
              <label class="face-row">
                <span class="face-lbl">單屬性晶片 1</span>
                <select v-model="die.single1" :disabled="localMode === 'optimal'" class="face-sel">
                  <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                </select>
              </label>

              <label class="face-row">
                <span class="face-lbl">單屬性晶片 2</span>
                <select v-model="die.single2" :disabled="localMode === 'optimal'" class="face-sel">
                  <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                </select>
              </label>

              <!-- 雙屬性晶片面 * 2 -->
              <div class="face-row dual-row">
                <span class="face-lbl">雙屬性晶片 1</span>
                <div class="dual-selects">
                  <select v-model="die.dual1[0]" :disabled="localMode === 'optimal'" class="face-sel">
                    <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                  </select>
                  <span class="dual-plus">+</span>
                  <select v-model="die.dual1[1]" :disabled="localMode === 'optimal'" class="face-sel">
                    <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                  </select>
                </div>
              </div>

              <div class="face-row dual-row">
                <span class="face-lbl">雙屬性晶片 2</span>
                <div class="dual-selects">
                  <select v-model="die.dual2[0]" :disabled="localMode === 'optimal'" class="face-sel">
                    <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                  </select>
                  <span class="dual-plus">+</span>
                  <select v-model="die.dual2[1]" :disabled="localMode === 'optimal'" class="face-sel">
                    <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
                  </select>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div class="dc-footer">
          <button v-if="allowClose" type="button" class="btn btn-secondary" @click="emit('close')">取消</button>
          <button type="button" class="btn btn-lime" @click="confirm">{{ confirmLabel }}</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.dice-cfg-modal {
  width: min(820px, 100%);
  max-width: min(820px, 100%);
  max-height: min(90vh, 90dvh);
  padding: clamp(12px, 2.5vw, 18px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  background: rgba(250, 250, 246, 0.98);
}

.dc-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.dc-fighter {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dc-eyebrow {
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
}

.dc-fighter h3 {
  margin: 2px 0;
  font-size: 19px;
  font-weight: 900;
}

.dc-sub {
  margin: 0;
  font-size: 12px;
  color: var(--sub);
}

.mini-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--line);
  font-size: 14px;
  font-weight: 900;
  flex-shrink: 0;
}

.dc-mode-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mini-btn {
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(232, 230, 222, 0.95);
  font-size: 12px;
  font-weight: 800;
}

.dc-dice-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 10px;
}

.die-card {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.die-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.die-preview-strip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.face-mini {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: #f0eee8;
  border: 1px solid var(--line-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px;
}

.face-mini img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.face-mini.dual {
  width: 30px;
  gap: 1px;
  background: #eef6ff;
  border-color: #8ebae0;
}

.face-mini.dual img {
  width: 13px;
  height: 13px;
}

.die-faces-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.face-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
}

.face-lbl {
  font-weight: 800;
  color: var(--sub);
  white-space: nowrap;
}

.face-sel {
  padding: 4px 6px;
  border-radius: 7px;
  border: 1.5px solid var(--line-strong);
  background: #fff;
  font-size: 12px;
  font-weight: 700;
  min-width: 68px;
}

.face-sel:disabled {
  background: #f2f1ec;
  color: #5a5a55;
}

.dual-selects {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dual-plus {
  font-weight: 900;
  color: var(--sub);
}

.dc-footer {
  position: sticky;
  bottom: -1px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 10px;
  background: rgba(250, 250, 246, 0.96);
  border-top: 1.5px solid var(--line);
}
</style>

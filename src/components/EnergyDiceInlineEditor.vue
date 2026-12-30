<script setup>
import { ref, computed, watch } from 'vue'
import { getType } from '../data/types'
import {
  CONVEX_TYPES,
  CONCAVE_TYPES,
  ENERGY_TYPES,
  isEnergyType,
  createOptimalDiceSet,
  cloneDiceList,
} from '../utils/virtualDice'
import { useI18n } from '../i18n'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  fighter: { type: Object, default: null },
  selectedMoves: { type: Array, default: () => [] },
  diceList: { type: Array, default: () => [] },
  diceMode: { type: String, default: 'optimal' }, // 'optimal' | 'custom'
})

const emit = defineEmits(['update:diceMode', 'update:diceList'])
const { pickText } = useI18n()

const expanded = ref(false)
const localDice = ref([])

function syncFromProps() {
  if (props.diceList && props.diceList.length >= 3) {
    localDice.value = cloneDiceList(props.diceList.slice(0, 3))
  } else if (props.fighter) {
    localDice.value = createOptimalDiceSet(props.fighter, props.selectedMoves, 3)
  } else {
    localDice.value = []
  }
}

watch(
  () => [props.fighter?.id, props.diceList],
  () => {
    syncFromProps()
  },
  { immediate: true, deep: false }
)

watch(
  () => props.diceMode,
  (m) => {
    if (m === 'custom') expanded.value = true
  }
)

const primaryBadge = computed(() => (props.fighter ? getType(props.fighter.type) : null))
const typeLabel = (id) => pickText(getType(id).label)

function applyOptimal() {
  if (!props.fighter) return
  const optimal = createOptimalDiceSet(props.fighter, props.selectedMoves, 3)
  localDice.value = optimal
  emit('update:diceMode', 'optimal')
  emit('update:diceList', cloneDiceList(optimal))
}

function switchCustom() {
  if (props.diceMode !== 'custom') {
    emit('update:diceMode', 'custom')
    emit('update:diceList', cloneDiceList(localDice.value))
  }
  expanded.value = true
}

function onFaceChange(dieIdx, field, val, subIdx = null) {
  const next = cloneDiceList(localDice.value)
  if (!next[dieIdx]) return
  if (subIdx !== null) {
    next[dieIdx][field][subIdx] = val
  } else {
    next[dieIdx][field] = val
  }
  localDice.value = next
  if (props.diceMode !== 'custom') emit('update:diceMode', 'custom')
  emit('update:diceList', cloneDiceList(next))
}
</script>

<template>
  <section v-if="fighter && localDice.length" class="dice-inline-panel">
    <div class="dip-head">
      <div class="dip-title-wrap">
        <strong class="dip-title">🎲 能量骰配置（3 顆）</strong>
        <small class="dip-sub">招式下方發動率會依此配置即時計算</small>
      </div>

      <div class="dip-controls">
        <div class="segmented dip-seg">
          <button type="button" :class="{ active: diceMode !== 'custom' }" @click="applyOptimal">
            ⚡ 最佳（{{ isEnergyType(fighter.type) && primaryBadge ? `純${pickText(primaryBadge.label)}` : '依招式' }}）
          </button>
          <button type="button" :class="{ active: diceMode === 'custom' }" @click="switchCustom">
            🛠 自定義
          </button>
        </div>
        <button type="button" class="mini-toggle" @click="expanded = !expanded">
          {{ expanded ? '收合骰面 ▲' : '編輯 6 面 ▼' }}
        </button>
      </div>
    </div>

    <!-- 3 顆能量骰精簡預覽列 -->
    <div class="dip-preview-row">
      <div v-for="(die, di) in localDice" :key="die.id || di" class="dip-die-pill">
        <span class="mono dip-die-idx">#{{ di + 1 }}</span>
        <div class="dip-faces-mini">
          <span class="f-mini" title="公面（凸）">
            <img :src="assetUrl(`images/ui/type-${die.male}.webp`)" :alt="die.male" />
          </span>
          <span class="f-mini" title="母面（凹）">
            <img :src="assetUrl(`images/ui/type-${die.female}.webp`)" :alt="die.female" />
          </span>
          <span class="f-mini" title="單屬性晶片 1">
            <img :src="assetUrl(`images/ui/type-${die.single1}.webp`)" :alt="die.single1" />
          </span>
          <span class="f-mini" title="單屬性晶片 2">
            <img :src="assetUrl(`images/ui/type-${die.single2}.webp`)" :alt="die.single2" />
          </span>
          <span class="f-mini dual" title="雙屬性晶片 1">
            <img :src="assetUrl(`images/ui/type-${die.dual1[0]}.webp`)" :alt="die.dual1[0]" />
            <img :src="assetUrl(`images/ui/type-${die.dual1[1]}.webp`)" :alt="die.dual1[1]" />
          </span>
          <span class="f-mini dual" title="雙屬性晶片 2">
            <img :src="assetUrl(`images/ui/type-${die.dual2[0]}.webp`)" :alt="die.dual2[0]" />
            <img :src="assetUrl(`images/ui/type-${die.dual2[1]}.webp`)" :alt="die.dual2[1]" />
          </span>
        </div>
      </div>
    </div>

    <!-- 展開：3 顆能量骰 6 面自定義編輯器 -->
    <div v-if="expanded" class="dip-editor-grid">
      <article v-for="(die, di) in localDice" :key="die.id || di" class="dip-die-card">
        <div class="dip-dc-head">
          <strong class="mono">能量骰 #{{ di + 1 }}</strong>
          <span v-if="diceMode !== 'custom'" class="dip-hint">修改任意面將自動切換為自定義</span>
        </div>

        <div class="dip-faces-form">
          <label class="dip-row">
            <span>公面（凸）</span>
            <select
              :value="die.male"
              class="dip-sel"
              @change="onFaceChange(di, 'male', $event.target.value)"
            >
              <option v-for="tid in CONVEX_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
            </select>
          </label>

          <label class="dip-row">
            <span>母面（凹）</span>
            <select
              :value="die.female"
              class="dip-sel"
              @change="onFaceChange(di, 'female', $event.target.value)"
            >
              <option v-for="tid in CONCAVE_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
            </select>
          </label>

          <label class="dip-row">
            <span>單屬性 1</span>
            <select
              :value="die.single1"
              class="dip-sel"
              @change="onFaceChange(di, 'single1', $event.target.value)"
            >
              <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
            </select>
          </label>

          <label class="dip-row">
            <span>單屬性 2</span>
            <select
              :value="die.single2"
              class="dip-sel"
              @change="onFaceChange(di, 'single2', $event.target.value)"
            >
              <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
            </select>
          </label>

          <div class="dip-row dip-dual-row">
            <span>雙屬性 1</span>
            <div class="dip-dual-sels">
              <select
                :value="die.dual1[0]"
                class="dip-sel"
                @change="onFaceChange(di, 'dual1', $event.target.value, 0)"
              >
                <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
              </select>
              <span>+</span>
              <select
                :value="die.dual1[1]"
                class="dip-sel"
                @change="onFaceChange(di, 'dual1', $event.target.value, 1)"
              >
                <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
              </select>
            </div>
          </div>

          <div class="dip-row dip-dual-row">
            <span>雙屬性 2</span>
            <div class="dip-dual-sels">
              <select
                :value="die.dual2[0]"
                class="dip-sel"
                @change="onFaceChange(di, 'dual2', $event.target.value, 0)"
              >
                <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
              </select>
              <span>+</span>
              <select
                :value="die.dual2[1]"
                class="dip-sel"
                @change="onFaceChange(di, 'dual2', $event.target.value, 1)"
              >
                <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">{{ typeLabel(tid) }}</option>
              </select>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.dice-inline-panel {
  background: linear-gradient(135deg, #fffdf4 0%, #f4f9ff 100%);
  border: 1.5px solid #d4c48a;
  border-radius: 12px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dip-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dip-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.dip-title {
  font-size: 13px;
  font-weight: 900;
  color: var(--ink-strong);
}
.dip-sub {
  font-size: 10.5px;
  color: var(--sub);
  font-weight: 700;
}
.dip-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.dip-seg button {
  padding: 4px 9px;
  font-size: 11.5px;
}
.mini-toggle {
  padding: 5px 9px;
  border-radius: 8px;
  background: #eceae2;
  border: 1px solid var(--line-strong);
  font-size: 11px;
  font-weight: 800;
}
.dip-preview-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dip-die-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  border-radius: 9px;
  background: #ffffff;
  border: 1px solid var(--line-strong);
}
.dip-die-idx {
  font-size: 10.5px;
  font-weight: 900;
  color: var(--sub);
}
.dip-faces-mini {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.f-mini {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: #f5f4ee;
  border: 1px solid rgba(0, 0, 0, 0.12);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.f-mini img {
  width: 14px;
  height: 14px;
  object-fit: contain;
}
.f-mini.dual {
  width: 30px;
  gap: 1px;
}
.f-mini.dual img {
  width: 12px;
  height: 12px;
}
.dip-editor-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  gap: 8px;
  padding-top: 2px;
}
.dip-die-card {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 10px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dip-dc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 12px;
}
.dip-hint {
  font-size: 9.5px;
  color: var(--sub);
  font-weight: 700;
}
.dip-faces-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}
.dip-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 10.5px;
  font-weight: 800;
  color: var(--sub);
}
.dip-dual-row {
  grid-column: 1 / -1;
}
.dip-dual-sels {
  display: flex;
  align-items: center;
  gap: 4px;
}
.dip-sel {
  width: 100%;
  min-width: 0;
  padding: 4px 6px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  background: #faf9f4;
  font-size: 11.5px;
  font-weight: 700;
}
</style>

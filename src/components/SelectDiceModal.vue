<script setup>
import { ref, watch, computed } from 'vue'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '選擇要擲出的能量骰' },
  subtitle: { type: String, default: '' },
  /**
   * groups: [{ key, label, badge?, dice: EnergyDie[] }]
   */
  groups: { type: Array, default: () => [] },
  /**
   * 若 > 0 則限制最多/必須選擇指定顆數（例如能量骰減少效果）；若 allowAnyCount 為 true 則交由玩家自行勾選可用數量
   */
  maxSelect: { type: Number, default: 0 },
  allowAnyCount: { type: Boolean, default: false },
  rotated: { type: Boolean, default: false },
})

const emit = defineEmits(['cancel', 'confirm'])

const selectedIds = ref([])

const allDice = computed(() => {
  const arr = []
  for (const g of props.groups) {
    for (const d of g.dice || []) {
      arr.push({ ...d, _groupKey: g.key, _groupLabel: g.label })
    }
  }
  return arr
})

const targetCount = computed(() => {
  if (props.allowAnyCount) return allDice.value.length
  return Math.min(props.maxSelect || allDice.value.length, allDice.value.length)
})

watch(
  () => [props.open, props.groups, props.maxSelect, props.allowAnyCount],
  ([open]) => {
    if (!open) return
    // 預設勾選前 N 顆方便快速操作
    const initial = allDice.value.slice(0, props.allowAnyCount ? Math.min(3, allDice.value.length) : targetCount.value)
    selectedIds.value = initial.map((d) => d.id)
  },
  { immediate: true }
)

function toggleDie(die) {
  const id = die.id
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter((x) => x !== id)
    return
  }
  if (!props.allowAnyCount && props.maxSelect > 0 && selectedIds.value.length >= targetCount.value) {
    return
  }
  selectedIds.value = [...selectedIds.value, id]
}

const canConfirm = computed(() => {
  if (props.allowAnyCount) return selectedIds.value.length >= 1
  return selectedIds.value.length === targetCount.value
})

function confirmRoll() {
  if (!canConfirm.value) return
  const chosen = allDice.value.filter((d) => selectedIds.value.includes(d.id))
  emit('confirm', chosen)
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open" class="modal-backdrop" @click.self="emit('cancel')">
      <div class="modal-card select-dice-modal" :class="{ 'is-rotated': rotated }">
        <div class="sd-head">
          <div>
            <h3>🎲 {{ title }}</h3>
            <p class="sd-sub">
              <template v-if="subtitle">{{ subtitle }}</template>
              <template v-else-if="allowAnyCount">請勾選目前可用的能量骰數量後點擊「丟骰子」</template>
              <template v-else>請選擇本次要擲出的 <strong>{{ targetCount }}</strong> 顆能量骰</template>
            </p>
          </div>
          <span class="pill pill-lime mono">
            <template v-if="allowAnyCount">已選 {{ selectedIds.length }} 顆</template>
            <template v-else>{{ selectedIds.length }} / {{ targetCount }}</template>
          </span>
        </div>

        <div class="sd-groups">
          <section v-for="grp in groups" :key="grp.key" class="sd-group">
            <div class="sd-group-title">
              <strong>{{ grp.label }}</strong>
              <span v-if="grp.badge" class="pill pill-soft">{{ grp.badge }}</span>
            </div>

            <div class="sd-grid">
              <button
                v-for="(die, di) in grp.dice"
                :key="die.id"
                type="button"
                class="sd-die-btn"
                :class="{
                  selected: selectedIds.includes(die.id),
                  disabled: !allowAnyCount && !selectedIds.includes(die.id) && selectedIds.length >= targetCount,
                }"
                @click="toggleDie(die)"
              >
                <div class="sd-die-top">
                  <span class="mono">#{{ di + 1 }}</span>
                  <span class="sd-check">{{ selectedIds.includes(die.id) ? '✓' : '＋' }}</span>
                </div>
                <div class="sd-faces">
                  <span class="f-pip"><img :src="assetUrl(`images/ui/type-${die.male}.webp`)" :alt="die.male" /></span>
                  <span class="f-pip"><img :src="assetUrl(`images/ui/type-${die.female}.webp`)" :alt="die.female" /></span>
                  <span class="f-pip"><img :src="assetUrl(`images/ui/type-${die.single1}.webp`)" :alt="die.single1" /></span>
                  <span class="f-pip"><img :src="assetUrl(`images/ui/type-${die.single2}.webp`)" :alt="die.single2" /></span>
                  <span class="f-pip dual">
                    <img :src="assetUrl(`images/ui/type-${die.dual1[0]}.webp`)" :alt="die.dual1[0]" />
                    <img :src="assetUrl(`images/ui/type-${die.dual1[1]}.webp`)" :alt="die.dual1[1]" />
                  </span>
                  <span class="f-pip dual">
                    <img :src="assetUrl(`images/ui/type-${die.dual2[0]}.webp`)" :alt="die.dual2[0]" />
                    <img :src="assetUrl(`images/ui/type-${die.dual2[1]}.webp`)" :alt="die.dual2[1]" />
                  </span>
                </div>
              </button>
            </div>
          </section>
        </div>

        <div class="sd-footer">
          <button type="button" class="btn btn-secondary" @click="emit('cancel')">取消</button>
          <button type="button" class="btn btn-lime" :disabled="!canConfirm" @click="confirmRoll">
            🎲 丟骰子（{{ selectedIds.length }} 顆）
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.select-dice-modal {
  width: min(680px, 100%);
  max-width: min(680px, 100%);
  max-height: min(88vh, 88dvh);
  padding: clamp(12px, 2.5vw, 18px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  background: rgba(250, 250, 246, 0.98);
}

.select-dice-modal.is-rotated {
  transform: rotate(180deg);
}

.sd-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.sd-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
}

.sd-sub {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--sub);
}

.sd-groups {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sd-group-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  font-size: 13px;
}

.sd-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 175px), 1fr));
  gap: 8px;
}

.sd-die-btn {
  background: #ffffff;
  border: 2px solid var(--line-strong);
  border-radius: 12px;
  padding: 9px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  transition: transform 0.12s ease, border-color 0.12s ease, background 0.12s ease;
}

.sd-die-btn.selected {
  border-color: #6a940a;
  background: #f0fcc9;
  box-shadow: 0 0 0 2px #c8ff3d;
}

.sd-die-btn.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.sd-die-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 900;
}

.sd-check {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--line);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
}

.sd-die-btn.selected .sd-check {
  background: var(--ink-strong);
  color: var(--lime);
}

.sd-faces {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}

.f-pip {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  background: #f4f3ee;
  border: 1px solid var(--line-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
}

.f-pip img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.f-pip.dual {
  width: 34px;
  gap: 1px;
  background: #eef6ff;
  border-color: #8ebae0;
}

.f-pip.dual img {
  width: 14px;
  height: 14px;
}

.sd-footer {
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

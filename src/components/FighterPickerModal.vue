<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS, SERIES_META } from '../data/fighters'
import { decoratePlayerFighterForCrossGen } from '../utils/crossGen'
import { useI18n } from '../i18n'
import FighterFigure from './FighterFigure.vue'
import TypeBadge from './TypeBadge.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '選擇寶可夢' },
  allowedIds: { type: Array, default: null },
  crossGen: { type: Boolean, default: false },
})

const emit = defineEmits(['close', 'select'])
const { t, pickText } = useI18n()

const activeSeries = ref('all')
const query = ref('')

// 嚴格排除進化形態（火恐龍/噴火龍/卡咪龜/水箭龜/妙蛙草/妙蛙花），只能從基礎寶可夢開始；若為陣容選擇則僅限自己所選的 6 隻
const selectableFighters = computed(() =>
  FIGHTERS.filter((f) => {
    if (f.series === 'evolution') return false
    if (Array.isArray(props.allowedIds) && props.allowedIds.length > 0) {
      return props.allowedIds.includes(f.id)
    }
    return true
  }).map((f) => (props.crossGen ? decoratePlayerFighterForCrossGen(f) : f))
)

const grouped = computed(() => {
  const q = query.value.trim().toLowerCase()
  return SERIES_META.filter((s) => activeSeries.value === 'all' || activeSeries.value === s.id)
    .map((s) => ({
      ...s,
      items: selectableFighters.value.filter(
        (f) =>
          f.series === s.id &&
          (!q ||
            f.name['zh-TW'].toLowerCase().includes(q) ||
            f.name.en.toLowerCase().includes(q) ||
            f.code.toLowerCase().includes(q))
      ),
    }))
    .filter((g) => g.items.length > 0)
})
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open" class="modal-backdrop" @click.self="emit('close')">
      <div class="modal-card picker-modal">
        <div class="picker-head">
          <h2>{{ title }}</h2>
          <button type="button" class="close-btn" @click="emit('close')">×</button>
        </div>

        <div class="picker-filters">
          <button
            type="button"
            class="pill"
            :class="activeSeries === 'all' ? 'pill-dark' : 'pill-soft'"
            @click="activeSeries = 'all'"
          >
            {{ t('all') }} ({{ selectableFighters.length }})
          </button>
          <button
            v-for="s in SERIES_META"
            :key="s.id"
            type="button"
            class="pill"
            :class="activeSeries === s.id ? 'pill-dark' : 'pill-soft'"
            @click="activeSeries = s.id"
          >
            {{ t(s.labelKey) }} ({{ selectableFighters.filter((f) => f.series === s.id).length }})
          </button>
          <input v-model="query" type="search" placeholder="搜尋名稱或卡號..." class="picker-search" />
        </div>

        <div class="evo-hint-bar">
          ※ 進化形態（妙蛙草／妙蛙花／火恐龍／噴火龍／卡咪龜／水箭龜）不可直接選擇，請先選基礎寶可夢並開啟「使用進化套組」，於對戰中透過「進化！」招式卡進化登場。
        </div>

        <div class="picker-body">
          <section v-for="group in grouped" :key="group.id" class="picker-group">
            <h3 class="group-title">{{ t(group.labelKey) }}</h3>
            <div class="fighter-grid">
              <button
                v-for="f in group.items"
                :key="f.id"
                type="button"
                class="fighter-card"
                @click="emit('select', f)"
              >
                <div class="card-top">
                  <TypeBadge :type-id="f.type" compact />
                  <span class="hp-chip mono">{{ f.code }}</span>
                </div>
                <FighterFigure :fighter="f" :size="58" />
                <div class="fighter-name">{{ pickText(f.name) }}</div>
                <div class="weak-row">
                  <span v-if="f.canEvolve" class="pill-evo">可配進化套組</span>
                  <template v-else>
                    <span>弱點</span>
                    <TypeBadge :type-id="f.weakness" compact />
                  </template>
                </div>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.picker-modal {
  width: min(860px, 100%);
  max-width: min(860px, 100%);
  max-height: min(88vh, 88dvh);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.picker-head {
  padding: clamp(12px, 2.5vw, 18px) clamp(12px, 3vw, 20px) 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.picker-head h2 {
  margin: 0;
  font-size: clamp(15.5px, 3vw, 18.5px);
  font-weight: 900;
}
.close-btn {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--line);
  font-size: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.picker-filters {
  padding: 0 clamp(12px, 3vw, 20px) 10px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.picker-search {
  flex: 1 1 150px;
  margin-left: auto;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--line-strong);
  font-size: 12.5px;
  min-width: 130px;
}
.evo-hint-bar {
  margin: 0 clamp(12px, 3vw, 20px) 8px;
  padding: 7px 12px;
  border-radius: 10px;
  background: #f4ecff;
  color: #55288c;
  font-size: 11.5px;
  font-weight: 700;
  border-bottom: 1px solid var(--line);
}
.picker-body {
  padding: 12px clamp(12px, 3vw, 20px) 22px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.group-title {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 800;
  color: var(--sub);
}
.fighter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 132px), 1fr));
  gap: clamp(8px, 2vw, 12px);
}
.fighter-card {
  background: var(--bg);
  border: 1.5px solid var(--line);
  border-radius: 14px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transition: transform 0.14s ease, box-shadow 0.14s ease, border-color 0.14s ease;
}
.fighter-card:hover {
  transform: translateY(-2px);
  border-color: var(--ink-strong);
  box-shadow: var(--shadow-card);
  background: var(--card);
}
.card-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}
.hp-chip {
  font-size: 9.5px;
  font-weight: 800;
  color: var(--sub);
}
.fighter-name {
  font-size: 13.5px;
  font-weight: 900;
  color: var(--ink-strong);
}
.weak-row {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  color: var(--sub);
  font-weight: 700;
}
.pill-evo {
  background: #ede1ff;
  color: #5b2896;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
}
</style>

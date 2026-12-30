<script setup>
import { ref, computed } from 'vue'
import { COLLECTION_DICE, COLLECTION_CHIPS } from '../data/collectionData'
import { getType } from '../data/types'
import { useCollectionStore } from '../composables/useCollectionStore'
import { useStore } from '../composables/useStore'
import { useSound } from '../composables/useSound'
import { useI18n } from '../i18n'
import { assetUrl } from '../utils/assetUrl'
import ViewHeader from '../components/ViewHeader.vue'
import TypeBadge from '../components/TypeBadge.vue'
import EnergyChipIcon from '../components/EnergyChipIcon.vue'

const { pickText } = useI18n()
const { showToast } = useStore()
const { playClick } = useSound()
const {
  getDiceCount,
  adjustDice,
  getChipCount,
  adjustChip,
  resetCollection,
  ownedDiceUnique,
  ownedDiceTotal,
  ownedChipUnique,
  ownedChipTotal,
} = useCollectionStore()

const activeTab = ref('dice') // 'dice' | 'chips' | 'summary'
const diceSearch = ref('')
const diceRarityFilter = ref('all')
const chipCatFilter = ref('all')
const chipTypeFilter = ref('all')
const summaryFilter = ref('owned') // 'owned' | 'missing' | 'all'
const summaryKind = ref('all') // 'all' | 'dice' | 'chips'

const RARITY_FILTERS = [
  { id: 'all', label: '全部版本' },
  { id: 'normal', label: '一般' },
  { id: 'clear', label: '透明' },
  { id: 'glitter', label: '閃' },
  { id: 'metallic', label: '金屬' },
  { id: 'special', label: '特別版' },
]

const ENERGY_TYPES = ['grass', 'fire', 'water', 'electric', 'steel', 'dark', 'fighting', 'psychic', 'flying']

const filteredDice = computed(() => {
  const q = diceSearch.value.trim().toLowerCase()
  return COLLECTION_DICE.filter((d) => {
    if (diceRarityFilter.value !== 'all') {
      if (diceRarityFilter.value === 'special') {
        if (d.rarity !== 'special' && d.rarity !== 'paper' && !d.pose.includes('進化')) return false
      } else if (d.rarity !== diceRarityFilter.value) {
        return false
      }
    }
    if (!q) return true
    return (
      d.name.toLowerCase().includes(q) ||
      d.pose.toLowerCase().includes(q) ||
      d.rarityLabel.toLowerCase().includes(q) ||
      d.series.toLowerCase().includes(q)
    )
  })
})

const filteredChips = computed(() =>
  COLLECTION_CHIPS.filter((c) => {
    if (chipCatFilter.value !== 'all' && c.category !== chipCatFilter.value) return false
    if (chipTypeFilter.value !== 'all' && !c.types.includes(chipTypeFilter.value)) return false
    return true
  })
)

const summaryDice = computed(() =>
  COLLECTION_DICE.filter((d) => {
    const cnt = getDiceCount(d.id)
    if (summaryFilter.value === 'owned') return cnt > 0
    if (summaryFilter.value === 'missing') return cnt === 0
    return true
  })
)

const summaryChips = computed(() =>
  COLLECTION_CHIPS.filter((c) => {
    const cnt = getChipCount(c.id)
    if (summaryFilter.value === 'owned') return cnt > 0
    if (summaryFilter.value === 'missing') return cnt === 0
    return true
  })
)

function chipTitle(chip) {
  return chip.types.map((tid) => pickText(getType(tid).label)).join(' + ')
}

function rarityClass(rarity) {
  if (rarity === 'clear') return 'r-clear'
  if (rarity === 'glitter') return 'r-glitter'
  if (rarity === 'metallic') return 'r-metal'
  if (rarity === 'special' || rarity === 'paper') return 'r-special'
  return 'r-normal'
}

function onAdjustDice(id, delta) {
  adjustDice(id, delta)
  playClick()
}
function onAdjustChip(id, delta) {
  adjustChip(id, delta)
  playClick()
}
function onResetAll() {
  if (!window.confirm('確定要清空「我的收藏」中的所有角色骰與能量晶片數量嗎？')) return
  resetCollection()
  playClick()
  showToast('已清空收藏數量紀錄')
}

const totalUniqueAll = COLLECTION_DICE.length + COLLECTION_CHIPS.length
const ownedUniqueAll = computed(() => ownedDiceUnique.value + ownedChipUnique.value)
const completionPct = computed(() =>
  totalUniqueAll ? Math.round((ownedUniqueAll.value / totalUniqueAll) * 100) : 0
)
</script>

<template>
  <main class="view-shell col-page">
    <ViewHeader
      title="收藏"
      subtitle="紀錄你擁有的角色骰（含姿勢 A/B、一般／透明／閃／金屬／特別版）與能量晶片，資料自動儲存在本機"
      back-to="entry"
    />

    <!-- 三大分頁 -->
    <div class="col-tabs">
      <button
        id="tab-col-dice"
        type="button"
        class="col-tab"
        :class="{ active: activeTab === 'dice' }"
        @click="activeTab = 'dice'; playClick()"
      >
        🎲 角色骰 <span class="mono">{{ ownedDiceUnique }}/{{ COLLECTION_DICE.length }}</span>
      </button>
      <button
        id="tab-col-chips"
        type="button"
        class="col-tab"
        :class="{ active: activeTab === 'chips' }"
        @click="activeTab = 'chips'; playClick()"
      >
        💎 能量晶片 <span class="mono">{{ ownedChipUnique }}/{{ COLLECTION_CHIPS.length }}</span>
      </button>
      <button
        id="tab-col-summary"
        type="button"
        class="col-tab"
        :class="{ active: activeTab === 'summary' }"
        @click="activeTab = 'summary'; playClick()"
      >
        📦 我的收藏 <span class="mono">{{ completionPct }}%</span>
      </button>
    </div>

    <!-- 角色骰分頁 -->
    <section v-if="activeTab === 'dice'" class="panel col-panel">
      <div class="filter-bar">
        <div class="pill-group">
          <button
            v-for="rf in RARITY_FILTERS"
            :key="rf.id"
            type="button"
            class="pill"
            :class="diceRarityFilter === rf.id ? 'pill-dark' : 'pill-soft'"
            @click="diceRarityFilter = rf.id"
          >
            {{ rf.label }}
          </button>
        </div>
        <input v-model="diceSearch" type="search" placeholder="搜尋寶可夢、姿勢 A/B..." class="col-search" />
      </div>

      <div class="dice-grid">
        <article
          v-for="die in filteredDice"
          :key="die.id"
          class="col-card"
          :class="{ 'is-owned': getDiceCount(die.id) > 0 }"
        >
          <div class="cc-top">
            <TypeBadge :type-id="die.type" compact />
            <span class="r-badge" :class="rarityClass(die.rarity)">{{ die.rarityLabel }}</span>
          </div>
          <div class="cc-img-wrap">
            <img :src="assetUrl(die.img)" :alt="die.name" loading="lazy" />
          </div>
          <div class="cc-name">{{ die.name }}</div>
          <div v-if="die.pose" class="cc-pose">{{ die.pose }}</div>
          <div class="cc-series">{{ die.series }}</div>

          <div class="stepper">
            <button type="button" class="step-btn" :disabled="getDiceCount(die.id) === 0" @click="onAdjustDice(die.id, -1)">−</button>
            <span class="step-val mono">{{ getDiceCount(die.id) }}</span>
            <button type="button" class="step-btn plus" @click="onAdjustDice(die.id, 1)">+</button>
          </div>
        </article>
      </div>
    </section>

    <!-- 能量晶片分頁 -->
    <section v-else-if="activeTab === 'chips'" class="panel col-panel">
      <div class="filter-bar">
        <div class="pill-group">
          <button type="button" class="pill" :class="chipCatFilter === 'all' ? 'pill-dark' : 'pill-soft'" @click="chipCatFilter = 'all'">全部 ({{ COLLECTION_CHIPS.length }})</button>
          <button type="button" class="pill" :class="chipCatFilter === 'fixed' ? 'pill-dark' : 'pill-soft'" @click="chipCatFilter = 'fixed'">固定面 (9)</button>
          <button type="button" class="pill" :class="chipCatFilter === 'single' ? 'pill-dark' : 'pill-soft'" @click="chipCatFilter = 'single'">單屬性 (9)</button>
          <button type="button" class="pill" :class="chipCatFilter === 'dual' ? 'pill-dark' : 'pill-soft'" @click="chipCatFilter = 'dual'">雙屬性 (30)</button>
        </div>
        <select v-model="chipTypeFilter" class="col-select">
          <option value="all">全部屬性</option>
          <option v-for="tid in ENERGY_TYPES" :key="tid" :value="tid">
            {{ pickText(getType(tid).label) }}
          </option>
        </select>
      </div>

      <div class="chip-grid">
        <article
          v-for="chip in filteredChips"
          :key="chip.id"
          class="chip-card"
          :class="{ 'is-owned': getChipCount(chip.id) > 0 }"
        >
          <EnergyChipIcon :chip="chip" :size="50" />
          <div class="ch-meta">
            <div class="ch-cat">{{ chip.categoryLabel }}</div>
            <div class="ch-title">{{ chipTitle(chip) }}</div>
          </div>
          <div class="stepper compact">
            <button type="button" class="step-btn" :disabled="getChipCount(chip.id) === 0" @click="onAdjustChip(chip.id, -1)">−</button>
            <span class="step-val mono">{{ getChipCount(chip.id) }}</span>
            <button type="button" class="step-btn plus" @click="onAdjustChip(chip.id, 1)">+</button>
          </div>
        </article>
      </div>
    </section>

    <!-- 我的收藏統整分頁 -->
    <section v-else class="panel col-panel">
      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-lbl">總完成度</span>
          <strong class="mono kpi-val">{{ completionPct }}%</strong>
          <small class="mono">{{ ownedUniqueAll }} / {{ totalUniqueAll }} 種</small>
        </div>
        <div class="kpi-card">
          <span class="kpi-lbl">角色骰</span>
          <strong class="mono kpi-val">{{ ownedDiceTotal }}</strong>
          <small class="mono">共 {{ ownedDiceUnique }}/{{ COLLECTION_DICE.length }} 種</small>
        </div>
        <div class="kpi-card">
          <span class="kpi-lbl">能量晶片</span>
          <strong class="mono kpi-val">{{ ownedChipTotal }}</strong>
          <small class="mono">共 {{ ownedChipUnique }}/{{ COLLECTION_CHIPS.length }} 種</small>
        </div>
      </div>

      <div class="filter-bar">
        <div class="pill-group">
          <button type="button" class="pill" :class="summaryFilter === 'owned' ? 'pill-lime' : 'pill-soft'" @click="summaryFilter = 'owned'">僅顯示已擁有</button>
          <button type="button" class="pill" :class="summaryFilter === 'missing' ? 'pill-dark' : 'pill-soft'" @click="summaryFilter = 'missing'">缺少項目</button>
          <button type="button" class="pill" :class="summaryFilter === 'all' ? 'pill-dark' : 'pill-soft'" @click="summaryFilter = 'all'">全部</button>
        </div>
        <div class="pill-group">
          <button type="button" class="pill" :class="summaryKind === 'all' ? 'pill-dark' : 'pill-soft'" @click="summaryKind = 'all'">全部</button>
          <button type="button" class="pill" :class="summaryKind === 'dice' ? 'pill-dark' : 'pill-soft'" @click="summaryKind = 'dice'">角色骰</button>
          <button type="button" class="pill" :class="summaryKind === 'chips' ? 'pill-dark' : 'pill-soft'" @click="summaryKind = 'chips'">能量晶片</button>
        </div>
        <button type="button" class="mini-danger-btn" @click="onResetAll">清空紀錄</button>
      </div>

      <div v-if="summaryKind === 'all' || summaryKind === 'dice'" class="sum-section">
        <h3>🎲 角色骰（{{ summaryDice.length }} 項）</h3>
        <div v-if="summaryDice.length === 0" class="empty-hint">
          目前沒有符合條件的角色骰，請先至「角色骰」分頁新增數量！
        </div>
        <div v-else class="dice-grid">
          <article
            v-for="die in summaryDice"
            :key="die.id"
            class="col-card"
            :class="{ 'is-owned': getDiceCount(die.id) > 0 }"
          >
            <div class="cc-top">
              <TypeBadge :type-id="die.type" compact />
              <span class="r-badge" :class="rarityClass(die.rarity)">{{ die.rarityLabel }}</span>
            </div>
            <div class="cc-img-wrap">
              <img :src="assetUrl(die.img)" :alt="die.name" loading="lazy" />
            </div>
            <div class="cc-name">{{ die.name }}</div>
            <div v-if="die.pose" class="cc-pose">{{ die.pose }}</div>
            <div class="stepper">
              <button type="button" class="step-btn" :disabled="getDiceCount(die.id) === 0" @click="onAdjustDice(die.id, -1)">−</button>
              <span class="step-val mono">{{ getDiceCount(die.id) }}</span>
              <button type="button" class="step-btn plus" @click="onAdjustDice(die.id, 1)">+</button>
            </div>
          </article>
        </div>
      </div>

      <div v-if="summaryKind === 'all' || summaryKind === 'chips'" class="sum-section">
        <h3>💎 能量晶片（{{ summaryChips.length }} 項）</h3>
        <div v-if="summaryChips.length === 0" class="empty-hint">
          目前沒有符合條件的能量晶片，請先至「能量晶片」分頁新增數量！
        </div>
        <div v-else class="chip-grid">
          <article
            v-for="chip in summaryChips"
            :key="chip.id"
            class="chip-card"
            :class="{ 'is-owned': getChipCount(chip.id) > 0 }"
          >
            <EnergyChipIcon :chip="chip" :size="46" />
            <div class="ch-meta">
              <div class="ch-cat">{{ chip.categoryLabel }}</div>
              <div class="ch-title">{{ chipTitle(chip) }}</div>
            </div>
            <div class="stepper compact">
              <button type="button" class="step-btn" :disabled="getChipCount(chip.id) === 0" @click="onAdjustChip(chip.id, -1)">−</button>
              <span class="step-val mono">{{ getChipCount(chip.id) }}</span>
              <button type="button" class="step-btn plus" @click="onAdjustChip(chip.id, 1)">+</button>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.col-page {
  padding-bottom: 64px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.col-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.col-tab {
  padding: 11px 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.85);
  border: 2px solid rgba(31, 31, 29, 0.14);
  font-size: clamp(12.5px, 2.5vw, 14.5px);
  font-weight: 900;
  color: var(--ink-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: transform 0.12s ease, background 0.12s ease;
}
.col-tab.active {
  background: var(--lime);
  border-color: var(--ink-strong);
  color: var(--lime-ink);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
}
.col-panel {
  padding: clamp(12px, 2.8vw, 20px);
  background: rgba(255, 255, 255, 0.94);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.pill-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.col-search {
  flex: 1 1 160px;
  margin-left: auto;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--line-strong);
  font-size: 13px;
  min-width: 140px;
}
.col-select {
  margin-left: auto;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--line-strong);
  background: #fff;
  font-size: 12.5px;
  font-weight: 700;
}
.mini-danger-btn {
  margin-left: auto;
  padding: 5px 11px;
  border-radius: 999px;
  background: #ffecea;
  color: #a12016;
  border: 1px solid #efb4ae;
  font-size: 12px;
  font-weight: 800;
}
.dice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr));
  gap: 10px;
}
.col-card {
  background: var(--bg);
  border: 1.5px solid var(--line);
  border-radius: 14px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}
.col-card.is-owned {
  background: linear-gradient(180deg, #f8ffea 0%, #ffffff 100%);
  border-color: #6ab023;
  box-shadow: 0 4px 12px rgba(90, 150, 20, 0.14);
}
.cc-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}
.r-badge {
  font-size: 10px;
  font-weight: 900;
  padding: 2px 6px;
  border-radius: 999px;
}
.r-normal { background: #e8e7e0; color: #3d3e3a; }
.r-clear { background: #ddf3ff; color: #0b5d8c; }
.r-glitter { background: #fff0c2; color: #8c5a00; }
.r-metal { background: #dfe4ea; color: #2b3440; }
.r-special { background: #efe1ff; color: #5b1fa6; }
.cc-img-wrap {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cc-img-wrap img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.cc-name {
  font-size: 13.5px;
  font-weight: 900;
  color: var(--ink-strong);
}
.cc-pose {
  font-size: 11px;
  font-weight: 800;
  color: #5b2896;
}
.cc-series {
  font-size: 10px;
  color: var(--sub);
  font-weight: 700;
}
.chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: 10px;
}
.chip-card {
  background: var(--bg);
  border: 1.5px solid var(--line);
  border-radius: 14px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.chip-card.is-owned {
  background: linear-gradient(90deg, #f6ffea 0%, #ffffff 100%);
  border-color: #6ab023;
}
.ch-meta {
  flex: 1;
  min-width: 0;
}
.ch-cat {
  font-size: 10.5px;
  font-weight: 800;
  color: var(--sub);
}
.ch-title {
  font-size: 13.5px;
  font-weight: 900;
  color: var(--ink-strong);
}
.stepper {
  width: 100%;
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 999px;
  padding: 2px;
}
.stepper.compact {
  width: auto;
  margin-top: 0;
  gap: 2px;
}
.step-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #f0efe8;
  font-size: 16px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.step-btn.plus {
  background: var(--lime);
  color: var(--lime-ink);
}
.step-btn:disabled {
  opacity: 0.35;
}
.step-val {
  min-width: 26px;
  text-align: center;
  font-size: 13.5px;
  font-weight: 900;
}
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.kpi-card {
  background: linear-gradient(155deg, #f3f7ff 0%, #f8ffea 100%);
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2px;
}
.kpi-lbl {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--sub);
}
.kpi-val {
  font-size: clamp(20px, 4vw, 28px);
  font-weight: 900;
  color: var(--ink-strong);
}
.kpi-card small {
  font-size: 11px;
  font-weight: 700;
  color: var(--sub);
}
.sum-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sum-section h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 900;
}
.empty-hint {
  padding: 20px;
  text-align: center;
  border-radius: 12px;
  background: var(--bg);
  color: var(--sub);
  font-size: 13px;
  font-weight: 700;
}
@media (max-width: 520px) {
  .col-tabs {
    grid-template-columns: 1fr;
  }
  .dice-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .col-search,
  .col-select,
  .mini-danger-btn {
    margin-left: 0;
  }
}
</style>

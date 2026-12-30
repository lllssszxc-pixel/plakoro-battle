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
import EnergyChipIcon from '../components/EnergyChipIcon.vue'

const { pickText } = useI18n()
const { showToast } = useStore()
const { playClick } = useSound()
const {
  getTradeCount,
  adjustTrade,
  clearTrade,
} = useCollectionStore()

const pickerSide = ref(null) // null | 'wanted' | 'offer'
const pickerTab = ref('dice') // 'dice' | 'chips'
const pickerSearch = ref('')
const chipCat = ref('all')

function openPicker(side) {
  playClick()
  pickerSide.value = side
  pickerTab.value = 'dice'
  pickerSearch.value = ''
}

function closePicker() {
  pickerSide.value = null
}

function chipLabel(chip) {
  const names = chip.types.map((t) => pickText(getType(t).label)).join('+')
  return `${chip.categoryLabel.replace('（凸）', '').replace('（凹）', '')}·${names}`
}

function diceShortLabel(die) {
  const parts = [die.name]
  if (die.pose) parts.push(die.pose)
  if (die.rarity !== 'normal') parts.push(die.rarityLabel)
  return parts.join('·')
}

function listFor(side) {
  const dice = COLLECTION_DICE
    .filter((d) => getTradeCount(side, 'dice', d.id) > 0)
    .map((d) => ({ kind: 'dice', item: d, count: getTradeCount(side, 'dice', d.id) }))
  const chips = COLLECTION_CHIPS
    .filter((c) => getTradeCount(side, 'chips', c.id) > 0)
    .map((c) => ({ kind: 'chips', item: c, count: getTradeCount(side, 'chips', c.id) }))
  return [...dice, ...chips]
}

const wantedItems = computed(() => listFor('wanted'))
const offerItems = computed(() => listFor('offer'))

const modalDice = computed(() => {
  const q = pickerSearch.value.trim().toLowerCase()
  return COLLECTION_DICE.filter(
    (d) =>
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.pose.toLowerCase().includes(q) ||
      d.rarityLabel.toLowerCase().includes(q)
  )
})

const modalChips = computed(() =>
  COLLECTION_CHIPS.filter((c) => chipCat.value === 'all' || c.category === chipCat.value)
)

function buildShareText() {
  const fmt = (arr) =>
    arr.length
      ? arr
          .map((e) =>
            e.kind === 'dice'
              ? `・[角色骰] ${diceShortLabel(e.item)} ×${e.count}`
              : `・[能量晶片] ${chipLabel(e.item)} ×${e.count}`
          )
          .join('\n')
      : '（尚未設定）'
  return `【Plakoro 交換清單】\n\n🔴 所需要的東西：\n${fmt(wantedItems.value)}\n\n🟢 可以提供的東西：\n${fmt(offerItems.value)}`
}

async function copyList() {
  const txt = buildShareText()
  try {
    await navigator.clipboard.writeText(txt)
    showToast('已複製交易清單文字！可直接貼給朋友交換')
  } catch {
    showToast('複製失敗，請手動截圖分享')
  }
  playClick()
}

function onClearAll() {
  if (!window.confirm('確定要清空「所需要的東西」與「可以提供的東西」清單嗎？')) return
  clearTrade()
  playClick()
  showToast('已清空交易清單')
}
</script>

<template>
  <main class="view-shell trade-page">
    <ViewHeader
      title="交易清單"
      subtitle="點選上方「所需要的東西」或下方「可以提供的東西」欄位，自由選擇角色骰與能量晶片的數量"
      back-to="entry"
    />

    <!-- 依附圖設計的藍青漸層交易卡海報 -->
    <section class="trade-poster">
      <div class="poster-top-bar">
        <h2 class="poster-title">Plakoro 交換清單</h2>
        <div class="poster-actions">
          <button type="button" class="poster-btn" @click="copyList">複製文字</button>
          <button type="button" class="poster-btn is-muted" @click="onClearAll">清空</button>
        </div>
      </div>

      <!-- 上方：所需要的東西 -->
      <div class="trade-zone-wrap">
        <div class="zone-heading">
          <span class="pokeball-dot" aria-hidden="true" />
          <strong>所需要的東西</strong>
          <button type="button" class="zone-edit-btn" @click="openPicker('wanted')">
            + 編輯數量
          </button>
        </div>
        <button
          id="btn-trade-wanted"
          type="button"
          class="trade-board is-wanted"
          @click="openPicker('wanted')"
        >
          <div v-if="wantedItems.length === 0" class="board-empty">
            點選此區加入你想要的「角色骰」或「能量晶片」
          </div>
          <div v-else class="board-grid">
            <div v-for="entry in wantedItems" :key="`${entry.kind}-${entry.item.id}`" class="board-tile">
              <div class="tile-art">
                <img v-if="entry.kind === 'dice'" :src="assetUrl(entry.item.img)" :alt="entry.item.name" />
                <EnergyChipIcon v-else :chip="entry.item" :size="48" />
                <span class="tile-qty mono">×{{ entry.count }}</span>
              </div>
              <span class="tile-lbl">
                {{ entry.kind === 'dice' ? diceShortLabel(entry.item) : chipLabel(entry.item) }}
              </span>
            </div>
          </div>
        </button>
      </div>

      <!-- 下方：可以提供的東西 -->
      <div class="trade-zone-wrap">
        <div class="zone-heading">
          <span class="pokeball-dot is-offer" aria-hidden="true" />
          <strong>可以提供的東西</strong>
          <button type="button" class="zone-edit-btn" @click="openPicker('offer')">
            + 編輯數量
          </button>
        </div>
        <button
          id="btn-trade-offer"
          type="button"
          class="trade-board is-offer"
          @click="openPicker('offer')"
        >
          <div v-if="offerItems.length === 0" class="board-empty">
            點選此區加入你可以提供的「角色骰」或「能量晶片」
          </div>
          <div v-else class="board-grid">
            <div v-for="entry in offerItems" :key="`${entry.kind}-${entry.item.id}`" class="board-tile">
              <div class="tile-art">
                <img v-if="entry.kind === 'dice'" :src="assetUrl(entry.item.img)" :alt="entry.item.name" />
                <EnergyChipIcon v-else :chip="entry.item" :size="48" />
                <span class="tile-qty mono">×{{ entry.count }}</span>
              </div>
              <span class="tile-lbl">
                {{ entry.kind === 'dice' ? diceShortLabel(entry.item) : chipLabel(entry.item) }}
              </span>
            </div>
          </div>
        </button>
      </div>
    </section>

    <!-- 編輯交易項目彈窗 -->
    <transition name="fade-slide">
      <div v-if="pickerSide" class="modal-backdrop" @click.self="closePicker">
        <div class="modal-card trade-modal">
          <div class="tm-head">
            <h3>
              {{ pickerSide === 'wanted' ? '編輯「所需要的東西」' : '編輯「可以提供的東西」' }}
            </h3>
            <button type="button" class="close-btn" @click="closePicker">×</button>
          </div>

          <div class="tm-tabs">
            <button
              type="button"
              class="tm-tab"
              :class="{ active: pickerTab === 'dice' }"
              @click="pickerTab = 'dice'"
            >
              🎲 角色骰
            </button>
            <button
              type="button"
              class="tm-tab"
              :class="{ active: pickerTab === 'chips' }"
              @click="pickerTab = 'chips'"
            >
              💎 能量晶片
            </button>
          </div>

          <div v-if="pickerTab === 'dice'" class="tm-filter">
            <input v-model="pickerSearch" type="search" placeholder="搜尋寶可夢、姿勢 A/B、透明/閃..." class="tm-search" />
          </div>
          <div v-else class="tm-filter pill-row">
            <button type="button" class="pill" :class="chipCat === 'all' ? 'pill-dark' : 'pill-soft'" @click="chipCat = 'all'">全部</button>
            <button type="button" class="pill" :class="chipCat === 'fixed' ? 'pill-dark' : 'pill-soft'" @click="chipCat = 'fixed'">固定面</button>
            <button type="button" class="pill" :class="chipCat === 'single' ? 'pill-dark' : 'pill-soft'" @click="chipCat = 'single'">單屬性</button>
            <button type="button" class="pill" :class="chipCat === 'dual' ? 'pill-dark' : 'pill-soft'" @click="chipCat = 'dual'">雙屬性</button>
          </div>

          <div class="tm-body">
            <div v-if="pickerTab === 'dice'" class="tm-dice-grid">
              <div
                v-for="die in modalDice"
                :key="die.id"
                class="tm-item"
                :class="{ 'has-qty': getTradeCount(pickerSide, 'dice', die.id) > 0 }"
              >
                <img :src="assetUrl(die.img)" :alt="die.name" class="tm-thumb" loading="lazy" />
                <div class="tm-name">{{ die.name }}</div>
                <div class="tm-sub">{{ [die.pose, die.rarityLabel].filter(Boolean).join(' · ') }}</div>
                <div class="stepper">
                  <button
                    type="button"
                    class="step-btn"
                    :disabled="getTradeCount(pickerSide, 'dice', die.id) === 0"
                    @click="adjustTrade(pickerSide, 'dice', die.id, -1)"
                  >−</button>
                  <span class="step-val mono">{{ getTradeCount(pickerSide, 'dice', die.id) }}</span>
                  <button
                    type="button"
                    class="step-btn plus"
                    @click="adjustTrade(pickerSide, 'dice', die.id, 1)"
                  >+</button>
                </div>
              </div>
            </div>

            <div v-else class="tm-chip-grid">
              <div
                v-for="chip in modalChips"
                :key="chip.id"
                class="tm-chip-row"
                :class="{ 'has-qty': getTradeCount(pickerSide, 'chips', chip.id) > 0 }"
              >
                <EnergyChipIcon :chip="chip" :size="40" />
                <div class="tm-chip-meta">
                  <strong>{{ chip.types.map((t) => pickText(getType(t).label)).join(' + ') }}</strong>
                  <small>{{ chip.categoryLabel }}</small>
                </div>
                <div class="stepper compact">
                  <button
                    type="button"
                    class="step-btn"
                    :disabled="getTradeCount(pickerSide, 'chips', chip.id) === 0"
                    @click="adjustTrade(pickerSide, 'chips', chip.id, -1)"
                  >−</button>
                  <span class="step-val mono">{{ getTradeCount(pickerSide, 'chips', chip.id) }}</span>
                  <button
                    type="button"
                    class="step-btn plus"
                    @click="adjustTrade(pickerSide, 'chips', chip.id, 1)"
                  >+</button>
                </div>
              </div>
            </div>
          </div>

          <div class="tm-footer">
            <button type="button" class="btn btn-lime" @click="closePicker">✓ 完成編輯</button>
          </div>
        </div>
      </div>
    </transition>
  </main>
</template>

<style scoped>
.trade-page {
  padding-bottom: 64px;
}
.trade-poster {
  border-radius: 22px;
  padding: clamp(14px, 3vw, 24px);
  background: linear-gradient(180deg, #00d2ff 0%, #26b8f5 48%, #47d1ff 100%);
  border: 3px solid #ffffff;
  box-shadow: 0 18px 42px rgba(0, 72, 128, 0.28);
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.poster-top-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.poster-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4.5vw, 2.2rem);
  font-weight: 900;
  color: #ffffff;
  text-shadow:
    -2px -2px 0 #143652,
    2px -2px 0 #143652,
    -2px 2px 0 #143652,
    2px 2px 0 #143652,
    0 4px 10px rgba(0, 0, 0, 0.25);
  letter-spacing: 0.04em;
}
.poster-actions {
  display: flex;
  gap: 8px;
}
.poster-btn {
  padding: 7px 14px;
  border-radius: 999px;
  background: #ffffff;
  color: #0e4a73;
  font-size: 12.5px;
  font-weight: 900;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.14);
}
.poster-btn.is-muted {
  background: rgba(255, 255, 255, 0.72);
  color: #364f61;
}
.trade-zone-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.zone-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ffffff;
  font-size: clamp(15px, 3vw, 19px);
  text-shadow: 0 2px 6px rgba(0, 56, 102, 0.35);
}
.pokeball-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: linear-gradient(180deg, #ff3b30 0%, #ff3b30 46%, #1f1f1d 46%, #1f1f1d 56%, #ffffff 56%, #ffffff 100%);
  border: 2px solid #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.22);
  position: relative;
  flex-shrink: 0;
}
.pokeball-dot::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffffff;
  border: 1.5px solid #1f1f1d;
  transform: translate(-50%, -50%);
}
.pokeball-dot.is-offer {
  background: linear-gradient(180deg, #ff6b2c 0%, #ff6b2c 46%, #1f1f1d 46%, #1f1f1d 56%, #ffffff 56%, #ffffff 100%);
}
.zone-edit-btn {
  margin-left: auto;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #0e4a73;
  font-size: 12px;
  font-weight: 900;
}
.trade-board {
  width: 100%;
  min-height: 150px;
  border-radius: 16px;
  padding: 14px;
  text-align: left;
  background: rgba(255, 255, 255, 0.98);
  border: 3px solid rgba(255, 255, 255, 0.95);
  box-shadow: inset 0 2px 8px rgba(0, 72, 128, 0.08), 0 8px 20px rgba(0, 62, 112, 0.16);
  cursor: pointer;
  transition: transform 0.12s ease;
}
.trade-board.is-offer {
  background-image: radial-gradient(circle at 12px 12px, rgba(0, 200, 180, 0.14) 2px, transparent 2.5px);
  background-size: 28px 28px;
}
.trade-board:hover {
  transform: translateY(-2px);
}
.board-empty {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #5c7588;
  font-size: 13.5px;
  font-weight: 800;
  border: 2px dashed #b9d7e8;
  border-radius: 12px;
  padding: 12px;
}
.board-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  gap: 10px;
}
.board-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
}
.tile-art {
  position: relative;
  width: 66px;
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tile-art img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.tile-qty {
  position: absolute;
  right: -4px;
  bottom: -2px;
  background: #143652;
  color: #c8ff3d;
  font-size: 11px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1.5px solid #ffffff;
}
.tile-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: #1c2e3d;
  line-height: 1.25;
}

.trade-modal {
  width: min(820px, 100%);
  max-height: min(90vh, 90dvh);
  padding: clamp(12px, 2.5vw, 18px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  background: rgba(250, 250, 246, 0.99);
}
.tm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.tm-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 900;
}
.close-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--line);
  font-size: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.tm-tabs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}
.tm-tab {
  padding: 9px;
  border-radius: 10px;
  background: #eceae2;
  font-size: 13.5px;
  font-weight: 900;
}
.tm-tab.active {
  background: #143652;
  color: #ffffff;
}
.tm-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tm-search {
  width: 100%;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--line-strong);
  font-size: 13px;
}
.tm-body {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 2px;
}
.tm-dice-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 126px), 1fr));
  gap: 8px;
}
.tm-item {
  background: #ffffff;
  border: 1.5px solid var(--line);
  border-radius: 12px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 3px;
}
.tm-item.has-qty,
.tm-chip-row.has-qty {
  border-color: #0e7bb8;
  background: #edf8ff;
}
.tm-thumb {
  width: 58px;
  height: 58px;
  object-fit: contain;
}
.tm-name {
  font-size: 12.5px;
  font-weight: 900;
}
.tm-sub {
  font-size: 10px;
  color: var(--sub);
  font-weight: 700;
}
.tm-chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: 8px;
}
.tm-chip-row {
  background: #ffffff;
  border: 1.5px solid var(--line);
  border-radius: 12px;
  padding: 8px 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.tm-chip-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.tm-chip-meta strong {
  font-size: 13px;
}
.tm-chip-meta small {
  font-size: 10.5px;
  color: var(--sub);
  font-weight: 700;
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
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #f0efe8;
  font-size: 15px;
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
  min-width: 22px;
  text-align: center;
  font-size: 13px;
  font-weight: 900;
}
.tm-footer {
  display: flex;
  justify-content: center;
  padding-top: 6px;
  border-top: 1px solid var(--line);
}
.tm-footer .btn {
  min-width: 180px;
}
@media (max-width: 480px) {
  .board-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .tm-dice-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

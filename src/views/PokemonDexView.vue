<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS, SERIES_META } from '../data/fighters'
import { useI18n } from '../i18n'
import { useSound } from '../composables/useSound'
import ViewHeader from '../components/ViewHeader.vue'
import FighterFigure from '../components/FighterFigure.vue'
import TypeBadge from '../components/TypeBadge.vue'
import MoveCardVisual from '../components/MoveCardVisual.vue'
import PackContentsPanel from '../components/PackContentsPanel.vue'

const { t, pickText } = useI18n()
const { playClick } = useSound()

const activeSeries = ref('all')
const query = ref('')

const selectableFighters = computed(() =>
  FIGHTERS.filter((f) => f.series !== 'evolution')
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

const selectedFighter = ref(null)
const useEvoSet = ref(false)
const activeStage = ref(0) // 0: 基礎, 1: 一階, 2: 完全

function openFighter(f) {
  playClick()
  selectedFighter.value = f
  useEvoSet.value = false
  activeStage.value = 0
}

function closeFighter() {
  selectedFighter.value = null
}

function setEvoMode(val) {
  useEvoSet.value = val
  if (!val) activeStage.value = 0
  playClick()
}

function isEvoSetMove(mv) {
  return Boolean(mv?.isEvolutionCard || (mv?.code && mv.code.startsWith('ESW')))
}

const stageFighter = computed(() => {
  const f = selectedFighter.value
  if (!f) return null
  if (useEvoSet.value && activeStage.value === 1 && f.evolutionLine?.[0]) return f.evolutionLine[0]
  if (useEvoSet.value && activeStage.value === 2 && f.evolutionLine?.[1]) return f.evolutionLine[1]
  return f
})

const visibleMoves = computed(() => {
  const f = stageFighter.value
  if (!f) return []
  if (activeStage.value === 0 && selectedFighter.value?.canEvolve && !useEvoSet.value) {
    return (f.moves || []).filter((mv) => !isEvoSetMove(mv))
  }
  return f.moves || []
})

const nextStageName = computed(() => {
  const f = selectedFighter.value
  if (!f?.evolutionLine) return ''
  if (activeStage.value === 0) return f.evolutionLine[0]?.name || ''
  if (activeStage.value === 1) return f.evolutionLine[1]?.name || ''
  return ''
})
</script>

<template>
  <main class="view-shell dex-page">
    <ViewHeader
      title="寶可夢圖鑑"
      subtitle="點選任一寶可夢即可查看全部招式卡；支援進化套組的寶可夢可切換顯示進化套組與後續進化形態招式"
      back-to="entry"
    />

    <section class="panel dex-panel">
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

      <div class="dex-groups">
        <section v-for="group in grouped" :key="group.id" class="picker-group">
          <h3 class="group-title">{{ t(group.labelKey) }}</h3>
          <div class="fighter-grid">
            <button
              v-for="f in group.items"
              :key="f.id"
              type="button"
              class="fighter-card"
              @click="openFighter(f)"
            >
              <div class="card-top">
                <TypeBadge :type-id="f.type" compact />
                <span class="hp-chip mono">{{ f.code }}</span>
              </div>
              <FighterFigure :fighter="f" :size="62" />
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
    </section>

    <!-- 寶可夢詳細招式卡彈窗 -->
    <transition name="fade-slide">
      <div v-if="selectedFighter" class="modal-backdrop" @click.self="closeFighter">
        <div class="modal-card dex-modal">
          <div class="dm-head">
            <div class="dm-info">
              <FighterFigure :fighter="stageFighter || selectedFighter" :size="62" />
              <div>
                <div class="dm-sub mono">
                  {{ (stageFighter || selectedFighter).code }}
                </div>
                <h2>{{ pickText((stageFighter || selectedFighter).name) }}</h2>
                <div class="dm-badges">
                  <TypeBadge :type-id="(stageFighter || selectedFighter).type" compact />
                  <span class="weak-lbl">弱</span>
                  <TypeBadge :type-id="(stageFighter || selectedFighter).weakness" compact />
                  <span class="pill pill-soft mono">
                    {{ visibleMoves.length }} 張招式
                  </span>
                </div>
              </div>
            </div>
            <button type="button" class="close-btn" @click="closeFighter">×</button>
          </div>

          <!-- 進化套組切換 -->
          <div v-if="selectedFighter.canEvolve" class="evo-toggle-box">
            <div class="evo-toggle-copy">
              <strong>是否使用進化套組？</strong>
              <small>選擇「使用進化套組」才會顯示進化套組能量骰／晶片（並保留啟程套組資訊）、進化套組招式與後續進化寶可夢招式</small>
            </div>
            <div class="segmented">
              <button type="button" :class="{ active: !useEvoSet }" @click="setEvoMode(false)">
                不使用
              </button>
              <button type="button" :class="{ active: useEvoSet }" @click="setEvoMode(true)">
                使用進化套組
              </button>
            </div>
          </div>

          <!-- 購買時配置的能量骰公母面與能量晶片（置於招式上方） -->
          <PackContentsPanel :fighter="selectedFighter" :use-evo-set="useEvoSet" />

          <!-- 進化階段分頁 -->
          <div v-if="selectedFighter.canEvolve && useEvoSet" class="stage-tabs">
            <button
              type="button"
              class="stage-tab"
              :class="{ active: activeStage === 0 }"
              @click="activeStage = 0"
            >
              基礎「{{ pickText(selectedFighter.name) }}」
              <span class="mono">{{ selectedFighter.moves.length }}</span>
            </button>
            <button
              v-if="selectedFighter.evolutionLine?.[0]"
              type="button"
              class="stage-tab"
              :class="{ active: activeStage === 1 }"
              @click="activeStage = 1"
            >
              一階「{{ selectedFighter.evolutionLine[0].name }}」
              <span class="mono">{{ selectedFighter.evolutionLine[0].moves.length }}</span>
            </button>
            <button
              v-if="selectedFighter.evolutionLine?.[1]"
              type="button"
              class="stage-tab"
              :class="{ active: activeStage === 2 }"
              @click="activeStage = 2"
            >
              完全「{{ selectedFighter.evolutionLine[1].name }}」
              <span class="mono">{{ selectedFighter.evolutionLine[1].moves.length }}</span>
            </button>
          </div>

          <div class="dm-grid">
            <div v-for="mv in visibleMoves" :key="mv.code || mv.name" class="dm-card-wrap">
              <MoveCardVisual
                :move="mv"
                :fighter="stageFighter || selectedFighter"
                :next-stage-name="nextStageName"
                compact
              />
            </div>
          </div>
        </div>
      </div>
    </transition>
  </main>
</template>

<style scoped>
.dex-page {
  padding-bottom: 64px;
}
.dex-panel {
  padding: clamp(14px, 3vw, 22px);
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.picker-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.picker-search {
  flex: 1 1 160px;
  margin-left: auto;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--line-strong);
  font-size: 13px;
  min-width: 140px;
}
.dex-groups {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.group-title {
  margin: 0 0 10px;
  font-size: 13.5px;
  font-weight: 800;
  color: var(--sub);
}
.fighter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 136px), 1fr));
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
  font-size: 14px;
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

.dex-modal {
  width: min(920px, 100%);
  max-height: min(90vh, 90dvh);
  padding: clamp(14px, 2.8vw, 22px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  background: rgba(250, 250, 246, 0.98);
}
.dm-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.dm-info {
  display: flex;
  align-items: center;
  gap: 12px;
}
.dm-sub {
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
}
.dm-info h2 {
  margin: 2px 0 4px;
  font-size: clamp(18px, 3.2vw, 22px);
  font-weight: 900;
}
.dm-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}
.weak-lbl {
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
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
.evo-toggle-box {
  background: linear-gradient(135deg, #f6efff 0%, #fffbe8 100%);
  border: 1.5px solid #9a6cd4;
  border-radius: 12px;
  padding: 10px 12px;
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
.dm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 12px;
}
.dm-card-wrap {
  min-width: 0;
}
@media (max-width: 560px) {
  .dm-grid {
    grid-template-columns: 1fr;
  }
}
</style>

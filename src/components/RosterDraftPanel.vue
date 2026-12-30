<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS } from '../data/fighters'
import { useI18n } from '../i18n'
import { useSound } from '../composables/useSound'
import FighterFigure from './FighterFigure.vue'
import TypeBadge from './TypeBadge.vue'

const props = defineProps({
  labelA: { type: String, default: '玩家 A' },
  labelB: { type: String, default: '玩家 B' },
  isCpu: { type: Boolean, default: false },
  modeName: { type: String, default: '' },
})

const emit = defineEmits(['free', 'roster-complete'])

const { pickText } = useI18n()
const { playClick } = useSound()

const SELECTABLE = FIGHTERS.filter((f) => f.series !== 'evolution')

const step = ref('choose') // 'choose' | 'pickA' | 'handoff' | 'pickB'
const rosterA = ref([])
const rosterB = ref([])

const currentList = computed({
  get: () => (step.value === 'pickB' ? rosterB.value : rosterA.value),
  set: (v) => {
    if (step.value === 'pickB') rosterB.value = v
    else rosterA.value = v
  },
})
const currentLabel = computed(() => (step.value === 'pickB' ? props.labelB : props.labelA))

function isSelected(id) {
  return currentList.value.some((f) => f.id === id)
}

function toggleFighter(f) {
  if (currentList.value.some((x) => x.id === f.id)) {
    currentList.value = currentList.value.filter((x) => x.id !== f.id)
  } else if (currentList.value.length < 6) {
    currentList.value = [...currentList.value, f]
  }
  playClick()
}

function randomFillSix() {
  const pool = [...SELECTABLE].sort(() => Math.random() - 0.5).slice(0, 6)
  currentList.value = pool
  playClick()
}

function confirmRoster() {
  if (currentList.value.length !== 6) return
  playClick()
  if (step.value === 'pickA') {
    if (props.isCpu) {
      const cpuPool = [...SELECTABLE].sort(() => Math.random() - 0.5).slice(0, 6)
      emit('roster-complete', {
        rosterA: rosterA.value.map((f) => f.id),
        rosterB: cpuPool.map((f) => f.id),
      })
      return
    }
    step.value = 'handoff'
    return
  }
  emit('roster-complete', {
    rosterA: rosterA.value.map((f) => f.id),
    rosterB: rosterB.value.map((f) => f.id),
  })
}
</script>

<template>
  <section class="panel draft-panel">
    <!-- 選擇：自由選擇 vs 陣容選擇 -->
    <template v-if="step === 'choose'">
      <div class="draft-head">
        <span class="pill pill-dark">{{ modeName || '對戰前準備' }}</span>
        <h2>選擇選角方式</h2>
        <p>決定要在全部寶可夢中自由暗選，還是先雙方各自挑選 6 隻陣容公開後再暗選。</p>
      </div>

      <div class="draft-choice-grid">
        <button id="btn-pick-free" type="button" class="choice-card is-free" @click="playClick(); emit('free')">
          <span class="pill pill-lime">快速開打</span>
          <div class="cc-emoji" aria-hidden="true">🎯</div>
          <h3>自由選擇</h3>
          <p>直接進入原本的暗選模式，雙方可從全部 23 隻基礎寶可夢中自由挑選。</p>
        </button>

        <button id="btn-pick-roster" type="button" class="choice-card is-roster" @click="playClick(); step = 'pickA'">
          <span class="pill pill-dark">陣容對決</span>
          <div class="cc-emoji" aria-hidden="true">📋</div>
          <h3>陣容選擇</h3>
          <p>
            {{ labelA }} 先選 6 隻並隱藏 → {{ isCpu ? 'CPU 自動選 6 隻' : `${labelB} 選 6 隻` }} → 進入暗選時可看見對方 6 隻陣容，且只能從自己的 6 隻中選擇。
          </p>
        </button>
      </div>
    </template>

    <!-- 交接遮罩 -->
    <template v-else-if="step === 'handoff'">
      <div class="handoff-box">
        <div class="cc-emoji" aria-hidden="true">🙈</div>
        <h2>{{ labelA }} 的 6 隻陣容已隱藏！</h2>
        <p>請將裝置交給 <strong>{{ labelB }}</strong>，秘密挑選自己的 6 隻出戰陣容。</p>
        <button id="btn-roster-handoff" type="button" class="btn btn-lime" @click="playClick(); step = 'pickB'">
          我是 {{ labelB }}，開始選擇 6 隻 →
        </button>
      </div>
    </template>

    <!-- 挑選 6 隻陣容 -->
    <template v-else>
      <div class="pick-head">
        <div>
          <span class="pill pill-dark">陣容選擇 · {{ currentLabel }}</span>
          <h2>請選擇 6 隻寶可夢（{{ currentList.length }} / 6）</h2>
        </div>
        <div class="pick-head-btns">
          <button type="button" class="btn btn-secondary" @click="randomFillSix">隨機選 6 隻</button>
          <button type="button" class="btn btn-secondary" @click="step = 'choose'">← 返回</button>
        </div>
      </div>

      <!-- 已選 6 格預覽列 -->
      <div class="picked-strip">
        <div v-for="i in 6" :key="i" class="picked-slot" :class="{ filled: !!currentList[i - 1] }">
          <template v-if="currentList[i - 1]">
            <FighterFigure :fighter="currentList[i - 1]" :size="36" />
            <span>{{ pickText(currentList[i - 1].name) }}</span>
          </template>
          <span v-else class="mono empty-num">#{{ i }}</span>
        </div>
      </div>

      <div class="roster-grid">
        <button
          v-for="f in SELECTABLE"
          :key="f.id"
          type="button"
          class="roster-card"
          :class="{ selected: isSelected(f.id) }"
          @click="toggleFighter(f)"
        >
          <span v-if="isSelected(f.id)" class="sel-check">✓</span>
          <TypeBadge :type-id="f.type" compact />
          <FighterFigure :fighter="f" :size="48" />
          <strong>{{ pickText(f.name) }}</strong>
        </button>
      </div>

      <div class="draft-footer">
        <button
          id="btn-confirm-roster6"
          type="button"
          class="btn btn-lime"
          :disabled="currentList.length !== 6"
          @click="confirmRoster"
        >
          {{
            step === 'pickA'
              ? isCpu
                ? '✓ 確認 6 隻陣容並進入暗選'
                : `✓ 隱藏陣容，交給 ${labelB} 選 6 隻 →`
              : '✓ 雙方陣容完成，進入暗選！'
          }}
        </button>
      </div>
    </template>
  </section>
</template>

<style scoped>
.draft-panel {
  padding: clamp(16px, 3vw, 24px);
  background: rgba(255, 255, 255, 0.94);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.draft-head {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.draft-head h2 {
  margin: 0;
  font-size: clamp(20px, 4vw, 26px);
  font-weight: 900;
}
.draft-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--sub);
  font-weight: 600;
  max-width: 560px;
}
.draft-choice-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.choice-card {
  padding: 20px;
  border-radius: 18px;
  border: 2.5px solid rgba(31, 31, 29, 0.16);
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}
.choice-card.is-free {
  background: linear-gradient(155deg, #ffffff 0%, #f0fcdc 100%);
}
.choice-card.is-roster {
  background: linear-gradient(155deg, #ffffff 0%, #e4f1ff 100%);
}
.choice-card:hover {
  transform: translateY(-3px);
  border-color: var(--ink-strong);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.14);
}
.cc-emoji {
  font-size: 34px;
  line-height: 1;
}
.choice-card h3 {
  margin: 0;
  font-size: 22px;
  font-weight: 900;
}
.choice-card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: #343940;
  font-weight: 600;
}
.handoff-box {
  padding: 28px 18px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.handoff-box h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 900;
}
.handoff-box p {
  margin: 0;
  font-size: 14px;
  color: var(--sub);
}
.pick-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.pick-head h2 {
  margin: 4px 0 0;
  font-size: clamp(17px, 3vw, 22px);
  font-weight: 900;
}
.pick-head-btns {
  display: flex;
  gap: 8px;
}
.picked-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
}
.picked-slot {
  border-radius: 10px;
  border: 1.5px dashed var(--line-strong);
  background: var(--bg);
  min-height: 62px;
  padding: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 10.5px;
  font-weight: 800;
  gap: 2px;
}
.picked-slot.filled {
  border-style: solid;
  border-color: #6ab023;
  background: #f5ffea;
}
.empty-num {
  color: var(--sub);
  font-size: 12px;
}
.roster-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 104px), 1fr));
  gap: 8px;
  max-height: 360px;
  overflow-y: auto;
  padding: 2px;
}
.roster-card {
  position: relative;
  border: 1.5px solid var(--line);
  background: var(--bg);
  border-radius: 12px;
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}
.roster-card.selected {
  border: 2px solid #162400;
  background: #e9ffbe;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.14);
}
.sel-check {
  position: absolute;
  top: 4px;
  right: 5px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #162400;
  color: #c8ff3d;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.draft-footer {
  display: flex;
  justify-content: center;
}
.draft-footer .btn {
  min-width: 220px;
}
@media (max-width: 560px) {
  .draft-choice-grid {
    grid-template-columns: 1fr;
  }
  .picked-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .roster-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

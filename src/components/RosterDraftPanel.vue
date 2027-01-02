<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS } from '../data/fighters'
import { KANTO_LEADERS } from '../data/kantoLeaders'
import { findAnyFighterById } from '../utils/crossGen'
import { useLoadoutStore, clonePresetSnapshot } from '../composables/useLoadoutStore'
import { useI18n } from '../i18n'
import { useSound } from '../composables/useSound'
import FighterFigure from './FighterFigure.vue'
import TypeBadge from './TypeBadge.vue'

const props = defineProps({
  labelA: { type: String, default: '玩家 A' },
  labelB: { type: String, default: '玩家 B' },
  isCpu: { type: Boolean, default: false },
  crossGen: { type: Boolean, default: false },
  modeName: { type: String, default: '' },
})

const emit = defineEmits(['free', 'roster-complete'])

const { pickText } = useI18n()
const { playClick } = useSound()
const { teams, presetsForFighter } = useLoadoutStore()

const SELECTABLE = FIGHTERS.filter((f) => f.series !== 'evolution')

const step = ref('choose') // 'choose' | 'pickLeader' | 'pickA' | 'handoff' | 'pickB'
const selectedLeader = ref(null)
const rosterA = ref([])
const rosterB = ref([])
const presetsMapA = ref({}) // { [fighterId]: clonedPresetSnapshot }
const presetsMapB = ref({})
const selectedTeamIdA = ref('')
const selectedTeamIdB = ref('')

const GYM_LEADERS = KANTO_LEADERS.filter((l) => l.group === 'gym')
const ELITE_FOUR = KANTO_LEADERS.filter((l) => l.group === 'elite4')

function selectKantoLeader(leader) {
  selectedLeader.value = leader
  playClick()
  step.value = 'pickA'
}

const currentList = computed({
  get: () => (step.value === 'pickB' ? rosterB.value : rosterA.value),
  set: (v) => {
    if (step.value === 'pickB') rosterB.value = v
    else rosterA.value = v
  },
})

const currentPresetsMap = computed({
  get: () => (step.value === 'pickB' ? presetsMapB.value : presetsMapA.value),
  set: (v) => {
    if (step.value === 'pickB') presetsMapB.value = v
    else presetsMapA.value = v
  },
})

const currentTeamId = computed({
  get: () => (step.value === 'pickB' ? selectedTeamIdB.value : selectedTeamIdA.value),
  set: (v) => {
    if (step.value === 'pickB') selectedTeamIdB.value = v
    else selectedTeamIdA.value = v
  },
})

const currentLabel = computed(() => (step.value === 'pickB' ? props.labelB : props.labelA))

function isSelected(id) {
  return currentList.value.some((f) => f.id === id)
}

function toggleFighter(f) {
  if (currentList.value.some((x) => x.id === f.id)) {
    currentList.value = currentList.value.filter((x) => x.id !== f.id)
    const nextMap = { ...currentPresetsMap.value }
    delete nextMap[f.id]
    currentPresetsMap.value = nextMap
  } else if (currentList.value.length < 6) {
    currentList.value = [...currentList.value, f]
    // 若該寶可夢只有 1 種配置，預先帶入快照（此階段不顯示招式與能量骰）
    const pList = presetsForFighter(f.id)
    if (pList.length === 1) {
      currentPresetsMap.value = {
        ...currentPresetsMap.value,
        [f.id]: clonePresetSnapshot(pList[0]),
      }
    }
  }
  playClick()
}

function onSelectPresetForFighter(fighterId, presetId) {
  const nextMap = { ...currentPresetsMap.value }
  if (!presetId) {
    delete nextMap[fighterId]
  } else {
    const found = presetsForFighter(fighterId).find((p) => p.id === presetId)
    if (found) nextMap[fighterId] = clonePresetSnapshot(found)
  }
  currentPresetsMap.value = nextMap
  playClick()
}

function onLoadSavedTeam(teamId) {
  currentTeamId.value = teamId
  if (!teamId) return
  const team = teams.value.find((t) => t.id === teamId)
  if (!team) return
  const picked = []
  const pMap = {}
  for (const m of team.members) {
    const f = SELECTABLE.find((x) => x.id === m.fighterId)
    if (f && !picked.some((x) => x.id === f.id)) {
      picked.push(f)
      if (m.presetSnapshot) {
        pMap[f.id] = clonePresetSnapshot(m.presetSnapshot)
      }
    }
  }
  currentList.value = picked.slice(0, 6)
  currentPresetsMap.value = pMap
  playClick()
}

function randomFillSix() {
  const pool = [...SELECTABLE].sort(() => Math.random() - 0.5).slice(0, 6)
  currentList.value = pool
  currentPresetsMap.value = {}
  currentTeamId.value = ''
  playClick()
}

function cloneMap(map) {
  const out = {}
  for (const [fid, snap] of Object.entries(map || {})) {
    if (snap) out[fid] = clonePresetSnapshot(snap)
  }
  return out
}

function confirmRoster() {
  if (currentList.value.length !== 6) return
  playClick()
  if (step.value === 'pickA') {
    if (props.crossGen && selectedLeader.value) {
      emit('roster-complete', {
        rosterA: rosterA.value.map((f) => f.id),
        rosterB: [...selectedLeader.value.roster],
        presetsA: cloneMap(presetsMapA.value),
        presetsB: {},
        leaderId: selectedLeader.value.id,
        leaderName: selectedLeader.value.name,
        leaderTitle: selectedLeader.value.title,
      })
      return
    }
    if (props.isCpu) {
      const cpuPool = [...SELECTABLE].sort(() => Math.random() - 0.5).slice(0, 6)
      emit('roster-complete', {
        rosterA: rosterA.value.map((f) => f.id),
        rosterB: cpuPool.map((f) => f.id),
        presetsA: cloneMap(presetsMapA.value),
        presetsB: {},
      })
      return
    }
    step.value = 'handoff'
    return
  }
  emit('roster-complete', {
    rosterA: rosterA.value.map((f) => f.id),
    rosterB: rosterB.value.map((f) => f.id),
    presetsA: cloneMap(presetsMapA.value),
    presetsB: cloneMap(presetsMapB.value),
  })
}
</script>

<template>
  <section class="panel draft-panel">
    <!-- 選擇：自由選擇 vs 陣容選擇 / 與館主/四天王對戰 -->
    <template v-if="step === 'choose'">
      <div class="draft-head">
        <span class="pill pill-dark">{{ modeName || '對戰前準備' }}</span>
        <h2>{{ crossGen ? '選擇挑戰方式' : '選擇選角方式' }}</h2>
        <p>
          {{
            crossGen
              ? '使用新版寶可夢（伊布可進化為水／雷／火伊布！）自由挑戰舊版 Plakoro，或選擇初代館主／四天王！'
              : '決定要在全部寶可夢中自由暗選，還是先雙方各自挑選 6 隻陣容公開後再暗選。'
          }}
        </p>
      </div>

      <div class="draft-choice-grid">
        <button id="btn-pick-free" type="button" class="choice-card is-free" @click="playClick(); emit('free')">
          <span class="pill pill-lime">快速開打</span>
          <div class="cc-emoji" aria-hidden="true">🎯</div>
          <h3>自由選擇</h3>
          <p>
            {{
              crossGen
                ? '玩家從全部新版基礎寶可夢自由挑選，NPC 則隨機派出舊版 Plakoro 寶可夢應戰！'
                : '直接進入原本的暗選模式，雙方可從全部 23 隻基礎寶可夢中自由挑選。'
            }}
          </p>
        </button>

        <button
          id="btn-pick-roster"
          type="button"
          class="choice-card is-roster"
          @click="playClick(); step = crossGen ? 'pickLeader' : 'pickA'"
        >
          <span class="pill pill-dark">{{ crossGen ? '初代關都聯盟' : '陣容對決' }}</span>
          <div class="cc-emoji" aria-hidden="true">{{ crossGen ? '🏆' : '📋' }}</div>
          <h3>{{ crossGen ? '與館主/四天王對戰' : '陣容選擇' }}</h3>
          <p v-if="crossGen">
            挑戰初代 8 位道館館主與 4 位四天王！全數 36 隻舊版寶可夢依屬性與原作特色編入陣容。
          </p>
          <p v-else>
            {{
              isCpu
                ? `${labelA} 先選 6 隻並隱藏 → CPU 自動選 6 隻 → 進入暗選時可看見對方 6 隻陣容，且只能從自己的 6 隻中選擇。`
                : `${labelA} 先選 6 隻並隱藏 → ${labelB} 選 6 隻 → ${labelB} 先暗選 → 隱藏後再交由 ${labelA} 暗選（A→B→B→A）。`
            }}
          </p>
        </button>
      </div>
    </template>

    <!-- 跨世代：選擇初代 8 位館主 / 四天王 -->
    <template v-else-if="step === 'pickLeader'">
      <div class="pick-head">
        <div>
          <span class="pill pill-dark">與館主/四天王對戰</span>
          <h2>選擇要挑戰的道館館主或四天王</h2>
        </div>
        <button type="button" class="btn btn-secondary" @click="step = 'choose'">← 返回</button>
      </div>

      <h3 class="leader-group-title">🏟️ 關都 8 位道館館主</h3>
      <div class="leader-grid">
        <button
          v-for="ld in GYM_LEADERS"
          :id="`btn-leader-${ld.id}`"
          :key="ld.id"
          type="button"
          class="leader-card"
          :style="{ background: ld.accent }"
          @click="selectKantoLeader(ld)"
        >
          <div class="ld-top">
            <span class="ld-emoji">{{ ld.badgeEmoji }}</span>
            <div>
              <strong>{{ ld.name }}</strong>
              <small>{{ ld.title }} · {{ ld.specialty }}</small>
            </div>
          </div>
          <p class="ld-quote">「{{ ld.quote }}」</p>
          <div class="ld-roster">
            <div v-for="id in ld.roster" :key="id" class="ld-mon" :class="{ legacy: id.startsWith('legacy-') }">
              <span v-if="id.startsWith('legacy-')" class="ld-tag">舊</span>
              <FighterFigure v-if="findAnyFighterById(id)" :fighter="findAnyFighterById(id)" :size="30" />
              <span>{{ findAnyFighterById(id)?.name?.['zh-TW'] || id }}</span>
            </div>
          </div>
        </button>
      </div>

      <h3 class="leader-group-title">👑 關都四天王</h3>
      <div class="leader-grid">
        <button
          v-for="ld in ELITE_FOUR"
          :id="`btn-leader-${ld.id}`"
          :key="ld.id"
          type="button"
          class="leader-card"
          :style="{ background: ld.accent }"
          @click="selectKantoLeader(ld)"
        >
          <div class="ld-top">
            <span class="ld-emoji">{{ ld.badgeEmoji }}</span>
            <div>
              <strong>{{ ld.name }}</strong>
              <small>{{ ld.title }} · {{ ld.specialty }}</small>
            </div>
          </div>
          <p class="ld-quote">「{{ ld.quote }}」</p>
          <div class="ld-roster">
            <div v-for="id in ld.roster" :key="id" class="ld-mon" :class="{ legacy: id.startsWith('legacy-') }">
              <span v-if="id.startsWith('legacy-')" class="ld-tag">舊</span>
              <FighterFigure v-if="findAnyFighterById(id)" :fighter="findAnyFighterById(id)" :size="30" />
              <span>{{ findAnyFighterById(id)?.name?.['zh-TW'] || id }}</span>
            </div>
          </div>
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
          <span class="pill pill-dark">
            {{ crossGen && selectedLeader ? `挑戰：${selectedLeader.name}（${selectedLeader.title}）` : `陣容選擇 · ${currentLabel}` }}
          </span>
          <h2>請選擇 6 隻寶可夢（{{ currentList.length }} / 6）</h2>
        </div>
        <div class="pick-head-btns">
          <button type="button" class="btn btn-secondary" @click="randomFillSix">隨機選 6 隻</button>
          <button type="button" class="btn btn-secondary" @click="step = crossGen ? 'pickLeader' : 'choose'">← 返回</button>
        </div>
      </div>

      <!-- 加入隊伍下拉選單（此階段不顯示能量骰與招式卡） -->
      <div class="load-team-bar">
        <label class="lt-label">
          <span>加入隊伍：</span>
          <select
            id="select-load-team"
            class="lt-select"
            :value="currentTeamId"
            @change="onLoadSavedTeam($event.target.value)"
          >
            <option value="">
              {{ teams.length ? '選擇已儲存的隊伍帶入...' : '尚未建立隊伍（可至主頁「配置」新增）' }}
            </option>
            <option v-for="tm in teams" :key="tm.id" :value="tm.id">
              {{ tm.name }}
            </option>
          </select>
        </label>
        <small class="lt-hint">※ 招式與能量骰配置將於暗選階段才顯示，臨時調整不會更動原儲存隊伍</small>
      </div>

      <!-- 已選 6 格預覽列（若該寶可夢有儲存配置，僅以下拉選單選擇配置名稱） -->
      <div class="picked-strip">
        <div v-for="i in 6" :key="i" class="picked-slot" :class="{ filled: !!currentList[i - 1] }">
          <template v-if="currentList[i - 1]">
            <FighterFigure :fighter="currentList[i - 1]" :size="36" />
            <span>{{ pickText(currentList[i - 1].name) }}</span>
            <select
              v-if="presetsForFighter(currentList[i - 1].id).length > 0"
              class="slot-preset-sel"
              :value="currentPresetsMap[currentList[i - 1].id]?.id || ''"
              @change="onSelectPresetForFighter(currentList[i - 1].id, $event.target.value)"
            >
              <option value="">預設配置</option>
              <option
                v-for="p in presetsForFighter(currentList[i - 1].id)"
                :key="p.id"
                :value="p.id"
              >
                {{ p.name }}
              </option>
            </select>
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
              : `✓ 雙方陣容完成，由 ${labelB} 先暗選！`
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
  gap: 14px;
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
.load-team-bar {
  background: #f0f7ff;
  border: 1.5px solid #96bddf;
  border-radius: 12px;
  padding: 9px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.lt-label {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 900;
  color: #153c5e;
}
.lt-select {
  flex: 1 1 200px;
  min-width: 160px;
  padding: 6px 10px;
  border-radius: 9px;
  border: 1.5px solid #4c86b8;
  background: #ffffff;
  font-size: 13px;
  font-weight: 700;
}
.lt-hint {
  font-size: 11px;
  font-weight: 700;
  color: #466987;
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
  min-height: 76px;
  padding: 5px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 10.5px;
  font-weight: 800;
  gap: 3px;
}
.picked-slot.filled {
  border-style: solid;
  border-color: #6ab023;
  background: #f5ffea;
}
.slot-preset-sel {
  width: 100%;
  max-width: 100%;
  padding: 2px 4px;
  border-radius: 6px;
  border: 1px solid #6ab023;
  background: #ffffff;
  font-size: 10px;
  font-weight: 700;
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
.leader-group-title {
  margin: 8px 0 2px;
  font-size: 16px;
  font-weight: 900;
  color: var(--ink-strong);
}
.leader-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.leader-card {
  border: 2px solid rgba(31, 31, 29, 0.16);
  border-radius: 16px;
  padding: 12px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}
.leader-card:hover {
  transform: translateY(-2px);
  border-color: var(--ink-strong);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.14);
}
.ld-top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ld-emoji {
  font-size: 28px;
  line-height: 1;
}
.ld-top strong {
  display: block;
  font-size: 17px;
  font-weight: 900;
  color: var(--ink-strong);
}
.ld-top small {
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #3f444a;
}
.ld-quote {
  margin: 0;
  font-size: 11.5px;
  font-weight: 600;
  color: #2f3338;
  font-style: italic;
}
.ld-roster {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 4px;
}
.ld-mon {
  position: relative;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(31, 31, 29, 0.12);
  padding: 3px 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-size: 9px;
  font-weight: 800;
  gap: 2px;
}
.ld-mon.legacy {
  border-color: #d4891c;
  background: rgba(255, 248, 224, 0.96);
}
.ld-tag {
  position: absolute;
  top: 1px;
  left: 2px;
  font-size: 8px;
  font-weight: 900;
  padding: 0 2px;
  border-radius: 3px;
  background: #8a4b00;
  color: #fff;
}
@media (max-width: 720px) {
  .leader-grid {
    grid-template-columns: 1fr;
  }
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
  .ld-roster {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

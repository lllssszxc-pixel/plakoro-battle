<script setup>
import { ref, computed } from 'vue'
import { FIGHTERS } from '../data/fighters'
import { getType } from '../data/types'
import { isEvoMoveLocked } from '../utils/evolution'
import { createOptimalDiceSet, cloneDiceList } from '../utils/virtualDice'
import {
  useLoadoutStore,
  MAX_PRESETS_PER_FIGHTER,
  MAX_TEAMS,
  getNormalDieImg,
  clonePresetSnapshot,
} from '../composables/useLoadoutStore'
import { useI18n } from '../i18n'
import { useStore } from '../composables/useStore'
import { useSound } from '../composables/useSound'
import { assetUrl } from '../utils/assetUrl'
import ViewHeader from '../components/ViewHeader.vue'
import FighterFigure from '../components/FighterFigure.vue'
import TypeBadge from '../components/TypeBadge.vue'
import FighterPickerModal from '../components/FighterPickerModal.vue'
import MovePickerModal from '../components/MovePickerModal.vue'
import MoveCardVisual from '../components/MoveCardVisual.vue'

const { pickText } = useI18n()
const { showToast } = useStore()
const { playClick } = useSound()
const {
  teams,
  presets,
  groupedPresetFighters,
  presetsForFighter,
  addPreset,
  deletePreset,
  addTeam,
  updateTeam,
  deleteTeam,
} = useLoadoutStore()

const activeTab = ref('teams') // 'teams' | 'presets'

// ======= 我的配置：新增流程 =======
const fighterPickerOpen = ref(false)
const movePickerOpen = ref(false)
const nameModalOpen = ref(false)
const draftPreset = ref(null) // { fighter, useEvoSet, baseMoves, evo1Moves, evo2Moves, diceMode, energyDice }
const presetNameInput = ref('')

// 我的配置：分類下拉選單 & 詳情視窗
const openDropdownFighterId = ref(null)
const viewingPreset = ref(null) // preset object
const viewingPresetStage = ref(0)

function startAddPreset() {
  playClick()
  fighterPickerOpen.value = true
}

function onSelectPresetFighter(fighter) {
  const existing = presetsForFighter(fighter.id)
  if (existing.length >= MAX_PRESETS_PER_FIGHTER) {
    showToast(`「${pickText(fighter.name)}」已達上限 ${MAX_PRESETS_PER_FIGHTER} 種配置，請先刪除舊配置`)
    return
  }
  const baseMoves = [0, 1, 2, 3].filter((i) => i < fighter.moves.length)
  const baseObjs = baseMoves.map((i) => fighter.moves[i]).filter(Boolean)
  draftPreset.value = {
    fighter,
    useEvoSet: false,
    baseMoves,
    evo1Moves: fighter.evolutionLine?.[0]
      ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[0].moves.length)
      : [],
    evo2Moves: fighter.evolutionLine?.[1]
      ? [0, 1, 2, 3].filter((i) => i < fighter.evolutionLine[1].moves.length)
      : [],
    diceMode: 'optimal',
    energyDice: createOptimalDiceSet(fighter, baseObjs, 3),
  }
  fighterPickerOpen.value = false
  movePickerOpen.value = true
  playClick()
}

function refreshDraftOptimalDice() {
  const d = draftPreset.value
  if (!d || d.diceMode === 'custom') return
  const baseObjs = d.baseMoves.map((i) => d.fighter.moves[i]).filter(Boolean)
  d.energyDice = createOptimalDiceSet(d.fighter, baseObjs, 3)
}

function setDraftEvoSet(val) {
  const d = draftPreset.value
  if (!d) return
  d.useEvoSet = val
  if (!val) {
    const prevLen = d.baseMoves.length
    const filtered = d.baseMoves.filter((i) => !d.fighter.moves[i]?.isEvolutionCard)
    while (filtered.length < prevLen) {
      const nextIdx = d.fighter.moves.findIndex((mv, i) => !mv.isEvolutionCard && !filtered.includes(i))
      if (nextIdx === -1) break
      filtered.push(nextIdx)
    }
    d.baseMoves = filtered.length ? filtered.sort((a, b) => a - b) : [0]
  }
  refreshDraftOptimalDice()
  playClick()
}

function toggleDraftMove(stageKey, mIdx) {
  const d = draftPreset.value
  if (!d) return
  if (stageKey === 'baseMoves') {
    const mv = d.fighter.moves[mIdx]
    if (isEvoMoveLocked(mv, d.useEvoSet)) {
      showToast('請先開啟「使用進化套組」才能勾選「進化！」招式卡')
      return
    }
  }
  const arr = d[stageKey]
  if (arr.includes(mIdx)) {
    if (arr.length <= 1) {
      showToast('每階段至少保留 1 張招式卡')
      return
    }
    d[stageKey] = arr.filter((i) => i !== mIdx)
  } else {
    if (arr.length >= 4) {
      showToast('每階段最多選擇 4 張招式卡')
      return
    }
    d[stageKey] = [...arr, mIdx].sort((a, b) => a - b)
  }
  if (stageKey === 'baseMoves') refreshDraftOptimalDice()
}

function onConfirmDraftMoves() {
  movePickerOpen.value = false
  if (!draftPreset.value) return
  const count = presetsForFighter(draftPreset.value.fighter.id).length
  presetNameInput.value = `${pickText(draftPreset.value.fighter.name)} 配置 ${count + 1}`
  nameModalOpen.value = true
  playClick()
}

function saveNewPreset() {
  const d = draftPreset.value
  if (!d) return
  const res = addPreset({
    fighterId: d.fighter.id,
    name: presetNameInput.value,
    useEvoSet: d.useEvoSet,
    baseMoves: d.baseMoves,
    evo1Moves: d.evo1Moves,
    evo2Moves: d.evo2Moves,
    diceMode: d.diceMode,
    energyDice: d.energyDice,
  })
  if (!res.ok) {
    showToast(res.error)
    return
  }
  nameModalOpen.value = false
  draftPreset.value = null
  playClick()
  showToast(`已儲存配置「${res.preset.name}」`)
}

function onClickFighterGroup(group) {
  playClick()
  if (group.presets.length === 1) {
    openPresetDetail(group.presets[0])
    return
  }
  openDropdownFighterId.value =
    openDropdownFighterId.value === group.fighterId ? null : group.fighterId
}

function onPickPresetFromDropdown(group, presetId) {
  if (!presetId) return
  const p = group.presets.find((x) => x.id === presetId)
  if (p) {
    openDropdownFighterId.value = null
    openPresetDetail(p)
  }
}

function openPresetDetail(preset) {
  viewingPreset.value = preset
  viewingPresetStage.value = 0
  playClick()
}

function closePresetDetail() {
  viewingPreset.value = null
}

function handleDeleteViewingPreset() {
  if (!viewingPreset.value) return
  const nm = viewingPreset.value.name
  deletePreset(viewingPreset.value.id)
  viewingPreset.value = null
  playClick()
  showToast(`已刪除配置「${nm}」`)
}

const viewingFighter = computed(() =>
  viewingPreset.value ? FIGHTERS.find((f) => f.id === viewingPreset.value.fighterId) || null : null
)
const viewingStageFighter = computed(() => {
  const f = viewingFighter.value
  if (!f) return null
  if (viewingPresetStage.value === 1 && f.evolutionLine?.[0]) return f.evolutionLine[0]
  if (viewingPresetStage.value === 2 && f.evolutionLine?.[1]) return f.evolutionLine[1]
  return f
})
const viewingStageMoves = computed(() => {
  const p = viewingPreset.value
  const sf = viewingStageFighter.value
  if (!p || !sf) return []
  const idxs =
    viewingPresetStage.value === 1
      ? p.evo1Moves || []
      : viewingPresetStage.value === 2
        ? p.evo2Moves || []
        : p.baseMoves || []
  return idxs.map((i) => sf.moves[i]).filter(Boolean)
})

function typeLabel(tid) {
  return pickText(getType(tid).label)
}

// ======= 我的隊伍：新增／編輯流程 =======
const teamModalOpen = ref(false)
const editingTeamId = ref(null)
const teamNameInput = ref('')
const selectedPresetByFighter = ref({}) // { [fighterId]: presetId }
const selectedTeamFighterIds = ref([]) // max 6 unique fighterIds
const viewingTeam = ref(null)

function startCreateTeam() {
  if (teams.value.length >= MAX_TEAMS) {
    showToast(`最多只能儲存 ${MAX_TEAMS} 個隊伍，請先刪除舊隊伍`)
    return
  }
  if (groupedPresetFighters.value.length === 0) {
    showToast('請先至「我的配置」新增至少 6 隻不同寶可夢的配置！')
    activeTab.value = 'presets'
    return
  }
  editingTeamId.value = null
  teamNameInput.value = `隊伍 ${teams.value.length + 1}`
  const defaults = {}
  for (const g of groupedPresetFighters.value) {
    if (g.presets[0]) defaults[g.fighterId] = g.presets[0].id
  }
  selectedPresetByFighter.value = defaults
  selectedTeamFighterIds.value = []
  teamModalOpen.value = true
  playClick()
}

function startEditTeam(team) {
  viewingTeam.value = null
  editingTeamId.value = team.id
  teamNameInput.value = team.name
  const defaults = {}
  for (const g of groupedPresetFighters.value) {
    if (g.presets[0]) defaults[g.fighterId] = g.presets[0].id
  }
  for (const m of team.members) {
    if (m.presetId) defaults[m.fighterId] = m.presetId
  }
  selectedPresetByFighter.value = defaults
  selectedTeamFighterIds.value = team.members.map((m) => m.fighterId)
  teamModalOpen.value = true
  playClick()
}

function toggleTeamFighter(fighterId) {
  if (selectedTeamFighterIds.value.includes(fighterId)) {
    selectedTeamFighterIds.value = selectedTeamFighterIds.value.filter((id) => id !== fighterId)
  } else if (selectedTeamFighterIds.value.length < 6) {
    selectedTeamFighterIds.value = [...selectedTeamFighterIds.value, fighterId]
  } else {
    showToast('每組隊伍固定 6 隻寶可夢')
  }
  playClick()
}

function saveTeamModal() {
  if (selectedTeamFighterIds.value.length !== 6) {
    showToast('請選滿 6 隻不重複的寶可夢')
    return
  }
  const members = selectedTeamFighterIds.value.map((fid) => {
    const chosenId = selectedPresetByFighter.value[fid]
    const allForF = presetsForFighter(fid)
    const preset = allForF.find((p) => p.id === chosenId) || allForF[0]
    return {
      fighterId: fid,
      presetId: preset?.id || '',
      presetSnapshot: clonePresetSnapshot(preset),
    }
  })

  const res = editingTeamId.value
    ? updateTeam(editingTeamId.value, teamNameInput.value, members)
    : addTeam(teamNameInput.value, members)

  if (!res.ok) {
    showToast(res.error)
    return
  }
  teamModalOpen.value = false
  playClick()
  showToast(editingTeamId.value ? `已更新隊伍「${res.team.name}」` : `已儲存隊伍「${res.team.name}」`)
}

function handleDeleteTeam(team) {
  deleteTeam(team.id)
  if (viewingTeam.value?.id === team.id) viewingTeam.value = null
  playClick()
  showToast(`已刪除隊伍「${team.name}」`)
}
</script>

<template>
  <main class="view-shell cfg-page">
    <ViewHeader
      title="配置"
      subtitle="管理「我的配置」（單隻最多 5 種）與「我的隊伍」（6 隻不重複，最多 5 隊），對戰時可直接帶入！"
      back-to="entry"
    />

    <!-- 兩大分頁：我的隊伍 / 我的配置 -->
    <div class="cfg-tabs">
      <button
        id="tab-cfg-teams"
        type="button"
        class="cfg-tab"
        :class="{ active: activeTab === 'teams' }"
        @click="activeTab = 'teams'; playClick()"
      >
        👥 我的隊伍 <span class="mono">{{ teams.length }}/{{ MAX_TEAMS }}</span>
      </button>
      <button
        id="tab-cfg-presets"
        type="button"
        class="cfg-tab"
        :class="{ active: activeTab === 'presets' }"
        @click="activeTab = 'presets'; playClick()"
      >
        🧰 我的配置 <span class="mono">{{ presets.length }}</span>
      </button>
    </div>

    <!-- ===== 我的隊伍 ===== -->
    <section v-if="activeTab === 'teams'" class="panel cfg-panel">
      <div class="cfg-grid">
        <!-- + 新增隊伍卡片 -->
        <button
          id="btn-add-team"
          type="button"
          class="add-card"
          :disabled="teams.length >= MAX_TEAMS"
          @click="startCreateTeam"
        >
          <span class="add-plus">＋</span>
          <strong>新增隊伍</strong>
          <small class="mono">{{ teams.length }} / {{ MAX_TEAMS }} 隊</small>
        </button>

        <!-- 已儲存隊伍卡片 -->
        <article
          v-for="team in teams"
          :key="team.id"
          class="team-card"
          @click="viewingTeam = team; playClick()"
        >
          <div class="tc-head">
            <strong>{{ team.name }}</strong>
            <span class="pill pill-lime mono">6 隻</span>
          </div>
          <div class="tc-dice-row">
            <div v-for="m in team.members" :key="m.fighterId" class="tc-mini-die">
              <img :src="assetUrl(getNormalDieImg(m.fighterId))" :alt="m.fighterId" />
              <span>{{ m.presetSnapshot?.name || '' }}</span>
            </div>
          </div>
        </article>
      </div>

      <p v-if="teams.length === 0" class="empty-note">
        目前尚無隊伍。請先到「我的配置」建立至少 6 隻不同寶可夢的配置，再點擊上方 <strong>＋</strong> 組建隊伍！
      </p>
    </section>

    <!-- ===== 我的配置 ===== -->
    <section v-else class="panel cfg-panel">
      <div class="preset-grid">
        <!-- + 新增配置卡片 -->
        <button id="btn-add-preset" type="button" class="add-card" @click="startAddPreset">
          <span class="add-plus">＋</span>
          <strong>新增配置</strong>
          <small>單隻最多 {{ MAX_PRESETS_PER_FIGHTER }} 種</small>
        </button>

        <!-- 依各寶可夢普通角色骰分類 -->
        <article
          v-for="group in groupedPresetFighters"
          :key="group.fighterId"
          class="preset-group-card"
        >
          <button type="button" class="pg-btn" @click="onClickFighterGroup(group)">
            <div class="pg-top">
              <TypeBadge :type-id="group.fighter.type" compact />
              <span class="mono pg-count">{{ group.presets.length }}/{{ MAX_PRESETS_PER_FIGHTER }}</span>
            </div>
            <img :src="assetUrl(group.normalDieImg)" :alt="pickText(group.fighter.name)" class="pg-die-img" />
            <strong class="pg-name">{{ pickText(group.fighter.name) }}</strong>
            <small v-if="group.presets.length === 1" class="pg-single-lbl">
              {{ group.presets[0].name }}
            </small>
            <small v-else class="pg-multi-lbl">
              點選展開 {{ group.presets.length }} 種配置 ▾
            </small>
          </button>

          <!-- 多種設置時的下拉選單 -->
          <select
            v-if="group.presets.length >= 2 && openDropdownFighterId === group.fighterId"
            class="pg-select"
            :value="''"
            @change="onPickPresetFromDropdown(group, $event.target.value)"
          >
            <option value="">請選擇要檢視的配置...</option>
            <option v-for="p in group.presets" :key="p.id" :value="p.id">
              {{ p.name }}（{{ p.diceMode === 'custom' ? '自定義骰' : '最佳骰' }}）
            </option>
          </select>
        </article>
      </div>

      <p v-if="groupedPresetFighters.length === 0" class="empty-note">
        目前尚無儲存配置。點擊上方 <strong>＋</strong> 選擇寶可夢、設定招式卡與能量骰並命名儲存！
      </p>
    </section>

    <!-- 選角彈窗（新增配置） -->
    <FighterPickerModal
      :open="fighterPickerOpen"
      title="選擇要建立配置的寶可夢"
      @close="fighterPickerOpen = false"
      @select="onSelectPresetFighter"
    />

    <!-- 招式卡與能量骰編輯彈窗（與對戰相同介面） -->
    <MovePickerModal
      :open="movePickerOpen && !!draftPreset"
      :fighter="draftPreset?.fighter || null"
      :use-evo-set="draftPreset?.useEvoSet || false"
      :base-moves="draftPreset?.baseMoves || []"
      :evo1-moves="draftPreset?.evo1Moves || []"
      :evo2-moves="draftPreset?.evo2Moves || []"
      :show-energy-dice="true"
      :energy-dice="draftPreset?.energyDice || []"
      :dice-mode="draftPreset?.diceMode || 'optimal'"
      title="設定招式與能量骰"
      @update:use-evo-set="setDraftEvoSet"
      @update:dice-mode="(m) => { if (draftPreset) draftPreset.diceMode = m }"
      @update:energy-dice="(d) => { if (draftPreset) draftPreset.energyDice = cloneDiceList(d) }"
      @toggle-base="(i) => toggleDraftMove('baseMoves', i)"
      @toggle-evo1="(i) => toggleDraftMove('evo1Moves', i)"
      @toggle-evo2="(i) => toggleDraftMove('evo2Moves', i)"
      @close="movePickerOpen = false; draftPreset = null"
      @confirm="onConfirmDraftMoves"
    />

    <!-- 配置命名儲存彈窗 -->
    <transition name="fade-slide">
      <div v-if="nameModalOpen && draftPreset" class="modal-backdrop" @click.self="nameModalOpen = false">
        <div class="modal-card name-modal">
          <h3>為配置命名</h3>
          <p>寶可夢：<strong>{{ pickText(draftPreset.fighter.name) }}</strong>（已選 {{ draftPreset.baseMoves.length }} 張招式 · {{ draftPreset.diceMode === 'custom' ? '自定義能量骰' : '最佳配置能量骰' }}）</p>
          <input
            id="input-preset-name"
            v-model="presetNameInput"
            type="text"
            maxlength="20"
            placeholder="輸入配置名稱..."
            class="name-input"
            @keyup.enter="saveNewPreset"
          />
          <div class="nm-actions">
            <button type="button" class="btn btn-secondary" @click="nameModalOpen = false; movePickerOpen = true">← 返回修改</button>
            <button id="btn-save-preset" type="button" class="btn btn-lime" @click="saveNewPreset">✓ 儲存配置</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 檢視單一配置詳情視窗（右上角 ✕ 關閉、最下方 刪除配置） -->
    <transition name="fade-slide">
      <div v-if="viewingPreset && viewingFighter" class="modal-backdrop" @click.self="closePresetDetail">
        <div class="modal-card detail-modal">
          <div class="dm-head">
            <div class="dm-title-wrap">
              <img :src="assetUrl(getNormalDieImg(viewingFighter.id))" :alt="pickText(viewingFighter.name)" class="dm-die" />
              <div>
                <div class="dm-sub mono">{{ pickText(viewingFighter.name) }} · {{ viewingPreset.diceMode === 'custom' ? '自定義能量骰' : '最佳配置' }}</div>
                <h2>{{ viewingPreset.name }}</h2>
              </div>
            </div>
            <button id="btn-close-preset-detail" type="button" class="close-x" @click="closePresetDetail" aria-label="關閉">✕</button>
          </div>

          <!-- 能量骰 6 面總覽 -->
          <div class="dice-summary-box">
            <strong>🎲 能量骰配置（3 顆）</strong>
            <div class="ds-grid">
              <div v-for="(die, di) in viewingPreset.energyDice" :key="di" class="ds-card">
                <span class="mono ds-idx">#{{ di + 1 }}</span>
                <div class="ds-faces">
                  <span class="ds-chip" title="公面">公:{{ typeLabel(die.male) }}</span>
                  <span class="ds-chip" title="母面">母:{{ typeLabel(die.female) }}</span>
                  <span class="ds-chip">{{ typeLabel(die.single1) }}</span>
                  <span class="ds-chip">{{ typeLabel(die.single2) }}</span>
                  <span class="ds-chip">{{ typeLabel(die.dual1[0]) }}+{{ typeLabel(die.dual1[1]) }}</span>
                  <span class="ds-chip">{{ typeLabel(die.dual2[0]) }}+{{ typeLabel(die.dual2[1]) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 進化分頁 -->
          <div v-if="viewingPreset.useEvoSet && viewingFighter.canEvolve" class="stage-tabs">
            <button type="button" class="stage-tab" :class="{ active: viewingPresetStage === 0 }" @click="viewingPresetStage = 0">
              基礎「{{ pickText(viewingFighter.name) }}」
            </button>
            <button
              v-if="viewingFighter.evolutionLine?.[0]"
              type="button"
              class="stage-tab"
              :class="{ active: viewingPresetStage === 1 }"
              @click="viewingPresetStage = 1"
            >
              一階「{{ viewingFighter.evolutionLine[0].name }}」
            </button>
            <button
              v-if="viewingFighter.evolutionLine?.[1]"
              type="button"
              class="stage-tab"
              :class="{ active: viewingPresetStage === 2 }"
              @click="viewingPresetStage = 2"
            >
              完全「{{ viewingFighter.evolutionLine[1].name }}」
            </button>
          </div>

          <div class="dm-moves-grid">
            <MoveCardVisual
              v-for="mv in viewingStageMoves"
              :key="mv.code || mv.name"
              :move="mv"
              :fighter="viewingStageFighter"
              compact
            />
          </div>

          <!-- 最下方：刪除配置按鈕 -->
          <div class="dm-footer">
            <button id="btn-delete-preset" type="button" class="btn-danger-full" @click="handleDeleteViewingPreset">
              刪除配置
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 新增／編輯 6 隻隊伍彈窗 -->
    <transition name="fade-slide">
      <div v-if="teamModalOpen" class="modal-backdrop" @click.self="teamModalOpen = false">
        <div class="modal-card team-builder-modal">
          <div class="dm-head">
            <h3>{{ editingTeamId ? '編輯隊伍' : '新增隊伍' }}（{{ selectedTeamFighterIds.length }} / 6）</h3>
            <button type="button" class="close-x" @click="teamModalOpen = false">✕</button>
          </div>

          <label class="team-name-row">
            <span>隊伍名稱：</span>
            <input id="input-team-name" v-model="teamNameInput" type="text" maxlength="20" class="name-input" placeholder="輸入隊伍名稱..." />
          </label>

          <p class="tb-hint">從「我的配置」挑選 6 隻<strong>不重複</strong>的寶可夢（若有多種配置可用下拉選單切換）：</p>

          <div class="tb-grid">
            <article
              v-for="g in groupedPresetFighters"
              :key="g.fighterId"
              class="tb-card"
              :class="{ selected: selectedTeamFighterIds.includes(g.fighterId) }"
            >
              <button type="button" class="tb-pick-btn" @click="toggleTeamFighter(g.fighterId)">
                <span v-if="selectedTeamFighterIds.includes(g.fighterId)" class="sel-check">✓</span>
                <img :src="assetUrl(g.normalDieImg)" :alt="pickText(g.fighter.name)" class="tb-die" />
                <strong>{{ pickText(g.fighter.name) }}</strong>
              </button>
              <select
                v-if="g.presets.length >= 2"
                v-model="selectedPresetByFighter[g.fighterId]"
                class="tb-select"
              >
                <option v-for="p in g.presets" :key="p.id" :value="p.id">{{ p.name }}</option>
              </select>
              <small v-else class="tb-single-name">{{ g.presets[0]?.name }}</small>
            </article>
          </div>

          <div class="tb-footer">
            <button
              id="btn-save-team"
              type="button"
              class="btn btn-lime"
              :disabled="selectedTeamFighterIds.length !== 6"
              @click="saveTeamModal"
            >
              ✓ 儲存隊伍
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 檢視已儲存隊伍彈窗 -->
    <transition name="fade-slide">
      <div v-if="viewingTeam" class="modal-backdrop" @click.self="viewingTeam = null">
        <div class="modal-card detail-modal">
          <div class="dm-head">
            <div>
              <div class="dm-sub">我的隊伍（6 隻）</div>
              <h2>{{ viewingTeam.name }}</h2>
            </div>
            <button type="button" class="close-x" @click="viewingTeam = null">✕</button>
          </div>

          <div class="vt-grid">
            <article v-for="m in viewingTeam.members" :key="m.fighterId" class="vt-card">
              <img :src="assetUrl(getNormalDieImg(m.fighterId))" :alt="m.fighterId" />
              <strong>{{ pickText((FIGHTERS.find((f) => f.id === m.fighterId) || {}).name || { 'zh-TW': m.fighterId }) }}</strong>
              <span class="pill pill-soft">{{ m.presetSnapshot?.name || '預設' }}</span>
              <small>{{ m.presetSnapshot?.diceMode === 'custom' ? '自定義骰' : '最佳骰' }} · {{ (m.presetSnapshot?.baseMoves || []).length }} 招</small>
            </article>
          </div>

          <div class="vt-actions">
            <button type="button" class="btn btn-secondary" @click="startEditTeam(viewingTeam)">編輯隊伍</button>
            <button type="button" class="btn-danger-full" @click="handleDeleteTeam(viewingTeam)">刪除隊伍</button>
          </div>
        </div>
      </div>
    </transition>
  </main>
</template>

<style scoped>
.cfg-page {
  padding-bottom: 64px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.cfg-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.cfg-tab {
  padding: 12px 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.88);
  border: 2px solid rgba(31, 31, 29, 0.14);
  font-size: 14.5px;
  font-weight: 900;
  color: var(--ink-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.cfg-tab.active {
  background: var(--lime);
  border-color: var(--ink-strong);
  color: var(--lime-ink);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
}
.cfg-panel {
  padding: clamp(14px, 3vw, 22px);
  background: rgba(255, 255, 255, 0.94);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.cfg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 12px;
}
.preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 148px), 1fr));
  gap: 12px;
}
.add-card {
  min-height: 150px;
  border-radius: 16px;
  border: 2.5px dashed rgba(31, 31, 29, 0.35);
  background: rgba(246, 252, 232, 0.72);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: var(--ink-strong);
  transition: transform 0.12s ease, border-color 0.12s ease;
}
.add-card:hover:not(:disabled) {
  transform: translateY(-2px);
  border-color: var(--ink-strong);
  background: rgba(235, 250, 198, 0.9);
}
.add-card:disabled {
  opacity: 0.45;
}
.add-plus {
  font-size: 38px;
  font-weight: 900;
  line-height: 1;
}
.team-card {
  border-radius: 16px;
  border: 2px solid var(--line-strong);
  background: linear-gradient(155deg, #ffffff 0%, #f1f7ff 100%);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
}
.tc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.tc-dice-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.tc-mini-die {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-size: 10px;
  font-weight: 800;
  gap: 2px;
}
.tc-mini-die img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}
.preset-group-card {
  border-radius: 16px;
  border: 2px solid var(--line);
  background: var(--bg);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.pg-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: 0;
  padding: 0;
  width: 100%;
}
.pg-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pg-count {
  font-size: 11px;
  font-weight: 900;
  color: var(--sub);
}
.pg-die-img {
  width: 72px;
  height: 72px;
  object-fit: contain;
}
.pg-name {
  font-size: 14px;
  font-weight: 900;
}
.pg-single-lbl,
.pg-multi-lbl {
  font-size: 11px;
  font-weight: 800;
  color: #3f6212;
}
.pg-select,
.tb-select {
  width: 100%;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1.5px solid var(--ink-strong);
  background: #ffffff;
  font-size: 12px;
  font-weight: 700;
}
.empty-note {
  margin: 0;
  text-align: center;
  font-size: 13px;
  color: var(--sub);
  font-weight: 700;
}
.name-modal {
  width: min(420px, 100%);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.name-modal h3,
.name-modal p {
  margin: 0;
}
.name-input {
  width: 100%;
  padding: 9px 12px;
  border-radius: 10px;
  border: 2px solid var(--line-strong);
  font-size: 14px;
  font-weight: 700;
}
.nm-actions {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 8px;
}
.detail-modal,
.team-builder-modal {
  width: min(860px, 100%);
  max-height: min(90vh, 90dvh);
  padding: clamp(14px, 2.8vw, 22px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  background: rgba(250, 250, 246, 0.99);
}
.dm-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.dm-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}
.dm-die {
  width: 58px;
  height: 58px;
  object-fit: contain;
}
.dm-sub {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--sub);
}
.dm-head h2,
.dm-head h3 {
  margin: 2px 0 0;
  font-weight: 900;
}
.close-x {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--line);
  font-size: 18px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dice-summary-box {
  background: #fffdf4;
  border: 1.5px solid #d4c48a;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ds-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 8px;
}
.ds-card {
  background: #ffffff;
  border: 1px solid var(--line-strong);
  border-radius: 9px;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ds-idx {
  font-size: 11px;
  font-weight: 900;
  color: var(--sub);
}
.ds-faces {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.ds-chip {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 6px;
  background: #f2f1ea;
}
.stage-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.stage-tab {
  padding: 6px 12px;
  border-radius: 9px;
  background: #eceae2;
  font-size: 12.5px;
  font-weight: 800;
}
.stage-tab.active {
  background: #5b22a3;
  color: #ffffff;
}
.dm-moves-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 10px;
}
.dm-footer {
  padding-top: 8px;
  border-top: 1.5px solid var(--line);
}
.btn-danger-full {
  width: 100%;
  padding: 11px 16px;
  border-radius: 12px;
  background: #ffecea;
  color: #a12016;
  border: 1.5px solid #e06a5f;
  font-size: 14px;
  font-weight: 900;
}
.team-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 900;
}
.team-name-row .name-input {
  flex: 1;
}
.tb-hint {
  margin: 0;
  font-size: 12.5px;
  color: var(--sub);
  font-weight: 700;
}
.tb-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 132px), 1fr));
  gap: 8px;
}
.tb-card {
  position: relative;
  border-radius: 12px;
  border: 1.5px solid var(--line);
  background: var(--bg);
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.tb-card.selected {
  border: 2px solid #162400;
  background: #e9ffbe;
}
.tb-pick-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: 0;
  padding: 0;
  font-size: 12.5px;
}
.tb-die {
  width: 52px;
  height: 52px;
  object-fit: contain;
}
.tb-single-name {
  text-align: center;
  font-size: 10.5px;
  font-weight: 800;
  color: var(--sub);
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
.tb-footer {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}
.tb-footer .btn {
  min-width: 200px;
}
.vt-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.vt-card {
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  background: #fff;
  padding: 10px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
}
.vt-card img {
  width: 54px;
  height: 54px;
  object-fit: contain;
}
.vt-card small {
  font-size: 10.5px;
  color: var(--sub);
  font-weight: 700;
}
.vt-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
@media (max-width: 560px) {
  .preset-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .vt-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .dm-moves-grid {
    grid-template-columns: 1fr;
  }
}
</style>

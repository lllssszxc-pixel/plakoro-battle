<script setup>
import { computed } from 'vue'
import {
  STARTER_PACK_CONTENTS,
  EVOLUTION_PACK_CONTENTS,
  EXPLORE_PACK_CONTENTS,
} from '../data/packContents'
import { getType } from '../data/types'
import { assetUrl } from '../utils/assetUrl'
import { useI18n } from '../i18n'

const props = defineProps({
  fighter: { type: Object, required: true },
  useEvoSet: { type: Boolean, default: false },
})

const { pickText } = useI18n()

const starterPack = computed(() => STARTER_PACK_CONTENTS[props.fighter?.id] || null)
const evoPack = computed(() =>
  props.useEvoSet ? EVOLUTION_PACK_CONTENTS[props.fighter?.id] || null : null
)
const explorePack = computed(() => EXPLORE_PACK_CONTENTS[props.fighter?.id] || null)

const PACK_TYPE_COLORS = {
  grass: '#32b35d',
  fire: '#e84359',
  water: '#2489d1',
  electric: '#f8cb1e',
  fighting: '#f08232',
  dark: '#227285',
  steel: '#8d96a8',
  psychic: '#c94ca0',
  flying: '#5ac4ea',
}

function typeBg(tid) {
  return PACK_TYPE_COLORS[tid] || getType(tid).color || '#888'
}
function typeName(tid) {
  return pickText(getType(tid).label)
}
</script>

<template>
  <section v-if="starterPack || evoPack || explorePack" class="pack-stack">
    <!-- 啟程套組（11 隻） -->
    <article v-if="starterPack" class="pack-card is-starter">
      <div class="pack-corner-row">
        <span class="pack-badge badge-starter">啟程套組</span>
        <span class="pack-meta">公面 3・母面 3｜雙晶片 9・單晶片 9</span>
      </div>

      <div class="starter-layout">
        <!-- 公母固定面 -->
        <div class="faces-block">
          <div class="sub-lbl">公面（上凸 ×3）＋ 母面（下凸 ×3）</div>
          <div class="faces-row">
            <div
              v-for="(tid, i) in starterPack.male"
              :key="`m-${i}`"
              class="die-face is-male"
              :title="`公面：${typeName(tid)}`"
              :style="{ '--fcol': typeBg(tid) }"
            >
              <span class="peg top" />
              <div class="face-body">
                <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="typeName(tid)" />
              </div>
            </div>

            <div class="face-divider" aria-hidden="true" />

            <div
              v-for="(tid, i) in starterPack.female"
              :key="`f-${i}`"
              class="die-face is-female"
              :title="`母面：${typeName(tid)}`"
              :style="{ '--fcol': typeBg(tid) }"
            >
              <div class="face-body">
                <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="typeName(tid)" />
              </div>
              <span class="peg bottom" />
            </div>
          </div>
        </div>

        <!-- 右手邊：上排雙屬性晶片、下排單屬性晶片 -->
        <div class="chips-block">
          <div class="chip-line">
            <span class="sub-lbl">雙屬性能量晶片（×9）</span>
            <div class="chips-row">
              <div
                v-for="(pair, i) in starterPack.dualChips"
                :key="`sd-${i}`"
                class="chip-sq is-dual"
                :title="`${typeName(pair[0])} + ${typeName(pair[1])}`"
                :style="{
                  background: `linear-gradient(135deg, ${typeBg(pair[0])} 0%, ${typeBg(pair[0])} 48%, #ffffff 48%, #ffffff 52%, ${typeBg(pair[1])} 52%, ${typeBg(pair[1])} 100%)`,
                }"
              >
                <img :src="assetUrl(`images/ui/type-${pair[0]}.webp`)" :alt="pair[0]" class="d-tl" />
                <img :src="assetUrl(`images/ui/type-${pair[1]}.webp`)" :alt="pair[1]" class="d-br" />
              </div>
            </div>
          </div>
          <div class="chip-line">
            <span class="sub-lbl">單屬性能量晶片（×9）</span>
            <div class="chips-row">
              <div
                v-for="(tid, i) in starterPack.singleChips"
                :key="`ss-${i}`"
                class="chip-sq is-single"
                :title="typeName(tid)"
                :style="{ background: typeBg(tid) }"
              >
                <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="tid" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>

    <!-- 進化套組（套用進化套組時額外顯示，保留上方啟程套組資訊） -->
    <article v-if="evoPack" class="pack-card is-evo">
      <div class="pack-corner-row">
        <span class="pack-badge badge-evo">進化套組</span>
        <span class="pack-evo-name">{{ evoPack.evoTitle }}（{{ evoPack.subtitle }}）</span>
        <span class="pack-meta">公面 5・母面 5｜雙晶片 15・單晶片 15</span>
      </div>

      <!-- 上排 1~5 公面、6~10 母面 -->
      <div class="chip-line">
        <span class="sub-lbl">上排：1～5 公面（上凸）／ 6～10 母面（下凸）</span>
        <div class="faces-row evo-faces">
          <div
            v-for="(tid, i) in evoPack.male"
            :key="`em-${i}`"
            class="die-face is-male"
            :title="`#${i + 1} 公面：${typeName(tid)}`"
            :style="{ '--fcol': typeBg(tid) }"
          >
            <span class="peg top" />
            <div class="face-body">
              <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="typeName(tid)" />
            </div>
          </div>

          <div class="face-divider" aria-hidden="true" />

          <div
            v-for="(tid, i) in evoPack.female"
            :key="`ef-${i}`"
            class="die-face is-female"
            :title="`#${i + 6} 母面：${typeName(tid)}`"
            :style="{ '--fcol': typeBg(tid) }"
          >
            <div class="face-body">
              <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="typeName(tid)" />
            </div>
            <span class="peg bottom" />
          </div>
        </div>
      </div>

      <!-- 第二排：雙屬性晶片（15） -->
      <div class="chip-line">
        <span class="sub-lbl">雙屬性能量晶片（×15）</span>
        <div class="chips-row wrap">
          <div
            v-for="(pair, i) in evoPack.dualChips"
            :key="`ed-${i}`"
            class="chip-sq is-dual"
            :title="`${typeName(pair[0])} + ${typeName(pair[1])}`"
            :style="{
              background: `linear-gradient(135deg, ${typeBg(pair[0])} 0%, ${typeBg(pair[0])} 48%, #ffffff 48%, #ffffff 52%, ${typeBg(pair[1])} 52%, ${typeBg(pair[1])} 100%)`,
            }"
          >
            <img :src="assetUrl(`images/ui/type-${pair[0]}.webp`)" :alt="pair[0]" class="d-tl" />
            <img :src="assetUrl(`images/ui/type-${pair[1]}.webp`)" :alt="pair[1]" class="d-br" />
          </div>
        </div>
      </div>

      <!-- 第三排：單屬性晶片（15） -->
      <div class="chip-line">
        <span class="sub-lbl">單屬性能量晶片（×15）</span>
        <div class="chips-row wrap">
          <div
            v-for="(tid, i) in evoPack.singleChips"
            :key="`es-${i}`"
            class="chip-sq is-single"
            :title="typeName(tid)"
            :style="{ background: typeBg(tid) }"
          >
            <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="tid" />
          </div>
        </div>
      </div>

      <!-- 進化骰（每盒各 1 顆：固定面 ×2、晶片 ×4） -->
      <div class="evo-die-box">
        <span class="pack-badge badge-evodie">進化骰 ×1</span>
        <div class="evodie-group">
          <div class="evodie-item">
            <div class="evodie-icons">
              <span class="ev-oct" title="進化固定面">✦</span>
              <span class="ev-oct" title="進化固定面">✦</span>
            </div>
            <small>固定面 ×2（成功）</small>
          </div>
          <div class="evodie-item">
            <div class="evodie-icons">
              <span class="ev-chip ok" title="進化成功晶片">✦</span>
              <span class="ev-chip ok" title="進化成功晶片">✦</span>
              <span class="ev-chip fail" title="進化失敗晶片">／</span>
              <span class="ev-chip fail" title="進化失敗晶片">／</span>
            </div>
            <small>晶片 ×4（2 成功／2 失敗）</small>
          </div>
        </div>
        <span class="evodie-note">每盒各 1 顆（共 4 面成功／2 面失敗）</span>
      </div>
    </article>

    <!-- 探險（抽包 01／02，僅有能量晶片） -->
    <article v-if="explorePack" class="pack-card is-explore">
      <div class="pack-corner-row">
        <span class="pack-badge badge-explore">{{ explorePack.label }}</span>
        <span class="pack-meta">僅附能量晶片（無公母固定面）</span>
      </div>

      <div class="explore-layout">
        <div class="chip-line">
          <span class="sub-lbl">雙屬性能量晶片（×2）</span>
          <div class="chips-row">
            <div
              v-for="(pair, i) in explorePack.dualChips"
              :key="`xd-${i}`"
              class="chip-sq lg is-dual"
              :title="`${typeName(pair[0])} + ${typeName(pair[1])}`"
              :style="{
                background: `linear-gradient(135deg, ${typeBg(pair[0])} 0%, ${typeBg(pair[0])} 48%, #ffffff 48%, #ffffff 52%, ${typeBg(pair[1])} 52%, ${typeBg(pair[1])} 100%)`,
              }"
            >
              <img :src="assetUrl(`images/ui/type-${pair[0]}.webp`)" :alt="pair[0]" class="d-tl" />
              <img :src="assetUrl(`images/ui/type-${pair[1]}.webp`)" :alt="pair[1]" class="d-br" />
            </div>
          </div>
        </div>

        <div class="chip-line">
          <span class="sub-lbl">單屬性能量晶片（×2）</span>
          <div class="chips-row">
            <div
              v-for="(tid, i) in explorePack.singleChips"
              :key="`xs-${i}`"
              class="chip-sq lg is-single"
              :title="typeName(tid)"
              :style="{ background: typeBg(tid) }"
            >
              <img :src="assetUrl(`images/ui/type-${tid}.webp`)" :alt="tid" />
            </div>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.pack-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.pack-card {
  border-radius: 14px;
  padding: 10px 12px;
  background: #fffdf5;
  border: 2px solid #d6c89e;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pack-card.is-starter {
  border-color: #79b83d;
  background: linear-gradient(180deg, #fafff2 0%, #fffdf5 100%);
}
.pack-card.is-evo {
  border-color: #8c52cc;
  background: linear-gradient(180deg, #f8f2ff 0%, #fffdf7 100%);
}
.pack-card.is-explore {
  border-color: #3a95d1;
  background: linear-gradient(180deg, #f1f9ff 0%, #fffdf7 100%);
}
.pack-corner-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.pack-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.03em;
}
.badge-starter {
  background: #3d7d18;
}
.badge-evo {
  background: #6c2bb5;
}
.badge-evodie {
  background: #0d9488;
}
.badge-explore {
  background: #1d6fa5;
}
.pack-evo-name {
  font-size: 12.5px;
  font-weight: 900;
  color: #461b78;
}
.pack-meta {
  margin-left: auto;
  font-size: 11px;
  font-weight: 800;
  color: var(--sub);
}
.starter-layout {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 14px;
}
.explore-layout {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 18px;
}
.faces-block,
.chips-block,
.chip-line {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.chips-block {
  flex: 1 1 280px;
  gap: 6px;
}
.sub-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: #53585e;
}
.faces-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}
.face-divider {
  width: 2px;
  height: 28px;
  border-radius: 99px;
  background: rgba(0, 0, 0, 0.14);
  margin: 0 2px;
}
.die-face {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
}
.die-face .peg {
  width: 4px;
  height: 7px;
  background: var(--fcol);
  border-radius: 2px;
}
.die-face .face-body {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--fcol);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.35), 0 1px 3px rgba(0, 0, 0, 0.18);
}
.die-face .face-body img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 7px;
}
.chips-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}
.chip-sq {
  position: relative;
  width: 30px;
  height: 30px;
  border-radius: 7px;
  border: 1.5px solid rgba(255, 255, 255, 0.92);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}
.chip-sq.lg {
  width: 38px;
  height: 38px;
  border-radius: 9px;
}
.chip-sq.is-single img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 6px;
}
.chip-sq.is-dual img {
  position: absolute;
  width: 52%;
  height: 52%;
  object-fit: cover;
  border-radius: 4px;
}
.chip-sq.is-dual .d-tl {
  top: 0;
  left: 0;
}
.chip-sq.is-dual .d-br {
  bottom: 0;
  right: 0;
}
.evo-die-box {
  margin-top: 2px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(20, 184, 166, 0.08);
  border: 1.5px solid #2dd4bf;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.evodie-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
.evodie-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.evodie-item small {
  font-size: 10px;
  font-weight: 800;
  color: #115e59;
}
.evodie-icons {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.ev-oct {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: #14b8a6;
  color: #ffffff;
  font-size: 15px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}
.ev-chip {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #14b8a6;
}
.ev-chip.ok {
  background: #14b8a6;
  color: #ffffff;
}
.ev-chip.fail {
  background: #ffffff;
  color: #0d9488;
}
.evodie-note {
  margin-left: auto;
  font-size: 11px;
  font-weight: 800;
  color: #115e59;
}
@media (max-width: 560px) {
  .pack-meta,
  .evodie-note {
    margin-left: 0;
  }
}
</style>

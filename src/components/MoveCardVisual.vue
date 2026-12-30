<script setup>
import { computed } from 'vue'
import { ORIENTATIONS } from '../data/fighters'
import { getType } from '../data/types'
import { useI18n } from '../i18n'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  move: { type: Object, required: true },
  fighter: { type: Object, default: null },
  nextStageName: { type: String, default: '' },
  compact: { type: Boolean, default: false },
  selected: { type: Boolean, default: false },
  locked: { type: Boolean, default: false },
  lockText: { type: String, default: '需啟用進化套組' },
})

const { pickText } = useI18n()

const cardTypeId = computed(() => props.move?.type || props.fighter?.type || 'normal')
const cardType = computed(() => getType(cardTypeId.value))
const isEvoCard = computed(() => Boolean(props.move?.isEvolutionCard))

// 對應官方 Plakoro 招式卡漩渦色盤（11 屬性）
const BURST_THEMES = {
  water: { ribbon: '#0095e8', c1: '#a8f0ff', c2: '#008be6', c3: '#003e96', ring: '#d8fbff' },
  fire: { ribbon: '#f04a00', c1: '#ffe878', c2: '#ff5c00', c3: '#9e1300', ring: '#fff2b0' },
  grass: { ribbon: '#18a83c', c1: '#b8ff8a', c2: '#1cb03a', c3: '#06571b', ring: '#e4ffd0' },
  electric: { ribbon: '#f5b800', c1: '#fff9a6', c2: '#f2b800', c3: '#965c00', ring: '#fffcd4' },
  fighting: { ribbon: '#e06c00', c1: '#ffe18a', c2: '#e67a00', c3: '#802d00', ring: '#ffefc2' },
  psychic: { ribbon: '#a82cd6', c1: '#ffc2ff', c2: '#b32de0', c3: '#4c0b6e', ring: '#ffe6ff' },
  dark: { ribbon: '#4b2a8c', c1: '#a98df0', c2: '#4f2c96', c3: '#180c36', ring: '#dfd4ff' },
  steel: { ribbon: '#647d94', c1: '#eef5fc', c2: '#7c94aa', c3: '#314152', ring: '#ffffff' },
  flying: { ribbon: '#2296e0', c1: '#c4f2ff', c2: '#2b9fe6', c3: '#0e4f8c', ring: '#e8faff' },
  dragon: { ribbon: '#126480', c1: '#8ef0f7', c2: '#1a6f8c', c3: '#0a2b47', ring: '#d1fcff' },
  normal: { ribbon: '#7f7e72', c1: '#f5f4e8', c2: '#949386', c3: '#45443c', ring: '#ffffff' },
}

const theme = computed(() => BURST_THEMES[cardTypeId.value] || BURST_THEMES.normal)

const burstStyle = computed(() => {
  const th = theme.value
  return {
    background: `
      radial-gradient(ellipse 68% 58% at 50% 62%, #ffffff 0%, ${th.c1} 26%, ${th.c2} 58%, ${th.c3} 100%),
      repeating-conic-gradient(from 4deg at 50% 62%, rgba(255,255,255,0.28) 0deg 7deg, transparent 7deg 15deg)
    `,
    backgroundBlendMode: 'screen',
  }
})

const groupedEffects = computed(() => {
  if (!props.move || isEvoCard.value) return []
  const map = new Map()
  for (const o of ORIENTATIONS) {
    const txt = (props.move.orientations?.[o.key] || '').trim()
    if (!txt || txt === '僅基礎傷害') continue
    if (!map.has(txt)) map.set(txt, [])
    map.get(txt).push(o)
  }
  return Array.from(map.entries()).map(([text, orients]) => ({ text, orients }))
})

const ownerName = computed(() => (props.fighter ? pickText(props.fighter.name) : ''))

const INLINE_ORIENT_MAP = {
  站立: 'stand',
  倒立: 'upside',
  仰躺: 'faceup',
  趴臥: 'facedown',
  '橫躺（左）': 'left',
  '橫躺（右）': 'right',
}

function splitEffectParts(text) {
  if (!text) return []
  const parts = []
  const re = /【(站立|倒立|仰躺|趴臥|橫躺（左）|橫躺（右）)】/g
  let last = 0
  let m
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push({ kind: 'text', value: text.slice(last, m.index) })
    const key = INLINE_ORIENT_MAP[m[1]]
    const orient = ORIENTATIONS.find((o) => o.key === key)
    if (orient) parts.push({ kind: 'icon', value: orient.icon, label: orient.label })
    else parts.push({ kind: 'text', value: m[0] })
    last = re.lastIndex
  }
  if (last < text.length) parts.push({ kind: 'text', value: text.slice(last) })
  return parts
}
</script>

<template>
  <article
    class="pk-card"
    :class="{
      'is-compact': compact,
      'is-evo-card': isEvoCard,
      'is-selected': selected,
      'is-locked': locked,
    }"
  >
    <!-- 上半部：官方 Plakoro 漩渦能量背景 -->
    <div class="pk-top" :style="isEvoCard ? {} : burstStyle">
      <!-- 漩渦光環與星光點綴 -->
      <div class="pk-vortex-ring r1" :style="{ borderColor: isEvoCard ? '#ffe680' : theme.ring }" />
      <div class="pk-vortex-ring r2" :style="{ borderColor: isEvoCard ? '#e4b8ff' : theme.ring }" />
      <span class="pk-spark s1" />
      <span class="pk-spark s2" />
      <span class="pk-spark s3" />

      <!-- 左上角斜角屬性色帶（對應 pla-koro.com 招式圖鑑） -->
      <div class="pk-corner-ribbon" :style="{ background: isEvoCard ? '#6b33a8' : theme.ribbon }">
        <img
          :src="assetUrl(`images/ui/type-${cardTypeId}.webp`)"
          class="pk-ribbon-ico"
          :alt="pickText(cardType.label)"
        />
      </div>

      <!-- 頂部資訊列：寶可夢名膠囊 + 右上白框能量骰 -->
      <div class="pk-top-row">
        <span v-if="ownerName" class="pk-owner-pill">{{ ownerName }}</span>
        <span v-else />

        <div class="pk-top-right">
          <span v-if="move.isEvolutionSetMove && !isEvoCard" class="pk-esw-pill">ESW</span>
          <div v-if="!move.cost || move.cost.length === 0" class="pk-free-pill">免費</div>
          <div v-else class="pk-cost-row">
            <span
              v-for="(c, ci) in move.cost"
              :key="ci"
              class="pk-die-pip"
              :style="{ background: (BURST_THEMES[c] || BURST_THEMES.normal).ribbon }"
            >
              <img :src="assetUrl(`images/ui/type-${c}.webp`)" :alt="c" />
            </span>
          </div>
        </div>
      </div>

      <!-- 中央招式名稱 + 右側斜體紅字白邊傷害值 -->
      <div class="pk-hero-row">
        <h3 class="pk-move-name">{{ move.name }}</h3>
        <div v-if="isEvoCard" class="pk-evo-badge">進化</div>
        <div v-else class="pk-dmg mono">{{ move.damage }}</div>
      </div>
    </div>

    <!-- 下半部：純黑卡面效果欄 + 右側直排卡號 -->
    <div class="pk-bottom">
      <div class="pk-effects-area">
        <div v-if="isEvoCard" class="pk-eff-row is-evo-text">
          <span class="pk-evo-star">★</span>
          <span>
            擲進化骰與角色骰；成功進化為
            <strong>{{ nextStageName || '下一階段' }}</strong>（HP+30、能量骰+1）
          </span>
        </div>
        <div v-else-if="move.alwaysEffect || groupedEffects.length" class="pk-eff-stack">
          <div v-if="move.alwaysEffect" class="pk-always-row">{{ move.alwaysEffect }}</div>
          <div v-for="(grp, gi) in groupedEffects" :key="gi" class="pk-eff-row">
            <div class="pk-eff-icons">
              <span v-for="o in grp.orients" :key="o.key" class="pk-eff-die" :title="o.label">
                <img :src="o.icon" :alt="o.label" />
              </span>
            </div>
            <span class="pk-eff-text">
              <template v-for="(pt, pi) in splitEffectParts(grp.text)" :key="pi">
                <img v-if="pt.kind === 'icon'" :src="pt.value" :alt="pt.label" :title="pt.label" class="pk-inline-die" />
                <template v-else>{{ pt.value }}</template>
              </template>
            </span>
          </div>
        </div>
        <div v-else class="pk-eff-row">
          <span class="pk-eff-text">{{ move.note || '僅基礎傷害' }}</span>
        </div>
      </div>

      <div v-if="move.code" class="pk-code mono">{{ move.code }}</div>
    </div>

    <!-- 鎖定遮罩（進化套組未開啟時的「進化！」卡） -->
    <div v-if="locked" class="pk-lock-overlay">
      <span>🔒 {{ lockText }}</span>
    </div>
  </article>
</template>

<style scoped>
.pk-card {
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  border: 2.5px solid #101014;
  background: #08080a;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
  aspect-ratio: 2 / 1;
  display: flex;
  flex-direction: column;
  user-select: none;
  transition: transform 0.14s ease, box-shadow 0.14s ease, border-color 0.14s ease;
}

.pk-card.is-compact {
  border-radius: 12px;
  border-width: 2px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
}

.pk-card.is-evo-card {
  border-color: #6b33a8;
}

.pk-card.is-selected {
  border-color: #7ea813;
  box-shadow: 0 0 0 3px #c8ff3d, 0 8px 20px rgba(0, 0, 0, 0.26);
}

.pk-card.is-locked {
  opacity: 0.72;
}

/* 上半部漩渦能量區（約 57%） */
.pk-top {
  position: relative;
  flex: 57;
  padding: 8px 12px 6px;
  background: linear-gradient(135deg, #fff3a6 0%, #c078ff 48%, #47de82 100%);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.is-compact .pk-top {
  padding: 6px 8px 4px;
}

.pk-top::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, transparent 55%, rgba(0, 0, 0, 0.34) 100%);
  pointer-events: none;
}

.pk-vortex-ring {
  position: absolute;
  left: 50%;
  top: 66%;
  border-radius: 50%;
  border: 2px solid #fff;
  transform: translate(-50%, -50%) rotate(-8deg);
  pointer-events: none;
  opacity: 0.45;
}
.pk-vortex-ring.r1 {
  width: 62%;
  height: 92%;
  box-shadow: 0 0 18px rgba(255, 255, 255, 0.55);
}
.pk-vortex-ring.r2 {
  width: 96%;
  height: 145%;
  opacity: 0.28;
}

.pk-spark {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 0 8px 2px rgba(255, 255, 255, 0.75);
  pointer-events: none;
}
.pk-spark.s1 { left: 26%; top: 38%; width: 4px; height: 4px; }
.pk-spark.s2 { left: 71%; top: 28%; width: 5px; height: 5px; }
.pk-spark.s3 { left: 60%; top: 72%; width: 3.5px; height: 3.5px; }

/* 左上角斜角三角形屬性徽章 */
.pk-corner-ribbon {
  position: absolute;
  top: 0;
  left: 0;
  width: 72px;
  height: 72px;
  clip-path: polygon(0 0, 100% 0, 0 100%);
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 8px 0 0 8px;
}

.is-compact .pk-corner-ribbon {
  width: 48px;
  height: 48px;
  padding: 5px 0 0 5px;
}

.pk-ribbon-ico {
  width: 24px;
  height: 24px;
  object-fit: contain;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
}

.is-compact .pk-ribbon-ico {
  width: 17px;
  height: 17px;
}

.pk-top-row,
.pk-hero-row {
  position: relative;
  z-index: 3;
}

.pk-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 48px;
  gap: 6px;
}

.is-compact .pk-top-row {
  padding-left: 32px;
}

.pk-owner-pill {
  background: rgba(8, 8, 12, 0.88);
  color: #ffffff;
  font-size: 11px;
  font-weight: 900;
  padding: 2px 10px;
  border-radius: 999px;
  letter-spacing: 0.04em;
  white-space: nowrap;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.is-compact .pk-owner-pill {
  font-size: 9px;
  padding: 1px 7px;
}

.pk-top-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.pk-esw-pill {
  background: #4e1f8f;
  color: #ffffff;
  font-size: 9px;
  font-weight: 900;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.is-compact .pk-esw-pill {
  font-size: 7.5px;
  padding: 1px 4px;
}

.pk-free-pill {
  background: #101014;
  color: #c8ff3d;
  font-size: 11px;
  font-weight: 900;
  padding: 2px 9px;
  border-radius: 6px;
  border: 1.5px solid #c8ff3d;
}

.is-compact .pk-free-pill {
  font-size: 8.5px;
  padding: 1px 6px;
}

.pk-cost-row {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.pk-die-pip {
  width: 25px;
  height: 25px;
  border-radius: 6px;
  border: 2px solid #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.35);
}

.is-compact .pk-die-pip {
  width: 17px;
  height: 17px;
  border-width: 1.5px;
  border-radius: 4px;
}

.pk-die-pip img {
  width: 17px;
  height: 17px;
  object-fit: contain;
}

.is-compact .pk-die-pip img {
  width: 12px;
  height: 12px;
}

.pk-hero-row {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 0 58px 0 18px;
}

.is-compact .pk-hero-row {
  padding: 0 42px 0 8px;
}

.pk-move-name {
  margin: 0;
  text-align: center;
  font-size: clamp(22px, 5vw, 31px);
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.04em;
  line-height: 1.08;
  text-shadow:
    -2.5px -2.5px 0 #0e0e12,
     2.5px -2.5px 0 #0e0e12,
    -2.5px  2.5px 0 #0e0e12,
     2.5px  2.5px 0 #0e0e12,
     0     -2.5px 0 #0e0e12,
     0      2.5px 0 #0e0e12,
    -2.5px  0     0 #0e0e12,
     2.5px  0     0 #0e0e12,
     0      4px   10px rgba(0, 0, 0, 0.45);
}

.is-compact .pk-move-name {
  font-size: clamp(14px, 3.2vw, 18px);
  text-shadow:
    -1.6px -1.6px 0 #0e0e12,
     1.6px -1.6px 0 #0e0e12,
    -1.6px  1.6px 0 #0e0e12,
     1.6px  1.6px 0 #0e0e12,
     0      2px   6px rgba(0, 0, 0, 0.42);
}

.pk-dmg {
  position: absolute;
  right: 2px;
  top: 50%;
  transform: translateY(-52%) skewX(-11deg);
  font-size: clamp(32px, 6.8vw, 44px);
  font-weight: 900;
  color: #e61920;
  line-height: 0.92;
  letter-spacing: -0.04em;
  text-shadow:
    -2.5px -2.5px 0 #ffffff,
     2.5px -2.5px 0 #ffffff,
    -2.5px  2.5px 0 #ffffff,
     2.5px  2.5px 0 #ffffff,
     0     -2.5px 0 #ffffff,
     0      2.5px 0 #ffffff,
    -2.5px  0     0 #ffffff,
     2.5px  0     0 #ffffff,
     0      4px   10px rgba(0, 0, 0, 0.5);
}

.is-compact .pk-dmg {
  font-size: clamp(20px, 4.4vw, 26px);
  text-shadow:
    -1.8px -1.8px 0 #ffffff,
     1.8px -1.8px 0 #ffffff,
    -1.8px  1.8px 0 #ffffff,
     1.8px  1.8px 0 #ffffff,
     0      2px   6px rgba(0, 0, 0, 0.46);
}

.pk-evo-badge {
  position: absolute;
  right: 2px;
  top: 50%;
  transform: translateY(-50%) skewX(-8deg);
  font-size: 16px;
  font-weight: 900;
  color: #5b22a3;
  background: #ffffff;
  padding: 3px 9px;
  border-radius: 8px;
  border: 2px solid #3c106e;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35);
}

.is-compact .pk-evo-badge {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 6px;
  border-width: 1.5px;
}

/* 下半部純黑效果區（約 43%） */
.pk-bottom {
  position: relative;
  flex: 43;
  background: #08080a;
  color: #ffffff;
  padding: 8px 28px 8px 14px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.is-compact .pk-bottom {
  padding: 5px 19px 5px 8px;
}

.pk-effects-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.is-compact .pk-effects-area {
  gap: 3px;
}

.pk-eff-row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1.28;
}

.is-compact .pk-eff-row {
  gap: 4px;
  font-size: 9.5px;
  line-height: 1.22;
}

.pk-eff-row.is-evo-text {
  color: #f3e4ff;
  font-size: 11.5px;
}

.is-compact .pk-eff-row.is-evo-text {
  font-size: 8.8px;
}

.pk-evo-star {
  font-size: 15px;
  color: #c8ff3d;
  flex-shrink: 0;
}

.pk-eff-icons {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.pk-eff-die {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background: #ffffff;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.is-compact .pk-eff-die {
  width: 15px;
  height: 15px;
  border-radius: 3px;
  padding: 1px;
}

.pk-eff-die img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.pk-eff-text {
  color: #ffffff;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.pk-code {
  position: absolute;
  right: 9px;
  top: 50%;
  transform: translateY(-50%) rotate(-90deg);
  transform-origin: center;
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.52);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.is-compact .pk-code {
  right: 6px;
  font-size: 7px;
}

.pk-lock-overlay {
  position: absolute;
  inset: 0;
  background: rgba(16, 16, 20, 0.66);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 6;
  padding: 8px;
  text-align: center;
}

.pk-lock-overlay span {
  background: #ffffff;
  color: #3d2163;
  font-size: 11px;
  font-weight: 900;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1.5px solid #6b33a8;
}
.pk-eff-stack {
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;
}
.pk-always-row {
  color: #ffe97a;
  font-size: 11.5px;
  font-weight: 900;
  line-height: 1.25;
  padding-bottom: 2px;
  border-bottom: 1px dashed rgba(255, 233, 122, 0.35);
}
.is-compact .pk-always-row {
  font-size: 9.5px;
}
.pk-inline-die {
  width: 15px;
  height: 15px;
  object-fit: contain;
  vertical-align: -3px;
  margin: 0 1px;
  display: inline-block;
  filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.85));
}
.is-compact .pk-inline-die {
  width: 12px;
  height: 12px;
  vertical-align: -2px;
}
</style>

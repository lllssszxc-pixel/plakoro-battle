<script setup>
import { computed, ref, watch } from 'vue'
import { ORIENTATIONS } from '../data/fighters'
import { getType } from '../data/types'
import { useI18n } from '../i18n'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  open: { type: Boolean, default: false },
  move: { type: Object, default: null },
  fighter: { type: Object, default: null },
  rotated: { type: Boolean, default: false },
  nextStageName: { type: String, default: '' },
})

const emit = defineEmits(['fail', 'evolve-success', 'select-orientation', 'cancel'])
const { pickText } = useI18n()

const cardTypeId = computed(() => props.move?.type || props.fighter?.type || 'normal')
const cardType = computed(() => getType(cardTypeId.value))
const isEvoCard = computed(() => Boolean(props.move?.isEvolutionCard))
const evoStep = ref('initial') // 'initial' | 'success-roll'

// 參考官方 Plakoro 招式卡放射狀底色盤（對應 11 種屬性）
const BURST_THEMES = {
  water: { c1: '#8fe7ff', c2: '#008be6', c3: '#0048a8' },
  fire: { c1: '#ffe26a', c2: '#ff5c00', c3: '#b81800' },
  grass: { c1: '#a8ff78', c2: '#23b53e', c3: '#0c6821' },
  electric: { c1: '#fff58f', c2: '#f2b800', c3: '#a66d00' },
  fighting: { c1: '#ffdc75', c2: '#e67a00', c3: '#8f3400' },
  psychic: { c1: '#ffb3ff', c2: '#b32de0', c3: '#5a0e80' },
  dark: { c1: '#9d7fe8', c2: '#4f2c96', c3: '#1e0f40' },
  steel: { c1: '#e4eef7', c2: '#7c94aa', c3: '#3c4d5e' },
  flying: { c1: '#b5eeff', c2: '#2b9fe6', c3: '#135c9c' },
  dragon: { c1: '#7ce9f2', c2: '#1a6f8c', c3: '#0e3657' },
  normal: { c1: '#f0efe2', c2: '#949386', c3: '#4f4e45' },
}

const burstStyle = computed(() => {
  const th = BURST_THEMES[cardTypeId.value] || BURST_THEMES.normal
  return {
    background: `radial-gradient(circle at 50% 56%, #ffffff 0%, ${th.c1} 26%, ${th.c2} 58%, ${th.c3} 100%), repeating-conic-gradient(from 0deg at 50% 56%, ${th.c1} 0deg 9deg, ${th.c2} 9deg 18deg)`,
    backgroundBlendMode: 'overlay',
  }
})

// 如同附圖 1 官方招式卡底部黑區：將擁有相同特殊效果的方向圖示合併成一列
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

watch(
  () => [props.open, props.move],
  () => {
    evoStep.value = 'initial'
  }
)

function handleEvoSuccessClick() {
  evoStep.value = 'success-roll'
}

function handleEvoSuccessOrient(o) {
  const extraTurn = o.key === 'stand'
  evoStep.value = 'initial'
  emit('evolve-success', { orient: o, extraTurn })
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && move && fighter" class="modal-backdrop" @click.self="evoStep === 'initial' ? emit('cancel') : null">
      <div class="move-zoom-shell" :class="{ 'is-rotated': rotated }">
        <!-- 官方 Plakoro 招式卡樣式（上放射漸層＋大紅白邊數字、下純黑效果欄＋側邊卡號） -->
        <article class="pk-card" :class="{ 'is-evo-card': isEvoCard }">
          <!-- 上半部：放射狀屬性橫幅 -->
          <div class="pk-top" :style="isEvoCard ? {} : burstStyle">
            <div class="pk-top-row">
              <div class="pk-owner-group">
                <div class="pk-type-corner">
                  <img
                    :src="assetUrl(`images/ui/type-${cardTypeId}.webp`)"
                    class="pk-type-ico"
                    :alt="pickText(cardType.label)"
                  />
                </div>
                <span class="pk-owner-pill">{{ pickText(fighter.name) }}</span>
              </div>

              <div v-if="!move.cost || move.cost.length === 0" class="pk-free-pill">
                免費
              </div>
              <div v-else class="pk-cost-row">
                <span v-for="(c, ci) in move.cost" :key="ci" class="pk-die-pip">
                  <img :src="assetUrl(`images/ui/type-${c}.webp`)" :alt="c" />
                </span>
              </div>
            </div>

            <div class="pk-hero-row">
              <img
                v-if="fighter.image"
                :src="assetUrl(fighter.image)"
                :alt="pickText(fighter.name)"
                class="pk-mini-art"
              />
              <h2 class="pk-move-name">{{ move.name }}</h2>
              <div v-if="isEvoCard" class="pk-evo-badge">進化</div>
              <div v-else class="pk-dmg mono">{{ move.damage }}</div>
            </div>
          </div>

          <!-- 下半部：純黑卡面效果區 + 右側直書卡號 -->
          <div class="pk-bottom">
            <div class="pk-effects-area">
              <div v-if="isEvoCard" class="pk-eff-row is-evo-text">
                <span class="pk-evo-star">★</span>
                <span>
                  同時擲「進化骰子」與「角色骰子」；擲出進化符號即可進化為
                  <strong>{{ nextStageName || '下一階段' }}</strong>（HP +30、能量骰 +1）
                </span>
              </div>
              <template v-else-if="groupedEffects.length">
                <div v-for="(grp, gi) in groupedEffects" :key="gi" class="pk-eff-row">
                  <div class="pk-eff-icons">
                    <span v-for="o in grp.orients" :key="o.key" class="pk-eff-die" :title="o.label">
                      <img :src="o.icon" :alt="o.label" />
                    </span>
                  </div>
                  <span class="pk-eff-text">{{ grp.text }}</span>
                </div>
              </template>
              <div v-else class="pk-eff-row">
                <span class="pk-eff-text">{{ move.note || '僅造成基礎傷害，無額外效果。' }}</span>
              </div>
            </div>

            <div v-if="move.code" class="pk-code mono">{{ move.code }}</div>
          </div>
        </article>

        <!-- 官方「進化！」招式卡專用兩段式判定介面 -->
        <div v-if="isEvoCard && evoStep === 'initial'" class="action-panel">
          <button
            id="btn-evolve-success"
            type="button"
            class="btn btn-lime evolve-cta"
            @click="handleEvoSuccessClick"
          >
            ✨ 擲出進化符號！進化成功（HP +30、能量骰 +1）
          </button>

          <div class="orient-section">
            <div class="orient-title">若未擲出進化符號，請點選角色骰方向（部分方向可再進行一回合）：</div>
            <div class="orient-grid">
              <button
                v-for="o in ORIENTATIONS"
                :key="o.key"
                type="button"
                class="orient-btn"
                @click="emit('select-orientation', o)"
              >
                <img :src="o.icon" :alt="o.label" class="orient-icon" />
                <span class="orient-name">{{ o.label }}</span>
                <span class="orient-effect">
                  {{ move.orientations?.[o.key] || '進化失敗（結束回合）' }}
                </span>
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-secondary reselect-btn" @click="emit('cancel')">
            重新選擇招式
          </button>
        </div>

        <!-- 進化成功後：再選擇角色骰方向判定是否再行動一回合 -->
        <div v-else-if="isEvoCard && evoStep === 'success-roll'" class="action-panel">
          <div class="evo-success-banner">
            🎉 進化成功！即將進化為 <strong>{{ nextStageName || '下一階段' }}</strong>（HP +30、能量骰 +1）<br />
            <span>請接著點選剛才擲出的「角色骰方向」：若是<strong>站立（正立）</strong>可再進行一回合！</span>
          </div>

          <div class="orient-section">
            <div class="orient-grid">
              <button
                v-for="o in ORIENTATIONS"
                :key="o.key"
                type="button"
                class="orient-btn"
                :class="{ 'is-stand-bonus': o.key === 'stand' }"
                @click="handleEvoSuccessOrient(o)"
              >
                <img :src="o.icon" :alt="o.label" class="orient-icon" />
                <span class="orient-name">{{ o.label }}</span>
                <span class="orient-effect">
                  {{ o.key === 'stand' ? '再進行一個回合！' : '完成進化（結束回合）' }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- 一般招式卡三個選項 -->
        <div v-else class="action-panel">
          <button
            id="btn-move-fail"
            type="button"
            class="btn fail-btn"
            @click="emit('fail')"
          >
            能量不夠，招式失敗（直接結束回合）
          </button>

          <div class="orient-section">
            <div class="orient-title">請點選實際擲出的角色骰方向：</div>
            <div class="orient-grid">
              <button
                v-for="o in ORIENTATIONS"
                :key="o.key"
                type="button"
                class="orient-btn"
                @click="emit('select-orientation', o)"
              >
                <img :src="o.icon" :alt="o.label" class="orient-icon" />
                <span class="orient-name">{{ o.label }}</span>
                <span class="orient-effect">
                  {{ move.orientations?.[o.key] || '僅基礎傷害' }}
                </span>
              </button>
            </div>
          </div>

          <button
            id="btn-move-reselect"
            type="button"
            class="btn btn-secondary reselect-btn"
            @click="emit('cancel')"
          >
            重新選擇招式
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.move-zoom-shell {
  width: 100%;
  max-width: 540px;
  max-height: 92vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border-radius: 20px;
  background: rgba(250, 250, 246, 0.97);
  box-shadow: 0 22px 60px rgba(10, 18, 28, 0.42);
}
.move-zoom-shell.is-rotated {
  transform: rotate(180deg);
}

/* 官方 Plakoro 招式卡樣式 */
.pk-card {
  border-radius: 16px;
  overflow: hidden;
  border: 2.5px solid #101014;
  background: #08080a;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
}

.pk-card.is-evo-card {
  border-color: #6b33a8;
}

.pk-top {
  position: relative;
  padding: 10px 14px 12px;
  background: linear-gradient(145deg, #fff5c4 0%, #c88cff 52%, #5ef08c 100%);
  overflow: hidden;
}

.pk-top::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(0, 0, 0, 0.08) 70%, rgba(0, 0, 0, 0.48) 100%);
  pointer-events: none;
}

.pk-top-row,
.pk-hero-row {
  position: relative;
  z-index: 1;
}

.pk-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.pk-owner-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.pk-type-corner {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.92);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}

.pk-type-ico {
  width: 22px;
  height: 22px;
  object-fit: contain;
}

.pk-owner-pill {
  background: rgba(10, 12, 16, 0.72);
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 900;
  padding: 3px 10px;
  border-radius: 999px;
  letter-spacing: 0.04em;
  border: 1px solid rgba(255, 255, 255, 0.55);
}

.pk-free-pill {
  background: #101014;
  color: #c8ff3d;
  font-size: 11.5px;
  font-weight: 900;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1.5px solid #c8ff3d;
}

.pk-cost-row {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.pk-die-pip {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.95);
  border: 1.5px solid #101014;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.pk-die-pip img {
  width: 18px;
  height: 18px;
  object-fit: contain;
}

.pk-hero-row {
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.pk-mini-art {
  width: 56px;
  height: 56px;
  object-fit: contain;
  flex-shrink: 0;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.35));
}

.pk-move-name {
  flex: 1;
  margin: 0;
  text-align: center;
  font-size: clamp(22px, 5vw, 30px);
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.04em;
  line-height: 1.1;
  text-shadow:
    -2px -2px 0 #101014,
     2px -2px 0 #101014,
    -2px  2px 0 #101014,
     2px  2px 0 #101014,
     0    4px 10px rgba(0, 0, 0, 0.45);
}

.pk-dmg {
  font-size: clamp(34px, 7vw, 44px);
  font-weight: 900;
  color: #e61a23;
  line-height: 0.95;
  flex-shrink: 0;
  padding-right: 2px;
  text-shadow:
    -2.5px -2.5px 0 #ffffff,
     2.5px -2.5px 0 #ffffff,
    -2.5px  2.5px 0 #ffffff,
     2.5px  2.5px 0 #ffffff,
     0     -2.5px 0 #ffffff,
     0      2.5px 0 #ffffff,
    -2.5px  0     0 #ffffff,
     2.5px  0     0 #ffffff,
     0      4px   10px rgba(0, 0, 0, 0.48);
}

.pk-evo-badge {
  font-size: 20px;
  font-weight: 900;
  color: #6b33a8;
  background: #fff;
  padding: 4px 10px;
  border-radius: 10px;
  border: 2px solid #431873;
  flex-shrink: 0;
}

.pk-bottom {
  position: relative;
  background: #08080a;
  color: #f8f8f5;
  padding: 12px 28px 12px 14px;
  min-height: 68px;
  display: flex;
  align-items: center;
}

.pk-effects-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.pk-eff-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 800;
  line-height: 1.4;
}

.pk-eff-row.is-evo-text {
  color: #f3e4ff;
  font-size: 12px;
}

.pk-evo-star {
  font-size: 16px;
  color: #c8ff3d;
}

.pk-eff-icons {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

.pk-eff-die {
  width: 24px;
  height: 24px;
  border-radius: 5px;
  background: #ffffff;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.pk-eff-die img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.pk-eff-text {
  color: #ffffff;
}

.pk-code {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%) rotate(-90deg);
  transform-origin: center;
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.58);
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.action-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.evolve-cta {
  width: 100%;
  font-size: 14px;
}
.evo-success-banner {
  background: linear-gradient(135deg, #e7ff99 0%, #eadbff 100%);
  border: 2px solid #6b33a8;
  border-radius: 12px;
  padding: 10px 12px;
  text-align: center;
  font-size: 13px;
  font-weight: 800;
  color: #2f1452;
  line-height: 1.5;
}
.evo-success-banner span {
  font-size: 12px;
  font-weight: 700;
}
.fail-btn {
  width: 100%;
  background: #ffe1e1;
  color: #9e1b1b;
  border: 1.5px solid #e69e9e;
  font-size: 13.5px;
  font-weight: 900;
}
.orient-title {
  font-size: 12px;
  font-weight: 800;
  color: var(--sub);
  margin-bottom: 6px;
  text-align: center;
}
.orient-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.orient-btn {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 12px;
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
  transition: transform 0.12s ease, border-color 0.12s ease, background 0.12s ease;
}
.orient-btn:hover {
  border-color: var(--ink-strong);
  background: var(--accent);
  transform: translateY(-1px);
}
.orient-btn.is-stand-bonus {
  border-color: #6b33a8;
  background: linear-gradient(155deg, #fffbe8 0%, #e7ff99 100%);
}
.orient-icon {
  width: 34px;
  height: 34px;
  object-fit: contain;
}
.orient-name {
  font-size: 11.5px;
  font-weight: 900;
  color: var(--ink-strong);
}
.orient-effect {
  font-size: 10.5px;
  line-height: 1.3;
  font-weight: 700;
  color: #3a5400;
}
.reselect-btn {
  width: 100%;
}
@media (max-width: 480px) {
  .orient-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

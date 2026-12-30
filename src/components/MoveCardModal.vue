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

const cardType = computed(() => getType(props.move?.type || props.fighter?.type || 'normal'))
const isEvoCard = computed(() => Boolean(props.move?.isEvolutionCard))
const evoStep = ref('initial') // 'initial' | 'success-roll'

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
        <!-- 放大版 Plakoro 招式卡 -->
        <article
          class="plakoro-card"
          :class="{ 'is-evo-card': isEvoCard }"
          :style="
            isEvoCard
              ? {}
              : {
                  borderColor: cardType.ink,
                  background: `linear-gradient(155deg, #ffffff 0%, ${cardType.color} 100%)`,
                }
          "
        >
          <div class="card-header">
            <div class="card-owner">
              <img :src="assetUrl(`images/ui/type-${move.type || fighter.type}.webp`)" class="type-ico" :alt="pickText(cardType.label)" />
              <span>{{ pickText(fighter.name) }}</span>
            </div>
            <div v-if="!move.cost || move.cost.length === 0" class="card-cost free-cost">
              免費
            </div>
            <div v-else class="card-cost">
              <span class="cost-lbl">能量</span>
              <img
                v-for="(c, ci) in move.cost"
                :key="ci"
                :src="assetUrl(`images/ui/type-${c}.webp`)"
                :alt="c"
                class="cost-ico"
              />
            </div>
          </div>

          <div class="card-art-band">
            <img v-if="fighter.image" :src="assetUrl(fighter.image)" :alt="pickText(fighter.name)" class="card-poke-img" />
            <div class="card-main-info">
              <h2 class="move-title">{{ move.name }}</h2>
              <div v-if="isEvoCard" class="evo-desc">
                同時擲「進化骰子」與「角色骰子」<br />
                擲出進化符號即可進化為 <strong>{{ nextStageName || '下一階段' }}</strong>（HP +30、能量骰 +1）
              </div>
              <div v-else class="base-dmg">
                <span class="dmg-num mono">{{ move.damage }}</span>
                <span class="dmg-unit">基礎傷害</span>
              </div>
            </div>
          </div>

          <div class="card-summary-note">
            <span>{{ move.note || '無額外效果' }}</span>
            <span v-if="move.code" class="card-code mono">{{ move.code }}</span>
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
.plakoro-card {
  border: 3px solid #1f1f1d;
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.14);
}
.plakoro-card.is-evo-card {
  border-color: #6b33a8;
  background: linear-gradient(150deg, #fffbe8 0%, #eadbff 60%, #d4f8c4 100%);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.card-owner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 900;
  color: #1f1f1d;
}
.type-ico {
  width: 22px;
  height: 22px;
  object-fit: contain;
}
.card-cost {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.85);
  padding: 3px 8px;
  border-radius: 999px;
}
.free-cost {
  background: #1f1f1d;
  color: #b8f229;
  font-size: 11px;
  font-weight: 900;
  padding: 3px 10px;
}
.cost-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: #444;
  margin-right: 2px;
}
.cost-ico {
  width: 18px;
  height: 18px;
  object-fit: contain;
}
.card-art-band {
  margin-top: 10px;
  background: rgba(255, 255, 255, 0.78);
  border-radius: 12px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 14px;
}
.card-poke-img {
  width: 72px;
  height: 72px;
  object-fit: contain;
  flex-shrink: 0;
}
.card-main-info {
  flex: 1;
  min-width: 0;
}
.move-title {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
  color: #1f1f1d;
  line-height: 1.15;
}
.evo-desc {
  margin-top: 6px;
  font-size: 12.5px;
  line-height: 1.5;
  color: #3d2163;
  font-weight: 700;
}
.base-dmg {
  margin-top: 4px;
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.dmg-num {
  font-size: 32px;
  font-weight: 900;
  color: #c62828;
  line-height: 1;
}
.dmg-unit {
  font-size: 12px;
  font-weight: 800;
  color: #444;
}
.card-summary-note {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  color: #2b2b27;
}
.card-code {
  font-size: 10.5px;
  opacity: 0.72;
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

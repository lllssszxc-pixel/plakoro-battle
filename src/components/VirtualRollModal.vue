<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { ORIENTATIONS } from '../data/fighters'
import { getType } from '../data/types'
import {
  rollEnergyDie,
  rollCharacterDie,
  rollEvolutionDie,
  checkEnergyCost,
  parseMoveSpecials,
  getMoveMultiRollInfo,
  computeMultiRollExtraDamage,
  isOrientEffectSuccess,
} from '../utils/virtualDice'
import { useI18n } from '../i18n'
import { useSound } from '../composables/useSound'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  open: { type: Boolean, default: false },
  move: { type: Object, default: null },
  fighter: { type: Object, default: null },
  diceToRoll: { type: Array, default: () => [] },
  /** 若受角色骰固定方向效果影響，傳入 orientation key（如 'stand'） */
  fixedOrientKey: { type: String, default: '' },
  /** 若受「不能擲角色骰子」影響 */
  blockCharDie: { type: Boolean, default: false },
  /** CPU 自動擲骰模式（自動顯示動畫後允許一鍵確認或自動繼續） */
  isCpu: { type: Boolean, default: false },
  actorLabel: { type: String, default: '' },
  rotated: { type: Boolean, default: false },
})

const emit = defineEmits(['complete', 'cancel'])
const { pickText } = useI18n()
const { playRoll } = useSound()

const rolling = ref(false)
const energyResults = ref([]) // [{ dieId, faceLabel, pips }]
const previewEnergyPips = ref([])
const charResult = ref(null) // ORIENTATION object
const previewChar = ref(ORIENTATIONS[0])
const evoSuccess = ref(false) // 進化骰：6 面中 4 面成功、2 面失敗 (4/6 = 66.7%)
const multiHits = ref(0) // extra bonus hits including first
const rollHistory = ref([]) // [{ step, orient, success }]
const isFollowUpRoll = ref(false)
const canRollAgain = ref(false)
const hasResolvedInitial = ref(false)

let rollTimer = null

const isEvoCard = computed(() => Boolean(props.move?.isEvolutionCard))
const fixedOrientObj = computed(() =>
  props.fixedOrientKey ? ORIENTATIONS.find((o) => o.key === props.fixedOrientKey) || null : null
)
const hideCharDie = computed(() => Boolean(fixedOrientObj.value || props.blockCharDie))

const allRolledPips = computed(() => energyResults.value.flatMap((r) => r.pips))
const costCheck = computed(() => checkEnergyCost(allRolledPips.value, props.move?.cost || []))

const moveSuccess = computed(() => {
  if (!hasResolvedInitial.value) return false
  if (isEvoCard.value) return true // 進化卡免費，必可判定
  return costCheck.value.success
})

const activeSpecial = computed(() => {
  if (!props.move || !charResult.value) return null
  return parseMoveSpecials(props.move, charResult.value.key)
})

const moveMultiRoll = computed(() => getMoveMultiRollInfo(props.move))

const totalMultiBonus = computed(() => {
  const mr = moveMultiRoll.value
  if (!mr) return 0
  return multiHits.value * mr.bonusPerHit
})

const extraMultiBonus = computed(() => {
  if (!props.move || !charResult.value || !moveMultiRoll.value) return 0
  return computeMultiRollExtraDamage(props.move, charResult.value.key, multiHits.value, moveMultiRoll.value)
})

const energyBonusInfo = computed(() => {
  const sp = activeSpecial.value
  if (!sp?.bonusPerEnergyType) return null
  const cnt = costCheck.value.pipCounts[sp.bonusPerEnergyType.type] || 0
  return {
    type: sp.bonusPerEnergyType.type,
    count: cnt,
    amount: cnt * sp.bonusPerEnergyType.amount,
  }
})

function clearTimer() {
  if (rollTimer) {
    clearInterval(rollTimer)
    rollTimer = null
  }
}

onBeforeUnmount(clearTimer)

function runRollAnimation(charOnly = false) {
  clearTimer()
  rolling.value = true
  canRollAgain.value = false
  isFollowUpRoll.value = charOnly
  playRoll()

  let ticks = 0
  const maxTicks = 8
  rollTimer = setInterval(() => {
    ticks += 1
    if (!charOnly) {
      previewEnergyPips.value = props.diceToRoll.map(() => {
        const faces = ['grass', 'fire', 'water', 'electric', 'steel', 'psychic', 'fighting', 'dark', 'flying']
        return [faces[Math.floor(Math.random() * faces.length)]]
      })
    }
    if (!hideCharDie.value) {
      previewChar.value = ORIENTATIONS[Math.floor(Math.random() * ORIENTATIONS.length)]
    }
    if (ticks >= maxTicks) {
      clearTimer()
      finishRoll(charOnly)
    }
  }, 70)
}

function finishRoll(charOnly) {
  rolling.value = false

  if (!charOnly) {
    energyResults.value = props.diceToRoll.map((d) => rollEnergyDie(d))
    hasResolvedInitial.value = true
    if (isEvoCard.value) {
      // 官方進化骰：4 面成功進化、2 面失敗（4/6 = 66.7%，與能量骰無關）
      evoSuccess.value = rollEvolutionDie().success
    } else {
      evoSuccess.value = false
    }
  }

  // 決定本次角色骰方向
  let orient
  if (fixedOrientObj.value) {
    orient = fixedOrientObj.value
  } else if (props.blockCharDie) {
    orient = ORIENTATIONS.find((o) => o.key === 'upside') || ORIENTATIONS[1]
  } else {
    orient = rollCharacterDie()
  }

  if (!charOnly) {
    charResult.value = orient
    rollHistory.value = []
    multiHits.value = 0
  }

  const mr = moveMultiRoll.value
  const successHit = !props.blockCharDie && isOrientEffectSuccess(props.move, orient.key)

  if (!charOnly) {
    if (!isEvoCard.value && !costCheck.value.success) {
      canRollAgain.value = false
      return
    }
    // 第一次擲骰即算第一次（Req 14）；若為固定次數（如颶風之尾 3 次），即使首擲未命中仍須繼續擲完剩餘次數
    if (!isEvoCard.value && mr && !props.blockCharDie) {
      rollHistory.value.push({ step: 1, orient, success: successHit })
      multiHits.value = successHit ? 1 : 0
      if (mr.kind === 'fixed-count') {
        canRollAgain.value = mr.totalRolls > 1
      } else {
        canRollAgain.value = successHit && mr.maxExtraRolls > 0
      }
    } else {
      canRollAgain.value = false
    }
  } else {
    // 續擲角色骰（Req 14）
    const stepNo = rollHistory.value.length + 1
    rollHistory.value.push({ step: stepNo, orient, success: successHit })
    if (mr?.kind === 'fixed-count') {
      if (successHit) multiHits.value += 1
      canRollAgain.value = stepNo < mr.totalRolls
    } else {
      if (successHit) {
        multiHits.value += 1
        canRollAgain.value = stepNo < (mr?.maxExtraRolls || 10)
      } else {
        canRollAgain.value = false
      }
    }
  }
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      energyResults.value = []
      charResult.value = null
      evoSuccess.value = false
      multiHits.value = 0
      rollHistory.value = []
      hasResolvedInitial.value = false
      canRollAgain.value = false
      isFollowUpRoll.value = false
      runRollAnimation(false)
    } else {
      clearTimer()
    }
  },
  { immediate: true }
)

function rollAgainCharOnly() {
  if (rolling.value || !canRollAgain.value) return
  runRollAnimation(true)
}

function finishAndEmit() {
  if (rolling.value) return
  emit('complete', {
    energySuccess: moveSuccess.value,
    energyResults: energyResults.value,
    rolledPips: allRolledPips.value,
    pipCounts: costCheck.value.pipCounts,
    orient: charResult.value || ORIENTATIONS[0],
    evoSuccess: evoSuccess.value,
    multiHits: multiHits.value,
    multiBonusDamage: totalMultiBonus.value,
    extraMultiBonusDamage: extraMultiBonus.value,
    energyBonusDamage: energyBonusInfo.value?.amount || 0,
    rollHistory: rollHistory.value,
    specials: activeSpecial.value,
    wasFixedOrient: Boolean(fixedOrientObj.value),
    wasBlockedCharDie: Boolean(props.blockCharDie),
  })
}
</script>

<template>
  <transition name="fade-slide">
    <div v-if="open && move" class="modal-backdrop">
      <div class="modal-card vroll-modal" :class="{ 'is-rotated': rotated }">
        <div class="vr-head">
          <div>
            <span v-if="actorLabel" class="pill pill-dark">{{ actorLabel }}</span>
            <h3>{{ isFollowUpRoll ? '🎲 再擲一次角色骰' : `模擬擲骰 · ${move.name}` }}</h3>
          </div>
          <span v-if="isCpu" class="pill pill-info">CPU 擲骰中</span>
        </div>

        <!-- 能量需求條 -->
        <div v-if="!isEvoCard" class="vr-cost-bar">
          <span>需要能量：</span>
          <div class="vr-pips">
            <span v-if="!move.cost || move.cost.length === 0" class="pill pill-lime">免費</span>
            <span v-for="(c, i) in move.cost" :key="i" class="vr-pip">
              <img :src="assetUrl(`images/ui/type-${c}.webp`)" :alt="c" />
              <em>{{ pickText(getType(c).label) }}</em>
            </span>
          </div>
        </div>

        <!-- 能量骰模擬區（追擲角色骰時隱藏） -->
        <section v-if="!isFollowUpRoll && !isEvoCard" class="vr-section">
          <div class="vr-sec-title">能量骰（{{ diceToRoll.length }} 顆）</div>
          <div class="vr-energy-grid">
            <div
              v-for="(res, idx) in rolling ? previewEnergyPips : energyResults"
              :key="idx"
              class="vr-die-box"
              :class="{ 'is-rolling': rolling }"
            >
              <span class="mono vr-die-idx">#{{ idx + 1 }}</span>
              <div class="vr-die-pips">
                <template v-if="rolling">
                  <span v-for="(p, pi) in res" :key="pi" class="vr-pip lg">
                    <img :src="assetUrl(`images/ui/type-${p}.webp`)" :alt="p" />
                  </span>
                </template>
                <template v-else>
                  <span v-for="(p, pi) in res.pips" :key="pi" class="vr-pip lg">
                    <img :src="assetUrl(`images/ui/type-${p}.webp`)" :alt="p" />
                  </span>
                </template>
              </div>
              <small v-if="!rolling">{{ res.faceLabel }}</small>
            </div>
          </div>

          <div v-if="!rolling && hasResolvedInitial" class="vr-judge" :class="costCheck.success ? 'ok' : 'fail'">
            <template v-if="costCheck.success">
              ✔ 能量充足，招式發動成功！
              <span v-if="energyBonusInfo && energyBonusInfo.amount > 0">
                （{{ energyBonusInfo.count }} 顆能量，額外 +{{ energyBonusInfo.amount }} 傷）
              </span>
            </template>
            <template v-else>
              ✖ 能量不夠，招式失敗！
            </template>
          </div>
        </section>

        <!-- 進化骰結果 -->
        <section v-if="isEvoCard && !isFollowUpRoll" class="vr-section">
          <div class="vr-sec-title">進化骰判定（4 面成功／2 面失敗 · 66.7%）</div>
          <div class="vr-judge" :class="rolling ? 'info' : evoSuccess ? 'ok' : 'fail'">
            <template v-if="rolling">擲進化骰中...</template>
            <template v-else-if="evoSuccess">✨ 擲出進化面（4/6）！進化成功（HP +30、能量骰 +1）</template>
            <template v-else>擲出失敗面（2/6），改看角色骰結果</template>
          </div>
        </section>

        <!-- 角色骰模擬區（Req 13：受固定方向或封鎖時不顯示角色骰動畫） -->
        <section v-if="hasResolvedInitial || rolling || isFollowUpRoll" class="vr-section">
          <div class="vr-sec-title">角色骰判定</div>

          <div v-if="fixedOrientObj" class="vr-fixed-banner">
            🔒 受效果影響：角色骰固定為 <strong>【{{ fixedOrientObj.label }}】</strong>（免擲角色骰）
          </div>
          <div v-else-if="blockCharDie" class="vr-fixed-banner">
            🚫 受效果影響：本回合不能擲角色骰子
          </div>
          <div v-else class="vr-char-box" :class="{ 'is-rolling': rolling }">
            <img
              :src="(rolling ? previewChar : (rollHistory.length ? rollHistory[rollHistory.length - 1].orient : charResult))?.icon"
              alt="角色骰"
              class="vr-char-img"
            />
            <div class="vr-char-meta">
              <strong v-if="rolling">擲骰中...</strong>
              <template v-else>
                <strong>
                  【{{ (rollHistory.length ? rollHistory[rollHistory.length - 1].orient : charResult)?.label }}】
                </strong>
                <span v-if="!isEvoCard && moveSuccess">
                  {{ move.orientations?.[charResult?.key] || '僅基礎傷害' }}
                </span>
                <span v-else-if="isEvoCard">
                  {{ (charResult?.key === 'stand') ? '擲出站立 → 可再進行一回合！' : '未站立 → 結束回合' }}
                </span>
              </template>
            </div>
          </div>
        </section>

        <!-- 多次角色骰紀錄（Req 14） -->
        <div v-if="rollHistory.length > 0" class="vr-multi-log">
          <div class="vr-multi-title">
            <template v-if="moveMultiRoll?.kind === 'fixed-count'">
              連續判定（已擲 <strong>{{ rollHistory.length }} / {{ moveMultiRoll.totalRolls }}</strong> 次｜累計成功 <strong>{{ multiHits }}</strong> 次，傷害 <strong>+{{ totalMultiBonus }}</strong>）：
            </template>
            <template v-else>
              連續判定紀錄（累計成功 <strong>{{ multiHits }}</strong> 次，額外 <strong>+{{ totalMultiBonus }}</strong> 傷）：
            </template>
          </div>
          <div class="vr-multi-pills">
            <span
              v-for="item in rollHistory"
              :key="item.step"
              class="pill mono"
              :class="item.success ? 'pill-lime' : 'pill-soft'"
            >
              #{{ item.step }} {{ item.orient.label }} {{ item.success ? '✓' : '✕' }}
            </span>
          </div>
        </div>

        <!-- 操作按鈕 -->
        <div class="vr-footer">
          <button
            v-if="!rolling && canRollAgain && !isCpu"
            type="button"
            class="btn btn-lime"
            @click="rollAgainCharOnly"
          >
            {{
              moveMultiRoll?.kind === 'fixed-count'
                ? `🎲 再丟一次角色骰（第 ${rollHistory.length + 1} / ${moveMultiRoll.totalRolls} 次）`
                : '🎲 再丟一次（角色骰）'
            }}
          </button>
          <button
            v-if="!rolling && (!canRollAgain || isCpu)"
            type="button"
            class="btn btn-lime"
            @click="finishAndEmit"
          >
            {{ isEvoCard && evoSuccess ? '下一步：配置新增能量骰 →' : '套用招式結果' }}
          </button>
          <button
            v-else-if="!rolling && canRollAgain"
            type="button"
            class="btn btn-secondary"
            @click="finishAndEmit"
          >
            停止並套用結果
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.vroll-modal {
  width: min(560px, 100%);
  max-width: min(560px, 100%);
  max-height: min(90vh, 90dvh);
  padding: clamp(14px, 3vw, 20px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  background: rgba(250, 250, 246, 0.98);
}

.vroll-modal.is-rotated {
  transform: rotate(180deg);
}

.vr-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.vr-head h3 {
  margin: 4px 0 0;
  font-size: 19px;
  font-weight: 900;
}

.vr-cost-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 800;
  background: #f3f2ec;
  padding: 8px 12px;
  border-radius: 10px;
}

.vr-pips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vr-pip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: #fff;
  border: 1.5px solid var(--line-strong);
  border-radius: 7px;
  padding: 2px 6px;
  font-size: 11px;
  font-weight: 800;
}

.vr-pip em {
  font-style: normal;
}

.vr-pip img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.vr-pip.lg {
  width: 32px;
  height: 32px;
  padding: 3px;
  justify-content: center;
}

.vr-pip.lg img {
  width: 24px;
  height: 24px;
}

.vr-section {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.vr-sec-title {
  font-size: 12px;
  font-weight: 900;
  color: var(--sub);
}

.vr-energy-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.vr-die-box {
  background: #f7f6f1;
  border: 2px solid var(--ink-strong);
  border-radius: 12px;
  padding: 8px 10px;
  min-width: 82px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.vr-die-box.is-rolling {
  animation: tumble 0.28s infinite alternate ease-in-out;
}

.vr-die-idx {
  font-size: 10px;
  font-weight: 800;
  color: var(--sub);
}

.vr-die-pips {
  display: flex;
  gap: 3px;
}

.vr-judge {
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 900;
  text-align: center;
}

.vr-judge.ok {
  background: #e7f9d4;
  color: #1c5c11;
  border: 1.5px solid #6dbb4c;
}

.vr-judge.fail {
  background: #ffe5e5;
  color: #9c1b1b;
  border: 1.5px solid #e08282;
}

.vr-judge.info {
  background: #efe3ff;
  color: #4f1d8c;
}

.vr-fixed-banner {
  background: #f4ebff;
  border: 1.5px solid #9b6bd4;
  color: #3d186b;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 800;
  text-align: center;
}

.vr-char-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f7f6f1;
  border-radius: 12px;
  padding: 10px 14px;
}

.vr-char-box.is-rolling .vr-char-img {
  animation: tumble 0.22s infinite alternate ease-in-out;
}

.vr-char-img {
  width: 56px;
  height: 56px;
  object-fit: contain;
  flex-shrink: 0;
}

.vr-char-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 13px;
}

.vr-char-meta strong {
  font-size: 16px;
  font-weight: 900;
}

.vr-multi-log {
  background: #fffbe6;
  border: 1.5px solid #e5c452;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vr-multi-title {
  font-size: 12px;
  font-weight: 800;
}

.vr-multi-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vr-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

@keyframes tumble {
  from {
    transform: rotate(-10deg) scale(0.96);
  }
  to {
    transform: rotate(10deg) scale(1.04);
  }
}
</style>

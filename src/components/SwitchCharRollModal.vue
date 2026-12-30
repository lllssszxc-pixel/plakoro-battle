<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { ORIENTATIONS } from '../data/fighters'
import { rollCharacterDie } from '../utils/virtualDice'
import { useI18n } from '../i18n'
import { useSound } from '../composables/useSound'
import FighterFigure from './FighterFigure.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  fighter: { type: Object, default: null },
  actorLabel: { type: String, default: '' },
  rotated: { type: Boolean, default: false },
})

const emit = defineEmits(['complete', 'cancel'])
const { pickText } = useI18n()
const { playRoll } = useSound()

const rolling = ref(false)
const previewOrient = ref(ORIENTATIONS[0])
const resultOrient = ref(null)
let animTimer = null

function clearAnim() {
  if (animTimer) {
    clearInterval(animTimer)
    animTimer = null
  }
}

function startRoll() {
  clearAnim()
  rolling.value = true
  resultOrient.value = null
  playRoll()
  let ticks = 0
  animTimer = setInterval(() => {
    ticks += 1
    previewOrient.value = ORIENTATIONS[Math.floor(Math.random() * ORIENTATIONS.length)]
    if (ticks >= 10) {
      clearAnim()
      const finalOrient = rollCharacterDie()
      resultOrient.value = finalOrient
      previewOrient.value = finalOrient
      rolling.value = false
    }
  }, 70)
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) startRoll()
    else clearAnim()
  },
  { immediate: true }
)

onBeforeUnmount(clearAnim)
</script>

<template>
  <teleport to="body">
    <div v-if="open && fighter" class="modal-backdrop">
      <div class="modal-card switch-roll-modal" :class="{ 'is-rotated': rotated }">
        <header class="srm-head">
          <h3>{{ actorLabel ? `${actorLabel} · ` : '' }}替換上場擲角色骰</h3>
        </header>
        <p class="srm-sub">
          <strong>{{ pickText(fighter.name) }}</strong> 替換上場！擲出<strong>「站立」</strong>即可繼續當回合，其餘方向則結束回合。
        </p>

        <div class="srm-stage">
          <div class="srm-figure" :class="{ 'is-rolling': rolling }">
            <FighterFigure :fighter="fighter" :size="68" />
          </div>
          <div class="srm-die-box" :class="{ 'is-rolling': rolling, 'is-stand': resultOrient?.key === 'stand', 'is-miss': resultOrient && resultOrient.key !== 'stand' }">
            <img :src="previewOrient.icon" :alt="previewOrient.label" class="srm-die-ico" />
            <strong class="srm-die-lbl">{{ rolling ? '擲骰中…' : resultOrient?.label }}</strong>
          </div>
        </div>

        <div v-if="resultOrient" class="srm-verdict" :class="resultOrient.key === 'stand' ? 'pass' : 'fail'">
          <template v-if="resultOrient.key === 'stand'">
            ✨ 擲出「站立」！可繼續進行當回合攻擊！
          </template>
          <template v-else>
            擲出「{{ resultOrient.label }}」，非站立 → 結束本回合。
          </template>
        </div>

        <footer class="srm-foot">
          <button
            type="button"
            class="btn"
            :class="resultOrient?.key === 'stand' ? 'btn-lime' : 'btn-primary'"
            :disabled="rolling || !resultOrient"
            @click="emit('complete', resultOrient)"
          >
            {{ rolling ? '擲角色骰中…' : resultOrient?.key === 'stand' ? '繼續本回合 →' : '結束本回合' }}
          </button>
        </footer>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.switch-roll-modal {
  padding: 20px;
  max-width: 390px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: center;
}
.switch-roll-modal.is-rotated {
  transform: rotate(180deg);
}
.srm-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
}
.srm-sub {
  margin: 0;
  font-size: 13px;
  color: var(--sub);
}
.srm-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 16px;
  background: var(--bg);
  border-radius: 14px;
  border: 1.5px solid var(--line-strong);
}
.srm-figure.is-rolling,
.srm-die-box.is-rolling {
  animation: srm-shake 0.14s infinite alternate;
}
@keyframes srm-shake {
  from {
    transform: translateY(-4px) rotate(-6deg);
  }
  to {
    transform: translateY(4px) rotate(6deg);
  }
}
.srm-die-box {
  min-width: 96px;
  padding: 10px 12px;
  border-radius: 14px;
  background: #fff;
  border: 2px solid var(--line-strong);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.srm-die-box.is-stand {
  background: #f2ffe0;
  border-color: #7ea813;
  box-shadow: 0 0 0 3px rgba(200, 255, 61, 0.5);
}
.srm-die-box.is-miss {
  background: #fff1f1;
  border-color: #d9534f;
}
.srm-die-ico {
  width: 44px;
  height: 44px;
  object-fit: contain;
}
.srm-die-lbl {
  font-size: 13px;
  font-weight: 900;
}
.srm-verdict {
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 900;
}
.srm-verdict.pass {
  background: #eaf8c7;
  color: #2f5500;
}
.srm-verdict.fail {
  background: #ffe8e8;
  color: #8f2222;
}
.srm-foot {
  display: flex;
  justify-content: center;
}
</style>

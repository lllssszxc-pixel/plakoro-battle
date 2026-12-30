<script setup>
import { assetUrl } from '../utils/assetUrl'
import { getType } from '../data/types'
import { useI18n } from '../i18n'

const props = defineProps({
  chip: { type: Object, required: true },
  size: { type: Number, default: 46 },
})

const { pickText } = useI18n()

function typeBg(tid) {
  return getType(tid).bg || '#eceae2'
}
function typeLabel(tid) {
  return pickText(getType(tid).label)
}
</script>

<template>
  <div
    class="chip-visual"
    :class="`is-${chip.category}`"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :title="chip.types.map(typeLabel).join(' + ')"
  >
    <template v-if="chip.category === 'dual'">
      <div class="half half-a" :style="{ background: typeBg(chip.types[0]) }">
        <img :src="assetUrl(`images/ui/type-${chip.types[0]}.webp`)" :alt="chip.types[0]" />
      </div>
      <div class="half half-b" :style="{ background: typeBg(chip.types[1]) }">
        <img :src="assetUrl(`images/ui/type-${chip.types[1]}.webp`)" :alt="chip.types[1]" />
      </div>
    </template>
    <template v-else>
      <div class="single-core" :style="{ background: typeBg(chip.types[0]) }">
        <img :src="assetUrl(`images/ui/type-${chip.types[0]}.webp`)" :alt="chip.types[0]" />
      </div>
    </template>
    <span v-if="chip.category === 'fixed'" class="fixed-dot" />
  </div>
</template>

<style scoped>
.chip-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 2px solid rgba(31, 31, 29, 0.25);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.55), 0 2px 6px rgba(0, 0, 0, 0.14);
  flex-shrink: 0;
}
.chip-visual.is-single {
  border-radius: 50%;
}
.chip-visual.is-fixed {
  border-radius: 10px;
}
.chip-visual.is-dual {
  border-radius: 10px;
  flex-direction: row;
}
.single-core {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.single-core img {
  width: 62%;
  height: 62%;
  object-fit: contain;
}
.half {
  width: 50%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.half-a {
  border-right: 1px solid rgba(255, 255, 255, 0.7);
}
.half img {
  width: 78%;
  height: 78%;
  object-fit: contain;
}
.fixed-dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1f1f1d;
  border: 1.5px solid #ffffff;
}
</style>

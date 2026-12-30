<script setup>
import { computed } from 'vue'
import { getType } from '../data/types'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  fighter: { type: Object, required: true },
  size: { type: Number, default: 68 },
})

const typeInfo = computed(() => getType(props.fighter.type))
</script>

<template>
  <div
    class="fighter-figure"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      background: `radial-gradient(circle at 30% 25%, #ffffff 0%, ${typeInfo.color} 85%)`,
    }"
  >
    <img
      v-if="fighter.image"
      :src="assetUrl(fighter.image)"
      :alt="fighter.name?.['zh-TW'] || fighter.id"
      class="dice-img"
      loading="lazy"
    />
    <span v-else class="fallback-txt">{{ (fighter.name?.['zh-TW'] || '?').slice(0, 2) }}</span>
  </div>
</template>

<style scoped>
.fighter-figure {
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1.5px solid rgba(31, 31, 29, 0.14);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
  padding: 3px;
}

.dice-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.fallback-txt {
  font-size: 13px;
  font-weight: 900;
  color: var(--ink-strong);
}
</style>

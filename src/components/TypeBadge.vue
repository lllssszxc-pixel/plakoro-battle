<script setup>
import { computed } from 'vue'
import { getType } from '../data/types'
import { useI18n } from '../i18n'
import { assetUrl } from '../utils/assetUrl'

const props = defineProps({
  typeId: { type: String, required: true },
  compact: { type: Boolean, default: false },
})

const { pickText } = useI18n()
const info = computed(() => getType(props.typeId))
const iconSrc = computed(() => assetUrl(`images/ui/type-${props.typeId}.webp`))
</script>

<template>
  <span
    class="type-badge"
    :class="{ 'is-compact': compact }"
    :style="{ backgroundColor: info.color, color: info.ink }"
  >
    <img :src="iconSrc" :alt="pickText(info.label)" class="type-img" loading="lazy" />
    {{ pickText(info.label) }}
  </span>
</template>

<style scoped>
.type-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px 3px 4px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.type-badge.is-compact {
  padding: 2px 6px 2px 3px;
  font-size: 11px;
  gap: 3px;
}

.type-img {
  width: 15px;
  height: 15px;
  object-fit: contain;
  flex-shrink: 0;
}

.type-badge.is-compact .type-img {
  width: 13px;
  height: 13px;
}
</style>

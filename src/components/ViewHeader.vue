<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="view-header">
    <div class="view-header-text">
      <h1 class="view-title">{{ title }}</h1>
      <p v-if="subtitle" class="view-subtitle">{{ subtitle }}</p>
    </div>
    <div class="view-header-actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style scoped>
.view-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.view-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 2.4vw, 1.9rem);
  font-weight: 900;
  letter-spacing: 0.02em;
  color: var(--ink-strong);
  line-height: 1.15;
}

.view-subtitle {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--sub);
  font-weight: 500;
}

.view-header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>

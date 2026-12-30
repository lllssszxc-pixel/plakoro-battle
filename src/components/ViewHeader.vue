<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  backTo: { type: String, default: '' },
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

.view-header-text {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1.5px solid rgba(31, 31, 29, 0.14);
  border-radius: 16px;
  padding: 10px 16px;
  box-shadow: 0 6px 18px rgba(24, 34, 52, 0.12);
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
  color: #363632;
  font-weight: 600;
}

.view-header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>

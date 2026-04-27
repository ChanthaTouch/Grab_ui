<template>
  <div class="service-item">
    <div class="icon">🔘</div>
    <div class="label">{{ item.label }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ item: { label: string } }>()
</script>

<style scoped>
.service-item{display:flex;flex-direction:column;align-items:center;padding:8px}
.icon{background:#f3f7f6;border-radius:12px;padding:10px;margin-bottom:6px}
</style>

<template>
  <div class="service-grid">
    <ServiceItem v-for="(s, i) in services" :key="i" :item="s" />
  </div>
</template>

<script setup lang="ts">
import ServiceItem from './ServiceItem.vue'
const props = defineProps<{ services: Array<any> }>()
</script>

<style scoped>
.service-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
</style>

<template>
  <div class="service-grid flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4">
    <ServiceItem v-for="(s, i) in services" :key="i" :item="s" class="snap-start" />
  </div>
</template>

<script setup lang="ts">
import ServiceItem from './ServiceItem.vue'

const props = defineProps<{
  services: Array<{ label: string; icon: string }>
}>()
</script>

<style scoped>
/* Hide scrollbar */
.scrollbar-hide::-webkit-scrollbar { display: none; }
</style>
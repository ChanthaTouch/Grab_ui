<template>
  <div class="service-grid grid grid-cols-4 gap-[10px]">
    <ServiceItem v-for="(s, i) in services" :key="i" :item="s" />
  </div>
</template>

<script setup lang="ts">
import ServiceItem from './ServiceItem.vue'

const props = defineProps<{ services: Array<any> }>()
</script>
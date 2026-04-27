<template>
  <div class="service-item flex flex-col items-center min-w-[78px] text-center">
    <div class="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-4xl mb-2">
      {{ item.icon }}
    </div>
    <div class="text-xs font-medium text-gray-700 leading-tight">{{ item.label }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  item: { label: string; icon: string }
}>()
</script>
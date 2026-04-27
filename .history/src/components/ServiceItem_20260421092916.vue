<template>
  <div class="service-item flex flex-col items-center p-2">
    <div class="icon bg-[#f3f7f6] rounded-[12px] p-[10px] mb-1.5 text-3xl flex items-center justify-center shadow-sm">
      🔘
    </div>
    <div class="label text-sm font-medium text-gray-700">{{ item.label }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ item: { label: string } }>()
</script>
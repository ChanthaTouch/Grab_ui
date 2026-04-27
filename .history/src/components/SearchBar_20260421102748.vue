<template>
  <div class="relative w-full">
    <div class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</div>
    <input
      :placeholder="placeholder"
      class="w-full bg-white text-gray-900 pl-11 pr-4 py-3 rounded-3xl border border-transparent focus:border-[#00b14f] focus:ring-2 focus:ring-[#00b14f]/30 text-base shadow-sm outline-none"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{ placeholder?: string }>()
</script>
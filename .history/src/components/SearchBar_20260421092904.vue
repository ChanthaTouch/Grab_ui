<template>
  <div class="search-bar w-full">
    <input
      :placeholder="placeholder"
      class="w-full px-4 py-2.5 rounded-3xl border border-gray-200 focus:outline-none focus:border-[#0b9760] focus:ring-1 focus:ring-[#0b9760] text-sm"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{ placeholder?: string }>()
</script>
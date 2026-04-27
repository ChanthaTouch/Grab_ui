<template>
  <header class="flex items-center justify-between px-3 py-3 bg-white border-b border-gray-100">
    <div class="font-bold text-[#0b9760] text-2xl tracking-tight">Grab</div>
    
    <slot name="search" />

    <div class="flex items-center">
      <button class="w-9 h-9 bg-white flex items-center justify-center rounded-full shadow text-lg border border-gray-200 hover:bg-gray-50">
        G
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>
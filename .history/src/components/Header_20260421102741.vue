<template>
  <header class="bg-[#1e3a2f] text-white px-4 py-3 flex items-center gap-3 shadow-md">
    <!-- Grab Logo -->
    <div class="flex items-center">
      <span class="text-3xl font-black tracking-[-2px]">Grab</span>
    </div>

    <!-- Search Bar (via slot) -->
    <div class="flex-1 max-w-xl">
      <slot name="search" />
    </div>

    <!-- Right side icons -->
    <div class="flex items-center gap-3">
      <!-- Yellow G button -->
      <div class="w-9 h-9 bg-[#facc15] rounded-2xl flex items-center justify-center text-[#1e3a2f] font-bold text-2xl shadow-inner">
        G
      </div>
      <!-- Profile -->
      <div class="w-9 h-9 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-inner overflow-hidden">
        👤
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>
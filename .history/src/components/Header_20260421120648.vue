<template>
  <header class="bg-[#1e3a2f] px-4 py-3 md:px-8 md:py-4 flex items-center gap-3 sticky top-0 z-50">
    <span class="text-white text-xl md:text-2xl font-bold tracking-tight flex-shrink-0">Grab</span>

        <div class="flex-1 bg-white/15 rounded-full px-4 py-2 md:px-6 md:py-3 flex items-center gap-2 cursor-pointer"
          @click="$router.push('/search')">
      <span class="text-lg">🔍</span>
      <span class="text-white/70 text-sm">ស្វែងរក</span>
    </div>

    <div class="flex items-center gap-2">
      <div class="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white font-bold text-sm cursor-pointer"
           @click="$router.push('/wallet')">
        G
      </div>
      <div class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer"
           @click="$router.push('/profile')">
        👤
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>

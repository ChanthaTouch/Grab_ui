<template>
  <div class="w-full max-w-sm sm:max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen relative bg-white flex flex-col">
    <Header />
    <main class="flex-1 pb-20 md:pb-0">
      <RouterView />
    </main>
    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import Header    from './components/Header.vue'
import BottomNav from './components/BottomNav.vue'
</script>

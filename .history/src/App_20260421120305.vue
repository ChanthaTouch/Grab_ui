<template>
  <div class="max-w-sm mx-auto min-h-screen relative bg-white">
    <Header />
    <RouterView />
    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import Header    from './components/Header.vue'
import BottomNav from './components/BottomNav.vue'
</script>

<template>
  <div class="main-layout min-h-screen bg-gray-50 w-full max-w-sm sm:max-w-md md:max-w-3xl lg:max-w-5xl mx-auto">
    <Header>
      <template #search>
        <SearchBar placeholder="ស្វែងរក" />
      </template>
    </Header>
    <main class="pb-20 md:pb-0">
      <slot />
    </main>

    <BottomNav class="md:hidden" />
  </div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import SearchBar from '../components/SearchBar.vue'
import BottomNav from '../components/BottomNav.vue'
</script>
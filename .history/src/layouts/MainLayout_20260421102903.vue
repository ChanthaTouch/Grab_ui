<template>
  <div class="main-layout min-h-screen bg-gray-50">
    <Header>
      <template #search>
        <SearchBar placeholder="ស្វែងរក" />
      </template>
    </Header>

    <slot />

    <BottomNav />
  </div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import SearchBar from '../components/SearchBar.vue'
import BottomNav from '../components/BottomNav.vue'
</script>
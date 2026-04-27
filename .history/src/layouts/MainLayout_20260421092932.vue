<template>
  <div class="main-layout min-h-screen pb-16 bg-gray-50">
    <Header>
      <template #search>
        <SearchBar placeholder="ស្វែងរក" />
      </template>
    </Header>

    <slot />

    <BottomNav>
      <div class="flex flex-col items-center text-xs text-gray-500">Home</div>
      <div class="flex flex-col items-center text-xs text-gray-500">Orders</div>
      <div class="flex flex-col items-center text-xs text-gray-500">Wallet</div>
      <div class="flex flex-col items-center text-xs text-gray-500">Inbox</div>
      <div class="flex flex-col items-center text-xs text-gray-500">Profile</div>
    </BottomNav>
  </div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import SearchBar from '../components/SearchBar.vue'
import BottomNav from '../components/BottomNav.vue'
</script>
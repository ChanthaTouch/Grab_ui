<template>
  <div class="main-layout">
    <Header>
      <template #search>
        <SearchBar placeholder="ស្វែងរក" />
      </template>
    </Header>

    <slot />

    <BottomNav>
      <div>Home</div>
      <div>Orders</div>
      <div>Wallet</div>
      <div>Inbox</div>
      <div>Profile</div>
    </BottomNav>
  </div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import SearchBar from '../components/SearchBar.vue'
import BottomNav from '../components/BottomNav.vue'
</script>

<style scoped>
.main-layout{min-height:100vh;padding-bottom:64px}
</style>

<template>
      <div class=" bg-amber-500 text-blue-400">
    <h2>Hello World</h2>
  </div>
  <header class="app-header">
    <div class="logo">Grab</div>
    <slot name="search" />
    <div class="actions">
      <button class="profile">G</button>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>

<style scoped>
.app-header{display:flex;align-items:center;justify-content:space-between;padding:12px}
.logo{font-weight:700;color:#0b9760}
.actions .profile{background:#fff;border-radius:50%;width:36px;height:36px}
</style>

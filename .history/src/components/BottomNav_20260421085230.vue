<template>
  <nav class="bottom-nav">
    <slot />
  </nav>
</template>

<script setup lang="ts">
</script>

<style scoped>
.bottom-nav{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-around;padding:8px;background:#fff;border-top:1px solid #eee}
</style>

<template>
  <div class="search-bar">
    <input :placeholder="placeholder" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ placeholder?: string }>()
</script>

<style scoped>
.search-bar input{width:100%;padding:8px 12px;border-radius:20px;border:1px solid #eee}
</style>

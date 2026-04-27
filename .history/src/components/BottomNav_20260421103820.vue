<template>
  <nav class="fixed left-0 right-0 bottom-0 bg-white border-t border-gray-200 z-50 shadow-2xl">
    <div class="flex justify-around items-center py-1 max-w-md mx-auto">
      
      <!-- Home -->
      <RouterLink to="/" class="flex flex-col items-center py-1 px-3 nav-item">
        <div class="text-3xl mb-0.5">🏠</div>
        <span class="text-xs font-medium">ទំព័រដើម</span>
      </RouterLink>

      <!-- Orders -->
      <RouterLink to="/orders" class="flex flex-col items-center py-1 px-3 nav-item">
        <div class="text-3xl mb-0.5">📋</div>
        <span class="text-xs font-medium">បញ្ជាទិញ</span>
      </RouterLink>

      <!-- Wallet -->
      <RouterLink to="/wallet" class="flex flex-col items-center py-1 px-3 nav-item">
        <div class="text-3xl mb-0.5">💰</div>
        <span class="text-xs font-medium">កាប់</span>
      </RouterLink>

      <!-- Inbox -->
      <RouterLink to="/inbox" class="flex flex-col items-center py-1 px-3 nav-item">
        <div class="text-3xl mb-0.5">💬</div>
        <span class="text-xs font-medium">សារ</span>
      </RouterLink>

      <!-- Profile -->
      <RouterLink to="/profile" class="flex flex-col items-center py-1 px-3 nav-item">
        <div class="text-3xl mb-0.5">👤</div>
        <span class="text-xs font-medium">ប្រវត្តិ</span>
      </RouterLink>

    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.nav-item {
  color: #6b7280; /* gray-500 */
  transition: all 0.2s;
}

.nav-item.router-link-exact-active {
  color: #10b981; /* emerald-500 - Grab green */
}

.nav-item.router-link-exact-active .text-3xl {
  transform: scale(1.15);
}
</style>
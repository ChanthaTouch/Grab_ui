<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <div class="bg-[#1e3a2f] px-4 pt-4 pb-5">
      <div class="flex items-center gap-3 mb-4">
        <button class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white"
                @click="$router.back()">←</button>
        <div>
          <h1 class="text-white font-bold text-lg">GrabMart</h1>
          <p class="text-white/60 text-xs">ទំនិញ ឱសថ សណ្ឋាគារ</p>
        </div>
      </div>
      <div class="bg-white rounded-2xl px-4 py-2.5 flex items-center gap-2">
        <span class="text-gray-400">🔍</span>
        <span class="text-gray-400 text-sm">ស្វែងរកទំនិញ...</span>
      </div>
    </div>

    <!-- Category cards -->
    <div class="grid grid-cols-2 gap-3 px-4 pt-4 mb-4">
      <div
        v-for="cat in categories"
        :key="cat.label"
        class="rounded-2xl p-4 cursor-pointer hover:opacity-90 transition-opacity"
        :style="{ background: cat.bg }"
      >
        <div class="text-3xl mb-2">{{ cat.icon }}</div>
        <div class="text-sm font-bold" :style="{ color: cat.color }">{{ cat.label }}</div>
        <div class="text-xs mt-0.5 opacity-75" :style="{ color: cat.color }">{{ cat.sub }}</div>
      </div>
    </div>

    <!-- Nearby stores -->
    <div class="px-4">
      <h2 class="text-sm font-semibold text-gray-500 mb-3">ហាងក្បែរ</h2>
      <div
        v-for="store in stores"
        :key="store.name"
        class="bg-white rounded-2xl border border-gray-100 p-4 mb-3 flex items-center gap-4 cursor-pointer hover:shadow-sm transition-shadow"
      >
        <span class="text-3xl">{{ store.icon }}</span>
        <div class="flex-1">
          <div class="text-sm font-bold text-gray-900">{{ store.name }}</div>
          <div class="text-xs text-gray-400 mt-0.5">⭐ {{ store.rating }} · {{ store.time }} min · {{ store.km }} km</div>
        </div>
        <span class="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">ចូល</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const categories = [
  { icon: '🛒', label: 'GrabMart',  sub: 'គ្រឿងទំនិញ',  bg: 'linear-gradient(135deg,#e6f7ef,#c8f0de)', color: '#1e3a2f' },
  { icon: '💊', label: 'ឱសថ',       sub: 'ហាងឱសថ',      bg: 'linear-gradient(135deg,#fff3e0,#ffe0b2)', color: '#e65100' },
  { icon: '🏢', label: 'សណ្ឋាគារ', sub: 'កក់បន្ទប់',    bg: 'linear-gradient(135deg,#e3f2fd,#bbdefb)', color: '#0d47a1' },
  { icon: '🛍️', label: 'Shopping',  sub: 'ទំនិញអនឡាញ', bg: 'linear-gradient(135deg,#fce4ec,#f8bbd0)', color: '#880e4f' },
]

const stores = [
  { icon: '🏪', name: 'Lucky Supermarket', rating: 4.7, time: 20, km: 1.5 },
  { icon: '🥩', name: 'Olympic Market',    rating: 4.5, time: 25, km: 2.3 },
  { icon: '🍎', name: 'ផ្លែឈើស្រស់',      rating: 4.8, time: 15, km: 0.9 },
  { icon: '💊', name: 'Pharmacy 123',      rating: 4.6, time: 18, km: 1.1 },
]
</script>

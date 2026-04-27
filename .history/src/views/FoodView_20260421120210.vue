<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <!-- Header -->
    <div class="bg-[#1e3a2f] px-4 pt-4 pb-5">
      <div class="flex items-center gap-3 mb-4">
        <button class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white"
                @click="$router.back()">←</button>
        <div>
          <h1 class="text-white font-bold text-lg">GrabFood</h1>
          <p class="text-white/60 text-xs">Order delicious food nearby</p>
        </div>
      </div>
      <!-- Search -->
      <div class="bg-white rounded-2xl px-4 py-2.5 flex items-center gap-2">
        <span class="text-gray-400">🔍</span>
        <span class="text-gray-400 text-sm">ស្វែងរកអាហារ...</span>
      </div>
    </div>

    <!-- Category filter -->
    <div class="px-4 pt-4 pb-2">
      <div class="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          v-for="cat in categories"
          :key="cat"
          class="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all"
          :class="activeCategory === cat
            ? 'bg-emerald-600 text-white border-emerald-600'
            : 'bg-white text-gray-600 border-gray-200'"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Restaurants -->
    <div class="px-4 pt-2">
      <div
        v-for="r in filteredRestaurants"
        :key="r.name"
        class="bg-white rounded-2xl overflow-hidden mb-3 border border-gray-100 shadow-sm cursor-pointer hover:-translate-y-0.5 transition-transform"
      >
        <!-- Image -->
        <div
          class="h-36 flex items-center justify-center text-6xl"
          :style="{ background: r.bg }"
        >
          {{ r.emoji }}
        </div>
        <!-- Info -->
        <div class="p-3">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-sm font-bold text-gray-900">{{ r.name }}</h3>
              <div class="flex gap-3 mt-1 text-xs text-gray-400">
                <span>⭐ {{ r.rating }}</span>
                <span>🕐 {{ r.time }} min</span>
                <span>📍 {{ r.distance }} km</span>
              </div>
            </div>
            <span
              class="text-xs font-bold px-2 py-1 rounded-lg"
              :class="r.tagColor"
            >
              {{ r.tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const categories = ['ទាំងអស់', 'ខ្មែរ', 'Fast Food', 'Noodles', 'Dessert', 'Drinks', 'Healthy']
const activeCategory = ref('ទាំងអស់')

const restaurants = [
  { name: 'បាយឆា ខ្មែរ', emoji: '🍜', bg: 'linear-gradient(135deg,#e6f7ef,#c8f0de)', rating: 4.8, time: 25, distance: 1.2, tag: 'FREE DELIVERY', tagColor: 'bg-emerald-50 text-emerald-700', cat: 'ខ្មែរ' },
  { name: 'Pizza World',   emoji: '🍕', bg: 'linear-gradient(135deg,#fff3e0,#ffe0b2)', rating: 4.6, time: 30, distance: 2.1, tag: '20% OFF',       tagColor: 'bg-orange-50 text-orange-600',  cat: 'Fast Food' },
  { name: 'Sushi House',   emoji: '🍣', bg: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)', rating: 4.9, time: 40, distance: 3.0, tag: 'POPULAR',       tagColor: 'bg-blue-50 text-blue-600',     cat: 'Noodles' },
  { name: 'Burger King KH',emoji: '🍔', bg: 'linear-gradient(135deg,#fce4ec,#f8bbd0)', rating: 4.5, time: 20, distance: 0.8, tag: '15% OFF',       tagColor: 'bg-orange-50 text-orange-600',  cat: 'Fast Food' },
  { name: '% Arabica',     emoji: '☕', bg: 'linear-gradient(135deg,#e3f2fd,#bbdefb)', rating: 4.9, time: 15, distance: 0.5, tag: 'NEW',           tagColor: 'bg-purple-50 text-purple-600', cat: 'Drinks' },
  { name: 'Num Pang',      emoji: '🥖', bg: 'linear-gradient(135deg,#fff8e1,#ffecb3)', rating: 4.7, time: 18, distance: 1.0, tag: 'FREE DELIVERY', tagColor: 'bg-emerald-50 text-emerald-700', cat: 'ខ្មែរ' },
  { name: 'Green Bowl',    emoji: '🥗', bg: 'linear-gradient(135deg,#f1f8e9,#dcedc8)', rating: 4.6, time: 22, distance: 1.8, tag: 'HEALTHY',       tagColor: 'bg-green-50 text-green-700',  cat: 'Healthy' },
]

const filteredRestaurants = computed(() =>
  activeCategory.value === 'ទាំងអស់'
    ? restaurants
    : restaurants.filter(r => r.cat === activeCategory.value)
)
</script>

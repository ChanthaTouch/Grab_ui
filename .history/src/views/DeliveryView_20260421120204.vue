<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <div class="bg-[#1e3a2f] px-4 pt-4 pb-5">
      <div class="flex items-center gap-3 mb-4">
        <button class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white"
                @click="$router.back()">←</button>
        <div>
          <h1 class="text-white font-bold text-lg">GrabExpress</h1>
          <p class="text-white/60 text-xs">ផ្ញើ-ទទួលកញ្ចប់រហ័ស</p>
        </div>
      </div>

      <!-- Pickup/Drop inputs -->
      <div class="bg-white rounded-2xl p-3 space-y-2">
        <div class="flex items-center gap-3">
          <span class="text-lg">📍</span>
          <div class="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm text-gray-400">ទីកន្លែងយក...</div>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-lg">🏠</span>
          <div class="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm text-gray-400">ទីកន្លែងទៅ...</div>
        </div>
      </div>
    </div>

    <div class="px-4 pt-4">
      <h2 class="text-sm font-semibold text-gray-500 mb-3">ជ្រើសសេវា</h2>

      <div
        v-for="svc in services"
        :key="svc.name"
        class="bg-white rounded-2xl border border-gray-100 p-4 mb-3 flex items-center gap-4 cursor-pointer transition-all hover:border-emerald-300"
        :class="selected === svc.name ? 'border-emerald-500 ring-1 ring-emerald-400' : ''"
        @click="selected = svc.name"
      >
        <span class="text-3xl">{{ svc.icon }}</span>
        <div class="flex-1">
          <div class="text-sm font-bold text-gray-900">{{ svc.name }}</div>
          <div class="text-xs text-gray-400 mt-0.5">{{ svc.desc }}</div>
        </div>
        <div class="text-sm font-bold text-emerald-600">{{ svc.price }}</div>
      </div>

      <button
        class="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl mt-2 text-sm hover:bg-emerald-700 active:scale-95 transition-all"
      >
        ផ្ញើកញ្ចប់
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('GrabExpress Bike')

const services = [
  { icon: '🛵', name: 'GrabExpress Bike', desc: 'ឡើងដល់ 5 kg · 60 min',   price: '$1.50+' },
  { icon: '🚗', name: 'GrabExpress Car',  desc: 'ឡើងដល់ 20 kg · 90 min',  price: '$3.50+' },
  { icon: '🏍️', name: 'GrabExpress Plus', desc: 'រហ័ស 30 min · 5 kg',      price: '$2.50+' },
  { icon: '🛺', name: 'GrabTruck',         desc: 'ឡើងដល់ 200 kg · ធំ',    price: '$12.00+' },
]
</script>

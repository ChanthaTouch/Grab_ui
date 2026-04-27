<template>
  <main class="home-view bg-white min-h-screen pb-20">
    <!-- Services -->
    <ServiceGrid :services="services" />

    <!-- Payment cards -->
    <div class="px-4 flex gap-3 mb-8">
      <!-- Payment card -->
      <div class="flex-1 bg-white border border-gray-200 rounded-3xl p-4 shadow-sm flex items-center gap-3">
        <div class="text-3xl">💳</div>
        <div>
          <div class="text-sm font-medium text-gray-900">Payment</div>
          <div class="text-xs text-gray-500">Add a card</div>
        </div>
      </div>

      <!-- Second card -->
      <div class="flex-1 bg-white border border-gray-200 rounded-3xl p-4 shadow-sm flex items-center gap-3">
        <div class="text-3xl">✅</div>
        <div>
          <div class="text-sm font-medium text-gray-900">កត្តាទិញ</div>
          <div class="text-xs text-emerald-600">បានបញ្ជាក់</div>
        </div>
      </div>
    </div>

    <!-- Order Now + Promos -->
    <div class="px-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-2xl font-semibold text-gray-900">Order Now</h3>
        <span class="text-emerald-600 text-lg font-medium flex items-center gap-1">
          បន្ត <span class="text-xl">→</span>
        </span>
      </div>

      <div class="flex gap-4">
        <!-- Big Arabica Banner (left) -->
        <div class="flex-1 bg-[#1e3a2f] text-white rounded-3xl overflow-hidden relative min-h-[220px]">
          <div class="absolute inset-0 bg-gradient-to-br from-[#1e3a2f]/90 to-transparent"></div>
          <div class="relative p-6 flex flex-col h-full justify-between">
            <div>
              <div class="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-1 rounded-3xl backdrop-blur-md">
                % ARABICA®
              </div>
              <h2 class="text-3xl font-semibold leading-tight mt-3">
                Your Perfect<br>Coffee Delivered
              </h2>
              <p class="mt-2 text-emerald-100">Taste the boldness of Arabica coffee</p>
            </div>
            <div class="text-xs opacity-75">GrabFood</div>
          </div>
          <!-- You can replace this emoji with real image later -->
          <div class="absolute bottom-4 right-6 text-7xl">☕</div>
        </div>

        <!-- Right small card -->
        <div class="w-2/5 bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col">
          <div class="flex-1 bg-[#f5f0e8] flex items-center justify-center text-6xl pt-6">
            🥐☕
          </div>
          <div class="p-4">
            <p class="font-semibold text-gray-900 leading-tight">Taste the boldness of Arabica coffee</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Optional small banner at bottom (like in screenshot) -->
    <div class="mx-4 mt-8 bg-[#1e3a2f] text-white rounded-3xl p-4 flex items-center justify-between text-sm">
      <div class="flex items-center gap-3">
        <span class="text-xl">💸</span>
        <div>
          <span class="font-semibold">ABA PAY</span>
        </div>
      </div>
      <div class="text-emerald-400 font-medium">GrabFood</div>
    </div>
  </main>
</template>

<script setup lang="ts">
import ServiceGrid from '../components/ServiceGrid.vue'

const services = [
  { label: 'ការដឹកជញ្ជូន', icon: '🚚' },
  { label: 'ម្ហូប', icon: '🍽️' },
  { label: 'ផ្ទះបាយ', icon: '📦' },
  { label: 'ការបញ្ជាទិញ', icon: '📦' },
  { label: 'GoNow', icon: '🛵' },
  { label: 'ផ្ទះបាយ', icon: '🟦' },
  { label: 'តាក់ស៊ី', icon: '🛵' }
]
</script>
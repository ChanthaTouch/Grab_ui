<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <!-- Header -->
    <div class="bg-[#1e3a2f] px-4 pt-4 pb-5">
      <div class="flex items-center gap-3 mb-4">
        <button class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white"
                @click="$router.back()">←</button>
        <div>
          <h1 class="text-white font-bold text-lg">GrabRide</h1>
          <p class="text-white/60 text-xs">Where do you want to go?</p>
        </div>
      </div>

      <!-- Destination input -->
      <div class="bg-white rounded-2xl p-3 space-y-2">
        <div class="flex items-center gap-3">
          <div class="w-3 h-3 bg-emerald-500 rounded-full flex-shrink-0"></div>
          <div class="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm text-gray-400">ទីតាំងបច្ចុប្បន្ន...</div>
        </div>
        <div class="ml-1.5 w-0.5 h-3 bg-gray-300"></div>
        <div class="flex items-center gap-3">
          <div class="w-3 h-3 bg-red-500 rounded-full flex-shrink-0"></div>
          <div class="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm text-gray-400">ចុចដើម្បីបញ្ចូលគោលដៅ...</div>
        </div>
      </div>
    </div>

    <!-- Saved places -->
    <div class="px-4 pt-4 pb-2">
      <div class="flex gap-2">
        <div class="flex-1 flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-100 cursor-pointer">
          <span>🏠</span><span class="text-sm text-gray-600">Home</span>
        </div>
        <div class="flex-1 flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-100 cursor-pointer">
          <span>🏢</span><span class="text-sm text-gray-600">Work</span>
        </div>
      </div>
    </div>

    <!-- Ride options -->
    <div class="px-4 pt-3">
      <h2 class="text-sm font-semibold text-gray-500 mb-3">ជ្រើសរើសប្រភេទ</h2>

      <div
        v-for="ride in rides"
        :key="ride.name"
        class="bg-white rounded-2xl border border-gray-100 p-4 mb-3 flex items-center gap-4 cursor-pointer transition-all hover:border-emerald-300 hover:shadow-sm"
        :class="selected === ride.name ? 'border-emerald-500 ring-1 ring-emerald-400' : ''"
        @click="selected = ride.name"
      >
        <div class="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
          {{ ride.icon }}
        </div>
        <div class="flex-1">
          <div class="text-sm font-bold text-gray-900">{{ ride.name }}</div>
          <div class="text-xs text-gray-400 mt-0.5">{{ ride.desc }}</div>
        </div>
        <div class="text-sm font-bold text-emerald-600">{{ ride.price }}</div>
      </div>

      <!-- Book button -->
      <button
        class="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl mt-2 text-sm hover:bg-emerald-700 active:scale-95 transition-all"
        @click="bookRide"
      >
        កក់ {{ selected }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('តុក​តុក')

const rides = [
  { icon: '🛺', name: 'តុក​តុក',     desc: 'ប្រចាំថ្ងៃ · 1-3 អ្នក',     price: '$1.50+' },
  { icon: '🚗', name: 'ធូរ (Car)',    desc: 'ដឹកអ្នក · 1-4 អ្នក',        price: '$3.00+' },
  { icon: '🛵', name: 'GoNow Bike',   desc: 'តម្លៃទាប · រហ័ស',          price: '$0.80+' },
  { icon: '🚙', name: 'GrabCar Plus', desc: 'ស្ដង់ដារខ្ពស់ · 1-4 អ្នក', price: '$5.00+' },
  { icon: '🏎️', name: 'GrabCar SUV',  desc: 'ធំ · 1-6 អ្នក',            price: '$8.00+' },
]

function bookRide() {
  alert(`កក់ ${selected.value} បានជោគជ័យ! កំពុងស្វែងរកអ្នកបើក...`)
}
</script>

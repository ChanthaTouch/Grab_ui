<template>
  <div class="px-4 mb-4">
    <div class="relative overflow-hidden rounded-3xl">
      <!-- Slides -->
      <div
        class="flex transition-transform duration-500 ease-in-out"
        :style="{ transform: `translateX(-${current * 100}%)` }"
      >
        <div
          v-for="(slide, i) in slides"
          :key="i"
          class="min-w-full relative min-h-[130px] flex flex-col justify-center p-5"
          :style="{ background: slide.bg }"
        >
          <span class="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-2 backdrop-blur-sm">
            {{ slide.badge }}
          </span>
          <h2 class="text-white text-xl font-bold leading-tight">{{ slide.title }}</h2>
          <p class="text-white/75 text-xs mt-1">{{ slide.sub }}</p>
          <span class="absolute bottom-3 right-5 text-6xl">{{ slide.emoji }}</span>
        </div>
      </div>

      <!-- Dots -->
      <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        <button
          v-for="(_, i) in slides"
          :key="i"
          class="w-1.5 h-1.5 rounded-full transition-all"
          :class="i === current ? 'bg-white w-4' : 'bg-white/50'"
          @click="current = i"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const current = ref(0)

const slides = [
  {
    bg: 'linear-gradient(135deg, #1e3a2f, #00b14f)',
    badge: '% ARABICA®',
    title: 'Your Perfect\nCoffee Delivered',
    sub: 'Taste the boldness of Arabica coffee',
    emoji: '☕',
  },
  {
    bg: 'linear-gradient(135deg, #1a237e, #283593)',
    badge: '🎉 PROMO',
    title: '50% Off\nFirst GrabFood',
    sub: 'Max discount $3 · Min order $6',
    emoji: '🍜',
  },
  {
    bg: 'linear-gradient(135deg, #b71c1c, #c62828)',
    badge: '🚗 RIDE',
    title: 'Free Ride\nThis Weekend',
    sub: 'New users · Max discount $2',
    emoji: '🛺',
  },
]

let timer: ReturnType<typeof setInterval>

onMounted(() => {
  timer = setInterval(() => {
    current.value = (current.value + 1) % slides.length
  }, 3500)
})

onUnmounted(() => clearInterval(timer))
</script>

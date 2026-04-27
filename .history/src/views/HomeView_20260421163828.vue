<template>
  <main class="home-view bg-gray-50 min-h-screen pb-20">
    <!-- Auto-sliding banner -->
    <BannerSlider />

    <!-- Quick action cards -->
    <div class="px-4 flex gap-3 mb-4">
      <div
        class="flex-1 bg-white border border-gray-100 rounded-2xl p-3 shadow-sm flex items-center gap-3 cursor-pointer hover:bg-gray-50"
        @click="$router.push('/wallet')"
      >
        <span class="text-2xl">💳</span>
        <div>
          <div class="text-sm font-semibold text-gray-900">{{ $t('home.payment') }}</div>
          <div class="text-xs text-gray-400">{{ $t('home.addCard') }}</div>
        </div>
      </div>

      <div
        class="flex-1 bg-white border border-gray-100 rounded-2xl p-3 shadow-sm flex items-center gap-3 cursor-pointer hover:bg-gray-50"
        @click="$router.push('/wallet')"
      >
        <span class="text-2xl">✅</span>
        <div>
          <div class="text-sm font-semibold text-gray-900">{{ $t('home.voucher') }}</div>
          <div class="text-xs text-emerald-600 font-medium">{{ $t('home.confirmed') }}</div>
        </div>
      </div>
    </div>

    <!-- All services grid -->
    <ServiceGrid />

    <!-- Order Now section -->
    <div class="px-4 mb-4">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-lg font-bold text-gray-900">{{ $t('home.orderNow') }}</h3>
        <span
          class="text-emerald-600 text-sm font-semibold cursor-pointer"
          @click="$router.push('/food')"
        >
          {{ $t('continue') }}
        </span>
      </div>

      <div class="flex gap-3">
        <!-- Big banner -->
        <div class="flex-1 bg-[#1e3a2f] text-white rounded-3xl overflow-hidden relative min-h-[200px] cursor-pointer"
             @click="$router.push('/food')">
          <div class="relative p-5 flex flex-col h-full justify-between">
            <div>
              <span class="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                % ARABICA®
              </span>
              <h2 class="text-2xl font-bold leading-tight">Your Perfect<br>Coffee Delivered</h2>
              <p class="mt-2 text-emerald-100 text-xs">Taste the boldness of Arabica coffee</p>
            </div>
            <span class="text-xs opacity-60">GrabFood</span>
          </div>
          <span class="absolute bottom-4 right-4 text-6xl">☕</span>
        </div>

        <!-- Small card -->
        <div class="w-2/5 bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col cursor-pointer"
             @click="$router.push('/food')">
          <div class="flex-1 bg-[#f5f0e8] flex items-center justify-center text-5xl pt-4">
            🥐☕
          </div>
          <div class="p-3">
            <p class="text-sm font-semibold text-gray-900 leading-tight">
              Taste the boldness of Arabica coffee
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- ABA Pay Banner -->
    <div class="mx-4 mb-4 bg-[#1e3a2f] text-white rounded-2xl p-4 flex items-center justify-between cursor-pointer"
         @click="$router.push('/wallet')">
      <div class="flex items-center gap-3">
        <span class="text-xl">💸</span>
        <div>
          <span class="text-sm font-semibold">ABA PAY</span>
          <p class="text-xs opacity-60">Link & earn rewards</p>
        </div>
      </div>
      <span class="text-emerald-400 text-sm font-semibold">GrabPay</span>
    </div>

    <!-- Promos row -->
    <div class="px-4 mb-6">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-lg font-bold text-gray-900">{{ $t('home.promotions') }}</h3>
        <span class="text-emerald-600 text-sm font-semibold cursor-pointer">{{ $t('home.seeAll') }}</span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <PromoCard
          v-for="promo in promos"
          :key="promo.title"
          v-bind="promo"
          @click="$router.push('/wallet')"
        />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import BannerSlider from '../components/BannerSlider.vue'
import ServiceGrid from '../components/ServiceGrid.vue'
import PromoCard from '../components/PromoCard.vue'

const promos = [
  {
    emoji: '🎉',
    title: '50% off GrabFood',
    sub: 'Max $3 · Min order $6',
    expiry: 'Expires 30 Apr',
    bgColor: 'linear-gradient(135deg,#e6f7ef,#c8f0de)',
  },
  {
    emoji: '🛺',
    title: 'Free Ride Weekend',
    sub: 'New users · Max $2',
    expiry: 'Expires 25 Apr',
    bgColor: 'linear-gradient(135deg,#fff3e0,#ffe0b2)',
  },
]
</script>

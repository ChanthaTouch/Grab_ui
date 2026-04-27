<template>
  <div class="px-4 mb-6">
    <!-- For You Section -->
    <div class="bg-white rounded-3xl p-4 shadow-sm mb-4">
      <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">សម្រាប់អ្នក</p>
      <div class="grid grid-cols-4 gap-2">
        <ServiceItem
          v-for="item in forYouServices"
          :key="item.label"
          :icon="item.icon"
          :label="item.label"
          @click="navigate(item.route)"
        />
      </div>
    </div>

    <!-- All Services Section -->
    <div class="bg-white rounded-3xl p-4 shadow-sm">
      <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">សេវាកម្មទំនិញ</p>
      <div class="grid grid-cols-4 gap-2">
        <ServiceItem
          v-for="item in allServices"
          :key="item.label"
          :icon="item.icon"
          :label="item.label"
          @click="navigate(item.route)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import ServiceItem from './ServiceItem.vue'

const router = useRouter()

const forYouServices = [
  { label: 'តុក​តុក',     icon: '🛺', route: '/ride' },
  { label: 'ធូរ',          icon: '🚗', route: '/ride' },
  { label: 'ផែនទី',        icon: '🗺️', route: '/ride' },
  { label: 'GrabCoins',   icon: '🟡', route: '/wallet' },
]

const allServices = [
  { label: 'ការធ្វើដំណើរ', icon: '🚘', route: '/ride' },
  { label: 'អាហារ',        icon: '🍳', route: '/food' },
  { label: 'ការដឹកជញ្ជូន', icon: '📦', route: '/delivery' },
  { label: 'GoNow',        icon: '📍', route: '/ride' },
  { label: 'ម៉ាត',         icon: '🛒', route: '/mart' },
  { label: 'Nham24',       icon: '🔵', route: '/mart' },
  { label: 'កក់ទុកជាមុន', icon: '🚙', route: '/ride' },
  { label: 'បណ្ណម្លោះ',   icon: '🎁', route: '/wallet' },
  { label: 'សណ្ឋាគារ',    icon: '🏢', route: '/mart' },
  { label: 'ជួល',          icon: '👮', route: '/ride' },
  { label: 'រ៉ូម៉ុក',      icon: '🛵', route: '/delivery' },
  { label: 'Challenges',   icon: '🏆', route: '/wallet' },
  { label: 'ការទិញទំនិញ', icon: '🛍️', route: '/mart' },
  { label: 'ផ្ទេរប្រាក់',  icon: '💸', route: '/wallet' },
  { label: 'GrabPay',      icon: '💳', route: '/wallet' },
  { label: 'ឱសថ',          icon: '💊', route: '/mart' },
]

function navigate(route: string) {
  router.push(route)
}
</script>

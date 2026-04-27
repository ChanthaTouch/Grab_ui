<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <div class="bg-[#1e3a2f] px-4 py-4">
      <h1 class="text-white font-bold text-lg">My Orders</h1>
      <p class="text-white/60 text-xs">History & Active Orders</p>
    </div>

    <!-- Filter tabs -->
    <div class="flex gap-2 px-4 pt-4 pb-2 overflow-x-auto scrollbar-none">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all"
        :class="activeTab === tab
          ? 'bg-emerald-600 text-white border-emerald-600'
          : 'bg-white text-gray-600 border-gray-200'"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Order cards -->
    <div class="px-4 pt-2">
      <div
        v-for="order in filteredOrders"
        :key="order.id"
        class="bg-white rounded-2xl border border-gray-100 p-4 mb-3 shadow-sm"
      >
        <div class="flex items-start justify-between mb-3">
          <div>
            <div class="text-sm font-bold text-gray-900">{{ order.icon }} {{ order.service }}</div>
            <div class="text-xs text-gray-400 mt-0.5">{{ order.date }}</div>
            <span
              class="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1"
              :class="order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-600'"
            >
              {{ order.status }}
            </span>
          </div>
          <button
            class="text-sm font-semibold px-3 py-1.5 rounded-xl transition-all active:scale-95"
            :class="order.status === 'Active'
              ? 'bg-amber-500 text-white'
              : 'bg-emerald-600 text-white'"
          >
            {{ order.status === 'Active' ? 'Track' : 'Reorder' }}
          </button>
        </div>
        <div class="border-t border-gray-100 pt-3 flex items-center justify-between">
          <span class="text-xs text-gray-400">{{ order.detail }}</span>
          <span class="text-sm font-bold text-gray-900">{{ order.price }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const tabs = ['ទាំងអស់', 'GrabFood', 'GrabRide', 'Delivery']
const activeTab = ref('ទាំងអស់')

const orders = [
  { id: 1, icon: '🍜', service: 'GrabFood',    date: '20 Apr 2026 · 12:34 PM', status: 'Delivered', detail: 'បាយឆា ខ្មែរ · 2 items', price: '$6.50',  cat: 'GrabFood'  },
  { id: 2, icon: '🛺', service: 'GrabRide',    date: '19 Apr 2026 · 9:15 AM',  status: 'Active',    detail: 'Phnom Penh → BKK Market',price: '$2.20', cat: 'GrabRide'  },
  { id: 3, icon: '📦', service: 'GrabExpress', date: '18 Apr 2026 · 3:00 PM',  status: 'Delivered', detail: 'Package · 1.5 kg',        price: '$2.00',  cat: 'Delivery'  },
  { id: 4, icon: '🍔', service: 'GrabFood',    date: '17 Apr 2026 · 7:30 PM',  status: 'Delivered', detail: 'Burger King · 3 items',   price: '$12.50', cat: 'GrabFood'  },
  { id: 5, icon: '🚗', service: 'GrabRide',    date: '16 Apr 2026 · 8:00 AM',  status: 'Delivered', detail: 'BKK1 → Airport',          price: '$8.00',  cat: 'GrabRide'  },
]

const filteredOrders = computed(() =>
  activeTab.value === 'ទាំងអស់'
    ? orders
    : orders.filter(o => o.cat === activeTab.value)
)
</script>

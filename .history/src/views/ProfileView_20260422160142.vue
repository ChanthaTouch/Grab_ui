<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <!-- Profile header -->
    <div class="bg-[#1e3a2f] px-4 pt-6 pb-8 flex flex-col items-center gap-3">
      <div class="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
        ក
      </div>
      <div class="text-center">
        <h1 class="text-white font-bold text-lg">Grab User</h1>
        <p class="text-white/60 text-sm">+855 12 345 678</p>
      </div>
      <!-- Tier badge -->
      <span class="bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
        🥈 Silver Member
      </span>
    </div>

    <!-- Stats -->
    <div class="mx-4 -mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 flex overflow-hidden">
      <div v-for="stat in stats" :key="stat.label"
           class="flex-1 p-4 text-center border-r border-gray-100 last:border-0">
        <div class="text-xl font-bold text-emerald-600">{{ stat.value }}</div>
        <div class="text-xs text-gray-400 mt-0.5">{{ stat.label }}</div>
      </div>
    </div>

    <!-- Menu items -->
    <div class="px-4 mt-5 space-y-2">
      <div
        v-for="item in menuItems"
        :key="item.label"
        class="bg-white rounded-2xl border border-gray-100 px-4 py-3.5 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors"
        @click="item.action?.()"
      >
        <span class="text-xl w-7 text-center">{{ item.icon }}</span>
        <span class="flex-1 text-sm font-medium" :class="item.danger ? 'text-red-500' : 'text-gray-800'">
          {{ item.label }}
        </span>
        <span class="text-gray-300 text-lg">›</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/Auth'

const router = useRouter()
const auth = useAuthStore()

const stats = [
  { value: '42',    label: 'Orders'    },
  { value: '1,250', label: 'Coins'     },
  { value: '4.9⭐', label: 'Rating'    },
]

const menuItems = [
  { icon: '📋', label: 'My Account'     },
  { icon: '📍', label: 'Saved Places'   },
  { icon: '💳', label: 'Payment',       action: () => router.push('/wallet')  },
  { icon: '🔔', label: 'Notifications'  },
  { icon: '🛡️', label: 'Safety Center' },
  { icon: '🌐', label: 'Language / ភាសា'},
  { icon: '❓', label: 'Help Center'    },
  { icon: '🚪', label: 'Log Out', danger: true, action: () => { auth.logout(); router.push('/login') } },
]
</script>

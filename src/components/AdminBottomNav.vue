<template>
  <!-- Only shown on mobile (hidden on lg+) -->
  <nav class="fixed bottom-0 left-0 right-0 z-50 lg:hidden
              bg-gray-900 border-t border-gray-800
              flex h-16 safe-area-pb">

    <button
      v-for="item in visibleItems"
      :key="item.route"
      @click="$router.push(item.route)"
      class="flex-1 flex flex-col items-center justify-center gap-0.5
             transition-all duration-150 relative"
      :class="isActive(item.route)
        ? 'text-green-400'
        : 'text-gray-500 active:text-gray-300'"
    >
      <!-- Active indicator bar -->
      <span
        v-if="isActive(item.route)"
        class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5
               bg-green-400 rounded-full"
      ></span>

      <!-- Badge -->
      <span
        v-if="item.badge"
        class="absolute top-2 right-1/2 translate-x-3 -translate-y-0.5
               min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-bold
               rounded-full flex items-center justify-center px-1 leading-none"
      >{{ item.badge }}</span>

      <span class="text-xl leading-none">{{ item.icon }}</span>
      <span class="text-[10px] font-semibold mt-0.5">{{ item.label }}</span>
    </button>

    <!-- More menu button -->
    <button
      @click="moreOpen = !moreOpen"
      class="flex-1 flex flex-col items-center justify-center gap-0.5
             transition-all duration-150 text-gray-500 active:text-gray-300"
    >
      <span class="text-xl leading-none">⋯</span>
      <span class="text-[10px] font-semibold mt-0.5">More</span>
    </button>

    <!-- "More" popover -->
    <transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="moreOpen"
        class="absolute bottom-16 right-2 w-48 bg-gray-800 border border-gray-700
               rounded-2xl shadow-2xl overflow-hidden z-50"
      >
        <button
          v-for="item in moreItems"
          :key="item.route"
          @click="navigate(item.route)"
          class="w-full flex items-center gap-3 px-4 py-3
                 text-sm font-medium transition-colors border-b border-gray-700 last:border-0"
          :class="isActive(item.route)
            ? 'text-green-400 bg-green-500/10'
            : 'text-gray-300 hover:bg-gray-700'"
        >
          <span>{{ item.icon }}</span>
          <span>{{ item.label }}</span>
          <span
            v-if="item.badge"
            class="ml-auto bg-red-500 text-white text-[9px] font-bold
                   px-1.5 py-0.5 rounded-full"
          >{{ item.badge }}</span>
        </button>
      </div>
    </transition>
  </nav>

  <!-- Overlay to close more menu -->
  <div
    v-if="moreOpen"
    @click="moreOpen = false"
    class="fixed inset-0 z-40 lg:hidden"
  ></div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route  = useRoute()
const router = useRouter()
const moreOpen = ref(false)

// First 4 show in bottom bar; rest go into "More"
const allItems = [
  { icon: '📊', label: 'Dashboard', route: '/admin'          },
  { icon: '📦', label: 'Orders',    route: '/admin/orders',   badge: '9' },
  { icon: '👥', label: 'Users',     route: '/admin/users'    },
  { icon: '💰', label: 'Payments',  route: '/admin/payments' },
  { icon: '⚙️', label: 'Services',  route: '/admin/services' },
  { icon: '📈', label: 'Reports',   route: '/admin/reports'  },
  { icon: '🛠️', label: 'Settings',  route: '/admin/settings' },
]

const visibleItems = allItems.slice(0, 4)
const moreItems    = allItems.slice(4)

function isActive(path: string) {
  if (path === '/admin') return route.path === '/admin'
  return route.path.startsWith(path)
}

function navigate(path: string) {
  moreOpen.value = false
  router.push(path)
}
</script>
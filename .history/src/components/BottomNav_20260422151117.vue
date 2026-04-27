<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex h-16 md:hidden">
    <button
      v-for="item in navItems"
      :key="item.route"
      class="flex-1 flex flex-col items-center justify-center gap-1 transition-colors"
      :class="isActive(item.route) ? 'text-emerald-600' : 'text-gray-400'"
      @click="$router.push(item.route)"
    >
      <span class="text-xl leading-none">{{ item.icon }}</span>
      <span class="text-[11px] font-medium">{{ item.label }}</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { icon: '🏠', label: 'វិទ្យុស្ថាន', route: '/'          },
  { icon: '📋', label: 'បញ្ជីទិញ',   route: '/orders'    },
  { icon: '📊', label: 'ផ្ទាំងគ្រប់',  route: '/dashboard' },
  { icon: '💰', label: 'កាបូប',       route: '/wallet'    },
  { icon: '💬', label: 'សារ',         route: '/inbox'     },
  { icon: '👤', label: 'ប្រជ្រុំ',    route: '/profile'   },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>
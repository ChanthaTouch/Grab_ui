<template>
  <div class="min-h-screen bg-gray-950 font-sans flex">

    <!-- ── SIDEBAR (desktop) ── -->
    <aside
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
      class="fixed top-0 left-0 h-full w-60 bg-gray-900 z-40 flex flex-col
             transition-transform duration-300 ease-out border-r border-gray-800
             lg:translate-x-0 lg:static lg:flex lg:shrink-0"
    >
      <!-- Logo -->
      <div class="flex items-center gap-3 px-5 py-5 border-b border-gray-800 shrink-0">
        <div class="w-8 h-8 bg-green-500 rounded-xl flex items-center justify-center
                    text-white font-black text-base shadow-lg shadow-green-500/30">G</div>
        <div>
          <p class="text-white font-bold text-sm leading-tight">Grab Admin</p>
          <p class="text-green-400 text-[10px] font-semibold tracking-widest uppercase">Control Panel</p>
        </div>
      </div>

      <!-- Nav links -->
      <nav class="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
        <template v-for="group in navGroups" :key="group.label">
          <p class="text-gray-600 text-[10px] font-semibold tracking-widest uppercase
                     px-3 pt-3 pb-1.5">{{ group.label }}</p>
          <router-link
            v-for="item in group.items"
            :key="item.route"
            :to="item.route"
            @click="sidebarOpen = false"
            class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                   transition-all duration-150 border"
            :class="isActive(item.route)
              ? 'bg-green-500/10 text-green-400 border-green-500/20'
              : 'text-gray-400 hover:bg-gray-800 hover:text-white border-transparent'"
          >
            <span class="text-base w-5 text-center shrink-0">{{ item.icon }}</span>
            <span class="flex-1">{{ item.label }}</span>
            <span v-if="item.badge"
              class="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
              {{ item.badge }}
            </span>
          </router-link>
        </template>
      </nav>

      <!-- Bottom profile -->
      <div class="px-4 py-4 border-t border-gray-800 shrink-0">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30
                      flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">
            AD
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white text-xs font-semibold truncate">Admin User</p>
            <p class="text-gray-500 text-[11px] truncate">admin@grab.com</p>
          </div>
          <button
            @click="logout"
            class="text-gray-500 hover:text-red-400 transition-colors"
            title="Logout"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4
                       M16 17l5-5-5-5M21 12H9"/>
            </svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      @click="sidebarOpen = false"
      class="fixed inset-0 bg-black/60 z-30 lg:hidden"
    ></div>

    <!-- ── MAIN AREA ── -->
    <div class="flex-1 flex flex-col min-w-0 min-h-screen">

      <!-- Top bar -->
      <header class="sticky top-0 z-20 bg-gray-950/90 backdrop-blur
                     border-b border-gray-800 px-4 lg:px-6 py-3 flex items-center gap-3 shrink-0">
        <!-- Hamburger (mobile) -->
        <button
          @click="sidebarOpen = !sidebarOpen"
          class="lg:hidden text-gray-400 hover:text-white transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        <!-- Page title -->
        <div class="flex-1 min-w-0">
          <h1 class="text-white font-bold text-base leading-tight truncate">
            {{ currentPage.label }}
          </h1>
          <p class="text-gray-500 text-xs hidden sm:block">{{ currentPage.desc }}</p>
        </div>

        <!-- Search (md+) -->
        <div class="hidden md:flex items-center gap-2 bg-gray-800 border border-gray-700
                    rounded-xl px-3 py-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
               stroke="#6b7280" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search..."
            class="bg-transparent text-sm text-gray-300 placeholder-gray-500 outline-none w-36"
          />
        </div>

        <!-- Notification bell -->
        <button class="relative w-9 h-9 bg-gray-800 border border-gray-700 rounded-xl
                       flex items-center justify-center text-gray-400
                       hover:text-white transition-colors">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9
                     M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
          <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full
                       text-white text-[9px] font-bold flex items-center justify-center">3</span>
        </button>

        <!-- Avatar -->
        <div class="w-8 h-8 bg-blue-500/20 border border-blue-500/30 rounded-xl
                    flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">
          AD
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-4 lg:p-6 pb-20 lg:pb-6 overflow-y-auto">
        <router-view />
      </main>
    </div>

    <!-- ── BOTTOM NAV (mobile only) ── -->
    <AdminBottomNav />

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminBottomNav from '../components/AdminBottomNav.vue'

const route  = useRoute()
const router = useRouter()
const sidebarOpen = ref(false)

const navGroups = [
  {
    label: 'Overview',
    items: [
      { icon: '📊', label: 'Dashboard',   route: '/admin',          desc: 'KPIs & live metrics' },
      { icon: '📦', label: 'Orders',      route: '/admin/orders',   desc: 'All orders & bookings', badge: '9' },
    ],
  },
  {
    label: 'Management',
    items: [
      { icon: '👥', label: 'Users',       route: '/admin/users',    desc: 'Manage platform users' },
      { icon: '⚙️', label: 'Services',    route: '/admin/services', desc: 'Ride, Food, Mart, etc.' },
      { icon: '💰', label: 'Payments',    route: '/admin/payments', desc: 'Revenue & payouts' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { icon: '📈', label: 'Reports',     route: '/admin/reports',  desc: 'Analytics & exports' },
      { icon: '🛠️', label: 'Settings',   route: '/admin/settings', desc: 'Platform config' },
    ],
  },
]

const allItems = navGroups.flatMap(g => g.items)

const currentPage = computed(() => {
  return allItems.find(i => isActive(i.route)) ?? { label: 'Admin', desc: 'Grab Control Panel' }
})

function isActive(path: string) {
  if (path === '/admin') return route.path === '/admin'
  return route.path.startsWith(path)
}

function logout() {
  localStorage.removeItem('grab_user')
  router.push('/login')
}
</script>
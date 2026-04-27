<template>
  <div class="space-y-6">

    <!-- Welcome banner -->
    <div class="bg-gradient-to-r from-green-500/20 to-green-600/5 border border-green-500/20
                rounded-2xl px-5 py-4 flex items-center justify-between">
      <div>
        <p class="text-white font-bold text-base">Good morning, Admin 👋</p>
        <p class="text-gray-400 text-sm mt-0.5">Here's what's happening on the platform today.</p>
      </div>
      <div class="text-right hidden sm:block">
        <p class="text-gray-400 text-xs">{{ today }}</p>
        <p class="text-green-400 text-xs font-semibold mt-0.5">● Platform Live</p>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="kpi in kpiCards" :key="kpi.id"
        class="bg-gray-900 border border-gray-800 rounded-2xl p-4
               hover:border-gray-700 transition-colors cursor-default"
      >
        <div class="flex items-start justify-between mb-3">
          <div :class="kpi.iconBg" class="w-10 h-10 rounded-xl flex items-center justify-center text-xl">
            {{ kpi.icon }}
          </div>
          <span
            :class="kpi.trend >= 0 ? 'text-green-400 bg-green-500/10' : 'text-red-400 bg-red-500/10'"
            class="text-xs font-semibold px-2 py-0.5 rounded-full"
          >{{ kpi.trend >= 0 ? '+' : '' }}{{ kpi.trend }}%</span>
        </div>
        <p class="text-gray-400 text-xs mb-1">{{ kpi.label }}</p>
        <p class="text-white font-black text-xl">{{ kpi.value }}</p>
        <p class="text-gray-600 text-xs mt-1">vs last week</p>
      </div>
    </div>

    <!-- Charts row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

      <!-- Revenue bar chart -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <div class="flex items-center justify-between mb-5">
          <div>
            <p class="text-white font-bold text-sm">Revenue (Last 7 Days)</p>
            <p class="text-gray-500 text-xs mt-0.5">Total: <span class="text-green-400 font-semibold">$284,920</span></p>
          </div>
          <span class="text-green-400 text-xs font-semibold bg-green-500/10 px-2.5 py-1 rounded-full">+18.4%</span>
        </div>
        <div class="flex items-end gap-2 h-36 mb-2">
          <div
            v-for="bar in revenueChart" :key="bar.day"
            class="flex-1 flex flex-col items-center gap-1 group"
          >
            <div
              class="w-full rounded-t-lg transition-all duration-300 relative cursor-pointer"
              :class="bar.active ? 'bg-green-500' : 'bg-green-500/20 hover:bg-green-500/40'"
              :style="{ height: bar.h + 'px' }"
            >
              <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 border border-gray-700
                          text-white text-[10px] px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100
                          transition-opacity whitespace-nowrap z-10 pointer-events-none">
                {{ bar.val }}
              </div>
            </div>
            <span class="text-gray-600 text-[10px]">{{ bar.day }}</span>
          </div>
        </div>
      </div>

      <!-- Orders by service donut-style list -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <p class="text-white font-bold text-sm mb-1">Orders by Service</p>
        <p class="text-gray-500 text-xs mb-5">Today · {{ totalOrders.toLocaleString() }} total</p>
        <div class="space-y-4">
          <div v-for="s in serviceBreakdown" :key="s.name">
            <div class="flex items-center justify-between text-xs mb-1.5">
              <span class="text-gray-300 font-medium">{{ s.icon }} {{ s.name }}</span>
              <span class="text-gray-400">{{ s.value.toLocaleString() }} <span class="text-gray-600">({{ s.pct }}%)</span></span>
            </div>
            <div class="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                :class="s.color"
                class="h-full rounded-full transition-all duration-700"
                :style="{ width: s.pct + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom row: Activity + Top drivers -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

      <!-- Recent Activity -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <p class="text-white font-bold text-sm">Recent Activity</p>
          <button class="text-green-400 text-xs font-medium hover:text-green-300 transition-colors">View all</button>
        </div>
        <div class="space-y-1">
          <div
            v-for="a in recentActivity" :key="a.id"
            class="flex items-start gap-3 py-3 border-b border-gray-800 last:border-0"
          >
            <div :class="a.iconBg" class="w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0">
              {{ a.icon }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-white text-sm font-medium leading-tight">{{ a.title }}</p>
              <p class="text-gray-500 text-xs mt-0.5 truncate">{{ a.desc }}</p>
            </div>
            <span class="text-gray-600 text-xs shrink-0">{{ a.time }}</span>
          </div>
        </div>
      </div>

      <!-- Top Performers -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <p class="text-white font-bold text-sm">Top Drivers This Week</p>
          <button class="text-green-400 text-xs font-medium hover:text-green-300 transition-colors">View all</button>
        </div>
        <div class="space-y-3">
          <div
            v-for="(d, i) in topDrivers" :key="d.id"
            class="flex items-center gap-3 py-2"
          >
            <span
              :class="i === 0 ? 'text-amber-400' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-amber-600' : 'text-gray-600'"
              class="text-sm font-black w-4 text-center shrink-0"
            >#{{ i + 1 }}</span>
            <div class="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/20
                        flex items-center justify-center text-blue-400 text-xs font-bold shrink-0">
              {{ d.initials }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-white text-sm font-medium truncate">{{ d.name }}</p>
              <p class="text-gray-500 text-xs">{{ d.trips }} trips · ★ {{ d.rating }}</p>
            </div>
            <span class="text-green-400 text-sm font-bold shrink-0">{{ d.earnings }}</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const today = new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })

const kpiCards = [
  { id:1, icon:'💵', label:'Total Revenue',  value:'$284,920', trend:+18.4, iconBg:'bg-green-500/10'  },
  { id:2, icon:'📦', label:'Total Orders',   value:'14,382',   trend:+11.2, iconBg:'bg-blue-500/10'   },
  { id:3, icon:'🛵', label:'Active Drivers', value:'1,024',    trend:-2.1,  iconBg:'bg-amber-500/10'  },
  { id:4, icon:'🏪', label:'Merchants',      value:'389',      trend:+5.8,  iconBg:'bg-purple-500/10' },
]

const revenueChart = [
  { day:'Mon', h:60,  val:'$34k',  active:false },
  { day:'Tue', h:80,  val:'$45k',  active:false },
  { day:'Wed', h:55,  val:'$31k',  active:false },
  { day:'Thu', h:100, val:'$58k',  active:false },
  { day:'Fri', h:90,  val:'$52k',  active:false },
  { day:'Sat', h:120, val:'$71k',  active:true  },
  { day:'Sun', h:95,  val:'$55k',  active:false },
]

const serviceBreakdown = [
  { name:'GrabFood',  icon:'🍔', value:6841, pct:48, color:'bg-green-500'  },
  { name:'GrabCar',   icon:'🚗', value:4314, pct:30, color:'bg-blue-500'   },
  { name:'GrabBike',  icon:'🛵', value:2156, pct:15, color:'bg-amber-500'  },
  { name:'GrabMart',  icon:'🛍️', value:1071, pct:7,  color:'bg-purple-500' },
]

const totalOrders = computed(() => serviceBreakdown.reduce((s, x) => s + x.value, 0))

const recentActivity = [
  { id:1, icon:'👤', iconBg:'bg-green-500/10',  title:'New user registered',    desc:'sopheap.kim@email.com joined',        time:'2m'  },
  { id:2, icon:'📦', iconBg:'bg-blue-500/10',   title:'Order #GF-8821 placed',  desc:'Brown Coffee · $12.50',               time:'5m'  },
  { id:3, icon:'🏪', iconBg:'bg-amber-500/10',  title:'Merchant approved',      desc:'TUBE COFFEE verified & onboarded',    time:'18m' },
  { id:4, icon:'🛵', iconBg:'bg-red-500/10',    title:'Driver suspended',       desc:'Driver #2041 — policy violation',     time:'1h'  },
  { id:5, icon:'💰', iconBg:'bg-purple-500/10', title:'Payout processed',       desc:'$12,400 to 84 drivers',               time:'3h'  },
]

const topDrivers = [
  { id:1, name:'Dara Sok',   initials:'DS', trips:142, rating:4.9, earnings:'$1,240' },
  { id:2, name:'Ratha Pich', initials:'RP', trips:128, rating:4.7, earnings:'$1,100' },
  { id:3, name:'Vibol Chan', initials:'VC', trips:119, rating:4.8, earnings:'$980'   },
  { id:4, name:'Sophea Lim', initials:'SL', trips:105, rating:4.6, earnings:'$860'   },
  { id:5, name:'Dina Mao',   initials:'DM', trips:98,  rating:4.5, earnings:'$790'   },
]
</script>
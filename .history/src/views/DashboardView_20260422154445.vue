<template>
  <div class="dashboard-view min-h-screen pb-24" :class="themeBg">

    <!-- ════════════════════════════════════════════
         👤 CUSTOMER DASHBOARD
    ════════════════════════════════════════════ -->
    <template v-if="currentRole === 'customer'">
      <div class="px-4 pt-6 pb-4 customer-header">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-emerald-300 font-bold tracking-widest uppercase">Welcome back</p>
            <h1 class="text-2xl font-black text-white mt-0.5">{{ userName }} 👋</h1>
          </div>
          <button class="logout-btn" @click="handleLogout">⏻ Logout</button>
        </div>
      </div>

      <!-- Wallet -->
      <div class="px-4 mb-5">
        <div class="wallet-card rounded-2xl p-5 relative overflow-hidden shadow-lg">
          <div class="wallet-blob"></div>
          <p class="text-xs text-emerald-200 font-bold tracking-widest uppercase mb-1">GrabPay Balance</p>
          <h2 class="text-3xl font-black text-white mb-4">$24.50</h2>
          <div class="flex gap-2">
            <button class="glass-btn flex-1 py-2 rounded-xl text-xs font-bold text-white">➕ Top Up</button>
            <button class="glass-btn flex-1 py-2 rounded-xl text-xs font-bold text-white">💸 Send</button>
            <button class="glass-btn flex-1 py-2 rounded-xl text-xs font-bold text-white" @click="$router.push('/wallet')">📋 History</button>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="px-4 mb-5 grid grid-cols-3 gap-3">
        <div class="white-card rounded-2xl p-4 text-center">
          <p class="text-2xl font-black text-gray-800">12</p>
          <p class="text-xs text-gray-400 mt-1">Orders</p>
        </div>
        <div class="white-card rounded-2xl p-4 text-center">
          <p class="text-xl font-black text-amber-500">⭐ 4.9</p>
          <p class="text-xs text-gray-400 mt-1">Rating</p>
        </div>
        <div class="white-card rounded-2xl p-4 text-center">
          <p class="text-2xl font-black text-emerald-600">320</p>
          <p class="text-xs text-gray-400 mt-1">Points</p>
        </div>
      </div>

      <!-- Recent Orders -->
      <div class="px-4 mb-5">
        <div class="flex justify-between items-center mb-3">
          <p class="section-title">Recent Orders</p>
          <button class="text-xs text-emerald-600 font-bold" @click="$router.push('/orders')">See All →</button>
        </div>
        <div class="flex flex-col gap-3">
          <div v-for="o in customerOrders" :key="o.id" class="white-card rounded-2xl p-4 flex items-center gap-3 cursor-pointer" @click="$router.push('/orders')">
            <div class="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">{{ o.emoji }}</div>
            <div class="flex-1">
              <p class="text-sm font-bold text-gray-800">{{ o.name }}</p>
              <p class="text-xs text-gray-400">{{ o.items }} · {{ o.date }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold text-gray-800">${{ o.total }}</p>
              <span class="text-xs px-2 py-0.5 rounded-full font-semibold"
                :class="o.status === 'Delivered' ? 'text-emerald-600 bg-emerald-100' : 'text-red-500 bg-red-100'">{{ o.status }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- GrabRewards -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">GrabRewards</p>
        <div class="rewards-card rounded-2xl p-5 shadow">
          <div class="flex justify-between items-center mb-3">
            <div>
              <p class="text-xs text-amber-300 font-bold uppercase tracking-widest">Gold Member</p>
              <p class="text-xl font-black text-white">320 / 500 pts</p>
            </div>
            <span class="text-4xl">🏅</span>
          </div>
          <div class="h-2 rounded-full bg-white/20 overflow-hidden">
            <div class="h-full rounded-full bg-amber-400" style="width:64%"></div>
          </div>
          <p class="text-xs text-amber-200 mt-2">180 pts to reach Platinum</p>
        </div>
      </div>

      <!-- Payment Summary -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">Payment & Wallet Summary</p>
        <div class="white-card rounded-2xl p-4 flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <p class="text-sm text-gray-500">Total Spent This Month</p>
            <p class="text-sm font-black text-gray-800">$89.40</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-sm text-gray-500">GrabPay Balance</p>
            <p class="text-sm font-black text-emerald-600">$24.50</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-sm text-gray-500">Saved Cards</p>
            <p class="text-sm font-black text-gray-800">2 cards</p>
          </div>
        </div>
      </div>
    </template>

    <!-- ════════════════════════════════════════════
         🛵 DRIVER DASHBOARD
    ════════════════════════════════════════════ -->
    <template v-if="currentRole === 'driver'">
      <div class="driver-header px-4 pt-6 pb-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-blue-300 font-bold tracking-widest uppercase">GrabDriver</p>
            <h1 class="text-2xl font-black text-white mt-0.5">{{ userName }} 🛵</h1>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 cursor-pointer" @click="driverOnline = !driverOnline">
              <div class="w-2.5 h-2.5 rounded-full" :class="driverOnline ? 'bg-emerald-400' : 'bg-gray-400'"></div>
              <span class="text-xs font-bold text-white">{{ driverOnline ? 'Online' : 'Offline' }}</span>
            </div>
            <button class="logout-btn" @click="handleLogout">⏻</button>
          </div>
        </div>
      </div>

      <!-- Incoming Order Alert -->
      <div class="px-4 mb-5 mt-4" v-if="driverOnline">
        <div class="incoming-card rounded-2xl p-4 shadow-lg">
          <div class="flex items-center justify-between mb-3">
            <p class="text-xs font-black text-red-500 uppercase tracking-widest animate-pulse">🔔 New Order!</p>
            <span class="text-xs text-gray-400">0.8 km away</span>
          </div>
          <div class="flex items-center gap-3 mb-4">
            <span class="text-3xl">🍔</span>
            <div>
              <p class="text-sm font-bold text-gray-800">Burger King, Phnom Penh</p>
              <p class="text-xs text-gray-500">Deliver to: Boeung Keng Kang</p>
            </div>
          </div>
          <div class="flex gap-2">
            <button class="flex-1 py-2.5 rounded-xl text-sm font-black text-white bg-emerald-500">✅ Accept</button>
            <button class="flex-1 py-2.5 rounded-xl text-sm font-black text-gray-600 bg-gray-100">✕ Decline</button>
          </div>
        </div>
      </div>

      <!-- Earnings Summary -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">Earnings Summary</p>
        <div class="driver-earn-card rounded-2xl p-5 shadow">
          <div class="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p class="text-xs text-blue-200 uppercase font-bold tracking-widest">Today</p>
              <p class="text-3xl font-black text-white">$18.40</p>
            </div>
            <div>
              <p class="text-xs text-blue-200 uppercase font-bold tracking-widest">This Week</p>
              <p class="text-3xl font-black text-white">$94.20</p>
            </div>
          </div>
          <div class="flex items-end gap-1 h-14">
            <div v-for="(h, i) in earningsBar" :key="i"
              class="flex-1 rounded-t-md"
              :class="i === 6 ? 'bg-blue-300' : 'bg-white/20'"
              :style="{ height: h + '%' }">
            </div>
          </div>
          <div class="flex justify-between mt-1">
            <span v-for="d in ['M','T','W','T','F','S','S']" :key="d" class="text-xs text-blue-200 flex-1 text-center">{{ d }}</span>
          </div>
        </div>
      </div>

      <!-- Performance Metrics -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">Performance Metrics</p>
        <div class="grid grid-cols-2 gap-3">
          <div class="white-card rounded-2xl p-4">
            <p class="text-xs text-gray-400 mb-1">Completion Rate</p>
            <p class="text-2xl font-black text-emerald-600">98%</p>
            <div class="h-1.5 rounded-full bg-gray-100 mt-2 overflow-hidden">
              <div class="h-full rounded-full bg-emerald-500" style="width:98%"></div>
            </div>
          </div>
          <div class="white-card rounded-2xl p-4">
            <p class="text-xs text-gray-400 mb-1">Acceptance Rate</p>
            <p class="text-2xl font-black text-blue-600">85%</p>
            <div class="h-1.5 rounded-full bg-gray-100 mt-2 overflow-hidden">
              <div class="h-full rounded-full bg-blue-500" style="width:85%"></div>
            </div>
          </div>
          <div class="white-card rounded-2xl p-4">
            <p class="text-xs text-gray-400 mb-1">Customer Rating</p>
            <p class="text-2xl font-black text-amber-500">⭐ 4.9</p>
          </div>
          <div class="white-card rounded-2xl p-4">
            <p class="text-xs text-gray-400 mb-1">Trips Today</p>
            <p class="text-2xl font-black text-gray-800">7</p>
          </div>
        </div>
      </div>

      <!-- Incentives & Bonuses -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">Incentives & Bonuses</p>
        <div class="flex flex-col gap-3">
          <div v-for="inc in incentives" :key="inc.id" class="white-card rounded-2xl p-4 flex items-center gap-3">
            <span class="text-2xl">{{ inc.icon }}</span>
            <div class="flex-1">
              <p class="text-sm font-bold text-gray-800">{{ inc.title }}</p>
              <p class="text-xs text-gray-400">{{ inc.desc }}</p>
              <div class="h-1.5 rounded-full bg-gray-100 mt-2 overflow-hidden">
                <div class="h-full rounded-full bg-emerald-400" :style="{ width: inc.progress + '%' }"></div>
              </div>
            </div>
            <p class="text-sm font-black text-emerald-600">{{ inc.reward }}</p>
          </div>
        </div>
      </div>
    </template>

    <!-- ════════════════════════════════════════════
         🍽️ MERCHANT DASHBOARD
    ════════════════════════════════════════════ -->
    <template v-if="currentRole === 'merchant'">
      <div class="merchant-header px-4 pt-6 pb-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-orange-300 font-bold tracking-widest uppercase">GrabMerchant</p>
            <h1 class="text-2xl font-black text-white mt-0.5">{{ userName }} 🍽️</h1>
            <span class="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-bold mt-2 inline-block">🟢 Store Open</span>
          </div>
          <button class="logout-btn" @click="handleLogout">⏻ Logout</button>
        </div>
      </div>

      <!-- Order Management Tabs -->
      <div class="px-4 mb-4 mt-4">
        <div class="flex gap-2 bg-white rounded-2xl p-1 shadow-sm">
          <button v-for="tab in orderTabs" :key="tab.key"
            class="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
            :class="activeOrderTab === tab.key ? 'bg-orange-500 text-white shadow' : 'text-gray-400'"
            @click="activeOrderTab = tab.key">
            {{ tab.label }}
            <span v-if="tab.count" class="ml-1 bg-red-500 text-white rounded-full px-1.5 py-0.5 text-[10px]">{{ tab.count }}</span>
          </button>
        </div>
      </div>

      <!-- Orders List -->
      <div class="px-4 mb-5">
        <div class="flex flex-col gap-3">
          <div v-for="o in filteredMerchantOrders" :key="o.id" class="white-card rounded-2xl p-4">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-black text-gray-800">#{{ o.id }} · {{ o.customer }}</p>
              <span class="text-xs px-2 py-1 rounded-full font-bold"
                :class="o.status === 'Incoming' ? 'bg-red-100 text-red-600' : o.status === 'Ongoing' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'">
                {{ o.status }}
              </span>
            </div>
            <p class="text-xs text-gray-500 mb-3">{{ o.items }}</p>
            <div class="flex items-center justify-between">
              <p class="text-sm font-black text-orange-500">${{ o.total }}</p>
              <div class="flex gap-2" v-if="o.status === 'Incoming'">
                <button class="px-3 py-1 rounded-lg text-xs font-bold text-white bg-emerald-500">Accept</button>
                <button class="px-3 py-1 rounded-lg text-xs font-bold text-gray-500 bg-gray-100">Reject</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sales Analytics -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">Sales Reports & Analytics</p>
        <div class="merchant-sales-card rounded-2xl p-5 shadow mb-3">
          <div class="grid grid-cols-2 gap-4 mb-2">
            <div>
              <p class="text-xs text-orange-200 uppercase font-bold">Today's Revenue</p>
              <p class="text-2xl font-black text-white">$312.80</p>
            </div>
            <div>
              <p class="text-xs text-orange-200 uppercase font-bold">This Month</p>
              <p class="text-2xl font-black text-white">$8,450</p>
            </div>
          </div>
          <p class="text-xs text-orange-200">📈 +14% vs last month</p>
        </div>
      </div>

      <!-- Menu / Reviews / Payout -->
      <div class="px-4 mb-5 grid grid-cols-3 gap-3">
        <div class="white-card rounded-2xl p-4 text-center cursor-pointer">
          <p class="text-2xl mb-1">🍱</p>
          <p class="text-xs font-bold text-gray-600">Menu Mgmt</p>
          <p class="text-xs text-gray-400">24 items</p>
        </div>
        <div class="white-card rounded-2xl p-4 text-center cursor-pointer">
          <p class="text-2xl mb-1">⭐</p>
          <p class="text-xs font-bold text-gray-600">Reviews</p>
          <p class="text-xs text-emerald-500 font-bold">4.8 / 5</p>
        </div>
        <div class="white-card rounded-2xl p-4 text-center cursor-pointer">
          <p class="text-2xl mb-1">💳</p>
          <p class="text-xs font-bold text-gray-600">Payout</p>
          <p class="text-xs text-gray-400">$420 due</p>
        </div>
      </div>

      <!-- Promotions & Ads -->
      <div class="px-4 mb-5">
        <div class="flex justify-between items-center mb-3">
          <p class="section-title">Promotions & Ads</p>
          <button class="text-xs text-orange-500 font-bold">+ New</button>
        </div>
        <div class="flex flex-col gap-3">
          <div v-for="promo in merchantPromos" :key="promo.id" class="white-card rounded-2xl p-4 flex items-center gap-3">
            <span class="text-2xl">{{ promo.icon }}</span>
            <div class="flex-1">
              <p class="text-sm font-bold text-gray-800">{{ promo.title }}</p>
              <p class="text-xs text-gray-400">{{ promo.desc }}</p>
            </div>
            <span class="text-xs px-2 py-1 rounded-full font-bold"
              :class="promo.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-500'">
              {{ promo.status }}
            </span>
          </div>
        </div>
      </div>
    </template>

    <!-- ════════════════════════════════════════════
         📦 BUSINESS SENDER DASHBOARD
    ════════════════════════════════════════════ -->
    <template v-if="currentRole === 'business'">
      <div class="business-header px-4 pt-6 pb-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-purple-300 font-bold tracking-widest uppercase">GrabExpress Business</p>
            <h1 class="text-2xl font-black text-white mt-0.5">{{ userName }} 📦</h1>
          </div>
          <button class="logout-btn" @click="handleLogout">⏻ Logout</button>
        </div>
      </div>

      <!-- Overview Stats -->
      <div class="px-4 mb-5 mt-4">
        <p class="section-title mb-3">Overview</p>
        <div class="business-stats-card rounded-2xl p-5 shadow">
          <div class="grid grid-cols-3 gap-2 text-center">
            <div>
              <p class="text-2xl font-black text-white">48</p>
              <p class="text-xs text-purple-200">Deliveries</p>
            </div>
            <div>
              <p class="text-2xl font-black text-white">$620</p>
              <p class="text-xs text-purple-200">Spent</p>
            </div>
            <div>
              <p class="text-2xl font-black text-white">99%</p>
              <p class="text-xs text-purple-200">On-time</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Active Deliveries -->
      <div class="px-4 mb-5">
        <p class="section-title mb-3">Active Deliveries</p>
        <div class="flex flex-col gap-3">
          <div v-for="d in activeDeliveries" :key="d.id" class="white-card rounded-2xl p-4">
            <div class="flex items-center justify-between mb-2">
              <p class="text-sm font-bold text-gray-800">📦 {{ d.id }}</p>
              <span class="text-xs px-2 py-1 rounded-full font-bold"
                :class="d.status === 'In Transit' ? 'bg-blue-100 text-blue-600' : d.status === 'Picked Up' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'">
                {{ d.status }}
              </span>
            </div>
            <p class="text-xs text-gray-500 mb-1">To: {{ d.to }}</p>
            <div class="flex items-center justify-between">
              <p class="text-xs text-gray-400">Driver: {{ d.driver }}</p>
              <p class="text-xs text-purple-600 font-bold">ETA: {{ d.eta }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Delivery History -->
      <div class="px-4 mb-5">
        <div class="flex justify-between items-center mb-3">
          <p class="section-title">Delivery History</p>
          <button class="text-xs text-purple-600 font-bold">Export CSV ↓</button>
        </div>
        <div class="flex flex-col gap-3">
          <div v-for="h in deliveryHistory" :key="h.id" class="white-card rounded-2xl p-4 flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-xl">📦</div>
            <div class="flex-1">
              <p class="text-sm font-bold text-gray-800">{{ h.id }}</p>
              <p class="text-xs text-gray-400">{{ h.to }} · {{ h.date }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold text-gray-800">${{ h.cost }}</p>
              <span class="text-xs text-emerald-600 font-bold">✓ Done</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Invoicing & Team -->
      <div class="px-4 mb-5 grid grid-cols-2 gap-3">
        <div class="white-card rounded-2xl p-4 text-center cursor-pointer">
          <p class="text-2xl mb-1">🧾</p>
          <p class="text-xs font-bold text-gray-600">Invoicing & Billing</p>
          <p class="text-xs text-amber-500 font-bold">3 pending</p>
        </div>
        <div class="white-card rounded-2xl p-4 text-center cursor-pointer">
          <p class="text-2xl mb-1">👥</p>
          <p class="text-xs font-bold text-gray-600">Team Accounts</p>
          <p class="text-xs text-gray-400">5 members</p>
        </div>
      </div>
    </template>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ── Read user from localStorage (set by LoginView) ─────────────────────────
const grabUser    = JSON.parse(localStorage.getItem('grab_user') ?? 'null')
const currentRole = ref<'customer' | 'driver' | 'merchant' | 'business'>(grabUser?.role ?? 'customer')
const userName    = ref<string>(grabUser?.name ?? 'Guest')

// ── Logout ─────────────────────────────────────────────────────────────────
function handleLogout() {
  localStorage.removeItem('grab_user')
  router.push('/login')
}

// Dynamic background per role
const themeBg = computed(() => ({
  'bg-gray-50':   currentRole.value === 'customer',
  'bg-slate-50':  currentRole.value === 'driver',
  'bg-amber-50':  currentRole.value === 'merchant',
  'bg-indigo-50': currentRole.value === 'business',
}))

// ── CUSTOMER ───────────────────────────────────────────────────────────────
const customerOrders = [
  { id:1, emoji:'🍕', name:'Pizza Hut',     items:'1x Pepperoni',            date:'Today',    total:'12.50', status:'Delivered' },
  { id:2, emoji:'🧋', name:'Koi Thé',       items:'2x Brown Sugar Milk Tea',  date:'Yesterday',total:'8.00',  status:'Delivered' },
  { id:3, emoji:'🍣', name:'Sushi Express', items:'1x Sashimi Set',           date:'Apr 20',   total:'18.90', status:'Cancelled' },
]

// ── DRIVER ─────────────────────────────────────────────────────────────────
const driverOnline = ref(true)
const earningsBar  = [40, 60, 55, 80, 70, 50, 90]
const incentives   = [
  { id:1, icon:'🔥', title:'Peak Hour Bonus', desc:'Complete 3 more trips', progress:60, reward:'+$5'  },
  { id:2, icon:'🏆', title:'Weekly Champion', desc:'Top 10% drivers',       progress:80, reward:'+$20' },
  { id:3, icon:'⚡', title:'Flash Incentive', desc:'5 trips before 9PM',    progress:40, reward:'+$8'  },
]

// ── MERCHANT ───────────────────────────────────────────────────────────────
const activeOrderTab = ref('incoming')
const orderTabs = [
  { key:'incoming',  label:'Incoming', count: 3    },
  { key:'ongoing',   label:'Ongoing',  count: 2    },
  { key:'completed', label:'Done',     count: null },
]
const merchantOrders = [
  { id:'3821', customer:'Sophea M.',   items:'2x Whopper Meal',      total:'14.00', status:'Incoming'  },
  { id:'3820', customer:'Dara K.',     items:'1x Chicken Sandwich',  total:'7.50',  status:'Incoming'  },
  { id:'3819', customer:'Maly S.',     items:'3x Pizza Slice',       total:'12.00', status:'Incoming'  },
  { id:'3818', customer:'Pisach T.',   items:'1x Burger Set',        total:'9.80',  status:'Ongoing'   },
  { id:'3817', customer:'Kosal R.',    items:'2x Fried Rice',        total:'11.00', status:'Ongoing'   },
  { id:'3816', customer:'Sreynich V.', items:'1x Noodle Soup',       total:'6.50',  status:'Completed' },
]
const filteredMerchantOrders = computed(() =>
  merchantOrders.filter(o =>
    activeOrderTab.value === 'completed'
      ? o.status === 'Completed'
      : o.status.toLowerCase() === activeOrderTab.value
  )
)
const merchantPromos = [
  { id:1, icon:'🎯', title:'20% Off Lunch',    desc:'11AM – 2PM daily',     status:'Active' },
  { id:2, icon:'📢', title:'Sponsored Ad',      desc:'Top search placement', status:'Active' },
  { id:3, icon:'🎁', title:'Free Drink Bundle', desc:'Min. order $15',       status:'Paused' },
]

// ── BUSINESS ───────────────────────────────────────────────────────────────
const activeDeliveries = [
  { id:'EXP-0041', to:'BKK1, Phnom Penh', driver:'Vuthy S.', status:'In Transit', eta:'10 mins' },
  { id:'EXP-0040', to:'Toul Tom Poung',   driver:'Rith P.',  status:'Picked Up',  eta:'25 mins' },
  { id:'EXP-0039', to:'Sen Sok District', driver:'Chan M.',  status:'Delivered',  eta:'Done ✓'  },
]
const deliveryHistory = [
  { id:'EXP-0038', to:'Chamkar Mon', date:'Apr 21', cost:'4.50' },
  { id:'EXP-0037', to:'Russey Keo',  date:'Apr 21', cost:'5.20' },
  { id:'EXP-0036', to:'Daun Penh',   date:'Apr 20', cost:'3.80' },
]
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');

.dashboard-view { font-family: 'Nunito', sans-serif; }

.section-title { font-size: 0.75rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }
.white-card    { background: #ffffff; border: 1px solid #f3f4f6; }

/* Logout button */
.logout-btn {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.25);
  color: white;
  font-size: 0.7rem;
  font-weight: 800;
  font-family: 'Nunito', sans-serif;
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  transition: background 0.2s;
}
.logout-btn:hover { background: rgba(255,255,255,0.28); }

/* ── CUSTOMER ── */
.customer-header { background: linear-gradient(135deg, #00b14f 0%, #007a37 100%); border-radius: 0 0 28px 28px; }
.wallet-card     { background: linear-gradient(135deg, #00c853, #004d20); }
.wallet-blob     { position: absolute; top: -20px; right: -20px; width: 100px; height: 100px; background: rgba(255,255,255,0.07); border-radius: 50%; }
.glass-btn       { background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.2); transition: background 0.2s; }
.glass-btn:hover { background: rgba(255,255,255,0.25); }
.rewards-card    { background: linear-gradient(135deg, #f59e0b, #b45309); }

/* ── DRIVER ── */
.driver-header    { background: linear-gradient(135deg, #1d4ed8, #0f172a); border-radius: 0 0 28px 28px; }
.incoming-card    { background: #fff; border: 2px solid #fca5a5; }
.driver-earn-card { background: linear-gradient(135deg, #1e40af, #1d4ed8); }

/* ── MERCHANT ── */
.merchant-header     { background: linear-gradient(135deg, #ea580c, #7c2d12); border-radius: 0 0 28px 28px; }
.merchant-sales-card { background: linear-gradient(135deg, #f97316, #ea580c); }

/* ── BUSINESS ── */
.business-header     { background: linear-gradient(135deg, #7c3aed, #1e1b4b); border-radius: 0 0 28px 28px; }
.business-stats-card { background: linear-gradient(135deg, #6d28d9, #4c1d95); }
</style>
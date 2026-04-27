<template>
  <div class="dashboard-view bg-gray-50 min-h-screen pb-20">

    <!-- Header -->
    <div class="dashboard-header px-4 pt-10 pb-6">
      <div class="flex items-center justify-between mb-1">
        <div>
          <p class="text-xs text-green-400 font-semibold tracking-widest uppercase">Welcome back</p>
          <h1 class="text-2xl font-bold text-white leading-tight">John Doe 👋</h1>
        </div>
        <div class="relative">
          <img
            src="https://api.dicebear.com/7.x/thumbs/svg?seed=grab"
            class="w-12 h-12 rounded-full border-2 border-green-400 object-cover"
            alt="Avatar"
          />
          <span class="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></span>
        </div>
      </div>
    </div>

    <!-- GrabPay Wallet Card -->
    <div class="px-4 -mt-2 mb-5">
      <div class="wallet-card rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div class="wallet-glow"></div>
        <p class="text-xs text-green-300 font-semibold tracking-widest uppercase mb-1">GrabPay Balance</p>
        <h2 class="text-3xl font-extrabold text-white mb-4 tracking-tight">$24.50</h2>
        <div class="flex gap-3">
          <button class="wallet-btn flex-1 py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1" @click="$router.push('/wallet')">
            <span>➕</span> Top Up
          </button>
          <button class="wallet-btn flex-1 py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1">
            <span>💸</span> Send
          </button>
          <button class="wallet-btn flex-1 py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1">
            <span>📋</span> History
          </button>
        </div>
        <div class="absolute top-3 right-4 text-5xl opacity-10 select-none">💳</div>
      </div>
    </div>

    <!-- Quick Stats Row -->
    <div class="px-4 mb-5">
      <div class="grid grid-cols-3 gap-3">
        <div class="stat-card rounded-2xl p-4 text-center shadow-sm">
          <p class="text-2xl font-extrabold text-gray-800">12</p>
          <p class="text-xs text-gray-400 font-medium mt-1">Orders</p>
        </div>
        <div class="stat-card rounded-2xl p-4 text-center shadow-sm">
          <p class="text-2xl font-extrabold text-green-600">⭐ 4.9</p>
          <p class="text-xs text-gray-400 font-medium mt-1">Rating</p>
        </div>
        <div class="stat-card rounded-2xl p-4 text-center shadow-sm">
          <p class="text-2xl font-extrabold text-gray-800">320</p>
          <p class="text-xs text-gray-400 font-medium mt-1">Points</p>
        </div>
      </div>
    </div>

    <!-- Active Order Tracker -->
    <div class="px-4 mb-5">
      <h3 class="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Active Order</h3>
      <div class="active-order-card rounded-2xl p-4 shadow-sm" @click="$router.push('/delivery')">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <div class="order-icon w-10 h-10 rounded-xl flex items-center justify-center text-xl">🍔</div>
            <div>
              <p class="text-sm font-bold text-gray-800">Burger King #3821</p>
              <p class="text-xs text-gray-400">2x Whopper Meal</p>
            </div>
          </div>
          <span class="status-badge px-3 py-1 rounded-full text-xs font-bold text-green-700 bg-green-100">On the way</span>
        </div>

        <!-- Progress Bar -->
        <div class="flex items-center gap-2 mb-3">
          <div v-for="(step, i) in orderSteps" :key="i" class="flex items-center gap-2 flex-1">
            <div class="step-dot w-6 h-6 rounded-full flex items-center justify-center text-xs"
              :class="i <= activeStep ? 'step-active' : 'step-inactive'">
              {{ step.icon }}
            </div>
            <div v-if="i < orderSteps.length - 1" class="step-line flex-1 h-0.5 rounded"
              :class="i < activeStep ? 'bg-green-400' : 'bg-gray-200'"></div>
          </div>
        </div>
        <p class="text-xs text-gray-400 text-center">Estimated arrival: <span class="text-green-600 font-bold">12 mins</span></p>
      </div>
    </div>

    <!-- Recent Orders -->
    <div class="px-4 mb-5">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-gray-500 uppercase tracking-widest">Recent Orders</h3>
        <button class="text-xs text-green-600 font-bold" @click="$router.push('/orders')">See All →</button>
      </div>

      <div class="flex flex-col gap-3">
        <div
          v-for="order in recentOrders"
          :key="order.id"
          class="order-card rounded-2xl p-4 flex items-center gap-3 shadow-sm cursor-pointer"
          @click="$router.push('/orders')"
        >
          <div class="w-11 h-11 rounded-xl flex items-center justify-center text-2xl bg-gray-100">
            {{ order.emoji }}
          </div>
          <div class="flex-1">
            <p class="text-sm font-bold text-gray-800">{{ order.name }}</p>
            <p class="text-xs text-gray-400">{{ order.items }} · {{ order.date }}</p>
          </div>
          <div class="text-right">
            <p class="text-sm font-bold text-gray-800">${{ order.total }}</p>
            <span class="text-xs px-2 py-0.5 rounded-full font-semibold"
              :class="order.status === 'Delivered' ? 'text-green-600 bg-green-100' : 'text-orange-500 bg-orange-100'">
              {{ order.status }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="px-4 mb-5">
      <h3 class="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Quick Actions</h3>
      <div class="grid grid-cols-4 gap-3">
        <div
          v-for="action in quickActions"
          :key="action.label"
          class="quick-action flex flex-col items-center gap-2 cursor-pointer"
          @click="$router.push(action.route)"
        >
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
            :style="{ background: action.bg }">
            {{ action.icon }}
          </div>
          <p class="text-xs font-semibold text-gray-600 text-center leading-tight">{{ action.label }}</p>
        </div>
      </div>
    </div>

    <!-- Promotions -->
    <div class="px-4 mb-5">
      <h3 class="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Offers For You</h3>
      <div class="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        <div
          v-for="promo in promos"
          :key="promo.id"
          class="promo-card rounded-2xl p-4 flex-shrink-0 w-52 shadow-sm relative overflow-hidden cursor-pointer"
          :style="{ background: promo.bg }"
        >
          <p class="text-xs font-bold text-white opacity-80 mb-1">{{ promo.tag }}</p>
          <p class="text-sm font-extrabold text-white leading-tight">{{ promo.title }}</p>
          <p class="text-xs text-white opacity-70 mt-1">{{ promo.sub }}</p>
          <div class="absolute bottom-2 right-3 text-3xl opacity-30">{{ promo.emoji }}</div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'DashboardView',
  data() {
    return {
      activeStep: 1,
      orderSteps: [
        { icon: '✅', label: 'Confirmed' },
        { icon: '🛵', label: 'On the way' },
        { icon: '📦', label: 'Delivered' },
      ],
      recentOrders: [
        { id: 1, emoji: '🍕', name: 'Pizza Hut', items: '1x Pepperoni', date: 'Today, 10:30am', total: '12.50', status: 'Delivered' },
        { id: 2, emoji: '🧋', name: 'Koi Thé', items: '2x Brown Sugar Milk Tea', date: 'Yesterday', total: '8.00', status: 'Delivered' },
        { id: 3, emoji: '🍣', name: 'Sushi Express', items: '1x Sashimi Set', date: 'Apr 20', total: '18.90', status: 'Cancelled' },
      ],
      quickActions: [
        { icon: '🍔', label: 'Food', route: '/food', bg: '#fff3e0' },
        { icon: '🛵', label: 'Delivery', route: '/delivery', bg: '#e8f5e9' },
        { icon: '🚗', label: 'Ride', route: '/ride', bg: '#e3f2fd' },
        { icon: '💰', label: 'Wallet', route: '/wallet', bg: '#fce4ec' },
      ],
      promos: [
        { id: 1, tag: 'LIMITED OFFER', title: '30% Off GrabFood', sub: 'Min. order $10', emoji: '🍔', bg: 'linear-gradient(135deg, #11998e, #38ef7d)' },
        { id: 2, tag: 'NEW USER', title: 'Free Delivery', sub: 'First 3 orders', emoji: '🛵', bg: 'linear-gradient(135deg, #f7971e, #ffd200)' },
        { id: 3, tag: 'REWARDS', title: '2x Points Today', sub: 'On all rides', emoji: '⭐', bg: 'linear-gradient(135deg, #7f00ff, #e100ff)' },
      ],
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');

.dashboard-view {
  font-family: 'Nunito', sans-serif;
}

/* Header gradient */
.dashboard-header {
  background: linear-gradient(135deg, #00b14f 0%, #007a37 100%);
  border-radius: 0 0 28px 28px;
}

/* Wallet card */
.wallet-card {
  background: linear-gradient(135deg, #00c853 0%, #004d20 100%);
}
.wallet-glow {
  position: absolute;
  top: -30px; right: -30px;
  width: 120px; height: 120px;
  background: rgba(255,255,255,0.08);
  border-radius: 50%;
}
.wallet-btn {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255,255,255,0.2);
  transition: background 0.2s;
}
.wallet-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

/* Stat cards */
.stat-card {
  background: #ffffff;
  border: 1px solid #f0f0f0;
}

/* Active order */
.active-order-card {
  background: #ffffff;
  border: 1px solid #e8f5e9;
  cursor: pointer;
  transition: transform 0.15s;
}
.active-order-card:active { transform: scale(0.98); }

.order-icon { background: #fff3e0; }

.step-active {
  background: #00b14f;
  color: white;
}
.step-inactive {
  background: #f0f0f0;
  color: #aaa;
}

/* Order cards */
.order-card {
  background: #ffffff;
  border: 1px solid #f0f0f0;
  transition: transform 0.15s;
}
.order-card:active { transform: scale(0.98); }

/* Quick actions */
.quick-action > div {
  transition: transform 0.15s;
}
.quick-action:active > div { transform: scale(0.92); }

/* Promo cards */
.promo-card {
  transition: transform 0.15s;
}
.promo-card:active { transform: scale(0.97); }

/* Hide scrollbar */
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
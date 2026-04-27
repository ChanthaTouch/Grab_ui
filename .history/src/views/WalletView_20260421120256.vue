<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <div class="bg-[#1e3a2f] px-4 py-4">
      <h1 class="text-white font-bold text-lg">GrabPay & Wallet</h1>
      <p class="text-white/60 text-xs">Wallets, Payments & GrabCoins</p>
    </div>

    <!-- GrabPay Wallet Card -->
    <div class="mx-4 mt-4 bg-[#1e3a2f] rounded-3xl p-5 text-white">
      <p class="text-xs opacity-70 mb-1">GrabPay Balance</p>
      <p class="text-4xl font-bold">$24.50</p>
      <div class="flex gap-2 mt-4">
        <button class="flex-1 bg-white/15 rounded-xl py-2.5 text-sm font-medium hover:bg-white/25 transition-colors backdrop-blur-sm">
          + Top Up
        </button>
        <button class="flex-1 bg-white/15 rounded-xl py-2.5 text-sm font-medium hover:bg-white/25 transition-colors backdrop-blur-sm">
          ↑ Transfer
        </button>
        <button class="flex-1 bg-white/15 rounded-xl py-2.5 text-sm font-medium hover:bg-white/25 transition-colors backdrop-blur-sm">
          📜 History
        </button>
      </div>
    </div>

    <!-- GrabCoins Card -->
    <div class="mx-4 mt-3 bg-gradient-to-r from-amber-400 to-amber-500 rounded-3xl p-5 text-white">
      <p class="text-xs opacity-85 mb-1">GrabCoins</p>
      <div class="flex items-center gap-2">
        <span class="text-3xl">🟡</span>
        <span class="text-4xl font-bold">1,250</span>
      </div>
      <p class="text-xs opacity-80 mt-1">= $1.25 value · Expires Dec 2025</p>
    </div>

    <!-- Payment Methods -->
    <div class="px-4 mt-5">
      <h2 class="text-sm font-semibold text-gray-500 mb-3">Payment Methods</h2>

      <div
        v-for="method in paymentMethods"
        :key="method.name"
        class="bg-white rounded-2xl border border-gray-100 p-4 mb-3 flex items-center gap-4 cursor-pointer hover:shadow-sm transition-shadow"
      >
        <span class="text-2xl w-9 text-center">{{ method.icon }}</span>
        <div class="flex-1">
          <div class="text-sm font-bold text-gray-900">{{ method.name }}</div>
          <div class="text-xs text-gray-400 mt-0.5">{{ method.sub }}</div>
        </div>
        <span v-if="method.linked" class="text-emerald-600 text-lg">✓</span>
        <span v-else class="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">+ ភ្ជាប់</span>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="px-4 mt-2">
      <h2 class="text-sm font-semibold text-gray-500 mb-3">Recent Transactions</h2>
      <div
        v-for="tx in transactions"
        :key="tx.id"
        class="bg-white rounded-xl border border-gray-100 px-4 py-3 mb-2 flex items-center gap-3"
      >
        <span class="text-xl">{{ tx.icon }}</span>
        <div class="flex-1">
          <div class="text-sm font-medium text-gray-900">{{ tx.label }}</div>
          <div class="text-xs text-gray-400">{{ tx.date }}</div>
        </div>
        <span :class="tx.type === 'credit' ? 'text-emerald-600' : 'text-gray-800'" class="text-sm font-bold">
          {{ tx.type === 'credit' ? '+' : '-' }}{{ tx.amount }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const paymentMethods = [
  { icon: '💳', name: 'ABA Bank',  sub: '**** **** **** 4521', linked: true  },
  { icon: '📱', name: 'ABA PAY',   sub: 'ត្រូវបានភ្ជាប់',      linked: true  },
  { icon: '🏦', name: 'Wing Bank', sub: 'ភ្ជាប់គណនី',          linked: false },
  { icon: '💵', name: 'Cash',      sub: 'ប្រាក់ដៃ',             linked: true  },
]

const transactions = [
  { id: 1, icon: '🍜', label: 'GrabFood - បាយឆា ខ្មែរ', date: '20 Apr 2026', amount: '$6.50', type: 'debit'  },
  { id: 2, icon: '💸', label: 'Top Up via ABA',           date: '19 Apr 2026', amount: '$20.00', type: 'credit' },
  { id: 3, icon: '🛺', label: 'GrabRide - Tuk Tuk',       date: '19 Apr 2026', amount: '$2.20', type: 'debit'  },
  { id: 4, icon: '🟡', label: 'GrabCoins Earned',          date: '18 Apr 2026', amount: '50 coins', type: 'credit' },
]
</script>

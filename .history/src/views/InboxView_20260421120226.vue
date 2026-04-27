<template>
  <div class="bg-gray-50 min-h-screen pb-20">
    <div class="bg-[#1e3a2f] px-4 py-4">
      <h1 class="text-white font-bold text-lg">សារ & Inbox</h1>
      <p class="text-white/60 text-xs">Notifications & Messages</p>
    </div>

    <div class="px-4 pt-4">
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="bg-white rounded-2xl border border-gray-100 p-4 mb-3 flex gap-3 cursor-pointer hover:shadow-sm transition-shadow"
        :class="!msg.read ? 'border-l-4 border-l-emerald-500' : ''"
      >
        <div class="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
             :style="{ background: msg.bg }">
          {{ msg.icon }}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <span class="text-sm font-bold text-gray-900 truncate">{{ msg.title }}</span>
            <span class="text-xs text-gray-400 flex-shrink-0">{{ msg.time }}</span>
          </div>
          <p class="text-xs text-gray-500 mt-0.5 line-clamp-2">{{ msg.body }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const messages = [
  { id: 1, icon: '🍜', title: 'Order Delivered!',       body: 'Your GrabFood order from បាយឆា ខ្មែរ has been delivered. Enjoy your meal!', time: '12:35',  bg: '#e6f7ef', read: false },
  { id: 2, icon: '🎉', title: '50% Off GrabFood',       body: 'Use code GRAB50 to get 50% off your next order. Min order $6, max discount $3.', time: '10:00', bg: '#fff3e0', read: false },
  { id: 3, icon: '🟡', title: 'GrabCoins Earned',       body: 'You earned 50 GrabCoins from your last ride. Keep riding to earn more!',       time: 'Yesterday', bg: '#fff8e1', read: true },
  { id: 4, icon: '🛺', title: 'Driver on the way',      body: 'Your GrabTuk driver Sokha is 3 minutes away. Track your ride in real time.',    time: 'Yesterday', bg: '#e6f7ef', read: true },
  { id: 5, icon: '💳', title: 'Payment Successful',     body: '$20.00 has been topped up to your GrabPay wallet via ABA Bank.',               time: '19 Apr',    bg: '#e3f2fd', read: true },
  { id: 6, icon: '🏆', title: 'Challenge Completed!',   body: 'You completed the "Ride 5 times" challenge and earned 200 GrabCoins!',          time: '18 Apr',    bg: '#fce4ec', read: true },
]
</script>

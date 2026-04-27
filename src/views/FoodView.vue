<template>
  <div class="bg-gray-100 min-h-screen max-w-sm mx-auto relative font-sans select-none">

    <!-- ── GREEN HEADER ── -->
    <div class="bg-gradient-to-br from-green-500 to-green-600 px-4 pt-12 pb-5 rounded-b-3xl shadow-lg">

      <!-- Top Row -->
      <div class="flex items-center gap-3 mb-4">
        <button
          @click="$router.back()"
          class="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white shrink-0 active:bg-white/30 transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M19 12H5M5 12l7-7M5 12l7 7"/>
          </svg>
        </button>

        <div class="flex-1 min-w-0">
          <span class="text-white/70 text-xs">Deliver to</span>
          <div class="text-white font-bold text-sm flex items-center gap-0.5">
            <span class="truncate">Phnom Penh, Cambodia</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="shrink-0"><path d="M7 10l5 5 5-5z"/></svg>
          </div>
        </div>

        <div class="flex gap-2 shrink-0">
          <button class="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white active:bg-white/30 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white active:bg-white/30 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="bg-white rounded-xl flex items-center gap-3 px-4 py-2.5 mb-4 shadow-sm">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" class="shrink-0"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="What are you craving?"
          class="flex-1 text-sm text-gray-700 bg-transparent outline-none placeholder-gray-400"
        />
      </div>

      <!-- Hot Deals Banner -->
      <div class="bg-black/20 rounded-2xl px-4 py-3 flex items-center justify-between">
        <div>
          <p class="text-white font-black text-xl leading-tight">HotDeals up to 80%</p>
          <p class="text-white/80 text-xs mt-0.5">Click to view HOT promotions →</p>
        </div>
        <span class="text-5xl leading-none">🔥</span>
      </div>
    </div>

    <!-- ── TABS ── -->
    <div class="flex gap-2 bg-white px-4 py-3 border-b border-gray-100">
      <button
        @click="activeTab = 'delivery'"
        :class="activeTab === 'delivery'
          ? 'bg-green-500 text-white shadow-sm'
          : 'border border-gray-200 text-gray-500 bg-white'"
        class="flex-1 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
      >🛵 Food Delivery</button>
      <button
        @click="activeTab = 'pickup'"
        :class="activeTab === 'pickup'
          ? 'bg-green-500 text-white shadow-sm'
          : 'border border-gray-200 text-gray-500 bg-white'"
        class="flex-1 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
      >🛍️ Self Pickup</button>
    </div>

    <!-- ── BODY ── -->

    <!-- Category Icons -->
    <div class="flex gap-4 overflow-x-auto px-4 py-4 scrollbar-hide">
      <div
        v-for="cat in categories"
        :key="cat.id"
        @click="selectedCategory = cat.id"
        class="flex flex-col items-center gap-1.5 cursor-pointer shrink-0"
      >
        <div
          :class="selectedCategory === cat.id
            ? 'ring-2 ring-green-500 ring-offset-1 scale-105'
            : 'ring-0'"
          class="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm transition-all duration-200"
        >{{ cat.emoji }}</div>
        <span class="text-xs text-gray-500 font-medium whitespace-nowrap">{{ cat.name }}</span>
      </div>
    </div>

    <!-- Promo Strip -->
    <div class="flex gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide">
      <div class="min-w-[140px] bg-white rounded-2xl p-3.5 shadow-sm border-l-4 border-green-500 shrink-0">
        <div class="text-2xl mb-1.5">📍</div>
        <p class="text-sm font-bold text-gray-800">Local favourites</p>
        <p class="text-xs text-gray-400 mt-0.5">Get it quick</p>
      </div>
      <div class="min-w-[140px] bg-white rounded-2xl p-3.5 shadow-sm border-l-4 border-orange-500 shrink-0">
        <span class="inline-block bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded mb-1.5">Only on Grab</span>
        <p class="text-sm font-bold text-gray-800">No other app</p>
        <p class="text-xs text-gray-400 mt-0.5">delivers these</p>
      </div>
      <div class="min-w-[140px] bg-white rounded-2xl p-3.5 shadow-sm border-l-4 border-red-500 shrink-0">
        <div class="text-2xl mb-1.5">🔥</div>
        <p class="text-sm font-bold text-gray-800">Up to 80%</p>
        <p class="text-xs text-gray-400 mt-0.5">Best deals</p>
      </div>
    </div>

    <!-- Filter Chips -->
    <div class="flex gap-2 overflow-x-auto px-4 pb-4 scrollbar-hide">
      <button class="flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 bg-white text-gray-500 shrink-0">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="18" x2="12" y2="18"/></svg>
      </button>
      <button class="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-gray-600 text-xs font-medium whitespace-nowrap shrink-0">↑↓ Sort by</button>
      <button class="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-gray-600 text-xs font-medium whitespace-nowrap shrink-0">🛵 &lt; 1,000₭</button>
      <button class="px-4 py-1.5 rounded-full border border-green-500 bg-green-50 text-green-600 text-xs font-semibold whitespace-nowrap shrink-0">⚡ Fast</button>
      <button class="px-4 py-1.5 rounded-full border border-gray-200 bg-white text-gray-600 text-xs font-medium whitespace-nowrap shrink-0">🏷️ Promo</button>
    </div>

    <!-- Order Now Banners -->
    <div class="flex items-center justify-between px-4 mb-3">
      <span class="text-base font-bold text-gray-900">Order Now</span>
      <button class="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-xs text-gray-600">→</button>
    </div>
    <div class="flex gap-3 overflow-x-auto px-4 pb-5 scrollbar-hide">
      <div
        v-for="b in promoBanners"
        :key="b.id"
        class="min-w-[200px] h-28 rounded-2xl flex items-end p-4 shrink-0"
        :style="{ background: b.bg }"
      >
        <div>
          <p class="text-yellow-300 text-xl font-black leading-tight">{{ b.percent }}</p>
          <p class="text-white/80 text-xs mt-0.5">{{ b.brand }}</p>
        </div>
      </div>
    </div>

    <!-- GrabFood Picks -->
    <div class="flex items-center justify-between px-4 mb-2">
      <span class="text-base font-bold text-gray-900">GrabFood Picks</span>
      <button class="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-xs text-gray-600">→</button>
    </div>

    <div class="bg-white divide-y divide-gray-50 mb-1">
      <div
        v-for="r in filteredRestaurants"
        :key="r.id"
        @click="openRestaurant(r)"
        class="flex items-center gap-3.5 px-4 py-3.5 active:bg-gray-50 cursor-pointer transition-colors"
      >
        <!-- Restaurant Logo -->
        <div
          class="w-[70px] h-[70px] rounded-2xl flex items-center justify-center text-3xl relative shrink-0"
          :style="{ background: r.color }"
        >
          {{ r.logo }}
          <span
            v-if="r.badge"
            class="absolute -top-1 -right-1 bg-green-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md leading-tight"
          >{{ r.badge }}</span>
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5 mb-0.5">
            <span class="text-sm font-bold text-gray-900 truncate">{{ r.name }}</span>
            <span v-if="r.verified" class="text-blue-500 text-xs shrink-0">✓</span>
          </div>
          <div class="flex items-center gap-1.5 text-xs text-gray-500">
            <span class="text-amber-400 font-semibold">★ {{ r.rating }}</span>
            <span class="text-gray-300">·</span>
            <span>{{ r.type }}</span>
          </div>
          <div class="flex items-center gap-2 mt-1.5">
            <span class="text-[11px] font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-md">{{ r.deliveryTime }} mins</span>
            <span v-if="r.deliveryFee" class="text-[11px] text-gray-400 line-through">{{ r.deliveryFee }}</span>
          </div>
          <div v-if="r.promo" class="flex items-center gap-1.5 mt-1">
            <span class="bg-orange-500 text-white text-[9px] font-bold px-1 py-0.5 rounded">%</span>
            <span class="text-[11px] text-orange-500 truncate">{{ r.promo }}</span>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div v-if="filteredRestaurants.length === 0" class="py-14 flex flex-col items-center gap-3 text-gray-400">
        <span class="text-5xl">🍽️</span>
        <span class="text-sm">No restaurants found</span>
      </div>
    </div>

    <!-- Meal Sets -->
    <div class="flex items-center justify-between px-4 mt-5 mb-1">
      <span class="text-base font-bold text-gray-900">From 8,000 KHR Meal Set</span>
      <button class="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-xs text-gray-600">→</button>
    </div>
    <p class="text-xs text-gray-400 px-4 mb-3">Breakfast to late-night meals</p>

    <div class="flex gap-3 overflow-x-auto px-4 pb-10 scrollbar-hide">
      <div
        v-for="m in mealSets"
        :key="m.id"
        class="min-w-[132px] bg-white rounded-2xl overflow-hidden shadow-sm shrink-0"
      >
        <div class="h-24 flex items-center justify-center text-4xl relative" :style="{ background: m.color }">
          {{ m.emoji }}
          <button class="absolute bottom-2 right-2 w-7 h-7 bg-green-500 text-white rounded-full flex items-center justify-center text-xl leading-none shadow-md font-light">+</button>
        </div>
        <div class="p-2.5">
          <p class="text-xs font-semibold text-gray-800 leading-tight">{{ m.name }}</p>
          <div class="flex items-baseline gap-1.5 mt-1">
            <span class="text-sm font-bold text-green-600">{{ m.price }}</span>
            <span v-if="m.oldPrice" class="text-[10px] text-gray-400 line-through">{{ m.oldPrice }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ── RESTAURANT BOTTOM SHEET ── -->
    <Teleport to="body">
      <transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div v-if="selectedRestaurant" class="fixed inset-0 z-50 flex items-end font-sans">

          <!-- Dim overlay -->
          <div class="absolute inset-0 bg-black/50" @click="selectedRestaurant = null"></div>

          <!-- Sheet -->
          <transition
            enter-active-class="transition-transform duration-300 ease-out"
            enter-from-class="translate-y-full"
            enter-to-class="translate-y-0"
            leave-active-class="transition-transform duration-200 ease-in"
            leave-from-class="translate-y-0"
            leave-to-class="translate-y-full"
          >
            <div v-if="selectedRestaurant" class="relative bg-white rounded-t-3xl w-full max-h-[88vh] overflow-y-auto z-10">

              <!-- Coloured hero -->
              <div
                class="h-40 flex items-center justify-center relative rounded-t-3xl overflow-hidden"
                :style="{ background: selectedRestaurant.color }"
              >
                <button
                  @click="selectedRestaurant = null"
                  class="absolute top-4 left-4 w-9 h-9 bg-black/30 rounded-full flex items-center justify-center"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M19 12H5M5 12l7-7M5 12l7 7"/></svg>
                </button>
                <span class="text-6xl">{{ selectedRestaurant.logo }}</span>
              </div>

              <!-- Sheet body -->
              <div class="p-5">
                <div class="flex items-start justify-between mb-1">
                  <h2 class="text-xl font-black text-gray-900 leading-tight">{{ selectedRestaurant.name }}</h2>
                  <span class="text-blue-500 text-sm font-semibold mt-1 ml-2 shrink-0">✓</span>
                </div>

                <div class="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <span class="text-amber-400 font-semibold">★ {{ selectedRestaurant.rating }}</span>
                  <span class="text-gray-300">·</span>
                  <span>({{ selectedRestaurant.reviews }})</span>
                  <span class="text-gray-300">·</span>
                  <span>{{ selectedRestaurant.type }}</span>
                </div>

                <!-- Info chips -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span class="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">🕐 {{ selectedRestaurant.deliveryTime }} mins</span>
                  <span class="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">🛵 Free delivery</span>
                  <span class="text-xs bg-green-50 text-green-600 font-semibold px-3 py-1.5 rounded-full">✓ Verified</span>
                </div>

                <!-- Promo box -->
                <div
                  v-if="selectedRestaurant.promo"
                  class="flex gap-3 items-start bg-amber-50 border border-amber-200 rounded-2xl p-3.5 mb-5"
                >
                  <span class="text-xl shrink-0">🏷️</span>
                  <div>
                    <p class="text-sm font-semibold text-amber-800">{{ selectedRestaurant.promo }}</p>
                    <p class="text-xs text-amber-600 mt-0.5">Min. order applies</p>
                  </div>
                </div>

                <!-- Menu items -->
                <h3 class="text-sm font-bold text-gray-900 mb-3">Popular Items</h3>
                <div class="flex flex-col gap-3">
                  <div
                    v-for="item in selectedRestaurant.menu"
                    :key="item.id"
                    class="flex items-center gap-3 bg-gray-50 rounded-2xl p-3"
                  >
                    <span class="text-3xl shrink-0">{{ item.emoji }}</span>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-semibold text-gray-800 truncate">{{ item.name }}</p>
                      <p class="text-sm font-bold text-green-600 mt-0.5">{{ item.price }}</p>
                    </div>
                    <button
                      @click="addToCart(item)"
                      class="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-xl font-light leading-none shadow-md active:scale-90 transition-transform shrink-0"
                    >+</button>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </transition>
    </Teleport>

    <!-- ── CART TOAST ── -->
    <Teleport to="body">
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-3"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-3"
      >
        <div
          v-if="cartToast"
          class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full z-[60] shadow-xl whitespace-nowrap"
        >✓ Added to cart</div>
      </transition>
    </Teleport>

  </div>
</template>

<script setup lang="ts">

import { ref, computed } from 'vue'

const searchQuery    = ref('')
const activeTab      = ref('delivery')
const selectedCategory = ref('all')
const selectedRestaurant = ref<any>(null)
const cartToast      = ref(false)

const categories = [
  { id: 'all',     name: 'All',     emoji: '🍽️' },
  { id: 'coffee',  name: 'Coffee',  emoji: '☕'  },
  { id: 'noodles', name: 'Noodles', emoji: '🍜'  },
  { id: 'donuts',  name: 'Donuts',  emoji: '🍩'  },
  { id: 'rice',    name: 'Rice',    emoji: '🍚'  },
  { id: 'drinks',  name: 'Drinks',  emoji: '🧃'  },
  { id: 'burger',  name: 'Burger',  emoji: '🍔'  },
  { id: 'pizza',   name: 'Pizza',   emoji: '🍕'  },
]

const promoBanners = [
  { id: 1, percent: 'Up to 50%', brand: 'New York Cheesesteak', bg: 'linear-gradient(135deg,#1a1a2e,#8B1a1a)' },
  { id: 2, percent: '50% OFF',   brand: 'Yellow Cab Pizzas',    bg: 'linear-gradient(135deg,#14532d,#166534)' },
  { id: 3, percent: '25% OFF',   brand: 'BreadTalk Items',      bg: 'linear-gradient(135deg,#7c2d12,#9a3412)' },
]

const restaurants = ref([
  { id: 1, name: 'Brown Coffee',        logo: '🟤', color: '#3d1f0d', rating: 4.8, reviews: 551, type: 'Coffee',
    deliveryTime: 18, deliveryFee: '2,600₭', badge: 'Popular', verified: true, promo: '25% off delivery fee',
    menu: [{ id:1, name:'Iced Americano', price:'3,500₭', emoji:'☕' },{ id:2, name:'Croissant', price:'5,500₭', emoji:'🥐' },{ id:3, name:'Latte', price:'4,200₭', emoji:'🍵' }] },
  { id: 2, name: 'DAY ONE - BKK Noodles', logo: '🍀', color: '#166534', rating: 4.5, reviews: 375, type: 'Noodles',
    deliveryTime: 27, deliveryFee: '2,500₭', badge: null, verified: true, promo: '20% off Mee Pok',
    menu: [{ id:1, name:'Mee Pok Dry', price:'8,000₭', emoji:'🍜' },{ id:2, name:'Wonton Soup', price:'9,000₭', emoji:'🥟' },{ id:3, name:'Iced Tea', price:'2,500₭', emoji:'🧋' }] },
  { id: 3, name: 'KOI Thé',            logo: '🧋', color: '#1c1c1c', rating: 4.5, reviews: 189, type: 'Drinks',
    deliveryTime: 16, deliveryFee: null, badge: null, verified: true, promo: null,
    menu: [{ id:1, name:'Brown Sugar Boba', price:'7,500₭', emoji:'🧋' },{ id:2, name:'Matcha Latte', price:'8,000₭', emoji:'🍵' },{ id:3, name:'Taro Milk Tea', price:'7,000₭', emoji:'🫧' }] },
  { id: 4, name: 'Steak House',        logo: '🥩', color: '#7c2d12', rating: 4.6, reviews: 334, type: 'Western',
    deliveryTime: 27, deliveryFee: '2,600₭', badge: null, verified: true, promo: null,
    menu: [{ id:1, name:'Ribeye Steak', price:'35,000₭', emoji:'🥩' },{ id:2, name:'French Fries', price:'8,000₭', emoji:'🍟' },{ id:3, name:'Caesar Salad', price:'12,000₭', emoji:'🥗' }] },
  { id: 5, name: 'TUBE COFFEE',        logo: '🟡', color: '#854d0e', rating: 4.7, reviews: 57,  type: 'Coffee',
    deliveryTime: 17, deliveryFee: '2,000₭', badge: null, verified: true, promo: null,
    menu: [{ id:1, name:'Tube Latte', price:'4,500₭', emoji:'☕' },{ id:2, name:'Cold Brew', price:'5,000₭', emoji:'🥤' },{ id:3, name:'Banana Cake', price:'6,000₭', emoji:'🍰' }] },
  { id: 6, name: 'Gorkha Palace',      logo: '🍛', color: '#44403c', rating: 4.6, reviews: 100, type: 'Indian',
    deliveryTime: 39, deliveryFee: '1,400₭', badge: null, verified: true, promo: 'Free item promo available',
    menu: [{ id:1, name:'Butter Chicken', price:'18,000₭', emoji:'🍛' },{ id:2, name:'Garlic Naan', price:'4,000₭', emoji:'🫓' },{ id:3, name:'Mango Lassi', price:'5,500₭', emoji:'🥛' }] },
])

const mealSets = [
  { id: 1, name: 'Daily Roast Set', price: '8,000₭', oldPrice: '10,000₭', emoji: '🍞', color: '#fef9c3' },
  { id: 2, name: 'Rice Combo',      price: '8,000₭', oldPrice: '10,000₭', emoji: '🍱', color: '#d1fae5' },
  { id: 3, name: 'Croissant Meal',  price: '9,000₭', oldPrice: '12,000₭', emoji: '🥐', color: '#fde68a' },
  { id: 4, name: 'Noodle Box',      price: '8,500₭', oldPrice: '11,000₭', emoji: '🍜', color: '#fecaca' },
]

const filteredRestaurants = computed(() =>
  restaurants.value.filter(r =>
    r.name.toLowerCase().includes(searchQuery.value.toLowerCase()) &&
    (selectedCategory.value === 'all' || r.type.toLowerCase().includes(selectedCategory.value))
  )
)

function openRestaurant(r: any) { selectedRestaurant.value = r }

function addToCart(_item: any) {
  cartToast.value = true
  setTimeout(() => { cartToast.value = false }, 2000)
}
</script>

<style>
/* Hide scrollbar utility — Tailwind v3 needs a plugin for scrollbar-hide;
   add this tiny fallback so it works without the plugin */
.scrollbar-hide { scrollbar-width: none; }
.scrollbar-hide::-webkit-scrollbar { display: none; }
</style>
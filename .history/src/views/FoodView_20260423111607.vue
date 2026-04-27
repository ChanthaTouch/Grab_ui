<template>
  <div class="food-view">
    <!-- Header -->
    <div class="grab-header">
      <div class="header-top">
        <button class="back-btn" @click="$router.back()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M5 12l7-7M5 12l7 7"/></svg>
        </button>
        <div class="location-block">
          <span class="deliver-to">Deliver to</span>
          <div class="location-name">
            Phnom Penh, Cambodia
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
          </div>
        </div>
        <div class="header-actions">
          <button class="icon-btn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="icon-btn cart-btn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-bar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input type="text" placeholder="What are you craving?" v-model="searchQuery" />
      </div>

      <!-- Hot Deals Banner -->
      <div class="hot-deals-banner">
        <div class="banner-text">
          <div class="banner-title">HotDeals up to 80%</div>
          <div class="banner-sub">Click to view HOT promotions <span>→</span></div>
        </div>
        <div class="banner-icon">🔥</div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="tabs-row">
      <button :class="['tab-btn', activeTab === 'delivery' ? 'active' : '']" @click="activeTab = 'delivery'">
        🛵 Food Delivery
      </button>
      <button :class="['tab-btn', activeTab === 'pickup' ? 'active' : '']" @click="activeTab = 'pickup'">
        🛍️ Self Pickup
      </button>
    </div>

    <!-- Body -->
    <div class="food-body">

      <!-- Category Icons -->
      <div class="categories-scroll">
        <div
          v-for="cat in categories"
          :key="cat.id"
          :class="['category-item', selectedCategory === cat.id ? 'selected' : '']"
          @click="selectedCategory = cat.id"
        >
          <div class="cat-img">{{ cat.emoji }}</div>
          <span class="cat-label">{{ cat.name }}</span>
        </div>
      </div>

      <!-- Promo Cards Scroll -->
      <div class="promo-scroll">
        <div class="promo-card promo-local">
          <div class="promo-icon">📍</div>
          <div class="promo-texts">
            <div class="promo-title">Local favourites</div>
            <div class="promo-sub">Get it quick</div>
          </div>
        </div>
        <div class="promo-card promo-exclusive">
          <div class="promo-badge">Only on Grab</div>
          <div class="promo-texts">
            <div class="promo-title">No other app</div>
            <div class="promo-sub">delivers these</div>
          </div>
        </div>
        <div class="promo-card promo-deals">
          <div class="promo-texts">
            <div class="promo-title">Up to 80%</div>
            <div class="promo-sub">Best deals</div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="filters-row">
        <button class="filter-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="18" x2="12" y2="18"/></svg>
        </button>
        <button class="filter-chip">↑↓ Sort by</button>
        <button class="filter-chip">🛵 &lt; 1,000₭</button>
        <button class="filter-chip active-filter">⚡ Fast</button>
      </div>

      <!-- Order Now Section -->
      <div class="section-header">
        <span class="section-title">Order Now</span>
        <button class="see-all">→</button>
      </div>
      <div class="promo-banner-scroll">
        <div class="promo-banner" v-for="b in promoBanners" :key="b.id" :style="{ background: b.bg }">
          <div class="promo-banner-content">
            <div class="promo-percent">{{ b.percent }}</div>
            <div class="promo-brand">{{ b.brand }}</div>
          </div>
        </div>
      </div>

      <!-- GrabFood Picks Section -->
      <div class="section-header">
        <span class="section-title">GrabFood Picks</span>
        <button class="see-all">→</button>
      </div>
      <div class="restaurants-scroll">
        <div
          class="restaurant-card"
          v-for="r in filteredRestaurants"
          :key="r.id"
          @click="openRestaurant(r)"
        >
          <div class="rest-img" :style="{ background: r.color }">
            <span class="rest-emoji">{{ r.logo }}</span>
            <div class="rest-badge" v-if="r.badge">{{ r.badge }}</div>
          </div>
          <div class="rest-info">
            <div class="rest-name">{{ r.name }}</div>
            <div class="rest-meta">
              <span class="star">★ {{ r.rating }}</span>
              <span class="dot">·</span>
              <span>{{ r.type }}</span>
            </div>
            <div class="rest-delivery">
              <span class="delivery-tag">{{ r.deliveryTime }} mins</span>
              <span class="delivery-fee" v-if="r.deliveryFee">
                <s>{{ r.deliveryFee }}</s>
              </span>
            </div>
            <div class="rest-promo" v-if="r.promo">
              <span class="promo-tag">%</span> {{ r.promo }}
            </div>
          </div>
        </div>
      </div>

      <!-- Meal Set Section -->
      <div class="section-header">
        <span class="section-title">From 8,000 KHR Meal Set</span>
        <button class="see-all">→</button>
      </div>
      <p class="section-sub">Breakfast to late-night meals</p>
      <div class="meal-scroll">
        <div class="meal-card" v-for="m in mealSets" :key="m.id">
          <div class="meal-img" :style="{ background: m.color }">
            <span class="meal-emoji">{{ m.emoji }}</span>
            <button class="add-btn">+</button>
          </div>
          <div class="meal-info">
            <div class="meal-name">{{ m.name }}</div>
            <div class="meal-price">
              <span class="current-price">{{ m.price }}</span>
              <span class="old-price" v-if="m.oldPrice"><s>{{ m.oldPrice }}</s></span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Restaurant Detail Modal -->
    <transition name="slide-up">
      <div class="restaurant-modal" v-if="selectedRestaurant">
        <div class="modal-overlay" @click="selectedRestaurant = null"></div>
        <div class="modal-content">
          <div class="modal-header" :style="{ background: selectedRestaurant.color }">
            <button class="modal-back" @click="selectedRestaurant = null">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M19 12H5M5 12l7-7M5 12l7 7"/></svg>
            </button>
            <div class="modal-logo">{{ selectedRestaurant.logo }}</div>
          </div>
          <div class="modal-body">
            <div class="modal-name">{{ selectedRestaurant.name }}</div>
            <div class="modal-rating-row">
              <span class="modal-star">★ {{ selectedRestaurant.rating }}</span>
              <span class="modal-reviews">({{ selectedRestaurant.reviews }})</span>
              <span class="modal-dot">·</span>
              <span class="modal-type">{{ selectedRestaurant.type }}</span>
            </div>
            <div class="modal-delivery-info">
              <span class="info-chip">🕐 {{ selectedRestaurant.deliveryTime }} mins</span>
              <span class="info-chip">🛵 Free delivery</span>
              <span class="info-chip verified">✓ Verified</span>
            </div>
            <div class="modal-promo-box" v-if="selectedRestaurant.promo">
              <span class="promo-icon">🏷️</span>
              <div>
                <div class="promo-text">{{ selectedRestaurant.promo }}</div>
                <div class="promo-sub-text">Min. order applies</div>
              </div>
            </div>

            <div class="menu-section-title">Popular Items</div>
            <div class="menu-items">
              <div class="menu-item" v-for="item in selectedRestaurant.menu" :key="item.id">
                <div class="menu-item-img">{{ item.emoji }}</div>
                <div class="menu-item-info">
                  <div class="menu-item-name">{{ item.name }}</div>
                  <div class="menu-item-price">{{ item.price }}</div>
                </div>
                <button class="menu-add-btn" @click="addToCart(item)">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Cart Toast -->
    <transition name="fade">
      <div class="cart-toast" v-if="cartToast">
        ✓ Added to cart
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const searchQuery = ref('')
const activeTab = ref('delivery')
const selectedCategory = ref('all')
const selectedRestaurant = ref<any>(null)
const cartToast = ref(false)

const categories = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'coffee', name: 'Coffee', emoji: '☕' },
  { id: 'noodles', name: 'Noodles', emoji: '🍜' },
  { id: 'donuts', name: 'Donuts', emoji: '🍩' },
  { id: 'rice', name: 'Rice', emoji: '🍚' },
  { id: 'drinks', name: 'Drinks', emoji: '🧃' },
  { id: 'burger', name: 'Burger', emoji: '🍔' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
]

const promoBanners = [
  { id: 1, percent: 'Up to 50%', brand: 'New York Cheesesteak', bg: 'linear-gradient(135deg, #1a1a2e, #8B1a1a)' },
  { id: 2, percent: '50% OFF', brand: 'Yellow Cab Pizzas', bg: 'linear-gradient(135deg, #14532d, #166534)' },
  { id: 3, percent: '25% OFF', brand: 'BreadTalk Items', bg: 'linear-gradient(135deg, #7c2d12, #9a3412)' },
]

const restaurants = ref([
  {
    id: 1, name: 'Brown Coffee', logo: '🟤', color: '#3d1f0d', rating: 4.8,
    reviews: 551, type: 'Coffee', deliveryTime: 18, deliveryFee: '2,600₭',
    badge: 'Popular', promo: '25% off delivery fee',
    menu: [
      { id: 1, name: 'Iced Americano', price: '3,500₭', emoji: '☕' },
      { id: 2, name: 'Croissant', price: '5,500₭', emoji: '🥐' },
      { id: 3, name: 'Latte', price: '4,200₭', emoji: '🍵' },
    ]
  },
  {
    id: 2, name: 'DAY ONE - BKK Noodles', logo: '🍀', color: '#166534', rating: 4.5,
    reviews: 375, type: 'Noodles', deliveryTime: 27, deliveryFee: '2,500₭',
    badge: null, promo: '20% off Mee Pok',
    menu: [
      { id: 1, name: 'Mee Pok Dry', price: '8,000₭', emoji: '🍜' },
      { id: 2, name: 'Wonton Soup', price: '9,000₭', emoji: '🥟' },
      { id: 3, name: 'Iced Tea', price: '2,500₭', emoji: '🧋' },
    ]
  },
  {
    id: 3, name: 'KOI Thé', logo: '🧋', color: '#1c1c1c', rating: 4.5,
    reviews: 189, type: 'Drinks', deliveryTime: 16, deliveryFee: null,
    badge: '✓', promo: null,
    menu: [
      { id: 1, name: 'Brown Sugar Boba', price: '7,500₭', emoji: '🧋' },
      { id: 2, name: 'Matcha Latte', price: '8,000₭', emoji: '🍵' },
      { id: 3, name: 'Taro Milk Tea', price: '7,000₭', emoji: '🫧' },
    ]
  },
  {
    id: 4, name: 'Steak House', logo: '🥩', color: '#7c2d12', rating: 4.6,
    reviews: 334, type: 'Western', deliveryTime: 27, deliveryFee: '2,600₭',
    badge: '✓', promo: null,
    menu: [
      { id: 1, name: 'Ribeye Steak', price: '35,000₭', emoji: '🥩' },
      { id: 2, name: 'French Fries', price: '8,000₭', emoji: '🍟' },
      { id: 3, name: 'Caesar Salad', price: '12,000₭', emoji: '🥗' },
    ]
  },
  {
    id: 5, name: 'TUBE COFFEE', logo: '🟡', color: '#854d0e', rating: 4.7,
    reviews: 57, type: 'Coffee', deliveryTime: 17, deliveryFee: '2,000₭',
    badge: '✓', promo: null,
    menu: [
      { id: 1, name: 'Tube Latte', price: '4,500₭', emoji: '☕' },
      { id: 2, name: 'Cold Brew', price: '5,000₭', emoji: '🥤' },
      { id: 3, name: 'Banana Cake', price: '6,000₭', emoji: '🍰' },
    ]
  },
  {
    id: 6, name: 'Gorkha Palace', logo: '🍛', color: '#44403c', rating: 4.6,
    reviews: 100, type: 'Indian', deliveryTime: 39, deliveryFee: '1,400₭',
    badge: '✓', promo: 'Free item promo available',
    menu: [
      { id: 1, name: 'Butter Chicken', price: '18,000₭', emoji: '🍛' },
      { id: 2, name: 'Garlic Naan', price: '4,000₭', emoji: '🫓' },
      { id: 3, name: 'Mango Lassi', price: '5,500₭', emoji: '🥛' },
    ]
  },
])

const mealSets = [
  { id: 1, name: 'Daily Roast Set', price: '8,000₭', oldPrice: '10,000₭', emoji: '🍞', color: '#fef08a' },
  { id: 2, name: 'Rice Combo', price: '8,000₭', oldPrice: '10,000₭', emoji: '🍱', color: '#d1fae5' },
  { id: 3, name: 'Croissant Meal', price: '9,000₭', oldPrice: '12,000₭', emoji: '🥐', color: '#fde68a' },
  { id: 4, name: 'Noodle Box', price: '8,500₭', oldPrice: '11,000₭', emoji: '🍜', color: '#fecaca' },
]

const filteredRestaurants = computed(() => {
  return restaurants.value.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchCat = selectedCategory.value === 'all' ||
      r.type.toLowerCase().includes(selectedCategory.value)
    return matchSearch && matchCat
  })
})

function openRestaurant(r: any) {
  selectedRestaurant.value = r
}

function addToCart(item: any) {
  cartToast.value = true
  setTimeout(() => { cartToast.value = false }, 2000)
}
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; }

.food-view {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f5f5f5;
  min-height: 100vh;
  max-width: 430px;
  margin: 0 auto;
  position: relative;
}

/* Header */
.grab-header {
  background: linear-gradient(160deg, #00B14F 0%, #009940 100%);
  padding: 48px 16px 20px;
  border-radius: 0 0 24px 24px;
}
.header-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.back-btn, .icon-btn {
  background: rgba(255,255,255,0.2);
  border: none;
  border-radius: 50%;
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  color: white; cursor: pointer;
}
.location-block { flex: 1; }
.deliver-to { font-size: 11px; color: rgba(255,255,255,0.75); display: block; }
.location-name {
  font-size: 15px; font-weight: 700; color: white;
  display: flex; align-items: center; gap: 2px;
}
.header-actions { display: flex; gap: 8px; }
.cart-btn { position: relative; }

.search-bar {
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  margin-bottom: 14px;
}
.search-bar input {
  border: none; outline: none; flex: 1;
  font-size: 14px; color: #333;
  background: transparent;
}

.hot-deals-banner {
  background: rgba(0,0,0,0.2);
  border-radius: 14px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.banner-title { font-size: 18px; font-weight: 800; color: white; }
.banner-sub { font-size: 12px; color: rgba(255,255,255,0.85); margin-top: 2px; }
.banner-icon { font-size: 36px; }

/* Tabs */
.tabs-row {
  display: flex;
  background: white;
  padding: 10px 16px;
  gap: 10px;
  border-bottom: 1px solid #eee;
}
.tab-btn {
  flex: 1;
  padding: 9px 0;
  border-radius: 20px;
  border: 1.5px solid #ddd;
  background: white;
  font-size: 13px;
  font-weight: 600;
  color: #555;
  cursor: pointer;
  transition: all .2s;
}
.tab-btn.active {
  background: #00B14F;
  border-color: #00B14F;
  color: white;
}

/* Body */
.food-body { padding: 0 0 100px; }

/* Categories */
.categories-scroll {
  display: flex;
  overflow-x: auto;
  gap: 16px;
  padding: 16px;
  scrollbar-width: none;
}
.categories-scroll::-webkit-scrollbar { display: none; }
.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  flex-shrink: 0;
}
.cat-img {
  width: 60px; height: 60px;
  background: white;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 26px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform .2s;
  border: 2px solid transparent;
}
.category-item.selected .cat-img {
  border-color: #00B14F;
  transform: scale(1.08);
}
.cat-label { font-size: 11px; color: #444; font-weight: 500; white-space: nowrap; }

/* Promo cards */
.promo-scroll {
  display: flex;
  gap: 12px;
  padding: 0 16px 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.promo-scroll::-webkit-scrollbar { display: none; }
.promo-card {
  min-width: 140px;
  background: white;
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  flex-shrink: 0;
}
.promo-local { border-left: 3px solid #00B14F; }
.promo-exclusive { border-left: 3px solid #FF6B00; }
.promo-deals { border-left: 3px solid #E63946; }
.promo-icon { font-size: 24px; margin-bottom: 6px; }
.promo-badge {
  font-size: 10px; font-weight: 700;
  background: #FF6B00; color: white;
  border-radius: 4px; padding: 2px 6px;
  display: inline-block; margin-bottom: 6px;
}
.promo-title { font-size: 13px; font-weight: 700; color: #111; }
.promo-sub { font-size: 11px; color: #888; margin-top: 2px; }

/* Filters */
.filters-row {
  display: flex;
  gap: 8px;
  padding: 0 16px 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.filters-row::-webkit-scrollbar { display: none; }
.filter-chip {
  display: flex; align-items: center; gap: 5px;
  padding: 7px 14px;
  border-radius: 20px;
  border: 1.5px solid #ddd;
  background: white;
  font-size: 13px;
  color: #444;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}
.filter-chip.active-filter {
  background: #e8f9ef;
  border-color: #00B14F;
  color: #00B14F;
}

/* Section header */
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 10px;
}
.section-title { font-size: 16px; font-weight: 700; color: #111; }
.section-sub { font-size: 12px; color: #888; padding: 0 16px 12px; }
.see-all {
  width: 28px; height: 28px;
  background: #f0f0f0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  display: flex; align-items: center; justify-content: center;
}

/* Promo banners */
.promo-banner-scroll {
  display: flex;
  gap: 12px;
  padding: 0 16px 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.promo-banner-scroll::-webkit-scrollbar { display: none; }
.promo-banner {
  min-width: 200px; height: 110px;
  border-radius: 14px;
  flex-shrink: 0;
  display: flex; align-items: flex-end;
  padding: 14px;
  overflow: hidden;
}
.promo-percent { font-size: 22px; font-weight: 900; color: #FFD700; }
.promo-brand { font-size: 12px; color: rgba(255,255,255,0.85); margin-top: 2px; }

/* Restaurant cards */
.restaurants-scroll {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0 0 8px;
}
.restaurant-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background .15s;
}
.restaurant-card:active { background: #f9f9f9; }
.rest-img {
  width: 70px; height: 70px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 30px;
  flex-shrink: 0;
  position: relative;
}
.rest-badge {
  position: absolute;
  top: -4px; right: -4px;
  background: #00B14F;
  color: white;
  font-size: 9px;
  font-weight: 700;
  padding: 2px 5px;
  border-radius: 6px;
}
.rest-info { flex: 1; }
.rest-name { font-size: 14px; font-weight: 700; color: #111; margin-bottom: 3px; }
.rest-meta { font-size: 12px; color: #666; display: flex; gap: 4px; align-items: center; }
.star { color: #F59E0B; font-weight: 600; }
.dot { color: #ccc; }
.rest-delivery {
  display: flex; gap: 8px; align-items: center;
  margin-top: 4px;
}
.delivery-tag {
  font-size: 11px; color: #00B14F; font-weight: 600;
  background: #e8f9ef; padding: 2px 8px; border-radius: 6px;
}
.delivery-fee { font-size: 11px; color: #aaa; }
.rest-promo {
  font-size: 11px; color: #FF6B00;
  margin-top: 4px;
  display: flex; gap: 4px; align-items: center;
}
.promo-tag {
  background: #FF6B00; color: white;
  font-size: 9px; font-weight: 700;
  padding: 1px 4px; border-radius: 3px;
}

/* Meal cards */
.meal-scroll {
  display: flex;
  gap: 12px;
  padding: 0 16px 20px;
  overflow-x: auto;
  scrollbar-width: none;
}
.meal-scroll::-webkit-scrollbar { display: none; }
.meal-card {
  min-width: 130px;
  background: white;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  flex-shrink: 0;
}
.meal-img {
  height: 100px;
  display: flex; align-items: center; justify-content: center;
  font-size: 40px;
  position: relative;
}
.add-btn {
  position: absolute; bottom: 8px; right: 8px;
  width: 28px; height: 28px;
  background: #00B14F; color: white;
  border: none; border-radius: 50%;
  font-size: 18px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 6px rgba(0,177,79,0.4);
}
.meal-info { padding: 10px; }
.meal-name { font-size: 12px; font-weight: 600; color: #111; margin-bottom: 4px; }
.current-price { font-size: 13px; font-weight: 700; color: #00B14F; }
.old-price { font-size: 11px; color: #aaa; margin-left: 6px; }

/* Modal */
.restaurant-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-end;
}
.modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.5);
}
.modal-content {
  position: relative;
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-height: 85vh;
  overflow-y: auto;
  z-index: 1;
}
.modal-header {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-radius: 20px 20px 0 0;
}
.modal-back {
  position: absolute;
  top: 16px; left: 16px;
  background: rgba(0,0,0,0.3);
  border: none; border-radius: 50%;
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
}
.modal-logo { font-size: 56px; }
.modal-body { padding: 20px; }
.modal-name { font-size: 20px; font-weight: 800; color: #111; margin-bottom: 6px; }
.modal-rating-row {
  display: flex; gap: 6px; align-items: center;
  font-size: 13px; color: #666;
  margin-bottom: 12px;
}
.modal-star { color: #F59E0B; font-weight: 700; }
.modal-delivery-info {
  display: flex; gap: 8px; flex-wrap: wrap;
  margin-bottom: 14px;
}
.info-chip {
  font-size: 12px; padding: 5px 12px;
  background: #f5f5f5; border-radius: 20px;
  color: #444;
}
.info-chip.verified { background: #e8f9ef; color: #00B14F; font-weight: 600; }
.modal-promo-box {
  display: flex; gap: 10px; align-items: flex-start;
  background: #fff8f0; border-radius: 12px;
  padding: 12px; margin-bottom: 20px;
  border: 1px solid #fde68a;
}
.promo-text { font-size: 13px; font-weight: 600; color: #92400e; }
.promo-sub-text { font-size: 11px; color: #b45309; margin-top: 2px; }

.menu-section-title { font-size: 15px; font-weight: 700; color: #111; margin-bottom: 12px; }
.menu-items { display: flex; flex-direction: column; gap: 12px; }
.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #fafafa;
  border-radius: 12px;
}
.menu-item-img { font-size: 32px; }
.menu-item-info { flex: 1; }
.menu-item-name { font-size: 14px; font-weight: 600; color: #111; }
.menu-item-price { font-size: 13px; color: #00B14F; font-weight: 700; margin-top: 2px; }
.menu-add-btn {
  width: 32px; height: 32px;
  background: #00B14F; color: white;
  border: none; border-radius: 50%;
  font-size: 20px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 6px rgba(0,177,79,0.4);
  transition: transform .15s;
}
.menu-add-btn:active { transform: scale(0.92); }

/* Transitions */
.slide-up-enter-active, .slide-up-leave-active { transition: all .3s ease; }
.slide-up-enter-from { opacity: 0; transform: translateY(100px); }
.slide-up-leave-to { opacity: 0; transform: translateY(100px); }
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* Cart toast */
.cart-toast {
  position: fixed;
  bottom: 24px; left: 50%;
  transform: translateX(-50%);
  background: #111;
  color: white;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  z-index: 2000;
}
</style>
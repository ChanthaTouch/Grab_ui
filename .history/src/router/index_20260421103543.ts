import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// We'll create placeholder pages for the other tabs
const routes = [
  { 
    path: '/', 
    name: 'Home', 
    component: HomeView 
  },
  { 
    path: '/orders', 
    name: 'Orders', 
    component: () => import('../views/OrdersView.vue') 
  },
  { 
    path: '/wallet', 
    name: 'Wallet', 
    component: () => import('../views/WalletView.vue') 
  },
  { 
    path: '/inbox', 
    name: 'Inbox', 
    component: () => import('../views/InboxView.vue') 
  },
  { 
    path: '/profile', 
    name: 'Profile', 
    component: () => import('../views/ProfileView.vue') 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
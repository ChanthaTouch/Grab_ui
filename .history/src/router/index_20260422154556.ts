import { createRouter, createWebHistory } from 'vue-router'
import HomeView      from '../views/HomeView.vue'
import FoodView      from '../views/FoodView.vue'
import RideView      from '../views/RideView.vue'
import DeliveryView  from '../views/DeliveryView.vue'
import MartView      from '../views/MartView.vue'
import OrdersView    from '../views/OrdersView.vue'
import WalletView    from '../views/WalletView.vue'
import InboxView     from '../views/InboxView.vue'
import ProfileView   from '../views/ProfileView.vue'
import DashboardView from '../views/DashboardView.vue'
import LoginView     from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // ── Public route (no auth needed) ──
    { path: '/login',      component: LoginView,     meta: { public: true } },

    // ── Protected routes ───────────────
    { path: '/',           component: HomeView      },
    { path: '/food',       component: FoodView      },
    { path: '/ride',       component: RideView      },
    { path: '/delivery',   component: DeliveryView  },
    { path: '/mart',       component: MartView      },
    { path: '/orders',     component: OrdersView    },
    { path: '/wallet',     component: WalletView    },
    { path: '/inbox',      component: InboxView     },
    { path: '/profile',    component: ProfileView   },
    { path: '/dashboard',  component: DashboardView },
  ],
})

// ── Navigation Guard: redirect to /login if not authenticated ──────────────
router.beforeEach((to) => {
  const isPublic = to.meta.public === true
  const loggedIn = !!localStorage.getItem('grab_user')

  if (!isPublic && !loggedIn) {
    return { path: '/login' }
  }

  // Already logged in → skip login page, go to dashboard
  if (to.path === '/login' && loggedIn) {
    return { path: '/dashboard' }
  }
})

export default router
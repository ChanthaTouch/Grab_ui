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
import AdminLayout    from '../layouts/AdminLayout.vue'
import AdminOverview  from '../views/admin/OverviewView.vue'
import AdminUsers     from '../views/admin/UsersView.vue'
import AdminServices  from '../views/admin/ServicesView.vue'
import AdminPayments  from '../views/admin/PaymentsView.vue'
import AdminOrders    from '../views/admin/OrdersView.vue'
import AdminReports   from '../views/admin/ReportsView.vue'
import AdminSettings  from '../views/admin/SettingsView.vue'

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
    // ── Admin routes (require admin role) ─────────────────────────────────
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAdmin: true },
      children: [
        { path: '',           component: AdminOverview },
        { path: 'users',      component: AdminUsers },
        { path: 'services',   component: AdminServices },
        { path: 'payments',   component: AdminPayments },
        { path: 'orders',     component: AdminOrders },
        { path: 'reports',    component: AdminReports },
        { path: 'settings',   component: AdminSettings },
      ],
    },
  ],
})

// ── Navigation Guard: redirect to /login if not authenticated ──────────────
router.beforeEach((to) => {
  const isPublic = to.meta.public === true
  const loggedIn = !!localStorage.getItem('grab_user')
  const userRole = localStorage.getItem('grab_user_role') || 'user'

  if (!isPublic && !loggedIn) {
    return { path: '/login' }
  }

  // Already logged in → skip login page, go to dashboard
  if (to.path === '/login' && loggedIn) {
    return { path: '/dashboard' }
  }

  // If route requires admin, ensure user has admin role
  if (to.meta.requiresAdmin && userRole !== 'superadmin') {
    // send non-admin users back to dashboard
    return { path: '/dashboard' }
  }
})

export default router
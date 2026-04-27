import { createRouter, createWebHistory } from 'vue-router'

// ── Public views ─────────────────────────────────────────────
import HomeView     from '../views/HomeView.vue'
import FoodView     from '../views/FoodView.vue'
import RideView     from '../views/RideView.vue'
import DeliveryView from '../views/DeliveryView.vue'
import MartView     from '../views/MartView.vue'
import OrdersView   from '../views/OrdersView.vue'
import WalletView   from '../views/WalletView.vue'
import InboxView    from '../views/InboxView.vue'
import ProfileView  from '../views/ProfileView.vue'
import DashboardView from '../views/DashboardView.vue'
import LoginView    from '../views/LoginView.vue'

// ── Admin layout + views ──────────────────────────────────────
import AdminLayout    from '../layouts/AdminLayout.vue'
import AdminOverview  from '../views/admin/OverviewView.vue'
import AdminUsers     from '../views/admin/UsersView.vue'
import AdminServices  from '../views/admin/ServicesView.vue'
import AdminPayments  from '../views/admin/PaymentsView.vue'
import AdminOrders    from '../views/admin/OrdersView.vue'
import AdminReports   from '../views/admin/ReportsView.vue'
import AdminSettings  from '../views/admin/SettingsView.vue'

// ── Super Admin view ──────────────────────────────────────────
import SuperAdminView from '../views/SuperAdminView.vue'

// ─────────────────────────────────────────────────────────────

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    // ── Public ──────────────────────────────────────────────
    { path: '/login', component: LoginView, meta: { public: true } },

    // ── User (protected) ────────────────────────────────────
    { path: '/',          component: HomeView     },
    { path: '/food',      component: FoodView     },
    { path: '/ride',      component: RideView     },
    { path: '/delivery',  component: DeliveryView },
    { path: '/mart',      component: MartView     },
    { path: '/orders',    component: OrdersView   },
    { path: '/wallet',    component: WalletView   },
    { path: '/inbox',     component: InboxView    },
    { path: '/profile',   component: ProfileView  },
    { path: '/dashboard', component: DashboardView },

    // ── Admin (role: admin | super_admin) ───────────────────
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAdmin: true },
      children: [
        { path: '',          component: AdminOverview, meta: { requiresAdmin: true } },
        { path: 'orders',    component: AdminOrders,   meta: { requiresAdmin: true } },
        { path: 'users',     component: AdminUsers,    meta: { requiresAdmin: true } },
        { path: 'services',  component: AdminServices, meta: { requiresAdmin: true } },
        { path: 'payments',  component: AdminPayments, meta: { requiresAdmin: true } },
        { path: 'reports',   component: AdminReports,  meta: { requiresAdmin: true } },
        { path: 'settings',  component: AdminSettings, meta: { requiresAdmin: true } },
      ],
    },

    // ── Super Admin (role: super_admin only) ─────────────────
    {
      path: '/super-admin',
      component: SuperAdminView,
      meta: { requiresSuperAdmin: true },
    },

    // ── Catch-all → login ────────────────────────────────────
    { path: '/:pathMatch(.*)*', redirect: '/login' },
  ],
})

// ─────────────────────────────────────────────────────────────
// Navigation Guard
// ─────────────────────────────────────────────────────────────
router.beforeEach((to) => {
  const isPublic       = to.meta.public === true
  const raw            = localStorage.getItem('grab_user')
  const user           = raw ? JSON.parse(raw) : null
  const loggedIn       = !!user
  const role: string   = user?.role ?? ''          // 'user' | 'admin' | 'super_admin'

  // 1. Not logged in → redirect to /login (except public pages)
  if (!isPublic && !loggedIn) {
    return { path: '/login' }
  }

  // 2. Already logged in and trying to open /login → redirect by role
  if (isPublic && loggedIn) {
    return roleRedirect(role)
  }

  // 3. Admin-only routes (admin + super_admin can access)
  if (to.meta.requiresAdmin) {
    if (role !== 'admin' && role !== 'super_admin') {
      return { path: '/' }
    }
  }

  // 4. Super-admin-only routes
  if (to.meta.requiresSuperAdmin) {
    if (role !== 'super_admin') {
      return { path: role === 'admin' ? '/admin' : '/' }
    }
  }
})

/** Redirect to the correct home page based on role */
function roleRedirect(role: string) {
  if (role === 'super_admin') return { path: '/super-admin' }
  if (role === 'admin')       return { path: '/admin' }
  return { path: '/' }
}

export default router
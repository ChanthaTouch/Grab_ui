import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

// ── Types ────────────────────────────────────────────────────
export type UserRole = 'user' | 'admin' | 'super_admin'

export interface GrabUser {
  id:       string
  name:     string
  email:    string
  role:     UserRole
  avatar?:  string
}

// ── Store ─────────────────────────────────────────────────────
export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()

  // ── State ──────────────────────────────────────────────────
  const user = ref<GrabUser | null>(
    JSON.parse(localStorage.getItem('grab_user') ?? 'null')
  )

  // ── Getters ────────────────────────────────────────────────
  const isLoggedIn     = computed(() => !!user.value)
  const isAdmin        = computed(() => user.value?.role === 'admin' || user.value?.role === 'super_admin')
  const isSuperAdmin   = computed(() => user.value?.role === 'super_admin')
  const currentRole    = computed(() => user.value?.role ?? null)

  // ── Actions ────────────────────────────────────────────────

  /**
   * Login — in production replace the mock check with a real API call.
   * Persists user to localStorage so the router guard can read it.
   */
  async function login(email: string, password: string): Promise<boolean> {
    // ── MOCK credentials (replace with real API) ──
    const mockUsers: GrabUser[] = [
      { id: '1', name: 'Super Admin',    email: 'superadmin@grab.com', role: 'super_admin' },
      { id: '2', name: 'Admin User',     email: 'admin@grab.com',      role: 'admin'       },
      { id: '3', name: 'Regular User',   email: 'user@grab.com',       role: 'user'        },
    ]

    const found = mockUsers.find(u => u.email === email)
    if (!found || password.length < 4) return false  // basic check

    user.value = found
    localStorage.setItem('grab_user', JSON.stringify(found))

    // Redirect by role
    await router.push(roleHome(found.role))
    return true
  }

  function logout() {
    user.value = null
    localStorage.removeItem('grab_user')
    router.push('/login')
  }

  /** Update the logged-in user's details (e.g. after profile edit) */
  function updateUser(patch: Partial<GrabUser>) {
    if (!user.value) return
    user.value = { ...user.value, ...patch }
    localStorage.setItem('grab_user', JSON.stringify(user.value))
  }

  return {
    user,
    isLoggedIn,
    isAdmin,
    isSuperAdmin,
    currentRole,
    login,
    logout,
    updateUser,
  }
})

// ── Helpers ──────────────────────────────────────────────────
function roleHome(role: UserRole): string {
  if (role === 'super_admin') return '/super-admin'
  if (role === 'admin')       return '/admin'
  return '/'
}
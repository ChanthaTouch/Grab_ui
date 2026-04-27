import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type UserRole = 'customer' | 'driver' | 'merchant' | 'business'

export interface GrabUser {
  email: string
  name:  string
  role:  UserRole
}

export const useAuthStore = defineStore('auth', () => {

  // ── State ────────────────────────────────────────────────────────────────
  const user = ref<GrabUser | null>(
    JSON.parse(localStorage.getItem('grab_user') ?? 'null')
  )

  // ── Getters ──────────────────────────────────────────────────────────────
  const isLoggedIn = computed(() => !!user.value)
  const role       = computed(() => user.value?.role ?? null)

  // ── Actions ──────────────────────────────────────────────────────────────
  function login(userData: GrabUser) {
    user.value = userData
    localStorage.setItem('grab_user', JSON.stringify(userData))
  }

  function logout() {
    user.value = null
    localStorage.removeItem('grab_user')
  }

  return { user, isLoggedIn, role, login, logout }
})
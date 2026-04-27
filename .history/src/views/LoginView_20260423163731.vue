<template>
  <div class="min-h-screen bg-gray-950 flex items-center justify-center px-4 font-sans">

    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
    </div>

    <div class="relative w-full max-w-sm">

      <!-- Logo -->
      <div class="flex flex-col items-center mb-8">
        <div class="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center
                    shadow-2xl shadow-green-500/40 mb-4">
          <span class="text-white font-black text-3xl">G</span>
        </div>
        <h1 class="text-white font-black text-2xl tracking-tight">Grab</h1>
        <p class="text-gray-500 text-sm mt-1">Sign in to your account</p>
      </div>

      <!-- Card -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">

        <!-- Error alert -->
        <transition
          enter-active-class="transition-all duration-200"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-150"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div
            v-if="errorMsg"
            class="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30
                   text-red-400 text-sm font-medium px-4 py-3 rounded-xl mb-5"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" class="shrink-0">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {{ errorMsg }}
          </div>
        </transition>

        <!-- Email -->
        <div class="mb-4">
          <label class="block text-gray-400 text-xs font-semibold uppercase
                        tracking-wider mb-1.5">
            Email
          </label>
          <div class="relative">
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </span>
            <input
              v-model="email"
              type="email"
              placeholder="you@grab.com"
              autocomplete="email"
              @keyup.enter="handleLogin"
              :disabled="loading"
              class="w-full bg-gray-800 border border-gray-700 text-white text-sm
                     pl-10 pr-4 py-3 rounded-xl outline-none transition-all
                     placeholder-gray-600 disabled:opacity-50
                     focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
            />
          </div>
        </div>

        <!-- Password -->
        <div class="mb-6">
          <div class="flex items-center justify-between mb-1.5">
            <label class="text-gray-400 text-xs font-semibold uppercase tracking-wider">
              Password
            </label>
            <button class="text-green-400 text-xs font-medium hover:text-green-300 transition-colors">
              Forgot password?
            </button>
          </div>
          <div class="relative">
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
            </span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              @keyup.enter="handleLogin"
              :disabled="loading"
              class="w-full bg-gray-800 border border-gray-700 text-white text-sm
                     pl-10 pr-10 py-3 rounded-xl outline-none transition-all
                     placeholder-gray-600 disabled:opacity-50
                     focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
            />
            <button
              @click="showPassword = !showPassword"
              type="button"
              class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500
                     hover:text-gray-300 transition-colors"
            >
              <svg v-if="!showPassword" width="15" height="15" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg v-else width="15" height="15" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94
                         M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19
                         M1 1l22 22"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Login Button -->
        <button
          @click="handleLogin"
          :disabled="loading || !email || !password"
          class="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200
                 flex items-center justify-center gap-2
                 disabled:opacity-40 disabled:cursor-not-allowed
                 bg-green-500 hover:bg-green-400 active:scale-[.98] text-white
                 shadow-lg shadow-green-500/20"
        >
          <svg
            v-if="loading"
            class="animate-spin"
            width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21 12a9 9 0 11-6.219-8.56" stroke-linecap="round"/>
          </svg>
          <span>{{ loading ? 'Signing in…' : 'Sign In' }}</span>
        </button>

        <!-- Divider -->
        <div class="flex items-center gap-3 my-5">
          <div class="flex-1 h-px bg-gray-800"></div>
          <span class="text-gray-600 text-xs">demo accounts</span>
          <div class="flex-1 h-px bg-gray-800"></div>
        </div>

        <!-- Quick fill demo accounts -->
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="demo in demoAccounts"
            :key="demo.role"
            @click="fillDemo(demo)"
            :disabled="loading"
            class="flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl
                   border transition-all duration-150 disabled:opacity-40
                   hover:scale-[1.02] active:scale-[.98]"
            :class="demo.style"
          >
            <span class="text-lg leading-none">{{ demo.icon }}</span>
            <span class="text-[10px] font-semibold leading-tight text-center">{{ demo.label }}</span>
          </button>
        </div>

      </div>

      <!-- Footer -->
      <p class="text-center text-gray-600 text-xs mt-6">
        © {{ new Date().getFullYear() }} Grab. All rights reserved.
      </p>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router   = useRouter()
const email    = ref('')
const password = ref('')
const loading  = ref(false)
const errorMsg = ref('')
const showPassword = ref(false)

// Demo quick-fill accounts matching Auth.ts mock users
const demoAccounts = [
  {
    role: 'user',
    icon: '👤',
    label: 'User',
    email: 'user@grab.com',
    password: 'pass1234',
    style: 'border-gray-700 bg-gray-800/50 text-gray-300 hover:border-gray-500',
  },
  {
    role: 'admin',
    icon: '🛡️',
    label: 'Admin',
    email: 'admin@grab.com',
    password: 'pass1234',
    style: 'border-blue-500/30 bg-blue-500/5 text-blue-400 hover:border-blue-400/50',
  },
  {
    role: 'super_admin',
    icon: '👑',
    label: 'Super Admin',
    email: 'superadmin@grab.com',
    password: 'pass1234',
    style: 'border-purple-500/30 bg-purple-500/5 text-purple-400 hover:border-purple-400/50',
  },
]

function fillDemo(demo: typeof demoAccounts[0]) {
  email.value    = demo.email
  password.value = demo.password
  errorMsg.value = ''
}

async function handleLogin() {
  if (!email.value || !password.value) return
  if (password.value.length < 4) {
    errorMsg.value = 'Password must be at least 4 characters.'
    return
  }

  loading.value  = true
  errorMsg.value = ''

  try {
    // ── Mock users (mirrors Auth.ts) ──────────────────────────
    const mockUsers = [
      { id: '1', name: 'Super Admin',  email: 'superadmin@grab.com', role: 'super_admin' },
      { id: '2', name: 'Admin User',   email: 'admin@grab.com',      role: 'admin'       },
      { id: '3', name: 'Regular User', email: 'user@grab.com',       role: 'user'        },
    ]

    // Simulate network delay
    await new Promise(r => setTimeout(r, 800))

    const found = mockUsers.find(u => u.email === email.value.trim().toLowerCase())

    if (!found) {
      errorMsg.value = 'No account found with that email.'
      return
    }

    // Save to localStorage (router guard reads this)
    localStorage.setItem('grab_user', JSON.stringify(found))

    // Redirect by role
    const dest =
      found.role === 'super_admin' ? '/super-admin' :
      found.role === 'admin'       ? '/admin'        : '/'

    router.push(dest)

  } catch {
    errorMsg.value = 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
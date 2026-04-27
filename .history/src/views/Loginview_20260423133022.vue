<template>
  <div class="login-page">

    <!-- Animated background blobs -->
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>

    <div class="login-container">

      <!-- Logo -->
      <div class="logo-wrap">
        <div class="logo-icon">🟢</div>
        <h1 class="logo-text">grab</h1>
      </div>
      <p class="tagline">Get going with Grab</p>

      <!-- Role Selector -->
      <div class="role-section">
        <p class="role-label">Login as</p>
        <div class="role-grid">
          <button
            v-for="r in roles"
            :key="r.key"
            class="role-card"
            :class="{ 'role-card-active': selectedRole === r.key }"
            @click="selectedRole = r.key"
          >
            <span class="role-emoji">{{ r.icon }}</span>
            <span class="role-name">{{ r.label }}</span>
            <div class="role-check" v-if="selectedRole === r.key">✓</div>
          </button>
        </div>
      </div>

      <!-- Login Form -->
      <div class="form-section">
        <div class="input-group">
          <label class="input-label">Email</label>
          <div class="input-wrap">
            <span class="input-icon">✉️</span>
            <input
              v-model="email"
              type="email"
              class="input-field"
              placeholder="your@email.com"
              @keyup.enter="handleLogin"
            />
          </div>
        </div>

        <div class="input-group">
          <label class="input-label">Password</label>
          <div class="input-wrap">
            <span class="input-icon">🔒</span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="input-field"
              placeholder="••••••••"
              @keyup.enter="handleLogin"
            />
            <button class="eye-btn" @click="showPassword = !showPassword" type="button">
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>

        <!-- Error message -->
        <div class="error-msg" v-if="errorMsg">
          ⚠️ {{ errorMsg }}
        </div>

        <!-- Forgot password -->
        <div class="forgot-wrap">
          <button class="forgot-btn" type="button">Forgot password?</button>
        </div>

        <!-- Login Button -->
        <button
          class="login-btn"
          :class="{ 'login-btn-loading': isLoading }"
          :disabled="isLoading"
          @click="handleLogin"
        >
          <span v-if="!isLoading">Sign In as {{ currentRoleLabel }} {{ currentRoleIcon }}</span>
          <span v-else class="spinner"></span>
        </button>

        <!-- Divider -->
        <div class="divider">
          <span class="divider-line"></span>
          <span class="divider-text">or continue with</span>
          <span class="divider-line"></span>
        </div>

        <!-- Social Login -->
        <div class="social-row">
          <button class="social-btn">🌐 Google</button>
          <button class="social-btn">📘 Facebook</button>
        </div>
      </div>

      <!-- Sign up -->
      <p class="signup-text">
        Don't have an account?
        <button class="signup-link" type="button">Sign Up</button>
      </p>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ── Mock users (replace with real API call).
// Dev admin credentials (example): admin@grab.com / Admin123!
const mockUsers = [
  { email: 'customer@grab.com', password: '123456', role: 'customer', name: 'Sophea Meas'       },
  { email: 'driver@grab.com',   password: '123456', role: 'driver',   name: 'Dara Keo'          },
  { email: 'merchant@grab.com', password: '123456', role: 'merchant', name: 'Phnom Penh Kitchen' },
  { email: 'business@grab.com', password: '123456', role: 'business', name: 'Mekong Logistics'   },
  { email: 'admin@grab.com',    password: 'Admin123!', role: 'superadmin', name: 'Platform Admin'    },
]

// ── State ──────────────────────────────────────────────────────────────────
const selectedRole  = ref<'customer' | 'driver' | 'merchant' | 'business' | 'superadmin'>('customer')
const email         = ref('')
const password      = ref('')
const showPassword  = ref(false)
const isLoading     = ref(false)
const errorMsg      = ref('')

const roles = [
  { key: 'customer' as const, icon: '👤', label: 'Customer' },
  { key: 'driver'   as const, icon: '🛵', label: 'Driver'   },
  { key: 'merchant' as const, icon: '🍽️', label: 'Merchant' },
  { key: 'business' as const, icon: '📦', label: 'Business' },
  { key: 'superadmin' as const, icon: '🧠', label: 'Admin' },
]

const currentRoleLabel = computed(() => roles.find(r => r.key === selectedRole.value)?.label ?? '')
const currentRoleIcon  = computed(() => roles.find(r => r.key === selectedRole.value)?.icon  ?? '')

// ── Login handler ──────────────────────────────────────────────────────────
async function handleLogin() {
  errorMsg.value = ''

  if (!email.value || !password.value) {
    errorMsg.value = 'Please enter your email and password.'
    return
  }

  isLoading.value = true

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1200))

  const user = mockUsers.find(
    u => u.email === email.value &&
         u.password === password.value &&
         u.role === selectedRole.value
  )

  if (user) {
    // Save to localStorage (simple frontend-only auth)
    localStorage.setItem('grab_user', JSON.stringify(user))
    // store role separately for route guards
    localStorage.setItem('grab_user_role', user.role)
    // redirect admins to admin area
    if (user.role === 'superadmin') {
      router.push('/admin')
    } else {
      router.push('/dashboard')
    }
  } else {
    errorMsg.value = 'Invalid credentials or role mismatch. Try again.'
  }

  isLoading.value = false
}

// Auto-fill demo admin credentials when user selects Admin role
watch(selectedRole, (val) => {
  if (val === 'superadmin') {
    // Only prefill if fields currently empty (so we don't override manual input)
    if (!email.value && !password.value) {
      email.value = 'admin@grab.com'
      password.value = 'Admin123!'
    }
  }
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');

/* ── Page ── */
.login-page {
  font-family: 'Nunito', sans-serif;
  min-height: 100vh;
  background: #f0faf4;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px 48px;
  position: relative;
  overflow: hidden;
}

/* ── Animated blobs ── */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.35;
  animation: drift 8s ease-in-out infinite alternate;
}
.blob-1 { width: 280px; height: 280px; background: #00c853; top: -80px; left: -80px; animation-delay: 0s;   }
.blob-2 { width: 200px; height: 200px; background: #69f0ae; bottom: 40px; right: -60px; animation-delay: 2s; }
.blob-3 { width: 160px; height: 160px; background: #b9f6ca; top: 40%; left: 60%; animation-delay: 4s;       }

@keyframes drift {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(20px, 20px) scale(1.08); }
}

/* ── Container ── */
.login-container {
  width: 100%;
  max-width: 400px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(16px);
  border-radius: 28px;
  padding: 36px 28px 32px;
  box-shadow: 0 8px 40px rgba(0,177,79,0.12), 0 2px 8px rgba(0,0,0,0.06);
  position: relative;
  z-index: 1;
  animation: slideUp 0.5s ease both;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Logo ── */
.logo-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.logo-icon { font-size: 28px; }
.logo-text  {
  font-size: 2rem;
  font-weight: 900;
  color: #00b14f;
  letter-spacing: -2px;
  line-height: 1;
}
.tagline {
  font-size: 0.8rem;
  color: #6b7280;
  font-weight: 600;
  margin-bottom: 24px;
  margin-left: 2px;
}

/* ── Role selector ── */
.role-section  { margin-bottom: 24px; }
.role-label    { font-size: 0.7rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px; }
.role-grid     { display: grid; grid-template-columns: repeat(auto-fit, minmax(72px, 1fr)); gap: 8px; }

.role-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 4px;
  border-radius: 14px;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
}
.role-card:hover { border-color: #86efac; background: #f0fdf4; }
.role-card-active {
  border-color: #00b14f;
  background: #f0fdf4;
  box-shadow: 0 0 0 3px rgba(0,177,79,0.12);
}
.role-emoji { font-size: 1.4rem; }
.role-name  { font-size: 0.6rem; font-weight: 700; color: #374151; }
.role-check {
  position: absolute;
  top: -6px; right: -6px;
  width: 16px; height: 16px;
  background: #00b14f;
  color: white;
  border-radius: 50%;
  font-size: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
}

/* ── Form ── */
.form-section { display: flex; flex-direction: column; gap: 14px; }
.input-group  { display: flex; flex-direction: column; gap: 6px; }
.input-label  { font-size: 0.72rem; font-weight: 800; color: #374151; }

.input-wrap {
  display: flex;
  align-items: center;
  background: #f9fafb;
  border: 1.5px solid #e5e7eb;
  border-radius: 12px;
  padding: 0 12px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.input-wrap:focus-within {
  border-color: #00b14f;
  box-shadow: 0 0 0 3px rgba(0,177,79,0.1);
  background: #fff;
}
.input-icon  { font-size: 1rem; margin-right: 8px; flex-shrink: 0; }
.input-field {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  padding: 12px 0;
  font-size: 0.875rem;
  font-family: 'Nunito', sans-serif;
  font-weight: 600;
  color: #111827;
}
.input-field::placeholder { color: #d1d5db; font-weight: 500; }
.eye-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  padding: 4px;
  flex-shrink: 0;
}

/* Error */
.error-msg {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ef4444;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 10px 12px;
}

/* Forgot */
.forgot-wrap { text-align: right; margin-top: -6px; }
.forgot-btn  { font-size: 0.75rem; font-weight: 700; color: #00b14f; background: none; border: none; cursor: pointer; }
.forgot-btn:hover { text-decoration: underline; }

/* Login button */
.login-btn {
  width: 100%;
  padding: 14px;
  border-radius: 14px;
  border: none;
  background: linear-gradient(135deg, #00c853, #00b14f);
  color: white;
  font-size: 0.9rem;
  font-weight: 900;
  font-family: 'Nunito', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 16px rgba(0,177,79,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
}
.login-btn:hover:not(:disabled) { opacity: 0.92; transform: translateY(-1px); }
.login-btn:active:not(:disabled){ transform: scale(0.98); }
.login-btn:disabled { opacity: 0.7; cursor: not-allowed; }

/* Spinner */
.spinner {
  width: 20px; height: 20px;
  border: 3px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Divider */
.divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 4px 0;
}
.divider-line { flex: 1; height: 1px; background: #e5e7eb; }
.divider-text { font-size: 0.7rem; font-weight: 700; color: #9ca3af; white-space: nowrap; }

/* Social */
.social-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.social-btn {
  padding: 11px;
  border-radius: 12px;
  border: 1.5px solid #e5e7eb;
  background: white;
  font-size: 0.78rem;
  font-weight: 800;
  font-family: 'Nunito', sans-serif;
  color: #374151;
  cursor: pointer;
  transition: all 0.15s;
}
.social-btn:hover { border-color: #00b14f; background: #f0fdf4; }

/* Sign up */
.signup-text {
  text-align: center;
  font-size: 0.78rem;
  font-weight: 600;
  color: #6b7280;
  margin-top: 20px;
}
.signup-link {
  background: none;
  border: none;
  font-size: 0.78rem;
  font-weight: 800;
  color: #00b14f;
  cursor: pointer;
  font-family: 'Nunito', sans-serif;
}
.signup-link:hover { text-decoration: underline; }
</style>
<template>
  <div class="login-page">

    <!-- Animated background blobs -->
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>

    <div class="login-container">

      <!-- Logo -->
      <div class="logo-wrap">
        <div class="logo-icon">🟢</div>
        <h1 class="logo-text">grab</h1>
      </div>
      <p class="tagline">Get going with Grab</p>

      <!-- Role Selector -->
      <div class="role-section">
        <p class="role-label">Login as</p>
        <div class="role-grid">
          <button
            v-for="r in roles"
            :key="r.key"
            class="role-card"
            :class="{ 'role-card-active': selectedRole === r.key }"
            @click="selectedRole = r.key"
          >
            <span class="role-emoji">{{ r.icon }}</span>
            <span class="role-name">{{ r.label }}</span>
            <div class="role-check" v-if="selectedRole === r.key">✓</div>
          </button>
        </div>
      </div>

      <!-- Login Form -->
      <div class="form-section">
        <div class="input-group">
          <label class="input-label">Email</label>
          <div class="input-wrap">
            <span class="input-icon">✉️</span>
            <input
              v-model="email"
              type="email"
              class="input-field"
              placeholder="your@email.com"
              @keyup.enter="handleLogin"
            />
          </div>
        </div>

        <div class="input-group">
          <label class="input-label">Password</label>
          <div class="input-wrap">
            <span class="input-icon">🔒</span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="input-field"
              placeholder="••••••••"
              @keyup.enter="handleLogin"
            />
            <button class="eye-btn" @click="showPassword = !showPassword" type="button">
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>

        <!-- Error message -->
        <div class="error-msg" v-if="errorMsg">
          ⚠️ {{ errorMsg }}
        </div>

        <!-- Forgot password -->
        <div class="forgot-wrap">
          <button class="forgot-btn" type="button">Forgot password?</button>
        </div>

        <!-- Login Button -->
        <button
          class="login-btn"
          :class="{ 'login-btn-loading': isLoading }"
          :disabled="isLoading"
          @click="handleLogin"
        >
          <span v-if="!isLoading">Sign In as {{ currentRoleLabel }} {{ currentRoleIcon }}</span>
          <span v-else class="spinner"></span>
        </button>

        <!-- Divider -->
        <div class="divider">
          <span class="divider-line"></span>
          <span class="divider-text">or continue with</span>
          <span class="divider-line"></span>
        </div>

        <!-- Social Login -->
        <div class="social-row">
          <button class="social-btn">🌐 Google</button>
          <button class="social-btn">📘 Facebook</button>
        </div>
      </div>

      <!-- Sign up -->
      <p class="signup-text">
        Don't have an account?
        <button class="signup-link" type="button">Sign Up</button>
      </p>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ── Mock users (replace with real API call).
// Dev admin credentials (example): admin@grab.com / Admin123!
const mockUsers = [
  { email: 'customer@grab.com', password: '123456', role: 'customer', name: 'Sophea Meas'       },
  { email: 'driver@grab.com',   password: '123456', role: 'driver',   name: 'Dara Keo'          },
  { email: 'merchant@grab.com', password: '123456', role: 'merchant', name: 'Phnom Penh Kitchen' },
  { email: 'business@grab.com', password: '123456', role: 'business', name: 'Mekong Logistics'   },
  { email: 'admin@grab.com',    password: 'Admin123!', role: 'superadmin', name: 'Platform Admin'    },
]

// ── State ──────────────────────────────────────────────────────────────────
const selectedRole  = ref<'customer' | 'driver' | 'merchant' | 'business' | 'superadmin'>('customer')
const email         = ref('')
const password      = ref('')
const showPassword  = ref(false)
const isLoading     = ref(false)
const errorMsg      = ref('')

const roles = [
  { key: 'customer' as const, icon: '👤', label: 'Customer' },
  { key: 'driver'   as const, icon: '🛵', label: 'Driver'   },
  { key: 'merchant' as const, icon: '🍽️', label: 'Merchant' },
  { key: 'business' as const, icon: '📦', label: 'Business' },
  { key: 'superadmin' as const, icon: '🧠', label: 'Admin' },
]

const currentRoleLabel = computed(() => roles.find(r => r.key === selectedRole.value)?.label ?? '')
const currentRoleIcon  = computed(() => roles.find(r => r.key === selectedRole.value)?.icon  ?? '')

// ── Login handler ──────────────────────────────────────────────────────────
async function handleLogin() {
  errorMsg.value = ''

  if (!email.value || !password.value) {
    errorMsg.value = 'Please enter your email and password.'
    return
  }

  isLoading.value = true

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1200))

  const user = mockUsers.find(
    u => u.email === email.value &&
         u.password === password.value &&
         u.role === selectedRole.value
  )

  if (user) {
    // Save to localStorage (simple frontend-only auth)
    localStorage.setItem('grab_user', JSON.stringify(user))
    // store role separately for route guards
    localStorage.setItem('grab_user_role', user.role)
    // redirect admins to admin area
    if (user.role === 'superadmin') {
      router.push('/admin')
    } else {
      router.push('/dashboard')
    }
  } else {
    errorMsg.value = 'Invalid credentials or role mismatch. Try again.'
  }

  isLoading.value = false
}

// Auto-fill demo admin credentials when user selects Admin role
watch(selectedRole, (val) => {
  if (val === 'superadmin') {
    // Only prefill if fields currently empty (so we don't override manual input)
    if (!email.value && !password.value) {
      email.value = 'admin@grab.com'
      password.value = 'Admin123!'
    }
  }
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');

/* ── Page ── */
.login-page {
  font-family: 'Nunito', sans-serif;
  min-height: 100vh;
  background: #f0faf4;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px 48px;
  position: relative;
  overflow: hidden;
}

/* ── Animated blobs ── */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.35;
  animation: drift 8s ease-in-out infinite alternate;
}
.blob-1 { width: 280px; height: 280px; background: #00c853; top: -80px; left: -80px; animation-delay: 0s;   }
.blob-2 { width: 200px; height: 200px; background: #69f0ae; bottom: 40px; right: -60px; animation-delay: 2s; }
.blob-3 { width: 160px; height: 160px; background: #b9f6ca; top: 40%; left: 60%; animation-delay: 4s;       }

@keyframes drift {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(20px, 20px) scale(1.08); }
}

/* ── Container ── */
.login-container {
  width: 100%;
  max-width: 400px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(16px);
  border-radius: 28px;
  padding: 36px 28px 32px;
  box-shadow: 0 8px 40px rgba(0,177,79,0.12), 0 2px 8px rgba(0,0,0,0.06);
  position: relative;
  z-index: 1;
  animation: slideUp 0.5s ease both;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Logo ── */
.logo-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.logo-icon { font-size: 28px; }
.logo-text  {
  font-size: 2rem;
  font-weight: 900;
  color: #00b14f;
  letter-spacing: -2px;
  line-height: 1;
}
.tagline {
  font-size: 0.8rem;
  color: #6b7280;
  font-weight: 600;
  margin-bottom: 24px;
  margin-left: 2px;
}

/* ── Role selector ── */
.role-section  { margin-bottom: 24px; }
.role-label    { font-size: 0.7rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px; }
.role-grid     { display: grid; grid-template-columns: repeat(auto-fit, minmax(72px, 1fr)); gap: 8px; }

.role-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 4px;
  border-radius: 14px;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
}
.role-card:hover { border-color: #86efac; background: #f0fdf4; }
.role-card-active {
  border-color: #00b14f;
  background: #f0fdf4;
  box-shadow: 0 0 0 3px rgba(0,177,79,0.12);
}
.role-emoji { font-size: 1.4rem; }
.role-name  { font-size: 0.6rem; font-weight: 700; color: #374151; }
.role-check {
  position: absolute;
  top: -6px; right: -6px;
  width: 16px; height: 16px;
  background: #00b14f;
  color: white;
  border-radius: 50%;
  font-size: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
}

/* ── Form ── */
.form-section { display: flex; flex-direction: column; gap: 14px; }
.input-group  { display: flex; flex-direction: column; gap: 6px; }
.input-label  { font-size: 0.72rem; font-weight: 800; color: #374151; }

.input-wrap {
  display: flex;
  align-items: center;
  background: #f9fafb;
  border: 1.5px solid #e5e7eb;
  border-radius: 12px;
  padding: 0 12px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.input-wrap:focus-within {
  border-color: #00b14f;
  box-shadow: 0 0 0 3px rgba(0,177,79,0.1);
  background: #fff;
}
.input-icon  { font-size: 1rem; margin-right: 8px; flex-shrink: 0; }
.input-field {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  padding: 12px 0;
  font-size: 0.875rem;
  font-family: 'Nunito', sans-serif;
  font-weight: 600;
  color: #111827;
}
.input-field::placeholder { color: #d1d5db; font-weight: 500; }
.eye-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  padding: 4px;
  flex-shrink: 0;
}

/* Error */
.error-msg {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ef4444;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 10px 12px;
}

/* Forgot */
.forgot-wrap { text-align: right; margin-top: -6px; }
.forgot-btn  { font-size: 0.75rem; font-weight: 700; color: #00b14f; background: none; border: none; cursor: pointer; }
.forgot-btn:hover { text-decoration: underline; }

/* Login button */
.login-btn {
  width: 100%;
  padding: 14px;
  border-radius: 14px;
  border: none;
  background: linear-gradient(135deg, #00c853, #00b14f);
  color: white;
  font-size: 0.9rem;
  font-weight: 900;
  font-family: 'Nunito', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 16px rgba(0,177,79,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
}
.login-btn:hover:not(:disabled) { opacity: 0.92; transform: translateY(-1px); }
.login-btn:active:not(:disabled){ transform: scale(0.98); }
.login-btn:disabled { opacity: 0.7; cursor: not-allowed; }

/* Spinner */
.spinner {
  width: 20px; height: 20px;
  border: 3px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Divider */
.divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 4px 0;
}
.divider-line { flex: 1; height: 1px; background: #e5e7eb; }
.divider-text { font-size: 0.7rem; font-weight: 700; color: #9ca3af; white-space: nowrap; }

/* Social */
.social-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.social-btn {
  padding: 11px;
  border-radius: 12px;
  border: 1.5px solid #e5e7eb;
  background: white;
  font-size: 0.78rem;
  font-weight: 800;
  font-family: 'Nunito', sans-serif;
  color: #374151;
  cursor: pointer;
  transition: all 0.15s;
}
.social-btn:hover { border-color: #00b14f; background: #f0fdf4; }

/* Sign up */
.signup-text {
  text-align: center;
  font-size: 0.78rem;
  font-weight: 600;
  color: #6b7280;
  margin-top: 20px;
}
.signup-link {
  background: none;
  border: none;
  font-size: 0.78rem;
  font-weight: 800;
  color: #00b14f;
  cursor: pointer;
  font-family: 'Nunito', sans-serif;
}
.signup-link:hover { text-decoration: underline; }
</style>
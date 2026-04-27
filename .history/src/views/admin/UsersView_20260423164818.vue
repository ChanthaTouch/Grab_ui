<template>
  <div class="space-y-5">

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h2 class="text-white font-bold text-base">Users Management</h2>
        <p class="text-gray-500 text-xs mt-0.5">{{ filtered.length }} of {{ users.length }} users</p>
      </div>
      <button
        @click="openCreate"
        class="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white
               text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
      >+ Add User</button>
    </div>

    <!-- Search + Filters -->
    <div class="flex flex-col sm:flex-row gap-3">
      <div class="flex-1 flex items-center gap-2 bg-gray-900 border border-gray-800
                  rounded-xl px-3.5 py-2.5">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          v-model="search"
          type="text"
          placeholder="Search name or email…"
          class="flex-1 bg-transparent text-sm text-gray-300 placeholder-gray-600 outline-none"
        />
      </div>
      <select
        v-model="filterRole"
        class="bg-gray-900 border border-gray-800 text-gray-300 text-sm
               px-3.5 py-2.5 rounded-xl outline-none"
      >
        <option value="">All Roles</option>
        <option value="admin">Admin</option>
        <option value="fleet_manager">Fleet Manager</option>
        <option value="finance">Finance Staff</option>
        <option value="operations">Operations Staff</option>
        <option value="merchant">Merchant</option>
        <option value="user">User</option>
      </select>
      <select
        v-model="filterStatus"
        class="bg-gray-900 border border-gray-800 text-gray-300 text-sm
               px-3.5 py-2.5 rounded-xl outline-none"
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>

    <!-- Table -->
    <div class="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-800">
              <th class="text-left text-gray-500 text-xs font-semibold px-5 py-3.5 uppercase tracking-wider">User</th>
              <th class="text-left text-gray-500 text-xs font-semibold px-5 py-3.5 uppercase tracking-wider hidden sm:table-cell">Role</th>
              <th class="text-left text-gray-500 text-xs font-semibold px-5 py-3.5 uppercase tracking-wider hidden md:table-cell">Status</th>
              <th class="text-left text-gray-500 text-xs font-semibold px-5 py-3.5 uppercase tracking-wider hidden lg:table-cell">Joined</th>
              <th class="text-right text-gray-500 text-xs font-semibold px-5 py-3.5 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800">
            <tr
              v-for="u in filtered" :key="u.id"
              class="hover:bg-gray-800/40 transition-colors"
            >
              <td class="px-5 py-3.5">
                <div class="flex items-center gap-3">
                  <div :class="u.avatarBg"
                       class="w-9 h-9 rounded-full flex items-center justify-center
                              text-white text-xs font-bold shrink-0">
                    {{ u.initials }}
                  </div>
                  <div>
                    <p class="text-white text-sm font-medium">{{ u.name }}</p>
                    <p class="text-gray-500 text-xs">{{ u.email }}</p>
                  </div>
                </div>
              </td>
              <td class="px-5 py-3.5 hidden sm:table-cell">
                <span :class="roleColor(u.role)" class="text-xs font-semibold px-2.5 py-1 rounded-full">
                  {{ roleLabel(u.role) }}
                </span>
              </td>
              <td class="px-5 py-3.5 hidden md:table-cell">
                <span :class="u.active
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-gray-700 text-gray-500'"
                  class="text-xs font-semibold px-2.5 py-1 rounded-full">
                  {{ u.active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-gray-500 text-xs hidden lg:table-cell">{{ u.joined }}</td>
              <td class="px-5 py-3.5">
                <div class="flex items-center justify-end gap-2">
                  <button
                    @click="openEdit(u)"
                    class="text-xs text-gray-400 hover:text-white bg-gray-800
                           hover:bg-gray-700 px-3 py-1.5 rounded-lg transition-colors font-medium"
                  >Edit</button>
                  <button
                    @click="toggleActive(u)"
                    :class="u.active
                      ? 'text-red-400 hover:bg-red-500/10'
                      : 'text-green-400 hover:bg-green-500/10'"
                    class="text-xs bg-gray-800 px-3 py-1.5 rounded-lg transition-colors font-medium"
                  >{{ u.active ? 'Disable' : 'Enable' }}</button>
                </div>
              </td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="5" class="px-5 py-12 text-center text-gray-600 text-sm">
                No users match your search.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-between px-5 py-3 border-t border-gray-800">
        <p class="text-gray-600 text-xs">Showing {{ filtered.length }} results</p>
        <div class="flex gap-1">
          <button class="w-8 h-8 rounded-lg bg-gray-800 text-gray-400 text-xs hover:bg-gray-700 transition-colors">‹</button>
          <button class="w-8 h-8 rounded-lg bg-green-500 text-white text-xs font-bold">1</button>
          <button class="w-8 h-8 rounded-lg bg-gray-800 text-gray-400 text-xs hover:bg-gray-700 transition-colors">2</button>
          <button class="w-8 h-8 rounded-lg bg-gray-800 text-gray-400 text-xs hover:bg-gray-700 transition-colors">›</button>
        </div>
      </div>
    </div>

    <!-- Create / Edit Modal -->
    <transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
        <div class="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md shadow-2xl">
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-800">
            <h3 class="text-white font-bold text-base">{{ editTarget ? 'Edit User' : 'Create User' }}</h3>
            <button @click="showModal = false" class="text-gray-500 hover:text-white transition-colors text-lg leading-none">✕</button>
          </div>
          <div class="p-6 space-y-4">
            <div>
              <label class="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-1.5">Full Name</label>
              <input v-model="form.name" placeholder="e.g. Sopheap Kim"
                class="w-full bg-gray-800 border border-gray-700 focus:border-green-500
                       text-white text-sm px-4 py-2.5 rounded-xl outline-none transition-colors placeholder-gray-600" />
            </div>
            <div>
              <label class="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-1.5">Email</label>
              <input v-model="form.email" type="email" placeholder="user@grab.com"
                class="w-full bg-gray-800 border border-gray-700 focus:border-green-500
                       text-white text-sm px-4 py-2.5 rounded-xl outline-none transition-colors placeholder-gray-600" />
            </div>
            <div>
              <label class="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-1.5">Role</label>
              <select v-model="form.role"
                class="w-full bg-gray-800 border border-gray-700 focus:border-green-500
                       text-white text-sm px-4 py-2.5 rounded-xl outline-none transition-colors">
                <option value="">Select role…</option>
                <option value="admin">Admin</option>
                <option value="fleet_manager">Fleet Manager</option>
                <option value="finance">Finance Staff</option>
                <option value="operations">Operations Staff</option>
                <option value="merchant">Merchant</option>
                <option value="user">User</option>
              </select>
            </div>
            <div v-if="!editTarget">
              <label class="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-1.5">Password</label>
              <input v-model="form.password" type="password" placeholder="••••••••"
                class="w-full bg-gray-800 border border-gray-700 focus:border-green-500
                       text-white text-sm px-4 py-2.5 rounded-xl outline-none transition-colors placeholder-gray-600" />
            </div>
            <p v-if="formError" class="text-red-400 text-xs">{{ formError }}</p>
          </div>
          <div class="flex gap-3 px-6 pb-6">
            <button @click="showModal = false"
              class="flex-1 text-sm text-gray-400 bg-gray-800 hover:bg-gray-700
                     py-3 rounded-xl transition-colors font-medium">Cancel</button>
            <button @click="saveUser"
              class="flex-1 text-sm text-white bg-green-500 hover:bg-green-400
                     py-3 rounded-xl transition-colors font-semibold">
              {{ editTarget ? 'Save Changes' : 'Create User' }}
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Toast -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="toast"
        class="fixed bottom-6 right-6 bg-gray-800 border border-gray-700 text-white
               text-sm font-semibold px-5 py-3 rounded-2xl z-[60] shadow-2xl flex items-center gap-2">
        <span class="text-green-400">✓</span> {{ toast }}
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface User {
  id: number; name: string; email: string; initials: string
  avatarBg: string; role: string; active: boolean; joined: string
}

const search = ref('')
const filterRole = ref('')
const filterStatus = ref('')
const showModal = ref(false)
const editTarget = ref<User | null>(null)
const toast = ref('')
const formError = ref('')

const form = ref({ name:'', email:'', role:'', password:'' })

const users = ref<User[]>([
  { id:1, name:'Sarah Chen',   email:'sarah@grab.com',   initials:'SC', avatarBg:'bg-blue-500',   role:'admin',        active:true,  joined:'Mar 2023' },
  { id:2, name:'Mike Torres',  email:'mike@grab.com',    initials:'MT', avatarBg:'bg-green-500',  role:'fleet_manager',active:true,  joined:'Jun 2023' },
  { id:3, name:'Linda Phak',   email:'linda@grab.com',   initials:'LP', avatarBg:'bg-amber-500',  role:'finance',      active:true,  joined:'Aug 2023' },
  { id:4, name:'David Meas',   email:'david@grab.com',   initials:'DM', avatarBg:'bg-red-500',    role:'operations',   active:false, joined:'Oct 2023' },
  { id:5, name:'Sopheap Kim',  email:'sopheap@grab.com', initials:'SK', avatarBg:'bg-teal-500',   role:'merchant',     active:true,  joined:'Dec 2023' },
  { id:6, name:'Dara Sok',     email:'dara@grab.com',    initials:'DS', avatarBg:'bg-purple-500', role:'user',         active:true,  joined:'Jan 2024' },
  { id:7, name:'Ratha Pich',   email:'ratha@grab.com',   initials:'RP', avatarBg:'bg-pink-500',   role:'user',         active:true,  joined:'Feb 2024' },
  { id:8, name:'Vibol Chan',   email:'vibol@grab.com',   initials:'VC', avatarBg:'bg-indigo-500', role:'operations',   active:false, joined:'Mar 2024' },
])

const filtered = computed(() => users.value.filter(u => {
  const q = search.value.toLowerCase()
  const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
  const matchRole   = !filterRole.value   || u.role === filterRole.value
  const matchStatus = !filterStatus.value || (filterStatus.value === 'active' ? u.active : !u.active)
  return matchSearch && matchRole && matchStatus
}))

function roleLabel(r: string) {
  const map: Record<string,string> = {
    admin:'Admin', fleet_manager:'Fleet Mgr', finance:'Finance',
    operations:'Operations', merchant:'Merchant', user:'User',
  }
  return map[r] ?? r
}
function roleColor(r: string) {
  const map: Record<string,string> = {
    admin:        'bg-blue-500/10 text-blue-400',
    fleet_manager:'bg-amber-500/10 text-amber-400',
    finance:      'bg-green-500/10 text-green-400',
    operations:   'bg-red-500/10 text-red-400',
    merchant:     'bg-teal-500/10 text-teal-400',
    user:         'bg-gray-700 text-gray-400',
  }
  return map[r] ?? 'bg-gray-700 text-gray-400'
}

function toggleActive(u: User) {
  u.active = !u.active
  showToast(u.active ? `${u.name} enabled` : `${u.name} disabled`)
}

function openCreate() {
  editTarget.value = null
  form.value = { name:'', email:'', role:'', password:'' }
  formError.value = ''
  showModal.value = true
}
function openEdit(u: User) {
  editTarget.value = u
  form.value = { name: u.name, email: u.email, role: u.role, password:'' }
  formError.value = ''
  showModal.value = true
}
function saveUser() {
  if (!form.value.name || !form.value.email || !form.value.role) {
    formError.value = 'Please fill in all required fields.'
    return
  }
  if (editTarget.value) {
    editTarget.value.name  = form.value.name
    editTarget.value.email = form.value.email
    editTarget.value.role  = form.value.role
    showToast('User updated successfully!')
  } else {
    users.value.push({
      id: Date.now(),
      name: form.value.name,
      email: form.value.email,
      initials: form.value.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2),
      avatarBg: 'bg-green-500',
      role: form.value.role,
      active: true,
      joined: new Date().toLocaleDateString('en-US', { month:'short', year:'numeric' }),
    })
    showToast('User created successfully!')
  }
  showModal.value = false
}
function showToast(msg: string) {
  toast.value = msg
  setTimeout(() => { toast.value = '' }, 3000)
}
</script>
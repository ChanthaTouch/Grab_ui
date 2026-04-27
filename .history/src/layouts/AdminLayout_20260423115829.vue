<template>
  <div class="admin-root">
    <aside class="admin-sidebar">
      <h2 class="brand">Super Admin</h2>
      <nav>
        <router-link to="/admin" exact-active-class="active">Overview</router-link>
        <router-link to="/admin/users">Users</router-link>
        <router-link to="/admin/services">Services</router-link>
        <router-link to="/admin/payments">Payments</router-link>
        <router-link to="/admin/orders">Orders</router-link>
        <router-link to="/admin/reports">Reports</router-link>
        <router-link to="/admin/settings">Settings</router-link>
      </nav>
      <div class="sidebar-footer">
        <button @click="goBack">Back</button>
      </div>
    </aside>

    <main class="admin-main">
      <header class="admin-main-header">
        <slot name="header" />
      </header>
      <section class="admin-main-body">
        <router-view />
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() {
  router.push('/dashboard')
}
</script>

<style scoped>
.admin-root { display:flex; min-height:100vh; font-family: var(--font-family, sans-serif); }
.admin-sidebar { width:220px; background:#0f1724; color:#fff; padding:20px; box-sizing:border-box; }
.admin-sidebar .brand { margin:0 0 12px; font-size:18px }
.admin-sidebar nav { display:flex; flex-direction:column; gap:8px }
.admin-sidebar a { color:rgba(255,255,255,0.85); text-decoration:none }
.admin-sidebar a.active { font-weight:700; color:#fff }
.admin-main { flex:1; background:#f6f7fb; padding:20px; }
.admin-main-header { margin-bottom:12px }
.sidebar-footer { margin-top:20px }
button { background:#ef4444; border:none; color:#fff; padding:8px 12px; border-radius:6px }
</style>
